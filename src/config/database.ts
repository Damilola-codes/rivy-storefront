/**
 * File: config/database.ts
 * Author: Damilola Codes
 * 
 * Description: This file sets up the Sequelize database connection using sequelize-typescript.
 * It loads all models (User, LoanApplication, etc.) and syncs them with the database.
 */

import { Sequelize } from "sequelize-typescript";
import dotenv from "dotenv";
import { User } from "../models/Users";
import { LoanApplication } from "../models/LoanApplication";
import {Catalog} from '../modules/catalog/catalog.model'
import { Cart } from "../models/Cart";
import { CartItem } from "../models/CartItem";
import OrderItem from "../models/OrderItem";
import Order from "../models/Order";

dotenv.config();

const sequelize = new Sequelize({
  database: process.env.DB_NAME as string,
  username: process.env.DB_USER as string,
  password: process.env.DB_PASSWORD as string,
  host: process.env.DB_HOST || "localhost",
  port: Number(process.env.DB_PORT) || 5432,
  dialect: "postgres",
  logging: process.env.DB_LOGGING === "true" ? console.log : false,
  dialectOptions: {
    ssl: process.env.DB_SSL === "true"
      ? { require: true, rejectUnauthorized: false }
      : undefined,
  },
  models: [User, LoanApplication, Catalog, Cart, CartItem, Order, OrderItem]
});

export const connectDatabase = async () => {
  try {
    await sequelize.authenticate();
    console.log("Database connection established successfully!");

    await sequelize.sync({ alter: true });
    console.log("All models synchronized successfully.");
  } catch (error) {
    console.error("Unable to connect to the database: ", error);
    process.exit(1);
  }
};

export default sequelize;
