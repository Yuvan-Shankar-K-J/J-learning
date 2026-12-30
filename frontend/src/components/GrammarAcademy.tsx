'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { useAppStore } from '@/shared/lib/store';
import { ChecklistPartItem } from '@/lib/data/grammar';
import { GrammarPoint } from '@/types';
import { playJapaneseAudio } from '@/shared/lib/sound';
import { getKidFriendlyGrammarPillars } from '@/shared/lib/learning-pillars';
import { useEscapeKey } from '@/shared/hooks/useEscapeKey';
import { 
  Sparkles, 
  CheckCircle2, 
  XCircle, 
  RotateCcw, 
  Volume2, 
  Star, 
  ArrowRight, 
  ArrowLeft,
  Search, 
  Clock, 
  Layers, 
  AlertTriangle, 
  Check, 
  ListChecks, 
  ChevronDown, 
  ChevronRight, 
  ChevronLeft,
  Scale, 
  Compass} from 'lucide-react';
import confetti from 'canvas-confetti';

const STAGES = [
  { id: 'ALL', label: 'All Stages', desc: 'Complete Zero to N1' },
  { id: 'Pre-N5', label: 'Stage 0', sub: 'Pre-N5', desc: 'Absolute Zero' },
  { id: 'N5', label: 'Stage 1', sub: 'JLPT N5', desc: 'Beginner' },
  { id: 'N4', label: 'Stage 2', sub: 'JLPT N4', desc: 'Elementary' },
  { id: 'N3', label: 'Stage 3', sub: 'JLPT N3', desc: 'Intermediate' },
  { id: 'N2', label: 'Stage 4', sub: 'JLPT N2', desc: 'Advanced' },
  { id: 'N1', label: 'Stage 5', sub: 'JLPT N1', desc: 'Mastery' },
];

