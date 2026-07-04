"""Send street-sweeping reminders at each subscriber's chosen lead time.

Run daily (see .github/workflows/reminders.yml) at ~9:00 AM Chicago time. Each
subscriber picks how many days before a sweep they want the heads-up (1-3).

The City often schedules a block on back-to-back calendar days (e.g. Mon + Tue).
We treat such a run of adjacent days as a single "sweep event" and send exactly
one reminder per event, timed to the subscriber's lead time before the event's
first day, listing every date in the run. Days with a gap between them (e.g. a
Fri + Mon pair split by the weekend) are separate events and get their own
reminders.

Usage:
    python scripts/send_reminders.py            # today + 1..3 days, Chicago time
    python scripts/send_reminders.py --date 2026-06-17   # force one sweep date
"""

from __future__ import annotations

import argparse
from collections import defaultdict
from datetime import date, datetime, timedelta
from zoneinfo import ZoneInfo

import _bootstrap  # noqa: F401

from backend.config import get_settings
from backend.logging_utils import mask_email
from backend.services import db
from backend.services.email import send_reminder_email
from backend.services.tokens import make_manage_token

CHICAGO = ZoneInfo("America/Chicago")

# Supported reminder lead times, in days before the sweep event.
LEAD_TIMES = (1, 2, 3)

# Only sweeps on back-to-back calendar days count as the same event. A gap of
# any size (a weekend between a Fri + Mon pair, a holiday, etc.) starts a new
# event so each gets its own reminder.
CLUSTER_GAP_DAYS = 1


def _cluster(dates: list[date]) -> list[list[date]]:
    """Group sorted dates into runs where consecutive gaps are <= CLUSTER_GAP_DAYS."""
    runs: list[list[date]] = []
    for d in sorted(dates):
        if runs and (d - runs[-1][-1]).days <= CLUSTER_GAP_DAYS:
            runs[-1].append(d)
        else:
            runs.append([d])
    return runs


def _send_one(settings, ward, section, event_dates, when, days_before) -> tuple[int, int]:
    """Email every confirmed subscriber in the zone whose lead time matches. (sent, skipped)."""
    sent = 0
    skipped = 0
    for sub in db.confirmed_subscriptions_for_zone(ward, section):
        if int(sub.get("reminder_days_before", 1)) != days_before:
            continue
        if db.reminder_already_sent(sub["id"], when):
            skipped += 1
            continue
        manage_token = make_manage_token(sub["id"])
        manage_url = f"{settings.public_base_url}/manage?token={manage_token}"
        unsubscribe_url = f"{settings.public_base_url}/unsubscribe?token={manage_token}"
        if send_reminder_email(
            sub["email"], ward, section, event_dates, manage_url, unsubscribe_url, days_before
        ):
            db.record_reminder_sent(sub["id"], when)
            sent += 1
            print(f"  reminded {mask_email(sub['email'])} ({ward}/{section}, {days_before}d)")
    return sent, skipped


def run_scheduled(settings, today: date) -> tuple[int, int]:
    """Cluster upcoming sweeps into events and remind subscribers at their lead time."""
    # Reach back CLUSTER_GAP_DAYS so we can tell whether a sweep on today+lead is
    # the start of a run or a continuation of one that began earlier.
    start = today - timedelta(days=CLUSTER_GAP_DAYS)
    end = today + timedelta(days=max(LEAD_TIMES) + 21)
    rows = db.sweep_dates_between(start, end)

    by_zone: dict[tuple[str, str], list[date]] = defaultdict(list)
    for row in rows:
        by_zone[(row["ward"], row["section"])].append(date.fromisoformat(row["sweep_date"]))

    sent = 0
    skipped = 0
    for (ward, section), dates in by_zone.items():
        for run in _cluster(dates):
            event_start = run[0]
            days_before = (event_start - today).days
            if days_before not in LEAD_TIMES:
                continue
            s, k = _send_one(settings, ward, section, run, event_start, days_before)
            sent += s
            skipped += k
    return sent, skipped


def run_forced(settings, when: date, today: date) -> tuple[int, int]:
    """Admin override: send for one exact date to every confirmed subscriber in that zone."""
    days_before = max(1, (when - today).days)
    sent = 0
    skipped = 0
    for sweep in db.sweep_dates_on(when):
        s, k = _send_one(settings, sweep["ward"], sweep["section"], [when], when, days_before)
        sent += s
        skipped += k
    return sent, skipped


def main() -> None:
    parser = argparse.ArgumentParser(description="Send street-sweeping reminders.")
    parser.add_argument(
        "--date",
        dest="date",
        default=None,
        help="YYYY-MM-DD: force reminders for one sweep date (ignores clustering/lead time)",
    )
    args = parser.parse_args()

    settings = get_settings()
    today = datetime.now(CHICAGO).date()

    # Data minimization: drop signups that never confirmed within 30 days
    # (their confirm tokens expired long ago anyway).
    purged = db.delete_stale_pending(days=30)
    if purged:
        print(f"Purged {purged} stale pending signup(s).")

    if args.date:
        when = date.fromisoformat(args.date)
        print(f"Forcing reminders for sweeps on {when} (all confirmed subscribers) ...")
        sent, skipped = run_forced(settings, when, today)
    else:
        print(f"Clustering sweeps and reminding for events 1-{max(LEAD_TIMES)} days out ...")
        sent, skipped = run_scheduled(settings, today)

    print(f"Done. Sent {sent}, skipped {skipped} already-sent.")


if __name__ == "__main__":
    main()
