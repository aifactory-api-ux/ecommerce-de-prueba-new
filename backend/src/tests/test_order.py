import pytest

def test_order_model_create_and_retrieve():
    from backend.src.models.order import Order
    order = Order.create(
        user_id=1,
        items=[{
            'product_id': 1,
            'quantity': 2,
            'product': {
                'id': 1,
                'name': 'Test Product',
                'description': 'A product',
                'price': 10.0,
                'image_url': 'http://img',
                'rating': 4.5,
                'stock': 100,
                'category': 'test'
            }
        }],
        total=20.0,
        status='pending',
        created_at='2024-01-01T00:00:00Z'
    )
    assert order.id is not None
    assert order.user_id == 1

def test_order_model_missing_required_field_raises_error():
    from backend.src.models.order import Order
    with pytest.raises(Exception):
        Order.create(
            items=[],
            total=0.0,
            status='pending',
            created_at='2024-01-01T00:00:00Z'
        )

def test_order_model_status_enum_constraint():
    from backend.src.models.order import Order
    with pytest.raises(Exception):
        Order.create(
            user_id=1,
            items=[],
            total=0.0,
            status='invalid_status',
            created_at='2024-01-01T00:00:00Z'
        )

def test_order_model_items_relationship():
    from backend.src.models.order import Order
    order = Order.create(
        user_id=1,
        items=[{
            'product_id': 2,
            'quantity': 1,
            'product': {
                'id': 2,
                'name': 'Another Product',
                'description': 'Another',
                'price': 5.0,
                'image_url': 'http://img2',
                'rating': 4.0,
                'stock': 50,
                'category': 'test'
            }
        }],
        total=5.0,
        status='pending',
        created_at='2024-01-01T00:00:00Z'
    )
    assert len(order.items) > 0