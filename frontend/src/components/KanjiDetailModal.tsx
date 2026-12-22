'use client';

import React, { useEffect, useState } from 'react';
import { useEscapeKey } from '@/shared/hooks/useEscapeKey';
import LearningImage from '@/shared/components/LearningImage';

function createFallbackKanji(literal: string): KanjiEntry {
  return {
    id: `k_custom_${literal}`,
    literal,
    jlpt: 'N5',
    grade: 1,
    strokeCount: 4,
    meanings: ['Japanese Character'],
    readings: { onyomi: [], kunyomi: [] },
    etymology: {
      ancientScriptType: 'Ancient Pictograph',
      originStory: 'Ancient people drew this sign to express an important idea in daily life.',
      visualMnemonic: `Look at the neat brush strokes of ${literal}.`,
      radicals: [],
    },
    compounds: [],
  };
}
import { useAppStore } from '@/shared/lib/store';
import { KanjiEntry } from '@/types';
import { playJapaneseAudio } from '@/shared/lib/sound';
import { getKidFriendlyKanjiPillars } from '@/shared/lib/learning-pillars';
import { 
  X, 
  Volume2, 
  Sparkles, 
  BookOpen, 
  Puzzle, 
  ArrowRight,
  Loader2,
  Check
} from 'lucide-react';

