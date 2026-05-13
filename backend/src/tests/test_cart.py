import pytest

def test_cart_model_creates_cart_with_items_and_total():
    from backend.src.models.cart import Cart
    cart = Cart.create(
        user_id=1,
        items=[{
            'product_id': 1,
            'quantity': 2,
            'product': {
                'id': 1,
                'name': 'Test Product',
                'description': 'Desc',
                'price': 10.0,
                'image_url': 'http://img',
                'rating': 4.5,
                'stock': 10,
                'category': 'cat'
            }
        }]
    )
    assert cart.total == 20.0

def test_cart_model_empty_items_total_zero():
    from backend.src.models.cart import Cart
    cart = Cart.create(user_id=2, items=[])
    assert cart.total == 0

def test_cart_item_negative_quantity_raises_validation_error():
    from backend.src.models.cart import CartItem
    with pytest.raises(Exception):
        CartItem.create(
            product_id=1,
            quantity=-1,
            product={'id': 1, 'name': 'Test', 'description': 'Desc', 'price': 10.0, 'image_url': 'http://img', 'rating': 4.5, 'stock': 10, 'category': 'cat'}
        )