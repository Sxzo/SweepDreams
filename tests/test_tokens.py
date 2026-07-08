from backend.services import tokens


def test_confirm_token_round_trip():
    token = tokens.make_confirm_token("abc-123")
    assert tokens.read_confirm_token(token) == "abc-123"


def test_manage_token_round_trip():
    token = tokens.make_manage_token("abc-123")
    assert tokens.read_manage_token(token) == "abc-123"


def test_status_token_round_trip():
    token = tokens.make_status_token("abc-123")
    assert tokens.read_status_token(token) == "abc-123"


def test_purpose_is_not_interchangeable():
    confirm = tokens.make_confirm_token("abc-123")
    # A confirm token must not validate as a manage or status token (different salt).
    assert tokens.read_manage_token(confirm) is None
    assert tokens.read_status_token(confirm) is None


def test_tampered_token_is_rejected():
    token = tokens.make_confirm_token("abc-123")
    assert tokens.read_confirm_token(token + "x") is None
