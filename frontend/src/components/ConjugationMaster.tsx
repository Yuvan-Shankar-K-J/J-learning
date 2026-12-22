'use client';

import React, { useState, useMemo, useEffect } from 'react';
import { useAppStore } from '@/shared/lib/store';
import { ConjugationRuleEntry } from '@/types';
import { MASTER_CONJUGATION_DATABASE, CONJUGATION_CATEGORIES } from '@/lib/data/conjugations';
import { playJapaneseAudio } from '@/shared/lib/sound';
import { 
  Search, 
  ArrowLeft, 
  ChevronLeft, 
  ChevronRight, 
  Volume2, 
  ArrowRight, 
  Info, 
  BookOpen,
  ChevronDown,
  ChevronUp,
  AlertTriangle,
  Repeat,
  Zap} from 'lucide-react';


export default function ConjugationMaster() {
  const { 
    selectedLevel, 
    showRomaji, 
    recordActivity 
  } = useAppStore();

  const [searchQuery, setSearchQuery] = useState('');
  const deferredSearch = React.useDeferredValue(searchQuery);
  const [selectedChapter, setSelectedChapter] = useState<'ALL' | string>('ALL');
  const [collapsedChapters, setCollapsedChapters] = useState<Record<string, boolean>>({});

  // Dedicated Separate Page View State
  const [viewMode, setViewMode] = useState<'catalog' | 'detail'>('catalog');
  const [activeRuleId, setActiveRuleId] = useState<string>(MASTER_CONJUGATION_DATABASE[0]?.id || '');

  // Handle escape key to return to catalog
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && viewMode === 'detail') {
        setViewMode('catalog');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [viewMode]);

  // Base filtered rules by JLPT level and search
  const baseFilteredRules = useMemo(() => {
    return MASTER_CONJUGATION_DATABASE.filter((item) => {
      if (selectedLevel !== 'ALL' && item.jlpt !== selectedLevel) {
        return false;
      }
      if (!deferredSearch.trim()) return true;
      const q = deferredSearch.toLowerCase().trim();
      return (
        item.ruleName.toLowerCase().includes(q) ||
        item.japaneseName.toLowerCase().includes(q) ||
        item.romaji.toLowerCase().includes(q) ||
        item.primaryFunction.toLowerCase().includes(q) ||
        item.detailedExplanation.toLowerCase().includes(q) ||
        (item.globalNumberStr && item.globalNumberStr.toLowerCase().includes(q)) ||
        (item.categoryNumberStr && item.categoryNumberStr.toLowerCase().includes(q))
      );
    });
  }, [selectedLevel, deferredSearch]);

  // Group rules by chapter for live counts
  const groupedCategories = useMemo(() => {
    const map = new Map<string, ConjugationRuleEntry[]>();
    for (const cat of CONJUGATION_CATEGORIES) {
      map.set(cat.id, []);
    }
    for (const item of baseFilteredRules) {
      const cid = item.categoryId || 'ccat_01_foundational';
      if (!map.has(cid)) {
        map.set(cid, []);
      }
      map.get(cid)!.push(item);
    }
    return map;
  }, [baseFilteredRules]);

  // Filtered rules respecting selectedChapter
  const filteredRules = useMemo(() => {
    if (selectedChapter === 'ALL') return baseFilteredRules;
    return baseFilteredRules.filter(p => p.categoryId === selectedChapter);
  }, [baseFilteredRules, selectedChapter]);

  const activeRule = useMemo(() => {
    return MASTER_CONJUGATION_DATABASE.find(p => p.id === activeRuleId) || MASTER_CONJUGATION_DATABASE[0];
  }, [activeRuleId]);

  const currentIndex = useMemo(() => {
    return filteredRules.findIndex(p => p.id === activeRule?.id);
  }, [filteredRules, activeRule]);

  const handleOpenDetail = (rule: ConjugationRuleEntry) => {
    setActiveRuleId(rule.id);
    setViewMode('detail');
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    recordActivity({
      tab: 'conjugations',
      itemTitle: `Conjugation: ${rule.globalNumberStr} ${rule.ruleName}`,
      itemId: rule.id,
      level: rule.jlpt
    });
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      handleOpenDetail(filteredRules[currentIndex - 1]);
    }
  };

  const handleNext = () => {
    if (currentIndex < filteredRules.length - 1) {
      handleOpenDetail(filteredRules[currentIndex + 1]);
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
    const all: Record<string, boolean> = {};
    for (const c of CONJUGATION_CATEGORIES) {
      all[c.id] = true;
    }
    setCollapsedChapters(all);
  };

  return (
    <div className="space-y-6">

      {/* ========================================================================= */}
      {/* SCENARIO A: DEDICATED SEPARATE CONJUGATION STUDY STUDIO PAGE              */}
      {/* ========================================================================= */}
      {viewMode === 'detail' && activeRule && (
        <div className="space-y-6 animate-in fade-in duration-200">
          
          {/* Top Sticky Header with Back Button */}
          <div className="sticky top-14 z-30 -mx-3 sm:-mx-6 px-3 sm:px-6 py-3 bg-white dark:bg-[#141416] backdrop-blur-md border-b border-black/10 dark:border-white/15 flex items-center justify-between gap-3 shadow-xs transition-colors">
            <button
              onClick={() => {
                setViewMode('catalog');
                if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#141416] text-xs font-bold text-[#111111] dark:text-indigo-50 hover:bg-[#f4f1f6] dark:hover:bg-white/10 hover:text-[#111111] dark:hover:text-white dark:hover:bg-slate-750 dark:hover:text-[#111111] dark:text-white transition-all shadow-xs shrink-0 active:scale-95"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to word changes</span>
            </button>

            <div className="hidden sm:flex items-center space-x-2 text-xs text-[#111111]">
              <span className="font-bold text-[#111111] dark:text-white">
                {activeRule.globalNumberStr} • {activeRule.categoryNumberStr}
              </span>
              <span>/</span>
              <span>{activeRule.categoryTitle}</span>
            </div>

            {/* Prev/Next Buttons */}
            <div className="flex items-center space-x-1.5">
              <button
                onClick={handlePrev}
                disabled={currentIndex <= 0}
                className="px-2.5 py-1.5 rounded-lg border border-black/10 dark:border-white/15 bg-[#f7f4f7] dark:bg-white/10 text-xs font-semibold disabled:opacity-30 disabled:cursor-not-allowed hover:bg-[#efeaf0] dark:hover:bg-white/10 transition-colors"
                title="Previous Conjugation Rule"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                onClick={handleNext}
                disabled={currentIndex >= filteredRules.length - 1}
                className="px-2.5 py-1.5 rounded-lg border border-black/10 dark:border-white/15 bg-[#f7f4f7] dark:bg-white/10 text-xs font-semibold disabled:opacity-30 disabled:cursor-not-allowed hover:bg-[#efeaf0] dark:hover:bg-white/10 transition-colors"
                title="Next Conjugation Rule"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Dedicated Studio Canvas */}
          <div className="rounded-3xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#141416] p-6 sm:p-8 space-y-8 shadow-sm dark:shadow-none transition-colors">
            
            {/* 1. Header Information */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 border-b border-black/5 dark:border-white/15 pb-6">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-md bg-[#E8633A] text-white px-2 py-0.5 text-xs font-black dark:text-[#111111]">
                    {activeRule.globalNumberStr}
                  </span>
                  <span className="rounded-lg bg-[#E8633A] text-white px-3 py-1 text-xs font-black dark:text-[#111111] shadow-xs">
                    {activeRule.jlpt}
                  </span>
                  <span className="rounded-lg bg-[#f4f1f6] dark:bg-white/10 dark:bg-white/10 px-2.5 py-1 text-xs font-bold text-[#3d3a44] dark:text-slate-200 border border-black/10">
                    Sec {activeRule.categoryNumberStr}: {activeRule.categoryTitle}
                  </span>
                  <span className="rounded-lg bg-[#f7f4f7] dark:bg-white/10 text-[#3d3a44] dark:text-slate-200 border border-black/10 dark:border-white/15 px-2.5 py-1 text-[11px] font-bold">
                    {activeRule.exampleSentences.length} Practice Sentences &amp; Audio
                  </span>
                </div>

                <div className="flex items-baseline space-x-4 flex-wrap gap-y-1">
                  <h1 translate="no" className="notranslate font-jp text-3xl sm:text-4xl font-black text-[#111111] dark:text-white tracking-tight">
                    {activeRule.japaneseName}
                  </h1>
                  <span className="text-xl font-bold text-[#111111] dark:text-slate-200">
                    {activeRule.ruleName}
                  </span>
                  {showRomaji && (
                    <span className="text-sm font-semibold text-[#3d3a44] dark:text-slate-200 italic">
                      /{activeRule.romaji}/
                    </span>
                  )}
                </div>

                <p className="text-base font-bold text-[#111111] dark:text-white flex items-center gap-2">
                  <Zap className="h-4 w-4" />
                  <span>{activeRule.primaryFunction}</span>
                </p>
              </div>

              <button
                onClick={() => playJapaneseAudio(activeRule.japaneseName.split('・')[0])}
                className="flex items-center space-x-2 px-5 py-3 rounded-xl bg-[#E8633A] text-white text-xs font-bold dark:text-[#111111] shadow-md shadow-xs hover:scale-[1.02] transition-all self-start sm:self-center"
              >
                <Volume2 className="h-4 w-4" />
                <span>Hear it</span>
              </button>
            </div>

            {/* 2. Detailed Grammatical Mechanics & Explanation */}
            <div className="rounded-2xl border border-black/10 dark:border-white/15 bg-[#f7f4f7] dark:bg-[#1a1a1d] p-5 space-y-2">
              <div className="flex items-center space-x-2 text-[#111111] dark:text-slate-200">
                <Info className="h-4 w-4 text-[#111111] dark:text-white" />
                <h3 className="text-xs font-black uppercase tracking-wider">
                  DETAILED MORPHOLOGICAL PRINCIPLE &amp; STRUCTURAL LOGIC
                </h3>
              </div>
              <p className="text-sm text-[#111111] dark:text-slate-200 leading-relaxed font-medium">
                {activeRule.detailedExplanation}
              </p>
              {activeRule.nuanceNotes && (
                <div className="pt-2 text-xs text-[#3d3a44] dark:text-slate-200 font-semibold border-t border-black/10 dark:border-white/15/70">
                  💡 <strong>Nuance Core:</strong> {activeRule.nuanceNotes}
                </div>
              )}
            </div>

            {/* 3. Comprehensive Formation Matrix */}
            <div className="space-y-3">
              <div className="flex items-center space-x-2 text-[#111111] dark:text-slate-200">
                <Repeat className="h-4 w-4 text-[#111111] dark:text-white" />
                <h3 className="text-xs font-black uppercase tracking-wider">
                  COMPLETE INFLECTION &amp; TRANSFORMATION MATRIX
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Godan Rules */}
                <div className="rounded-2xl border border-black/10 dark:border-white/15 bg-[#f7f4f7] dark:bg-white/10 p-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black text-[#3d3a44] dark:text-slate-200 uppercase tracking-wide">
                      Group 1: Godan (五段動詞)
                    </span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-200/50 dark:bg-indigo-800/50 text-[#3d3a44] dark:text-slate-200">
                      9 Vowel Rows
                    </span>
                  </div>
                  <p className="text-xs font-medium text-[#111111] dark:text-slate-200 leading-relaxed">
                    {activeRule.formationGodan}
                  </p>
                </div>

                {/* Ichidan Rules */}
                <div className="rounded-2xl border border-black/10 dark:border-white/15 bg-[#f7f4f7] dark:bg-white/10 p-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black text-[#3d3a44] dark:text-slate-200 uppercase tracking-wide">
                      Group 2: Ichidan (一段動詞)
                    </span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-200/50 dark:bg-emerald-800/50 text-[#3d3a44] dark:text-slate-200">
                      -iru / -eru
                    </span>
                  </div>
                  <p className="text-xs font-medium text-[#111111] dark:text-slate-200 leading-relaxed">
                    {activeRule.formationIchidan}
                  </p>
                </div>

                {/* Irregular Rules */}
                <div className="rounded-2xl border border-black/10 dark:border-white/15 bg-[#f7f4f7] dark:bg-white/10 p-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black text-[#3d3a44] dark:text-slate-200 uppercase tracking-wide">
                      Group 3: Irregular (変格動詞)
                    </span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-200/50 dark:bg-amber-800/50 text-[#3d3a44] dark:text-slate-200">
                      する &amp; くる
                    </span>
                  </div>
                  <p className="text-xs font-medium text-[#111111] dark:text-slate-200 leading-relaxed">
                    {activeRule.formationIrregular}
                  </p>
                </div>
              </div>

              {/* Adjective note if available */}
              {activeRule.formationAdjectives && (
                <div className="rounded-2xl border border-black/10 dark:border-white/15 bg-[#f7f4f7] dark:bg-white/10 p-4 space-y-1">
                  <span className="text-xs font-black text-[#3d3a44] dark:text-slate-200 uppercase tracking-wide">
                    Adjectival Inflection Matrix (形容詞活用)
                  </span>
                  <p className="text-xs font-medium text-[#111111] dark:text-slate-200 leading-relaxed">
                    {activeRule.formationAdjectives}
                  </p>
                </div>
              )}
            </div>

            {/* 4. Exceptions & Sound Shifts */}
            {activeRule.exceptions && activeRule.exceptions.length > 0 && (
              <div className="rounded-2xl border border-black/10 dark:border-white/15 bg-[#f7f4f7] dark:bg-white/10 p-4 space-y-2">
                <div className="flex items-center space-x-2 text-[#3d3a44] dark:text-slate-200">
                  <AlertTriangle className="h-4 w-4 text-[#3d3a44] dark:text-slate-200" />
                  <h4 className="text-xs font-black uppercase tracking-wider">
                    CRITICAL EXCEPTIONS &amp; EUPHONIC SOUND SHIFTS (音便変化)
                  </h4>
                </div>
                <ul className="list-disc list-inside space-y-1 text-xs text-[#111111] dark:text-slate-200 font-medium">
                  {activeRule.exceptions.map((ex, i) => (
                    <li key={i}>{ex}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* 5. Common Pitfalls & Mistakes */}
            {activeRule.commonMistakes && activeRule.commonMistakes.length > 0 && (
              <div className="space-y-3">
                <div className="flex items-center space-x-2 text-[#111111] dark:text-slate-200">
                  <AlertTriangle className="h-4 w-4 text-[#111111] dark:text-white" />
                  <h3 className="text-xs font-black uppercase tracking-wider">
                    COMMON CONJUGATION PITFALLS &amp; CORRECTIONS
                  </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {activeRule.commonMistakes.map((m, idx) => (
                    <div key={idx} className="rounded-2xl border border-black/10 dark:border-white/15/80 dark:border-white/15 bg-[#f7f4f7]/30 dark:bg-white/10 p-4 space-y-2">
                      <div className="flex items-start space-x-2 text-xs font-bold text-[#111111] dark:text-white">
                        <span className="shrink-0 font-black">❌</span>
                        <span translate="no" className="notranslate font-jp">{m.incorrect}</span>
                      </div>
                      <div className="flex items-start space-x-2 text-xs font-bold text-[#3d3a44] dark:text-slate-200">
                        <span className="shrink-0 font-black">✔️</span>
                        <span translate="no" className="notranslate font-jp">{m.correct}</span>
                      </div>
                      <p className="text-[11px] text-[#111111] dark:text-slate-200 border-t border-black/10 dark:border-white/15/50 dark:border-white/15 pt-1.5 leading-relaxed">
                        {m.explanation}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 6. Complete Suite of 22 Example Sentences */}
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-black/5 dark:border-white/15 pb-3">
                <div className="flex items-center space-x-2">
                  <BookOpen className="h-5 w-5 text-[#111111] dark:text-white" />
                  <h3 className="text-sm font-black uppercase tracking-wider text-[#111111] dark:text-white">
                    COMPREHENSIVE CONTEXTUAL EXAMPLES ({activeRule.exampleSentences.length} REAL-WORLD SENTENCES)
                  </h3>
                </div>
                <span className="text-xs font-semibold text-[#111111] dark:text-slate-200">
                  Click speaker icon to listen to native Tokyo pronunciation
                </span>
              </div>

              <div className="grid grid-cols-1 gap-3.5">
                {activeRule.exampleSentences.map((sentence, idx) => (
                  <div
                    key={idx}
                    className="group relative flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl border border-black/10 dark:border-white/15 bg-[#f7f4f7] dark:bg-[#141416] hover:bg-white dark:hover:bg-slate-850 hover:border-[#111111] dark:border-white/40 dark:hover:border-[#111111] dark:border-white/40 hover:shadow-xs transition-all duration-200"
                  >
                    <div className="space-y-2 flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-[10px] font-black px-2 py-0.5 rounded-md bg-[#f7f4f7] dark:bg-white/10 text-[#111111] dark:text-slate-200">
                          #{idx + 1}
                        </span>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-[#f7f4f7] dark:bg-white/10 text-[#3d3a44] dark:text-white border border-black/10 dark:border-white/15 dark:border-black/10 dark:border-white/15">
                          {sentence.baseWord} • {sentence.wordType}
                        </span>
                        {sentence.contextNote && (
                          <span className="text-[10px] font-semibold text-[#111111] dark:text-slate-200">
                            [{sentence.contextNote}]
                          </span>
                        )}
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-[#f7f4f7] dark:bg-white/10 text-[#3d3a44] dark:text-slate-200 border border-black/10 dark:border-white/15">
                          {sentence.conjugationStep}
                        </span>
                      </div>

                      {/* Japanese sentence (Full multi-line wrapping for mobile) */}
                      <p translate="no" className="notranslate font-jp text-base sm:text-lg font-bold text-[#111111] dark:text-white leading-relaxed break-words [overflow-wrap:anywhere] whitespace-normal">
                        {sentence.japanese}
                      </p>
                      {sentence.furigana && sentence.furigana !== sentence.japanese && (
                        <p translate="no" className="notranslate font-jp text-xs text-[#3d3a44] dark:text-slate-200 font-normal leading-normal break-words [overflow-wrap:anywhere] whitespace-normal pt-0.5">
                          {sentence.furigana}
                        </p>
                      )}

                      {showRomaji && sentence.romaji && (
                        <p className="text-xs font-semibold text-[#3d3a44] dark:text-slate-200 italic">
                          {sentence.romaji}
                        </p>
                      )}

                      <p className="text-xs sm:text-sm font-medium text-[#111111] dark:text-slate-200">
                        {sentence.english}
                      </p>
                    </div>

                    <button
                      onClick={() => playJapaneseAudio(sentence.japanese)}
                      className="p-2.5 rounded-xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#141416] text-[#111111] dark:text-slate-200 hover:text-[#111111] dark:hover:text-white hover:border-[#111111]/50 dark:hover:border-white/50 dark:hover:border-[#111111]/50 dark:hover:border-white/50 shadow-xs transition-all shrink-0 active:scale-95 self-end sm:self-center"
                      title="Play Japanese Audio"
                    >
                      <Volume2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Back Button & Navigation */}
            <div className="pt-6 border-t border-black/10 dark:border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4">
              <button
                onClick={() => {
                  setViewMode('catalog');
                  if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="w-full sm:w-auto flex items-center justify-center space-x-2 px-5 py-2.5 rounded-xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#141416] text-xs font-bold text-[#111111] dark:text-indigo-50 hover:bg-[#f4f1f6] dark:hover:bg-white/10 hover:text-[#111111] dark:hover:text-white dark:hover:bg-slate-750 dark:hover:text-[#111111] dark:text-white transition-all shadow-xs"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Return to Conjugation Catalog</span>
              </button>

              <div className="flex items-center space-x-2 w-full sm:w-auto justify-end">
                <button
                  onClick={handlePrev}
                  disabled={currentIndex <= 0}
                  className="flex-1 sm:flex-none flex items-center justify-center space-x-1.5 px-4 py-2 rounded-xl border border-black/10 dark:border-white/15 bg-[#f7f4f7] dark:bg-white/10 text-xs font-bold disabled:opacity-30 disabled:cursor-not-allowed hover:bg-[#efeaf0] dark:hover:bg-white/10 transition-colors"
                >
                  <ChevronLeft className="h-4 w-4" />
                  <span>Previous Rule</span>
                </button>
                <button
                  onClick={handleNext}
                  disabled={currentIndex >= filteredRules.length - 1}
                  className="flex-1 sm:flex-none flex items-center justify-center space-x-1.5 px-4 py-2 rounded-xl bg-[#E8633A] text-white text-xs font-bold disabled:opacity-30 disabled:cursor-not-allowed hover:bg-slate-800 dark:hover:bg-[#efeaf0] dark:hover:bg-white/10 transition-colors"
                >
                  <span>Next Rule</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

          </div>

        </div>
      )}

      {/* ========================================================================= */}
      {/* SCENARIO B: MAIN CONJUGATIONS CATALOG VIEW                                */}
      {/* ========================================================================= */}
      {viewMode === 'catalog' && (
        <div className="space-y-6">

          {/* Catalog Top Hero & Filter Header */}
          <div className="relative overflow-hidden rounded-3xl border border-black/10 dark:border-white/15 bg-gradient-to-br from-[#f7f4f7] dark:from-white/5 via-rose-500/5 to-transparent p-6 sm:p-8 shadow-xs transition-colors">
            <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div className="hidden lg:block space-y-2">
                <div className="flex items-center space-x-2">
                  <span className="flex items-center space-x-1 rounded-full bg-[#f4f1f6] dark:bg-white/10 border border-black/10 dark:border-white/15 px-2.5 py-0.5 text-xs font-black text-[#111111] dark:text-white">
                    <Repeat className="h-3 w-3 mr-1" />
                    <span>活用マスター • VERB &amp; ADJECTIVE CONJUGATION</span>
                  </span>
                  <span className="rounded-full bg-[#f7f4f7] dark:bg-white/10 px-2 py-0.5 text-xs font-bold text-[#111111] dark:text-slate-200">
                    18 Fundamental Paradigms • 396 Context Examples
                  </span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-black text-[#111111] dark:text-white tracking-tight">
                  How Japanese words change
                </h1>
                <p className="text-xs sm:text-sm text-[#111111] dark:text-slate-200 max-w-2xl leading-relaxed">
                  See how Japanese action words change for now, before, and later.
                  passive/causative auxiliary voices, and full adjective matrices with step-by-step logic and native audio.
                </p>
              </div>

              <span className="px-3.5 py-1.5 rounded-full bg-[#f7f4f7] dark:bg-white/10 text-xs font-bold text-[#55505c] dark:text-slate-300 border border-black/5 dark:border-white/10 self-start md:self-center shrink-0">
                {selectedLevel === 'ALL' ? 'All JLPT Levels' : `JLPT ${selectedLevel}`}
              </span>
            </div>

            {/* Search Input Bar */}
            <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <div className="relative flex-1">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#6a6670]" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Find a word change..."
                  className="w-full rounded-2xl border border-black/10 dark:border-white/15 bg-white/90 dark:bg-[#141416] pl-10 pr-4 py-2.5 text-xs text-[#111111] dark:text-white placeholder-slate-400 focus:border-[#111111] dark:border-white focus:outline-hidden transition-all shadow-xs"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[#6a6670] hover:text-[#3d3a44] dark:hover:text-slate-200 font-bold"
                  >
                    Clear
                  </button>
                )}
              </div>

              <div className="flex items-center space-x-2">
                <button
                  onClick={expandAllChapters}
                  className="px-3 py-2 rounded-xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#141416] text-[11px] font-bold text-[#111111] dark:text-slate-200 hover:bg-[#efeaf0] dark:hover:bg-white/10 transition-colors shadow-xs"
                >
                  Expand All
                </button>
                <button
                  onClick={collapseAllChapters}
                  className="px-3 py-2 rounded-xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#141416] text-[11px] font-bold text-[#111111] dark:text-slate-200 hover:bg-[#efeaf0] dark:hover:bg-white/10 transition-colors shadow-xs"
                >
                  Collapse All
                </button>
              </div>
            </div>

            {/* Quick-Jump Section Chapter Filter Bar */}
            <div className="mt-5 pt-4 border-t border-black/10 dark:border-white/15/60 flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
              <button
                onClick={() => setSelectedChapter('ALL')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold shrink-0 transition-all ${
                  selectedChapter === 'ALL'
                    ? 'bg-[#E8633A] text-white shadow-xs'
                    : 'border border-black/10 dark:border-white/15 bg-white/90 dark:bg-[#141416] text-[#111111] dark:text-slate-200 hover:bg-[#efeaf0] dark:hover:bg-white/10'
                }`}
              >
                All Sections ({baseFilteredRules.length})
              </button>

              {CONJUGATION_CATEGORIES.map((cat) => {
                const count = groupedCategories.get(cat.id)?.length || 0;
                return (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedChapter(cat.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold shrink-0 transition-all flex items-center space-x-1.5 ${
                      selectedChapter === cat.id
                        ? 'bg-[#E8633A] text-white dark:bg-white dark:text-[#111111] shadow-xs'
                        : 'border border-black/10 dark:border-white/15 bg-white/90 dark:bg-[#141416] text-[#111111] dark:text-slate-200 hover:bg-[#efeaf0] dark:hover:bg-white/10'
                    }`}
                  >
                    <span>{cat.number}. {cat.title}</span>
                    <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                      selectedChapter === cat.id ? 'bg-[#E8633A] text-white dark:bg-white dark:text-[#111111]' : 'bg-[#f7f4f7] dark:bg-white/10 text-[#111111] dark:text-slate-200'
                    }`}>
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Catalog Grouped Chapter Sections */}
          <div className="space-y-8">
            {CONJUGATION_CATEGORIES.filter(cat => selectedChapter === 'ALL' || selectedChapter === cat.id).map((cat) => {
              const catRules = groupedCategories.get(cat.id) || [];
              if (catRules.length === 0) return null;
              const isCollapsed = !!collapsedChapters[cat.id];

              return (
                <div key={cat.id} className="space-y-4">
                  
                  {/* Section Title Header */}
                  <div 
                    onClick={() => toggleChapterCollapse(cat.id)}
                    className="flex items-center justify-between p-3.5 rounded-2xl border border-black/10 dark:border-white/15 bg-[#f7f4f7] dark:bg-[#141416] hover:bg-[#efeaf0] dark:hover:bg-white/10 dark:hover:bg-slate-850/80 cursor-pointer transition-colors shadow-xs"
                  >
                    <div className="flex items-center space-x-3">
                      <span className="flex items-center justify-center h-8 w-8 rounded-xl bg-[#E8633A] text-white dark:bg-white dark:text-[#111111] font-black text-xs shadow-xs">
                        {cat.number}
                      </span>
                      <div>
                        <h2 className="text-sm sm:text-base font-black text-[#111111] dark:text-white tracking-tight">
                          Section {cat.number}: {cat.title}
                        </h2>
                        <p className="text-[11px] text-[#111111] dark:text-slate-200 font-medium">
                          {cat.description}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2">
                      <span className="text-xs font-bold text-[#111111] dark:text-slate-200 bg-white dark:bg-[#141416] border border-black/10 dark:border-white/15 px-2.5 py-1 rounded-xl">
                        {catRules.length} {catRules.length === 1 ? 'Rule' : 'Rules'}
                      </span>
                      {isCollapsed ? (
                        <ChevronDown className="h-4 w-4 text-[#6a6670]" />
                      ) : (
                        <ChevronUp className="h-4 w-4 text-[#6a6670]" />
                      )}
                    </div>
                  </div>

                  {/* Rules Grid */}
                  {!isCollapsed && (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {catRules.map((rule) => (
                        <div
                          key={rule.id}
                          onClick={() => handleOpenDetail(rule)}
                          className="group relative flex flex-col justify-between p-5 rounded-3xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#141416] hover:border-[#111111]/40 dark:hover:border-white/40 dark:hover:border-white/30 hover:shadow-md transition-all duration-200 cursor-pointer text-left"
                        >
                          <div className="space-y-3">
                            
                            {/* Card Top Badges */}
                            <div className="flex items-center justify-between">
                              <div className="flex items-center space-x-1.5">
                                <span className="rounded-md bg-[#E8633A] text-white px-2 py-0.5 text-[10px] font-black dark:text-[#111111]">
                                  {rule.globalNumberStr}
                                </span>
                                <span className="text-[11px] font-bold text-[#111111] dark:text-slate-200">
                                  {rule.categoryNumberStr}
                                </span>
                              </div>
                              <div className="flex items-center space-x-1">
                                <span className="rounded-md bg-[#E8633A] text-white px-2 py-0.5 text-[10px] font-black dark:text-[#111111] shadow-2xs">
                                  {rule.jlpt}
                                </span>
                              </div>
                            </div>

                            {/* Conjugation Title in Japanese and English */}
                            <div>
                              <div className="flex items-baseline space-x-2 flex-wrap">
                                <h3 translate="no" className="notranslate font-jp text-2xl font-black text-[#111111] dark:text-white group-hover:text-[#111111] dark:hover:text-white dark:group-hover:text-[#111111] dark:hover:text-white transition-colors">
                                  {rule.japaneseName}
                                </h3>
                                {showRomaji && (
                                  <span className="text-xs font-semibold text-[#6a6670]">
                                    /{rule.romaji}/
                                  </span>
                                )}
                              </div>
                              <p className="text-xs font-bold text-[#111111] dark:text-slate-200 mt-1">
                                {rule.ruleName}
                              </p>
                            </div>

                            {/* Primary Function */}
                            <p className="text-xs text-[#111111] dark:text-white font-bold line-clamp-1">
                              {rule.primaryFunction}
                            </p>

                            {/* Detailed Explanation Excerpt */}
                            <p className="text-xs text-[#111111] dark:text-slate-200 line-clamp-2 leading-relaxed">
                              {rule.detailedExplanation}
                            </p>

                          </div>

                          {/* Card Footer Bar */}
                          <div className="mt-4 pt-3 border-t border-black/5 dark:border-white/15 flex items-center justify-between text-xs">
                            <span className="text-[11px] font-bold text-[#3d3a44] dark:text-slate-200 flex items-center space-x-1">
                              <BookOpen className="h-3 w-3" />
                              <span>{rule.exampleSentences.length} Real Examples</span>
                            </span>
                            <span className="text-[11px] font-bold text-[#3d3a44] dark:text-slate-200 flex items-center space-x-1 group-hover:translate-x-0.5 transition-transform">
                              <span>Open Studio</span>
                              <ArrowRight className="h-3 w-3" />
                            </span>
                          </div>

                        </div>
                      ))}
                    </div>
                  )}

                </div>
              );
            })}
          </div>

        </div>
      )}

    </div>
  );
}
