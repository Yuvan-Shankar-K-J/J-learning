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
  tokens?: TokenizedWord[];
  contextNote?: string;
}

export type DetailedExampleSentence = ExampleSentence;

export interface TokenizedWord {
  surface: string;
  reading: string;
  romaji: string;
  partOfSpeech: string;
  definition?: string;
  isParticle?: boolean;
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

export interface CurriculumCategory {
  id: string;
  number: string;
  title: string;
  description: string;
  japaneseTitle?: string;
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
    ancientScriptType: string;
    originStory: string;
    visualMnemonic: string;
    radicals: RadicalComponent[];
  };
  compounds: KanjiCompound[];
  frequencyRank?: number;
  categoryId?: string;
  categoryNumber?: string;
  categoryTitle?: string;
  globalIndex?: number;
  globalNumberStr?: string;
  categoryIndex?: number;
  categoryNumberStr?: string;
  imageUrl?: string | null;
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
  exampleSentences: ExampleSentence[];
  nuanceNotes?: string;
  kanjiUsed?: string[];
  categoryId?: string;
  categoryNumber?: string;
  categoryTitle?: string;
  globalIndex?: number;
  globalNumberStr?: string;
  categoryIndex?: number;
  categoryNumberStr?: string;
  imageUrl?: string | null;
}

export type KanaCategory = 'gojuon' | 'dakuten' | 'handakuten' | 'yoon' | 'sokuon' | 'chouon' | 'foreign';

export interface SpecialSoundExample {
  japanese: string;
  reading?: string;
  romaji: string;
  english: string;
  contrastPair?: {
    japanese: string;
    romaji: string;
    english: string;
  };
  audioText: string;
  kidFriendlyNote: string;
  icon?: string;
}

export interface SpecialSoundCategory {
  id: string;
  title: string;
  japaneseTitle: string;
  badge: string;
  emoji: string;
  tagline: string;
  childAnalogy: string;
  threeWs: {
    whyIsItThere: string;
    whereToUse: string;
    whatIsPurpose: string;
  };
  goldenRule: string;
  tipsForKids: string[];
  examples: SpecialSoundExample[];
}

export interface KanaCharacter {
  id: string;
  kana: string;
  romaji: string;
  type: 'hiragana' | 'katakana';
  category: KanaCategory;
  row: string;
  column: string;
  strokeCount: number;
  mnemonic: string;
  audioText: string;
  exampleWord: {
    word: string;
    reading: string;
    romaji: string;
    english: string;
  };
}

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
  difficulty: 'Absolute Zero' | 'Beginner' | 'Elementary' | 'Intermediate' | 'Upper-Intermediate' | 'Advanced' | 'Mastery';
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
  register?: 'Casual' | 'Polite' | 'Formal Written' | 'Literary' | 'Context-dependent' | 'Honorific/Humble';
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

export interface SRSItem {
  id: string;
  type: 'kanji' | 'vocab' | 'kana';
  target: string;
  meaning: string;
  romaji: string;
  interval: number; // in days
  repetition: number;
  easeFactor: number;
  nextReviewDate: number; // timestamp
}

export interface UserLastActivity {
  tab: 'dashboard' | 'kana' | 'kanji' | 'kanjilab' | 'kanjipositions' | 'vocab' | 'grammar' | 'verbs' | 'particles' | 'conjugations' | 'conversations' | 'reading' | 'srs' | 'wordforge' | 'books' | 'aitrainer';
  itemTitle?: string;
  itemId?: string;
  level?: JLPTLevel;
  timestamp: number;
}

export interface ParticleExampleSentence {
  japanese: string;
  furigana: string;
  romaji: string;
  english: string;
  particleRole: string;
  contextNote?: string;
}

export interface ParticleEntry {
  id: string;
  particle: string;
  romaji: string;
  category: 'case' | 'topic_focus' | 'sentence_ending' | 'conjunctive' | 'compound';
  categoryId: string;
  categoryNumber: string;
  categoryTitle: string;
  globalIndex: number;
  globalNumberStr: string;
  categoryIndex: number;
  categoryNumberStr: string;
  jlpt: JLPTLevel;
  primaryFunction: string;
  detailedExplanation: string;
  childAnalogy?: string;
  threeWs?: {
    whyIsItThere: string;
    whereToUse: string;
    whatIsPurpose: string;
  };
  nuanceNotes: string;
  linguisticOrigin?: string;
  nativeMentalModel?: string;
  structuralMechanics?: string;
  usageWarnings?: string;
  contrastingPairs?: {
    particle: string;
    difference: string;
  }[];
  commonMistakes?: CommonMistake[];
  exampleSentences: ParticleExampleSentence[];
}

