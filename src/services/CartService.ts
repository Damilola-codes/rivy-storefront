import { Cart } from "../models/Cart";
import { CartItem } from "../models/CartItem";
import { Catalog } from "../modules/catalog/catalog.model";

export class CartService {
  async getCartByUserId(userId: number) {
    let cart = await Cart.findOne({ where: { userId: String(userId) }, include: [CartItem] });
    if (!cart) {
      cart = await Cart.create({ userId : String(userId) } as any);
    }
    return cart;
  }

  async addItemToCart(userId: number, productId: number, quantity: number) {
    const cart = await this.getCartByUserId(userId);
    const product = await Catalog.findByPk(productId);
    if (!product) throw new Error("Product not found");

    let cartItem = await CartItem.findOne({ where: { cartId: cart.id, catalogId: productId } });
    if (cartItem) {
      cartItem.quantity += quantity;
      await cartItem.save();
    } else {
      cartItem = await CartItem.create({ cartId: cart.id, catalogId: productId, quantity } as any);
    }
    return cartItem;
  }

  //update cart item method can be added here if needed
  async updateCartItem(cartItemId: number, quantity: number) {
    const cartItem = await CartItem.findByPk(cartItemId);
    if (!cartItem) throw new Error("Cart item not found");
    cartItem.quantity = quantity;
    await cartItem.save();
    return cartItem;
  }

  async removeItemFromCart(userId: number, productId: number) {
    const cart = await this.getCartByUserId(userId);
    const deletedCount = await CartItem.destroy({ where: { cartId: cart.id, catalogId: productId } });
    if (deletedCount === 0) throw new Error("Item not found in cart");
    return true;
  }

  async clearCart(userId: number) {
    const cart = await this.getCartByUserId(userId);
    await CartItem.destroy({ where: { cartId: cart.id } });
    return true;
  }
}