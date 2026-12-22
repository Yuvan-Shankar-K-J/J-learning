import { BookChapter, BookPage, KanjiSpotlightItem } from './types';
import { sortChaptersPedagogically } from './book-order';
import { consolidateAndEnrichChapters } from './book-consolidation';
import { KANJI_SPOTLIGHT_DATA } from './kanji-spotlight-data';
import { VOLUME_1_NEW_CHAPTERS } from './volume1-additions';
import {
  VOLUME_2_NEW_CHAPTERS,
  VOLUME_3_NEW_CHAPTERS,
  VOLUME_4_NEW_CHAPTERS,
} from './volume2-3-4-additions';
import { VOLUME_5_N2_EXPANSION } from './volume5-n2-expansion';
import { VOLUME_6_NEW_CHAPTERS } from './volume6-n1-additions';
import { WORD_COMMUNICATION_CHAPTERS } from './word-communication-sections';
import { CURRICULUM_GAP_CHAPTERS } from './curriculum-gap-chapters';
import { BOOK_ITEM_ENRICHMENT } from './item-enrichment';
import { QUICKCHECK_4OPT_UPGRADES } from './quickcheck-enrichment';
import { VOLUME_1_PRE_N5 } from './volume1-pre-n5';
import { VOLUME_1_EXTRA } from './volume1-extra';
import { VOLUME_1_PART2 } from './volume1-part2';
import { VOLUME_1_PART3 } from './volume1-part3';
import { VOLUME_1_PART4 } from './volume1-part4';
import { VOLUME_2_N5 } from './volume2-n5';
import { VOLUME_2_EXTRA } from './volume2-extra';
import { VOLUME_2_PART2 } from './volume2-part2';
import { VOLUME_2_PART3 } from './volume2-part3';
import { VOLUME_2_PART4 } from './volume2-part4';
import { VOLUME_3_N4 } from './volume3-n4';
import { VOLUME_3_EXTRA } from './volume3-extra';
import { VOLUME_3_PART2 } from './volume3-part2';
import { VOLUME_3_PART3 } from './volume3-part3';
import { VOLUME_3_PART4 } from './volume3-part4';
import { VOLUME_4_N3 } from './volume4-n3';
import { VOLUME_4_EXTRA } from './volume4-extra';
import { VOLUME_4_PART2 } from './volume4-part2';
import { VOLUME_4_PART3 } from './volume4-part3';
import { VOLUME_4_PART4 } from './volume4-part4';
import { VOLUME_5_N2_N1, VOLUME_5_CAPSTONE } from './volume5-n2-n1';
import { VOLUME_5_EXTRA } from './volume5-extra';
import { VOLUME_5_PART2 } from './volume5-part2';
import { VOLUME_5_PART3 } from './volume5-part3';
import { VOLUME_5_PART4 } from './volume5-part4';
import { VOLUME_5_N1_MASTERY } from './volume5-n1-mastery';
import { VOLUME_6_N1_GRAMMAR } from './volume6-n1-grammar';
import { VOLUME_6_N1_VOCAB } from './volume6-n1-vocab';
import { VOLUME_6_N1_READING_PACK } from './volume6-n1-reading-pack';
import {
  VOLUME_1_MILESTONE,
  VOLUME_2_MILESTONE,
  VOLUME_3_MILESTONE,
  VOLUME_4_MILESTONE,
  VOLUME_5_N2_MILESTONE,
  VOLUME_5_MILESTONE,
} from './volume-milestones';
import {
  VOLUME_2_LISTENING,
  VOLUME_3_LISTENING,
  VOLUME_4_LISTENING,
  VOLUME_5_LISTENING,
  VOLUME_6_N1_LISTENING,
} from './listening-chapters';
import { VOLUME_5_N1_READING_MASTERY } from './n1-reading-mastery';
import {
  VOLUME_1_OUTPUT_LAB,
  VOLUME_2_LISTENING_OUTPUT_2,
  VOLUME_3_LISTENING_OUTPUT_2,
  VOLUME_4_LISTENING_OUTPUT_2,
  VOLUME_5_LISTENING_OUTPUT_2,
  VOLUME_6_N1_LISTENING_OUTPUT_PACK,
} from './listening-output-expansion';
import {
  VOLUME_2_KANJI_VOCAB_VAULT,
  VOLUME_3_KANJI_VOCAB_VAULT,
  VOLUME_4_KANJI_VOCAB_VAULT,
  VOLUME_5_KANJI_VOCAB_VAULT,
  VOLUME_6_N1_KANJI_HOMOPHONES,
} from './kanji-vocab-mastery-pack';

