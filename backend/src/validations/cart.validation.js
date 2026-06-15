import { z } from 'zod';

export const zapSchema = z.object({
  blueprintId: z.string().optional(),
  naturalText: z.string().optional(),
});

export const aiParseSchema = z.object({
  text: z.string().min(3, 'Text must be at least 3 characters'),
});
