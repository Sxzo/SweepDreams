"""SweepDreams Flask application factory and routes.

Routes stay thin: they validate input, call the service layer, and render a
template or return JSON. All business logic lives in ``backend.services``.
"""

from __future__ import annotations

import logging
import os
from datetime import date

from email_validator import EmailNotValidError, validate_email
from flask import Flask, jsonify, redirect, render_template, request, url_for
from flask_limiter import Limiter

from backend.config import get_settings
from backend.logging_utils import mask_email
from backend.services import db
from backend.services.email import (
    send_confirmation_email,
    send_manage_link_email,
    send_zone_change_confirm_email,
)
from backend.services.geocode import geocode_address, suggest_addresses
from backend.services.schedule import format_date, season_return_year
from backend.services.tokens import (
    make_change_token,
    make_confirm_token,
    make_manage_token,
    make_status_token,
    read_change_token,
    read_confirm_token,
    read_manage_token,
    read_status_token,
)
from backend.services.turnstile import verify_turnstile
from backend.services.zone_utils import normalize_section, normalize_ward, zone_label
from backend.services.zones import find_zone, geometry_for, ward_outline

logger = logging.getLogger(__name__)


def _client_ip() -> str:
    forwarded = request.headers.get("X-Forwarded-For", "")
    if forwarded:
        return forwarded.split(",")[0].strip()
    return request.remote_addr or "unknown"


def _serialize_dates(dates) -> list[dict]:
    return [{"iso": d.isoformat(), "label": format_date(d)} for d in dates]


