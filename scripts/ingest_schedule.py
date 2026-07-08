"""Ingest the Chicago street-sweeping schedule into the sweep_dates table.

Source: schedule dataset ``u5ai-3efk`` (ward, section, month, day list). We
expand each row into concrete calendar dates for the configured year and
replace that year's rows in Supabase (idempotent).

Usage:
    python scripts/ingest_schedule.py            # uses SCHEDULE_YEAR env
    python scripts/ingest_schedule.py --year 2026
"""

from __future__ import annotations

import argparse

import _bootstrap  # noqa: F401
import requests

from backend.config import get_settings
from backend.services import db
from backend.services.schedule import expand_dates, month_to_number, parse_days
from backend.services.zone_utils import normalize_section, normalize_ward

DATASET_ID = "u5ai-3efk"
JSON_URL = f"https://data.cityofchicago.org/resource/{DATASET_ID}.json"
PAGE_SIZE = 1000


def fetch_all_rows() -> list[dict]:
    rows: list[dict] = []
    offset = 0
    while True:
        resp = requests.get(
            JSON_URL,
            params={"$limit": PAGE_SIZE, "$offset": offset, "$order": ":id"},
            timeout=60,
        )
        resp.raise_for_status()
        page = resp.json()
        if not page:
            break
        rows.extend(page)
        offset += PAGE_SIZE
    return rows


def build_sweep_rows(raw_rows: list[dict], year: int) -> list[dict]:
    seen: set[tuple[str, str, str]] = set()
    out: list[dict] = []
    for row in raw_rows:
        ward = row.get("ward")
        section = row.get("section")
        if ward is None or section is None:
            continue
        month = month_to_number(row.get("month_name"), row.get("month_number"))
        if not month:
            continue
        for d in expand_dates(year, month, parse_days(row.get("dates"))):
            key = (normalize_ward(ward), normalize_section(section), d.isoformat())
            if key in seen:
                continue
            seen.add(key)
            out.append({"ward": key[0], "section": key[1], "sweep_date": key[2]})
    return out


def main() -> None:
    parser = argparse.ArgumentParser(description="Ingest Chicago street-sweeping schedule.")
    parser.add_argument("--year", type=int, default=get_settings().schedule_year)
    args = parser.parse_args()

    print(f"Fetching schedule rows from {JSON_URL} ...")
    raw = fetch_all_rows()
    print(f"  {len(raw)} raw schedule rows")

    rows = build_sweep_rows(raw, args.year)
    print(f"  expanded into {len(rows)} sweep dates for {args.year}")

    inserted = db.replace_sweep_dates(rows, args.year)
    print(f"Loaded {inserted} sweep dates into Supabase for {args.year}.")


if __name__ == "__main__":
    main()
