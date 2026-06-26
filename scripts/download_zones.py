"""Download Chicago street-sweeping zone polygons into backend/data/zones.geojson.

Source: the City's spatial dataset ``2r7q-emq3`` (the map ``nk6s-cie5`` is a
derived view of it). We keep only the geometry plus ``ward``/``section`` so the
bundled file stays as small as possible.

Usage:
    python scripts/download_zones.py
"""

from __future__ import annotations

import json
from pathlib import Path

import _bootstrap  # noqa: F401
import requests

DATASET_ID = "2r7q-emq3"
GEOJSON_URL = f"https://data.cityofchicago.org/resource/{DATASET_ID}.geojson"
PAGE_SIZE = 1000
OUTPUT = Path(__file__).resolve().parent.parent / "backend" / "data" / "zones.geojson"


def fetch_all_features() -> list[dict]:
    features: list[dict] = []
    offset = 0
    while True:
        resp = requests.get(
            GEOJSON_URL,
            params={"$limit": PAGE_SIZE, "$offset": offset, "$order": ":id"},
            timeout=60,
        )
        resp.raise_for_status()
        page = resp.json().get("features", [])
        if not page:
            break
        features.extend(page)
        offset += PAGE_SIZE
        print(f"  fetched {len(features)} features...")
    return features


def slim(feature: dict) -> dict | None:
    geom = feature.get("geometry")
    props = feature.get("properties", {})
    ward = props.get("ward")
    section = props.get("section")
    if not geom or ward is None or section is None:
        return None
    return {
        "type": "Feature",
        "geometry": geom,
        "properties": {"ward": str(ward).zfill(2), "section": str(section).zfill(2)},
    }


def main() -> None:
    print(f"Downloading zones from {GEOJSON_URL} ...")
    raw = fetch_all_features()
    slimmed = [f for f in (slim(x) for x in raw) if f is not None]
    collection = {"type": "FeatureCollection", "features": slimmed}

    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    with OUTPUT.open("w", encoding="utf-8") as fh:
        json.dump(collection, fh)
    print(f"Wrote {len(slimmed)} zones to {OUTPUT}")


if __name__ == "__main__":
    main()
