'use client';

import { useState, useEffect, useCallback } from 'react';
import { useAppStore } from '@/shared/lib/store';
import { playJapaneseAudio } from '@/shared/lib/sound';
import { 
  Volume2, 
  RotateCw, 
  Bookmark, 
  Check, 
  Puzzle, 
  ChevronRight} from 'lucide-react';

export interface WordCombo {
  comboType?: 'noun-verb' | 'verb-noun' | 'adj-noun' | 'adv-verb';
  noun: {
    word: string;
    reading: string;
    romaji: string;
    english: string;
    jlpt: string;
  };
  particle: {
    symbol: string;
    romaji: string;
    role: string;
  };
  verb: {
    word: string;
    reading: string;
    romaji: string;
    english: string;
    jlpt: string;
  };
  altVerbs?: Array<{
    word: string;
    reading: string;
    romaji: string;
    english: string;
    jlpt?: string;
    particle?: string;
    particleRomaji?: string;
    particleRole?: string;
  }>;
  leftItem?: {
    label: string;
    word: string;
    reading: string;
    romaji: string;
    english: string;
    jlpt: string;
  };
  connector?: {
    symbol: string;
    romaji: string;
    role: string;
  };
  rightItem?: {
    label: string;
    word: string;
    reading: string;
    romaji: string;
    english: string;
    jlpt: string;
  };
  alternatives?: Array<{
    word: string;
    reading: string;
    romaji: string;
    english: string;
    jlpt?: string;
    connectorSymbol?: string;
    connectorRomaji?: string;
    connectorRole?: string;
  }>;
  alternativesLabel?: string;
  isVerbFocus?: boolean;
  formedPhrase: string;
  formedPhraseReading: string;
  formedPhraseRomaji: string;
  formedPhraseEnglish: string;
  naturalSentence: {
    japanese: string;
    reading: string;
    romaji: string;
    english: string;
    literalBreakdown?: string;
    contextNote?: string;
  };
}

export interface ForgedWord {
  id: string;
  word: string;
  reading: string;
  romaji: string;
  meanings: string[];
  partOfSpeech: string;
  jlpt: string;
  category: string;
  formula: string;
  particles: string[];
  forgeTip: string;
  combo?: WordCombo;
  exampleJapanese: string;
  exampleReading: string;
  exampleRomaji: string;
  exampleEnglish: string;
  additionalSentences?: any[];
}

interface DailyWordWidgetProps {
  compact?: boolean;
}

