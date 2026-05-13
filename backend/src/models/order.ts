import { Order, CartItem } from '../types/index';

class OrderModel {
  private orders: Map<number, Order> = new Map();
  private nextId: number = 1;

  create(data: {
    user_id: number;
    items: CartItem[];
    total: number;
    address: string;
    payment_method: string;
  }): Order {
    if (!data.user_id) {
      throw new Error('user_id is required');
    }

    const validStatuses = ['pending', 'paid', 'shipped', 'delivered', 'cancelled'];
    const status = 'pending';

    if (!validStatuses.includes(status)) {
      throw new Error('Invalid status');
    }

    const order: Order = {
      id: this.nextId++,
      user_id: data.user_id,
      items: data.items,
      total: data.total,
      status,
      created_at: new Date().toISOString(),
    };

    this.orders.set(order.id, order);
    return order;
  }

  findAll(): Order[] {
    return Array.from(this.orders.values());
  }

  findById(id: number): Order | undefined {
    return this.orders.get(id);
  }

  findByUserId(userId: number): Order[] {
    return Array.from(this.orders.values()).filter((o) => o.user_id === userId);
  }

  updateStatus(id: number, status: string): Order | undefined {
    const order = this.orders.get(id);
    if (!order) return undefined;

    order.status = status as Order['status'];
    this.orders.set(id, order);
    return order;
  }
}

export const orderModel = new OrderModel();
export default orderModel;