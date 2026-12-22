'use client';

import React, { useState, useMemo, useEffect } from 'react';
import { useAppStore } from '@/shared/lib/store';
import { JLPTLevel, VerbEntry, VerbGroup, VerbTransitivity } from '@/types';
import { MASTER_VERB_DATABASE, VERB_CATEGORIES } from '@/lib/data/verbs';
import type { ExampleSentenceItem } from '@/shared/lib/sentence-engine';
import { getKidFriendlyVerbPillars } from '@/shared/lib/learning-pillars';
import { playJapaneseAudio } from '@/shared/lib/sound';
import { 
  Search, 
  ArrowLeft, 
  ChevronLeft, 
  ChevronRight, 
  Volume2, 
  Sparkles, 
  Layers, 
  Zap, 
  Check, 
  Bookmark, 
  ArrowRight, 
  ArrowLeftRight, 
  BookOpen,
  RotateCcw,
  ChevronDown,
  ChevronUp,
  Utensils,
  Compass,
  MessageSquare,
  Brain,
  Eye,
  Heart,
  Wrench,
  PenTool,
  Scissors,
  Package,
  Users,
  CreditCard,
  Briefcase
} from 'lucide-react';

const GROUP_FILTERS: ('ALL' | VerbGroup)[] = [
  'ALL',
  'Godan (Group 1)',
  'Ichidan (Group 2)',
  'Irregular (Group 3)',
];
const TRANSITIVITY_FILTERS: ('ALL' | VerbTransitivity)[] = [
  'ALL',
  'Transitive (他動詞)',
  'Intransitive (自動詞)'
];

type VerbFormKey = keyof VerbEntry['conjugations'];

const VERB_FORM_LESSONS = [
  { key: 'dictionary', label: 'Dictionary', japaneseLabel: '辞書形', simpleUse: 'Use the basic form with friends and in a dictionary.' },
  { key: 'polite', label: 'Polite present', japaneseLabel: 'ます形', simpleUse: 'Use this polite form in respectful everyday talk.' },
  { key: 'negative', label: 'Plain negative', japaneseLabel: 'ない形', simpleUse: 'Use this casual form to say that you do not do it.' },
  { key: 'negativePolite', label: 'Polite negative', japaneseLabel: 'ません', simpleUse: 'Use this polite form to say that you do not do it.' },
  { key: 'past', label: 'Plain past', japaneseLabel: 'た形', simpleUse: 'Use this casual form for something that happened.' },
  { key: 'pastPolite', label: 'Polite past', japaneseLabel: 'ました', simpleUse: 'Use this polite form for something that happened.' },
  { key: 'pastNegative', label: 'Plain past negative', japaneseLabel: 'なかった', simpleUse: 'Use this casual form to say that it did not happen.' },
  { key: 'teForm', label: 'Te-form', japaneseLabel: 'て形', simpleUse: 'Use this form to join actions or make a kind request.' },
  { key: 'potential', label: 'Potential', japaneseLabel: '可能形', simpleUse: 'Use this form to say that you can do it.' },
  { key: 'passive', label: 'Passive', japaneseLabel: '受身形', simpleUse: 'Use this form when an action happens to someone or something.' },
  { key: 'causative', label: 'Causative', japaneseLabel: '使役形', simpleUse: 'Use this form to make or let someone do it.' },
  { key: 'imperative', label: 'Imperative', japaneseLabel: '命令形', simpleUse: 'Use this strong command carefully.' },
  { key: 'volitional', label: 'Volitional', japaneseLabel: '意向形', simpleUse: "Use this form to say let's do it or I will do it." },
  { key: 'conditionalBa', label: 'Conditional -ba', japaneseLabel: 'ば形', simpleUse: 'Use this form to say if.' },
  { key: 'conditionalTara', label: 'Conditional -tara', japaneseLabel: 'たら形', simpleUse: 'Use this form to say if, when, or after.' },
] as const;



function getVerbLessonExamples(verb: VerbEntry): ExampleSentenceItem[] {
  if (verb.exampleSentences && verb.exampleSentences.length > 0) {
    return verb.exampleSentences.map(ex => ({
      japanese: ex.japanese,
      reading: (ex as any).reading || ex.japanese,
      romaji: ex.romaji || '',
      english: ex.english,
      contextNote: (ex as any).contextNote || (ex as any).context || 'Authentic Context'
    }));
  }
  return [];
}

// Icon mapping helper
const CATEGORY_ICON_MAP: Record<string, React.ElementType> = {
  cat_01_daily: Utensils,
  cat_02_movement: Compass,
  cat_03_communication: MessageSquare,
  cat_04_cognition: Brain,
  cat_05_senses: Eye,
  cat_06_emotion: Heart,
  cat_07_handling: Wrench,
  cat_08_creation: PenTool,
  cat_09_cutting_separation: Scissors,
  cat_10_binding_joining: Package,
  cat_11_social: Users,
  cat_12_commerce: CreditCard,
  cat_13_work_study: Briefcase,
  cat_14_change_nature: Sparkles,
  cat_15_abstract_state: Layers
};

