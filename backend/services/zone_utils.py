"""Helpers for normalizing Chicago ward/section identifiers.

The City datasets zero-pad ward and section to two digits (e.g. ward ``"04"``,
section ``"13"``). We normalize everywhere so lookups always match.
"""

from __future__ import annotations


def normalize_ward(ward: str | int) -> str:
    return str(ward).strip().zfill(2)


def normalize_section(section: str | int) -> str:
    return str(section).strip().zfill(2)


def zone_label(ward: str, section: str) -> str:
    return f"Ward {int(ward)}, Section {int(section)}"