def create_app(testing: bool = False) -> Flask:
    settings = get_settings()
    is_production = os.environ.get("VERCEL") == "1" or os.environ.get("FLASK_ENV") == "production"

    logging.basicConfig(
        level=logging.INFO,
        format="%(asctime)s %(levelname)s %(name)s: %(message)s",
    )

    if not testing:
        # Fail loudly in production if core config is missing; never run with
        # debug/tracebacks enabled in production.
        settings.validate(strict=is_production)

    app = Flask(__name__)
    app.config["SECRET_KEY"] = settings.secret_key or "dev-only-insecure-key"
    app.config["TESTING"] = testing
    app.config["TURNSTILE_SITE_KEY"] = settings.turnstile_site_key
    app.config["PUBLIC_BASE_URL"] = settings.public_base_url
    app.config["JSON_SORT_KEYS"] = False
    if not is_production:
        app.config["TEMPLATES_AUTO_RELOAD"] = True
        app.config["SEND_FILE_MAX_AGE_DEFAULT"] = 0

    if is_production and settings.ratelimit_storage_uri.startswith("memory://"):
        # In-memory limits don't survive across serverless instances (or gunicorn
        # workers), so the per-IP limits are effectively unenforced in production.
        logger.warning(
            "Rate limiting uses in-memory storage in production; limits are per-instance "
            "and won't hold. Set RATELIMIT_STORAGE_URI to a shared store (e.g. Redis)."
        )

    if is_production and settings.email_sender_address in ("", "SweepDreams, Chicago, IL"):
        # These are transactional/relationship emails, so a missing postal
        # address isn't a launch blocker — but a real one (PO box is fine) is
        # CAN-SPAM best practice. Warn instead of failing the deploy.
        logger.warning(
            "EMAIL_SENDER_ADDRESS is unset or still the placeholder; email footers "
            "won't show a real postal address. Set it to a real mailing address."
        )

    limiter = Limiter(
        key_func=_client_ip,
        app=app,
        default_limits=[],
        storage_uri=settings.ratelimit_storage_uri,
        enabled=not testing,
    )
    # Keep a strong reference so the limiter (held weakly by the route
    # decorators) is not garbage-collected when create_app returns.
    app.extensions["sweepdreams_limiter"] = limiter

    @app.context_processor
    def _season_context():
        return {"season_return_year": season_return_year(date.today())}

    # ---- pages ----------------------------------------------------------

    def _render_find_page():
        return render_template("find.html", turnstile_site_key=settings.turnstile_site_key)

    @app.get("/")
    def index():
        return _render_find_page()

    @app.get("/find")
    def find():
        return _render_find_page()

    @app.get("/slice-ticket")
    def slice_ticket():
        return render_template("slice_ticket.html")

    @app.get("/fine-print")
    def fine_print():
        return render_template("fine_print.html")

    @app.get("/healthz")
    def healthz():
        return jsonify({"status": "ok"})

    # ---- zone search ----------------------------------------------------

    @app.post("/api/search")
    @limiter.limit("20 per minute")
    def search():
        data = request.get_json(silent=True) or request.form
        address = (data.get("address") or "").strip()
        if not address:
            return jsonify({"error": "Please enter an address."}), 400

        result = geocode_address(address)
        if result is None:
            return jsonify({"error": "We couldn't find that address. Try adding more detail."}), 404

        zone = find_zone(result.lat, result.lng)
        if zone is None:
            return (
                jsonify({"error": "That address doesn't appear to be in a Chicago sweeping zone."}),
                404,
            )

        dates = db.upcoming_sweep_dates(zone.ward, zone.section) if settings.db_enabled else []
        season_dates = (
            db.season_sweep_dates(zone.ward, zone.section, settings.schedule_year)
            if settings.db_enabled
            else []
        )
        shape = geometry_for(zone.ward, zone.section)
        return jsonify(
            {
                "ward": zone.ward,
                "section": zone.section,
                "zone_label": zone_label(zone.ward, zone.section),
                "matched_address": result.matched_address,
                "upcoming_dates": _serialize_dates(dates),
                "season_dates": _serialize_dates(season_dates),
                "point": {"lat": result.lat, "lng": result.lng},
                "geometry": shape["geometry"] if shape else None,
                "bounds": shape["bounds"] if shape else None,
            }
        )

    @app.get("/api/zone-shape")
    @limiter.limit("60 per minute")
    def zone_shape():
        ward = request.args.get("ward")
        if not ward:
            return jsonify({"error": "ward is required"}), 400
        ward = normalize_ward(ward)
        section = request.args.get("section")
        if section:
            shape = geometry_for(ward, normalize_section(section))
        else:
            shape = ward_outline(ward)
        if not shape:
            return jsonify({"error": "Unknown zone."}), 404
        resp = jsonify(shape)
        # Boundaries are static; let the browser/CDN cache them aggressively.
        resp.headers["Cache-Control"] = "public, max-age=86400"
        return resp

    # ---- address suggestions (autocomplete) ----------------------------

    @app.route("/api/suggest", methods=["GET", "POST"])
    @limiter.limit("30 per minute")
    def suggest():
        if request.method == "POST":
            data = request.get_json(silent=True) or request.form
            query = (data.get("query") or "").strip()
        else:
            query = (request.args.get("q") or request.args.get("query") or "").strip()

        if len(query) < 4:
            return jsonify({"suggestions": []})

        return jsonify({"suggestions": suggest_addresses(query)})

    # ---- manage-link request (passwordless "email me my link") -----------

    @app.post("/api/manage-link")
    @limiter.limit("5 per hour")
    def manage_link():
        data = request.get_json(silent=True) or request.form

        # Honeypot: real users never fill this hidden field.
        if (data.get("website") or "").strip():
            return jsonify({"ok": True})

        if not verify_turnstile(data.get("turnstile_token"), _client_ip()):
            return jsonify({"error": "Bot check failed. Please try again."}), 400

        # Always respond identically so we never reveal whether an email is on
        # file (no account enumeration).
        generic = {"ok": True}

        raw_email = (data.get("email") or "").strip()
        try:
            email = validate_email(raw_email, check_deliverability=False).normalized.lower()
        except EmailNotValidError:
            return jsonify({"error": "Please enter a valid email address."}), 400

        if settings.db_enabled:
            sub = db.get_subscription_by_email(email)
            if sub:
                base = settings.public_base_url
                manage_token = make_manage_token(sub["id"])
                manage_url = f"{base}/manage?token={manage_token}"
                unsubscribe_url = f"{base}/unsubscribe?token={manage_token}"
                send_manage_link_email(email, manage_url, unsubscribe_url)

        logger.info("Manage-link requested for %s", mask_email(email))
        return jsonify(generic)

    # ---- subscribe ------------------------------------------------------

    @app.post("/api/subscribe")
    @limiter.limit("8 per hour")
    def subscribe():
        data = request.get_json(silent=True) or request.form

        # Honeypot: real users never fill this hidden field.
        if (data.get("website") or "").strip():
            logger.info("Rejected signup via honeypot from ip=%s", _client_ip())
            return jsonify({"ok": True})  # Pretend success to fool bots.

        if not verify_turnstile(data.get("turnstile_token"), _client_ip()):
            return jsonify({"error": "Bot check failed. Please try again."}), 400

        raw_email = (data.get("email") or "").strip()
        try:
            email = validate_email(raw_email, check_deliverability=False).normalized.lower()
        except EmailNotValidError:
            return jsonify({"error": "Please enter a valid email address."}), 400

        ward = data.get("ward")
        section = data.get("section")
        if not ward or not section:
            return jsonify({"error": "Please pick your zone first."}), 400
        ward = normalize_ward(ward)
        section = normalize_section(section)

        # Reminder lead time in days (1-3); defaults to 1 (night before -> morning).
        try:
            days_before = int(data.get("days_before", 1))
        except (TypeError, ValueError):
            days_before = 1
        days_before = min(3, max(1, days_before))

        base = settings.public_base_url
        existing = db.get_subscription_by_email(email)
        if existing and existing["status"] == "confirmed":
            # Never change a confirmed subscription on an unauthenticated
            # request: stage it and apply only when the emailed link is clicked.
            db.stage_zone_change(existing["id"], ward, section, days_before)
            sub_id = existing["id"]
            manage_token = make_manage_token(sub_id)
            unsubscribe_url = f"{base}/unsubscribe?token={manage_token}"
            confirm_url = f"{base}/confirm?token={make_change_token(sub_id)}"
            send_zone_change_confirm_email(email, ward, section, confirm_url, unsubscribe_url)
        else:
            sub = db.upsert_pending_subscription(email, ward, section, days_before)
            sub_id = sub["id"]
            manage_token = make_manage_token(sub_id)
            unsubscribe_url = f"{base}/unsubscribe?token={manage_token}"
            confirm_url = f"{base}/confirm?token={make_confirm_token(sub_id)}"
            send_confirmation_email(email, ward, section, confirm_url, unsubscribe_url)

        logger.info("Signup processed for %s zone=%s/%s", mask_email(email), ward, section)
        # Identical response for new and existing emails so this endpoint can't
        # be used to probe whether an address is subscribed.
        return jsonify(
            {
                "ok": True,
                "message": "Almost there! Check your email to confirm your reminders.",
                "status": "pending",
                # Lets the post-signup page poll for the email click and then advance.
                "status_token": make_status_token(sub_id),
            }
        )

    # ---- confirm --------------------------------------------------------

    def _render_confirmed_payoff(sub: dict):
        """The "ticket torn / you're all set" page, shared by /confirm and /done."""
        manage_url = f"{settings.public_base_url}/manage?token={make_manage_token(sub['id'])}"
        next_dates = (
            db.upcoming_sweep_dates(sub["ward"], sub["section"], limit=1)
            if settings.db_enabled
            else []
        )
        shape = geometry_for(sub["ward"], sub["section"])
        return render_template(
            "confirm.html",
            state="ok",
            zone=zone_label(sub["ward"], sub["section"]),
            ward=sub["ward"],
            next_sweep=format_date(next_dates[0]) if next_dates else None,
            lead_days=int(sub.get("reminder_days_before", 1)),
            manage_url=manage_url,
            map_shape=shape,
        )

    @app.get("/confirm")
    def confirm():
        """Confirm a new subscription, or apply a staged zone change.

        Both email links land here; the token's purpose salt tells them apart.
        """
        token = request.args.get("token", "")
        subscription_id = read_confirm_token(token)
        if subscription_id:
            sub = db.confirm_subscription(subscription_id)
        else:
            subscription_id = read_change_token(token)
            if not subscription_id:
                return render_template("confirm.html", state="invalid"), 400
            sub = db.apply_pending_change(subscription_id)
        if not sub:
            return render_template("confirm.html", state="invalid"), 404

        return _render_confirmed_payoff(sub)

    @app.get("/api/status")
    @limiter.limit("60 per minute")
    def subscription_status():
        """Lightweight poll for the post-signup waiting screen.

        Returns only the subscription status (never PII) for the id carried by a
        short-lived, signed status token. A confirmed subscription with a staged
        zone change reads as "pending" so the waiting screen advances only once
        the change-confirmation email is clicked.
        """
        token = request.args.get("token", "")
        subscription_id = read_status_token(token)
        if not subscription_id:
            return jsonify({"status": "unknown"}), 400
        sub = db.get_subscription(subscription_id) if settings.db_enabled else None
        if not sub:
            return jsonify({"status": "unknown"}), 404
        status = "pending" if sub.get("pending_ward") else sub["status"]
        return jsonify({"status": status})

    @app.get("/done")
    def done():
        """On-site payoff the waiting screen advances to once the email is clicked.

        Reuses the status token (no confirm token needed here); only renders the
        celebration if the subscription is already confirmed.
        """
        token = request.args.get("token", "")
        subscription_id = read_status_token(token)
        if not subscription_id:
            return render_template("confirm.html", state="invalid"), 400
        sub = db.get_subscription(subscription_id) if settings.db_enabled else None
        if not sub:
            return render_template("confirm.html", state="invalid"), 404
        if sub["status"] != "confirmed" or sub.get("pending_ward"):
            # Not confirmed (or a zone change is still awaiting its email
            # click) — send them back to finish in their inbox.
            return redirect(url_for("index"))
        return _render_confirmed_payoff(sub)

    # ---- manage / unsubscribe ------------------------------------------

    @app.get("/manage")
    def manage():
        token = request.args.get("token", "")
        # No token at all: this is the "email me my manage link" entry point.
        if not token:
            return render_template(
                "manage.html",
                state="request",
                turnstile_site_key=settings.turnstile_site_key,
            )
        subscription_id = read_manage_token(token)
        if not subscription_id:
            return render_template("manage.html", state="invalid"), 400
        sub = db.get_subscription(subscription_id)
        if not sub:
            return render_template("manage.html", state="invalid"), 404

        dates = db.upcoming_sweep_dates(sub["ward"], sub["section"])
        return render_template(
            "manage.html",
            state="ok",
            token=token,
            sub=sub,
            zone=zone_label(sub["ward"], sub["section"]),
            upcoming_dates=dates,
            turnstile_site_key=settings.turnstile_site_key,
        )

    @app.post("/manage")
    def manage_update():
        token = request.form.get("token", "")
        subscription_id = read_manage_token(token)
        if not subscription_id:
            return render_template("manage.html", state="invalid"), 400
        sub = db.get_subscription(subscription_id)
        if not sub:
            return render_template("manage.html", state="invalid"), 404

        action = request.form.get("action")
        if action == "unsubscribe":
            db.unsubscribe(subscription_id)
            return render_template("manage.html", state="unsubscribed")

        if action == "update_zone":
            ward = request.form.get("ward")
            section = request.form.get("section")
            if ward and section:
                db.update_zone(subscription_id, ward, section)
            return render_template("manage.html", state="updated")

        if action == "update_days":
            try:
                days_before = int(request.form.get("days_before", 1))
            except (TypeError, ValueError):
                days_before = 1
            db.update_reminder_days(subscription_id, days_before)
            return render_template("manage.html", state="updated")

        return render_template("manage.html", state="invalid"), 400

    @app.route("/unsubscribe", methods=["GET", "POST"])
    def unsubscribe_link():
        token = request.args.get("token", "")
        subscription_id = read_manage_token(token)
        if not subscription_id:
            # One-click (POST) callers expect a 2xx; humans get the page.
            if request.method == "POST":
                return ("", 400)
            return render_template("manage.html", state="invalid"), 400

        db.unsubscribe(subscription_id)

        # RFC 8058 one-click unsubscribe from the email client: respond 200, no page.
        if request.method == "POST":
            return ("", 200)
        return render_template("manage.html", state="unsubscribed")

    # ---- security headers ----------------------------------------------

    # These paths carry sensitive tokens in the query string (the manage token
    # grants ~5 years of access). Keep the token out of Referer headers sent to
    # third-party assets (map tiles, unpkg, Cloudflare) and out of search indexes.
    _TOKEN_PATHS = frozenset({"/manage", "/confirm", "/done", "/unsubscribe", "/api/status"})

    @app.after_request
    def _security_headers(response):
        response.headers.setdefault("X-Content-Type-Options", "nosniff")
        response.headers.setdefault("X-Frame-Options", "DENY")
        response.headers.setdefault("Referrer-Policy", "strict-origin-when-cross-origin")
        if is_production:
            response.headers.setdefault(
                "Strict-Transport-Security", "max-age=31536000; includeSubDomains"
            )
        if request.path in _TOKEN_PATHS:
            response.headers["Referrer-Policy"] = "no-referrer"
            response.headers["X-Robots-Tag"] = "noindex"
        return response

    # ---- robots ---------------------------------------------------------

    @app.get("/robots.txt")
    def robots():
        body = (
            "User-agent: *\n"
            "Disallow: /manage\n"
            "Disallow: /confirm\n"
            "Disallow: /done\n"
            "Disallow: /unsubscribe\n"
            "Disallow: /api/\n"
        )
        return app.response_class(body, mimetype="text/plain")

    return app


# Expose a module-level app for local `flask run` / gunicorn if desired.
app = create_app()


if __name__ == "__main__":
    app.run(debug=os.environ.get("FLASK_ENV") != "production", port=5000)
