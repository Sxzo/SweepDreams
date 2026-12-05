"""Pure helpers for turning the City schedule into concrete calendar dates.

The Chicago schedule dataset (u5ai-3efk) gives a month and a comma-separated
list of day-of-month values per ward/section. These helpers expand that into
concrete ``date`` objects and format them for display. Kept dependency-free so
they are trivially unit-testable.
"""

from __future__ import annotations

from datetime import date

MONTH_NAME_TO_NUMBER = {
    "JANUARY": 1,
    "FEBRUARY": 2,
    "MARCH": 3,
    "APRIL": 4,
    "MAY": 5,
    "JUNE": 6,
    "JULY": 7,
    "AUGUST": 8,
    "SEPTEMBER": 9,
    "OCTOBER": 10,
    "NOVEMBER": 11,
    "DECEMBER": 12,
}


SEASON_FIRST_MONTH = 4
SEASON_LAST_MONTH = 11


def season_return_year(today: date) -> int | None:
    """Year sweeping resumes if ``today`` is in the off-season, else ``None``."""
    if SEASON_FIRST_MONTH <= today.month <= SEASON_LAST_MONTH:
        return None
    return today.year + 1 if today.month > SEASON_LAST_MONTH else today.year


def parse_days(raw: str | None) -> list[int]:
    """Parse a ``"1,2"`` style day list into integers, ignoring junk."""
    if not raw:
        return []
    days: list[int] = []
    for part in str(raw).split(","):
        part = part.strip()
        if part.isdigit():
            day = int(part)
            if 1 <= day <= 31:
                days.append(day)
    return days


def month_to_number(month_name: str | None, month_number: str | int | None) -> int | None:
    if month_number is not None and str(month_number).strip().isdigit():
        num = int(str(month_number).strip())
        if 1 <= num <= 12:
            return num
    if month_name:
        return MONTH_NAME_TO_NUMBER.get(month_name.strip().upper())
    return None


def expand_dates(year: int, month: int, days: list[int]) -> list[date]:
    """Build valid ``date`` objects, skipping impossible days (e.g. Apr 31)."""
    result: list[date] = []
    for day in days:
        try:
            result.append(date(year, month, day))
        except ValueError:
            continue
    return result


def format_date(value: date) -> str:
    """Human-friendly date, e.g. ``Tuesday, June 17`` (platform-independent)."""
    return f"{value.strftime('%A, %B')} {value.day}"
