import { z } from 'zod';

export const CurriculumQuerySchema = z.object({
  level: z.string().optional(),
  category: z.string().optional(),
  chapter: z.string().optional(),
  group: z.string().optional(),
  search: z.string().optional(),
  q: z.string().optional(),
  limit: z.coerce.number().int().min(1).max(500).optional().default(100),
  offset: z.coerce.number().int().min(0).optional().default(0),
});
