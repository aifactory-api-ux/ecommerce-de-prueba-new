import { useState, useCallback } from 'react';
import { api } from '../utils/api';
import { Order, OrderCreate } from '../types';

export function useOrders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchOrders = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await api.get('/api/orders') as Order[];
      setOrders(data);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  }, []);

  const createOrder = useCallback(async (data: OrderCreate) => {
    setLoading(true);
    setError(null);
    try {
      const result = await api.post('/api/orders', data) as { status: number; data: Order };
      if (result.status === 201) {
        setOrders((prev) => [...prev, result.data]);
        setSelectedOrder(result.data);
      }
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchOrderById = useCallback(async (id: number) => {
    setLoading(true);
    setError(null);
    try {
      const data = await api.get(`/api/orders/${id}`) as Order;
      setSelectedOrder(data);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  }, []);

  return { orders, selectedOrder, loading, error, fetchOrders, createOrder, fetchOrderById };
}