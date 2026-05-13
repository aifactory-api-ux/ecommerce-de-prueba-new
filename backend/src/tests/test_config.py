import pytest
import os

def test_loads_configuration_from_environment_variables(monkeypatch):
    monkeypatch.setenv('DATABASE_URL', 'postgres://test')
    monkeypatch.setenv('REDIS_URL', 'redis://localhost:6379')
    from backend.src.config import config
    assert config.DATABASE_URL == 'postgres://test'
    assert config.REDIS_URL == 'redis://localhost:6379'

def test_throws_error_if_required_env_var_is_missing(monkeypatch):
    monkeypatch.delenv('DATABASE_URL', raising=False)
    with pytest.raises(Exception):
        from backend.src.config import config

def test_uses_default_values_for_optional_config(monkeypatch):
    monkeypatch.delenv('PORT', raising=False)
    from backend.src.config import config
    assert config.PORT == 23001