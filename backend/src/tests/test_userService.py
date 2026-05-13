import pytest

def test_create_user_service_creates_user_and_returns_user_object():
    from backend.src.services.userService import userService
    user = userService.create_user(
        email='serviceuser@example.com',
        password='ServicePass123!',
        name='Service User'
    )
    assert user.get('id') is not None
    assert user.get('email') == 'serviceuser@example.com'
    assert user.get('name') == 'Service User'
    assert 'avatar_url' in user

def test_create_user_service_with_existing_email_raises_error():
    from backend.src.services.userService import userService
    userService.create_user(
        email='serviceuser@example.com',
        password='ServicePass123!',
        name='Service User'
    )
    with pytest.raises(ValueError):
        userService.create_user(
            email='serviceuser@example.com',
            password='ServicePass123!',
            name='Service User'
        )

def test_get_user_by_email_returns_user_object():
    from backend.src.services.userService import userService
    userService.create_user(
        email='serviceuser@example.com',
        password='ServicePass123!',
        name='Service User'
    )
    user = userService.get_user_by_email('serviceuser@example.com')
    assert user is not None
    assert user.get('email') == 'serviceuser@example.com'

def test_get_user_by_email_with_nonexistent_email_returns_none():
    from backend.src.services.userService import userService
    user = userService.get_user_by_email('nonexistent@example.com')
    assert user is None