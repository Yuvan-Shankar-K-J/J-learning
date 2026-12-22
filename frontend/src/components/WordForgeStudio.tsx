'use client';

import { useState, useEffect, useCallback } from 'react';
import { useAppStore } from '@/shared/lib/store';
import { playJapaneseAudio } from '@/shared/lib/sound';
import { buildDynamicCombinedSentence, getRealExampleSentences } from '@/shared/lib/sentence-engine';
import { 
  Puzzle, 
  Sparkles, 
  Volume2, 
  RotateCw, 
  Bookmark, 
  BookmarkCheck, 
  Search, 
  Check, 
  BookOpen, 
  ChevronRight,
  Copy
} from 'lucide-react';
import { ForgedWord } from './DailyWordWidget';


interface CategoryTab {
  id: 'all' | 'nouns' | 'actions' | 'adjectives' | 'expressions';
  label: string;
  jpLabel: string;
  count: string;
  color: string;
}

const CATEGORIES: CategoryTab[] = [
  { id: 'all', label: 'All Words', jpLabel: '全語彙', count: '6,529', color: 'from-[#f7f4f7] dark:from-white/5 to-[#f4f1f6] dark:to-white/5' },
  { id: 'nouns', label: 'Nouns', jpLabel: '名詞', count: '2,500', color: 'from-[#f7f4f7] dark:from-white/5 to-[#f4f1f6] dark:to-white/5' },
  { id: 'actions', label: 'Actions / Verbs', jpLabel: '動詞', count: '1,635', color: 'from-[#f7f4f7] dark:from-white/5 to-[#f4f1f6] dark:to-white/5' },
  { id: 'adjectives', label: 'Adjectives', jpLabel: '形容詞', count: '1,205', color: 'from-[#f7f4f7] dark:from-white/5 to-[#f4f1f6] dark:to-white/5' },
  { id: 'expressions', label: 'Expressions & Adverbs', jpLabel: '表現・副詞', count: '1,189', color: 'from-[#f7f4f7] dark:from-white/5 to-[#f4f1f6] dark:to-white/5' },
];

