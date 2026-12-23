'use client';

import { useState, useEffect, useMemo } from 'react';
import { useAppStore } from '@/shared/lib/store';
import { playJapaneseAudio } from '@/shared/lib/sound';
import {
  Compass,
  Lightbulb,
  Volume2,
  Search,
  Layers,
  Sparkles,
  Loader2,
  BookOpen,
  ArrowLeft,
  ChevronRight,
} from 'lucide-react';

interface PositionCuratedExample {
  literal: string;
  jlpt: string;
  meaning: string;
  reading: string;
  romaji: string;
  part: string;
  partMeaning: string;
  explanation: string;
}

interface PositionDatabaseExample {
  literal: string;
  jlpt: string;
  meaning: string;
  reading: string;
  romaji: string;
  part: string;
  baseRadical: string;
  parts?: string[];
}

interface PositionRadical {
  number: number;
  radical: string;
  variants: string[];
  strokes: number;
  nameKana: string;
  nameRomaji: string;
  meaning: string;
  sampleKanji: string[];
}

interface KanjiPositionEntry {
  id: string;
  japaneseName: string;
  romaji: string;
  englishTitle: string;
  shortLabel: string;
  diagram: string;
  roleSummary: string;
  learningTip: string;
  examples: PositionCuratedExample[];
  radicals: PositionRadical[];
  databaseExamples: PositionDatabaseExample[];
  totalDatabaseExamples: number;
}

