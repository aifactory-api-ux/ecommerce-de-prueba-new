import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { useProducts } from '../../src/hooks/useProducts';
import { Product } from '../../src/types';

vi.mock('../../src/utils/api', () => ({
  api: {
    get: vi.fn(),
  },
}));

const mockProduct: Product = {
  id: 1,
  name: 'Product 1',
  description: 'Desc',
  price: 10,
  image_url: 'url',
  rating: 4.5,
  stock: 5,
  category: 'cat',
};

function TestComponent({ onRender }: { onRender: (hooks: ReturnType<typeof useProducts>) => void }) {
  const products = useProducts();
  React.useEffect(() => {
    onRender(products);
  }, []);
  return null;
}

describe('useProducts', () => {
  it('should fetch all products successfully', async () => {
    const { api } = await import('../../src/utils/api');
    (api.get as ReturnType<typeof vi.fn>).mockResolvedValueOnce({ status: 200, data: [mockProduct] });

    let productsState: ReturnType<typeof useProducts> | null = null;
    render(<TestComponent onRender={(p) => { productsState = p; }} />);

    await waitFor(() => {
      if (productsState) {
        productsState.fetchProducts();
      }
    });

    await waitFor(() => {
      expect(productsState?.products).toEqual([mockProduct]);
    });
  });

  it('should filter products by category and search', async () => {
    const { api } = await import('../../src/utils/api');
    const filteredProduct = { ...mockProduct, id: 2, name: 'foo', category: 'bar' };
    (api.get as ReturnType<typeof vi.fn>).mockResolvedValueOnce({ status: 200, data: [filteredProduct] });

    let productsState: ReturnType<typeof useProducts> | null = null;
    render(<TestComponent onRender={(p) => { productsState = p; }} />);

    await waitFor(() => {
      if (productsState) {
        productsState.fetchProducts({ search: 'foo', category: 'bar' });
      }
    });

    await waitFor(() => {
      expect(productsState?.products).toEqual([filteredProduct]);
    });
  });

  it('should handle empty product list', async () => {
    const { api } = await import('../../src/utils/api');
    (api.get as ReturnType<typeof vi.fn>).mockResolvedValueOnce({ status: 200, data: [] });

    let productsState: ReturnType<typeof useProducts> | null = null;
    render(<TestComponent onRender={(p) => { productsState = p; }} />);

    await waitFor(() => {
      if (productsState) {
        productsState.fetchProducts();
      }
    });

    await waitFor(() => {
      expect(productsState?.products).toEqual([]);
    });
  });

  it('should fetch product by id', async () => {
    const { api } = await import('../../src/utils/api');
    (api.get as ReturnType<typeof vi.fn>).mockResolvedValueOnce({ status: 200, data: mockProduct });

    let productsState: ReturnType<typeof useProducts> | null = null;
    render(<TestComponent onRender={(p) => { productsState = p; }} />);

    await waitFor(() => {
      if (productsState) {
        productsState.fetchProductById(1);
      }
    });

    await waitFor(() => {
      expect(productsState?.selectedProduct).toEqual(mockProduct);
    });
  });

  it('should handle error when fetching product by invalid id', async () => {
    const { api } = await import('../../src/utils/api');
    (api.get as ReturnType<typeof vi.fn>).mockResolvedValueOnce({ status: 404, error: 'Product not found' });

    let productsState: ReturnType<typeof useProducts> | null = null;
    render(<TestComponent onRender={(p) => { productsState = p; }} />);

    await waitFor(() => {
      if (productsState) {
        productsState.fetchProductById(999);
      }
    });

    await waitFor(() => {
      expect(productsState?.error).toBe('Product not found');
    });
  });
});