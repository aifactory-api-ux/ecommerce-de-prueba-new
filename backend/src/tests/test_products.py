import pytest

def test_get_products_returns_all_products():
    from backend.src.routes.products import router
    response = router.get('/api/products')
    assert response.status_code == 200
    assert isinstance(response.body, list)

def test_get_products_with_search_and_category_filters():
    from backend.src.routes.products import router
    response = router.get('/api/products?search=phone&category=electronics')
    assert response.status_code == 200
    assert isinstance(response.body, list)

def test_get_products_empty_result():
    from backend.src.routes.products import router
    response = router.get('/api/products')
    assert response.status_code == 200
    assert response.body == []

def test_post_products_admin_creates_product():
    from backend.src.routes.products import router
    response = router.post('/api/products',
        auth_role='admin',
        body={
            'name': 'Test Product',
            'description': 'A test product',
            'price': 99.99,
            'image_url': 'http://example.com/image.png',
            'rating': 4.5,
            'stock': 10,
            'category': 'test'
        }
    )
    assert response.status_code == 201

def test_post_products_non_admin_returns_403():
    from backend.src.routes.products import router
    response = router.post('/api/products',
        auth_role='user',
        body={
            'name': 'Test Product',
            'description': 'A test product',
            'price': 99.99,
            'image_url': 'http://example.com/image.png',
            'rating': 4.5,
            'stock': 10,
            'category': 'test'
        }
    )
    assert response.status_code == 403

def test_post_products_missing_required_field_returns_422():
    from backend.src.routes.products import router
    response = router.post('/api/products',
        auth_role='admin',
        body={
            'description': 'A test product',
            'price': 99.99,
            'image_url': 'http://example.com/image.png',
            'rating': 4.5,
            'stock': 10,
            'category': 'test'
        }
    )
    assert response.status_code == 422