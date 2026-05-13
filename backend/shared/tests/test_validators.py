import pytest

def test_validates_correct_product_create_input():
    from backend.shared.validators import validateProduct
    valid_input = {
        'name': 'Test Product',
        'description': 'A product',
        'price': 10.5,
        'image_url': 'http://example.com/image.png',
        'rating': 4.5,
        'stock': 10,
        'category': 'books'
    }
    errors = validateProduct(valid_input)
    assert len(errors) == 0

def test_rejects_product_create_with_missing_required_field():
    from backend.shared.validators import validateProduct
    invalid_input = {
        'description': 'A product',
        'price': 10.5,
        'image_url': 'http://example.com/image.png',
        'rating': 4.5,
        'stock': 10,
        'category': 'books'
    }
    errors = validateProduct(invalid_input)
    assert any('name is required' in err for err in errors)

def test_rejects_user_register_with_invalid_email_format():
    from backend.shared.validators import validateUserRegister
    invalid_input = {
        'email': 'not-an-email',
        'password': 'password123',
        'name': 'Test User'
    }
    errors = validateUserRegister(invalid_input)
    assert any('email must be a valid email address' in err for err in errors)

def test_cart_add_item_validator_rejects_negative_quantity():
    from backend.shared.validators import validateCartAddItem
    invalid_input = {
        'product_id': 1,
        'quantity': -2
    }
    errors = validateCartAddItem(invalid_input)
    assert any('quantity must be greater than 0' in err for err in errors)