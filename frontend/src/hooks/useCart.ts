import { useState, useCallback } from 'react';
import { api } from '../utils/api';
import { Cart, CartAddItem, CartUpdateItem, CartRemoveItem } from '../types';

export function useCart() {
  const [cart, setCart] = useState<Cart | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchCart = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await api.get('/api/cart') as Cart;
      setCart(data);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  }, []);

  const addItem = useCallback(async (item: CartAddItem) => {
    setLoading(true);
    setError(null);
    try {
      const data = await api.post('/api/cart/items', item) as { status: number; data: Cart };
      if (data.status === 201) {
        setCart(data.data);
      }
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  }, []);

  const updateItem = useCallback(async (item: CartUpdateItem) => {
    setLoading(true);
    setError(null);
    try {
      const data = await api.put('/api/cart/items', item) as { status: number; data: Cart };
      if (data.status === 200) {
        setCart(data.data);
      }
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  }, []);

  const removeItem = useCallback(async (item: CartRemoveItem) => {
    setLoading(true);
    setError(null);
    try {
      const data = await api.delete('/api/cart/items', item) as { status: number; data: Cart };
      if (data.status === 200) {
        setCart(data.data);
      }
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  }, []);

  const clearCart = useCallback(() => {
    setCart(null);
  }, []);

  return { cart, loading, error, fetchCart, addItem, updateItem, removeItem, clearCart };
}