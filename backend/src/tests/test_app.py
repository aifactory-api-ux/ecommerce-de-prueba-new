import pytest

def test_app_initializes_and_mounts_all_routes():
    from backend.src.app import app
    routes = ['/api/auth/login', '/api/auth/register', '/api/auth/me', '/api/products', '/api/products/:id', '/api/cart', '/api/cart/items', '/api/orders', '/api/orders/:id']
    for route in routes:
        assert route in str(app.routes)

def test_app_healthcheck_endpoint_returns_200():
    from backend.src.app import app
    response = app.get('/healthcheck')
    assert response.status_code == 200
    assert response.body.get('status') == 'ok'

def test_app_returns_404_for_unknown_route():
    from backend.src.app import app
    response = app.get('/api/unknown')
    assert response.status_code == 404
    assert 'Not Found' in response.body.get('error', '')

def test_app_error_handler_returns_500_on_unhandled_exception():
    from backend.src.app import app
    response = app.get('/api/products', simulate_error=True)
    assert response.status_code == 500
    assert 'Internal Server Error' in response.body.get('error', '')