export interface ConjugationExampleSentence {
  japanese: string;
  furigana: string;
  romaji: string;
  english: string;
  baseWord: string;
  wordType: string;
  conjugationStep: string;
  contextNote?: string;
}

export interface ConjugationRuleEntry {
  id: string;
  ruleName: string;
  japaneseName: string;
  romaji: string;
  category: 'foundational' | 'voice_auxiliary' | 'mood_volition' | 'conditionals' | 'adjectives';
  categoryId: string;
  categoryNumber: string;
  categoryTitle: string;
  globalIndex: number;
  globalNumberStr: string;
  categoryIndex: number;
  categoryNumberStr: string;
  jlpt: JLPTLevel;
  primaryFunction: string;
  detailedExplanation: string;
  formationGodan: string;
  formationIchidan: string;
  formationIrregular: string;
  formationAdjectives?: string;
  exceptions: string[];
  nuanceNotes: string;
  commonMistakes?: CommonMistake[];
  exampleSentences: ConjugationExampleSentence[];
}

export type VerbGroup = 'Godan (Group 1)' | 'Ichidan (Group 2)' | 'Irregular (Group 3)';
export type VerbTransitivity = 'Transitive (他動詞)' | 'Intransitive (自動詞)' | 'Both (両用)';

export interface VerbConjugationForm {
  japanese: string;
  romaji: string;
}

export interface VerbConjugations {
  dictionary: VerbConjugationForm;
  polite: VerbConjugationForm;
  negative: VerbConjugationForm;
  negativePolite: VerbConjugationForm;
  past: VerbConjugationForm;
  pastPolite: VerbConjugationForm;
  pastNegative: VerbConjugationForm;
  teForm: VerbConjugationForm;
  potential: VerbConjugationForm;
  passive: VerbConjugationForm;
  causative: VerbConjugationForm;
  imperative: VerbConjugationForm;
  volitional: VerbConjugationForm;
  conditionalBa: VerbConjugationForm;
  conditionalTara: VerbConjugationForm;
}

export interface VerbTransitivityPair {
  verb: string;
  reading: string;
  romaji: string;
  meaning: string;
  type: string;
}

export interface VerbCollocation {
  japanese: string;
  romaji: string;
  english: string;
}

export interface VerbExampleSentence {
  japanese: string;
  romaji: string;
  english: string;
  contextNote?: string;
}

export interface VerbCategory {
  id: string;
  number: string;
  title: string;
  japanese: string;
  description: string;
  icon: string;
}

export interface VerbEntry {
  id: string;
  kanji: string;
  reading: string;
  romaji: string;
  meaning: string;
  jlpt: JLPTLevel;
  group: VerbGroup;
  transitivity: VerbTransitivity;
  transitivityPair: VerbTransitivityPair | null;
  conjugations: VerbConjugations;
  particles: string[];
  nuanceExplanation: string;
  commonCollocations: VerbCollocation[];
  exampleSentences: VerbExampleSentence[];
  formExamples?: Record<keyof VerbConjugations, VerbExampleSentence[]>;
  categoryId?: string;
  categoryTitle?: string;
  categoryNumber?: string;
  categoryJapanese?: string;
  globalIndex?: number;
  globalNumberStr?: string;
  categoryIndex?: number;
  categoryNumberStr?: string;
}

export interface DialogueLine {
  speaker: string;
  role: 'A' | 'B';
  japanese: string;
  furigana: string;
  romaji: string;
  english: string;
}

export interface ConversationSpeaker {
  name: string;
  role: string;
  avatarBg?: string;
}

