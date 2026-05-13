import { userModel } from '../models/user';
import { hashPassword, verifyPassword } from '../utils/password';
import { generateJWT } from '../utils/jwt';
import { User } from '../types/index';

class UserService {
  create_user(email: string, password: string, name: string): User {
    const existingUser = userModel.findByEmail(email);
    if (existingUser) {
      throw new Error('Email already registered');
    }

    const password_hash = hashPassword(password);
    const user = userModel.create({ email, password_hash, name });
    return user;
  }

  get_user_by_email(email: string): User | null {
    return userModel.findByEmail(email) || null;
  }

  get_user_by_id(id: number): User | null {
    return userModel.findById(id) || null;
  }

  authenticate(email: string, password: string): { user: User; token: string } | null {
    const user = userModel.findByEmail(email);
    if (!user) return null;

    const isValid = verifyPassword(password, ''); // Placeholder - would need stored hash
    if (!isValid) return null;

    const token = generateJWT(user.id);
    return { user, token };
  }
}

export const userService = new UserService();
export default userService;