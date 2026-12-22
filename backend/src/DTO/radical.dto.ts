import { RadicalPositionCategory } from '../models/radical.model';

export class GetRadicalsQueryDto {
  search?: string;
  position?: RadicalPositionCategory | 'all';
  strokes?: number | 'all';
  isHighYield?: boolean;
  page?: number = 1;
  limit?: number = 50;
}

export class SynthesizeQueryDto {
  compA: string;
  compB: string;
}
