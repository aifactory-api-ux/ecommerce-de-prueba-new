import React from 'react';
import { render, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { useOrders } from '../../src/hooks/useOrders';
import { Order } from '../../src/types';

vi.mock('../../src/utils/api', () => ({
  api: {
    get: vi.fn(),
    post: vi.fn(),
  },
}));

const mockOrder: Order = {
  id: 1,
  user_id: 1,
  items: [],
  total: 0,
  status: 'pending',
  created_at: '2024-01-01T00:00:00Z',
};

function TestComponent({ onRender }: { onRender: (hooks: ReturnType<typeof useOrders>) => void }) {
  const orders = useOrders();
  React.useEffect(() => {
    onRender(orders);
  }, []);
  return null;
}

describe('useOrders', () => {
  it('should fetch all orders for authenticated user', async () => {
    const { api } = await import('../../src/utils/api');
    (api.get as ReturnType<typeof vi.fn>).mockResolvedValueOnce({ status: 200, data: [mockOrder] });

    let ordersState: ReturnType<typeof useOrders> | null = null;
    render(<TestComponent onRender={(o) => { ordersState = o; }} />);

    await waitFor(() => {
      if (ordersState) {
        ordersState.fetchOrders();
      }
    });

    await waitFor(() => {
      expect(ordersState?.orders).toEqual([mockOrder]);
    });
  });

  it('should create order successfully', async () => {
    const { api } = await import('../../src/utils/api');
    const newOrder = { ...mockOrder, id: 2, created_at: '2024-01-02T00:00:00Z' };
    (api.post as ReturnType<typeof vi.fn>).mockResolvedValueOnce({ status: 201, data: newOrder });

    let ordersState: ReturnType<typeof useOrders> | null = null;
    render(<TestComponent onRender={(o) => { ordersState = o; }} />);

    await waitFor(() => {
      if (ordersState) {
        ordersState.createOrder({ cart_id: 1, address: '123 Main St', payment_method: 'credit_card' });
      }
    });

    await waitFor(() => {
      expect(ordersState?.orders).toContainEqual(newOrder);
    });
  });

  it('should fetch order by id', async () => {
    const { api } = await import('../../src/utils/api');
    (api.get as ReturnType<typeof vi.fn>).mockResolvedValueOnce({ status: 200, data: mockOrder });

    let ordersState: ReturnType<typeof useOrders> | null = null;
    render(<TestComponent onRender={(o) => { ordersState = o; }} />);

    await waitFor(() => {
      if (ordersState) {
        ordersState.fetchOrderById(1);
      }
    });

    await waitFor(() => {
      expect(ordersState?.selectedOrder).toEqual(mockOrder);
    });
  });

  it('should handle error when creating order with missing fields', async () => {
    const { api } = await import('../../src/utils/api');
    (api.post as ReturnType<typeof vi.fn>).mockResolvedValueOnce({ status: 400, error: 'Address is required' });

    let ordersState: ReturnType<typeof useOrders> | null = null;
    render(<TestComponent onRender={(o) => { ordersState = o; }} />);

    await waitFor(() => {
      if (ordersState) {
        ordersState.createOrder({ cart_id: 1, payment_method: 'credit_card' } as any);
      }
    });

    await waitFor(() => {
      expect(ordersState?.error).toBe('Address is required');
    });
  });

  it('should handle error when fetching order by invalid id', async () => {
    const { api } = await import('../../src/utils/api');
    (api.get as ReturnType<typeof vi.fn>).mockResolvedValueOnce({ status: 404, error: 'Order not found' });

    let ordersState: ReturnType<typeof useOrders> | null = null;
    render(<TestComponent onRender={(o) => { ordersState = o; }} />);

    await waitFor(() => {
      if (ordersState) {
        ordersState.fetchOrderById(999);
      }
    });

    await waitFor(() => {
      expect(ordersState?.error).toBe('Order not found');
    });
  });

  it('should handle unauthorized error when fetching orders without token', async () => {
    const { api } = await import('../../src/utils/api');
    (api.get as ReturnType<typeof vi.fn>).mockResolvedValueOnce({ status: 401, error: 'Unauthorized' });

    let ordersState: ReturnType<typeof useOrders> | null = null;
    render(<TestComponent onRender={(o) => { ordersState = o; }} />);

    await waitFor(() => {
      if (ordersState) {
        ordersState.fetchOrders();
      }
    });

    await waitFor(() => {
      expect(ordersState?.error).toBe('Unauthorized');
    });
  });
});