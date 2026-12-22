import { z } from 'zod';
import {
  LoginSchema,
  CreateLearnerSchema,
  UpdateUserStatusSchema,
} from '../Validation/auth.schema';

export type LoginDto = z.infer<typeof LoginSchema>;
export type CreateLearnerDto = z.infer<typeof CreateLearnerSchema>;
export type UpdateUserStatusDto = z.infer<typeof UpdateUserStatusSchema>;
