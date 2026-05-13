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

export interface ProductCreate {
  name: string;
  description: string;
  price: number;
  image_url: string;
  rating: number;
  stock: number;
  category: string;
}

export interface User {
  id: number;
  email: string;
  name: string;
  avatar_url: string | null;
}

export interface UserRegister {
  email: string;
  password: string;
  name: string;
}

export interface UserLogin {
  email: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export interface CartItem {
  product_id: number;
  quantity: number;
  product: Product;
}

export interface Cart {
  id: number;
  user_id: number;
  items: CartItem[];
  total: number;
}

export interface CartAddItem {
  product_id: number;
  quantity: number;
}

export interface CartUpdateItem {
  product_id: number;
  quantity: number;
}

export interface CartRemoveItem {
  product_id: number;
}

export interface Order {
  id: number;
  user_id: number;
  items: CartItem[];
  total: number;
  status: 'pending' | 'paid' | 'shipped' | 'delivered' | 'cancelled';
  created_at: string;
}

export interface OrderCreate {
  cart_id: number;
  address: string;
  payment_method: string;
}