# CatShop - Ecommerce for Cat Products

A specialized ecommerce platform dedicated to selling products for cats. Built with Node.js, Express, PostgreSQL, Redis, React, and TypeScript.

## Overview

CatShop offers a curated catalog of products for cat owners, featuring:
- Product browsing and search
- Shopping cart functionality
- User authentication
- Order management
- Admin panel for product management

## Technology Stack

### Backend
- Node.js v20.x
- Express v4.18.x
- PostgreSQL 15.x
- Redis 7.x

### Frontend
- React v18.x
- Vite v4.x
- TypeScript v5.x

### Infrastructure
- Docker 24.x
- Kong API Gateway 3.x
- Prometheus 2.x
- Grafana 10.x

## Services and Ports

| Service         | Listening Port | Path           |
|-----------------|---------------|----------------|
| api-backend     | 23001         | backend/       |
| kong-gateway    | 23080         | kong/          |
| postgres        | 25432         | (internal 5432)|
| redis           | 26379         | (internal 6379)|
| prometheus      | 29090         | -              |
| grafana         | 23030         | -              |

## Setup

### Prerequisites
- Docker 24.x or higher
- docker-compose 2.x or higher

### Local Development

1. Clone the repository
2. Run the startup script:
   ```bash
   ./run.sh
   ```

This will start all services using docker-compose.

### Manual Start

```bash
docker-compose up -d
```

### Stop Services

```bash
docker-compose down
```

## Environment Variables

Create a `.env` file based on `.env.example`:

```
NODE_ENV=production
PORT=23001
FRONTEND_PORT=3000
DATABASE_URL=postgres://user:pass@postgres:5432/catshop
REDIS_URL=redis://redis:6379
JWT_SECRET=your-secret-key
JWT_EXPIRES_IN=1d
KONG_ADMIN_URL=http://kong:8001
KONG_PROXY_URL=http://localhost:23080
PROMETHEUS_URL=http://prometheus:9090
GRAFANA_URL=http://localhost:23030
FRONTEND_URL=http://localhost:3000
BACKEND_URL=http://localhost:23001
```

## API Endpoints

### Auth
- POST /api/auth/register - Register new user
- POST /api/auth/login - Login user
- GET /api/auth/me - Get current user

### Products
- GET /api/products - List all products
- GET /api/products/:id - Get product by ID
- POST /api/products - Create product (admin)
- PUT /api/products/:id - Update product (admin)
- DELETE /api/products/:id - Delete product (admin)

### Cart
- GET /api/cart - Get user's cart
- POST /api/cart/items - Add item to cart
- PUT /api/cart/items - Update cart item
- DELETE /api/cart/items - Remove item from cart

### Orders
- POST /api/orders - Create order
- GET /api/orders - Get user's orders
- GET /api/orders/:id - Get order by ID

## Testing

Run tests for each service:

```bash
# Backend shared tests
./backend/shared/run_tests.sh

# Backend src tests
./backend/src/run_tests.sh

# Frontend tests
./frontend/run_tests.sh

# Integration tests
./tests/run_tests.sh
```

## License

MIT