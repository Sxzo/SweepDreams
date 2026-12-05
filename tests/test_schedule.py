from datetime import date

from backend.services.schedule import (
    expand_dates,
    format_date,
    month_to_number,
    parse_days,
    season_return_year,
)


def test_season_return_year_is_none_during_sweeping_season():
    assert season_return_year(date(2026, 4, 1)) is None
    assert season_return_year(date(2026, 11, 30)) is None


def test_season_return_year_points_at_next_april():
    assert season_return_year(date(2026, 12, 1)) == 2027
    assert season_return_year(date(2027, 3, 31)) == 2027


def test_parse_days_basic():
    assert parse_days("1,2") == [1, 2]
    assert parse_days(" 13 , 14 ") == [13, 14]


def test_parse_days_handles_junk_and_empty():
    assert parse_days(None) == []
    assert parse_days("") == []
    assert parse_days("abc,5,99") == [5]  # 99 is out of range, abc ignored


def test_month_to_number_from_number_and_name():
    assert month_to_number("APRIL", "4") == 4
    assert month_to_number("June", None) == 6
    assert month_to_number(None, "11") == 11
    assert month_to_number("nonsense", None) is None


def test_expand_dates_skips_invalid_days():
    # April has 30 days; day 31 must be skipped.
    assert expand_dates(2026, 4, [1, 31]) == [date(2026, 4, 1)]


def test_format_date_is_platform_independent():
    assert format_date(date(2026, 6, 7)) == "Sunday, June 7"
