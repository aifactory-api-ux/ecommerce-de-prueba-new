import { useState, useCallback } from 'react';
import { api } from '../utils/api';
import { Product } from '../types';

export function useProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchProducts = useCallback(async (params?: { search?: string; category?: string }) => {
    setLoading(true);
    setError(null);
    try {
      let url = '/api/products';
      if (params?.search || params?.category) {
        const searchParams = new URLSearchParams();
        if (params.search) searchParams.append('search', params.search);
        if (params.category) searchParams.append('category', params.category);
        url += `?${searchParams.toString()}`;
      }
      const data = await api.get(url) as Product[];
      setProducts(data);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchProductById = useCallback(async (id: number) => {
    setLoading(true);
    setError(null);
    try {
      const data = await api.get(`/api/products/${id}`) as Product;
      setSelectedProduct(data);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  }, []);

  const search = useCallback((query: string) => {
    fetchProducts({ search: query });
  }, [fetchProducts]);

  return { products, selectedProduct, loading, error, fetchProducts, fetchProductById, search };
}