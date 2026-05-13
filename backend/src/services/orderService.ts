import { orderModel } from '../models/order';
import { cartModel } from '../models/cart';
import { Order, OrderCreate } from '../types/index';

class OrderService {
  create_order(userId: number, data: OrderCreate): Order {
    const cart = cartModel.findByUserId(userId);
    if (!cart) {
      throw new Error('Cart not found');
    }

    if (!data.address) {
      throw new Error('Address is required');
    }

    if (!data.payment_method) {
      throw new Error('Payment method is required');
    }

    return orderModel.create({
      user_id: userId,
      items: cart.items,
      total: cart.total,
      address: data.address,
      payment_method: data.payment_method,
    });
  }

  get_orders_by_user(userId: number): Order[] {
    return orderModel.findByUserId(userId);
  }

  get_order_by_id(orderId: number, userId: number): Order {
    const order = orderModel.findById(orderId);
    if (!order) {
      throw new Error('Order not found');
    }

    if (order.user_id !== userId) {
      throw new Error('Access denied');
    }

    return order;
  }

  get_all_orders(): Order[] {
    return orderModel.findAll();
  }
}

export const orderService = new OrderService();
export default orderService;