"""Logging helpers that scrub personally identifiable information (PII).

This is an open-source, public service: subscriber emails and addresses must
never end up in logs. Use :func:`mask_email` whenever logging anything that
could contain user data.
"""

from __future__ import annotations


def mask_email(email: str | None) -> str:
    """Return a masked form of an email safe for logs, e.g. ``j***@e***.com``."""
    if not email or "@" not in email:
        return "<redacted>"
    local, _, domain = email.partition("@")
    domain_name, dot, tld = domain.partition(".")
    masked_local = (local[0] + "***") if local else "***"
    masked_domain = (domain_name[0] + "***") if domain_name else "***"
    return f"{masked_local}@{masked_domain}{dot}{tld}" if dot else f"{masked_local}@{masked_domain}"
