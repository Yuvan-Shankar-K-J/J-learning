import { JLPTLevel, ExampleSentence } from './kanji.model';

export interface CommonMistake {
  incorrect: string;
  correct: string;
  explanation: string;
}

export interface FormationTableItem {
  type: string;
  form: string;
  transformation: string;
  example: string;
}

export interface GrammarPoint {
  id: string;
  title: string;
  structure: string;
  romajiStructure: string;
  stage: 0 | 1 | 2 | 3 | 4 | 5;
  stageName: string;
  jlpt: JLPTLevel | 'Pre-N5';
  category: string;
  difficulty:
    | 'Absolute Zero'
    | 'Beginner'
    | 'Elementary'
    | 'Intermediate'
    | 'Upper-Intermediate'
    | 'Advanced'
    | 'Mastery';
  lessonDuration: string;
  prerequisites?: string[];
  meaning: string;
  explanation: string;
  linguisticOrigin?: string;
  nativeMentalModel?: string;
  structuralMechanics?: string;
  usageWarnings?: string;
  whenToUse?: string[];
  formationRules: string[];
  formationTable?: FormationTableItem[];
  cautionNotes?: string[];
  commonMistakes?: CommonMistake[];
  exampleSentences: ExampleSentence[];
  sectionNumber?: number;
  sectionPart?: string;
  sectionName?: string;
  register?:
    | 'Casual'
    | 'Polite'
    | 'Formal Written'
    | 'Literary'
    | 'Context-dependent'
    | 'Honorific/Humble';
  similarGrammar?: string[];
  references?: string[];
  starQuestionPractice: {
    promptEnglish: string;
    targetSentence: string;
    romajiTarget: string;
    parts: string[];
    correctOrder: number[];
    starPosition: number;
    explanation?: string;
  };
  comparisonWith?: {
    counterpartTitle: string;
    keyDifference: string;
    exampleA: string;
    exampleB: string;
  };
}
