import { Cart, CartItem, Product } from '../types/index';

class CartModel {
  private carts: Map<number, Cart> = new Map();
  private nextCartId: number = 1;

  create(userId: number): Cart {
    const cart: Cart = {
      id: this.nextCartId++,
      user_id: userId,
      items: [],
      total: 0,
    };
    this.carts.set(cart.id, cart);
    return cart;
  }

  findById(id: number): Cart | undefined {
    return this.carts.get(id);
  }

  findByUserId(userId: number): Cart | undefined {
    return Array.from(this.carts.values()).find((c) => c.user_id === userId);
  }

  addItem(cartId: number, product: Product, quantity: number): Cart | undefined {
    const cart = this.carts.get(cartId);
    if (!cart) return undefined;

    if (quantity < 0) {
      throw new Error('quantity must be a positive integer');
    }

    const existingItem = cart.items.find((i) => i.product_id === product.id);

    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      cart.items.push({
        product_id: product.id,
        quantity,
        product,
      });
    }

    cart.total = cart.items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
    return cart;
  }

  updateItemQuantity(cartId: number, productId: number, quantity: number): Cart | undefined {
    const cart = this.carts.get(cartId);
    if (!cart) return undefined;

    const item = cart.items.find((i) => i.product_id === productId);
    if (!item) return undefined;

    if (quantity === 0) {
      cart.items = cart.items.filter((i) => i.product_id !== productId);
    } else {
      item.quantity = quantity;
    }

    cart.total = cart.items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
    return cart;
  }

  removeItem(cartId: number, productId: number): Cart | undefined {
    const cart = this.carts.get(cartId);
    if (!cart) return undefined;

    cart.items = cart.items.filter((i) => i.product_id !== productId);
    cart.total = cart.items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
    return cart;
  }

  clearCart(cartId: number): Cart | undefined {
    const cart = this.carts.get(cartId);
    if (!cart) return undefined;

    cart.items = [];
    cart.total = 0;
    return cart;
  }
}

export const cartModel = new CartModel();
export default cartModel;