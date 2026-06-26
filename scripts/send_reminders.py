"""Send "evening before" street-sweeping reminders.

Run daily (see .github/workflows/reminders.yml). For each sweep happening
tomorrow (Chicago time), email every confirmed subscriber in that zone exactly
once, using the sent_reminders table for idempotency.

Usage:
    python scripts/send_reminders.py            # tomorrow, Chicago time
    python scripts/send_reminders.py --date 2026-06-17
"""

from __future__ import annotations

import argparse
from datetime import date, datetime, timedelta
from zoneinfo import ZoneInfo

import _bootstrap  # noqa: F401

from backend.config import get_settings
from backend.logging_utils import mask_email
from backend.services import db
from backend.services.email import send_reminder_email
from backend.services.tokens import make_manage_token

CHICAGO = ZoneInfo("America/Chicago")


def target_date(arg: str | None) -> date:
    if arg:
        return date.fromisoformat(arg)
    return (datetime.now(CHICAGO) + timedelta(days=1)).date()


def main() -> None:
    parser = argparse.ArgumentParser(description="Send evening-before sweep reminders.")
    parser.add_argument("--date", dest="date", default=None, help="YYYY-MM-DD (defaults tomorrow)")
    args = parser.parse_args()

    settings = get_settings()
    when = target_date(args.date)
    print(f"Sending reminders for sweeps on {when} ...")

    sweeps = db.sweep_dates_on(when)
    if not sweeps:
        print("No sweeps scheduled. Nothing to do.")
        return

    sent = 0
    skipped = 0
    for sweep in sweeps:
        ward, section = sweep["ward"], sweep["section"]
        for sub in db.confirmed_subscriptions_for_zone(ward, section):
            if db.reminder_already_sent(sub["id"], when):
                skipped += 1
                continue
            manage_token = make_manage_token(sub["id"])
            manage_url = f"{settings.public_base_url}/manage?token={manage_token}"
            unsubscribe_url = f"{settings.public_base_url}/unsubscribe?token={manage_token}"
            if send_reminder_email(sub["email"], ward, section, when, manage_url, unsubscribe_url):
                db.record_reminder_sent(sub["id"], when)
                sent += 1
                print(f"  reminded {mask_email(sub['email'])} ({ward}/{section})")

    print(f"Done. Sent {sent}, skipped {skipped} already-sent.")


if __name__ == "__main__":
    main()
