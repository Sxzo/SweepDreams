from datetime import date

from backend.app import create_app
from backend.services import zones
from backend.services.geocode import GeocodeResult


def test_healthz(client):
    resp = client.get("/healthz")
    assert resp.status_code == 200
    assert resp.get_json()["status"] == "ok"


def test_index_renders(client):
    resp = client.get("/")
    assert resp.status_code == 200
    assert b"Get street sweeping alerts before the ticket." in resp.data
    assert b'id="view-result"' in resp.data


def test_index_links_wgn_feature(client):
    resp = client.get("/")
    assert b"As featured on" in resp.data
    assert b'href="https://www.youtube.com/watch?v=AdSiPggcB9I"' in resp.data


def test_season_strip_shows_only_in_off_season(client, monkeypatch):
    monkeypatch.setattr("backend.app.season_return_year", lambda today: 2027)
    resp = client.get("/")
    assert b"Closed for the season." in resp.data
    assert b"parked until April 2027" in resp.data
    assert b"Back in April" in resp.data

    monkeypatch.setattr("backend.app.season_return_year", lambda today: None)
    resp = client.get("/")
    assert b"Closed for the season." not in resp.data
    assert b"April-November" in resp.data


def test_header_uses_slice_ticket_cta(client):
    resp = client.get("/")
    assert resp.status_code == 200
    assert b'id="nav-find"' not in resp.data
    assert b'id="nav-slice"' in resp.data
    assert b'class="ticket-nav"' in resp.data
    assert b"Slice a ticket" in resp.data
    assert b'href="/slice-ticket"' in resp.data


def test_find_renders(client):
    resp = client.get("/find")
    assert resp.status_code == 200
    assert b"Find your ward" in resp.data
    # The full search -> result -> email -> inbox flow lives here.
    assert b'id="search-form"' in resp.data
    assert b'id="view-result"' in resp.data
    assert b'id="subscribe-form"' in resp.data


def test_slice_ticket_renders(client):
    resp = client.get("/slice-ticket")
    assert resp.status_code == 200
    assert b"Slice the ticket" in resp.data
    assert b"data-slice-stage" in resp.data
    assert b"slice-ticket.js" in resp.data


def test_search_empty_address_400(client):
    resp = client.post("/api/search", json={"address": ""})
    assert resp.status_code == 400


def test_search_happy_path(client, monkeypatch):
    monkeypatch.setattr(
        "backend.app.geocode_address",
        lambda addr: GeocodeResult(lat=41.9, lng=-87.6, matched_address="123 Main St"),
    )
    monkeypatch.setattr(
        "backend.app.find_zone",
        lambda lat, lng: zones.Zone(ward="04", section="13"),
    )
    monkeypatch.setattr(
        "backend.app.geometry_for",
        lambda ward, section: {
            "geometry": {"type": "Polygon", "coordinates": [[[0, 0], [1, 0], [1, 1], [0, 0]]]},
            "bounds": [[0, 0], [1, 1]],
        },
    )
    resp = client.post("/api/search", json={"address": "123 Main St"})
    assert resp.status_code == 200
    body = resp.get_json()
    assert body["ward"] == "04"
    assert body["section"] == "13"
    assert "Ward 4" in body["zone_label"]
    assert body["point"] == {"lat": 41.9, "lng": -87.6}
    assert body["geometry"]["type"] == "Polygon"
    assert body["bounds"] == [[0, 0], [1, 1]]


