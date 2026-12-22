import { z } from 'zod';
import { CurriculumQuerySchema } from '../Validation/curriculum.schema';

export type CurriculumQueryDto = z.infer<typeof CurriculumQuerySchema>;
