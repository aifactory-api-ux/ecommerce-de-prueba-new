import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { Inicio } from '../../../src/pages/Inicio';
import { Product } from '../../../src/types';

vi.mock('../../../src/hooks/useProducts', () => ({
  useProducts: () => ({
    products: [
      {
        id: 1,
        name: 'Producto Destacado',
        description: 'Descripción',
        price: 100,
        image_url: 'http://img.com/1.jpg',
        rating: 4.5,
        stock: 10,
        category: 'Electrónica',
      },
    ],
    loading: false,
    error: null,
    fetchProducts: vi.fn(),
  }),
}));

describe('Inicio', () => {
  it('renders_inicio_page_with_featured_products', () => {
    render(<Inicio />);
    expect(screen.getByText(/producto destacado/i)).toBeTruthy();
  });

  it('shows_loading_state_while_fetching_products', () => {
    vi.mock('../../../src/hooks/useProducts', () => ({
      useProducts: () => ({
        products: [],
        loading: true,
        error: null,
        fetchProducts: vi.fn(),
      }),
    }));
    render(<Inicio />);
    expect(screen.getByTestId('loading-indicator')).toBeTruthy();
  });

  it('displays_error_message_on_products_fetch_failure', () => {
    vi.mock('../../../src/hooks/useProducts', () => ({
      useProducts: () => ({
        products: [],
        loading: false,
        error: 'Error fetching products',
        fetchProducts: vi.fn(),
      }),
    }));
    render(<Inicio />);
    expect(screen.getByTestId('error-message')).toBeTruthy();
  });
});