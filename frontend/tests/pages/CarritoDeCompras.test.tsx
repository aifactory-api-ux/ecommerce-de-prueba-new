import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { CarritoDeCompras } from '../../../src/pages/CarritoDeCompras';
import { useCart } from '../../../src/hooks/useCart';

vi.mock('../../../src/hooks/useCart', () => ({
  useCart: () => ({
    cart: {
      id: 1,
      user_id: 1,
      items: [
        {
          product_id: 2,
          quantity: 1,
          product: {
            id: 2,
            name: 'Producto 2',
            description: 'Descripción 2',
            price: 200,
            image_url: 'http://img.com/2.jpg',
            rating: 4.0,
            stock: 5,
            category: 'Libros',
          },
        },
      ],
      total: 200,
    },
    loading: false,
    error: null,
    fetchCart: vi.fn(),
  }),
}));

describe('CarritoDeCompras', () => {
  it('renders_cart_with_items_for_authenticated_user', () => {
    render(<CarritoDeCompras />);
    expect(screen.getByTestId('cart-item')).toBeTruthy();
    expect(screen.getByTestId('cart-total')).toBeTruthy();
    expect(screen.getByText('Producto 2')).toBeTruthy();
  });

  it('shows_empty_cart_message_when_no_items', () => {
    vi.mock('../../../src/hooks/useCart', () => ({
      useCart: () => ({
        cart: { id: 1, user_id: 1, items: [], total: 0 },
        loading: false,
        error: null,
        fetchCart: vi.fn(),
      }),
    }));
    render(<CarritoDeCompras />);
    expect(screen.getByTestId('empty-cart-message')).toBeTruthy();
  });

  it('displays_error_message_on_cart_fetch_failure', () => {
    vi.mock('../../../src/hooks/useCart', () => ({
      useCart: () => ({
        cart: null,
        loading: false,
        error: 'Unauthorized',
        fetchCart: vi.fn(),
      }),
    }));
    render(<CarritoDeCompras />);
    expect(screen.getByTestId('error-message')).toBeTruthy();
  });
});