export * from './types';

const RAW_BOOK_CHAPTERS: BookChapter[] = [
  ...VOLUME_1_PRE_N5,
  ...VOLUME_1_NEW_CHAPTERS,
  ...WORD_COMMUNICATION_CHAPTERS,
  ...CURRICULUM_GAP_CHAPTERS,
  ...VOLUME_1_EXTRA,
  ...VOLUME_1_PART2,
  ...VOLUME_1_PART3,
  ...VOLUME_1_PART4,
  VOLUME_1_OUTPUT_LAB,
  VOLUME_1_MILESTONE,
  ...VOLUME_2_N5,
  ...VOLUME_2_NEW_CHAPTERS,
  ...VOLUME_2_EXTRA,
  ...VOLUME_2_PART2,
  ...VOLUME_2_PART3,
  ...VOLUME_2_PART4,
  VOLUME_2_LISTENING,
  VOLUME_2_LISTENING_OUTPUT_2,
  VOLUME_2_KANJI_VOCAB_VAULT,
  VOLUME_2_MILESTONE,
  ...VOLUME_3_N4,
  ...VOLUME_3_NEW_CHAPTERS,
  ...VOLUME_3_EXTRA,
  ...VOLUME_3_PART2,
  ...VOLUME_3_PART3,
  ...VOLUME_3_PART4,
  VOLUME_3_LISTENING,
  VOLUME_3_LISTENING_OUTPUT_2,
  VOLUME_3_KANJI_VOCAB_VAULT,
  VOLUME_3_MILESTONE,
  ...VOLUME_4_N3,
  ...VOLUME_4_NEW_CHAPTERS,
  ...VOLUME_4_EXTRA,
  ...VOLUME_4_PART2,
  ...VOLUME_4_PART3,
  ...VOLUME_4_PART4,
  VOLUME_4_LISTENING,
  VOLUME_4_LISTENING_OUTPUT_2,
  VOLUME_4_KANJI_VOCAB_VAULT,
  VOLUME_4_MILESTONE,
  ...VOLUME_5_N2_N1,
  ...VOLUME_5_N2_EXPANSION,
  ...VOLUME_5_EXTRA,
  ...VOLUME_5_PART2,
  ...VOLUME_5_PART3,
  ...VOLUME_5_PART4,
  VOLUME_5_LISTENING,
  VOLUME_5_LISTENING_OUTPUT_2,
  VOLUME_5_KANJI_VOCAB_VAULT,
  VOLUME_5_N2_MILESTONE,
  ...[
    ...VOLUME_5_N1_MASTERY,
    ...VOLUME_6_N1_GRAMMAR,
    ...VOLUME_6_NEW_CHAPTERS,
    ...VOLUME_6_N1_VOCAB,
    ...VOLUME_5_CAPSTONE,
    ...VOLUME_5_N1_READING_MASTERY,
    ...VOLUME_6_N1_READING_PACK,
    VOLUME_6_N1_LISTENING,
    ...VOLUME_6_N1_LISTENING_OUTPUT_PACK,
    VOLUME_6_N1_KANJI_HOMOPHONES,
    VOLUME_5_MILESTONE,
  ].map((ch) => ({ ...ch, partNumber: 6 })),
];

const PART_BASE_TITLES: Record<number, string> = {
  1: 'Volume 1 · From Zero to Your First Real Japanese',
  2: 'Volume 2 · Katakana, Verbs, Adjectives & Visual Kanji',
  3: 'Volume 3 · Intermediate N4: Radicals, Conditionals & Real Japan',
  4: 'Volume 4 · Real-World Fluency N3: Keigo, Nuance & Workplace',
  5: 'Volume 5 · Upper-Intermediate N2: Formal Structures & Nuance',
  6: 'Volume 6 · Advanced N1 Mastery: Classical Stems, Reading & Exam Synthesis',
};

const CONSOLIDATED_BOOK_CHAPTERS: BookChapter[] = consolidateAndEnrichChapters(RAW_BOOK_CHAPTERS);
const ORDERED_BOOK_CHAPTERS: BookChapter[] = sortChaptersPedagogically(CONSOLIDATED_BOOK_CHAPTERS);

