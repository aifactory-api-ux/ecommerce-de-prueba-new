interface Config {
  PORT: number;
  DATABASE_URL: string;
  REDIS_URL: string;
  JWT_SECRET: string;
  JWT_EXPIRES_IN: string;
  NODE_ENV: string;
}

const config: Config = {
  PORT: parseInt(process.env.PORT || '23001', 10),
  DATABASE_URL: process.env.DATABASE_URL || 'postgres://user:pass@localhost:5432/catshop',
  REDIS_URL: process.env.REDIS_URL || 'redis://localhost:6379',
  JWT_SECRET: process.env.JWT_SECRET || 'supersecretjwtkey',
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || '1d',
  NODE_ENV: process.env.NODE_ENV || 'development',
};

if (!config.DATABASE_URL) {
  throw new Error('DATABASE_URL environment variable is required');
}

if (!config.JWT_SECRET) {
  throw new Error('JWT_SECRET environment variable is required');
}

export default config;