export default function DailyWordWidget({ compact = false }: DailyWordWidgetProps) {
  const { showRomaji, recordReview, setActiveTab } = useAppStore();

  const [words, setWords] = useState<ForgedWord[]>([]);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [selectedVerbOverride, setSelectedVerbOverride] = useState<any | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isSavedToSRS, setIsSavedToSRS] = useState<boolean>(false);
  const [playingId, setPlayingId] = useState<string | null>(null);

  // Fetch batches of paired words
  const fetchCombos = useCallback(async () => {
    setIsLoading(true);
    try {
      const res = await fetch(`/api/words?limit=15&shuffle=true&type=nouns`);
      if (res.ok) {
        const data = await res.json();
        if (data.items && data.items.length > 0) {
          setWords(data.items);
          setCurrentIndex(0);
          setSelectedVerbOverride(null);
        }
      }
    } catch (e) {
      console.warn('Failed to load sentence combos:', e);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCombos();
  }, [fetchCombos]);

  const currentWord: ForgedWord | undefined = words[currentIndex];
  const combo = currentWord?.combo;

  // Active verb (either default or user selected alternative)
  const activeVerb = selectedVerbOverride || combo?.verb;
  const activeParticle = selectedVerbOverride ? {
    symbol: selectedVerbOverride.particle || 'を',
    romaji: selectedVerbOverride.particleRomaji || 'o',
    role: selectedVerbOverride.particleRole || 'direct object'
  } : combo?.particle;

  const activePhrase = combo && activeVerb && activeParticle
    ? `${combo.noun.word}${activeParticle.symbol}${activeVerb.word}`
    : currentWord ? `${currentWord.word}を使う` : '';

  const activePhraseEnglish = combo && activeVerb
    ? `${activeVerb.english} ${combo.noun.english}`
    : '';

  const handleNextCombo = () => {
    setIsSavedToSRS(false);
    setSelectedVerbOverride(null);
    if (currentIndex < words.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      fetchCombos();
    }
  };

  const handlePlayAudio = (text: string, id: string) => {
    setPlayingId(id);
    playJapaneseAudio(text);
    setTimeout(() => {
      setPlayingId((curr) => (curr === id ? null : curr));
    }, 1400);
  };

  const handleSaveToDeck = () => {
    if (!currentWord || !combo) return;
    recordReview(
      `combo_${currentWord.id}_${activeVerb?.word || 'v'}`,
      'vocab',
      activePhrase,
      `${activePhraseEnglish} (${combo.noun.english} + ${activeVerb?.english}) — ${combo.naturalSentence.japanese}`,
      `${combo.noun.romaji} ${activeParticle?.romaji || 'o'} ${activeVerb?.romaji || ''}`,
      3
    );
    setIsSavedToSRS(true);
    setTimeout(() => setIsSavedToSRS(false), 2500);
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#141416] shadow-sm transition-colors">
      
      {/* 1. Header with Badge & Next Shuffle */}
      <div className="flex items-center justify-between border-b border-black/10 dark:border-white/15 bg-gradient-to-r from-[#f7f4f7] dark:from-white/5 via-white to-white dark:from-[#141416] dark:via-[#141416] dark:to-[#141416] px-3.5 py-2.5">
        <div className="flex items-center space-x-2">
          <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#f4f1f6] dark:bg-white/10 text-[#111111] dark:text-white">
            <Puzzle className="h-3.5 w-3.5" />
          </div>
          <div>
            <h3 className="text-xs font-black text-[#111111] dark:text-white leading-tight flex items-center gap-1.5">
              <span>Sentence Combiner</span>
              <span className="text-[9px] font-black uppercase text-[#111111] dark:text-white bg-[#f4f1f6] dark:bg-white/10 px-1.5 py-0.2 rounded-md">
                Pairing
              </span>
            </h3>
            <p className="text-[10px] text-[#111111] dark:text-slate-200 font-medium">
              Noun + Particle + Action Verb
            </p>
          </div>
        </div>

        <button
          onClick={handleNextCombo}
          disabled={isLoading}
          className="flex items-center gap-1 text-[11px] font-bold text-[#111111] dark:text-white hover:text-[#111111] dark:hover:text-white dark:hover:text-[#55505c] dark:text-slate-300 bg-[#f7f4f7] dark:bg-white/10 hover:bg-[#efeaf0] dark:hover:bg-white/10 dark:hover:bg-rose-900/40 px-2 py-1 rounded-lg transition-colors border border-black/10 dark:border-white/15/50 dark:border-white/15 cursor-pointer"
          title="Pair next words"
        >
          <RotateCw className={`h-3 w-3 ${isLoading ? 'animate-spin' : ''}`} />
          <span>Next Pair</span>
        </button>
      </div>

      {isLoading && !currentWord ? (
        <div className="p-6 text-center space-y-2">
          <RotateCw className="h-5 w-5 animate-spin text-[#111111] dark:text-white mx-auto" />
          <p className="text-xs font-bold text-[#111111] dark:text-slate-200">Connecting sentence pairs...</p>
        </div>
      ) : combo && (
        <div className="p-3.5 space-y-3">
          
          {/* 2. Side-by-Side Dual Word Blocks (Noun + Particle + Verb) */}
          <div className="rounded-xl border border-black/10 dark:border-white/15 bg-[#f7f4f7] dark:bg-[#1a1a1d] p-2.5">
            <div className="grid grid-cols-11 items-center gap-1.5 text-center">
              
              {/* Left Block: NOUN */}
              <div className="col-span-5 rounded-lg bg-white dark:bg-[#141416] border border-black/10 dark:border-white/15 p-2 space-y-0.5">
                <div className="flex items-center justify-between text-[9px]">
                  <span className="font-extrabold text-[#3d3a44] dark:text-slate-200 uppercase tracking-wider">Noun</span>
                  <button
                    onClick={() => handlePlayAudio(combo.noun.word, `noun-${combo.noun.word}`)}
                    className={`p-1 rounded-md transition-colors ${
                      playingId === `noun-${combo.noun.word}`
                        ? 'bg-[#E8633A] text-white dark:bg-white dark:text-[#111111]'
                        : 'text-[#6a6670] hover:text-[#111111] dark:hover:text-white'
                    }`}
                    title="Pronounce Noun"
                  >
                    <Volume2 className="h-3 w-3" />
                  </button>
                </div>
                <div className="text-[10px] font-jp font-bold text-[#3d3a44] dark:text-slate-200 truncate">
                  {combo.noun.reading}
                </div>
                <div translate="no" className="notranslate text-sm font-jp font-black text-[#111111] dark:text-white truncate">
                  {combo.noun.word}
                </div>
                <p className="text-[10px] text-[#111111] dark:text-slate-200 font-medium truncate">
                  {combo.noun.english}
                </p>
              </div>

              {/* Middle Connector: PARTICLE */}
              <div className="col-span-1 flex flex-col items-center justify-center">
                <span 
                  translate="no" 
                  className="notranslate flex h-7 w-7 items-center justify-center rounded-full bg-[#E8633A] text-white dark:bg-white dark:text-[#111111] font-jp font-black text-xs shadow-xs"
                  title={`Particle: ${activeParticle?.role || 'connector'}`}
                >
                  {activeParticle?.symbol || 'を'}
                </span>
                <span className="text-[8px] font-bold text-[#111111] dark:text-white uppercase mt-0.5">
                  {activeParticle?.romaji || 'o'}
                </span>
              </div>

              {/* Right Block: ACTION VERB */}
              <div className="col-span-5 rounded-lg bg-white dark:bg-[#141416] border border-black/10 dark:border-white/15 p-2 space-y-0.5">
                <div className="flex items-center justify-between text-[9px]">
                  <span className="font-extrabold text-[#3d3a44] dark:text-slate-200 uppercase tracking-wider">Verb</span>
                  <button
                    onClick={() => handlePlayAudio(activeVerb.word, `verb-${activeVerb.word}`)}
                    className={`p-1 rounded-md transition-colors ${
                      playingId === `verb-${activeVerb.word}`
                        ? 'bg-[#E8633A] text-white dark:bg-white dark:text-[#111111]'
                        : 'text-[#6a6670] hover:text-[#111111] dark:hover:text-white'
                    }`}
                    title="Pronounce Verb"
                  >
                    <Volume2 className="h-3 w-3" />
                  </button>
                </div>
                <div className="text-[10px] font-jp font-bold text-[#3d3a44] dark:text-slate-200 truncate">
                  {activeVerb.reading}
                </div>
                <div translate="no" className="notranslate text-sm font-jp font-black text-[#111111] dark:text-white truncate">
                  {activeVerb.word}
                </div>
                <p className="text-[10px] text-[#111111] dark:text-slate-200 font-medium truncate">
                  {activeVerb.english}
                </p>
              </div>

            </div>
          </div>

          {/* 3. Combined Resulting Sentence Box */}
          <div className="rounded-xl border border-black/10 dark:border-white/15 bg-gradient-to-br from-[#f7f4f7] dark:from-white/5 via-white to-white dark:from-[#080d1f] dark:via-[#141416] dark:to-[#141416] p-2.5 space-y-1.5">
            <div className="flex items-center justify-between text-[10px]">
              <span className="font-extrabold text-[#111111] dark:text-slate-200 uppercase tracking-wider flex items-center gap-1">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#E8633A] text-white" />
                Formed Sentence
              </span>
              <button
                onClick={() => handlePlayAudio(activePhrase, `phrase-${activePhrase}`)}
                className="text-[#111111] dark:text-white hover:underline flex items-center gap-0.5 font-bold cursor-pointer"
                title="Hear sentence in calm native Japanese female voice"
              >
                <Volume2 className="h-3 w-3" />
                <span>Hear Audio</span>
              </button>
            </div>

            {/* Formed Phrase Banner */}
            <div className="flex items-center justify-between rounded-lg bg-[#f7f4f7] dark:bg-white/10 border border-black/10 dark:border-white/15/60 dark:border-white/15 px-2.5 py-1.5">
              <span translate="no" className="notranslate font-jp text-xs font-black text-[#111111] dark:text-white">
                {activePhrase}
              </span>
              <span className="text-[10px] font-bold text-[#111111] dark:text-slate-200">
                "{activePhraseEnglish}"
              </span>
            </div>

            {/* Context Natural Sentence */}
            <div className="pt-0.5 space-y-0.5">
              <p className="text-xs font-semibold text-[#111111] dark:text-white font-jp leading-snug">
                {combo.naturalSentence.japanese}
              </p>
              {showRomaji && (
                <p className="text-[10px] text-[#111111] dark:text-slate-200 font-mono">
                  {combo.naturalSentence.romaji}
                </p>
              )}
              <p className="text-[10px] text-[#111111] dark:text-slate-200 font-medium">
                "{combo.naturalSentence.english}"
              </p>
            </div>
          </div>

          {/* 4. Alternate Verbs to Pair with this Noun */}
          {combo.altVerbs && combo.altVerbs.length > 0 && (
            <div className="space-y-1">
              <span className="text-[9px] font-extrabold uppercase tracking-wider text-[#111111] dark:text-slate-200">
                Other Actions with {combo.noun.word}:
              </span>
              <div className="flex items-center gap-1 overflow-x-auto scrollbar-none pb-0.5">
                {combo.altVerbs.map((alt) => {
                  const isSelected = activeVerb.word === alt.word;
                  return (
                    <button
                      key={alt.word}
                      onClick={() => setSelectedVerbOverride(alt)}
                      className={`rounded-md px-2 py-0.5 text-[10px] font-bold transition-all border whitespace-nowrap ${
                        isSelected
                          ? 'bg-[#E8633A] text-white dark:bg-white dark:text-[#111111] border-[#E8633A]'
                          : 'bg-[#f7f4f7] dark:bg-white/10 border-black/10 dark:border-white/15 text-[#111111] dark:text-slate-200 hover:bg-[#efeaf0] dark:hover:bg-white/10 dark:hover:bg-indigo-900'
                      }`}
                    >
                      {alt.word} ({alt.english.replace('to ', '')})
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* 5. Save Combo to Flashcard Deck Button */}
          <div className="flex items-center gap-2 pt-0.5">
            <button
              onClick={handleSaveToDeck}
              disabled={isSavedToSRS}
              className={`flex-1 flex items-center justify-center gap-1.5 rounded-xl py-2 px-3 text-xs font-bold transition-all border ${
                isSavedToSRS
                  ? 'bg-[#f4f1f6] dark:bg-white/10 border-black/10 text-[#3d3a44] dark:text-slate-200'
                  : 'bg-[#f7f4f7] hover:bg-[#efeaf0] dark:hover:bg-white/10 dark:bg-white/10 dark:hover:bg-white/10 text-[#111111] dark:text-slate-200 border-black/10 dark:border-white/15 cursor-pointer'
              }`}
            >
              {isSavedToSRS ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#6a6670]" />
                  <span>Saved Pair to Deck!</span>
                </>
              ) : (
                <>
                  <Bookmark className="h-3.5 w-3.5 text-[#111111] dark:text-white" />
                  <span>Save Pair to Deck</span>
                </>
              )}
            </button>
          </div>

          {/* 6. Studio Link */}
          <button
            onClick={() => setActiveTab('wordforge')}
            className="w-full flex items-center justify-between pt-1 text-[11px] font-bold text-[#111111] dark:text-white hover:text-[#111111] dark:hover:text-white dark:hover:text-[#55505c] dark:text-slate-300 group cursor-pointer"
          >
            <span>Sentence Forge Studio (22,443 Words)</span>
            <ChevronRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
          </button>

        </div>
      )}

    </div>
  );
}
