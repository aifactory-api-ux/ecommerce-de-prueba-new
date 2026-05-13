import pytest

def test_product_service_search_returns_matching_products():
    from backend.src.services.productService import productService
    Product = productService.search_products('laptop', 'electronics')
    assert isinstance(Product, list)

def test_product_service_create_product_success():
    from backend.src.services.productService import productService
    product = productService.create_product({
        'name': 'Service Product',
        'description': 'Created by service',
        'price': 50.0,
        'image_url': 'http://example.com/service.png',
        'rating': 4.0,
        'stock': 20,
        'category': 'service'
    })
    assert product.get('name') == 'Service Product'
    assert product.get('description') == 'Created by service'

def test_product_service_create_product_missing_field_raises_error():
    from backend.src.services.productService import productService
    with pytest.raises(Exception):
        productService.create_product({
            'description': 'Missing name',
            'price': 50.0,
            'image_url': 'http://example.com/service.png',
            'rating': 4.0,
            'stock': 20,
            'category': 'service'
        })

def test_product_service_delete_product_success():
    from backend.src.services.productService import productService
    productService.create_product({
        'name': 'To Delete',
        'description': 'Will be deleted',
        'price': 10.0,
        'image_url': 'http://example.com/delete.png',
        'rating': 3.0,
        'stock': 5,
        'category': 'test'
    })
    result = productService.delete_product(2)
    assert result.get('success') == True

def test_product_service_delete_product_not_found_raises_error():
    from backend.src.services.productService import productService, NotFoundError
    with pytest.raises(NotFoundError):
        productService.delete_product(999)