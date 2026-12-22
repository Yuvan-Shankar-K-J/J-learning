import { ConjugationRuleEntry, CurriculumCategory } from '@/types';
import conjugationsData from './conjugations.json';
import categoriesData from './conjugation-categories.json';

export const MASTER_CONJUGATION_DATABASE: ConjugationRuleEntry[] = conjugationsData as ConjugationRuleEntry[];
export const CONJUGATION_CATEGORIES: CurriculumCategory[] = categoriesData as CurriculumCategory[];
