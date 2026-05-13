import pytest

def test_add_item_to_cart_valid_product_and_quantity():
    from backend.src.controllers.cartController import cartController
    response = cartController.addItem(1, {'product_id': 1, 'quantity': 2})
    assert response.status_code == 201

def test_add_item_to_cart_invalid_product_id_returns_404():
    from backend.src.controllers.cartController import cartController, HTTPException
    with pytest.raises(HTTPException) as exc_info:
        cartController.addItem(1, {'product_id': 9999, 'quantity': 1})
    assert exc_info.value.status_code == 404

def test_add_item_to_cart_missing_quantity_returns_422():
    from backend.src.controllers.cartController import cartController, HTTPException
    with pytest.raises(HTTPException) as exc_info:
        cartController.addItem(1, {'product_id': 1})
    assert exc_info.value.status_code == 422

def test_update_cart_item_valid_quantity():
    from backend.src.controllers.cartController import cartController
    response = cartController.updateItem(1, {'product_id': 1, 'quantity': 5})
    assert response.status_code == 200

def test_update_cart_item_zero_quantity_removes_item():
    from backend.src.controllers.cartController import cartController
    response = cartController.updateItem(1, {'product_id': 1, 'quantity': 0})
    assert response.status_code == 200

def test_update_cart_item_invalid_product_id_returns_404():
    from backend.src.controllers.cartController import cartController, HTTPException
    with pytest.raises(HTTPException) as exc_info:
        cartController.updateItem(1, {'product_id': 9999, 'quantity': 2})
    assert exc_info.value.status_code == 404

def test_remove_cart_item_valid_product_id():
    from backend.src.controllers.cartController import cartController
    response = cartController.removeItem(1, 1)
    assert response.status_code == 204

def test_remove_cart_item_invalid_product_id_returns_404():
    from backend.src.controllers.cartController import cartController, HTTPException
    with pytest.raises(HTTPException) as exc_info:
        cartController.removeItem(1, 9999)
    assert exc_info.value.status_code == 404

def test_add_item_to_cart_unauthenticated_returns_401():
    from backend.src.controllers.cartController import cartController, HTTPException
    with pytest.raises(HTTPException) as exc_info:
        cartController.addItem(None, {'product_id': 1, 'quantity': 2})
    assert exc_info.value.status_code == 401