def test_search_returns_full_season_dates_for_calendar(monkeypatch):
    class FakeSettings:
        secret_key = "test-secret-key-not-for-production"
        turnstile_site_key = ""
        public_base_url = "http://localhost:5000"
        ratelimit_storage_uri = "memory://"
        schedule_year = 2026
        db_enabled = True

        def validate(self, *, strict):
            return None

    monkeypatch.setattr("backend.app.get_settings", lambda: FakeSettings())
    monkeypatch.setattr(
        "backend.app.geocode_address",
        lambda addr: GeocodeResult(lat=41.9, lng=-87.6, matched_address="123 Main St"),
    )
    monkeypatch.setattr(
        "backend.app.find_zone",
        lambda lat, lng: zones.Zone(ward="04", section="13"),
    )
    monkeypatch.setattr(
        "backend.app.geometry_for",
        lambda ward, section: {
            "geometry": {"type": "Polygon", "coordinates": []},
            "bounds": [[0, 0], [1, 1]],
        },
    )

    monkeypatch.setattr(
        "backend.app.db.upcoming_sweep_dates",
        lambda ward, section: [
            date(2026, 7, 2),
            date(2026, 7, 16),
            date(2026, 8, 6),
            date(2026, 9, 3),
        ],
    )
    monkeypatch.setattr(
        "backend.app.db.season_sweep_dates",
        lambda ward, section, year: [
            date(2026, 4, 2),
            date(2026, 7, 2),
            date(2026, 7, 16),
            date(2026, 8, 6),
            date(2026, 9, 3),
            date(2026, 10, 1),
        ],
    )

    app = create_app(testing=True)
    resp = app.test_client().post("/api/search", json={"address": "123 Main St"})

    assert resp.status_code == 200
    body = resp.get_json()
    assert [d["iso"] for d in body["upcoming_dates"]] == [
        "2026-07-02",
        "2026-07-16",
        "2026-08-06",
        "2026-09-03",
    ]
    assert [d["iso"] for d in body["season_dates"]] == [
        "2026-04-02",
        "2026-07-02",
        "2026-07-16",
        "2026-08-06",
        "2026-09-03",
        "2026-10-01",
    ]


def test_zone_shape_requires_ward(client):
    resp = client.get("/api/zone-shape")
    assert resp.status_code == 400


def test_zone_shape_section(client, monkeypatch):
    monkeypatch.setattr(
        "backend.app.geometry_for",
        lambda ward, section: {
            "geometry": {"type": "Polygon", "coordinates": []},
            "bounds": [[0, 0], [1, 1]],
        },
    )
    resp = client.get("/api/zone-shape?ward=4&section=13")
    assert resp.status_code == 200
    body = resp.get_json()
    assert body["geometry"]["type"] == "Polygon"
    assert body["bounds"] == [[0, 0], [1, 1]]
    assert "max-age" in resp.headers.get("Cache-Control", "")


def test_zone_shape_unknown_404(client, monkeypatch):
    monkeypatch.setattr("backend.app.ward_outline", lambda ward: None)
    resp = client.get("/api/zone-shape?ward=99")
    assert resp.status_code == 404


def test_manage_request_page(client):
    resp = client.get("/manage")
    assert resp.status_code == 200
    assert b"Email me my link" in resp.data


def test_manage_link_generic_when_no_account(client, monkeypatch):
    sent = []
    monkeypatch.setattr("backend.app.send_manage_link_email", lambda *a, **k: sent.append(a))
    resp = client.post("/api/manage-link", json={"email": "nobody@example.com"})
    assert resp.status_code == 200
    assert resp.get_json() == {"ok": True}
    assert sent == []


def test_manage_link_honeypot(client, monkeypatch):
    monkeypatch.setattr(
        "backend.app.send_manage_link_email",
        lambda *a, **k: (_ for _ in ()).throw(AssertionError("should not send")),
    )
    resp = client.post("/api/manage-link", json={"email": "x@example.com", "website": "spam"})
    assert resp.status_code == 200
    assert resp.get_json() == {"ok": True}


def test_manage_link_invalid_email_400(client):
    resp = client.post("/api/manage-link", json={"email": "not-an-email"})
    assert resp.status_code == 400


def test_search_address_not_found(client, monkeypatch):
    monkeypatch.setattr("backend.app.geocode_address", lambda addr: None)
    resp = client.post("/api/search", json={"address": "nowhere"})
    assert resp.status_code == 404


def test_suggest_short_query_returns_empty(client):
    resp = client.get("/api/suggest?q=abc")
    assert resp.status_code == 200
    assert resp.get_json()["suggestions"] == []


