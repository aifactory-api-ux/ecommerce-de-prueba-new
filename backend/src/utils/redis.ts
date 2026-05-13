import Redis from 'ioredis';
import config from '../config';

class RedisClient {
  private client: Redis | null = null;
  private url: string;

  constructor(url?: string) {
    this.url = url || config.REDIS_URL;
  }

  async connect(): Promise<void> {
    try {
      this.client = new Redis(this.url, {
        maxRetriesPerRequest: 3,
        connectTimeout: 5000,
        lazyConnect: true,
      });

      await this.client.connect();
    } catch (error) {
      throw new Error(`Failed to connect to Redis: ${(error as Error).message}`);
    }
  }

  async get(key: string): Promise<string | null> {
    if (!this.client) {
      await this.connect();
    }
    return this.client!.get(key);
  }

  async set(key: string, value: string, ttl?: number): Promise<void> {
    if (!this.client) {
      await this.connect();
    }
    if (ttl) {
      await this.client!.setex(key, ttl, value);
    } else {
      await this.client!.set(key, value);
    }
  }

  async del(key: string): Promise<void> {
    if (!this.client) {
      await this.connect();
    }
    await this.client!.del(key);
  }

  async disconnect(): Promise<void> {
    if (this.client) {
      await this.client.quit();
      this.client = null;
    }
  }

  isConnected(): boolean {
    return this.client !== null && this.client.status === 'ready';
  }
}

export const redisClient = new RedisClient();

export default RedisClient;