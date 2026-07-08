"""Stateless signed tokens for passwordless confirm / manage links.

Tokens are signed with ``FLASK_SECRET_KEY`` via itsdangerous and carry only a
subscription id plus a purpose salt. Nothing sensitive is stored in the token,
and no token is persisted in the database.
"""

from __future__ import annotations

from itsdangerous import BadSignature, SignatureExpired, URLSafeTimedSerializer

from backend.config import get_settings

PURPOSE_CONFIRM = "confirm-subscription"
PURPOSE_MANAGE = "manage-subscription"
PURPOSE_STATUS = "status-subscription"
PURPOSE_CHANGE = "confirm-zone-change"

# Confirmation links expire; management links are long-lived so they keep
# working in every reminder email.
CONFIRM_MAX_AGE_SECONDS = 60 * 60 * 24 * 7  # 7 days
# Zone-change confirmations expire like signup confirmations.
CHANGE_MAX_AGE_SECONDS = 60 * 60 * 24 * 7  # 7 days
MANAGE_MAX_AGE_SECONDS = 60 * 60 * 24 * 365 * 5  # 5 years
# Status tokens only back the post-signup "waiting for confirmation" poll, so
# they live just long enough for someone to click the email in a sitting.
STATUS_MAX_AGE_SECONDS = 60 * 60 * 24  # 1 day


def _serializer(purpose: str) -> URLSafeTimedSerializer:
    return URLSafeTimedSerializer(get_settings().secret_key, salt=purpose)


def make_token(subscription_id: str, purpose: str) -> str:
    return _serializer(purpose).dumps(subscription_id)


def read_token(token: str, purpose: str, max_age: int) -> str | None:
    """Return the subscription id if the token is valid and unexpired, else None."""
    try:
        return _serializer(purpose).loads(token, max_age=max_age)
    except (BadSignature, SignatureExpired):
        return None


def make_confirm_token(subscription_id: str) -> str:
    return make_token(subscription_id, PURPOSE_CONFIRM)


def make_manage_token(subscription_id: str) -> str:
    return make_token(subscription_id, PURPOSE_MANAGE)


def make_status_token(subscription_id: str) -> str:
    return make_token(subscription_id, PURPOSE_STATUS)


def make_change_token(subscription_id: str) -> str:
    return make_token(subscription_id, PURPOSE_CHANGE)


def read_confirm_token(token: str) -> str | None:
    return read_token(token, PURPOSE_CONFIRM, CONFIRM_MAX_AGE_SECONDS)


def read_manage_token(token: str) -> str | None:
    return read_token(token, PURPOSE_MANAGE, MANAGE_MAX_AGE_SECONDS)


def read_status_token(token: str) -> str | None:
    return read_token(token, PURPOSE_STATUS, STATUS_MAX_AGE_SECONDS)


def read_change_token(token: str) -> str | None:
    return read_token(token, PURPOSE_CHANGE, CHANGE_MAX_AGE_SECONDS)
