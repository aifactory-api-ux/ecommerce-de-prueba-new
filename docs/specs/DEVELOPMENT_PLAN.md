# MASTER DEVELOPMENT PLAN

> Fuente de verdad única. Los nombres de clases, fields, rutas y variables
> definidos en §1 son los ÚNICOS válidos — el coder no puede inventar nombres.

> ⚠️ **ORDEN DE IMPLEMENTACIÓN GLOBAL — NO NEGOCIABLE:**
> 1. Implementa **TODOS** los ítems marcados 🔴 TEST (de todos los waves) antes de escribir cualquier ítem 🟢 PROD.
> 2. Una vez escritos todos los tests, implementa los ítems 🟢 PROD.
> 3. Si no hay ítems 🔴 TEST, implementa los 🟢 PROD directamente.
> Razón: el código de producción debe ser escrito sabiendo qué contratos deben satisfacer los tests.

---

# §1 Contratos Globales

## §1.1 Especificación Técnica — Stack, Modelos, Estructura, Env Vars

# SPEC.md

## 1. TECHNOLOGY STACK

- **Backend**
  - Node.js v20.x
  - Express v4.18.x
  - PostgreSQL 15.x
  - Redis 7.x
- **Frontend**
  - React v18.x
  - Vite v4.x
  - TypeScript v5.x
- **Infrastructure**
  - Docker 24.x
  - docker-compose 2.x
  - Kubernetes 1.28+
  - Kong API Gateway 3.x
  - GitHub Actions (CI/CD)
  - Prometheus 2.x
  - Grafana 10.x

## 2. DATA CONTRACTS

### TypeScript Interfaces (frontend/src/types/)

```typescript
// Product
export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  image_url: string;
  rating: number;
  stock: number;
  category: string;
}

// ProductCreate
export interface ProductCreate {
  name: string;
  description: string;
  price: number;
  image_url: string;
  rating: number;
  stock: number;
  category: string;
}

// User
export interface User {
  id: number;
  email: string;
  name: string;
  avatar_url: string | null;
}

// UserRegister
export interface UserRegister {
  email: string;
  password: string;
  name: string;
}

// UserLogin
export interface UserLogin {
  email: string;
  password: string;
}

// AuthResponse
export interface AuthResponse {
  token: string;
  user: User;
}

// CartItem
export interface CartItem {
  product_id: number;
  quantity: number;
  product: Product;
}

// Cart
export interface Cart {
  id: number;
  user_id: number;
  items: CartItem[];
  total: number;
}

// CartAddItem
export interface CartAddItem {
  product_id: number;
  quantity: number;
}

// CartUpdateItem
export interface CartUpdateItem {
  product_id: number;
  quantity: number;
}

// CartRemoveItem
export interface CartRemoveItem {
  product_id: number;
}

// Order
export interface Order {
  id: number;
  user_id: number;
  items: CartItem[];
  total: number;
  status: 'pending' | 'paid' | 'shipped' | 'delivered' | 'cancelled';
  created_at: string;
}

// OrderCreate
export interface OrderCreate {
  cart_id: number;
  address: string;
  payment_method: string;
}
```

### Backend TypeScript Types (backend/src/types/)

```typescript
// Identical to frontend/src/types/ for all models above
```

## 3. API ENDPOINTS

### Auth

- **POST /api/auth/register**
  - Request: `UserRegister`
  - Response: `AuthResponse`

- **POST /api/auth/login**
  - Request: `UserLogin`
  - Response: `AuthResponse`

- **GET /api/auth/me**
  - Auth: Bearer token
  - Response: `User`

### Products

- **GET /api/products**
  - Query: `?search=string&category=string`
  - Response: `Product[]`

- **GET /api/products/:id**
  - Response: `Product`

- **POST /api/products**
  - Auth: Admin only
  - Request: `ProductCreate`
  - Response: `Product`

- **PUT /api/products/:id**
  - Auth: Admin only
  - Request: `ProductCreate`
  - Response: `Product`

- **DELETE /api/products/:id**
  - Auth: Admin only
  - Response: `{ success: boolean }`

### Cart

- **GET /api/cart**
  - Auth: Bearer token
  - Response: `Cart`

- **POST /api/cart/items**
  - Auth: Bearer token
  - Request: `CartAddItem`
  - Response: `Cart`

- **PUT /api/cart/items**
  - Auth: Bearer token
  - Request: `CartUpdateItem`
  - Response: `Cart`

- **DELETE /api/cart/items**
  - Auth: Bearer token
  - Request: `CartRemoveItem`
  - Response: `Cart`

### Orders

- **POST /api/orders**
  - Auth: Bearer token
  - Request: `OrderCreate`
  - Response: `Order`

- **GET /api/orders**
  - Auth: Bearer token
  - Response: `Order[]`

- **GET /api/orders/:id**
  - Auth: Bearer token
  - Response: `Order`

## 4. FILE STRUCTURE

### PORT TABLE

| Service         | Listening Port | Path                      |
|-----------------|---------------|---------------------------|
| api-backend     | 23001         | backend/                  |
| kong-gateway    | 23080         | kong/                     |

### FILE TREE

```
.
├── docker-compose.yml                # Multi-service orchestration (all ports 21000+)
├── .env.example                      # Template for all env vars
├── .gitignore                        # Ignore node_modules, build, .env, etc.
├── README.md                         # Project overview and setup
├── run.sh                            # Root startup script for local dev
├── backend/
│   ├── Dockerfile                    # Backend API Docker build (EXPOSE 23001)
│   ├── package.json                  # Backend dependencies
│   ├── tsconfig.json                 # Backend TypeScript config
│   ├── src/
│   │   ├── index.ts                  # Express app entry (listens on 23001)
│   │   ├── app.ts                    # Express app instance
│   │   ├── routes/
│   │   │   ├── auth.ts               # Auth endpoints
│   │   │   ├── products.ts           # Product endpoints
│   │   │   ├── cart.ts               # Cart endpoints
│   │   │   └── orders.ts             # Order endpoints
│   │   ├── controllers/
│   │   │   ├── authController.ts     # Auth logic
│   │   │   ├── productController.ts  # Product logic
│   │   │   ├── cartController.ts     # Cart logic
│   │   │   └── orderController.ts    # Order logic
│   │   ├── middlewares/
│   │   │   ├── auth.ts               # JWT auth middleware
│   │   │   └── errorHandler.ts       # Error handling
│   │   ├── models/
│   │   │   ├── product.ts            # Product model
│   │   │   ├── user.ts               # User model
│   │   │   ├── cart.ts               # Cart model
│   │   │   └── order.ts              # Order model
│   │   ├── services/
│   │   │   ├── userService.ts        # User business logic
│   │   │   ├── productService.ts     # Product business logic
│   │   │   ├── cartService.ts        # Cart business logic
│   │   │   └── orderService.ts       # Order business logic
│   │   ├── utils/
│   │   │   ├── jwt.ts                # JWT helpers
│   │   │   ├── password.ts           # Password hashing
│   │   │   └── redis.ts              # Redis connection
│   │   ├── db/
│   │   │   ├── index.ts              # DB connection (PostgreSQL)
│   │   │   └── migrations/           # DB migration scripts
│   │   ├── types/
│   │   │   └── index.ts              # Shared TypeScript types
│   │   └── config/
│   │       └── index.ts              # Config loader (env vars)
│   └── shared/                       # Shared modules (copy into image)
│       └── validators.ts             # Input validation logic
├── frontend/
│   ├── Dockerfile                    # Frontend Docker build (EXPOSE 3000)
│   ├── package.json                  # Frontend dependencies
│   ├── tsconfig.json                 # Frontend TypeScript config
│   ├── vite.config.ts                # Vite config
│   ├── public/
│   │   └── index.html                # HTML entry (loads /src/main.tsx)
│   ├── src/
│   │   ├── main.tsx                  # React entry point
│   │   ├── App.tsx                   # App root
│   │   ├── styles/
│   │   │   └── tokens.ts             # Design tokens (verbatim from UI/UX)
│   │   ├── types/
│   │   │   └── index.ts              # Shared interfaces
│   │   ├── pages/
│   │   │   ├── Inicio.tsx                    # Home page
│   │   │   ├── CatalogoDeProductos.tsx       # Product catalog page
│   │   │   ├── DetalleDeProducto.tsx         # Product detail page
│   │   │   └── CarritoDeCompras.tsx          # Cart page
│   │   ├── components/
│   │   │   └── ui/
│   │   │       ├── NavbarPrincipal.tsx       # Top navigation bar
│   │   │       ├── CTAButton.tsx             # Call-to-action button
│   │   │       ├── CardDeProducto.tsx        # Product card
│   │   │       ├── InputDeFormulario.tsx     # Form input
│   │   │       └── Footer.tsx                # Footer
│   │   ├── hooks/
│   │   │   ├── useAuth.ts                    # Auth state
│   │   │   ├── useProducts.ts                # Product state
│   │   │   ├── useCart.ts                    # Cart state
│   │   │   └── useOrders.ts                  # Order state
│   │   └── utils/
│   │       └── api.ts                        # API client
├── kong/
│   ├── kong.yml                     # Kong declarative config
│   └── Dockerfile                   # Kong Dockerfile (EXPOSE 23080)
├── k8s/
│   ├── api-backend-deployment.yaml  # Backend deployment
│   ├── api-backend-service.yaml     # Backend service (port 23001)
│   ├── frontend-deployment.yaml     # Frontend deployment
│   ├── frontend-service.yaml        # Frontend service (port 3000)
│   ├── kong-deployment.yaml         # Kong deployment
│   ├── kong-service.yaml            # Kong service (port 23080)
│   ├── postgres-deployment.yaml     # PostgreSQL deployment
│   ├── postgres-service.yaml        # PostgreSQL service (port 25432)
│   ├── redis-deployment.yaml        # Redis deployment
│   ├── redis-service.yaml           # Redis service (port 26379)
│   ├── prometheus-deployment.yaml   # Prometheus deployment
│   ├── prometheus-service.yaml      # Prometheus service (port 29090)
│   ├── grafana-deployment.yaml      # Grafana deployment
│   ├── grafana-service.yaml         # Grafana service (port 23030)
│   └── ingress.yaml                 # Ingress for frontend/backend
```

## 5. ENVIRONMENT VARIABLES

| Name                | Type   | Description                                 | Example Value                |
|---------------------|--------|---------------------------------------------|------------------------------|
| NODE_ENV            | string | Node environment                            | production                   |
| PORT                | number | Backend API port (must be 23001)            | 23001                        |
| FRONTEND_PORT       | number | Frontend port (must be 3000)                | 3000                         |
| DATABASE_URL        | string | PostgreSQL connection string                 | postgres://user:pass@db:5432/catshop |
| REDIS_URL           | string | Redis connection string                     | redis://redis:6379           |
| JWT_SECRET          | string | JWT signing secret                          | supersecretjwtkey            |
| JWT_EXPIRES_IN      | string | JWT expiration (e.g., 1d, 12h)              | 1d                           |
| KONG_ADMIN_URL      | string | Kong admin API URL                          | http://kong:8001             |
| KONG_PROXY_URL      | string | Kong proxy URL                              | http://kong:23080            |
| PROMETHEUS_URL      | string | Prometheus endpoint                         | http://prometheus:9090       |
| GRAFANA_URL         | string | Grafana endpoint                            | http://grafana:3000          |
| FRONTEND_URL        | string | Public frontend URL                         | http://localhost:3000        |
| BACKEND_URL         | string | Public backend URL                          | http://localhost:23001       |

## 6. IMPORT CONTRACTS

### Backend

```typescript
// Express app
import app from './app';

// Auth middleware
import { authenticateJWT } from './middlewares/auth';

// Error handler
import { errorHandler } from './middlewares/errorHandler';

// Models
import { Product } from './models/product';
import { User } from './models/user';
import { Cart } from './models/cart';
import { Order } from './models/order';

// Services
import { userService } from './services/userService';
import { productService } from './services/productService';
import { cartService } from './services/cartService';
import { orderService } from './services/orderService';

// Utils
import { signJWT, verifyJWT } from './utils/jwt';
import { hashPassword, comparePassword } from './utils/password';
import { redisClient } from './utils/redis';

// Shared validators
import { validateProduct, validateUserRegister, validateCartAddItem } from '../../shared/validators';
```

### Frontend

```typescript
// Design tokens
import { tokens } from '../styles/tokens';

// Types
import { Product, Cart, CartItem, User, Order } from '../types';

// Hooks
import { useAuth } from '../hooks/useAuth';
import { useProducts } from '../hooks/useProducts';
import { useCart } from '../hooks/useCart';
import { useOrders } from '../hooks/useOrders';

// Components
import { NavbarPrincipal } from '../components/ui/NavbarPrincipal';
import { CTAButton } from '../components/ui/CTAButton';
import { CardDeProducto } from '../components/ui/CardDeProducto';
import { InputDeFormulario } from '../components/ui/InputDeFormulario';
import { Footer } from '../components/ui/Footer';
```

## 7. FRONTEND STATE & COMPONENT CONTRACTS

### Shared State Primitives

```typescript
// useAuth() → { user, token, loading, error, login, register, logout }
export function useAuth(): {
  user: User | null;
  token: string | null;
  loading: boolean;
  error: string | null;
  login: (data: UserLogin) => Promise<void>;
  register: (data: UserRegister) => Promise<void>;
  logout: () => void;
}

// useProducts() → { products, loading, error, fetchProducts, search }
export function useProducts(): {
  products: Product[];
  loading: boolean;
  error: string | null;
  fetchProducts: (params?: { search?: string; category?: string }) => Promise<void>;
  search: (query: string) => void;
}

// useCart() → { cart, loading, error, addItem, updateItem, removeItem, clearCart }
export function useCart(): {
  cart: Cart | null;
  loading: boolean;
  error: string | null;
  addItem: (item: CartAddItem) => Promise<void>;
  updateItem: (item: CartUpdateItem) => Promise<void>;
  removeItem: (item: CartRemoveItem) => Promise<void>;
  clearCart: () => void;
}

// useOrders() → { orders, loading, error, createOrder, fetchOrders }
export function useOrders(): {
  orders: Order[];
  loading: boolean;
  error: string | null;
  createOrder: (data: OrderCreate) => Promise<void>;
  fetchOrders: () => Promise<void>;
}
```

### Component Props/Inputs

