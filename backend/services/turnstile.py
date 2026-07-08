"""Cloudflare Turnstile verification (free, privacy-friendly CAPTCHA).

If Turnstile is not configured (local dev), verification is skipped so the app
remains runnable without external services.
"""

from __future__ import annotations

import logging

import requests

from backend.config import get_settings

logger = logging.getLogger(__name__)

_VERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify"
_TIMEOUT = 6


def verify_turnstile(token: str | None, remote_ip: str | None = None) -> bool:
    settings = get_settings()
    if not settings.turnstile_enabled:
        logger.warning("Turnstile not configured; skipping CAPTCHA verification.")
        return True

    if not token:
        return False

    payload = {"secret": settings.turnstile_secret, "response": token}
    if remote_ip:
        payload["remoteip"] = remote_ip

    try:
        resp = requests.post(_VERIFY_URL, data=payload, timeout=_TIMEOUT)
        resp.raise_for_status()
        return bool(resp.json().get("success"))
    except (requests.RequestException, ValueError) as exc:
        logger.warning("Turnstile verification failed: %s", type(exc).__name__)
        return False
