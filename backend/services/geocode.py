"""Address geocoding for Chicago street-sweeping zone lookup (no API key).

Primary source is the City of Chicago's official ``AddressPoints`` ArcGIS
GeocodeServer, which snaps to real rooftop address points. That precision
matters here: zone (ward/section) boundaries often run down the middle of a
block, and the US Census "onelineaddress" geocoder only interpolates along the
street centerline, which can land an address tens of meters off — on the wrong
side of a boundary. We fall back to the Census geocoder if the city service is
unavailable or doesn't recognize the address.
"""

from __future__ import annotations

import logging
from dataclasses import dataclass

import requests

logger = logging.getLogger(__name__)

# City of Chicago official address-point geocoder (rooftop accuracy, keyless).
_CHICAGO_GEOCODER = "https://gisapps.chicago.gov/arcgis/rest/services/AddressPoints/GeocodeServer"
# Reject low-confidence ArcGIS matches (score is 0-100).
_MIN_SCORE = 80

# US Census geocoder — fallback only (centerline interpolation, US-wide).
_CENSUS_URL = "https://geocoding.geo.census.gov/geocoder/locations/onelineaddress"
_BENCHMARK = "Public_AR_Current"

_TIMEOUT = 8


@dataclass(frozen=True)
class GeocodeResult:
    lat: float
    lng: float
    matched_address: str


def geocode_address(address: str) -> GeocodeResult | None:
    """Geocode a free-form Chicago address. Returns None if it can't be located.

    Tries the City's rooftop geocoder first, then the Census centerline
    geocoder (biased to Chicago) as a fallback.
    """
    query = address.strip()
    if not query:
        return None

    result = _chicago_geocode(query)
    if result is not None:
        return result
    return _census_geocode(query)


def _chicago_geocode(query: str) -> GeocodeResult | None:
    try:
        resp = requests.get(
            f"{_CHICAGO_GEOCODER}/findAddressCandidates",
            params={"SingleLine": query, "f": "json", "outSR": 4326, "maxLocations": 1},
            timeout=_TIMEOUT,
        )
        resp.raise_for_status()
        candidates = resp.json().get("candidates", [])
    except (requests.RequestException, ValueError) as exc:
        # Never log the raw address (PII); log only the failure type.
        logger.warning("Chicago geocode failed: %s", type(exc).__name__)
        return None

    if not candidates:
        return None
    best = candidates[0]
    if best.get("score", 0) < _MIN_SCORE:
        return None
    loc = best.get("location", {})
    try:
        return GeocodeResult(
            lat=float(loc["y"]),
            lng=float(loc["x"]),
            matched_address=best.get("address", ""),
        )
    except (KeyError, TypeError, ValueError):
        return None


def _census_geocode(query: str) -> GeocodeResult | None:
    if "chicago" not in query.lower():
        query = f"{query}, Chicago, IL"
    try:
        resp = requests.get(
            _CENSUS_URL,
            params={"address": query, "benchmark": _BENCHMARK, "format": "json"},
            timeout=_TIMEOUT,
        )
        resp.raise_for_status()
        matches = resp.json().get("result", {}).get("addressMatches", [])
    except (requests.RequestException, ValueError) as exc:
        logger.warning("Geocoding request failed: %s", type(exc).__name__)
        return None

    if not matches:
        return None
    best = matches[0]
    coords = best.get("coordinates", {})
    try:
        return GeocodeResult(
            lat=float(coords["y"]),
            lng=float(coords["x"]),
            matched_address=best.get("matchedAddress", ""),
        )
    except (KeyError, TypeError, ValueError):
        return None


def suggest_addresses(query: str, limit: int = 5) -> list[str]:
    """Return up to ``limit`` Chicago address suggestions for autocomplete.

    Uses the City's keyless ArcGIS ``suggest`` endpoint. Returns an empty list
    for short/empty queries or any request error. Deduped, order preserved.
    """
    q = (query or "").strip()
    if len(q) < 4:
        return []

    try:
        resp = requests.get(
            f"{_CHICAGO_GEOCODER}/suggest",
            params={"text": q, "f": "json"},
            timeout=_TIMEOUT,
        )
        resp.raise_for_status()
        raw = resp.json().get("suggestions", [])
    except (requests.RequestException, ValueError) as exc:
        # Never log the raw address (PII); log only the failure type.
        logger.warning("Address suggest request failed: %s", type(exc).__name__)
        return []

    suggestions: list[str] = []
    seen: set[str] = set()
    for item in raw:
        addr = item.get("text", "")
        if addr and addr not in seen:
            seen.add(addr)
            suggestions.append(addr)
        if len(suggestions) >= limit:
            break
    return suggestions
