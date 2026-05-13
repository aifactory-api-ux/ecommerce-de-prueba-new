import pytest
from unittest.mock import MagicMock

def test_successfully_connects_to_redis_with_valid_url():
    from backend.src.utils.redis import RedisClient
    client = RedisClient('redis://localhost:6379')
    assert client is not None

def test_throws_error_on_invalid_redis_url():
    from backend.src.utils.redis import RedisClient
    with pytest.raises(Exception):
        client = RedisClient('invalid-url')

def test_handles_redis_connection_timeout_gracefully():
    from backend.src.utils.redis import RedisClient
    with pytest.raises(Exception):
        client = RedisClient('redis://10.255.255.1:6379')