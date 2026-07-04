"""Resolve a lat/lng point to a Chicago street-sweeping zone (ward + section).

Loads the bundled ``data/zones.geojson`` once and builds a shapely STRtree
spatial index for fast point-in-polygon lookups.
"""

from __future__ import annotations

import json
import logging
from dataclasses import dataclass
from functools import lru_cache
from pathlib import Path

from shapely.geometry import Point, mapping, shape
from shapely.ops import unary_union
from shapely.strtree import STRtree

from backend.services.zone_utils import normalize_section, normalize_ward

logger = logging.getLogger(__name__)

DATA_PATH = Path(__file__).resolve().parent.parent / "data" / "zones.geojson"


@dataclass(frozen=True)
class Zone:
    ward: str
    section: str


@dataclass
class _ZoneIndex:
    tree: STRtree
    geometries: list
    zones: list[Zone]


@lru_cache(maxsize=1)
def _load_index() -> _ZoneIndex:
    if not DATA_PATH.exists():
        raise FileNotFoundError(
            f"Missing zones data at {DATA_PATH}. Run scripts/download_zones.py first."
        )
    with DATA_PATH.open("r", encoding="utf-8") as fh:
        data = json.load(fh)

    geometries = []
    zones: list[Zone] = []
    for feature in data.get("features", []):
        geom = feature.get("geometry")
        props = feature.get("properties", {})
        if not geom or props.get("ward") is None or props.get("section") is None:
            continue
        geometries.append(shape(geom))
        zones.append(
            Zone(
                ward=normalize_ward(props["ward"]),
                section=normalize_section(props["section"]),
            )
        )

    logger.info("Loaded %d street-sweeping zones", len(zones))
    return _ZoneIndex(tree=STRtree(geometries), geometries=geometries, zones=zones)


def find_zone(lat: float, lng: float) -> Zone | None:
    """Return the zone containing the point, or None if it isn't in Chicago."""
    index = _load_index()
    point = Point(lng, lat)  # GeoJSON is (lng, lat)
    for idx in index.tree.query(point):
        if index.geometries[idx].contains(point):
            return index.zones[idx]
    return None


def _leaflet_bounds(geom) -> list[list[float]]:
    """shapely bounds (minx, miny, maxx, maxy) -> Leaflet [[south, west], [north, east]]."""
    minx, miny, maxx, maxy = geom.bounds
    return [[miny, minx], [maxy, maxx]]


def geometry_for(ward: str, section: str) -> dict | None:
    """Return ``{geometry, bounds}`` for one ward/section, or None if unknown.

    ``geometry`` is a GeoJSON geometry mapping; ``bounds`` is Leaflet-ready
    ``[[south, west], [north, east]]``.
    """
    ward = normalize_ward(ward)
    section = normalize_section(section)
    index = _load_index()
    for geom, zone in zip(index.geometries, index.zones, strict=False):
        if zone.ward == ward and zone.section == section:
            return {"geometry": mapping(geom), "bounds": _leaflet_bounds(geom)}
    return None


@lru_cache(maxsize=64)
def ward_outline(ward: str) -> dict | None:
    """Return ``{geometry, bounds}`` for a whole ward (its sections dissolved).

    The dissolved boundary is lightly simplified to keep the payload small; used
    by the decorative hero map. Returns None if the ward is unknown.
    """
    ward = normalize_ward(ward)
    index = _load_index()
    parts = [
        geom for geom, zone in zip(index.geometries, index.zones, strict=False) if zone.ward == ward
    ]
    if not parts:
        return None
    merged = unary_union(parts)
    simplified = merged.simplify(0.0008, preserve_topology=True)
    if simplified.is_empty:
        simplified = merged
    return {"geometry": mapping(simplified), "bounds": _leaflet_bounds(merged)}