const partRanges = new Map<number, { start: number; end: number }>();
ORDERED_BOOK_CHAPTERS.forEach((ch, idx) => {
  const num = idx + 1;
  const existing = partRanges.get(ch.partNumber);
  if (!existing) {
    partRanges.set(ch.partNumber, { start: num, end: num });
  } else {
    existing.end = num;
  }
});

const KANJI_CHAR_RE = /[\u4E00-\u9FAF]/g;
const SPOTLIGHT_ELIGIBLE_KINDS = new Set<BookPage['kind']>([
  'concept',
  'items',
  'builder',
  'dialogue',
  'reading',
  'comparative_reading',
  'info_retrieval',
  'listening',
  'workbook_fill',
  'workbook_order',
  'culture',
]);

function extractPageJapaneseText(page: BookPage): string {
  switch (page.kind) {
    case 'concept':
      return [...page.body, page.takeaway, page.comparison?.leftText || '', page.comparison?.rightText || ''].join(' ');
    case 'items':
      return page.items.map((i) => i.japanese).join(' ');
    case 'builder':
      return [page.formula, ...page.examples.map((e) => e.japanese)].join(' ');
    case 'dialogue':
      return page.lines.map((l) => l.japanese).join(' ');
    case 'reading':
      return [page.title, ...page.paragraphs.map((p) => p.japanese)].join(' ');
    case 'comparative_reading':
      return [page.titleA, page.textA, page.titleB, page.textB].join(' ');
    case 'info_retrieval':
      return [page.noticeTitle, page.noticeIntro, ...page.tableRows.map((r) => `${r.label} ${r.details}`), ...page.conditions].join(' ');
    case 'listening':
      return page.script.map((s) => s.japanese).join(' ');
    case 'workbook_fill':
      return page.exercises.map((e) => `${e.sentenceWithBlank} ${e.answer}`).join(' ');
    case 'workbook_order':
      return page.exercises.map((e) => e.correctSentence).join(' ');
    case 'culture':
      return [...page.body, page.commonMistake?.right || ''].join(' ');
    default:
      return '';
  }
}

const introducedKanji = new Set<string>();

export const EASY_JAPANESE_BOOK: BookChapter[] = ORDERED_BOOK_CHAPTERS.map((ch, idx) => {
  const range = partRanges.get(ch.partNumber);
  const baseTitle = PART_BASE_TITLES[ch.partNumber] || ch.partTitle.replace(/\s*\(Chapters.*?\)$/, '');
  const partTitle = range ? `${baseTitle} (Chapters ${range.start}–${range.end})` : baseTitle;
  const pages = ch.pages.map((page) => {
    let updatedPage: BookPage = page;
    if (page.kind === 'items') {
      updatedPage = {
        ...page,
        items: page.items.map((item) => {
          const extra = BOOK_ITEM_ENRICHMENT[item.id];
          if (!extra) return item;
          return {
            ...item,
            furigana: item.furigana || extra.furigana,
            pitch: item.pitch || extra.pitch,
          };
        }),
      };
    }

    if (SPOTLIGHT_ELIGIBLE_KINDS.has(updatedPage.kind)) {
      const jpText = extractPageJapaneseText(updatedPage);
      const matches = jpText.match(KANJI_CHAR_RE) || [];
      const spotlight: KanjiSpotlightItem[] = [];
      const maxForPage =
        updatedPage.kind === 'reading' ||
        updatedPage.kind === 'items' ||
        updatedPage.kind === 'comparative_reading' ||
        updatedPage.kind === 'info_retrieval'
          ? 8
          : 4;
      for (const char of matches) {
        if (spotlight.length >= maxForPage) break;
        if (introducedKanji.has(char)) continue;
        const meta = KANJI_SPOTLIGHT_DATA[char];
        if (!meta) continue;
        introducedKanji.add(char);
        spotlight.push({
          kanji: char,
          meaning: meta.m,
          kun: meta.k,
          on: meta.o,
          strokes: meta.s,
          howToWrite: meta.h,
        });
      }
      if (spotlight.length > 0) {
        updatedPage = { ...updatedPage, kanjiSpotlight: spotlight };
      }
    }

    return updatedPage;
  });
  const quickCheck = ch.quickCheck.map((qc, qi) => {
    const upgraded = QUICKCHECK_4OPT_UPGRADES[`${ch.id}::${qi}`];
    return upgraded ? { ...qc, options: upgraded } : qc;
  });
  return {
    ...ch,
    chapterNumber: idx + 1,
    partTitle,
    pages,
    quickCheck,
  };
});
