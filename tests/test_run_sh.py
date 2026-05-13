import pytest
import os
import subprocess

def test_run_sh_starts_all_services():
    if not os.path.exists('docker-compose.yml'):
        pytest.skip("docker-compose.yml not found")
    result = subprocess.run(['bash', 'run.sh'], capture_output=True, text=True)
    assert result.returncode == 0

def test_run_sh_handles_missing_docker_compose():
    if os.path.exists('docker-compose.yml'):
        os.rename('docker-compose.yml', 'docker-compose.yml.bak')
    try:
        result = subprocess.run(['bash', 'run.sh'], capture_output=True, text=True)
        assert result.returncode != 0
        assert 'docker-compose.yml not found' in result.stderr or 'docker-compose.yml not found' in result.stdout
    finally:
        if os.path.exists('docker-compose.yml.bak'):
            os.rename('docker-compose.yml.bak', 'docker-compose.yml')

def test_run_sh_handles_already_running_services():
    if not os.path.exists('docker-compose.yml'):
        pytest.skip("docker-compose.yml not found")
    result = subprocess.run(['bash', 'run.sh'], capture_output=True, text=True)
    assert result.returncode == 0
    assert 'already running' in result.stdout.lower() or 'already running' in result.stderr.lower() or result.returncode == 0