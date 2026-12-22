'use client';

import React, { useState, useMemo, useEffect } from 'react';
import { useAppStore } from '@/shared/lib/store';
import { ParticleEntry } from '@/types';
import { MASTER_PARTICLE_DATABASE, PARTICLE_CATEGORIES } from '@/lib/data/particles';
import { playJapaneseAudio } from '@/shared/lib/sound';
import { 
  Search, 
  ArrowLeft, 
  ChevronLeft, 
  ChevronRight, 
  Volume2, 
  Sparkles, 
  Layers, 
  ArrowRight, 
  Info, 
  BookOpen,
  RotateCcw,
  ChevronDown,
  ChevronUp,
  AlertTriangle,
  Scale,
  Compass,
  ScrollText,
  Lightbulb
} from 'lucide-react';
import { getKidFriendlyParticlePillars } from '@/shared/lib/learning-pillars';

const getJapaneseLabel = (particle: string) => particle.replace(/\s+\([^)]*\)$/, '');
const getReadableRomaji = (romaji: string) => romaji.replaceAll('_', ' ');

const extractKanji = (text: string): string[] => {
  const matches = text.match(/[\u4e00-\u9faf\u3400-\u4dbf]/g) || [];
  return Array.from(new Set(matches));
};

export default function ParticleMaster() {
  const { 
    selectedLevel, 
    setSelectedLevel, 
    showRomaji, 
    recordActivity,
    setSelectedKanjiForModal
  } = useAppStore();

  const renderClickableKanjiText = (text: string) => {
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

  const [searchQuery, setSearchQuery] = useState('');
  const deferredSearch = React.useDeferredValue(searchQuery);
  const [selectedChapter, setSelectedChapter] = useState<'ALL' | string>('ALL');
  const [collapsedChapters, setCollapsedChapters] = useState<Record<string, boolean>>({});

  // Dedicated Separate Page View State
  const [viewMode, setViewMode] = useState<'catalog' | 'detail'>('catalog');
  const [activeParticleId, setActiveParticleId] = useState<string>(MASTER_PARTICLE_DATABASE[0]?.id || '');
  const [showAllExamples, setShowAllExamples] = useState(false);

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

  // Base filtered particles by JLPT level and search
  const baseFilteredParticles = useMemo(() => {
    return MASTER_PARTICLE_DATABASE.filter((item) => {
      if (selectedLevel !== 'ALL' && item.jlpt !== selectedLevel) {
        return false;
      }
      if (!deferredSearch.trim()) return true;
      const q = deferredSearch.toLowerCase().trim();
      return (
        item.particle.toLowerCase().includes(q) ||
        item.romaji.toLowerCase().includes(q) ||
        item.primaryFunction.toLowerCase().includes(q) ||
        item.detailedExplanation.toLowerCase().includes(q) ||
        (item.globalNumberStr && item.globalNumberStr.toLowerCase().includes(q)) ||
        (item.categoryNumberStr && item.categoryNumberStr.toLowerCase().includes(q))
      );
    });
  }, [selectedLevel, deferredSearch]);

  // Group particles by chapter for live counts
  const groupedCategories = useMemo(() => {
    const map = new Map<string, ParticleEntry[]>();
    for (const cat of PARTICLE_CATEGORIES) {
      map.set(cat.id, []);
    }
    for (const item of baseFilteredParticles) {
      const cid = item.categoryId || 'pcat_01_case';
      if (!map.has(cid)) {
        map.set(cid, []);
      }
      map.get(cid)!.push(item);
    }
    return map;
  }, [baseFilteredParticles]);

  // Filtered particles respecting selectedChapter
  const filteredParticles = useMemo(() => {
    if (selectedChapter === 'ALL') return baseFilteredParticles;
    return baseFilteredParticles.filter(p => p.categoryId === selectedChapter);
  }, [baseFilteredParticles, selectedChapter]);

  const activeParticle = useMemo(() => {
    return MASTER_PARTICLE_DATABASE.find(p => p.id === activeParticleId) || MASTER_PARTICLE_DATABASE[0];
  }, [activeParticleId]);

  const currentIndex = useMemo(() => {
    return filteredParticles.findIndex(p => p.id === activeParticle?.id);
  }, [filteredParticles, activeParticle]);

  const nextParticle = currentIndex >= 0 ? filteredParticles[currentIndex + 1] : undefined;
  const activeParticleLabel = activeParticle ? getJapaneseLabel(activeParticle.particle) : '';

  const handleOpenDetail = (particle: ParticleEntry) => {
    setActiveParticleId(particle.id);
    setViewMode('detail');
    setShowAllExamples(false);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    recordActivity({
      tab: 'particles',
      itemTitle: `Particle: ${particle.globalNumberStr} ${particle.particle} (${particle.primaryFunction})`,
      itemId: particle.id,
      level: particle.jlpt
    });
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      handleOpenDetail(filteredParticles[currentIndex - 1]);
    }
  };

  const handleNext = () => {
    if (currentIndex < filteredParticles.length - 1) {
      handleOpenDetail(filteredParticles[currentIndex + 1]);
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
    for (const c of PARTICLE_CATEGORIES) {
      all[c.id] = true;
    }
    setCollapsedChapters(all);
  };

  return (
    <div className="space-y-6">

      {/* ========================================================================= */}
      {/* SCENARIO A: DEDICATED SEPARATE PARTICLE STUDY STUDIO PAGE                 */}
      {/* ========================================================================= */}
      {viewMode === 'detail' && activeParticle && (
        <div className="space-y-6 animate-in fade-in duration-200">
          
          {/* Top Sticky Header with Back Button */}
          <div className="sticky top-14 z-30 -mx-3 sm:-mx-6 px-3 sm:px-6 py-3 bg-white dark:bg-[#141416] backdrop-blur-md border-b border-black/10 dark:border-white/15 flex items-center justify-between gap-2 shadow-xs transition-colors">
            <button
              onClick={() => {
                setViewMode('catalog');
                if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="flex min-w-0 items-center gap-1.5 rounded-xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#141416] px-3 py-2 text-xs font-bold text-[#111111] dark:text-indigo-50 hover:bg-[#f4f1f6] dark:hover:bg-white/10 hover:text-[#111111] dark:hover:text-white dark:hover:bg-slate-750 dark:hover:text-[#111111] dark:text-white transition-all shadow-xs shrink-0 active:scale-95"
            >
              <ArrowLeft className="h-4 w-4" />
              <span className="hidden sm:inline">Back to Particles Catalog</span>
              <span className="sm:hidden">Back</span>
            </button>

            <div className="min-w-0 text-center text-[11px] text-[#111111] dark:text-slate-200">
              <span className="font-bold text-[#111111] dark:text-white">Lesson {currentIndex + 1}</span>
              <span> of {filteredParticles.length}</span>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                onClick={handlePrev}
                disabled={currentIndex <= 0}
                aria-label="Previous particle"
                className="rounded-lg border border-black/10 dark:border-white/15 bg-[#f7f4f7] dark:bg-white/10 px-2.5 py-2 text-xs font-semibold disabled:opacity-30 disabled:cursor-not-allowed hover:bg-[#efeaf0] dark:hover:bg-white/10 transition-colors"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                onClick={handleNext}
                disabled={currentIndex >= filteredParticles.length - 1}
                aria-label={nextParticle ? `Next particle: ${getJapaneseLabel(nextParticle.particle)}` : 'Next particle'}
                className="rounded-lg border border-black/10 dark:border-white/15 bg-[#f7f4f7] dark:bg-white/10 px-2.5 py-2 text-xs font-semibold disabled:opacity-30 disabled:cursor-not-allowed hover:bg-[#efeaf0] dark:hover:bg-white/10 transition-colors"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Dedicated Studio Canvas */}
          <div className="rounded-3xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#141416] p-4 sm:p-8 space-y-6 sm:space-y-8 shadow-sm dark:shadow-none transition-colors">
            
            {/* 1. Header Information */}
            <div className="flex flex-col gap-5 border-b border-black/5 dark:border-white/15 pb-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0 space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-md bg-[#E8633A] text-white px-2 py-0.5 text-xs font-black dark:text-[#111111]">
                    {activeParticle.globalNumberStr}
                  </span>
                  <span className="rounded-lg bg-[#E8633A] text-white px-3 py-1 text-xs font-black dark:text-[#111111] shadow-xs">
                    {activeParticle.jlpt}
                  </span>
                  <span className="rounded-lg bg-[#f4f1f6] dark:bg-white/10 dark:bg-white/10 px-2.5 py-1 text-xs font-bold text-[#3d3a44] dark:text-slate-200 border border-black/10">
                    Ch. {activeParticle.categoryNumberStr}: {activeParticle.categoryTitle}
                  </span>
                  <span className="rounded-lg bg-[#f7f4f7] dark:bg-white/10 text-[#3d3a44] dark:text-slate-200 border border-black/10 dark:border-white/15 px-2.5 py-1 text-[11px] font-bold">
                    {activeParticle.exampleSentences.length} examples
                  </span>
                </div>

                <div className="flex items-baseline space-x-4 flex-wrap gap-y-1">
                  <h1 translate="no" className="notranslate font-jp text-4xl sm:text-6xl font-black text-[#111111] dark:text-white tracking-tight">
                    {activeParticleLabel}
                  </h1>
                  {showRomaji && (
                    <span className="text-xl font-bold text-[#3d3a44] dark:text-slate-200 italic">
                      /{getReadableRomaji(activeParticle.romaji)}/
                    </span>
                  )}
                </div>

                <p className="text-base sm:text-lg font-bold leading-snug text-[#111111] dark:text-white">
                  {activeParticle.primaryFunction}
                </p>
              </div>

              <button
                onClick={() => playJapaneseAudio(activeParticle.particle.split(' ')[0])}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#E8633A] text-white px-5 py-3 text-xs font-bold dark:text-[#111111] shadow-md shadow-xs hover:scale-[1.02] transition-all sm:w-auto sm:self-center"
              >
                <Volume2 className="h-4 w-4" />
                  <span>Hear it</span>
              </button>
            </div>

            {/* 1.2 CHILD ANALOGY / PICTURE IT HERO CARD */}
            {activeParticle.childAnalogy && (
              <section className="rounded-2xl border-2 border-black/15 dark:border-white/20 dark:border-white/15 bg-gradient-to-r from-[#f7f4f7] dark:from-white/5 via-pink-50/40 to-white dark:from-[#190d18] dark:via-[#130b1b] dark:to-[#141416] p-5 sm:p-6 shadow-sm space-y-2.5">
                <div className="flex items-center space-x-2 text-[#3d3a44] dark:text-white">
                  <Sparkles className="w-5 h-5 text-[#111111] dark:text-white animate-pulse" />
                  <h2 className="text-xs font-black uppercase tracking-wider">
                    How to Picture It (Easy Metaphor for Everyone)
                  </h2>
                </div>
                <p className="text-sm sm:text-base leading-relaxed text-[#111111] dark:text-slate-200 font-bold">
                  {activeParticle.childAnalogy}
                </p>
              </section>
            )}

            {/* 1.5 THE 3 BIG QUESTIONS (三大の疑問) HERO BANNER */}
            {(() => {
              const particlePillars = getKidFriendlyParticlePillars(activeParticle);
              const activeKanji = extractKanji(
                activeParticleLabel + ' ' + 
                activeParticle.primaryFunction + ' ' + 
                activeParticle.detailedExplanation + ' ' + 
                (activeParticle.exampleSentences?.map(e => e.japanese).join(' ') || '')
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
                    {/* Question 1: Why is this particle here? */}
                    <div className="rounded-xl bg-white dark:bg-[#141416] p-4 border border-black/10 dark:border-white/15 space-y-2 shadow-2xs">
                      <div className="flex items-center gap-1.5 text-xs font-black text-[#111111] dark:text-white">
                        <span className="text-base">❓</span>
                        <span>Why is this particle here?</span>
                      </div>
                      <p className="text-xs sm:text-sm text-[#111111] dark:text-slate-200 leading-relaxed font-medium">
                        {particlePillars.whyIsItThere}
                      </p>
                    </div>

                    {/* Question 2: Where should we use it? */}
                    <div className="rounded-xl bg-white dark:bg-[#141416] p-4 border border-black/10 dark:border-white/15 space-y-2 shadow-2xs">
                      <div className="flex items-center gap-1.5 text-xs font-black text-[#3d3a44] dark:text-slate-200">
                        <span className="text-base">📍</span>
                        <span>Where should we use it?</span>
                      </div>
                      <p className="text-xs sm:text-sm text-[#111111] dark:text-slate-200 leading-relaxed font-medium">
                        {particlePillars.whereToUse}
                      </p>
                    </div>

                    {/* Question 3: What is its purpose? */}
                    <div className="rounded-xl bg-white dark:bg-[#141416] p-4 border border-black/10 dark:border-white/15 space-y-2 shadow-2xs">
                      <div className="flex items-center gap-1.5 text-xs font-black text-[#3d3a44] dark:text-slate-200">
                        <span className="text-base">🎯</span>
                        <span>What is its purpose?</span>
                      </div>
                      <p className="text-xs sm:text-sm text-[#111111] dark:text-slate-200 leading-relaxed font-medium">
                        {particlePillars.whatIsPurpose}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })()}

            {/* 2. The learner's first stop: what it means and how to use it */}
            {activeParticle.structuralMechanics && (
              <section className="rounded-2xl border border-black/10 dark:border-white/15 bg-[#f7f4f7] dark:bg-white/10 p-4 sm:p-5 space-y-2" aria-labelledby="particle-how-to-use">
                <div className="flex items-center space-x-2 text-[#3d3a44] dark:text-slate-200">
                  <Layers className="w-4 h-4 text-[#3d3a44] dark:text-slate-200" />
                  <h2 id="particle-how-to-use" className="text-sm font-black uppercase tracking-wider">
                    How to use it
                  </h2>
                </div>
                <div className="whitespace-pre-line pt-1 text-sm leading-7 text-[#111111] dark:text-slate-200 font-medium">
                  {activeParticle.structuralMechanics}
                </div>
              </section>
            )}

            {/* 3. Memory picture and word origin come after the main rule. */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {activeParticle.nativeMentalModel && (
                <section className="rounded-2xl border border-black/10 dark:border-white/15 bg-[#f7f4f7] dark:bg-white/10 p-4 sm:p-5 space-y-2.5" aria-labelledby="particle-memory-picture">
                  <h2 id="particle-memory-picture" className="flex items-center gap-2 text-sm font-black uppercase tracking-wider text-[#3d3a44] dark:text-slate-200">
                    <Compass className="w-4 h-4" />
                    <span>Picture to help you remember</span>
                  </h2>
                  <p className="text-sm leading-7 text-[#111111] dark:text-slate-200 font-medium">
                    {activeParticle.nativeMentalModel}
                  </p>
                </section>
              )}

              {activeParticle.linguisticOrigin && (
                <section className="rounded-2xl border border-black/10 dark:border-white/15 bg-[#f7f4f7] dark:bg-white/10 p-4 sm:p-5 space-y-2.5" aria-labelledby="particle-origin">
                  <h2 id="particle-origin" className="flex items-center gap-2 text-sm font-black uppercase tracking-wider text-[#111111] dark:text-white">
                    <ScrollText className="w-4 h-4" />
                    <span>Where it came from</span>
                  </h2>
                  <p className="text-sm leading-7 text-[#111111] dark:text-slate-200 font-medium">
                    {activeParticle.linguisticOrigin}
                  </p>
                </section>
              )}
            </div>

            {/* 4. Critical Usage Warning & Look-Alike Alert */}
            {activeParticle.usageWarnings && (
              <div className="p-4 rounded-2xl bg-[#f7f4f7] dark:bg-white/10 border border-black/10 dark:border-white/15 dark:border-white/15 flex items-start space-x-3">
                <AlertTriangle className="w-4 h-4 sm:w-5 sm:h-5 text-[#111111] dark:text-white shrink-0 mt-0.5" />
                <div className="text-xs text-[#111111] dark:text-slate-200 leading-relaxed">
                  <strong className="text-[#111111] dark:text-white uppercase tracking-wider block mb-0.5">
                    Watch out:
                  </strong>
                  {activeParticle.usageWarnings}
                </div>
              </div>
            )}

            {/* 5. Comprehensive Theoretical Architecture & Nuance Core */}
            <div className="rounded-2xl border border-black/10 dark:border-white/15 bg-[#f7f4f7] dark:bg-[#1a1a1d] p-5 space-y-2.5">
              <div className="flex items-center space-x-2 text-[#111111] dark:text-slate-200">
                <Info className="h-4 w-4 text-[#111111] dark:text-white" />
                <h3 className="text-xs font-black uppercase tracking-wider">
                  A little more help
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-[#111111] dark:text-slate-200 leading-relaxed font-medium">
                {activeParticle.detailedExplanation}
              </p>
              {activeParticle.nuanceNotes && (
                <div className="pt-2.5 text-xs text-[#3d3a44] dark:text-slate-200 font-semibold border-t border-black/10 dark:border-white/15/70 flex items-center space-x-1.5">
                  <Lightbulb className="w-3.5 h-3.5 text-[#6a6670] shrink-0" />
                  <span><strong>Nuance Core:</strong> {activeParticle.nuanceNotes}</span>
                </div>
              )}
            </div>

            {/* 6. Contrasting Particle Pairs (e.g. は vs が, に vs で) */}
            {activeParticle.contrastingPairs && activeParticle.contrastingPairs.length > 0 && (
              <div className="rounded-2xl border border-black/10 dark:border-white/15 bg-[#f7f4f7] dark:bg-white/10 p-5 space-y-3">
                <div className="flex items-center space-x-2 text-[#3d3a44] dark:text-slate-200">
                  <Scale className="h-4 w-4" />
                  <h3 className="text-xs font-black uppercase tracking-wider">
                    What is the difference?
                  </h3>
                </div>
                <div className="space-y-2">
                  {activeParticle.contrastingPairs.map((cp, idx) => (
                    <div key={idx} className="p-3.5 rounded-xl bg-white dark:bg-[#141416] border border-black/10 dark:border-white/15 text-xs">
                      <span className="font-bold text-[#111111] dark:text-white mr-2">
                        vs. {cp.particle}:
                      </span>
                      <span className="text-[#111111] dark:text-slate-200">
                        {cp.difference}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 7. Common Pitfalls & Mistakes */}
            {activeParticle.commonMistakes && activeParticle.commonMistakes.length > 0 && (
              <div className="rounded-2xl border border-black/10 dark:border-white/15 bg-[#f7f4f7] dark:bg-white/10 p-5 space-y-3">
                <div className="flex items-center space-x-2 text-[#3d3a44] dark:text-slate-200">
                  <AlertTriangle className="h-4 w-4" />
                  <h3 className="text-xs font-black uppercase tracking-wider">
                    Common mistakes
                  </h3>
                </div>
                <div className="space-y-2.5">
                  {activeParticle.commonMistakes.map((cm, idx) => (
                    <div key={idx} className="p-3.5 rounded-xl bg-white dark:bg-[#141416] border border-black/10 dark:border-white/15 text-xs space-y-1">
                      <div className="flex items-center space-x-2 text-[#111111] font-bold">
                        <span>❌ Incorrect:</span>
                        <span translate="no" className="notranslate font-jp">{cm.incorrect}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-[#3d3a44] font-bold">
                        <span>✔️ Correct:</span>
                        <span translate="no" className="notranslate font-jp">{cm.correct}</span>
                      </div>
                      <p className="text-[#111111] dark:text-slate-200 text-[11px] pt-0.5">
                        {cm.explanation}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 5. All 20+ Real-World Contextual Sentences */}
            <section className="space-y-4" aria-labelledby="particle-examples">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <div className="flex items-center space-x-2">
                  <BookOpen className="h-5 w-5 text-[#6a6670]" />
                  <div>
                    <h2 id="particle-examples" className="text-sm font-black text-[#111111] dark:text-white">
                      Try it in a sentence
                    </h2>
                    <p className="text-xs text-[#111111] dark:text-slate-200">Read Japanese → romaji → meaning.</p>
                  </div>
                </div>
                <span className="text-xs font-semibold text-[#6a6670]">{activeParticle.exampleSentences.length} examples</span>
              </div>

              <div className="grid grid-cols-1 gap-3.5">
                {(showAllExamples ? activeParticle.exampleSentences : activeParticle.exampleSentences.slice(0, 3)).map((ex, idx) => (
                  <article
                    key={idx}
                    className="group min-w-0 rounded-2xl border border-black/10 dark:border-white/15 bg-[#f7f4f7] dark:bg-[#1a1a1d] p-4 sm:p-5 hover:border-[#111111]/40 dark:hover:border-white/40 dark:hover:border-white/30 transition-all shadow-xs"
                  >
                    <header className="flex flex-wrap items-center gap-2">
                      <span className="rounded bg-[#f7f4f7] dark:bg-white/10 px-1.5 py-0.5 text-[10px] font-black text-[#111111] dark:text-slate-200">
                            #{idx + 1}
                      </span>
                      <span className="rounded bg-[#f7f4f7] dark:bg-white/10 px-1.5 py-0.5 text-[10px] font-bold text-[#111111] dark:text-white border border-black/10 dark:border-white/15 dark:border-black/10 dark:border-white/15">
                        {ex.particleRole}
                      </span>
                      {ex.contextNote && <span className="text-[11px] font-medium text-[#6a6670]">{ex.contextNote}</span>}
                    </header>

                    <div translate="no" className="notranslate mt-3 font-jp text-lg font-bold leading-8 text-[#111111] dark:text-white">
                      {renderClickableKanjiText(ex.japanese)}
                    </div>

                    {showRomaji && <div className="mt-1 text-sm font-medium text-[#3d3a44] dark:text-slate-200">{ex.romaji}</div>}

                    <p className="mt-1 text-sm leading-6 text-[#111111] dark:text-slate-200 font-medium">{ex.english}</p>

                    <footer className="mt-4 flex items-center justify-end border-t border-black/10 dark:border-white/15/60 pt-3">
                      <button
                        onClick={() => playJapaneseAudio(ex.japanese)}
                        className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-xs font-bold text-[#6a6670] hover:bg-[#efeaf0] dark:hover:bg-white/10 dark:hover:opacity-90/10 transition-colors"
                        title="Listen to this sentence"
                      >
                        <Volume2 className="h-4 w-4" />
                        <span>Listen</span>
                      </button>
                    </footer>
                  </article>
                ))}
              </div>
              {!showAllExamples && activeParticle.exampleSentences.length > 3 && (
                <button
                  onClick={() => setShowAllExamples(true)}
                  className="w-full rounded-xl border border-black/10 dark:border-white/15 px-4 py-3 text-sm font-bold text-[#3d3a44] dark:text-slate-200 hover:bg-[#efeaf0] dark:hover:bg-white/10 dark:hover:bg-white/10 transition-colors"
                >
                  Show all {activeParticle.exampleSentences.length} examples
                </button>
              )}
            </section>

            {/* Bottom Actions Bar */}
            <div className="pt-4 border-t border-black/10 dark:border-white/15 flex flex-col sm:flex-row items-center justify-between gap-3">
              <button
                onClick={() => {
                  setViewMode('catalog');
                  if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="flex items-center space-x-2 px-5 py-2.5 rounded-xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#141416] text-xs font-bold text-[#111111] dark:text-slate-200 hover:bg-[#efeaf0] dark:hover:bg-white/10 dark:hover:bg-slate-750 transition-colors shadow-xs w-full sm:w-auto justify-center"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Back to Particles Catalog</span>
              </button>

              <div className="flex w-full items-stretch gap-2 sm:w-auto sm:items-center sm:justify-end">
                <button
                  onClick={handlePrev}
                  disabled={currentIndex <= 0}
                  className="flex-1 sm:flex-none flex items-center justify-center space-x-1.5 px-4 py-2.5 rounded-xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#141416] text-xs font-bold text-[#111111] dark:text-slate-200 hover:bg-[#efeaf0] dark:hover:bg-white/10 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  <ChevronLeft className="h-4 w-4" />
                  <span className="hidden sm:inline">Previous</span>
                  <span className="sm:hidden">Previous</span>
                </button>

                <button
                  onClick={handleNext}
                  disabled={currentIndex >= filteredParticles.length - 1}
                  className="flex-1 sm:flex-none flex items-center justify-center space-x-1.5 px-4 py-2.5 rounded-xl bg-[#E8633A] text-white text-xs font-bold shadow-md shadow-xs hover:scale-[1.02] transition-all disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  <span>{nextParticle ? `Next: ${nextParticle.particle.split(' ')[0]}` : 'Next particle'}</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

          </div>

        </div>
      )}

      {/* ========================================================================= */}
      {/* SCENARIO B: PARTICLES CATALOG (ORGANIZED BY 5 CHAPTERS & SEQUENTIAL NUMBERS) */}
      {/* ========================================================================= */}
      {viewMode === 'catalog' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          
          {/* Top Banner / Search */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2.5 sm:gap-4 rounded-2xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#141416] p-3 sm:p-5 shadow-xs transition-colors">
            <div className="hidden lg:block">
              <div className="flex items-center space-x-2">
                <span className="rounded-full bg-[#f4f1f6] dark:bg-white/10 px-2.5 py-0.5 text-xs font-bold text-[#111111] dark:text-white border border-[#E8633A]/25">
                  Small grammar words
                </span>
                <span className="text-xs text-[#111111] dark:text-slate-200">Easy examples for each word</span>
              </div>
              <h2 className="text-xl font-black text-[#111111] dark:text-white tracking-tight mt-1">
                Learn small grammar words
              </h2>
              <p className="text-xs text-[#111111] dark:text-slate-200 max-w-3xl mt-0.5">
                Tiny Japanese words help show who, what, where, and when. Pick one to see easy examples.
              </p>
            </div>

            {/* Search Bar */}
            <div className="relative w-full md:w-80">
              <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#111111] dark:text-slate-200" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Find a small word, like は or に..."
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
          </div>

          {/* Controls Bar: JLPT Level Filters & Expand/Collapse */}
          <div className="flex flex-wrap items-center justify-between gap-3 px-1 text-xs">
            <span className="px-3 py-1 rounded-full bg-[#f7f4f7] dark:bg-white/10 text-xs font-bold text-[#55505c] dark:text-slate-300 border border-black/5 dark:border-white/10">
              {selectedLevel === 'ALL' ? 'All JLPT Levels' : `JLPT ${selectedLevel}`}
            </span>

            <div className="flex items-center gap-2">
              <span className="text-[#111111] text-[11px]">
                Showing <strong className="text-[#111111] dark:text-white font-bold">{filteredParticles.length}</strong> of {MASTER_PARTICLE_DATABASE.length} Particles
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

          {/* Thematic Chapters Quick-Jump Bar */}
          <div className="rounded-2xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#141416] p-3 sm:p-4 shadow-xs">
            <div className="hidden sm:flex items-center justify-between text-xs font-bold text-[#111111] dark:text-slate-200 uppercase tracking-wider mb-2.5">
              <span>Browse by Numbered Chapter Heading</span>
              <span className="text-[11px] font-normal normal-case">
                Click any heading to filter
              </span>
            </div>

            <div className="flex flex-nowrap overflow-x-auto scrollbar-none lg:flex-wrap gap-1.5 lg:gap-2 pb-0.5 lg:pb-0">
              <button
                onClick={() => setSelectedChapter('ALL')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap shrink-0 ${
                  selectedChapter === 'ALL'
                    ? 'bg-[#E8633A] text-white shadow-xs'
                    : 'bg-[#f7f4f7] dark:bg-white/10 text-[#111111] dark:text-slate-200 hover:bg-[#efeaf0] dark:hover:bg-white/10'
                }`}
              >
                All 5 Chapters ({baseFilteredParticles.length})
              </button>

              {PARTICLE_CATEGORIES.map((cat) => {
                const count = groupedCategories.get(cat.id)?.length || 0;
                const isSelected = selectedChapter === cat.id;

                return (
                  <button
                    key={cat.id}
                    onClick={() => {
                      if (selectedChapter === cat.id) {
                        setSelectedChapter('ALL');
                      } else {
                        setSelectedChapter(cat.id);
                      }
                    }}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all whitespace-nowrap shrink-0 ${
                      isSelected
                        ? 'bg-[#E8633A] text-white dark:bg-white dark:text-[#111111] border-[#6d5dfc] lg:border-[#111111] shadow-xs'
                        : count > 0
                        ? 'bg-white dark:bg-[#141416] text-[#111111] dark:text-slate-200 border-black/10 dark:border-white/15 hover:border-[#6d5dfc] lg:hover:border-[#111111] dark:hover:border-white'
                        : 'opacity-40 pointer-events-none border-transparent'
                    }`}
                  >
                    <span>{cat.number}. {cat.title.split(' ')[0]}</span>
                    <span className={`text-[10px] px-1.5 py-0.2 rounded-md ${isSelected ? 'bg-white/20 text-white' : 'bg-[#f7f4f7] dark:bg-[#18254c] text-[#111111] dark:text-slate-200'}`}>
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Grouped Chapter Sections With Sequential Numbering */}
          {filteredParticles.length === 0 ? (
            <div className="p-12 text-center rounded-2xl border border-dashed border-black/10 dark:border-white/15 bg-white dark:bg-[#141416]/50">
              <RotateCcw className="w-8 h-8 mx-auto text-[#6a6670] mb-3" />
              <h3 className="text-base font-bold text-[#111111] dark:text-slate-200">No particles match your filters</h3>
              <p className="text-sm text-[#111111] mt-1 max-w-sm mx-auto">
                Try clearing your search query or setting JLPT level to &quot;ALL&quot;.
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
              {PARTICLE_CATEGORIES.map((cat) => {
                const chapterParticles = groupedCategories.get(cat.id) || [];
                if (selectedChapter !== 'ALL' && selectedChapter !== cat.id) return null;
                if (chapterParticles.length === 0 && selectedChapter === 'ALL') return null;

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
                          {chapterParticles.length} Particles
                        </span>
                        <button className="text-[#6a6670] hover:text-[#3d3a44] dark:hover:text-slate-200 p-1">
                          {isCollapsed ? <ChevronDown className="w-5 h-5" /> : <ChevronUp className="w-5 h-5" />}
                        </button>
                      </div>
                    </div>

                    {/* Chapter Particle Cards Grid */}
                    {!isCollapsed && (
                      <div className="p-4 sm:p-5">
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                          {chapterParticles.map((item) => (
                            <div
                              key={item.id}
                              onClick={() => handleOpenDetail(item)}
                              className="group relative flex flex-col justify-between rounded-2xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#1a1a1d] p-4 hover:border-[#111111] dark:hover:border-white dark:hover:border-[#111111] dark:border-white hover:shadow-md dark:hover:shadow-xs transition-all cursor-pointer"
                            >
                              <div>
                                <div className="flex items-center justify-between mb-2">
                                  <div className="flex items-center space-x-1.5">
                                    <span className="text-[9px] font-black text-[#111111] dark:text-slate-200">
                                      {item.globalNumberStr}
                                    </span>
                                    <span className="text-[10px] font-bold text-[#111111] dark:text-white uppercase px-1.5 py-0.5 rounded bg-[#f7f4f7] dark:bg-white/10 border border-black/10 dark:border-white/15 dark:border-black/10 dark:border-white/15">
                                      {item.jlpt}
                                    </span>
                                  </div>
                                  <span className="text-[10px] font-bold text-[#6a6670]">
                                    {item.categoryNumberStr}
                                  </span>
                                </div>

                                <div className="flex items-baseline space-x-2">
                                  <span translate="no" className="notranslate font-jp text-2xl font-black text-[#111111] dark:text-white group-hover:text-[#111111] dark:hover:text-white dark:group-hover:text-[#111111] dark:text-white transition-colors">
                                    {getJapaneseLabel(item.particle)}
                                  </span>
                                  {showRomaji && (
                                    <span className="text-xs font-bold text-[#3d3a44] dark:text-slate-200">
                                      /{getReadableRomaji(item.romaji)}/
                                    </span>
                                  )}
                                </div>

                                <div className="text-xs font-bold text-[#111111] dark:text-white mt-1 line-clamp-1">
                                  {item.primaryFunction}
                                </div>

                                <div className="text-xs text-[#111111] dark:text-slate-200 mt-1 line-clamp-2 leading-relaxed">
                                  {item.childAnalogy || item.detailedExplanation}
                                </div>
                              </div>

                              <div className="pt-3 mt-3 border-t border-black/5 dark:border-white/15 flex items-center justify-between text-[11px]">
                                <span className="text-[#6a6670]">
                                  {item.exampleSentences.length} Examples
                                </span>
                                <span className="font-bold text-[#111111] dark:text-white group-hover:translate-x-1 transition-transform flex items-center gap-1">
                                  <span>Study Particle</span>
                                  <ArrowRight className="h-3 w-3" />
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </section>
                );
              })}
            </div>
          )}

        </div>
      )}

    </div>
  );
}
