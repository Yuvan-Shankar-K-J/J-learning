'use client';

import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import { useAppStore } from '@/shared/lib/store';
import { KANA_CHARACTERS } from '@/lib/data/kana';
import { KanaCharacter } from '@/types';
import { playJapaneseAudio } from '@/shared/lib/sound';
import { 
  Volume2, 
  Sparkles, 
  CheckCircle2, 
  RotateCcw,
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  BookOpen,
  PenTool,
  Eye,
  EyeOff
} from 'lucide-react';
import confetti from 'canvas-confetti';
import SpecialSoundsDojo from './SpecialSoundsDojo';

const VOWEL_COLUMNS = ['a', 'i', 'u', 'e', 'o'] as const;

interface RowMeta {
  rowId: string;
  label: string;
  category: 'gojuon' | 'dakuten' | 'handakuten' | 'yoon';
}

const ROW_DEFINITIONS: RowMeta[] = [
  // Gojuon 46
  { rowId: 'a', label: 'A-row (あ行)', category: 'gojuon' },
  { rowId: 'ka', label: 'Ka-row (か行)', category: 'gojuon' },
  { rowId: 'sa', label: 'Sa-row (さ行)', category: 'gojuon' },
  { rowId: 'ta', label: 'Ta-row (た行)', category: 'gojuon' },
  { rowId: 'na', label: 'Na-row (な行)', category: 'gojuon' },
  { rowId: 'ha', label: 'Ha-row (は行)', category: 'gojuon' },
  { rowId: 'ma', label: 'Ma-row (ま行)', category: 'gojuon' },
  { rowId: 'ya', label: 'Ya-row (や行)', category: 'gojuon' },
  { rowId: 'ra', label: 'Ra-row (ら行)', category: 'gojuon' },
  { rowId: 'wa', label: 'Wa-row (わ行)', category: 'gojuon' },

  // Dakuten
  { rowId: 'ga', label: 'Ga-row (が行)', category: 'dakuten' },
  { rowId: 'za', label: 'Za-row (ざ行)', category: 'dakuten' },
  { rowId: 'da', label: 'Da-row (だ行)', category: 'dakuten' },
  { rowId: 'ba', label: 'Ba-row (ば行)', category: 'dakuten' },

  // Handakuten
  { rowId: 'pa', label: 'Pa-row (ぱ行)', category: 'handakuten' },

  // Yoon Combinations (33 sounds across 11 rows)
  { rowId: 'kya', label: 'Kya-row (きゃ行)', category: 'yoon' },
  { rowId: 'sha', label: 'Sha-row (しゃ行)', category: 'yoon' },
  { rowId: 'cha', label: 'Cha-row (ちゃ行)', category: 'yoon' },
  { rowId: 'nya', label: 'Nya-row (にゃ行)', category: 'yoon' },
  { rowId: 'hya', label: 'Hya-row (ひゃ行)', category: 'yoon' },
  { rowId: 'mya', label: 'Mya-row (みゃ行)', category: 'yoon' },
  { rowId: 'rya', label: 'Rya-row (りゃ行)', category: 'yoon' },
  { rowId: 'gya', label: 'Gya-row (ぎゃ行)', category: 'yoon' },
  { rowId: 'ja', label: 'Ja-row (じゃ行)', category: 'yoon' },
  { rowId: 'bya', label: 'Bya-row (びゃ行)', category: 'yoon' },
  { rowId: 'pya', label: 'Pya-row (ぴゃ行)', category: 'yoon' },
];

const KANA_SECTIONS = [
  {
    id: 'gojuon',
    number: '01',
    title: 'Gojuon Basic 46 Sounds',
    japaneseTitle: '五十音図',
    desc: 'The foundational 46 Japanese morae (rhythmic beats) organized across 10 rows and 5 vowel columns.',
    numberRange: '#01 - #46',
    count: 46
  },
  {
    id: 'dakuten',
    number: '02',
    title: 'Dakuten Voiced Sounds',
    japaneseTitle: '濁音 (が行・ざ行・だ行・ば行)',
    desc: 'Voiced sounds marked by the dakuten (゛) diacritic: G, Z, D, and B rows.',
    numberRange: '#47 - #66',
    count: 20
  },
  {
    id: 'handakuten',
    number: '03',
    title: 'Handakuten Semi-Voiced Sounds',
    japaneseTitle: '半濁音 (ぱ行)',
    desc: 'P-row sounds marked by the small circle handakuten (゜).',
    numberRange: '#67 - #71',
    count: 5
  },
  {
    id: 'yoon',
    number: '04',
    title: 'Yōon Combined Sounds',
    japaneseTitle: '拗音 (きゃ・しゃ・ちゃ・にゃ...)',
    desc: 'Blended single-beat sounds formed by pairing an -i kana with a small ya (ゃ), yu (ゅ), or yo (ょ).',
    numberRange: '#72 - #104',
    count: 33
  }
];

