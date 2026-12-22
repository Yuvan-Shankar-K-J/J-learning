'use client';

import { useState, useEffect, useCallback } from 'react';
import { useAppStore } from '@/shared/lib/store';
import { ConversationEntry, CurriculumCategory } from '@/types';
import conversationCategoriesData from '@/lib/data/conversation-categories.json';
import { playJapaneseAudio } from '@/shared/lib/sound';
import { 
  Search, 
  ArrowLeft, 
  ChevronLeft, 
  ChevronRight, 
  Volume2, 
  MessageSquare, 
  Sparkles, 
  BookOpen, 
  Users, 
  Eye, 
  EyeOff, 
  ArrowRight, 
  Info, 
  ChevronDown, 
  Languages,
  Play
} from 'lucide-react';

const CONV_CATEGORIES: CurriculumCategory[] = conversationCategoriesData as CurriculumCategory[];

export default function ConversationStudio() {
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
  
  // Independent display toggles for Romaji and English translations
  const [localShowRomaji, setLocalShowRomaji] = useState(true);
  const [showEnglishTranslation, setShowEnglishTranslation] = useState(true);

  // Sync with global showRomaji initially
  useEffect(() => {
    setLocalShowRomaji(showRomaji);
  }, [showRomaji]);

  // Data fetching state
  const [conversations, setConversations] = useState<ConversationEntry[]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [categoryCounts, setCategoryCounts] = useState<Record<string, number>>({});
  const [isLoading, setIsLoading] = useState(true);
  const [pageOffset, setPageOffset] = useState(0);
  const [hasMore, setHasMore] = useState(false);

  // Dedicated Studio Page View State
  const [viewMode, setViewMode] = useState<'catalog' | 'detail'>('catalog');
  const [activeConversation, setActiveConversation] = useState<ConversationEntry | null>(null);

  // Fetch paginated conversations
  const fetchConversations = useCallback(async (reset = false, newOffset = 0) => {
    setIsLoading(true);
    try {
      const params = new URLSearchParams();
      if (selectedLevel !== 'ALL') params.set('level', selectedLevel);
      if (selectedChapter !== 'ALL') params.set('chapter', selectedChapter);
      if (debouncedSearch.trim()) params.set('search', debouncedSearch.trim());
      params.set('limit', '40');
      params.set('offset', String(newOffset));

      const res = await fetch(`/api/conversations?${params.toString()}`);
      if (res.ok) {
        const data = await res.json();
        if (reset) {
          setConversations(data.items || []);
        } else {
          setConversations(prev => [...prev, ...(data.items || [])]);
        }
        setTotalCount(data.total || 0);
        setCategoryCounts(data.categoryCounts || {});
        setHasMore(data.hasMore || false);
        setPageOffset(newOffset);
      }
    } catch (err) {
      console.error('Error fetching conversations:', err);
    } finally {
      setIsLoading(false);
    }
  }, [selectedLevel, selectedChapter, debouncedSearch]);

  // Reload when filters change
  useEffect(() => {
    fetchConversations(true, 0);
  }, [fetchConversations]);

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

  const handleOpenDetail = (conv: ConversationEntry) => {
    setActiveConversation(conv);
    setViewMode('detail');
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    recordActivity({
      tab: 'conversations',
      itemTitle: `Dialogue: ${conv.globalNumberStr} ${conv.title}`,
      itemId: conv.id,
      level: conv.jlpt
    });
  };

  const handlePrev = () => {
    if (!activeConversation) return;
    const currentIndex = conversations.findIndex(c => c.id === activeConversation.id);
    if (currentIndex > 0) {
      handleOpenDetail(conversations[currentIndex - 1]);
    }
  };

  const handleNext = () => {
    if (!activeConversation) return;
    const currentIndex = conversations.findIndex(c => c.id === activeConversation.id);
    if (currentIndex >= 0 && currentIndex < conversations.length - 1) {
      handleOpenDetail(conversations[currentIndex + 1]);
    }
  };

  const currentIndex = activeConversation ? conversations.findIndex(c => c.id === activeConversation.id) : -1;

  // Play entire dialogue sequentially
  const playFullDialogue = async (conv: ConversationEntry) => {
    for (const line of conv.dialogue) {
      playJapaneseAudio(line.japanese);
      await new Promise(r => setTimeout(r, 2600));
    }
  };

  return (
    <div className="space-y-6 w-full max-w-full min-w-0 overflow-hidden">

      {/* ========================================================================= */}
      {/* SCENARIO A: DEDICATED SEPARATE CONVERSATION STUDIO PAGE                   */}
      {/* ========================================================================= */}
      {viewMode === 'detail' && activeConversation && (
        <div className="space-y-4 sm:space-y-6 animate-in fade-in duration-200 w-full max-w-full min-w-0">
          
          {/* Top Sticky Header with Back Button */}
          <div className="sticky top-14 z-30 py-2 sm:py-3 bg-white dark:bg-[#141416] backdrop-blur-md border border-black/10 dark:border-white/15 flex items-center justify-between gap-2 shadow-xs transition-colors rounded-2xl px-2.5 sm:px-4 mb-4 min-w-0 max-w-full">
            <button
              onClick={() => {
                setViewMode('catalog');
                if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="flex items-center space-x-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#141416] text-xs font-bold text-[#111111] dark:text-indigo-50 hover:bg-[#f4f1f6] dark:hover:bg-white/10 hover:text-[#111111] dark:hover:text-white dark:hover:bg-slate-750 dark:hover:text-[#111111] dark:text-white transition-all shadow-xs shrink-0 active:scale-95"
            >
              <ArrowLeft className="h-4 w-4" />
              <span className="hidden sm:inline">Back to Conversations</span>
              <span className="sm:hidden">Back</span>
            </button>

            <div className="hidden lg:flex items-center space-x-2 text-xs text-[#111111] truncate min-w-0">
              <span className="font-bold text-[#111111] dark:text-white shrink-0">
                {activeConversation.globalNumberStr} • {activeConversation.categoryNumberStr}
              </span>
              <span>/</span>
              <span className="truncate">{activeConversation.categoryTitle}</span>
            </div>

            {/* Quick Visibility Toggles & Prev/Next */}
            <div className="flex items-center space-x-1 sm:space-x-2 shrink-0">
              <button
                onClick={() => setLocalShowRomaji(!localShowRomaji)}
                className={`px-2 sm:px-2.5 py-1.5 rounded-lg border text-xs font-bold transition-colors flex items-center space-x-1 ${
                  localShowRomaji 
                    ? 'border-black/10 bg-[#f7f4f7] dark:bg-white/10 text-[#3d3a44] dark:text-slate-200' 
                    : 'border-black/10 dark:border-white/15 bg-white dark:bg-[#141416] text-[#111111]'
                }`}
                title="Toggle Romaji Visibility"
              >
                {localShowRomaji ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
                <span className="hidden sm:inline">Romaji</span>
              </button>

              <button
                onClick={() => setShowEnglishTranslation(!showEnglishTranslation)}
                className={`px-2 sm:px-2.5 py-1.5 rounded-lg border text-xs font-bold transition-colors flex items-center space-x-1 ${
                  showEnglishTranslation 
                    ? 'border-black/10 bg-[#f7f4f7] dark:bg-white/10 text-[#3d3a44] dark:text-slate-200' 
                    : 'border-black/10 dark:border-white/15 bg-white dark:bg-[#141416] text-[#111111]'
                }`}
                title="Toggle English Translation Visibility"
              >
                <Languages className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">English</span>
              </button>

              <div className="flex items-center space-x-1 pl-1 border-l border-black/10 dark:border-white/15">
                <button
                  onClick={handlePrev}
                  disabled={currentIndex <= 0}
                  className="p-1.5 sm:px-2 sm:py-1.5 rounded-lg border border-black/10 dark:border-white/15 bg-[#f7f4f7] dark:bg-white/10 text-xs font-semibold disabled:opacity-30 disabled:cursor-not-allowed hover:bg-[#efeaf0] dark:hover:bg-white/10 transition-colors"
                  title="Previous Dialogue"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  onClick={handleNext}
                  disabled={currentIndex >= conversations.length - 1}
                  className="p-1.5 sm:px-2 sm:py-1.5 rounded-lg border border-black/10 dark:border-white/15 bg-[#f7f4f7] dark:bg-white/10 text-xs font-semibold disabled:opacity-30 disabled:cursor-not-allowed hover:bg-[#efeaf0] dark:hover:bg-white/10 transition-colors"
                  title="Next Dialogue"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Dedicated Studio Canvas */}
          <div className="rounded-3xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#141416] p-4 sm:p-8 space-y-6 sm:space-y-8 shadow-sm dark:shadow-none transition-colors w-full max-w-full min-w-0 overflow-hidden">
            
            {/* 1. Header Information */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 sm:gap-6 border-b border-black/5 dark:border-white/15 pb-6 min-w-0">
              <div className="space-y-3 min-w-0">
                <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 min-w-0">
                  <span className="rounded-md bg-[#E8633A] text-white px-2 py-0.5 text-xs font-black dark:text-[#111111] shrink-0">
                    {activeConversation.globalNumberStr}
                  </span>
                  <span className="rounded-lg bg-[#E8633A] text-white px-2.5 py-0.5 text-xs font-black dark:text-[#111111] shadow-xs shrink-0">
                    {activeConversation.jlpt}
                  </span>
                  <span className="rounded-lg bg-[#f4f1f6] dark:bg-white/10 dark:bg-white/10 px-2 py-0.5 text-xs font-bold text-[#3d3a44] dark:text-slate-200 border border-black/10 max-w-full truncate">
                    Ch. {activeConversation.categoryNumberStr}: {activeConversation.categoryTitle}
                  </span>
                  <span className="rounded-lg bg-[#f7f4f7] dark:bg-white/10 text-[#3d3a44] dark:text-slate-200 border border-black/10 dark:border-white/15 px-2 py-0.5 text-[11px] font-bold shrink-0">
                    {activeConversation.dialogue.length} Dialogue Turns
                  </span>
                </div>

                <div className="min-w-0">
                  <h1 translate="no" className="notranslate font-jp text-2xl sm:text-4xl font-black text-[#111111] dark:text-white tracking-tight break-words">
                    {activeConversation.japaneseTitle}
                  </h1>
                  <p className="text-sm sm:text-lg font-bold text-[#111111] dark:text-slate-200 mt-1 break-words">
                    {activeConversation.englishTitle}
                  </p>
                </div>

                <div className="flex items-center gap-2.5 text-xs text-[#111111] dark:text-slate-200 font-medium bg-[#f7f4f7] dark:bg-white/10 p-2.5 sm:p-3 rounded-2xl border border-black/10 dark:border-white/15 min-w-0">
                  <Users className="h-4 w-4 text-[#6a6670] shrink-0" />
                  <span className="break-words min-w-0 text-[11px] sm:text-xs">
                    <strong>Speakers:</strong> {activeConversation.speakers.speakerA.name} ({activeConversation.speakers.speakerA.role}) &amp; {activeConversation.speakers.speakerB.name} ({activeConversation.speakers.speakerB.role})
                  </span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 self-stretch sm:self-center shrink-0">
                <button
                  onClick={() => playFullDialogue(activeConversation)}
                  className="flex items-center justify-center space-x-2 px-4 py-2.5 sm:px-5 sm:py-3 rounded-xl bg-[#E8633A] text-white text-xs font-bold dark:text-[#111111] shadow-md shadow-xs hover:scale-[1.02] active:scale-95 transition-all"
                >
                  <Play className="h-4 w-4 fill-white" />
                  <span>Play the talk</span>
                </button>
              </div>
            </div>

            {/* 2. Situation Context Box */}
            <div className="rounded-2xl border border-black/10 dark:border-white/15 bg-[#f7f4f7] dark:bg-[#1a1a1d] p-3.5 sm:p-4 space-y-1 min-w-0">
              <div className="flex items-center space-x-2 text-[#111111] dark:text-slate-200">
                <Info className="h-4 w-4 text-[#6a6670] shrink-0" />
                <h3 className="text-xs font-black uppercase tracking-wider">
                  Where are they?
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-[#111111] dark:text-slate-200 leading-relaxed font-medium break-words">
                {activeConversation.situation}
              </p>
            </div>

            {/* 3. Conversational Dialogue Bubbles */}
            <div className="space-y-4 min-w-0">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-black/5 dark:border-white/15 pb-3 gap-2 min-w-0">
                <div className="flex items-center space-x-2">
                  <MessageSquare className="h-5 w-5 text-[#6a6670] shrink-0" />
                  <h3 className="text-xs sm:text-sm font-black uppercase tracking-wider text-[#111111] dark:text-white">
                    The talk
                  </h3>
                </div>
                <div className="flex items-center space-x-2 text-[11px] sm:text-xs">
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

              <div className="space-y-3.5 sm:space-y-4 pt-2 min-w-0">
                {activeConversation.dialogue.map((line, idx) => {
                  const isA = line.role === 'A';
                  const speakerInfo = isA ? activeConversation.speakers.speakerA : activeConversation.speakers.speakerB;

                  return (
                    <div 
                      key={idx}
                      className={`flex items-start gap-2 sm:gap-3.5 w-full min-w-0 ${isA ? '' : 'flex-row-reverse text-right'}`}
                    >
                      {/* Speaker Avatar Icon */}
                      <div className={`h-8 w-8 sm:h-10 sm:w-10 rounded-xl sm:rounded-2xl flex items-center justify-center text-white dark:text-[#111111] font-black text-xs sm:text-sm shrink-0 shadow-xs ${
                        isA ? 'bg-[#E8633A] text-white' : 'bg-[#E8633A] text-white'
                      }`}>
                        {line.speaker.slice(0, 1)}
                      </div>

                      {/* Dialogue Bubble */}
                      <div className={`flex-1 min-w-0 max-w-[calc(100%-2.25rem)] sm:max-w-[78%] rounded-2xl sm:rounded-3xl p-3 sm:p-5 space-y-2 border shadow-xs transition-all ${
                        isA 
                          ? 'bg-white dark:bg-[#141416] border-black/10 dark:border-white/15 rounded-tl-sm' 
                          : 'bg-[#f7f4f7] dark:bg-white/10 border-black/10 dark:border-white/15 rounded-tr-sm text-left'
                      }`}>
                        
                        {/* Speaker Header */}
                        <div className="flex items-center justify-between gap-2 text-xs font-bold min-w-0">
                          <span className={`min-w-0 break-words ${isA ? 'text-[#3d3a44] dark:text-slate-200' : 'text-[#3d3a44] dark:text-slate-200'}`}>
                            {speakerInfo.name} <span className="opacity-75 font-normal">({speakerInfo.role})</span>
                          </span>
                          <button
                            onClick={() => playJapaneseAudio(line.japanese)}
                            className="p-1 rounded-lg text-[#6a6670] hover:text-[#111111] dark:hover:text-white dark:hover:text-[#111111] dark:hover:text-white hover:bg-[#efeaf0] dark:hover:bg-white/10 dark:hover:bg-[#222226] transition-colors shrink-0"
                            title="Pronounce this line"
                          >
                            <Volume2 className="h-4 w-4" />
                          </button>
                        </div>

                        {/* Japanese Natural Dialogue Text (Full multi-line wrapping for mobile) */}
                        <p translate="no" className="notranslate font-jp text-sm sm:text-base font-bold text-[#111111] dark:text-white leading-relaxed break-words [overflow-wrap:anywhere] whitespace-normal">
                          {line.japanese}
                        </p>

                        {/* Kana Reading Guide (if different from kanji text) */}
                        {line.furigana && line.furigana !== line.japanese && (
                          <p translate="no" className="notranslate font-jp text-xs text-[#3d3a44] dark:text-slate-200 font-medium leading-normal break-words [overflow-wrap:anywhere] whitespace-normal">
                            {line.furigana}
                          </p>
                        )}

                        {/* Romaji (Toggleable) */}
                        {localShowRomaji && line.romaji && (
                          <p className="text-xs font-semibold text-[#3d3a44] dark:text-slate-200 italic break-words [overflow-wrap:anywhere] whitespace-normal">
                            {line.romaji}
                          </p>
                        )}

                        {/* English Translation (Toggleable) */}
                        {showEnglishTranslation && line.english && (
                          <p className="text-xs sm:text-sm font-medium text-[#111111] dark:text-slate-200 pt-1 border-t border-black/5 dark:border-white/15 break-words [overflow-wrap:anywhere] whitespace-normal">
                            {line.english}
                          </p>
                        )}

                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 4. Cultural Notes */}
            {activeConversation.culturalNotes && (
              <div className="rounded-2xl border border-black/10 dark:border-white/15 bg-[#f7f4f7] dark:bg-white/10 p-3.5 sm:p-4 space-y-1 min-w-0">
                <span className="text-xs font-black text-[#3d3a44] dark:text-slate-200 uppercase tracking-wide flex items-center gap-1.5">
                  <Sparkles className="h-3.5 w-3.5 shrink-0" />
                  CULTURAL &amp; PRAGMATIC INSIGHT (文化ノート)
                </span>
                <p className="text-xs text-[#111111] dark:text-slate-200 font-medium leading-relaxed break-words">
                  {activeConversation.culturalNotes}
                </p>
              </div>
            )}

            {/* 5. Key Vocabulary Glossary */}
            {activeConversation.keyVocabulary && activeConversation.keyVocabulary.length > 0 && (
              <div className="space-y-3 min-w-0">
                <div className="flex items-center space-x-2 text-[#111111] dark:text-slate-200">
                  <BookOpen className="h-4 w-4 text-[#6a6670] shrink-0" />
                  <h3 className="text-xs font-black uppercase tracking-wider">
                    ESSENTIAL DIALOGUE VOCABULARY (重要語彙)
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 min-w-0">
                  {activeConversation.keyVocabulary.map((vocab, i) => (
                    <div 
                      key={i}
                      className="p-3 rounded-2xl border border-black/10 dark:border-white/15 bg-[#f7f4f7] dark:bg-[#141416] space-y-1 min-w-0 overflow-hidden"
                    >
                      <div className="flex items-baseline justify-between gap-1">
                        <span translate="no" className="notranslate font-jp text-base font-bold text-[#111111] dark:text-white truncate">
                          {vocab.japanese}
                        </span>
                        <button
                          onClick={() => playJapaneseAudio(vocab.japanese)}
                          className="text-[#6a6670] hover:text-[#111111] dark:hover:text-white transition-colors shrink-0"
                        >
                          <Volume2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <p className="text-[11px] text-[#111111] font-medium truncate">
                        {vocab.reading} {localShowRomaji && `• /${vocab.romaji}/`}
                      </p>
                      <p className="text-xs font-bold text-[#111111] dark:text-slate-200 break-words">
                        {vocab.english}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Bottom Back Button & Navigation */}
            <div className="pt-6 border-t border-black/10 dark:border-white/15 flex flex-col sm:flex-row items-center justify-between gap-3 min-w-0">
              <button
                onClick={() => {
                  setViewMode('catalog');
                  if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="w-full sm:w-auto flex items-center justify-center space-x-2 px-4 py-2.5 rounded-xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#141416] text-xs font-bold text-[#111111] dark:text-indigo-50 hover:bg-[#f4f1f6] dark:hover:bg-white/10 hover:text-[#111111] dark:hover:text-white dark:hover:bg-slate-750 dark:hover:text-[#111111] dark:text-white transition-all shadow-xs"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Return to Conversations Catalog</span>
              </button>

              <div className="flex items-center space-x-2 w-full sm:w-auto justify-end">
                <button
                  onClick={handlePrev}
                  disabled={currentIndex <= 0}
                  className="flex-1 sm:flex-none flex items-center justify-center space-x-1.5 px-3 sm:px-4 py-2 rounded-xl border border-black/10 dark:border-white/15 bg-[#f7f4f7] dark:bg-white/10 text-xs font-bold disabled:opacity-30 disabled:cursor-not-allowed hover:bg-[#efeaf0] dark:hover:bg-white/10 transition-colors"
                >
                  <ChevronLeft className="h-4 w-4" />
                  <span>Previous</span>
                </button>
                <button
                  onClick={handleNext}
                  disabled={currentIndex >= conversations.length - 1}
                  className="flex-1 sm:flex-none flex items-center justify-center space-x-1.5 px-3 sm:px-4 py-2 rounded-xl bg-[#E8633A] text-white text-xs font-bold disabled:opacity-30 disabled:cursor-not-allowed hover:bg-slate-800 dark:hover:bg-[#efeaf0] dark:hover:bg-white/10 transition-colors"
                >
                  <span>Next</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

          </div>

        </div>
      )}

      {/* ========================================================================= */}
      {/* SCENARIO B: MAIN CONVERSATIONS CATALOG VIEW                               */}
      {/* ========================================================================= */}
      {viewMode === 'catalog' && (
        <div className="space-y-6 w-full max-w-full min-w-0">

          {/* Catalog Top Hero & Filter Header */}
          <div className="relative overflow-hidden rounded-3xl border border-black/10 dark:border-white/15 bg-gradient-to-br from-[#f7f4f7] dark:from-white/5 via-sky-500/5 to-transparent p-4 sm:p-8 shadow-xs transition-colors w-full min-w-0">
            <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-5 sm:gap-6 min-w-0">
              <div className="space-y-2 min-w-0">
                <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                  <span className="flex items-center space-x-1 rounded-full bg-[#f4f1f6] dark:bg-white/10 dark:bg-white/10 border border-black/10 px-2.5 py-0.5 text-[11px] sm:text-xs font-black text-[#3d3a44] dark:text-slate-200">
                    <MessageSquare className="h-3 w-3 mr-1 shrink-0" />
                    <span>会話スタジオ • Japanese talk</span>
                  </span>
                  <span className="rounded-full bg-[#f7f4f7] dark:bg-white/10 px-2 py-0.5 text-[11px] sm:text-xs font-bold text-[#111111] dark:text-slate-200">
                    Short talks to hear
                  </span>
                </div>
                <h1 className="text-xl sm:text-3xl font-black text-[#111111] dark:text-white tracking-tight break-words">
                  Talk in Japanese
                </h1>
                <p className="text-xs sm:text-sm text-[#111111] dark:text-slate-200 max-w-2xl leading-relaxed break-words">
                  Listen to short talks about food, travel, school, shops, and daily life.
                </p>
              </div>

              <span className="px-3.5 py-1.5 rounded-full bg-[#f7f4f7] dark:bg-white/10 text-xs font-bold text-[#55505c] dark:text-slate-300 border border-black/5 dark:border-white/10 self-start md:self-center shrink-0">
                {selectedLevel === 'ALL' ? 'All JLPT Levels' : `JLPT ${selectedLevel}`}
              </span>
            </div>

            {/* Search Input Bar & Romaji Toggle */}
            <div className="mt-5 sm:mt-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 min-w-0">
              <div className="relative flex-1 min-w-0">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#6a6670] shrink-0" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Find a talk..."
                  className="w-full rounded-2xl border border-black/10 dark:border-white/15 bg-white/90 dark:bg-[#141416] pl-10 pr-12 py-2.5 text-xs text-[#111111] dark:text-white placeholder-slate-400 focus:border-black/10 focus:outline-hidden transition-all shadow-xs"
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
              <div className="flex items-center space-x-2 shrink-0">
                <button
                  onClick={() => setLocalShowRomaji(!localShowRomaji)}
                  className={`w-full sm:w-auto px-3 py-2 rounded-xl border text-xs font-bold transition-colors flex items-center justify-center space-x-1.5 shadow-xs ${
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

            {/* Quick-Jump Thematic Chapter Bar */}
            <div className="mt-4 sm:mt-5 pt-4 border-t border-black/10 dark:border-white/15 flex items-center gap-2 overflow-x-auto pb-1 max-w-full scrollbar-none">
              <button
                onClick={() => setSelectedChapter('ALL')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold shrink-0 transition-all ${
                  selectedChapter === 'ALL'
                    ? 'bg-[#E8633A] text-white shadow-xs'
                    : 'border border-black/10 dark:border-white/15 bg-white/90 dark:bg-[#141416] text-[#111111] dark:text-slate-200 hover:bg-[#efeaf0] dark:hover:bg-white/10'
                }`}
              >
                All talks ({totalCount})
              </button>

              {CONV_CATEGORIES.map((cat) => {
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
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 w-full min-w-0">
            {conversations.map((conv) => (
              <div
                key={conv.id}
                onClick={() => handleOpenDetail(conv)}
                className="group relative flex flex-col justify-between p-4 sm:p-5 rounded-3xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#141416] hover:border-[#111111]/40 dark:hover:border-white/40 dark:hover:border-white/30 hover:shadow-md transition-all duration-200 cursor-pointer text-left min-w-0 overflow-hidden"
              >
                <div className="space-y-3 min-w-0">
                  
                  {/* Card Badges */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-1.5">
                      <span className="rounded-md bg-[#E8633A] text-white px-2 py-0.5 text-[10px] font-black dark:text-[#111111]">
                        {conv.globalNumberStr}
                      </span>
                      <span className="text-[11px] font-bold text-[#111111] dark:text-slate-200">
                        {conv.categoryNumberStr}
                      </span>
                    </div>
                    <span className="rounded-md bg-[#E8633A] text-white px-2 py-0.5 text-[10px] font-black dark:text-[#111111] shadow-2xs">
                      {conv.jlpt}
                    </span>
                  </div>

                  {/* Japanese & English Titles */}
                  <div className="min-w-0">
                    <h3 translate="no" className="notranslate font-jp text-lg sm:text-xl font-black text-[#111111] dark:text-white group-hover:text-[#111111] dark:hover:text-white dark:group-hover:text-[#111111] dark:hover:text-white transition-colors line-clamp-1 break-words">
                      {conv.japaneseTitle}
                    </h3>
                    <p className="text-xs font-bold text-[#111111] dark:text-slate-200 mt-0.5 line-clamp-1 break-words">
                      {conv.englishTitle}
                    </p>
                    {localShowRomaji && conv.romajiTitle && (
                      <p className="text-[11px] text-[#3d3a44] dark:text-slate-200 italic line-clamp-1 break-words">
                        {conv.romajiTitle}
                      </p>
                    )}
                  </div>

                  {/* Situation Excerpt */}
                  <p className="text-xs text-[#111111] dark:text-slate-200 line-clamp-2 leading-relaxed break-words">
                    {conv.situation}
                  </p>

                  {/* Speakers preview */}
                  <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#111111]">
                    <Users className="h-3.5 w-3.5 text-[#6a6670] shrink-0" />
                    <span className="line-clamp-1">
                      {conv.speakers.speakerA.name} &amp; {conv.speakers.speakerB.name}
                    </span>
                  </div>

                </div>

                {/* Card Footer Bar */}
                <div className="mt-4 pt-3 border-t border-black/5 dark:border-white/15 flex items-center justify-between text-xs">
                  <span className="text-[11px] font-bold text-[#3d3a44] dark:text-slate-200 flex items-center space-x-1">
                    <MessageSquare className="h-3 w-3" />
                    <span>{conv.dialogue.length} Dialogue Turns</span>
                  </span>
                  <span className="text-[11px] font-bold text-[#3d3a44] dark:text-slate-200 flex items-center space-x-1 group-hover:translate-x-0.5 transition-transform">
                    <span>Open Studio</span>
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
                onClick={() => fetchConversations(false, pageOffset + 40)}
                disabled={isLoading}
                className="px-6 py-3 rounded-2xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#141416] text-xs font-bold text-[#111111] dark:text-slate-200 hover:bg-[#efeaf0] dark:hover:bg-white/10 dark:hover:bg-slate-850 shadow-xs transition-all disabled:opacity-50 flex items-center space-x-2"
              >
                <span>{isLoading ? 'Loading More...' : `Load More Conversations (${conversations.length} / ${totalCount})`}</span>
                <ChevronDown className="h-4 w-4" />
              </button>
            </div>
          )}

        </div>
      )}

    </div>
  );
}
