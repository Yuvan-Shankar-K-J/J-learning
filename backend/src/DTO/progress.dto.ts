import { z } from 'zod';
import {
  UpdateProgressSchema,
  SyncSrsSchema,
  ToggleBookmarkSchema,
  StudyLogSchema,
} from '../Validation/progress.schema';

export type UpdateProgressDto = z.infer<typeof UpdateProgressSchema>;
export type SyncSrsDto = z.infer<typeof SyncSrsSchema>;
export type ToggleBookmarkDto = z.infer<typeof ToggleBookmarkSchema>;
export type StudyLogDto = z.infer<typeof StudyLogSchema>;