```typescript
// NavbarPrincipal props: { user: User | null, onLogout: () => void }
export interface NavbarPrincipalProps {
  user: User | null;
  onLogout: () => void;
}

// CTAButton props: { children: React.ReactNode, variant: 'primary' | 'secondary' | 'outline', size: 'small' | 'medium' | 'large', disabled?: boolean, onClick?: () => void }
export interface CTAButtonProps {
  children: React.ReactNode;
  variant: 'primary' | 'secondary' | 'outline';
  size: 'small' | 'medium' | 'large';
  disabled?: boolean;
  onClick?: () => void;
}

// CardDeProducto props: { product: Product, onAddToCart: (productId: number) => void }
export interface CardDeProductoProps {
  product: Product;
  onAddToCart: (productId: number) => void;
}

// InputDeFormulario props: { label: string, value: string, onChange: (e: React.ChangeEvent<HTMLInputElement>) => void, type?: string, error?: string, disabled?: boolean, placeholder?: string, icon?: React.ReactNode }
export interface InputDeFormularioProps {
  label: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  type?: string;
  error?: string;
  disabled?: boolean;
  placeholder?: string;
  icon?: React.ReactNode;
}

// Footer props: { }
export interface FooterProps {}
```

## 8. FILE EXTENSION CONVENTION

- All frontend files use `.tsx` (TypeScript React).
- The project is TypeScript throughout (frontend and backend).
- Entry point: `/src/main.tsx` (referenced in `public/index.html` as `<script type="module" src="/src/main.tsx"></script>`).

## 9. DESIGN TOKENS

```typescript
export const tokens = {
  colors: {
    primary: "#F28C28",
    primary_dark: "#D97A1E",
    primary_light: "#FDE0B2",
    secondary: "#4CAF50",
    secondary_dark: "#388E3C",
    secondary_light: "#C8E6C9",
    background: "#FFF8F0",
    surface: "#FFFFFF",
    text_primary: "#212121",
    text_secondary: "#757575",
    text_on_primary: "#FFFFFF",
    error: "#D32F2F",
    success: "#388E3C",
    border: "#E0E0E0"
  },
  typography: {
    font_family: "'Inter', sans-serif",
    headings: {
      h1: {
        size: "32px",
        weight: 700,
        line_height: "1.2"
      },
      h2: {
        size: "24px",
        weight: 600,
        line_height: "1.3"
      },
      h3: {
        size: "20px",
        weight: 600,
        line_height: "1.4"
      },
      h4: {
        size: "18px",
        weight: 500,
        line_height: "1.4"
      }
    },
    body: {
      large: {
        size: "16px",
        weight: 400,
        line_height: "1.5"
      },
      regular: {
        size: "14px",
        weight: 400,
        line_height: "1.5"
      },
      small: {
        size: "12px",
        weight: 400,
        line_height: "1.4"
      }
    },
    button: {
      size: "16px",
      weight: 600,
      line_height: "1.2"
    }
  },
  spacing: {
    xs: "4px",
    sm: "8px",
    md: "16px",
    lg: "24px",
    xl: "32px",
    xxl: "48px"
  },
  border_radius: {
    small: "4px",
    medium: "8px",
    large: "12px",
    pill: "24px"
  },
  shadows: {
    card: "0 2px 8px rgba(0,0,0,0.08)",
    dropdown: "0 4px 16px rgba(0,0,0,0.12)",
    button: "0 2px 4px rgba(0,0,0,0.1)"
  },
  icon_style: "Iconos lineales con grosor de 2px, redondeados, en color primario o neutro según contexto.",
  image_style: "Fotografías de productos con fondo blanco o natural, iluminación suave, recortes limpios. Imágenes de gatos en contexto de uso del producto, estilo lifestyle.",
  motion: "Transiciones suaves de 0.3s ease-in-out para hover, focus y cambios de estado. Microinteracciones en botones y tarjetas."
};
```

## §1.2 Contrato API (OpenAPI 3.1)
> Ref obligatoria para tests de endpoints: usa los paths, schemas y status codes exactos de aquí.

```yaml
openapi: 3.1.0
info:
  title: Derived API Contract
  version: 1.0.0
paths:
  /api/auth/login:
    post:
      operationId: post_api_auth_login
      responses:
        '201':
          description: Derived from SPEC.md
          content:
            application/json:
              schema:
                type: object
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: object
  /api/auth/me:
    get:
      operationId: get_api_auth_me
      responses:
        '200':
          description: Derived from SPEC.md
          content:
            application/json:
              schema:
                type: object
  /api/auth/register:
    post:
      operationId: post_api_auth_register
      responses:
        '201':
          description: Derived from SPEC.md
          content:
            application/json:
              schema:
                type: object
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: object
  /api/cart:
    get:
      operationId: get_api_cart
      responses:
        '200':
          description: Derived from SPEC.md
          content:
            application/json:
              schema:
                type: object
  /api/cart/items:
    delete:
      operationId: delete_api_cart_items
      responses:
        '204':
          description: Derived from SPEC.md
    post:
      operationId: post_api_cart_items
      responses:
        '201':
          description: Derived from SPEC.md
          content:
            application/json:
              schema:
                type: object
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: object
    put:
      operationId: put_api_cart_items
      responses:
        '200':
          description: Derived from SPEC.md
          content:
            application/json:
              schema:
                type: object
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: object
  /api/orders:
    get:
      operationId: get_api_orders
      responses:
        '200':
          description: Derived from SPEC.md
          content:
            application/json:
              schema:
                type: object
    post:
      operationId: post_api_orders
      responses:
        '201':
          description: Derived from SPEC.md
          content:
            application/json:
              schema:
                type: object
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: object
  /api/orders/:id:
    get:
      operationId: get_api_orders_id
      responses:
        '200':
          description: Derived from SPEC.md
          content:
            application/json:
              schema:
                type: object
  /api/products:
    get:
      operationId: get_api_products
      responses:
        '200':
          description: Derived from SPEC.md
          content:
            application/json:
              schema:
                type: object
    post:
      operationId: post_api_products
      responses:
        '201':
          description: Derived from SPEC.md
          content:
            application/json:
              schema:
                type: object
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: object
  /api/products/:id:
    delete:
      operationId: delete_api_products_id
      responses:
        '204':
          description: Derived from SPEC.md
    get:
      operationId: get_api_products_id
      responses:
        '200':
          description: Derived from SPEC.md
          content:
            application/json:
              schema:
                type: object
    put:
      operationId: put_api_products_id
      responses:
        '200':
          description: Derived from SPEC.md
          content:
            application/json:
              schema:
                type: object
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: object
```

## §1.3 Archivos de Test y Scripts a Crear (TDD — complemento de la estructura §1.1)
> La FILE STRUCTURE de §1.1 fue generada antes de los specs TDD — no incluye `tests/` ni `run_tests.sh`.
> Los siguientes archivos son OBLIGATORIOS. Créalos en los paths exactos indicados.
> ⚠️  NUNCA usar archivos `.spec.*` co-ubicados con el source.

**Scripts de ejecución (crear y hacer chmod +x):**
- `backend/shared/run_tests.sh`
- `backend/src/run_tests.sh`
- `frontend/run_tests.sh`
- `tests/run_tests.sh`

**Archivos de test (crear en los paths exactos):**
- `backend/shared/tests/test_validators.py`
- `backend/src/tests/test_app.py`
- `backend/src/tests/test_auth.py`
- `backend/src/tests/test_authController.py`
- `backend/src/tests/test_cart.py`
- `backend/src/tests/test_cartController.py`
- `backend/src/tests/test_cartService.py`
- `backend/src/tests/test_config.py`
- `backend/src/tests/test_db_index.py`
- `backend/src/tests/test_errorHandler.py`
- `backend/src/tests/test_index.py`
- `backend/src/tests/test_jwt.py`
- `backend/src/tests/test_order.py`
- `backend/src/tests/test_orderController.py`
- `backend/src/tests/test_orderService.py`
- `backend/src/tests/test_orders.py`
- `backend/src/tests/test_password.py`
- `backend/src/tests/test_product.py`
- `backend/src/tests/test_productController.py`
- `backend/src/tests/test_productService.py`
- `backend/src/tests/test_products.py`
- `backend/src/tests/test_redis.py`
- `backend/src/tests/test_types.py`
- `backend/src/tests/test_user.py`
- `backend/src/tests/test_userService.py`
- `frontend/tests/App.test.tsx`
- `frontend/tests/components/ui/CTAButton.test.tsx`
- `frontend/tests/components/ui/CardDeProducto.test.tsx`
- `frontend/tests/components/ui/Footer.test.tsx`
- `frontend/tests/components/ui/InputDeFormulario.test.tsx`
- `frontend/tests/components/ui/NavbarPrincipal.test.tsx`
- `frontend/tests/hooks/useAuth.test.tsx`
- `frontend/tests/hooks/useCart.test.tsx`
- `frontend/tests/hooks/useOrders.test.tsx`
- `frontend/tests/hooks/useProducts.test.tsx`
- `frontend/tests/main.test.tsx`
- `frontend/tests/pages/CarritoDeCompras.test.tsx`
- `frontend/tests/pages/CatalogoDeProductos.test.tsx`
- `frontend/tests/pages/DetalleDeProducto.test.tsx`
- `frontend/tests/pages/Inicio.test.tsx`
- `frontend/tests/styles/tokens.test.ts`
- `frontend/tests/types/index.test.ts`
- `frontend/tests/utils/api.test.ts`
- `tests/test_docker_compose.py`
- `tests/test_readme_md.py`
- `tests/test_run_sh.py`

---

# §2 Plan de Implementación

> **REGLA TDD OBLIGATORIA**
> 1. Escribe el ítem 🔴 TEST completo antes de tocar el ítem 🟢 PROD.
> 2. Corre los tests: deben fallar (RED). Si pasan sin código de producción, el test está mal.
> 3. Escribe el código de producción mínimo para que pasen (GREEN).
> 4. Si los tests fallan después del paso 3, corrige SOLO producción — nunca los tests.

## Wave 1

### 🟢 PROD — run_tests.sh — backend/shared
> Crea el archivo `backend/shared/run_tests.sh` con el siguiente contenido EXACTO (no lo modifiques ni resumas):
**Archivos:**
  - `backend/shared/run_tests.sh`

**Detalle:**
```bash
#!/bin/bash
set -e
cd "$(dirname "$0")"
echo ">>> [backend/shared] Installing Python test dependencies..."
pip install pytest pytest-cov pytest-asyncio httpx anyio aiosqlite     fastapi sqlalchemy pyjwt passlib bcrypt python-multipart -q 2>/dev/null || true
# Install project deps declared in requirements.txt if present
if [ -f "requirements.txt" ]; then
    pip install -r requirements.txt -q 2>/dev/null || true
fi
echo ">>> [backend/shared] Running tests..."
# Override DB URLs to SQLite in-memory so tests run without a live database
export DATABASE_URL="sqlite+aiosqlite:///:memory:"
export ASYNC_DATABASE_URL="sqlite+aiosqlite:///:memory:"
export DB_URL="sqlite:///:memory:"
export TEST_DATABASE_URL="sqlite+aiosqlite:///:memory:"
export SECRET_KEY="test-secret-key"
export JWT_SECRET="test-secret-key"
# Add service dir + parent dirs to PYTHONPATH so both relative and package imports work
# This handles: microservice layout (from routes import ...) and
#               monolith layout (from app.routers.auth import ...)
export PYTHONPATH="$(pwd):$(dirname $(pwd)):$(dirname $(dirname $(pwd))):${PYTHONPATH:-}"
mkdir -p coverage
python -m pytest tests/ --tb=short -q \
  --cov=. --cov-report=term-missing \
  --cov-report=json:coverage/coverage.json \
  --no-header 2>&1 | tee /tmp/test_out_backend_shared.txt
echo ">>> [backend/shared] Done."
```

Luego ejecuta: `chmod +x backend/shared/run_tests.sh`

### 🟢 PROD — run_tests.sh — backend/src
> Crea el archivo `backend/src/run_tests.sh` con el siguiente contenido EXACTO (no lo modifiques ni resumas):
**Archivos:**
  - `backend/src/run_tests.sh`

**Detalle:**
```bash
#!/bin/bash
set -e
cd "$(dirname "$0")"
echo ">>> [backend/src] Installing Python test dependencies..."
pip install pytest pytest-cov pytest-asyncio httpx anyio aiosqlite     fastapi sqlalchemy pyjwt passlib bcrypt python-multipart -q 2>/dev/null || true
# Install project deps declared in requirements.txt if present
if [ -f "requirements.txt" ]; then
    pip install -r requirements.txt -q 2>/dev/null || true
fi
echo ">>> [backend/src] Running tests..."
# Override DB URLs to SQLite in-memory so tests run without a live database
export DATABASE_URL="sqlite+aiosqlite:///:memory:"
export ASYNC_DATABASE_URL="sqlite+aiosqlite:///:memory:"
export DB_URL="sqlite:///:memory:"
export TEST_DATABASE_URL="sqlite+aiosqlite:///:memory:"
export SECRET_KEY="test-secret-key"
export JWT_SECRET="test-secret-key"
# Add service dir + parent dirs to PYTHONPATH so both relative and package imports work
# This handles: microservice layout (from routes import ...) and
#               monolith layout (from app.routers.auth import ...)
export PYTHONPATH="$(pwd):$(dirname $(pwd)):$(dirname $(dirname $(pwd))):${PYTHONPATH:-}"
mkdir -p coverage
python -m pytest tests/ --tb=short -q \
  --cov=. --cov-report=term-missing \
  --cov-report=json:coverage/coverage.json \
  --no-header 2>&1 | tee /tmp/test_out_backend_src.txt
echo ">>> [backend/src] Done."
```

Luego ejecuta: `chmod +x backend/src/run_tests.sh`

### 🟢 PROD — run_tests.sh — frontend
> Crea el archivo `frontend/run_tests.sh` con el siguiente contenido EXACTO (no lo modifiques ni resumas):
**Archivos:**
  - `frontend/run_tests.sh`

**Detalle:**
```bash
#!/bin/bash
set -e
cd "$(dirname "$0")"
echo ">>> [frontend] Installing JS test dependencies..."
npm install -D jest ts-jest @types/jest jest-environment-jsdom --silent 2>/dev/null || true
echo ">>> [frontend] Running tests..."
npx jest --coverage --passWithNoTests 2>&1 | tee /tmp/test_out_frontend.txt
echo ">>> [frontend] Done."
```

Luego ejecuta: `chmod +x frontend/run_tests.sh`

### 🟢 PROD — run_tests.sh — tests
> Crea el archivo `tests/run_tests.sh` con el siguiente contenido EXACTO (no lo modifiques ni resumas):
**Archivos:**
  - `tests/run_tests.sh`

