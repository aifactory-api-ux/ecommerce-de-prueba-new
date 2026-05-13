import pytest

def test_get_product_by_id_returns_product():
    from backend.src.controllers.productController import productController
    response = productController.getProductById(1)
    assert response.status_code == 200

def test_get_product_by_id_not_found_returns_404():
    from backend.src.controllers.productController import productController
    with pytest.raises(HTTPException) as exc_info:
        productController.getProductById(999)
    assert exc_info.value.status_code == 404

def test_put_product_by_id_admin_updates_product():
    from backend.src.controllers.productController import productController
    response = productController.updateProduct(1, {
        'name': 'Updated Product',
        'description': 'Updated description',
        'price': 199.99,
        'image_url': 'http://example.com/updated.png',
        'rating': 4.8,
        'stock': 5,
        'category': 'updated'
    })
    assert response.status_code == 200

def test_put_product_by_id_non_admin_returns_403():
    from backend.src.controllers.productController import productController, HTTPException
    with pytest.raises(HTTPException) as exc_info:
        productController.updateProduct(1,
            {'name': 'Updated', 'description': 'Updated', 'price': 100, 'image_url': 'http://img.com', 'rating': 4, 'stock': 5, 'category': 'cat'},
            auth_role='user'
        )
    assert exc_info.value.status_code == 403

def test_put_product_by_id_missing_field_returns_422():
    from backend.src.controllers.productController import productController, HTTPException
    with pytest.raises(HTTPException) as exc_info:
        productController.updateProduct(1,
            {'description': 'Updated description', 'price': 199.99, 'image_url': 'http://img.com', 'rating': 4.8, 'stock': 5, 'category': 'updated'},
            auth_role='admin'
        )
    assert exc_info.value.status_code == 422