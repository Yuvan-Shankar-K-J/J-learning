'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { useAppStore } from '@/shared/lib/store';
import { FlashcardItem, FlashcardTopic, FlashcardDirection } from '@/types';
import { playJapaneseAudio } from '@/shared/lib/sound';
import { 
  Sparkles, 
  RotateCw, 
  Clock, 
  Volume2, 
  ArrowRight,
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  BookA,
  Zap,
  Languages,
  BookOpenCheck,
  Compass,
  Shuffle,
  MessageSquare,
  FileText,
  Eye,
  EyeOff,
  RefreshCw,
  Trophy,
  Check,
  Palette
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface TopicOption {
  id: FlashcardTopic;
  title: string;
  japanese: string;
  description: string;
  count: string;
  icon: any;
  accentColor: string;
}

const TOPIC_OPTIONS: TopicOption[] = [
  {
    id: 'vocab',
    title: 'Words',
    japanese: '語彙ハブ・22,443語',
    description: 'Practice useful Japanese words',
    count: '22,443 Words',
    icon: BookA,
    accentColor: 'from-[#f7f4f7] dark:from-white/5 to-[#f4f1f6] dark:to-white/5 border-black/10 text-[#3d3a44] dark:text-slate-200'
  },
  {
    id: 'verbs',
    title: 'Action words',
    japanese: '動詞・活用',
    description: 'Practice words like eat, go, and play',
    count: '1,705 Verbs',
    icon: Zap,
    accentColor: 'from-[#f7f4f7] dark:from-white/5 to-[#f4f1f6] dark:to-white/5 border-black/10 text-[#3d3a44] dark:text-slate-200'
  },
  {
    id: 'kanji',
    title: 'Kanji',
    japanese: '漢字・部首',
    description: 'Practice Japanese picture-words',
    count: '5,000+ Kanji',
    icon: Languages,
    accentColor: 'from-[#f7f4f7] dark:from-white/5 to-[#f4f1f6] dark:to-white/5 border-[#E8633A]/30 text-[#111111] dark:text-white'
  },
  {
    id: 'grammar',
    title: 'Grammar Points',
    japanese: '文法・構文',
    description: 'Curriculum patterns, sentence structures, nuance rules & examples',
    count: '434 Points',
    icon: BookOpenCheck,
    accentColor: 'from-[#f7f4f7] dark:from-white/5 to-[#f4f1f6] dark:to-white/5 border-black/10 text-[#3d3a44] dark:text-slate-200'
  },
  {
    id: 'particles',
    title: 'Japanese Particles',
    japanese: '助詞マスター',
    description: 'Essential case, topic, binding & final particles (は, が, を, に, で...)',
    count: '69 Particles',
    icon: Compass,
    accentColor: 'from-[#f7f4f7] dark:from-white/5 to-[#f4f1f6] dark:to-white/5 border-black/10 text-[#3d3a44] dark:text-slate-200'
  },
  {
    id: 'conjugations',
    title: 'Verb Conjugations',
    japanese: '活用・変化形',
    description: 'Te-form, Past, Potential, Passive, Causative & Volitional inflections',
    count: '34 Rules',
    icon: Shuffle,
    accentColor: 'from-[#f7f4f7] dark:from-white/5 to-[#f4f1f6] dark:to-white/5 border-black/10 text-[#3d3a44] dark:text-slate-200'
  },
  {
    id: 'conversations',
    title: 'Conversational Phrases',
    japanese: '日常会話・対話',
    description: 'Authentic dialogues, situational expressions, greetings & responses',
    count: '1,000 Dialogues',
    icon: MessageSquare,
    accentColor: 'from-[#f7f4f7] dark:from-white/5 to-[#f4f1f6] dark:to-white/5 border-black/10 text-[#3d3a44] dark:text-slate-200'
  },
  {
    id: 'reading',
    title: 'Reading Sentences',
    japanese: '短文読解',
    description: 'Long-form narrative passages (including 100% kana N5 stories)',
    count: '2,000 Passages',
    icon: FileText,
    accentColor: 'from-[#f7f4f7] dark:from-white/5 to-[#f4f1f6] dark:to-white/5 border-black/10 text-[#3d3a44] dark:text-slate-200'
  }
];


export type FlashcardColorTheme = 'auto' | 'sakura' | 'indigo' | 'matcha' | 'amber' | 'violet' | 'black';

interface ThemeConfig {
  id: FlashcardColorTheme;
  name: string;
  dotColor: string;
  cardBg: string;
  cardBorder: string;
  cardGlow: string;
  primaryText: string;
  tagBg: string;
  tagBorder: string;
  tagText: string;
  exampleBox: string;
  exampleBorder: string;
}

const THEME_CONFIGS: Record<Exclude<FlashcardColorTheme, 'auto'>, ThemeConfig> = {
  sakura: {
    id: 'sakura',
    name: 'Sakura Crimson',
    dotColor: 'bg-rose-500',
    cardBg: 'bg-white dark:bg-[#141416]',
    cardBorder: 'border-black/10 dark:border-white/15 hover:border-rose-300 dark:hover:border-rose-400/50',
    cardGlow: 'from-rose-500/5 via-pink-500/5 to-transparent',
    primaryText: 'text-[#111111] dark:text-white',
    tagBg: 'bg-rose-50 dark:bg-rose-500/15',
    tagBorder: 'border-rose-200 dark:border-rose-500/30',
    tagText: 'text-rose-600 dark:text-rose-300',
    exampleBox: 'bg-[#f7f4f7] dark:bg-white/5',
    exampleBorder: 'border-black/10 dark:border-white/15'
  },
  indigo: {
    id: 'indigo',
    name: 'Royal Indigo',
    dotColor: 'bg-indigo-500',
    cardBg: 'bg-white dark:bg-[#141416]',
    cardBorder: 'border-black/10 dark:border-white/15 hover:border-indigo-300 dark:hover:border-indigo-400/50',
    cardGlow: 'from-indigo-500/5 via-blue-500/5 to-transparent',
    primaryText: 'text-[#111111] dark:text-white',
    tagBg: 'bg-indigo-50 dark:bg-indigo-500/15',
    tagBorder: 'border-indigo-200 dark:border-black/50/30',
    tagText: 'text-indigo-600 dark:text-indigo-300',
    exampleBox: 'bg-[#f7f4f7] dark:bg-white/5',
    exampleBorder: 'border-black/10 dark:border-white/15'
  },
  matcha: {
    id: 'matcha',
    name: 'Kyoto Matcha',
    dotColor: 'bg-emerald-500',
    cardBg: 'bg-white dark:bg-[#141416]',
    cardBorder: 'border-black/10 dark:border-white/15 hover:border-emerald-300 dark:hover:border-emerald-400/50',
    cardGlow: 'from-emerald-500/5 via-teal-500/5 to-transparent',
    primaryText: 'text-[#111111] dark:text-white',
    tagBg: 'bg-emerald-50 dark:bg-emerald-500/15',
    tagBorder: 'border-emerald-200 dark:border-emerald-500/30',
    tagText: 'text-emerald-600 dark:text-emerald-300',
    exampleBox: 'bg-[#f7f4f7] dark:bg-white/5',
    exampleBorder: 'border-black/10 dark:border-white/15'
  },
  amber: {
    id: 'amber',
    name: 'Tokyo Sunset',
    dotColor: 'bg-amber-500',
    cardBg: 'bg-white dark:bg-[#141416]',
    cardBorder: 'border-black/10 dark:border-white/15 hover:border-amber-300 dark:hover:border-amber-400/50',
    cardGlow: 'from-amber-500/5 via-orange-500/5 to-transparent',
    primaryText: 'text-[#111111] dark:text-white',
    tagBg: 'bg-amber-50 dark:bg-amber-500/15',
    tagBorder: 'border-amber-200 dark:border-amber-500/30',
    tagText: 'text-amber-700 dark:text-amber-300',
    exampleBox: 'bg-[#f7f4f7] dark:bg-white/5',
    exampleBorder: 'border-black/10 dark:border-white/15'
  },
  violet: {
    id: 'violet',
    name: 'Cyber Violet',
    dotColor: 'bg-violet-500',
    cardBg: 'bg-white dark:bg-[#141416]',
    cardBorder: 'border-black/10 dark:border-white/15 hover:border-violet-300 dark:hover:border-violet-400/50',
    cardGlow: 'from-violet-500/5 via-purple-500/5 to-transparent',
    primaryText: 'text-[#111111] dark:text-white',
    tagBg: 'bg-violet-50 dark:bg-violet-500/15',
    tagBorder: 'border-violet-200 dark:border-violet-500/30',
    tagText: 'text-violet-600 dark:text-violet-300',
    exampleBox: 'bg-[#f7f4f7] dark:bg-white/5',
    exampleBorder: 'border-black/10 dark:border-white/15'
  },
  black: {
    id: 'black',
    name: 'Sumi Ink',
    dotColor: 'bg-[#E8633A] text-white',
    cardBg: 'bg-white dark:bg-[#141416]',
    cardBorder: 'border-black/15 dark:border-white/20 hover:border-[#111111] dark:hover:border-white',
    cardGlow: 'from-black/5 via-black/5 to-transparent',
    primaryText: 'text-[#111111] dark:text-white',
    tagBg: 'bg-[#f7f4f7] dark:bg-white/10',
    tagBorder: 'border-black/15 dark:border-white/20',
    tagText: 'text-[#111111] dark:text-white',
    exampleBox: 'bg-[#f7f4f7] dark:bg-white/5',
    exampleBorder: 'border-black/10 dark:border-white/15'
  }
};

const TOPIC_AUTO_THEME: Record<FlashcardTopic, Exclude<FlashcardColorTheme, 'auto'>> = {
  vocab: 'indigo',
  verbs: 'amber',
  kanji: 'sakura',
  grammar: 'matcha',
  particles: 'violet',
  conjugations: 'indigo',
  conversations: 'sakura',
  reading: 'matcha'
};

export default function SRSDrill() {
  const { srsDeck, recordReview, showRomaji, recordActivity, setActiveTab, setSelectedKanjiForModal, selectedLevel } = useAppStore();

  // Mode: 'wizard' (Deck Builder) | 'study' (Active Flashcards) | 'summary' (Results)
  const [viewState, setViewState] = useState<'wizard' | 'study' | 'summary'>('wizard');

  // Step 1: Topic selection
  const [selectedTopic, setSelectedTopic] = useState<FlashcardTopic>('vocab');
  const [vocabSubType, setVocabSubType] = useState<'all' | 'nouns' | 'verbs' | 'adjectives' | 'expressions'>('all');

  // Step 3: Normal filters & study options
  const [cardCount, setCardCount] = useState<number>(20);
  const [direction, setDirection] = useState<FlashcardDirection>('recognition');
  const [isShuffle, setIsShuffle] = useState<boolean>(true);
  const [autoPlayAudio, setAutoPlayAudio] = useState<boolean>(true);
  const [localShowRomaji, setLocalShowRomaji] = useState<boolean>(showRomaji);
  const [colorTheme, setColorTheme] = useState<FlashcardColorTheme>('auto');

  // Active Session State
  const [cards, setCards] = useState<FlashcardItem[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [ratings, setRatings] = useState<Record<string, 1 | 2 | 3 | 4>>({});

  // Personal SRS Due Queue
  const dueItems = useMemo(() => {
    const cutoff = Date.now() + 60000;
    return Object.values(srsDeck || {}).filter(item => item && item.nextReviewDate <= cutoff);
  }, [srsDeck]);

  const activeCard: FlashcardItem | undefined = cards[currentIndex];

  const activeThemeKey: Exclude<FlashcardColorTheme, 'auto'> = colorTheme === 'auto' 
    ? (activeCard ? TOPIC_AUTO_THEME[activeCard.topic] || 'sakura' : 'sakura') 
    : colorTheme;
  const activeTheme = THEME_CONFIGS[activeThemeKey];

  useEffect(() => {
    recordActivity({
      tab: 'srs',
      itemTitle: 'Flashcard Studio & Custom Deck Session',
    });
  }, [recordActivity]);

  // Generate Deck Handler
  const handleGenerateDeck = async () => {
    setIsLoading(true);
    try {
      const params = new URLSearchParams();
      params.set('topic', selectedTopic);
      if (selectedTopic === 'vocab' && vocabSubType !== 'all') {
        params.set('subType', vocabSubType);
      }
      params.set('level', selectedLevel);
      params.set('limit', String(cardCount));
      params.set('shuffle', isShuffle ? 'true' : 'false');
      params.set('direction', direction);

      const res = await fetch(`/api/flashcards?${params.toString()}`);
      if (res.ok) {
        const data = await res.json();
        const fetchedCards: FlashcardItem[] = data.cards || [];
        if (fetchedCards.length > 0) {
          setCards(fetchedCards);
          setCurrentIndex(0);
          setIsFlipped(false);
          setRatings({});
          setViewState('study');
          if (autoPlayAudio && fetchedCards[0]?.front?.audioText && direction !== 'recall') {
            setTimeout(() => playJapaneseAudio(fetchedCards[0].front.audioText!), 300);
          }
        }
      }
    } catch (err) {
      console.error('Failed to generate flashcard deck', err);
    } finally {
      setIsLoading(false);
    }
  };

  // Launch Personal SRS Due Queue as Flashcards
  const handleLaunchPersonalSRS = () => {
    if (dueItems.length === 0) return;
    const srsAsFlashcards: FlashcardItem[] = dueItems.map((item, idx) => ({
      id: item.id || `srs_${idx}`,
      topic: 'vocab',
      level: 'ALL',
      front: {
        primary: item.target,
        reading: item.romaji,
        romaji: item.romaji,
        subtext: `SRS Due Item • ${item.type.toUpperCase()}`,
        audioText: item.target
      },
      back: {
        primaryMeaning: item.meaning,
        reading: item.target,
        romaji: item.romaji,
        partOfSpeech: item.type,
        notes: `Current interval: ${item.interval} days • Repetition: ${item.repetition}`
      }
    }));

    setCards(srsAsFlashcards);
    setCurrentIndex(0);
    setIsFlipped(false);
    setRatings({});
    setViewState('study');
    if (autoPlayAudio && srsAsFlashcards[0]?.front?.audioText) {
      setTimeout(() => playJapaneseAudio(srsAsFlashcards[0].front.audioText!), 300);
    }
  };

  // Flip Card Handler
  const handleFlip = useCallback(() => {
    setIsFlipped(prev => {
      const next = !prev;
      if (next && activeCard) {
        const textToSpeak = activeCard.front.audioText || activeCard.back.reading;
        if (autoPlayAudio && textToSpeak) {
          playJapaneseAudio(textToSpeak);
        }
      }
      return next;
    });
  }, [activeCard, autoPlayAudio]);

  // Rate Card Handler (SM-2 SRS Rating)
  const handleRate = useCallback((grade: 1 | 2 | 3 | 4) => {
    if (!activeCard) return;

    // Record review in store for streak and SRS progress
    recordReview(
      activeCard.id,
      'vocab',
      activeCard.front.primary,
      activeCard.back.primaryMeaning,
      activeCard.back.romaji,
      grade
    );

    setRatings(prev => ({ ...prev, [activeCard.id]: grade }));
    setIsFlipped(false);

    if (currentIndex + 1 < cards.length) {
      const nextIdx = currentIndex + 1;
      setCurrentIndex(nextIdx);
      if (autoPlayAudio && cards[nextIdx]?.front?.audioText && direction !== 'recall') {
        setTimeout(() => playJapaneseAudio(cards[nextIdx].front.audioText!), 250);
      }
    } else {
      setViewState('summary');
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 }
      });
    }
  }, [activeCard, cards, currentIndex, direction, autoPlayAudio, recordReview]);

  // Navigate to Previous Card
  const handlePrevCard = useCallback(() => {
    if (currentIndex > 0) {
      const prevIdx = currentIndex - 1;
      setCurrentIndex(prevIdx);
      setIsFlipped(false);
      if (autoPlayAudio && cards[prevIdx]?.front?.audioText && direction !== 'recall') {
        setTimeout(() => playJapaneseAudio(cards[prevIdx].front.audioText!), 250);
      }
    }
  }, [currentIndex, cards, autoPlayAudio, direction]);

  // Navigate to Next Card
  const handleNextCard = useCallback(() => {
    if (currentIndex + 1 < cards.length) {
      const nextIdx = currentIndex + 1;
      setCurrentIndex(nextIdx);
      setIsFlipped(false);
      if (autoPlayAudio && cards[nextIdx]?.front?.audioText && direction !== 'recall') {
        setTimeout(() => playJapaneseAudio(cards[nextIdx].front.audioText!), 250);
      }
    } else {
      setViewState('summary');
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 }
      });
    }
  }, [currentIndex, cards, autoPlayAudio, direction]);

  // Keyboard Shortcuts (Space to flip, 1-4 to rate, Left/Right arrows to change cards, R to replay audio, Esc to exit)
  useEffect(() => {
    if (viewState !== 'study') return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;

      if (e.code === 'Space' || e.key === 'Enter') {
        e.preventDefault();
        handleFlip();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handlePrevCard();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleNextCard();
      } else if (e.key === 'Escape') {
        setViewState('wizard');
      } else if (e.key === 'r' || e.key === 'R') {
        if (activeCard?.front?.audioText) {
          playJapaneseAudio(activeCard.front.audioText);
        }
      } else if (isFlipped) {
        if (e.key === '1') handleRate(1);
        else if (e.key === '2') handleRate(2);
        else if (e.key === '3') handleRate(3);
        else if (e.key === '4') handleRate(4);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [viewState, isFlipped, handleFlip, handleRate, handlePrevCard, handleNextCard, activeCard]);

  // Missed cards in session
  const missedCards = useMemo(() => {
    return cards.filter(c => ratings[c.id] === 1 || ratings[c.id] === 2);
  }, [cards, ratings]);

  const handleDrillMissedOnly = () => {
    if (missedCards.length === 0) return;
    setCards(missedCards);
    setCurrentIndex(0);
    setIsFlipped(false);
    setRatings({});
    setViewState('study');
  };

  const handleRestartSameDeck = () => {
    setCurrentIndex(0);
    setIsFlipped(false);
    setRatings({});
    setViewState('study');
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">

      {/* ========================================================================= */}
      {/* SCENARIO 1: DECK CREATOR & FILTER WIZARD                                  */}
      {/* ========================================================================= */}
      {viewState === 'wizard' && (
        <div className="space-y-5 animate-in fade-in duration-300">
          {/* Clean Header Card */}
          <div className="rounded-[26px] bg-white dark:bg-[#141416] p-6 shadow-xs border border-black/5 dark:border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f7f4f7] dark:bg-white/10 px-3 py-1 text-[11px] font-bold text-[#55505c] dark:text-slate-300 border border-black/5 dark:border-white/10">
                  <Sparkles className="h-3 w-3 text-[#111111] dark:text-white" />
                  <span>Practice Cards</span>
                </span>
                <span className="rounded-full bg-[#e3e0fc]/70 dark:bg-white/10 px-2.5 py-1 text-[11px] font-bold text-[#111111] dark:text-white">
                  JLPT {selectedLevel === 'ALL' ? 'All Levels' : selectedLevel}
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#111111] dark:text-white">
                Pick what you want to practice
              </h1>
              <p className="text-xs sm:text-sm text-[#6a6670] dark:text-slate-300">
                Choose a topic and start a focused flashcard session.
              </p>
            </div>

            {dueItems.length > 0 && (
              <button
                onClick={handleLaunchPersonalSRS}
                className="group flex items-center justify-between gap-4 rounded-2xl bg-[#efeafd] lg:bg-[#fce1ea] dark:bg-white/10 px-5 py-3.5 text-left border border-[#6d5dfc]/25 lg:border-black/5 dark:border-white/15 hover:opacity-95 transition-opacity shrink-0"
              >
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#55505c] dark:text-slate-300 flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    Due Today
                  </p>
                  <p className="text-base font-black text-[#111111] dark:text-white">
                    {dueItems.length} Cards Ready
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#E8633A] text-white px-3.5 py-1.5 text-xs font-bold">
                  Review
                  <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </button>
            )}
          </div>

          {/* STEP 1: TOPIC */}
          <div className="rounded-[26px] border border-black/5 dark:border-white/10 bg-white dark:bg-[#141416] p-5 sm:p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#E8633A] text-white dark:bg-white dark:text-[#111111] text-xs font-black">
                  1
                </span>
                <h2 className="text-sm font-bold text-[#111111] dark:text-white">
                  Choose a Topic
                </h2>
              </div>
              <span className="rounded-full bg-[#f7f4f7] dark:bg-white/10 px-3 py-1 text-xs font-bold text-[#111111] dark:text-white">
                {TOPIC_OPTIONS.find(t => t.id === selectedTopic)?.title}
              </span>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              {TOPIC_OPTIONS.map((t) => {
                const IconComponent = t.icon;
                const isSelected = selectedTopic === t.id;
                return (
                  <button
                    key={t.id}
                    onClick={() => setSelectedTopic(t.id)}
                    className={`rounded-2xl border p-4 text-left transition-all flex flex-col justify-between gap-3 cursor-pointer ${
                      isSelected
                        ? 'border-[#6d5dfc] bg-[#efeafd] lg:border-[#111111] lg:bg-[#fce1ea]/55 dark:border-white dark:bg-white/10 shadow-xs'
                        : 'border-black/5 dark:border-white/10 bg-[#faf8fa] dark:bg-[#1a1a1d] hover:border-black/20 dark:hover:border-white/30'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white dark:bg-[#141416] text-[#111111] dark:text-white border border-black/5 dark:border-white/10">
                        <IconComponent className="h-4 w-4" />
                      </div>
                      {isSelected && (
                        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#E8633A] text-white dark:bg-white dark:text-[#111111]">
                          <Check className="h-3 w-3 stroke-[3]" />
                        </span>
                      )}
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-[#111111] dark:text-white">
                        {t.title}
                      </h3>
                      <p className="text-[11px] text-[#6a6670] dark:text-slate-400 line-clamp-1 mt-0.5">
                        {t.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {selectedTopic === 'vocab' && (
              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-black/5 dark:border-white/10">
                <div className="flex flex-nowrap overflow-x-auto scrollbar-none lg:flex-wrap items-center gap-1.5 w-full lg:w-auto pb-0.5 lg:pb-0">
                  {[
                    { id: 'all', label: 'All Words' },
                    { id: 'nouns', label: 'Nouns' },
                    { id: 'verbs', label: 'Verbs' },
                    { id: 'adjectives', label: 'Adjectives' },
                    { id: 'expressions', label: 'Expressions' },
                  ].map((st) => (
                    <button
                      key={st.id}
                      onClick={() => setVocabSubType(st.id as any)}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-all cursor-pointer ${
                        vocabSubType === st.id
                          ? 'bg-[#E8633A] text-white dark:bg-white dark:text-[#111111]'
                          : 'bg-[#f7f4f7] dark:bg-white/10 text-[#6a6670] dark:text-slate-300 hover:text-[#111111] dark:hover:text-white'
                      }`}
                    >
                      {st.label}
                    </button>
                  ))}
                </div>
                <button
                  onClick={() => setActiveTab('vocab')}
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#6a6670] hover:text-[#111111] dark:hover:text-white cursor-pointer"
                >
                  <span>Browse all words</span>
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
          </div>

          {/* STEP 2: STUDY OPTIONS */}
          <div className="rounded-[26px] border border-black/5 dark:border-white/10 bg-white dark:bg-[#141416] p-5 sm:p-6 shadow-xs space-y-5">
            <div className="flex items-center gap-2.5">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#E8633A] text-white dark:bg-white dark:text-[#111111] text-xs font-black">
                2
              </span>
              <h2 className="text-sm font-bold text-[#111111] dark:text-white">
                Study Options
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Card Count */}
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold uppercase tracking-wider text-[#6a6670] dark:text-slate-400">
                  Deck Size
                </label>
                <div className="grid grid-cols-4 gap-1.5 rounded-2xl bg-[#f7f4f7] dark:bg-white/5 p-1 border border-black/5 dark:border-white/10">
                  {[10, 20, 30, 50].map((count) => (
                    <button
                      key={count}
                      onClick={() => setCardCount(count)}
                      className={`py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                        cardCount === count
                          ? 'bg-[#E8633A] text-white dark:bg-white dark:text-[#111111] shadow-xs'
                          : 'text-[#6a6670] dark:text-slate-300 hover:text-[#111111] dark:hover:text-white'
                      }`}
                    >
                      {count}
                    </button>
                  ))}
                </div>
              </div>

              {/* Prompt Mode */}
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold uppercase tracking-wider text-[#6a6670] dark:text-slate-400">
                  Prompt Mode
                </label>
                <div className="grid grid-cols-3 gap-1.5 rounded-2xl bg-[#f7f4f7] dark:bg-white/5 p-1 border border-black/5 dark:border-white/10">
                  {[
                    { id: 'recognition', label: '日 → Eng' },
                    { id: 'recall', label: 'Eng → 日' },
                    { id: 'audio', label: 'Audio' },
                  ].map((mode) => (
                    <button
                      key={mode.id}
                      onClick={() => setDirection(mode.id as FlashcardDirection)}
                      className={`py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                        direction === mode.id
                          ? 'bg-[#E8633A] text-white dark:bg-white dark:text-[#111111] shadow-xs'
                          : 'text-[#6a6670] dark:text-slate-300 hover:text-[#111111] dark:hover:text-white'
                      }`}
                    >
                      {mode.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Shuffle Toggle */}
              <div className="flex items-center justify-between rounded-2xl border border-black/5 dark:border-white/10 bg-[#faf8fa] dark:bg-[#1a1a1d] px-4 py-3">
                <span className="text-xs font-bold text-[#111111] dark:text-white">
                  Shuffle cards
                </span>
                <button
                  onClick={() => setIsShuffle(!isShuffle)}
                  className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors ${
                    isShuffle ? 'bg-[#E8633A] text-white' : 'bg-slate-300 dark:bg-slate-700'
                  }`}
                >
                  <span
                    className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white dark:bg-[#141416] shadow-xs transition ${
                      isShuffle ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>

              {/* Audio Auto-Play Toggle */}
              <div className="flex items-center justify-between rounded-2xl border border-black/5 dark:border-white/10 bg-[#faf8fa] dark:bg-[#1a1a1d] px-4 py-3">
                <span className="text-xs font-bold text-[#111111] dark:text-white">
                  Auto-play audio
                </span>
                <button
                  onClick={() => setAutoPlayAudio(!autoPlayAudio)}
                  className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors ${
                    autoPlayAudio ? 'bg-[#E8633A] text-white' : 'bg-slate-300 dark:bg-slate-700'
                  }`}
                >
                  <span
                    className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white dark:bg-[#141416] shadow-xs transition ${
                      autoPlayAudio ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>
            </div>

            {/* Card Accent Color */}
            <div className="space-y-2 pt-2 border-t border-black/5 dark:border-white/10">
              <label className="text-[11px] font-bold uppercase tracking-wider text-[#6a6670] dark:text-slate-400 flex items-center gap-1.5">
                <Palette className="h-3.5 w-3.5" />
                <span>Card Accent Color</span>
              </label>
              <div className="flex flex-nowrap overflow-x-auto scrollbar-none lg:flex-wrap gap-2 pb-0.5 lg:pb-0">
                <button
                  onClick={() => setColorTheme('auto')}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-bold border transition-all cursor-pointer ${
                    colorTheme === 'auto'
                      ? 'border-[#E8633A] bg-[#E8633A] text-white dark:bg-white dark:text-[#111111]'
                      : 'border-black/10 dark:border-white/15 bg-white dark:bg-[#1a1a1d] text-[#6a6670] dark:text-slate-300 hover:text-[#111111]'
                  }`}
                >
                  Auto
                </button>
                {(['sakura', 'indigo', 'matcha', 'amber', 'violet', 'black'] as const).map((tk) => {
                  const cfg = THEME_CONFIGS[tk];
                  const isSelected = colorTheme === tk;
                  return (
                    <button
                      key={tk}
                      onClick={() => setColorTheme(tk)}
                      className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-bold border transition-all cursor-pointer ${
                        isSelected
                          ? 'border-[#E8633A] bg-[#f7f4f7] dark:bg-white/15 text-[#111111] dark:text-white ring-1 ring-[#111111]/20 dark:ring-white/30'
                          : 'border-black/10 dark:border-white/15 bg-white dark:bg-[#1a1a1d] text-[#6a6670] dark:text-slate-300 hover:text-[#111111]'
                      }`}
                    >
                      <span className={`h-3 w-3 rounded-full ${cfg.dotColor}`} />
                      <span>{cfg.name.split(' ')[0]}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Launch Bar */}
            <div className="pt-4 border-t border-black/5 dark:border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
              <p className="text-xs text-[#6a6670] dark:text-slate-300">
                <strong className="text-[#111111] dark:text-white">{TOPIC_OPTIONS.find(t => t.id === selectedTopic)?.title}</strong> · {selectedLevel} · {cardCount} Cards
              </p>

              <button
                onClick={handleGenerateDeck}
                disabled={isLoading}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-[#E8633A] text-white text-xs font-bold shadow-sm hover:opacity-90 transition-opacity disabled:opacity-50 cursor-pointer"
              >
                {isLoading ? (
                  <>
                    <RefreshCw className="h-4 w-4 animate-spin" />
                    <span>Building Deck...</span>
                  </>
                ) : (
                  <>
                    <span>Start Practice ({cardCount} Cards)</span>
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* SCENARIO 2: ACTIVE FLASHCARD STUDY SESSION                                */}
      {/* ========================================================================= */}
      {viewState === 'study' && activeCard && (
        <div className="space-y-6 animate-in zoom-in-95 duration-200">
          
          {/* Top Session Control Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 rounded-2xl border border-black/5 dark:border-white/10 bg-white dark:bg-[#141416] p-4 shadow-xs transition-colors">
            
            <div className="flex items-center space-x-3">
              <button
                onClick={() => setViewState('wizard')}
                className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl border border-black/5 dark:border-white/15 bg-[#f7f4f7] dark:bg-white/10 text-xs font-bold text-[#111111] dark:text-slate-200 hover:bg-[#efeaf0] dark:hover:bg-white/10 dark:hover:bg-white/10 transition-colors cursor-pointer"
                title="Change Topic or Filters"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Change Deck</span>
              </button>

              <div className="flex items-center space-x-2">
                <span className="rounded-lg bg-[#E8633A] text-white dark:bg-white dark:text-[#111111] font-black text-xs px-2.5 py-1">
                  {activeCard.level}
                </span>
                <span className="text-xs font-bold text-[#111111] dark:text-slate-200 uppercase tracking-wider">
                  {TOPIC_OPTIONS.find(t => t.id === activeCard.topic)?.title || activeCard.topic}
                </span>
              </div>
            </div>

            {/* Quick Visibility & Audio Toggles */}
            <div className="flex items-center space-x-2 justify-end">
              <button
                onClick={() => setLocalShowRomaji(!localShowRomaji)}
                className={`px-2.5 py-1.5 rounded-lg border text-xs font-bold transition-colors flex items-center space-x-1 ${
                  localShowRomaji 
                    ? 'border-black/10 bg-[#f7f4f7] dark:bg-white/10 text-[#3d3a44] dark:text-slate-200' 
                    : 'border-black/5 dark:border-white/15 bg-white dark:bg-[#222226] text-slate-500'
                }`}
                title="Toggle Romaji Visibility"
              >
                {localShowRomaji ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
                <span className="hidden sm:inline">Romaji</span>
              </button>

              {/* Theme Color Palette Selector */}
              <div className="flex items-center space-x-1.5 px-2.5 py-1.5 rounded-xl border border-black/5 dark:border-white/10 bg-white/90 dark:bg-[#141416] backdrop-blur-sm" title="Choose Card Color Palette">
                <Palette className="h-3.5 w-3.5 text-slate-400 mr-0.5" />
                {(['sakura', 'indigo', 'matcha', 'amber', 'violet'] as const).map((themeKey) => {
                  const cfg = THEME_CONFIGS[themeKey];
                  const isCurrent = activeThemeKey === themeKey;
                  return (
                    <button
                      key={themeKey}
                      onClick={() => setColorTheme(themeKey)}
                      className={`h-3.5 w-3.5 rounded-full ${cfg.dotColor} transition-all cursor-pointer ${
                        isCurrent ? 'ring-2 ring-offset-1 ring-slate-800 dark:ring-white scale-125' : 'opacity-60 hover:opacity-100 hover:scale-110'
                      }`}
                      title={cfg.name}
                    />
                  );
                })}
              </div>

              {activeCard.front.audioText && (
                <button
                  onClick={() => playJapaneseAudio(activeCard.front.audioText!)}
                  className="px-2.5 py-1.5 rounded-lg border border-black/5 dark:border-white/15 bg-white dark:bg-[#222226] text-[#111111] dark:text-slate-200 text-xs font-bold hover:bg-[#f7f4f7] hover:text-[#111111] transition-colors flex items-center space-x-1"
                  title="Replay Audio (Press R)"
                >
                  <Volume2 className="h-3.5 w-3.5 text-[#111111] dark:text-white" />
                  <span className="hidden sm:inline">Audio [R]</span>
                </button>
              )}

              {/* Card Counter & Prev/Next Quick Navigation */}
              <div className="flex items-center space-x-1 pl-2 border-l border-black/5 dark:border-white/10">
                <button
                  onClick={handlePrevCard}
                  disabled={currentIndex === 0}
                  className="p-1.5 rounded-lg border border-black/5 dark:border-white/15 bg-[#f7f4f7] dark:bg-white/10 text-[#111111] dark:text-slate-200 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-[#efeaf0] dark:hover:bg-white/10 dark:hover:bg-white/10 transition-colors cursor-pointer"
                  title="Previous Card (Left Arrow ←)"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <span className="text-xs font-extrabold text-[#111111] dark:text-slate-200 px-1.5 min-w-[54px] text-center">
                  {currentIndex + 1} / {cards.length}
                </span>
                <button
                  onClick={handleNextCard}
                  className="p-1.5 rounded-lg border border-black/5 dark:border-white/15 bg-[#f7f4f7] dark:bg-white/10 text-[#111111] dark:text-slate-200 hover:bg-[#efeaf0] dark:hover:bg-white/10 dark:hover:bg-white/10 transition-colors cursor-pointer"
                  title={currentIndex === cards.length - 1 ? 'Finish Session' : 'Next Card (Right Arrow →)'}
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="w-full bg-[#f7f4f7] dark:bg-white/10 h-2 rounded-full overflow-hidden">
            <div 
              className="bg-[#E8633A] text-white h-full transition-all duration-300 ease-out"
              style={{ width: `${((currentIndex + 1) / cards.length) * 100}%` }}
            />
          </div>

          {/* Card Container with Flanking Desktop Prev/Next Buttons */}
          <div className="relative flex items-center gap-2 sm:gap-4">
            <button
              onClick={handlePrevCard}
              disabled={currentIndex === 0}
              className="hidden md:flex h-12 w-12 rounded-2xl border border-black/5 dark:border-white/10 bg-white/90 dark:bg-[#141416] items-center justify-center text-[#111111] dark:text-slate-200 shadow-sm hover:scale-105 hover:bg-[#efeaf0] dark:hover:bg-white/10 dark:hover:bg-white/10 disabled:opacity-20 disabled:hover:scale-100 disabled:cursor-not-allowed transition-all shrink-0 cursor-pointer"
              title="Previous Card (←)"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            {/* 3D Interactive Flashcard with Dynamic Ambient Glow */}
            <div className="flex-1 relative group">
              {/* Outer Ambient Glow */}
              <div className={`absolute -inset-1 rounded-[32px] bg-gradient-to-r ${activeTheme.cardGlow} blur-xl opacity-60 group-hover:opacity-100 transition duration-500`} />

              <div 
                onClick={handleFlip}
                className={`relative cursor-pointer min-h-[400px] rounded-3xl border ${activeTheme.cardBorder} ${activeTheme.cardBg} p-8 sm:p-10 flex flex-col items-center justify-center text-center shadow-xl dark:shadow-2xl transition-all duration-300 hover:scale-[1.008] select-none backdrop-blur-md`}
              >
                {/* Top Tag Badges */}
                <div className="absolute top-5 left-6 flex items-center space-x-2">
                  <span className={`text-[10px] font-black uppercase tracking-wider rounded-lg px-2.5 py-1 border ${activeTheme.tagBg} ${activeTheme.tagBorder} ${activeTheme.tagText}`}>
                    {activeCard.front.subtext || activeCard.topic}
                  </span>
                </div>

                <span className="absolute top-5 right-6 text-xs text-[#6a6670] dark:text-slate-300 flex items-center space-x-1 transition-colors">
                  <RotateCw className="h-3.5 w-3.5" />
                  <span>{!isFlipped ? 'Click to reveal meaning' : 'Click to flip back'}</span>
                </span>

                {/* FRONT FACE (When not flipped) */}
                {!isFlipped ? (
                  <div className="space-y-4 my-auto w-full animate-in fade-in duration-200">
                    <div 
                      translate="no" 
                      className={`notranslate font-jp font-black ${activeTheme.primaryText} tracking-wider px-4 transition-transform group-hover:scale-105 ${
                        activeCard.front.primary.length > 25 
                          ? 'text-xl sm:text-2xl leading-relaxed text-left' 
                          : activeCard.front.primary.length > 10
                            ? 'text-3xl sm:text-4xl'
                            : 'text-5xl sm:text-7xl'
                      }`}
                    >
                      {activeCard.front.primary}
                    </div>

                {/* Sub-prompt / Reading (if recognition mode) */}
                {activeCard.front.reading && activeCard.front.reading !== activeCard.front.primary && (
                  <p className="text-sm font-bold text-[#111111] dark:text-slate-200">
                    {activeCard.front.reading}
                  </p>
                )}

                {localShowRomaji && activeCard.front.romaji && (
                  <p className={`text-xs font-mono font-bold ${activeTheme.tagText}`}>
                    /{activeCard.front.romaji}/
                  </p>
                )}

                <p className="text-xs text-[#111111] dark:text-slate-200 pt-4">
                  Tap card or press <kbd className="rounded bg-[#f7f4f7] dark:bg-white/10 px-2 py-0.5 text-[10px] font-mono font-bold text-[#111111] dark:text-slate-200 border border-black/5 dark:border-white/15">Space</kbd> to reveal meaning &amp; answer
                </p>
              </div>
            ) : (
              /* BACK FACE (When flipped) */
              <div className="space-y-5 my-auto w-full animate-in zoom-in-95 duration-200 text-left sm:text-center max-w-2xl">
                
                {/* Primary Meaning */}
                <div className="space-y-1">
                  <span className={`text-[10px] font-black uppercase tracking-wider block ${activeTheme.tagText}`}>
                    Meaning
                  </span>
                  <div className="text-2xl sm:text-3xl font-black text-[#111111] dark:text-white leading-tight">
                    {activeCard.back.primaryMeaning}
                  </div>
                  {activeCard.back.secondaryMeanings && activeCard.back.secondaryMeanings.length > 0 && (
                    <p className={`text-xs font-semibold ${activeTheme.tagText}`}>
                      Also: {activeCard.back.secondaryMeanings.join(', ')}
                    </p>
                  )}
                </div>

                {/* Reading & Romaji */}
                <div className="flex flex-wrap items-center justify-center gap-2 pt-2 border-t border-slate-200/80 dark:border-white/10">
                  <span translate="no" className="notranslate font-jp text-lg font-bold text-[#111111] dark:text-slate-200">
                    {activeCard.back.reading}
                  </span>
                  {localShowRomaji && activeCard.back.romaji && (
                    <span className={`text-xs font-mono font-bold ${activeTheme.tagText}`}>
                      /{activeCard.back.romaji}/
                    </span>
                  )}
                  {activeCard.back.partOfSpeech && (
                    <span className="text-[11px] rounded-md bg-[#f7f4f7] dark:bg-white/10 px-2 py-0.5 text-[#111111] dark:text-slate-200 font-semibold">
                      {activeCard.back.partOfSpeech}
                    </span>
                  )}
                </div>

                {/* Example Sentence (if available) */}
                {activeCard.back.exampleJapanese && (
                  <div className={`p-4 rounded-2xl ${activeTheme.exampleBox} border ${activeTheme.exampleBorder} space-y-1.5 text-left shadow-xs backdrop-blur-sm`}>
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-black uppercase text-slate-500 tracking-wider">
                        Contextual Example
                      </span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          playJapaneseAudio(activeCard.back.exampleJapanese!);
                        }}
                        className="text-xs text-[#111111] dark:text-white hover:text-[#111111] flex items-center space-x-1"
                      >
                        <Volume2 className="h-3 w-3" />
                        <span>Play</span>
                      </button>
                    </div>
                    <p translate="no" className="notranslate font-jp text-sm font-bold text-[#111111] dark:text-white">
                      {activeCard.back.exampleJapanese}
                    </p>
                    {localShowRomaji && activeCard.back.exampleRomaji && (
                      <p className="text-xs text-[#3d3a44] dark:text-slate-200 font-mono">
                        {activeCard.back.exampleRomaji}
                      </p>
                    )}
                    {activeCard.back.exampleEnglish && (
                      <p className="text-xs text-[#111111] dark:text-slate-200 font-medium">
                        {activeCard.back.exampleEnglish}
                      </p>
                    )}
                  </div>
                )}

                {/* Extra Notes / Nuance */}
                {activeCard.back.notes && (
                  <p className="text-xs text-[#111111] dark:text-slate-200 italic">
                    💡 {typeof activeCard.back.notes === 'string' 
                          ? activeCard.back.notes 
                          : ((activeCard.back.notes as any)?.visualMnemonic || (activeCard.back.notes as any)?.originStory || '')}
                  </p>
                )}

                {/* Quick Kanji Details Button if Kanji is present */}
                {(() => {
                  const kanjiMatch = (activeCard.front.primary + ' ' + (activeCard.front.audioText || '')).match(/[\u4e00-\u9faf]/);
                  const targetKanji = kanjiMatch ? kanjiMatch[0] : null;
                  if (!targetKanji) return null;
                  return (
                    <div className="pt-2 flex justify-center">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedKanjiForModal(targetKanji);
                        }}
                        className="px-3.5 py-2 rounded-xl border border-black/15 dark:border-white/20 bg-[#f7f4f7] dark:bg-white/10 text-[#111111] dark:text-white text-xs font-bold hover:bg-[#efeaf0] dark:hover:bg-white/10 dark:hover:bg-rose-900/40 transition-colors flex items-center space-x-1.5 shadow-2xs cursor-pointer"
                        title={`View ${targetKanji} puzzle breakdown and origin story`}
                      >
                        <Sparkles className="w-3.5 h-3.5 text-[#111111] dark:text-white" />
                        <span>View Kanji Story &amp; Puzzle ({targetKanji})</span>
                      </button>
                    </div>
                  );
                })()}

              </div>
            )}
            </div>
            </div>

            <button
              onClick={handleNextCard}
              className="hidden md:flex h-12 w-12 rounded-2xl border border-black/5 dark:border-white/10 bg-white/90 dark:bg-[#141416] items-center justify-center text-[#111111] dark:text-slate-200 shadow-sm hover:scale-105 hover:bg-[#efeaf0] dark:hover:bg-white/10 transition-all shrink-0 cursor-pointer"
              title={currentIndex === cards.length - 1 ? 'Finish Session' : 'Next Card (→)'}
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </div>

        </div>
      )}

      {/* ========================================================================= */}
      {/* SCENARIO 3: SESSION COMPLETED & REVIEW SUMMARY                            */}
      {/* ========================================================================= */}
      {viewState === 'summary' && (
        <div className="rounded-3xl border border-black/5 dark:border-white/10 bg-white dark:bg-[#141416] p-8 sm:p-12 space-y-8 text-center shadow-md animate-in zoom-in-95 duration-200">
          
          <div className="inline-flex p-4 rounded-full bg-[#f7f4f7] dark:bg-white/10 border border-black/10 dark:border-white/15 text-[#3d3a44] dark:text-slate-200 shadow-sm">
            <Trophy className="h-12 w-12" />
          </div>

          <div className="space-y-2">
            <h2 className="text-3xl font-black text-[#111111] dark:text-white">
                  You finished your cards!
            </h2>
            <p className="text-xs sm:text-sm text-[#111111] dark:text-slate-200 max-w-md mx-auto">
              You reviewed <strong className="text-[#111111] dark:text-white">{cards.length} cards</strong> in <strong className="text-[#111111] dark:text-white">{TOPIC_OPTIONS.find(t => t.id === selectedTopic)?.title}</strong> ({selectedLevel}).
            </p>
          </div>

          {/* Score & Breakdown Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-lg mx-auto">
            <div className="p-3.5 rounded-2xl bg-[#f7f4f7] dark:bg-white/10 border border-black/10 dark:border-white/15">
              <span className="text-[10px] font-bold text-[#3d3a44] dark:text-slate-200 block uppercase">Easy</span>
              <span className="text-xl font-black text-[#111111] dark:text-white">
                {Object.values(ratings).filter(r => r === 4).length}
              </span>
            </div>

            <div className="p-3.5 rounded-2xl bg-[#f7f4f7] dark:bg-white/10 border border-black/10 dark:border-white/15">
              <span className="text-[10px] font-bold text-[#3d3a44] dark:text-slate-200 block uppercase">Good</span>
              <span className="text-xl font-black text-[#111111] dark:text-white">
                {Object.values(ratings).filter(r => r === 3).length}
              </span>
            </div>

            <div className="p-3.5 rounded-2xl bg-[#f7f4f7] dark:bg-white/10 border border-black/10 dark:border-white/15">
              <span className="text-[10px] font-bold text-[#3d3a44] dark:text-slate-200 block uppercase">Hard</span>
              <span className="text-xl font-black text-[#111111] dark:text-white">
                {Object.values(ratings).filter(r => r === 2).length}
              </span>
            </div>

            <div className="p-3.5 rounded-2xl bg-[#f7f4f7]/50 dark:bg-white/10 border border-black/10 dark:border-white/15">
              <span className="text-[10px] font-bold text-[#111111] dark:text-white block uppercase">Again</span>
              <span className="text-xl font-black text-[#111111] dark:text-white">
                {Object.values(ratings).filter(r => r === 1).length}
              </span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="pt-4 border-t border-black/5 dark:border-white/15 flex flex-col sm:flex-row items-center justify-center gap-3">
            {missedCards.length > 0 && (
              <button
                onClick={handleDrillMissedOnly}
                className="w-full sm:w-auto px-6 py-3 rounded-2xl bg-[#E8633A] hover:bg-[#D5552E] text-white text-xs font-black shadow-md shadow-xs transition-all cursor-pointer"
              >
                Drill Missed Cards ({missedCards.length})
              </button>
            )}

            <button
              onClick={handleRestartSameDeck}
              className="w-full sm:w-auto px-6 py-3 rounded-2xl border border-black/5 dark:border-white/15 bg-[#f7f4f7] dark:bg-white/10 hover:bg-[#efeaf0] dark:hover:bg-white/10 dark:hover:bg-white/10 text-[#111111] dark:text-slate-200 text-xs font-bold transition-all cursor-pointer"
            >
              Restart Same Deck
            </button>

            <button
              onClick={() => setViewState('wizard')}
              className="w-full sm:w-auto px-6 py-3 rounded-2xl bg-[#E8633A] text-white dark:bg-white dark:text-[#111111] dark:text-slate-900 text-xs font-black hover:bg-slate-800 dark:hover:bg-[#efeaf0] dark:hover:bg-white/10 dark:hover:bg-white/10 transition-all cursor-pointer"
            >
              Create New Deck (Change Topic &amp; Level)
            </button>
          </div>

        </div>
      )}

    </div>
  );
}
