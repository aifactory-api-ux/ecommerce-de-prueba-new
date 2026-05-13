import pytest

def test_register_creates_user_and_returns_auth_response():
    from backend.src.controllers.authController import authController
    result = authController.register({
        'email': 'controlleruser@example.com',
        'password': 'ControllerPass123!',
        'name': 'Controller User'
    })
    assert 'token' in result
    assert 'user' in result
    assert result['user'].get('id') is not None
    assert result['user'].get('email') == 'controlleruser@example.com'
    assert result['user'].get('name') == 'Controller User'

def test_register_with_existing_email_raises_error():
    from backend.src.controllers.authController import authController, HTTPException
    authController.register({
        'email': 'existing@example.com',
        'password': 'ControllerPass123!',
        'name': 'Existing User'
    })
    with pytest.raises(HTTPException) as exc_info:
        authController.register({
            'email': 'existing@example.com',
            'password': 'ControllerPass123!',
            'name': 'Existing User'
        })
    assert exc_info.value.status_code == 400

def test_login_with_invalid_credentials_raises_401():
    from backend.src.controllers.authController import authController, HTTPException
    authController.register({
        'email': 'controlleruser@example.com',
        'password': 'ControllerPass123!',
        'name': 'Controller User'
    })
    with pytest.raises(HTTPException) as exc_info:
        authController.login({
            'email': 'controlleruser@example.com',
            'password': 'WrongPassword'
        })
    assert exc_info.value.status_code == 401

def test_me_returns_current_user():
    from backend.src.controllers.authController import authController
    result = authController.me(1)
    assert 'id' in result
    assert 'email' in result
    assert 'name' in result
    assert 'avatar_url' in result