import pytest

def test_error_handler_returns_json_error_response():
    from backend.src.middlewares.errorHandler import errorHandler
    exception = type('Exception', (), {'status_code': 400, 'detail': 'Bad Request'})()
    response = errorHandler(exception)
    assert response.status_code == 400
    assert 'error' in response.body

def test_error_handler_handles_validation_error():
    from backend.src.middlewares.errorHandler import errorHandler
    exception = type('Exception', (), {'status_code': 422, 'detail': 'Validation failed'})()
    response = errorHandler(exception)
    assert response.status_code == 422
    assert 'error' in response.body

def test_error_handler_handles_unexpected_error():
    from backend.src.middlewares.errorHandler import errorHandler
    exception = Exception('Something went wrong')
    response = errorHandler(exception)
    assert response.status_code == 500
    assert 'error' in response.body