function KanaTracingPad({ kana, strokeCount }: { kana: string; strokeCount: number }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [showGuide, setShowGuide] = useState(true);
  const [strokesDrawn, setStrokesDrawn] = useState(0);

  const clearCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setStrokesDrawn(0);
  }, []);

  useEffect(() => {
    clearCanvas();
  }, [kana, clearCanvas]);

  const getPoint = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const { x, y } = getPoint(e);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = document.documentElement.classList.contains('dark') ? '#f4f4f5' : '#111111';
    setIsDrawing(true);
    setStrokesDrawn((prev) => prev + 1);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const { x, y } = getPoint(e);
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const handlePointerUp = () => {
    setIsDrawing(false);
  };

  return (
    <div className="rounded-2xl border border-black/10 dark:border-white/15 bg-[#f7f4f7] dark:bg-white/5 p-5 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center space-x-2 text-[#3d3a44] dark:text-slate-200">
          <PenTool className="h-4 w-4" />
          <span className="text-xs font-bold uppercase tracking-wider">
            PRACTICE WRITING ({strokeCount} {strokeCount === 1 ? 'STROKE' : 'STROKES'})
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowGuide((v) => !v)}
            className="inline-flex items-center gap-1 rounded-lg border border-black/10 dark:border-white/15 bg-white dark:bg-[#141416] px-2.5 py-1 text-[11px] font-bold text-[#111111] dark:text-slate-200 hover:bg-[#efeaf0] dark:hover:bg-white/10"
          >
            {showGuide ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
            <span>{showGuide ? 'Hide Guide' : 'Show Guide'}</span>
          </button>
          <button
            type="button"
            onClick={clearCanvas}
            className="inline-flex items-center gap-1 rounded-lg border border-black/10 dark:border-white/15 bg-white dark:bg-[#141416] px-2.5 py-1 text-[11px] font-bold text-[#111111] dark:text-slate-200 hover:bg-[#efeaf0] dark:hover:bg-white/10"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Clear</span>
          </button>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-center gap-4">
        <div className="relative h-48 w-48 shrink-0 rounded-2xl border-2 border-dashed border-black/15 dark:border-white/20 bg-white dark:bg-[#111113] overflow-hidden select-none">
          {/* Crosshair guide */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <div className="h-full w-px bg-black/5 dark:bg-white/10" />
          </div>
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <div className="w-full h-px bg-black/5 dark:bg-white/10" />
          </div>
          {/* Faint tracing watermark */}
          {showGuide && (
            <div
              translate="no"
              className="notranslate pointer-events-none absolute inset-0 flex items-center justify-center font-jp text-[120px] font-black text-black/10 dark:text-white/10 leading-none"
            >
              {kana}
            </div>
          )}
          <canvas
            ref={canvasRef}
            width={240}
            height={240}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className="relative z-10 h-full w-full touch-none cursor-crosshair"
          />
        </div>

        <div className="space-y-2 text-xs text-[#3d3a44] dark:text-slate-300 text-center sm:text-left">
          <p className="font-semibold text-[#111111] dark:text-white">
            Trace over the faint shape with your finger or mouse, then hide the guide and try from memory.
          </p>
          <p>
            Strokes drawn: <strong className="text-[#111111] dark:text-white">{strokesDrawn}</strong> / {strokeCount}
            {strokesDrawn >= strokeCount && (
              <span className="ml-2 inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-bold">
                <CheckCircle2 className="h-3.5 w-3.5" /> Great practice!
              </span>
            )}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function KanaDojo() {
  const { showRomaji, recordActivity } = useAppStore();
  
  // View mode: 'chart' (50-sound chart) vs 'detail' (dedicated single kana page) vs 'special' (special sounds master)
  const [viewMode, setViewMode] = useState<'chart' | 'detail' | 'special'>('chart');

  const [selectedType, setSelectedType] = useState<'hiragana' | 'katakana'>('hiragana');
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'gojuon' | 'dakuten' | 'handakuten' | 'yoon'>('all');
  const [collapsedSections, setCollapsedSections] = useState<Record<string, boolean>>({});
  const [activeKana, setActiveKana] = useState<KanaCharacter | null>(KANA_CHARACTERS[0]);
  
  // Quiz State
  const [isQuizMode, setIsQuizMode] = useState(false);
  const [quizIndex, setQuizIndex] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [quizFinished, setQuizFinished] = useState(false);
  const [quizPool, setQuizPool] = useState<KanaCharacter[]>([]);

  // Sequential numbering map (#01 to #104)
  const kanaNumberMap = useMemo(() => {
    const map = new Map<string, string>();
    const list = KANA_CHARACTERS.filter(k => k.type === selectedType);
    list.forEach((item, idx) => {
      map.set(item.id, `#${String(idx + 1).padStart(2, '0')}`);
    });
    return map;
  }, [selectedType]);

  const handleKanaClick = (char: KanaCharacter) => {
    setActiveKana(char);
    setViewMode('detail');
    playJapaneseAudio(char.audioText || char.kana);
    const num = kanaNumberMap.get(char.id) || '';
    recordActivity({
      tab: 'kana',
      itemTitle: `Kana: ${num} ${char.kana} (${char.romaji})`,
      itemId: char.id,
      level: 'N5'
    });
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleBackToChart = () => {
    setViewMode('chart');
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const toggleSectionCollapse = (secId: string) => {
    setCollapsedSections(prev => ({
      ...prev,
      [secId]: !prev[secId]
    }));
  };

  const expandAll = () => setCollapsedSections({});
  const collapseAll = () => {
    const all: Record<string, boolean> = {};
    KANA_SECTIONS.forEach(s => { all[s.id] = true; });
    setCollapsedSections(all);
  };

  // Keyboard navigation: Escape to go back
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && viewMode === 'detail') {
        handleBackToChart();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [viewMode]);

  const poolOfSameType = KANA_CHARACTERS.filter(k => k.type === selectedType);
  const currentIndex = poolOfSameType.findIndex(k => k.id === activeKana?.id);
  const prevKana = currentIndex > 0 ? poolOfSameType[currentIndex - 1] : null;
  const nextKana = currentIndex >= 0 && currentIndex < poolOfSameType.length - 1 ? poolOfSameType[currentIndex + 1] : null;

  const startQuiz = () => {
    const pool = KANA_CHARACTERS.filter(k => {
      if (k.type !== selectedType) return false;
      if (selectedCategory !== 'all' && k.category !== selectedCategory) return false;
      return true;
    });
    const shuffled = [...pool].sort(() => 0.5 - Math.random()).slice(0, 5);
    setQuizPool(shuffled);
    setQuizIndex(0);
    setQuizScore(0);
    setSelectedAnswer(null);
    setQuizFinished(false);
    setIsQuizMode(true);
  };

  const handleSelectAnswer = (romaji: string) => {
    if (selectedAnswer !== null) return;
    setSelectedAnswer(romaji);
    const current = quizPool[quizIndex];
    if (romaji === current.romaji) {
      setQuizScore(prev => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    if (quizIndex < quizPool.length - 1) {
      setQuizIndex(prev => prev + 1);
      setSelectedAnswer(null);
    } else {
      setQuizFinished(true);
      if (quizScore + (selectedAnswer === quizPool[quizIndex]?.romaji ? 0 : 0) >= 4) {
        confetti({ particleCount: 70, spread: 60 });
      }
    }
  };

  return (
    <div className="space-y-6">

      {/* ========================================================================= */}
      {/* SCENARIO 0: SPECIAL SOUNDS MASTER DOJO (SMALL っ, LONG VOWELS, ETC.)        */}
      {/* ========================================================================= */}
      {viewMode === 'special' && (
        <SpecialSoundsDojo />
      )}

      {/* ========================================================================= */}
      {/* SCENARIO A: DEDICATED SEPARATE KANA STUDIO PAGE                           */}
      {/* ========================================================================= */}
      {viewMode === 'detail' && activeKana && (
        <div className="space-y-6 animate-in fade-in duration-200">
          
          {/* Top Return Navigation Bar */}
          <div className="flex items-center justify-between gap-3 rounded-2xl border border-black/10 dark:border-white/15 bg-white/90 dark:bg-[#141416] p-4 backdrop-blur-md shadow-sm">
            <button
              onClick={handleBackToChart}
              className="group flex items-center space-x-2 rounded-xl bg-[#f7f4f7] hover:bg-[#f4f1f6] dark:hover:bg-white/10 dark:bg-white/10 dark:hover:bg-[#111111] dark:hover:bg-white/10 px-4 py-2.5 text-xs font-bold text-[#111111] hover:text-[#111111] dark:hover:text-white dark:text-slate-200 dark:hover:text-[#111111] dark:text-white border border-black/10 dark:border-white/15 hover:border-[#111111]/40 dark:hover:border-white/40 dark:hover:border-black/10 dark:border-white/15 transition-all shadow-xs"
            >
              <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
              <span>Back to sounds</span>
            </button>

            <span className="text-xs text-[#111111] font-bold">
              {kanaNumberMap.get(activeKana.id) || '#01'} • {activeKana.type.toUpperCase()} ({activeKana.category.toUpperCase()})
            </span>
          </div>

          {/* Dedicated Studio Card */}
          <div className="rounded-3xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#141416] p-6 sm:p-8 space-y-8 shadow-sm dark:shadow-none transition-colors">
            
            {/* Header: Glyph, Romaji, Sound */}
            <div className="flex flex-col sm:flex-row items-center sm:items-start justify-between gap-6 border-b border-black/5 dark:border-white/15 pb-6">
              
              <div className="flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
                {/* Hero Glyph Tile */}
                <div className="relative flex flex-col items-center justify-center h-32 w-32 rounded-3xl bg-gradient-to-br from-[#f7f4f7] dark:from-white/5 via-rose-500/5 to-slate-100 dark:from-[#f7f4f7] dark:from-white/5 dark:via-slate-800/60 dark:to-slate-900 border-2 border-black/10 dark:border-white/15 shadow-md">
                  <span 
                    translate="no"
                    className="notranslate font-jp text-7xl font-black text-[#111111] dark:text-white"
                  >
                    {activeKana.kana}
                  </span>
                  <button
                    onClick={() => playJapaneseAudio(activeKana.audioText || activeKana.kana)}
                    className="absolute -bottom-2 -right-2 p-2 rounded-full bg-[#E8633A] text-white dark:bg-white dark:text-[#111111] shadow-lg hover:scale-110 transition-transform"
                    title="Pronounce Character"
                  >
                    <Volume2 className="h-4 w-4" />
                  </button>
                </div>

                <div className="space-y-2">
                  <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                    <span className="rounded-md bg-[#E8633A] text-white px-2 py-0.5 text-xs font-black dark:text-[#111111]">
                      {kanaNumberMap.get(activeKana.id) || '#01'}
                    </span>
                    <span className="rounded-md bg-[#f4f1f6] dark:bg-white/10 px-2 py-0.5 text-xs font-bold text-[#111111] dark:text-white border border-black/10 dark:border-white/15 capitalize">
                      {activeKana.type}
                    </span>
                    <span className="rounded-md bg-[#f4f1f6] dark:bg-white/10 dark:bg-white/10 px-2 py-0.5 text-xs font-bold text-[#3d3a44] dark:text-slate-200 border border-black/10 capitalize">
                      {activeKana.category}
                    </span>
                    <span className="text-xs text-[#111111] dark:text-slate-200">
                      {activeKana.strokeCount} Strokes
                    </span>
                  </div>

                  <h1 className="text-3xl font-black text-[#111111] dark:text-white">
                    It sounds like <span className="text-[#111111] dark:text-white font-mono">/{activeKana.romaji}/</span>
                  </h1>

                  <p className="text-xs text-[#111111] dark:text-slate-200">
                    Row: <strong className="text-[#111111] dark:text-slate-200">{activeKana.row.toUpperCase()}</strong> • Vowel Column: <strong className="text-[#111111] dark:text-slate-200">{activeKana.column.toUpperCase()}</strong>
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => playJapaneseAudio(activeKana.audioText || activeKana.kana)}
                  className="flex items-center space-x-1.5 px-3 py-2 rounded-xl bg-[#f7f4f7] dark:bg-white/10 border border-black/10 dark:border-white/15 dark:border-black/10 dark:border-white/15 text-xs font-bold text-[#111111] dark:text-white hover:bg-[#efeaf0] dark:hover:bg-white/10 transition-colors"
                >
                  <Volume2 className="h-4 w-4" />
                  <span>Pronounce</span>
                </button>
              </div>

            </div>

            {/* Visual Mnemonic Studio */}
            <div className="rounded-2xl border border-black/10 dark:border-white/15 bg-[#f7f4f7] dark:bg-white/10 p-5 space-y-2">
              <div className="flex items-center space-x-2 text-[#3d3a44] dark:text-slate-200">
                <Sparkles className="h-4 w-4" />
                <span className="text-xs font-bold uppercase tracking-wider">
                  VISUAL MNEMONIC MEMORY HOOK
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[#111111] dark:text-slate-200 leading-relaxed font-medium">
                {activeKana.mnemonic}
              </p>
            </div>

            {/* Interactive Kana Tracing Pad */}
            <KanaTracingPad kana={activeKana.kana} strokeCount={activeKana.strokeCount} />

            {/* Example Vocabulary Word */}
            {activeKana.exampleWord && (
              <div className="rounded-2xl border border-black/10 dark:border-white/15 bg-[#f7f4f7] dark:bg-[#1a1a1d] p-5 space-y-3">
                <div className="flex items-center space-x-2 text-[#111111]">
                  <BookOpen className="h-4 w-4" />
                  <span className="text-xs font-bold uppercase tracking-wider">
                    FOUNDATIONAL VOCABULARY WORD
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <div className="flex items-baseline space-x-2">
                      <span translate="no" className="notranslate font-jp text-xl font-black text-[#111111] dark:text-white">
                        {activeKana.exampleWord.word}
                      </span>
                      <span className="text-xs font-bold text-[#3d3a44] dark:text-slate-200">
                        ({activeKana.exampleWord.romaji})
                      </span>
                    </div>
                    <div className="text-xs text-[#111111] dark:text-slate-200">
                      Meaning: <strong className="text-[#111111] dark:text-slate-200">{activeKana.exampleWord.english}</strong>
                    </div>
                  </div>

                  <button
                    onClick={() => playJapaneseAudio(activeKana.exampleWord.word)}
                    className="p-2 rounded-xl text-[#6a6670] hover:text-[#111111] dark:hover:text-white hover:bg-[#f4f1f6] dark:hover:bg-white/10 dark:hover:bg-[#111111] dark:hover:bg-white/10 transition-colors"
                  >
                    <Volume2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}

            {/* Bottom Actions Bar */}
            <div className="pt-4 border-t border-black/10 dark:border-white/15 flex flex-col sm:flex-row items-center justify-between gap-3">
              <button
                onClick={handleBackToChart}
                className="flex items-center space-x-2 px-5 py-2.5 rounded-xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#141416] text-xs font-bold text-[#111111] dark:text-slate-200 hover:bg-[#efeaf0] dark:hover:bg-white/10 dark:hover:bg-slate-750 transition-colors shadow-xs w-full sm:w-auto justify-center"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Back to Kana Chart</span>
              </button>

              <div className="flex items-center space-x-2 w-full sm:w-auto justify-end">
                {prevKana && (
                  <button
                    onClick={() => handleKanaClick(prevKana)}
                    className="flex-1 sm:flex-none flex items-center justify-center space-x-1.5 px-4 py-2.5 rounded-xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#141416] text-xs font-bold text-[#111111] dark:text-slate-200 hover:bg-[#efeaf0] dark:hover:bg-white/10 transition-colors"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    <span>Previous Kana</span>
                  </button>
                )}

                {nextKana && (
                  <button
                    onClick={() => handleKanaClick(nextKana)}
                    className="flex-1 sm:flex-none flex items-center justify-center space-x-1.5 px-4 py-2.5 rounded-xl bg-[#E8633A] text-white text-xs font-bold shadow-md shadow-xs hover:scale-[1.02] transition-all"
                  >
                    <span>Next Kana</span>
                    <ChevronRight className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>

          </div>

        </div>
      )}

      {/* ========================================================================= */}
      {/* SCENARIO B: KANA CHART (ORGANIZED BY 4 NUMBERED SECTIONS)                  */}
      {/* ========================================================================= */}
      {viewMode === 'chart' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          
          {/* Header Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 sm:gap-4 rounded-2xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#141416] p-3 sm:p-5 shadow-xs transition-colors">
            <div className="hidden lg:block">
              <div className="flex items-center space-x-2">
                <span className="rounded-full bg-[#f4f1f6] dark:bg-white/10 px-2.5 py-0.5 text-xs font-bold text-[#111111] dark:text-white border border-[#E8633A]/25">
                  LEVEL 0 JAPANESE FOUNDATION
                </span>
                <span className="text-xs text-[#111111] dark:text-slate-200">Japanese sounds, one by one</span>
              </div>
              <h2 className="text-xl font-black text-[#111111] dark:text-white tracking-tight mt-1">
                Hiragana and katakana
              </h2>
              <p className="text-xs text-[#111111] dark:text-slate-200">
                Tap a sound to hear it, see how to write it, and practice it.
              </p>
            </div>

            {/* Toggle Hiragana / Katakana & Quick Drill */}
            <div className="flex items-center space-x-2.5 shrink-0">
              <div className="inline-flex rounded-xl bg-[#f7f4f7] dark:bg-white/10 p-1 border border-black/10 dark:border-white/15">
                <button
                  onClick={() => setSelectedType('hiragana')}
                  className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${
                    selectedType === 'hiragana'
                      ? 'bg-[#E8633A] text-white dark:bg-white dark:text-[#111111] shadow-xs'
                      : 'text-[#111111] dark:text-slate-200 hover:text-[#111111] dark:hover:text-white'
                  }`}
                >
                  Hiragana (ひらがな)
                </button>
                <button
                  onClick={() => setSelectedType('katakana')}
                  className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${
                    selectedType === 'katakana'
                      ? 'bg-[#E8633A] text-white dark:bg-white dark:text-[#111111] shadow-xs'
                      : 'text-[#111111] dark:text-slate-200 hover:text-[#111111] dark:hover:text-white'
                  }`}
                >
                  Katakana (カタカナ)
                </button>
              </div>

              <button
                onClick={() => setViewMode('special')}
                className="hidden sm:flex items-center gap-1.5 rounded-full border border-black/10 dark:border-white/15 bg-[#f7f4f7] dark:bg-white/10 text-[#111111] dark:text-white hover:bg-[#efeaf0] dark:hover:bg-white/15 px-3.5 py-2 text-xs font-bold transition-all"
                title="Learn Small っ, Long Vowels, Foreign Katakana"
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>Small っ &amp; Long Vowels</span>
              </button>

              <button
                onClick={startQuiz}
                className="flex items-center gap-1.5 rounded-full bg-[#E8633A] text-white px-4 py-2 text-xs font-bold dark:text-[#111111] shadow-xs hover:opacity-90 transition-opacity"
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>Quick Drill</span>
              </button>
            </div>
          </div>

          {/* Section Quick-Jump & Controls Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-xs">
            <div className="flex flex-nowrap overflow-x-auto scrollbar-none lg:flex-wrap items-center gap-1.5 w-full lg:w-auto pb-0.5 lg:pb-0">
              <button
                onClick={() => setSelectedCategory('all')}
                className={`px-3 py-1 rounded-lg font-bold transition-all ${
                  selectedCategory === 'all'
                    ? 'bg-[#E8633A] text-white shadow-xs'
                    : 'bg-white dark:bg-[#141416] text-[#111111] dark:text-slate-200 border border-black/10 dark:border-white/15'
                }`}
              >
                All 4 Sections (104)
              </button>
              {KANA_SECTIONS.map((sec) => (
                <button
                  key={sec.id}
                  onClick={() => setSelectedCategory(sec.id as any)}
                  className={`px-3 py-1 rounded-lg font-semibold border transition-all ${
                    selectedCategory === sec.id
                      ? 'bg-[#E8633A] text-white dark:bg-white dark:text-[#111111] border-rose-600 shadow-xs'
                      : 'bg-white dark:bg-[#141416] text-[#111111] dark:text-slate-200 border-black/10 dark:border-white/15 hover:border-[#111111] dark:hover:border-white'
                  }`}
                >
                  <span>{sec.number}. {sec.title.split(' ')[0]}</span>
                  <span className="ml-1 text-[10px] opacity-75">({sec.count})</span>
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={expandAll}
                className="px-2.5 py-1 rounded-lg border border-black/10 dark:border-white/15 text-[#111111] dark:text-slate-200 hover:bg-[#efeaf0] dark:hover:bg-white/10 dark:hover:bg-[#222226] text-[11px] font-semibold transition-all"
              >
                Expand All
              </button>
              <button
                onClick={collapseAll}
                className="px-2.5 py-1 rounded-lg border border-black/10 dark:border-white/15 text-[#111111] dark:text-slate-200 hover:bg-[#efeaf0] dark:hover:bg-white/10 dark:hover:bg-[#222226] text-[11px] font-semibold transition-all"
              >
                Collapse All
              </button>
            </div>
          </div>

          {/* 4 Numbered Sections Rendering */}
          <div className="space-y-8">
            {KANA_SECTIONS.map((section) => {
              if (selectedCategory !== 'all' && selectedCategory !== section.id) return null;

              const isCollapsed = collapsedSections[section.id];
              const sectionRows = ROW_DEFINITIONS.filter(r => r.category === section.id);

              return (
                <section
                  key={section.id}
                  className="rounded-3xl border border-black/10 dark:border-white/15/90 bg-white/70 dark:bg-[#141416] overflow-hidden shadow-xs transition-all"
                >
                  {/* Section Banner Header */}
                  <div
                    onClick={() => toggleSectionCollapse(section.id)}
                    className="flex items-center justify-between p-4 sm:p-5 border-b border-black/5 dark:border-white/15 cursor-pointer select-none bg-gradient-to-r from-slate-50/70 to-transparent dark:from-slate-800/30 dark:to-transparent hover:bg-[#efeaf0] dark:hover:bg-white/10 dark:hover:bg-[#222226]/50 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex items-center justify-center w-9 h-9 rounded-xl bg-[#E8633A] text-white dark:bg-white dark:text-[#111111] font-black text-sm shadow-xs">
                        {section.number}
                      </span>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="text-base font-black text-[#111111] dark:text-white tracking-tight">
                            Section {section.number}: {section.title}
                          </h3>
                          <span translate="no" className="notranslate font-jp text-xs text-[#111111] dark:text-slate-200">
                            ({section.japaneseTitle})
                          </span>
                        </div>
                        <p className="text-xs text-[#111111] dark:text-slate-200 mt-0.5 line-clamp-1">
                          {section.desc}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="px-2.5 py-1 rounded-full bg-[#f7f4f7] dark:bg-white/10 text-xs font-bold text-[#111111] dark:text-slate-200 border border-black/10 dark:border-white/15">
                        {section.numberRange} ({section.count} Sounds)
                      </span>
                      <button className="text-[#6a6670] hover:text-[#3d3a44] dark:hover:text-slate-200 p-1">
                        {isCollapsed ? <ChevronDown className="w-5 h-5" /> : <ChevronUp className="w-5 h-5" />}
                      </button>
                    </div>
                  </div>

                  {/* Section 5-Column Grid Table */}
                  {!isCollapsed && (
                    <div className="p-3 sm:p-6 overflow-x-auto scrollbar-none">
                      <div className="min-w-[340px] sm:min-w-0 space-y-3 sm:space-y-4">
                        {/* Column Header Bar: A, I, U, E, O */}
                        <div className="grid grid-cols-6 gap-1.5 sm:gap-2 text-center text-[10px] sm:text-xs font-extrabold uppercase tracking-widest text-[#111111] dark:text-slate-200 border-b border-black/10 dark:border-white/15 pb-3 px-1">
                          <span className="text-left text-[#111111] dark:text-slate-200">Row</span>
                          <span>- a (あ)</span>
                          <span>- i (い)</span>
                          <span>- u (う)</span>
                          <span>- e (え)</span>
                          <span>- o (お)</span>
                        </div>

                        {/* Row by row */}
                        <div className="space-y-2.5 sm:space-y-3">
                          {sectionRows.map((rowMeta) => {
                          const rowChars = KANA_CHARACTERS.filter(
                            k => k.type === selectedType && k.row === rowMeta.rowId
                          );

                          if (rowChars.length === 0) return null;

                          return (
                            <div key={rowMeta.rowId} className="grid grid-cols-6 gap-2 items-center">
                              {/* Row Label */}
                              <div className="text-xs font-bold text-[#111111] dark:text-slate-200 truncate pr-1">
                                {rowMeta.label}
                              </div>

                              {/* 5 Vowel Columns */}
                              {VOWEL_COLUMNS.map((col) => {
                                const char = rowChars.find(c => c.column === col);

                                if (!char) {
                                  return (
                                    <div
                                      key={col}
                                      className="h-16 rounded-xl border border-dashed border-black/10 dark:border-white/15/40 bg-[#f7f4f7] dark:bg-[#1a1a1d] flex items-center justify-center opacity-30"
                                    >
                                      <span className="text-[10px] text-[#6a6670] dark:text-[#3d3a44]">-</span>
                                    </div>
                                  );
                                }

                                const num = kanaNumberMap.get(char.id) || '';

                                return (
                                  <div
                                    key={char.id}
                                    onClick={() => handleKanaClick(char)}
                                    className="group relative flex flex-col items-center justify-center h-16 rounded-xl border border-black/10 dark:border-white/15 bg-[#f7f4f7] dark:bg-[#1a1a1d] hover:border-[#111111] dark:hover:border-white dark:hover:border-[#111111] dark:border-white hover:bg-white dark:hover:bg-slate-900 hover:shadow-md cursor-pointer transition-all"
                                  >
                                    {/* Number Badge */}
                                    <span className="absolute top-1 left-1.5 text-[8px] font-black text-[#111111] dark:text-slate-200">
                                      {num}
                                    </span>

                                    <span 
                                      translate="no"
                                      className="notranslate font-jp text-2xl sm:text-3xl font-black text-[#111111] dark:text-white group-hover:scale-115 transition-transform"
                                    >
                                      {char.kana}
                                    </span>

                                    {showRomaji && (
                                      <span className="text-[10px] font-bold text-[#3d3a44] dark:text-slate-200 uppercase tracking-tight mt-0.5 truncate max-w-full">
                                        {char.romaji}
                                      </span>
                                    )}
                                  </div>
                                );
                              })}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                  )}
                </section>
              );
            })}
          </div>

        </div>
      )}

      {/* Interactive Quiz Modal */}
      {isQuizMode && quizPool.length > 0 && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 dark:bg-black/80 backdrop-blur-md p-4">
          <div className="relative w-full max-w-md rounded-2xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#141416] p-6 shadow-2xl">
            
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-bold uppercase tracking-wider text-[#6a6670]">
                Kana Drill ({quizIndex + 1} / {quizPool.length})
              </span>
              <button
                onClick={() => setIsQuizMode(false)}
                className="text-[#6a6670] hover:text-[#3d3a44] dark:hover:text-white text-xs font-bold"
              >
                Exit
              </button>
            </div>

            {!quizFinished ? (
              <div className="space-y-6 text-center">
                <div className="flex justify-center">
                  <div className="h-32 w-32 rounded-3xl bg-[#f7f4f7] dark:bg-white/10 flex items-center justify-center border-2 border-black/10 dark:border-white/15 shadow-inner">
                    <span translate="no" className="notranslate font-jp text-6xl font-black text-[#111111] dark:text-white">
                      {quizPool[quizIndex].kana}
                    </span>
                  </div>
                </div>

                <div className="text-xs text-[#111111]">
                  Select the correct Romaji reading:
                </div>

                {/* 4 Multi-Choice Options */}
                <div className="grid grid-cols-2 gap-2.5">
                  {[
                    quizPool[quizIndex].romaji,
                    ...quizPool.filter(q => q.romaji !== quizPool[quizIndex].romaji).slice(0, 3).map(q => q.romaji)
                  ].sort(() => 0.5 - Math.random()).map((ans) => {
                    const isSelected = selectedAnswer === ans;
                    const isCorrect = ans === quizPool[quizIndex].romaji;
                    let btnStyle = 'border-black/10 dark:border-white/15 bg-[#f7f4f7] dark:bg-white/10 text-[#111111] dark:text-slate-200 hover:bg-[#efeaf0] dark:hover:bg-white/10';

                    if (selectedAnswer !== null) {
                      if (isCorrect) {
                        btnStyle = 'border-black/10 bg-[#E8633A] text-white dark:bg-white dark:text-[#111111] font-bold';
                      } else if (isSelected) {
                        btnStyle = 'border-[#E8633A] bg-[#E8633A] text-white dark:bg-white dark:text-[#111111] font-bold';
                      } else {
                        btnStyle = 'opacity-40 border-black/10 dark:border-white/15';
                      }
                    }

                    return (
                      <button
                        key={ans}
                        disabled={selectedAnswer !== null}
                        onClick={() => handleSelectAnswer(ans)}
                        className={`py-3 rounded-xl border text-sm font-bold uppercase transition-all ${btnStyle}`}
                      >
                        {ans}
                      </button>
                    );
                  })}
                </div>

                {selectedAnswer !== null && (
                  <button
                    onClick={handleNextQuestion}
                    className="w-full py-2.5 rounded-xl bg-[#E8633A] text-white font-bold text-xs shadow-md transition-all"
                  >
                    {quizIndex < quizPool.length - 1 ? 'Next Question →' : 'See Results'}
                  </button>
                )}
              </div>
            ) : (
              <div className="text-center space-y-4 py-4">
                <div className="text-3xl font-black text-[#111111] dark:text-white">
                  Score: {quizScore} / {quizPool.length}
                </div>
                <p className="text-xs text-[#111111]">
                  {quizScore === quizPool.length ? 'Perfect score! You mastered these kana!' : 'Great practice session! Keep drilling daily.'}
                </p>
                <div className="flex gap-2 justify-center pt-2">
                  <button
                    onClick={startQuiz}
                    className="px-4 py-2 rounded-xl bg-[#E8633A] text-white dark:bg-white dark:text-[#111111] font-bold text-xs shadow-xs"
                  >
                    Try Again
                  </button>
                  <button
                    onClick={() => setIsQuizMode(false)}
                    className="px-4 py-2 rounded-xl border border-black/10 dark:border-white/15 text-[#111111] dark:text-slate-200 font-bold text-xs"
                  >
                    Done
                  </button>
                </div>
              </div>
            )}

          </div>
        </div>
      )}

    </div>
  );
}
