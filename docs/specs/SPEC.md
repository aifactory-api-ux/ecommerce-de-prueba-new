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