def test_suggest_happy_path(client, monkeypatch):
    monkeypatch.setattr(
        "backend.app.suggest_addresses",
        lambda q, limit=5: ["123 Main St, Chicago, IL", "125 Main St, Chicago, IL"],
    )
    resp = client.get("/api/suggest?q=123 Main")
    assert resp.status_code == 200
    body = resp.get_json()
    assert body["suggestions"][0] == "123 Main St, Chicago, IL"
    assert len(body["suggestions"]) == 2


def test_suggest_post_json(client, monkeypatch):
    monkeypatch.setattr(
        "backend.app.suggest_addresses",
        lambda q, limit=5: ["2100 W Belmont Ave, Chicago, IL"],
    )
    resp = client.post("/api/suggest", json={"query": "2100 W Belmont"})
    assert resp.status_code == 200
    assert resp.get_json()["suggestions"] == ["2100 W Belmont Ave, Chicago, IL"]


def test_suggest_addresses_dedupes_and_caps(monkeypatch):
    from backend.services import geocode

    class FakeResp:
        def raise_for_status(self):
            return None

        def json(self):
            return {
                "suggestions": [
                    {"text": "100 W NORTH AVE, 60610"},
                    {"text": "100 W NORTH AVE, 60610"},
                    {"text": "200 W NORTH AVE, 60610"},
                ]
            }

    monkeypatch.setattr(geocode.requests, "get", lambda *a, **k: FakeResp())
    out = geocode.suggest_addresses("100 W North", limit=5)
    assert out == ["100 W NORTH AVE, 60610", "200 W NORTH AVE, 60610"]


def test_geocode_prefers_chicago_addresspoints(monkeypatch):
    from backend.services import geocode

    class FakeResp:
        def raise_for_status(self):
            return None

        def json(self):
            return {
                "candidates": [
                    {
                        "address": "805 N MILWAUKEE AVE, 60642",
                        "location": {"x": -87.6555, "y": 41.8966},
                        "score": 100,
                    }
                ]
            }

    def fake_get(url, *a, **k):
        assert "AddressPoints" in url  # never reaches Census on the happy path
        return FakeResp()

    monkeypatch.setattr(geocode.requests, "get", fake_get)
    result = geocode.geocode_address("805 N Milwaukee Ave")
    assert result is not None
    assert (result.lat, result.lng) == (41.8966, -87.6555)
    assert result.matched_address == "805 N MILWAUKEE AVE, 60642"


def test_geocode_falls_back_to_census(monkeypatch):
    from backend.services import geocode

    class ChicagoEmpty:
        def raise_for_status(self):
            return None

        def json(self):
            return {"candidates": []}

    class CensusHit:
        def raise_for_status(self):
            return None

        def json(self):
            return {
                "result": {
                    "addressMatches": [
                        {
                            "matchedAddress": "1 N STATE ST, CHICAGO, IL",
                            "coordinates": {"x": -87.6278, "y": 41.8819},
                        }
                    ]
                }
            }

    def fake_get(url, *a, **k):
        return ChicagoEmpty() if "AddressPoints" in url else CensusHit()

    monkeypatch.setattr(geocode.requests, "get", fake_get)
    result = geocode.geocode_address("1 N State St")
    assert result is not None
    assert result.matched_address == "1 N STATE ST, CHICAGO, IL"
    assert (result.lat, result.lng) == (41.8819, -87.6278)


def test_suggest_addresses_short_query_skips_network(monkeypatch):
    from backend.services import geocode

    def boom(*a, **k):
        raise AssertionError("network must not be called for short queries")

    monkeypatch.setattr(geocode.requests, "get", boom)
    assert geocode.suggest_addresses("abc") == []


def test_suggest_addresses_request_error_returns_empty(monkeypatch):
    from backend.services import geocode

    def fail(*a, **k):
        raise geocode.requests.RequestException("boom")

    monkeypatch.setattr(geocode.requests, "get", fail)
    assert geocode.suggest_addresses("123 Main Street") == []


def test_confirm_invalid_token(client):
    resp = client.get("/confirm?token=garbage")
    assert resp.status_code == 400


