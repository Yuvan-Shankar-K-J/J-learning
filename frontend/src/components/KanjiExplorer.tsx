'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { useAppStore } from '@/shared/lib/store';
import { KanjiEntry, CurriculumCategory } from '@/types';
import { playJapaneseAudio } from '@/shared/lib/sound';
import { useSwipeGesture } from '@/shared/hooks/useSwipeGesture';
import { useDebouncedValue } from '@/shared/hooks/useDebouncedValue';
import { useEscapeKey } from '@/shared/hooks/useEscapeKey';
import AppSelect from '@/shared/components/AppSelect';
import LearningImage from '@/shared/components/LearningImage';
import { getKidFriendlyKanjiPillars } from '@/shared/lib/learning-pillars';
import KANJI_CATEGORIES_DATA from '@/lib/data/kanji-categories.json';
import { groupKanjiIntoSubheadings } from '@/lib/kanji-subheadings';
import { 
  Search, 
  Sparkles, 
  Volume2, 
  Bookmark, 
  BookmarkCheck, 
  BookOpen, 
  ChevronDown,
  ChevronUp,
  ChevronLeft,
  ChevronRight,
  ArrowLeft,
  Loader2,
  RotateCcw,
  Puzzle
} from 'lucide-react';

const KANJI_CATEGORIES: CurriculumCategory[] = KANJI_CATEGORIES_DATA;

