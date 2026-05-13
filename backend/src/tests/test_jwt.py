import pytest

def test_generate_jwt_returns_valid_token():
    from backend.src.utils.jwt import generate_jwt
    token = generate_jwt(1)
    assert token is not None
    assert len(token) > 0

def test_verify_jwt_with_valid_token_returns_payload():
    from backend.src.utils.jwt import generate_jwt, verify_jwt
    token = generate_jwt(1)
    payload = verify_jwt(token)
    assert 'user_id' in payload
    assert 'exp' in payload

def test_verify_jwt_with_invalid_token_raises_error():
    from backend.src.utils.jwt import verify_jwt, JWTError
    with pytest.raises(JWTError):
        verify_jwt('invalidtoken')

def test_verify_jwt_with_expired_token_raises_error():
    from backend.src.utils.jwt import generate_jwt, verify_jwt, JWTError
    token = generate_jwt(1, expires_in='-1s')
    with pytest.raises(JWTError):
        verify_jwt(token)