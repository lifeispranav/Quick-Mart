import { z } from 'zod';

export const updateZapWeightSchema = z.object({
  availWeight: z.number().min(0).max(1),
  ratingWeight: z.number().min(0).max(1),
  priceWeight: z.number().min(0).max(1),
}).refine((data) => {
  const total = data.availWeight + data.ratingWeight + data.priceWeight;
  return Math.abs(total - 1) <= 0.01;
}, {
  message: "Weights must sum to 1.0",
});
