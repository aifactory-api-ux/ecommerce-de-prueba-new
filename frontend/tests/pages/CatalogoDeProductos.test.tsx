import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { CatalogoDeProductos } from '../../../src/pages/CatalogoDeProductos';

vi.mock('../../../src/hooks/useProducts', () => ({
  useProducts: () => ({
    products: [
      {
        id: 2,
        name: 'Producto 2',
        description: 'Descripción 2',
        price: 200,
        image_url: 'http://img.com/2.jpg',
        rating: 4.0,
        stock: 5,
        category: 'Libros',
      },
    ],
    loading: false,
    error: null,
    fetchProducts: vi.fn(),
  }),
}));

describe('CatalogoDeProductos', () => {
  it('renders_catalog_with_product_list', () => {
    render(<CatalogoDeProductos />);
    expect(screen.getByTestId('catalog-list')).toBeTruthy();
    expect(screen.getByText('Producto 2')).toBeTruthy();
  });

  it('filters_products_by_category', async () => {
    const fetchProducts = vi.fn();
    vi.mock('../../../src/hooks/useProducts', () => ({
      useProducts: () => ({
        products: [],
        loading: false,
        error: null,
        fetchProducts,
      }),
    }));
    render(<CatalogoDeProductos />);
    const select = screen.getByRole('combobox', { name: /categoría/i });
    fireEvent.change(select, { target: { value: 'Libros' } });
    await waitFor(() => {
      expect(fetchProducts).toHaveBeenCalledWith(expect.objectContaining({ category: 'Libros' }));
    });
  });

  it('shows_no_products_message_when_empty', () => {
    vi.mock('../../../src/hooks/useProducts', () => ({
      useProducts: () => ({
        products: [],
        loading: false,
        error: null,
        fetchProducts: vi.fn(),
      }),
    }));
    render(<CatalogoDeProductos />);
    expect(screen.getByTestId('no-products-message')).toBeTruthy();
  });
});