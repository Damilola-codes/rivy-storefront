import { Router } from "express";
import {
  createOrder,
  getOrderById,
  listOrders,
  completeOrder,
    deleteOrder,
    cancelOrder,
} from "../controller/order.controller";

const router = Router();

// Create a new order
router.post("/", createOrder);

// List all orders
router.get("/", listOrders);

// Get order by ID
router.get("/:id", getOrderById);

// Mark order as completed
router.put("/:id/complete", completeOrder);

//delete order by ID
router.delete("/:id", deleteOrder); 
//
//cancel order by ID
router.put("/:id/cancel", cancelOrder);
export default router;
