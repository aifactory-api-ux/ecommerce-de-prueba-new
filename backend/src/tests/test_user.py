import pytest

def test_create_user_model_with_valid_fields():
    from backend.src.models.user import User
    user = User(
        email='modeluser@example.com',
        password_hash='hashedpassword',
        name='Model User'
    )
    assert user.id is not None
    assert user.email == 'modeluser@example.com'
    assert user.name == 'Model User'
    assert user.avatar_url is None

def test_user_model_email_unique_constraint():
    from backend.src.models.user import User
    User.create(email='unique@example.com', password_hash='hash', name='Unique User')
    with pytest.raises(Exception):
        User.create(email='unique@example.com', password_hash='hash2', name='Another User')

def test_user_model_missing_required_fields_raises_error():
    from backend.src.models.user import User
    with pytest.raises(TypeError):
        User(email='missing@example.com')