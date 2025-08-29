import express, { Application, Request, Response, NextFunction } from "express";
import { requestLogger } from "./middleware/logger";
import { errorHandler } from "./middleware/errorHandler";
import cors from 'cors'
import helmet from "helmet";
import dotenv from 'dotenv'
import { connectDatabase } from "./config/database";
import catalogRoutes from './modules/catalog/catalog.routes'
import userRoutes from "./routes/user.routes";
import loanRoutes from "./routes/loan.routes";
import cartRoutes from './routes/cart.routes'
import orderRoutes from "./routes/orders.routes";
import rateLimit from 'express-rate-limit'
import swaggerUi from 'swagger-ui-express'
import {swaggerSpecs }from "./doc/swagger";

dotenv.config()

const app: Application = express();

app.use(requestLogger);
app.use(cors({
    origin: process.env.CORS_ORIGIN?.split(",") ??  '*', credentials: true
}));
app.use(rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100,
    standardHeaders: true,
    legacyHeaders: false,
}));
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpecs));
app.use(helmet());
app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use("/api/users", userRoutes);
app.use("/api/loans", loanRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/catalog", catalogRoutes)

connectDatabase();

app.use(errorHandler);

const PORT = process.env.PORT || 5000
app.listen(PORT, () => {
    console.log(`server running on localhost: ${PORT}`)
})

export default app;