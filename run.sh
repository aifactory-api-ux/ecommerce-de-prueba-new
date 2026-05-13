#!/bin/bash
set -e

echo "Starting CatShop services..."

if [ ! -f "docker-compose.yml" ]; then
    echo "Error: docker-compose.yml not found"
    exit 1
fi

docker-compose up -d

echo ""
echo "Services started:"
echo "  - API Backend:     http://localhost:23001"
echo "  - Kong Gateway:    http://localhost:23080"
echo "  - PostgreSQL:      localhost:25432"
echo "  - Redis:           localhost:26379"
echo "  - Prometheus:      http://localhost:29090"
echo "  - Grafana:         http://localhost:23030"
echo ""
echo "Run 'docker-compose down' to stop all services."