def test_status_invalid_token(client):
    resp = client.get("/api/status?token=garbage")
    assert resp.status_code == 400
    assert resp.get_json()["status"] == "unknown"


def test_done_invalid_token(client):
    resp = client.get("/done?token=garbage")
    assert resp.status_code == 400


def test_create_app_testing_skips_strict_validation():
    # Should not raise even without Supabase/Resend configured.
    assert create_app(testing=True) is not None


def test_strict_validation_rejects_localhost_base_url():
    # A localhost PUBLIC_BASE_URL silently breaks every email link and the
    # email header logo, so a production deploy must fail fast on it.
    import pytest

    from backend.config import ConfigError, Settings

    settings = Settings(public_base_url="http://localhost:5000")
    with pytest.raises(ConfigError, match="PUBLIC_BASE_URL"):
        settings.validate(strict=True)
    settings.validate(strict=False)  # non-strict only warns/collects


def test_emails_have_no_dashes_or_ticket_stub(monkeypatch):
    # Render every outgoing email and assert the copy rules hold: no em
    # dashes / double hyphens in visible text, no parody ticket stub.
    from backend.services.email import _render

    ctx = {
        "zone": "Ward 4, Section 13",
        "confirm_url": "https://x/confirm?token=T",
        "manage_url": "https://x/manage?token=T",
        "unsubscribe_url": "https://x/unsubscribe?token=T",
        "sweep_dates_str": "Tuesday, July 7",
        "multi": False,
        "lead_phrase": "tomorrow",
        "lead_eyebrow": "SWEEP TOMORROW",
    }
    for tpl in ["confirm.html", "manage_link.html", "reminder.html", "zone_change_confirm.html"]:
        html = _render(tpl, **ctx)
        assert "&mdash;" not in html and "—" not in html, tpl
        assert "Non-Violation" not in html, tpl
        assert "unsubscribe?token=" in html, tpl


def test_robots_txt(client):
    resp = client.get("/robots.txt")
    assert resp.status_code == 200
    assert resp.mimetype == "text/plain"
    body = resp.get_data(as_text=True)
    assert "Disallow: /manage" in body
    assert "Disallow: /api/" in body


def test_baseline_security_headers(client):
    resp = client.get("/")
    assert resp.headers.get("X-Content-Type-Options") == "nosniff"
    assert resp.headers.get("X-Frame-Options") == "DENY"
    assert resp.headers.get("Referrer-Policy") == "strict-origin-when-cross-origin"


def test_tokened_paths_are_noindex_and_no_referrer(client):
    # The manage request page (no token) is still a token-bearing path and must
    # not leak Referer or be indexed.
    resp = client.get("/manage")
    assert resp.headers.get("Referrer-Policy") == "no-referrer"
    assert resp.headers.get("X-Robots-Tag") == "noindex"


# --- subscribe: staged zone changes + anti-enumeration ----------------------


def _subscribe(client, monkeypatch, *, existing):
    """POST /api/subscribe with the db/email layer faked. Returns (resp, calls)."""
    calls = {"staged": None, "upserted": None, "change_email": 0, "confirm_email": 0}

    monkeypatch.setattr("backend.app.db.get_subscription_by_email", lambda email: existing)

    def fake_stage(sub_id, ward, section, days):
        calls["staged"] = (sub_id, ward, section, days)
        return {"id": sub_id}

    def fake_upsert(email, ward, section, days):
        calls["upserted"] = (email, ward, section, days)
        return {"id": "new-sub-id", "status": "pending"}

    monkeypatch.setattr("backend.app.db.stage_zone_change", fake_stage)
    monkeypatch.setattr("backend.app.db.upsert_pending_subscription", fake_upsert)
    monkeypatch.setattr(
        "backend.app.send_zone_change_confirm_email",
        lambda *a, **k: calls.__setitem__("change_email", calls["change_email"] + 1),
    )
    monkeypatch.setattr(
        "backend.app.send_confirmation_email",
        lambda *a, **k: calls.__setitem__("confirm_email", calls["confirm_email"] + 1),
    )

    resp = client.post(
        "/api/subscribe",
        json={"email": "user@example.com", "ward": "4", "section": "13", "days_before": 2},
    )
    return resp, calls


