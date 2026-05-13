import { User } from '../types/index';

class UserModel {
  private users: Map<number, User> = new Map();
  private emailIndex: Map<string, number> = new Map();
  private nextId: number = 1;

  create(data: { email: string; password_hash: string; name: string }): User {
    if (!data.email || !data.password_hash || !data.name) {
      throw new TypeError('Missing required fields: email, password_hash, name');
    }

    if (this.emailIndex.has(data.email)) {
      throw new Error('Email already exists');
    }

    const user: User = {
      id: this.nextId++,
      email: data.email,
      name: data.name,
      avatar_url: null,
    };

    this.users.set(user.id, user);
    this.emailIndex.set(user.email, user.id);
    return user;
  }

  findById(id: number): User | undefined {
    return this.users.get(id);
  }

  findByEmail(email: string): User | undefined {
    const id = this.emailIndex.get(email);
    return id ? this.users.get(id) : undefined;
  }

  update(id: number, data: Partial<User>): User | undefined {
    const user = this.users.get(id);
    if (!user) return undefined;

    const updated = { ...user, ...data };
    this.users.set(id, updated);
    return updated;
  }

  delete(id: number): boolean {
    const user = this.users.get(id);
    if (user) {
      this.emailIndex.delete(user.email);
      return this.users.delete(id);
    }
    return false;
  }
}

export const userModel = new UserModel();
export default userModel;