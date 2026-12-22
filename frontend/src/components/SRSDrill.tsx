'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { useAppStore } from '@/shared/lib/store';
import { FlashcardItem, FlashcardTopic, FlashcardDirection, CurriculumCategory } from '@/types';
import { playJapaneseAudio } from '@/shared/lib/sound';
import { useEscapeKey } from '@/shared/hooks/useEscapeKey';
import AppSelect from '@/shared/components/AppSelect';
import LearningImage from '@/shared/components/LearningImage';
import VOCAB_CATEGORIES from '@/lib/data/vocab-categories.json';
import VERB_CATEGORIES from '@/lib/data/verb-categories.json';
import KANJI_CATEGORIES from '@/lib/data/kanji-categories.json';
import PARTICLE_CATEGORIES from '@/lib/data/particle-categories.json';
import CONJUGATION_CATEGORIES from '@/lib/data/conjugation-categories.json';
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
  Eye,
  EyeOff,
  RefreshCw,
  Trophy,
  Check,
  Palette,
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface TopicOption {
  id: FlashcardTopic;
  title: string;
  description: string;
  icon: React.ElementType;
}

const TOPIC_OPTIONS: TopicOption[] = [
  { id: 'vocab', title: 'Words', description: 'Everyday nouns, adjectives & expressions', icon: BookA },
  { id: 'verbs', title: 'Action words', description: 'Verbs, forms & transitivity pairs', icon: Zap },
  { id: 'kanji', title: 'Kanji', description: 'Characters, readings & meanings', icon: Languages },
  { id: 'grammar', title: 'Grammar Points', description: 'Sentence patterns & structure rules', icon: BookOpenCheck },
  { id: 'particles', title: 'Japanese Particles', description: 'は, が, を, に, で & nuance', icon: Compass },
  { id: 'conjugations', title: 'Verb Conjugations', description: 'Te-form, Past, Potential & Passive', icon: Shuffle },
];

const MULTI_COLOR_PALETTE = [
  { card: 'bg-[#FFF5F0] border-[#E8633A]/45 dark:bg-[#2A1C18] dark:border-[#E8633A]/40', badge: 'bg-[#E8633A]/15 text-[#E8633A]' },
  { card: 'bg-[#F0F7FF] border-[#3B88C3]/45 dark:bg-[#16222E] dark:border-[#3B88C3]/40', badge: 'bg-[#3B88C3]/15 text-[#3B88C3]' },
  { card: 'bg-[#ECFDF5] border-[#10B981]/45 dark:bg-[#132822] dark:border-[#10B981]/40', badge: 'bg-[#10B981]/15 text-[#059669] dark:text-[#34D399]' },
  { card: 'bg-[#FFFBEB] border-[#F59E0B]/45 dark:bg-[#2B2313] dark:border-[#F59E0B]/40', badge: 'bg-[#F59E0B]/15 text-[#D97706] dark:text-[#FBBF24]' },
  { card: 'bg-[#F5F3FF] border-[#8B5CF6]/45 dark:bg-[#221B33] dark:border-[#8B5CF6]/40', badge: 'bg-[#8B5CF6]/15 text-[#7C3AED] dark:text-[#A78BFA]' },
  { card: 'bg-[#FFF1F2] border-[#F43F5E]/45 dark:bg-[#2B171D] dark:border-[#F43F5E]/40', badge: 'bg-[#F43F5E]/15 text-[#E11D48] dark:text-[#FB7185]' },
];

const CHAPTER_MAP: Partial<Record<FlashcardTopic, CurriculumCategory[]>> = {
  vocab: VOCAB_CATEGORIES as CurriculumCategory[],
  verbs: VERB_CATEGORIES as CurriculumCategory[],
  kanji: KANJI_CATEGORIES as CurriculumCategory[],
  particles: PARTICLE_CATEGORIES as CurriculumCategory[],
  conjugations: CONJUGATION_CATEGORIES as CurriculumCategory[],
};