def test_subscribe_confirmed_email_stages_change_instead_of_applying(client, monkeypatch):
    existing = {"id": "sub-1", "status": "confirmed", "ward": "01", "section": "01"}
    resp, calls = _subscribe(client, monkeypatch, existing=existing)

    assert resp.status_code == 200
    # The live zone must not change on an unauthenticated request.
    assert calls["upserted"] is None
    assert calls["staged"] == ("sub-1", "04", "13", 2)
    assert calls["change_email"] == 1
    assert calls["confirm_email"] == 0


def test_subscribe_response_identical_for_new_and_existing_emails(client, monkeypatch):
    existing = {"id": "sub-1", "status": "confirmed", "ward": "01", "section": "01"}
    resp_existing, _ = _subscribe(client, monkeypatch, existing=existing)
    resp_new, calls_new = _subscribe(client, monkeypatch, existing=None)

    assert calls_new["upserted"] is not None
    body_existing = resp_existing.get_json()
    body_new = resp_new.get_json()
    # No account enumeration: everything except the (opaque) token matches.
    body_existing.pop("status_token")
    body_new.pop("status_token")
    assert body_existing == body_new
    assert body_new["status"] == "pending"


def test_confirm_accepts_change_token_and_applies_pending(client, monkeypatch):
    from backend.services.tokens import make_change_token

    applied = []

    def fake_apply(sub_id):
        applied.append(sub_id)
        return {"id": sub_id, "ward": "05", "section": "07", "reminder_days_before": 1}

    monkeypatch.setattr("backend.app.db.apply_pending_change", fake_apply)
    monkeypatch.setattr("backend.app.db.upcoming_sweep_dates", lambda *a, **k: [])
    monkeypatch.setattr("backend.app.geometry_for", lambda ward, section: None)

    resp = client.get("/confirm?token=" + make_change_token("sub-9"))
    assert resp.status_code == 200
    assert applied == ["sub-9"]
    assert b"You're all set." in resp.data


def test_status_reports_pending_while_change_staged(monkeypatch):
    from backend.services.tokens import make_status_token

    class FakeSettings:
        secret_key = "test-secret-key-not-for-production"
        turnstile_site_key = ""
        public_base_url = "http://localhost:5000"
        ratelimit_storage_uri = "memory://"
        schedule_year = 2026
        db_enabled = True

        def validate(self, *, strict):
            return None

    monkeypatch.setattr("backend.app.get_settings", lambda: FakeSettings())
    sub = {"id": "sub-1", "status": "confirmed", "pending_ward": "05"}
    monkeypatch.setattr("backend.app.db.get_subscription", lambda sub_id: sub)

    app = create_app(testing=True)
    client = app.test_client()
    token = make_status_token("sub-1")

    resp = client.get("/api/status?token=" + token)
    assert resp.get_json()["status"] == "pending"

    sub["pending_ward"] = None
    resp = client.get("/api/status?token=" + token)
    assert resp.get_json()["status"] == "confirmed"


def test_manage_link_rejected_when_turnstile_fails(client, monkeypatch):
    monkeypatch.setattr("backend.app.verify_turnstile", lambda token, ip: False)
    resp = client.post("/api/manage-link", json={"email": "x@example.com"})
    assert resp.status_code == 400


def test_unsubscribe_deletes_and_renders(client, monkeypatch):
    from backend.services.tokens import make_manage_token

    deleted = []
    monkeypatch.setattr("backend.app.db.unsubscribe", lambda sub_id: deleted.append(sub_id) or None)

    token = make_manage_token("sub-3")
    resp = client.get("/unsubscribe?token=" + token)
    assert resp.status_code == 200
    assert b"unsubscribed" in resp.data.lower()

    # RFC 8058 one-click POST: bare 200, idempotent even after deletion.
    resp = client.post("/unsubscribe?token=" + token)
    assert resp.status_code == 200
    assert deleted == ["sub-3", "sub-3"]
