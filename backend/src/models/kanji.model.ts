export type JLPTLevel = 'N5' | 'N4' | 'N3' | 'N2' | 'N1';

export interface KanjiReading {
  kana: string;
  romaji: string;
}

export interface RadicalComponent {
  radical: string;
  name: string;
  meaning: string;
  role: 'semantic' | 'phonetic' | 'structural' | 'phonetic & semantic';
}

export interface ExampleSentence {
  japanese: string;
  furigana: string;
  romaji: string;
  english: string;
  literalBreakdown?: string;
}

export interface KanjiCompound {
  word: string;
  kana: string;
  romaji: string;
  english: string;
  kanjiMix?: string;
  mixExplanation?: string;
  exampleSentence: ExampleSentence;
}

export interface KanjiEntry {
  id: string;
  literal: string;
  jlpt: JLPTLevel;
  grade: number;
  strokeCount: number;
  meanings: string[];
  readings: {
    onyomi: KanjiReading[];
    kunyomi: KanjiReading[];
  };
  etymology: {
    ancientScriptType: string; // e.g. "Oracle Bone Script (甲骨文)", "Bronze Script (金文)", "Small Seal (小篆)"
    originStory: string; // Detailed "why it is written like that" explanation
    visualMnemonic: string; // Actionable visual memory aid
    radicals: RadicalComponent[];
  };
  compounds: KanjiCompound[];
  frequencyRank?: number;
}