**Detalle:**
```bash
#!/bin/bash
set -e
cd "$(dirname "$0")"
echo ">>> [tests] Installing Python test dependencies..."
pip install pytest pytest-cov pytest-asyncio httpx anyio aiosqlite     fastapi sqlalchemy pyjwt passlib bcrypt python-multipart -q 2>/dev/null || true
# Install project deps declared in requirements.txt if present
if [ -f "requirements.txt" ]; then
    pip install -r requirements.txt -q 2>/dev/null || true
fi
echo ">>> [tests] Running tests..."
# Override DB URLs to SQLite in-memory so tests run without a live database
export DATABASE_URL="sqlite+aiosqlite:///:memory:"
export ASYNC_DATABASE_URL="sqlite+aiosqlite:///:memory:"
export DB_URL="sqlite:///:memory:"
export TEST_DATABASE_URL="sqlite+aiosqlite:///:memory:"
export SECRET_KEY="test-secret-key"
export JWT_SECRET="test-secret-key"
# Add service dir + parent dirs to PYTHONPATH so both relative and package imports work
# This handles: microservice layout (from routes import ...) and
#               monolith layout (from app.routers.auth import ...)
export PYTHONPATH="$(pwd):$(dirname $(pwd)):$(dirname $(dirname $(pwd))):${PYTHONPATH:-}"
mkdir -p coverage
python -m pytest tests/ --tb=short -q \
  --cov=. --cov-report=term-missing \
  --cov-report=json:coverage/coverage.json \
  --no-header 2>&1 | tee /tmp/test_out_tests.txt
echo ">>> [tests] Done."
```

Luego ejecuta: `chmod +x tests/run_tests.sh`

### 🔴 TEST — Tests: frontend/src/types/index.ts
> Ref: §1.1 (modelos de `frontend/src/types/index.ts`) · §1.2 (endpoints del módulo)
**Archivo a crear:** `frontend/tests/types/index.test.ts`

**Casos de prueba (implementar todos):**
- `Product interface matches expected fields and types`: Ensure the Product interface defines all required fields with correct types as per SPEC.md.
  - Expected: `{'fields': [{'name': 'id', 'type': 'number'}, {'name': 'name', 'type': 'string'}, {'name': 'description', 'type': 'string'}, {'name': 'price', 'type': 'number'}, {'name': 'image_url', 'type': 'string'}, {'name': 'rating', 'type': 'number'}, {'name': 'stock', 'type': 'number'}, {'name': 'category', 'type': 'string'}]}`
- `UserRegister interface requires all fields`: Verify that UserRegister interface requires email, password, and name fields.
  - Expected: `{'fields': [{'name': 'email', 'type': 'string'}, {'name': 'password', 'type': 'string'}, {'name': 'name', 'type': 'string'}]}`
- `CartItem interface product field is of type Product`: Check that CartItem interface has a product field of type Product.
  - Expected: `{'fields': [{'name': 'product', 'type': 'Product'}]}`
- `Order status field only allows valid enum values`: Ensure Order.status only allows 'pending', 'paid', 'shipped', 'delivered', or 'cancelled'.
  - Expected: `{'enum': {'field': 'status', 'values': ['pending', 'paid', 'shipped', 'delivered', 'cancelled']}}`

### 🔴 TEST — Tests: frontend/src/styles/tokens.ts
> Ref: §1.1 (modelos de `frontend/src/styles/tokens.ts`) · §1.2 (endpoints del módulo)
**Archivo a crear:** `frontend/tests/styles/tokens.test.ts`

**Casos de prueba (implementar todos):**
- `All color tokens are defined and valid hex codes`: Verify that all color tokens are present and are valid hex color codes.
  - Expected: `{'fields': [{'name': 'primary', 'type': 'string', 'pattern': '^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$'}, {'name': 'secondary', 'type': 'string', 'pattern': '^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$'}]}`
- `Spacing tokens are positive numbers`: Ensure all spacing tokens are defined and are positive numbers.
  - Expected: `{'fields': [{'name': 'spacingSmall', 'type': 'number', 'min': 0}, {'name': 'spacingMedium', 'type': 'number', 'min': 0}, {'name': 'spacingLarge', 'type': 'number', 'min': 0}]}`
- `Font size tokens are defined and valid`: Check that font size tokens exist and are valid CSS size strings.
  - Expected: `{'fields': [{'name': 'fontSizeBase', 'type': 'string', 'pattern': '^[0-9]+(px|rem|em)$'}]}`

### 🔴 TEST — Tests: frontend/src/utils/api.ts
> Ref: §1.1 (modelos de `frontend/src/utils/api.ts`) · §1.2 (endpoints del módulo)
**Archivo a crear:** `frontend/tests/utils/api.test.ts`

**Casos de prueba (implementar todos):**
- `api utility returns data for successful GET request`: Ensure api utility returns parsed data for a successful GET request.
  - Input: `{'method': 'GET', 'url': '/api/products'}`
  - Expected: `{'status': 'success', 'dataType': 'object'}`
- `api utility throws error on network failure`: Verify that api utility throws or rejects on network error.
  - Input: `{'method': 'GET', 'url': '/api/products', 'simulateNetworkError': True}`
  - Expected: `{'throws': True}`
- `api utility sends correct headers for POST request`: Check that api utility sends Content-Type: application/json for POST requests.
  - Input: `{'method': 'POST', 'url': '/api/auth/login', 'body': {'email': 'test@test.com', 'password': 'pass'}}`
  - Expected: `{'headers': {'Content-Type': 'application/json'}}`

### 🔴 TEST — Tests: backend/src/types/index.ts
> Ref: §1.1 (modelos de `backend/src/types/index.ts`) · §1.2 (endpoints del módulo)
**Archivo a crear:** `backend/src/tests/test_types.py`

**Casos de prueba (implementar todos):**
- `Backend Product type matches frontend Product interface`: Ensure backend Product type has all fields and types identical to frontend Product interface.
  - Expected: `{'fields': [{'name': 'id', 'type': 'int'}, {'name': 'name', 'type': 'str'}, {'name': 'description', 'type': 'str'}, {'name': 'price', 'type': 'float'}, {'name': 'image_url', 'type': 'str'}, {'name': 'rating', 'type': 'float'}, {'name': 'stock', 'type': 'int'}, {'name': 'category', 'type': 'str'}]}`
- `Backend UserRegister type requires all fields`: Verify backend UserRegister type requires email, password, and name fields.
  - Expected: `{'fields': [{'name': 'email', 'type': 'str'}, {'name': 'password', 'type': 'str'}, {'name': 'name', 'type': 'str'}]}`
- `Backend Order status field only allows valid enum values`: Ensure backend Order.status only allows 'pending', 'paid', 'shipped', 'delivered', or 'cancelled'.
  - Expected: `{'enum': {'field': 'status', 'values': ['pending', 'paid', 'shipped', 'delivered', 'cancelled']}}`

### 🔴 TEST — Tests: backend/src/config/index.ts
> Ref: §1.1 (modelos de `backend/src/config/index.ts`) · §1.2 (endpoints del módulo)
**Archivo a crear:** `backend/src/tests/test_config.py`

**Casos de prueba (implementar todos):**
- `Loads configuration from environment variables`: Ensure configuration loads values from environment variables correctly.
  - Input: `{'env': {'DATABASE_URL': 'postgres://test', 'REDIS_URL': 'redis://localhost:6379'}}`
  - Expected: `{'config': {'DATABASE_URL': 'postgres://test', 'REDIS_URL': 'redis://localhost:6379'}}`
- `Throws error if required env var is missing`: Verify that missing required environment variable causes a configuration error.
  - Input: `{'env': {'DATABASE_URL': None}}`
  - Expected: `{'throws': True}`
- `Uses default values for optional config`: Check that optional config values use defaults if not set in environment.
  - Input: `{'env': {}}`
  - Expected: `{'config': {'PORT': 23001}}`

### 🔴 TEST — Tests: backend/src/utils/redis.ts
> Ref: §1.1 (modelos de `backend/src/utils/redis.ts`) · §1.2 (endpoints del módulo)
**Archivo a crear:** `backend/src/tests/test_redis.py`

**Casos de prueba (implementar todos):**
- `Successfully connects to Redis with valid URL`: Ensure Redis utility connects successfully with a valid REDIS_URL.
  - Input: `{'REDIS_URL': 'redis://localhost:6379'}`
  - Expected: `{'connected': True}`
- `Throws error on invalid Redis URL`: Verify that an invalid REDIS_URL causes a connection error.
  - Input: `{'REDIS_URL': 'invalid-url'}`
  - Expected: `{'throws': True}`
- `Handles Redis connection timeout gracefully`: Check that Redis utility handles connection timeouts and returns appropriate error.
  - Input: `{'REDIS_URL': 'redis://10.255.255.1:6379', 'timeout': 1}`
  - Expected: `{'throws': True, 'errorType': 'TimeoutError'}`

### 🔴 TEST — Tests: backend/shared/validators.ts
> Ref: §1.1 (modelos de `backend/shared/validators.ts`) · §1.2 (endpoints del módulo)
**Archivo a crear:** `backend/shared/tests/test_validators.py`

**Casos de prueba (implementar todos):**
- `Validates correct ProductCreate input`: Ensure ProductCreate validator accepts valid input and returns no errors.
  - Input: `{'name': 'Test Product', 'description': 'A product', 'price': 10.5, 'image_url': 'http://example.com/image.png', 'rating': 4.5, 'stock': 10, 'category': 'books'}`
  - Expected: `{'valid': True, 'errors': []}`
- `Rejects ProductCreate with missing required field`: ProductCreate validator returns error if required field is missing.
  - Input: `{'description': 'A product', 'price': 10.5, 'image_url': 'http://example.com/image.png', 'rating': 4.5, 'stock': 10, 'category': 'books'}`
  - Expected: `{'valid': False, 'errors': ['name is required']}`
- `Rejects UserRegister with invalid email format`: UserRegister validator returns error if email is not a valid email address.
  - Input: `{'email': 'not-an-email', 'password': 'password123', 'name': 'Test User'}`
  - Expected: `{'valid': False, 'errors': ['email must be a valid email address']}`
- `CartAddItem validator rejects negative quantity`: CartAddItem validator returns error if quantity is negative.
  - Input: `{'product_id': 1, 'quantity': -2}`
  - Expected: `{'valid': False, 'errors': ['quantity must be greater than 0']}`

### 🔴 TEST — Tests: docker-compose.yml
> Ref: §1.1 (modelos de `docker-compose.yml`) · §1.2 (endpoints del módulo)
**Archivo a crear:** `tests/test_docker_compose.py`

**Casos de prueba (implementar todos):**
- `test_services_defined_with_correct_ports`: docker-compose.yml must define all required services (api-backend, kong-gateway, postgres, redis) with correct ports as per SPEC.md PORT TABLE.
  - Expected: `{'services': [{'name': 'api-backend', 'ports': ['23001:23001']}, {'name': 'kong-gateway', 'ports': ['23080:23080']}, {'name': 'postgres', 'ports': ['25432:5432']}, {'name': 'redis', 'ports': ['26379:6379']}]}`
- `test_all_services_use_images_and_env_files`: Each service in docker-compose.yml must specify an image or build context and reference an env_file or environment section.
  - Expected: `{'all_services_have_image_or_build': True, 'all_services_have_env_file_or_environment': True}`
- `test_missing_service_definition_raises_error`: docker-compose.yml missing a required service (e.g., api-backend) must raise a validation error.
  - Input: `{'docker_compose_content': 'missing api-backend service'}`
  - Expected: `{'validation_error': "Service 'api-backend' is required but not defined"}`
- `test_ports_are_in_allowed_range`: All exposed ports in docker-compose.yml must be >=21000 as per SPEC.md.
  - Expected: `{'all_ports_gte_21000': True}`

### 🔴 TEST — Tests: run.sh
> Ref: §1.1 (modelos de `run.sh`) · §1.2 (endpoints del módulo)
**Archivo a crear:** `tests/test_run_sh.py`

**Casos de prueba (implementar todos):**
- `test_run_sh_starts_all_services`: run.sh must start all services defined in docker-compose.yml and exit with code 0 on success.
  - Expected: `{'exit_code': 0, 'services_started': ['api-backend', 'kong-gateway', 'postgres', 'redis']}`
- `test_run_sh_handles_missing_docker_compose`: run.sh must exit with non-zero code and print error if docker-compose.yml is missing.
  - Input: `{'docker_compose_exists': False}`
  - Expected: `{'exit_code': 1, 'stderr_contains': 'docker-compose.yml not found'}`
- `test_run_sh_handles_already_running_services`: run.sh must not fail if services are already running; should print a warning or continue.
  - Input: `{'services_already_running': True}`
  - Expected: `{'exit_code': 0, 'stdout_contains': 'already running'}`

### 🔴 TEST — Tests: README.md
> Ref: §1.1 (modelos de `README.md`) · §1.2 (endpoints del módulo)
**Archivo a crear:** `tests/test_readme_md.py`

**Casos de prueba (implementar todos):**
- `test_readme_contains_setup_instructions`: README.md must include a section with setup instructions for local development using docker-compose and run.sh.
  - Expected: `{'readme_contains': ['docker-compose', 'run.sh', 'setup', 'local development']}`
- `test_readme_lists_all_services_and_ports`: README.md must list all services (api-backend, kong-gateway, postgres, redis) and their listening ports as per SPEC.md.
  - Expected: `{'readme_contains': ['api-backend', '23001', 'kong-gateway', '23080', 'postgres', '25432', 'redis', '26379']}`
- `test_readme_missing_required_section_raises_error`: README.md missing a required section (e.g., setup or service list) must raise a validation error.
  - Input: `{'readme_content': 'missing setup section'}`
  - Expected: `{'validation_error': 'README.md must contain a setup section'}`

### 🟢 PROD — Foundation — shared types, interfaces, DB schemas, config
> Establish all shared contracts, types, interfaces, DB schema, and configuration for the project.
**Archivos:**
  - `frontend/src/types/index.ts`  
  - `frontend/src/styles/tokens.ts`  
  - `frontend/src/utils/api.ts`  
  - `backend/src/types/index.ts`  
  - `backend/src/config/index.ts`  
  - `backend/src/utils/redis.ts`  
  - `backend/shared/validators.ts`


### 🟢 PROD — Infrastructure & Deployment
> Provide complete orchestration and documentation for local development and deployment:
**Archivos:**
  - `docker-compose.yml`  
  - `run.sh`  
  - `README.md`


## Wave 2

### 🔴 TEST — Tests: backend/src/routes/auth.ts
> Ref: §1.1 (modelos de `backend/src/middlewares/auth.ts`) · §1.2 (endpoints del módulo)
**Archivo a crear:** `backend/src/tests/test_auth.py`

