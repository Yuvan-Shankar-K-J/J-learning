'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { useAppStore } from '@/shared/lib/store';
import { VocabularyEntry, CurriculumCategory } from '@/types';
import { playJapaneseAudio } from '@/shared/lib/sound';
import { useSwipeGesture } from '@/shared/hooks/useSwipeGesture';
import { useDebouncedValue } from '@/shared/hooks/useDebouncedValue';
import { useEscapeKey } from '@/shared/hooks/useEscapeKey';
import AppSelect from '@/shared/components/AppSelect';
import LearningImage from '@/shared/components/LearningImage';
import VOCAB_CATEGORIES_DATA from '@/lib/data/vocab-categories.json';
import { getRealExampleSentences } from '@/shared/lib/sentence-engine';
import { getKidFriendlyWordPillars } from '@/shared/lib/learning-pillars';
import { groupTopicWordsIntoSubheadings } from '@/lib/vocab-subheadings';
import { 
  Search, 
  Volume2, 
  Bookmark, 
  BookmarkCheck, 
  Sparkles, 
  BookOpen, 
  ChevronDown,
  ChevronUp,
  ChevronLeft,
  ChevronRight,
  ArrowLeft,
  ArrowRight,
  Loader2,
  RotateCcw} from 'lucide-react';

const VOCAB_CATEGORIES: CurriculumCategory[] = VOCAB_CATEGORIES_DATA;

