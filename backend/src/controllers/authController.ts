import { Request, Response } from 'express';
import { userService } from '../services/userService';
import { generateJWT } from '../utils/jwt';
import { validateUserRegister, validateUserLogin } from '../../../shared/validators';

class AuthController {
  async register(req: Request, res: Response): Promise<void> {
    try {
      const errors = validateUserRegister(req.body);
      if (errors.length > 0) {
        res.status(422).json({ errors });
        return;
      }

      const { email, password, name } = req.body;

      try {
        const user = userService.create_user(email, password, name);
        const token = generateJWT(user.id);

        res.status(201).json({ token, user });
      } catch (error) {
        const message = (error as Error).message;
        if (message.includes('already registered')) {
          res.status(400).json({ error: message });
        } else {
          throw error;
        }
      }
    } catch (error) {
      console.error('Register error:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  async login(req: Request, res: Response): Promise<void> {
    try {
      const errors = validateUserLogin(req.body);
      if (errors.length > 0) {
        res.status(422).json({ errors });
        return;
      }

      const { email, password } = req.body;
      const result = userService.authenticate(email, password);

      if (!result) {
        res.status(401).json({ error: 'Invalid credentials' });
        return;
      }

      res.status(201).json({ token: result.token, user: result.user });
    } catch (error) {
      console.error('Login error:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  async me(req: Request, res: Response): Promise<void> {
    try {
      const userId = (req as any).user?.id;
      if (!userId) {
        res.status(401).json({ error: 'Unauthorized' });
        return;
      }

      const user = userService.get_user_by_id(userId);
      if (!user) {
        res.status(404).json({ error: 'User not found' });
        return;
      }

      res.json(user);
    } catch (error) {
      console.error('Me error:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
}

export const authController = new AuthController();
export default authController;