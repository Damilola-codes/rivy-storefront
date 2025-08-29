import { Router } from "express";
import {
  addToCart,
  getCartByUser,
  updateCartItem,
  removeCartItem,
} from "../controller/cart.controller";

const router = Router();

// Add item to cart
router.post("/items", addToCart);

// Get a user's cart
router.get("/:userId", getCartByUser);

// Update cart item quantity
router.put("/items/:id", updateCartItem);

// Remove cart item
router.delete("/items/:id", removeCartItem);

export default router;
