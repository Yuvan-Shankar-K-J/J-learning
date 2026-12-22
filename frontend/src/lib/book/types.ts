export interface KanjiSpotlightItem {
  kanji: string;
  meaning: string;
  kun?: string;
  on?: string;
  strokes?: number;
  howToWrite?: string;
}

export type BookPage = BookPageBody & {
  kanjiSpotlight?: KanjiSpotlightItem[];
};

type BookPageBody =
  | {
      kind: 'culture';
      heading: string;
      tipTitle: string;
      body: string[];
      commonMistake?: {
        wrong: string;
        right: string;
        why: string;
      };
    }
  | {
      kind: 'concept';
      heading: string;
      body: string[];
      comparison?: {
        leftLabel: string;
        leftText: string;
        rightLabel: string;
        rightText: string;
      };
      takeaway: string;
    }
  | {
      kind: 'items';
      heading: string;
      intro: string;
      itemType: 'kana' | 'vocab' | 'kanji';
      items: Array<{
        id: string;
        japanese: string;
        furigana?: string;
        pitch?: string;
        romaji: string;
        english: string;
        whyAndHow: string;
        audioText?: string;
      }>;
    }
  | {
      kind: 'builder';
      heading: string;
      formula: string;
      formulaMeaning: string;
      whyItWorks: string;
      examples: Array<{
        japanese: string;
        romaji: string;
        english: string;
        breakdown: string;
      }>;
    }
  | {
      kind: 'dialogue';
      heading: string;
      setting: string;
      lines: Array<{
        speaker: string;
        japanese: string;
        romaji: string;
        english: string;
      }>;
    }
  | {
      kind: 'workbook_fill';
      heading: string;
      instructions: string;
      exercises: Array<{
        prompt: string;
        sentenceWithBlank: string;
        options: string[];
        answer: string;
        explanation: string;
      }>;
    }
  | {
      kind: 'workbook_order';
      heading: string;
      instructions: string;
      exercises: Array<{
        englishPrompt: string;
        tiles: string[];
        correctSentence: string;
        romaji: string;
        explanation: string;
      }>;
    }
  | {
      kind: 'reading';
      heading: string;
      title: string;
      paragraphs: Array<{
        japanese: string;
        romaji: string;
        english: string;
      }>;
      questions: Array<{
        question: string;
        options: string[];
        answer: string;
      }>;
    }
  | {
      kind: 'listening';
      heading: string;
      jlptLevel: 'N5' | 'N4' | 'N3' | 'N2' | 'N1';
      taskType: '課題理解 (Task-Based)' | 'ポイント理解 (Point)' | '即時応答 (Quick Response)' | '概要理解 (Main Idea)' | '統合理解 (Integrated)';
      scenario: string;
      script: Array<{
        speaker: string;
        japanese: string;
        english: string;
      }>;
      questions: Array<{
        question: string;
        options: string[];
        answer: string;
        explanation: string;
      }>;
    }
  | {
      kind: 'comparative_reading';
      heading: string;
      titleA: string;
      textA: string;
      titleB: string;
      textB: string;
      questions: Array<{
        question: string;
        options: string[];
        answer: string;
        explanation: string;
      }>;
    }
  | {
      kind: 'info_retrieval';
      heading: string;
      noticeTitle: string;
      noticeIntro: string;
      tableRows: Array<{
        label: string;
        details: string;
        note?: string;
      }>;
      conditions: string[];
      questions: Array<{
        question: string;
        options: string[];
        answer: string;
        explanation: string;
      }>;
    }
  | {
      kind: 'catalog_bridge';
      heading: string;
      jlptLevel: 'N5' | 'N4' | 'N3' | 'N2' | 'N1';
      summary: string;
      targetKanji: string;
      targetVocab: string;
    }
  | {
      kind: 'jlpt_mock_exam';
      heading: string;
      jlptLevel: 'N5' | 'N4' | 'N3' | 'N2' | 'N1';
      durationMinutes: number;
      passingPercent: number;
      sections: Array<{
        sectionTitle: string;
        questions: Array<{
          prompt: string;
          audioText?: string;
          options: string[];
          answer: string;
          explanation: string;
        }>;
      }>;
    }
  | {
      kind: 'free_output';
      heading: string;
      jlptLevel: 'Pre-N5' | 'N5' | 'N4' | 'N3' | 'N2' | 'N1';
      prompt: string;
      requirements: string[];
      modelAnswer: string;
      modelEnglish: string;
      selfCheckRubric: string[];
    };

export interface BookCheckQuestion {
  prompt: string;
  audioText: string;
  options: Array<{
    label: string;
    sublabel?: string;
    isCorrect: boolean;
  }>;
  gentleTip: string;
}

export interface BookChapter {
  id: string;
  partNumber: number; // Volume 1..6
  partTitle: string;
  chapterNumber: number; // Lesson 1..100
  title: string;
  subtitle: string;
  tag: 'Orientation' | 'Hiragana' | 'Katakana' | 'Grammar' | 'Verbs' | 'Kanji' | 'Reading' | 'Listening';
  pages: BookPage[];
  quickCheck: BookCheckQuestion[];
}
