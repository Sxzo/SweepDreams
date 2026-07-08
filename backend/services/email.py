"""Transactional email via Resend.

Email bodies are rendered from Jinja templates in ``templates/email`` using a
standalone Jinja environment so the scheduled scripts can send mail without a
Flask request context.
"""

from __future__ import annotations

import logging
from datetime import date
from pathlib import Path

import requests
from jinja2 import Environment, FileSystemLoader, select_autoescape

from backend.config import get_settings
from backend.logging_utils import mask_email
from backend.services.schedule import format_date
from backend.services.zone_utils import zone_label

logger = logging.getLogger(__name__)

_RESEND_URL = "https://api.resend.com/emails"
_TIMEOUT = 10

_TEMPLATE_DIR = Path(__file__).resolve().parent.parent / "templates" / "email"
_jinja = Environment(
    loader=FileSystemLoader(str(_TEMPLATE_DIR)),
    autoescape=select_autoescape(["html"]),
)
_jinja.filters["format_date"] = format_date


def _render(template: str, **context) -> str:
    """Render an email template, always injecting shared branding context.

    ``public_base_url`` is needed for absolute asset URLs (logo) and links so
    images and brand resources resolve in mail clients.
    """
    settings = get_settings()
    context.setdefault("public_base_url", settings.public_base_url)
    context.setdefault("sender_address", settings.email_sender_address)
    return _jinja.get_template(template).render(**context)


def _unsubscribe_headers(unsubscribe_url: str) -> dict[str, str]:
    """RFC 8058 one-click unsubscribe headers.

    These enable the native "Unsubscribe" link in Gmail, Apple Mail, etc. The
    URL must accept an HTTP POST (handled by the /unsubscribe route).
    """
    return {
        "List-Unsubscribe": f"<{unsubscribe_url}>",
        "List-Unsubscribe-Post": "List-Unsubscribe=One-Click",
    }


def send_email(
    to: str, subject: str, html: str, extra_headers: dict[str, str] | None = None
) -> bool:
    """Send one email. Returns True on success. Never logs the raw address."""
    settings = get_settings()
    if not settings.email_enabled:
        logger.warning("Resend not configured; would send '%s' to %s", subject, mask_email(to))
        return False

    payload: dict = {"from": settings.email_from, "to": [to], "subject": subject, "html": html}
    if extra_headers:
        payload["headers"] = extra_headers

    try:
        resp = requests.post(
            _RESEND_URL,
            headers={
                "Authorization": f"Bearer {settings.resend_api_key}",
                "Content-Type": "application/json",
            },
            json=payload,
            timeout=_TIMEOUT,
        )
        resp.raise_for_status()
        logger.info("Sent '%s' to %s", subject, mask_email(to))
        return True
    except requests.RequestException as exc:
        logger.warning("Failed to send '%s' to %s: %s", subject, mask_email(to), type(exc).__name__)
        return False


def send_confirmation_email(
    to: str, ward: str, section: str, confirm_url: str, unsubscribe_url: str
) -> bool:
    html = _render(
        "confirm.html",
        zone=zone_label(ward, section),
        confirm_url=confirm_url,
        unsubscribe_url=unsubscribe_url,
    )
    return send_email(
        to, "Confirm your SweepDreams reminders", html, _unsubscribe_headers(unsubscribe_url)
    )


def send_zone_change_confirm_email(
    to: str, ward: str, section: str, confirm_url: str, unsubscribe_url: str
) -> bool:
    html = _render(
        "zone_change_confirm.html",
        zone=zone_label(ward, section),
        confirm_url=confirm_url,
        unsubscribe_url=unsubscribe_url,
    )
    return send_email(
        to, "Confirm your SweepDreams zone change", html, _unsubscribe_headers(unsubscribe_url)
    )


def send_manage_link_email(to: str, manage_url: str, unsubscribe_url: str) -> bool:
    html = _render(
        "manage_link.html",
        manage_url=manage_url,
        unsubscribe_url=unsubscribe_url,
    )
    return send_email(
        to, "Your SweepDreams manage link", html, _unsubscribe_headers(unsubscribe_url)
    )


_NUMBER_WORDS = {2: "two", 3: "three"}


def _lead_phrase(days_before: int) -> str:
    """Human phrase for how far out the sweep is, e.g. 'tomorrow', 'in two days'."""
    if days_before <= 1:
        return "tomorrow"
    return f"in {_NUMBER_WORDS.get(days_before, str(days_before))} days"


def _lead_eyebrow(days_before: int) -> str:
    """Mono, all-caps civic eyebrow, e.g. 'SWEEP TOMORROW' / 'SWEEP IN 3 DAYS'."""
    if days_before <= 1:
        return "SWEEP TOMORROW"
    return f"SWEEP IN {days_before} DAYS"


def _format_date_list(dates: list[date]) -> str:
    """Join dates as 'Tuesday, June 17' / '... and ...' / '..., ..., and ...'."""
    labels = [format_date(d) for d in dates]
    if len(labels) <= 1:
        return labels[0] if labels else ""
    if len(labels) == 2:
        return f"{labels[0]} and {labels[1]}"
    return ", ".join(labels[:-1]) + f", and {labels[-1]}"


def send_reminder_email(
    to: str,
    ward: str,
    section: str,
    sweep_dates: list[date],
    manage_url: str,
    unsubscribe_url: str,
    days_before: int = 1,
) -> bool:
    """Send one reminder covering a sweep event (one or more consecutive dates)."""
    lead_phrase = _lead_phrase(days_before)
    dates_str = _format_date_list(sweep_dates)
    html = _render(
        "reminder.html",
        zone=zone_label(ward, section),
        sweep_dates_str=dates_str,
        multi=len(sweep_dates) > 1,
        lead_phrase=lead_phrase,
        lead_eyebrow=_lead_eyebrow(days_before),
        manage_url=manage_url,
        unsubscribe_url=unsubscribe_url,
    )
    subject = f"Street sweeping {lead_phrase}: {format_date(sweep_dates[0])}"
    return send_email(to, subject, html, _unsubscribe_headers(unsubscribe_url))