export default function KanjiPositionsStudio() {
  const { selectedLevel, setSelectedLevel, showRomaji, setSelectedKanjiForModal } = useAppStore();

  const [positions, setPositions] = useState<KanjiPositionEntry[]>([]);
  const [selectedPosId, setSelectedPosId] = useState<string>('hen');
  const [viewMode, setViewMode] = useState<'catalog' | 'detail'>('catalog');
  const [activePart, setActivePart] = useState<PositionRadical | null>(null);
  const [partSearchQuery, setPartSearchQuery] = useState('');
  const [exampleSearchQuery, setExampleSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    fetch('/api/kanji/positions', { cache: 'no-store' })
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data) && data.length > 0) {
          setPositions(data);
        }
        setIsLoading(false);
      })
      .catch(err => {
        console.error('Failed to load kanji positions:', err);
        setIsLoading(false);
      });
  }, []);

  const activePosition = useMemo(
    () => positions.find(p => p.id === selectedPosId) || positions[0] || null,
    [positions, selectedPosId]
  );

  useEffect(() => {
    setViewMode('catalog');
    setActivePart(null);
    setPartSearchQuery('');
    setExampleSearchQuery('');
  }, [selectedPosId]);

  const radicalExampleCounts = useMemo(() => {
    const counts = new Map<string, number>();
    if (!activePosition) return counts;
    for (const r of activePosition.radicals) {
      let c = 0;
      for (const ex of activePosition.databaseExamples) {
        if (selectedLevel !== 'ALL' && ex.jlpt !== selectedLevel) continue;
        if (
          ex.baseRadical === r.radical ||
          ex.part === r.radical ||
          (ex.parts || []).includes(r.radical)
        ) {
          c++;
        }
      }
      counts.set(r.radical, c);
    }
    return counts;
  }, [activePosition, selectedLevel]);

  const filteredPartCards = useMemo(() => {
    if (!activePosition) return [];
    const q = partSearchQuery.toLowerCase().trim();
    return activePosition.radicals.filter(r => {
      if (!q) return true;
      return (
        r.radical.includes(q) ||
        r.nameKana.includes(q) ||
        r.nameRomaji.toLowerCase().includes(q) ||
        r.meaning.toLowerCase().includes(q)
      );
    });
  }, [activePosition, partSearchQuery]);

  const partCuratedExamples = useMemo(() => {
    if (!activePosition || !activePart) return [];
    const q = exampleSearchQuery.toLowerCase().trim();
    return activePosition.examples.filter(ex => {
      if (selectedLevel !== 'ALL' && ex.jlpt !== selectedLevel) return false;
      if (ex.part !== activePart.radical && !(activePart.variants || []).includes(ex.part)) {
        return false;
      }
      if (!q) return true;
      return (
        ex.literal.includes(q) ||
        ex.meaning.toLowerCase().includes(q) ||
        ex.reading.includes(q) ||
        ex.romaji.toLowerCase().includes(q)
      );
    });
  }, [activePosition, activePart, selectedLevel, exampleSearchQuery]);

  const partDatabaseExamples = useMemo(() => {
    if (!activePosition || !activePart) return [];
    const q = exampleSearchQuery.toLowerCase().trim();
    return activePosition.databaseExamples.filter(ex => {
      if (selectedLevel !== 'ALL' && ex.jlpt !== selectedLevel) return false;
      const matchesPart =
        ex.baseRadical === activePart.radical ||
        ex.part === activePart.radical ||
        (ex.parts || []).includes(activePart.radical);
      if (!matchesPart) return false;
      if (!q) return true;
      return (
        ex.literal.includes(q) ||
        ex.meaning.toLowerCase().includes(q) ||
        ex.reading.includes(q) ||
        ex.romaji.toLowerCase().includes(q)
      );
    });
  }, [activePosition, activePart, selectedLevel, exampleSearchQuery]);

  const handleOpenPartDetail = (rad: PositionRadical, count: number) => {
    if (count <= 0) return;
    setActivePart(rad);
    setExampleSearchQuery('');
    setViewMode('detail');
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-24 space-y-3 text-[#6a6670]">
        <Loader2 className="w-8 h-8 animate-spin text-[#111111] dark:text-white" />
        <p className="text-xs font-bold uppercase tracking-wider">Loading Kanji Shapes &amp; Positions...</p>
      </div>
    );
  }

  // =========================================================================
  // DETAIL VIEW: DEDICATED PAGE FOR THE CLICKED PART'S KANJI EXAMPLES
  // =========================================================================
  if (viewMode === 'detail' && activePosition && activePart) {
    return (
      <div className="space-y-6 animate-fadeIn pb-12">
        {/* Top Sticky Back Header */}
        <div className="sticky top-14 z-30 -mx-3 sm:-mx-6 px-3 sm:px-6 py-3 bg-white dark:bg-[#141416] backdrop-blur-md border-b border-black/10 dark:border-white/15 flex flex-wrap items-center justify-between gap-3 shadow-xs">
          <button
            type="button"
            onClick={() => {
              setViewMode('catalog');
              setActivePart(null);
            }}
            className="inline-flex items-center space-x-2 px-3.5 py-2 rounded-xl bg-[#f7f4f7] dark:bg-white/10 hover:bg-[#f4f1f6] dark:hover:bg-white/10 hover:text-[#111111] dark:hover:text-white text-[#111111] dark:text-slate-200 text-xs font-bold border border-black/10 dark:border-white/15 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 text-[#111111] dark:text-white" />
            <span>Back to {activePosition.shortLabel} parts</span>
          </button>

          <span className="px-3 py-1 rounded-full bg-[#f7f4f7] dark:bg-white/10 text-xs font-bold text-[#55505c] dark:text-slate-300 border border-black/5 dark:border-white/10">
            Level: {selectedLevel === 'ALL' ? 'All Levels' : selectedLevel}
          </span>
        </div>

        {/* Part Header Banner */}
        <div className="rounded-3xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#141416] p-6 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center space-x-4">
            <div className="w-20 h-20 shrink-0 rounded-2xl bg-[#f7f4f7] dark:bg-white/10 border border-black/10 dark:border-white/15 dark:border-black/10 dark:border-white/15 flex items-center justify-center">
              <span translate="no" className="notranslate font-jp text-5xl font-black text-[#111111] dark:text-white">
                {activePart.radical}
              </span>
            </div>
            <div className="space-y-1">
              <div className="flex items-center space-x-2">
                <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded bg-[#f7f4f7] dark:bg-white/10 text-[#6a6670]">
                  {activePosition.englishTitle} • {activePosition.japaneseName}
                </span>
                <span className="text-[10px] font-bold text-[#6a6670]">
                  {activePart.strokes} strokes
                </span>
              </div>
              <h1 className="text-xl sm:text-2xl font-black text-[#111111] dark:text-white">
                {activePart.meaning}
              </h1>
              <p className="text-xs font-semibold text-[#6a6670]">
                {activePart.nameKana} ({activePart.nameRomaji})
              </p>
            </div>
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="w-3.5 h-3.5 text-[#6a6670] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={exampleSearchQuery}
              onChange={(e) => setExampleSearchQuery(e.target.value)}
              placeholder="Filter examples..."
              className="w-full pl-9 pr-3 py-2 rounded-xl border border-black/10 dark:border-white/15 bg-[#f7f4f7] dark:bg-[#1a1a1d] text-xs text-[#111111] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#111111] dark:focus:ring-white"
            />
          </div>
        </div>

        {/* Guided Examples for this Part */}
        {partCuratedExamples.length > 0 && (
          <div className="rounded-3xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#141416] p-6 shadow-sm space-y-4">
            <h3 className="text-sm font-black uppercase tracking-wider text-[#111111] dark:text-white flex items-center space-x-2">
              <Sparkles className="w-4 h-4 text-[#111111] dark:text-white" />
              <span>Guided Examples ({partCuratedExamples.length})</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 max-h-[380px] overflow-y-auto pr-1">
              {partCuratedExamples.map((ex, idx) => (
                <div
                  key={`${ex.literal}-${idx}`}
                  onClick={() => setSelectedKanjiForModal(ex.literal)}
                  className="cursor-pointer rounded-2xl border border-black/10 dark:border-white/15 bg-[#f7f4f7] dark:bg-[#1a1a1d] p-4 hover:border-[#111111] dark:hover:border-white transition-all space-y-2"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center space-x-3">
                      <span translate="no" className="notranslate font-jp text-4xl font-black text-[#111111] dark:text-white">
                        {ex.literal}
                      </span>
                      <div>
                        <div className="text-xs font-black text-[#111111] dark:text-white">
                          {ex.meaning}
                        </div>
                        <div className="text-[11px] text-[#6a6670] font-semibold">
                          {ex.reading}
                        </div>
                        {showRomaji && (
                          <div className="text-[10px] font-mono text-[#6a6670]">
                            {ex.romaji}
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center space-x-1.5">
                      <span className="px-2 py-0.5 rounded-md bg-[#f4f1f6] dark:bg-white/10 text-[#111111] dark:text-white text-[10px] font-black">
                        {ex.jlpt}
                      </span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          playJapaneseAudio(ex.literal);
                        }}
                        className="p-1.5 rounded-lg bg-white dark:bg-[#141416] text-[#6a6670] hover:text-[#111111] dark:hover:text-white border border-black/10 dark:border-white/15"
                        title="Listen"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                  <div className="text-[11px] text-[#111111] dark:text-slate-200 leading-relaxed pt-1 border-t border-black/10 dark:border-white/15">
                    {ex.explanation}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* All Matching Kanji Examples for this Part */}
        <div className="rounded-3xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#141416] p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-black uppercase tracking-wider text-[#111111] dark:text-white flex items-center space-x-2">
              <BookOpen className="w-4 h-4 text-[#6a6670]" />
              <span>Kanji Examples with {activePart.radical} ({partDatabaseExamples.length})</span>
            </h3>
            <span className="text-[11px] text-[#6a6670] font-semibold">
              Tap any kanji for full details
            </span>
          </div>

          {partDatabaseExamples.length === 0 ? (
            <div className="py-6 text-center space-y-2">
              <p className="text-xs text-[#6a6670]">
                No examples for {activePart.radical} at {selectedLevel}.
              </p>
              {selectedLevel !== 'ALL' && (
                <button
                  onClick={() => setSelectedLevel('ALL')}
                  className="px-3 py-1.5 rounded-xl bg-[#E8633A] text-white dark:bg-white dark:text-[#111111] text-xs font-bold hover:opacity-90 transition-colors"
                >
                  Show all levels (N5–N1)
                </button>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2.5 max-h-[560px] overflow-y-auto pr-1">
              {partDatabaseExamples.map((ex, idx) => (
                <button
                  key={`${ex.literal}-${idx}`}
                  onClick={() => setSelectedKanjiForModal(ex.literal)}
                  className="rounded-2xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#1a1a1d] p-3 text-left hover:border-[#111111] dark:hover:border-white hover:shadow-xs transition-all flex flex-col justify-between space-y-1.5"
                >
                  <div className="flex items-center justify-between w-full">
                    <span className="text-[10px] font-black px-1.5 py-0.5 rounded bg-[#f7f4f7] dark:bg-white/10 text-[#6a6670]">
                      {ex.jlpt}
                    </span>
                    <span
                      role="button"
                      tabIndex={-1}
                      onClick={(e) => {
                        e.stopPropagation();
                        playJapaneseAudio(ex.literal);
                      }}
                      className="text-[#6a6670] hover:text-[#111111] dark:hover:text-white"
                      title="Listen"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </span>
                  </div>
                  <div translate="no" className="notranslate font-jp text-3xl font-black text-[#111111] dark:text-white text-center py-1">
                    {ex.literal}
                  </div>
                  <div className="text-[11px] font-bold text-[#111111] dark:text-slate-200 truncate text-center">
                    {ex.meaning || ex.reading || 'Kanji'}
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  // =========================================================================
  // CATALOG VIEW: ONLY SHOW PARTS AS CARDS
  // =========================================================================
  return (
    <div className="space-y-4 lg:space-y-6 animate-fadeIn">
      {/* Clean White Header Card (Desktop only to keep mobile compact) */}
      <div className="hidden lg:block rounded-[26px] bg-white dark:bg-[#141416] p-6 sm:p-7 shadow-xs border border-black/5 dark:border-white/10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f7f4f7] dark:bg-white/10 border border-black/5 dark:border-white/10 text-[#55505c] dark:text-slate-300 text-[11px] font-bold tracking-wide uppercase">
              <Compass className="w-3.5 h-3.5 text-[#111111] dark:text-white" />
              <span>漢字の組み立て位置 • Kanji Shapes &amp; Positions</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#111111] dark:text-white">
              Learn Kanji by Where Their Parts Sit
            </h1>
            <p className="text-xs sm:text-sm text-[#6a6670] dark:text-slate-300 max-w-2xl leading-relaxed">
              Pick one of the 7 kanji shapes below, then click any part card to open its kanji examples.
            </p>
          </div>
          <span className="px-3.5 py-1.5 rounded-full bg-[#f7f4f7] dark:bg-white/10 text-xs font-bold text-[#55505c] dark:text-slate-300 border border-black/5 dark:border-white/10 shrink-0">
            {selectedLevel === 'ALL' ? 'All JLPT Levels' : `JLPT ${selectedLevel}`}
          </span>
        </div>
      </div>

      {/* 7 Position Selector Cards (Single-line horizontal scroll on mobile, 7-col grid on desktop) */}
      <div className="flex overflow-x-auto scrollbar-none gap-2 pb-1 lg:grid lg:grid-cols-7 lg:gap-2.5 lg:pb-0">
        {positions.map(pos => {
          const isActive = activePosition?.id === pos.id;
          return (
            <button
              key={pos.id}
              onClick={() => setSelectedPosId(pos.id)}
              className={`min-w-[132px] shrink-0 lg:min-w-0 rounded-2xl border p-2.5 lg:p-3 text-left transition-all flex flex-col justify-between gap-2 ${
                isActive
                  ? 'border-[#6d5dfc] bg-[#efeafd] lg:border-[#111111] lg:bg-[#fce1ea]/60 dark:border-white dark:bg-white/10 shadow-sm ring-1 ring-[#6d5dfc]/20 lg:ring-[#111111]/10 dark:ring-white/20'
                  : 'border-black/5 dark:border-white/10 bg-white dark:bg-[#141416] hover:border-[#111111]/30 dark:hover:border-white/30'
              }`}
            >
              <div className="flex items-center justify-between w-full">
                <span className="font-mono text-[11px] font-black text-[#111111] dark:text-white whitespace-pre leading-tight">
                  {pos.diagram}
                </span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#f7f4f7] dark:bg-[#222226] text-[#55505c] dark:text-slate-300">
                  {pos.radicals.length} parts
                </span>
              </div>
              <div>
                <div className="text-xs font-bold text-[#111111] dark:text-white">
                  {pos.englishTitle}
                </div>
                <div className="text-[10px] font-medium text-[#8e8a94] dark:text-slate-400">
                  {pos.japaneseName}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {activePosition && (
        <div className="space-y-6">
          {/* Position Explanation & Learning Tip */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div className="lg:col-span-2 rounded-3xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#141416] p-6 shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-black uppercase tracking-wider text-[#111111] dark:text-white">
                    Position Blueprint • {activePosition.romaji}
                  </span>
                  <h2 className="text-xl sm:text-2xl font-black text-[#111111] dark:text-white">
                    {activePosition.englishTitle} — {activePosition.japaneseName}
                  </h2>
                </div>
                <div className="px-3 py-2 rounded-2xl bg-[#f7f4f7] dark:bg-white/10 border border-black/10 dark:border-white/15 font-mono text-sm font-black text-[#111111] dark:text-white whitespace-pre leading-tight text-center">
                  {activePosition.diagram}
                </div>
              </div>
              <p className="text-xs sm:text-sm text-[#111111] dark:text-slate-200 leading-relaxed">
                {activePosition.roleSummary}
              </p>
            </div>

            <div className="rounded-3xl border border-black/10 dark:border-white/15 bg-[#f7f4f7] dark:bg-white/10 p-6 flex flex-col justify-center space-y-2">
              <div className="flex items-center space-x-2 text-[#3d3a44] dark:text-slate-200 font-black text-xs uppercase tracking-wider">
                <Lightbulb className="w-4 h-4 text-[#6a6670] shrink-0" />
                <span>How to recognize it</span>
              </div>
              <p className="text-xs text-[#111111] dark:text-slate-200 leading-relaxed">
                {activePosition.learningTip}
              </p>
            </div>
          </div>

          {/* Parts Cards Grid ONLY */}
          <div className="rounded-3xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#141416] p-6 shadow-sm space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-sm font-black uppercase tracking-wider text-[#111111] dark:text-white flex items-center space-x-2">
                  <Layers className="w-4 h-4 text-[#6a6670]" />
                  <span>{activePosition.shortLabel}-Position Parts ({filteredPartCards.length})</span>
                </h3>
                <p className="text-[11px] text-[#111111] dark:text-slate-200">
                  Click any part card with examples to open its kanji list.
                </p>
              </div>
              <div className="relative w-full sm:w-64">
                <Search className="w-3.5 h-3.5 text-[#6a6670] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={partSearchQuery}
                  onChange={(e) => setPartSearchQuery(e.target.value)}
                  placeholder="Search part or meaning..."
                  className="w-full pl-9 pr-3 py-2 rounded-xl border border-black/10 dark:border-white/15 bg-[#f7f4f7] dark:bg-[#1a1a1d] text-xs text-[#111111] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#111111] dark:focus:ring-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 max-h-[540px] overflow-y-auto pr-1">
              {filteredPartCards.map((r, idx) => {
                const count = radicalExampleCounts.get(r.radical) || 0;
                const hasExamples = count > 0;
                return (
                  <button
                    key={`${r.number}-${r.radical}-${idx}`}
                    type="button"
                    disabled={!hasExamples}
                    onClick={() => handleOpenPartDetail(r, count)}
                    className={`rounded-2xl border p-4 text-left transition-all flex flex-col justify-between space-y-3 ${
                      hasExamples
                        ? 'cursor-pointer border-black/10 dark:border-white/15 bg-white dark:bg-[#1a1a1d] hover:border-[#111111] dark:hover:border-white hover:shadow-md group'
                        : 'cursor-not-allowed border-black/10 dark:border-white/15 bg-[#f7f4f7] dark:bg-[#1a1a1d] opacity-50'
                    }`}
                  >
                    <div className="flex items-center justify-between w-full text-[10px]">
                      <span className="font-mono text-[#6a6670]">#{r.number}</span>
                      <span className="font-bold text-[#6a6670]">{r.strokes} str</span>
                    </div>

                    <div className="flex items-center space-x-3">
                      <span translate="no" className="notranslate font-jp text-4xl font-black text-[#111111] dark:text-white group-hover:text-[#111111] dark:group-hover:text-white transition-colors">
                        {r.radical}
                      </span>
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-[#111111] dark:text-slate-200 truncate">
                          {r.nameKana}
                        </div>
                        <div className="text-[11px] text-[#111111] dark:text-slate-200 truncate">
                          {r.meaning}
                        </div>
                      </div>
                    </div>

                    <div className="pt-2 border-t border-black/5 dark:border-white/15 flex items-center justify-between w-full text-[11px]">
                      <span className={`font-bold ${hasExamples ? 'text-[#111111] dark:text-white' : 'text-[#6a6670]'}`}>
                        {hasExamples ? `${count} examples` : 'No examples'}
                      </span>
                      {hasExamples && (
                        <ChevronRight className="w-3.5 h-3.5 text-[#6a6670] group-hover:text-[#111111] dark:group-hover:text-white transition-colors" />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