**Casos de prueba (implementar todos):**
- `test_auth_middleware_allows_valid_bearer_token`: Auth middleware allows requests with a valid Bearer token and attaches user to request.
  - Input: `{'headers': {'Authorization': 'Bearer <valid_token>'}}`
  - Expected: `{'user_attached': True}`
- `test_auth_middleware_rejects_missing_token`: Auth middleware rejects requests with missing Authorization header and returns 401.
  - Expected: `{'raises': 'HTTPException', 'status_code': 401}`
- `test_auth_middleware_rejects_invalid_token`: Auth middleware rejects requests with invalid Bearer token and returns 401.
  - Input: `{'headers': {'Authorization': 'Bearer invalidtoken'}}`
  - Expected: `{'raises': 'HTTPException', 'status_code': 401}`

### 🔴 TEST — Tests: backend/src/controllers/authController.ts
> Ref: §1.1 (modelos de `backend/src/controllers/authController.ts`) · §1.2 (endpoints del módulo)
**Archivo a crear:** `backend/src/tests/test_authController.py`

**Casos de prueba (implementar todos):**
- `test_register_creates_user_and_returns_auth_response`: register() creates a new user and returns AuthResponse with token and user fields.
  - Input: `{'email': 'controlleruser@example.com', 'password': 'ControllerPass123!', 'name': 'Controller User'}`
  - Expected: `{'fields': ['token', 'user'], 'user_fields': ['id', 'email', 'name', 'avatar_url']}`
- `test_register_with_existing_email_raises_error`: register() with an existing email raises a 400 error.
  - Input: `{'email': 'existing@example.com', 'password': 'ControllerPass123!', 'name': 'Existing User'}`
  - Expected: `{'raises': 'HTTPException', 'status_code': 400}`
- `test_login_with_invalid_credentials_raises_401`: login() with invalid credentials raises a 401 error.
  - Input: `{'email': 'controlleruser@example.com', 'password': 'WrongPassword'}`
  - Expected: `{'raises': 'HTTPException', 'status_code': 401}`
- `test_me_returns_current_user`: me() returns the current authenticated user object.
  - Input: `{'user_id': 1}`
  - Expected: `{'fields': ['id', 'email', 'name', 'avatar_url']}`

### 🔴 TEST — Tests: backend/src/middlewares/auth.ts
> Ref: §1.1 (modelos de `backend/src/middlewares/auth.ts`) · §1.2 (endpoints del módulo)
**Archivo a crear:** `backend/src/tests/test_auth.py`

**Casos de prueba (implementar todos):**
- `test_auth_middleware_allows_valid_bearer_token`: Auth middleware allows requests with a valid Bearer token and attaches user to request.
  - Input: `{'headers': {'Authorization': 'Bearer <valid_token>'}}`
  - Expected: `{'user_attached': True}`
- `test_auth_middleware_rejects_missing_token`: Auth middleware rejects requests with missing Authorization header and returns 401.
  - Expected: `{'raises': 'HTTPException', 'status_code': 401}`
- `test_auth_middleware_rejects_invalid_token`: Auth middleware rejects requests with invalid Bearer token and returns 401.
  - Input: `{'headers': {'Authorization': 'Bearer invalidtoken'}}`
  - Expected: `{'raises': 'HTTPException', 'status_code': 401}`

### 🔴 TEST — Tests: backend/src/middlewares/errorHandler.ts
> Ref: §1.1 (modelos de `backend/src/middlewares/errorHandler.ts`) · §1.2 (endpoints del módulo)
**Archivo a crear:** `backend/src/tests/test_errorHandler.py`

**Casos de prueba (implementar todos):**
- `test_error_handler_returns_json_error_response`: Error handler returns JSON error response with correct status code and message.
  - Input: `{'exception': {'name': 'HTTPException', 'status_code': 400, 'detail': 'Bad Request'}}`
  - Expected: `{'status_code': 400, 'json_fields': ['error']}`
- `test_error_handler_handles_validation_error`: Error handler returns 422 for validation errors.
  - Input: `{'exception': {'name': 'ValidationError', 'status_code': 422, 'detail': 'Validation failed'}}`
  - Expected: `{'status_code': 422, 'json_fields': ['error']}`
- `test_error_handler_handles_unexpected_error`: Error handler returns 500 for unexpected exceptions.
  - Input: `{'exception': {'name': 'Exception', 'detail': 'Something went wrong'}}`
  - Expected: `{'status_code': 500, 'json_fields': ['error']}`

### 🔴 TEST — Tests: backend/src/models/user.ts
> Ref: §1.1 (modelos de `backend/src/models/user.ts`) · §1.2 (endpoints del módulo)
**Archivo a crear:** `backend/src/tests/test_user.py`

**Casos de prueba (implementar todos):**
- `test_create_user_model_with_valid_fields`: User model can be created with valid email, password_hash, and name fields.
  - Input: `{'email': 'modeluser@example.com', 'password_hash': 'hashedpassword', 'name': 'Model User'}`
  - Expected: `{'fields': ['id', 'email', 'name', 'password_hash', 'avatar_url']}`
- `test_user_model_email_unique_constraint`: User model enforces unique constraint on email field.
  - Input: `{'email': 'unique@example.com', 'password_hash': 'hashedpassword', 'name': 'Unique User'}`
  - Expected: `{'raises': 'IntegrityError'}`
- `test_user_model_missing_required_fields_raises_error`: User model creation with missing required fields raises error.
  - Input: `{'email': 'missing@example.com'}`
  - Expected: `{'raises': 'TypeError'}`

### 🔴 TEST — Tests: backend/src/services/userService.ts
> Ref: §1.1 (modelos de `backend/src/services/userService.ts`) · §1.2 (endpoints del módulo)
**Archivo a crear:** `backend/src/tests/test_userService.py`

**Casos de prueba (implementar todos):**
- `test_create_user_service_creates_user_and_returns_user_object`: create_user() creates a new user and returns User object with correct fields.
  - Input: `{'email': 'serviceuser@example.com', 'password': 'ServicePass123!', 'name': 'Service User'}`
  - Expected: `{'fields': ['id', 'email', 'name', 'avatar_url']}`
- `test_create_user_service_with_existing_email_raises_error`: create_user() with existing email raises error.
  - Input: `{'email': 'serviceuser@example.com', 'password': 'ServicePass123!', 'name': 'Service User'}`
  - Expected: `{'raises': 'ValueError'}`
- `test_get_user_by_email_returns_user_object`: get_user_by_email() returns User object for existing email.
  - Input: `{'email': 'serviceuser@example.com'}`
  - Expected: `{'fields': ['id', 'email', 'name', 'avatar_url']}`
- `test_get_user_by_email_with_nonexistent_email_returns_none`: get_user_by_email() with non-existent email returns None.
  - Input: `{'email': 'nonexistent@example.com'}`
  - Expected: `{'result': None}`

### 🔴 TEST — Tests: backend/src/utils/jwt.ts
> Ref: §1.1 (modelos de `backend/src/utils/jwt.ts`) · §1.2 (endpoints del módulo)
**Archivo a crear:** `backend/src/tests/test_jwt.py`

**Casos de prueba (implementar todos):**
- `test_generate_jwt_returns_valid_token`: generate_jwt() returns a valid JWT token for a given user id.
  - Input: `{'user_id': 1}`
  - Expected: `{'token_type': 'JWT', 'decodable': True}`
- `test_verify_jwt_with_valid_token_returns_payload`: verify_jwt() with a valid token returns the correct payload.
  - Input: `{'token': '<valid_token>'}`
  - Expected: `{'payload_fields': ['user_id', 'exp']}`
- `test_verify_jwt_with_invalid_token_raises_error`: verify_jwt() with an invalid token raises an error.
  - Input: `{'token': 'invalidtoken'}`
  - Expected: `{'raises': 'JWTError'}`
- `test_verify_jwt_with_expired_token_raises_error`: verify_jwt() with an expired token raises an error.
  - Input: `{'token': '<expired_token>'}`
  - Expected: `{'raises': 'JWTError'}`

### 🔴 TEST — Tests: backend/src/utils/password.ts
> Ref: §1.1 (modelos de `backend/src/utils/password.ts`) · §1.2 (endpoints del módulo)
**Archivo a crear:** `backend/src/tests/test_password.py`

**Casos de prueba (implementar todos):**
- `test_hash_password_returns_hashed_value`: hash_password() returns a hashed value different from the original password.
  - Input: `{'password': 'MySecret123!'}`
  - Expected: `{'hashed_not_equal_to_plain': True}`
- `test_verify_password_with_correct_password_returns_true`: verify_password() with correct password and hash returns True.
  - Input: `{'password': 'MySecret123!', 'hash': '<hash_of_MySecret123!>'}`
  - Expected: `{'result': True}`
- `test_verify_password_with_incorrect_password_returns_false`: verify_password() with incorrect password and hash returns False.
  - Input: `{'password': 'WrongPassword', 'hash': '<hash_of_MySecret123!>'}`
  - Expected: `{'result': False}`
- `test_hash_password_with_empty_string_raises_error`: hash_password() with empty string raises a ValueError.
  - Input: `{'password': ''}`
  - Expected: `{'raises': 'ValueError'}`

### 🔴 TEST — Tests: backend/src/routes/products.ts
> Ref: §1.1 (modelos de `backend/src/routes/products.ts`) · §1.2 (endpoints del módulo)
**Archivo a crear:** `backend/src/tests/test_products.py`

**Casos de prueba (implementar todos):**
- `test_get_products_returns_all_products`: GET /api/products returns 200 and a list of all products with correct fields
  - Expected: `{'status_code': 200, 'body_type': 'list', 'fields': ['id', 'name', 'description', 'price', 'image_url', 'rating', 'stock', 'category']}`
- `test_get_products_with_search_and_category_filters`: GET /api/products with ?search and ?category filters returns only matching products
  - Input: `{'search': 'phone', 'category': 'electronics'}`
  - Expected: `{'status_code': 200, 'body_type': 'list', 'fields': ['id', 'name', 'category']}`
- `test_get_products_empty_result`: GET /api/products returns empty list when no products exist
  - Expected: `{'status_code': 200, 'body': []}`
- `test_post_products_admin_creates_product`: POST /api/products as admin with valid ProductCreate returns 201 and created Product
  - Input: `{'auth_role': 'admin', 'body': {'name': 'Test Product', 'description': 'A test product', 'price': 99.99, 'image_url': 'http://example.com/image.png', 'rating': 4.5, 'stock': 10, 'category': 'test'}}`
  - Expected: `{'status_code': 201, 'fields': ['id', 'name', 'description', 'price', 'image_url', 'rating', 'stock', 'category']}`
- `test_post_products_non_admin_returns_403`: POST /api/products as non-admin returns 403 Forbidden
  - Input: `{'auth_role': 'user', 'body': {'name': 'Test Product', 'description': 'A test product', 'price': 99.99, 'image_url': 'http://example.com/image.png', 'rating': 4.5, 'stock': 10, 'category': 'test'}}`
  - Expected: `{'status_code': 403}`
- `test_post_products_missing_required_field_returns_422`: POST /api/products with missing required field (e.g. name) returns 422 Unprocessable Entity
  - Input: `{'auth_role': 'admin', 'body': {'description': 'A test product', 'price': 99.99, 'image_url': 'http://example.com/image.png', 'rating': 4.5, 'stock': 10, 'category': 'test'}}`
  - Expected: `{'status_code': 422}`

### 🔴 TEST — Tests: backend/src/controllers/productController.ts
> Ref: §1.1 (modelos de `backend/src/controllers/productController.ts`) · §1.2 (endpoints del módulo)
**Archivo a crear:** `backend/src/tests/test_productController.py`

**Casos de prueba (implementar todos):**
- `test_get_product_by_id_returns_product`: GET /api/products/:id returns 200 and the correct Product object when product exists
  - Input: `{'product_id': 1}`
  - Expected: `{'status_code': 200, 'fields': ['id', 'name', 'description', 'price', 'image_url', 'rating', 'stock', 'category']}`
- `test_get_product_by_id_not_found_returns_404`: GET /api/products/:id with non-existent id returns 404 Not Found
  - Input: `{'product_id': 999}`
  - Expected: `{'status_code': 404}`
- `test_put_product_by_id_admin_updates_product`: PUT /api/products/:id as admin with valid ProductCreate updates and returns the Product
  - Input: `{'auth_role': 'admin', 'product_id': 1, 'body': {'name': 'Updated Product', 'description': 'Updated description', 'price': 199.99, 'image_url': 'http://example.com/updated.png', 'rating': 4.8, 'stock': 5, 'category': 'updated'}}`
  - Expected: `{'status_code': 200, 'fields': ['id', 'name', 'description', 'price', 'image_url', 'rating', 'stock', 'category']}`
- `test_put_product_by_id_non_admin_returns_403`: PUT /api/products/:id as non-admin returns 403 Forbidden
  - Input: `{'auth_role': 'user', 'product_id': 1, 'body': {'name': 'Updated Product', 'description': 'Updated description', 'price': 199.99, 'image_url': 'http://example.com/updated.png', 'rating': 4.8, 'stock': 5, 'category': 'updated'}}`
  - Expected: `{'status_code': 403}`
- `test_put_product_by_id_missing_field_returns_422`: PUT /api/products/:id as admin with missing required field returns 422 Unprocessable Entity
  - Input: `{'auth_role': 'admin', 'product_id': 1, 'body': {'description': 'Updated description', 'price': 199.99, 'image_url': 'http://example.com/updated.png', 'rating': 4.8, 'stock': 5, 'category': 'updated'}}`
  - Expected: `{'status_code': 422}`

### 🔴 TEST — Tests: backend/src/models/product.ts
> Ref: §1.1 (modelos de `backend/src/models/product.ts`) · §1.2 (endpoints del módulo)
**Archivo a crear:** `backend/src/tests/test_product.py`

**Casos de prueba (implementar todos):**
- `test_product_model_creates_and_reads_product`: Product model can create and retrieve a Product with all fields correctly set
  - Input: `{'product': {'name': 'Model Test', 'description': 'Model test product', 'price': 10.5, 'image_url': 'http://example.com/model.png', 'rating': 3.5, 'stock': 7, 'category': 'model'}}`
  - Expected: `{'fields': ['id', 'name', 'description', 'price', 'image_url', 'rating', 'stock', 'category'], 'values': {'name': 'Model Test', 'description': 'Model test product', 'price': 10.5, 'image_url': 'http://example.com/model.png', 'rating': 3.5, 'stock': 7, 'category': 'model'}}`
