import { GrammarPoint } from '@/types';

export interface ChecklistSectionItem {
  sectionNumber: number;
  sectionTitle: string;
  jlptRange: string;
  items: string[];
}

export interface ChecklistPartItem {
  partNumber: number;
  partTitle: string;
  sections: ChecklistSectionItem[];
}

// Fallback empty structures to avoid bundling massive JSON into client bundles
export const MASTER_CHECKLIST_TAXONOMY: ChecklistPartItem[] = [];
export const GRAMMAR_CATALOG: GrammarPoint[] = [];
