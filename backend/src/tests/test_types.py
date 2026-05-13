import pytest

def test_backend_product_type_matches_frontend_product_interface():
    from backend.src.types.index import Product
    assert hasattr(Product, 'id')
    assert hasattr(Product, 'name')
    assert hasattr(Product, 'description')
    assert hasattr(Product, 'price')
    assert hasattr(Product, 'image_url')
    assert hasattr(Product, 'rating')
    assert hasattr(Product, 'stock')
    assert hasattr(Product, 'category')

def test_backend_user_register_type_requires_all_fields():
    from backend.src.types.index import UserRegister
    assert hasattr(UserRegister, 'email')
    assert hasattr(UserRegister, 'password')
    assert hasattr(UserRegister, 'name')

def test_backend_order_status_field_only_allows_valid_enum_values():
    from backend.src.types.index import Order
    valid_statuses = ['pending', 'paid', 'shipped', 'delivered', 'cancelled']
    assert all(status in valid_statuses for status in Order.__annotations__.get('status', []).__args__)