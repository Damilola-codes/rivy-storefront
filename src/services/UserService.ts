import { User } from "../models/Users";

export class UserService {
  async getUserById(userId: number) {
    const user = await User.findByPk(userId);
    if (!user) throw new Error("User not found");
    return user;
  }

  async createUser(data: Partial<User>) {
    return await User.create(data);
  }

  async getAllUsers() {
    return await User.findAll();
  }

  async updateUser(userId: number, updates: Partial<User>) {
    const user = await User.findByPk(userId);
    if (!user) throw new Error("User not found");
    return await user.update(updates);
  }
}
