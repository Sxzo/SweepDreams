"""Supabase data access.

Uses the Supabase REST client (PostgREST) which is serverless-friendly: no
persistent DB connections to manage on Vercel. The service-role key is used
server-side only and bypasses Row Level Security; the anon key is never used
here, and RLS denies anonymous access to subscriber data.
"""

from __future__ import annotations

from datetime import UTC, date, datetime, timedelta
from functools import lru_cache
from typing import Any

from postgrest.exceptions import APIError

from backend.config import get_settings
from backend.services.zone_utils import normalize_section, normalize_ward
from supabase import Client, create_client


@lru_cache(maxsize=1)
def get_client() -> Client:
    settings = get_settings()
    if not settings.db_enabled:
        raise RuntimeError("Supabase is not configured (SUPABASE_URL / SUPABASE_SERVICE_KEY).")
    return create_client(settings.supabase_url, settings.supabase_service_key)


def _now_iso() -> str:
    return datetime.now(UTC).isoformat()


# --- subscriptions ---------------------------------------------------------


def get_subscription(subscription_id: str) -> dict[str, Any] | None:
    res = get_client().table("subscriptions").select("*").eq("id", subscription_id).execute()
    rows = res.data or []
    return rows[0] if rows else None


def get_subscription_by_email(email: str) -> dict[str, Any] | None:
    res = (
        get_client().table("subscriptions").select("*").eq("email", email.strip().lower()).execute()
    )
    rows = res.data or []
    return rows[0] if rows else None


def _clamp_days_before(days_before: int | None) -> int:
    """Coerce a reminder lead time to the supported 1..3 day range."""
    try:
        value = int(days_before)  # type: ignore[arg-type]
    except (TypeError, ValueError):
        return 1
    return min(3, max(1, value))


def upsert_pending_subscription(
    email: str, ward: str, section: str, days_before: int = 1
) -> dict[str, Any]:
    """Create or update a *pending* subscription for an email and return the row.

    Confirmed subscribers never reach this function: the subscribe route stages
    their zone change via :func:`stage_zone_change` instead, so it only takes
    effect once the emailed confirmation link is clicked.
    """
    email = email.strip().lower()
    ward = normalize_ward(ward)
    section = normalize_section(section)
    days_before = _clamp_days_before(days_before)
    client = get_client()

    existing = get_subscription_by_email(email)
    if existing is None:
        try:
            res = (
                client.table("subscriptions")
                .insert(
                    {
                        "email": email,
                        "ward": ward,
                        "section": section,
                        "status": "pending",
                        "reminder_days_before": days_before,
                    }
                )
                .execute()
            )
            return res.data[0]
        except APIError:
            # Concurrent signup hit the unique(email) constraint; fall through
            # and update the row the other request just created.
            existing = get_subscription_by_email(email)
            if existing is None:
                raise

    res = (
        client.table("subscriptions")
        .update(
            {
                "ward": ward,
                "section": section,
                "status": "pending",
                "reminder_days_before": days_before,
                "updated_at": _now_iso(),
            }
        )
        .eq("id", existing["id"])
        .execute()
    )
    return res.data[0]


def stage_zone_change(
    subscription_id: str, ward: str, section: str, days_before: int
) -> dict[str, Any] | None:
    """Stage a zone/lead-time change for a confirmed subscriber.

    The live ward/section stay untouched until the emailed confirmation link is
    clicked (:func:`apply_pending_change`), so a stranger who knows the email
    can't silently redirect someone's reminders.
    """
    res = (
        get_client()
        .table("subscriptions")
        .update(
            {
                "pending_ward": normalize_ward(ward),
                "pending_section": normalize_section(section),
                "pending_days_before": _clamp_days_before(days_before),
                "updated_at": _now_iso(),
            }
        )
        .eq("id", subscription_id)
        .execute()
    )
    rows = res.data or []
    return rows[0] if rows else None


def apply_pending_change(subscription_id: str) -> dict[str, Any] | None:
    """Apply a staged zone change and clear it. Idempotent on repeat clicks."""
    sub = get_subscription(subscription_id)
    if not sub:
        return None
    if not sub.get("pending_ward"):
        return sub
    res = (
        get_client()
        .table("subscriptions")
        .update(
            {
                "ward": sub["pending_ward"],
                "section": sub["pending_section"],
                "reminder_days_before": _clamp_days_before(sub.get("pending_days_before")),
                "pending_ward": None,
                "pending_section": None,
                "pending_days_before": None,
                "updated_at": _now_iso(),
            }
        )
        .eq("id", subscription_id)
        .execute()
    )
    rows = res.data or []
    return rows[0] if rows else None


def confirm_subscription(subscription_id: str) -> dict[str, Any] | None:
    res = (
        get_client()
        .table("subscriptions")
        .update(
            {
                "status": "confirmed",
                "confirmed_at": _now_iso(),
                "updated_at": _now_iso(),
            }
        )
        .eq("id", subscription_id)
        .execute()
    )
    rows = res.data or []
    return rows[0] if rows else None


