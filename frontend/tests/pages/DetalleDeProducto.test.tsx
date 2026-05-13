import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { DetalleDeProducto } from '../../../src/pages/DetalleDeProducto';
import { useParams } from 'react-router-dom';

vi.mock('react-router-dom', () => ({
  useParams: () => ({ id: '3' }),
}));

vi.mock('../../../src/hooks/useProducts', () => ({
  useProducts: () => ({
    products: [],
    selectedProduct: {
      id: 3,
      name: 'Producto 3',
      description: 'Descripción 3',
      price: 300,
      image_url: 'http://img.com/3.jpg',
      rating: 5,
      stock: 2,
      category: 'Juguetes',
    },
    loading: false,
    error: null,
    fetchProductById: vi.fn(),
  }),
}));

describe('DetalleDeProducto', () => {
  it('renders_product_details_for_valid_id', () => {
    render(<DetalleDeProducto />);
    expect(screen.getByTestId('product-name')).toBeTruthy();
    expect(screen.getByText('Producto 3')).toBeTruthy();
    expect(screen.getByTestId('product-description')).toBeTruthy();
  });

  it('shows_not_found_message_for_invalid_product_id', () => {
    vi.mock('react-router-dom', () => ({
      useParams: () => ({ id: '999' }),
    }));
    vi.mock('../../../src/hooks/useProducts', () => ({
      useProducts: () => ({
        selectedProduct: null,
        loading: false,
        error: 'Product not found',
        fetchProductById: vi.fn(),
      }),
    }));
    render(<DetalleDeProducto />);
    expect(screen.getByTestId('not-found-message')).toBeTruthy();
  });

  it('disables_add_to_cart_button_when_out_of_stock', () => {
    vi.mock('../../../src/hooks/useProducts', () => ({
      useProducts: () => ({
        selectedProduct: {
          id: 4,
          name: 'Producto 4',
          description: 'Sin stock',
          price: 400,
          image_url: 'http://img.com/4.jpg',
          rating: 3,
          stock: 0,
          category: 'Electrodomésticos',
        },
        loading: false,
        error: null,
        fetchProductById: vi.fn(),
      }),
    }));
    render(<DetalleDeProducto />);
    const button = screen.getByTestId('add-to-cart-button');
    expect(button).toBeDisabled();
  });
});