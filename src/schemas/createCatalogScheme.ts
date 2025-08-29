import { z } from "zod";

export const createCatalogSchema = z.object({
  body: z.object({
    name: z.string().min(1),
    description: z.string().optional(),
    price: z.number().positive(),
    stock: z.number().int().min(0),
    category: z.string().optional()
  })
});