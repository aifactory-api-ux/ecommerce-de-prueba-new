import { Request, Response } from 'express';
import { orderService } from '../services/orderService';
import { validateOrderCreate } from '../../../shared/validators';

class OrderController {
  async createOrder(req: Request, res: Response): Promise<void> {
    try {
      const userId = (req as any).user?.id;
      if (!userId) {
        res.status(401).json({ error: 'Unauthorized' });
        return;
      }

      const errors = validateOrderCreate(req.body);
      if (errors.length > 0) {
        res.status(422).json({ errors });
        return;
      }

      const order = orderService.create_order(userId, req.body);
      res.status(201).json(order);
    } catch (error) {
      console.error('Create order error:', error);
      const message = (error as Error).message;
      if (message.includes('not found')) {
        res.status(400).json({ error: message });
      } else {
        res.status(500).json({ error: 'Internal server error' });
      }
    }
  }

  async getOrders(req: Request, res: Response): Promise<void> {
    try {
      const userId = (req as any).user?.id;
      if (!userId) {
        res.status(401).json({ error: 'Unauthorized' });
        return;
      }

      const orders = orderService.get_orders_by_user(userId);
      res.json(orders);
    } catch (error) {
      console.error('Get orders error:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  async getOrderById(req: Request, res: Response): Promise<void> {
    try {
      const userId = (req as any).user?.id;
      if (!userId) {
        res.status(401).json({ error: 'Unauthorized' });
        return;
      }

      const orderId = parseInt(req.params.id, 10);
      const order = orderService.get_order_by_id(orderId, userId);
      res.json(order);
    } catch (error) {
      console.error('Get order by id error:', error);
      const message = (error as Error).message;
      if (message.includes('not found')) {
        res.status(404).json({ error: message });
      } else if (message.includes('Access denied')) {
        res.status(403).json({ error: message });
      } else {
        res.status(500).json({ error: 'Internal server error' });
      }
    }
  }
}

export const orderController = new OrderController();
export default orderController;