export default function VocabHub() {
  const { 
    selectedLevel, 
    setSelectedLevel, 
    showRomaji, 
    bookmarkedVocab, 
    toggleBookmarkVocab, 
    recordActivity,
    setSelectedKanjiForModal
  } = useAppStore();

  const [viewMode, setViewMode] = useState<'catalog' | 'detail'>('catalog');
  const [searchQuery, setSearchQuery] = useState('');
  const debouncedSearch = useDebouncedValue(searchQuery, 250);
  const [selectedTopic, setSelectedTopic] = useState<'ALL' | string>('ALL');
  const [collapsedTopics, setCollapsedTopics] = useState<Record<string, boolean>>({});

  // 1. Scroll Position Memory to prevent resetting to top on Back
  const catalogScrollPosRef = React.useRef<number>(0);

  // 2. Client-Side Query Cache for Catalog & Word Details
  const catalogCacheRef = React.useRef<Map<string, {
    items: VocabularyEntry[];
    total: number;
    baseTotal: number;
    categoryCounts: Record<string, number>;
    hasMore: boolean;
    offset: number;
  }>>(new Map());

  const wordDetailsCacheRef = React.useRef<Map<string, VocabularyEntry>>(new Map());

  // 3. Bottom Sentinel Ref for Infinite Lazy Loading
  const sentinelRef = React.useRef<HTMLDivElement | null>(null);

  const [vocabList, setVocabList] = useState<VocabularyEntry[]>([]);
  const [totalCount, setTotalCount] = useState<number>(22443);
  const [baseTotal, setBaseTotal] = useState<number>(22443);
  const [categoryCounts, setCategoryCounts] = useState<Record<string, number>>({});
  const [hasMore, setHasMore] = useState(true);
  const [offset, setOffset] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [activeVocab, setActiveVocab] = useState<VocabularyEntry | null>(null);
  const [detailTab, setDetailTab] = useState<'overview' | 'examples'>('overview');
  const [revealedSentences, setRevealedSentences] = useState<Record<number, boolean>>({});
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

  const detailSwipeHandlers = useSwipeGesture({
    onSwipeRight: () => {
      shouldRestoreScrollRef.current = true;
      setViewMode('catalog');
    },
    enabled: viewMode === 'detail',
  });

  // Fetch when level, topic, or search changes (checking client-side cache first)
  useEffect(() => {
    let isCancelled = false;
    const cacheKey = `${selectedLevel}_${selectedTopic}_${debouncedSearch.trim()}`;

    // Instant response from cache if available
    if (catalogCacheRef.current.has(cacheKey)) {
      const cached = catalogCacheRef.current.get(cacheKey)!;
      setVocabList(cached.items);
      setTotalCount(cached.total);
      setBaseTotal(cached.baseTotal);
      setCategoryCounts(cached.categoryCounts);
      setHasMore(cached.hasMore);
      setOffset(cached.offset);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);

    const params = new URLSearchParams();
    if (selectedLevel !== 'ALL') params.set('level', selectedLevel);
    if (selectedTopic !== 'ALL') params.set('chapter', selectedTopic);
    if (debouncedSearch.trim()) params.set('search', debouncedSearch.trim());
    params.set('limit', selectedTopic === 'ALL' ? '48' : '200');
    params.set('offset', '0');

    fetch(`/api/vocabulary?${params.toString()}`)
      .then(res => res.json())
      .then(data => {
        if (!isCancelled) {
          const items = data.items || [];
          const total = data.total || 0;
          const baseTotal = data.baseTotal || data.total || 0;
          const categoryCounts = data.categoryCounts || {};
          const hasMore = data.hasMore || false;
          const nextOffset = 48;

          setVocabList(items);
          setTotalCount(total);
          setBaseTotal(baseTotal);
          setCategoryCounts(categoryCounts);
          setHasMore(hasMore);
          setOffset(nextOffset);

          // Save to cache
          catalogCacheRef.current.set(cacheKey, {
            items,
            total,
            baseTotal,
            categoryCounts,
            hasMore,
            offset: nextOffset
          });

          if (items.length > 0 && !activeVocab) {
            setActiveVocab(items[0]);
          }
          setIsLoading(false);
        }
      })
      .catch(err => {
        console.error('Failed to load vocabulary', err);
        setIsLoading(false);
      });

    return () => {
      isCancelled = true;
    };
  }, [selectedLevel, selectedTopic, debouncedSearch]);

  const loadMore = () => {
    if (isLoading || !hasMore) return;
    setIsLoading(true);

    const params = new URLSearchParams();
    if (selectedLevel !== 'ALL') params.set('level', selectedLevel);
    if (selectedTopic !== 'ALL') params.set('chapter', selectedTopic);
    if (debouncedSearch.trim()) params.set('search', debouncedSearch.trim());
    params.set('limit', selectedTopic === 'ALL' ? '48' : '200');
    params.set('offset', String(offset));

    fetch(`/api/vocabulary?${params.toString()}`)
      .then(res => res.json())
      .then(data => {
        const newItems = data.items || [];
        const nextOffset = offset + 48;
        const newHasMore = data.hasMore || false;

        setVocabList(prev => {
          const updated = [...prev, ...newItems];
          const cacheKey = `${selectedLevel}_${selectedTopic}_${debouncedSearch.trim()}`;
          const existing = catalogCacheRef.current.get(cacheKey);
          if (existing) {
            catalogCacheRef.current.set(cacheKey, {
              ...existing,
              items: updated,
              offset: nextOffset,
              hasMore: newHasMore
            });
          }
          return updated;
        });

        setHasMore(newHasMore);
        setOffset(nextOffset);
        setIsLoading(false);
      })
      .catch(err => {
        console.error('Failed to load more vocabulary', err);
        setIsLoading(false);
      });
  };

  // Automatic Lazy Loading on scroll via IntersectionObserver
  useEffect(() => {
    if (!sentinelRef.current || !hasMore || isLoading || viewMode !== 'catalog') return;

    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        loadMore();
      }
    }, {
      rootMargin: '400px'
    });

    observer.observe(sentinelRef.current);
    return () => observer.disconnect();
  }, [hasMore, isLoading, viewMode, offset, selectedLevel, selectedTopic, debouncedSearch]);

  const handleSelect = async (vocab: VocabularyEntry) => {
    // Save catalog scroll position before entering detail view
    if (typeof window !== 'undefined') {
      catalogScrollPosRef.current = window.scrollY;
    }
    setActiveVocab(vocab);
    setViewMode('detail');
    playJapaneseAudio(vocab.word);
    recordActivity({
      tab: 'vocab',
      itemTitle: `Vocab: ${vocab.globalNumberStr || ''} ${vocab.word} (${vocab.meanings[0]})`,
      itemId: vocab.id,
      level: vocab.jlpt
    });
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }

    // On-demand sentence resolver: fetch full 10 bespoke sentences if not already loaded
    const existingSentences = vocab.exampleSentences || (vocab as any).examples;
    if (!existingSentences || existingSentences.length < 10) {
      if (wordDetailsCacheRef.current.has(vocab.id)) {
        setActiveVocab(wordDetailsCacheRef.current.get(vocab.id)!);
      } else {
        try {
          const res = await fetch(`/api/vocabulary?id=${vocab.id}&level=${vocab.jlpt}`);
          const data = await res.json();
          if (data.item) {
            wordDetailsCacheRef.current.set(vocab.id, data.item);
            setActiveVocab(data.item);
          }
        } catch (err) {
          console.error('Failed to fetch word details', err);
        }
      }
    }
  };

  const handleBackToCatalog = () => {
    setViewMode('catalog');
    // Restore exact catalog scroll position seamlessly
    if (typeof window !== 'undefined') {
      requestAnimationFrame(() => {
        window.scrollTo({ top: catalogScrollPosRef.current, behavior: 'instant' });
      });
    }
  };

  const toggleTopicCollapse = (catId: string) => {
    setCollapsedTopics(prev => ({
      ...prev,
      [catId]: !prev[catId]
    }));
  };

  const expandAllTopics = () => setCollapsedTopics({});
  const collapseAllTopics = () => {
    const allCollapsed: Record<string, boolean> = {};
    for (const c of VOCAB_CATEGORIES) {
      allCollapsed[c.id] = true;
    }
    setCollapsedTopics(allCollapsed);
  };

  useEscapeKey(handleBackToCatalog, viewMode === 'detail');

  const currentIndex = vocabList.findIndex(v => v.id === activeVocab?.id);
  const prevVocab = currentIndex > 0 ? vocabList[currentIndex - 1] : null;
  const nextVocab = currentIndex >= 0 && currentIndex < vocabList.length - 1 ? vocabList[currentIndex + 1] : null;

  // Group current vocab by topic for structured headings
  const groupedVocabByTopic = useMemo(() => {
    const map = new Map<string, VocabularyEntry[]>();
    for (const cat of VOCAB_CATEGORIES) {
      map.set(cat.id, []);
    }
    for (const item of vocabList) {
      const cid = item.categoryId || 'vocab_cat_14_grammar_abstract';
      if (!map.has(cid)) {
        map.set(cid, []);
      }
      map.get(cid)!.push(item);
    }
    return map;
  }, [vocabList]);

  return (
    <div className="space-y-6">
      
      {/* ========================================================================= */}
      {/* SCENARIO A: DEDICATED SEPARATE WORD PAGE (FULL DETAILS + BACK BUTTON)     */}
      {/* ========================================================================= */}
      {viewMode === 'detail' && activeVocab && (
        <div {...detailSwipeHandlers} className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-200">
          
          {/* Top Sticky Header with Back Button & Breadcrumbs */}
          <div className="sticky top-14 z-30 -mx-3 sm:-mx-6 px-3 sm:px-6 py-3 bg-white dark:bg-[#141416] backdrop-blur-md border-b border-black/10 dark:border-white/15 flex items-center justify-between gap-3 shadow-xs transition-colors">
            
            <div className="flex items-center space-x-3 min-w-0">
              <button
                onClick={handleBackToCatalog}
                className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#141416] text-xs font-bold text-[#111111] dark:text-indigo-50 hover:bg-[#f4f1f6] dark:hover:bg-white/10 hover:text-[#111111] dark:hover:text-white dark:hover:bg-slate-750 dark:hover:text-[#111111] dark:text-white transition-all shadow-xs shrink-0 active:scale-95"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Back to Vocabulary Hub</span>
              </button>

              <div className="hidden sm:flex items-center space-x-1.5 text-xs text-[#111111] dark:text-slate-200 truncate">
                <span>Vocabulary</span>
                <span>/</span>
                <span className="font-semibold text-[#111111] dark:text-slate-200">
                  {activeVocab.globalNumberStr || `#${currentIndex + 1}`}
                </span>
                <span>/</span>
                <span translate="no" className="notranslate font-jp text-base font-bold text-[#111111] dark:text-white">
                  {activeVocab.word}
                </span>
                <span className="text-[#111111]">({activeVocab.meanings.join(', ')})</span>
              </div>
            </div>

            {/* Quick Actions & Prev/Next Navigator */}
            <div className="flex items-center space-x-2 shrink-0">
              <button
                onClick={() => toggleBookmarkVocab(activeVocab.id)}
                className={`p-2 rounded-xl border transition-all ${
                  (bookmarkedVocab || []).includes(activeVocab.id)
                    ? 'border-[#6d5dfc] lg:border-[#111111]/40 dark:border-white/40 bg-[#f7f4f7] text-[#111111] dark:bg-black/5 dark:bg-white/10 dark:text-white dark:border-[#111111] dark:border-white/40'
                    : 'border-black/10 dark:border-white/15 bg-white dark:bg-[#141416] text-[#6a6670] hover:text-[#111111] dark:hover:text-slate-200'
                }`}
                title={(bookmarkedVocab || []).includes(activeVocab.id) ? 'Remove Bookmark' : 'Bookmark Word'}
              >
                <Bookmark className="h-4 w-4" />
              </button>

              <button
                onClick={() => prevVocab && handleSelect(prevVocab)}
                disabled={!prevVocab}
                title={prevVocab ? `Previous: ${prevVocab.word}` : 'No previous word'}
                className="flex items-center space-x-1 px-2.5 py-1.5 rounded-lg border border-black/10 dark:border-white/15 bg-[#f7f4f7] dark:bg-white/10 text-xs font-semibold text-[#111111] dark:text-slate-200 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[#efeaf0] dark:hover:bg-white/10 dark:hover:bg-[#2a2a2e] transition-colors"
              >
                <ChevronLeft className="h-4 w-4" />
                <span className="hidden sm:inline">Prev</span>
              </button>

              <button
                onClick={() => nextVocab && handleSelect(nextVocab)}
                disabled={!nextVocab}
                title={nextVocab ? `Next: ${nextVocab.word}` : 'No next word'}
                className="flex items-center space-x-1 px-2.5 py-1.5 rounded-lg border border-black/10 dark:border-white/15 bg-[#f7f4f7] dark:bg-white/10 text-xs font-semibold text-[#111111] dark:text-slate-200 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[#efeaf0] dark:hover:bg-white/10 dark:hover:bg-[#2a2a2e] transition-colors"
              >
                <span className="hidden sm:inline">Next</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

          </div>

          {/* Clean Word Detail Studio */}
          {(() => {
            const wordPillars = getKidFriendlyWordPillars(activeVocab);
            const realSentences =
              activeVocab.exampleSentences && activeVocab.exampleSentences.length > 0
                ? activeVocab.exampleSentences
                : (activeVocab as any).examples && (activeVocab as any).examples.length > 0
                  ? (activeVocab as any).examples
                  : getRealExampleSentences(activeVocab);
            const kanjis = Array.from(
              new Set(activeVocab.word.match(/[\u4e00-\u9faf]/g) || []),
            );

            return (
              <div className="rounded-[28px] border border-stone-200/80 dark:border-white/10 bg-white dark:bg-[#1E1E20] p-5 sm:p-8 space-y-6 shadow-xs transition-colors">
                {/* 1. Clean Hero */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 pb-6 border-b border-stone-200/70 dark:border-white/10">
                  <div className="space-y-2.5">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="rounded-full bg-[#E8633A] text-white px-2.5 py-0.5 font-bold">
                        {activeVocab.globalNumberStr || `#${currentIndex + 1}`}
                      </span>
                      <span className="rounded-full bg-stone-100 dark:bg-white/10 px-2.5 py-0.5 font-bold text-[#181814] dark:text-white">
                        {activeVocab.jlpt}
                      </span>
                      {activeVocab.partOfSpeech && (
                        <span className="text-stone-500 dark:text-stone-400 font-medium">
                          {activeVocab.partOfSpeech}
                        </span>
                      )}
                      {activeVocab.categoryTitle && (
                        <span className="text-stone-500 dark:text-stone-400 font-medium">
                          · {activeVocab.categoryTitle}
                        </span>
                      )}
                    </div>

                    <div className="flex items-baseline flex-wrap gap-3">
                      <h1
                        translate="no"
                        className="notranslate font-jp text-3xl sm:text-5xl font-black text-[#181814] dark:text-white tracking-tight"
                      >
                        {activeVocab.word}
                      </h1>
                      <span
                        translate="no"
                        className="notranslate font-jp text-lg sm:text-xl font-bold text-stone-500 dark:text-stone-300"
                      >
                        {activeVocab.reading}
                      </span>
                      {showRomaji && (
                        <span className="text-sm font-medium text-stone-400 italic">
                          /{activeVocab.romaji}/
                        </span>
                      )}
                    </div>

                    <p className="text-base sm:text-lg font-bold text-[#181814] dark:text-stone-200 capitalize">
                      {activeVocab.meanings.join(', ')}
                    </p>

                    {kanjis.length > 0 && (
                      <div className="flex flex-wrap items-center gap-1.5 pt-1">
                        {kanjis.map((k) => (
                          <button
                            key={k}
                            type="button"
                            onClick={() => setSelectedKanjiForModal(k)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#F5F5F6] dark:bg-white/10 hover:bg-[#E8633A]/10 text-xs font-bold text-[#181814] dark:text-white transition cursor-pointer"
                            title={`Inspect kanji ${k}`}
                          >
                            <span className="text-[10px] text-stone-500 uppercase">
                              Kanji
                            </span>
                            <span translate="no" className="notranslate font-jp font-black">
                              {k}
                            </span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="flex flex-col items-start sm:items-end gap-3 shrink-0 self-start sm:self-center">
                    {activeVocab.imageUrl && (
                      <LearningImage
                        src={activeVocab.imageUrl}
                        alt={activeVocab.meanings?.[0] || activeVocab.word}
                        className="w-24 h-24 sm:w-28 sm:h-28"
                      />
                    )}
                    <button
                      type="button"
                      onClick={() => playJapaneseAudio(activeVocab.word)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#E8633A] hover:bg-[#D5552E] text-white text-xs font-bold shadow-xs transition cursor-pointer shrink-0"
                    >
                      <Volume2 className="h-4 w-4" />
                      <span>Pronounce</span>
                    </button>
                  </div>
                </div>

                {/* 2. Clean Pill Tabs */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="inline-flex items-center gap-1 p-1 rounded-2xl bg-[#F5F5F6] dark:bg-white/5 border border-stone-200/70 dark:border-white/10">
                    <button
                      type="button"
                      onClick={() => setDetailTab('overview')}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                        detailTab === 'overview'
                          ? 'bg-white dark:bg-[#2A2A2D] text-[#181814] dark:text-white shadow-xs'
                          : 'text-stone-500 dark:text-stone-400 hover:text-[#181814]'
                      }`}
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Overview &amp; Usage</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setDetailTab('examples')}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                        detailTab === 'examples'
                          ? 'bg-white dark:bg-[#2A2A2D] text-[#181814] dark:text-white shadow-xs'
                          : 'text-stone-500 dark:text-stone-400 hover:text-[#181814]'
                      }`}
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>Examples ({realSentences.length})</span>
                    </button>
                  </div>

                  {detailTab === 'examples' && realSentences.length > 0 && (
                    <button
                      type="button"
                      onClick={() => {
                        const anyHidden = realSentences.some(
                          (_: any, i: number) => !revealedSentences[i],
                        );
                        const next: Record<number, boolean> = {};
                        realSentences.forEach((_: any, i: number) => {
                          next[i] = anyHidden;
                        });
                        setRevealedSentences(next);
                      }}
                      className="text-xs font-bold text-[#E8633A] hover:underline cursor-pointer"
                    >
                      {realSentences.some((_: any, i: number) => !revealedSentences[i])
                        ? 'Reveal all translations'
                        : 'Hide all translations'}
                    </button>
                  )}
                </div>

                {/* 3. Tab Content */}
                {detailTab === 'overview' && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="rounded-2xl bg-[#F5F5F6] dark:bg-white/5 p-5 border border-stone-200/70 dark:border-white/10 space-y-1.5">
                        <p className="text-[11px] font-bold uppercase tracking-wider text-[#E8633A]">
                          Origin &amp; Context
                        </p>
                        <p className="text-sm font-bold text-[#181814] dark:text-white">
                          Why is this word here?
                        </p>
                        <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-300 leading-relaxed">
                          {wordPillars.whyIsItThere}
                        </p>
                      </div>

                      <div className="rounded-2xl bg-[#F5F5F6] dark:bg-white/5 p-5 border border-stone-200/70 dark:border-white/10 space-y-1.5">
                        <p className="text-[11px] font-bold uppercase tracking-wider text-[#E8633A]">
                          Situation
                        </p>
                        <p className="text-sm font-bold text-[#181814] dark:text-white">
                          Where should we use it?
                        </p>
                        <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-300 leading-relaxed">
                          {wordPillars.whereToUse}
                        </p>
                      </div>

                      <div className="rounded-2xl bg-[#F5F5F6] dark:bg-white/5 p-5 border border-stone-200/70 dark:border-white/10 space-y-1.5">
                        <p className="text-[11px] font-bold uppercase tracking-wider text-[#E8633A]">
                          Purpose
                        </p>
                        <p className="text-sm font-bold text-[#181814] dark:text-white">
                          What does it express?
                        </p>
                        <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-300 leading-relaxed">
                          {wordPillars.whatIsPurpose}
                        </p>
                      </div>
                    </div>

                    {activeVocab.nuanceNotes && (
                      <div className="rounded-2xl bg-[#F5F5F6] dark:bg-white/5 p-5 border border-stone-200/70 dark:border-white/10 space-y-1.5">
                        <p className="text-[11px] font-bold uppercase tracking-wider text-[#E8633A]">
                          Usage Nuance
                        </p>
                        <p className="text-xs sm:text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
                          {activeVocab.nuanceNotes}
                        </p>
                      </div>
                    )}
                  </div>
                )}

                {detailTab === 'examples' && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                    {realSentences.map((ex: any, idx: number) => {
                      const isRevealed = Boolean(revealedSentences[idx]);
                      return (
                        <div
                          key={idx}
                          className="rounded-2xl border border-stone-200/80 dark:border-white/10 bg-[#F5F5F6] dark:bg-white/5 p-4 space-y-2.5"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="space-y-1">
                              {ex.contextNote && (
                                <span className="inline-block px-2 py-0.5 rounded-full bg-white dark:bg-white/10 text-[10px] font-bold text-stone-500 dark:text-stone-300">
                                  {ex.contextNote}
                                </span>
                              )}
                              <p
                                translate="no"
                                className="notranslate font-jp text-base font-bold text-[#181814] dark:text-white leading-relaxed"
                              >
                                {ex.japanese || ex.sentence}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() =>
                                playJapaneseAudio(ex.japanese || ex.sentence)
                              }
                              className="p-2 rounded-full bg-white dark:bg-[#1E1E20] border border-stone-200/80 dark:border-white/10 text-stone-600 dark:text-stone-300 hover:text-[#E8633A] shrink-0 cursor-pointer"
                              title="Pronounce sentence"
                            >
                              <Volume2 className="h-3.5 w-3.5" />
                            </button>
                          </div>

                          {isRevealed ? (
                            <div className="rounded-xl bg-white dark:bg-[#1E1E20] p-3 border border-stone-200/70 dark:border-white/10 space-y-1 text-xs">
                              {showRomaji && ex.romaji && (
                                <p className="italic text-stone-500 dark:text-stone-400">
                                  {ex.romaji}
                                </p>
                              )}
                              <p className="text-stone-700 dark:text-stone-200 font-medium">
                                {ex.english}
                              </p>
                              {ex.literalBreakdown && (
                                <p className="text-[11px] text-stone-400 pt-1 border-t border-stone-100 dark:border-white/10">
                                  {ex.literalBreakdown}
                                </p>
                              )}
                              <button
                                type="button"
                                onClick={() =>
                                  setRevealedSentences((prev) => ({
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
                                setRevealedSentences((prev) => ({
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
                      );
                    })}
                  </div>
                )}

            {/* Bottom Actions Bar */}
            <div className="pt-4 border-t border-black/10 dark:border-white/15 flex flex-col sm:flex-row items-center justify-between gap-3">
              <button
                onClick={handleBackToCatalog}
                className="flex items-center space-x-2 px-5 py-2.5 rounded-xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#141416] text-xs font-bold text-[#111111] dark:text-slate-200 hover:bg-[#efeaf0] dark:hover:bg-white/10 dark:hover:bg-slate-750 transition-colors shadow-xs w-full sm:w-auto justify-center"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Back to Vocabulary Hub</span>
              </button>

              <div className="flex items-center space-x-2 w-full sm:w-auto justify-end">
                {prevVocab && (
                  <button
                    onClick={() => handleSelect(prevVocab)}
                    className="flex-1 sm:flex-none flex items-center justify-center space-x-1.5 px-4 py-2.5 rounded-xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#141416] text-xs font-bold text-[#111111] dark:text-slate-200 hover:bg-[#efeaf0] dark:hover:bg-white/10 transition-colors"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    <span>Previous Word</span>
                  </button>
                )}

                {nextVocab && (
                  <button
                    onClick={() => handleSelect(nextVocab)}
                    className="flex-1 sm:flex-none flex items-center justify-center space-x-1.5 px-4 py-2.5 rounded-xl bg-[#E8633A] text-white text-xs font-bold shadow-md shadow-xs hover:scale-[1.02] transition-all"
                  >
                    <span>Next Word</span>
                    <ChevronRight className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>

          </div>
            );
          })()}
        </div>
      )}

      {/* ========================================================================= */}
      {/* SCENARIO B: VOCABULARY CATALOG (STRUCTURED BY 14 THEMATIC TOPICS)          */}
      {/* ========================================================================= */}
      {viewMode === 'catalog' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          
          {/* Top Banner / Search */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2.5 sm:gap-4 rounded-2xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#141416] p-3.5 sm:p-5 shadow-xs transition-colors">
            <div>
              <div className="hidden sm:flex items-center space-x-2">
                <span className="rounded-full bg-[#f4f1f6] dark:bg-white/10 px-2.5 py-0.5 text-xs font-bold text-[#111111] dark:text-white border border-[#E8633A]/25">
                  14-TOPIC VOCABULARY CURRICULUM
                </span>
                <span className="text-xs text-[#111111] dark:text-slate-200">22,443 Sequentially Numbered Words</span>
              </div>
              <h2 className="text-base sm:text-xl font-black text-[#111111] dark:text-white tracking-tight sm:mt-1">
                Vocabulary Hub
              </h2>
              <p className="hidden sm:block text-xs text-[#111111] dark:text-slate-200 max-w-3xl mt-0.5">
                Learn useful Japanese words. Pick a word to see its sound, meaning, and examples.
              </p>
            </div>

            {/* Search + Topic Filter */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 w-full md:w-auto">
              <div className="relative w-full sm:w-64">
                <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#111111] dark:text-slate-200" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Find a word, like 猫..."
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
                ariaLabel="Filter by Topic"
                value={selectedTopic}
                onChange={setSelectedTopic}
                className="w-full sm:w-60"
                options={[
                  {
                    value: 'ALL',
                    label: `All ${VOCAB_CATEGORIES.length} Topics (${baseTotal.toLocaleString()})`,
                  },
                  ...VOCAB_CATEGORIES.map((cat) => {
                    const count = categoryCounts[cat.id] || 0;
                    const label =
                      cat.id === 'vocab_cat_02_time_numbers'
                        ? 'Numbers & Counters'
                        : cat.id === 'vocab_cat_17_time_calendar'
                          ? 'Time & Calendar'
                          : cat.id === 'vocab_cat_15_action_verbs'
                            ? 'Action Verbs'
                            : cat.id === 'vocab_cat_16_descriptions_adjectives'
                              ? 'Descriptions & Adj.'
                              : cat.title.split(',')[0];
                    return {
                      value: cat.id,
                      label: `${cat.number}. ${label} (${count})`,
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
                Showing <strong className="text-[#111111] dark:text-white font-bold">{vocabList.length}</strong> of {totalCount.toLocaleString()} Words
              </span>
              <button
                onClick={expandAllTopics}
                className="px-2.5 py-1 rounded-lg border border-black/10 dark:border-white/15 text-[#111111] dark:text-slate-200 hover:bg-[#efeaf0] dark:hover:bg-white/10 dark:hover:bg-[#222226] text-[11px] font-semibold transition-all"
              >
                Expand All
              </button>
              <button
                onClick={collapseAllTopics}
                className="px-2.5 py-1 rounded-lg border border-black/10 dark:border-white/15 text-[#111111] dark:text-slate-200 hover:bg-[#efeaf0] dark:hover:bg-white/10 dark:hover:bg-[#222226] text-[11px] font-semibold transition-all"
              >
                Collapse All
              </button>
            </div>
          </div>



          {/* Grouped Topic Sections With Sequential Numbering */}
          {isLoading && vocabList.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-24 text-[#111111] dark:text-slate-200 space-y-2">
              <Loader2 className="h-6 w-6 animate-spin text-[#111111] dark:text-white" />
              <span className="text-xs">Loading structured vocabulary curriculum...</span>
            </div>
          ) : vocabList.length === 0 ? (
            <div className="p-12 text-center rounded-2xl border border-dashed border-black/10 dark:border-white/15 bg-white dark:bg-[#141416]/50">
              <RotateCcw className="w-8 h-8 mx-auto text-[#6a6670] mb-3" />
              <h3 className="text-base font-bold text-[#111111] dark:text-slate-200">No vocabulary words match your filters</h3>
              <p className="text-sm text-[#111111] mt-1 max-w-sm mx-auto">
                Try clearing your search query or switching JLPT level to &quot;ALL&quot;.
              </p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedLevel('ALL');
                  setSelectedTopic('ALL');
                }}
                className="mt-4 px-4 py-2 rounded-xl bg-[#E8633A] hover:bg-[#D5552E] text-white text-xs font-semibold transition-all"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="space-y-8">
              {VOCAB_CATEGORIES.map((cat) => {
                const topicWords = groupedVocabByTopic.get(cat.id) || [];
                if (selectedTopic !== 'ALL' && selectedTopic !== cat.id) return null;
                if (topicWords.length === 0 && selectedTopic === 'ALL') return null;

                const isCollapsed = collapsedTopics[cat.id];

                return (
                  <section 
                    key={cat.id} 
                    id={cat.id}
                    className="rounded-3xl border border-black/10 dark:border-white/15/90 bg-white/70 dark:bg-[#141416] overflow-hidden shadow-xs transition-all"
                  >
                    {/* Topic Header Banner */}
                    <div 
                      onClick={() => toggleTopicCollapse(cat.id)}
                      className="flex items-center justify-between p-4 sm:p-5 border-b border-black/5 dark:border-white/15 cursor-pointer select-none bg-gradient-to-r from-slate-50/70 to-transparent dark:from-slate-800/30 dark:to-transparent hover:bg-[#efeaf0] dark:hover:bg-white/10 dark:hover:bg-[#222226]/50 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <span className="flex items-center justify-center w-9 h-9 rounded-xl bg-[#E8633A] text-white dark:bg-white dark:text-[#111111] font-black text-sm shadow-xs">
                          {cat.number}
                        </span>
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="text-base font-black text-[#111111] dark:text-white tracking-tight">
                              Topic {cat.number}: {cat.title}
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
                          {topicWords.length} Words
                        </span>
                        <button className="text-[#6a6670] hover:text-[#3d3a44] dark:hover:text-slate-200 p-1">
                          {isCollapsed ? <ChevronDown className="w-5 h-5" /> : <ChevronUp className="w-5 h-5" />}
                        </button>
                      </div>
                    </div>

                    {/* Topic Cards Grid Grouped by Specific Sub-Headings */}
                    {!isCollapsed && (
                      <div className="p-4 sm:p-5 space-y-6">
                        {groupTopicWordsIntoSubheadings(cat.id, topicWords).map((subGroup) => (
                          <div key={subGroup.title} className="space-y-3">
                            <div className="flex items-center justify-between border-b border-black/10 dark:border-white/10 pb-1.5">
                              <h4 className="text-xs sm:text-sm font-black text-[#111111] dark:text-white tracking-tight">
                                {subGroup.title}
                              </h4>
                              <span className="text-[11px] font-bold text-[#6a6670] dark:text-slate-400">
                                {subGroup.items.length} {subGroup.items.length === 1 ? 'word' : 'words'}
                              </span>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5">
                              {subGroup.items.map((item, itemIdx) => {
                            const isBookmarked = (bookmarkedVocab || []).includes(item.id);
                            return (
                              <div
                                key={`${item.id}_${itemIdx}`}
                                onClick={() => handleSelect(item)}
                                className="group relative flex flex-col justify-between rounded-2xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#1a1a1d] p-4 hover:border-[#111111] dark:hover:border-white dark:hover:border-[#111111] dark:border-white hover:shadow-md dark:hover:shadow-xs transition-all cursor-pointer"
                              >
                                <div>
                                  <div className="flex items-center justify-between mb-2">
                                    <div className="flex items-center space-x-1.5">
                                      <span className="text-[9px] font-black text-[#111111] dark:text-slate-200">
                                        {item.globalNumberStr || `#${item.globalIndex || ''}`}
                                      </span>
                                      <span className="text-[10px] font-bold text-[#111111] dark:text-slate-200 uppercase px-1.5 py-0.5 rounded bg-[#f7f4f7] dark:bg-white/10 border border-black/10 dark:border-white/15">
                                        {item.jlpt} • {item.partOfSpeech}
                                      </span>
                                    </div>
                                    {isBookmarked && (
                                      <BookmarkCheck className="h-4 w-4 text-[#111111] dark:text-white dark:text-white" />
                                    )}
                                  </div>

                                  <div className="flex items-baseline space-x-2">
                                    <span translate="no" className="notranslate font-jp text-xl font-black text-[#111111] dark:text-white group-hover:text-[#111111] dark:hover:text-white dark:group-hover:text-[#111111] dark:text-white transition-colors">
                                      {item.word}
                                    </span>
                                    <span translate="no" className="notranslate font-jp text-xs text-[#6a6670]">
                                      ({item.reading})
                                    </span>
                                  </div>

                                  {showRomaji && (
                                    <div className="text-[11px] font-bold text-[#3d3a44] dark:text-slate-200 mt-0.5">
                                      /{item.romaji}/
                                    </div>
                                  )}

                                  <div className="text-xs text-[#111111] dark:text-slate-200 mt-1 line-clamp-2 leading-relaxed">
                                    {item.meanings.join(', ')}
                                  </div>
                                </div>

                                <div className="pt-3 mt-3 border-t border-black/5 dark:border-white/15 flex items-center justify-between text-[11px]">
                                  <span className="text-[#6a6670]">
                                    {item.exampleSentences?.length || 3} Examples
                                  </span>
                                  <span className="font-bold text-[#111111] dark:text-white group-hover:translate-x-1 transition-transform flex items-center gap-1">
                                    <span>Study Word</span>
                                    <ArrowRight className="h-3 w-3" />
                                  </span>
                                </div>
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

              {/* Auto Lazy-Loading Sentinel */}
              <div ref={sentinelRef} className="h-10 w-full pointer-events-none" />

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
                        <span>Load Next Batch ({vocabList.length} of {totalCount.toLocaleString()})</span>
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
