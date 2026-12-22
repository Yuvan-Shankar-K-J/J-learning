import { z } from 'zod';

export const GetRadicalsQuerySchema = z.object({
  search: z.string().max(50).optional(),
  position: z
    .enum([
      'hen',
      'tsukuri',
      'kanmuri',
      'ashi',
      'kamae',
      'tare',
      'nyou',
      'omni',
      'all',
    ])
    .optional(),
  strokes: z
    .union([z.coerce.number().int().min(1).max(17), z.literal('all')])
    .optional(),
  isHighYield: z.coerce.boolean().optional(),
  limit: z.coerce.number().int().min(1).max(214).default(50),
  offset: z.coerce.number().int().min(0).default(0),
});

export type ValidatedGetRadicalsQuery = z.infer<typeof GetRadicalsQuerySchema>;

export const SynthesizeQuerySchema = z.object({
  compA: z.string().min(1).max(5),
  compB: z.string().min(1).max(5),
});

export type ValidatedSynthesizeQuery = z.infer<typeof SynthesizeQuerySchema>;
