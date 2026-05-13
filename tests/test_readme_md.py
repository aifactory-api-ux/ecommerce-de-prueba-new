import pytest

def test_readme_contains_setup_instructions():
    with open('README.md', 'r') as f:
        readme_content = f.read().lower()
    assert 'docker-compose' in readme_content
    assert 'run.sh' in readme_content
    assert 'setup' in readme_content
    assert 'local development' in readme_content

def test_readme_lists_all_services_and_ports():
    with open('README.md', 'r') as f:
        readme_content = f.read()
    assert 'api-backend' in readme_content
    assert '23001' in readme_content
    assert 'kong-gateway' in readme_content
    assert '23080' in readme_content
    assert 'postgres' in readme_content
    assert '25432' in readme_content
    assert 'redis' in readme_content
    assert '26379' in readme_content

def test_readme_missing_required_section_raises_error():
    with open('README.md', 'r') as f:
        readme_content = f.read().lower()
    assert 'setup' in readme_content, "README.md must contain a setup section"
    assert 'docker-compose' in readme_content, "README.md must contain docker-compose reference"