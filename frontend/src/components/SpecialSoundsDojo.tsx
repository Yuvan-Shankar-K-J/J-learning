'use client';

import { useState } from 'react';
import { SPECIAL_SOUND_CATEGORIES } from '@/lib/data/special-sounds';
import { SpecialSoundCategory } from '@/types';
import { playJapaneseAudio } from '@/shared/lib/sound';
import { 
  Volume2, 
  Sparkles, 
  HelpCircle, 
  MapPin, 
  Target, 
  CheckCircle2, 
  Lightbulb} from 'lucide-react';

export default function SpecialSoundsDojo() {
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>('sokuon');
  const [activeAudioWord, setActiveAudioWord] = useState<string | null>(null);

  const activeCategory: SpecialSoundCategory = 
    SPECIAL_SOUND_CATEGORIES.find(c => c.id === selectedCategoryId) || SPECIAL_SOUND_CATEGORIES[0];

  const handlePlayAudio = (text: string) => {
    setActiveAudioWord(text);
    playJapaneseAudio(text);
    setTimeout(() => {
      setActiveAudioWord((cur) => (cur === text ? null : cur));
    }, 1500);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      
      {/* Top Banner */}
      <div className="rounded-3xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#141416]">
        <div className="flex items-center space-x-2">
          <span className="rounded-full bg-[#f4f1f6] dark:bg-white/10 dark:bg-[#f4f1f6] dark:bg-white/10 px-3 py-1 text-xs font-black text-[#111111] dark:text-white border border-black/10 dark:border-white/15">
            SOUND MAGIC DOJO (特殊音道場)
          </span>
          <span className="text-xs text-[#111111] dark:text-slate-200 font-semibold">
            The secret sound rules of Japanese
          </span>
        </div>

        <h2 className="text-2xl sm:text-3xl font-black text-[#111111] dark:text-white tracking-tight">
          Special sounds, pauses &amp; stretched letters
        </h2>
        
        <p className="text-xs sm:text-sm text-[#111111] dark:text-slate-200 max-w-3xl leading-relaxed">
          Ever wonder why some Japanese words have a tiny <strong className="text-[#111111] dark:text-white">っ</strong>, a straight stretch mark <strong className="text-[#111111] dark:text-white">ー</strong>, or voiced marks? Here are the core sound rules explained clearly for beginners.
        </p>

        {/* Category Selector Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pt-2 pb-1 scrollbar-none">
          {SPECIAL_SOUND_CATEGORIES.map((cat) => {
            const isActive = cat.id === activeCategory.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategoryId(cat.id)}
                className={`flex items-center space-x-2 px-3.5 py-2.5 rounded-2xl border text-xs font-bold transition-all shrink-0 ${
                  isActive
                    ? 'border-[#6d5dfc] lg:border-[#111111]/40 dark:border-white/40 dark:border-[#111111] dark:border-white bg-white dark:bg-white/10 text-[#111111] dark:text-white shadow-md shadow-xs ring-2 ring-black/10 dark:ring-white/20'
                    : 'border-black/10 dark:border-white/15 bg-white/60 dark:bg-[#141416] text-[#111111] dark:text-slate-200 hover:border-black/10 dark:hover:border-slate-700 hover:text-[#111111] dark:hover:text-white'
                }`}
              >
                <span className="text-base">{cat.emoji}</span>
                <span>{cat.title}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Focus Canvas */}
      <div className="space-y-6">

        {/* 1. Category Overview & Beginner-Friendly Explanation */}
        <div className="rounded-3xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#141416] p-6 sm:p-8 backdrop-blur-md shadow-sm space-y-6">
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-black/5 dark:border-white/15 pb-6">
            <div className="space-y-1">
              <div className="flex items-center space-x-2.5">
                <span className="text-3xl sm:text-4xl">{activeCategory.emoji}</span>
                <div>
                  <h3 className="text-xl sm:text-2xl font-black text-[#111111] dark:text-white tracking-tight">
                    {activeCategory.title}
                  </h3>
                  <div translate="no" className="notranslate font-jp text-xs sm:text-sm font-bold text-[#111111] dark:text-white">
                    {activeCategory.japaneseTitle}
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <span className="rounded-xl bg-[#f4f1f6] dark:bg-white/10 text-[#3d3a44] dark:text-slate-200 border border-black/10 px-3 py-1 text-xs font-bold">
                {activeCategory.badge}
              </span>
              <span className="rounded-xl bg-[#f7f4f7] dark:bg-white/10 text-[#111111] dark:text-slate-200 border border-black/10 dark:border-white/15 px-3 py-1 text-xs font-bold">
                {activeCategory.examples.length} Everyday Examples
              </span>
            </div>
          </div>

          {/* Child Analogy Spotlight */}
          <div className="p-5 rounded-2xl bg-[#f7f4f7] dark:bg-white/10">
            <div className="flex items-center space-x-2 text-[#3d3a44] dark:text-slate-200 font-black text-xs uppercase tracking-wider">
              <Sparkles className="w-4 h-4 text-[#6a6670]" />
              <span>💡 How to picture it (clear beginner intuition)</span>
            </div>
            <p className="text-sm sm:text-base text-[#111111] dark:text-slate-200 leading-relaxed font-semibold">
              {activeCategory.childAnalogy}
            </p>
          </div>

          {/* ========================================================================= */}
          {/* THE 3 BIG QUESTIONS (三大の疑問) HERO BANNER                                */}
          {/* ========================================================================= */}
          <div className="space-y-3">
            <div className="flex items-center space-x-2 text-[#111111] dark:text-white font-black text-sm uppercase tracking-wider">
              <Lightbulb className="w-4 h-4 text-[#6a6670]" />
              <span>The 3 Big Questions (三大の疑問)</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              
              {/* Question 1: Why is it there? */}
              <div className="rounded-2xl border border-black/10 dark:border-white/15/70 dark:border-white/15 bg-[#f7f4f7]/40 dark:bg-white/10 p-5 space-y-2">
                <div className="flex items-center space-x-2 text-[#111111] dark:text-white font-black text-xs">
                  <HelpCircle className="w-4 h-4" />
                  <span>1. Why is it there?</span>
                </div>
                <p className="text-xs sm:text-sm text-[#111111] dark:text-slate-200 leading-relaxed font-medium">
                  {activeCategory.threeWs.whyIsItThere}
                </p>
              </div>

              {/* Question 2: Where should we use it? */}
              <div className="rounded-2xl border border-black/10 dark:border-white/15 bg-[#f7f4f7] dark:bg-white/10 p-5 space-y-2">
                <div className="flex items-center space-x-2 text-[#3d3a44] dark:text-slate-200 font-black text-xs">
                  <MapPin className="w-4 h-4" />
                  <span>2. Where should we use it?</span>
                </div>
                <p className="text-xs sm:text-sm text-[#111111] dark:text-slate-200 leading-relaxed font-medium">
                  {activeCategory.threeWs.whereToUse}
                </p>
              </div>

              {/* Question 3: What is its purpose? */}
              <div className="rounded-2xl border border-black/10 dark:border-white/15 bg-[#f7f4f7] dark:bg-white/10 p-5 space-y-2">
                <div className="flex items-center space-x-2 text-[#3d3a44] dark:text-slate-200 font-black text-xs">
                  <Target className="w-4 h-4" />
                  <span>3. What is its purpose?</span>
                </div>
                <p className="text-xs sm:text-sm text-[#111111] dark:text-slate-200 leading-relaxed font-medium">
                  {activeCategory.threeWs.whatIsPurpose}
                </p>
              </div>

            </div>
          </div>

          {/* Golden Rule & Quick Tips */}
          <div className="p-4 sm:p-5 rounded-2xl bg-[#f7f4f7] dark:bg-white/10/60 border border-black/10 dark:border-white/15 space-y-3">
            <div className="flex items-center space-x-2 text-[#111111] dark:text-white font-extrabold text-xs">
              <CheckCircle2 className="w-4 h-4 text-[#6a6670]" />
              <span>⭐ The Golden Rule:</span>
              <span className="font-normal text-[#111111] dark:text-slate-200">{activeCategory.goldenRule}</span>
            </div>

            <div className="flex flex-wrap gap-2 pt-1 border-t border-black/10 dark:border-white/15">
              {activeCategory.tipsForKids.map((tip, idx) => (
                <div key={idx} className="flex items-center space-x-1.5 text-xs text-[#111111] dark:text-slate-200 bg-white dark:bg-[#141416] px-3 py-1.5 rounded-xl border border-black/10 dark:border-white/15 shadow-2xs font-medium">
                  <span className="text-[#111111] dark:text-white font-black">•</span>
                  <span>{tip}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* 2. Interactive Examples Grid (Min 10+ Examples) */}
        <div className="space-y-4">
          <div className="flex items-center justify-between px-1">
            <div className="flex items-center space-x-2">
              <span className="flex h-2.5 w-2.5 rounded-full bg-[#E8633A] text-white" />
              <h3 className="text-xs font-black uppercase tracking-wider text-[#111111] dark:text-white">
                🔊 Listen &amp; Learn ({activeCategory.examples.length} Real-World Words)
              </h3>
            </div>
            <span className="text-xs text-[#111111] font-semibold">
              Tap audio button on any card to hear it!
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {activeCategory.examples.map((ex, idx) => {
              const isPlaying = activeAudioWord === ex.audioText;

              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#141416] p-5 shadow-xs hover:border-[#111111] dark:hover:border-white dark:hover:border-[#111111]/50 dark:hover:border-white/50 hover:shadow-md transition-all flex flex-col justify-between space-y-4"
                >
                  
                  {/* Top Word & Audio Header */}
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div translate="no" className="notranslate font-jp text-2xl sm:text-3xl font-black text-[#111111] dark:text-white tracking-tight">
                          {ex.japanese}
                        </div>
                        <div className="text-xs font-bold text-[#3d3a44] dark:text-slate-200 font-mono pt-0.5">
                          /{ex.romaji}/
                        </div>
                      </div>

                      <button
                        onClick={() => handlePlayAudio(ex.audioText)}
                        className={`p-2.5 rounded-xl transition-all ${
                          isPlaying
                            ? 'bg-[#E8633A] text-white dark:bg-white dark:text-[#111111] scale-110 shadow-md shadow-xs'
                            : 'bg-[#f7f4f7] dark:bg-white/10 text-[#3d3a44] dark:text-slate-200 hover:bg-[#f4f1f6] dark:hover:bg-white/10 hover:text-[#111111] dark:hover:text-white dark:hover:bg-black/10 dark:hover:bg-white/15'
                        }`}
                        title="Listen to pronunciation"
                      >
                        <Volume2 className="h-5 w-5" />
                      </button>
                    </div>

                    <div className="text-xs sm:text-sm font-semibold text-[#111111] dark:text-slate-200">
                      {ex.english}
                    </div>
                  </div>

                  {/* Contrast Pair Section (If word has a close sibling word) */}
                  {ex.contrastPair && (
                    <div className="p-3 rounded-xl bg-[#f7f4f7] dark:bg-white/10 border border-black/10 dark:border-white/15 space-y-2">
                      <div className="flex items-center justify-between text-[11px] font-black text-[#3d3a44] dark:text-slate-200 uppercase tracking-wider">
                        <span>⚡ Notice the Difference:</span>
                      </div>
                      
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <div>
                          <div translate="no" className="notranslate font-jp font-black text-sm text-[#111111] dark:text-white">
                            {ex.contrastPair.japanese}
                          </div>
                          <div className="text-[10px] text-[#111111] dark:text-slate-200">
                            /{ex.contrastPair.romaji}/ • {ex.contrastPair.english}
                          </div>
                        </div>

                        <button
                          onClick={() => handlePlayAudio(ex.contrastPair!.japanese)}
                          className="px-2 py-1 rounded-lg bg-white dark:bg-white/10 text-[#3d3a44] dark:text-slate-200 border border-black/10 dark:border-white/15 text-[10px] font-bold hover:scale-105 transition-transform flex items-center space-x-1"
                          title="Listen to contrast sound"
                        >
                          <Volume2 className="h-3 w-3" />
                          <span>Compare</span>
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Kid Friendly Memory Note */}
                  <div className="pt-2 border-t border-black/5 dark:border-white/15 text-[11px] text-[#111111] dark:text-slate-200 font-normal leading-relaxed">
                    💡 <span className="font-semibold">{ex.kidFriendlyNote}</span>
                  </div>

                </div>
              );
            })}
          </div>
        </div>

      </div>

    </div>
  );
}

