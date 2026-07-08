"""Centralized configuration loaded from environment variables.

Secrets are NEVER hard-coded. Everything comes from the environment so the
public repo stays clean. ``Settings.validate`` fails loudly when required
values are missing in production.
"""

from __future__ import annotations

import os
from dataclasses import dataclass, field
from functools import lru_cache

from dotenv import load_dotenv

load_dotenv()


class ConfigError(RuntimeError):
    """Raised when required configuration is missing."""


@dataclass(frozen=True)
class Settings:
    secret_key: str = field(default_factory=lambda: os.environ.get("FLASK_SECRET_KEY", ""))
    public_base_url: str = field(
        default_factory=lambda: os.environ.get("PUBLIC_BASE_URL", "http://localhost:5000").rstrip(
            "/"
        )
    )

    supabase_url: str = field(default_factory=lambda: os.environ.get("SUPABASE_URL", ""))
    supabase_service_key: str = field(
        default_factory=lambda: os.environ.get("SUPABASE_SERVICE_KEY", "")
    )

    resend_api_key: str = field(default_factory=lambda: os.environ.get("RESEND_API_KEY", ""))
    email_from: str = field(
        default_factory=lambda: os.environ.get("EMAIL_FROM", "SweepDreams <info@sweepdreams.org>")
    )

    # Physical mailing address shown in email footers (CAN-SPAM requirement).
    email_sender_address: str = field(
        default_factory=lambda: os.environ.get("EMAIL_SENDER_ADDRESS", "SweepDreams, Chicago, IL")
    )

    turnstile_site_key: str = field(
        default_factory=lambda: os.environ.get("TURNSTILE_SITE_KEY", "")
    )
    turnstile_secret: str = field(default_factory=lambda: os.environ.get("TURNSTILE_SECRET", ""))

    ratelimit_storage_uri: str = field(
        default_factory=lambda: os.environ.get("RATELIMIT_STORAGE_URI", "memory://")
    )

    schedule_year: int = field(default_factory=lambda: int(os.environ.get("SCHEDULE_YEAR", "2026")))

    @property
    def turnstile_enabled(self) -> bool:
        return bool(self.turnstile_site_key and self.turnstile_secret)

    @property
    def email_enabled(self) -> bool:
        return bool(self.resend_api_key)

    @property
    def db_enabled(self) -> bool:
        return bool(self.supabase_url and self.supabase_service_key)

    def validate(self, *, strict: bool) -> None:
        """Validate configuration.

        In strict (production) mode, missing core values raise immediately so a
        misconfigured deploy fails fast instead of leaking errors at runtime.
        """
        missing = []
        if not self.secret_key:
            missing.append("FLASK_SECRET_KEY")
        if not self.public_base_url or "localhost" in self.public_base_url:
            # Every email link and the email header logo are built from this;
            # the localhost fallback silently breaks all outgoing mail.
            missing.append("PUBLIC_BASE_URL")
        if not self.db_enabled:
            missing.append("SUPABASE_URL/SUPABASE_SERVICE_KEY")
        if not self.email_enabled:
            missing.append("RESEND_API_KEY")
        if not self.turnstile_enabled:
            missing.append("TURNSTILE_SITE_KEY/TURNSTILE_SECRET")

        if missing and strict:
            raise ConfigError("Missing required environment variables: " + ", ".join(missing))


@lru_cache(maxsize=1)
def get_settings() -> Settings:
    return Settings()