export default function KanjiExplorer() {
  const { 
    selectedLevel, 
    setSelectedLevel,
    showRomaji, 
    bookmarkedKanji, 
    toggleBookmarkKanji,
    recordActivity  } = useAppStore();

  const [viewMode, setViewMode] = useState<'catalog' | 'detail'>('catalog');
  const [searchQuery, setSearchQuery] = useState('');
  const debouncedSearch = useDebouncedValue(searchQuery, 250);
  const [selectedChapter, setSelectedChapter] = useState<'ALL' | string>('ALL');
  const [collapsedChapters, setCollapsedChapters] = useState<Record<string, boolean>>({});
  
  const [kanjiList, setKanjiList] = useState<KanjiEntry[]>([]);
  const [totalCount, setTotalCount] = useState<number>(10350);
  const [baseTotal, setBaseTotal] = useState<number>(10350);
  const [categoryCounts, setCategoryCounts] = useState<Record<string, number>>({});
  const [hasMore, setHasMore] = useState(true);
  const [offset, setOffset] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [activeKanji, setActiveKanji] = useState<KanjiEntry | null>(null);
  const [detailTab, setDetailTab] = useState<'story' | 'puzzle' | 'examples'>('story');
  const [revealedExamples, setRevealedExamples] = useState<Record<number, boolean>>({});
  const catalogScrollPosRef = React.useRef<number>(0);
  const shouldRestoreScrollRef = React.useRef<boolean>(false);

  useEffect(() => {
    if (viewMode === 'catalog' && shouldRestoreScrollRef.current) {
      shouldRestoreScrollRef.current = false;
      const targetY = catalogScrollPosRef.current;
      const timer = setTimeout(() => {
        window.scrollTo({ top: targetY, behavior: 'instant' as ScrollBehavior });
      }, 30);
      return () => clearTimeout(timer);
    }
  }, [viewMode]);

  const handleBackToCatalog = () => {
    shouldRestoreScrollRef.current = true;
    setViewMode('catalog');
  };
  const detailSwipeHandlers = useSwipeGesture({
    onSwipeRight: handleBackToCatalog,
    enabled: viewMode === 'detail',
  });

  // Fetch Kanji when level, search, or chapter changes
  useEffect(() => {
    let isCancelled = false;
    setIsLoading(true);

    const params = new URLSearchParams();
    if (selectedLevel !== 'ALL') params.set('level', selectedLevel);
    if (selectedChapter !== 'ALL') params.set('chapter', selectedChapter);
    if (debouncedSearch.trim()) params.set('search', debouncedSearch.trim());
    params.set('limit', '48');
    params.set('offset', '0');

    fetch(`/api/kanji?${params.toString()}`)
      .then(res => res.json())
      .then(data => {
        if (!isCancelled) {
          setKanjiList(data.items || []);
          setTotalCount(data.total || 0);
          setBaseTotal(data.baseTotal || data.total || 0);
          setCategoryCounts(data.categoryCounts || {});
          setHasMore(data.hasMore || false);
          setOffset(48);
          if (data.items?.length > 0 && !activeKanji) {
            const first = data.items[0];
            setActiveKanji(first);
            if (!first.etymology) {
              fetch(`/api/kanji?id=${first.id}`)
                .then(res => res.json())
                .then(d => {
                  if (d.item) setActiveKanji(d.item);
                })
                .catch(() => {});
            }
          }
          setIsLoading(false);
        }
      })
      .catch(err => {
        console.error('Failed to load kanji', err);
        setIsLoading(false);
      });

    return () => {
      isCancelled = true;
    };
  }, [selectedLevel, selectedChapter, debouncedSearch]);

  const loadMore = () => {
    if (isLoading || !hasMore) return;
    setIsLoading(true);

    const params = new URLSearchParams();
    if (selectedLevel !== 'ALL') params.set('level', selectedLevel);
    if (selectedChapter !== 'ALL') params.set('chapter', selectedChapter);
    if (debouncedSearch.trim()) params.set('search', debouncedSearch.trim());
    params.set('limit', '48');
    params.set('offset', String(offset));

    fetch(`/api/kanji?${params.toString()}`)
      .then(res => res.json())
      .then(data => {
        setKanjiList(prev => [...prev, ...(data.items || [])]);
        setHasMore(data.hasMore || false);
        setOffset(prev => prev + 48);
        setIsLoading(false);
      })
      .catch(err => {
        console.error('Failed to load more kanji', err);
        setIsLoading(false);
      });
  };

  const handleSelectKanji = (kanji: KanjiEntry) => {
    if (typeof window !== 'undefined') {
      catalogScrollPosRef.current = window.scrollY;
    }
    setActiveKanji(kanji);
    setViewMode('detail');
    playJapaneseAudio(kanji.literal);
    recordActivity({
      tab: 'kanji',
      itemTitle: `Kanji: ${kanji.globalNumberStr || ''} ${kanji.literal} (${kanji.meanings?.[0] || ''})`,
      itemId: kanji.id,
      level: kanji.jlpt
    });
    if (!kanji.etymology || !kanji.compounds || kanji.compounds.length === 0) {
      fetch(`/api/kanji?id=${kanji.id}`)
        .then(res => res.json())
        .then(data => {
          if (data.item) {
            setActiveKanji(data.item);
          }
        })
        .catch(err => console.error('Failed to fetch full kanji detail', err));
    }
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const toggleChapterCollapse = (catId: string) => {
    setCollapsedChapters(prev => ({
      ...prev,
      [catId]: !prev[catId]
    }));
  };

  const expandAllChapters = () => setCollapsedChapters({});
  const collapseAllChapters = () => {
    const allCollapsed: Record<string, boolean> = {};
    for (const c of KANJI_CATEGORIES) {
      allCollapsed[c.id] = true;
    }
    setCollapsedChapters(allCollapsed);
  };

  useEscapeKey(handleBackToCatalog, viewMode === 'detail');

  const currentIndex = kanjiList.findIndex(k => k.id === activeKanji?.id);
  const prevKanji = currentIndex > 0 ? kanjiList[currentIndex - 1] : null;
  const nextKanji = currentIndex >= 0 && currentIndex < kanjiList.length - 1 ? kanjiList[currentIndex + 1] : null;

  // Group current kanji list by category for structured chapter headings
  const groupedKanjiByChapter = useMemo(() => {
    const map = new Map<string, KanjiEntry[]>();
    for (const cat of KANJI_CATEGORIES) {
      map.set(cat.id, []);
    }
    for (const item of kanjiList) {
      const cid = item.categoryId || 'kanji_cat_12_abstract_mastery';
      if (!map.has(cid)) {
        map.set(cid, []);
      }
      map.get(cid)!.push(item);
    }
    return map;
  }, [kanjiList]);

  const activeEtymology = useMemo(() => {
    if (activeKanji?.etymology) {
      return {
        ancientScriptType: activeKanji.etymology.ancientScriptType || 'Oracle Bone / Seal Script',
        originStory: activeKanji.etymology.originStory || '',
        visualMnemonic: activeKanji.etymology.visualMnemonic || '',
        radicals: Array.isArray(activeKanji.etymology.radicals) ? activeKanji.etymology.radicals : []
      };
    }
    return {
      ancientScriptType: 'Oracle Bone / Seal Script',
      originStory: `Traditional ideogram for "${activeKanji?.meanings?.join(', ') || activeKanji?.literal || ''}". Composed of ${activeKanji?.strokeCount || 1} brush strokes.`,
      visualMnemonic: `Visualize "${activeKanji?.literal || ''}" representing ${activeKanji?.meanings?.[0] || 'its core concept'}.`,
      radicals: []
    };
  }, [activeKanji]);
  const activeCompounds = activeKanji?.compounds || [];
  const pillars = useMemo(() => {
    return activeKanji ? getKidFriendlyKanjiPillars(activeKanji) : null;
  }, [activeKanji]);

  return (
    <div className="space-y-6">
      
      {/* ========================================================================= */}
      {/* SCENARIO A: DEDICATED SEPARATE KANJI ETYMOLOGY STUDIO PAGE                */}
      {/* ========================================================================= */}
      {viewMode === 'detail' && activeKanji && (
        <div {...detailSwipeHandlers} className="space-y-6 animate-in fade-in duration-200">
          
          {/* Top Sticky/Header Return Navigation Bar */}
          <div className="flex items-center justify-between gap-3 rounded-2xl border border-black/10 dark:border-white/15 bg-white/90 dark:bg-[#141416] p-4 backdrop-blur-md shadow-sm">
            <button
              onClick={handleBackToCatalog}
              className="group flex items-center space-x-2 rounded-xl bg-[#f7f4f7] hover:bg-[#f4f1f6] dark:hover:bg-white/10 dark:bg-white/10 dark:hover:bg-[#111111] dark:hover:bg-white/10 px-4 py-2.5 text-xs font-bold text-[#111111] hover:text-[#111111] dark:hover:text-white dark:text-slate-200 dark:hover:text-[#111111] dark:text-white border border-black/10 dark:border-white/15 hover:border-[#111111]/40 dark:hover:border-white/40 dark:hover:border-black/10 dark:border-white/15 transition-all shadow-xs"
            >
              <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
              <span>Back to kanji</span>
            </button>

            <div className="flex items-center space-x-2">
              <span className="hidden sm:inline text-xs text-[#111111]">
                {activeKanji.globalNumberStr || `#${currentIndex + 1}`} • Chapter {activeKanji.categoryNumberStr || '01.01'}
              </span>
              <button
                onClick={() => toggleBookmarkKanji(activeKanji.id)}
                className={`p-2.5 rounded-xl border transition-all ${
                  (bookmarkedKanji || []).includes(activeKanji.id)
                    ? 'border-black/15 dark:border-white/20 bg-[#f7f4f7] dark:bg-black/5 dark:bg-white/10 text-[#111111]'
                    : 'border-black/10 dark:border-white/15 text-[#111111] hover:text-[#111111] dark:hover:text-white'
                }`}
                title="Bookmark Kanji"
              >
                {(bookmarkedKanji || []).includes(activeKanji.id) ? (
                  <BookmarkCheck className="h-4 w-4 text-[#111111] dark:text-white" />
                ) : (
                  <Bookmark className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>

          {/* Clean Kanji Detail Studio */}
          <div className="rounded-[28px] border border-stone-200/80 dark:border-white/10 bg-white dark:bg-[#1E1E20] p-5 sm:p-8 space-y-6 shadow-xs transition-colors">

            {/* 1. Clean Hero Card */}
            <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-6 pb-6 border-b border-stone-200/70 dark:border-white/10">
              <div className="flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
                <div className="relative flex items-center justify-center h-28 w-28 sm:h-32 sm:w-32 rounded-3xl bg-[#F5F5F6] dark:bg-white/5 border border-stone-200/80 dark:border-white/10 shrink-0">
                  <span
                    translate="no"
                    className="notranslate font-jp text-6xl sm:text-7xl font-black text-[#181814] dark:text-white"
                  >
                    {activeKanji.literal}
                  </span>
                  <button
                    onClick={() => playJapaneseAudio(activeKanji.literal)}
                    className="absolute -bottom-2 -right-2 p-2.5 rounded-full bg-[#E8633A] hover:bg-[#D5552E] text-white shadow-md transition-transform hover:scale-105 cursor-pointer"
                    title="Pronounce Character"
                  >
                    <Volume2 className="h-4 w-4" />
                  </button>
                </div>

                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 text-xs">
                    <span className="rounded-full bg-[#E8633A] text-white px-2.5 py-0.5 font-bold">
                      {activeKanji.globalNumberStr || `#${currentIndex + 1}`}
                    </span>
                    <span className="rounded-full bg-stone-100 dark:bg-white/10 px-2.5 py-0.5 font-bold text-[#181814] dark:text-white">
                      {activeKanji.jlpt}
                    </span>
                    <span className="text-stone-500 dark:text-stone-400 font-medium">
                      Grade {activeKanji.grade} · {activeKanji.strokeCount} strokes
                    </span>
                    {activeKanji.categoryTitle && (
                      <span className="text-stone-500 dark:text-stone-400 font-medium">
                        · {activeKanji.categoryTitle}
                      </span>
                    )}
                  </div>

                  <h1 className="text-2xl sm:text-3xl font-extrabold text-[#181814] dark:text-white tracking-tight">
                    {activeKanji.meanings?.join(', ') || activeKanji.literal}
                  </h1>

                  {/* Readings Pills */}
                  <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 pt-0.5">
                    {activeKanji.readings?.onyomi?.length > 0 && (
                      <button
                        type="button"
                        onClick={() =>
                          playJapaneseAudio(
                            activeKanji.readings.onyomi[0].kana.replace(/[-.]/g, ''),
                          )
                        }
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F5F5F6] dark:bg-white/10 text-xs hover:bg-stone-200/70 dark:hover:bg-white/15 transition cursor-pointer"
                      >
                        <span className="text-[10px] font-bold uppercase text-stone-500">
                          On
                        </span>
                        <span translate="no" className="notranslate font-jp font-bold text-[#181814] dark:text-white">
                          {activeKanji.readings.onyomi
                            .map((o) => `${o.kana}${showRomaji && o.romaji ? ` (${o.romaji})` : ''}`)
                            .join('、 ')}
                        </span>
                        <Volume2 className="h-3 w-3 text-stone-400" />
                      </button>
                    )}
                    {activeKanji.readings?.kunyomi?.length > 0 && (
                      <button
                        type="button"
                        onClick={() =>
                          playJapaneseAudio(
                            activeKanji.readings.kunyomi[0].kana.replace(/[-.]/g, ''),
                          )
                        }
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F5F5F6] dark:bg-white/10 text-xs hover:bg-stone-200/70 dark:hover:bg-white/15 transition cursor-pointer"
                      >
                        <span className="text-[10px] font-bold uppercase text-stone-500">
                          Kun
                        </span>
                        <span translate="no" className="notranslate font-jp font-bold text-[#181814] dark:text-white">
                          {activeKanji.readings.kunyomi
                            .map((k) => `${k.kana}${showRomaji && k.romaji ? ` (${k.romaji})` : ''}`)
                            .join('、 ')}
                        </span>
                        <Volume2 className="h-3 w-3 text-stone-400" />
                      </button>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex flex-col items-center md:items-end gap-3 shrink-0">
                {activeKanji.imageUrl && (
                  <LearningImage
                    src={activeKanji.imageUrl}
                    alt={activeKanji.meanings?.[0] || activeKanji.literal}
                    className="w-24 h-24 sm:w-28 sm:h-28"
                  />
                )}
                <button
                  type="button"
                  onClick={() => playJapaneseAudio(activeKanji.literal)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#E8633A] hover:bg-[#D5552E] text-white text-xs font-bold shadow-xs transition cursor-pointer shrink-0"
                >
                  <Volume2 className="h-4 w-4" />
                  <span>Hear it</span>
                </button>
              </div>
            </div>

            {/* 2. Clean Tab Switcher */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex items-center gap-1 p-1 rounded-2xl bg-[#F5F5F6] dark:bg-white/5 border border-stone-200/70 dark:border-white/10">
                {(
                  [
                    { id: 'story', label: 'Story & Meaning', icon: Sparkles },
                    { id: 'puzzle', label: 'Radical Puzzle', icon: Puzzle },
                    {
                      id: 'examples',
                      label: `Examples (${activeCompounds.length})`,
                      icon: BookOpen,
                    },
                  ] as const
                ).map((tab) => {
                  const Icon = tab.icon;
                  const active = detailTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setDetailTab(tab.id)}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                        active
                          ? 'bg-white dark:bg-[#2A2A2D] text-[#181814] dark:text-white shadow-xs'
                          : 'text-stone-500 dark:text-stone-400 hover:text-[#181814] dark:hover:text-white'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              {detailTab === 'examples' && activeCompounds.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    const anyHidden = activeCompounds.some((_, i) => !revealedExamples[i]);
                    const next: Record<number, boolean> = {};
                    activeCompounds.forEach((_, i) => {
                      next[i] = anyHidden;
                    });
                    setRevealedExamples(next);
                  }}
                  className="text-xs font-bold text-[#E8633A] hover:underline cursor-pointer"
                >
                  {activeCompounds.some((_, i) => !revealedExamples[i])
                    ? 'Reveal all meanings'
                    : 'Hide all meanings'}
                </button>
              )}
            </div>

            {/* 3. Tab Content */}
            {detailTab === 'story' && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="rounded-2xl bg-[#F5F5F6] dark:bg-white/5 p-5 border border-stone-200/70 dark:border-white/10 space-y-2">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#E8633A]">
                    Origin Story
                  </p>
                  <p className="text-sm font-bold text-[#181814] dark:text-white">
                    Why is it drawn this way?
                  </p>
                  <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-300 leading-relaxed">
                    {pillars?.whyIsItThere || activeEtymology?.originStory}
                  </p>
                </div>

                <div className="rounded-2xl bg-[#F5F5F6] dark:bg-white/5 p-5 border border-stone-200/70 dark:border-white/10 space-y-2">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#E8633A]">
                    Real-World Context
                  </p>
                  <p className="text-sm font-bold text-[#181814] dark:text-white">
                    Where do we see it?
                  </p>
                  <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-300 leading-relaxed">
                    {pillars?.whereToUse ||
                      `You can spot ${activeKanji.literal} on signs, storybooks, and calendar dates.`}
                  </p>
                </div>

                <div className="rounded-2xl bg-[#F5F5F6] dark:bg-white/5 p-5 border border-stone-200/70 dark:border-white/10 space-y-2">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#E8633A]">
                    Core Idea
                  </p>
                  <p className="text-sm font-bold text-[#181814] dark:text-white">
                    What is its purpose?
                  </p>
                  <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-300 leading-relaxed">
                    {pillars?.whatIsPurpose ||
                      `Its job is to show the idea of "${activeKanji.meanings?.[0] || activeKanji.literal}" clearly.`}
                  </p>
                </div>
              </div>
            )}

            {detailTab === 'puzzle' && (
              <div className="rounded-2xl bg-[#F5F5F6] dark:bg-white/5 p-5 sm:p-6 border border-stone-200/70 dark:border-white/10 space-y-5">
                <div className="flex flex-wrap items-center gap-3">
                  {pillars?.puzzleParts && pillars.puzzleParts.length > 0 ? (
                    pillars.puzzleParts.map((part, idx) => (
                      <React.Fragment key={idx}>
                        {idx > 0 && (
                          <span className="text-lg font-black text-stone-400 px-1">+</span>
                        )}
                        <div className="flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-white dark:bg-[#1E1E20] border border-stone-200/80 dark:border-white/10">
                          <span translate="no" className="notranslate font-jp text-2xl font-black text-[#181814] dark:text-white">
                            {part.glyph}
                          </span>
                          <div>
                            <div className="text-xs font-bold text-[#181814] dark:text-white">
                              {part.name}
                            </div>
                            {part.meaning &&
                              part.meaning.toLowerCase() !== part.name.toLowerCase() && (
                                <div className="text-[11px] text-stone-500 dark:text-stone-400">
                                  {part.meaning}
                                </div>
                              )}
                          </div>
                        </div>
                      </React.Fragment>
                    ))
                  ) : (
                    <div className="px-4 py-2.5 rounded-2xl bg-white dark:bg-[#1E1E20] text-xs font-bold">
                      Single Foundation Sign
                    </div>
                  )}

                  <span className="text-lg font-black text-stone-400 px-1">=</span>

                  <div className="flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-[#E8633A]/10 border border-[#E8633A]/30">
                    <span translate="no" className="notranslate font-jp text-3xl font-black text-[#E8633A]">
                      {activeKanji.literal}
                    </span>
                    <span className="text-xs font-bold text-[#181814] dark:text-white">
                      {activeKanji.meanings?.[0] || activeKanji.literal}
                    </span>
                  </div>
                </div>

                {pillars?.puzzleStory && (
                  <p className="text-xs sm:text-sm text-stone-700 dark:text-stone-300 leading-relaxed bg-white dark:bg-[#1E1E20] p-4 rounded-2xl border border-stone-200/70 dark:border-white/10">
                    {pillars.puzzleStory}
                  </p>
                )}
              </div>
            )}

            {detailTab === 'examples' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {activeCompounds.length > 0 ? (
                  activeCompounds.map((cmp, idx) => {
                    const isRevealed = Boolean(revealedExamples[idx]);
                    return (
                      <div
                        key={idx}
                        className="rounded-2xl border border-stone-200/80 dark:border-white/10 bg-[#F5F5F6] dark:bg-white/5 p-4 space-y-3"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <div className="flex items-baseline gap-2">
                              <span translate="no" className="notranslate font-jp text-xl font-black text-[#181814] dark:text-white">
                                {cmp.word}
                              </span>
                              <span className="font-jp text-xs font-semibold text-stone-500 dark:text-stone-400">
                                {cmp.kana}
                              </span>
                            </div>
                            <p className="text-xs font-semibold text-stone-700 dark:text-stone-300 mt-0.5">
                              {cmp.english}
                            </p>
                          </div>

                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => playJapaneseAudio(cmp.word)}
                              className="p-2 rounded-full bg-white dark:bg-[#1E1E20] border border-stone-200/80 dark:border-white/10 text-stone-600 dark:text-stone-300 hover:text-[#E8633A] cursor-pointer"
                              title="Pronounce word"
                            >
                              <Volume2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>

                        {cmp.exampleSentence && (
                          <div className="rounded-xl bg-white dark:bg-[#1E1E20] p-3.5 border border-stone-200/70 dark:border-white/10 space-y-2">
                            <div className="flex items-start justify-between gap-2">
                              <p translate="no" className="notranslate font-jp text-sm leading-relaxed text-[#181814] dark:text-white font-medium">
                                {cmp.exampleSentence.japanese}
                              </p>
                              <button
                                type="button"
                                onClick={() =>
                                  playJapaneseAudio(cmp.exampleSentence.japanese)
                                }
                                className="p-1.5 rounded-full text-stone-400 hover:text-[#E8633A] shrink-0 cursor-pointer"
                                title="Hear sentence"
                              >
                                <Volume2 className="h-3.5 w-3.5" />
                              </button>
                            </div>

                            {isRevealed ? (
                              <div className="pt-1.5 border-t border-stone-100 dark:border-white/10 space-y-1 text-xs">
                                {showRomaji && cmp.exampleSentence.romaji && (
                                  <p className="italic text-stone-500 dark:text-stone-400">
                                    {cmp.exampleSentence.romaji}
                                  </p>
                                )}
                                <p className="text-stone-700 dark:text-stone-300">
                                  {cmp.exampleSentence.english}
                                </p>
                                <button
                                  type="button"
                                  onClick={() =>
                                    setRevealedExamples((prev) => ({
                                      ...prev,
                                      [idx]: false,
                                    }))
                                  }
                                  className="text-[11px] font-bold text-stone-400 hover:text-stone-600 cursor-pointer"
                                >
                                  Hide translation
                                </button>
                              </div>
                            ) : (
                              <button
                                type="button"
                                onClick={() =>
                                  setRevealedExamples((prev) => ({
                                    ...prev,
                                    [idx]: true,
                                  }))
                                }
                                className="text-[11px] font-bold text-[#E8633A] hover:underline cursor-pointer"
                              >
                                Show translation →
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })
                ) : (
                  <div className="col-span-full rounded-2xl border border-dashed border-stone-300 dark:border-white/15 p-6 text-center text-xs text-stone-500">
                    Compounds loading or single-kanji root form
                  </div>
                )}
              </div>
            )}

            {/* Bottom Actions Bar */}
            <div className="pt-4 border-t border-black/10 dark:border-white/15 flex flex-col sm:flex-row items-center justify-between gap-3">
              <button
                onClick={handleBackToCatalog}
                className="flex items-center space-x-2 px-5 py-2.5 rounded-xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#141416] text-xs font-bold text-[#111111] dark:text-slate-200 hover:bg-[#efeaf0] dark:hover:bg-white/10 dark:hover:bg-slate-750 transition-colors shadow-xs w-full sm:w-auto justify-center"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Back to kanji</span>
              </button>

              <div className="flex items-center space-x-2 w-full sm:w-auto justify-end">
                {prevKanji && (
                  <button
                    onClick={() => handleSelectKanji(prevKanji)}
                    className="flex-1 sm:flex-none flex items-center justify-center space-x-1.5 px-4 py-2.5 rounded-xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#141416] text-xs font-bold text-[#111111] dark:text-slate-200 hover:bg-[#efeaf0] dark:hover:bg-white/10 transition-colors"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    <span>Previous Kanji</span>
                  </button>
                )}

                {nextKanji && (
                  <button
                    onClick={() => handleSelectKanji(nextKanji)}
                    className="flex-1 sm:flex-none flex items-center justify-center space-x-1.5 px-4 py-2.5 rounded-xl bg-[#f7f4f7] dark:bg-white/10 text-white dark:text-[#111111] text-xs font-bold shadow-md shadow-xs hover:scale-[1.02] transition-all"
                  >
                    <span>Next Kanji</span>
                    <ChevronRight className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>

          </div>

        </div>
      )}

      {/* ========================================================================= */}
      {/* SCENARIO B: KANJI CATALOG (BROWSE 10,350 KANJI ORGANIZED BY CHAPTERS)      */}
      {/* ========================================================================= */}
      {viewMode === 'catalog' && (
        <div className="space-y-6 animate-in fade-in duration-200">

          {/* Top Banner / Search */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2.5 sm:gap-4 rounded-2xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#141416] p-3.5 sm:p-5 shadow-xs transition-colors">
            <div>
              <div className="hidden sm:flex items-center space-x-2">
                <span className="rounded-full bg-[#f4f1f6] dark:bg-white/10 px-2.5 py-0.5 text-xs font-bold text-[#111111] dark:text-white border border-[#E8633A]/25">
                  Learn kanji step by step
                </span>
                <span className="text-xs text-[#111111] dark:text-slate-200">Pick one to start</span>
              </div>
              <h2 className="text-base sm:text-xl font-black text-[#111111] dark:text-white tracking-tight sm:mt-1">
                Kanji: learn one sign at a time
              </h2>
              <p className="hidden sm:block text-xs text-[#111111] dark:text-slate-200 max-w-3xl mt-0.5">
                Pick a kanji to see its meaning, sound, and useful words.
              </p>
            </div>

            {/* Search + Chapter Filter */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 w-full md:w-auto">
              <div className="relative w-full sm:w-64">
                <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#111111] dark:text-slate-200" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Find a kanji, like 日..."
                  className="w-full rounded-xl border border-black/10 dark:border-white/15 bg-[#f7f4f7] dark:bg-[#1a1a1d] pl-10 pr-4 py-2.5 text-xs text-[#111111] dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:border-[#111111] dark:border-white focus:outline-none focus:ring-1 focus:ring-[#111111] dark:focus:ring-white transition-colors"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[#6a6670] hover:text-[#3d3a44] dark:hover:text-slate-200"
                  >
                    Clear
                  </button>
                )}
              </div>

              <AppSelect
                ariaLabel="Filter by Chapter"
                value={selectedChapter}
                onChange={setSelectedChapter}
                className="w-full sm:w-60"
                options={[
                  {
                    value: 'ALL',
                    label: `All 12 Chapters (${baseTotal.toLocaleString()})`,
                  },
                  ...KANJI_CATEGORIES.map((cat) => {
                    const count = categoryCounts[cat.id] || 0;
                    return {
                      value: cat.id,
                      label: `${cat.number}. ${cat.title.split(',')[0]} (${count})`,
                      disabled: count === 0,
                    };
                  }),
                ]}
              />
            </div>
          </div>

          {/* Controls Bar: JLPT Level Filters & Expand/Collapse */}
          <div className="flex flex-wrap items-center justify-between gap-3 px-1 text-xs">
            <span className="px-3 py-1 rounded-full bg-[#f7f4f7] dark:bg-white/10 text-xs font-bold text-[#55505c] dark:text-slate-300 border border-black/5 dark:border-white/10">
              {selectedLevel === 'ALL' ? 'All JLPT Levels' : `JLPT ${selectedLevel}`}
            </span>

            <div className="flex items-center gap-2">
              <span className="text-[#111111] text-[11px]">
                Showing <strong className="text-[#111111] dark:text-white font-bold">{kanjiList.length}</strong> of {totalCount.toLocaleString()} Kanji
              </span>
              <button
                onClick={expandAllChapters}
                className="px-2.5 py-1 rounded-lg border border-black/10 dark:border-white/15 text-[#111111] dark:text-slate-200 hover:bg-[#efeaf0] dark:hover:bg-white/10 dark:hover:bg-[#222226] text-[11px] font-semibold transition-all"
              >
                Expand All
              </button>
              <button
                onClick={collapseAllChapters}
                className="px-2.5 py-1 rounded-lg border border-black/10 dark:border-white/15 text-[#111111] dark:text-slate-200 hover:bg-[#efeaf0] dark:hover:bg-white/10 dark:hover:bg-[#222226] text-[11px] font-semibold transition-all"
              >
                Collapse All
              </button>
            </div>
          </div>



          {/* Grouped Chapter Sections With Sequential Numbering */}
          {isLoading && kanjiList.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-24 text-[#111111] dark:text-slate-200 space-y-2">
              <Loader2 className="h-6 w-6 animate-spin text-[#111111] dark:text-white" />
              <span className="text-xs">Loading structured kanji curriculum...</span>
            </div>
          ) : kanjiList.length === 0 ? (
            <div className="p-12 text-center rounded-2xl border border-dashed border-black/10 dark:border-white/15 bg-white dark:bg-[#141416]/50">
              <RotateCcw className="w-8 h-8 mx-auto text-[#6a6670] mb-3" />
              <h3 className="text-base font-bold text-[#111111] dark:text-slate-200">No kanji match your filters</h3>
              <p className="text-sm text-[#111111] mt-1 max-w-sm mx-auto">
                Try clearing your search query or switching JLPT level to &quot;ALL&quot;.
              </p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedLevel('ALL');
                  setSelectedChapter('ALL');
                }}
                className="mt-4 px-4 py-2 rounded-xl bg-[#E8633A] hover:bg-[#D5552E] text-white text-xs font-semibold transition-all"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="space-y-8">
              {KANJI_CATEGORIES.map((cat) => {
                const chapterKanji = groupedKanjiByChapter.get(cat.id) || [];
                if (selectedChapter !== 'ALL' && selectedChapter !== cat.id) return null;
                if (chapterKanji.length === 0 && selectedChapter === 'ALL') return null;

                const isCollapsed = collapsedChapters[cat.id];

                return (
                  <section 
                    key={cat.id} 
                    id={cat.id}
                    className="rounded-3xl border border-black/10 dark:border-white/15/90 bg-white/70 dark:bg-[#141416] overflow-hidden shadow-xs transition-all"
                  >
                    {/* Chapter Header Banner */}
                    <div 
                      onClick={() => toggleChapterCollapse(cat.id)}
                      className="flex items-center justify-between p-4 sm:p-5 border-b border-black/5 dark:border-white/15 cursor-pointer select-none bg-gradient-to-r from-slate-50/70 to-transparent dark:from-slate-800/30 dark:to-transparent hover:bg-[#efeaf0] dark:hover:bg-white/10 dark:hover:bg-[#222226]/50 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <span className="flex items-center justify-center w-9 h-9 rounded-xl bg-[#E8633A] text-white dark:bg-white dark:text-[#111111] font-black text-sm shadow-xs">
                          {cat.number}
                        </span>
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="text-base font-black text-[#111111] dark:text-white tracking-tight">
                              Chapter {cat.number}: {cat.title}
                            </h3>
                            {cat.japaneseTitle && (
                              <span translate="no" className="notranslate font-jp text-xs text-[#111111] dark:text-slate-200">
                                ({cat.japaneseTitle})
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-[#111111] dark:text-slate-200 mt-0.5 line-clamp-1">
                            {cat.description}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="px-2.5 py-1 rounded-full bg-[#f7f4f7] dark:bg-white/10 text-xs font-bold text-[#111111] dark:text-slate-200 border border-black/10 dark:border-white/15">
                          {chapterKanji.length} Kanji
                        </span>
                        <button className="text-[#6a6670] hover:text-[#3d3a44] dark:hover:text-slate-200 p-1">
                          {isCollapsed ? <ChevronDown className="w-5 h-5" /> : <ChevronUp className="w-5 h-5" />}
                        </button>
                      </div>
                    </div>

                    {/* Chapter Kanji Sub-Sections & Tiles Grid */}
                    {!isCollapsed && (
                      <div className="p-4 sm:p-5 space-y-5">
                        {groupKanjiIntoSubheadings(cat.id, chapterKanji).map((subGroup) => (
                          <div key={subGroup.title} className="space-y-2.5">
                            <div className="flex items-center justify-between border-b border-black/10 dark:border-white/10 pb-1">
                              <h4 className="text-xs font-black text-[#111111] dark:text-white tracking-tight">
                                {subGroup.title}
                              </h4>
                              <span className="text-[11px] font-bold text-[#6a6670] dark:text-slate-400">
                                {subGroup.items.length}
                              </span>
                            </div>
                            <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-2.5 sm:gap-3">
                              {subGroup.items.map((item) => {
                                const isBookmarked = (bookmarkedKanji || []).includes(item.id);
                                const onRead = item.readings?.onyomi?.[0];
                                const kunRead = item.readings?.kunyomi?.[0];
                                return (
                                  <div
                                    key={item.id}
                                    onClick={() => handleSelectKanji(item)}
                                    className="group relative flex flex-col items-center justify-between rounded-2xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#1a1a1d] p-3 hover:border-[#111111] dark:hover:border-white hover:shadow-md dark:hover:shadow-xs transition-all cursor-pointer text-left"
                                  >
                                    {/* Sequential Number & JLPT Tag */}
                                    <div className="w-full flex items-center justify-between">
                                      <span className="text-[9px] font-black text-[#111111] dark:text-slate-200">
                                        {item.globalNumberStr || `#${item.globalIndex || ''}`}
                                      </span>
                                      <span className="text-[8px] font-bold px-1 rounded bg-[#f7f4f7] dark:bg-white/10 text-[#111111] dark:text-white">
                                        {item.jlpt}
                                      </span>
                                    </div>

                                    {/* Bookmark indicator */}
                                    {isBookmarked && (
                                      <BookmarkCheck className="absolute top-1.5 right-1.5 h-3.5 w-3.5 text-[#111111] dark:text-white" />
                                    )}

                                    <span
                                      translate="no"
                                      className="notranslate font-jp text-3xl font-black text-[#111111] dark:text-white mt-1.5 max-w-full truncate text-center group-hover:scale-115 transition-transform"
                                    >
                                      {item.literal}
                                    </span>

                                    <div className="w-full mt-1.5 space-y-0.5 text-center">
                                      {onRead && (
                                        <div className="text-[10px] font-bold text-[#111111] dark:text-slate-200 truncate">
                                          <span className="text-[8px] uppercase text-[#6a6670] mr-0.5">On:</span>
                                          <span translate="no" className="notranslate font-jp">{onRead.kana}</span>
                                          {showRomaji && onRead.romaji ? ` (${onRead.romaji})` : ''}
                                        </div>
                                      )}
                                      {kunRead && (
                                        <div className="text-[10px] font-semibold text-[#55505c] dark:text-slate-300 truncate">
                                          <span className="text-[8px] uppercase text-[#6a6670] mr-0.5">Kun:</span>
                                          <span translate="no" className="notranslate font-jp">{kunRead.kana}</span>
                                          {showRomaji && kunRead.romaji ? ` (${kunRead.romaji})` : ''}
                                        </div>
                                      )}
                                    </div>

                                    <span className="text-[10px] font-medium text-[#111111] dark:text-slate-200 mt-1 truncate max-w-full px-1 text-center">
                                      {item.meanings[0]}
                                    </span>
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </section>
                );
              })}

              {/* Load More Button */}
              {hasMore && (
                <div className="pt-4 text-center">
                  <button
                    onClick={loadMore}
                    disabled={isLoading}
                    className="inline-flex items-center justify-center space-x-2 rounded-xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#141416] px-6 py-3 text-xs font-bold text-[#111111] dark:text-slate-200 hover:bg-[#efeaf0] dark:hover:bg-white/10 dark:hover:bg-[#222226] transition-all shadow-xs"
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin text-[#111111] dark:text-white" />
                        <span>Loading next batch...</span>
                      </>
                    ) : (
                      <>
                        <ChevronDown className="h-4 w-4" />
                        <span>Load Next Batch ({kanjiList.length} of {totalCount.toLocaleString()})</span>
                      </>
                    )}
                  </button>
                </div>
              )}
            </div>
          )}

        </div>
      )}

    </div>
  );
}