export default function WordForgeStudio() {
  const { 
    selectedLevel, 
    setSelectedLevel, 
    showRomaji, 
    recordReview, 
    recordActivity 
  } = useAppStore();

  const [activeCategory, setActiveCategory] = useState<'all' | 'nouns' | 'actions' | 'adjectives' | 'expressions'>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [debouncedQuery, setDebouncedQuery] = useState<string>('');
  const [words, setWords] = useState<ForgedWord[]>([]);
  const [totalCount, setTotalCount] = useState<number>(6529);
  const [categoryCounts, setCategoryCounts] = useState<{
    total?: number;
    nouns?: number;
    actions?: number;
    adjectives?: number;
    expressions?: number;
  }>({
    total: 6529,
    nouns: 2500,
    actions: 1635,
    adjectives: 1205,
    expressions: 1189
  });
  const [selectedWord, setSelectedWord] = useState<ForgedWord | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [pageOffset, setPageOffset] = useState<number>(0);
  const [hasMore, setHasMore] = useState<boolean>(true);
  const [isCopied, setIsCopied] = useState<boolean>(false);
  const [savedWords, setSavedWords] = useState<Set<string>>(new Set());
  const [activeAudioId, setActiveAudioId] = useState<string | null>(null);
  const [activeOverride, setActiveOverride] = useState<any | null>(null);

  // Auto-reset alternate override on word or filter switch
  useEffect(() => {
    setActiveOverride(null);
  }, [selectedWord?.id, activeCategory, selectedLevel]);

  // Debounce search input
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedQuery(searchQuery);
      setPageOffset(0);
    }, 250);
    return () => clearTimeout(handler);
  }, [searchQuery]);

  // Fetch words from API
  const fetchWords = useCallback(async (isAppend = false) => {
    setIsLoading(true);
    try {
      const params = new URLSearchParams();
      params.set('type', activeCategory);
      if (selectedLevel !== 'ALL') {
        params.set('level', selectedLevel);
      }
      if (debouncedQuery.trim()) {
        params.set('q', debouncedQuery.trim());
      }
      params.set('limit', '24');
      params.set('offset', isAppend ? String(pageOffset) : '0');

      const res = await fetch(`/api/words?${params.toString()}`);
      if (res.ok) {
        const data = await res.json();
        const items: ForgedWord[] = data.items || [];
        setTotalCount(data.total || 0);
        setHasMore(data.hasMore || false);
        if (data.counts) {
          setCategoryCounts(data.counts);
        }

        if (isAppend) {
          setWords((prev) => [...prev, ...items]);
        } else {
          setWords(items);
          if (items.length > 0) {
            setSelectedWord(items[0]);
          } else {
            setSelectedWord(null);
          }
        }
      }
    } catch (err) {
      console.warn('Failed to load words:', err);
    } finally {
      setIsLoading(false);
    }
  }, [activeCategory, selectedLevel, debouncedQuery, pageOffset]);

  useEffect(() => {
    fetchWords(pageOffset > 0);
  }, [fetchWords, pageOffset]);

  // Reset offset on filter changes
  const handleCategoryChange = (cat: typeof activeCategory) => {
    setActiveCategory(cat);
    setPageOffset(0);
  };


  const handleShuffle = async () => {
    setIsLoading(true);
    try {
      const params = new URLSearchParams();
      params.set('type', activeCategory);
      if (selectedLevel !== 'ALL') params.set('level', selectedLevel);
      params.set('limit', '24');
      params.set('shuffle', 'true');

      const res = await fetch(`/api/words?${params.toString()}`);
      if (res.ok) {
        const data = await res.json();
        const items = data.items || [];
        setWords(items);
        if (items.length > 0) setSelectedWord(items[0]);
      }
    } catch (e) {
      console.warn(e);
    } finally {
      setIsLoading(false);
    }
  };

  const handlePlayAudio = (text: string, id: string) => {
    setActiveAudioId(id);
    playJapaneseAudio(text);
    setTimeout(() => {
      setActiveAudioId((current) => (current === id ? null : current));
    }, 1500);
  };

  const handleSaveToDeck = (word: ForgedWord) => {
    recordReview(
      word.id,
      'vocab',
      `${word.word} (${word.reading})`,
      `${word.meanings.join(', ')} — Ex: ${word.exampleJapanese}`,
      word.romaji,
      4
    );
    recordActivity({
      tab: 'wordforge',
      itemTitle: word.word,
      itemId: word.id,
      level: word.jlpt !== 'ALL' ? (word.jlpt as any) : undefined
    });
    setSavedWords((prev) => new Set(prev).add(word.id));
  };

  const handleCopySentence = (sentence: string) => {
    navigator.clipboard.writeText(sentence);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      
      {/* 1. Header Banner (Desktop only to keep mobile compact) */}
      <div className="hidden lg:block relative overflow-hidden rounded-3xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#141416] p-6 text-[#111111] dark:text-white shadow-xs">
        <div className="absolute -right-16 -top-16 h-72 w-72 rounded-full bg-black/5 dark:bg-white/10 blur-3xl pointer-events-none" />
        <div className="absolute right-12 bottom-0 opacity-10 pointer-events-none text-9xl font-jp font-black text-[#55505c] dark:text-slate-300">
          語彙
        </div>

        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full bg-black/5 dark:bg-white/10 border border-black/10 dark:border-white/15 px-3 py-1 text-xs font-bold text-[#55505c] dark:text-slate-300 mb-3">
            <Puzzle className="h-3.5 w-3.5 text-[#111111] dark:text-white" />
            <span>Make a sentence</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-black tracking-tight flex items-center gap-3">
            <span>Make sentences</span>
            <span className="font-jp text-[#111111] dark:text-white text-xl sm:text-2xl font-light">文型結合道場</span>
          </h1>

          <p className="mt-2 text-sm sm:text-base text-[#6a6670] leading-relaxed font-medium">
            Choose words and make a Japanese sentence. Then listen to it.
          </p>

          {/* Quick Metrics Bar */}
          <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-4 border-t border-indigo-900/60">
            <div className="rounded-xl bg-white/5 border border-white/10 p-2.5 backdrop-blur-xs">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#6a6670] block">Total Database</span>
              <span className="text-lg font-black text-white">22,443 Words</span>
            </div>
            <div className="rounded-xl bg-white/5 border border-white/10 p-2.5 backdrop-blur-xs">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#6a6670] block">Nouns (名詞)</span>
              <span className="text-lg font-black text-[#6a6670]">17,486 Words</span>
            </div>
            <div className="rounded-xl bg-white/5 border border-white/10 p-2.5 backdrop-blur-xs">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#6a6670] block">Actions (動詞)</span>
              <span className="text-lg font-black text-[#111111] dark:text-white">Action words</span>
            </div>
            <div className="rounded-xl bg-white/5 border border-white/10 p-2.5 backdrop-blur-xs">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#6a6670] block">Sentence Audio</span>
              <span className="text-lg font-black text-[#6a6670]">Female Voice</span>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Interactive Sentence Combiner Sandbox (Featured Word) */}
      {selectedWord && (() => {
        const combo = selectedWord.combo;
        const comboType = combo?.comboType || 'noun-verb';

        // 1. Establish left item, connector, and right item
        let displayLeft = combo?.leftItem || {
          label: 'Target Noun (名詞)',
          word: selectedWord.word,
          reading: selectedWord.reading,
          romaji: selectedWord.romaji,
          english: selectedWord.meanings[0] || 'word',
          jlpt: selectedWord.jlpt
        };

        let displayConnector = combo?.connector || {
          symbol: combo?.particle?.symbol || 'を',
          romaji: combo?.particle?.romaji || 'o',
          role: combo?.particle?.role || 'direct object'
        };

        let displayRight = combo?.rightItem || {
          label: 'Action Verb (動詞)',
          word: combo?.verb?.word || '使う',
          reading: combo?.verb?.reading || 'つかう',
          romaji: combo?.verb?.romaji || 'tsukau',
          english: combo?.verb?.english || 'to use',
          jlpt: combo?.verb?.jlpt || 'N5'
        };

        let activePhrase = combo?.formedPhrase || selectedWord.word;
        let activePhraseEnglish = combo?.formedPhraseEnglish || selectedWord.meanings[0];

        // 2. Handle interactive alternative overrides
        if (activeOverride) {
          if (comboType === 'verb-noun') {
            displayLeft = {
              label: 'Object / Destination (目的語・対象)',
              word: activeOverride.word,
              reading: activeOverride.reading,
              romaji: activeOverride.romaji,
              english: activeOverride.english,
              jlpt: selectedWord.jlpt
            };
            activePhrase = `${activeOverride.word}${displayConnector.symbol}${displayRight.word}`;
            activePhraseEnglish = `${displayRight.english} ${activeOverride.english}`;
          } else if (comboType === 'adj-noun') {
            displayRight = {
              label: 'Modified Noun (修飾される名詞)',
              word: activeOverride.word,
              reading: activeOverride.reading,
              romaji: activeOverride.romaji,
              english: activeOverride.english,
              jlpt: 'N5'
            };
            const connSym = displayConnector.symbol === '（直接）' ? '' : displayConnector.symbol;
            activePhrase = `${displayLeft.word}${connSym}${activeOverride.word}`;
            activePhraseEnglish = `${displayLeft.english} ${activeOverride.english}`;
          } else {
            // noun-verb or adv-verb: override the right item (the action)
            displayRight = {
              label: 'Action Verb (動詞)',
              word: activeOverride.word,
              reading: activeOverride.reading,
              romaji: activeOverride.romaji,
              english: activeOverride.english,
              jlpt: 'N5'
            };
            if (activeOverride.connectorSymbol) {
              displayConnector = {
                symbol: activeOverride.connectorSymbol,
                romaji: activeOverride.connectorRomaji || 'o',
                role: activeOverride.connectorRole || 'direct object'
              };
            }
            const conn = (displayConnector.symbol === '（修飾）' || displayConnector.symbol === '（直接）') ? ' ' : displayConnector.symbol;
            activePhrase = `${displayLeft.word}${conn}${activeOverride.word}`;
            activePhraseEnglish = `${activeOverride.english} ${displayLeft.english}`;
          }
        }

        const alternatives = combo?.alternatives || combo?.altVerbs || [];
        const alternativesLabel = combo?.alternativesLabel || 'Pair with Other Options:';

        const dynamicCombinedSentence = (!activeOverride && combo?.naturalSentence)
          ? combo.naturalSentence
          : buildDynamicCombinedSentence(
              displayLeft.word,
              displayLeft.reading,
              displayConnector.symbol,
              displayRight.word,
              displayRight.english,
              combo?.isVerbFocus,
              selectedWord.meanings[0]
            );
        const allWordRealExamples = getRealExampleSentences({
          word: selectedWord.word,
          reading: selectedWord.reading,
          romaji: selectedWord.romaji,
          meanings: selectedWord.meanings,
          partOfSpeech: selectedWord.partOfSpeech,
          categoryTitle: selectedWord.category,
          exampleSentences: selectedWord.additionalSentences && selectedWord.additionalSentences.length > 0
            ? selectedWord.additionalSentences
            : undefined
        });
        const contextualExtras = allWordRealExamples.slice(1, 3);

        return (
          <div className="rounded-3xl border-2 border-black/10 dark:border-white/15 bg-gradient-to-br from-white via-transparent to-white dark:from-[#141416] dark:via-[#141416] dark:to-[#141416] p-6 sm:p-7 shadow-lg shadow-xs transition-all">
            
            {/* Top metadata tags */}
            <div className="flex items-center justify-between gap-2 flex-wrap mb-4 pb-3 border-b border-black/10 dark:border-white/15">
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-[#f4f1f6] dark:bg-white/10 border border-black/10 dark:border-white/15 px-2.5 py-0.5 text-xs font-black text-[#111111] dark:text-white">
                  JLPT {selectedWord.jlpt}
                </span>
                <span className="rounded-full bg-[#f7f4f7] dark:bg-white/10 border border-black/10 dark:border-white/15 px-2.5 py-0.5 text-xs font-bold text-[#111111] dark:text-slate-200">
                  {selectedWord.category.toUpperCase()} • {selectedWord.partOfSpeech}
                </span>
              </div>
              <div className="text-xs font-extrabold uppercase tracking-wider text-[#111111] dark:text-white flex items-center gap-1.5">
                <Puzzle className="h-4 w-4" />
                <span>Dynamic Sentence Combiner</span>
              </div>
            </div>

            {/* DUAL WORD BLOCK PAIRING */}
            <div className="rounded-2xl border border-black/10 dark:border-white/15 bg-[#f7f4f7] dark:bg-[#1a1a1d] p-4 sm:p-5">
              <div className="grid grid-cols-1 md:grid-cols-11 items-center gap-3">
                
                {/* Left Block */}
                <div className="md:col-span-5 rounded-2xl bg-white dark:bg-[#141416] border border-black/10 dark:border-white/15 p-4 space-y-1 shadow-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-black uppercase tracking-wider text-[#3d3a44] dark:text-slate-200 bg-[#f7f4f7] dark:bg-white/10 px-2 py-0.5 rounded-md border border-black/10 dark:border-white/15">
                      {displayLeft.label}
                    </span>
                    <button
                      onClick={() => handlePlayAudio(displayLeft.word, `left-${displayLeft.word}`)}
                      className={`p-2 rounded-xl transition-all ${
                        activeAudioId === `left-${displayLeft.word}`
                          ? 'bg-[#E8633A] text-white dark:bg-white dark:text-[#111111] scale-95'
                          : 'bg-[#f7f4f7] dark:bg-white/10 text-[#3d3a44] dark:text-slate-200 hover:bg-[#E8633A] hover:text-white'
                      }`}
                      title={`Pronounce ${displayLeft.word}`}
                    >
                      <Volume2 className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="text-xs font-jp font-bold text-[#3d3a44] dark:text-slate-200 pt-1">
                    {displayLeft.reading}
                  </div>
                  <h2 translate="no" className="notranslate text-2xl sm:text-3xl font-black font-jp text-[#111111] dark:text-white">
                    {displayLeft.word}
                  </h2>
                  {showRomaji && (
                    <div className="text-xs font-mono text-[#111111] dark:text-slate-200">
                      {displayLeft.romaji}
                    </div>
                  )}
                  <p className="text-xs font-medium text-[#111111] dark:text-slate-200 pt-1">
                    "{displayLeft.english}"
                  </p>
                </div>

                {/* Center Connector: PARTICLE or DIRECT MODIFIER */}
                <div className="md:col-span-1 flex flex-row md:flex-col items-center justify-center py-2 md:py-0">
                  <span 
                    translate="no" 
                    className="notranslate flex h-11 w-11 items-center justify-center rounded-full bg-[#E8633A] text-white dark:bg-white dark:text-[#111111] font-jp font-black text-base sm:text-lg shadow-md shadow-black/10 ring-4 ring-black/10 dark:ring-white/20 text-center px-1"
                    title={`Role: ${displayConnector.role}`}
                  >
                    {displayConnector.symbol.length > 2 ? '結合' : displayConnector.symbol}
                  </span>
                  <span className="text-[10px] font-bold text-[#111111] dark:text-white uppercase mt-1 truncate max-w-[70px] text-center">
                    {displayConnector.symbol.length > 2 ? displayConnector.symbol : displayConnector.romaji}
                  </span>
                </div>

                {/* Right Block */}
                <div className="md:col-span-5 rounded-2xl bg-white dark:bg-[#141416] border border-black/10 dark:border-white/15 p-4 space-y-1 shadow-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-black uppercase tracking-wider text-[#3d3a44] dark:text-slate-200 bg-[#f7f4f7] dark:bg-white/10 px-2 py-0.5 rounded-md border border-black/10 dark:border-white/15">
                      {displayRight.label}
                    </span>
                    <button
                      onClick={() => handlePlayAudio(displayRight.word, `right-${displayRight.word}`)}
                      className={`p-2 rounded-xl transition-all ${
                        activeAudioId === `right-${displayRight.word}`
                          ? 'bg-[#E8633A] text-white dark:bg-white dark:text-[#111111] scale-95'
                          : 'bg-[#f7f4f7] dark:bg-white/10 text-[#3d3a44] dark:text-slate-200 hover:bg-[#E8633A] hover:text-white'
                      }`}
                      title={`Pronounce ${displayRight.word}`}
                    >
                      <Volume2 className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="text-xs font-jp font-bold text-[#3d3a44] dark:text-slate-200 pt-1">
                    {displayRight.reading}
                  </div>
                  <h2 translate="no" className="notranslate text-2xl sm:text-3xl font-black font-jp text-[#111111] dark:text-white">
                    {displayRight.word}
                  </h2>
                  {showRomaji && (
                    <div className="text-xs font-mono text-[#111111] dark:text-slate-200">
                      {displayRight.romaji}
                    </div>
                  )}
                  <p className="text-xs font-medium text-[#111111] dark:text-slate-200 pt-1">
                    "{displayRight.english}"
                  </p>
                </div>

              </div>

              {/* Alternate Options Switcher */}
              {alternatives && alternatives.length > 0 && (
                <div className="mt-3.5 pt-3 border-t border-black/10 dark:border-white/15 flex items-center gap-2 flex-wrap">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#111111] dark:text-slate-200">
                    {alternativesLabel}
                  </span>
                  {alternatives.map((alt) => {
                    const isSelected = activeOverride ? activeOverride.word === alt.word : false;
                    return (
                      <button
                        key={alt.word}
                        onClick={() => setActiveOverride(isSelected ? null : alt)}
                        className={`rounded-lg px-2.5 py-1 text-xs font-bold transition-all border ${
                          isSelected
                            ? 'bg-[#E8633A] text-white dark:bg-white dark:text-[#111111] border-[#E8633A] shadow-xs ring-2 ring-black/10 dark:ring-white/20'
                            : 'bg-white dark:bg-[#141416] border-black/10 dark:border-white/15 text-[#111111] dark:text-slate-200 hover:border-[#111111] dark:hover:border-white'
                        }`}
                      >
                        {alt.word} ({alt.english.replace('to ', '')})
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* COMBINED RESULTING SENTENCE BANNER */}
            <div className="mt-5 rounded-2xl border border-black/10 dark:border-white/15/80 dark:border-white/15 bg-gradient-to-r from-[#f7f4f7] dark:from-white/5 via-transparent to-white dark:from-rose-950/20 dark:via-[#141416] dark:to-[#141416] p-4 sm:p-5 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black uppercase tracking-wider text-[#111111] dark:text-white flex items-center gap-1.5">
                  <Sparkles className="h-4 w-4" />
                  <span>Formed Sentence Combination</span>
                </span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleCopySentence(activePhrase)}
                    className="flex items-center gap-1 text-[11px] font-bold text-[#3d3a44] dark:text-slate-200 hover:text-[#111111] dark:hover:text-white"
                  >
                    {isCopied ? <Check className="h-3 w-3 text-[#6a6670]" /> : <Copy className="h-3 w-3" />}
                    <span>{isCopied ? 'Copied' : 'Copy'}</span>
                  </button>
                  <button
                    onClick={() => handlePlayAudio(activePhrase, `phrase-${activePhrase}`)}
                    className={`flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition-all ${
                      activeAudioId === `phrase-${activePhrase}`
                        ? 'bg-[#E8633A] text-white dark:bg-white dark:text-[#111111]'
                        : 'bg-[#f7f4f7] dark:bg-white/10 text-[#3d3a44] dark:text-slate-200 hover:bg-[#E8633A] hover:text-white'
                    }`}
                  >
                    <Volume2 className="h-4 w-4" />
                    <span>Listen Combo</span>
                  </button>
                </div>
              </div>

              <div className="flex items-baseline gap-3 flex-wrap">
                <span translate="no" className="notranslate text-xl sm:text-2xl font-black font-jp text-[#111111] dark:text-white">
                  {activePhrase}
                </span>
                <span className="text-sm font-bold text-[#111111] dark:text-white">
                  "{activePhraseEnglish}"
                </span>
              </div>

              {/* Complete Context Example Sentence */}
              <div className="pt-2.5 border-t border-black/10 dark:border-white/15 space-y-1.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#111111] dark:text-slate-200">
                      Where you might hear it:
                    </span>
                    {dynamicCombinedSentence.contextNote && (
                      <span className="rounded bg-[#f4f1f6] dark:bg-white/10 px-1.5 py-0.5 text-[9px] font-bold text-[#111111] dark:text-white border border-black/10 dark:border-white/15/50 dark:border-white/15">
                        {dynamicCombinedSentence.contextNote}
                      </span>
                    )}
                  </div>
                  <button
                    onClick={() => handlePlayAudio(dynamicCombinedSentence.japanese, `sent-${selectedWord.id}`)}
                    className="text-[11px] font-bold text-[#111111] dark:text-white hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <Volume2 className="h-3 w-3" />
                    <span>Hear Full Sentence</span>
                  </button>
                </div>
                <p translate="no" className="notranslate text-sm sm:text-base font-bold font-jp text-[#111111] dark:text-white leading-relaxed">
                  {dynamicCombinedSentence.japanese}
                </p>
                {showRomaji && (
                  <p className="text-xs font-mono text-[#111111] dark:text-slate-200">
                    {dynamicCombinedSentence.romaji}
                  </p>
                )}
                <p className="text-xs font-medium text-[#111111] dark:text-slate-200">
                  "{dynamicCombinedSentence.english}"
                </p>
                {dynamicCombinedSentence.literalBreakdown && (
                  <p className="text-[11px] text-[#6a6670] italic pt-1 border-t border-black/10 dark:border-white/15">
                    <strong>Breakdown:</strong> {dynamicCombinedSentence.literalBreakdown}
                  </p>
                )}
              </div>
            </div>

            {/* Additional Authentic Situational Examples */}
            {contextualExtras.length > 0 && (
              <div className="mt-4 rounded-2xl border border-black/10 dark:border-white/15 bg-white/80 dark:bg-[#141416] p-4 space-y-3">
                <div className="flex items-center justify-between text-xs font-bold text-[#111111] dark:text-slate-200">
                  <span className="flex items-center gap-1.5">
                    <BookOpen className="h-3.5 w-3.5 text-[#6a6670]" />
                    <span>More Natural Situational Usages of "{selectedWord.word}":</span>
                  </span>
                  <span className="text-[10px] text-[#6a6670] font-normal">Authentic native phrasing</span>
                </div>
                <div className="grid grid-cols-1 gap-2.5">
                  {contextualExtras.map((extra, idx) => (
                    <div key={idx} className="rounded-xl border border-black/5 dark:border-white/15 bg-[#f7f4f7] dark:bg-[#1a1a1d]/40 p-3 space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold text-[#3d3a44] dark:text-slate-200 bg-[#f7f4f7] dark:bg-white/10 px-2 py-0.5 rounded border border-black/10 dark:border-white/15">
                          {extra.contextNote || 'Daily Context'}
                        </span>
                        <button
                          onClick={() => handlePlayAudio(extra.japanese, `extra-${selectedWord.id}-${idx}`)}
                          className="text-[#6a6670] hover:text-[#111111] dark:hover:text-white p-1"
                        >
                          <Volume2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <p translate="no" className="notranslate text-xs sm:text-sm font-bold font-jp text-[#111111] dark:text-white">
                        {extra.japanese}
                      </p>
                      {showRomaji && (
                        <p className="text-[11px] font-mono text-[#111111] dark:text-slate-200">
                          {extra.romaji}
                        </p>
                      )}
                      <p className="text-xs text-[#111111] dark:text-slate-200 font-medium">
                        "{extra.english}"
                      </p>
                      {extra.literalBreakdown && (
                        <p className="text-[10px] text-[#6a6670] italic pt-0.5">
                          <strong>Breakdown:</strong> {extra.literalBreakdown}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Action Bar */}
            <div className="mt-4 flex items-center justify-end gap-3">
              <button
                onClick={() => handleSaveToDeck(selectedWord)}
                disabled={savedWords.has(selectedWord.id)}
                className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-black transition-all ${
                  savedWords.has(selectedWord.id)
                    ? 'bg-[#f4f1f6] dark:bg-white/10 border border-black/10 text-[#3d3a44] dark:text-slate-200'
                    : 'bg-[#f7f4f7] hover:bg-indigo-200 dark:bg-white/10 dark:hover:bg-indigo-900 text-[#111111] dark:text-slate-200 border border-black/10 dark:border-white/15'
                }`}
              >
                {savedWords.has(selectedWord.id) ? (
                  <>
                    <BookmarkCheck className="h-4 w-4 text-[#6a6670]" />
                    <span>Saved Sentence Pair to SRS!</span>
                  </>
                ) : (
                  <>
                    <Bookmark className="h-4 w-4 text-[#3d3a44] dark:text-slate-200" />
                    <span>Save Sentence Pair to Flashcards</span>
                  </>
                )}
              </button>
            </div>

          </div>
        );
      })()}

      {/* 3. Controls & Filter Bar */}
      <div className="rounded-2xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#141416] p-4 shadow-sm space-y-4">
        
        {/* Category Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => handleCategoryChange(cat.id)}
                className={`flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-bold whitespace-nowrap transition-all border ${
                  isActive
                    ? 'bg-[#E8633A] text-white dark:bg-white dark:text-[#111111] border-[#E8633A] shadow-sm shadow-black/10'
                    : 'border-black/10 dark:border-white/15 bg-[#f7f4f7] dark:bg-white/10 text-[#111111] dark:text-slate-200 hover:bg-[#efeaf0] dark:hover:bg-white/10 dark:hover:bg-white/10'
                }`}
              >
                <span>{cat.label}</span>
                <span className={`text-[10px] rounded-full px-2 py-0.5 font-extrabold ${
                  isActive ? 'bg-white/20 text-white' : 'bg-[#f7f4f7] dark:bg-white/10 text-[#3d3a44] dark:text-slate-200'
                }`}>
                  {categoryCounts[cat.id as keyof typeof categoryCounts]?.toLocaleString() || cat.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Level Filters + Search + Shuffle */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 pt-2 border-t border-black/5 dark:border-white/15">
          
          <span className="px-3 py-1 rounded-full bg-[#f7f4f7] dark:bg-white/10 text-xs font-bold text-[#55505c] dark:text-slate-300 border border-black/5 dark:border-white/10 shrink-0">
            {selectedLevel === 'ALL' ? 'All JLPT Levels' : `JLPT ${selectedLevel}`}
          </span>

          {/* Search Input & Shuffle */}
          <div className="flex items-center gap-2 flex-1 max-w-md">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#6a6670]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Find a word..."
                className="w-full rounded-xl border border-black/10 dark:border-white/15 bg-[#f7f4f7] dark:bg-white/10 pl-9 pr-3 py-1.5 text-xs font-medium text-[#111111] dark:text-white placeholder:text-[#111111] dark:placeholder:text-[#6a6670] focus:outline-none focus:ring-2 focus:ring-[#111111] dark:focus:ring-white"
              />
            </div>

            <button
              onClick={handleShuffle}
              className="flex items-center gap-1.5 rounded-xl border border-black/10 dark:border-white/15 bg-[#f7f4f7] dark:bg-white/10 px-3 py-1.5 text-xs font-bold text-[#111111] dark:text-slate-200 hover:bg-[#efeaf0] dark:hover:bg-white/10 dark:hover:bg-indigo-900 transition-colors"
              title="Shuffle & pick random words"
            >
              <RotateCw className="h-3.5 w-3.5 text-[#111111] dark:text-white" />
              <span>Shuffle</span>
            </button>
          </div>

        </div>

      </div>

      {/* 4. Words Catalog Grid (22,443 database) */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="text-xs font-extrabold uppercase tracking-wider text-[#111111] dark:text-slate-200 flex items-center gap-2">
            <span>Word Forge Catalog</span>
            <span className="rounded-full bg-[#f7f4f7] dark:bg-white/10 px-2 py-0.5 text-[10px] font-bold text-[#3d3a44] dark:text-slate-200">
              Showing {words.length} of {totalCount.toLocaleString()} words
            </span>
          </div>
        </div>

        {isLoading && words.length === 0 ? (
          <div className="rounded-3xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#141416] p-12 text-center">
            <RotateCw className="h-8 w-8 text-[#111111] dark:text-white animate-spin mx-auto mb-3" />
            <p className="text-sm font-bold text-[#111111] dark:text-white">Connecting to 22,443 Word Database...</p>
            <p className="text-xs text-[#111111] dark:text-slate-200 mt-1">Applying sentence formulas & context audio</p>
          </div>
        ) : words.length === 0 ? (
          <div className="rounded-3xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#141416] p-12 text-center space-y-3">
            <Puzzle className="h-10 w-10 text-[#6a6670] mx-auto" />
            <h3 className="text-base font-bold text-[#111111] dark:text-white">No words found for this filter</h3>
            <p className="text-xs text-[#111111] dark:text-slate-200 max-w-sm mx-auto">
              Try switching JLPT level to ALL or clearing your search query.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedLevel('ALL');
                setActiveCategory('all');
              }}
              className="rounded-xl bg-[#E8633A] text-white dark:bg-white dark:text-[#111111] px-4 py-2 text-xs font-bold"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {words.map((word) => {
              const isSelected = selectedWord?.id === word.id;

              return (
                <div
                  key={word.id}
                  onClick={() => {
                    setSelectedWord(word);
                    setActiveOverride(null);
                  }}
                  className={`group relative cursor-pointer rounded-2xl border p-4 transition-all duration-200 ${
                    isSelected
                      ? 'border-[#E8633A] bg-[#f7f4f7]/40 dark:bg-white/10 shadow-md shadow-black/5'
                      : 'border-black/10 dark:border-white/15 bg-white dark:bg-[#141416] hover:border-[#111111]/40 dark:hover:border-white/40 dark:hover:border-black/10 hover:shadow-sm'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="space-y-0.5">
                      <div className="text-[11px] font-jp font-bold text-[#111111] dark:text-white dark:text-white">
                        {word.reading}
                      </div>
                      <h4 translate="no" className="notranslate text-xl font-black font-jp text-[#111111] dark:text-white">
                        {word.word}
                      </h4>
                      {showRomaji && (
                        <div className="text-[10px] font-mono text-[#111111] dark:text-slate-200">
                          {word.romaji}
                        </div>
                      )}
                    </div>

                    <div className="flex flex-col items-end gap-1.5">
                      <span className="rounded-md bg-[#f4f1f6] dark:bg-white/10 text-[#111111] dark:text-white text-[10px] font-black px-1.5 py-0.5">
                        {word.jlpt}
                      </span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handlePlayAudio(word.word, `card-${word.id}`);
                        }}
                        className="p-1.5 rounded-lg bg-[#f7f4f7] dark:bg-white/10 text-[#3d3a44] dark:text-slate-200 hover:bg-[#E8633A] hover:text-white transition-colors"
                        title="Listen Audio"
                      >
                        <Volume2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Meanings */}
                  <p className="mt-2 text-xs font-semibold text-[#111111] dark:text-slate-200 line-clamp-1">
                    {word.meanings.join(', ')}
                  </p>

                  {/* Sentence Formula pill */}
                  <div className="mt-2.5 pt-2 border-t border-black/5 dark:border-white/15 flex items-center justify-between text-[11px]">
                    <span translate="no" className="notranslate font-jp text-[11px] font-bold text-[#3d3a44] dark:text-slate-200 truncate max-w-[180px]">
                      {word.formula}
                    </span>
                    <span className="text-[10px] font-bold text-[#111111] dark:text-white flex items-center gap-0.5 group-hover:translate-x-0.5 transition-transform">
                      Forge <ChevronRight className="h-3 w-3" />
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Load More Button */}
        {hasMore && words.length > 0 && (
          <div className="text-center pt-4">
            <button
              onClick={() => setPageOffset((prev) => prev + 24)}
              disabled={isLoading}
              className="rounded-xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#141416] px-6 py-2.5 text-xs font-black text-[#111111] dark:text-slate-200 hover:bg-[#efeaf0] dark:hover:bg-white/10 dark:hover:bg-indigo-950 shadow-sm transition-all"
            >
              {isLoading ? 'Loading more words...' : 'Load 24 More Words'}
            </button>
          </div>
        )}

      </div>

    </div>
  );
}