- `test_product_model_missing_required_field_raises_error`: Creating a Product with missing required field (e.g. name) raises validation error
  - Input: `{'product': {'description': 'Missing name', 'price': 10.5, 'image_url': 'http://example.com/model.png', 'rating': 3.5, 'stock': 7, 'category': 'model'}}`
  - Expected: `{'raises': 'ValidationError'}`
- `test_product_model_negative_price_raises_error`: Creating a Product with negative price raises validation error
  - Input: `{'product': {'name': 'Negative Price', 'description': 'Negative price test', 'price': -1.0, 'image_url': 'http://example.com/model.png', 'rating': 3.5, 'stock': 7, 'category': 'model'}}`
  - Expected: `{'raises': 'ValidationError'}`

### 🔴 TEST — Tests: backend/src/services/productService.ts
> Ref: §1.1 (modelos de `backend/src/services/productService.ts`) · §1.2 (endpoints del módulo)
**Archivo a crear:** `backend/src/tests/test_productService.py`

**Casos de prueba (implementar todos):**
- `test_product_service_search_returns_matching_products`: productService.search_products returns products matching search and category filters
  - Input: `{'search': 'laptop', 'category': 'electronics'}`
  - Expected: `{'body_type': 'list', 'fields': ['id', 'name', 'category']}`
- `test_product_service_create_product_success`: productService.create_product with valid ProductCreate returns created Product
  - Input: `{'product': {'name': 'Service Product', 'description': 'Created by service', 'price': 50.0, 'image_url': 'http://example.com/service.png', 'rating': 4.0, 'stock': 20, 'category': 'service'}}`
  - Expected: `{'fields': ['id', 'name', 'description', 'price', 'image_url', 'rating', 'stock', 'category'], 'values': {'name': 'Service Product', 'description': 'Created by service', 'price': 50.0, 'image_url': 'http://example.com/service.png', 'rating': 4.0, 'stock': 20, 'category': 'service'}}`
- `test_product_service_create_product_missing_field_raises_error`: productService.create_product with missing required field raises validation error
  - Input: `{'product': {'description': 'Missing name', 'price': 50.0, 'image_url': 'http://example.com/service.png', 'rating': 4.0, 'stock': 20, 'category': 'service'}}`
  - Expected: `{'raises': 'ValidationError'}`
- `test_product_service_delete_product_success`: productService.delete_product deletes existing product and returns success
  - Input: `{'product_id': 2}`
  - Expected: `{'result': {'success': True}}`
- `test_product_service_delete_product_not_found_raises_error`: productService.delete_product with non-existent id raises NotFound error
  - Input: `{'product_id': 999}`
  - Expected: `{'raises': 'NotFoundError'}`

### 🔴 TEST — Tests: backend/src/routes/cart.ts
> Ref: §1.1 (modelos de `backend/src/models/cart.ts`) · §1.2 (endpoints del módulo)
**Archivo a crear:** `backend/src/tests/test_cart.py`

**Casos de prueba (implementar todos):**
- `test_cart_model_creates_cart_with_items_and_total`: Cart model correctly creates a Cart instance with items and computes total.
  - Input: `{'user_id': 1, 'items': [{'product_id': 1, 'quantity': 2, 'product': {'id': 1, 'name': 'Test Product', 'description': 'Desc', 'price': 10.0, 'image_url': 'http://img', 'rating': 4.5, 'stock': 10, 'category': 'cat'}}]}`
  - Expected: `{'fields': ['id', 'user_id', 'items', 'total'], 'total': 20.0}`
- `test_cart_model_empty_items_total_zero`: Cart model with empty items list sets total to 0.
  - Input: `{'user_id': 2, 'items': []}`
  - Expected: `{'fields': ['id', 'user_id', 'items', 'total'], 'total': 0}`
- `test_cart_item_negative_quantity_raises_validation_error`: CartItem with negative quantity raises validation error.
  - Input: `{'product_id': 1, 'quantity': -1, 'product': {'id': 1, 'name': 'Test Product', 'description': 'Desc', 'price': 10.0, 'image_url': 'http://img', 'rating': 4.5, 'stock': 10, 'category': 'cat'}}`
  - Expected: `{'raises': 'ValidationError'}`

### 🔴 TEST — Tests: backend/src/controllers/cartController.ts
> Ref: §1.1 (modelos de `backend/src/controllers/cartController.ts`) · §1.2 (endpoints del módulo)
**Archivo a crear:** `backend/src/tests/test_cartController.py`

**Casos de prueba (implementar todos):**
- `test_add_item_to_cart_valid_product_and_quantity`: POST /api/cart/items with valid product_id and quantity adds item to cart and returns 201 with updated Cart.
  - Input: `{'auth': 'Bearer valid_token', 'body': {'product_id': 1, 'quantity': 2}}`
  - Expected: `{'status_code': 201, 'fields': ['id', 'user_id', 'items', 'total']}`
- `test_add_item_to_cart_invalid_product_id_returns_404`: POST /api/cart/items with non-existent product_id returns 404 Not Found.
  - Input: `{'auth': 'Bearer valid_token', 'body': {'product_id': 9999, 'quantity': 1}}`
  - Expected: `{'status_code': 404}`
- `test_add_item_to_cart_missing_quantity_returns_422`: POST /api/cart/items without quantity field returns 422 Unprocessable Entity.
  - Input: `{'auth': 'Bearer valid_token', 'body': {'product_id': 1}}`
  - Expected: `{'status_code': 422}`
- `test_update_cart_item_valid_quantity`: PUT /api/cart/items with valid product_id and quantity updates the item and returns 200 with updated Cart.
  - Input: `{'auth': 'Bearer valid_token', 'body': {'product_id': 1, 'quantity': 5}}`
  - Expected: `{'status_code': 200, 'fields': ['id', 'user_id', 'items', 'total']}`
- `test_update_cart_item_zero_quantity_removes_item`: PUT /api/cart/items with quantity 0 removes the item from the cart and returns 200 with updated Cart.
  - Input: `{'auth': 'Bearer valid_token', 'body': {'product_id': 1, 'quantity': 0}}`
  - Expected: `{'status_code': 200, 'fields': ['id', 'user_id', 'items', 'total']}`
- `test_update_cart_item_invalid_product_id_returns_404`: PUT /api/cart/items with non-existent product_id returns 404 Not Found.
  - Input: `{'auth': 'Bearer valid_token', 'body': {'product_id': 9999, 'quantity': 2}}`
  - Expected: `{'status_code': 404}`
- `test_remove_cart_item_valid_product_id`: DELETE /api/cart/items with valid product_id removes the item from the cart and returns 204.
  - Input: `{'auth': 'Bearer valid_token', 'body': {'product_id': 1}}`
  - Expected: `{'status_code': 204}`
- `test_remove_cart_item_invalid_product_id_returns_404`: DELETE /api/cart/items with non-existent product_id returns 404 Not Found.
  - Input: `{'auth': 'Bearer valid_token', 'body': {'product_id': 9999}}`
  - Expected: `{'status_code': 404}`
- `test_add_item_to_cart_unauthenticated_returns_401`: POST /api/cart/items without bearer token returns 401 Unauthorized.
  - Input: `{'body': {'product_id': 1, 'quantity': 2}}`
  - Expected: `{'status_code': 401}`

### 🔴 TEST — Tests: backend/src/models/cart.ts
> Ref: §1.1 (modelos de `backend/src/models/cart.ts`) · §1.2 (endpoints del módulo)
**Archivo a crear:** `backend/src/tests/test_cart.py`

**Casos de prueba (implementar todos):**
- `test_cart_model_creates_cart_with_items_and_total`: Cart model correctly creates a Cart instance with items and computes total.
  - Input: `{'user_id': 1, 'items': [{'product_id': 1, 'quantity': 2, 'product': {'id': 1, 'name': 'Test Product', 'description': 'Desc', 'price': 10.0, 'image_url': 'http://img', 'rating': 4.5, 'stock': 10, 'category': 'cat'}}]}`
  - Expected: `{'fields': ['id', 'user_id', 'items', 'total'], 'total': 20.0}`
- `test_cart_model_empty_items_total_zero`: Cart model with empty items list sets total to 0.
  - Input: `{'user_id': 2, 'items': []}`
  - Expected: `{'fields': ['id', 'user_id', 'items', 'total'], 'total': 0}`
- `test_cart_item_negative_quantity_raises_validation_error`: CartItem with negative quantity raises validation error.
  - Input: `{'product_id': 1, 'quantity': -1, 'product': {'id': 1, 'name': 'Test Product', 'description': 'Desc', 'price': 10.0, 'image_url': 'http://img', 'rating': 4.5, 'stock': 10, 'category': 'cat'}}`
  - Expected: `{'raises': 'ValidationError'}`

### 🔴 TEST — Tests: backend/src/services/cartService.ts
> Ref: §1.1 (modelos de `backend/src/services/cartService.ts`) · §1.2 (endpoints del módulo)
**Archivo a crear:** `backend/src/tests/test_cartService.py`

**Casos de prueba (implementar todos):**
- `test_add_item_to_cart_service_adds_new_item`: cartService.add_item adds a new product to the user's cart and updates total.
  - Input: `{'user_id': 1, 'product_id': 1, 'quantity': 3}`
  - Expected: `{'cart': {'user_id': 1, 'items': [{'product_id': 1, 'quantity': 3}]}}`
- `test_add_item_to_cart_service_existing_item_increments_quantity`: cartService.add_item with existing product_id increments quantity in cart.
  - Input: `{'user_id': 1, 'product_id': 1, 'quantity': 2}`
  - Expected: `{'cart': {'user_id': 1, 'items': [{'product_id': 1, 'quantity': 5}]}}`
- `test_update_item_quantity_to_zero_removes_item`: cartService.update_item with quantity 0 removes the item from the cart.
  - Input: `{'user_id': 1, 'product_id': 1, 'quantity': 0}`
  - Expected: `{'cart': {'user_id': 1, 'items': []}}`
- `test_remove_item_from_cart_service_removes_item`: cartService.remove_item removes the specified product from the cart.
  - Input: `{'user_id': 1, 'product_id': 1}`
  - Expected: `{'cart': {'user_id': 1, 'items': []}}`
- `test_add_item_to_cart_service_invalid_product_id_raises_error`: cartService.add_item with invalid product_id raises NotFoundError.
  - Input: `{'user_id': 1, 'product_id': 9999, 'quantity': 1}`
  - Expected: `{'raises': 'NotFoundError'}`

### 🔴 TEST — Tests: backend/src/routes/orders.ts
> Ref: §1.1 (modelos de `backend/src/routes/orders.ts`) · §1.2 (endpoints del módulo)
**Archivo a crear:** `backend/src/tests/test_orders.py`

**Casos de prueba (implementar todos):**
- `test_post_api_orders_valid_request_creates_order`: POST /api/orders with valid OrderCreate payload and Bearer token returns 201 and Order object
  - Input: `{'headers': {'Authorization': 'Bearer <valid_token>'}, 'json': {'cart_id': 1, 'address': '123 Main St', 'payment_method': 'credit_card'}}`
  - Expected: `{'status_code': 201, 'fields': ['id', 'user_id', 'items', 'total', 'status', 'created_at']}`
- `test_post_api_orders_missing_address_returns_422`: POST /api/orders with missing address field returns 422 Unprocessable Entity
  - Input: `{'headers': {'Authorization': 'Bearer <valid_token>'}, 'json': {'cart_id': 1, 'payment_method': 'credit_card'}}`
  - Expected: `{'status_code': 422}`
- `test_post_api_orders_invalid_cart_id_returns_400`: POST /api/orders with non-existent cart_id returns 400 Bad Request
  - Input: `{'headers': {'Authorization': 'Bearer <valid_token>'}, 'json': {'cart_id': 9999, 'address': '123 Main St', 'payment_method': 'credit_card'}}`
  - Expected: `{'status_code': 400}`
- `test_post_api_orders_unauthenticated_returns_401`: POST /api/orders without Bearer token returns 401 Unauthorized
  - Input: `{'json': {'cart_id': 1, 'address': '123 Main St', 'payment_method': 'credit_card'}}`
  - Expected: `{'status_code': 401}`
- `test_get_api_orders_authenticated_returns_order_list`: GET /api/orders with Bearer token returns 200 and list of Order objects for the user
  - Input: `{'headers': {'Authorization': 'Bearer <valid_token>'}}`
  - Expected: `{'status_code': 200, 'type': 'array', 'item_fields': ['id', 'user_id', 'items', 'total', 'status', 'created_at']}`
- `test_get_api_orders_unauthenticated_returns_401`: GET /api/orders without Bearer token returns 401 Unauthorized
  - Expected: `{'status_code': 401}`
- `test_get_api_orders_id_valid_returns_order`: GET /api/orders/:id with valid order id and Bearer token returns 200 and Order object
  - Input: `{'headers': {'Authorization': 'Bearer <valid_token>'}, 'order_id': 1}`
  - Expected: `{'status_code': 200, 'fields': ['id', 'user_id', 'items', 'total', 'status', 'created_at']}`
- `test_get_api_orders_id_not_found_returns_404`: GET /api/orders/:id with non-existent order id returns 404 Not Found
  - Input: `{'headers': {'Authorization': 'Bearer <valid_token>'}, 'order_id': 9999}`
  - Expected: `{'status_code': 404}`
- `test_get_api_orders_id_other_user_returns_403`: GET /api/orders/:id for an order belonging to another user returns 403 Forbidden
  - Input: `{'headers': {'Authorization': 'Bearer <valid_token_other_user>'}, 'order_id': 1}`
  - Expected: `{'status_code': 403}`

### 🔴 TEST — Tests: backend/src/controllers/orderController.ts
> Ref: §1.1 (modelos de `backend/src/controllers/orderController.ts`) · §1.2 (endpoints del módulo)
**Archivo a crear:** `backend/src/tests/test_orderController.py`

**Casos de prueba (implementar todos):**
- `test_create_order_valid_data_returns_order`: orderController.createOrder with valid OrderCreate and user returns Order object with correct fields
  - Input: `{'user_id': 1, 'order_data': {'cart_id': 1, 'address': '123 Main St', 'payment_method': 'credit_card'}}`
  - Expected: `{'fields': ['id', 'user_id', 'items', 'total', 'status', 'created_at']}`
- `test_create_order_missing_payment_method_raises_validation_error`: orderController.createOrder with missing payment_method raises validation error
  - Input: `{'user_id': 1, 'order_data': {'cart_id': 1, 'address': '123 Main St'}}`
  - Expected: `{'raises': 'ValidationError'}`
