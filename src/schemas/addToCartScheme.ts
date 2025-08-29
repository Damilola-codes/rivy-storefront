import { z } from 'zod';
export const addToCartSchema = z.object({
  body: z.object({
    catalogId: z.string().uuid(),
    quantity: z.number().int().min(1)
  }),
  params: z.object({
    cartId: z.string().uuid()
  })
});