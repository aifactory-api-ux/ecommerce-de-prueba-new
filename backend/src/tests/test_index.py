import pytest

def test_server_starts_and_listens_on_configured_port():
    from backend.src.index import server
    assert server.listening_port == 23001

def test_server_logs_startup_message():
    from backend.src.index import server
    assert 'Listening on port 23001' in server.log_output

def test_server_exits_on_app_initialization_failure():
    import sys
    from backend.src.index import server
    if hasattr(server, 'simulate_init_error'):
        server.simulate_init_error()
        assert server.exit_code != 0