export default function GrammarAcademy() {
  const { showRomaji, recordActivity, setSelectedKanjiForModal, showChecklistModal, setShowChecklistModal } = useAppStore();
  
  // Data state from API
  const [grammarCatalog, setGrammarCatalog] = useState<GrammarPoint[]>([]);
  const [taxonomy, setTaxonomy] = useState<ChecklistPartItem[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // View mode: 'catalog' (full syllabus grid) vs 'lesson' (dedicated separate page)
  const [viewMode, setViewMode] = useState<'catalog' | 'lesson'>('catalog');
  const [lessonTab, setLessonTab] = useState<'overview' | 'rules' | 'examples'>('overview');

  const [selectedStage, setSelectedStage] = useState<string>('ALL');
  const [selectedSection, setSelectedSection] = useState<number | 'ALL'>('ALL');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const deferredSearch = React.useDeferredValue(searchQuery);
  
  // Master Checklist Modal / View State (synced globally)
  const [expandedChecklistParts, setExpandedChecklistParts] = useState<number[]>([1, 2, 3]);

  const [activeGrammar, setActiveGrammar] = useState<GrammarPoint | null>(null);

  // Helper to extract Kanji characters from Japanese text
  const extractKanji = (text: string): string[] => {
    if (!text) return [];
    const matches = text.match(/[\u4e00-\u9faf\u3400-\u4dbf]/g);
    return matches ? Array.from(new Set(matches)) : [];
  };

  // Helper to render Japanese text with clickable Kanji characters
  const renderInteractiveJapanese = (text: string) => {
    if (!text) return null;
    const chars = Array.from(text);
    return (
      <span>
        {chars.map((ch, idx) => {
          const isKanji = /[\u4e00-\u9faf\u3400-\u4dbf]/.test(ch);
          if (isKanji) {
            return (
              <button
                key={idx}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedKanjiForModal(ch);
                }}
                title={`Explore kanji ${ch} & its puzzle`}
                className="inline-block px-0.5 rounded text-[#111111] dark:text-white font-jp hover:bg-[#efeaf0] dark:hover:bg-white/10 dark:hover:bg-rose-900/40 hover:underline cursor-pointer transition-colors"
              >
                {ch}
              </button>
            );
          }
          return <span key={idx}>{ch}</span>;
        })}
      </span>
    );
  };

  // Fetch grammar catalog with localStorage cache + network fallback
  const loadGrammar = async (forceRefresh = false) => {
    setIsLoading(true);
    if (!forceRefresh && typeof window !== 'undefined') {
      try {
        const cachedRaw = localStorage.getItem('jlearning_grammar_cache_v1');
        if (cachedRaw) {
          const cached = JSON.parse(cachedRaw) as {
            items?: GrammarPoint[];
            taxonomy?: typeof taxonomy;
          };
          if (Array.isArray(cached.items) && cached.items.length > 0) {
            setGrammarCatalog(cached.items);
            setActiveGrammar(cached.items[0]);
            if (Array.isArray(cached.taxonomy)) {
              setTaxonomy(cached.taxonomy);
            }
            setIsLoading(false);
            return;
          }
        }
      } catch {
        // Ignore invalid local cache
      }
    }

    try {
      const res = await fetch('/api/grammar', forceRefresh ? { cache: 'no-store' } : undefined);
      const data = await res.json();
      if (data.items && Array.isArray(data.items) && data.items.length > 0) {
        setGrammarCatalog(data.items);
        setActiveGrammar(data.items[0]);
        if (data.taxonomy && Array.isArray(data.taxonomy)) {
          setTaxonomy(data.taxonomy);
        }
        try {
          localStorage.setItem(
            'jlearning_grammar_cache_v1',
            JSON.stringify({ items: data.items, taxonomy: data.taxonomy || [] }),
          );
        } catch {
          // Ignore storage quota errors
        }
      } else if (data.taxonomy && Array.isArray(data.taxonomy)) {
        setTaxonomy(data.taxonomy);
      }
    } catch (err) {
      console.error('Failed to load grammar data:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    void loadGrammar(false);
  }, []);

  // Star Question Interactive Puzzle State
  const [currentSlots, setCurrentSlots] = useState<number[]>([]);
  const [drillSuccess, setDrillSuccess] = useState<boolean | null>(null);

  // Pagination limit to protect browser memory
  const [displayLimit, setDisplayLimit] = useState<number>(36);

  useEffect(() => {
    setDisplayLimit(36);
  }, [selectedStage, selectedSection, selectedCategory, searchQuery]);

  // Extract unique categories
  const categories = ['ALL', ...Array.from(new Set(grammarCatalog.map(g => g.category).filter(Boolean)))];

  // Filtering with useMemo and deferred search to keep UI responsive
  const filteredGrammar = useMemo<GrammarPoint[]>(() => {
    return grammarCatalog.filter(g => {
      if (selectedStage !== 'ALL') {
        if (selectedStage === 'Pre-N5' && g.jlpt !== 'Pre-N5') return false;
        if (selectedStage !== 'Pre-N5' && g.jlpt !== selectedStage) return false;
      }
      if (selectedSection !== 'ALL') {
        if (g.sectionNumber !== selectedSection) return false;
      }
      if (selectedCategory !== 'ALL' && g.category !== selectedCategory) return false;
      if (deferredSearch.trim()) {
        const q = deferredSearch.toLowerCase().trim();
        const matchTitle = g.title.toLowerCase().includes(q);
        const matchStruct = g.structure.toLowerCase().includes(q) || g.romajiStructure.toLowerCase().includes(q);
        const matchMeaning = g.meaning.toLowerCase().includes(q);
        const matchExp = g.explanation.toLowerCase().includes(q);
        const matchSection = (g.sectionName || '').toLowerCase().includes(q);
        return matchTitle || matchStruct || matchMeaning || matchExp || matchSection;
      }
      return true;
    });
  }, [grammarCatalog, selectedStage, selectedSection, selectedCategory, deferredSearch]);

  const handleSelectGrammar = (g: GrammarPoint) => {
    setActiveGrammar(g);
    setViewMode('lesson');
    setCurrentSlots([]);
    setDrillSuccess(null);
    recordActivity({
      tab: 'grammar',
      itemTitle: `Grammar: ${g.title}`,
      itemId: g.id,
      level: g.jlpt === 'Pre-N5' ? 'N5' : g.jlpt
    });
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const currentIndex = activeGrammar ? grammarCatalog.findIndex(g => g.id === activeGrammar.id) : -1;
  const prevLesson = currentIndex > 0 ? grammarCatalog[currentIndex - 1] : null;
  const nextLesson = currentIndex >= 0 && currentIndex < grammarCatalog.length - 1 ? grammarCatalog[currentIndex + 1] : null;

  const handleBackToCatalog = () => {
    setViewMode('catalog');
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  useEscapeKey(handleBackToCatalog, viewMode === 'lesson');

  const handleAddPartToSlot = (partIdx: number) => {
    if (!activeGrammar || !activeGrammar.starQuestionPractice) return;
    if (currentSlots.includes(partIdx)) {
      setCurrentSlots(currentSlots.filter(idx => idx !== partIdx));
      setDrillSuccess(null);
    } else {
      if (currentSlots.length < activeGrammar.starQuestionPractice.parts.length) {
        const nextSlots = [...currentSlots, partIdx];
        setCurrentSlots(nextSlots);

        if (nextSlots.length === activeGrammar.starQuestionPractice.parts.length) {
          const isCorrect = nextSlots.every((val, i) => val === activeGrammar.starQuestionPractice.correctOrder[i]);
          setDrillSuccess(isCorrect);
          if (isCorrect) {
            confetti({
              particleCount: 75,
              spread: 60,
              origin: { y: 0.6 }
            });
            playJapaneseAudio(activeGrammar.starQuestionPractice.targetSentence);
          }
        }
      }
    }
  };

  const resetDrill = () => {
    setCurrentSlots([]);
    setDrillSuccess(null);
  };

  const toggleChecklistPart = (pNum: number) => {
    if (expandedChecklistParts.includes(pNum)) {
      setExpandedChecklistParts(expandedChecklistParts.filter(p => p !== pNum));
    } else {
      setExpandedChecklistParts([...expandedChecklistParts, pNum]);
    }
  };

  const jumpToSectionFromChecklist = (secNum: number) => {
    setSelectedSection(secNum);
    setSelectedStage('ALL');
    setSelectedCategory('ALL');
    setShowChecklistModal(false);
    const target = grammarCatalog.find(g => g.sectionNumber === secNum);
    if (target) {
      handleSelectGrammar(target);
    }
  };

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] space-y-4">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#E8633A] border-t-transparent" />
        <p className="text-xs font-bold text-[#111111] dark:text-slate-200">
          Getting your grammar lesson ready...
        </p>
      </div>
    );
  }

  if (!activeGrammar) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[40vh] space-y-3 text-center">
        <p className="text-sm font-bold text-[#111111] dark:text-slate-200">
          No grammar lessons loaded yet.
        </p>
        <button
          type="button"
          onClick={() => void loadGrammar(true)}
          className="px-4 py-2 rounded-xl bg-[#E8633A] hover:bg-[#D5552E] text-white text-xs font-bold cursor-pointer"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      
      {/* ========================================================================= */}
      {/* SCENARIO A: DEDICATED SEPARATE LESSON PAGE (FULL DETAILS + BACK BUTTON)   */}
      {/* ========================================================================= */}
      {viewMode === 'lesson' && activeGrammar && (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-200">
          
          {/* Top Sticky Header with Back Button & Breadcrumbs */}
          <div className="sticky top-14 z-30 -mx-3 sm:-mx-6 px-3 sm:px-6 py-3 bg-white dark:bg-[#141416] backdrop-blur-md border-b border-black/10 dark:border-white/15 flex items-center justify-between gap-3 shadow-xs transition-colors">
            
            <div className="flex items-center space-x-3 min-w-0">
              <button
                onClick={handleBackToCatalog}
                className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#141416] text-xs font-bold text-[#111111] dark:text-indigo-50 hover:bg-[#f4f1f6] dark:hover:bg-white/10 hover:text-[#111111] dark:hover:text-white dark:hover:bg-slate-750 dark:hover:text-[#111111] dark:text-white transition-all shadow-xs shrink-0 active:scale-95"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Back to Lessons</span>
              </button>

              <div className="hidden sm:flex items-center space-x-1.5 text-xs text-[#111111] dark:text-slate-200 truncate">
                <span>Grammar</span>
                <span>/</span>
                <span className="font-semibold text-[#111111] dark:text-slate-200">{activeGrammar.stageName}</span>
                {activeGrammar.sectionName && (
                  <>
                    <span>/</span>
                    <span className="truncate">{activeGrammar.sectionName}</span>
                  </>
                )}
              </div>
            </div>

            {/* Quick Prev / Next Navigator */}
            <div className="flex items-center space-x-2 shrink-0">
              <button
                onClick={() => prevLesson && handleSelectGrammar(prevLesson)}
                disabled={!prevLesson}
                title={prevLesson ? `Previous: ${prevLesson.title}` : 'No previous lesson'}
                className="flex items-center space-x-1 px-2.5 py-1.5 rounded-lg border border-black/10 dark:border-white/15 bg-[#f7f4f7] dark:bg-white/10 text-xs font-semibold text-[#111111] dark:text-slate-200 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[#efeaf0] dark:hover:bg-white/10 dark:hover:bg-[#2a2a2e] transition-colors"
              >
                <ChevronLeft className="h-4 w-4" />
                <span className="hidden sm:inline">Prev</span>
              </button>

              <button
                onClick={() => nextLesson && handleSelectGrammar(nextLesson)}
                disabled={!nextLesson}
                title={nextLesson ? `Next: ${nextLesson.title}` : 'No next lesson'}
                className="flex items-center space-x-1 px-2.5 py-1.5 rounded-lg border border-black/10 dark:border-white/15 bg-[#f7f4f7] dark:bg-white/10 text-xs font-semibold text-[#111111] dark:text-slate-200 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[#efeaf0] dark:hover:bg-white/10 dark:hover:bg-[#2a2a2e] transition-colors"
              >
                <span className="hidden sm:inline">Next</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

          </div>

          {/* Dedicated Full Lesson Canvas */}
          <div className="rounded-3xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#141416] p-5 sm:p-8 backdrop-blur-md space-y-8 shadow-sm dark:shadow-2xl transition-colors">
            
            {/* 1. Lesson Header & Metadata */}
            <div className="border-b border-black/10 dark:border-white/15 pb-6 space-y-4">
              <div className="flex items-center flex-wrap gap-2">
                <span className="rounded-lg bg-[#E8633A] text-white px-3 py-1 text-xs font-black dark:text-[#111111] shadow-xs">
                  {activeGrammar.stageName}
                </span>
                <span className="rounded-lg bg-[#f7f4f7] dark:bg-white/10 border border-black/10 dark:border-white/15 dark:border-black/10 dark:border-white/15 px-2.5 py-1 text-xs font-extrabold text-[#111111] dark:text-white">
                  JLPT {activeGrammar.jlpt}
                </span>
                {activeGrammar.sectionName && (
                  <span className="rounded-lg bg-[#f7f4f7] dark:bg-white/10 px-2.5 py-1 text-xs font-semibold text-[#111111] dark:text-slate-200 border border-black/10 dark:border-white/15">
                    {activeGrammar.sectionName}
                  </span>
                )}
                {activeGrammar.register && (
                  <span className="rounded-lg bg-[#f7f4f7] dark:bg-white/10 text-[#3d3a44] dark:text-slate-200 border border-black/10 dark:border-white/15 px-2.5 py-1 text-[11px] font-bold">
                    Register: {activeGrammar.register}
                  </span>
                )}
                <span className="rounded-lg bg-[#f7f4f7] dark:bg-white/10 border border-black/10 dark:border-white/15 px-2.5 py-1 text-[11px] font-bold text-[#3d3a44] dark:text-slate-200">
                  Difficulty: {activeGrammar.difficulty}
                </span>
                <span className="flex items-center space-x-1 text-[#111111] dark:text-slate-200 text-xs ml-auto">
                  <Clock className="h-4 w-4 text-[#111111] dark:text-slate-200" />
                  <span>{activeGrammar.lessonDuration}</span>
                </span>
              </div>

              {/* Big Calligraphy Structure Title */}
              <div className="space-y-2 pt-2">
                <div className="flex items-center space-x-3">
                  <span translate="no" className="notranslate font-jp text-3xl sm:text-5xl font-black text-[#111111] dark:text-white tracking-tight">
                    {renderInteractiveJapanese(activeGrammar.structure)}
                  </span>
                  <button
                    onClick={() => playJapaneseAudio(activeGrammar.structure)}
                    className="p-2 rounded-xl text-[#6a6670] hover:text-[#111111] dark:hover:text-white dark:hover:text-[#111111] dark:text-white bg-[#f7f4f7] dark:bg-white/10 transition-colors"
                    title="Pronounce structure"
                  >
                    <Volume2 className="h-5 w-5" />
                  </button>
                </div>

                {showRomaji && (
                  <div className="text-sm font-bold text-[#3d3a44] dark:text-slate-200 italic">
                    /{activeGrammar.romajiStructure}/
                  </div>
                )}

                <h1 className="text-xl sm:text-2xl font-black text-[#111111] dark:text-white tracking-tight">
                  {renderInteractiveJapanese(activeGrammar.title)}
                </h1>

                <p className="text-sm font-medium text-[#111111] dark:text-slate-200 leading-relaxed max-w-4xl">
                  {activeGrammar.meaning}
                </p>
              </div>
            </div>

            {/* Clean Pill Tabs */}
            <div className="inline-flex items-center gap-1 p-1 rounded-2xl bg-[#F5F5F6] dark:bg-white/5 border border-stone-200/70 dark:border-white/10">
              {(
                [
                  { id: 'overview', label: 'Overview & Story' },
                  { id: 'rules', label: 'Rules & Nuance' },
                  {
                    id: 'examples',
                    label: `Examples & Practice (${activeGrammar.exampleSentences?.length || 0})`,
                  },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setLessonTab(tab.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                    lessonTab === tab.id
                      ? 'bg-white dark:bg-[#2A2A2D] text-[#181814] dark:text-white shadow-xs'
                      : 'text-stone-500 dark:text-stone-400 hover:text-[#181814] dark:hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {lessonTab === 'overview' && (
              <>
            {/* 1.5 THE 3 BIG QUESTIONS (三大の疑問) HERO BANNER */}
            {(() => {
              const grammarPillars = getKidFriendlyGrammarPillars(activeGrammar);
              const activeKanji = extractKanji(
                activeGrammar.title + ' ' + 
                activeGrammar.structure + ' ' + 
                (activeGrammar.exampleSentences?.map(e => e.japanese).join(' ') || '')
              );

              return (
                <div className="rounded-2xl border-2 border-black/10 dark:border-white/15 bg-gradient-to-br from-[#f7f4f7] dark:from-white/5 via-orange-50/40 to-white dark:from-[#14120b] dark:via-[#1a1a1d] dark:to-[#141416] p-5 sm:p-6 shadow-sm space-y-4">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <div className="flex items-center gap-2 text-[#3d3a44] dark:text-slate-200 font-black text-xs uppercase tracking-wider">
                      <Sparkles className="w-4 h-4 text-[#6a6670]" />
                      <span>The 3 Big Questions (三大の疑問)</span>
                      <span className="text-[11px] font-medium text-[#111111] dark:text-slate-200 lowercase">• simple explanation for everyone</span>
                    </div>

                    {activeKanji.length > 0 && (
                      <div className="flex items-center flex-wrap gap-1.5">
                        <span className="text-[11px] font-bold text-[#111111] dark:text-slate-200">Kanji in this lesson:</span>
                        {activeKanji.slice(0, 8).map((k, kIdx) => (
                          <button
                            key={kIdx}
                            type="button"
                            onClick={() => setSelectedKanjiForModal(k)}
                            title={`Explore kanji ${k} & its building blocks`}
                            className="inline-flex items-center px-2 py-0.5 rounded-lg bg-white dark:bg-white/10 text-[#3d3a44] dark:text-slate-200 border border-black/10 dark:border-white/15 text-xs font-black shadow-2xs hover:scale-110 hover:border-[#111111]/40 dark:hover:border-white/40 transition-all cursor-pointer font-jp"
                          >
                            {k}
                          </button>
                        ))}
                        {activeKanji.length > 8 && (
                          <span className="text-[10px] text-[#111111] dark:text-slate-200">+{activeKanji.length - 8} more</span>
                        )}
                      </div>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* Question 1: Why is this pattern here? */}
                    <div className="rounded-xl bg-white dark:bg-[#141416] p-4 border border-black/10 dark:border-white/15 space-y-2 shadow-2xs">
                      <div className="flex items-center gap-1.5 text-xs font-black text-[#111111] dark:text-white">
                        <span className="text-base">❓</span>
                        <span>Why is this pattern here?</span>
                      </div>
                      <p className="text-xs sm:text-sm text-[#111111] dark:text-slate-200 leading-relaxed font-medium">
                        {grammarPillars.whyIsItThere}
                      </p>
                    </div>

                    {/* Question 2: Where should we use it? */}
                    <div className="rounded-xl bg-white dark:bg-[#141416] p-4 border border-black/10 dark:border-white/15 space-y-2 shadow-2xs">
                      <div className="flex items-center gap-1.5 text-xs font-black text-[#3d3a44] dark:text-slate-200">
                        <span className="text-base">📍</span>
                        <span>Where should we use it?</span>
                      </div>
                      <p className="text-xs sm:text-sm text-[#111111] dark:text-slate-200 leading-relaxed font-medium">
                        {grammarPillars.whereToUse}
                      </p>
                    </div>

                    {/* Question 3: What is its purpose? */}
                    <div className="rounded-xl bg-white dark:bg-[#141416] p-4 border border-black/10 dark:border-white/15 space-y-2 shadow-2xs">
                      <div className="flex items-center gap-1.5 text-xs font-black text-[#3d3a44] dark:text-slate-200">
                        <span className="text-base">🎯</span>
                        <span>What is its purpose?</span>
                      </div>
                      <p className="text-xs sm:text-sm text-[#111111] dark:text-slate-200 leading-relaxed font-medium">
                        {grammarPillars.whatIsPurpose}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })()}

            {/* When to Use This Pattern */}
            {activeGrammar.whenToUse && activeGrammar.whenToUse.length > 0 && (
              <div className="rounded-2xl border border-black/10 dark:border-white/15 bg-[#f7f4f7] dark:bg-white/10 p-5 space-y-3">
                <div className="flex items-center space-x-2 text-[#3d3a44] dark:text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-[#3d3a44] dark:text-slate-200" />
                  <span className="text-xs font-black uppercase tracking-wider">
                    🎯 When to Use This Pattern
                  </span>
                </div>
                <div className="grid grid-cols-1 gap-2">
                  {activeGrammar.whenToUse.map((useCase, uIdx) => (
                    <div key={uIdx} className="flex items-start space-x-2.5 text-xs sm:text-sm text-[#111111] dark:text-slate-200 font-medium leading-relaxed bg-white/80 dark:bg-[#141416] p-3 rounded-xl border border-black/10 dark:border-white/15 shadow-2xs">
                      <span className="text-[#3d3a44] dark:text-slate-200 font-black shrink-0 mt-0.5">✦</span>
                      <span>{renderInteractiveJapanese(useCase)}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 2. The Big Idea & The Fun Mental Picture */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {activeGrammar.linguisticOrigin && (
                <div className="p-4 sm:p-5 rounded-2xl bg-[#f7f4f7] dark:bg-white/10 border border-black/10 dark:border-white/15 space-y-2.5">
                  <h3 className="text-xs font-black uppercase tracking-wider text-[#111111] dark:text-white flex items-center space-x-2">
                    <Sparkles className="w-4 h-4" />
                    <span>🌟 The big idea</span>
                  </h3>
                  <p className="text-xs sm:text-sm text-[#111111] dark:text-slate-200 leading-relaxed font-medium">
                    {activeGrammar.linguisticOrigin}
                  </p>
                </div>
              )}

              {activeGrammar.nativeMentalModel && (
                <div className="p-4 sm:p-5 rounded-2xl bg-[#f7f4f7] dark:bg-white/10 border border-black/10 dark:border-white/15 space-y-2.5">
                  <h3 className="text-xs font-black uppercase tracking-wider text-[#3d3a44] dark:text-slate-200 flex items-center space-x-2">
                    <Compass className="w-4 h-4" />
                    <span>💡 A picture to help you remember</span>
                  </h3>
                  <p className="text-xs sm:text-sm text-[#111111] dark:text-slate-200 leading-relaxed font-medium">
                    {activeGrammar.nativeMentalModel}
                  </p>
                </div>
              )}
            </div>

              </>
            )}

            {lessonTab === 'rules' && (
              <>
            {/* 3. Operational Mechanics & Strict Connection Rules */}
            <div className="rounded-2xl border border-black/10 dark:border-white/15 bg-[#f7f4f7] dark:bg-white/10 p-5 space-y-3">
              <div className="flex items-center space-x-2 text-[#3d3a44] dark:text-slate-200">
                <Layers className="w-4 h-4 text-[#3d3a44] dark:text-slate-200" />
                <span className="text-[10px] font-extrabold uppercase tracking-wider">
                  🧩 How to use it
                </span>
              </div>
              
              {activeGrammar.structuralMechanics ? (
                <div className="text-xs sm:text-sm text-[#111111] dark:text-slate-200 leading-relaxed whitespace-pre-line font-medium">
                  {activeGrammar.structuralMechanics}
                </div>
              ) : (
                <div className="space-y-1.5">
                  {activeGrammar.formationRules.map((rule, rIdx) => (
                    <div key={rIdx} translate="no" className="notranslate font-jp text-sm sm:text-base font-bold text-[#111111] dark:text-slate-200">
                      • {renderInteractiveJapanese(rule)}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* 4. Critical Usage Warnings & Register Traps */}
            {activeGrammar.usageWarnings && (
              <div className="p-4 rounded-2xl bg-[#f7f4f7] dark:bg-white/10 border border-black/10 dark:border-white/15 dark:border-white/15 flex items-start space-x-3">
                <AlertTriangle className="w-4 h-4 sm:w-5 sm:h-5 text-[#111111] dark:text-white shrink-0 mt-0.5" />
                <div className="text-xs text-[#111111] dark:text-slate-200 leading-relaxed">
                  <strong className="text-[#111111] dark:text-white uppercase tracking-wider block mb-0.5">
                    ⚠️ Oops! Watch Out for This:
                  </strong>
                  {activeGrammar.usageWarnings}
                </div>
              </div>
            )}

            {/* 5. Deep Concept Explanation & Nuance Core */}
            <div className="space-y-2">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#111111] dark:text-slate-200">
                    📖 What it means
              </h3>
              <div className="rounded-2xl border border-black/10 dark:border-white/15 bg-[#f7f4f7] dark:bg-[#1a1a1d] p-5 text-xs sm:text-sm leading-relaxed text-[#111111] dark:text-slate-200 font-normal">
                {activeGrammar.explanation}
              </div>
            </div>

            {/* 6. Pattern Counterpart Comparison */}
            {activeGrammar.comparisonWith && (
              <div className="rounded-2xl border border-black/10 dark:border-white/15 bg-[#f7f4f7] dark:bg-white/10 p-5 space-y-3">
                <div className="flex items-center space-x-2 text-[#3d3a44] dark:text-slate-200">
                  <Scale className="h-4 w-4" />
                  <h3 className="text-xs font-black uppercase tracking-wider">
                    CRITICAL PATTERN COMPARISON: {activeGrammar.title} vs {activeGrammar.comparisonWith.counterpartTitle}
                  </h3>
                </div>
                <div className="p-3.5 rounded-xl bg-white dark:bg-[#141416] border border-black/10 dark:border-white/15 text-xs space-y-2">
                  <p className="text-[#111111] dark:text-white font-medium">
                    {activeGrammar.comparisonWith.keyDifference}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 border-t border-black/5 dark:border-white/15 text-[11px]">
                    <div className="text-[#111111] dark:text-white">
                      <strong>This Pattern:</strong> {activeGrammar.comparisonWith.exampleA}
                    </div>
                    <div className="text-[#3d3a44] dark:text-slate-200">
                      <strong>Counterpart:</strong> {activeGrammar.comparisonWith.exampleB}
                    </div>
                  </div>
                </div>
              </div>
            )}

              </>
            )}

            {lessonTab === 'examples' && (
              <>
            {/* 7. The Comprehensive Native Audio Context Examples */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <span className="flex h-2 w-2 rounded-full bg-[#E8633A] text-white" />
                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#111111] dark:text-slate-200">
                    💬 AUTHENTIC JAPANESE EXAMPLE SENTENCES
                  </h3>
                </div>
                <span className="text-xs font-bold text-[#111111]">
                  {activeGrammar.exampleSentences.length} Audios Ready
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {activeGrammar.exampleSentences.map((ex, idx) => (
                  <div
                    key={idx}
                    className="group rounded-2xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#1a1a1d] p-4 hover:border-[#111111] dark:hover:border-white dark:hover:border-[#111111]/50 dark:hover:border-white/50 transition-all shadow-xs flex flex-col justify-between"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="space-y-1">
                        <div className="flex items-center space-x-1.5">
                          <span className="rounded bg-[#f7f4f7] dark:bg-white/10 px-1.5 py-0.5 text-[10px] font-black text-[#111111]">
                            #{idx + 1}
                          </span>
                        </div>
                        <div translate="no" className="notranslate font-jp text-sm sm:text-base font-bold text-[#111111] dark:text-white leading-relaxed">
                          {renderInteractiveJapanese(ex.japanese)}
                        </div>
                        {showRomaji && (
                          <div className="text-xs font-medium text-[#3d3a44] dark:text-slate-200">
                            {ex.romaji}
                          </div>
                        )}
                        <div className="text-xs text-[#111111] dark:text-slate-200 font-normal pt-1">
                          {ex.english}
                        </div>
                        {ex.literalBreakdown && (
                          <div className="text-[10px] font-mono text-[#6a6670] dark:text-slate-200 pt-0.5">
                            Breakdown: {ex.literalBreakdown}
                          </div>
                        )}
                      </div>

                      <button
                        onClick={() => playJapaneseAudio(ex.japanese)}
                        className="p-2 rounded-xl text-[#6a6670] hover:text-[#111111] dark:hover:text-white dark:hover:text-[#111111] dark:text-white hover:bg-[#f4f1f6] dark:hover:bg-white/10 dark:hover:bg-[#111111] dark:hover:bg-white/10 transition-colors shrink-0"
                        title="Pronounce example sentence"
                      >
                        <Volume2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 8. Common Pitfalls & Traps */}
            {activeGrammar.commonMistakes && activeGrammar.commonMistakes.length > 0 && (
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <AlertTriangle className="h-4 w-4 text-[#6a6670]" />
                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#111111] dark:text-slate-200">
                    ❌ COMMON LEARNER OOPSIES &amp; FIXES
                  </h3>
                </div>

                <div className="space-y-2.5">
                  {activeGrammar.commonMistakes.map((p, idx) => (
                    <div
                      key={idx}
                      className="rounded-2xl border border-black/10 dark:border-white/15 bg-[#f7f4f7] dark:bg-white/10 p-4 space-y-1 text-xs"
                    >
                      <div className="flex items-center space-x-2 text-[#111111] dark:text-white font-bold">
                        <span>❌ Oops:</span>
                        <span translate="no" className="notranslate font-jp">{renderInteractiveJapanese(p.incorrect)}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-[#3d3a44] dark:text-slate-200 font-bold">
                        <span>✔️ Fix:</span>
                        <span translate="no" className="notranslate font-jp">{renderInteractiveJapanese(p.correct)}</span>
                      </div>
                      <p className="text-[#111111] dark:text-slate-200 font-normal pt-1">
                        {p.explanation}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 9. JLPT Star Question (★) Interactive Drill */}
            <div className="rounded-2xl border border-black/10 dark:border-white/15 dark:border-black/10 dark:border-white/15 bg-gradient-to-br from-white via-rose-50/20 to-white dark:from-slate-950 dark:via-rose-950/20 dark:to-slate-900 p-5 sm:p-6 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Star className="h-4 w-4 text-[#6a6670] fill-amber-500" />
                  <h3 className="text-xs font-black uppercase tracking-wider text-[#111111] dark:text-white">
                    🎯 JLPT STAR QUESTION (★) INTERACTIVE DRILL
                  </h3>
                </div>
                <button
                  onClick={resetDrill}
                  className="flex items-center space-x-1 text-xs text-[#111111] hover:text-[#111111] dark:hover:text-white"
                >
                  <RotateCcw className="h-3 w-3" />
                  <span>Reset Slots</span>
                </button>
              </div>

              <p className="text-xs text-[#111111] dark:text-slate-200">
                Target English: <strong className="text-[#111111] dark:text-white font-bold">{activeGrammar.starQuestionPractice.promptEnglish}</strong>
              </p>

              {/* Slot Target Visualizer */}
              <div className="flex flex-wrap items-center gap-2 rounded-xl bg-[#f7f4f7] dark:bg-[#141416] p-3 sm:p-4 text-sm font-jp font-bold">
                <span>{activeGrammar.starQuestionPractice.targetSentence.includes('___') ? activeGrammar.starQuestionPractice.targetSentence.split('___')[0] : ''}</span>
                
                {/* 4 Puzzle Slots */}
                <div className="inline-flex items-center gap-1.5 flex-wrap">
                  {[0, 1, 2, 3].map((slotIdx) => {
                    const filledPartIdx = currentSlots[slotIdx];
                    const isStar = slotIdx === activeGrammar.starQuestionPractice.starPosition;
                    return (
                      <div
                        key={slotIdx}
                        className={`min-w-[54px] sm:min-w-[70px] h-9 px-2 rounded-lg border-2 flex items-center justify-center text-xs font-bold transition-all ${
                          filledPartIdx !== undefined
                            ? 'bg-[#E8633A] text-white dark:bg-white dark:text-[#111111] border-[#E8633A] shadow-xs'
                            : isStar
                            ? 'border-black/10 bg-[#f7f4f7] dark:bg-white/10 text-[#3d3a44] dark:text-slate-200 border-dashed'
                            : 'border-black/10 dark:border-white/15 bg-white dark:bg-[#141416] text-[#6a6670] border-dashed'
                        }`}
                      >
                        {filledPartIdx !== undefined ? (
                          activeGrammar.starQuestionPractice.parts[filledPartIdx]
                        ) : isStar ? (
                          <Star className="h-4 w-4 fill-amber-400 text-[#6a6670]" />
                        ) : (
                          slotIdx + 1
                        )}
                      </div>
                    );
                  })}
                </div>

                <span>{activeGrammar.starQuestionPractice.targetSentence.includes('___') ? activeGrammar.starQuestionPractice.targetSentence.split('___')[1] : ''}</span>
              </div>

              {/* Available Parts Palette */}
              <div className="flex flex-wrap gap-2 pt-1">
                {activeGrammar.starQuestionPractice.parts.map((part, idx) => {
                  const isUsed = currentSlots.includes(idx);
                  return (
                    <button
                      key={idx}
                      onClick={() => handleAddPartToSlot(idx)}
                      disabled={isUsed}
                      className={`px-3.5 py-2 rounded-xl text-xs font-jp font-bold border transition-all ${
                        isUsed
                          ? 'opacity-30 border-black/10 dark:border-white/15 bg-[#f7f4f7] dark:bg-[#141416] cursor-not-allowed'
                          : 'bg-white dark:bg-[#141416] border-black/10 dark:border-white/15 text-[#111111] dark:text-indigo-50 hover:border-[#111111] dark:hover:border-white hover:scale-105 shadow-xs'
                      }`}
                    >
                      {idx + 1}. {part}
                    </button>
                  );
                })}
              </div>

              {/* Success / Failure Banner */}
              {drillSuccess !== null && (
                <div
                  className={`flex items-center space-x-2 rounded-xl p-3 text-xs font-bold ${
                    drillSuccess
                      ? 'bg-[#f7f4f7] dark:bg-white/10 text-[#3d3a44] dark:text-slate-200 border border-black/10 dark:border-white/15'
                      : 'bg-[#f7f4f7] dark:bg-black/5 dark:bg-white/10 text-[#3d3a44] dark:text-slate-200 border border-black/15 dark:border-white/20 dark:border-black/10 dark:border-white/15'
                  }`}
                >
                  {drillSuccess ? (
                    <>
                      <CheckCircle2 className="h-4 w-4 text-[#6a6670] shrink-0" />
                      <span>正解！ Correct! You mastered the star structure!</span>
                    </>
                  ) : (
                    <>
                      <XCircle className="h-4 w-4 text-[#111111] dark:text-white shrink-0" />
                      <span>Try again. Think carefully about particle and predicate attachments.</span>
                    </>
                  )}
                </div>
              )}
            </div>

              </>
            )}

            {/* Bottom Actions Bar */}
            <div className="pt-4 border-t border-black/10 dark:border-white/15 flex flex-col sm:flex-row items-center justify-between gap-3">
              <button
                onClick={handleBackToCatalog}
                className="flex items-center space-x-2 px-5 py-2.5 rounded-xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#141416] text-xs font-bold text-[#111111] dark:text-slate-200 hover:bg-[#efeaf0] dark:hover:bg-white/10 dark:hover:bg-slate-750 transition-colors shadow-xs w-full sm:w-auto justify-center"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Back to Lessons Catalog</span>
              </button>

              <div className="flex items-center space-x-2 w-full sm:w-auto justify-end">
                {prevLesson && (
                  <button
                    onClick={() => handleSelectGrammar(prevLesson)}
                    className="flex-1 sm:flex-none flex items-center justify-center space-x-1.5 px-4 py-2.5 rounded-xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#141416] text-xs font-bold text-[#111111] dark:text-slate-200 hover:bg-[#efeaf0] dark:hover:bg-white/10 transition-colors"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    <span>Previous</span>
                  </button>
                )}

                {nextLesson && (
                  <button
                    onClick={() => handleSelectGrammar(nextLesson)}
                    className="flex-1 sm:flex-none flex items-center justify-center space-x-1.5 px-4 py-2.5 rounded-xl bg-[#E8633A] text-white text-xs font-bold shadow-md shadow-xs hover:scale-[1.02] transition-all"
                  >
                    <span>Next Lesson</span>
                    <ChevronRight className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>

          </div>

        </div>
      )}

      {/* ========================================================================= */}
      {/* SCENARIO B: LESSONS CATALOG (BROWSE ALL 434 MASTER LESSONS IN CLEAN GRID)   */}
      {/* ========================================================================= */}
      {viewMode === 'catalog' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          
          {/* Top Banner & Curriculum Header */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2.5 sm:gap-4 rounded-2xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#141416] p-3.5 sm:p-5 shadow-xs transition-colors">
            <div className="hidden lg:block">
              <div className="flex items-center space-x-2">
                <span className="rounded-full bg-[#f4f1f6] dark:bg-white/10 px-2.5 py-0.5 text-xs font-bold text-[#111111] dark:text-white border border-[#E8633A]/25">
                    Learn step by step
                </span>
                <span className="text-xs text-[#111111] dark:text-slate-200">Small lessons for every level</span>
              </div>
              <h2 className="text-xl font-black text-[#111111] dark:text-white tracking-tight mt-1.5">
                Learn Japanese rules ({grammarCatalog.length} lessons)
              </h2>
              <p className="text-xs text-[#111111] dark:text-slate-200 max-w-3xl mt-0.5">
                Pick a lesson. See a simple rule, hear Japanese, and try it yourself.
              </p>
            </div>

            {/* Action Controls & Live Search */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 w-full md:w-auto">
              <div className="relative w-full sm:w-64">
                <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#111111] dark:text-slate-200" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Find a grammar lesson..."
                  className="w-full rounded-xl border border-black/10 dark:border-white/15 bg-[#f7f4f7] dark:bg-[#1a1a1d] pl-10 pr-4 py-2 text-xs text-[#111111] dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:border-[#111111] dark:border-white focus:outline-none focus:ring-1 focus:ring-[#111111] dark:focus:ring-white transition-colors"
                />
              </div>

              <button
                onClick={() => setShowChecklistModal(true)}
                className="flex items-center justify-center space-x-1.5 px-3.5 py-2 rounded-xl border border-black/10 dark:border-white/15 bg-[#f7f4f7] dark:bg-white/10 text-[#3d3a44] dark:text-slate-200 hover:bg-[#efeaf0] dark:hover:bg-white/10 dark:hover:bg-[#111111] dark:hover:bg-white/25 transition-all text-xs font-bold shrink-0 shadow-xs"
              >
                <ListChecks className="h-4 w-4 text-[#111111] dark:text-white" />
                <span>50-Section Checklist</span>
              </button>
            </div>
          </div>

          {/* Stage Selector Tabs (Stage 0 to Stage 5) */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
            {STAGES.map((stg) => {
              const isActive = selectedStage === stg.id && selectedSection === 'ALL';
              return (
                <button
                  key={stg.id}
                  onClick={() => {
                    setSelectedStage(stg.id);
                    setSelectedSection('ALL');
                  }}
                  className={`flex flex-col items-start px-3.5 py-2 rounded-xl text-left border transition-all shrink-0 ${
                    isActive
                      ? 'border-[#6d5dfc] lg:border-[#111111]/40 dark:border-white/40 dark:border-[#111111] dark:border-white bg-[#f7f4f7] dark:bg-white/10 text-[#111111] dark:text-white shadow-xs dark:shadow-md dark:shadow-xs ring-1 ring-black/10 dark:ring-white/20 dark:ring-black/10 dark:ring-white/20'
                      : 'border-black/10 dark:border-white/15 bg-white dark:bg-[#1a1a1d] text-[#111111] dark:text-slate-200 hover:text-[#111111] dark:hover:text-white hover:border-black/10 dark:hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center space-x-1.5">
                    <span className={`text-xs font-bold ${isActive ? 'text-[#111111] dark:text-white' : 'text-[#111111] dark:text-slate-200'}`}>
                      {stg.label}
                    </span>
                    {stg.sub && (
                      <span className="text-[10px] font-black text-[#111111] dark:text-slate-200 uppercase">
                        ({stg.sub})
                      </span>
                    )}
                  </div>
                  <span className="text-[10px] text-[#111111] font-medium">
                    {stg.desc}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Section Filter Notice (If filter active) */}
          {selectedSection !== 'ALL' && (
            <div className="flex items-center justify-between bg-[#f7f4f7] dark:bg-white/10 border border-black/10 dark:border-white/15 rounded-xl px-4 py-2 text-xs text-[#3d3a44] dark:text-slate-200">
              <div className="flex items-center space-x-2">
                <span className="font-bold">Filtering by Section {selectedSection}:</span>
                <span>{grammarCatalog.find(g => g.sectionNumber === selectedSection)?.sectionName}</span>
              </div>
              <button
                onClick={() => setSelectedSection('ALL')}
                className="text-[11px] underline hover:text-[#111111] dark:hover:text-white font-medium"
              >
                Clear section filter
              </button>
            </div>
          )}

          {/* Category Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
            <span className="text-[11px] font-bold text-[#111111] uppercase mr-1 flex items-center gap-1 shrink-0">
              <Layers className="h-3 w-3" /> Topic:
            </span>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-all shrink-0 border ${
                  selectedCategory === cat
                    ? 'bg-[#f7f4f7] dark:bg-white/10 text-[#3d3a44] dark:text-slate-200 border-black/10 dark:border-white/15 font-bold'
                    : 'bg-white dark:bg-[#141416] text-[#111111] dark:text-slate-200 border-black/10 dark:border-white/15 hover:border-black/10 dark:hover:border-slate-700 hover:text-[#111111] dark:hover:text-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Lessons Count Info */}
          <div className="flex items-center justify-between px-1 text-xs text-[#111111] font-medium">
            <span>Showing <strong className="text-[#111111] dark:text-white font-bold">{filteredGrammar.length}</strong> lessons</span>
            <span>Click any card to open the complete lesson</span>
          </div>

          {/* Lessons Master Grid (Full Width, No Cramped Scrolling) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {filteredGrammar.length === 0 ? (
              <div className="col-span-full text-center py-16 rounded-2xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#141416]/40 text-[#111111] text-xs">
                No grammar lessons found matching your filters.
              </div>
            ) : (
              filteredGrammar.slice(0, displayLimit).map((item) => (
                <div
                  key={`${item.id}-${item.sectionNumber ?? ''}`}
                  onClick={() => handleSelectGrammar(item)}
                  className="group relative flex flex-col justify-between rounded-2xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#141416] p-4 hover:border-[#111111] dark:hover:border-white dark:hover:border-[#111111]/50 dark:hover:border-white/50 hover:shadow-md dark:hover:shadow-xs transition-all cursor-pointer"
                >
                  <div>
                    {/* Badges */}
                    <div className="flex items-center justify-between mb-2 flex-wrap gap-1">
                      <div className="flex items-center space-x-1.5">
                        <span className="text-[10px] font-black rounded bg-[#f4f1f6] dark:bg-white/10 text-[#111111] dark:text-white border border-black/15 dark:border-white/20 dark:border-black/10 dark:border-white/15 px-1.5 py-0.5">
                          {item.stageName.split(' ')[0]}
                        </span>
                        <span className="text-[10px] font-bold text-[#111111] dark:text-slate-200 uppercase tracking-tight">
                          {item.jlpt}
                        </span>
                        {item.sectionNumber && (
                          <span className="text-[10px] font-semibold text-[#111111] dark:text-slate-200">
                            Sec {item.sectionNumber}
                          </span>
                        )}
                      </div>
                      <span className="text-[11px] font-mono font-bold text-[#3d3a44] dark:text-slate-200">
                        {item.structure}
                      </span>
                    </div>

                    {/* Title */}
                    <h4 className="text-sm font-bold text-[#111111] dark:text-white tracking-tight group-hover:text-[#111111] dark:hover:text-white dark:group-hover:text-[#111111] dark:text-white transition-colors">
                      {item.title}
                    </h4>

                    {/* Meaning */}
                    <p className="text-xs text-[#111111] dark:text-slate-200 line-clamp-2 mt-1.5 leading-relaxed font-normal">
                      {item.meaning}
                    </p>
                  </div>

                  {/* Card Bottom: Duration & Open CTA */}
                  <div className="pt-3 mt-3 border-t border-black/5 dark:border-white/15 flex items-center justify-between text-[11px]">
                    <span className="text-[#111111] dark:text-slate-200 flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {item.lessonDuration}
                    </span>
                    <span className="font-bold text-[#111111] dark:text-white group-hover:translate-x-1 transition-transform flex items-center gap-1">
                      <span>Open Lesson</span>
                      <ArrowRight className="h-3 w-3" />
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Load More Button for Grammar Lessons */}
          {displayLimit < filteredGrammar.length && (
            <div className="pt-4 text-center">
              <button
                onClick={() => setDisplayLimit((prev) => prev + 36)}
                className="px-6 py-2.5 rounded-xl border border-black/10 dark:border-white/15 bg-[#f7f4f7] dark:bg-[#141416] hover:bg-[#efeaf0] dark:hover:bg-white/10 dark:hover:bg-slate-750 text-xs font-bold text-[#111111] dark:text-slate-200 transition-all inline-flex items-center gap-2 shadow-xs"
              >
                <span>Load More Lessons</span>
                <span className="text-[11px] font-normal opacity-70">
                  ({displayLimit} of {filteredGrammar.length} shown)
                </span>
              </button>
            </div>
          )}

        </div>
      )}

      {/* ========================================================================= */}
      {/* 50-SECTION MASTER CHECKLIST TAXONOMY MODAL                                */}
      {/* ========================================================================= */}
      {showChecklistModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/70 animate-in fade-in duration-200">
          <div className="relative w-full max-w-4xl max-h-[90vh] rounded-3xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#141416] shadow-2xl flex flex-col overflow-hidden transition-colors">
            
            {/* Modal Header */}
            <div className="flex items-center justify-between p-5 border-b border-black/10 dark:border-white/15">
              <div className="flex items-center space-x-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E8633A] text-white dark:bg-white dark:text-[#111111] shadow-xs font-black">
                  <ListChecks className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-black text-[#111111] dark:text-white tracking-tight">
                    My grammar checklist
                  </h3>
                  <p className="text-xs text-[#111111] dark:text-slate-200">
                    Little lessons to help you learn
                  </p>
                </div>
              </div>

              <button
                onClick={() => setShowChecklistModal(false)}
                className="p-2 rounded-xl text-[#6a6670] hover:text-[#111111] dark:hover:text-white hover:bg-[#efeaf0] dark:hover:bg-white/10 dark:hover:bg-[#222226] transition-colors"
              >
                <XCircle className="h-5 w-5" />
              </button>
            </div>

            {/* Modal Scrollable Content */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {taxonomy.map((part) => {
                const isExpanded = expandedChecklistParts.includes(part.partNumber);
                return (
                  <div key={part.partNumber} className="border border-black/10 dark:border-white/15 rounded-xl overflow-hidden bg-[#f7f4f7] dark:bg-[#1a1a1d]">
                    <button
                      onClick={() => toggleChecklistPart(part.partNumber)}
                      className="w-full flex items-center justify-between p-3.5 text-left bg-white dark:bg-[#141416] hover:bg-[#efeaf0] dark:hover:bg-white/10 dark:hover:bg-slate-900 transition-colors border-b border-black/10 dark:border-white/15/60"
                    >
                      <div className="flex items-center space-x-2">
                        <span className="px-2 py-0.5 rounded bg-[#f4f1f6] dark:bg-white/10 text-[#111111] dark:text-white font-black text-xs border border-black/15 dark:border-white/20 dark:border-black/10 dark:border-white/15">
                          Part {part.partNumber}
                        </span>
                        <span className="text-sm font-bold text-[#111111] dark:text-white">
                          {part.partTitle}
                        </span>
                      </div>
                      <div className="flex items-center space-x-2 text-[#111111] dark:text-slate-200">
                        <span className="text-xs font-semibold">{part.sections.length} Sections</span>
                        {isExpanded ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                      </div>
                    </button>

                    {isExpanded && (
                      <div className="p-4 space-y-3 divide-y divide-slate-200 dark:divide-slate-800/60">
                        {part.sections.map((sec) => (
                          <div key={sec.sectionNumber} className="pt-3 first:pt-0 space-y-2">
                            <div className="flex items-center justify-between flex-wrap gap-2">
                              <div className="flex items-center space-x-2">
                                <span className="font-extrabold text-sm text-[#3d3a44] dark:text-slate-200">
                                  {sec.sectionTitle}
                                </span>
                                <span className="text-[10px] rounded bg-[#f7f4f7] dark:bg-white/10 text-[#111111] dark:text-slate-200 px-1.5 py-0.5 font-semibold">
                                  {sec.jlptRange}
                                </span>
                              </div>

                              <button
                                onClick={() => jumpToSectionFromChecklist(sec.sectionNumber)}
                                className="flex items-center space-x-1 text-xs font-bold text-[#111111] dark:text-white hover:text-[#111111] dark:hover:text-white dark:hover:text-[#55505c] dark:text-slate-300 bg-[#f7f4f7] dark:bg-white/10 hover:bg-[#efeaf0] dark:hover:bg-white/10 dark:hover:bg-black/10 dark:hover:bg-white/15 px-2.5 py-1 rounded-lg border border-black/15 dark:border-white/20 dark:border-black/10 dark:border-white/15 transition-all shadow-xs"
                              >
                                <span>Study Lessons in Section {sec.sectionNumber}</span>
                                <ArrowRight className="h-3.5 w-3.5" />
                              </button>
                            </div>

                            {/* Checklist items pills */}
                            <div className="flex flex-wrap gap-1.5 pt-1">
                              {sec.items.map((it, idx) => (
                                <button
                                  key={idx}
                                  type="button"
                                  onClick={() => {
                                    setShowChecklistModal(false);
                                    const cleanTerm = it.replace(/^[・\s\-]+/, '').trim();
                                    const match = grammarCatalog.find(g => 
                                      g.title.includes(cleanTerm) || 
                                      g.structure.includes(cleanTerm) || 
                                      cleanTerm.includes(g.title) ||
                                      (cleanTerm.includes('(') && g.title.includes(cleanTerm.split('(')[0].trim()))
                                    );
                                    if (match) {
                                      handleSelectGrammar(match);
                                    } else {
                                      setSelectedStage('ALL');
                                      setSelectedSection(sec.sectionNumber);
                                      setSearchQuery(cleanTerm);
                                      setViewMode('catalog');
                                    }
                                  }}
                                  className="text-[11px] rounded bg-white dark:bg-[#141416] border border-black/10 dark:border-white/15 text-[#111111] dark:text-slate-200 px-2 py-0.5 flex items-center space-x-1 shadow-xs hover:border-[#111111] dark:hover:border-white hover:text-[#111111] dark:hover:text-white dark:hover:text-[#111111] dark:text-white transition-all cursor-pointer group active:scale-95"
                                  title={`Click to jump to lesson: ${it}`}
                                >
                                  <Check className="h-3 w-3 text-[#3d3a44] dark:text-slate-200 shrink-0 group-hover:scale-110" />
                                  <span>{it}</span>
                                </button>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Modal Footer */}
            <div className="p-4 border-t border-black/10 dark:border-white/15 bg-[#f7f4f7] dark:bg-[#1a1a1d] flex items-center justify-between text-xs text-[#111111] dark:text-slate-200">
              <span>All 50 sections are actively integrated with interactive JLPT star exercises &amp; audio.</span>
              <button
                onClick={() => setShowChecklistModal(false)}
                className="px-4 py-2 rounded-xl bg-[#E8633A] text-white hover:bg-slate-800 dark:hover:bg-[#2a2a2e] font-bold text-xs transition-colors"
              >
                Close
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
