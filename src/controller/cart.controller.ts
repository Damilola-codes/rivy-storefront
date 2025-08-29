import { Request, Response } from "express";
import { CartService } from "../services/CartService";

//  Add item to cart
const cartService = new CartService();

export const addToCart = async (req: Request, res: Response) => {
  try {
    const { userId, catalogId, quantity } = req.body;
    const cartItem = await cartService.addItemToCart(Number(userId), Number(catalogId), Number(quantity));
    res.status(201).json(cartItem);
  } catch (error: any) {
    res.status(500).json({ message: error.message || "Error adding to cart", error });
  }
};

// Get cart by user
export const getCartByUser = async (req: Request, res: Response) => {
  try {
    const { userId } = req.params;
    const cart = await cartService.getCartByUserId(Number(userId));
    res.json(cart);
  } catch (error: any) {
    res.status(500).json({ message: error.message || "Error fetching cart", error });
  }
};

// Update cart item
export const updateCartItem = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { quantity } = req.body;
    const cartItem = await cartService.updateCartItem(Number(id), Number(quantity));
    if (!cartItem) {
      return res.status(404).json({ message: "Cart item not found" });
    }
    cartItem.quantity = quantity;
    await cartItem.save();
    res.json(cartItem);
  } catch (error) {
    res.status(500).json({ message: "Error updating cart item", error });
  }
};

// Remove cart item
export const removeCartItem = async (req: Request, res: Response) => {
  try {
    const { userId, catalogId } = req.body;
    await cartService.removeItemFromCart(Number(userId), Number(catalogId));
    res.json({ message: "Cart item removed" });
  } catch (error: any) {
    res.status(500).json({ message: error.message || "Error removing cart item", error });
  }
};