- `test_create_order_cart_not_found_raises_not_found`: orderController.createOrder with non-existent cart_id raises NotFound error
  - Input: `{'user_id': 1, 'order_data': {'cart_id': 9999, 'address': '123 Main St', 'payment_method': 'credit_card'}}`
  - Expected: `{'raises': 'NotFound'}`
- `test_get_orders_for_user_returns_order_list`: orderController.getOrders returns list of Order objects for the given user_id
  - Input: `{'user_id': 1}`
  - Expected: `{'type': 'array', 'item_fields': ['id', 'user_id', 'items', 'total', 'status', 'created_at']}`
- `test_get_order_by_id_valid_returns_order`: orderController.getOrderById with valid order id and user_id returns Order object
  - Input: `{'user_id': 1, 'order_id': 1}`
  - Expected: `{'fields': ['id', 'user_id', 'items', 'total', 'status', 'created_at']}`
- `test_get_order_by_id_not_found_raises_not_found`: orderController.getOrderById with non-existent order id raises NotFound error
  - Input: `{'user_id': 1, 'order_id': 9999}`
  - Expected: `{'raises': 'NotFound'}`
- `test_get_order_by_id_other_user_raises_forbidden`: orderController.getOrderById for order belonging to another user raises Forbidden error
  - Input: `{'user_id': 2, 'order_id': 1}`
  - Expected: `{'raises': 'Forbidden'}`

### 🔴 TEST — Tests: backend/src/models/order.ts
> Ref: §1.1 (modelos de `backend/src/models/order.ts`) · §1.2 (endpoints del módulo)
**Archivo a crear:** `backend/src/tests/test_order.py`

**Casos de prueba (implementar todos):**
- `test_order_model_create_and_retrieve`: Order model can create and retrieve an Order with correct fields and relationships
  - Input: `{'order_data': {'user_id': 1, 'items': [{'product_id': 1, 'quantity': 2, 'product': {'id': 1, 'name': 'Test Product', 'description': 'A product', 'price': 10.0, 'image_url': 'http://img', 'rating': 4.5, 'stock': 100, 'category': 'test'}}], 'total': 20.0, 'status': 'pending', 'created_at': '2024-01-01T00:00:00Z'}}`
  - Expected: `{'fields': ['id', 'user_id', 'items', 'total', 'status', 'created_at']}`
- `test_order_model_missing_required_field_raises_error`: Order model creation missing required field (user_id) raises error
  - Input: `{'order_data': {'items': [], 'total': 0.0, 'status': 'pending', 'created_at': '2024-01-01T00:00:00Z'}}`
  - Expected: `{'raises': 'IntegrityError'}`
- `test_order_model_status_enum_constraint`: Order model only allows status values: pending, paid, shipped, delivered, cancelled
  - Input: `{'order_data': {'user_id': 1, 'items': [], 'total': 0.0, 'status': 'invalid_status', 'created_at': '2024-01-01T00:00:00Z'}}`
  - Expected: `{'raises': 'IntegrityError'}`
- `test_order_model_items_relationship`: Order model correctly associates CartItem objects as items
  - Input: `{'order_data': {'user_id': 1, 'items': [{'product_id': 2, 'quantity': 1, 'product': {'id': 2, 'name': 'Another Product', 'description': 'Another', 'price': 5.0, 'image_url': 'http://img2', 'rating': 4.0, 'stock': 50, 'category': 'test'}}], 'total': 5.0, 'status': 'pending', 'created_at': '2024-01-01T00:00:00Z'}}`
  - Expected: `{'fields': ['id', 'items']}`

### 🔴 TEST — Tests: backend/src/services/orderService.ts
> Ref: §1.1 (modelos de `backend/src/services/orderService.ts`) · §1.2 (endpoints del módulo)
**Archivo a crear:** `backend/src/tests/test_orderService.py`

**Casos de prueba (implementar todos):**
- `test_order_service_create_order_success`: orderService.createOrder with valid OrderCreate and user_id returns Order object
  - Input: `{'user_id': 1, 'order_data': {'cart_id': 1, 'address': '123 Main St', 'payment_method': 'credit_card'}}`
  - Expected: `{'fields': ['id', 'user_id', 'items', 'total', 'status', 'created_at']}`
- `test_order_service_create_order_invalid_cart_id_raises_error`: orderService.createOrder with invalid cart_id raises NotFound error
  - Input: `{'user_id': 1, 'order_data': {'cart_id': 9999, 'address': '123 Main St', 'payment_method': 'credit_card'}}`
  - Expected: `{'raises': 'NotFound'}`
- `test_order_service_create_order_missing_address_raises_validation_error`: orderService.createOrder with missing address raises ValidationError
  - Input: `{'user_id': 1, 'order_data': {'cart_id': 1, 'payment_method': 'credit_card'}}`
  - Expected: `{'raises': 'ValidationError'}`
- `test_order_service_get_orders_by_user_returns_list`: orderService.getOrdersByUser returns list of Order objects for user_id
  - Input: `{'user_id': 1}`
  - Expected: `{'type': 'array', 'item_fields': ['id', 'user_id', 'items', 'total', 'status', 'created_at']}`
- `test_order_service_get_order_by_id_valid`: orderService.getOrderById with valid order id and user_id returns Order object
  - Input: `{'user_id': 1, 'order_id': 1}`
  - Expected: `{'fields': ['id', 'user_id', 'items', 'total', 'status', 'created_at']}`
- `test_order_service_get_order_by_id_not_found_raises_error`: orderService.getOrderById with non-existent order id raises NotFound error
  - Input: `{'user_id': 1, 'order_id': 9999}`
  - Expected: `{'raises': 'NotFound'}`
- `test_order_service_get_order_by_id_other_user_raises_forbidden`: orderService.getOrderById for order belonging to another user raises Forbidden error
  - Input: `{'user_id': 2, 'order_id': 1}`
  - Expected: `{'raises': 'Forbidden'}`

### 🔴 TEST — Tests: backend/src/app.ts
> Ref: §1.1 (modelos de `backend/src/app.ts`) · §1.2 (endpoints del módulo)
**Archivo a crear:** `backend/src/tests/test_app.py`

**Casos de prueba (implementar todos):**
- `test_app_initializes_and_mounts_all_routes`: The Express app instance must initialize and mount all API routes as defined in the API contract (auth, products, cart, orders).
  - Expected: `{'routes': ['/api/auth/login', '/api/auth/register', '/api/auth/me', '/api/products', '/api/products/:id', '/api/cart', '/api/cart/items', '/api/orders', '/api/orders/:id']}`
- `test_app_healthcheck_endpoint_returns_200`: GET /healthcheck must return 200 OK with a JSON body indicating service status.
  - Input: `{'method': 'GET', 'path': '/healthcheck'}`
  - Expected: `{'status_code': 200, 'body': {'status': 'ok'}}`
- `test_app_returns_404_for_unknown_route`: Requests to unknown routes must return 404 Not Found with a JSON error message.
  - Input: `{'method': 'GET', 'path': '/api/unknown'}`
  - Expected: `{'status_code': 404, 'body_contains': 'Not Found'}`
- `test_app_error_handler_returns_500_on_unhandled_exception`: If a route handler raises an unhandled exception, the app must return 500 Internal Server Error with a JSON error message.
  - Input: `{'method': 'GET', 'path': '/api/products', 'simulate_error': True}`
  - Expected: `{'status_code': 500, 'body_contains': 'Internal Server Error'}`

### 🔴 TEST — Tests: backend/src/index.ts
> Ref: §1.1 (modelos de `backend/src/index.ts`) · §1.2 (endpoints del módulo)
**Archivo a crear:** `backend/src/tests/test_index.py`

**Casos de prueba (implementar todos):**
- `test_server_starts_and_listens_on_configured_port`: The Express server must start and listen on port 23001 as specified in the SPEC.md PORT TABLE.
  - Expected: `{'listening_port': 23001}`
- `test_server_logs_startup_message`: On startup, the server must log a message indicating it is running and listening on port 23001.
  - Expected: `{'log_contains': 'Listening on port 23001'}`
- `test_server_exits_on_app_initialization_failure`: If the Express app fails to initialize (e.g., due to a thrown error), the process must exit with a non-zero exit code.
  - Input: `{'simulate_app_init_error': True}`
  - Expected: `{'process_exit_code': 'non-zero'}`

### 🔴 TEST — Tests: backend/src/db/index.ts
> Ref: §1.1 (modelos de `backend/src/db/index.ts`) · §1.2 (endpoints del módulo)
**Archivo a crear:** `backend/src/tests/test_db_index.py`

**Casos de prueba (implementar todos):**
- `test_db_connection_establishes_successfully`: The DB connection module must establish a connection to the database using the correct configuration.
  - Input: `{'db_url': 'sqlite+aiosqlite:///:memory:'}`
  - Expected: `{'connection_successful': True}`
- `test_db_migrations_run_on_startup`: On startup, the DB module must run all pending migrations successfully.
  - Input: `{'pending_migrations': True}`
  - Expected: `{'migrations_applied': True}`
- `test_db_connection_failure_raises_error`: If the DB connection fails (e.g., invalid credentials or unreachable host), the module must raise an error and not proceed.
  - Input: `{'db_url': 'invalid://bad_url'}`
  - Expected: `{'raises_exception': True}`
- `test_db_migrations_handle_no_pending_migrations_gracefully`: If there are no pending migrations, the DB module must not throw an error and should log that the schema is up to date.
  - Input: `{'pending_migrations': False}`
  - Expected: `{'log_contains': 'No migrations to apply'}`

### 🔴 TEST — Tests: frontend/src/hooks/useAuth.ts
> Ref: §1.1 (modelos de `frontend/src/hooks/useAuth.ts`) · §1.2 (endpoints del módulo)
**Archivo a crear:** `frontend/tests/hooks/useAuth.test.tsx`

**Casos de prueba (implementar todos):**
- `should login successfully with valid credentials and set user/token state`: Calls POST /api/auth/login with valid UserLogin, expects AuthResponse, sets user and token in state.
  - Input: `{'method': 'login', 'args': {'email': 'user@example.com', 'password': 'ValidPass123'}}`
  - Expected: `{'status_code': 201, 'state': {'user': {'id': 1, 'email': 'user@example.com', 'name': 'Test User', 'avatar_url': None}, 'token': 'mocked.jwt.token'}}`
- `should fail login with invalid credentials and set error state`: Calls POST /api/auth/login with invalid password, expects error response and error state set.
  - Input: `{'method': 'login', 'args': {'email': 'user@example.com', 'password': 'wrong'}}`
  - Expected: `{'status_code': 401, 'state': {'error': 'Invalid credentials'}}`
- `should register successfully and set user/token state`: Calls POST /api/auth/register with valid UserRegister, expects AuthResponse, sets user and token in state.
  - Input: `{'method': 'register', 'args': {'email': 'newuser@example.com', 'password': 'NewPass123', 'name': 'New User'}}`
  - Expected: `{'status_code': 201, 'state': {'user': {'id': 2, 'email': 'newuser@example.com', 'name': 'New User', 'avatar_url': None}, 'token': 'mocked.jwt.token'}}`
- `should fetch current user with valid token`: Calls GET /api/auth/me with valid token, expects User object and updates user state.
  - Input: `{'method': 'fetchCurrentUser', 'args': {}}`
  - Expected: `{'status_code': 200, 'state': {'user': {'id': 1, 'email': 'user@example.com', 'name': 'Test User', 'avatar_url': None}}}`
- `should handle missing token when fetching current user`: Calls GET /api/auth/me without token, expects error and error state set.
  - Input: `{'method': 'fetchCurrentUser', 'args': {}}`
  - Expected: `{'status_code': 401, 'state': {'error': 'Unauthorized'}}`
- `should clear user and token state on logout`: Calls logout method, expects user and token state to be null/undefined.
  - Input: `{'method': 'logout', 'args': {}}`
  - Expected: `{'state': {'user': None, 'token': None}}`

### 🔴 TEST — Tests: frontend/src/hooks/useProducts.ts
> Ref: §1.1 (modelos de `frontend/src/hooks/useProducts.ts`) · §1.2 (endpoints del módulo)
**Archivo a crear:** `frontend/tests/hooks/useProducts.test.tsx`

**Casos de prueba (implementar todos):**
- `should fetch all products successfully`: Calls GET /api/products, expects Product[] and sets products state.
  - Input: `{'method': 'fetchProducts', 'args': {}}`
  - Expected: `{'status_code': 200, 'state': {'products': [{'id': 1, 'name': 'Product 1', 'description': 'Desc', 'price': 10, 'image_url': 'url', 'rating': 4.5, 'stock': 5, 'category': 'cat'}]}}`
- `should filter products by category and search`: Calls GET /api/products?search=foo&category=bar, expects filtered Product[] and updates products state.
  - Input: `{'method': 'fetchProducts', 'args': {'search': 'foo', 'category': 'bar'}}`
  - Expected: `{'status_code': 200, 'state': {'products': [{'id': 2, 'name': 'foo', 'description': 'desc', 'price': 20, 'image_url': 'url2', 'rating': 3.5, 'stock': 10, 'category': 'bar'}]}}`
- `should handle empty product list`: Calls GET /api/products when no products exist, expects empty array and products state set to [].
  - Input: `{'method': 'fetchProducts', 'args': {}}`
  - Expected: `{'status_code': 200, 'state': {'products': []}}`
- `should fetch product by id`: Calls GET /api/products/:id with valid id, expects Product and sets selectedProduct state.
  - Input: `{'method': 'fetchProductById', 'args': {'id': 1}}`
  - Expected: `{'status_code': 200, 'state': {'selectedProduct': {'id': 1, 'name': 'Product 1', 'description': 'Desc', 'price': 10, 'image_url': 'url', 'rating': 4.5, 'stock': 5, 'category': 'cat'}}}`
- `should handle error when fetching product by invalid id`: Calls GET /api/products/:id with non-existent id, expects error and error state set.
  - Input: `{'method': 'fetchProductById', 'args': {'id': 999}}`
  - Expected: `{'status_code': 404, 'state': {'error': 'Product not found'}}`

### 🔴 TEST — Tests: frontend/src/hooks/useCart.ts
> Ref: §1.1 (modelos de `frontend/src/hooks/useCart.ts`) · §1.2 (endpoints del módulo)
**Archivo a crear:** `frontend/tests/hooks/useCart.test.tsx`

**Casos de prueba (implementar todos):**
- `should fetch cart for authenticated user`: Calls GET /api/cart with valid token, expects Cart object and sets cart state.
  - Input: `{'method': 'fetchCart', 'args': {}}`
  - Expected: `{'status_code': 200, 'state': {'cart': {'id': 1, 'user_id': 1, 'items': [], 'total': 0}}}`
