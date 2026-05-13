import pytest
import yaml

def test_services_defined_with_correct_ports():
    with open('docker-compose.yml', 'r') as f:
        compose = yaml.safe_load(f)
    services = compose.get('services', {})
    assert 'api-backend' in services
    assert '23001' in services['api-backend']['ports'][0]
    assert 'kong-gateway' in services
    assert '23080' in services['kong-gateway']['ports'][0]
    assert 'postgres' in services
    assert '25432' in services['postgres']['ports'][0]
    assert 'redis' in services
    assert '26379' in services['redis']['ports'][0]

def test_all_services_use_images_and_env_files():
    with open('docker-compose.yml', 'r') as f:
        compose = yaml.safe_load(f)
    services = compose.get('services', {})
    for name, service in services.items():
        has_image = 'image' in service or 'build' in service
        has_env = 'env_file' in service or 'environment' in service
        assert has_image, f"Service {name} missing image or build"
        assert has_env, f"Service {name} missing env_file or environment"

def test_missing_service_definition_raises_error():
    with open('docker-compose.yml', 'r') as f:
        compose = yaml.safe_load(f)
    services = compose.get('services', {})
    assert 'api-backend' in services, "Service 'api-backend' is required but not defined"

def test_ports_are_in_allowed_range():
    with open('docker-compose.yml', 'r') as f:
        compose = yaml.safe_load(f)
    services = compose.get('services', {})
    for name, service in services.items():
        for port_mapping in service.get('ports', []):
            host_port = int(str(port_mapping).split(':')[0])
            assert host_port >= 21000, f"Port {host_port} for {name} is not >= 21000"