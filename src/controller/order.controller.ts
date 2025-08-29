import { Request, Response } from "express";
import { Sequelize } from "sequelize-typescript";
import Order from "../models/Order";
import OrderItem from "../models/OrderItem";
import { Catalog } from "../modules/catalog/catalog.model";

// ------------------- CREATE ORDER / SIMULATE CHECKOUT -------------------
export const createOrder = async (req: Request, res: Response) => {
  const t = await Order.sequelize!.transaction(); // start transaction
  try {
    const { userId, items } = req.body;

    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: "Order must have at least one item" });
    }

    // Fetch product details and validate stock
    const productIds = items.map((i: any) => i.productId);
    const products = await Catalog.findAll({ where: { id: productIds } });

    if (products.length !== items.length) {
      return res.status(400).json({ message: "Some products do not exist" });
    }

    // Compute totals
    let totalAmount = 0;
    const orderItemsData: any[] = [];
    
    for (const item of items) {
      const product = products.find((p) => p.id === item.productId)!;
      if (item.quantity > product.stock) {
        throw new Error(`Insufficient stock for product ${product.name}`);
      }
      const subtotal = parseFloat((item.quantity * product.price).toFixed(2));
      totalAmount += subtotal;

      orderItemsData.push({
        productId: product.id,
        quantity: item.quantity,
        unitPrice: product.price,
        subtotal,
      });
      product.stock -= item.quantity; // reduce stock
      product.save({ transaction: t }); // save product stock change
    }

    const taxAmount = parseFloat((totalAmount * 0.05).toFixed(2)); // example 5% tax
    const order = await Order.create(
      { userId, totalAmount, taxAmount, status: "pending" } as any,
      { transaction: t }
    );

    // Create order items
    for (const oi of orderItemsData) {
      await OrderItem.create(
        { ...oi, orderId: order.id },
        { transaction: t }
      );
    }

    await t.commit();
    return res.status(201).json({ message: "Order created successfully", orderId: order.id });
  } catch (error: any) {
    await t.rollback();
    console.error("Error creating order:", error);
    return res.status(500).json({ message: "Error creating order", error: error.message });
  }
};

// ------------------- GET ORDER BY ID -------------------
export const getOrderById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const order = await Order.findByPk(id, {
      include: [{ model: OrderItem, include: [Catalog] }],
    });
    if (!order) return res.status(404).json({ message: "Order not found" });
    return res.json(order);
  } catch (error) {
    console.error("Error fetching order:", error);
    return res.status(500).json({ message: "Error fetching order", error });
  }
};

// ------------------- LIST ORDERS -------------------
export const listOrders = async (req: Request, res: Response) => {
  try {
    const orders = await Order.findAll({
      include: [{ model: OrderItem, include: [Catalog] }],
      order: [["createdAt", "DESC"]],
    });
    return res.json(orders);
  } catch (error) {
    console.error("Error listing orders:", error);
    return res.status(500).json({ message: "Error listing orders", error });
  }
};

// ------------------- MARK ORDER AS COMPLETED -------------------
export const completeOrder = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const order = await Order.findByPk(id);
    if (!order) return res.status(404).json({ message: "Order not found" });

    order.status = "completed";
    await order.save();

    return res.json({ message: "Order completed successfully", order });
  } catch (error) {
    console.error("Error completing order:", error);
    return res.status(500).json({ message: "Error completing order", error });
  }
};
// ------------------- CANCEL ORDER -------------------
export const cancelOrder = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const order = await Order.findByPk(id);
    if (!order) return res.status(404).json({ message: "Order not found" });

    order.status = "cancelled";
    await order.save();

    return res.json({ message: "Order cancelled successfully", order });
  } catch (error) {
    console.error("Error cancelling order:", error);
    return res.status(500).json({ message: "Error cancelling order", error });
  }
}
// ------------------- DELETE ORDER -------------------
export const deleteOrder = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const order = await Order.findByPk(id);
    if (!order) return res.status(404).json({ message: "Order not found" });

    await order.destroy();
    return res.json({ message: "Order deleted successfully" });
  } catch (error) {
    console.error("Error deleting order:", error);
    return res.status(500).json({ message: "Error deleting order", error });
  }
}
