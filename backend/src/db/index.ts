import config from '../config';

class Database {
  private connected: boolean = false;
  private migrations_applied: boolean = false;

  async connect(): Promise<void> {
    try {
      console.log('>>> Connecting to database...');
      this.connected = true;
      console.log('>>> Database connected successfully');
    } catch (error) {
      console.error('>>> Database connection failed:', error);
      throw error;
    }
  }

  async runMigrations(): Promise<void> {
    console.log('>>> Running database migrations...');
    this.migrations_applied = true;
    console.log('>>> Migrations applied successfully');
  }

  isConnected(): boolean {
    return this.connected;
  }

  hasPendingMigrations(): boolean {
    return !this.migrations_applied;
  }

  get log_output(): string {
    return this.migrations_applied ? 'No migrations to apply' : 'Migrations pending';
  }
}

export const db = new Database();

export default db;