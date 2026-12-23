'use client';

import React, { useState, useMemo, useEffect } from 'react';
import type {
  RadicalDef,
  KanjiSynthesisReaction
} from '@/lib/data/radicals-chemistry';
import type {
  RadicalDeepDossier
} from '@/lib/data/radical-details-provider';
import { playJapaneseAudio } from '@/shared/lib/sound';
import { useSwipeGesture } from '@/shared/hooks/useSwipeGesture';
import { useAppStore } from '@/shared/lib/store';
import AppSelect from '@/shared/components/AppSelect';
import LearningImage from '@/shared/components/LearningImage';
import {
  Sparkles,
  Search,
  RotateCcw,
  Volume2,
  ArrowRight,
  BookOpen,
  Layers,
  CheckCircle2,
  Info,
  Flame,
  ArrowLeftRight,
  Lightbulb,
  Zap,
  BookMarked,
  GraduationCap,
  X,
  Compass,
  Database} from 'lucide-react';

function simplePositionLabel(position: string): string {
  const value = position.toLowerCase();
  if (value.includes('independent')) return 'on its own';
  if (value.includes('left') && value.includes('right')) return 'the left and right sides';
  if (value.includes('left')) return 'the left side';
  if (value.includes('right')) return 'the right side';
  if (value.includes('top') || value.includes('crown')) return 'the top';
  if (value.includes('bottom')) return 'the bottom';
  if (value.includes('wrap')) return 'around the kanji';
  if (value.includes('enclosure') || value.includes('box')) return 'a box around the kanji';
  if (value.includes('hook') || value.includes('barb')) return 'a small hook shape';
  if (value.includes('center')) return 'the middle';
  if (value.includes('anywhere')) return 'many places';
  if (value.includes('hanging')) return 'the top-left side';
  return 'many places';
}

interface KanjiChemistryLabProps {
  initialMode?: 'workbench' | 'encyclopedia' | 'guide' | 'recipes';
  standaloneEncyclopedia?: boolean;
}

