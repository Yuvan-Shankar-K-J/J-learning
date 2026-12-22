import { JLPTLevel } from './kanji.model';

export type RadicalPositionCategory =
  'hen' | 'tsukuri' | 'kanmuri' | 'ashi' | 'kamae' | 'tare' | 'nyou' | 'omni';

export interface RadicalTableEntry {
  number: number;
  radical: string;
  variants: string[];
  strokes: number;
  nameKana: string;
  nameRomaji: string;
  meaning: string;
  position: RadicalPositionCategory;
  positionName: string;
  isHighYield: boolean;
  mnemonic: string;
  sampleKanji: string[];
}

export interface DetailedKanjiExample {
  kanji: string;
  meaning: string;
  onyomi: string;
  kunyomi: string;
  jlpt: JLPTLevel;
  role: string;
  structuralFunction?: string;
  breakdown?: string;
}

export interface RadicalDossierEntry {
  number: number;
  radical: string;
  variants: string[];
  strokes: number;
  nameKana: string;
  nameRomaji: string;
  meaning: string;
  position: string;
  positionCategory: string;
  isHighYield: boolean;
  frequencyRankText: string;
  pictographOrigin: string;
  historicalDevelopment: string;
  philosophicalOrigin?: string;
  semanticDomain: string;
  transformationBehavior: string;
  cosmicRealm?: string;
  lookAlikeWarning?: string;
  mnemonicStory: string;
  sampleKanjiDetailed: DetailedKanjiExample[];
}

export interface ReactionComponent {
  radical: string;
  name: string;
  meaning: string;
  position: string;
  role: 'semantic' | 'phonetic' | 'structural';
  soundCue?: string;
}

export interface KanjiSynthesisReaction {
  id: string;
  resultKanji: string;
  english: string;
  jlpt: JLPTLevel;
  strokeCount: number;
  onyomi: string[];
  kunyomi: string[];
  theme: string;
  formationType: 'kaii' | 'keisei';
  components: ReactionComponent[];
  equation: string;
  synthesisStory: string;
  phoneticInsight?: string;
  vocabulary: {
    word: string;
    kana: string;
    romaji: string;
    meaning: string;
  }[];
}
