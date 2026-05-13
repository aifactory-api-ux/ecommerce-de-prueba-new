import { Request, Response } from 'express';
import { cartService } from '../services/cartService';
import { validateCartAddItem } from '../../../shared/validators';

class CartController {
  async getCart(req: Request, res: Response): Promise<void> {
    try {
      const userId = (req as any).user?.id;
      if (!userId) {
        res.status(401).json({ error: 'Unauthorized' });
        return;
      }

      const cart = cartService.get_cart(userId);
      res.json(cart);
    } catch (error) {
      console.error('Get cart error:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  async addItem(req: Request, res: Response): Promise<void> {
    try {
      const userId = (req as any).user?.id;
      if (!userId) {
        res.status(401).json({ error: 'Unauthorized' });
        return;
      }

      const errors = validateCartAddItem(req.body);
      if (errors.length > 0) {
        res.status(422).json({ errors });
        return;
      }

      const { product_id, quantity } = req.body;
      const cart = cartService.add_item(userId, product_id, quantity);
      res.status(201).json(cart);
    } catch (error) {
      console.error('Add item error:', error);
      const message = (error as Error).message;
      if (message.includes('not found')) {
        res.status(404).json({ error: message });
      } else {
        res.status(500).json({ error: 'Internal server error' });
      }
    }
  }

  async updateItem(req: Request, res: Response): Promise<void> {
    try {
      const userId = (req as any).user?.id;
      if (!userId) {
        res.status(401).json({ error: 'Unauthorized' });
        return;
      }

      const errors = validateCartAddItem(req.body);
      if (errors.length > 0) {
        res.status(422).json({ errors });
        return;
      }

      const { product_id, quantity } = req.body;
      const cart = cartService.update_item(userId, product_id, quantity);
      res.json(cart);
    } catch (error) {
      console.error('Update item error:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  async removeItem(req: Request, res: Response): Promise<void> {
    try {
      const userId = (req as any).user?.id;
      if (!userId) {
        res.status(401).json({ error: 'Unauthorized' });
        return;
      }

      const { product_id } = req.body;
      if (!product_id) {
        res.status(422).json({ error: 'product_id is required' });
        return;
      }

      cartService.remove_item(userId, product_id);
      res.status(204).send();
    } catch (error) {
      console.error('Remove item error:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
}

export const cartController = new CartController();
export default cartController;