import { useState, useCallback } from 'react';
import { api } from '../utils/api';
import { User, UserLogin, UserRegister, AuthResponse } from '../types';

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(localStorage.getItem('token'));
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const login = useCallback(async (data: UserLogin) => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.post('/api/auth/login', data) as { status: number; data: AuthResponse };
      if (response.status === 201) {
        setUser(response.data.user);
        setToken(response.data.token);
        localStorage.setItem('token', response.data.token);
      }
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  }, []);

  const register = useCallback(async (data: UserRegister) => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.post('/api/auth/register', data) as { status: number; data: AuthResponse };
      if (response.status === 201) {
        setUser(response.data.user);
        setToken(response.data.token);
        localStorage.setItem('token', response.data.token);
      }
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchCurrentUser = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const userData = await api.get('/api/auth/me') as User;
      setUser(userData);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('token');
  }, []);

  return { user, token, loading, error, login, register, fetchCurrentUser, logout };
}