export default function VerbMatrix() {
  const { 
    selectedLevel, 
    setSelectedLevel, 
    showRomaji, 
    toggleRomaji, 
    recordReview,
    recordActivity,
    setSelectedKanjiForModal
  } = useAppStore();

  const [searchQuery, setSearchQuery] = useState('');
  const deferredSearchQuery = React.useDeferredValue(searchQuery);
  const [selectedGroup, setSelectedGroup] = useState<'ALL' | VerbGroup>('ALL');
  const [selectedTrans, setSelectedTrans] = useState<'ALL' | VerbTransitivity>('ALL');
  const [selectedChapter, setSelectedChapter] = useState<'ALL' | string>('ALL');
  
  // Track collapsed state of chapters
  const [collapsedChapters, setCollapsedChapters] = useState<Record<string, boolean>>({});

  // Pagination per chapter or unified view limit
  const [chapterCardLimits, setChapterCardLimits] = useState<Record<string, number>>({});
  
  // Dedicated Separate Page View State
  const [viewMode, setViewMode] = useState<'catalog' | 'detail' | 'form'>('catalog');
  const catalogScrollPosRef = React.useRef<number>(0);
  const [activeVerbId, setActiveVerbId] = useState<string>(MASTER_VERB_DATABASE[0]?.id || '');
  const [activeFormKey, setActiveFormKey] = useState<VerbFormKey>('dictionary');
  const [savedToSRS, setSavedToSRS] = useState(false);
  const [fullVerbCache, setFullVerbCache] = useState<Record<string, VerbEntry>>({});
  const [isLoadingFullVerb, setIsLoadingFullVerb] = useState(false);

  // When activeVerbId changes and viewMode is detail or form, fetch full verb details if not already in cache
  useEffect(() => {
    if ((viewMode === 'detail' || viewMode === 'form') && activeVerbId) {
      if (fullVerbCache[activeVerbId]?.formExamples) return;
      let isCancelled = false;
      setIsLoadingFullVerb(true);
      fetch(`/api/verbs?id=${encodeURIComponent(activeVerbId)}`)
        .then(res => res.json())
        .then(data => {
          if (!isCancelled && data.item) {
            setFullVerbCache(prev => ({ ...prev, [activeVerbId]: data.item }));
          }
        })
        .catch(err => console.error('Failed to load verb details', err))
        .finally(() => {
          if (!isCancelled) setIsLoadingFullVerb(false);
        });
      return () => {
        isCancelled = true;
      };
    }
  }, [activeVerbId, viewMode, fullVerbCache]);

  // Handle escape key to return to catalog
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && viewMode === 'form') {
        setViewMode('detail');
      } else if (e.key === 'Escape' && viewMode === 'detail') {
        setViewMode('catalog');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [viewMode]);

  // Base filtered verbs based on JLPT level, Group, Transitivity, and Search query
  const baseFilteredVerbs = useMemo(() => {
    return MASTER_VERB_DATABASE.filter((verb) => {
      // Level filter (preserves N5, N4, N3, N2, N1)
      if (selectedLevel !== 'ALL' && verb.jlpt !== selectedLevel) {
        return false;
      }
      // Group filter
      if (selectedGroup !== 'ALL' && verb.group !== selectedGroup) {
        return false;
      }
      // Transitivity filter
      if (selectedTrans !== 'ALL' && !verb.transitivity.includes(selectedTrans.split(' ')[0])) {
        return false;
      }
      // Search query
      if (!deferredSearchQuery.trim()) return true;
      const q = deferredSearchQuery.toLowerCase().trim();
      return (
        verb.kanji.toLowerCase().includes(q) ||
        verb.reading.toLowerCase().includes(q) ||
        verb.romaji.toLowerCase().includes(q) ||
        verb.meaning.toLowerCase().includes(q) ||
        (verb.categoryTitle && verb.categoryTitle.toLowerCase().includes(q)) ||
        (verb.globalNumberStr && verb.globalNumberStr.toLowerCase().includes(q)) ||
        (verb.categoryNumberStr && verb.categoryNumberStr.toLowerCase().includes(q)) ||
        verb.nuanceExplanation.toLowerCase().includes(q)
      );
    });
  }, [selectedLevel, selectedGroup, selectedTrans, deferredSearchQuery]);

  // Group verbs by category based on base filters so chapter counts are always accurate
  const groupedCategories = useMemo(() => {
    const map = new Map<string, VerbEntry[]>();
    for (const cat of VERB_CATEGORIES) {
      map.set(cat.id, []);
    }
    for (const verb of baseFilteredVerbs) {
      const cid = verb.categoryId || 'cat_15_abstract_state';
      if (!map.has(cid)) {
        map.set(cid, []);
      }
      map.get(cid)!.push(verb);
    }
    return map;
  }, [baseFilteredVerbs]);

  // Filtered verbs respecting selectedChapter
  const filteredVerbs = useMemo(() => {
    if (selectedChapter === 'ALL') return baseFilteredVerbs;
    return baseFilteredVerbs.filter(v => (v.categoryId || 'cat_15_abstract_state') === selectedChapter);
  }, [baseFilteredVerbs, selectedChapter]);

  const activeVerb = useMemo(() => {
    if (activeVerbId && fullVerbCache[activeVerbId]) {
      return fullVerbCache[activeVerbId];
    }
    return MASTER_VERB_DATABASE.find(v => v.id === activeVerbId) || MASTER_VERB_DATABASE[0];
  }, [activeVerbId, fullVerbCache]);

  // Find index in filtered list for Prev/Next navigation
  const currentIndex = useMemo(() => {
    return filteredVerbs.findIndex(v => v.id === activeVerb?.id);
  }, [filteredVerbs, activeVerb]);

  const handleOpenDetail = (verb: VerbEntry) => {
    catalogScrollPosRef.current = window.scrollY;
    setActiveVerbId(verb.id);
    setViewMode('detail');
    setSavedToSRS(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    recordActivity({
      tab: 'verbs',
      itemTitle: `${verb.globalNumberStr || ''} ${verb.kanji} (${verb.reading}) - ${verb.meaning}`,
      itemId: verb.id,
      level: verb.jlpt
    });
  };

  const handleOpenForm = (formKey: VerbFormKey) => {
    setActiveFormKey(formKey);
    setViewMode('form');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFormCardKeyDown = (event: React.KeyboardEvent<HTMLDivElement>, formKey: VerbFormKey) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      handleOpenForm(formKey);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      handleOpenDetail(filteredVerbs[currentIndex - 1]);
    }
  };

  const handleNext = () => {
    if (currentIndex < filteredVerbs.length - 1) {
      handleOpenDetail(filteredVerbs[currentIndex + 1]);
    }
  };

  const playAudio = (text: string) => {
    playJapaneseAudio(text);
  };

  const handleAddToSRS = () => {
    if (!activeVerb) return;
    recordReview(
      activeVerb.id,
      'vocab',
      `${activeVerb.kanji} (${activeVerb.reading})`,
      `${activeVerb.meaning} [${activeVerb.group}]`,
      activeVerb.romaji,
      3
    );
    setSavedToSRS(true);
    setTimeout(() => setSavedToSRS(false), 2500);
  };

  const toggleChapterCollapse = (catId: string) => {
    setCollapsedChapters(prev => ({
      ...prev,
      [catId]: !prev[catId]
    }));
  };

  const expandAllChapters = () => setCollapsedChapters({});
  const collapseAllChapters = () => {
    const allCollapsed: Record<string, boolean> = {};
    for (const c of VERB_CATEGORIES) {
      allCollapsed[c.id] = true;
    }
    setCollapsedChapters(allCollapsed);
  };

  const scrollToChapter = (catId: string) => {
    setSelectedChapter('ALL');
    const el = document.getElementById(catId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Group badge colors
  const getGroupBadgeClass = (group: VerbGroup) => {
    if (group.includes('Godan')) {
      return 'bg-[#f4f1f6] dark:bg-white/10 text-[#3d3a44] dark:text-slate-200 border-black/10';
    }
    if (group.includes('Ichidan')) {
      return 'bg-[#f4f1f6] dark:bg-white/10 text-[#3d3a44] dark:text-slate-200 border-black/10';
    }
    return 'bg-[#f4f1f6] dark:bg-white/10 text-[#3d3a44] dark:text-slate-200 border-black/10';
  };

  // Transitivity badge colors
  const getTransBadgeClass = (trans: VerbTransitivity) => {
    if (trans.includes('Transitive (他動詞)')) {
      return 'bg-[#f4f1f6] dark:bg-white/10 text-[#3d3a44] dark:text-slate-200 border-black/10';
    }
    if (trans.includes('Intransitive (自動詞)')) {
      return 'bg-[#f4f1f6] dark:bg-white/10 text-[#3d3a44] dark:text-slate-200 border-black/10';
    }
    return 'bg-[#f4f1f6] dark:bg-white/10 text-[#3d3a44] dark:text-slate-200 border-black/10';
  };

  // JLPT badge color helper
  const getJLPTBadgeColor = (lvl: JLPTLevel) => {
    switch (lvl) {
      case 'N5': return 'bg-[#f4f1f6] dark:bg-white/10 text-[#3d3a44] dark:text-slate-200 border-black/10';
      case 'N4': return 'bg-[#f4f1f6] dark:bg-white/10 text-[#3d3a44] dark:text-slate-200 border-black/10';
      case 'N3': return 'bg-[#f4f1f6] dark:bg-white/10 text-[#3d3a44] dark:text-slate-200 border-black/10';
      case 'N2': return 'bg-[#f4f1f6] dark:bg-white/10 text-[#3d3a44] dark:text-slate-200 border-black/10';
      case 'N1': return 'bg-[#f4f1f6] dark:bg-white/10 text-[#111111] dark:text-white border-black/10 dark:border-white/15';
    }
  };

  const lessonExamples = activeVerb ? getVerbLessonExamples(activeVerb) : [];
  const simpleAction = activeVerb?.meaning.replace(/^to\s+/i, '').split(' / ')[0] || '';
  const simpleUse = activeVerb?.kanji === '起きる'
    ? 'Use it when someone wakes up or when something happens.'
    : `Use it when you want to ${simpleAction}.`;

  // ==========================================
  // VIEW MODE: CATALOG (THEMATIC HEADINGS & NUMBERED SECTIONS)
  // ==========================================
  if (viewMode === 'catalog') {
    return (
      <div className="space-y-6">
        
        {/* 1. HERO CURRICULUM HEADER */}
        <div className="relative overflow-hidden rounded-2xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#141416] p-3.5 lg:p-6 shadow-xs transition-colors">
          <div className="hidden lg:block absolute top-0 right-0 -mr-16 -mt-16 h-64 w-64 rounded-full bg-[#fce1ea]/50 dark:bg-white/5 blur-3xl pointer-events-none" />
          
          <div className="hidden lg:flex relative z-10 flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-[#f4f1f6] dark:bg-white/10 text-[#111111] dark:text-white border border-black/10 dark:border-white/15 mb-3">
                <Zap className="w-3.5 h-3.5" />
                <span>Action words</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-black text-[#111111] dark:text-white tracking-tight">
                Japanese action words
              </h1>
              <p className="mt-2 text-sm text-[#111111] dark:text-slate-200 max-w-2xl leading-relaxed">
                Learn words like eat, go, play, and see. Pick a word to see how it changes.
              </p>
            </div>

            {/* Metrics Counters */}
            <div className="flex items-center gap-3 shrink-0">
              <div className="p-3.5 rounded-xl border border-black/10 dark:border-white/15 bg-[#f7f4f7] dark:bg-[#141416] text-center min-w-[90px]">
                <div className="text-2xl font-black text-[#111111] dark:text-white dark:text-white">
                  {MASTER_VERB_DATABASE.length}
                </div>
                <div className="text-[10px] font-bold text-[#111111] uppercase tracking-wider mt-0.5">
                  Total Verbs
                </div>
              </div>
              <div className="p-3.5 rounded-xl border border-black/10 dark:border-white/15 bg-[#f7f4f7] dark:bg-[#141416] text-center min-w-[90px]">
                <div className="text-2xl font-black text-[#6a6670] dark:text-slate-200">
                  15
                </div>
                <div className="text-[10px] font-bold text-[#111111] uppercase tracking-wider mt-0.5">
                  Chapters
                </div>
              </div>
              <div className="p-3.5 rounded-xl border border-black/10 dark:border-white/15 bg-[#f7f4f7] dark:bg-[#141416] text-center min-w-[90px]">
                <div className="text-2xl font-black text-[#6a6670] dark:text-slate-200">
                  15
                </div>
                <div className="text-[10px] font-bold text-[#111111] uppercase tracking-wider mt-0.5">
                  Conjugations
                </div>
              </div>
            </div>
          </div>

          {/* Search and Filters Bar */}
          <div className="lg:mt-6 lg:pt-6 lg:border-t lg:border-black/5 dark:lg:border-white/15 space-y-2.5 lg:space-y-4">
            
            {/* Search Input */}
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6a6670]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Find an action word, like 食べる..."
                className="w-full pl-11 pr-4 py-3 rounded-xl border border-black/10 dark:border-white/15 bg-[#f7f4f7] dark:bg-[#141416] text-sm text-[#111111] dark:text-indigo-50 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#111111] dark:focus:ring-white/50 transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs text-[#6a6670] hover:text-[#3d3a44] dark:hover:text-slate-200 px-2 py-1 rounded-md"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Filter Pills Grid */}
            <div className="flex flex-wrap items-center justify-between gap-4 text-xs">
              
              <span className="px-3 py-1 rounded-full bg-[#f7f4f7] dark:bg-white/10 text-xs font-bold text-[#55505c] dark:text-slate-300 border border-black/5 dark:border-white/10">
                {selectedLevel === 'ALL' ? 'All JLPT Levels' : `JLPT ${selectedLevel}`}
              </span>

              {/* Group Filter (Godan/Ichidan/Irregular) */}
              <div className="flex flex-nowrap overflow-x-auto scrollbar-none lg:flex-wrap items-center gap-1.5 w-full lg:w-auto pb-0.5 lg:pb-0">
                <span className="font-bold text-[#111111] dark:text-slate-200 mr-1 shrink-0">Group:</span>
                {GROUP_FILTERS.map((grp) => {
                  const label = grp === 'ALL' ? 'All Groups' : grp.split(' ')[0];
                  return (
                    <button
                      key={grp}
                      onClick={() => setSelectedGroup(grp)}
                      className={`px-2.5 py-1 rounded-lg font-medium transition-all whitespace-nowrap shrink-0 ${
                        selectedGroup === grp
                          ? 'bg-[#E8633A] text-white dark:bg-white dark:text-[#111111] shadow-xs'
                          : 'bg-[#f7f4f7] dark:bg-white/10 text-[#111111] dark:text-slate-200 hover:bg-[#efeaf0] dark:hover:bg-white/10 dark:hover:bg-[#2a2a2e]'
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>

              {/* Transitivity Filter */}
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="font-bold text-[#111111] dark:text-slate-200 mr-1">Type:</span>
                {TRANSITIVITY_FILTERS.map((tr) => {
                  const label = tr === 'ALL' ? 'All Types' : tr.includes('Transitive') ? '他動詞 (Trans)' : '自動詞 (Intrans)';
                  return (
                    <button
                      key={tr}
                      onClick={() => setSelectedTrans(tr)}
                      className={`px-2.5 py-1 rounded-lg font-medium transition-all ${
                        selectedTrans === tr
                          ? 'bg-[#E8633A] text-white dark:bg-white dark:text-[#111111] shadow-xs'
                          : 'bg-[#f7f4f7] dark:bg-white/10 text-[#111111] dark:text-slate-200 hover:bg-[#efeaf0] dark:hover:bg-white/10 dark:hover:bg-[#2a2a2e]'
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>

              {/* Expand / Collapse All Controls */}
              <div className="flex items-center gap-2">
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

          </div>
        </div>

        {/* 2. THEMATIC CHAPTERS QUICK-JUMP BAR */}
        <div className="rounded-2xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#141416] p-4 shadow-sm">
          <div className="flex items-center justify-between text-xs font-bold text-[#111111] dark:text-slate-200 uppercase tracking-wider mb-3">
            <span>Browse by Thematic Chapter Heading</span>
            <span className="text-[11px] font-normal normal-case">
              Click any heading to jump directly to it
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedChapter('ALL')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                selectedChapter === 'ALL'
                  ? 'bg-[#E8633A] text-white shadow-xs'
                  : 'bg-[#f7f4f7] dark:bg-white/10 text-[#111111] dark:text-slate-200 hover:bg-[#efeaf0] dark:hover:bg-white/10 dark:hover:bg-slate-750'
              }`}
            >
              All 15 Chapters ({baseFilteredVerbs.length})
            </button>

            {VERB_CATEGORIES.map((cat) => {
              const count = groupedCategories.get(cat.id)?.length || 0;
              const Icon = CATEGORY_ICON_MAP[cat.id] || Layers;
              const isSelected = selectedChapter === cat.id;

              return (
                <button
                  key={cat.id}
                  onClick={() => {
                    if (selectedChapter === cat.id) {
                      setSelectedChapter('ALL');
                    } else {
                      setSelectedChapter(cat.id);
                      scrollToChapter(cat.id);
                    }
                  }}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                    isSelected
                      ? 'bg-[#E8633A] text-white dark:bg-white dark:text-[#111111] border-rose-600 shadow-xs'
                      : count > 0
                      ? 'bg-white dark:bg-[#141416] text-[#111111] dark:text-slate-200 border-black/10 dark:border-white/15 hover:border-[#111111] dark:hover:border-white'
                      : 'opacity-40 pointer-events-none border-transparent'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{cat.number}. {cat.title.split(',')[0]}</span>
                  <span className={`text-[10px] px-1.5 py-0.2 rounded-md ${isSelected ? 'bg-white/20 text-white' : 'bg-[#f7f4f7] dark:bg-[#18254c] text-[#111111] dark:text-slate-200'}`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 3. CHAPTER SECTIONS WITH SEQUENTIAL NUMBERING */}
        {filteredVerbs.length === 0 ? (
          <div className="p-12 text-center rounded-2xl border border-dashed border-black/10 dark:border-white/15 bg-white dark:bg-[#141416]/50">
            <RotateCcw className="w-8 h-8 mx-auto text-[#6a6670] mb-3" />
            <h3 className="text-base font-bold text-[#111111] dark:text-slate-200">No verbs match your search or filters</h3>
            <p className="text-sm text-[#111111] mt-1 max-w-sm mx-auto">
              Try clearing your search query or selecting &quot;ALL&quot; for JLPT level, group, and chapter.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedLevel('ALL');
                setSelectedGroup('ALL');
                setSelectedTrans('ALL');
                setSelectedChapter('ALL');
              }}
              className="mt-4 px-4 py-2 rounded-xl bg-[#E8633A] hover:bg-[#D5552E] text-white text-xs font-semibold transition-all"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="space-y-8">
            {VERB_CATEGORIES.map((cat) => {
              if (selectedChapter !== 'ALL' && selectedChapter !== cat.id) return null;
              const catVerbs = groupedCategories.get(cat.id) || [];
              if (catVerbs.length === 0) return null;

              const isCollapsed = collapsedChapters[cat.id] || false;
              const Icon = CATEGORY_ICON_MAP[cat.id] || Layers;
              const defaultLimit = selectedChapter === 'ALL' ? 8 : 36;
              const limit = chapterCardLimits[cat.id] || defaultLimit;
              const displayedVerbs = catVerbs.slice(0, limit);

              // Calculate JLPT distribution in this chapter
              const jlptCounts: Record<string, number> = {};
              for (const v of catVerbs) {
                jlptCounts[v.jlpt] = (jlptCounts[v.jlpt] || 0) + 1;
              }

              return (
                <section
                  key={cat.id}
                  id={cat.id}
                  className="rounded-2xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#141416] shadow-sm overflow-hidden transition-all scroll-mt-20"
                >
                  
                  {/* CHAPTER HEADING BANNER */}
                  <div
                    onClick={() => toggleChapterCollapse(cat.id)}
                    className="p-5 sm:p-6 bg-[#f7f4f7] dark:bg-white/10/60 border-b border-black/5 dark:border-white/15 cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-4 select-none hover:bg-[#efeaf0] dark:hover:bg-white/10 dark:hover:bg-[#222226]/70 transition-colors"
                  >
                    <div className="flex items-start gap-4">
                      {/* Chapter Number Badge with Icon */}
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#E8633A] text-white shadow-md">
                        <Icon className="w-6 h-6" />
                      </div>

                      <div>
                        <div className="flex items-center gap-2 mb-1 flex-wrap">
                          <span className="text-[11px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md bg-[#f4f1f6] dark:bg-white/10 text-[#111111] dark:text-white border border-black/10 dark:border-white/15">
                            Chapter {cat.number}
                          </span>
                          <span translate="no" className="notranslate font-jp text-xs font-bold text-[#111111] dark:text-slate-200">
                            {cat.japanese}
                          </span>
                        </div>

                        <h2 className="text-lg sm:text-xl font-black text-[#111111] dark:text-white">
                          {cat.number}. {cat.title}
                        </h2>

                        <p className="text-xs text-[#111111] dark:text-slate-200 mt-1 max-w-2xl">
                          {cat.description}
                        </p>
                      </div>
                    </div>

                    {/* Chapter Stats & Collapse Toggle */}
                    <div className="flex items-center gap-3 shrink-0 self-end sm:self-center">
                      
                      {/* JLPT Breakdown Badges */}
                      <div className="hidden md:flex items-center gap-1.5 text-[10px] font-bold">
                        {(['N5', 'N4', 'N3', 'N2', 'N1'] as JLPTLevel[]).map((lvl) => {
                          const count = jlptCounts[lvl] || 0;
                          if (count === 0) return null;
                          return (
                            <span
                              key={lvl}
                              className={`px-2 py-0.5 rounded-md border ${getJLPTBadgeColor(lvl)}`}
                              title={`${count} verbs at ${lvl} level in this chapter`}
                            >
                              {lvl}: {count}
                            </span>
                          );
                        })}
                      </div>

                      {/* Total in Chapter Pill */}
                      <div className="px-3 py-1 rounded-full bg-[#f7f4f7] dark:bg-white/10 text-[#111111] dark:text-slate-200 text-xs font-bold">
                        {catVerbs.length} Verbs
                      </div>

                      {/* Toggle Chevron */}
                      <button
                        className="p-1.5 rounded-xl hover:bg-[#efeaf0] dark:hover:bg-white/10 dark:hover:bg-[#2a2a2e] text-[#6a6670] transition-colors"
                        title={isCollapsed ? 'Expand chapter' : 'Collapse chapter'}
                      >
                        {isCollapsed ? <ChevronDown className="w-5 h-5" /> : <ChevronUp className="w-5 h-5" />}
                      </button>

                    </div>
                  </div>

                  {/* VERBS GRID UNDER HEADING */}
                  {!isCollapsed && (
                    <div className="p-5 sm:p-6 space-y-6">
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                        {displayedVerbs.map((verb, idx) => (
                          <div
                            key={`${verb.id}_${idx}`}
                            onClick={() => handleOpenDetail(verb)}
                            onKeyDown={(event) => {
                              if (event.key === 'Enter' || event.key === ' ') {
                                event.preventDefault();
                                handleOpenDetail(verb);
                              }
                            }}
                            role="button"
                            tabIndex={0}
                            aria-label={`Open the lesson for ${verb.kanji}, ${verb.meaning}`}
                            className="group relative flex flex-col justify-between p-4 sm:p-5 rounded-2xl border border-black/10 dark:border-white/15/90 bg-white dark:bg-[#141416] hover:border-[#111111]/50 dark:hover:border-white/50 dark:hover:border-[#111111]/50 dark:hover:border-white/50 hover:shadow-md transition-all duration-200 cursor-pointer text-left"
                          >
                            <div>
                              
                              {/* Top Bar: Sequential Number Badge + JLPT + Group + Transitivity */}
                              <div className="flex items-center justify-between gap-2 mb-3">
                                
                                {/* Numbers (Global Number & Section Number) */}
                                <div className="flex items-center gap-1.5">
                                  <span className="font-mono text-xs font-black px-2 py-0.5 rounded-md bg-[#E8633A] text-white shadow-2xs">
                                    {verb.globalNumberStr || `#${(verb.globalIndex || 1).toString().padStart(4, '0')}`}
                                  </span>
                                  <span className="font-mono text-[10px] text-[#6a6670] font-semibold hidden sm:inline">
                                    {verb.categoryNumberStr}
                                  </span>
                                </div>

                                <div className="flex items-center gap-1.5">
                                  {/* JLPT Badge */}
                                  <span className={`px-2 py-0.5 rounded-md text-[10px] font-black uppercase tracking-wider border ${getJLPTBadgeColor(verb.jlpt)}`}>
                                    {verb.jlpt}
                                  </span>

                                  {/* Group Badge */}
                                  <span className={`px-2 py-0.5 rounded-md text-[10px] font-medium border ${getGroupBadgeClass(verb.group)}`}>
                                    {verb.group.split(' ')[0]}
                                  </span>

                                  {/* Transitivity Badge */}
                                  <span className={`px-2 py-0.5 rounded-md text-[10px] font-medium border ${getTransBadgeClass(verb.transitivity)}`}>
                                    {verb.transitivity.includes('Transitive') ? '他動詞' : '自動詞'}
                                  </span>
                                </div>
                              </div>

                              {/* Headword: Kanji + Reading + Romaji */}
                              <div className="flex items-baseline justify-between gap-3">
                                <div>
                                  <div className="flex items-baseline gap-2">
                                    <span translate="no" className="notranslate font-jp text-3xl font-black text-[#111111] dark:text-white group-hover:text-[#111111] dark:group-hover:text-white transition-colors">
                                      {verb.kanji}
                                    </span>
                                    <span translate="no" className="notranslate font-jp text-sm font-semibold text-[#111111] dark:text-slate-200">
                                      {verb.reading}
                                    </span>
                                  </div>
                                  {showRomaji && (
                                    <div className="text-xs font-mono text-[#111111] dark:text-slate-200 mt-0.5">
                                      {verb.romaji}
                                    </div>
                                  )}
                                </div>

                                {/* Quick Audio Playback */}
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    playAudio(verb.kanji);
                                  }}
                                  className="p-2 rounded-xl text-[#6a6670] hover:text-[#111111] dark:hover:text-white hover:bg-[#f4f1f6] dark:hover:bg-white/10 dark:hover:bg-[#111111] dark:hover:bg-white/10 transition-colors"
                                  title="Pronounce verb"
                                >
                                  <Volume2 className="w-4 h-4" />
                                </button>
                              </div>

                              {/* English Meaning */}
                              <p className="mt-3 text-sm font-medium text-[#111111] dark:text-slate-200 line-clamp-1">
                                {verb.meaning}
                              </p>

                              {/* Quick Conjugation Snapshot */}
                              <div className="mt-3 pt-3 border-t border-black/5 dark:border-white/15 grid grid-cols-2 gap-2 text-xs">
                                <div className="bg-[#f7f4f7] dark:bg-[#141416] p-2 rounded-lg">
                                  <span className="text-[10px] font-medium text-[#6a6670] block">Polite (ます)</span>
                                  <span translate="no" className="notranslate font-jp font-bold text-[#111111] dark:text-slate-200 line-clamp-1">
                                    {verb.conjugations.polite.japanese}
                                  </span>
                                </div>
                                <div className="bg-[#f7f4f7] dark:bg-[#141416] p-2 rounded-lg">
                                  <span className="text-[10px] font-medium text-[#6a6670] block">Te-form (て)</span>
                                  <span translate="no" className="notranslate font-jp font-bold text-[#111111] dark:text-slate-200 line-clamp-1">
                                    {verb.conjugations.teForm.japanese}
                                  </span>
                                </div>
                              </div>
                            </div>

                            {/* Card Footer: Particle hint + View Matrix link */}
                            <div className="mt-4 pt-3 border-t border-black/5 dark:border-white/15 flex items-center justify-between text-xs text-[#111111]">
                              <span className="line-clamp-1 text-[11px] text-[#6a6670]">
                                {verb.particles[0] || '15 Forms'}
                              </span>
                              <div className="flex items-center gap-1 font-semibold text-[#111111] dark:text-white dark:text-white group-hover:translate-x-1 transition-transform">
                                <span>Open lesson</span>
                                <ArrowRight className="w-3.5 h-3.5" />
                              </div>
                            </div>

                          </div>
                        ))}
                      </div>

                      {/* Chapter Show More Button */}
                      {limit < catVerbs.length && (
                        <div className="pt-2 text-center">
                          <button
                            onClick={() => {
                              setChapterCardLimits(prev => ({
                                ...prev,
                                [cat.id]: Math.min((prev[cat.id] || defaultLimit) + 24, catVerbs.length)
                              }));
                            }}
                            className="px-5 py-2.5 rounded-xl border border-black/10 dark:border-white/15 bg-[#f7f4f7] dark:bg-[#141416] hover:bg-[#efeaf0] dark:hover:bg-white/10 dark:hover:bg-slate-750 text-xs font-bold text-[#111111] dark:text-slate-200 transition-all inline-flex items-center gap-2"
                          >
                            <span>Load More in Chapter {cat.number}</span>
                            <span className="text-[11px] font-normal opacity-70">
                              ({limit} of {catVerbs.length} shown)
                            </span>
                          </button>
                        </div>
                      )}

                    </div>
                  )}

                </section>
              );
            })}
          </div>
        )}

      </div>
    );
  }

  if (viewMode === 'form' && activeVerb) {
    const lesson = VERB_FORM_LESSONS.find(item => item.key === activeFormKey);
    const form = activeVerb.conjugations[activeFormKey];

    if (lesson) {
      return (
        <div className="space-y-6 animate-fadeIn pb-12">
          <div className="sticky top-14 z-30 -mx-3 sm:-mx-6 px-3 sm:px-6 py-3 bg-white dark:bg-[#141416] backdrop-blur-md border-b border-black/10 dark:border-white/15 shadow-xs">
            <button
              type="button"
              onClick={() => setViewMode('detail')}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#f7f4f7] dark:bg-white/10 text-[#111111] dark:text-slate-200 text-xs font-bold border border-black/10 dark:border-white/15"
            >
              <ArrowLeft className="w-4 h-4 text-[#111111] dark:text-white" />
              Back to {activeVerb.kanji}
            </button>
          </div>

          <section className="rounded-2xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#141416] p-6 sm:p-8 shadow-sm">
            <div className="text-xs font-bold uppercase tracking-wider text-[#111111] dark:text-white">Word form lesson</div>
            <h1 className="mt-2 text-2xl sm:text-3xl font-black text-[#111111] dark:text-white">
              {lesson.label} ({lesson.japaneseLabel})
            </h1>
            <div className="mt-6 flex flex-wrap items-end gap-x-4 gap-y-2">
              <div translate="no" className="notranslate font-jp text-5xl font-black text-[#111111] dark:text-white">{form.japanese}</div>
              {showRomaji && <div className="text-lg font-mono text-[#6a6670]">{form.romaji}</div>}
              <button
                type="button"
                onClick={() => playAudio(form.japanese)}
                className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-[#f4f1f6] dark:bg-white/10 text-[#111111] dark:text-white text-xs font-bold border border-black/10 dark:border-white/15"
              >
                <Volume2 className="w-4 h-4" /> Hear it
              </button>
            </div>
            <p className="mt-5 max-w-2xl rounded-xl border border-black/10 dark:border-white/15/80 bg-[#f7f4f7] dark:border-white/15 dark:bg-white/10 px-4 py-3 text-sm leading-relaxed text-[#111111] dark:text-slate-200">
              {lesson.simpleUse}
            </p>
          </section>

          <section className="rounded-2xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#141416] p-6 sm:p-8 shadow-sm">
            <h2 className="text-xl sm:text-2xl font-black text-[#111111] dark:text-white">Authentic Examples</h2>
            <p className="mt-1 text-sm text-[#111111] dark:text-slate-200">Read the authentic sentence, then listen to it.</p>
            <div className="mt-6 space-y-3">
              {isLoadingFullVerb && (!activeVerb.formExamples || !activeVerb.formExamples[activeFormKey]) ? (
                <div className="flex items-center justify-center py-12 text-sm text-[#6a6670]">
                  <div className="w-5 h-5 border-2 border-[#E8633A] border-t-transparent rounded-full animate-spin mr-3" />
                  Loading bespoke examples...
                </div>
              ) : (
                (() => {
                  const specificExamples = activeVerb.formExamples?.[activeFormKey];
                  const examplesToRender =
                    specificExamples && specificExamples.length > 0
                      ? specificExamples
                      : activeFormKey === 'dictionary'
                      ? (activeVerb.exampleSentences || [])
                      : [];

                  if (examplesToRender.length === 0) {
                    return (
                      <div className="rounded-xl border border-dashed border-black/10 dark:border-white/15 bg-[#f7f4f7] dark:bg-[#141416] p-6 text-center">
                        <p className="text-sm font-semibold text-[#111111] dark:text-slate-200">
                          No {lesson.label.toLowerCase()} ({lesson.japaneseLabel}) examples available for this verb yet.
                        </p>
                        <p className="mt-1 text-xs text-[#111111] dark:text-slate-200">
                          Practice the conjugated form shown above: <span translate="no" className="notranslate font-jp font-bold text-[#111111] dark:text-white">{form.japanese}</span> ({form.romaji}).
                        </p>
                      </div>
                    );
                  }

                  return examplesToRender.slice(0, 10).map((example: any, index: number) => {
                    const japanese = example.japanese;
                    return (
                      <article key={`${activeFormKey}-${index}`} className="flex items-start justify-between gap-4 rounded-xl border border-black/5 dark:border-white/15 bg-[#f7f4f7] dark:bg-[#141416] p-4">
                        <div>
                          <div className="text-[10px] font-black uppercase tracking-wider text-[#111111] dark:text-white">{index + 1}. {example.contextNote || 'Authentic Context'}</div>
                          <div translate="no" className="notranslate mt-1 font-jp text-base font-bold text-[#111111] dark:text-indigo-50">{japanese}</div>
                          {showRomaji && <div className="mt-1 text-xs font-mono text-[#111111] dark:text-slate-200">{example.romaji}</div>}
                          <div className="mt-1 text-sm text-[#111111] dark:text-slate-200">{example.english}</div>
                        </div>
                        <button type="button" onClick={() => playAudio(japanese)} className="shrink-0 rounded-xl border border-black/10 dark:border-white/15 p-2 text-[#6a6670] hover:text-[#111111] dark:hover:text-white" title="Listen to example">
                          <Volume2 className="w-4 h-4" />
                        </button>
                      </article>
                    );
                  });
                })()
              )}
            </div>
          </section>
        </div>
      );
    }
  }

  // ==========================================
  // VIEW MODE: DEDICATED SEPARATE PAGE
  // ==========================================
  const verbPillars = getKidFriendlyVerbPillars(activeVerb);
  const firstKanji = activeVerb.kanji.match(/[\u4e00-\u9faf]/)?.[0] || null;

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      
      {/* 1. STICKY TOP NAVIGATION BAR */}
      <div className="sticky top-14 z-30 -mx-3 sm:-mx-6 px-3 sm:px-6 py-3 bg-white dark:bg-[#141416] backdrop-blur-md border-b border-black/10 dark:border-white/15 shadow-xs flex items-center justify-between gap-3 transition-colors">
        
        {/* Prominent Back Button & Breadcrumb */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              setViewMode('catalog');
              requestAnimationFrame(() => {
                window.scrollTo({ top: catalogScrollPosRef.current, behavior: 'instant' });
              });
            }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-[#f7f4f7] dark:bg-white/10 hover:bg-[#f4f1f6] dark:hover:bg-white/10 hover:text-[#111111] dark:hover:text-white dark:hover:bg-slate-750 text-[#111111] dark:text-slate-200 text-xs font-bold transition-all border border-black/10 dark:border-white/15 shadow-xs"
          >
            <ArrowLeft className="w-4 h-4 text-[#111111] dark:text-white" />
            <span>← Back to All Verbs</span>
          </button>

          <div className="hidden md:flex items-center gap-2 text-xs text-[#6a6670]">
            <span>/</span>
            <span className="font-mono font-bold text-[#111111] dark:text-white bg-[#f7f4f7] dark:bg-white/10 px-2 py-0.5 rounded">
              {activeVerb.globalNumberStr || `#${(activeVerb.globalIndex || 1).toString().padStart(4, '0')}`}
            </span>
            <span>/</span>
            <span className="font-semibold text-[#111111] dark:text-white">{activeVerb.jlpt}</span>
            <span>/</span>
            <span className="font-bold text-[#111111] dark:text-slate-200">
              {activeVerb.kanji} ({activeVerb.reading})
            </span>
          </div>
        </div>

        {/* Action Controls: Prev/Next & SRS */}
        <div className="flex items-center gap-2">
          
          <button
            onClick={handleAddToSRS}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
              savedToSRS
                ? 'bg-[#E8633A] text-white dark:bg-white dark:text-[#111111] border-emerald-600 shadow-xs'
                : 'bg-white dark:bg-[#141416] text-[#111111] dark:text-slate-200 border-black/10 dark:border-white/15 hover:border-[#111111]/40 dark:hover:border-white/40 hover:text-[#111111] dark:hover:text-white'
            }`}
          >
            {savedToSRS ? <Check className="w-3.5 h-3.5" /> : <Bookmark className="w-3.5 h-3.5" />}
            <span className="hidden sm:inline">{savedToSRS ? 'Saved to SRS' : 'Add to SRS'}</span>
          </button>

          <button
            onClick={handlePrev}
            disabled={currentIndex <= 0}
            className="p-1.5 rounded-xl bg-[#f7f4f7] dark:bg-white/10 hover:bg-[#efeaf0] dark:hover:bg-white/10 dark:hover:bg-[#2a2a2e] disabled:opacity-30 disabled:pointer-events-none text-[#111111] dark:text-slate-200 border border-black/10 dark:border-white/15 transition-colors"
            title="Previous verb"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <span className="text-xs font-mono text-[#6a6670] px-1 hidden sm:inline">
            {currentIndex + 1} / {filteredVerbs.length}
          </span>

          <button
            onClick={handleNext}
            disabled={currentIndex >= filteredVerbs.length - 1}
            className="p-1.5 rounded-xl bg-[#f7f4f7] dark:bg-white/10 hover:bg-[#efeaf0] dark:hover:bg-white/10 dark:hover:bg-[#2a2a2e] disabled:opacity-30 disabled:pointer-events-none text-[#111111] dark:text-slate-200 border border-black/10 dark:border-white/15 transition-colors"
            title="Next verb"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

      </div>

      {/* 2. HERO VERB BANNER CARD */}
      <div className="rounded-2xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#141416] p-6 sm:p-8 shadow-sm transition-colors">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          
          <div>
            {/* Badges Bar: Number + Chapter + JLPT + Group + Transitivity */}
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="px-2.5 py-0.5 rounded-md font-mono text-xs font-black bg-[#E8633A] text-white shadow-2xs">
                {activeVerb.globalNumberStr || `#${(activeVerb.globalIndex || 1).toString().padStart(4, '0')}`}
              </span>
              {activeVerb.categoryTitle && (
                <span className="px-2.5 py-0.5 rounded-md text-xs font-bold bg-[#f7f4f7] dark:bg-white/10 text-[#111111] dark:text-slate-200 border border-black/10 dark:border-white/15">
                  {activeVerb.categoryTitle}
                </span>
              )}
              <span className={`px-2.5 py-0.5 rounded-full text-xs font-black uppercase tracking-wider border ${getJLPTBadgeColor(activeVerb.jlpt)}`}>
                JLPT {activeVerb.jlpt}
              </span>
              <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${getGroupBadgeClass(activeVerb.group)}`}>
                {activeVerb.group}
              </span>
              <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${getTransBadgeClass(activeVerb.transitivity)}`}>
                {activeVerb.transitivity}
              </span>
            </div>

            {/* Kanji & Reading Headword */}
            <div className="flex items-baseline gap-4 flex-wrap">
              <div className="flex items-center gap-2">
                <h1 
                  translate="no" 
                  className={`notranslate font-jp text-5xl sm:text-6xl font-black text-[#111111] dark:text-white tracking-tight ${firstKanji ? 'cursor-pointer hover:text-[#111111] dark:hover:text-white transition-colors' : ''}`}
                  onClick={() => firstKanji && setSelectedKanjiForModal(firstKanji)}
                  title={firstKanji ? `Click to see details & puzzle for kanji ${firstKanji}` : undefined}
                >
                  {activeVerb.kanji}
                </h1>
                {firstKanji && (
                  <button
                    onClick={() => setSelectedKanjiForModal(firstKanji)}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-[#f7f4f7] hover:bg-[#efeaf0] dark:hover:bg-white/10 dark:bg-white/10 dark:hover:bg-purple-900/40 text-[#3d3a44] dark:text-slate-200 border border-black/10 dark:border-white/15 text-xs font-bold transition-all shadow-2xs"
                    title={`Click to see kanji details for ${firstKanji}`}
                  >
                    <span>Kanji story</span>
                    <span translate="no" className="notranslate font-jp text-sm font-black">{firstKanji}</span>
                  </button>
                )}
              </div>
              <div className="space-y-0.5">
                <span translate="no" className="notranslate font-jp text-2xl sm:text-3xl font-bold text-[#111111] dark:text-white">
                  {activeVerb.reading}
                </span>
                {showRomaji && (
                  <div className="text-sm font-mono text-[#111111] dark:text-slate-200">
                    {activeVerb.romaji}
                  </div>
                )}
              </div>

              {/* Pronunciation Button */}
              <button
                onClick={() => playAudio(activeVerb.kanji)}
                className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-[#f4f1f6] dark:bg-white/10 hover:bg-black/10 dark:hover:bg-white/15 text-[#111111] dark:text-white text-xs font-bold border border-black/10 dark:border-white/15 transition-colors"
              >
                <Volume2 className="w-4 h-4" />
                <span>Hear it</span>
              </button>
            </div>

            {/* English Definition */}
            <div className="mt-4 text-xl sm:text-2xl font-bold text-[#111111] dark:text-indigo-50">
              {activeVerb.meaning}
            </div>
            
            <p className="mt-2 text-sm text-[#111111] dark:text-slate-200 max-w-3xl leading-relaxed">
              {activeVerb.nuanceExplanation}
            </p>

            <div className="mt-4 max-w-3xl rounded-xl border border-black/10 dark:border-white/15/80 bg-[#f7f4f7] px-4 py-3 dark:border-white/15 dark:bg-white/10">
              <p className="text-sm leading-relaxed text-[#111111] dark:text-slate-200">
                <strong className="text-[#111111] dark:text-white">Use it when:</strong> {simpleUse}
              </p>
              <p className="mt-1 text-xs font-semibold text-[#111111] dark:text-slate-200">
                Press Hear to listen. Then read one easy example below.
              </p>
            </div>
          </div>

          {/* Quick Conjugation Snapshot */}
          <div className="shrink-0 bg-[#f7f4f7] dark:bg-[#141416] p-4 rounded-xl border border-black/10 dark:border-white/15 min-w-[240px]">
            <div className="text-xs font-bold text-[#6a6670] uppercase tracking-wider mb-2">
              Main forms
            </div>
            <div className="space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-[#111111]">Dictionary:</span>
                <span translate="no" className="notranslate font-jp font-bold text-[#111111] dark:text-indigo-50">
                  {activeVerb.conjugations.dictionary.japanese}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#111111]">Polite (ます):</span>
                <span translate="no" className="notranslate font-jp font-bold text-[#111111] dark:text-white">
                  {activeVerb.conjugations.polite.japanese}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#111111]">Negative (ない):</span>
                <span translate="no" className="notranslate font-jp font-bold text-[#111111] dark:text-indigo-50">
                  {activeVerb.conjugations.negative.japanese}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#111111]">Past (た):</span>
                <span translate="no" className="notranslate font-jp font-bold text-[#111111] dark:text-indigo-50">
                  {activeVerb.conjugations.past.japanese}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#111111]">Te-form (て):</span>
                <span translate="no" className="notranslate font-jp font-bold text-[#3d3a44] dark:text-slate-200">
                  {activeVerb.conjugations.teForm.japanese}
                </span>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* 2.5 THE 3 BIG QUESTIONS (Why is it there? Where should we use it? What is its purpose?) */}
      <div className="rounded-2xl border-2 border-black/10 dark:border-white/15 bg-gradient-to-br from-[#f7f4f7] dark:from-white/5 via-orange-50/40 to-white dark:from-[#14120b] dark:via-[#1a1a1d] dark:to-[#141416] p-5 sm:p-6 shadow-sm space-y-4">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-2 text-[#3d3a44] dark:text-slate-200 font-black text-xs uppercase tracking-wider">
            <Sparkles className="w-4 h-4 text-[#6a6670]" />
            <span>The 3 Big Questions (三大の疑問)</span>
            <span className="text-[11px] font-medium text-[#111111] dark:text-slate-200 lowercase">• easy to understand for everyone</span>
          </div>

          {firstKanji && (
            <button
              onClick={() => setSelectedKanjiForModal(firstKanji)}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-white dark:bg-white/10 text-[#3d3a44] dark:text-slate-200 border border-black/10 dark:border-white/15 text-xs font-bold shadow-2xs hover:scale-[1.02] transition-transform"
            >
              <span>Explore Kanji &amp; Puzzle</span>
              <span translate="no" className="notranslate font-jp text-sm font-black">{firstKanji}</span>
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Question 1: Why is it there? */}
          <div className="rounded-xl bg-white dark:bg-[#141416] p-4 border border-black/10 dark:border-white/15 space-y-2 shadow-2xs">
            <div className="flex items-center gap-1.5 text-xs font-black text-[#111111] dark:text-white">
              <span className="text-base">❓</span>
              <span>Why is this word here?</span>
            </div>
            <p className="text-xs sm:text-sm text-[#111111] dark:text-slate-200 leading-relaxed font-medium">
              {verbPillars.whyIsItThere}
            </p>
          </div>

          {/* Question 2: Where should we use it? */}
          <div className="rounded-xl bg-white dark:bg-[#141416] p-4 border border-black/10 dark:border-white/15 space-y-2 shadow-2xs">
            <div className="flex items-center gap-1.5 text-xs font-black text-[#3d3a44] dark:text-slate-200">
              <span className="text-base">📍</span>
              <span>Where should we use it?</span>
            </div>
            <p className="text-xs sm:text-sm text-[#111111] dark:text-slate-200 leading-relaxed font-medium">
              {verbPillars.whereToUse}
            </p>
          </div>

          {/* Question 3: What is its purpose? */}
          <div className="rounded-xl bg-white dark:bg-[#141416] p-4 border border-black/10 dark:border-white/15 space-y-2 shadow-2xs">
            <div className="flex items-center gap-1.5 text-xs font-black text-[#3d3a44] dark:text-slate-200">
              <span className="text-base">🎯</span>
              <span>What is its purpose?</span>
            </div>
            <p className="text-xs sm:text-sm text-[#111111] dark:text-slate-200 leading-relaxed font-medium">
              {verbPillars.whatIsPurpose}
            </p>
          </div>
        </div>

        {/* Action Type / Kid Tip */}
        <div className="pt-2 border-t border-black/10 dark:border-white/15 flex items-center gap-2 text-xs text-[#111111] dark:text-slate-200 font-medium">
          <span className="font-black text-[#3d3a44] dark:text-slate-200 shrink-0">⚡ Kid tip:</span>
          <span>{verbPillars.actionTypeExplanation}</span>
        </div>
      </div>

      {/* 3. 15-FORM COMPLETE CONJUGATION MATRIX */}
      <div className="rounded-2xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#141416] p-6 sm:p-8 shadow-sm transition-colors">
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-black/5 dark:border-white/15">
          <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold text-[#111111] dark:text-white uppercase tracking-wider mb-1">
                <Zap className="w-4 h-4" /> Word forms
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-[#111111] dark:text-white">
              Different ways to say it
            </h2>
          </div>
          <span className="text-xs text-[#6a6670]">
            Press Hear on any form card to listen to the word
          </span>
        </div>

        {/* 15 Forms Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          
          {VERB_FORM_LESSONS.map((lesson, idx) => {
            const form = activeVerb.conjugations[lesson.key];
            return (
              <div
                key={lesson.key}
                role="button"
                tabIndex={0}
                onClick={() => handleOpenForm(lesson.key)}
                onKeyDown={(event) => handleFormCardKeyDown(event, lesson.key)}
                className="p-4 rounded-xl border border-black/10 dark:border-white/15 bg-[#f7f4f7] dark:bg-[#141416] hover:border-[#111111]/40 dark:hover:border-white/40 transition-all cursor-pointer"
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[11px] font-bold text-[#111111] dark:text-white uppercase tracking-wider">
                    {idx + 1}. {lesson.label} ({lesson.japaneseLabel})
                  </span>
                  <button
                    onClick={(event) => { event.stopPropagation(); playAudio(form.japanese); }}
                    className="text-[#6a6670] hover:text-[#111111] dark:hover:text-white p-1"
                    title="Listen"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div translate="no" className="notranslate font-jp text-xl font-black text-[#111111] dark:text-white">
                  {form.japanese}
                </div>
                {showRomaji && (
                  <div className="text-xs font-mono text-[#6a6670] dark:text-white/80 mt-0.5">
                    {form.romaji}
                  </div>
                )}
                <p className="text-[11px] text-[#111111] dark:text-slate-300 mt-2">
                  {lesson.simpleUse}
                </p>
              </div>
            );
          })}
        </div>

      </div>

      {/* 4. ACTION TYPE & WORDS THAT GO TOGETHER */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Action Type Breakdown (Transitive vs Intransitive simplified) */}
        <div className="p-6 rounded-2xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#141416] shadow-sm">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-[#6a6670] uppercase tracking-wider mb-2">
            <ArrowLeftRight className="w-4 h-4" /> Action Type: Doing It vs. Happening Naturally
          </div>
          <h3 className="text-lg font-bold text-[#111111] dark:text-white mb-2">
            {activeVerb.transitivity.includes('Transitive') ? '⚡ Transitive (他動詞) — You do it to something' : '🌱 Intransitive (自動詞) — It happens naturally'}
          </h3>
          <p className="text-xs text-[#111111] dark:text-slate-200 leading-relaxed mb-4 font-medium">
            {activeVerb.transitivity.includes('Transitive') 
              ? '⚡ Doing it to something: You do this action to an object! (Like eating an apple 🍎, reading a book 📖, or kicking a ball ⚽). In Japanese, we attach particle を.'
              : '🌱 Happening naturally: This action happens on its own! (Like waking up in the morning ☀️, snow falling ❄️, or the door opening 🚪). In Japanese, we attach particle が.'}
          </p>

          {activeVerb.transitivityPair ? (
            <div className="p-4 rounded-xl border border-black/10 dark:border-white/15 bg-[#f7f4f7] dark:bg-white/10">
              <div className="text-[11px] font-bold text-[#3d3a44] dark:text-slate-200 uppercase tracking-wider mb-1">
                Best Buddy Word (Opposite Action)
              </div>
              <div className="flex items-baseline justify-between">
                <div>
                  <span translate="no" className="notranslate font-jp text-xl font-black text-[#111111] dark:text-white">
                    {activeVerb.transitivityPair.verb}
                  </span>
                  {activeVerb.transitivityPair.reading && (
                    <span translate="no" className="notranslate font-jp text-sm text-[#111111] ml-2">
                      ({activeVerb.transitivityPair.reading})
                    </span>
                  )}
                  <div className="text-xs text-[#111111] dark:text-slate-200 mt-0.5">
                    {activeVerb.transitivityPair.meaning} &bull; <span className="font-semibold">{activeVerb.transitivityPair.type}</span>
                  </div>
                </div>
                <button
                  onClick={() => {
                    const match = MASTER_VERB_DATABASE.find(v => v.kanji === activeVerb.transitivityPair?.verb || v.reading === activeVerb.transitivityPair?.reading);
                    if (match) {
                      handleOpenDetail(match);
                    }
                  }}
                  className="px-3 py-1.5 rounded-lg bg-[#E8633A] hover:bg-[#D5552E] text-white text-xs font-bold transition-all shadow-xs"
                >
                  View Pair
                </button>
              </div>
            </div>
          ) : (
            <div className="p-4 rounded-xl border border-black/5 dark:border-white/15 bg-[#f7f4f7] dark:bg-[#141416] text-xs text-[#111111]">
              This action has its own unique way of being used.
            </div>
          )}
        </div>

        {/* Words That Go Together */}
        <div className="p-6 rounded-2xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#141416] shadow-sm">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-[#6a6670] uppercase tracking-wider mb-2">
            <Layers className="w-4 h-4" /> Words That Go Together (Phrases &amp; Particles)
          </div>
          <h3 className="text-lg font-bold text-[#111111] dark:text-white mb-2">
            Everyday Partners &amp; Phrases
          </h3>
          
          {/* Particle Pills */}
          <div className="flex flex-wrap gap-2 mb-4">
            {activeVerb.particles.map((particle, i) => (
              <span
                key={i}
                translate="no"
                className="notranslate font-jp px-3 py-1 rounded-lg bg-[#f7f4f7] dark:bg-white/10 text-[#3d3a44] dark:text-slate-200 font-bold text-xs border border-black/10 dark:border-white/15"
              >
                {particle}
              </span>
            ))}
          </div>

          {/* Collocations List */}
          <div className="space-y-2">
            {activeVerb.commonCollocations.map((col, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between p-2.5 rounded-xl border border-black/5 dark:border-white/15 bg-[#f7f4f7] dark:bg-[#141416]"
              >
                <div>
                  <span translate="no" className="notranslate font-jp font-bold text-[#111111] dark:text-indigo-50 text-sm">
                    {col.japanese}
                  </span>
                  <span className="text-xs text-[#111111] ml-2">
                    {col.english}
                  </span>
                </div>
                <button
                  onClick={() => playAudio(col.japanese)}
                  className="text-[#6a6670] hover:text-[#111111] dark:hover:text-white p-1"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* 5. PERSONALIZED EVERYDAY EXAMPLE SENTENCES */}
      <div className="rounded-2xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#141416] p-6 sm:p-8 shadow-sm transition-colors">
        <div className="flex items-center justify-between gap-4 mb-6 pb-4 border-b border-black/5 dark:border-white/15">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#111111] dark:text-white uppercase tracking-wider mb-1">
              <BookOpen className="w-4 h-4" /> Personalized Practice
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-[#111111] dark:text-white">
              10 Personalized Everyday Sentences
            </h2>
            <p className="mt-1 text-xs text-[#111111] dark:text-slate-200">
              Real sentences created specifically for this action. Press Hear on any sentence to listen!
            </p>
          </div>
          <button
            onClick={toggleRomaji}
            className="text-xs font-semibold px-3 py-1.5 rounded-lg border border-black/10 dark:border-white/15 text-[#111111] dark:text-slate-200 hover:bg-[#efeaf0] dark:hover:bg-white/10 dark:hover:bg-[#222226]"
          >
            {showRomaji ? 'Hide Romaji' : 'Show Romaji'}
          </button>
        </div>

        <div className="space-y-4">
          {lessonExamples.map((sentence, index) => (
            <div
              key={index}
              className="p-4 sm:p-5 rounded-xl border border-black/5 dark:border-white/15 bg-[#f7f4f7] dark:bg-[#141416] hover:border-black/10 dark:hover:border-slate-700 transition-all"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1.5 flex-1">
                  {sentence.contextNote && (
                    <div className="text-[10px] font-black uppercase tracking-wider text-[#111111] dark:text-white dark:text-white">
                      {index + 1}. {sentence.contextNote}
                    </div>
                  )}
                  
                  {/* Japanese Sentence */}
                  <div translate="no" className="notranslate font-jp text-base sm:text-lg font-bold text-[#111111] dark:text-indigo-50 leading-relaxed">
                    {sentence.japanese}
                  </div>

                  {/* Romaji */}
                  {showRomaji && sentence.romaji && (
                    <div className="text-xs font-mono text-[#111111] dark:text-slate-200">
                      {sentence.romaji}
                    </div>
                  )}

                  {/* English Translation */}
                  <div className="text-sm text-[#111111] dark:text-slate-200 pt-1 font-medium">
                    {sentence.english}
                  </div>
                </div>

                {/* Speak button */}
                <button
                  onClick={() => playAudio(sentence.japanese)}
                  className="p-2 rounded-xl bg-white dark:bg-[#141416] border border-black/10 dark:border-white/15 text-[#111111] hover:text-[#111111] dark:hover:text-white hover:border-[#111111] dark:hover:border-white transition-colors shrink-0"
                  title="Listen sentence"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 6. BOTTOM SEPARATE-PAGE RETURN & PAGER BAR */}
      <div className="rounded-2xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#141416] p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        
        <button
          onClick={() => {
            setViewMode('catalog');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#E8633A] text-white text-sm font-bold shadow-md hover:opacity-90 dark:hover:bg-[#111111] dark:hover:bg-white transition-all"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>← Back to All Verbs Catalog</span>
        </button>

        <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
          <button
            onClick={handlePrev}
            disabled={currentIndex <= 0}
            className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-black/10 dark:border-white/15 text-xs font-bold text-[#111111] dark:text-slate-200 hover:bg-[#efeaf0] dark:hover:bg-white/10 dark:hover:bg-[#222226] disabled:opacity-30 disabled:pointer-events-none transition-all"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Prev Verb</span>
          </button>

          <button
            onClick={handleNext}
            disabled={currentIndex >= filteredVerbs.length - 1}
            className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-black/10 dark:border-white/15 text-xs font-bold text-[#111111] dark:text-slate-200 hover:bg-[#efeaf0] dark:hover:bg-white/10 dark:hover:bg-[#222226] disabled:opacity-30 disabled:pointer-events-none transition-all"
          >
            <span>Next Verb</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

      </div>

    </div>
  );
}
