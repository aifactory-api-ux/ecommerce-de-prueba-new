import pytest

def test_db_connection_establishes_successfully():
    from backend.src.db.index import db
    assert db.is_connected

def test_db_migrations_run_on_startup():
    from backend.src.db.index import db
    assert db.migrations_applied

def test_db_connection_failure_raises_error():
    from backend.src.db.index import db
    with pytest.raises(Exception):
        db.connect('invalid://bad_url')

def test_db_migrations_handle_no_pending_migrations_gracefully():
    from backend.src.db.index import db
    if not db.has_pending_migrations:
        assert 'No migrations to apply' in db.log_output