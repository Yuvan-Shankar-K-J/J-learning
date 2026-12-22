import { z } from 'zod';

export const UpdateProgressSchema = z.object({
  selectedLevel: z.enum(['ALL', 'N5', 'N4', 'N3', 'N2', 'N1']).optional(),
  encyclopediaMode: z.boolean().optional(),
  guidedPace: z.enum(['light', 'steady']).optional(),
  guidedCompletedIds: z.array(z.string()).optional(),
  bookViewMode: z.enum(['cover', 'toc', 'book', 'appendix']).optional(),
  bookLeafIndex: z.number().int().min(0).optional(),
  hasVisitedBook: z.boolean().optional(),
  placementCompleted: z.boolean().optional(),
  showRomaji: z.boolean().optional(),
  furiganaMode: z.enum(['always', 'hover']).optional(),
  soundEnabled: z.boolean().optional(),
  streakCount: z.number().int().min(0).optional(),
  lastStudyDate: z.string().nullable().optional(),
  totalXP: z.number().int().min(0).optional(),
  completedReviews: z.number().int().min(0).optional(),
  lastActivity: z.record(z.string(), z.unknown()).nullable().optional(),
});

export const SrsItemInputSchema = z.object({
  itemId: z.string().min(1),
  itemType: z.enum(['kanji', 'vocab', 'kana', 'grammar']).default('vocab'),
  target: z.string().min(1),
  meaning: z.string().min(1),
  romaji: z.string().optional(),
  srsLevel: z.number().int().min(0).default(0),
  easeFactor: z.number().min(1.3).default(2.5),
  interval: z.number().int().min(0).default(0),
  repetitions: z.number().int().min(0).default(0),
  lapses: z.number().int().min(0).default(0),
  nextReviewAt: z.string().datetime().optional(),
  lastReviewedAt: z.string().datetime().optional(),
});

export const SyncSrsSchema = z.object({
  items: z.array(SrsItemInputSchema).min(1).max(500),
});

export const ToggleBookmarkSchema = z.object({
  itemId: z.string().min(1),
  itemType: z.enum(['kanji', 'vocab', 'grammar']),
});

export const StudyLogSchema = z.object({
  activityType: z.string().min(1),
  itemId: z.string().optional(),
  xpEarned: z.number().int().min(0).default(0),
  isCorrect: z.boolean().optional(),
});
