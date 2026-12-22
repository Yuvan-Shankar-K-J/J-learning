import { z } from 'zod';

export const LoginSchema = z.object({
  username: z.string().trim().min(1),
  password: z.string().min(1),
});

export const CreateLearnerSchema = z.object({
  username: z
    .string()
    .trim()
    .min(3, 'Username must be at least 3 characters')
    .max(40)
    .regex(
      /^[a-zA-Z0-9._-]+$/,
      'Username can only contain letters, numbers, dots, underscores, or hyphens',
    ),
  password: z
    .string()
    .min(6, 'Password must be at least 6 characters')
    .max(100),
  name: z.string().trim().min(1, 'Display name is required').max(80),
  email: z.string().trim().email().optional().or(z.literal('')),
});

export const UpdateUserStatusSchema = z.object({
  isActive: z.boolean(),
});
