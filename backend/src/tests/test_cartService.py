import pytest

def test_add_item_to_cart_service_adds_new_item():
    from backend.src.services.cartService import cartService
    cart = cartService.add_item(1, 1, 3)
    assert len(cart.items) > 0

def test_add_item_to_cart_service_existing_item_increments_quantity():
    from backend.src.services.cartService import cartService
    cartService.add_item(1, 1, 2)
    cart = cartService.add_item(1, 1, 3)
    assert cart.items[0].quantity == 5

def test_update_item_quantity_to_zero_removes_item():
    from backend.src.services.cartService import cartService
    cart = cartService.update_item(1, 1, 0)
    assert len(cart.items) == 0

def test_remove_item_from_cart_service_removes_item():
    from backend.src.services.cartService import cartService
    cartService.add_item(1, 1, 2)
    cart = cartService.remove_item(1, 1)
    assert len(cart.items) == 0

def test_add_item_to_cart_service_invalid_product_id_raises_error():
    from backend.src.services.cartService import cartService, NotFoundError
    with pytest.raises(NotFoundError):
        cartService.add_item(1, 9999, 1)