- `should add item to cart and update cart state`: Calls POST /api/cart/items with valid CartAddItem, expects updated Cart and updates cart state.
  - Input: `{'method': 'addItem', 'args': {'product_id': 1, 'quantity': 2}}`
  - Expected: `{'status_code': 201, 'state': {'cart': {'id': 1, 'user_id': 1, 'items': [{'product_id': 1, 'quantity': 2, 'product': {'id': 1, 'name': 'Product 1', 'description': 'Desc', 'price': 10, 'image_url': 'url', 'rating': 4.5, 'stock': 5, 'category': 'cat'}}], 'total': 20}}}`
- `should update item quantity in cart`: Calls PUT /api/cart/items with valid CartUpdateItem, expects updated Cart and updates cart state.
  - Input: `{'method': 'updateItem', 'args': {'product_id': 1, 'quantity': 3}}`
  - Expected: `{'status_code': 200, 'state': {'cart': {'id': 1, 'user_id': 1, 'items': [{'product_id': 1, 'quantity': 3, 'product': {'id': 1, 'name': 'Product 1', 'description': 'Desc', 'price': 10, 'image_url': 'url', 'rating': 4.5, 'stock': 5, 'category': 'cat'}}], 'total': 30}}}`
- `should remove item from cart`: Calls DELETE /api/cart/items with valid CartRemoveItem, expects updated Cart and updates cart state.
  - Input: `{'method': 'removeItem', 'args': {'product_id': 1}}`
  - Expected: `{'status_code': 200, 'state': {'cart': {'id': 1, 'user_id': 1, 'items': [], 'total': 0}}}`
- `should handle error when adding item with invalid product_id`: Calls POST /api/cart/items with non-existent product_id, expects error and error state set.
  - Input: `{'method': 'addItem', 'args': {'product_id': 999, 'quantity': 1}}`
  - Expected: `{'status_code': 404, 'state': {'error': 'Product not found'}}`
- `should handle unauthorized error when fetching cart without token`: Calls GET /api/cart without token, expects error and error state set.
  - Input: `{'method': 'fetchCart', 'args': {}}`
  - Expected: `{'status_code': 401, 'state': {'error': 'Unauthorized'}}`

### 🔴 TEST — Tests: frontend/src/hooks/useOrders.ts
> Ref: §1.1 (modelos de `frontend/src/hooks/useOrders.ts`) · §1.2 (endpoints del módulo)
**Archivo a crear:** `frontend/tests/hooks/useOrders.test.tsx`

**Casos de prueba (implementar todos):**
- `should fetch all orders for authenticated user`: Calls GET /api/orders with valid token, expects Order[] and sets orders state.
  - Input: `{'method': 'fetchOrders', 'args': {}}`
  - Expected: `{'status_code': 200, 'state': {'orders': [{'id': 1, 'user_id': 1, 'items': [], 'total': 0, 'status': 'pending', 'created_at': '2024-01-01T00:00:00Z'}]}}`
- `should create order successfully`: Calls POST /api/orders with valid OrderCreate, expects Order and updates orders state.
  - Input: `{'method': 'createOrder', 'args': {'cart_id': 1, 'address': '123 Main St', 'payment_method': 'credit_card'}}`
  - Expected: `{'status_code': 201, 'state': {'order': {'id': 2, 'user_id': 1, 'items': [], 'total': 0, 'status': 'pending', 'created_at': '2024-01-02T00:00:00Z'}}}`
- `should fetch order by id`: Calls GET /api/orders/:id with valid id, expects Order and sets selectedOrder state.
  - Input: `{'method': 'fetchOrderById', 'args': {'id': 1}}`
  - Expected: `{'status_code': 200, 'state': {'selectedOrder': {'id': 1, 'user_id': 1, 'items': [], 'total': 0, 'status': 'pending', 'created_at': '2024-01-01T00:00:00Z'}}}`
- `should handle error when creating order with missing fields`: Calls POST /api/orders with missing address, expects validation error and error state set.
  - Input: `{'method': 'createOrder', 'args': {'cart_id': 1, 'payment_method': 'credit_card'}}`
  - Expected: `{'status_code': 400, 'state': {'error': 'Address is required'}}`
- `should handle error when fetching order by invalid id`: Calls GET /api/orders/:id with non-existent id, expects error and error state set.
  - Input: `{'method': 'fetchOrderById', 'args': {'id': 999}}`
  - Expected: `{'status_code': 404, 'state': {'error': 'Order not found'}}`
- `should handle unauthorized error when fetching orders without token`: Calls GET /api/orders without token, expects error and error state set.
  - Input: `{'method': 'fetchOrders', 'args': {}}`
  - Expected: `{'status_code': 401, 'state': {'error': 'Unauthorized'}}`

### 🟢 PROD — Backend — Auth, User, and JWT endpoints
> Implement authentication and user management endpoints:
**Archivos:**
  - `backend/src/routes/auth.ts`  
  - `backend/src/controllers/authController.ts`  
  - `backend/src/middlewares/auth.ts`  
  - `backend/src/middlewares/errorHandler.ts`  
  - `backend/src/models/user.ts`  
  - `backend/src/services/userService.ts`  
  - `backend/src/utils/jwt.ts`  
  - `backend/src/utils/password.ts`


### 🟢 PROD — Backend — Products (CRUD, search, admin)
> Implement product catalog endpoints:
**Archivos:**
  - `backend/src/routes/products.ts`  
  - `backend/src/controllers/productController.ts`  
  - `backend/src/models/product.ts`  
  - `backend/src/services/productService.ts`


### 🟢 PROD — Backend — Cart (add/update/remove, get)
> Implement cart endpoints and logic:
**Archivos:**
  - `backend/src/routes/cart.ts`  
  - `backend/src/controllers/cartController.ts`  
  - `backend/src/models/cart.ts`  
  - `backend/src/services/cartService.ts`


### 🟢 PROD — Backend — Orders (create, list, detail)
> Implement order endpoints and logic:
**Archivos:**
  - `backend/src/routes/orders.ts`  
  - `backend/src/controllers/orderController.ts`  
  - `backend/src/models/order.ts`  
  - `backend/src/services/orderService.ts`


### 🟢 PROD — Backend — Express app, entrypoint, DB, migrations, healthcheck
> Wire up the Express app, DB connection, migrations, error handling, and healthcheck:
**Archivos:**
  - `backend/src/app.ts`  
  - `backend/src/index.ts`  
  - `backend/src/db/index.ts`


### 🟢 PROD — Frontend — Design tokens, types, API client, hooks
> Implement all design tokens, shared types, API client, and React hooks for state management:
**Archivos:**
  - `frontend/src/hooks/useAuth.ts`  
  - `frontend/src/hooks/useProducts.ts`  
  - `frontend/src/hooks/useCart.ts`  
  - `frontend/src/hooks/useOrders.ts`

**Detalle:**
[DEPENDENCY NOTE: The following files are created by item 1. Import/use them — do NOT recreate: frontend/src/styles/tokens.ts, frontend/src/types/index.ts, frontend/src/utils/api.ts]

## Wave 3

### 🔴 TEST — Tests: frontend/src/components/ui/NavbarPrincipal.tsx
> Ref: §1.1 (modelos de `frontend/src/components/ui/NavbarPrincipal.tsx`) · §1.2 (endpoints del módulo)
**Archivo a crear:** `frontend/tests/components/ui/NavbarPrincipal.test.tsx`

**Casos de prueba (implementar todos):**
- `renders_navbar_with_logo_and_links`: NavbarPrincipal renders the logo and all navigation links as per Figma contract.
  - Expected: `{'elements': [{'role': 'img', 'alt': 'Logo'}, {'role': 'link', 'text': 'Inicio'}, {'role': 'link', 'text': 'Productos'}, {'role': 'link', 'text': 'Carrito'}, {'role': 'link', 'text': 'Mi cuenta'}]}`
- `shows_user_avatar_when_logged_in`: NavbarPrincipal displays the user's avatar when a valid user is provided.
  - Input: `{'user': {'id': 1, 'email': 'user@test.com', 'name': 'Test User', 'avatar_url': 'https://example.com/avatar.png'}}`
  - Expected: `{'elements': [{'role': 'img', 'alt': 'Test User'}]}`
- `shows_login_button_when_no_user`: NavbarPrincipal displays a login button when no user is provided.
  - Input: `{'user': None}`
  - Expected: `{'elements': [{'role': 'button', 'text': 'Iniciar sesión'}]}`
- `highlights_active_link_based_on_route`: NavbarPrincipal highlights the active navigation link based on the current route.
  - Input: `{'route': '/productos'}`
  - Expected: `{'elements': [{'role': 'link', 'text': 'Productos', 'active': True}]}`

### 🔴 TEST — Tests: frontend/src/components/ui/CTAButton.tsx
> Ref: §1.1 (modelos de `frontend/src/components/ui/CTAButton.tsx`) · §1.2 (endpoints del módulo)
**Archivo a crear:** `frontend/tests/components/ui/CTAButton.test.tsx`

**Casos de prueba (implementar todos):**
- `renders_button_with_text_and_click_handler`: CTAButton renders with the provided text and calls onClick handler when clicked.
  - Input: `{'children': 'Comprar ahora', 'onClick': 'mockFn'}`
  - Expected: `{'elements': [{'role': 'button', 'text': 'Comprar ahora'}], 'events': [{'type': 'click', 'handlerCalled': True}]}`
- `renders_disabled_button_when_disabled_prop_true`: CTAButton renders as disabled when the disabled prop is true.
  - Input: `{'children': 'Comprar ahora', 'disabled': True}`
  - Expected: `{'elements': [{'role': 'button', 'text': 'Comprar ahora', 'disabled': True}]}`
- `does_not_call_onClick_when_disabled`: CTAButton does not call onClick handler when disabled and clicked.
  - Input: `{'children': 'Comprar ahora', 'disabled': True, 'onClick': 'mockFn'}`
  - Expected: `{'events': [{'type': 'click', 'handlerCalled': False}]}`
- `renders_loading_spinner_when_loading_prop_true`: CTAButton displays a loading spinner when loading prop is true.
  - Input: `{'children': 'Comprar ahora', 'loading': True}`
  - Expected: `{'elements': [{'role': 'progressbar'}]}`

### 🔴 TEST — Tests: frontend/src/components/ui/CardDeProducto.tsx
> Ref: §1.1 (modelos de `frontend/src/components/ui/CardDeProducto.tsx`) · §1.2 (endpoints del módulo)
**Archivo a crear:** `frontend/tests/components/ui/CardDeProducto.test.tsx`

**Casos de prueba (implementar todos):**
- `renders_product_card_with_all_fields`: CardDeProducto renders product name, image, price, rating, and stock as per Product interface.
  - Input: `{'product': {'id': 1, 'name': 'Camiseta', 'description': 'Camiseta de algodón', 'price': 25.5, 'image_url': 'https://example.com/camiseta.png', 'rating': 4.5, 'stock': 10, 'category': 'Ropa'}}`
  - Expected: `{'elements': [{'role': 'img', 'alt': 'Camiseta'}, {'text': 'Camiseta'}, {'text': '$25.50'}, {'text': '4.5'}, {'text': 'En stock: 10'}]}`
- `shows_out_of_stock_label_when_stock_zero`: CardDeProducto displays 'Agotado' label when product stock is 0.
  - Input: `{'product': {'id': 2, 'name': 'Pantalón', 'description': 'Pantalón de mezclilla', 'price': 40, 'image_url': 'https://example.com/pantalon.png', 'rating': 4, 'stock': 0, 'category': 'Ropa'}}`
  - Expected: `{'elements': [{'text': 'Agotado'}]}`
- `renders_default_image_when_image_url_missing`: CardDeProducto renders a default image when product.image_url is missing or empty.
  - Input: `{'product': {'id': 3, 'name': 'Zapatos', 'description': 'Zapatos deportivos', 'price': 60, 'image_url': '', 'rating': 3.5, 'stock': 5, 'category': 'Calzado'}}`
  - Expected: `{'elements': [{'role': 'img', 'alt': 'Zapatos', 'src': 'default-product.png'}]}`
- `calls_onAddToCart_when_add_button_clicked`: CardDeProducto calls onAddToCart handler with product id when 'Agregar al carrito' button is clicked.
  - Input: `{'product': {'id': 4, 'name': 'Gorra', 'description': 'Gorra ajustable', 'price': 15, 'image_url': 'https://example.com/gorra.png', 'rating': 5, 'stock': 3, 'category': 'Accesorios'}, 'onAddToCart': 'mockFn'}`
  - Expected: `{'events': [{'type': 'click', 'handlerCalledWith': 4}]}`

### 🔴 TEST — Tests: frontend/src/components/ui/InputDeFormulario.tsx
> Ref: §1.1 (modelos de `frontend/src/components/ui/InputDeFormulario.tsx`) · §1.2 (endpoints del módulo)
**Archivo a crear:** `frontend/tests/components/ui/InputDeFormulario.test.tsx`

**Casos de prueba (implementar todos):**
- `renders_input_with_label_and_placeholder`: InputDeFormulario renders with the provided label and placeholder.
  - Input: `{'label': 'Correo electrónico', 'placeholder': 'Ingresa tu correo'}`
  - Expected: `{'elements': [{'role': 'textbox', 'placeholder': 'Ingresa tu correo'}, {'text': 'Correo electrónico'}]}`
- `calls_onChange_with_new_value`: InputDeFormulario calls onChange handler with the new value when user types.
  - Input: `{'label': 'Nombre', 'onChange': 'mockFn'}`
  - Expected: `{'events': [{'type': 'change', 'handlerCalledWith': 'Nuevo valor'}]}`
- `shows_error_message_when_error_prop_provided`: InputDeFormulario displays an error message when error prop is set.
  - Input: `{'label': 'Contraseña', 'error': 'Campo requerido'}`
  - Expected: `{'elements': [{'text': 'Campo requerido'}]}`
- `renders_as_password_input_when_type_password`: InputDeFormulario renders as a password input when type is set to 'password'.
  - Input: `{'label': 'Contraseña', 'type': 'password'}`
  - Expected: `{'elements': [{'role': 'textbox', 'type': 'password'}]}`

### 🔴 TEST — Tests: frontend/src/components/ui/Footer.tsx
> Ref: §1.1 (modelos de `frontend/src/components/ui/Footer.tsx`) · §1.2 (endpoints del módulo)
**Archivo a crear:** `frontend/tests/components/ui/Footer.test.tsx`

**Casos de prueba (implementar todos):**
- `renders_footer_with_copyright_and_links`: Footer renders copyright text and all footer links.
  - Expected: `{'elements': [{'text': '©'}, {'role': 'link', 'text': 'Política de privacidad'}, {'role': 'link', 'text': 'Términos de servicio'}]}`
