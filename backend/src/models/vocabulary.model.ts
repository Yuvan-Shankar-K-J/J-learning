import { JLPTLevel, ExampleSentence } from './kanji.model';

export interface TokenizedWord {
  surface: string;
  reading: string;
  romaji: string;
  partOfSpeech: string;
  definition?: string;
  isParticle?: boolean;
}

export interface DetailedExampleSentence extends ExampleSentence {
  tokens?: TokenizedWord[];
  contextNote?: string; // e.g. "Polite / Business", "Casual with friends"
}

export interface VocabularyEntry {
  id: string;
  word: string;
  reading: string;
  romaji: string;
  meanings: string[];
  partOfSpeech: string;
  jlpt: JLPTLevel;
  commonRank: number;
  pitchAccent?: string;
  exampleSentences: DetailedExampleSentence[];
  nuanceNotes?: string;
  kanjiUsed?: string[];
}
