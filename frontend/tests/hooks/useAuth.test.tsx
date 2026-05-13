import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { useAuth } from '../../src/hooks/useAuth';
import { User, AuthResponse } from '../../src/types';

vi.mock('../../src/utils/api', () => ({
  api: {
    get: vi.fn(),
    post: vi.fn(),
  },
}));

const mockUser: User = {
  id: 1,
  email: 'user@example.com',
  name: 'Test User',
  avatar_url: null,
};

const mockAuthResponse: AuthResponse = {
  token: 'mocked.jwt.token',
  user: mockUser,
};

function TestComponent({ onRender }: { onRender: (hooks: ReturnType<typeof useAuth>) => void }) {
  const auth = useAuth();
  React.useEffect(() => {
    onRender(auth);
  }, []);
  return null;
}

describe('useAuth', () => {
  it('should login successfully with valid credentials and set user/token state', async () => {
    const { api } = await import('../../src/utils/api');
    (api.post as ReturnType<typeof vi.fn>).mockResolvedValueOnce({ status: 201, data: mockAuthResponse });

    let authState: ReturnType<typeof useAuth> | null = null;
    render(<TestComponent onRender={(auth) => { authState = auth; }} />);

    await waitFor(() => {
      if (authState) {
        authState.login({ email: 'user@example.com', password: 'ValidPass123' });
      }
    });

    await waitFor(() => {
      expect(authState?.user).toEqual(mockUser);
      expect(authState?.token).toBe('mocked.jwt.token');
    });
  });

  it('should fail login with invalid credentials and set error state', async () => {
    const { api } = await import('../../src/utils/api');
    (api.post as ReturnType<typeof vi.fn>).mockResolvedValueOnce({ status: 401, error: 'Invalid credentials' });

    let authState: ReturnType<typeof useAuth> | null = null;
    render(<TestComponent onRender={(auth) => { authState = auth; }} />);

    await waitFor(() => {
      if (authState) {
        authState.login({ email: 'user@example.com', password: 'wrong' });
      }
    });

    await waitFor(() => {
      expect(authState?.error).toBe('Invalid credentials');
    });
  });

  it('should register successfully and set user/token state', async () => {
    const { api } = await import('../../src/utils/api');
    (api.post as ReturnType<typeof vi.fn>).mockResolvedValueOnce({ status: 201, data: mockAuthResponse });

    let authState: ReturnType<typeof useAuth> | null = null;
    render(<TestComponent onRender={(auth) => { authState = auth; }} />);

    await waitFor(() => {
      if (authState) {
        authState.register({ email: 'newuser@example.com', password: 'NewPass123', name: 'New User' });
      }
    });

    await waitFor(() => {
      expect(authState?.user?.email).toBe('newuser@example.com');
      expect(authState?.token).toBe('mocked.jwt.token');
    });
  });

  it('should fetch current user with valid token', async () => {
    const { api } = await import('../../src/utils/api');
    (api.get as ReturnType<typeof vi.fn>).mockResolvedValueOnce({ status: 200, data: mockUser });

    let authState: ReturnType<typeof useAuth> | null = null;
    render(<TestComponent onRender={(auth) => { authState = auth; }} />);

    await waitFor(() => {
      if (authState) {
        authState.fetchCurrentUser();
      }
    });

    await waitFor(() => {
      expect(authState?.user).toEqual(mockUser);
    });
  });

  it('should handle missing token when fetching current user', async () => {
    const { api } = await import('../../src/utils/api');
    (api.get as ReturnType<typeof vi.fn>).mockResolvedValueOnce({ status: 401, error: 'Unauthorized' });

    let authState: ReturnType<typeof useAuth> | null = null;
    render(<TestComponent onRender={(auth) => { authState = auth; }} />);

    await waitFor(() => {
      if (authState) {
        authState.fetchCurrentUser();
      }
    });

    await waitFor(() => {
      expect(authState?.error).toBe('Unauthorized');
    });
  });

  it('should clear user and token state on logout', () => {
    let authState: ReturnType<typeof useAuth> | null = null;
    render(<TestComponent onRender={(auth) => { authState = auth; }} />);

    act(() => {
      authState?.logout();
    });

    expect(authState?.user).toBeNull();
    expect(authState?.token).toBeNull();
  });
});