export default function SRSDrill() {
  const {
    srsDeck,
    recordReview,
    showRomaji,
    recordActivity,
    setActiveTab,
    setSelectedKanjiForModal,
    selectedLevel,
  } = useAppStore();

  const [viewState, setViewState] = useState<'wizard' | 'study' | 'summary'>('wizard');
  const [selectedTopic, setSelectedTopic] = useState<FlashcardTopic>('vocab');
  const [selectedChapter, setSelectedChapter] = useState<string>('ALL');
  const [vocabSubType, setVocabSubType] = useState<'all' | 'nouns' | 'verbs' | 'adjectives' | 'expressions'>('all');
  const [cardCount, setCardCount] = useState<number>(20);
  const [direction, setDirection] = useState<FlashcardDirection>('recognition');
  const [isShuffle, setIsShuffle] = useState<boolean>(true);
  const [autoPlayAudio, setAutoPlayAudio] = useState<boolean>(false);
  const [isMultiColor, setIsMultiColor] = useState<boolean>(false);
  const [localShowRomaji, setLocalShowRomaji] = useState<boolean>(showRomaji);

  const [cards, setCards] = useState<FlashcardItem[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [ratings, setRatings] = useState<Record<string, 1 | 2 | 3 | 4>>({});

  useEffect(() => {
    setSelectedChapter('ALL');
  }, [selectedTopic]);

  const chapterOptions = useMemo(() => {
    const list = CHAPTER_MAP[selectedTopic];
    if (!list || list.length === 0) return null;
    return [
      { value: 'ALL', label: `All ${list.length} Topics` },
      ...list.map((c) => ({
        value: c.id,
        label: `${String(c.number || '').padStart(2, '0')}. ${c.title}`,
      })),
    ];
  }, [selectedTopic]);

  const dueItems = useMemo(() => {
    const cutoff = Date.now() + 60000;
    return Object.values(srsDeck || {}).filter((item) => item && item.nextReviewDate <= cutoff);
  }, [srsDeck]);

  const activeCard: FlashcardItem | undefined = cards[currentIndex];

  useEffect(() => {
    recordActivity({
      tab: 'srs',
      itemTitle: 'Flashcard Studio & Custom Deck Session',
    });
  }, [recordActivity]);

  const handleGenerateDeck = async () => {
    setIsLoading(true);
    try {
      const params = new URLSearchParams();
      params.set('topic', selectedTopic);
      if (selectedTopic === 'vocab' && vocabSubType !== 'all') {
        params.set('subType', vocabSubType);
      }
      if (selectedChapter !== 'ALL') {
        params.set('chapter', selectedChapter);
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
        subtext: `SRS Due • ${item.type.toUpperCase()}`,
        audioText: item.target,
      },
      back: {
        primaryMeaning: item.meaning,
        reading: item.target,
        romaji: item.romaji,
        partOfSpeech: item.type,
        notes: `Interval: ${item.interval}d • Repetitions: ${item.repetition}`,
      },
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

  const handleFlip = useCallback(() => {
    setIsFlipped((prev) => {
      const next = !prev;
      if (next && activeCard && autoPlayAudio) {
        const textToSpeak = activeCard.front.audioText || activeCard.back.reading;
        if (textToSpeak) playJapaneseAudio(textToSpeak);
      }
      return next;
    });
  }, [activeCard, autoPlayAudio]);

  const finishSession = useCallback(() => {
    setViewState('summary');
    confetti({ particleCount: 100, spread: 75, origin: { y: 0.6 } });
  }, []);

  const handleRate = useCallback(
    (grade: 1 | 2 | 3 | 4) => {
      if (!activeCard) return;
      recordReview(
        activeCard.id,
        'vocab',
        activeCard.front.primary,
        activeCard.back.primaryMeaning,
        activeCard.back.romaji,
        grade,
      );
      setRatings((prev) => ({ ...prev, [activeCard.id]: grade }));
      setIsFlipped(false);

      if (currentIndex + 1 < cards.length) {
        const nextIdx = currentIndex + 1;
        setCurrentIndex(nextIdx);
        if (autoPlayAudio && cards[nextIdx]?.front?.audioText && direction !== 'recall') {
          setTimeout(() => playJapaneseAudio(cards[nextIdx].front.audioText!), 250);
        }
      } else {
        finishSession();
      }
    },
    [activeCard, cards, currentIndex, direction, autoPlayAudio, recordReview, finishSession],
  );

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

  const handleNextCard = useCallback(() => {
    if (currentIndex + 1 < cards.length) {
      const nextIdx = currentIndex + 1;
      setCurrentIndex(nextIdx);
      setIsFlipped(false);
      if (autoPlayAudio && cards[nextIdx]?.front?.audioText && direction !== 'recall') {
        setTimeout(() => playJapaneseAudio(cards[nextIdx].front.audioText!), 250);
      }
    } else {
      finishSession();
    }
  }, [currentIndex, cards, autoPlayAudio, direction, finishSession]);

  useEscapeKey(() => setViewState('wizard'), viewState === 'study');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (viewState !== 'study') return;
      if (e.code === 'Space' || e.key === 'Enter') {
        e.preventDefault();
        handleFlip();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handlePrevCard();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleNextCard();
      } else if (e.key === 'r' || e.key === 'R') {
        if (activeCard?.front?.audioText) playJapaneseAudio(activeCard.front.audioText);
      } else if (isFlipped) {
        if (e.key === '1') handleRate(1);
        else if (e.key === '2') handleRate(2);
        else if (e.key === '3') handleRate(3);
        else if (e.key === '4') handleRate(4);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [viewState, isFlipped, activeCard, handleFlip, handleRate, handlePrevCard, handleNextCard]);

  const missedCards = useMemo(() => cards.filter((c) => ratings[c.id] === 1 || ratings[c.id] === 2), [cards, ratings]);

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

  const selectedTopicObj = TOPIC_OPTIONS.find((t) => t.id === selectedTopic);

  return (
    <div className="space-y-6 pb-16">
      {viewState === 'wizard' && (
        <div className="space-y-5">
          {/* Header & Due Queue */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-[28px] bg-white dark:bg-[#1E1E20] border border-stone-200/80 dark:border-white/10 p-5 sm:p-6 shadow-xs">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-wider text-[#E8633A]">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Flashcard Review Studio</span>
              </div>
              <h1 className="text-xl sm:text-2xl font-extrabold text-[#181814] dark:text-white tracking-tight">
                Pick what you want to practice
              </h1>
              <p className="text-xs text-stone-500 dark:text-stone-400">
                Choose a module and specific topic to generate a focused review deck.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setIsMultiColor(!isMultiColor)}
                className={`inline-flex items-center gap-2.5 rounded-2xl border px-4 py-2.5 text-xs font-bold transition cursor-pointer ${
                  isMultiColor
                    ? 'border-[#E8633A] bg-[#E8633A]/10 text-[#E8633A]'
                    : 'border-stone-200/80 dark:border-white/10 bg-[#FBF7F2] lg:bg-[#F5F5F6] dark:bg-white/5 text-[#181814] dark:text-white'
                }`}
              >
                <Palette className="h-3.5 w-3.5 text-[#E8633A]" />
                <span>Multi-color</span>
                <span
                  className={`relative inline-flex h-5 w-9 shrink-0 rounded-full p-0.5 transition-colors ${
                    isMultiColor ? 'bg-[#E8633A]' : 'bg-stone-300 dark:bg-stone-700'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 rounded-full bg-white shadow-xs transition-transform ${
                      isMultiColor ? 'translate-x-4' : 'translate-x-0'
                    }`}
                  />
                </span>
              </button>

              {dueItems.length > 0 && (
                <button
                  type="button"
                  onClick={handleLaunchPersonalSRS}
                  className="group flex items-center justify-between gap-4 rounded-2xl bg-[#FBF7F2] dark:bg-white/5 px-5 py-3.5 text-left border border-[#E8633A]/30 hover:border-[#E8633A] transition cursor-pointer shrink-0"
                >
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#E8633A] flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      Due Today
                    </p>
                    <p className="text-base font-black text-[#181814] dark:text-white">
                      {dueItems.length} Cards Ready
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#E8633A] text-white px-4 py-1.5 text-xs font-bold">
                    Review
                    <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </button>
              )}
            </div>
          </div>

          {/* Step 1: Module & Specific Topic */}
          <div className="rounded-[28px] border border-stone-200/80 dark:border-white/10 bg-white dark:bg-[#1E1E20] p-5 sm:p-6 shadow-xs space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#E8633A] text-white text-xs font-black">
                  1
                </span>
                <h2 className="text-sm font-bold text-[#181814] dark:text-white">Choose Module &amp; Topic</h2>
              </div>

              {chapterOptions && (
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-bold text-stone-500 dark:text-stone-400">Topic:</span>
                  <AppSelect
                    value={selectedChapter}
                    onChange={setSelectedChapter}
                    options={chapterOptions}
                    ariaLabel="Select topic"
                    size="sm"
                    className="min-w-[190px]"
                  />
                </div>
              )}
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
              {TOPIC_OPTIONS.map((t) => {
                const IconComponent = t.icon;
                const isSelected = selectedTopic === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setSelectedTopic(t.id)}
                    className={`rounded-2xl border p-4 text-left transition-all flex flex-col justify-between gap-2.5 cursor-pointer ${
                      isSelected
                        ? 'border-[#E8633A] bg-[#FBF7F2] dark:bg-[#E8633A]/10 shadow-xs'
                        : 'border-stone-200/80 dark:border-white/10 bg-[#F5F5F6]/70 dark:bg-white/5 hover:border-[#E8633A]/40'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div
                        className={`flex h-9 w-9 items-center justify-center rounded-xl border ${
                          isSelected
                            ? 'bg-[#E8633A] text-white border-[#E8633A]'
                            : 'bg-white dark:bg-[#262629] text-[#181814] dark:text-white border-stone-200/80 dark:border-white/10'
                        }`}
                      >
                        <IconComponent className="h-4 w-4" />
                      </div>
                      {isSelected && (
                        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#E8633A] text-white">
                          <Check className="h-3 w-3 stroke-[3]" />
                        </span>
                      )}
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-[#181814] dark:text-white">{t.title}</h3>
                      <p className="text-[11px] text-stone-500 dark:text-stone-400 line-clamp-1 mt-0.5">
                        {t.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {selectedTopic === 'vocab' && (
              <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-stone-200/70 dark:border-white/10">
                <div className="flex flex-nowrap overflow-x-auto scrollbar-none lg:flex-wrap items-center gap-1.5">
                  {[
                    { id: 'all', label: 'All Words' },
                    { id: 'nouns', label: 'Nouns' },
                    { id: 'verbs', label: 'Verbs' },
                    { id: 'adjectives', label: 'Adjectives' },
                    { id: 'expressions', label: 'Expressions' },
                  ].map((st) => (
                    <button
                      key={st.id}
                      type="button"
                      onClick={() => setVocabSubType(st.id as any)}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-bold whitespace-nowrap transition cursor-pointer ${
                        vocabSubType === st.id
                          ? 'bg-[#E8633A] text-white'
                          : 'bg-[#F5F5F6] dark:bg-white/10 text-stone-600 dark:text-stone-300 hover:text-[#181814] dark:hover:text-white'
                      }`}
                    >
                      {st.label}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => setActiveTab('vocab')}
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#E8633A] hover:underline cursor-pointer"
                >
                  <span>Browse all words</span>
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
          </div>

          {/* Step 2: Study Options & Start */}
          <div className="rounded-[28px] border border-stone-200/80 dark:border-white/10 bg-white dark:bg-[#1E1E20] p-5 sm:p-6 shadow-xs space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#E8633A] text-white text-xs font-black">
                2
              </span>
              <h2 className="text-sm font-bold text-[#181814] dark:text-white">Session Options</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                  Deck Size
                </label>
                <div className="grid grid-cols-4 gap-1.5 rounded-2xl bg-[#F5F5F6] dark:bg-white/5 p-1 border border-stone-200/70 dark:border-white/10">
                  {[10, 20, 30, 50].map((count) => (
                    <button
                      key={count}
                      type="button"
                      onClick={() => setCardCount(count)}
                      className={`py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                        cardCount === count
                          ? 'bg-[#E8633A] text-white shadow-xs'
                          : 'text-stone-600 dark:text-stone-300 hover:text-[#181814] dark:hover:text-white'
                      }`}
                    >
                      {count}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                  Prompt Mode
                </label>
                <div className="grid grid-cols-3 gap-1.5 rounded-2xl bg-[#F5F5F6] dark:bg-white/5 p-1 border border-stone-200/70 dark:border-white/10">
                  {[
                    { id: 'recognition', label: '日 → Eng' },
                    { id: 'recall', label: 'Eng → 日' },
                    { id: 'audio', label: 'Audio' },
                  ].map((mode) => (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() => setDirection(mode.id as FlashcardDirection)}
                      className={`py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                        direction === mode.id
                          ? 'bg-[#E8633A] text-white shadow-xs'
                          : 'text-stone-600 dark:text-stone-300 hover:text-[#181814] dark:hover:text-white'
                      }`}
                    >
                      {mode.label}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsShuffle(!isShuffle)}
                className="flex items-center justify-between rounded-2xl border border-stone-200/80 dark:border-white/10 bg-[#FBF7F2] lg:bg-[#F5F5F6] dark:bg-white/5 px-4 py-3 cursor-pointer"
              >
                <span className="text-xs font-bold text-[#181814] dark:text-white">Shuffle cards</span>
                <span
                  className={`relative inline-flex h-6 w-11 shrink-0 rounded-full p-0.5 transition-colors ${
                    isShuffle ? 'bg-[#E8633A]' : 'bg-stone-300 dark:bg-stone-700'
                  }`}
                >
                  <span
                    className={`inline-block h-5 w-5 rounded-full bg-white shadow-xs transition-transform ${
                      isShuffle ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </span>
              </button>

              <button
                type="button"
                onClick={() => setAutoPlayAudio(!autoPlayAudio)}
                className="flex items-center justify-between rounded-2xl border border-stone-200/80 dark:border-white/10 bg-[#FBF7F2] lg:bg-[#F5F5F6] dark:bg-white/5 px-4 py-3 cursor-pointer"
              >
                <span className="text-xs font-bold text-[#181814] dark:text-white">Auto-play audio</span>
                <span
                  className={`relative inline-flex h-6 w-11 shrink-0 rounded-full p-0.5 transition-colors ${
                    autoPlayAudio ? 'bg-[#E8633A]' : 'bg-stone-300 dark:bg-stone-700'
                  }`}
                >
                  <span
                    className={`inline-block h-5 w-5 rounded-full bg-white shadow-xs transition-transform ${
                      autoPlayAudio ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </span>
              </button>
            </div>

            <div className="pt-4 border-t border-stone-200/70 dark:border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
              <p className="text-xs text-stone-500 dark:text-stone-400">
                <strong className="text-[#181814] dark:text-white">{selectedTopicObj?.title}</strong>
                {selectedChapter !== 'ALL' && chapterOptions
                  ? ` · ${chapterOptions.find((o) => o.value === selectedChapter)?.label}`
                  : ''}{' '}
                · {selectedLevel} · {cardCount} Cards
              </p>

              <button
                type="button"
                onClick={handleGenerateDeck}
                disabled={isLoading}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-[#E8633A] hover:bg-[#D5552E] text-white text-xs font-bold shadow-xs transition disabled:opacity-50 cursor-pointer"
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

      {viewState === 'study' && activeCard && (
        <div className="space-y-5">
          {/* Top Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-stone-200/80 dark:border-white/10 bg-white dark:bg-[#1E1E20] px-4 py-3 shadow-xs">
            <button
              type="button"
              onClick={() => setViewState('wizard')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#F5F5F6] dark:bg-white/10 text-xs font-bold text-[#181814] dark:text-white hover:bg-stone-200/70 dark:hover:bg-white/15 transition cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Setup</span>
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsMultiColor(!isMultiColor)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-bold transition cursor-pointer ${
                  isMultiColor
                    ? 'border-[#E8633A] bg-[#E8633A]/10 text-[#E8633A]'
                    : 'border-stone-200/80 dark:border-white/10 bg-[#FBF7F2] dark:bg-white/5 text-[#181814] dark:text-white'
                }`}
              >
                <Palette className="h-3.5 w-3.5" />
                <span>Multi-color</span>
              </button>

              <button
                type="button"
                onClick={() => setLocalShowRomaji(!localShowRomaji)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-stone-200/80 dark:border-white/10 bg-[#FBF7F2] dark:bg-white/5 text-xs font-bold text-[#181814] dark:text-white cursor-pointer"
              >
                {localShowRomaji ? <Eye className="h-3.5 w-3.5 text-[#E8633A]" /> : <EyeOff className="h-3.5 w-3.5 text-stone-400" />}
                <span>Romaji</span>
              </button>

              {activeCard.front.audioText && (
                <button
                  type="button"
                  onClick={() => playJapaneseAudio(activeCard.front.audioText!)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#E8633A]/10 text-[#E8633A] text-xs font-bold hover:bg-[#E8633A] hover:text-white transition cursor-pointer"
                  title="Replay Audio (R)"
                >
                  <Volume2 className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Audio</span>
                </button>
              )}

              <div className="flex items-center gap-1 pl-2 border-l border-stone-200/70 dark:border-white/10">
                <button
                  type="button"
                  onClick={handlePrevCard}
                  disabled={currentIndex === 0}
                  className="p-1.5 rounded-lg bg-[#F5F5F6] dark:bg-white/10 text-[#181814] dark:text-white disabled:opacity-30 cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <span className="text-xs font-extrabold text-[#181814] dark:text-white min-w-[48px] text-center">
                  {currentIndex + 1} / {cards.length}
                </span>
                <button
                  type="button"
                  onClick={handleNextCard}
                  className="p-1.5 rounded-lg bg-[#F5F5F6] dark:bg-white/10 text-[#181814] dark:text-white cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="w-full bg-stone-200/70 dark:bg-white/10 h-2 rounded-full overflow-hidden">
            <div
              className="bg-[#E8633A] h-full transition-all duration-300"
              style={{ width: `${((currentIndex + 1) / cards.length) * 100}%` }}
            />
          </div>

          {/* Flashcard */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handlePrevCard}
              disabled={currentIndex === 0}
              className="hidden md:flex h-11 w-11 rounded-2xl border border-stone-200/80 dark:border-white/10 bg-white dark:bg-[#1E1E20] items-center justify-center text-[#181814] dark:text-white disabled:opacity-25 cursor-pointer shrink-0"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            {(() => {
              const cardTheme = isMultiColor
                ? MULTI_COLOR_PALETTE[currentIndex % MULTI_COLOR_PALETTE.length]
                : { card: 'border-stone-200/80 dark:border-white/10 bg-white dark:bg-[#1E1E20] hover:border-[#E8633A]/50', badge: 'bg-[#E8633A]/10 text-[#E8633A]' };
              return (
            <div
              onClick={handleFlip}
              className={`flex-1 relative cursor-pointer min-h-[380px] rounded-[28px] border p-6 sm:p-10 flex flex-col items-center justify-center text-center shadow-sm transition-colors select-none ${cardTheme.card}`}
            >
              <div className="w-full flex items-center justify-between mb-6">
                <span className={`text-[11px] font-bold uppercase tracking-wider rounded-full px-3 py-1 ${cardTheme.badge}`}>
                  {activeCard.front.subtext || activeCard.topic}
                </span>
                <span className="text-xs text-stone-400 flex items-center gap-1">
                  <RotateCw className="h-3.5 w-3.5" />
                  <span>{!isFlipped ? 'Tap to reveal' : 'Tap to flip'}</span>
                </span>
              </div>

              {!isFlipped ? (
                <div className="space-y-4 my-auto w-full">
                  <div
                    translate="no"
                    className={`notranslate font-jp font-black text-[#181814] dark:text-white tracking-wide ${
                      activeCard.front.primary.length > 25
                        ? 'text-xl sm:text-2xl leading-relaxed'
                        : activeCard.front.primary.length > 10
                        ? 'text-3xl sm:text-4xl'
                        : 'text-5xl sm:text-7xl'
                    }`}
                  >
                    {activeCard.front.primary}
                  </div>

                  {activeCard.front.reading && activeCard.front.reading !== activeCard.front.primary && (
                    <p className="text-sm font-bold text-stone-500 dark:text-stone-300">
                      {activeCard.front.reading}
                    </p>
                  )}

                  {localShowRomaji && activeCard.front.romaji && (
                    <p className="text-xs font-mono font-semibold text-[#E8633A]">
                      /{activeCard.front.romaji}/
                    </p>
                  )}

                  <p className="text-xs text-stone-400 pt-4">
                    Press <kbd className="rounded bg-[#F5F5F6] dark:bg-white/10 px-2 py-0.5 text-[10px] font-mono font-bold text-[#181814] dark:text-white">Space</kbd> to flip
                  </p>
                </div>
              ) : (
                <div className="space-y-5 my-auto w-full max-w-2xl text-center">
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
                    <div className="space-y-1.5 flex-1">
                      <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#E8633A] block">
                        Meaning
                      </span>
                      <div className="text-2xl sm:text-3xl font-black text-[#181814] dark:text-white leading-tight">
                        {activeCard.back.primaryMeaning}
                      </div>
                      {activeCard.back.secondaryMeanings && activeCard.back.secondaryMeanings.length > 0 && (
                        <p className="text-xs font-semibold text-stone-500 dark:text-stone-400">
                          Also: {activeCard.back.secondaryMeanings.join(', ')}
                        </p>
                      )}
                    </div>

                    {activeCard.back.imageUrl && (
                      <LearningImage
                        src={activeCard.back.imageUrl}
                        alt={activeCard.back.primaryMeaning}
                        className="w-20 h-20 sm:w-24 sm:h-24"
                      />
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-center gap-2 pt-3 border-t border-stone-200/70 dark:border-white/10">
                    <span translate="no" className="notranslate font-jp text-lg font-bold text-[#181814] dark:text-white">
                      {activeCard.back.reading}
                    </span>
                    {localShowRomaji && activeCard.back.romaji && (
                      <span className="text-xs font-mono font-bold text-[#E8633A]">
                        /{activeCard.back.romaji}/
                      </span>
                    )}
                    {activeCard.back.partOfSpeech && (
                      <span className="text-[11px] rounded-full bg-[#F5F5F6] dark:bg-white/10 px-2.5 py-0.5 text-stone-600 dark:text-stone-300 font-semibold">
                        {activeCard.back.partOfSpeech}
                      </span>
                    )}
                  </div>

                  {activeCard.back.exampleJapanese && (
                    <div className="p-4 rounded-2xl bg-[#FBF7F2] dark:bg-white/5 border border-stone-200/70 dark:border-white/10 space-y-1 text-left">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-extrabold uppercase text-stone-400 tracking-wider">
                          Example
                        </span>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            playJapaneseAudio(activeCard.back.exampleJapanese!);
                          }}
                          className="text-xs font-bold text-[#E8633A] flex items-center gap-1 cursor-pointer"
                        >
                          <Volume2 className="h-3 w-3" />
                          <span>Play</span>
                        </button>
                      </div>
                      <p translate="no" className="notranslate font-jp text-sm font-bold text-[#181814] dark:text-white">
                        {activeCard.back.exampleJapanese}
                      </p>
                      {localShowRomaji && activeCard.back.exampleRomaji && (
                        <p className="text-xs text-stone-500 font-mono">{activeCard.back.exampleRomaji}</p>
                      )}
                      {activeCard.back.exampleEnglish && (
                        <p className="text-xs text-stone-700 dark:text-stone-300 font-medium">
                          {activeCard.back.exampleEnglish}
                        </p>
                      )}
                    </div>
                  )}

                  {(() => {
                    const kanjiMatch = (activeCard.front.primary + ' ' + (activeCard.front.audioText || '')).match(/[\u4e00-\u9faf]/);
                    const targetKanji = kanjiMatch ? kanjiMatch[0] : null;
                    if (!targetKanji) return null;
                    return (
                      <div className="flex justify-center">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedKanjiForModal(targetKanji);
                          }}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#F5F5F6] dark:bg-white/10 text-[#181814] dark:text-white text-xs font-bold hover:bg-[#E8633A]/10 hover:text-[#E8633A] transition cursor-pointer"
                        >
                          <Sparkles className="w-3.5 h-3.5 text-[#E8633A]" />
                          <span>Inspect Kanji ({targetKanji})</span>
                        </button>
                      </div>
                    );
                  })()}
                </div>
              )}
            </div>
              );
            })()}

            <button
              type="button"
              onClick={handleNextCard}
              className="hidden md:flex h-11 w-11 rounded-2xl border border-stone-200/80 dark:border-white/10 bg-white dark:bg-[#1E1E20] items-center justify-center text-[#181814] dark:text-white cursor-pointer shrink-0"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          {/* Rating Controls */}
          {isFlipped && (
            <div className="grid grid-cols-4 gap-2.5 max-w-xl mx-auto">
              {[
                { grade: 1 as const, label: 'Again', sub: '1', cls: 'border-red-200 bg-red-50 text-red-700 hover:bg-red-100 dark:bg-red-500/10 dark:text-red-300 dark:border-red-500/30' },
                { grade: 2 as const, label: 'Hard', sub: '2', cls: 'border-amber-200 bg-amber-50 text-amber-800 hover:bg-amber-100 dark:bg-amber-500/10 dark:text-amber-300 dark:border-amber-500/30' },
                { grade: 3 as const, label: 'Good', sub: '3', cls: 'border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 dark:bg-emerald-500/10 dark:text-emerald-300 dark:border-emerald-500/30' },
                { grade: 4 as const, label: 'Easy', sub: '4', cls: 'border-[#E8633A]/30 bg-[#E8633A] text-white hover:bg-[#D5552E]' },
              ].map((btn) => (
                <button
                  key={btn.grade}
                  type="button"
                  onClick={() => handleRate(btn.grade)}
                  className={`rounded-2xl border py-3 px-2 text-center transition cursor-pointer ${btn.cls}`}
                >
                  <span className="block text-xs font-extrabold">{btn.label}</span>
                  <span className="block text-[10px] opacity-75 font-mono">[{btn.sub}]</span>
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {viewState === 'summary' && (
        <div className="rounded-[28px] border border-stone-200/80 dark:border-white/10 bg-white dark:bg-[#1E1E20] p-8 sm:p-12 space-y-6 text-center shadow-xs">
          <div className="inline-flex p-4 rounded-full bg-[#E8633A]/10 text-[#E8633A]">
            <Trophy className="h-10 w-10" />
          </div>

          <div className="space-y-1.5">
            <h2 className="text-2xl sm:text-3xl font-black text-[#181814] dark:text-white">
              Session Complete!
            </h2>
            <p className="text-xs sm:text-sm text-stone-500 dark:text-stone-400">
              Reviewed <strong className="text-[#181814] dark:text-white">{cards.length} cards</strong> in{' '}
              <strong className="text-[#181814] dark:text-white">{selectedTopicObj?.title}</strong> ({selectedLevel}).
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-lg mx-auto">
            {[
              { label: 'Easy', grade: 4 },
              { label: 'Good', grade: 3 },
              { label: 'Hard', grade: 2 },
              { label: 'Again', grade: 1 },
            ].map((s) => (
              <div key={s.label} className="p-3.5 rounded-2xl bg-[#FBF7F2] dark:bg-white/5 border border-stone-200/70 dark:border-white/10">
                <span className="text-[10px] font-bold text-stone-500 block uppercase">{s.label}</span>
                <span className="text-xl font-black text-[#181814] dark:text-white">
                  {Object.values(ratings).filter((r) => r === s.grade).length}
                </span>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-stone-200/70 dark:border-white/10 flex flex-col sm:flex-row items-center justify-center gap-3">
            {missedCards.length > 0 && (
              <button
                type="button"
                onClick={handleDrillMissedOnly}
                className="w-full sm:w-auto px-6 py-3 rounded-full bg-[#E8633A] hover:bg-[#D5552E] text-white text-xs font-bold cursor-pointer"
              >
                Drill Missed ({missedCards.length})
              </button>
            )}
            <button
              type="button"
              onClick={handleRestartSameDeck}
              className="w-full sm:w-auto px-6 py-3 rounded-full border border-stone-200/80 dark:border-white/10 bg-[#F5F5F6] dark:bg-white/10 text-[#181814] dark:text-white text-xs font-bold cursor-pointer"
            >
              Restart Deck
            </button>
            <button
              type="button"
              onClick={() => setViewState('wizard')}
              className="w-full sm:w-auto px-6 py-3 rounded-full bg-[#181814] dark:bg-white text-white dark:text-[#181814] text-xs font-bold cursor-pointer"
            >
              New Topic / Deck
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
