import { describe, it, expect, vi, beforeEach } from 'vitest';
import { api } from '../../../src/utils/api';

global.fetch = vi.fn();

describe('api utility returns data for successful GET request', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should return parsed data for successful GET request', async () => {
    const mockData = [{ id: 1, name: 'Product 1' }];
    (global.fetch as ReturnType<typeof vi.fn>).mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve(mockData),
    });

    const result = await api.get('/api/products');
    expect(result).toEqual(mockData);
  });
});

describe('api utility throws error on network failure', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should throw or reject on network error', async () => {
    (global.fetch as ReturnType<typeof vi.fn>).mockRejectedValueOnce(new Error('Network error'));

    await expect(api.get('/api/products')).rejects.toThrow('Network error');
  });
});

describe('api utility sends correct headers for POST request', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should send Content-Type: application/json for POST requests', async () => {
    (global.fetch as ReturnType<typeof vi.fn>).mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve({ success: true }),
    });

    await api.post('/api/auth/login', { email: 'test@test.com', password: 'pass' });

    expect(global.fetch).toHaveBeenCalledWith(
      expect.any(String),
      expect.objectContaining({
        headers: expect.objectContaining({
          'Content-Type': 'application/json',
        }),
      })
    );
  });
});