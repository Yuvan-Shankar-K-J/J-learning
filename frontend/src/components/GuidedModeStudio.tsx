'use client';

import { useState, useMemo, useEffect, useCallback } from 'react';
import { useAppStore } from '@/shared/lib/store';
import { EASY_JAPANESE_BOOK, BookChapter, BookPage } from '@/lib/book';
import { playJapaneseAudio } from '@/shared/lib/sound';
import { useSwipeGesture } from '@/shared/hooks/useSwipeGesture';
import { CatalogBridgePanel, TimedMockExamPanel, FreeOutputPanel } from '@/components/BookMasteryWidgets';
import AppSelect from '@/shared/components/AppSelect';
import {
  Volume2,
  Eye,
  EyeOff,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Headphones,
  BookOpen,
  RotateCcw,
  AlertTriangle,
  Lightbulb,
  Bookmark,
  List,
  Sparkles,
  Search,
  X,
} from 'lucide-react';

type BookLeaf =
  | {
      kind: 'page';
      chapter: BookChapter;
      chapterPageIndex: number;
      page: BookPage;
      globalPage: number;
    }
  | {
      kind: 'review';
      chapter: BookChapter;
      globalPage: number;
    };

export default function GuidedModeStudio() {
  const {
    guidedCompletedIds,
    completeGuidedSession,
    setEncyclopediaMode,
    srsDeck,
    recordReview,
    bookViewMode,
    bookLeafIndex,
    hasVisitedBook,
    setBookPosition,
    setPlacementCompleted,
  } = useAppStore();

  const viewMode = bookViewMode;
  const [previousView, setPreviousView] = useState<'cover' | 'toc' | 'book' | 'appendix'>('cover');
  const [showPlacementModal, setShowPlacementModal] = useState(false);
  const [placementAnswers, setPlacementAnswers] = useState<{
    hiragana?: boolean;
    katakana?: boolean;
    particles?: boolean;
  }>({});

  const setViewMode = useCallback(
    (nextView: 'cover' | 'toc' | 'book' | 'appendix') => {
      setBookPosition(nextView);
    },
    [setBookPosition]
  );

  const setLeafIndex = useCallback(
    (nextIdx: number) => {
      setBookPosition('book', nextIdx);
    },
    [setBookPosition]
  );

  const navigateToView = useCallback(
    (nextView: 'cover' | 'toc' | 'book' | 'appendix') => {
      setPreviousView(viewMode);
      setBookPosition(nextView);
    },
    [viewMode, setBookPosition]
  );
  const [jumpPageInput, setJumpPageInput] = useState('');
  const [allowAdvancedRomaji, setAllowAdvancedRomaji] = useState(false);
  const [showFurigana, setShowFurigana] = useState(true);
  const [isMobileViewport, setIsMobileViewport] = useState(false);
  const [tocVolumeFilter, setTocVolumeFilter] = useState<number | 'all'>('all');
  const [tocSearchQuery, setTocSearchQuery] = useState('');
  const [tocBookmarkedOnly, setTocBookmarkedOnly] = useState(false);
  const [audioSpeed, setAudioSpeed] = useState<0.75 | 1 | 1.25>(1);
  const [appendixTab, setAppendixTab] = useState<'srs' | 'reference'>('srs');
  const [bookmarkedChapterIds, setBookmarkedChapterIds] = useState<string[]>(() => {
    if (typeof window === 'undefined') return [];
    try {
      const saved = window.localStorage.getItem('easy_japanese_bookmarks_v1');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const toggleChapterBookmark = useCallback((chapterId: string) => {
    setBookmarkedChapterIds((prev) => {
      const next = prev.includes(chapterId)
        ? prev.filter((id) => id !== chapterId)
        : [...prev, chapterId];
      try {
        window.localStorage.setItem('easy_japanese_bookmarks_v1', JSON.stringify(next));
      } catch {}
      return next;
    });
  }, []);

  const playBookAudio = useCallback(
    (text: string, baseRate = 0.85) => {
      playJapaneseAudio(text, { rate: Number((baseRate * audioSpeed).toFixed(2)) });
    },
    [audioSpeed]
  );

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(max-width: 1023px)');
    const update = () => setIsMobileViewport(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  // Interactive page state keyed by globalPage so left/right spread pages never collide
  const [revealedKeys, setRevealedKeys] = useState<Record<string, boolean>>({});
  const [fillAnswers, setFillAnswers] = useState<Record<string, string>>({});
  const [readingAnswers, setReadingAnswers] = useState<Record<string, string>>({});
  const [selectedTiles, setSelectedTiles] = useState<Record<string, number[]>>({});
  const [orderChecked, setOrderChecked] = useState<Record<string, boolean>>({});
  const [reviewCheckState, setReviewCheckState] = useState<
    Record<string, { solved?: boolean; hint?: string | null }>
  >({});

  // Appendix SRS state
  const [reviewRevealed, setReviewRevealed] = useState(false);

  // Flatten the 338-chapter book into sequential BookLeaves
  const { bookLeaves, chapterStartLeaf, parts } = useMemo(() => {
    const leaves: BookLeaf[] = [];
    const startMap = new Map<string, number>();
    const partMap = new Map<number, { partTitle: string; chapters: BookChapter[] }>();

    for (const ch of EASY_JAPANESE_BOOK) {
      startMap.set(ch.id, leaves.length);
      if (!partMap.has(ch.partNumber)) {
        partMap.set(ch.partNumber, { partTitle: ch.partTitle, chapters: [] });
      }
      partMap.get(ch.partNumber)!.chapters.push(ch);

      ch.pages.forEach((p, idx) => {
        leaves.push({
          kind: 'page',
          chapter: ch,
          chapterPageIndex: idx,
          page: p,
          globalPage: leaves.length + 1,
        });
      });

      if (ch.quickCheck.length > 0) {
        leaves.push({
          kind: 'review',
          chapter: ch,
          globalPage: leaves.length + 1,
        });
      }
    }

    return {
      bookLeaves: leaves,
      chapterStartLeaf: startMap,
      parts: Array.from(partMap.entries()).map(([partNumber, val]) => ({ partNumber, ...val })),
    };
  }, []);

  const leafIndex = Math.min(bookLeafIndex, Math.max(0, bookLeaves.length - 1));

  const nextRecommendedChapter = useMemo(() => {
    return EASY_JAPANESE_BOOK.find((ch) => !guidedCompletedIds.includes(ch.id)) || EASY_JAPANESE_BOOK[0];
  }, [guidedCompletedIds]);

  const chaptersWithItems = useMemo(
    () =>
      EASY_JAPANESE_BOOK.filter((ch) =>
        ch.pages.some((p) => p.kind === 'items' || p.kind === 'dialogue' || p.kind === 'builder')
      ),
    []
  );
  const [loungeChapterId, setLoungeChapterId] = useState<string>(
    chaptersWithItems[0]?.id || EASY_JAPANESE_BOOK[0].id
  );

  const dueCards = useMemo(() => {
    const now = Date.now();
    return Object.values(srsDeck || {}).filter((item) => item && item.nextReviewDate <= now);
  }, [srsDeck]);
  const allLearnedCards = useMemo(() => Object.values(srsDeck || {}), [srsDeck]);

  const loungeChapter = chaptersWithItems.find((c) => c.id === loungeChapterId) || chaptersWithItems[0];
  const loungeItems = useMemo(() => {
    if (!loungeChapter) return [];
    const list: Array<{ id: string; japanese: string; english: string }> = [];
    for (const p of loungeChapter.pages) {
      if (p.kind === 'items') {
        p.items.forEach((it) => list.push({ id: it.id, japanese: it.japanese, english: it.english }));
      } else if (p.kind === 'dialogue') {
        p.lines.forEach((l, idx) =>
          list.push({ id: `${loungeChapter.id}_l_${idx}`, japanese: l.japanese, english: l.english })
        );
      } else if (p.kind === 'builder') {
        p.examples.forEach((e, idx) =>
          list.push({ id: `${loungeChapter.id}_e_${idx}`, japanese: e.japanese, english: e.english })
        );
      }
    }
    return list;
  }, [loungeChapter]);

  const markChapterCompleted = useCallback(
    (chapter: BookChapter) => {
      if (guidedCompletedIds.includes(chapter.id)) return;
      const collectedItems: Array<{
        id: string;
        target: string;
        meaning: string;
        romaji: string;
        type: 'kana' | 'vocab';
      }> = [];
      for (const p of chapter.pages) {
        if (p.kind === 'items') {
          for (const it of p.items) {
            collectedItems.push({
              id: it.id,
              target: it.japanese,
              meaning: it.english,
              romaji: it.romaji,
              type: p.itemType === 'kana' ? 'kana' : 'vocab',
            });
          }
        }
      }
      completeGuidedSession(chapter.id, collectedItems);
    },
    [guidedCompletedIds, completeGuidedSession]
  );

  const openAtChapter = (chapter: BookChapter) => {
    const targetIdx = chapterStartLeaf.get(chapter.id) ?? 0;
    const aligned = isMobileViewport ? targetIdx : targetIdx - (targetIdx % 2);
    setPreviousView(viewMode);
    setBookPosition('book', aligned);
    if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePlacementFinish = () => {
    const { hiragana, katakana, particles } = placementAnswers;
    let targetId = 'v1_l01_three_scripts';
    if (hiragana && katakana && particles) {
      targetId = 'v2_l24_verb_groups';
    } else if (hiragana && particles && !katakana) {
      targetId = 'v2_l21_katakana_1';
    } else if (hiragana && !particles) {
      targetId = 'v1_l12_sentence_blueprint';
    }
    const targetChapter = EASY_JAPANESE_BOOK.find((ch) => ch.id === targetId) || EASY_JAPANESE_BOOK[0];
    setPlacementCompleted(true);
    setShowPlacementModal(false);
    openAtChapter(targetChapter);
  };

  // Single page on mobile (<1024px), 2-page spread on desktop
  const spreadStart = isMobileViewport ? leafIndex : leafIndex - (leafIndex % 2);
  const leftLeaf = bookLeaves[spreadStart] || null;
  const rightLeaf = isMobileViewport ? null : bookLeaves[spreadStart + 1] || null;
  const pageStep = isMobileViewport ? 1 : 2;

  const turnNextSpread = useCallback(() => {
    if (leftLeaf) markChapterCompleted(leftLeaf.chapter);
    if (rightLeaf) markChapterCompleted(rightLeaf.chapter);
    if (spreadStart + pageStep < bookLeaves.length) {
      setLeafIndex(spreadStart + pageStep);
      if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [leftLeaf, rightLeaf, spreadStart, pageStep, bookLeaves.length, markChapterCompleted, setLeafIndex]);

  const turnPrevSpread = useCallback(() => {
    if (spreadStart - pageStep >= 0) {
      setLeafIndex(spreadStart - pageStep);
      if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setViewMode('toc');
    }
  }, [spreadStart, pageStep, setLeafIndex, setViewMode]);

  // Keyboard arrow support for turning book pages
  useEffect(() => {
    if (viewMode !== 'book') return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') turnNextSpread();
      if (e.key === 'ArrowLeft') turnPrevSpread();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [viewMode, turnNextSpread, turnPrevSpread]);

  const bookSwipeHandlers = useSwipeGesture({
    onSwipeLeft: turnNextSpread,
    onSwipeRight: turnPrevSpread,
    enabled: viewMode === 'book',
  });

  const toggleReveal = (key: string) => {
    setRevealedKeys((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  // Render the inside of a single BookLeaf (either a content page or end-of-chapter review)
  const renderLeafBody = (leaf: BookLeaf) => {
    const scope = `p${leaf.globalPage}`;

    if (leaf.kind === 'review') {
      const ch = leaf.chapter;
      return (
        <div className="space-y-6">
          <div className="border-b border-[#e4dac9] dark:border-white/10 pb-3">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#8b7355] dark:text-indigo-300">
              Chapter {ch.chapterNumber} · Quick Review
            </p>
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#1f1a14] dark:text-white mt-1">
              Check What You Just Read
            </h3>
          </div>

          <div className="space-y-6">
            {ch.quickCheck.map((q, qi) => {
              const rKey = `${scope}_qc_${qi}`;
              const st = reviewCheckState[rKey] || {};
              return (
                <div key={qi} className="space-y-3 rounded-xl bg-[#f7f2e8] dark:bg-white/5 p-4 border border-[#e4dac9] dark:border-white/10">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-[#8b7355] dark:text-indigo-300">
                      Question {qi + 1}
                    </span>
                    <button
                      onClick={() => playBookAudio(q.audioText, 0.8)}
                      className="inline-flex items-center gap-1 rounded-full bg-white dark:bg-white/10 px-3 py-1 text-xs font-semibold text-[#1f1a14] dark:text-white border border-[#dfd5c5] dark:border-white/10"
                    >
                      <Volume2 className="h-3.5 w-3.5" />
                      <span>Hear</span>
                    </button>
                  </div>
                  <p className="font-serif text-base font-bold text-[#1f1a14] dark:text-white">
                    {q.prompt}
                  </p>
                  <div className="space-y-2">
                    {q.options.map((opt, oi) => (
                      <button
                        key={oi}
                        onClick={() => {
                          if (opt.isCorrect) {
                            setReviewCheckState((p) => ({ ...p, [rKey]: { solved: true, hint: null } }));
                            playBookAudio(q.audioText, 0.9);
                            markChapterCompleted(ch);
                          } else {
                            setReviewCheckState((p) => ({ ...p, [rKey]: { solved: false, hint: q.gentleTip } }));
                            playBookAudio(q.audioText, 0.75);
                          }
                        }}
                        className={`w-full flex items-center justify-between rounded-lg px-4 py-2.5 text-left text-sm font-medium border transition-colors ${
                          st.solved && opt.isCorrect
                            ? 'bg-emerald-50 border-emerald-500 text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200'
                            : 'bg-white dark:bg-[#1a1a1e] border-[#dfd5c5] dark:border-white/10 text-[#1f1a14] dark:text-white hover:border-[#8b7355]'
                        }`}
                      >
                        <span>{opt.label}</span>
                        {st.solved && opt.isCorrect && <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />}
                      </button>
                    ))}
                  </div>
                  {st.hint && (
                    <p className="text-xs text-amber-800 dark:text-amber-300 bg-amber-50/80 dark:bg-amber-950/30 p-2.5 rounded-lg">
                      {st.hint}
                    </p>
                  )}
                  {st.solved && (
                    <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                      ✓ {q.gentleTip}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      );
    }

    const { page, chapter, chapterPageIndex } = leaf;
    const isRomajiRetired = chapter.partNumber >= 2;
    const showRomajiHints = !isRomajiRetired || allowAdvancedRomaji;
    return (
      <div className="space-y-5">
        {/* Chapter title banner on Page 1 of each chapter */}
        {chapterPageIndex === 0 && (
          <div className="border-b-2 border-[#1f1a14]/15 dark:border-white/15 pb-3 mb-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#8b7355] dark:text-indigo-300">
                Chapter {chapter.chapterNumber}
              </p>
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  onClick={() => setShowFurigana((v) => !v)}
                  className="rounded-full border border-[#dfd5c5] dark:border-white/15 px-2.5 py-0.5 text-[10px] font-semibold text-[#6a6258] dark:text-slate-300 hover:bg-[#f3ede2] dark:hover:bg-white/10"
                >
                  {showFurigana ? 'Furigana: ON' : 'Furigana: OFF'}
                </button>
                {isRomajiRetired && (
                  <button
                    onClick={() => setAllowAdvancedRomaji((v) => !v)}
                    className="rounded-full border border-[#dfd5c5] dark:border-white/15 px-2.5 py-0.5 text-[10px] font-semibold text-[#6a6258] dark:text-slate-300 hover:bg-[#f3ede2] dark:hover:bg-white/10"
                  >
                    {allowAdvancedRomaji ? 'Hide Romaji (Vol. 2–5)' : 'Romaji Retired · Tap to Peek'}
                  </button>
                )}
              </div>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1f1a14] dark:text-white leading-tight mt-1">
              {chapter.title}
            </h2>
            <p className="text-xs sm:text-sm italic text-[#6a6258] dark:text-slate-400 mt-1">
              {chapter.subtitle}
            </p>
          </div>
        )}

        <h3 className="font-serif text-lg sm:text-xl font-bold text-[#1f1a14] dark:text-white border-b border-[#ebe2d3] dark:border-white/10 pb-2">
          {page.heading}
        </h3>

        {/* CULTURE / NOTE BOX */}
        {page.kind === 'culture' && (
          <div className="space-y-4">
            <div className="rounded-xl bg-[#f7f2e8] dark:bg-indigo-950/25 p-4 border-l-4 border-[#8b7355] dark:border-indigo-400 space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#8b7355] dark:text-indigo-300">
                <Lightbulb className="h-4 w-4 shrink-0" />
                <span>{page.tipTitle}</span>
              </div>
              {page.body.map((p, i) => (
                <p key={i} className="text-sm text-[#352f28] dark:text-slate-200 leading-relaxed">
                  {p}
                </p>
              ))}
            </div>

            {page.commonMistake && (
              <div className="rounded-xl bg-amber-50/70 dark:bg-amber-950/25 border border-amber-300/60 dark:border-amber-800/30 p-4 space-y-1.5">
                <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
                  <AlertTriangle className="h-3.5 w-3.5" />
                  <span>Watch Out!</span>
                </div>
                <p className="text-xs sm:text-sm text-[#352f28] dark:text-slate-200">
                  <strong>Avoid:</strong> {page.commonMistake.wrong}
                </p>
                <p className="text-xs sm:text-sm text-emerald-800 dark:text-emerald-300">
                  <strong>Instead:</strong> {page.commonMistake.right}
                </p>
                <p className="text-xs text-[#6a6258] dark:text-slate-400">{page.commonMistake.why}</p>
              </div>
            )}
          </div>
        )}

        {/* CONCEPT EXPLANATION */}
        {page.kind === 'concept' && (
          <div className="space-y-4">
            <div className="space-y-3">
              {page.body.map((para, i) => (
                <p key={i} className="text-sm sm:text-[15px] text-[#2e2821] dark:text-slate-200 leading-relaxed">
                  {para}
                </p>
              ))}
            </div>

            {page.comparison && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="rounded-xl bg-[#f7f2e8] dark:bg-white/5 p-3.5 border border-[#e4dac9] dark:border-white/10">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#7a7062]">
                    {page.comparison.leftLabel}
                  </p>
                  <p className="text-sm font-semibold text-[#1f1a14] dark:text-white mt-1">
                    {page.comparison.leftText}
                  </p>
                </div>
                <div className="rounded-xl bg-[#f1ece1] dark:bg-indigo-950/30 p-3.5 border border-[#d6cbb7] dark:border-indigo-500/30">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#8b7355] dark:text-indigo-300">
                    {page.comparison.rightLabel}
                  </p>
                  <p translate="no" className="notranslate font-jp text-sm font-bold text-[#1f1a14] dark:text-white mt-1">
                    {page.comparison.rightText}
                  </p>
                </div>
              </div>
            )}

            <div className="rounded-xl bg-emerald-50/70 dark:bg-emerald-950/25 border border-emerald-200 dark:border-emerald-800/30 p-3.5 text-xs sm:text-sm text-emerald-950 dark:text-emerald-200">
              <strong>Remember:</strong> {page.takeaway}
            </div>
          </div>
        )}

        {/* WORD / KANA / KANJI TABLE */}
        {page.kind === 'items' && (
          <div className="space-y-3">
            <p className="text-xs sm:text-sm italic text-[#6a6258] dark:text-slate-300">{page.intro}</p>
            <div className="divide-y divide-[#ebe2d3] dark:divide-white/10 border border-[#e4dac9] dark:border-white/10 rounded-xl bg-white/60 dark:bg-white/5">
              {page.items.map((item) => {
                const key = `${scope}_${item.id}`;
                const isRevealed = !!revealedKeys[key];
                const audioTarget = item.audioText || item.japanese;
                return (
                  <div key={item.id} className="p-3.5 space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        {showFurigana && item.furigana && (
                          <p translate="no" className="notranslate font-jp text-[11px] font-medium text-[#8b7355] dark:text-indigo-300 leading-none mb-0.5">
                            {item.furigana}
                          </p>
                        )}
                        <div className="flex flex-wrap items-center gap-2">
                          <p translate="no" className="notranslate font-jp text-xl sm:text-2xl font-bold text-[#1f1a14] dark:text-white">
                            {item.japanese}
                          </p>
                          {item.pitch && (() => {
                            const dropMatch = item.pitch.match(/^(\d+)/);
                            const drop = dropMatch ? Number.parseInt(dropMatch[1], 10) : -1;
                            const rawKana = (item.furigana || item.japanese).replace(/[〜・（）()\s]/g, '');
                            const moraList = rawKana.match(/[ぁ-んァ-ン][ゃゅょャュョ]?/g) || [];
                            let curve = '';
                            if (drop >= 0 && moraList.length >= 2 && moraList.length <= 8) {
                              curve = moraList
                                .map((_, mi) => {
                                  if (drop === 0) return mi === 0 ? 'L' : 'H';
                                  if (drop === 1) return mi === 0 ? 'H' : 'L';
                                  return mi === 0 ? 'L' : mi < drop ? 'H' : 'L';
                                })
                                .join('-');
                            }
                            return (
                              <span
                                title="Tokyo pitch accent: 0 = flat (平板), 1 = head-high (頭高), 2+ = drop after mora N"
                                className="inline-flex items-center gap-1 rounded-md bg-amber-100/80 dark:bg-amber-900/40 border border-amber-300/70 dark:border-amber-500/30 px-1.5 py-0.5 text-[10px] font-bold text-amber-900 dark:text-amber-200"
                              >
                                <span>Pitch {item.pitch}</span>
                                {curve && <span className="font-mono text-amber-700 dark:text-amber-300">· {curve}</span>}
                              </span>
                            );
                          })()}
                        </div>
                        <p className="text-xs sm:text-sm font-semibold text-[#4a4238] dark:text-slate-200">
                          {item.english}
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => playBookAudio(audioTarget, 0.95)}
                          className="inline-flex items-center gap-1 rounded-full bg-[#1f1a14] dark:bg-white text-white dark:text-[#111111] px-3 py-1 text-[11px] font-bold"
                        >
                          <Volume2 className="h-3 w-3" />
                          <span>Listen</span>
                        </button>
                        <button
                          onClick={() => playBookAudio(audioTarget, 0.72)}
                          className="rounded-full bg-[#f3ede2] dark:bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-[#4a4238] dark:text-slate-200"
                        >
                          0.75x
                        </button>
                        {showRomajiHints && Boolean(item.romaji) && (
                          <button
                            onClick={() => toggleReveal(key)}
                            className="inline-flex items-center gap-1 rounded-full border border-[#dfd5c5] dark:border-white/10 px-2.5 py-1 text-[11px] font-semibold text-[#6a6258] dark:text-slate-300"
                          >
                            {isRevealed ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
                            <span>{isRevealed ? item.romaji : 'Sound'}</span>
                          </button>
                        )}
                      </div>
                    </div>
                    <p className="text-xs text-[#5d5449] dark:text-slate-300 leading-relaxed">
                      {item.whyAndHow}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* SENTENCE BUILDER */}
        {page.kind === 'builder' && (
          <div className="space-y-4">
            <div className="rounded-xl bg-[#f7f2e8] dark:bg-indigo-950/30 p-4 border border-[#dfd5c5] dark:border-indigo-500/30 text-center space-y-1">
              <p translate="no" className="notranslate font-jp text-base sm:text-lg font-bold text-[#1f1a14] dark:text-white">
                {page.formula}
              </p>
              <p className="text-xs text-[#6a6258] dark:text-slate-300">{page.formulaMeaning}</p>
            </div>
            <p className="text-sm text-[#2e2821] dark:text-slate-200 leading-relaxed">{page.whyItWorks}</p>
            <div className="space-y-2.5">
              {page.examples.map((ex, i) => {
                const key = `${scope}_ex_${i}`;
                const isRevealed = !!revealedKeys[key];
                return (
                  <div
                    key={i}
                    className="rounded-xl bg-white/70 dark:bg-white/5 p-3.5 border border-[#e4dac9] dark:border-white/10 space-y-1.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <p translate="no" className="notranslate font-jp text-lg font-bold text-[#1f1a14] dark:text-white">
                          {ex.japanese}
                        </p>
                        <p className="text-xs sm:text-sm text-[#4a4238] dark:text-slate-200">{ex.english}</p>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => playBookAudio(ex.japanese, 0.85)}
                          className="inline-flex items-center gap-1 rounded-full bg-[#1f1a14] dark:bg-white text-white dark:text-[#111111] px-3 py-1 text-[11px] font-bold"
                        >
                          <Volume2 className="h-3 w-3" />
                          <span>Listen</span>
                        </button>
                        {showRomajiHints && Boolean(ex.romaji) && (
                          <button
                            onClick={() => toggleReveal(key)}
                            className="rounded-full border border-[#dfd5c5] dark:border-white/10 px-2.5 py-1 text-[11px] font-semibold text-[#6a6258] dark:text-slate-300"
                          >
                            {isRevealed ? ex.romaji : 'Peek'}
                          </button>
                        )}
                      </div>
                    </div>
                    <p className="text-[11px] text-[#7a7062] dark:text-slate-400">{ex.breakdown}</p>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* DIALOGUE */}
        {page.kind === 'dialogue' && (
          <div className="space-y-3">
            <p className="text-xs italic text-[#6a6258] dark:text-slate-300">{page.setting}</p>
            <div className="space-y-2.5">
              {page.lines.map((line, i) => {
                const key = `${scope}_dl_${i}`;
                const isRevealed = !!revealedKeys[key];
                return (
                  <div
                    key={i}
                    className="rounded-xl bg-white/70 dark:bg-white/5 p-3.5 border border-[#e4dac9] dark:border-white/10 flex flex-wrap items-center justify-between gap-2"
                  >
                    <div className="space-y-0.5">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#8b7355] dark:text-indigo-300">
                        {line.speaker}
                      </span>
                      <p translate="no" className="notranslate font-jp text-base sm:text-lg font-bold text-[#1f1a14] dark:text-white">
                        {line.japanese}
                      </p>
                      <p className="text-xs sm:text-sm text-[#4a4238] dark:text-slate-300">{line.english}</p>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => playBookAudio(line.japanese, 0.85)}
                        className="inline-flex items-center gap-1 rounded-full bg-[#1f1a14] dark:bg-white text-white dark:text-[#111111] px-3 py-1 text-[11px] font-bold"
                      >
                        <Volume2 className="h-3 w-3" />
                        <span>Listen</span>
                      </button>
                      {showRomajiHints && Boolean(line.romaji) && (
                        <button
                          onClick={() => toggleReveal(key)}
                          className="rounded-full border border-[#dfd5c5] dark:border-white/10 px-2.5 py-1 text-[11px] font-semibold text-[#6a6258] dark:text-slate-300"
                        >
                          {isRevealed ? line.romaji : 'Peek'}
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* WORKBOOK FILL */}
        {page.kind === 'workbook_fill' && (
          <div className="space-y-4">
            <p className="text-xs italic text-[#6a6258] dark:text-slate-300">{page.instructions}</p>
            <div className="space-y-4">
              {page.exercises.map((ex, idx) => {
                const key = `${scope}_wf_${idx}`;
                const picked = fillAnswers[key];
                const isRight = picked === ex.answer;
                return (
                  <div
                    key={idx}
                    className="rounded-xl bg-[#f7f2e8] dark:bg-white/5 p-4 border border-[#e4dac9] dark:border-white/10 space-y-2.5"
                  >
                    <p className="text-xs font-bold text-[#8b7355] dark:text-indigo-300">
                      {idx + 1}. {ex.prompt}
                    </p>
                    <p translate="no" className="notranslate font-jp text-base sm:text-lg font-bold text-[#1f1a14] dark:text-white">
                      {ex.sentenceWithBlank}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {ex.options.map((opt) => (
                        <button
                          key={opt}
                          onClick={() => setFillAnswers((prev) => ({ ...prev, [key]: opt }))}
                          className={`rounded-lg px-3 py-1.5 text-xs font-bold border transition-colors ${
                            picked === opt
                              ? opt === ex.answer
                                ? 'bg-emerald-600 text-white border-emerald-600'
                                : 'bg-amber-100 text-amber-900 border-amber-400'
                              : 'bg-white dark:bg-[#1a1a1e] text-[#1f1a14] dark:text-white border-[#dfd5c5] dark:border-white/15 hover:border-[#8b7355]'
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                    {picked && (
                      <p className={`text-xs font-semibold ${isRight ? 'text-emerald-700 dark:text-emerald-300' : 'text-amber-800 dark:text-amber-300'}`}>
                        {isRight ? '✓ Correct! ' : 'Try again — '}
                        {ex.explanation}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* WORKBOOK SENTENCE ORDER */}
        {page.kind === 'workbook_order' && (
          <div className="space-y-4">
            <p className="text-xs italic text-[#6a6258] dark:text-slate-300">{page.instructions}</p>
            {page.exercises.map((ex, idx) => {
              const key = `${scope}_wo_${idx}`;
              const pickedIndices = selectedTiles[key] || [];
              const builtSentence = pickedIndices.map((ti) => ex.tiles[ti]).join('');
              const isChecked = !!orderChecked[key];
              const isCorrect = builtSentence === ex.correctSentence;

              return (
                <div
                  key={idx}
                  className="rounded-xl bg-[#f7f2e8] dark:bg-white/5 p-4 border border-[#e4dac9] dark:border-white/10 space-y-3"
                >
                  <p className="text-xs sm:text-sm font-bold text-[#1f1a14] dark:text-white">
                    {idx + 1}. &ldquo;{ex.englishPrompt}&rdquo;
                  </p>
                  <div className="min-h-[44px] rounded-lg bg-white dark:bg-[#121215] border border-dashed border-[#cbbda8] dark:border-white/20 p-2.5 flex flex-wrap items-center gap-1.5">
                    {pickedIndices.length === 0 ? (
                      <span className="text-xs text-[#8e8476]">Tap tiles below in Japanese order...</span>
                    ) : (
                      pickedIndices.map((ti, pos) => (
                        <button
                          key={`${ti}_${pos}`}
                          onClick={() => {
                            setOrderChecked((p) => ({ ...p, [key]: false }));
                            setSelectedTiles((p) => ({
                              ...p,
                              [key]: pickedIndices.filter((_, i) => i !== pos),
                            }));
                          }}
                          className="rounded-md bg-[#1f1a14] dark:bg-white text-white dark:text-[#111111] px-2.5 py-1 font-jp text-sm font-bold"
                        >
                          {ex.tiles[ti]}
                        </button>
                      ))
                    )}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {ex.tiles.map((tile, ti) => {
                      const used = pickedIndices.includes(ti);
                      return (
                        <button
                          key={ti}
                          disabled={used}
                          onClick={() => {
                            setOrderChecked((p) => ({ ...p, [key]: false }));
                            setSelectedTiles((p) => ({
                              ...p,
                              [key]: [...pickedIndices, ti],
                            }));
                          }}
                          className={`rounded-md px-3 py-1.5 font-jp text-sm font-bold border ${
                            used
                              ? 'opacity-30 border-black/5'
                              : 'bg-white dark:bg-[#1a1a1e] text-[#1f1a14] dark:text-white border-[#dfd5c5] dark:border-white/15'
                          }`}
                        >
                          {tile}
                        </button>
                      );
                    })}
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => {
                        setOrderChecked((p) => ({ ...p, [key]: true }));
                        if (builtSentence === ex.correctSentence) {
                          playBookAudio(ex.correctSentence, 0.85);
                        }
                      }}
                      disabled={pickedIndices.length !== ex.tiles.length}
                      className="rounded-md bg-[#1f1a14] dark:bg-white text-white dark:text-[#111111] px-3.5 py-1.5 text-xs font-bold disabled:opacity-40"
                    >
                      Check Sentence
                    </button>
                    <button
                      onClick={() => {
                        setSelectedTiles((p) => ({ ...p, [key]: [] }));
                        setOrderChecked((p) => ({ ...p, [key]: false }));
                      }}
                      className="rounded-md border border-[#dfd5c5] dark:border-white/10 px-3 py-1.5 text-xs font-semibold text-[#6a6258] dark:text-slate-300"
                    >
                      Reset
                    </button>
                  </div>
                  {isChecked && (
                    <p
                      className={`text-xs font-semibold p-2.5 rounded-lg ${
                        isCorrect
                          ? 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950/30 dark:text-emerald-200'
                          : 'bg-amber-50 text-amber-900 dark:bg-amber-950/30 dark:text-amber-200'
                      }`}
                    >
                      {isCorrect
                        ? `✓ ${ex.correctSentence}${showRomajiHints && ex.romaji ? ` (${ex.romaji})` : ''} — `
                        : 'Not quite — '}
                      {ex.explanation}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* READING PASSAGE */}
        {page.kind === 'reading' && (
          <div className="space-y-4">
            <h4 className="font-serif text-base font-bold text-[#1f1a14] dark:text-white">{page.title}</h4>
            <div className="space-y-3">
              {page.paragraphs.map((para, i) => {
                const key = `${scope}_rd_${i}`;
                const isRevealed = !!revealedKeys[key];
                return (
                  <div
                    key={i}
                    className="rounded-xl bg-white/70 dark:bg-white/5 p-4 border border-[#e4dac9] dark:border-white/10 space-y-1.5"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <p translate="no" className="notranslate font-jp text-base sm:text-lg font-bold text-[#1f1a14] dark:text-white leading-relaxed">
                        {para.japanese}
                      </p>
                      <button
                        onClick={() => playBookAudio(para.japanese, 0.85)}
                        className="inline-flex items-center gap-1 rounded-full bg-[#1f1a14] dark:bg-white text-white dark:text-[#111111] px-3 py-1 text-[11px] font-bold shrink-0"
                      >
                        <Volume2 className="h-3 w-3" />
                        <span>Listen</span>
                      </button>
                    </div>
                    <p className="text-xs sm:text-sm text-[#4a4238] dark:text-slate-300">{para.english}</p>
                    {showRomajiHints && Boolean(para.romaji) && (
                      <button
                        onClick={() => toggleReveal(key)}
                        className="text-xs font-semibold text-[#8b7355] dark:text-indigo-300"
                      >
                        {isRevealed ? para.romaji : 'Peek reading'}
                      </button>
                    )}
                  </div>
                );
              })}
            </div>

            {page.questions.length > 0 && (
              <div className="space-y-2.5 pt-2 border-t border-[#e4dac9] dark:border-white/10">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#8b7355] dark:text-indigo-300">
                  Comprehension Questions
                </p>
                {page.questions.map((q, qi) => {
                  const qKey = `${scope}_rq_${qi}`;
                  const picked = readingAnswers[qKey];
                  return (
                    <div key={qi} className="space-y-1.5">
                      <p className="text-xs sm:text-sm font-bold text-[#1f1a14] dark:text-white">{q.question}</p>
                      <div className="flex flex-wrap gap-2">
                        {q.options.map((opt) => (
                          <button
                            key={opt}
                            onClick={() => setReadingAnswers((p) => ({ ...p, [qKey]: opt }))}
                            className={`rounded-lg px-3 py-1.5 text-xs font-bold border ${
                              picked === opt
                                ? opt === q.answer
                                  ? 'bg-emerald-600 text-white border-emerald-600'
                                  : 'bg-amber-100 text-amber-900 border-amber-400'
                                : 'bg-white dark:bg-[#1a1a1e] text-[#1f1a14] dark:text-white border-[#dfd5c5] dark:border-white/15'
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* JLPT LISTENING COMPREHENSION */}
        {page.kind === 'listening' && (() => {
          const transcriptKey = `${scope}_listening_transcript`;
          const showTranscript = !!revealedKeys[transcriptKey];
          const fullAudioText = page.script.map((s) => s.japanese).join('。');
          return (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#f7f2e8] dark:bg-indigo-950/30 p-3.5 border border-[#dfd5c5] dark:border-indigo-500/30">
                <div className="space-y-0.5">
                  <span className="inline-block rounded-full bg-indigo-600 text-white px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider">
                    JLPT {page.jlptLevel} · {page.taskType}
                  </span>
                  <p className="text-xs sm:text-sm text-[#4a4238] dark:text-slate-200">{page.scenario}</p>
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    onClick={() => playBookAudio(fullAudioText, 0.92)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#1f1a14] dark:bg-white text-white dark:text-[#111111] px-3.5 py-1.5 text-xs font-bold"
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                    <span>Play Audio</span>
                  </button>
                  <button
                    onClick={() => playBookAudio(fullAudioText, 0.72)}
                    className="rounded-full bg-white dark:bg-white/10 border border-[#dfd5c5] dark:border-white/15 px-3 py-1.5 text-xs font-semibold text-[#4a4238] dark:text-slate-200"
                  >
                    0.75x
                  </button>
                  <button
                    onClick={() => toggleReveal(transcriptKey)}
                    className="inline-flex items-center gap-1 rounded-full border border-[#dfd5c5] dark:border-white/15 px-3 py-1.5 text-xs font-semibold text-[#6a6258] dark:text-slate-300"
                  >
                    {showTranscript ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                    <span>{showTranscript ? 'Hide Transcript' : 'Show Transcript'}</span>
                  </button>
                </div>
              </div>

              {showTranscript && (
                <div className="rounded-xl border border-[#dfd5c5] dark:border-white/10 bg-[#fbf8f1] dark:bg-white/5 p-3.5 space-y-2.5">
                  {page.script.map((line, si) => (
                    <div key={si} className="space-y-0.5 border-b last:border-b-0 border-[#e9e0d0] dark:border-white/10 pb-2 last:pb-0">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-bold text-[#8b7355] dark:text-indigo-300">{line.speaker}</span>
                        <button
                          onClick={() => playBookAudio(line.japanese, 0.9)}
                          className="inline-flex items-center gap-1 text-[10px] font-bold text-[#6a6258] dark:text-slate-300 hover:text-[#1f1a14]"
                        >
                          <Volume2 className="h-3 w-3" />
                          <span>Line</span>
                        </button>
                      </div>
                      <p translate="no" className="notranslate font-jp text-sm sm:text-base font-semibold text-[#1f1a14] dark:text-white">
                        {line.japanese}
                      </p>
                      <p className="text-xs text-[#5d5449] dark:text-slate-300">{line.english}</p>
                    </div>
                  ))}
                </div>
              )}

              <div className="space-y-3 pt-1">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#8b7355] dark:text-indigo-300">
                  Listening Questions (聴解)
                </p>
                {page.questions.map((q, qi) => {
                  const qKey = `${scope}_lq_${qi}`;
                  const picked = readingAnswers[qKey];
                  return (
                    <div key={qi} className="space-y-2 rounded-xl border border-[#e4dac9] dark:border-white/10 p-3">
                      <p className="text-xs sm:text-sm font-bold text-[#1f1a14] dark:text-white">{q.question}</p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {q.options.map((opt) => (
                          <button
                            key={opt}
                            onClick={() => setReadingAnswers((p) => ({ ...p, [qKey]: opt }))}
                            className={`text-left rounded-lg px-3 py-2 text-xs font-bold border ${
                              picked === opt
                                ? opt === q.answer
                                  ? 'bg-emerald-600 text-white border-emerald-600'
                                  : 'bg-amber-100 text-amber-900 border-amber-400'
                                : 'bg-white dark:bg-[#1a1a1e] text-[#1f1a14] dark:text-white border-[#dfd5c5] dark:border-white/15'
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                      {picked && (
                        <p className="text-xs text-[#4a4238] dark:text-slate-300 bg-[#f7f2e8] dark:bg-white/5 rounded-lg p-2">
                          {picked === q.answer ? '✓ ' : '✗ '}
                          {q.explanation}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })()}

        {/* N1 COMPARATIVE READING (統合理解) */}
        {page.kind === 'comparative_reading' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {[
                { title: page.titleA, text: page.textA },
                { title: page.titleB, text: page.textB },
              ].map((doc, di) => (
                <div
                  key={di}
                  className="rounded-xl border border-[#dfd5c5] dark:border-white/15 bg-[#fbf8f1] dark:bg-white/5 p-3.5 space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-bold text-[#8b7355] dark:text-indigo-300">{doc.title}</p>
                    <button
                      onClick={() => playBookAudio(doc.text, 0.9)}
                      className="inline-flex items-center gap-1 rounded-full bg-[#1f1a14] dark:bg-white text-white dark:text-[#111111] px-2.5 py-0.5 text-[10px] font-bold"
                    >
                      <Volume2 className="h-3 w-3" />
                      <span>Listen</span>
                    </button>
                  </div>
                  <p translate="no" className="notranslate font-jp text-sm leading-relaxed text-[#1f1a14] dark:text-white">
                    {doc.text}
                  </p>
                </div>
              ))}
            </div>
            <div className="space-y-3 pt-1">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#8b7355] dark:text-indigo-300">
                Comparative Synthesis Questions (統合理解)
              </p>
              {page.questions.map((q, qi) => {
                const qKey = `${scope}_crq_${qi}`;
                const picked = readingAnswers[qKey];
                return (
                  <div key={qi} className="space-y-2 rounded-xl border border-[#e4dac9] dark:border-white/10 p-3">
                    <p className="text-xs sm:text-sm font-bold text-[#1f1a14] dark:text-white">{q.question}</p>
                    <div className="grid grid-cols-1 gap-2">
                      {q.options.map((opt) => (
                        <button
                          key={opt}
                          onClick={() => setReadingAnswers((p) => ({ ...p, [qKey]: opt }))}
                          className={`text-left rounded-lg px-3 py-2 text-xs font-bold border ${
                            picked === opt
                              ? opt === q.answer
                                ? 'bg-emerald-600 text-white border-emerald-600'
                                : 'bg-amber-100 text-amber-900 border-amber-400'
                              : 'bg-white dark:bg-[#1a1a1e] text-[#1f1a14] dark:text-white border-[#dfd5c5] dark:border-white/15'
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                    {picked && (
                      <p className="text-xs text-[#4a4238] dark:text-slate-300 bg-[#f7f2e8] dark:bg-white/5 rounded-lg p-2">
                        {picked === q.answer ? '✓ ' : '✗ '}
                        {q.explanation}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* N1 INFORMATION RETRIEVAL (情報検索) */}
        {page.kind === 'info_retrieval' && (
          <div className="space-y-4">
            <div className="rounded-xl border-2 border-[#dfd5c5] dark:border-white/15 bg-[#fbf8f1] dark:bg-white/5 p-4 space-y-3">
              <p translate="no" className="notranslate font-jp text-base font-bold text-[#1f1a14] dark:text-white">
                {page.noticeTitle}
              </p>
              <p translate="no" className="notranslate font-jp text-xs sm:text-sm text-[#4a4238] dark:text-slate-200">
                {page.noticeIntro}
              </p>
              <div className="divide-y divide-[#e4dac9] dark:divide-white/10 rounded-lg border border-[#dfd5c5] dark:border-white/10 bg-white dark:bg-[#1a1a1e]">
                {page.tableRows.map((row, ri) => (
                  <div key={ri} className="p-2.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                    <span translate="no" className="notranslate font-jp text-xs font-bold text-[#1f1a14] dark:text-white">
                      {row.label}
                    </span>
                    <div className="text-xs text-[#4a4238] dark:text-slate-300">
                      <span translate="no" className="notranslate font-jp">{row.details}</span>
                      {row.note && (
                        <span className="ml-2 inline-block rounded bg-amber-100 dark:bg-amber-900/40 px-1.5 py-0.5 text-[10px] font-bold text-amber-900 dark:text-amber-200">
                          {row.note}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
              <ul className="space-y-1 text-xs text-[#5d5449] dark:text-slate-300">
                {page.conditions.map((c, ci) => (
                  <li key={ci} translate="no" className="notranslate font-jp">
                    {c}
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-3">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#8b7355] dark:text-indigo-300">
                Information Retrieval Questions (情報検索)
              </p>
              {page.questions.map((q, qi) => {
                const qKey = `${scope}_irq_${qi}`;
                const picked = readingAnswers[qKey];
                return (
                  <div key={qi} className="space-y-2 rounded-xl border border-[#e4dac9] dark:border-white/10 p-3">
                    <p className="text-xs sm:text-sm font-bold text-[#1f1a14] dark:text-white">{q.question}</p>
                    <div className="grid grid-cols-1 gap-2">
                      {q.options.map((opt) => (
                        <button
                          key={opt}
                          onClick={() => setReadingAnswers((p) => ({ ...p, [qKey]: opt }))}
                          className={`text-left rounded-lg px-3 py-2 text-xs font-bold border ${
                            picked === opt
                              ? opt === q.answer
                                ? 'bg-emerald-600 text-white border-emerald-600'
                                : 'bg-amber-100 text-amber-900 border-amber-400'
                              : 'bg-white dark:bg-[#1a1a1e] text-[#1f1a14] dark:text-white border-[#dfd5c5] dark:border-white/15'
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                    {picked && (
                      <p className="text-xs text-[#4a4238] dark:text-slate-300 bg-[#f7f2e8] dark:bg-white/5 rounded-lg p-2">
                        {picked === q.answer ? '✓ ' : '✗ '}
                        {q.explanation}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* JLPT KANJI & VOCAB MASTERY VAULT */}
        {page.kind === 'catalog_bridge' && <CatalogBridgePanel page={page} />}

        {/* TIMED JLPT MOCK EXAM */}
        {page.kind === 'jlpt_mock_exam' && <TimedMockExamPanel page={page} />}

        {/* FREE OUTPUT PRODUCTION RUBRIC */}
        {page.kind === 'free_output' && <FreeOutputPanel page={page} />}

        {/* CONTEXTUAL KANJI SPOTLIGHT (PROGRESSIVE PER-PAGE INTRODUCTION) */}
        {page.kanjiSpotlight && page.kanjiSpotlight.length > 0 && (
          <div className="mt-6 rounded-xl border border-[#e4dac9] dark:border-white/10 bg-[#f9f5ed] dark:bg-white/[0.03] p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#8b7355] dark:text-indigo-300">
                Kanji on This Page · Meaning, Reading &amp; How to Write
              </p>
              <span className="text-[11px] text-[#7a7062] dark:text-slate-400">
                {page.kanjiSpotlight.length} new
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {page.kanjiSpotlight.map((k) => (
                <div
                  key={k.kanji}
                  className="rounded-lg border border-[#e6dccb] dark:border-white/10 bg-white dark:bg-[#1a1a1e] p-3 flex items-start gap-3"
                >
                  <button
                    onClick={() => playBookAudio(k.kun?.split('・')[0]?.replace(/\./g, '') || k.on?.split('・')[0] || k.kanji, 0.8)}
                    className="shrink-0 w-11 h-11 rounded-lg bg-[#f3ede2] dark:bg-white/10 flex flex-col items-center justify-center hover:bg-[#e8decb] transition-colors"
                    title="Tap to hear reading"
                  >
                    <span translate="no" className="notranslate font-jp text-2xl font-bold text-[#1f1a14] dark:text-white leading-none">
                      {k.kanji}
                    </span>
                  </button>
                  <div className="min-w-0 flex-1 space-y-1 text-xs">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold text-[#1f1a14] dark:text-white truncate">{k.meaning}</span>
                      {k.strokes && (
                        <span className="shrink-0 text-[10px] font-semibold text-[#8b7355] dark:text-indigo-300">
                          {k.strokes} strokes
                        </span>
                      )}
                    </div>
                    <div className="flex flex-wrap gap-x-2 gap-y-0.5 text-[11px] text-[#5d5449] dark:text-slate-300 font-jp">
                      {k.kun && <span>Kun: {k.kun}</span>}
                      {k.on && <span>On: {k.on}</span>}
                    </div>
                    {k.howToWrite && (
                      <p className="text-[11px] text-[#6a6258] dark:text-slate-400 leading-snug line-clamp-2">
                        {k.howToWrite}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  };

  // =========================================================================
  // 1. BOOK COVER
  // =========================================================================
  if (viewMode === 'cover') {
    return (
      <div className="py-4 sm:py-10 flex flex-col items-center justify-center animate-in fade-in duration-300">
        <div className="w-full max-w-md flex items-center justify-between mb-3 px-1">
          <button
            onClick={() => setEncyclopediaMode(true)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#dcd1be] dark:border-white/10 bg-[#fdfbf7] dark:bg-[#16161a] px-3 py-1.5 text-xs font-semibold text-[#5d5449] hover:text-[#1f1a14] dark:text-slate-300 dark:hover:text-white transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back</span>
          </button>
        </div>
        {/* Modern Guided Curriculum Hero Card */}
        <div className="w-full max-w-3xl rounded-[28px] bg-white dark:bg-[#18181A] border border-stone-200/80 dark:border-white/10 shadow-lg overflow-hidden">
          {/* Top Charcoal Accent Header */}
          <div className="bg-gradient-to-r from-[#262628] via-[#1C1C1E] to-[#262628] text-white px-6 py-7 sm:px-9 sm:py-8">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E8633A] text-white text-[11px] font-bold uppercase tracking-wider">
                <BookOpen className="w-3.5 h-3.5" />
                Guided Path · 6 Volumes
              </span>
              <span className="text-xs font-semibold text-stone-300">
                {EASY_JAPANESE_BOOK.length} Chapters · {bookLeaves.length.toLocaleString()} Pages
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
              Japanese From Scratch to N1
            </h1>
            <p className="mt-2.5 text-sm text-stone-300 max-w-2xl leading-relaxed">
              Step-by-step guided lessons from your very first Hiragana stroke through N2–N1 grammar, kanji, and reading fluency.
            </p>
          </div>

          {/* Body: Stats, Bookmark & Actions */}
          <div className="p-6 sm:p-8 space-y-6">
            {/* Quick Progress Strip */}
            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-2xl bg-[#FAF8F3] dark:bg-white/5 border border-stone-200/70 dark:border-white/10 p-3.5">
                <p className="text-[11px] font-semibold text-stone-500 dark:text-stone-400">Completed</p>
                <p className="text-lg sm:text-xl font-extrabold text-[#181814] dark:text-white mt-0.5">
                  {guidedCompletedIds.length} <span className="text-xs font-semibold text-stone-400">/ {EASY_JAPANESE_BOOK.length} ch</span>
                </p>
              </div>
              <div className="rounded-2xl bg-[#FAF8F3] dark:bg-white/5 border border-stone-200/70 dark:border-white/10 p-3.5">
                <p className="text-[11px] font-semibold text-stone-500 dark:text-stone-400">Current Page</p>
                <p className="text-lg sm:text-xl font-extrabold text-[#181814] dark:text-white mt-0.5">
                  {hasVisitedBook && leftLeaf ? leftLeaf.globalPage : 1} <span className="text-xs font-semibold text-stone-400">/ {bookLeaves.length}</span>
                </p>
              </div>
              <div className="rounded-2xl bg-[#FAF8F3] dark:bg-white/5 border border-stone-200/70 dark:border-white/10 p-3.5">
                <p className="text-[11px] font-semibold text-stone-500 dark:text-stone-400">Flashcards Due</p>
                <p className="text-lg sm:text-xl font-extrabold text-[#E8633A] mt-0.5">
                  {dueCards.length}
                </p>
              </div>
            </div>

            {/* Active Bookmark Banner */}
            <div className="flex items-center gap-3 rounded-2xl bg-[#F5F5F6] dark:bg-white/5 border border-stone-200/70 dark:border-white/10 px-4 py-3 text-xs text-[#181814] dark:text-stone-200">
              <Bookmark className="h-4 w-4 text-[#E8633A] shrink-0" />
              {hasVisitedBook && leftLeaf ? (
                <span>
                  Last visited:{' '}
                  <strong>
                    {!isMobileViewport && rightLeaf
                      ? `Pages ${leftLeaf.globalPage}–${rightLeaf.globalPage}`
                      : `Page ${leftLeaf.globalPage}`}
                  </strong>{' '}
                  · Ch. {leftLeaf.chapter.chapterNumber} · {leftLeaf.chapter.title}
                </span>
              ) : (
                <span>
                  Recommended start: <strong>Chapter {nextRecommendedChapter.chapterNumber}</strong> ·{' '}
                  {nextRecommendedChapter.title}
                </span>
              )}
            </div>

            {/* Primary & Secondary Actions */}
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => {
                  if (hasVisitedBook && leftLeaf) {
                    setPreviousView(viewMode);
                    setBookPosition('book', spreadStart);
                    if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' });
                  } else {
                    openAtChapter(nextRecommendedChapter);
                  }
                }}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-2xl bg-[#E8633A] hover:bg-[#D5552E] text-white px-6 py-3.5 text-sm font-bold shadow-sm transition-colors cursor-pointer"
              >
                <BookOpen className="h-4 w-4" />
                <span>
                  {hasVisitedBook && leftLeaf
                    ? !isMobileViewport && rightLeaf
                      ? `Resume Pages ${leftLeaf.globalPage}–${rightLeaf.globalPage}`
                      : `Resume Page ${leftLeaf.globalPage}`
                    : guidedCompletedIds.length === 0
                      ? 'Start Learning'
                      : 'Resume Reading'}
                </span>
              </button>
              <button
                onClick={() => navigateToView('toc')}
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#181814] dark:bg-white text-white dark:text-[#181814] px-5 py-3.5 text-sm font-bold hover:opacity-90 transition-opacity cursor-pointer"
              >
                <List className="h-4 w-4" />
                <span>Contents</span>
              </button>
              <button
                onClick={() => setShowPlacementModal(true)}
                className="inline-flex items-center justify-center gap-1.5 rounded-2xl border border-stone-200 dark:border-white/15 bg-[#FAF8F3] dark:bg-white/5 px-4 py-3.5 text-xs font-bold text-[#181814] dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-white/10 transition-colors cursor-pointer"
              >
                <Sparkles className="h-4 w-4 text-[#E8633A]" />
                <span>30s Placement Check</span>
              </button>
            </div>
          </div>
        </div>

        {/* Quick 30-Second Placement Check Modal */}
        {showPlacementModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
            <div className="w-full max-w-md rounded-2xl bg-[#fdfbf7] dark:bg-[#16161a] border border-[#dcd1be] dark:border-white/15 p-5 sm:p-6 shadow-2xl space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#8b7355] dark:text-indigo-300">
                    30-Second Placement Check
                  </p>
                  <h3 className="font-serif text-xl font-bold text-[#1f1a14] dark:text-white mt-0.5">
                    Where should you start?
                  </h3>
                </div>
                <button
                  onClick={() => setShowPlacementModal(false)}
                  className="rounded-lg p-1.5 text-[#6a6258] hover:bg-black/5 dark:text-slate-400 dark:hover:bg-white/10"
                  aria-label="Close placement check"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="space-y-3 text-xs">
                <div className="rounded-xl border border-[#e4dac9] dark:border-white/10 bg-white dark:bg-white/5 p-3 space-y-2">
                  <p className="font-semibold text-[#1f1a14] dark:text-white">
                    1. Can you read Hiragana like <span className="font-jp">ありがとう</span> &amp; <span className="font-jp">すみません</span>?
                  </p>
                  <div className="flex gap-2">
                    {[
                      { label: 'Yes, comfortably', val: true },
                      { label: 'Still learning', val: false },
                    ].map((opt) => (
                      <button
                        key={String(opt.val)}
                        onClick={() => setPlacementAnswers((p) => ({ ...p, hiragana: opt.val }))}
                        className={`flex-1 rounded-lg px-3 py-2 font-bold border transition-colors ${
                          placementAnswers.hiragana === opt.val
                            ? 'bg-[#1f1a14] text-white border-[#1f1a14] dark:bg-white dark:text-[#111111]'
                            : 'bg-[#f7f2e8] text-[#352f28] border-[#dfd5c5] dark:bg-white/5 dark:text-slate-300 dark:border-white/10'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="rounded-xl border border-[#e4dac9] dark:border-white/10 bg-white dark:bg-white/5 p-3 space-y-2">
                  <p className="font-semibold text-[#1f1a14] dark:text-white">
                    2. Can you read Katakana like <span className="font-jp">コーヒー</span> &amp; <span className="font-jp">ホテル</span>?
                  </p>
                  <div className="flex gap-2">
                    {[
                      { label: 'Yes', val: true },
                      { label: 'Not yet', val: false },
                    ].map((opt) => (
                      <button
                        key={String(opt.val)}
                        onClick={() => setPlacementAnswers((p) => ({ ...p, katakana: opt.val }))}
                        className={`flex-1 rounded-lg px-3 py-2 font-bold border transition-colors ${
                          placementAnswers.katakana === opt.val
                            ? 'bg-[#1f1a14] text-white border-[#1f1a14] dark:bg-white dark:text-[#111111]'
                            : 'bg-[#f7f2e8] text-[#352f28] border-[#dfd5c5] dark:bg-white/5 dark:text-slate-300 dark:border-white/10'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="rounded-xl border border-[#e4dac9] dark:border-white/10 bg-white dark:bg-white/5 p-3 space-y-2">
                  <p className="font-semibold text-[#1f1a14] dark:text-white">
                    3. Do you know basic particles (<span className="font-jp">は, を, に</span>) &amp; <span className="font-jp">です</span>?
                  </p>
                  <div className="flex gap-2">
                    {[
                      { label: 'Yes', val: true },
                      { label: 'Not yet', val: false },
                    ].map((opt) => (
                      <button
                        key={String(opt.val)}
                        onClick={() => setPlacementAnswers((p) => ({ ...p, particles: opt.val }))}
                        className={`flex-1 rounded-lg px-3 py-2 font-bold border transition-colors ${
                          placementAnswers.particles === opt.val
                            ? 'bg-[#1f1a14] text-white border-[#1f1a14] dark:bg-white dark:text-[#111111]'
                            : 'bg-[#f7f2e8] text-[#352f28] border-[#dfd5c5] dark:bg-white/5 dark:text-slate-300 dark:border-white/10'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  onClick={() => setShowPlacementModal(false)}
                  className="rounded-lg px-4 py-2 text-xs font-semibold text-[#6a6258] dark:text-slate-300 hover:bg-black/5 dark:hover:bg-white/10"
                >
                  Cancel
                </button>
                <button
                  onClick={handlePlacementFinish}
                  className="rounded-lg bg-[#1f1a14] dark:bg-[#d4b886] text-white dark:text-[#1a1623] px-4 py-2 text-xs font-bold hover:opacity-90 transition-opacity"
                >
                  Jump to My Best Chapter
                </button>
              </div>
            </div>
          </div>
        )}

        <button
          onClick={() => setEncyclopediaMode(true)}
          className="mt-6 text-xs font-semibold text-[#7a7062] hover:text-[#1f1a14] dark:hover:text-white transition-colors"
        >
          Switch to Encyclopedia Reference Mode
        </button>
      </div>
    );
  }

  // =========================================================================
  // 2. PRINTED TABLE OF CONTENTS (OPEN 2-PAGE SPREAD)
  // =========================================================================
  if (viewMode === 'toc') {
    const q = tocSearchQuery.trim().toLowerCase();
    const filteredParts = (
      tocVolumeFilter === 'all' ? parts : parts.filter((p) => p.partNumber === tocVolumeFilter)
    )
      .map((part) => ({
        ...part,
        chapters: part.chapters.filter((ch) => {
          if (tocBookmarkedOnly && !bookmarkedChapterIds.includes(ch.id)) return false;
          if (!q) return true;
          return (
            ch.title.toLowerCase().includes(q) ||
            ch.subtitle.toLowerCase().includes(q) ||
            ch.tag.toLowerCase().includes(q) ||
            ch.pages.some((p) => p.heading.toLowerCase().includes(q))
          );
        }),
      }))
      .filter((part) => part.chapters.length > 0);
    const leftParts =
      tocVolumeFilter === 'all' && !q && !tocBookmarkedOnly
        ? filteredParts.filter((p) => p.partNumber <= 3)
        : filteredParts;
    const rightParts =
      tocVolumeFilter === 'all' && !q && !tocBookmarkedOnly
        ? filteredParts.filter((p) => p.partNumber >= 4)
        : [];

    const renderPartList = (subset: typeof parts) =>
      subset.map((part) => (
        <div key={part.partNumber} className="space-y-2.5">
          <h3 className="font-serif text-sm sm:text-base font-bold text-[#1f1a14] dark:text-white border-b border-[#d6cbb7] dark:border-white/15 pb-1">
            {part.partTitle}
          </h3>
          <div className="space-y-1">
            {part.chapters.map((ch) => {
              const pNum = (chapterStartLeaf.get(ch.id) ?? 0) + 1;
              const isDone = guidedCompletedIds.includes(ch.id);
              return (
                <button
                  key={ch.id}
                  onClick={() => openAtChapter(ch)}
                  className="w-full flex items-baseline gap-2 py-1.5 sm:py-1 text-left group hover:text-[#6d5dfc] transition-colors"
                >
                  <span className="text-xs font-bold text-[#8b7355] dark:text-indigo-300 shrink-0 w-12 sm:w-14">
                    Ch. {ch.chapterNumber}
                  </span>
                  <span className="min-w-0 flex-1 font-serif text-xs sm:text-sm text-[#1f1a14] dark:text-slate-200 group-hover:underline truncate">
                    {ch.title}
                  </span>
                  <span className="hidden sm:block flex-1 max-w-[40px] border-b border-dotted border-[#cbbda8] dark:border-white/15" />
                  <span className="text-xs font-serif text-[#7a7062] dark:text-slate-400 shrink-0">
                    {bookmarkedChapterIds.includes(ch.id) ? '★ ' : ''}
                    {isDone ? '✓ ' : ''}p. {pNum}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      ));

    return (
      <div className="mx-auto max-w-6xl py-3 sm:py-4 space-y-4 animate-in fade-in duration-200">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setViewMode(previousView === 'toc' ? 'cover' : previousView)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#dcd1be] dark:border-white/10 bg-[#fdfbf7] dark:bg-[#16161a] px-2.5 py-1 font-semibold text-[#5d5449] hover:text-[#1f1a14] dark:text-slate-300 dark:hover:text-white transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back</span>
            </button>
            <button
              onClick={() => navigateToView('cover')}
              className="font-semibold text-[#6a6258] hover:text-[#1f1a14] dark:text-slate-300 dark:hover:text-white"
            >
              Cover
            </button>
          </div>
          <span className="font-serif italic text-[#7a7062] dark:text-slate-400">
            Table of Contents · {bookLeaves.length} Pages
          </span>
          <button
            onClick={() => navigateToView('appendix')}
            className="font-semibold text-[#8b7355] hover:underline dark:text-indigo-300"
          >
            Vocabulary Appendix ({allLearnedCards.length})
          </button>
        </div>

        {/* Search & Volume Filter Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-2.5">
          <div className="relative flex-1 max-w-md">
            <Search className="h-3.5 w-3.5 text-[#8b7355] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={tocSearchQuery}
              onChange={(e) => setTocSearchQuery(e.target.value)}
              placeholder="Search grammar, topics, particles, or chapters..."
              className="w-full rounded-full border border-[#dfd5c5] dark:border-white/15 bg-[#fdfbf7] dark:bg-[#16161a] pl-8 pr-8 py-1.5 text-xs text-[#1f1a14] dark:text-white placeholder:text-[#8b7355]/70"
            />
            {tocSearchQuery && (
              <button
                onClick={() => setTocSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#8b7355] hover:text-[#1f1a14]"
                aria-label="Clear search"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
          <button
            onClick={() => setTocBookmarkedOnly((v) => !v)}
            className={`shrink-0 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold border transition-colors ${
              tocBookmarkedOnly
                ? 'bg-[#d4b886] text-[#1a1623] border-[#d4b886]'
                : 'bg-[#fdfbf7] dark:bg-[#16161a] text-[#6a6258] dark:text-slate-300 border-[#dfd5c5] dark:border-white/10'
            }`}
          >
            <Bookmark className="h-3 w-3" />
            <span>Bookmarked ({bookmarkedChapterIds.length})</span>
          </button>
        </div>

        {/* Mobile-friendly Volume Filter Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
          <button
            onClick={() => setTocVolumeFilter('all')}
            className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-bold border transition-colors ${
              tocVolumeFilter === 'all'
                ? 'bg-[#1f1a14] dark:bg-white text-white dark:text-[#111111] border-[#1f1a14] dark:border-white'
                : 'bg-[#fdfbf7] dark:bg-[#16161a] text-[#6a6258] dark:text-slate-300 border-[#dfd5c5] dark:border-white/10'
            }`}
          >
            All Volumes
          </button>
          {parts.map((part) => (
            <button
              key={part.partNumber}
              onClick={() => setTocVolumeFilter(part.partNumber)}
              className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-bold border transition-colors ${
                tocVolumeFilter === part.partNumber
                  ? 'bg-[#1f1a14] dark:bg-white text-white dark:text-[#111111] border-[#1f1a14] dark:border-white'
                  : 'bg-[#fdfbf7] dark:bg-[#16161a] text-[#6a6258] dark:text-slate-300 border-[#dfd5c5] dark:border-white/10'
              }`}
            >
              Vol. {part.partNumber}
            </button>
          ))}
        </div>

        <div className={`grid grid-cols-1 ${rightParts.length > 0 ? 'lg:grid-cols-2' : ''} rounded-3xl bg-white dark:bg-[#18181A] border border-stone-200/80 dark:border-white/10 shadow-sm overflow-hidden`}>
          <div className={`p-5 sm:p-8 space-y-6 ${rightParts.length > 0 ? 'lg:border-r lg:border-stone-200/70 dark:lg:border-white/10' : ''}`}>
            <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#181814] dark:text-white">
              Table of Contents
            </h2>
            {renderPartList(leftParts)}
          </div>
          {rightParts.length > 0 && (
            <div className="p-5 sm:p-8 space-y-6">
              <div className="hidden lg:block text-right text-xs font-semibold text-stone-400">
                Japanese From Scratch to N1
              </div>
              {renderPartList(rightParts)}
            </div>
          )}
        </div>
      </div>
    );
  }

  // =========================================================================
  // 3. VOCABULARY APPENDIX (SRS + AUDIO)
  // =========================================================================
  if (viewMode === 'appendix') {
    const currentReviewCard = dueCards[0] || null;
    return (
      <div className="mx-auto max-w-4xl py-4 space-y-6 animate-in fade-in duration-200">
        <div className="flex items-center justify-between text-xs">
          <button
            onClick={() => setViewMode(previousView === 'appendix' ? 'book' : previousView)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#dcd1be] dark:border-white/10 bg-[#fdfbf7] dark:bg-[#16161a] px-2.5 py-1 font-semibold text-[#5d5449] hover:text-[#1f1a14] dark:text-slate-300 dark:hover:text-white transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back</span>
          </button>
          <button
            onClick={() => navigateToView('toc')}
            className="font-semibold text-[#8b7355] hover:underline dark:text-indigo-300"
          >
            Table of Contents
          </button>
        </div>

        <div className="rounded-2xl bg-[#fdfbf7] dark:bg-[#16161a] p-6 sm:p-10 border border-[#dfd5c5] dark:border-white/10 shadow-sm space-y-6">
          <div className="border-b border-[#e4dac9] dark:border-white/10 pb-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setAppendixTab('srs')}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
                  appendixTab === 'srs'
                    ? 'bg-[#1f1a14] dark:bg-white text-white dark:text-[#111111]'
                    : 'bg-[#f3ede2] dark:bg-white/10 text-[#5d5449] dark:text-slate-300'
                }`}
              >
                Flashcard Review ({dueCards.length > 0 ? `${dueCards.length} ready` : `${allLearnedCards.length} saved`})
              </button>
              <button
                onClick={() => setAppendixTab('reference')}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
                  appendixTab === 'reference'
                    ? 'bg-[#1f1a14] dark:bg-white text-white dark:text-[#111111]'
                    : 'bg-[#f3ede2] dark:bg-white/10 text-[#5d5449] dark:text-slate-300'
                }`}
              >
                Conjugation &amp; Keigo Chart
              </button>
            </div>
          </div>

          {appendixTab === 'reference' ? (
            <div className="space-y-6 text-xs">
              <div>
                <h3 className="font-serif text-base font-bold text-[#1f1a14] dark:text-white mb-2">
                  Verb Conjugation Quick Reference
                </h3>
                <div className="overflow-x-auto rounded-xl border border-[#e4dac9] dark:border-white/10">
                  <table className="w-full text-left border-collapse">
                    <thead className="bg-[#f3ede2] dark:bg-white/5 text-[#5d5449] dark:text-slate-300">
                      <tr>
                        <th className="p-2.5">Form</th>
                        <th className="p-2.5">Group 1 (書く)</th>
                        <th className="p-2.5">Group 2 (食べる)</th>
                        <th className="p-2.5">Group 3 (する / 来る)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#efe7d8] dark:divide-white/10 font-jp">
                      <tr><td className="p-2.5 font-sans font-semibold">Polite (ます)</td><td className="p-2.5">書きます</td><td className="p-2.5">食べます</td><td className="p-2.5">します / 来ます</td></tr>
                      <tr><td className="p-2.5 font-sans font-semibold">Negative (ない)</td><td className="p-2.5">書かない</td><td className="p-2.5">食べない</td><td className="p-2.5">しない / 来ない</td></tr>
                      <tr><td className="p-2.5 font-sans font-semibold">て-form</td><td className="p-2.5">書いて</td><td className="p-2.5">食べて</td><td className="p-2.5">して / 来て</td></tr>
                      <tr><td className="p-2.5 font-sans font-semibold">Past (た)</td><td className="p-2.5">書いた</td><td className="p-2.5">食べた</td><td className="p-2.5">した / 来た</td></tr>
                      <tr><td className="p-2.5 font-sans font-semibold">Potential (Can)</td><td className="p-2.5">書ける</td><td className="p-2.5">食べられる</td><td className="p-2.5">できる / 来られる</td></tr>
                      <tr><td className="p-2.5 font-sans font-semibold">Passive</td><td className="p-2.5">書かれる</td><td className="p-2.5">食べられる</td><td className="p-2.5">される / 来られる</td></tr>
                      <tr><td className="p-2.5 font-sans font-semibold">Causative</td><td className="p-2.5">書かせる</td><td className="p-2.5">食べさせる</td><td className="p-2.5">させる / 来させる</td></tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <div>
                <h3 className="font-serif text-base font-bold text-[#1f1a14] dark:text-white mb-2">
                  Essential Keigo (Respectful &amp; Humble) Pairs
                </h3>
                <div className="overflow-x-auto rounded-xl border border-[#e4dac9] dark:border-white/10">
                  <table className="w-full text-left border-collapse">
                    <thead className="bg-[#f3ede2] dark:bg-white/5 text-[#5d5449] dark:text-slate-300">
                      <tr>
                        <th className="p-2.5">Plain</th>
                        <th className="p-2.5">Sonkeigo (Respectful · Others)</th>
                        <th className="p-2.5">Kenjougo (Humble · Self)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#efe7d8] dark:divide-white/10 font-jp">
                      <tr><td className="p-2.5">行く / 来る</td><td className="p-2.5">いらっしゃる</td><td className="p-2.5">参る (まいる)</td></tr>
                      <tr><td className="p-2.5">いる</td><td className="p-2.5">いらっしゃる</td><td className="p-2.5">おる</td></tr>
                      <tr><td className="p-2.5">する</td><td className="p-2.5">なさる</td><td className="p-2.5">いたす</td></tr>
                      <tr><td className="p-2.5">食べる / 飲む</td><td className="p-2.5">召し上がる</td><td className="p-2.5">いただく</td></tr>
                      <tr><td className="p-2.5">見る</td><td className="p-2.5">ご覧になる</td><td className="p-2.5">拝見する</td></tr>
                      <tr><td className="p-2.5">言う</td><td className="p-2.5">おっしゃる</td><td className="p-2.5">申す / 申し上げる</td></tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          ) : currentReviewCard ? (
            <div className="text-center space-y-5 py-4">
              <p translate="no" className="notranslate font-jp text-5xl font-bold text-[#1f1a14] dark:text-white">
                {currentReviewCard.target}
              </p>
              <button
                onClick={() => playJapaneseAudio(currentReviewCard.target, { rate: 0.85 })}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#f3ede2] dark:bg-white/10 px-4 py-2 text-xs font-bold text-[#1f1a14] dark:text-white"
              >
                <Volume2 className="h-3.5 w-3.5" />
                <span>Listen</span>
              </button>
              {!reviewRevealed ? (
                <div>
                  <button
                    onClick={() => setReviewRevealed(true)}
                    className="rounded-lg bg-[#1f1a14] dark:bg-white text-white dark:text-[#111111] px-6 py-2.5 text-sm font-bold"
                  >
                    Show Meaning
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  <p className="text-lg font-semibold text-[#1f1a14] dark:text-white">
                    {currentReviewCard.meaning} ({currentReviewCard.romaji})
                  </p>
                  <div className="flex items-center justify-center gap-3">
                    <button
                      onClick={() => {
                        recordReview(
                          currentReviewCard.id,
                          currentReviewCard.type,
                          currentReviewCard.target,
                          currentReviewCard.meaning,
                          currentReviewCard.romaji,
                          1
                        );
                        setReviewRevealed(false);
                      }}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#f3ede2] dark:bg-white/10 px-5 py-2 text-xs font-bold"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      <span>Review Again</span>
                    </button>
                    <button
                      onClick={() => {
                        recordReview(
                          currentReviewCard.id,
                          currentReviewCard.type,
                          currentReviewCard.target,
                          currentReviewCard.meaning,
                          currentReviewCard.romaji,
                          4
                        );
                        setReviewRevealed(false);
                      }}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 text-white px-5 py-2 text-xs font-bold"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      <span>Got It</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <p className="text-sm text-[#6a6258] dark:text-slate-400">
              {allLearnedCards.length === 0
                ? 'As you read chapters in the book, words will automatically be saved here for gentle review.'
                : 'All caught up! Use the Audio Reference below anytime.'}
            </p>
          )}

          <div className="pt-4 border-t border-[#e4dac9] dark:border-white/10 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-serif text-lg font-bold text-[#1f1a14] dark:text-white flex items-center gap-2">
                <Headphones className="h-4 w-4 text-[#8b7355]" />
                <span>Audio Companion</span>
              </h3>
              <AppSelect
                value={loungeChapterId}
                onChange={(val) => setLoungeChapterId(val)}
                ariaLabel="Audio Companion Chapter"
                size="sm"
                className="max-w-xs"
                options={chaptersWithItems.map((ch) => ({
                  value: ch.id,
                  label: `Ch. ${ch.chapterNumber}: ${ch.title}`,
                }))}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {loungeItems.map((c) => (
                <button
                  key={c.id}
                  onClick={() => playJapaneseAudio(c.japanese, { rate: 0.8 })}
                  className="flex items-center justify-between gap-2 rounded-lg bg-white/70 dark:bg-white/5 p-3 text-left border border-[#e4dac9] dark:border-white/10"
                >
                  <div>
                    <p translate="no" className="notranslate font-jp text-lg font-bold text-[#1f1a14] dark:text-white">
                      {c.japanese}
                    </p>
                    <p className="text-xs text-[#6a6258] dark:text-slate-300">{c.english}</p>
                  </div>
                  <Volume2 className="h-4 w-4 text-[#8b7355] shrink-0" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // 4. OPEN 2-PAGE PHYSICAL BOOK SPREAD
  // =========================================================================
  return (
    <div className="mx-auto max-w-7xl py-3 sm:py-5 space-y-4 animate-in fade-in duration-200">
      {/* Slim Book Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-3 px-1">
        <div className="flex items-center gap-2.5 sm:gap-4 text-xs">
          <button
            onClick={() => navigateToView(previousView === 'cover' ? 'cover' : 'toc')}
            className="inline-flex items-center gap-1 rounded-lg border border-[#dcd1be] dark:border-white/10 bg-[#fdfbf7] dark:bg-[#16161a] px-2.5 py-1 font-semibold text-[#5d5449] hover:text-[#1f1a14] dark:text-slate-300 dark:hover:text-white transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back</span>
          </button>
          <button
            onClick={() => navigateToView('cover')}
            className="font-semibold text-[#6a6258] hover:text-[#1f1a14] dark:text-slate-300 dark:hover:text-white"
          >
            Cover
          </button>
          <button
            onClick={() => navigateToView('toc')}
            className="inline-flex items-center gap-1 font-semibold text-[#6a6258] hover:text-[#1f1a14] dark:text-slate-300 dark:hover:text-white"
          >
            <List className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Table of Contents</span>
            <span className="sm:hidden">Contents</span>
          </button>
        </div>

        <span className="font-serif italic text-xs text-[#7a7062] dark:text-slate-400">
          {leftLeaf?.chapter.partTitle}
        </span>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="inline-flex items-center rounded-md border border-[#dcd1be] dark:border-white/15 bg-[#fdfbf7] dark:bg-[#1a1a1e] p-0.5 text-[11px]">
            {([0.75, 1, 1.25] as const).map((spd) => (
              <button
                key={spd}
                onClick={() => setAudioSpeed(spd)}
                className={`px-1.5 py-0.5 rounded font-semibold transition-colors ${
                  audioSpeed === spd
                    ? 'bg-[#1f1a14] text-white dark:bg-white dark:text-[#111111]'
                    : 'text-[#6a6258] dark:text-slate-300'
                }`}
                title="Audio playback speed"
              >
                {spd}x
              </button>
            ))}
          </div>
          {leftLeaf && (
            <button
              onClick={() => toggleChapterBookmark(leftLeaf.chapter.id)}
              className={`inline-flex items-center gap-1 rounded-md border px-2 py-1 text-[11px] font-semibold transition-colors ${
                bookmarkedChapterIds.includes(leftLeaf.chapter.id)
                  ? 'border-[#d4b886] bg-[#d4b886]/20 text-[#7c5c22] dark:text-[#f5ecd9]'
                  : 'border-[#dcd1be] dark:border-white/15 text-[#6a6258] dark:text-slate-300'
              }`}
              title="Bookmark this chapter"
            >
              <Bookmark className="h-3 w-3" />
              <span className="hidden sm:inline">
                {bookmarkedChapterIds.includes(leftLeaf.chapter.id) ? 'Saved' : 'Save'}
              </span>
            </button>
          )}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const num = parseInt(jumpPageInput, 10);
              if (!isNaN(num) && num >= 1 && num <= bookLeaves.length) {
                const idx = num - 1;
                setLeafIndex(isMobileViewport ? idx : idx - (idx % 2));
                setJumpPageInput('');
              }
            }}
            className="hidden sm:flex items-center gap-1"
          >
            <input
              type="number"
              min={1}
              max={bookLeaves.length}
              value={jumpPageInput}
              onChange={(e) => setJumpPageInput(e.target.value)}
              placeholder={`Go to p. (1–${bookLeaves.length})`}
              className="w-32 rounded-md border border-[#dcd1be] dark:border-white/15 bg-[#fdfbf7] dark:bg-[#1a1a1e] px-2 py-1 text-[11px] text-[#1f1a14] dark:text-white"
            />
          </form>
          <button
            onClick={() => navigateToView('appendix')}
            className="text-xs font-semibold text-[#8b7355] hover:underline dark:text-indigo-300"
          >
            Vocabulary Appendix {dueCards.length > 0 ? `(${dueCards.length})` : ''}
          </button>
        </div>
      </div>

      {/* Open Book (1 page on mobile, 2-page spread on desktop) */}
      <div
        {...bookSwipeHandlers}
        className="grid grid-cols-1 lg:grid-cols-2 rounded-3xl bg-white dark:bg-[#18181A] border border-stone-200/80 dark:border-white/10 shadow-sm overflow-hidden min-h-[420px] lg:min-h-[820px]"
      >
        {/* LEFT / ACTIVE PAGE */}
        <div className="p-5 sm:p-8 lg:p-12 flex flex-col justify-between lg:border-r lg:border-stone-200/70 dark:lg:border-white/10">
          <div className="space-y-6 sm:space-y-8">
            <div className="flex items-center justify-between gap-2 text-xs font-semibold text-stone-500 dark:text-stone-400 border-b border-stone-200/70 dark:border-white/10 pb-3">
              <span className="truncate">
                {isMobileViewport && leftLeaf ? leftLeaf.chapter.title : 'Japanese From Scratch to N1'}
              </span>
              <span className="shrink-0 px-2.5 py-0.5 rounded-full bg-[#FAF8F3] dark:bg-white/10 text-[#181814] dark:text-white">
                Chapter {leftLeaf?.chapter.chapterNumber}
              </span>
            </div>
            {leftLeaf && renderLeafBody(leftLeaf)}
          </div>
          <div className="pt-8 text-center text-xs font-semibold text-stone-400">
            Page {leftLeaf?.globalPage}
          </div>
        </div>

        {/* RIGHT PAGE (Desktop 2-Page Spread Only) */}
        {!isMobileViewport && (
          <div className="hidden lg:flex p-12 flex-col justify-between">
            <div className="space-y-8">
              <div className="flex items-center justify-between gap-2 text-xs font-semibold text-stone-500 dark:text-stone-400 border-b border-stone-200/70 dark:border-white/10 pb-3">
                <span className="truncate">{rightLeaf ? rightLeaf.chapter.title : 'End of Book'}</span>
                <span className="shrink-0 px-2.5 py-0.5 rounded-full bg-[#FAF8F3] dark:bg-white/10 text-[#181814] dark:text-white">
                  {rightLeaf ? `Chapter ${rightLeaf.chapter.chapterNumber}` : ''}
                </span>
              </div>
              {rightLeaf ? (
                renderLeafBody(rightLeaf)
              ) : (
                <div className="py-16 text-center space-y-3">
                  <p className="text-2xl font-extrabold text-[#181814] dark:text-white">
                    End of Book
                  </p>
                  <p className="text-sm text-stone-500 dark:text-stone-300">
                    You have reached the final page of Japanese From Scratch to N1.
                  </p>
                </div>
              )}
            </div>
            <div className="pt-10 text-center text-xs font-semibold text-stone-400">
              {rightLeaf ? `Page ${rightLeaf.globalPage}` : ''}
            </div>
          </div>
        )}
      </div>

      {/* Page Turn Controls + Direct Page Jump (Sticky thumb bar on mobile) */}
      <div className="sticky bottom-2 z-20 lg:static rounded-2xl lg:rounded-none bg-white/95 lg:bg-transparent dark:bg-[#1E1E20]/95 dark:lg:bg-transparent backdrop-blur-md lg:backdrop-blur-none border lg:border-0 border-stone-200/80 dark:border-white/10 p-3 lg:p-0 lg:px-1 lg:pt-2 shadow-lg lg:shadow-none flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 sm:gap-3">
        <div className="grid grid-cols-2 sm:flex items-center gap-2 sm:order-none order-1">
          <button
            onClick={turnPrevSpread}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-white dark:bg-[#1E1E20] border border-stone-200 dark:border-white/15 px-4 py-2.5 sm:py-2 text-xs font-bold text-[#181814] dark:text-white hover:bg-stone-50 transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{spreadStart === 0 ? 'Contents' : isMobileViewport ? 'Prev Page' : 'Previous Pages'}</span>
          </button>

          <button
            onClick={turnNextSpread}
            disabled={spreadStart + pageStep >= bookLeaves.length}
            className="sm:hidden inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#E8633A] text-white px-3 py-2.5 text-xs font-bold disabled:opacity-30 hover:bg-[#D5552E] transition-colors cursor-pointer"
          >
            <span>Next Page</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-between sm:justify-center gap-2 sm:gap-2.5 order-2 sm:order-none">
          <span className="text-xs font-semibold text-stone-500 dark:text-stone-400">
            {isMobileViewport
              ? `Page ${leftLeaf?.globalPage} of ${bookLeaves.length}`
              : `Pages ${leftLeaf?.globalPage}${rightLeaf ? `–${rightLeaf.globalPage}` : ''} of ${bookLeaves.length}`}
          </span>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const num = parseInt(jumpPageInput, 10);
              if (!isNaN(num) && num >= 1 && num <= bookLeaves.length) {
                const idx = num - 1;
                setLeafIndex(isMobileViewport ? idx : idx - (idx % 2));
                setJumpPageInput('');
                if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
            className="inline-flex items-center gap-1"
          >
            <input
              type="number"
              min={1}
              max={bookLeaves.length}
              value={jumpPageInput}
              onChange={(e) => setJumpPageInput(e.target.value)}
              placeholder="Page #"
              aria-label="Jump to page number"
              className="w-16 sm:w-20 rounded-xl border border-stone-200 dark:border-white/15 bg-white dark:bg-[#1E1E20] px-2.5 py-1.5 text-xs font-semibold text-[#181814] dark:text-white focus:outline-none focus:border-[#E8633A]"
            />
            <button
              type="submit"
              className="rounded-xl bg-stone-100 dark:bg-white/10 border border-stone-200 dark:border-white/15 px-3 py-1.5 text-xs font-bold text-[#181814] dark:text-white hover:bg-stone-200 transition-colors cursor-pointer"
            >
              Go
            </button>
          </form>
        </div>

        <button
          onClick={turnNextSpread}
          disabled={spreadStart + pageStep >= bookLeaves.length}
          className="hidden sm:inline-flex items-center gap-2 rounded-xl bg-[#E8633A] hover:bg-[#D5552E] text-white px-5 py-2.5 text-xs font-bold disabled:opacity-30 transition-colors cursor-pointer"
        >
          <span>{isMobileViewport ? 'Next Page' : 'Next Pages'}</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
