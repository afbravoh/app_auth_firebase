import { z } from 'zod';

export const querySchema = z.object({
  page: z.coerce.number().int().nonnegative().default(0),
  pageSize: z.coerce.number().int().min(1).max(100).default(10),
  sortBy: z.enum(['nombreDato', 'valor', 'fecha']).default('fecha'),
  sortOrder: z.enum(['asc', 'desc']).default('desc')
});