export default function KanjiDetailModal() {
  const { 
    selectedKanjiForModal, 
    setSelectedKanjiForModal, 
    showRomaji, 
    setActiveTab, 
    bookmarkedKanji, 
    toggleBookmarkKanji 
  } = useAppStore();

  const [kanji, setKanji] = useState<KanjiEntry | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  useEscapeKey(() => setSelectedKanjiForModal(null), Boolean(selectedKanjiForModal));

  // Load kanji whenever selectedKanjiForModal changes
  useEffect(() => {
    if (!selectedKanjiForModal) {
      setKanji(null);
      return;
    }

    setLoading(true);

    // Fetch kanji by literal or id
    const url = selectedKanjiForModal.length === 1 
      ? `/api/kanji?literal=${encodeURIComponent(selectedKanjiForModal)}`
      : `/api/kanji?id=${encodeURIComponent(selectedKanjiForModal)}`;

    fetch(url)
      .then(res => {
        if (!res.ok) throw new Error('Kanji details could not be found');
        return res.json();
      })
      .then(data => {
        setKanji(data.item || createFallbackKanji(selectedKanjiForModal));
        setLoading(false);
      })
      .catch(() => {
        setKanji(createFallbackKanji(selectedKanjiForModal));
        setLoading(false);
      });
  }, [selectedKanjiForModal]);

  if (!selectedKanjiForModal) return null;

  const pillars = kanji ? getKidFriendlyKanjiPillars(kanji) : null;
  const isBookmarked = kanji ? (bookmarkedKanji || []).includes(kanji.id) : false;

  const handleClose = () => setSelectedKanjiForModal(null);

  const handleGoToExplorer = () => {
    handleClose();
    setActiveTab('kanji');
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/70 animate-in fade-in duration-200"
      onClick={handleClose}
    >
      <div 
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#141416] p-5 sm:p-7 shadow-2xl space-y-5"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar with Close Button */}
        <div className="flex items-center justify-between pb-3 border-b border-black/5 dark:border-white/15">
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-[#f4f1f6] dark:bg-white/10 text-[#111111] dark:text-white border border-black/10 dark:border-white/15 px-2.5 py-0.5 text-xs font-black uppercase tracking-wider">
              Kanji Story &amp; Details
            </span>
            {kanji?.jlpt && (
              <span className="rounded-full bg-[#f7f4f7] dark:bg-white/10 text-[#3d3a44] dark:text-slate-200 border border-black/10 dark:border-white/15 px-2.5 py-0.5 text-xs font-bold">
                Level {kanji.jlpt}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            {kanji && (
              <button
                onClick={() => toggleBookmarkKanji(kanji.id)}
                className={`p-2 rounded-xl border transition-all text-xs font-bold flex items-center gap-1 ${
                  isBookmarked
                    ? 'border-black/15 dark:border-white/20 bg-[#f7f4f7] dark:bg-black/5 dark:bg-white/10 text-[#111111] dark:text-white'
                    : 'border-black/10 dark:border-white/15 text-[#111111] hover:text-[#111111] dark:text-slate-200'
                }`}
                title="Save kanji"
              >
                {isBookmarked ? <Check className="w-4 h-4 text-[#111111] dark:text-white" /> : <Sparkles className="w-4 h-4" />}
                <span className="hidden sm:inline">{isBookmarked ? 'Saved' : 'Save'}</span>
              </button>
            )}

            <button
              onClick={handleClose}
              className="p-2 rounded-xl bg-[#f7f4f7] hover:bg-[#f4f1f6] dark:hover:bg-white/10 hover:text-[#111111] dark:hover:text-white dark:bg-white/10 dark:hover:bg-black/10 dark:hover:bg-white/15 text-[#111111] dark:text-slate-200 transition-colors"
              title="Close (Esc)"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-16 space-y-3">
            <Loader2 className="w-8 h-8 text-[#111111] dark:text-white animate-spin" />
            <p className="text-sm font-bold text-[#111111] dark:text-white">Finding kanji details...</p>
          </div>
        ) : kanji && pillars ? (
          <div className="space-y-5">
            
            {/* 1. Hero Glyph & Pronunciation */}
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 p-4 rounded-2xl bg-[#f7f4f7] dark:bg-white/10">
              
              {/* Giant Glyph Card */}
              <div className="relative flex flex-col items-center justify-center w-28 h-28 rounded-2xl bg-white dark:bg-[#080c18] border-2 border-black/10 dark:border-white/15 shadow-md shrink-0">
                <span 
                  translate="no" 
                  className="notranslate font-jp text-6xl font-black text-[#111111] dark:text-white"
                >
                  {kanji.literal}
                </span>
                <button
                  onClick={() => playJapaneseAudio(kanji.literal)}
                  className="absolute -bottom-2 -right-2 p-2 rounded-full bg-[#E8633A] hover:bg-[#D5552E] text-white shadow-lg transition-transform hover:scale-110"
                  title="Listen to kanji"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>

              {kanji.imageUrl && (
                <LearningImage
                  src={kanji.imageUrl}
                  alt={kanji.meanings?.[0] || kanji.literal}
                  className="w-16 h-16 sm:w-20 sm:h-20"
                />
              )}

              {/* Title & Readings */}
              <div className="space-y-2 text-center sm:text-left flex-1">
                <div className="text-xs font-bold text-[#111111] dark:text-white uppercase tracking-wider">
                  {kanji.strokeCount || 1} Brush Strokes &bull; Grade {kanji.grade || 1}
                </div>
                <h2 className="text-2xl sm:text-3xl font-black text-[#111111] dark:text-white capitalize">
                  {kanji.meanings?.join(', ') || kanji.literal}
                </h2>
                
                {/* Simple Readings */}
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 pt-1 text-xs">
                  {kanji.readings?.kunyomi && kanji.readings.kunyomi.length > 0 && (
                    <div className="flex items-center gap-1.5 bg-white/90 dark:bg-[#141416] px-2.5 py-1 rounded-lg border border-black/10 dark:border-white/15">
                      <span className="font-bold text-[#6a6670] text-[10px] uppercase">Sound:</span>
                      <span translate="no" className="notranslate font-jp font-bold text-[#111111] dark:text-white">
                        {kanji.readings.kunyomi.map(r => r.kana).join('、 ')}
                      </span>
                    </div>
                  )}
                  {kanji.readings?.onyomi && kanji.readings.onyomi.length > 0 && (
                    <div className="flex items-center gap-1.5 bg-white/90 dark:bg-[#141416] px-2.5 py-1 rounded-lg border border-black/10 dark:border-white/15">
                      <span className="font-bold text-[#6a6670] text-[10px] uppercase">Word sound:</span>
                      <span translate="no" className="notranslate font-jp font-bold text-[#111111] dark:text-white">
                        {kanji.readings.onyomi.map(r => r.kana).join('、 ')}
                      </span>
                    </div>
                  )}
                </div>
              </div>

            </div>

            {/* 2. THE 3 BIG QUESTIONS (Why is it there? Where to use it? What is its purpose?) */}
            <div className="rounded-2xl border-2 border-black/10 dark:border-white/15 bg-gradient-to-br from-[#f7f4f7] dark:from-white/5 via-orange-50/40 to-white dark:from-[#14120b] dark:via-[#1a1a1d] dark:to-[#141416] p-5 shadow-sm space-y-3">
              <div className="flex items-center gap-2 text-[#3d3a44] dark:text-slate-200 font-black text-xs uppercase tracking-wider">
                <Sparkles className="w-4 h-4 text-[#6a6670]" />
                <span>The 3 Big Questions (三大の疑問)</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {/* 1. Why is it drawn this way? */}
                <div className="rounded-xl bg-white dark:bg-[#141416] p-3.5 border border-black/10 dark:border-white/15 space-y-1 shadow-2xs">
                  <div className="flex items-center gap-1.5 text-xs font-black text-[#111111] dark:text-white">
                    <span>❓</span>
                    <span>Why is it drawn this way?</span>
                  </div>
                  <p className="text-xs text-[#111111] dark:text-slate-200 leading-relaxed font-medium">
                    {pillars.whyIsItThere}
                  </p>
                </div>

                {/* 2. Where should we use it? */}
                <div className="rounded-xl bg-white dark:bg-[#141416] p-3.5 border border-black/10 dark:border-white/15 space-y-1 shadow-2xs">
                  <div className="flex items-center gap-1.5 text-xs font-black text-[#3d3a44] dark:text-slate-200">
                    <span>📍</span>
                    <span>Where do we see it?</span>
                  </div>
                  <p className="text-xs text-[#111111] dark:text-slate-200 leading-relaxed font-medium">
                    {pillars.whereToUse}
                  </p>
                </div>

                {/* 3. What is its purpose? */}
                <div className="rounded-xl bg-white dark:bg-[#141416] p-3.5 border border-black/10 dark:border-white/15 space-y-1 shadow-2xs">
                  <div className="flex items-center gap-1.5 text-xs font-black text-[#3d3a44] dark:text-slate-200">
                    <span>🎯</span>
                    <span>What is its purpose?</span>
                  </div>
                  <p className="text-xs text-[#111111] dark:text-slate-200 leading-relaxed font-medium">
                    {pillars.whatIsPurpose}
                  </p>
                </div>
              </div>
            </div>

            {/* 3. RADICAL COMBINATION / PUZZLE PIECES (漢字パズル) */}
            <div className="rounded-2xl border border-black/10 dark:border-white/15 bg-[#f7f4f7] dark:bg-[#141416] p-4 sm:p-5 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-[#111111] dark:text-white">
                  <Puzzle className="w-4 h-4 text-[#6a6670]" />
                  <span>How the Pieces Fit Together (Radical Puzzle)</span>
                </div>
                <span className="text-[11px] text-[#6a6670] font-semibold">
                  Like building blocks!
                </span>
              </div>

              {/* Puzzle Equation Row */}
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5 pt-1">
                {pillars.puzzleParts && pillars.puzzleParts.length > 0 ? (
                  pillars.puzzleParts.map((part, idx) => (
                    <React.Fragment key={idx}>
                      {idx > 0 && (
                        <span className="text-lg font-black text-[#6a6670] px-1">+</span>
                      )}
                      <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white dark:bg-white/10 border border-black/10 dark:border-white/15 shadow-2xs">
                        <span translate="no" className="notranslate font-jp text-xl font-black text-[#3d3a44] dark:text-slate-200">
                          {part.glyph}
                        </span>
                        <div className="text-left">
                          <div className="text-xs font-bold text-[#111111] dark:text-white">{part.name}</div>
                          {part.meaning && part.meaning.toLowerCase() !== part.name.toLowerCase() && (
                            <div className="text-[10px] text-[#111111] dark:text-slate-200">{part.meaning}</div>
                          )}
                        </div>
                      </div>
                    </React.Fragment>
                  ))
                ) : (
                  <div className="px-3 py-1.5 rounded-xl bg-white dark:bg-white/10 text-xs font-bold text-[#111111] dark:text-white">
                    Single Foundational Glyph
                  </div>
                )}

                <span className="text-lg font-black text-[#111111] dark:text-white px-1">=</span>

                <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#f7f4f7] dark:bg-white/10 border-2 border-black/10 dark:border-white/15">
                  <span translate="no" className="notranslate font-jp text-2xl font-black text-[#111111] dark:text-white">
                    {kanji.literal}
                  </span>
                  <div className="text-left">
                    <div className="text-xs font-black text-[#111111] dark:text-white">
                      {kanji.meanings?.[0] || kanji.literal}
                    </div>
                  </div>
                </div>
              </div>

              {/* Puzzle Story Explanation */}
              {pillars.puzzleStory && (
                <p className="text-xs text-[#111111] dark:text-slate-200 font-medium leading-relaxed pt-1 bg-white/70 dark:bg-[#141416] p-3 rounded-xl border border-black/5 dark:border-white/15">
                  💡 {pillars.puzzleStory}
                </p>
              )}
            </div>

            {/* 4. PERSONALIZED EASY EXAMPLES (かんたん例文) */}
            <div className="rounded-2xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#141416] p-4 sm:p-5 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-[#111111] dark:text-white">
                  <BookOpen className="w-4 h-4 text-[#111111] dark:text-white" />
                  <span>Personalized Examples in Daily Life</span>
                </div>
                <span className="text-[11px] text-[#6a6670] font-semibold">
                  Tap speaker to hear
                </span>
              </div>

              <div className="space-y-2.5">
                {kanji.compounds && kanji.compounds.length > 0 ? (
                  kanji.compounds.slice(0, 3).map((cmp, idx) => (
                    <div 
                      key={idx}
                      className="p-3 rounded-xl border border-black/5 dark:border-white/15 bg-[#f7f4f7] dark:bg-[#141416] hover:border-black/10 transition-colors space-y-1.5"
                    >
                      <div className="flex items-baseline justify-between">
                        <div className="flex items-baseline gap-2">
                          <span translate="no" className="notranslate font-jp text-base font-black text-[#111111] dark:text-white">
                            {cmp.word}
                          </span>
                          <span className="text-xs font-bold text-[#3d3a44] dark:text-slate-200">
                            {cmp.kana}
                          </span>
                          {showRomaji && (
                            <span className="text-[11px] text-[#6a6670]">
                              ({cmp.romaji})
                            </span>
                          )}
                        </div>
                        <button
                          onClick={() => playJapaneseAudio(cmp.word)}
                          className="p-1 rounded-lg text-[#6a6670] hover:text-[#111111] dark:hover:text-white"
                          title="Listen"
                        >
                          <Volume2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="text-xs font-medium text-[#111111] dark:text-slate-200">
                        {cmp.english}
                      </div>

                      {cmp.exampleSentence && (
                        <div className="pt-1 border-t border-black/10 dark:border-white/15 flex items-start justify-between gap-2">
                          <div className="text-xs">
                            <div translate="no" className="notranslate font-jp text-[#111111] dark:text-white font-medium">
                              {cmp.exampleSentence.japanese}
                            </div>
                            <div className="text-[11px] text-[#111111] dark:text-slate-200">
                              {cmp.exampleSentence.english}
                            </div>
                          </div>
                          <button
                            onClick={() => playJapaneseAudio(cmp.exampleSentence.japanese)}
                            className="p-1 text-[#6a6670] hover:text-[#111111] dark:hover:text-white shrink-0"
                            title="Listen sentence"
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      )}
                    </div>
                  ))
                ) : (
                  <div className="p-3 rounded-xl bg-[#f7f4f7] dark:bg-[#141416] text-xs text-[#111111] dark:text-slate-200">
                    <p className="font-medium">
                      Example: <strong>{kanji.literal}</strong> is used in everyday Japanese words and signs!
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Bottom Explore Full Vault Action */}
            <div className="pt-2 flex items-center justify-between">
              <button
                onClick={handleClose}
                className="px-4 py-2 rounded-xl text-xs font-bold text-[#111111] dark:text-slate-200 hover:bg-[#efeaf0] dark:hover:bg-white/10 dark:hover:bg-[#222226] transition-colors"
              >
                Close
              </button>

              <button
                onClick={handleGoToExplorer}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#E8633A] text-white text-xs font-bold hover:scale-[1.02] transition-transform shadow-xs"
              >
                <span>Open in Kanji Vault</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

          </div>
        ) : (
          <div className="py-12 text-center text-xs text-[#6a6670]">
            Kanji information is loading.
          </div>
        )}

      </div>
    </div>
  );
}