- `renders_social_media_icons_when_provided`: Footer renders social media icons when social links are provided.
  - Input: `{'socialLinks': [{'platform': 'twitter', 'url': 'https://twitter.com/test'}, {'platform': 'facebook', 'url': 'https://facebook.com/test'}]}`
  - Expected: `{'elements': [{'role': 'link', 'href': 'https://twitter.com/test'}, {'role': 'link', 'href': 'https://facebook.com/test'}]}`
- `renders_default_links_when_no_props`: Footer renders default links when no props are provided.
  - Expected: `{'elements': [{'role': 'link', 'text': 'Política de privacidad'}, {'role': 'link', 'text': 'Términos de servicio'}]}`
- `renders_accessibility_attributes`: Footer includes appropriate accessibility attributes (role, aria-label).
  - Expected: `{'elements': [{'role': 'contentinfo', 'aria-label': 'Pie de página'}]}`

### 🟢 PROD — Frontend — UI components (Navbar, CTAButton, Card, Input, Footer)
> Implement all base UI components as per Figma contract:
**Archivos:**
  - `frontend/src/components/ui/NavbarPrincipal.tsx`  
  - `frontend/src/components/ui/CTAButton.tsx`  
  - `frontend/src/components/ui/CardDeProducto.tsx`  
  - `frontend/src/components/ui/InputDeFormulario.tsx`  
  - `frontend/src/components/ui/Footer.tsx`


## Wave 4

### 🔴 TEST — Tests: frontend/src/pages/Inicio.tsx
> Ref: §1.1 (modelos de `frontend/src/pages/Inicio.tsx`) · §1.2 (endpoints del módulo)
**Archivo a crear:** `frontend/tests/pages/Inicio.test.tsx`

**Casos de prueba (implementar todos):**
- `renders_inicio_page_with_featured_products`: Should render the Inicio page and display a list of featured products fetched from /api/products
  - Expected: `{'elements': ['featured-products-section', 'product-card'], 'api_calls': [{'endpoint': '/api/products', 'method': 'GET', 'response': [{'id': 1, 'name': 'Producto Destacado', 'description': 'Descripción', 'price': 100, 'image_url': 'http://img.com/1.jpg', 'rating': 4.5, 'stock': 10, 'category': 'Electrónica'}]}]}`
- `shows_loading_state_while_fetching_products`: Should display a loading indicator while products are being fetched from /api/products
  - Expected: `{'elements': ['loading-indicator']}`
- `displays_error_message_on_products_fetch_failure`: Should display an error message if fetching products from /api/products fails
  - Expected: `{'elements': ['error-message'], 'api_calls': [{'endpoint': '/api/products', 'method': 'GET', 'response': {'status_code': 500}}]}`

### 🔴 TEST — Tests: frontend/src/pages/CatalogoDeProductos.tsx
> Ref: §1.1 (modelos de `frontend/src/pages/CatalogoDeProductos.tsx`) · §1.2 (endpoints del módulo)
**Archivo a crear:** `frontend/tests/pages/CatalogoDeProductos.test.tsx`

**Casos de prueba (implementar todos):**
- `renders_catalog_with_product_list`: Should render the catalog page and display a list of products fetched from /api/products
  - Expected: `{'elements': ['catalog-list', 'product-card'], 'api_calls': [{'endpoint': '/api/products', 'method': 'GET', 'response': [{'id': 2, 'name': 'Producto 2', 'description': 'Descripción 2', 'price': 200, 'image_url': 'http://img.com/2.jpg', 'rating': 4.0, 'stock': 5, 'category': 'Libros'}]}]}`
- `filters_products_by_category`: Should filter products by category when a category is selected, sending ?category= value to /api/products
  - Input: `{'category': 'Libros'}`
  - Expected: `{'api_calls': [{'endpoint': '/api/products?category=Libros', 'method': 'GET'}], 'elements': ['product-card']}`
- `shows_no_products_message_when_empty`: Should display a 'no products found' message if /api/products returns an empty array
  - Expected: `{'elements': ['no-products-message'], 'api_calls': [{'endpoint': '/api/products', 'method': 'GET', 'response': []}]}`

### 🔴 TEST — Tests: frontend/src/pages/DetalleDeProducto.tsx
> Ref: §1.1 (modelos de `frontend/src/pages/DetalleDeProducto.tsx`) · §1.2 (endpoints del módulo)
**Archivo a crear:** `frontend/tests/pages/DetalleDeProducto.test.tsx`

**Casos de prueba (implementar todos):**
- `renders_product_details_for_valid_id`: Should render product details when a valid product id is provided and /api/products/:id returns a Product
  - Input: `{'product_id': 3}`
  - Expected: `{'elements': ['product-name', 'product-description', 'add-to-cart-button'], 'api_calls': [{'endpoint': '/api/products/3', 'method': 'GET', 'response': {'id': 3, 'name': 'Producto 3', 'description': 'Descripción 3', 'price': 300, 'image_url': 'http://img.com/3.jpg', 'rating': 5, 'stock': 2, 'category': 'Juguetes'}}]}`
- `shows_not_found_message_for_invalid_product_id`: Should display a 'product not found' message if /api/products/:id returns 404
  - Input: `{'product_id': 999}`
  - Expected: `{'elements': ['not-found-message'], 'api_calls': [{'endpoint': '/api/products/999', 'method': 'GET', 'response': {'status_code': 404}}]}`
- `disables_add_to_cart_button_when_out_of_stock`: Should disable the 'add to cart' button if the product stock is 0
  - Input: `{'product': {'id': 4, 'name': 'Producto 4', 'description': 'Sin stock', 'price': 400, 'image_url': 'http://img.com/4.jpg', 'rating': 3, 'stock': 0, 'category': 'Electrodomésticos'}}`
  - Expected: `{'elements': [{'selector': 'add-to-cart-button', 'disabled': True}]}`

### 🔴 TEST — Tests: frontend/src/pages/CarritoDeCompras.tsx
> Ref: §1.1 (modelos de `frontend/src/pages/CarritoDeCompras.tsx`) · §1.2 (endpoints del módulo)
**Archivo a crear:** `frontend/tests/pages/CarritoDeCompras.test.tsx`

**Casos de prueba (implementar todos):**
- `renders_cart_with_items_for_authenticated_user`: Should render the cart page and display cart items fetched from /api/cart for an authenticated user
  - Input: `{'auth_token': 'valid_token'}`
  - Expected: `{'elements': ['cart-item', 'cart-total'], 'api_calls': [{'endpoint': '/api/cart', 'method': 'GET', 'headers': {'Authorization': 'Bearer valid_token'}, 'response': {'id': 1, 'user_id': 1, 'items': [{'product_id': 2, 'quantity': 1, 'product': {'id': 2, 'name': 'Producto 2', 'description': 'Descripción 2', 'price': 200, 'image_url': 'http://img.com/2.jpg', 'rating': 4.0, 'stock': 5, 'category': 'Libros'}}], 'total': 200}}]}`
- `shows_empty_cart_message_when_no_items`: Should display an 'empty cart' message if /api/cart returns an empty items array
  - Input: `{'auth_token': 'valid_token'}`
  - Expected: `{'elements': ['empty-cart-message'], 'api_calls': [{'endpoint': '/api/cart', 'method': 'GET', 'headers': {'Authorization': 'Bearer valid_token'}, 'response': {'id': 1, 'user_id': 1, 'items': [], 'total': 0}}]}`
- `displays_error_message_on_cart_fetch_failure`: Should display an error message if fetching cart from /api/cart fails (e.g., 401 Unauthorized or 500 error)
  - Input: `{'auth_token': 'invalid_token'}`
  - Expected: `{'elements': ['error-message'], 'api_calls': [{'endpoint': '/api/cart', 'method': 'GET', 'headers': {'Authorization': 'Bearer invalid_token'}, 'response': {'status_code': 401}}]}`

### 🔴 TEST — Tests: frontend/src/App.tsx
> Ref: §1.1 (modelos de `frontend/src/App.tsx`) · §1.2 (endpoints del módulo)
**Archivo a crear:** `frontend/tests/App.test.tsx`

**Casos de prueba (implementar todos):**
- `renders_navigation_and_routes_to_inicio_by_default`: Should render the navigation bar and route to the Inicio page by default
  - Expected: `{'elements': ['navbar', 'inicio-page']}`
- `navigates_to_catalogo_page_on_catalogo_link_click`: Should navigate to the CatalogoDeProductos page when the catalog link is clicked
  - Input: `{'navigation': 'catalogo'}`
  - Expected: `{'elements': ['catalogo-page']}`
- `shows_404_page_for_unknown_route`: Should display a 404 not found page when navigating to an unknown route
  - Input: `{'navigation': '/unknown'}`
  - Expected: `{'elements': ['not-found-page']}`

### 🔴 TEST — Tests: frontend/src/main.tsx
> Ref: §1.1 (modelos de `frontend/src/main.tsx`) · §1.2 (endpoints del módulo)
**Archivo a crear:** `frontend/tests/main.test.tsx`

**Casos de prueba (implementar todos):**
- `mounts_app_component_to_dom`: Should mount the App component to the DOM element with id 'root'
  - Expected: `{'elements': ['#root > *']}`
- `renders_app_without_crashing`: Should render the App component without throwing errors
  - Expected: `{'no_errors': True}`
- `shows_error_boundary_on_render_error`: Should display the error boundary UI if an error is thrown during App rendering
  - Input: `{'simulate_error': True}`
  - Expected: `{'elements': ['error-boundary']}`

### 🟢 PROD — Frontend — Pages: Inicio, Catálogo, Detalle, Carrito
> Implement all main pages as per Figma contract, using hooks and UI components:
**Archivos:**
  - `frontend/src/pages/Inicio.tsx`  
  - `frontend/src/pages/CatalogoDeProductos.tsx`  
  - `frontend/src/pages/DetalleDeProducto.tsx`  
  - `frontend/src/pages/CarritoDeCompras.tsx`  
  - `frontend/src/App.tsx`  
  - `frontend/src/main.tsx`


---

# §3 Reglas de Infraestructura (obligatorias)

## §3.1 Dockerfiles
- `WORKDIR /app` en todos los Dockerfiles — paths portables, nunca UUIDs ni `/workspace/...`
- El `docker build` debe funcionar en cualquier máquina sin modificaciones

## §3.2 Base de Datos — Auto-Init Obligatorio
Si el proyecto usa base de datos relacional (PostgreSQL, MySQL, SQLite, MariaDB, etc.),
el backend DEBE ejecutar esta secuencia automáticamente al arrancar el contenedor:

1. **Esperar a que la DB esté lista** — retry loop o wait-for-it, nunca asumir que está disponible
2. **Correr migraciones** — `alembic upgrade head` / `prisma migrate deploy` / `knex migrate:latest` / etc.
3. **Seed de datos de ejemplo** — solo si la tabla principal está vacía (idempotente, nunca duplica al reiniciar)
   - Insertar **3–5 registros realistas** por entidad principal
   - El seed usa los mismos modelos/schemas del proyecto — nunca SQL crudo hardcodeado
   - Patrón Python: `if db.query(Model).count() == 0: db.add_all([...]); db.commit()`
   - Patrón Node: `const count = await prisma.model.count(); if (count === 0) { await prisma.model.createMany({...}) }`

Resultado: después de `./run.sh` la app tiene datos de ejemplo listos, sin pasos manuales.

## §3.3 Puertos de Servicio
- Rango obligatorio para **todos** los puertos del host en docker-compose.yml: **21000–65000**.
- Aplica a TODOS los servicios: backends, frontends Y bases de datos / infraestructura.
- El puerto interno del contenedor se mantiene en el default de la tecnología:
  | Tecnología | Puerto interno | Ejemplo host mapping |
  |-----------|---------------|----------------------|
  | PostgreSQL | 5432 | `'25432:5432'` |
  | MySQL      | 3306 | `'23306:3306'` |
  | Redis      | 6379 | `'26379:6379'` |
  | MongoDB    | 27017 | `'37017:27017'` |
  | Backend API | (PORT TABLE §1.1) | `'23001:23001'` |
- NUNCA exponer 3000, 5000, 5432, 6379, 8000, 8080, 8443 en el lado del host.
- El Tech Lead remapeará automáticamente cualquier puerto fuera del rango 21000–65000.

## §3.4 Frontend con Vite / React / Vue
- `index.html` en la RAÍZ del proyecto (mismo nivel que `package.json` y `vite.config.js`)
- NUNCA solo en `public/` — Vite requiere el entry point en la raíz
- Entry point: `<script type='module' src='/src/main.jsx'></script>`

## §3.5 Variables de Entorno
- Vite: `import.meta.env.VITE_NOMBRE` con fallback → `|| 'http://localhost:PUERTO'` (PUERTO del PORT TABLE §1.1)
- Nunca hardcodear URLs, tokens ni secrets en código fuente

## §3.6 Criterios de Finalización
- Todos los archivos listados en §2 deben existir en disco
- Código completo y funcional — sin TODOs ni stubs
- Tests corriendo y pasando antes del commit final
- `git add -A && git commit -m 'feat: implement project'`

## §3.7 Configuración de Test Tooling (requerida por ítems 🔴 TEST del §2)

### jest
- Test files → `{project_root}/tests/*.test.{js,jsx,ts,tsx}` (never `.spec.*` co-located with source)
- `package.json` MUST include in `devDependencies`: `jest`, `@types/jest`
- `package.json` MUST include script: `"test": "jest --coverage"`
- Run: `npx jest --coverage`

### pytest
- Test files → `{service_root}/tests/test_*.py` (never co-located with source)
- `requirements.txt` MUST include: `pytest`, `pytest-cov`, `pytest-asyncio`, `httpx`
- Run: `python -m pytest tests/ --tb=short -q --cov=. --cov-report=term-missing`

### vitest
- Test files → `{frontend_root}/tests/*.test.{js,jsx,ts,tsx}` (never `.spec.*` co-located with source)
- `package.json` MUST include in `devDependencies`: `vitest`, `@vitest/coverage-v8`, `jsdom`
- For React projects also add: `@testing-library/react`, `@testing-library/jest-dom`
- `package.json` MUST include script: `"test": "vitest run --coverage"`
- `vite.config.*` MUST include `test` section:
  ```js
  test: { globals: true, environment: 'jsdom', include: ['tests/**/*.test.{js,jsx,ts,tsx}'] }
  ```
- Create `{frontend_root}/tests/setup.js` with: `import '@testing-library/jest-dom'`
- Run: `npx vitest run --coverage`