import { Request, Response } from "express";
import { UserService } from '../services/UserService'

const userService = new UserService();

export const getUsers = async (req: Request, res: Response) => {
  try {
    const users = await userService.getAllUsers();
    res.json(users);
  } catch (error: any) {
    res.status(500).json({ message: error.message || "Error fetching users", error });
  }
};

export const getUserById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const user = await userService.getUserById(Number(id));
    res.json(user);
  } catch (error: any) {
    res.status(404).json({ message: error.message || "User not found" });
  }
};

export const createUser = async (req: Request, res: Response) => {
  try {
    const { firstName, lastName, email, password } = req.body;
    const user = await userService.createUser({ firstName, lastName, email, password });
    res.status(201).json(user);
  } catch (error: any) {
    res.status(500).json({ message: error.message || "Error creating user", error });
  }
};
