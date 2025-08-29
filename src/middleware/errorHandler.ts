// betty-style: central error formatter for consistent API responses
import { NextFunction, Request, Response } from "express";

export class ApiError extends Error {
  status: number;
  details?: unknown;
  constructor(status: number, message: string, details?: unknown) {
    super(message);
    this.status = status;
    this.details = details;
  }
}

export const errorHandler = (err: any, req: Request, res: Response, _next: NextFunction) => {
  const status = err.status || 500;
  const logPayload = {
    method: req.method,
    url: req.originalUrl,
    status,
    message: err.message,
    details: err.details || undefined
  };
  console.error(`[ERROR]`, JSON.stringify(logPayload));
  const payload = {
    error: {
      message: err.message || "Internal server error",
      code: status,
      ...(err.details ? { details: err.details } : {})
    }
  };
  res.status(status).json(payload);
};