export interface ConversationEntry {
  id: string;
  globalIndex: number;
  globalNumberStr: string;
  categoryIndex: number;
  categoryNumberStr: string;
  categoryId: string;
  categoryNumber: string;
  categoryTitle: string;
  title: string;
  japaneseTitle: string;
  romajiTitle: string;
  englishTitle: string;
  jlpt: JLPTLevel;
  situation: string;
  speakers: {
    speakerA: ConversationSpeaker;
    speakerB: ConversationSpeaker;
  };
  dialogue: DialogueLine[];
  culturalNotes?: string;
  keyVocabulary: {
    japanese: string;
    reading: string;
    romaji: string;
    english: string;
  }[];
}

export interface ReadingParagraph {
  japanese: string;
  furigana: string;
  romaji: string;
  english: string;
}

export interface ComprehensionOption {
  label: 'A' | 'B' | 'C' | 'D';
  japanese: string;
  romaji: string;
  english: string;
}

export interface ComprehensionQuestion {
  questionNumber: number;
  questionJapanese: string;
  questionRomaji: string;
  questionEnglish: string;
  options: ComprehensionOption[];
  correctAnswer: 'A' | 'B' | 'C' | 'D';
  explanation: string;
}

export interface ReadingPassageEntry {
  id: string;
  globalIndex: number;
  globalNumberStr: string;
  categoryIndex: number;
  categoryNumberStr: string;
  categoryId: string;
  categoryNumber: string;
  categoryTitle: string;
  title: string;
  japaneseTitle: string;
  romajiTitle: string;
  englishTitle: string;
  jlpt: JLPTLevel;
  estimatedReadingTime: string;
  wordCount: number;
  genre: string;
  synopsis: string;
  paragraphs: ReadingParagraph[];
  vocabularyGlossary: {
    word: string;
    reading: string;
    romaji: string;
    english: string;
    jlpt: JLPTLevel;
  }[];
  comprehensionQuiz: ComprehensionQuestion[];
}

export type FlashcardTopic = 
  | 'vocab'
  | 'verbs'
  | 'kanji'
  | 'grammar'
  | 'particles'
  | 'conjugations'
  | 'conversations'
  | 'reading';

export type FlashcardDirection = 'recognition' | 'recall' | 'audio';

export interface FlashcardItem {
  id: string;
  topic: FlashcardTopic;
  level: JLPTLevel | 'ALL';
  front: {
    primary: string;
    reading?: string;
    romaji?: string;
    subtext?: string;
    audioText?: string;
  };
  back: {
    primaryMeaning: string;
    secondaryMeanings?: string[];
    reading: string;
    romaji: string;
    partOfSpeech?: string;
    exampleJapanese?: string;
    exampleReading?: string;
    exampleRomaji?: string;
    exampleEnglish?: string;
    notes?: string;
    imageUrl?: string | null;
  };
}

export type BookCategory = 'textbook' | 'kanji' | 'grammar' | 'practical' | 'vocabulary' | 'worksheet';

export interface BookDialogueLine {
  speaker: string;
  speakerRole?: string;
  japanese: string;
  furigana: string;
  romaji: string;
  english: string;
}

export interface BookGrammarPoint {
  id: string;
  title: string;
  formula: string;
  explanation: string;
  examples: {
    japanese: string;
    furigana: string;
    romaji: string;
    english: string;
    breakdown?: string;
  }[];
}

export interface BookVocabWord {
  word: string;
  reading: string;
  romaji: string;
  english: string;
  jlpt?: JLPTLevel;
}

export interface BookQuizQuestion {
  id: string;
  prompt: string;
  japanesePrompt?: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface BookChapter {
  id: string;
  number: number;
  title: string;
  japaneseTitle: string;
  summary: string;
  grammarPoints: BookGrammarPoint[];
  dialogues: BookDialogueLine[];
  vocabulary: BookVocabWord[];
  quiz: BookQuizQuestion[];
}

export interface BookItem {
  id: string;
  title: string;
  japaneseTitle: string;
  authors: string[];
  publisher: string;
  level: JLPTLevel | 'Zero to N1' | 'N5-N4' | 'N4-N3' | 'N3-N2' | 'N2-N1' | 'N5-N3';
  category: BookCategory;
  pageCount: number;
  fileSize?: string;
  pdfFile?: string;
  coverGradient: string;
  accentColor: string;
  badge: string;
  description: string;
  methodology?: string;
  keyFeatures: string[];
  chapters?: BookChapter[];
}

