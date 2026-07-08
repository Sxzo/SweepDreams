import json

import pytest

from backend.services import zones


@pytest.fixture
def fake_zones(tmp_path, monkeypatch):
    # A unit square covering lng 0..1, lat 0..1 tagged as ward 07 / section 03.
    square = {
        "type": "FeatureCollection",
        "features": [
            {
                "type": "Feature",
                "geometry": {
                    "type": "Polygon",
                    "coordinates": [[[0, 0], [1, 0], [1, 1], [0, 1], [0, 0]]],
                },
                "properties": {"ward": "7", "section": "3"},
            }
        ],
    }
    path = tmp_path / "zones.geojson"
    path.write_text(json.dumps(square), encoding="utf-8")
    monkeypatch.setattr(zones, "DATA_PATH", path)
    zones._load_index.cache_clear()
    yield
    zones._load_index.cache_clear()


def test_point_inside_returns_normalized_zone(fake_zones):
    zone = zones.find_zone(lat=0.5, lng=0.5)
    assert zone is not None
    assert zone.ward == "07"
    assert zone.section == "03"


def test_point_outside_returns_none(fake_zones):
    assert zones.find_zone(lat=5.0, lng=5.0) is None


def test_geometry_for_returns_shape_and_bounds(fake_zones):
    shape = zones.geometry_for("7", "3")
    assert shape is not None
    assert shape["geometry"]["type"] == "Polygon"
    # Leaflet bounds: [[south, west], [north, east]] for the unit square.
    assert shape["bounds"] == [[0.0, 0.0], [1.0, 1.0]]


def test_geometry_for_unknown_returns_none(fake_zones):
    assert zones.geometry_for("99", "99") is None


def test_ward_outline_returns_shape(fake_zones):
    zones.ward_outline.cache_clear()
    shape = zones.ward_outline("7")
    assert shape is not None
    assert shape["geometry"]["type"] in ("Polygon", "MultiPolygon")
    assert shape["bounds"] == [[0.0, 0.0], [1.0, 1.0]]
    zones.ward_outline.cache_clear()
