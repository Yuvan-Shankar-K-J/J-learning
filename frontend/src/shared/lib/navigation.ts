import type { ElementType } from 'react';
import {
  Compass,
  Clock,
  Type,
  Sparkles,
  FlaskConical,
  Layers,
  BookOpen,
  GitMerge,
  Zap,
  Repeat,
  FileText,
  Puzzle,
  BookMarked,
  MessageSquare,
  Library,
} from 'lucide-react';
import { JLPTLevel } from '@/types';

export type AppTabId =
  | 'dashboard'
  | 'srs'
  | 'kana'
  | 'kanjipositions'
  | 'kanjilab'
  | 'kanji'
  | 'vocab'
  | 'particles'
  | 'verbs'
  | 'conjugations'
  | 'grammar'
  | 'wordforge'
  | 'reading'
  | 'conversations'
  | 'books'
  | 'aitrainer';

export type NavGroupId = 'today' | 'script' | 'grammar' | 'immersion';

export interface NavItemConfig {
  id: AppTabId;
  group: NavGroupId;
  label: string;
  subtitle: string;
  icon: ElementType;
  getBadge?: (level: 'ALL' | JLPTLevel, dueSRSCount: number) => string | null;
}

export interface NavGroupConfig {
  id: NavGroupId;
  title: string;
  defaultTab: AppTabId;
  items: NavItemConfig[];
}

const KANJI_COUNTS: Record<'ALL' | JLPTLevel, string> = {
  ALL: '2,136+',
  N5: '80',
  N4: '170',
  N3: '370',
  N2: '415',
  N1: '1,200+',
};

const VOCAB_COUNTS: Record<'ALL' | JLPTLevel, string> = {
  ALL: '22k',
  N5: '800',
  N4: '1,500',
  N3: '3,700',
  N2: '6,000',
  N1: '10k+',
};

export const CURRICULUM_NAV_GROUPS: NavGroupConfig[] = [
  {
    id: 'today',
    title: 'Today & Review',
    defaultTab: 'dashboard',
    items: [
      {
        id: 'dashboard',
        group: 'today',
        label: 'Home',
        subtitle: 'Your daily study path',
        icon: Compass,
      },
      {
        id: 'srs',
        group: 'today',
        label: 'Practice Cards',
        subtitle: 'Spaced-repetition review',
        icon: Clock,
        getBadge: (_lvl, due) => (due > 0 ? `${due}` : null),
      },
    ],
  },
  {
    id: 'script',
    title: '1. Script & Kanji',
    defaultTab: 'kana',
    items: [
      {
        id: 'kana',
        group: 'script',
        label: 'Hiragana & Katakana',
        subtitle: 'Core Japanese sounds',
        icon: Type,
        getBadge: () => '104',
      },
      {
        id: 'kanjipositions',
        group: 'script',
        label: 'Kanji Shapes',
        subtitle: 'Where radicals sit',
        icon: Sparkles,
        getBadge: () => '7',
      },
      {
        id: 'kanjilab',
        group: 'script',
        label: 'Kanji Parts',
        subtitle: 'Build kanji from parts',
        icon: FlaskConical,
      },
      {
        id: 'kanji',
        group: 'script',
        label: 'Kanji Vault',
        subtitle: 'Characters & readings',
        icon: Layers,
        getBadge: (lvl) => KANJI_COUNTS[lvl],
      },
    ],
  },
  {
    id: 'grammar',
    title: '2. Words & Grammar',
    defaultTab: 'vocab',
    items: [
      {
        id: 'vocab',
        group: 'grammar',
        label: 'Vocabulary',
        subtitle: 'Essential words',
        icon: BookOpen,
        getBadge: (lvl) => VOCAB_COUNTS[lvl],
      },
      {
        id: 'particles',
        group: 'grammar',
        label: 'Particles',
        subtitle: 'は, が, を, に, で...',
        icon: GitMerge,
        getBadge: () => '45',
      },
      {
        id: 'verbs',
        group: 'grammar',
        label: 'Verbs',
        subtitle: 'Action words & groups',
        icon: Zap,
      },
      {
        id: 'conjugations',
        group: 'grammar',
        label: 'Conjugations',
        subtitle: 'Te-form, past, polite',
        icon: Repeat,
        getBadge: () => '18',
      },
      {
        id: 'grammar',
        group: 'grammar',
        label: 'Grammar Rules',
        subtitle: 'Structured patterns',
        icon: FileText,
      },
      {
        id: 'wordforge',
        group: 'grammar',
        label: 'Sentence Builder',
        subtitle: 'Combine words naturally',
        icon: Puzzle,
      },
    ],
  },
  {
    id: 'immersion',
    title: '3. Read & Speak',
    defaultTab: 'reading',
    items: [
      {
        id: 'reading',
        group: 'immersion',
        label: 'Stories',
        subtitle: 'Graded reading passages',
        icon: BookMarked,
      },
      {
        id: 'conversations',
        group: 'immersion',
        label: 'Conversations',
        subtitle: 'Real-life dialogues',
        icon: MessageSquare,
      },
      {
        id: 'books',
        group: 'immersion',
        label: 'Books',
        subtitle: 'Library & PDFs',
        icon: Library,
        getBadge: () => '10',
      },
      {
        id: 'aitrainer',
        group: 'immersion',
        label: 'AI Trainer',
        subtitle: 'Handwrite & check with AI',
        icon: Sparkles,
      },
    ],
  },
];

export const ALL_NAV_ITEMS: NavItemConfig[] = CURRICULUM_NAV_GROUPS.flatMap((g) => g.items);

export function getGroupForTab(tab: AppTabId): NavGroupId {
  return ALL_NAV_ITEMS.find((item) => item.id === tab)?.group ?? 'today';
}
