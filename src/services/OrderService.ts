import Order from "../models/Order";
import OrderItem from "../models/OrderItem";
import {Cart} from "../models/Cart";
import { CartItem } from "../models/CartItem";


export class OrderService {
  async createOrder(userId: number, cartId: number, shippingAddress: string) {
    const cart = await Cart.findOne({ where: { id: cartId, userId }, include: [CartItem] });
    const cartAny = cart as any;
    if (!cartAny || !cartAny.CartItems || cartAny.CartItems.length === 0) {
      throw new Error("Cart is empty or not found");
    }

    const order = await Order.create({
      userId: String(userId),
      totalAmount: 0, // will be updated later
      shippingAddress,
      status: 'pending'
    } as any);

    let totalAmount = 0;
    for (const item of cartAny.CartItems) {
      const itemTotal = item.quantity * item.price; // price assumed to be on CartItem
      totalAmount += itemTotal;

      await OrderItem.create({
        orderId: order.id,
        productId: item.productId,
        quantity: item.quantity,
        price: item.price // price assumed to be on CartItem
      });
      //calculate total amount
        function calculateTotals() {
        const taxRate = 0.1;
        const taxAmount = parseFloat((totalAmount * taxRate).toFixed(2));
        const shippingFee = totalAmount > 100 ? 0 : 10;
        const finalTotal = parseFloat((totalAmount + taxAmount + shippingFee).toFixed(2));
        return { taxAmount, shippingFee, finalTotal };
      }
    }

    await order.update({ totalAmount });

    // Clear the cart after creating the order
    await CartItem.destroy({ where: { cartId: cartAny.id } });

    return order;
  }

  async getOrderById(orderId: number, userId: number) {
    const order = await Order.findOne({
      where: { id: orderId, userId },
      include: [OrderItem],
    });
    if (!order) throw new Error("Order not found");
    return order;
  }

  async getOrdersByUser(userId: number) {
    return await Order.findAll({
      where: { userId },
      include: [OrderItem],
    });
  }
}