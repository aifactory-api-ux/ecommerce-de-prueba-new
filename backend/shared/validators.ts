import { ProductCreate, UserRegister, CartAddItem } from '../src/types/index';

function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

function isValidUrl(url: string): boolean {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
}

export function validateProduct(data: unknown): string[] {
  const errors: string[] = [];
  const product = data as Partial<ProductCreate>;

  if (!product.name || typeof product.name !== 'string' || product.name.trim() === '') {
    errors.push('name is required');
  }

  if (!product.description || typeof product.description !== 'string') {
    errors.push('description is required');
  }

  if (typeof product.price !== 'number' || product.price < 0) {
    errors.push('price must be a non-negative number');
  }

  if (!product.image_url || !isValidUrl(product.image_url)) {
    errors.push('image_url must be a valid URL');
  }

  if (typeof product.rating !== 'number' || product.rating < 0 || product.rating > 5) {
    errors.push('rating must be a number between 0 and 5');
  }

  if (typeof product.stock !== 'number' || product.stock < 0 || !Number.isInteger(product.stock)) {
    errors.push('stock must be a non-negative integer');
  }

  if (!product.category || typeof product.category !== 'string') {
    errors.push('category is required');
  }

  return errors;
}

export function validateUserRegister(data: unknown): string[] {
  const errors: string[] = [];
  const user = data as Partial<UserRegister>;

  if (!user.email || !isValidEmail(user.email)) {
    errors.push('email must be a valid email address');
  }

  if (!user.password || typeof user.password !== 'string' || user.password.length < 6) {
    errors.push('password must be at least 6 characters');
  }

  if (!user.name || typeof user.name !== 'string' || user.name.trim() === '') {
    errors.push('name is required');
  }

  return errors;
}

export function validateCartAddItem(data: unknown): string[] {
  const errors: string[] = [];
  const item = data as Partial<CartAddItem>;

  if (typeof item.product_id !== 'number' || item.product_id <= 0) {
    errors.push('product_id must be a positive number');
  }

  if (typeof item.quantity !== 'number' || item.quantity <= 0 || !Number.isInteger(item.quantity)) {
    errors.push('quantity must be a positive integer');
  }

  return errors;
}

export function validateUserLogin(data: unknown): string[] {
  const errors: string[] = [];
  const user = data as { email?: string; password?: string };

  if (!user.email || !isValidEmail(user.email)) {
    errors.push('email must be a valid email address');
  }

  if (!user.password || typeof user.password !== 'string') {
    errors.push('password is required');
  }

  return errors;
}

export function validateOrderCreate(data: unknown): string[] {
  const errors: string[] = [];
  const order = data as { cart_id?: number; address?: string; payment_method?: string };

  if (typeof order.cart_id !== 'number' || order.cart_id <= 0) {
    errors.push('cart_id must be a positive number');
  }

  if (!order.address || typeof order.address !== 'string' || order.address.trim() === '') {
    errors.push('address is required');
  }

  if (!order.payment_method || typeof order.payment_method !== 'string') {
    errors.push('payment_method is required');
  }

  return errors;
}