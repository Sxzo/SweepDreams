"""Test configuration: set deterministic env vars before importing the app."""

import os

os.environ.setdefault("FLASK_SECRET_KEY", "test-secret-key-not-for-production")
os.environ.setdefault("PUBLIC_BASE_URL", "http://localhost:5000")
os.environ.setdefault("TURNSTILE_SITE_KEY", "")
os.environ.setdefault("TURNSTILE_SECRET", "")

import pytest  # noqa: E402

from backend.app import create_app  # noqa: E402


@pytest.fixture
def app():
    return create_app(testing=True)


@pytest.fixture
def client(app):
    return app.test_client()