def update_zone(subscription_id: str, ward: str, section: str) -> dict[str, Any] | None:
    """Direct zone update from the manage page (already authenticated by the
    manage token), so it also supersedes any staged change."""
    res = (
        get_client()
        .table("subscriptions")
        .update(
            {
                "ward": normalize_ward(ward),
                "section": normalize_section(section),
                "pending_ward": None,
                "pending_section": None,
                "pending_days_before": None,
                "updated_at": _now_iso(),
            }
        )
        .eq("id", subscription_id)
        .execute()
    )
    rows = res.data or []
    return rows[0] if rows else None


def update_reminder_days(subscription_id: str, days_before: int) -> dict[str, Any] | None:
    res = (
        get_client()
        .table("subscriptions")
        .update(
            {
                "reminder_days_before": _clamp_days_before(days_before),
                "updated_at": _now_iso(),
            }
        )
        .eq("id", subscription_id)
        .execute()
    )
    rows = res.data or []
    return rows[0] if rows else None


def unsubscribe(subscription_id: str) -> dict[str, Any] | None:
    """Delete the subscription outright (the fine print promises we drop it).

    ``sent_reminders`` rows cascade via the foreign key. Idempotent: a repeat
    one-click unsubscribe for an already-deleted row simply returns None.
    """
    res = get_client().table("subscriptions").delete().eq("id", subscription_id).execute()
    rows = res.data or []
    return rows[0] if rows else None


def delete_stale_pending(days: int = 30) -> int:
    """Purge never-confirmed signups older than ``days`` (data minimization)."""
    cutoff = datetime.now(UTC) - timedelta(days=days)
    res = (
        get_client()
        .table("subscriptions")
        .delete()
        .eq("status", "pending")
        .lt("created_at", cutoff.isoformat())
        .execute()
    )
    return len(res.data or [])


def confirmed_subscriptions_for_zone(ward: str, section: str) -> list[dict[str, Any]]:
    res = (
        get_client()
        .table("subscriptions")
        .select("*")
        .eq("status", "confirmed")
        .eq("ward", normalize_ward(ward))
        .eq("section", normalize_section(section))
        .execute()
    )
    return res.data or []


# --- sweep_dates -----------------------------------------------------------


def upcoming_sweep_dates(ward: str, section: str, limit: int = 4) -> list[date]:
    today = date.today().isoformat()
    res = (
        get_client()
        .table("sweep_dates")
        .select("sweep_date")
        .eq("ward", normalize_ward(ward))
        .eq("section", normalize_section(section))
        .gte("sweep_date", today)
        .order("sweep_date")
        .limit(limit)
        .execute()
    )
    return [date.fromisoformat(r["sweep_date"]) for r in (res.data or [])]


def season_sweep_dates(ward: str, section: str, year: int) -> list[date]:
    start = date(year, 1, 1).isoformat()
    end = date(year, 12, 31).isoformat()
    res = (
        get_client()
        .table("sweep_dates")
        .select("sweep_date")
        .eq("ward", normalize_ward(ward))
        .eq("section", normalize_section(section))
        .gte("sweep_date", start)
        .lte("sweep_date", end)
        .order("sweep_date")
        .execute()
    )
    return [date.fromisoformat(r["sweep_date"]) for r in (res.data or [])]


def sweep_dates_on(target: date) -> list[dict[str, Any]]:
    res = (
        get_client()
        .table("sweep_dates")
        .select("ward, section, sweep_date")
        .eq("sweep_date", target.isoformat())
        .execute()
    )
    return res.data or []


def sweep_dates_between(start: date, end: date) -> list[dict[str, Any]]:
    """All sweeps with ``start <= sweep_date <= end`` (inclusive), ordered.

    Used by the reminder job to cluster each zone's sweeps into single events.
    """
    res = (
        get_client()
        .table("sweep_dates")
        .select("ward, section, sweep_date")
        .gte("sweep_date", start.isoformat())
        .lte("sweep_date", end.isoformat())
        .order("sweep_date")
        .execute()
    )
    return res.data or []


def replace_sweep_dates(rows: list[dict[str, Any]], year: int) -> int:
    """Replace all sweep_dates for ``year`` with ``rows`` (idempotent ingest)."""
    client = get_client()
    start = date(year, 1, 1).isoformat()
    end = date(year, 12, 31).isoformat()
    client.table("sweep_dates").delete().gte("sweep_date", start).lte("sweep_date", end).execute()
    inserted = 0
    for i in range(0, len(rows), 500):
        chunk = rows[i : i + 500]
        client.table("sweep_dates").insert(chunk).execute()
        inserted += len(chunk)
    return inserted


# --- sent_reminders --------------------------------------------------------


def reminder_already_sent(subscription_id: str, sweep_date: date) -> bool:
    res = (
        get_client()
        .table("sent_reminders")
        .select("id")
        .eq("subscription_id", subscription_id)
        .eq("sweep_date", sweep_date.isoformat())
        .execute()
    )
    return bool(res.data)


def record_reminder_sent(subscription_id: str, sweep_date: date) -> None:
    get_client().table("sent_reminders").insert(
        {"subscription_id": subscription_id, "sweep_date": sweep_date.isoformat()}
    ).execute()
