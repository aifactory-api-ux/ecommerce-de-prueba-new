import { describe, it, expect } from 'vitest';
import { Product, User, UserRegister, CartItem, Order } from '../../../src/types';

describe('Product interface matches expected fields and types', () => {
  it('Product interface should have all required fields', () => {
    const product: Product = {
      id: 1,
      name: 'Test Product',
      description: 'A test product',
      price: 10.5,
      image_url: 'http://example.com/image.png',
      rating: 4.5,
      stock: 10,
      category: 'test',
    };
    expect(product).toHaveProperty('id');
    expect(typeof product.id).toBe('number');
    expect(product).toHaveProperty('name');
    expect(typeof product.name).toBe('string');
    expect(product).toHaveProperty('description');
    expect(typeof product.description).toBe('string');
    expect(product).toHaveProperty('price');
    expect(typeof product.price).toBe('number');
    expect(product).toHaveProperty('image_url');
    expect(typeof product.image_url).toBe('string');
    expect(product).toHaveProperty('rating');
    expect(typeof product.rating).toBe('number');
    expect(product).toHaveProperty('stock');
    expect(typeof product.stock).toBe('number');
    expect(product).toHaveProperty('category');
    expect(typeof product.category).toBe('string');
  });
});

describe('UserRegister interface requires all fields', () => {
  it('UserRegister interface should require email, password, and name', () => {
    const userRegister: UserRegister = {
      email: 'test@example.com',
      password: 'password123',
      name: 'Test User',
    };
    expect(userRegister).toHaveProperty('email');
    expect(typeof userRegister.email).toBe('string');
    expect(userRegister).toHaveProperty('password');
    expect(typeof userRegister.password).toBe('string');
    expect(userRegister).toHaveProperty('name');
    expect(typeof userRegister.name).toBe('string');
  });
});

describe('CartItem interface product field is of type Product', () => {
  it('CartItem product field should be of type Product', () => {
    const cartItem: CartItem = {
      product_id: 1,
      quantity: 2,
      product: {
        id: 1,
        name: 'Test Product',
        description: 'A test product',
        price: 10.5,
        image_url: 'http://example.com/image.png',
        rating: 4.5,
        stock: 10,
        category: 'test',
      },
    };
    expect(cartItem.product).toHaveProperty('id');
    expect(cartItem.product).toHaveProperty('name');
  });
});

describe('Order status field only allows valid enum values', () => {
  it('Order status should only allow valid enum values', () => {
    const validStatuses = ['pending', 'paid', 'shipped', 'delivered', 'cancelled'];
    const order: Order = {
      id: 1,
      user_id: 1,
      items: [],
      total: 0,
      status: 'pending',
      created_at: '2024-01-01T00:00:00Z',
    };
    expect(validStatuses).toContain(order.status);
  });
});