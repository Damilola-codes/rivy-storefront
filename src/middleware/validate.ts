// betty-style: schema validator using zod
import { ZodObject } from "zod";
import { Request, Response, NextFunction } from "express";
import { ApiError } from "./errorHandler";

export const validate =
  (schema: ZodObject) =>
  (req: Request, _res: Response, next: NextFunction) => {
    const result = schema.safeParse({ body: req.body, query: req.query, params: req.params });
    if (!result.success) {
      throw new ApiError(400, "Validation failed", result.error.flatten());
    }
    next();
  };
