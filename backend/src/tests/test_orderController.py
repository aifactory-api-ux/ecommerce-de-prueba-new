import pytest

def test_create_order_valid_data_returns_order():
    from backend.src.controllers.orderController import orderController
    order = orderController.createOrder(1, {
        'cart_id': 1,
        'address': '123 Main St',
        'payment_method': 'credit_card'
    })
    assert 'id' in order
    assert 'user_id' in order
    assert 'items' in order
    assert 'total' in order
    assert 'status' in order
    assert 'created_at' in order

def test_create_order_missing_payment_method_raises_validation_error():
    from backend.src.controllers.orderController import orderController, ValidationError
    with pytest.raises(ValidationError):
        orderController.createOrder(1, {
            'cart_id': 1,
            'address': '123 Main St'
        })

def test_create_order_cart_not_found_raises_not_found():
    from backend.src.controllers.orderController import orderController, NotFound
    with pytest.raises(NotFound):
        orderController.createOrder(1, {
            'cart_id': 9999,
            'address': '123 Main St',
            'payment_method': 'credit_card'
        })

def test_get_orders_for_user_returns_order_list():
    from backend.src.controllers.orderController import orderController
    orders = orderController.getOrders(1)
    assert isinstance(orders, list)

def test_get_order_by_id_valid_returns_order():
    from backend.src.controllers.orderController import orderController
    order = orderController.getOrderById(1, 1)
    assert order is not None

def test_get_order_by_id_not_found_raises_not_found():
    from backend.src.controllers.orderController import orderController, NotFound
    with pytest.raises(NotFound):
        orderController.getOrderById(1, 9999)

def test_get_order_by_id_other_user_raises_forbidden():
    from backend.src.controllers.orderController import orderController, Forbidden
    with pytest.raises(Forbidden):
        orderController.getOrderById(2, 1)