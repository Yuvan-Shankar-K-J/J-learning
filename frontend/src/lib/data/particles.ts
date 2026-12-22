import { ParticleEntry, CurriculumCategory } from '@/types';
import particlesData from './particles.json';
import categoriesData from './particle-categories.json';

export const MASTER_PARTICLE_DATABASE: ParticleEntry[] = particlesData as ParticleEntry[];
export const PARTICLE_CATEGORIES: CurriculumCategory[] = categoriesData as CurriculumCategory[];
