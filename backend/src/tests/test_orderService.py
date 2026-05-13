import pytest

def test_order_service_create_order_success():
    from backend.src.services.orderService import orderService
    order = orderService.create_order(1, {
        'cart_id': 1,
        'address': '123 Main St',
        'payment_method': 'credit_card'
    })
    assert order.get('id') is not None

def test_order_service_create_order_invalid_cart_id_raises_error():
    from backend.src.services.orderService import orderService, NotFound
    with pytest.raises(NotFound):
        orderService.create_order(1, {
            'cart_id': 9999,
            'address': '123 Main St',
            'payment_method': 'credit_card'
        })

def test_order_service_create_order_missing_address_raises_validation_error():
    from backend.src.services.orderService import orderService, ValidationError
    with pytest.raises(ValidationError):
        orderService.create_order(1, {
            'cart_id': 1,
            'payment_method': 'credit_card'
        })

def test_order_service_get_orders_by_user_returns_list():
    from backend.src.services.orderService import orderService
    orders = orderService.get_orders_by_user(1)
    assert isinstance(orders, list)

def test_order_service_get_order_by_id_valid():
    from backend.src.services.orderService import orderService
    order = orderService.get_order_by_id(1, 1)
    assert order is not None

def test_order_service_get_order_by_id_not_found_raises_error():
    from backend.src.services.orderService import orderService, NotFound
    with pytest.raises(NotFound):
        orderService.get_order_by_id(1, 9999)

def test_order_service_get_order_by_id_other_user_raises_forbidden():
    from backend.src.services.orderService import orderService, Forbidden
    with pytest.raises(Forbidden):
        orderService.get_order_by_id(2, 1)