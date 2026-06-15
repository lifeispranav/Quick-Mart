import { z } from 'zod';

export const orderItemSchema = z.object({
  productId: z.string(),
  name: z.string(),
  imageUrl: z.string().optional(),
  qty: z.number().int().positive().default(1),
  price: z.number().positive(),
});

export const createOrderSchema = z.object({
  items: z.array(orderItemSchema).min(1),
  totalAmount: z.number().positive(),
  paymentMethod: z.string().optional(),
});

export const payOrderSchema = z.object({
  paymentMethod: z.string(),
  upiId: z.string().optional(),
});
