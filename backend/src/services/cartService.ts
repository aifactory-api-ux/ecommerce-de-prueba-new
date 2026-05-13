import { cartModel } from '../models/cart';
import { productModel } from '../models/product';
import { Cart } from '../types/index';

class CartService {
  get_cart(userId: number): Cart | null {
    let cart = cartModel.findByUserId(userId);
    if (!cart) {
      cart = cartModel.create(userId);
    }
    return cart;
  }

  add_item(userId: number, productId: number, quantity: number): Cart {
    let cart = cartModel.findByUserId(userId);
    if (!cart) {
      cart = cartModel.create(userId);
    }

    const product = productModel.findById(productId);
    if (!product) {
      throw new Error('Product not found');
    }

    return cartModel.addItem(cart.id, product, quantity)!;
  }

  update_item(userId: number, productId: number, quantity: number): Cart {
    const cart = cartModel.findByUserId(userId);
    if (!cart) {
      throw new Error('Cart not found');
    }

    return cartModel.updateItemQuantity(cart.id, productId, quantity)!;
  }

  remove_item(userId: number, productId: number): Cart {
    const cart = cartModel.findByUserId(userId);
    if (!cart) {
      throw new Error('Cart not found');
    }

    return cartModel.removeItem(cart.id, productId)!;
  }

  clear_cart(userId: number): Cart | null {
    const cart = cartModel.findByUserId(userId);
    if (!cart) return null;
    return cartModel.clearCart(cart.id)!;
  }
}

export const cartService = new CartService();
export default cartService;