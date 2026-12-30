'use client';

import { useState, useEffect, useCallback } from 'react';
import { useAppStore } from '@/shared/lib/store';
import { ReadingPassageEntry, CurriculumCategory } from '@/types';
import readingCategoriesData from '@/lib/data/reading-categories.json';
import { playJapaneseAudio } from '@/shared/lib/sound';
import { 
  Search, 
  ArrowLeft, 
  ChevronLeft, 
  ChevronRight, 
  Volume2, 
  BookOpen, 
  Eye, 
  EyeOff, 
  CheckCircle2, 
  ArrowRight, 
  ChevronDown, 
  Languages, 
  FileText,
  HelpCircle,
  Check,
  X,
  Play
} from 'lucide-react';

const READING_CATEGORIES: CurriculumCategory[] = readingCategoriesData as CurriculumCategory[];

export default function ReadingComprehension() {
  const { 
    selectedLevel, 
    showRomaji, 
    recordActivity 
  } = useAppStore();

  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [selectedChapter, setSelectedChapter] = useState<'ALL' | string>('ALL');
  
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchQuery);
    }, 250);
    return () => clearTimeout(timer);
  }, [searchQuery]);
  
  // Independent toggles for Romaji and English translation (user requested toggle ability)
  const [localShowRomaji, setLocalShowRomaji] = useState(true);
  const [showEnglishTranslation, setShowEnglishTranslation] = useState(true);

  useEffect(() => {
    setLocalShowRomaji(showRomaji);
  }, [showRomaji]);

  // Data fetching state
  const [passages, setPassages] = useState<ReadingPassageEntry[]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [categoryCounts, setCategoryCounts] = useState<Record<string, number>>({});
  const [isLoading, setIsLoading] = useState(true);
  const [pageOffset, setPageOffset] = useState(0);
  const [hasMore, setHasMore] = useState(false);

  // Dedicated Studio Page View State
  const [viewMode, setViewMode] = useState<'catalog' | 'detail'>('catalog');
  const [activePassage, setActivePassage] = useState<ReadingPassageEntry | null>(null);

  // Interactive Quiz State: record user answer per question { [questionNumber]: selectedOption }
  const [quizAnswers, setQuizAnswers] = useState<Record<number, string>>({});
  const [showQuizResults, setShowQuizResults] = useState(false);

  // Fetch paginated reading passages
  const fetchPassages = useCallback(async (reset = false, newOffset = 0) => {
    setIsLoading(true);
    try {
      const params = new URLSearchParams();
      params.set('level', selectedLevel || 'ALL');
      if (selectedChapter !== 'ALL') params.set('chapter', selectedChapter);
      if (debouncedSearch.trim()) params.set('search', debouncedSearch.trim());
      params.set('limit', '30');
      params.set('offset', String(newOffset));

      const res = await fetch(`/api/reading?${params.toString()}`);
      if (res.ok) {
        const data = await res.json();
        if (reset) {
          setPassages(data.items || []);
        } else {
          setPassages(prev => [...prev, ...(data.items || [])]);
        }
        setTotalCount(data.total || 0);
        setCategoryCounts(data.categoryCounts || {});
        setHasMore(data.hasMore || false);
        setPageOffset(newOffset);
      }
    } catch (err) {
      console.error('Error fetching reading passages:', err);
    } finally {
      setIsLoading(false);
    }
  }, [selectedLevel, selectedChapter, debouncedSearch]);

  // Reload when filters change
  useEffect(() => {
    fetchPassages(true, 0);
  }, [fetchPassages]);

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

  const handleOpenDetail = (passage: ReadingPassageEntry) => {
    setActivePassage(passage);
    setQuizAnswers({});
    setShowQuizResults(false);
    setViewMode('detail');
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    recordActivity({
      tab: 'reading',
      itemTitle: `Reading: ${passage.globalNumberStr} ${passage.title}`,
      itemId: passage.id,
      level: passage.jlpt
    });
  };

  const handlePrev = () => {
    if (!activePassage) return;
    const currentIndex = passages.findIndex(p => p.id === activePassage.id);
    if (currentIndex > 0) {
      handleOpenDetail(passages[currentIndex - 1]);
    }
  };

  const handleNext = () => {
    if (!activePassage) return;
    const currentIndex = passages.findIndex(p => p.id === activePassage.id);
    if (currentIndex >= 0 && currentIndex < passages.length - 1) {
      handleOpenDetail(passages[currentIndex + 1]);
    }
  };

  const currentIndex = activePassage ? passages.findIndex(p => p.id === activePassage.id) : -1;

  // Play full passage audio paragraph by paragraph
  const playFullPassage = async (passage: ReadingPassageEntry) => {
    for (const para of passage.paragraphs) {
      playJapaneseAudio(para.japanese);
      await new Promise(r => setTimeout(r, 6000));
    }
  };

  const handleSelectQuizOption = (qNum: number, optionLabel: string) => {
    setQuizAnswers(prev => ({
      ...prev,
      [qNum]: optionLabel
    }));
  };

  return (
    <div className="space-y-6">

      {/* ========================================================================= */}
      {/* SCENARIO A: DEDICATED SEPARATE LONG READING STUDIO PAGE                   */}
      {/* ========================================================================= */}
      {viewMode === 'detail' && activePassage && (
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
              <span>Back to Reading Library</span>
            </button>

            <div className="hidden sm:flex items-center space-x-2 text-xs text-[#111111]">
              <span className="font-bold text-[#111111] dark:text-white">
                {activePassage.globalNumberStr} • {activePassage.categoryNumberStr}
              </span>
              <span>/</span>
              <span>{activePassage.categoryTitle}</span>
            </div>

            {/* Quick Visibility Toggles & Prev/Next */}
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setLocalShowRomaji(!localShowRomaji)}
                className={`px-2.5 py-1.5 rounded-lg border text-xs font-bold transition-colors flex items-center space-x-1 ${
                  localShowRomaji 
                    ? 'border-black/10 bg-[#f7f4f7] dark:bg-white/10 text-[#3d3a44] dark:text-slate-200' 
                    : 'border-black/10 dark:border-white/15 bg-white dark:bg-[#141416] text-[#111111]'
                }`}
                title="Toggle Romaji Visibility"
              >
                {localShowRomaji ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
                <span className="hidden md:inline">Romaji</span>
              </button>

              <button
                onClick={() => setShowEnglishTranslation(!showEnglishTranslation)}
                className={`px-2.5 py-1.5 rounded-lg border text-xs font-bold transition-colors flex items-center space-x-1 ${
                  showEnglishTranslation 
                    ? 'border-black/10 bg-[#f7f4f7] dark:bg-white/10 text-[#3d3a44] dark:text-slate-200' 
                    : 'border-black/10 dark:border-white/15 bg-white dark:bg-[#141416] text-[#111111]'
                }`}
                title="Toggle English Translation Visibility"
              >
                <Languages className="h-3.5 w-3.5" />
                <span className="hidden md:inline">English</span>
              </button>

              <div className="flex items-center space-x-1 pl-1 border-l border-black/10 dark:border-white/15">
                <button
                  onClick={handlePrev}
                  disabled={currentIndex <= 0}
                  className="px-2.5 py-1.5 rounded-lg border border-black/10 dark:border-white/15 bg-[#f7f4f7] dark:bg-white/10 text-xs font-semibold disabled:opacity-30 disabled:cursor-not-allowed hover:bg-[#efeaf0] dark:hover:bg-white/10 transition-colors"
                  title="Previous Passage"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  onClick={handleNext}
                  disabled={currentIndex >= passages.length - 1}
                  className="px-2.5 py-1.5 rounded-lg border border-black/10 dark:border-white/15 bg-[#f7f4f7] dark:bg-white/10 text-xs font-semibold disabled:opacity-30 disabled:cursor-not-allowed hover:bg-[#efeaf0] dark:hover:bg-white/10 transition-colors"
                  title="Next Passage"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Dedicated Studio Canvas */}
          <div className="rounded-3xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#141416] p-6 sm:p-10 space-y-10 shadow-sm dark:shadow-none transition-colors">
            
            {/* 1. Article Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 border-b border-black/5 dark:border-white/15 pb-6">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-md bg-[#E8633A] text-white px-2 py-0.5 text-xs font-black dark:text-[#111111]">
                    {activePassage.globalNumberStr}
                  </span>
                  <span className="rounded-lg bg-[#E8633A] text-white px-3 py-1 text-xs font-black dark:text-[#111111] shadow-xs">
                    {activePassage.jlpt}
                  </span>
                  <span className="rounded-lg bg-[#f4f1f6] dark:bg-white/10 dark:bg-white/10 px-2.5 py-1 text-xs font-bold text-[#3d3a44] dark:text-slate-200 border border-black/10">
                    Sec {activePassage.categoryNumberStr}: {activePassage.categoryTitle}
                  </span>
                  <span className="rounded-lg bg-[#f7f4f7] dark:bg-white/10 px-2.5 py-1 text-xs font-bold text-[#111111] dark:text-slate-200">
                    Est. {activePassage.estimatedReadingTime}
                  </span>
                  <span className="rounded-lg bg-[#f7f4f7] dark:bg-white/10 text-[#3d3a44] dark:text-slate-200 border border-black/10 dark:border-white/15 px-2.5 py-1 text-[11px] font-bold">
                    {activePassage.paragraphs.length} Long Paragraphs
                  </span>
                </div>

                <div>
                  <h1 translate="no" className="notranslate font-jp text-3xl sm:text-4xl font-black text-[#111111] dark:text-white tracking-tight leading-snug">
                    {activePassage.japaneseTitle}
                  </h1>
                  <p className="text-base sm:text-lg font-bold text-[#111111] dark:text-slate-200 mt-1">
                    {activePassage.englishTitle}
                  </p>
                  {localShowRomaji && activePassage.romajiTitle && (
                    <p className="text-xs sm:text-sm font-semibold text-[#3d3a44] dark:text-slate-200 italic mt-0.5">
                      {activePassage.romajiTitle}
                    </p>
                  )}
                </div>

                <p className="text-xs sm:text-sm text-[#111111] dark:text-slate-200 font-medium leading-relaxed">
                  {activePassage.synopsis}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 self-start sm:self-center">
                <button
                  onClick={() => playFullPassage(activePassage)}
                  className="flex items-center justify-center space-x-2 px-5 py-3 rounded-xl bg-[#E8633A] text-white text-xs font-bold dark:text-[#111111] shadow-md shadow-xs hover:scale-[1.02] transition-all"
                >
                  <Play className="h-4 w-4 fill-white" />
                  <span>Read and listen</span>
                </button>
              </div>
            </div>

            {/* 2. Long Multi-Paragraph Reading Passage */}
            <div className="space-y-8">
              <div className="flex items-center justify-between border-b border-black/5 dark:border-white/15 pb-3">
                <div className="flex items-center space-x-2">
                  <FileText className="h-5 w-5 text-[#6a6670]" />
                  <h3 className="text-sm font-black uppercase tracking-wider text-[#111111] dark:text-white">
                    The story
                  </h3>
                </div>
                <div className="flex items-center space-x-2 text-xs">
                  <span className="text-[#111111]">Romaji:</span>
                  <span className={`font-bold ${localShowRomaji ? 'text-[#6a6670]' : 'text-[#6a6670]'}`}>
                    {localShowRomaji ? 'Visible' : 'Hidden'}
                  </span>
                  <span className="text-slate-300 dark:text-[#111111]">•</span>
                  <span className="text-[#111111]">English:</span>
                  <span className={`font-bold ${showEnglishTranslation ? 'text-[#6a6670]' : 'text-[#6a6670]'}`}>
                    {showEnglishTranslation ? 'Visible' : 'Hidden'}
                  </span>
                </div>
              </div>

              <div className="space-y-6">
                {activePassage.paragraphs.map((para, idx) => (
                  <div 
                    key={idx}
                    className="p-6 rounded-3xl border border-black/10 dark:border-white/15 bg-[#f7f4f7] dark:bg-[#141416] hover:bg-white dark:hover:bg-slate-900/80 hover:border-[#111111]/40 dark:hover:border-white/40 transition-all space-y-4"
                  >
                    {/* Paragraph Index and Audio */}
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#f7f4f7] dark:bg-white/10 text-[#3d3a44] dark:text-slate-200 border border-black/10 dark:border-white/15">
                        Paragraph {idx + 1}
                      </span>
                      <button
                        onClick={() => playJapaneseAudio(para.japanese)}
                        className="flex items-center space-x-1.5 px-3 py-1 rounded-xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#141416] text-xs font-bold text-[#111111] dark:text-slate-200 hover:text-[#111111] dark:hover:text-white transition-colors shadow-2xs"
                      >
                        <Volume2 className="h-3.5 w-3.5" />
                        <span>Play Audio</span>
                      </button>
                    </div>

                    {/* Japanese text (Full multi-line wrapping for mobile) */}
                    <p translate="no" className="notranslate font-jp text-base sm:text-xl font-medium text-[#111111] dark:text-white leading-loose tracking-wide break-words [overflow-wrap:anywhere] whitespace-normal">
                      {para.japanese}
                    </p>
                    {para.furigana && para.furigana !== para.japanese && (
                      <p translate="no" className="notranslate font-jp text-xs sm:text-sm text-[#3d3a44] dark:text-slate-200 font-normal leading-relaxed break-words [overflow-wrap:anywhere] whitespace-normal pt-1">
                        {para.furigana}
                      </p>
                    )}

                    {/* Romaji Paragraph (Toggleable) */}
                    {localShowRomaji && para.romaji && (
                      <p className="text-xs sm:text-sm font-semibold text-[#3d3a44] dark:text-slate-200 italic leading-relaxed pt-2 border-t border-black/5 dark:border-white/15">
                        {para.romaji}
                      </p>
                    )}

                    {/* English Translation Paragraph (Toggleable) */}
                    {showEnglishTranslation && para.english && (
                      <p className="text-xs sm:text-sm font-medium text-[#111111] dark:text-slate-200 leading-relaxed pt-2 border-t border-black/5 dark:border-white/15">
                        {para.english}
                      </p>
                    )}

                  </div>
                ))}
              </div>
            </div>

            {/* 3. Key Vocabulary Glossary */}
            {activePassage.vocabularyGlossary && activePassage.vocabularyGlossary.length > 0 && (
              <div className="space-y-4">
                <div className="flex items-center space-x-2 text-[#111111] dark:text-slate-200 border-b border-black/5 dark:border-white/15 pb-3">
                  <BookOpen className="h-5 w-5 text-[#6a6670]" />
                  <h3 className="text-sm font-black uppercase tracking-wider text-[#111111] dark:text-white">
                    Helpful words
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
                  {activePassage.vocabularyGlossary.map((vocab, i) => (
                    <div 
                      key={i}
                      className="p-3.5 rounded-2xl border border-black/10 dark:border-white/15 bg-[#f7f4f7] dark:bg-[#141416] space-y-1.5"
                    >
                      <div className="flex items-center justify-between">
                        <span translate="no" className="notranslate font-jp text-lg font-bold text-[#111111] dark:text-white">
                          {vocab.word}
                        </span>
                        <span className="text-[10px] font-black px-1.5 py-0.2 rounded-md bg-[#E8633A] text-white dark:bg-white dark:text-[#111111]">
                          {vocab.jlpt}
                        </span>
                      </div>
                      <p className="text-xs text-[#111111] font-medium">
                        {vocab.reading} {localShowRomaji && `• /${vocab.romaji}/`}
                      </p>
                      <p className="text-xs font-bold text-[#111111] dark:text-slate-200">
                        {vocab.english}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 4. Interactive Comprehension Quiz */}
            {activePassage.comprehensionQuiz && activePassage.comprehensionQuiz.length > 0 && (
              <div className="space-y-6 pt-4 border-t border-black/10 dark:border-white/15">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2 text-[#111111] dark:text-slate-200">
                    <HelpCircle className="h-5 w-5 text-[#6a6670]" />
                    <h3 className="text-sm font-black uppercase tracking-wider text-[#111111] dark:text-white">
                      COMPREHENSION CHECK (内容理解クイズ)
                    </h3>
                  </div>
                  <button
                    onClick={() => setShowQuizResults(!showQuizResults)}
                    className="px-3.5 py-1.5 rounded-xl border border-black/10 dark:border-white/15 bg-[#f7f4f7] dark:bg-white/10 text-[#3d3a44] dark:text-slate-200 text-xs font-bold hover:bg-[#efeaf0] dark:hover:bg-white/10 transition-colors"
                  >
                    {showQuizResults ? 'Hide Solutions' : 'Show Solutions & Explanations'}
                  </button>
                </div>

                <div className="space-y-6">
                  {activePassage.comprehensionQuiz.map((q, qIdx) => {
                    const qNum = q.questionNumber ?? qIdx + 1;
                    const selected = quizAnswers[qNum];
                    const isAnswered = !!selected;

                    return (
                      <div 
                        key={`q-${qNum}-${qIdx}`}
                        className="p-6 rounded-3xl border border-black/10 dark:border-white/15 bg-[#f7f4f7] dark:bg-[#1a1a1d] space-y-4"
                      >
                        {/* Question Title */}
                        <div className="space-y-1">
                          <div className="flex items-center space-x-2">
                            <span className="h-6 w-6 rounded-lg bg-[#E8633A] text-white dark:bg-white dark:text-[#111111] font-black text-xs flex items-center justify-center shrink-0">
                              Q{qNum}
                            </span>
                            <h4 translate="no" className="notranslate font-jp text-base font-bold text-[#111111] dark:text-white">
                              {q.questionJapanese}
                            </h4>
                          </div>
                          {localShowRomaji && (
                            <p className="text-xs text-[#3d3a44] dark:text-slate-200 italic pl-8">
                              {q.questionRomaji}
                            </p>
                          )}
                          {showEnglishTranslation && (
                            <p className="text-xs text-[#111111] dark:text-slate-200 font-medium pl-8">
                              {q.questionEnglish}
                            </p>
                          )}
                        </div>

                        {/* Options A, B, C, D */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pl-0 sm:pl-8">
                          {q.options.map((opt, optIdx) => {
                            const isSelected = selected === opt.label;
                            const isAnswerCorrect = opt.label === q.correctAnswer;
                            let style = "border-black/10 dark:border-white/15 bg-white dark:bg-[#141416] hover:border-[#111111]/40 dark:hover:border-white/40";

                            if (isSelected) {
                              if (isAnswerCorrect) {
                                style = "border-black/10 bg-[#f7f4f7] dark:bg-white/10 text-[#111111] dark:text-slate-200 ring-2 ring-black/10 dark:ring-white/20";
                              } else {
                                style = "border-[#E8633A] bg-[#f7f4f7] dark:bg-white/10 text-[#111111] dark:text-slate-200 ring-2 ring-black/10 dark:ring-white/20";
                              }
                            } else if (showQuizResults && isAnswerCorrect) {
                              style = "border-black/10 bg-[#f7f4f7] dark:bg-white/10";
                            }

                            return (
                              <button
                                key={`${opt.label}-${optIdx}`}
                                onClick={() => handleSelectQuizOption(qNum, opt.label)}
                                className={`p-4 rounded-2xl border text-left transition-all space-y-1 ${style}`}
                              >
                                <div className="flex items-center justify-between">
                                  <span className="h-6 w-6 rounded-md bg-[#f7f4f7] dark:bg-white/10 text-[#111111] dark:text-slate-200 font-black text-xs flex items-center justify-center">
                                    {opt.label}
                                  </span>
                                  {isSelected && (
                                    isAnswerCorrect 
                                      ? <Check className="h-4 w-4 text-[#3d3a44] dark:text-slate-200" />
                                      : <X className="h-4 w-4 text-[#111111] dark:text-white" />
                                  )}
                                </div>
                                <p translate="no" className="notranslate font-jp text-sm font-bold text-[#111111] dark:text-white">
                                  {opt.japanese}
                                </p>
                                {localShowRomaji && (
                                  <p className="text-[11px] text-[#3d3a44] dark:text-slate-200 italic">
                                    {opt.romaji}
                                  </p>
                                )}
                                {showEnglishTranslation && (
                                  <p className="text-xs text-[#111111] dark:text-slate-200">
                                    {opt.english}
                                  </p>
                                )}
                              </button>
                            );
                          })}
                        </div>

                        {/* Explanation */}
                        {(showQuizResults || isAnswered) && (
                          <div className="pl-0 sm:pl-8 pt-2">
                            <div className="p-4 rounded-2xl border border-black/10 dark:border-white/15 bg-[#f7f4f7] dark:bg-white/10 text-xs text-[#111111] dark:text-slate-200 font-medium space-y-1">
                              <span className="font-bold flex items-center gap-1.5">
                                <CheckCircle2 className="h-3.5 w-3.5 text-[#6a6670]" />
                                Correct Answer: {q.correctAnswer}
                              </span>
                              <p className="leading-relaxed">
                                {q.explanation}
                              </p>
                            </div>
                          </div>
                        )}

                      </div>
                    );
                  })}
                </div>
              </div>
            )}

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
                <span>Return to Reading Library</span>
              </button>

              <div className="flex items-center space-x-2 w-full sm:w-auto justify-end">
                <button
                  onClick={handlePrev}
                  disabled={currentIndex <= 0}
                  className="flex-1 sm:flex-none flex items-center justify-center space-x-1.5 px-4 py-2 rounded-xl border border-black/10 dark:border-white/15 bg-[#f7f4f7] dark:bg-white/10 text-xs font-bold disabled:opacity-30 disabled:cursor-not-allowed hover:bg-[#efeaf0] dark:hover:bg-white/10 transition-colors"
                >
                  <ChevronLeft className="h-4 w-4" />
                  <span>Previous Passage</span>
                </button>
                <button
                  onClick={handleNext}
                  disabled={currentIndex >= passages.length - 1}
                  className="flex-1 sm:flex-none flex items-center justify-center space-x-1.5 px-4 py-2 rounded-xl bg-[#E8633A] text-white text-xs font-bold disabled:opacity-30 disabled:cursor-not-allowed hover:bg-slate-800 dark:hover:bg-[#efeaf0] dark:hover:bg-white/10 transition-colors"
                >
                  <span>Next Passage</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

          </div>

        </div>
      )}

      {/* ========================================================================= */}
      {/* SCENARIO B: MAIN READING CATALOG VIEW                                     */}
      {/* ========================================================================= */}
      {viewMode === 'catalog' && (
        <div className="space-y-6">

          {/* Catalog Top Hero & Filter Header */}
          <div className="relative overflow-hidden rounded-3xl border border-black/10 dark:border-white/15 bg-gradient-to-br from-[#f7f4f7] dark:from-white/5 via-transparent to-transparent p-6 sm:p-8 shadow-xs transition-colors">
            <div className="hidden lg:flex relative z-10 flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <span className="flex items-center space-x-1 rounded-full bg-[#f4f1f6] dark:bg-white/10 dark:bg-white/10 border border-black/10 px-2.5 py-0.5 text-xs font-black text-[#3d3a44] dark:text-slate-200">
                    <BookOpen className="h-3 w-3 mr-1" />
                    <span>読解スタジオ • LONG-FORM READING COMPREHENSION</span>
                  </span>
                  <span className="rounded-full bg-[#f7f4f7] dark:bg-white/10 px-2 py-0.5 text-xs font-bold text-[#111111] dark:text-slate-200">
                    2,000 Authentic Multi-Paragraph Passages
                  </span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-black text-[#111111] dark:text-white tracking-tight">
                  Read easy Japanese stories
                </h1>
                <p className="text-xs sm:text-sm text-[#111111] dark:text-slate-200 max-w-2xl leading-relaxed">
                  Read short stories about people, places, animals, and everyday life.
                  Toggle romaji and English translations on or off at will, listen with native audio, and test yourself with interactive quizzes.
                </p>
              </div>

              <span className="px-3.5 py-1.5 rounded-full bg-[#f7f4f7] dark:bg-white/10 text-xs font-bold text-[#55505c] dark:text-slate-300 border border-black/5 dark:border-white/10 self-start md:self-center shrink-0">
                {selectedLevel === 'ALL' ? 'All JLPT Levels' : `JLPT ${selectedLevel}`}
              </span>
            </div>

            {/* Search Input Bar & Romaji Toggle */}
            <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <div className="relative flex-1">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#6a6670]" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Find a story..."
                  className="w-full rounded-2xl border border-black/10 dark:border-white/15 bg-white/90 dark:bg-[#141416] pl-10 pr-4 py-2.5 text-xs text-[#111111] dark:text-white placeholder-slate-400 focus:border-black/10 focus:outline-hidden transition-all shadow-xs"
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

              {/* Toggle Romaji button in catalog */}
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setLocalShowRomaji(!localShowRomaji)}
                  className={`px-3 py-2 rounded-xl border text-xs font-bold transition-colors flex items-center space-x-1.5 shadow-xs ${
                    localShowRomaji 
                      ? 'border-black/10 bg-[#f7f4f7] dark:bg-white/10 text-[#3d3a44] dark:text-slate-200' 
                      : 'border-black/10 dark:border-white/15 bg-white dark:bg-[#141416] text-[#111111] dark:text-slate-200'
                  }`}
                  title="Toggle Romaji"
                >
                  {localShowRomaji ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
                  <span>{localShowRomaji ? 'Romaji On' : 'Romaji Off'}</span>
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
                All Genres ({totalCount})
              </button>

              {READING_CATEGORIES.map((cat) => {
                const count = categoryCounts[cat.id] || 0;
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
                    <span>{cat.number}. {cat.title.split(' ')[0]}</span>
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

          {/* Catalog Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {passages.map((passage, pIdx) => (
              <div
                key={`${passage.id}-${pIdx}`}
                onClick={() => handleOpenDetail(passage)}
                className="group relative flex flex-col justify-between p-5 rounded-3xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#141416] hover:border-[#111111]/40 dark:hover:border-white/40 dark:hover:border-white/30 hover:shadow-md transition-all duration-200 cursor-pointer text-left"
              >
                <div className="space-y-3">
                  
                  {/* Card Badges */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-1.5">
                      <span className="rounded-md bg-[#E8633A] text-white px-2 py-0.5 text-[10px] font-black dark:text-[#111111]">
                        {passage.globalNumberStr}
                      </span>
                      <span className="text-[11px] font-bold text-[#111111] dark:text-slate-200">
                        {passage.categoryNumberStr}
                      </span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <span className="rounded-md bg-[#E8633A] text-white px-2 py-0.5 text-[10px] font-black dark:text-[#111111] shadow-2xs">
                        {passage.jlpt}
                      </span>
                      <span className="rounded-md bg-[#f7f4f7] dark:bg-white/10 px-2 py-0.5 text-[10px] font-bold text-[#111111] dark:text-slate-200">
                        {passage.estimatedReadingTime}
                      </span>
                    </div>
                  </div>

                  {/* Japanese & English Titles */}
                  <div>
                    <h3 translate="no" className="notranslate font-jp text-xl font-black text-[#111111] dark:text-white group-hover:text-[#111111] dark:hover:text-white dark:group-hover:text-[#111111] dark:hover:text-white transition-colors line-clamp-1">
                      {passage.japaneseTitle}
                    </h3>
                    <p className="text-xs font-bold text-[#111111] dark:text-slate-200 mt-0.5 line-clamp-1">
                      {passage.englishTitle}
                    </p>
                    {localShowRomaji && passage.romajiTitle && (
                      <p className="text-[11px] text-[#3d3a44] dark:text-slate-200 italic line-clamp-1">
                        {passage.romajiTitle}
                      </p>
                    )}
                  </div>

                  {/* Synopsis Excerpt */}
                  <p className="text-xs text-[#111111] dark:text-slate-200 line-clamp-2 leading-relaxed">
                    {passage.synopsis}
                  </p>

                  {/* Paragraph info & Quiz preview */}
                  <div className="flex items-center gap-3 text-[11px] font-semibold text-[#111111]">
                    <span className="flex items-center gap-1">
                      <FileText className="h-3.5 w-3.5 text-[#6a6670]" />
                      {passage.paragraphs.length} Paragraphs
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <HelpCircle className="h-3.5 w-3.5 text-[#6a6670]" />
                      {passage.comprehensionQuiz.length} Questions
                    </span>
                  </div>

                </div>

                {/* Card Footer Bar */}
                <div className="mt-4 pt-3 border-t border-black/5 dark:border-white/15 flex items-center justify-between text-xs">
                  <span className="text-[11px] font-bold text-[#3d3a44] dark:text-slate-200 flex items-center space-x-1">
                    <BookOpen className="h-3 w-3" />
                    <span>Long Passage</span>
                  </span>
                  <span className="text-[11px] font-bold text-[#3d3a44] dark:text-slate-200 flex items-center space-x-1 group-hover:translate-x-0.5 transition-transform">
                    <span>Start Reading</span>
                    <ArrowRight className="h-3 w-3" />
                  </span>
                </div>

              </div>
            ))}
          </div>

          {/* Load More Button */}
          {hasMore && (
            <div className="pt-4 flex justify-center">
              <button
                onClick={() => fetchPassages(false, pageOffset + 30)}
                disabled={isLoading}
                className="px-6 py-3 rounded-2xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#141416] text-xs font-bold text-[#111111] dark:text-slate-200 hover:bg-[#efeaf0] dark:hover:bg-white/10 dark:hover:bg-slate-850 shadow-xs transition-all disabled:opacity-50 flex items-center space-x-2"
              >
                <span>{isLoading ? 'Loading More...' : `Load More Passages (${passages.length} / ${totalCount})`}</span>
                <ChevronDown className="h-4 w-4" />
              </button>
            </div>
          )}

        </div>
      )}

    </div>
  );
}
