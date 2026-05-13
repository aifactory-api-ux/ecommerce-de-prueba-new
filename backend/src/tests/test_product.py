import pytest

def test_product_model_creates_and_reads_product():
    from backend.src.models.product import Product
    product = Product.create(
        name='Model Test',
        description='Model test product',
        price=10.5,
        image_url='http://example.com/model.png',
        rating=3.5,
        stock=7,
        category='model'
    )
    assert product.id is not None
    assert product.name == 'Model Test'
    assert product.description == 'Model test product'
    assert product.price == 10.5

def test_product_model_missing_required_field_raises_error():
    from backend.src.models.product import Product
    with pytest.raises(Exception):
        Product.create(
            description='Missing name',
            price=10.5,
            image_url='http://example.com/model.png',
            rating=3.5,
            stock=7,
            category='model'
        )

def test_product_model_negative_price_raises_error():
    from backend.src.models.product import Product
    with pytest.raises(Exception):
        Product.create(
            name='Negative Price',
            description='Negative price test',
            price=-1.0,
            image_url='http://example.com/model.png',
            rating=3.5,
            stock=7,
            category='model'
        )