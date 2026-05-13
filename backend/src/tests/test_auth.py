import pytest

def test_auth_middleware_allows_valid_bearer_token():
    from backend.src.middlewares.auth import authenticateJWT
    request = type('Request', (), {'headers': {'Authorization': 'Bearer valid_token'}})()
    result = authenticateJWT(request)
    assert result.user_attached == True

def test_auth_middleware_rejects_missing_token():
    from backend.src.middlewares.auth import authenticateJWT, HTTPException
    request = type('Request', (), {'headers': {}})()
    with pytest.raises(HTTPException) as exc_info:
        authenticateJWT(request)
    assert exc_info.value.status_code == 401

def test_auth_middleware_rejects_invalid_token():
    from backend.src.middlewares.auth import authenticateJWT, HTTPException
    request = type('Request', (), {'headers': {'Authorization': 'Bearer invalidtoken'}})()
    with pytest.raises(HTTPException) as exc_info:
        authenticateJWT(request)
    assert exc_info.value.status_code == 401