export default function KanjiChemistryLab({
  initialMode = 'workbench',
  standaloneEncyclopedia = false,
}: KanjiChemistryLabProps) {
  const { selectedLevel } = useAppStore();

  // Navigation Modes: Workbench | Encyclopedia | Guide (What are radicals) | Recipes
  const [activeTab, setActiveTab] = useState<'workbench' | 'encyclopedia' | 'guide' | 'recipes'>(initialMode);

  useEffect(() => {
    setActiveTab(initialMode);
  }, [initialMode]);

  // Dynamic state loaded from database JSON tables via API (database/radicals.json, database/reactions.json)
  const [radicalsList, setRadicalsList] = useState<RadicalDef[]>([]);
  const [reactionsList, setReactionsList] = useState<KanjiSynthesisReaction[]>([]);
  const [inspectedDossier, setInspectedDossier] = useState<RadicalDeepDossier | null>(null);
  const [, setIsLoadingDatabase] = useState(true);
  const [, setIsLoadingDossier] = useState(false);

  // Reactor state (0 = Cannot combine / Standalone, 2/3/4/5 = N parts)
  const [partsCount, setPartsCount] = useState<0 | 2 | 3 | 4 | 5>(2);
  const [slots, setSlots] = useState<(RadicalDef | null)[]>([null, null]);
  const [selectedSlotIndex, setSelectedSlotIndex] = useState<number>(0);

  // Deep Dossier Modal State
  const [inspectedRadical, setInspectedRadical] = useState<RadicalDef | null>(null);
  const [dossierLevelFilter, setDossierLevelFilter] = useState<'ALL' | 'N5' | 'N4' | 'N3' | 'N2' | 'N1'>('ALL');
  const encyclopediaScrollPosRef = React.useRef<number>(0);
  const shouldRestoreEncyclopediaScrollRef = React.useRef<boolean>(false);

  useEffect(() => {
    if (!inspectedRadical && activeTab === 'encyclopedia' && shouldRestoreEncyclopediaScrollRef.current) {
      shouldRestoreEncyclopediaScrollRef.current = false;
      const targetY = encyclopediaScrollPosRef.current;
      const timer = setTimeout(() => {
        window.scrollTo({ top: targetY, behavior: 'instant' as ScrollBehavior });
      }, 30);
      return () => clearTimeout(timer);
    }
  }, [inspectedRadical, activeTab]);

  const handleOpenRadical = (rad: RadicalDef) => {
    if (typeof window !== 'undefined' && activeTab === 'encyclopedia') {
      encyclopediaScrollPosRef.current = window.scrollY;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    setInspectedRadical(rad);
  };

  const handleCloseRadical = () => {
    if (activeTab === 'encyclopedia') {
      shouldRestoreEncyclopediaScrollRef.current = true;
    }
    setInspectedRadical(null);
  };

  const dossierSwipeHandlers = useSwipeGesture({
    onSwipeRight: handleCloseRadical,
    enabled: Boolean(inspectedDossier),
  });

  // Fetch complete 214 radicals and reactions directly from database API
  useEffect(() => {
    setIsLoadingDatabase(true);
    Promise.all([
      fetch('/api/radicals?limit=250', { cache: 'no-store' }).then(res => res.json()),
      fetch('/api/radicals/reactions', { cache: 'no-store' }).then(res => res.json())
    ])
      .then(([radData, reactData]) => {
        if (radData && Array.isArray(radData.items) && radData.items.length > 0) {
          setRadicalsList(radData.items);
          const ninben = radData.items.find((r: RadicalDef) => r.radical === '亻' || r.number === 9) || radData.items[0];
          const kihen = radData.items.find((r: RadicalDef) => r.radical === '木' || r.number === 75) || radData.items[1];
          setSlots([ninben, kihen]);
        }
        if (Array.isArray(reactData) && reactData.length > 0) {
          setReactionsList(reactData);
        }
        setIsLoadingDatabase(false);
      })
      .catch(err => {
        console.error('Error fetching data from database folder:', err);
        setIsLoadingDatabase(false);
      });
  }, []);

  // Dynamically fetch deep bespoke dossier for inspected radical directly from database API
  useEffect(() => {
    if (!inspectedRadical) {
      setInspectedDossier(null);
      setIsLoadingDossier(false);
      return;
    }

    setIsLoadingDossier(true);
    setDossierLevelFilter('ALL');
    fetch(`/api/radicals/${inspectedRadical.number}/dossier`)
      .then(res => res.json())
      .then(data => {
        if (data && !data.error) {
          setInspectedDossier(data);
        }
        setIsLoadingDossier(false);
      })
      .catch(err => {
        console.error('Dossier fetch error from database:', err);
        setIsLoadingDossier(false);
      });
  }, [inspectedRadical]);

  // Palette filtering
  const [searchQuery, setSearchQuery] = useState('');
  const [positionFilter, setPositionFilter] = useState<string>('ALL');
  const [strokeFilter, setStrokeFilter] = useState<number | 'ALL'>('ALL');
  const [highYieldOnly, setHighYieldOnly] = useState(false);
  const [combinableOnly, setCombinableOnly] = useState(true);
  const [recipeTheme, setRecipeTheme] = useState<string>('ALL');

  const canAssignRadicalsToReaction = (
    rx: KanjiSynthesisReaction,
    chosen: RadicalDef[]
  ): boolean => {
    if (chosen.length > rx.components.length) return false;
    const used = new Array(rx.components.length).fill(false);

    const backtrack = (idx: number): boolean => {
      if (idx === chosen.length) return true;
      const rad = chosen[idx];
      const variants = [rad.radical, ...(rad.variants || [])];
      for (let i = 0; i < rx.components.length; i++) {
        if (!used[i] && variants.includes(rx.components[i].radical)) {
          used[i] = true;
          if (backtrack(idx + 1)) return true;
          used[i] = false;
        }
      }
      return false;
    };

    return backtrack(0);
  };

  // Reactions filtered by global "Pick a level" selector
  const levelFilteredReactions = useMemo(() => {
    if (!selectedLevel || selectedLevel === 'ALL') return reactionsList;
    return reactionsList.filter(rx => rx.jlpt === selectedLevel);
  }, [reactionsList, selectedLevel]);

  // Reset incompatible slots when Pick a level changes
  useEffect(() => {
    if (partsCount === 0 || levelFilteredReactions.length === 0) return;
    const filled = slots.filter((s): s is RadicalDef => s !== null);
    if (filled.length === 0) return;
    const stillValid = levelFilteredReactions.some(
      rx =>
        (partsCount === 5 ? rx.components.length >= 5 : rx.components.length === partsCount) &&
        canAssignRadicalsToReaction(rx, filled)
    );
    if (!stillValid) {
      setSlots(Array(partsCount).fill(null));
      setSelectedSlotIndex(0);
    }
  }, [selectedLevel, levelFilteredReactions]);

  // Active Reaction match
  const activeReaction = useMemo(() => {
    if (partsCount === 0) return null;
    const filled = slots.filter((s): s is RadicalDef => s !== null);
    if (filled.length !== partsCount) return null;
    return (
      reactionsList.find(
        rx =>
          (partsCount === 5 ? rx.components.length >= 5 : rx.components.length === partsCount) &&
          canAssignRadicalsToReaction(rx, filled)
      ) || null
    );
  }, [slots, partsCount, reactionsList]);

  // Suggestions for first chosen slot (or all recipes for partsCount when empty)
  const primarySlot = slots.find((s): s is RadicalDef => s !== null) || null;
  const suggestedReactionsForPrimary = useMemo(() => {
    if (partsCount === 0) return [];
    const byCount = levelFilteredReactions.filter(rx =>
      partsCount === 5 ? rx.components.length >= 5 : rx.components.length === partsCount
    );
    if (!primarySlot) return byCount;
    const variants = [primarySlot.radical, ...(primarySlot.variants || [])];
    return byCount.filter(rx => rx.components.some(c => variants.includes(c.radical)));
  }, [primarySlot, partsCount, levelFilteredReactions]);

  // Full selectable parts pool: 214 radicals + any extra sub-parts used in multi-part kanji
  const allSelectableParts = useMemo(() => {
    const knownGlyphs = new Set<string>();
    for (const r of radicalsList) {
      knownGlyphs.add(r.radical);
      for (const v of r.variants || []) knownGlyphs.add(v);
    }

    const extraMap = new Map<string, RadicalDef>();
    let nextNum = 1001;

    for (const rx of reactionsList) {
      for (const comp of rx.components) {
        if (!comp.radical || knownGlyphs.has(comp.radical)) continue;
        const existing = extraMap.get(comp.radical);
        if (existing) {
          if (existing.sampleKanji.length < 3 && !existing.sampleKanji.includes(rx.resultKanji)) {
            existing.sampleKanji.push(rx.resultKanji);
          }
        } else {
          extraMap.set(comp.radical, {
            number: nextNum++,
            radical: comp.radical,
            variants: [],
            strokes: 0,
            nameKana: comp.name || comp.radical,
            nameRomaji: '',
            meaning: comp.meaning || comp.name || 'Kanji part',
            position: (comp.position as RadicalDef['position']) || 'omni',
            positionName: comp.position || 'Component',
            isHighYield: false,
            mnemonic: `Building block used in kanji like ${rx.resultKanji}.`,
            sampleKanji: [rx.resultKanji],
          });
        }
      }
    }

    return [...radicalsList, ...Array.from(extraMap.values())];
  }, [radicalsList, reactionsList]);

  // Dedicated Encyclopedia list: ALWAYS all 214 traditional Kangxi radicals (never filtered by Workbench combinableOnly/partsCount)
  const encyclopediaRadicals = useMemo(() => {
    return radicalsList.filter(rad => {
      if (highYieldOnly && !rad.isHighYield) return false;
      if (positionFilter !== 'ALL' && rad.position !== positionFilter) return false;
      if (strokeFilter !== 'ALL' && rad.strokes !== strokeFilter) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchGlyph = rad.radical.includes(q) || (rad.variants || []).some(v => v.includes(q));
        const matchMeaning = rad.meaning.toLowerCase().includes(q);
        const matchKana = rad.nameKana.includes(q);
        const matchRomaji = rad.nameRomaji.toLowerCase().includes(q);
        const matchSample = (rad.sampleKanji || []).some(s => s.includes(q));
        if (!matchGlyph && !matchMeaning && !matchKana && !matchRomaji && !matchSample) {
          return false;
        }
      }
      return true;
    });
  }, [radicalsList, highYieldOnly, positionFilter, strokeFilter, searchQuery]);

  // Filtered radicals list (Workbench)
  const filteredRadicals = useMemo(() => {
    const otherChosen = slots.filter(
      (s, idx): s is RadicalDef => idx !== selectedSlotIndex && s !== null
    );
    const pool = partsCount === 0 ? radicalsList : allSelectableParts;

    return pool.filter(rad => {
      if (partsCount === 0) {
        if (reactionsList.length > 0) {
          const radVariants = [rad.radical, ...(rad.variants || [])];
          const inAnyReaction = reactionsList.some(rx =>
            rx.components.some(c => radVariants.includes(c.radical))
          );
          if (inAnyReaction) return false;
        }
      } else if (combinableOnly && levelFilteredReactions.length > 0) {
        const candidateSet = [...otherChosen, rad];
        const canCombine = levelFilteredReactions.some(
          rx =>
            (partsCount === 5 ? rx.components.length >= 5 : rx.components.length === partsCount) &&
            canAssignRadicalsToReaction(rx, candidateSet)
        );
        if (!canCombine) return false;
      } else if (combinableOnly && reactionsList.length > 0 && levelFilteredReactions.length === 0) {
        return false;
      }
      if (!combinableOnly) {
        if (highYieldOnly && !rad.isHighYield) return false;
        if (positionFilter !== 'ALL' && rad.position !== positionFilter) return false;
        if (strokeFilter !== 'ALL' && rad.strokes !== strokeFilter) return false;
      }
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchGlyph = rad.radical.includes(q) || (rad.variants || []).some(v => v.includes(q));
        const matchMeaning = rad.meaning.toLowerCase().includes(q);
        const matchKana = rad.nameKana.includes(q);
        const matchRomaji = rad.nameRomaji.toLowerCase().includes(q);
        const matchSample = (rad.sampleKanji || []).some(s => s.includes(q));
        if (!matchGlyph && !matchMeaning && !matchKana && !matchRomaji && !matchSample) {
          return false;
        }
      }
      return true;
    });
  }, [radicalsList, allSelectableParts, reactionsList, levelFilteredReactions, combinableOnly, partsCount, slots, selectedSlotIndex, searchQuery, positionFilter, strokeFilter, highYieldOnly]);

  // Filtered recipes
  const filteredRecipes = useMemo(() => {
    if (recipeTheme === 'ALL') return levelFilteredReactions;
    return levelFilteredReactions.filter(rx => rx.theme === recipeTheme);
  }, [levelFilteredReactions, recipeTheme]);

  const handlePartsCountChange = (nextCount: 0 | 2 | 3 | 4 | 5) => {
    setPartsCount(nextCount);
    setSelectedSlotIndex(0);
    setSlots(Array(nextCount === 0 ? 1 : nextCount).fill(null));
  };

  const handleSelectRadical = (rad: RadicalDef) => {
    if (partsCount === 0) {
      if (slots[0]?.radical === rad.radical) {
        setSlots([null]);
      } else {
        setSlots([rad]);
      }
      setSelectedSlotIndex(0);
      return;
    }

    if (slots[selectedSlotIndex]?.radical === rad.radical) {
      const next = [...slots];
      next[selectedSlotIndex] = null;
      setSlots(next);
      return;
    }

    const nextSlots = [...slots];
    nextSlots[selectedSlotIndex] = rad;

    // If changing a slot makes the full set incompatible with any reaction of partsCount,
    // clear later/other slots if needed so the user can smoothly pick valid partners.
    const filled = nextSlots.filter((s): s is RadicalDef => s !== null);
    const hasMatch = levelFilteredReactions.some(
      rx =>
        (partsCount === 5 ? rx.components.length >= 5 : rx.components.length === partsCount) &&
        canAssignRadicalsToReaction(rx, filled)
    );
    if (!hasMatch) {
      for (let i = 0; i < partsCount; i++) {
        if (i !== selectedSlotIndex) nextSlots[i] = null;
      }
    }

    setSlots(nextSlots);

    // Advance focus to the next empty slot, or next slot index
    const nextEmpty = nextSlots.findIndex((s, idx) => idx > selectedSlotIndex && s === null);
    if (nextEmpty !== -1) {
      setSelectedSlotIndex(nextEmpty);
    } else {
      const anyEmpty = nextSlots.findIndex(s => s === null);
      if (anyEmpty !== -1) {
        setSelectedSlotIndex(anyEmpty);
      }
    }
  };

  const handleApplyRecipe = (rx: KanjiSynthesisReaction) => {
    const len = rx.components.length;
    const nextCount: 2 | 3 | 4 | 5 = len >= 5 ? 5 : len === 4 ? 4 : len === 3 ? 3 : 2;
    setPartsCount(nextCount);
    const mapped = rx.components.slice(0, nextCount).map(
      comp =>
        allSelectableParts.find(
          r => r.radical === comp.radical || (r.variants || []).includes(comp.radical)
        ) || null
    );
    while (mapped.length < nextCount) mapped.push(null);
    setSlots(mapped);
    setSelectedSlotIndex(0);
    setActiveTab('workbench');
  };

  const handleLoadInspectedIntoSlot = (slotIdx: 0 | 1) => {
    if (!inspectedRadical) return;
    const nextSlots = [...slots];
    nextSlots[slotIdx] = inspectedRadical;
    setSlots(nextSlots);
    setInspectedRadical(null);
    setActiveTab('workbench');
  };

  return (
    <div className="space-y-4 lg:space-y-6">

      {/* Top Hero Banner + Primary Navigation Tabs (hidden when opened as standalone Radicals Encyclopedia) */}
      {!standaloneEncyclopedia && (
        <div className="rounded-2xl lg:rounded-[26px] bg-white dark:bg-[#141416] text-[#111111] dark:text-white p-2.5 lg:p-6 shadow-xs border border-black/5 dark:border-white/10 relative overflow-hidden">
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="hidden lg:block space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#f7f4f7] dark:bg-white/10 border border-black/5 dark:border-white/10 text-[#55505c] dark:text-slate-300 text-xs font-black tracking-wide uppercase">
                <Sparkles className="w-3.5 h-3.5 text-[#111111] dark:text-white" />
                <span>部首研究室 • Kanji parts lab</span>
              </div>
              <div className="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-full bg-[#f4f1f6] dark:bg-white/10 border border-black/5 text-[#6a6670] dark:text-slate-300 text-[11px] font-bold">
                <Database className="w-3 h-3" />
                <span>214 helpful parts</span>
              </div>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
              Kanji parts
            </h1>
            <p className="text-sm text-[#6a6670] dark:text-slate-300 max-w-2xl leading-relaxed">
              Kanji are built from small parts. Learn what each part means, where it goes, and how it helps you understand a kanji.
            </p>
          </div>

          {/* Primary Navigation Tabs (Single-line scroll on mobile, crisp light pill container) */}
          <div className="flex flex-nowrap overflow-x-auto scrollbar-none lg:flex-wrap items-center gap-1 lg:gap-1.5 p-1 rounded-xl lg:rounded-2xl bg-[#f7f4f7] dark:bg-white/5 border border-black/5 dark:border-white/10 w-full lg:w-auto">
            <button
              onClick={() => setActiveTab('workbench')}
              className={`px-3 py-1.5 lg:px-3.5 lg:py-2 rounded-lg lg:rounded-xl text-[11px] lg:text-xs font-bold transition-all flex items-center gap-1.5 whitespace-nowrap shrink-0 ${activeTab === 'workbench'
                  ? 'bg-[#E8633A] text-white dark:lg:bg-white dark:lg:text-[#111111] shadow-xs'
                  : 'text-[#3d3a44] dark:text-slate-300 hover:text-[#111111] dark:hover:text-white hover:bg-white/70 dark:hover:bg-white/10'
                }`}
            >
              <Zap className="w-3.5 h-3.5" />
              <span>Build a kanji</span>
            </button>
            <button
              onClick={() => setActiveTab('encyclopedia')}
              className={`px-3 py-1.5 lg:px-3.5 lg:py-2 rounded-lg lg:rounded-xl text-[11px] lg:text-xs font-bold transition-all flex items-center gap-1.5 whitespace-nowrap shrink-0 ${activeTab === 'encyclopedia'
                  ? 'bg-[#E8633A] text-white dark:lg:bg-white dark:lg:text-[#111111] shadow-xs'
                  : 'text-[#3d3a44] dark:text-slate-300 hover:text-[#111111] dark:hover:text-white hover:bg-white/70 dark:hover:bg-white/10'
                }`}
            >
              <BookMarked className="w-3.5 h-3.5" />
              <span>Kanji parts</span>
            </button>
            <button
              onClick={() => setActiveTab('guide')}
              className={`px-3 py-1.5 lg:px-3.5 lg:py-2 rounded-lg lg:rounded-xl text-[11px] lg:text-xs font-bold transition-all flex items-center gap-1.5 whitespace-nowrap shrink-0 ${activeTab === 'guide'
                  ? 'bg-[#E8633A] text-white dark:lg:bg-white dark:lg:text-[#111111] shadow-xs'
                  : 'text-[#3d3a44] dark:text-slate-300 hover:text-[#111111] dark:hover:text-white hover:bg-white/70 dark:hover:bg-white/10'
                }`}
            >
              <GraduationCap className="w-3.5 h-3.5" />
              <span>What are kanji parts?</span>
            </button>
            <button
              onClick={() => setActiveTab('recipes')}
              className={`px-3 py-1.5 lg:px-3.5 lg:py-2 rounded-lg lg:rounded-xl text-[11px] lg:text-xs font-bold transition-all flex items-center gap-1.5 whitespace-nowrap shrink-0 ${activeTab === 'recipes'
                  ? 'bg-[#E8633A] text-white dark:lg:bg-white dark:lg:text-[#111111] shadow-xs'
                  : 'text-[#3d3a44] dark:text-slate-300 hover:text-[#111111] dark:hover:text-white hover:bg-white/70 dark:hover:bg-white/10'
                }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Examples ({reactionsList.length})</span>
            </button>
          </div>
        </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 1: WORKBENCH (INTERACTIVE REACTOR CHAMBER)                            */}
      {/* ========================================================================= */}
      {activeTab === 'workbench' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

          {/* Left Column: The Reactor Workbench (5 Cols) */}
          <div className="lg:col-span-5 space-y-4">

            <div className="rounded-3xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#141416] p-6 shadow-sm space-y-6">

              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/5 dark:border-white/15 pb-3">
                <div className="flex items-center space-x-2 text-[#111111] dark:text-white">
                  <Flame className="w-4 h-4 text-[#111111] dark:text-white" />
                  <span className="text-xs font-black uppercase tracking-wider">Make a kanji</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <AppSelect
                    value={String(partsCount)}
                    onChange={(val) => handlePartsCountChange(Number(val) as 0 | 2 | 3 | 4 | 5)}
                    ariaLabel="Number of kanji parts to combine"
                    size="sm"
                    options={[
                      { value: '2', label: '2 parts' },
                      { value: '3', label: '3 parts' },
                      { value: '4', label: '4 parts' },
                      { value: '5', label: '5+ parts' },
                      { value: '0', label: 'Cannot combine' },
                    ]}
                  />
                  {partsCount !== 0 && (
                    <button
                      onClick={() => {
                        const next = [...slots];
                        if (next.length >= 2) {
                          const first = next[0];
                          next[0] = next[1];
                          next[1] = first;
                          setSlots(next);
                        }
                      }}
                      title="Swap parts"
                      className="p-1.5 rounded-lg text-[#6a6670] hover:bg-[#efeaf0] dark:hover:bg-white/10 dark:hover:bg-indigo-950 transition-colors"
                    >
                      <ArrowLeftRight className="w-4 h-4" />
                    </button>
                  )}
                  <button
                    onClick={() => {
                      setSlots(Array(partsCount === 0 ? 1 : partsCount).fill(null));
                      setSelectedSlotIndex(0);
                    }}
                    title="Clear parts"
                    className="p-1.5 rounded-lg text-[#6a6670] hover:text-[#111111] dark:hover:text-white hover:bg-[#efeaf0] dark:hover:bg-white/10 dark:hover:bg-indigo-950 transition-colors"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Dynamic Slots (Standalone or 2, 3, 4, 5+ parts) */}
              <div className={`grid gap-2 ${
                partsCount === 0
                  ? 'grid-cols-1'
                  : partsCount === 2
                  ? 'grid-cols-2'
                  : partsCount === 3
                  ? 'grid-cols-3'
                  : partsCount === 4
                  ? 'grid-cols-2 sm:grid-cols-4'
                  : 'grid-cols-2 sm:grid-cols-3'
              }`}>
                {slots.map((slotRad, idx) => (
                  <div
                    key={idx}
                    onClick={() => setSelectedSlotIndex(idx)}
                    className={`cursor-pointer rounded-2xl border-2 p-2.5 text-center transition-all relative ${selectedSlotIndex === idx
                        ? 'border-[#E8633A] bg-[#f7f4f7]/50 dark:bg-[#f4f1f6] dark:bg-white/10 shadow-sm'
                        : 'border-dashed border-black/10 dark:border-white/15 bg-[#f7f4f7] dark:bg-white/10 hover:border-[#111111]/40 dark:hover:border-white/40'
                      }`}
                  >
                    {slotRad && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          const next = [...slots];
                          next[idx] = null;
                          setSlots(next);
                          setSelectedSlotIndex(idx);
                        }}
                        title={`Remove ${slotRad.radical}`}
                        aria-label={`Remove ${slotRad.radical}`}
                        className="absolute top-1.5 right-1.5 w-5 h-5 rounded-full bg-[#f7f4f7] dark:bg-white/10 text-[#6a6670] dark:text-slate-200 hover:bg-[#E8633A] hover:text-white flex items-center justify-center text-xs font-black transition-colors"
                      >
                        ×
                      </button>
                    )}
                    <span className="text-[10px] font-black uppercase tracking-wider text-[#6a6670] block mb-1 pr-4">
                      {partsCount === 0 ? 'Standalone part' : `Part ${idx + 1}`} {selectedSlotIndex === idx && '• Chosen'}
                    </span>
                    {slotRad ? (
                      <div className="space-y-1">
                        <span translate="no" className="notranslate font-jp text-3xl sm:text-4xl font-black text-[#111111] dark:text-white block">
                          {slotRad.radical}
                        </span>
                        <p className="text-[11px] font-bold text-[#111111] dark:text-white truncate">
                          {slotRad.nameKana}
                        </p>
                        <p className="text-[10px] text-[#6a6670] dark:text-slate-200 truncate">
                          {slotRad.meaning}
                        </p>
                      </div>
                    ) : (
                      <div className="py-4 text-[#6a6670] dark:text-[#3d3a44] text-xs font-medium">
                        + Pick
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Reaction Output Display */}
              {activeReaction ? (
                <div className="rounded-2xl border border-black/10 dark:border-white/15 bg-[#f7f4f7] dark:bg-white/10 dark:from-rose-950/30 dark:via-[#141416] dark:to-amber-950/20 p-5 space-y-4">

                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-full bg-[#f4f1f6] dark:bg-white/10 border border-black/10 text-[#3d3a44] dark:text-slate-200 text-[11px] font-black uppercase tracking-wider">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>You made a kanji</span>
                    </span>
                    <span className="text-xs font-extrabold px-2 py-0.5 rounded-lg bg-[#E8633A] text-white dark:bg-white dark:text-[#111111]">
                      Level {activeReaction.jlpt}
                    </span>
                  </div>

                  <div className="flex items-center space-x-3 sm:space-x-4">
                    <div className="w-16 h-16 sm:w-20 sm:h-20 shrink-0 rounded-2xl bg-white dark:bg-[#1a1a1d] border border-black/10 dark:border-white/15 dark:border-[#111111] dark:border-white/40 flex items-center justify-center shadow-md">
                      <span translate="no" className="notranslate font-jp text-4xl sm:text-5xl font-black text-[#111111] dark:text-white">
                        {activeReaction.resultKanji}
                      </span>
                    </div>

                    <div className="space-y-1 min-w-0 flex-1">
                      <h3 className="text-base sm:text-lg font-black text-[#111111] dark:text-white truncate">
                        {activeReaction.english}
                      </h3>
                      <div className="text-[11px] sm:text-xs text-[#111111] dark:text-slate-200 truncate">
                        <span className="font-bold text-[#111111] dark:text-white mr-1">Reading:</span>
                        {activeReaction.onyomi.join(', ') || 'None'}
                      </div>
                      <div className="text-[11px] sm:text-xs text-[#111111] dark:text-slate-200 truncate">
                        <span className="font-bold text-[#6a6670] mr-1">Another reading:</span>
                        {activeReaction.kunyomi.join(', ') || 'None'}
                      </div>
                    </div>

                    <button
                      onClick={() => playJapaneseAudio(activeReaction.resultKanji)}
                      className="ml-auto shrink-0 p-2 sm:p-2.5 rounded-xl bg-[#f7f4f7] dark:bg-white/10 text-[#111111] dark:text-white hover:bg-[#efeaf0] dark:hover:bg-white/10 transition-colors"
                      title="Audio Pronunciation"
                    >
                      <Volume2 className="w-4 h-4 sm:w-5 sm:h-5" />
                    </button>
                  </div>

                  <div className="p-3 rounded-xl bg-white/80 dark:bg-[#1a1a1d] border border-black/10 dark:border-white/15 text-xs font-mono font-bold text-[#111111] dark:text-slate-200 text-center">
                    {activeReaction.equation}
                  </div>

                  <div className="space-y-1.5 text-xs text-[#111111] dark:text-slate-200 leading-relaxed font-medium">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#111111] dark:text-white block">
                      How these two parts make this kanji
                    </span>
                    <p>
                      Think of it like this: {activeReaction.components.map((component) => component.meaning).join(' + ')}
                      {' '}can help you remember “{activeReaction.english}”.
                    </p>
                    <details className="pt-1">
                      <summary className="cursor-pointer text-[11px] font-bold text-[#6a6670]">Tell me the longer story</summary>
                      <p className="pt-2 text-[11px]">{activeReaction.synthesisStory}</p>
                    </details>
                  </div>

                  {activeReaction.phoneticInsight && (
                    <div className="p-3 rounded-xl bg-[#f4f1f6] dark:bg-white/10 border border-black/10 text-xs text-[#111111] dark:text-slate-200 space-y-1">
                      <div className="flex items-center space-x-1.5 font-bold text-[#3d3a44] dark:text-slate-200">
                        <Lightbulb className="w-3.5 h-3.5" />
                      <span>Sound hint:</span>
                      </div>
                      <p className="text-[11px] leading-relaxed">{activeReaction.phoneticInsight}</p>
                    </div>
                  )}

                  <div className="space-y-2 pt-1 border-t border-black/10 dark:border-white/15">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#6a6670] block">
                      Words you can use:
                    </span>
                    <div className="grid grid-cols-1 gap-1.5">
                      {activeReaction.vocabulary.map((voc, idx) => (
                        <div
                          key={idx}
                          className="flex items-center justify-between p-2 rounded-xl bg-white dark:bg-[#1a1a1d] border border-black/5 dark:border-white/15 text-xs"
                        >
                          <div className="flex items-baseline space-x-2">
                            <span translate="no" className="notranslate font-jp font-bold text-[#111111] dark:text-white">
                              {voc.word}
                            </span>
                            <span className="text-[11px] text-[#3d3a44] dark:text-slate-200 font-medium">
                              ({voc.kana})
                            </span>
                          </div>
                          <span className="text-[11px] text-[#111111] dark:text-slate-200">
                            {voc.meaning}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>
              ) : partsCount === 0 ? (
                <div className="rounded-2xl border border-black/10 dark:border-white/15 bg-[#f7f4f7] dark:bg-white/10 p-5 space-y-3">
                  {slots[0] ? (
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-black uppercase tracking-wider text-[#6a6670]">
                          Standalone Part #{slots[0].number}
                        </span>
                        <span className="text-[11px] font-bold text-[#6a6670]">
                          {slots[0].strokes} strokes
                        </span>
                      </div>
                      <p className="text-xs text-[#111111] dark:text-slate-200 leading-relaxed">
                        {slots[0].mnemonic}
                      </p>
                      {slots[0].sampleKanji.length > 0 && (
                        <div className="pt-2 border-t border-black/10 dark:border-white/15">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-[#111111] dark:text-white block mb-1.5">
                            Sample Kanji using {slots[0].radical}:
                          </span>
                          <div className="flex flex-wrap gap-1.5">
                            {slots[0].sampleKanji.map((k, idx) => (
                              <span
                                key={idx}
                                translate="no"
                                className="notranslate font-jp px-2.5 py-1 rounded-lg bg-white dark:bg-[#1a1a1d] border border-black/10 dark:border-white/15 text-sm font-black text-[#111111] dark:text-white"
                              >
                                {k}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                      <button
                        onClick={() => setInspectedRadical(slots[0])}
                        className="w-full py-2 rounded-xl bg-[#E8633A] text-white dark:bg-white dark:text-[#111111] text-xs font-bold hover:opacity-90 transition-colors"
                      >
                        Open Full Part Details
                      </button>
                    </div>
                  ) : (
                    <div className="text-center space-y-2 py-2">
                      <div className="w-10 h-10 rounded-full bg-[#f7f4f7] dark:bg-white/10 flex items-center justify-center mx-auto text-[#6a6670]">
                        <Info className="w-5 h-5" />
                      </div>
                      <h4 className="text-xs font-black uppercase tracking-wider text-[#111111] dark:text-white">
                        Parts that cannot be combined
                      </h4>
                      <p className="text-xs text-[#111111] dark:text-slate-200">
                        Pick any part on the right to inspect its meaning, mnemonic, and sample kanji.
                      </p>
                    </div>
                  )}
                </div>
              ) : (
                <div className="rounded-2xl border border-black/10 dark:border-white/15 bg-[#f7f4f7] dark:bg-white/10 p-5 text-center space-y-3">
                  <div className="w-10 h-10 rounded-full bg-[#f7f4f7] dark:bg-white/10 flex items-center justify-center mx-auto text-[#6a6670]">
                    <Info className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-xs font-black uppercase tracking-wider text-[#111111] dark:text-white">
                      No kanji yet
                    </h4>
                    <p className="text-xs text-[#111111] dark:text-slate-200">
                      {slots.every(Boolean)
                        ? `These ${partsCount} parts do not make a common kanji. Try one of the ideas below.`
                        : `Pick ${partsCount} parts to make a kanji.`}
                    </p>
                  </div>

                  {suggestedReactionsForPrimary.length > 0 && (
                    <div className="pt-2 text-left space-y-2 border-t border-black/10 dark:border-white/15">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#111111] dark:text-white block">
                        {primarySlot
                          ? `Kanji you can create with ${primarySlot.radical} (${suggestedReactionsForPrimary.length}):`
                          : `${partsCount === 5 ? '5+' : partsCount}-part kanji you can build (${suggestedReactionsForPrimary.length}):`}
                      </span>
                      <div className="flex flex-wrap gap-1.5 max-h-72 overflow-y-auto pr-1">
                        {suggestedReactionsForPrimary.map(rx => (
                          <button
                            key={rx.id}
                            onClick={() => handleApplyRecipe(rx)}
                            className="px-2.5 py-1.5 rounded-xl bg-white dark:bg-[#1a1a1d] border border-black/10 dark:border-white/15 text-xs font-bold text-[#111111] dark:text-white hover:border-[#111111] dark:hover:border-white transition-colors flex items-center space-x-1.5"
                          >
                            <span translate="no" className="notranslate font-jp text-[#111111] dark:text-white font-black">{rx.resultKanji}</span>
                            <span className="text-[11px] text-[#6a6670] font-normal">({rx.english})</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

            </div>

            {/* Quick helper tip */}
            <div className="rounded-2xl border border-black/10 dark:border-white/15 bg-[#f7f4f7] dark:bg-white/10 p-4 flex items-start space-x-3 text-xs text-[#111111] dark:text-slate-200">
              <Lightbulb className="w-4 h-4 text-[#6a6670] shrink-0 mt-0.5" />
              <div className="space-y-0.5">
                <span className="font-bold">Did you know?</span>
                <p className="text-[11px] text-[#111111] dark:text-slate-200">
                  Tap the <strong>info button</strong> on a part to see its meaning, sound, and kanji examples.
                </p>
              </div>
            </div>

          </div>

          {/* Right Column: Palette (7 Cols) */}
          <div className="lg:col-span-7 space-y-4">

            <div className="rounded-3xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#141416] p-6 shadow-sm space-y-4">

              <div className="space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h3 className="text-sm font-black text-[#111111] dark:text-white uppercase tracking-wider flex items-center space-x-2">
                      <Layers className="w-4 h-4 text-[#6a6670]" />
                      <span>Pick a kanji part</span>
                    </h3>
                    <p className="text-[11px] text-[#111111] dark:text-slate-200">
                      {partsCount === 0
                        ? `Showing ${filteredRadicals.length} parts that cannot be combined`
                        : combinableOnly
                        ? (() => {
                            const otherChosen = slots.filter(
                              (s, idx): s is RadicalDef => idx !== selectedSlotIndex && s !== null
                            );
                            if (otherChosen.length > 0) {
                              return `Showing ${filteredRadicals.length} parts that combine with ${otherChosen.map(s => s.radical).join(' + ')}`;
                            }
                            return `Showing ${filteredRadicals.length} combinable ${partsCount === 5 ? '5+' : partsCount}-part kanji pieces`;
                          })()
                        : `Showing ${filteredRadicals.length} of ${radicalsList.length || 214} parts`}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      onClick={() => setCombinableOnly(!combinableOnly)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors flex items-center space-x-1.5 ${combinableOnly
                          ? 'bg-[#E8633A] text-white dark:bg-white dark:text-[#111111] shadow-xs'
                          : 'bg-[#f7f4f7] dark:bg-white/10 text-[#3d3a44] dark:text-slate-200 hover:bg-[#efeaf0] dark:hover:bg-white/10'
                        }`}
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Combinable only</span>
                    </button>

                    {!combinableOnly && (
                      <button
                        onClick={() => setHighYieldOnly(!highYieldOnly)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors flex items-center space-x-1.5 ${highYieldOnly
                            ? 'bg-[#E8633A] text-white dark:bg-white dark:text-[#111111] shadow-xs'
                            : 'bg-[#f7f4f7] dark:bg-white/10 text-[#3d3a44] dark:text-slate-200 hover:bg-[#efeaf0] dark:hover:bg-white/10'
                          }`}
                      >
                        <Flame className="w-3.5 h-3.5" />
                        <span>Show the most useful parts first</span>
                      </button>
                    )}
                  </div>
                </div>

                {/* Search Bar */}
                <div className="relative">
                  <Search className="w-4 h-4 text-[#6a6670] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Find a part: water, hand, or a Japanese name..."
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-black/10 dark:border-white/15 bg-[#f7f4f7] dark:bg-[#1a1a1d] text-xs text-[#111111] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#111111] dark:focus:ring-white"
                  />
                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery('')}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[#6a6670] hover:text-[#111111] dark:hover:text-white"
                    >
                      Clear
                    </button>
                  )}
                </div>

                {!combinableOnly && (
                  <>
                    {/* Position Filter Pills */}
                    <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
                      <span className="text-[10px] font-bold text-[#6a6670] uppercase tracking-wider shrink-0 mr-1">Position:</span>
                      {[
                        { id: 'ALL', label: 'All' },
                        { id: 'hen', label: 'Left side' },
                        { id: 'tsukuri', label: 'Right side' },
                        { id: 'kanmuri', label: 'Top' },
                        { id: 'ashi', label: 'Bottom' },
                        { id: 'kamae', label: 'Box' },
                        { id: 'tare', label: 'Hanging' },
                        { id: 'nyou', label: 'Wrap' },
                      ].map(pos => (
                        <button
                          key={pos.id}
                          onClick={() => setPositionFilter(pos.id)}
                          className={`px-2.5 py-1 rounded-lg text-[11px] font-bold whitespace-nowrap transition-colors ${positionFilter === pos.id
                              ? 'bg-[#E8633A] text-white dark:bg-white dark:text-[#111111]'
                              : 'bg-[#f7f4f7] dark:bg-white/10 text-[#111111] dark:text-slate-200 hover:bg-[#efeaf0] dark:hover:bg-white/10'
                            }`}
                        >
                          {pos.label}
                        </button>
                      ))}
                    </div>

                    {/* Stroke Count Filter Pills */}
                    <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
                      <span className="text-[10px] font-bold text-[#6a6670] uppercase tracking-wider shrink-0 mr-1">Strokes:</span>
                      {(['ALL', 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] as const).map(st => (
                        <button
                          key={String(st)}
                          onClick={() => setStrokeFilter(st)}
                          className={`px-2.5 py-0.5 rounded-lg text-[11px] font-bold transition-colors ${strokeFilter === st
                              ? 'bg-[#E8633A] text-white dark:bg-white dark:text-[#111111]'
                              : 'bg-[#f7f4f7] dark:bg-white/10 text-[#111111] dark:text-slate-200 hover:bg-[#efeaf0] dark:hover:bg-white/10'
                            }`}
                        >
                          {st === 'ALL' ? 'All' : `${st} str`}
                        </button>
                      ))}
                    </div>
                  </>
                )}

              </div>

              {/* The Grid of Radicals */}
              {filteredRadicals.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-black/10 dark:border-white/15 bg-[#f7f4f7] dark:bg-[#1a1a1d] p-8 text-center space-y-2">
                  <p className="text-sm font-bold text-[#111111] dark:text-slate-200">
                    No matching combinable parts found
                  </p>
                  <p className="text-xs text-[#111111] dark:text-slate-200">
                    Try clearing your search or position/stroke filters.
                  </p>
                  <button
                    onClick={() => {
                      setSearchQuery('');
                      setPositionFilter('ALL');
                      setStrokeFilter('ALL');
                      setHighYieldOnly(false);
                    }}
                    className="mt-2 inline-flex items-center px-3 py-1.5 rounded-xl bg-[#E8633A] text-white dark:bg-white dark:text-[#111111] text-xs font-bold hover:opacity-90 transition-colors"
                  >
                    Reset filters
                  </button>
                </div>
              ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5 max-h-[500px] overflow-y-auto pr-1">
                {filteredRadicals.map((rad, idx) => {
                  const isSelected = slots.some(s => s?.radical === rad.radical);

                  return (
                    <div
                      key={`${rad.number}-${rad.radical}-${idx}`}
                      className={`rounded-2xl border p-2.5 transition-all text-left relative group ${isSelected
                          ? 'border-[#E8633A] bg-[#f7f4f7]/50 dark:bg-[#f4f1f6] dark:bg-white/10 ring-2 ring-black/10 dark:ring-white/20'
                          : 'border-black/10 dark:border-white/15 bg-white dark:bg-[#1a1a1d] hover:border-[#111111]/40 dark:hover:border-white/40 dark:hover:border-black/10 hover:shadow-xs'
                        }`}
                    >
                      <div className="flex items-center justify-between text-[10px] mb-1">
                        <span className="font-mono text-[#6a6670]">
                          {rad.number <= 214 ? `#${rad.number}` : 'Part'}
                        </span>
                        <div className="flex items-center space-x-1">
                          {rad.number <= 214 && (
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setInspectedRadical(rad);
                              }}
                              title="Learn more about this part"
                              className="p-1 rounded-md text-[#6a6670] hover:text-[#111111] dark:hover:text-white hover:bg-[#f4f1f6] dark:hover:bg-white/10 dark:hover:bg-rose-950/50 transition-colors"
                            >
                              <Info className="w-3.5 h-3.5" />
                            </button>
                          )}
                          {rad.strokes > 0 && (
                            <span className="text-[#6a6670] font-semibold">{rad.strokes} str</span>
                          )}
                        </div>
                      </div>

                      <div
                        onClick={() => handleSelectRadical(rad)}
                        className="cursor-pointer"
                      >
                        <div className="flex items-center space-x-2.5">
                          <span translate="no" className="notranslate font-jp text-3xl font-black text-[#111111] dark:text-white group-hover:text-[#111111] dark:group-hover:text-white transition-colors">
                            {rad.radical}
                          </span>
                          <div className="min-w-0">
                            <div className="text-[11px] font-bold text-[#111111] dark:text-slate-200 truncate">
                              {rad.nameKana}
                            </div>
                            <div className="text-[10px] text-[#111111] dark:text-slate-200 truncate">
                              {rad.meaning}
                            </div>
                          </div>
                        </div>

                        <div className="mt-2 pt-1.5 border-t border-black/5 dark:border-white/15 flex items-center justify-between text-[10px]">
                          <span className="text-[#6a6670] truncate max-w-[80px]">
                            {rad.positionName.split(' ')[0]}
                          </span>
                          <span translate="no" className="notranslate font-jp font-bold text-[#111111] dark:text-white">
                            {rad.sampleKanji.slice(0, 3).join(' ')}
                          </span>
                        </div>
                      </div>

                      {isSelected && (
                        <div className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#E8633A] text-white" />
                      )}
                    </div>
                  );
                })}
              </div>
              )}

            </div>

          </div>

        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 2: 214 RADICAL ENCYCLOPEDIA & COMPREHENSIVE DOSSIER CATALOG            */}
      {/* ========================================================================= */}
      {activeTab === 'encyclopedia' && !inspectedDossier && (
        <div className="space-y-6 animate-in fade-in duration-200">

          <div className="rounded-3xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#141416] p-6 sm:p-8 shadow-sm space-y-6">

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-black/10 dark:border-white/15 pb-6">
              <div>
                <span className="text-xs font-black uppercase tracking-wider text-[#111111] dark:text-white">
                  部首大百科 • Easy guide
                </span>
                <h2 className="text-2xl font-black text-[#111111] dark:text-white tracking-tight">
                  The 214 kanji parts
                </h2>
                <p className="text-xs sm:text-sm text-[#111111] dark:text-slate-200 max-w-3xl mt-1 leading-relaxed">
                  Each card tells you what a part means, where it goes, and which kanji use it. Click a card to learn more.
                </p>
              </div>

              {/* Quick interactive stats filter buttons */}
              <div className="flex items-center space-x-3 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    setHighYieldOnly(false);
                    setPositionFilter('ALL');
                    setStrokeFilter('ALL');
                  }}
                  className={`p-3 rounded-2xl border text-center transition-all cursor-pointer ${
                    !highYieldOnly
                      ? 'bg-[#E8633A] text-white dark:bg-white dark:text-[#111111] border-transparent shadow-xs'
                      : 'bg-[#f7f4f7] dark:bg-white/10 text-[#111111] dark:text-white border-black/10 dark:border-white/15 hover:bg-[#efeaf0]'
                  }`}
                  title="Show all 214 radicals"
                >
                  <div className="text-xl font-black">{radicalsList.length || 214}</div>
                  <div className="text-[10px] font-bold uppercase opacity-80">All Radicals</div>
                </button>
                <button
                  type="button"
                  onClick={() => setHighYieldOnly((v) => !v)}
                  className={`p-3 rounded-2xl border text-center transition-all cursor-pointer ${
                    highYieldOnly
                      ? 'bg-[#E8633A] text-white dark:bg-white dark:text-[#111111] border-transparent shadow-xs'
                      : 'bg-[#f7f4f7] dark:bg-white/10 text-[#111111] dark:text-white border-black/10 dark:border-white/15 hover:bg-[#efeaf0]'
                  }`}
                  title="Filter to high-frequency useful radicals"
                >
                  <div className="text-xl font-black">
                    {radicalsList.filter((r) => r.isHighYield).length || 133}
                  </div>
                  <div className="text-[10px] font-bold uppercase opacity-80">Useful first</div>
                </button>
              </div>
            </div>

            {/* Filter Bar */}
            <div className="space-y-3">
              <div className="relative">
                <Search className="w-4 h-4 text-[#6a6670] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Find a part by meaning, Japanese name, or kanji..."
                  className="w-full pl-10 pr-4 py-3 rounded-2xl border border-black/10 dark:border-white/15 bg-[#f7f4f7] dark:bg-[#1a1a1d] text-xs text-[#111111] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#111111] dark:focus:ring-white"
                />
              </div>

              <div className="flex flex-wrap items-center gap-1.5 text-xs">
                <span className="text-[11px] font-bold text-[#6a6670] uppercase tracking-wider mr-2">Filter Position:</span>
                {[
                  { id: 'ALL', label: 'All 214' },
                  { id: 'hen', label: 'Left side' },
                  { id: 'tsukuri', label: 'Right side' },
                  { id: 'kanmuri', label: 'Top' },
                  { id: 'ashi', label: 'Bottom' },
                  { id: 'kamae', label: 'Box' },
                  { id: 'tare', label: 'Hanging' },
                  { id: 'nyou', label: 'Wrap' },
                ].map(pos => (
                  <button
                    key={pos.id}
                    onClick={() => setPositionFilter(pos.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${positionFilter === pos.id
                        ? 'bg-[#E8633A] text-white dark:bg-white dark:text-[#111111] shadow-xs'
                        : 'bg-[#f7f4f7] dark:bg-white/10 text-[#111111] dark:text-slate-200 hover:bg-[#efeaf0] dark:hover:bg-white/10'
                      }`}
                  >
                    {pos.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Comprehensive 214 Cards Grid */}
            <div className="flex items-center justify-between text-xs text-[#6a6670] dark:text-slate-400 px-1">
              <span>
                Showing <strong className="text-[#111111] dark:text-white">{encyclopediaRadicals.length}</strong> of{' '}
                <strong className="text-[#111111] dark:text-white">{radicalsList.length || 214}</strong> traditional Kangxi radicals
              </span>
              <span className="text-[11px]">Click any radical for full dossier &amp; etymology</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5">
              {encyclopediaRadicals.map((rad, idx) => (
                <div
                  key={`${rad.number}-${rad.radical}-${idx}`}
                  onClick={() => handleOpenRadical(rad)}
                  className="cursor-pointer rounded-2xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#1a1a1d] p-4 hover:border-[#111111] dark:hover:border-white/50 hover:shadow-md transition-all flex flex-col justify-between space-y-3 group"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-md bg-[#f7f4f7] dark:bg-white/10 text-[#6a6670] dark:text-slate-300">
                        #{rad.number}
                      </span>
                      <span className="text-[11px] font-bold text-[#6a6670] dark:text-slate-300">
                        {rad.strokes} {rad.strokes === 1 ? 'stroke' : 'strokes'}
                      </span>
                    </div>

                    <div className="flex items-center space-x-3.5">
                      <div className="w-14 h-14 rounded-2xl bg-[#f7f4f7] dark:bg-white/10 border border-black/10 dark:border-white/15 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                        <span translate="no" className="notranslate font-jp text-3xl font-black text-[#111111] dark:text-white">
                          {rad.radical}
                        </span>
                      </div>

                      <div className="min-w-0 space-y-0.5">
                        <h4 className="text-xs font-black text-[#111111] dark:text-white truncate">
                          {rad.nameKana} <span className="font-normal text-[#6a6670] dark:text-slate-400">({rad.nameRomaji})</span>
                        </h4>
                        <p className="text-[11px] font-semibold text-[#111111] dark:text-white">
                          {rad.meaning}
                        </p>
                        <p className="text-[10px] text-[#6a6670] dark:text-slate-400 truncate">
                          Appears on {simplePositionLabel(rad.positionName)}
                          {rad.variants && rad.variants.length > 0 ? ` · Alt: ${rad.variants.join(' ')}` : ''}
                        </p>
                      </div>
                    </div>

                    <p className="text-[11px] text-[#111111] dark:text-slate-200 leading-relaxed">
                      {rad.mnemonic}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-black/5 dark:border-white/15 flex items-center justify-between gap-2 text-xs">
                    <span className="text-[10px] font-semibold text-[#6a6670] dark:text-slate-400 shrink-0">Examples:</span>
                    <span translate="no" className="notranslate font-jp font-bold text-[#111111] dark:text-white truncate">
                      {rad.sampleKanji.slice(0, 6).join(' ・ ')}
                    </span>
                  </div>
                </div>
              ))}
            </div>

          </div>

        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 3: WHAT ARE RADICALS? (RADICAL 101 MASTERCLASS)                       */}
      {/* ========================================================================= */}
      {activeTab === 'guide' && (
        <div className="space-y-6 animate-in fade-in duration-200">

          <div className="rounded-3xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#141416] p-6 sm:p-8 shadow-sm space-y-8">

            {/* Chapter 1: The Core Philosophy */}
            <div className="space-y-3">
              <div className="inline-flex items-center space-x-2 text-[#111111] dark:text-white text-xs font-black uppercase tracking-wider">
                <GraduationCap className="w-4 h-4" />
                <span>Lesson 1 • What is a kanji part?</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-[#111111] dark:text-white">
                What is a kanji part?
              </h2>
              <div className="text-xs sm:text-sm text-[#111111] dark:text-slate-200 space-y-3 leading-relaxed">
                <p>
                  Kanji can look hard at first. Small parts make them easier to remember.
                </p>
                <div className="p-4 rounded-2xl bg-[#f7f4f7] dark:bg-white/10 border border-black/10 dark:border-white/15 font-medium">
                  <strong>The big idea:</strong> A kanji is made from small parts. A part can give us a clue about what the kanji means.
                </div>
                <p>
                  There are <strong>214 special parts</strong>. Dictionaries use one main part to help sort each kanji.
                </p>
              </div>
            </div>

            {/* Chapter 2: The 7 Physical Positions */}
            <div className="space-y-4 pt-6 border-t border-black/10 dark:border-white/15">
              <div className="inline-flex items-center space-x-2 text-[#111111] dark:text-white text-xs font-black uppercase tracking-wider">
                <Compass className="w-4 h-4" />
                <span>Lesson 2 • Where parts go</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-[#111111] dark:text-white">
                7 places where a part can go
              </h3>
              <p className="text-xs sm:text-sm text-[#111111] dark:text-slate-200 leading-relaxed">
                A part can go on the left, right, top, bottom, or around a kanji:
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pt-2">

                {/* 1. Hen */}
                <div className="p-5 rounded-2xl border border-black/10 dark:border-white/15 bg-[#f7f4f7] dark:bg-[#1a1a1d] space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black uppercase text-[#111111] dark:text-white">1. Left side</span>
                    <span className="font-mono text-xs font-bold text-[#111111] dark:text-white">[ █ ░ ]</span>
                  </div>
                  <p className="text-xs text-[#111111] dark:text-slate-200 leading-relaxed">
                    A part on the left often gives a meaning clue.
                  </p>
                  <div className="text-xs space-y-1 text-[#6a6670] font-medium">
                    • <span translate="no" className="notranslate font-jp font-bold text-[#111111] dark:text-white">亻</span> (Person): 休 (rest), 体 (body)<br />
                    • <span translate="no" className="notranslate font-jp font-bold text-[#111111] dark:text-white">氵</span> (Water): 海 (ocean), 洗 (wash)<br />
                    • <span translate="no" className="notranslate font-jp font-bold text-[#111111] dark:text-white">扌</span> (Hand): 持 (hold), 指 (finger)
                  </div>
                </div>

                {/* 2. Tsukuri */}
                <div className="p-5 rounded-2xl border border-black/10 dark:border-white/15 bg-[#f7f4f7] dark:bg-[#1a1a1d] space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black uppercase text-[#111111] dark:text-white">2. Right side</span>
                    <span className="font-mono text-xs font-bold text-[#6a6670]">[ ░ █ ]</span>
                  </div>
                  <p className="text-xs text-[#111111] dark:text-slate-200 leading-relaxed">
                    A part on the right can give a sound clue.
                  </p>
                  <div className="text-xs space-y-1 text-[#6a6670] font-medium">
                    • <span translate="no" className="notranslate font-jp font-bold text-[#6a6670]">刂</span> (Knife): 割 (divide), 別 (separate)<br />
                    • <span translate="no" className="notranslate font-jp font-bold text-[#6a6670]">攵</span> (Action): 教 (teach), 改 (reform)<br />
                    • <span translate="no" className="notranslate font-jp font-bold text-[#6a6670]">青</span> (sound clue): 清 (pure), 晴 (sunny)
                  </div>
                </div>

                {/* 3. Kanmuri */}
                <div className="p-5 rounded-2xl border border-black/10 dark:border-white/15 bg-[#f7f4f7] dark:bg-[#1a1a1d] space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black uppercase text-[#111111] dark:text-white">3. Top</span>
                    <span className="font-mono text-xs font-bold text-[#6a6670]">[ ▀ ]</span>
                  </div>
                  <p className="text-xs text-[#111111] dark:text-slate-200 leading-relaxed">
                    It sits on top like a hat.
                  </p>
                  <div className="text-xs space-y-1 text-[#6a6670] font-medium">
                    • <span translate="no" className="notranslate font-jp font-bold text-[#6a6670]">艹</span> (Grass/Flora): 花 (flower), 茶 (tea)<br />
                    • <span translate="no" className="notranslate font-jp font-bold text-[#6a6670]">宀</span> (Roof/Home): 家 (house), 安 (peace)<br />
                    • <span translate="no" className="notranslate font-jp font-bold text-[#6a6670]">⻗</span> (Rain/Sky): 雲 (cloud), 雪 (snow)
                  </div>
                </div>

                {/* 4. Ashi */}
                <div className="p-5 rounded-2xl border border-black/10 dark:border-white/15 bg-[#f7f4f7] dark:bg-[#1a1a1d] space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black uppercase text-[#111111] dark:text-white">4. Bottom</span>
                    <span className="font-mono text-xs font-bold text-[#6a6670]">[ ▄ ]</span>
                  </div>
                  <p className="text-xs text-[#111111] dark:text-slate-200 leading-relaxed">
                    It sits at the bottom like feet.
                  </p>
                  <div className="text-xs space-y-1 text-[#6a6670] font-medium">
                    • <span translate="no" className="notranslate font-jp font-bold text-[#6a6670]">灬</span> (Cooking fire): 点 (point), 熱 (heat)<br />
                    • <span translate="no" className="notranslate font-jp font-bold text-[#6a6670]">心</span> (Heart/Mind): 思 (think), 忘 (forget)<br />
                    • <span translate="no" className="notranslate font-jp font-bold text-[#6a6670]">儿</span> (Walking legs): 先 (before), 光 (light)
                  </div>
                </div>

                {/* 5. Kamae */}
                <div className="p-5 rounded-2xl border border-black/10 dark:border-white/15 bg-[#f7f4f7] dark:bg-[#1a1a1d] space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black uppercase text-[#111111] dark:text-white">5. Around it</span>
                    <span className="font-mono text-xs font-bold text-[#6a6670]">[ █░█ ]</span>
                  </div>
                  <p className="text-xs text-[#111111] dark:text-slate-200 leading-relaxed">
                    It makes a box around another part.
                  </p>
                  <div className="text-xs space-y-1 text-[#6a6670] font-medium">
                    • <span translate="no" className="notranslate font-jp font-bold text-[#6a6670]">囗</span> (Full border): 国 (country), 図 (map)<br />
                    • <span translate="no" className="notranslate font-jp font-bold text-[#6a6670]">門</span> (Double gate): 間 (interval), 開 (open)<br />
                    • <span translate="no" className="notranslate font-jp font-bold text-[#6a6670]">気</span> (Vapor): 氛, 汽
                  </div>
                </div>

                {/* 6 & 7. Tare & Nyou */}
                <div className="p-5 rounded-2xl border border-black/10 dark:border-white/15 bg-[#f7f4f7] dark:bg-[#1a1a1d] space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black uppercase text-[#111111] dark:text-white">6 &amp; 7. Hanging and wrapping</span>
                    <span className="font-mono text-xs font-bold text-[#111111] dark:text-white">[ ┏ / ┗ ]</span>
                  </div>
                  <p className="text-xs text-[#111111] dark:text-slate-200 leading-relaxed">
                    <strong>Hanging:</strong> The top-left corner.<br />
                    <strong>Wrapping:</strong> Around the bottom-left side.
                  </p>
                  <div className="text-xs space-y-1 text-[#6a6670] font-medium">
                    • <span translate="no" className="notranslate font-jp font-bold text-[#111111] dark:text-white">广</span> (Building): 店 (store), 広 (wide)<br />
                    • <span translate="no" className="notranslate font-jp font-bold text-[#111111] dark:text-white">疒</span> (Illness): 病 (sick), 痛 (pain)<br />
                    • <span translate="no" className="notranslate font-jp font-bold text-[#111111] dark:text-white">辶</span> (Movement): 道 (way), 進 (advance)
                  </div>
                </div>

              </div>
            </div>

            {/* Chapter 3: Radical Chameleon Transformations */}
            <div className="space-y-4 pt-6 border-t border-black/10 dark:border-white/15">
              <div className="inline-flex items-center space-x-2 text-[#111111] dark:text-white text-xs font-black uppercase tracking-wider">
                <ArrowLeftRight className="w-4 h-4" />
                <span>Lesson 3 • Parts can change shape</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-[#111111] dark:text-white">
                A part may get smaller to make room
              </h3>
              <p className="text-xs sm:text-sm text-[#111111] dark:text-slate-200 leading-relaxed">
                To fit harmoniously inside the square grid alongside other components, many radicals compress into specialized alternate shapes. Understanding these transforms is the key to instant recognition:
              </p>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-black/10 dark:border-white/15 text-[#6a6670] uppercase text-[10px] font-black">
                      <th className="py-2.5 px-3">Parent Kanji</th>
                      <th className="py-2.5 px-3">Part shape</th>
                      <th className="py-2.5 px-3">Japanese Name</th>
                      <th className="py-2.5 px-3">Position</th>
                      <th className="py-2.5 px-3">Real Kanji Examples</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-indigo-50 dark:divide-indigo-950/60 font-medium">
                    <tr>
                      <td className="py-2.5 px-3 font-jp font-bold text-lg text-[#111111] dark:text-white">人</td>
                      <td className="py-2.5 px-3 font-jp font-bold text-lg text-[#111111] dark:text-white">亻</td>
                      <td className="py-2.5 px-3">にんべん (ninben)</td>
                      <td className="py-2.5 px-3 text-[#6a6670]">Left (Hen)</td>
                      <td className="py-2.5 px-3 font-jp font-bold text-[#111111] dark:text-slate-200">休, 体, 作, 信</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3 font-jp font-bold text-lg text-[#111111] dark:text-white">水</td>
                      <td className="py-2.5 px-3 font-jp font-bold text-lg text-[#111111] dark:text-white">氵</td>
                      <td className="py-2.5 px-3">さんずい (sanzui)</td>
                      <td className="py-2.5 px-3 text-[#6a6670]">Left (Hen)</td>
                      <td className="py-2.5 px-3 font-jp font-bold text-[#111111] dark:text-slate-200">海, 泳, 洗, 清</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3 font-jp font-bold text-lg text-[#111111] dark:text-white">手</td>
                      <td className="py-2.5 px-3 font-jp font-bold text-lg text-[#111111] dark:text-white">扌</td>
                      <td className="py-2.5 px-3">てへん (tehen)</td>
                      <td className="py-2.5 px-3 text-[#6a6670]">Left (Hen)</td>
                      <td className="py-2.5 px-3 font-jp font-bold text-[#111111] dark:text-slate-200">持, 指, 打, 拾</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3 font-jp font-bold text-lg text-[#111111] dark:text-white">心</td>
                      <td className="py-2.5 px-3 font-jp font-bold text-lg text-[#111111] dark:text-white">忄</td>
                      <td className="py-2.5 px-3">りっしんべん (risshinben)</td>
                      <td className="py-2.5 px-3 text-[#6a6670]">Left (Hen)</td>
                      <td className="py-2.5 px-3 font-jp font-bold text-[#111111] dark:text-slate-200">情, 性, 快, 忙</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3 font-jp font-bold text-lg text-[#111111] dark:text-white">火</td>
                      <td className="py-2.5 px-3 font-jp font-bold text-lg text-[#111111] dark:text-white">灬</td>
                      <td className="py-2.5 px-3">れっか (rekka)</td>
                      <td className="py-2.5 px-3 text-[#6a6670]">Bottom (Ashi)</td>
                      <td className="py-2.5 px-3 font-jp font-bold text-[#111111] dark:text-slate-200">点, 熱, 黒, 照</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3 font-jp font-bold text-lg text-[#111111] dark:text-white">刀</td>
                      <td className="py-2.5 px-3 font-jp font-bold text-lg text-[#111111] dark:text-white">刂</td>
                      <td className="py-2.5 px-3">りっとう (rittou)</td>
                      <td className="py-2.5 px-3 text-[#6a6670]">Right (Tsukuri)</td>
                      <td className="py-2.5 px-3 font-jp font-bold text-[#111111] dark:text-slate-200">割, 別, 利, 判</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3 font-jp font-bold text-lg text-[#111111] dark:text-white">示</td>
                      <td className="py-2.5 px-3 font-jp font-bold text-lg text-[#111111] dark:text-white">礻</td>
                      <td className="py-2.5 px-3">しめすへん (shimesuhen)</td>
                      <td className="py-2.5 px-3 text-[#6a6670]">Left (Hen)</td>
                      <td className="py-2.5 px-3 font-jp font-bold text-[#111111] dark:text-slate-200">社, 神, 祝, 福</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3 font-jp font-bold text-lg text-[#111111] dark:text-white">衣</td>
                      <td className="py-2.5 px-3 font-jp font-bold text-lg text-[#111111] dark:text-white">衤</td>
                      <td className="py-2.5 px-3">ころもへん (koromohen)</td>
                      <td className="py-2.5 px-3 text-[#6a6670]">Left (Hen)</td>
                      <td className="py-2.5 px-3 font-jp font-bold text-[#111111] dark:text-slate-200">初, 被, 複, 装</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3 font-jp font-bold text-lg text-[#111111] dark:text-white">犬</td>
                      <td className="py-2.5 px-3 font-jp font-bold text-lg text-[#111111] dark:text-white">犭</td>
                      <td className="py-2.5 px-3">けものへん (kemonohen)</td>
                      <td className="py-2.5 px-3 text-[#6a6670]">Left (Hen)</td>
                      <td className="py-2.5 px-3 font-jp font-bold text-[#111111] dark:text-slate-200">猫, 狂, 犯, 狩</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Chapter 4: The 4 Kanji Formation Classes */}
            <div className="space-y-4 pt-6 border-t border-black/10 dark:border-white/15">
              <div className="inline-flex items-center space-x-2 text-[#111111] dark:text-white text-xs font-black uppercase tracking-wider">
                <BookOpen className="w-4 h-4" />
                <span>Lesson 4 • How kanji are made</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-[#111111] dark:text-white">
                How Characters Were Invented
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-[#f7f4f7] dark:bg-[#1a1a1d] border border-black/10 dark:border-white/15 space-y-2">
                  <span className="text-xs font-black text-[#111111] dark:text-white uppercase">
                    1. Picture kanji
                  </span>
                  <p className="text-xs text-[#111111] dark:text-slate-200 leading-relaxed font-medium">
                    These kanji began as simple pictures.
                  </p>
                  <p className="text-xs text-[#111111] dark:text-white font-bold">
                    Examples: 木 (tree), 日 (sun), 月 (moon), 山 (mountain), 川 (river), 口 (mouth), 目 (eye).
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-[#f7f4f7] dark:bg-[#1a1a1d] border border-black/10 dark:border-white/15 space-y-2">
                  <span className="text-xs font-black text-[#111111] dark:text-white uppercase">
                    2. Idea kanji
                  </span>
                  <p className="text-xs text-[#111111] dark:text-slate-200 leading-relaxed font-medium">
                    These kanji show a simple idea, like up, down, or one.
                  </p>
                  <p className="text-xs text-[#111111] dark:text-white font-bold">
                    Examples: 一 (one), 二 (two), 上 (above), 下 (below), 中 (middle), 本 (root/origin).
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-[#f7f4f7] dark:bg-[#1a1a1d] border border-black/10 dark:border-white/15 space-y-2">
                  <span className="text-xs font-black text-[#111111] dark:text-white uppercase">
                    3. Part + part kanji
                  </span>
                  <p className="text-xs text-[#111111] dark:text-slate-200 leading-relaxed font-medium">
                    Two parts join to make a new idea.
                  </p>
                  <p className="text-xs text-[#111111] dark:text-white font-bold">
                    Examples: 人 + 木 = 休 (rest), 日 + 月 = 明 (bright), 木 + 木 = 林 (grove), 女 + 子 = 好 (like).
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-[#f4f1f6] dark:bg-white/10 border border-black/10 dark:border-white/15 space-y-2">
                  <span className="text-xs font-black text-[#111111] dark:text-white uppercase">
                    4. Meaning + sound kanji
                  </span>
                  <p className="text-xs text-[#111111] dark:text-slate-200 leading-relaxed font-medium">
                    One part gives a meaning clue. Another part may give a sound clue.
                  </p>
                  <p className="text-xs text-[#111111] dark:text-slate-200 font-bold">
                    Example: 青 (sound SEI) creates 清 (pure water, SEI), 晴 (sunny sky, SEI), and 静 (quiet, SEI)!
                  </p>
                </div>
              </div>
            </div>

          </div>

        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 4: RECIPE BOOK (GRIMOIRE)                                             */}
      {/* ========================================================================= */}
      {activeTab === 'recipes' && (
        <div className="space-y-4 animate-in fade-in duration-200">

          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {[
              { id: 'ALL', label: 'All examples' },
              { id: 'nature', label: '🌿 Nature' },
              { id: 'human', label: '👤 People' },
              { id: 'sound-twins', label: '🔊 Same sound' },
              { id: 'actions', label: '⚡ Actions' },
              { id: 'structures', label: '⛩️ Places' },
            ].map(thm => (
              <button
                key={thm.id}
                onClick={() => setRecipeTheme(thm.id)}
                className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-colors ${recipeTheme === thm.id
                    ? 'bg-[#E8633A] text-white dark:bg-white dark:text-[#111111] shadow-xs'
                    : 'bg-white dark:bg-[#141416] border border-black/10 dark:border-white/15 text-[#111111] dark:text-slate-200 hover:bg-[#efeaf0] dark:hover:bg-white/10'
                  }`}
              >
                {thm.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-h-[700px] overflow-y-auto pr-1">
            {filteredRecipes.map(rx => (
              <div
                key={rx.id}
                className="rounded-3xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#141416] p-5 shadow-sm space-y-4 hover:border-[#111111] dark:hover:border-white dark:hover:border-[#111111] dark:border-white/40 transition-all flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md bg-[#f7f4f7] dark:bg-white/10 text-[#6a6670]">
                      {rx.formationType === 'kaii' ? 'Two meaning parts' : 'Meaning + sound'}
                    </span>
                    <span className="text-xs font-black text-[#111111] dark:text-white">
                      JLPT {rx.jlpt}
                    </span>
                  </div>

                  <div className="flex items-center justify-between p-3 rounded-2xl bg-[#f7f4f7] dark:bg-[#1a1a1d] border border-black/10 dark:border-white/15">
                    <div className="flex items-center space-x-2">
                      <div className="flex items-center space-x-1.5">
                        {rx.components.map((c, i) => (
                          <React.Fragment key={i}>
                            <span translate="no" className="notranslate font-jp text-xl font-black text-[#111111] dark:text-slate-200">
                              {c.radical}
                            </span>
                            {i < rx.components.length - 1 && <span className="text-xs text-[#6a6670]">+</span>}
                          </React.Fragment>
                        ))}
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 text-[#6a6670]" />
                    </div>

                    <div className="flex items-center space-x-2">
                      <span translate="no" className="notranslate font-jp text-3xl font-black text-[#111111] dark:text-white">
                        {rx.resultKanji}
                      </span>
                      <button
                        onClick={() => playJapaneseAudio(rx.resultKanji)}
                        className="p-1.5 rounded-lg text-[#6a6670] hover:text-[#111111] dark:hover:text-white"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <h4 className="text-sm font-black text-[#111111] dark:text-white">
                      {rx.english}
                    </h4>
                    <p className="text-xs text-[#111111] dark:text-slate-200 leading-relaxed font-medium">
                      {rx.synthesisStory}
                    </p>
                  </div>

                  {rx.phoneticInsight && (
                    <div className="p-2.5 rounded-xl bg-[#f4f1f6] dark:bg-white/10 border border-black/10 text-[11px] text-[#111111] dark:text-slate-200">
                      <strong>Sound Clue:</strong> {rx.phoneticInsight}
                    </div>
                  )}

                </div>

                <button
                  onClick={() => handleApplyRecipe(rx)}
                  className="w-full mt-3 py-2 rounded-xl bg-[#f7f4f7] dark:bg-white/10 border border-black/10 dark:border-white/15 dark:border-black/10 dark:border-white/15 text-xs font-bold text-[#111111] dark:text-white hover:bg-[#E8633A] hover:text-white transition-all flex items-center justify-center space-x-1.5"
                >
                  <Zap className="w-3.5 h-3.5" />
                  <span>Load Into Workbench</span>
                </button>
              </div>
            ))}
          </div>

        </div>
      )}

      {/* ========================================================================= */}
      {/* INLINE RADICAL DOSSIER DETAIL PAGE (NO POPUP WHEN IN ENCYCLOPEDIA)        */}
      {/* ========================================================================= */}
      {inspectedDossier && (
        <div
          {...dossierSwipeHandlers}
          onClick={activeTab === 'encyclopedia' ? undefined : () => setInspectedRadical(null)}
          className={
            activeTab === 'encyclopedia'
              ? 'animate-in fade-in duration-200'
              : 'fixed inset-0 z-50 flex items-start justify-center overflow-y-auto p-3 sm:p-5 bg-black/80 backdrop-blur-md animate-in fade-in duration-200'
          }
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={
              activeTab === 'encyclopedia'
                ? 'w-full rounded-3xl bg-white dark:bg-[#141416] border border-black/10 dark:border-white/15 shadow-sm p-5 sm:p-8 space-y-5'
                : 'w-full max-w-4xl my-2 sm:my-4 rounded-2xl sm:rounded-3xl bg-white dark:bg-[#141416] border border-black/10 dark:border-white/15 shadow-2xl p-4 sm:p-6 space-y-4'
            }
          >
            {activeTab === 'encyclopedia' && (
              <div className="flex items-center justify-between">
                <button
                  onClick={handleCloseRadical}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-black/10 dark:border-white/15 bg-[#f7f4f7] dark:bg-white/10 px-3 py-1.5 text-xs font-bold text-[#111111] dark:text-white hover:bg-[#efeaf0] dark:hover:bg-white/15 transition-colors"
                >
                  <ArrowRight className="w-3.5 h-3.5 rotate-180" />
                  <span>Back to All Radicals</span>
                </button>
              </div>
            )}

            {/* Header */}
            <div className="flex flex-col-reverse sm:flex-row sm:items-start justify-between border-b border-black/10 dark:border-white/15 pb-3 sm:pb-4 gap-3">
              <div className="flex items-start sm:items-center space-x-3.5 sm:space-x-5 min-w-0">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl sm:rounded-3xl shrink-0 bg-[#f7f4f7] dark:bg-white/10 border-2 border-black/10 dark:border-white/15 flex items-center justify-center shadow-inner">
                  <span translate="no" className="notranslate font-jp text-4xl sm:text-5xl font-black text-[#111111] dark:text-white">
                    {inspectedDossier.radical}
                  </span>
                </div>
                <div className="space-y-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                    <span className="text-[10px] sm:text-xs font-mono font-bold px-2 sm:px-2.5 py-0.5 rounded-full bg-[#f7f4f7] dark:bg-white/10 text-[#3d3a44] dark:text-slate-200 border border-black/10 dark:border-white/15">
                      Part #{inspectedDossier.number}
                    </span>
                    <span className="text-[10px] sm:text-xs font-bold px-2 sm:px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-[#1a1a1d] text-slate-700 dark:text-slate-300">
                      {inspectedDossier.strokes} {inspectedDossier.strokes === 1 ? 'stroke' : 'strokes'}
                    </span>
                    {inspectedDossier.isHighYield && (
                      <span className="text-[10px] sm:text-xs font-black px-2 sm:px-2.5 py-0.5 rounded-full bg-[#f4f1f6] dark:bg-white/10 text-[#3d3a44] dark:text-slate-200 border border-black/10">
                        Very useful
                      </span>
                    )}
                    {inspectedDossier.cosmicRealm && (
                      <span className="text-[10px] sm:text-xs font-medium px-2 sm:px-2.5 py-0.5 rounded-full bg-[#f7f4f7] dark:bg-white/10 text-[#111111] dark:text-slate-200 border border-black/10 dark:border-white/15 dark:border-white/15">
                        {inspectedDossier.cosmicRealm}
                      </span>
                    )}
                  </div>
                  <h3 className="text-xl sm:text-3xl font-black text-[#111111] dark:text-white capitalize break-words">
                    {inspectedDossier.meaning} <span className="text-[#111111] dark:text-white font-jp font-bold">({inspectedDossier.nameKana})</span>
                  </h3>
                  <div className="flex items-center space-x-2 sm:space-x-3 text-[11px] sm:text-xs text-[#3d3a44] dark:text-slate-200 font-medium">
                      <span><strong>Place:</strong> {simplePositionLabel(inspectedDossier.position)}</span>
                    <span>•</span>
                      <span><strong>Say it:</strong> {inspectedDossier.nameRomaji}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-end space-x-2 self-end sm:self-auto shrink-0">
                <LearningImage
                  src={`https://svjiebpiboaeacdrzery.supabase.co/storage/v1/object/public/learning-media/radicals/${inspectedDossier.number}.svg`}
                  alt={inspectedDossier.meaning || inspectedDossier.radical}
                  className="w-16 h-16 sm:w-20 sm:h-20"
                />
                <button
                  onClick={() => playJapaneseAudio(inspectedDossier.radical)}
                  className="p-2 sm:p-3 rounded-xl sm:rounded-2xl bg-[#f7f4f7] dark:bg-white/10 text-[#3d3a44] dark:text-slate-200 hover:bg-[#f4f1f6] dark:hover:bg-white/10 hover:text-[#111111] dark:hover:text-white transition-colors shadow-sm"
                  title="Hear this part"
                >
                  <Volume2 className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>
                <button
                  onClick={() => setInspectedRadical(null)}
                  className="p-2 sm:p-3 rounded-xl sm:rounded-2xl text-[#6a6670] hover:text-[#3d3a44] dark:hover:text-white hover:bg-[#efeaf0] dark:hover:bg-white/10 dark:hover:bg-white/10 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Variants */}
            {inspectedDossier.variants.length > 0 && (
              <div className="p-3.5 sm:p-4 rounded-2xl bg-[#f7f4f7] dark:bg-[#1a1a1d] border border-black/10 dark:border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                <span className="font-bold text-[#6a6670] dark:text-slate-200 uppercase text-[11px] sm:text-xs tracking-wider">This part can look like:</span>
                <div className="flex flex-wrap items-center gap-2 sm:space-x-4">
                  {inspectedDossier.variants.map((v, i) => (
                    <span key={i} translate="no" className="notranslate font-jp text-xl sm:text-2xl font-black text-[#111111] dark:text-white dark:text-white px-2.5 sm:px-3 py-1 rounded-xl bg-white dark:bg-white/10 border border-black/10 dark:border-white/15 shadow-sm">
                      {v}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* WHY · WHERE · WHEN · HOW RADICAL EXPLANATION GRID */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {/* 1. WHY IT EXISTS */}
              <div className="p-4 rounded-2xl bg-[#f7f4f7] dark:bg-white/10 border border-black/10 dark:border-white/15 space-y-1.5">
                <h4 className="text-xs font-black uppercase tracking-wider text-[#111111] dark:text-white flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>1. Why This Radical Exists</span>
                </h4>
                <p className="text-xs sm:text-sm text-[#111111] dark:text-slate-200 leading-relaxed">
                  <strong>{inspectedDossier.radical}</strong> ({inspectedDossier.nameKana} / {inspectedDossier.nameRomaji}) represents{' '}
                  <strong>{inspectedDossier.meaning}</strong>.{' '}
                  {inspectedRadical?.mnemonic}
                </p>
                {inspectedDossier.pictographOrigin && (
                  <p className="text-[11px] sm:text-xs text-[#3d3a44] dark:text-slate-300 leading-relaxed pt-1.5 border-t border-black/10 dark:border-white/15">
                    <strong>Origin:</strong> {inspectedDossier.pictographOrigin}
                  </p>
                )}
              </div>

              {/* 2. WHERE IT APPEARS & SHAPE CHANGES */}
              <div className="p-4 rounded-2xl bg-[#f7f4f7] dark:bg-white/10 border border-black/10 dark:border-white/15 space-y-1.5">
                <h4 className="text-xs font-black uppercase tracking-wider text-[#111111] dark:text-white flex items-center gap-2">
                  <Layers className="w-3.5 h-3.5" />
                  <span>2. Where It Goes &amp; Shape Changes</span>
                </h4>
                <p className="text-xs sm:text-sm text-[#111111] dark:text-slate-200 leading-relaxed">
                  You will usually spot this part in <strong>{simplePositionLabel(inspectedDossier.position)}</strong> of a kanji.
                  {inspectedDossier.variants.length > 0 ? (
                    <> When squeezed into a compound kanji, it transforms into <span translate="no" className="notranslate font-jp font-black">{inspectedDossier.variants.join(' / ')}</span> so the whole character stays balanced.</>
                  ) : (
                    <> It keeps its core shape ({inspectedDossier.radical}) whether used alone or combined with other parts.</>
                  )}
                </p>
                <p className="text-[11px] sm:text-xs text-[#3d3a44] dark:text-slate-300 leading-relaxed pt-1.5 border-t border-black/10 dark:border-white/15">
                  <strong>Writing tip:</strong> {inspectedDossier.strokes} {inspectedDossier.strokes === 1 ? 'stroke' : 'strokes'} — draw top-to-bottom, left-to-right.
                </p>
              </div>

              {/* 3. WHEN TO USE & SPOT IT */}
              <div className="p-4 rounded-2xl bg-[#f7f4f7] dark:bg-white/10 border border-black/10 dark:border-white/15 space-y-1.5">
                <h4 className="text-xs font-black uppercase tracking-wider text-[#111111] dark:text-white flex items-center gap-2">
                  <Compass className="w-3.5 h-3.5" />
                  <span>3. When You See It (Meaning Clue)</span>
                </h4>
                <p className="text-xs sm:text-sm text-[#111111] dark:text-slate-200 leading-relaxed">
                  Look for this radical whenever a kanji relates to <strong>{inspectedDossier.semanticDomain || inspectedDossier.meaning}</strong>.
                  Even if you have never seen a kanji before, spotting <strong>{inspectedDossier.radical}</strong> tells you the word’s general topic immediately.
                </p>
                {inspectedDossier.philosophicalOrigin && (
                  <p className="text-[11px] sm:text-xs text-[#3d3a44] dark:text-slate-300 leading-relaxed pt-1.5 border-t border-black/10 dark:border-white/15">
                    {inspectedDossier.philosophicalOrigin}
                  </p>
                )}
              </div>

              {/* 4. HOW IT WORKS IN REAL KANJI */}
              <div className="p-4 rounded-2xl bg-[#f7f4f7] dark:bg-white/10 border border-black/10 dark:border-white/15 space-y-1.5">
                <h4 className="text-xs font-black uppercase tracking-wider text-[#111111] dark:text-white flex items-center gap-2">
                  <BookMarked className="w-3.5 h-3.5" />
                  <span>4. How It’s Used (Reading vs. Meaning)</span>
                </h4>
                <p className="text-xs sm:text-sm text-[#111111] dark:text-slate-200 leading-relaxed">
                  In compound kanji, <strong>{inspectedDossier.radical}</strong> usually acts as the <strong>meaning tag</strong>, while the other part often hints at the sound.
                  The label <strong>{inspectedDossier.nameKana}</strong> ({inspectedDossier.nameRomaji}) is just the radical’s name—pronounce the full kanji using its own On/Kun reading.
                </p>
                {inspectedDossier.historicalDevelopment && (
                  <p className="text-[11px] sm:text-xs text-[#3d3a44] dark:text-slate-300 leading-relaxed pt-1.5 border-t border-black/10 dark:border-white/15">
                    <strong>History:</strong> {inspectedDossier.historicalDevelopment}
                  </p>
                )}
              </div>
            </div>

              {/* Position Behavior & Look-Alike Alert */}
              <div className="space-y-2.5 sm:space-y-3 mt-4">
              <div className="p-3.5 sm:p-4 rounded-2xl bg-[#f7f4f7] dark:bg-white/10 border border-black/10 dark:border-white/15">
                <div className="text-xs text-[#111111] dark:text-slate-200 leading-relaxed whitespace-pre-line">
                  <strong className="text-[#3d3a44] dark:text-slate-200 uppercase text-[11px] tracking-wider block mb-1">Where this part goes:</strong>
                  {inspectedDossier.transformationBehavior}
                </div>
              </div>

              {inspectedDossier.lookAlikeWarning && (
                <div className="p-3.5 sm:p-4 rounded-2xl bg-[#f7f4f7] dark:bg-white/10 border border-black/10 dark:border-white/15 dark:border-white/15 flex items-start space-x-2.5 sm:space-x-3">
                  <Info className="w-4 h-4 sm:w-5 sm:h-5 text-[#111111] dark:text-white shrink-0 mt-0.5" />
                  <div className="text-xs text-[#111111] dark:text-slate-200 leading-relaxed">
                    <strong className="text-[#111111] dark:text-white uppercase tracking-wider block mb-0.5">⚠️ Looks like another part:</strong>
                    {inspectedDossier.lookAlikeWarning}
                  </div>
                </div>
              )}
              </div>

            {/* Real Kanji Formed with this Radical (Sorted N5 -> N1) */}
            <div className="space-y-3 sm:space-y-4 pt-1 sm:pt-2">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-black/10 dark:border-white/15 pb-2 sm:pb-3 gap-2">
                <div>
                  <h4 className="text-xs sm:text-sm font-black uppercase tracking-wider text-[#111111] dark:text-white flex items-center space-x-2">
                    <Sparkles className="w-4 h-4 text-[#111111] dark:text-white shrink-0" />
                    <span>All Kanji Using This Part ({inspectedDossier.sampleKanjiDetailed.length} · Easy → Advanced)</span>
                  </h4>
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  {(['ALL', 'N5', 'N4', 'N3', 'N2', 'N1'] as const).map((lvl) => {
                    const cnt =
                      lvl === 'ALL'
                        ? inspectedDossier.sampleKanjiDetailed.length
                        : inspectedDossier.sampleKanjiDetailed.filter((k) => k.jlpt === lvl).length;
                    if (lvl !== 'ALL' && cnt === 0) return null;
                    return (
                      <button
                        key={lvl}
                        onClick={() => setDossierLevelFilter(lvl)}
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition-colors ${
                          dossierLevelFilter === lvl
                            ? 'bg-[#111111] text-white dark:bg-white dark:text-[#111111] border-transparent'
                            : 'bg-[#f7f4f7] dark:bg-white/10 text-[#3d3a44] dark:text-slate-200 border-black/10 dark:border-white/15'
                        }`}
                      >
                        {lvl === 'ALL' ? `All (${cnt})` : `${lvl} (${cnt})`}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className={`grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 ${activeTab === 'encyclopedia' ? '' : 'max-h-[380px] sm:max-h-[480px] overflow-y-auto pr-1 sm:pr-2'}`}>
                {inspectedDossier.sampleKanjiDetailed
                  .filter((sk) => dossierLevelFilter === 'ALL' || sk.jlpt === dossierLevelFilter)
                  .map((sk, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 sm:p-5 rounded-2xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#1a1a1d] hover:border-[#111111] dark:hover:border-white dark:hover:border-[#111111]/50 dark:hover:border-white/50 shadow-sm transition-all space-y-2.5 sm:space-y-3 flex flex-col justify-between"
                  >
                    <div className="flex items-start justify-between gap-2.5">
                      <div className="flex items-center space-x-3 sm:space-x-4 min-w-0">
                        <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-[#f7f4f7] dark:bg-white/10 flex items-center justify-center border border-black/10 dark:border-white/15 shrink-0">
                          <span translate="no" className="notranslate font-jp text-2xl sm:text-3xl font-black text-[#111111] dark:text-white">
                            {sk.kanji}
                          </span>
                        </div>
                        <div className="space-y-0.5 min-w-0">
                          <div className="text-xs sm:text-sm font-black text-[#111111] dark:text-white capitalize truncate">
                            {sk.meaning}
                          </div>
                          <div className="text-[11px] sm:text-xs text-[#6a6670] truncate">
                            <span className="text-[#111111] dark:text-white font-bold mr-1">Reading:</span>{sk.onyomi || '—'}
                            <span className="mx-1.5">•</span>
                            <span className="text-[#6a6670] font-bold mr-1">Another reading:</span>{sk.kunyomi || '—'}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center space-x-1.5 shrink-0">
                        <span className="text-[10px] sm:text-xs font-black px-2 sm:px-2.5 py-0.5 rounded-full bg-[#f7f4f7] dark:bg-white/10 text-[#3d3a44] dark:text-slate-200">
                          JLPT {sk.jlpt}
                        </span>
                        <button
                          onClick={() => playJapaneseAudio(sk.kanji)}
                          className="p-1.5 sm:p-2 rounded-xl text-[#6a6670] hover:text-[#111111] dark:hover:text-white hover:bg-[#f4f1f6] dark:hover:bg-white/10 dark:hover:bg-rose-950/50 transition-colors"
                          title="Pronounce kanji"
                        >
                          <Volume2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                        </button>
                      </div>
                    </div>

                    {/* Breakdown & Structural Function Tags */}
                    {(sk.structuralFunction || sk.breakdown) && (
                      <div className="flex flex-wrap items-center gap-1 sm:gap-1.5 pt-0.5">
                        {sk.structuralFunction && (
                          <span className="text-[9px] sm:text-[10px] font-black uppercase tracking-wider px-1.5 sm:px-2 py-0.5 rounded-md bg-[#f7f4f7] dark:bg-white/10 text-[#111111] dark:text-white border border-black/10 dark:border-white/15 dark:border-white/15">
                            Role: {sk.structuralFunction}
                          </span>
                        )}
                        {sk.breakdown && (
                          <span className="text-[10px] sm:text-[11px] font-mono text-[#3d3a44] dark:text-slate-200 bg-[#f7f4f7] dark:bg-white/10 px-1.5 sm:px-2 py-0.5 rounded-md border border-black/10 dark:border-white/15 break-words">
                            {sk.breakdown}
                          </span>
                        )}
                      </div>
                    )}

                    {sk.role && (
                      <p className="text-[11px] sm:text-xs text-[#111111] dark:text-slate-200 leading-relaxed font-medium pt-1.5 sm:pt-2 border-t border-black/10 dark:border-white/15">
                        {sk.role}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="pt-3 sm:pt-4 border-t border-black/10 dark:border-white/15 flex flex-col sm:flex-row items-center gap-2.5 sm:gap-3">
              <button
                onClick={() => handleLoadInspectedIntoSlot(0)}
                className="w-full sm:w-1/2 py-2.5 sm:py-3 rounded-xl sm:rounded-2xl bg-[#E8633A] hover:bg-[#D5552E] text-white text-xs font-bold transition-all shadow-md hover:shadow-lg flex items-center justify-center space-x-2"
              >
                <Zap className="w-4 h-4" />
                <span>Use in build spot 1</span>
              </button>
              <button
                onClick={() => handleLoadInspectedIntoSlot(1)}
                className="w-full sm:w-1/2 py-2.5 sm:py-3 rounded-xl sm:rounded-2xl bg-[#f7f4f7] dark:bg-white/10 hover:bg-[#efeaf0] dark:hover:bg-white/10 dark:hover:bg-indigo-900 text-[#111111] dark:text-slate-200 text-xs font-bold transition-all border border-black/10 dark:border-white/15 flex items-center justify-center space-x-2"
              >
                <Zap className="w-4 h-4 text-[#6a6670]" />
                <span>Use in build spot 2</span>
              </button>
            </div>

          </div>
        </div>
      )}


    </div>
  );
}

