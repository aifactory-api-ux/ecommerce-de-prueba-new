import pytest

def test_post_api_orders_valid_request_creates_order():
    from backend.src.routes.orders import router
    response = router.post('/api/orders',
        headers={'Authorization': 'Bearer valid_token'},
        json={'cart_id': 1, 'address': '123 Main St', 'payment_method': 'credit_card'}
    )
    assert response.status_code == 201

def test_post_api_orders_missing_address_returns_422():
    from backend.src.routes.orders import router
    response = router.post('/api/orders',
        headers={'Authorization': 'Bearer valid_token'},
        json={'cart_id': 1, 'payment_method': 'credit_card'}
    )
    assert response.status_code == 422

def test_post_api_orders_invalid_cart_id_returns_400():
    from backend.src.routes.orders import router
    response = router.post('/api/orders',
        headers={'Authorization': 'Bearer valid_token'},
        json={'cart_id': 9999, 'address': '123 Main St', 'payment_method': 'credit_card'}
    )
    assert response.status_code == 400

def test_post_api_orders_unauthenticated_returns_401():
    from backend.src.routes.orders import router
    response = router.post('/api/orders',
        json={'cart_id': 1, 'address': '123 Main St', 'payment_method': 'credit_card'}
    )
    assert response.status_code == 401

def test_get_api_orders_authenticated_returns_order_list():
    from backend.src.routes.orders import router
    response = router.get('/api/orders',
        headers={'Authorization': 'Bearer valid_token'}
    )
    assert response.status_code == 200
    assert isinstance(response.body, list)

def test_get_api_orders_unauthenticated_returns_401():
    from backend.src.routes.orders import router
    response = router.get('/api/orders')
    assert response.status_code == 401

def test_get_api_orders_id_valid_returns_order():
    from backend.src.routes.orders import router
    response = router.get('/api/orders/1',
        headers={'Authorization': 'Bearer valid_token'}
    )
    assert response.status_code == 200

def test_get_api_orders_id_not_found_returns_404():
    from backend.src.routes.orders import router
    response = router.get('/api/orders/9999',
        headers={'Authorization': 'Bearer valid_token'}
    )
    assert response.status_code == 404

def test_get_api_orders_id_other_user_returns_403():
    from backend.src.routes.orders import router
    response = router.get('/api/orders/1',
        headers={'Authorization': 'Bearer valid_token_other_user'}
    )
    assert response.status_code == 403