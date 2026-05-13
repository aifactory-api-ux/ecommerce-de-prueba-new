import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { useCart } from '../../src/hooks/useCart';
import { Cart, CartItem } from '../../src/types';

vi.mock('../../src/utils/api', () => ({
  api: {
    get: vi.fn(),
    post: vi.fn(),
    put: vi.fn(),
    delete: vi.fn(),
  },
}));

const mockCart: Cart = {
  id: 1,
  user_id: 1,
  items: [],
  total: 0,
};

function TestComponent({ onRender }: { onRender: (hooks: ReturnType<typeof useCart>) => void }) {
  const cart = useCart();
  React.useEffect(() => {
    onRender(cart);
  }, []);
  return null;
}

describe('useCart', () => {
  it('should fetch cart for authenticated user', async () => {
    const { api } = await import('../../src/utils/api');
    (api.get as ReturnType<typeof vi.fn>).mockResolvedValueOnce({ status: 200, data: mockCart });

    let cartState: ReturnType<typeof useCart> | null = null;
    render(<TestComponent onRender={(c) => { cartState = c; }} />);

    await waitFor(() => {
      if (cartState) {
        cartState.fetchCart();
      }
    });

    await waitFor(() => {
      expect(cartState?.cart).toEqual(mockCart);
    });
  });

  it('should add item to cart and update cart state', async () => {
    const { api } = await import('../../src/utils/api');
    const cartWithItem: Cart = {
      id: 1,
      user_id: 1,
      items: [{ product_id: 1, quantity: 2, product: { id: 1, name: 'Product 1', description: 'Desc', price: 10, image_url: 'url', rating: 4.5, stock: 5, category: 'cat' } }],
      total: 20,
    };
    (api.post as ReturnType<typeof vi.fn>).mockResolvedValueOnce({ status: 201, data: cartWithItem });

    let cartState: ReturnType<typeof useCart> | null = null;
    render(<TestComponent onRender={(c) => { cartState = c; }} />);

    await waitFor(() => {
      if (cartState) {
        cartState.addItem({ product_id: 1, quantity: 2 });
      }
    });

    await waitFor(() => {
      expect(cartState?.cart?.items).toHaveLength(1);
      expect(cartState?.cart?.total).toBe(20);
    });
  });

  it('should update item quantity in cart', async () => {
    const { api } = await import('../../src/utils/api');
    const cartUpdated: Cart = {
      id: 1,
      user_id: 1,
      items: [{ product_id: 1, quantity: 3, product: { id: 1, name: 'Product 1', description: 'Desc', price: 10, image_url: 'url', rating: 4.5, stock: 5, category: 'cat' } }],
      total: 30,
    };
    (api.put as ReturnType<typeof vi.fn>).mockResolvedValueOnce({ status: 200, data: cartUpdated });

    let cartState: ReturnType<typeof useCart> | null = null;
    render(<TestComponent onRender={(c) => { cartState = c; }} />);

    await waitFor(() => {
      if (cartState) {
        cartState.updateItem({ product_id: 1, quantity: 3 });
      }
    });

    await waitFor(() => {
      expect(cartState?.cart?.items[0].quantity).toBe(3);
      expect(cartState?.cart?.total).toBe(30);
    });
  });

  it('should remove item from cart', async () => {
    const { api } = await import('../../src/utils/api');
    const emptyCart: Cart = { id: 1, user_id: 1, items: [], total: 0 };
    (api.delete as ReturnType<typeof vi.fn>).mockResolvedValueOnce({ status: 200, data: emptyCart });

    let cartState: ReturnType<typeof useCart> | null = null;
    render(<TestComponent onRender={(c) => { cartState = c; }} />);

    await waitFor(() => {
      if (cartState) {
        cartState.removeItem({ product_id: 1 });
      }
    });

    await waitFor(() => {
      expect(cartState?.cart?.items).toHaveLength(0);
      expect(cartState?.cart?.total).toBe(0);
    });
  });

  it('should handle error when adding item with invalid product_id', async () => {
    const { api } = await import('../../src/utils/api');
    (api.post as ReturnType<typeof vi.fn>).mockResolvedValueOnce({ status: 404, error: 'Product not found' });

    let cartState: ReturnType<typeof useCart> | null = null;
    render(<TestComponent onRender={(c) => { cartState = c; }} />);

    await waitFor(() => {
      if (cartState) {
        cartState.addItem({ product_id: 999, quantity: 1 });
      }
    });

    await waitFor(() => {
      expect(cartState?.error).toBe('Product not found');
    });
  });

  it('should handle unauthorized error when fetching cart without token', async () => {
    const { api } = await import('../../src/utils/api');
    (api.get as ReturnType<typeof vi.fn>).mockResolvedValueOnce({ status: 401, error: 'Unauthorized' });

    let cartState: ReturnType<typeof useCart> | null = null;
    render(<TestComponent onRender={(c) => { cartState = c; }} />);

    await waitFor(() => {
      if (cartState) {
        cartState.fetchCart();
      }
    });

    await waitFor(() => {
      expect(cartState?.error).toBe('Unauthorized');
    });
  });
});