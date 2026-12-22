'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import {
  Sparkles,
  PenTool,
  Undo2,
  Trash2,
  Send,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  XCircle,
  Lightbulb,
  Keyboard,
  RefreshCw,
} from 'lucide-react';
import { useAppStore } from '@/shared/lib/store';

type TrainerMode = 'mixed' | 'qa' | 'translate';

interface GeneratedQuestion {
  taskType: 'question' | 'translate';
  promptEnglish: string;
  promptJapanese?: string;
  furigana?: string;
  romaji?: string;
  hint?: string;
  provider?: string;
}

interface EvaluationResult {
  recognizedText: string;
  status: 'correct' | 'almost' | 'wrong';
  isCorrect: boolean;
  correctedJapanese: string;
  furigana?: string;
  romaji?: string;
  englishMeaning?: string;
  explanation: string;
  provider?: string;
}

interface Stroke {
  points: Array<{ x: number; y: number }>;
  width: number;
}

const PRESET_THEMES = [
  'Ordering at a café',
  'Train station & directions',
  'Daily routine',
  'Past tense verbs',
  'Introducing myself',
  'Shopping & prices',
];

export default function AITrainerStudio() {
  const { selectedLevel, showRomaji, recordActivity } = useAppStore();

  const [theme, setTheme] = useState('Ordering at a café');
  const [mode, setMode] = useState<TrainerMode>('mixed');
  const [currentQuestion, setCurrentQuestion] = useState<GeneratedQuestion | null>(null);
  const [previousQuestions, setPreviousQuestions] = useState<string[]>([]);
  const [showHint, setShowHint] = useState(false);

  // Input mode: Apple Pencil canvas vs typed fallback
  const [inputMode, setInputMode] = useState<'canvas' | 'text'>('canvas');
  const [typedAnswer, setTypedAnswer] = useState('');
  const [pencilOnly, setPencilOnly] = useState(false);
  const [penWidth, setPenWidth] = useState<number>(4);

  // Canvas state
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const strokesRef = useRef<Stroke[]>([]);
  const activeStrokeRef = useRef<Stroke | null>(null);
  const activePointerIdRef = useRef<number | null>(null);
  const [hasInk, setHasInk] = useState(false);

  const [evaluation, setEvaluation] = useState<EvaluationResult | null>(null);

  useEffect(() => {
    recordActivity({
      tab: 'aitrainer',
      itemTitle: 'AI Handwriting Trainer',
      level: selectedLevel === 'ALL' ? 'N5' : selectedLevel,
    });
  }, [recordActivity, selectedLevel]);

  const redrawCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = '#111111';

    for (const stroke of strokesRef.current) {
      if (stroke.points.length === 0) continue;
      ctx.lineWidth = stroke.width;
      ctx.beginPath();
      ctx.moveTo(stroke.points[0].x, stroke.points[0].y);
      if (stroke.points.length === 1) {
        ctx.lineTo(stroke.points[0].x + 0.01, stroke.points[0].y + 0.01);
      } else {
        for (let i = 1; i < stroke.points.length; i++) {
          ctx.lineTo(stroke.points[i].x, stroke.points[i].y);
        }
      }
      ctx.stroke();
    }
  }, []);

  // Size canvas cleanly for crisp iPad retina drawing
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const targetW = Math.max(600, Math.round(rect.width * dpr));
    const targetH = Math.max(260, Math.round(rect.height * dpr));
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
      redrawCanvas();
    }
  }, [redrawCanvas, inputMode, currentQuestion]);

  const clearCanvas = useCallback(() => {
    strokesRef.current = [];
    activeStrokeRef.current = null;
    setHasInk(false);
    redrawCanvas();
  }, [redrawCanvas]);

  const undoStroke = useCallback(() => {
    if (strokesRef.current.length === 0) return;
    strokesRef.current.pop();
    setHasInk(strokesRef.current.length > 0);
    redrawCanvas();
  }, [redrawCanvas]);

  const getCanvasPoint = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (pencilOnly && e.pointerType !== 'pen') return;
    if (activePointerIdRef.current !== null) return;

    e.currentTarget.setPointerCapture(e.pointerId);
    activePointerIdRef.current = e.pointerId;
    const pt = getCanvasPoint(e);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const stroke: Stroke = { points: [pt], width: penWidth * dpr };
    activeStrokeRef.current = stroke;
    strokesRef.current.push(stroke);
    setHasInk(true);
    redrawCanvas();
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (activePointerIdRef.current !== e.pointerId || !activeStrokeRef.current) return;
    const pt = getCanvasPoint(e);
    activeStrokeRef.current.points.push(pt);
    redrawCanvas();
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (activePointerIdRef.current !== e.pointerId) return;
    activePointerIdRef.current = null;
    activeStrokeRef.current = null;
  };

  /**
   * Exports black ink on a solid white background, downscaled for fast upload & low Vision tokens.
   */
  const exportCanvasImage = (): string | null => {
    const src = canvasRef.current;
    if (!src || !hasInk) return null;

    const maxWidth = 768;
    const scale = src.width > maxWidth ? maxWidth / src.width : 1;
    const exportCanvas = document.createElement('canvas');
    exportCanvas.width = Math.round(src.width * scale);
    exportCanvas.height = Math.round(src.height * scale);

    const ctx = exportCanvas.getContext('2d');
    if (!ctx) return null;
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, exportCanvas.width, exportCanvas.height);
    ctx.drawImage(src, 0, 0, exportCanvas.width, exportCanvas.height);

    return exportCanvas.toDataURL('image/png');
  };

  const questionMutation = useMutation({
    mutationFn: async () => {
      const res = await fetch('/api/ai/question', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          theme: theme.trim() || 'Daily Japanese',
          jlptLevel: selectedLevel,
          mode,
          previousQuestions: previousQuestions.slice(-6),
        }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Failed to generate question');
      return json as GeneratedQuestion;
    },
    onSuccess: (data) => {
      setCurrentQuestion(data);
      setPreviousQuestions((prev) => [...prev.slice(-8), data.promptEnglish]);
      setEvaluation(null);
      setShowHint(false);
      setTypedAnswer('');
      clearCanvas();
    },
  });

  const evaluateMutation = useMutation({
    mutationFn: async () => {
      if (!currentQuestion) throw new Error('Generate a question first');
      const imageDataUrl = inputMode === 'canvas' ? exportCanvasImage() : null;
      const textAnswer = inputMode === 'text' ? typedAnswer.trim() : undefined;

      if (!imageDataUrl && !textAnswer) {
        throw new Error('Please write your answer first');
      }

      const res = await fetch('/api/ai/evaluate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          theme: theme.trim() || 'Daily Japanese',
          jlptLevel: selectedLevel,
          promptEnglish: currentQuestion.promptEnglish,
          promptJapanese: currentQuestion.promptJapanese || '',
          ...(imageDataUrl ? { imageDataUrl } : { textAnswer }),
        }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Failed to evaluate answer');
      return json as EvaluationResult;
    },
    onSuccess: (data) => {
      setEvaluation(data);
    },
  });

  const activeError = questionMutation.error || evaluateMutation.error;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-[#E8633A]/10 dark:bg-[#E8633A]/20 px-3 py-1 text-xs font-bold text-[#E8633A] mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>AI Handwriting Trainer • {selectedLevel === 'ALL' ? 'N5–N4' : selectedLevel}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-[#111111] dark:text-white">
            Write &amp; Check with AI
          </h1>
          <p className="text-sm text-[#6a6670] dark:text-slate-400">
            Pick any theme, write your Japanese answer with Apple Pencil, and get instant feedback.
          </p>
        </div>
      </div>

      {/* Theme + Mode Bar */}
      <div className="rounded-3xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#141416] p-4 sm:p-5 shadow-xs space-y-4">
        <div className="flex flex-col md:flex-row gap-3">
          <div className="flex-1">
            <label
              htmlFor="ai-theme-input"
              className="block text-xs font-bold uppercase tracking-wider text-[#6a6670] dark:text-slate-400 mb-1.5"
            >
              Study Theme
            </label>
            <input
              id="ai-theme-input"
              type="text"
              value={theme}
              onChange={(e) => setTheme(e.target.value)}
              placeholder="e.g. Ordering ramen, Asking for directions, Te-form..."
              className="w-full rounded-2xl border border-black/10 dark:border-white/15 bg-[#faf8fb] dark:bg-[#1b1b1f] px-4 py-2.5 text-sm font-semibold text-[#111111] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#111111] dark:focus:ring-white"
            />
          </div>

          <div className="md:w-64">
            <span className="block text-xs font-bold uppercase tracking-wider text-[#6a6670] dark:text-slate-400 mb-1.5">
              Prompt Style
            </span>
            <div className="grid grid-cols-3 gap-1 rounded-2xl bg-[#f3eff6] dark:bg-[#1b1b1f] p-1">
              {(['mixed', 'qa', 'translate'] as TrainerMode[]).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMode(m)}
                  className={`rounded-xl py-2 text-xs font-bold capitalize transition-all ${
                    mode === m
                      ? 'bg-[#111111] text-white dark:bg-white dark:text-[#111111] shadow-xs'
                      : 'text-[#6a6670] dark:text-slate-400 hover:text-[#111111] dark:hover:text-white'
                  }`}
                >
                  {m === 'qa' ? 'Q&A' : m}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-end">
            <button
              type="button"
              onClick={() => questionMutation.mutate()}
              disabled={questionMutation.isPending || !theme.trim()}
              className="w-full md:w-auto inline-flex items-center justify-center gap-2 rounded-2xl bg-[#111111] dark:bg-white px-5 py-2.5 text-sm font-bold text-white dark:text-[#111111] shadow-sm hover:opacity-90 disabled:opacity-50 transition-opacity"
            >
              <RefreshCw
                className={`w-4 h-4 ${questionMutation.isPending ? 'animate-spin' : ''}`}
              />
              <span>{currentQuestion ? 'New Question' : 'Start Practice'}</span>
            </button>
          </div>
        </div>

        {/* Quick Preset Themes */}
        <div className="flex flex-wrap gap-1.5">
          {PRESET_THEMES.map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => setTheme(preset)}
              className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                theme === preset
                  ? 'bg-[#E8633A] text-white'
                  : 'bg-[#F5F5F6] dark:bg-white/10 text-[#181814] dark:text-slate-300 hover:bg-[#E8633A]/10 dark:hover:bg-white/15'
              }`}
            >
              {preset}
            </button>
          ))}
        </div>
      </div>

      {/* Error Banner */}
      {activeError && (
        <div className="rounded-2xl border border-rose-300 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/40 px-4 py-3 text-sm text-rose-800 dark:text-rose-200">
          <strong>AI Notice:</strong> {activeError.message}
        </div>
      )}

      {/* Question + Canvas Area */}
      {currentQuestion ? (
        <div className="space-y-5">
          {/* Prompt Card */}
          <div className="rounded-3xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#141416] p-5 shadow-xs space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center rounded-full bg-amber-100 dark:bg-amber-950/60 px-3 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-amber-800 dark:text-amber-300">
                {currentQuestion.taskType === 'translate' ? 'Translate to Japanese' : 'Answer in Japanese'}
              </span>
              {currentQuestion.hint && (
                <button
                  type="button"
                  onClick={() => setShowHint((h) => !h)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-black/10 dark:border-white/15 px-3 py-1 text-xs font-bold text-[#4a4550] dark:text-slate-300 hover:bg-[#f3eff6] dark:hover:bg-white/10"
                >
                  <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
                  <span>{showHint ? 'Hide Hint' : 'Hint'}</span>
                </button>
              )}
            </div>

            <p className="text-lg sm:text-xl font-bold text-[#111111] dark:text-white">
              {currentQuestion.promptEnglish}
            </p>

            {currentQuestion.promptJapanese && (
              <div className="rounded-2xl bg-[#faf8fb] dark:bg-[#1b1b1f] p-3.5 border border-black/5 dark:border-white/10">
                <p translate="no" className="notranslate font-jp text-lg font-bold text-[#111111] dark:text-white">
                  {currentQuestion.promptJapanese}
                </p>
                {currentQuestion.furigana && (
                  <p translate="no" className="notranslate font-jp text-xs text-[#6a6670] dark:text-slate-400 mt-0.5">
                    {currentQuestion.furigana}
                  </p>
                )}
                {showRomaji && currentQuestion.romaji && (
                  <p className="text-xs text-[#E8633A] mt-0.5">
                    {currentQuestion.romaji}
                  </p>
                )}
              </div>
            )}

            {showHint && currentQuestion.hint && (
              <p className="rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/50 px-3.5 py-2 text-xs font-medium text-amber-900 dark:text-amber-200">
                💡 {currentQuestion.hint}
              </p>
            )}
          </div>

          {/* Answer Input (Apple Pencil Canvas or Text) */}
          <div className="rounded-3xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#141416] p-4 sm:p-5 shadow-xs space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setInputMode('canvas')}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold transition-colors ${
                    inputMode === 'canvas'
                      ? 'bg-[#111111] text-white dark:bg-white dark:text-[#111111]'
                      : 'bg-[#f3eff6] dark:bg-white/10 text-[#4a4550] dark:text-slate-300'
                  }`}
                >
                  <PenTool className="w-3.5 h-3.5" />
                  <span>Draw (Apple Pencil)</span>
                </button>
                <button
                  type="button"
                  onClick={() => setInputMode('text')}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold transition-colors ${
                    inputMode === 'text'
                      ? 'bg-[#111111] text-white dark:bg-white dark:text-[#111111]'
                      : 'bg-[#f3eff6] dark:bg-white/10 text-[#4a4550] dark:text-slate-300'
                  }`}
                >
                  <Keyboard className="w-3.5 h-3.5" />
                  <span>Type</span>
                </button>
              </div>

              {inputMode === 'canvas' && (
                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setPencilOnly((p) => !p)}
                    className={`rounded-full px-3 py-1 text-xs font-bold border transition-colors ${
                      pencilOnly
                        ? 'bg-[#E8633A] text-white border-[#E8633A]'
                        : 'border-black/10 dark:border-white/15 text-[#4a4550] dark:text-slate-300'
                    }`}
                    title="Ignore finger touches to prevent palm marks"
                  >
                    {pencilOnly ? 'Pencil Only: ON' : 'Pencil Only: OFF'}
                  </button>

                  {([2, 4, 6] as const).map((w) => (
                    <button
                      key={w}
                      type="button"
                      onClick={() => setPenWidth(w)}
                      className={`rounded-full px-2.5 py-1 text-xs font-bold border ${
                        penWidth === w
                          ? 'bg-[#111111] text-white dark:bg-white dark:text-[#111111] border-transparent'
                          : 'border-black/10 dark:border-white/15 text-[#4a4550] dark:text-slate-300'
                      }`}
                    >
                      {w === 2 ? 'Thin' : w === 4 ? 'Med' : 'Thick'}
                    </button>
                  ))}

                  <button
                    type="button"
                    onClick={undoStroke}
                    disabled={!hasInk}
                    className="inline-flex items-center gap-1 rounded-full border border-black/10 dark:border-white/15 px-3 py-1 text-xs font-bold text-[#4a4550] dark:text-slate-300 hover:bg-[#f3eff6] dark:hover:bg-white/10 disabled:opacity-40"
                  >
                    <Undo2 className="w-3.5 h-3.5" />
                    <span>Undo</span>
                  </button>
                  <button
                    type="button"
                    onClick={clearCanvas}
                    disabled={!hasInk}
                    className="inline-flex items-center gap-1 rounded-full border border-black/10 dark:border-white/15 px-3 py-1 text-xs font-bold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 disabled:opacity-40"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Clear</span>
                  </button>
                </div>
              )}
            </div>

            {inputMode === 'canvas' ? (
              <div className="relative rounded-2xl border-2 border-dashed border-black/15 dark:border-white/20 bg-white overflow-hidden">
                {/* Light notebook guide lines (visual only) */}
                <div
                  className="pointer-events-none absolute inset-0 opacity-35"
                  style={{
                    backgroundImage:
                      'repeating-linear-gradient(to bottom, transparent 0px, transparent 55px, #cbd5e1 56px)',
                  }}
                />
                {!hasInk && (
                  <div className="pointer-events-none absolute inset-0 flex items-center justify-center text-sm font-medium text-slate-400">
                    Write your Japanese answer here with Apple Pencil...
                  </div>
                )}
                <canvas
                  ref={canvasRef}
                  onPointerDown={handlePointerDown}
                  onPointerMove={handlePointerMove}
                  onPointerUp={handlePointerUp}
                  onPointerCancel={handlePointerUp}
                  style={{ touchAction: 'none' }}
                  className="relative z-10 block w-full h-64 sm:h-72 cursor-crosshair"
                />
              </div>
            ) : (
              <textarea
                value={typedAnswer}
                onChange={(e) => setTypedAnswer(e.target.value)}
                rows={4}
                placeholder="Type your Japanese answer here..."
                className="w-full rounded-2xl border border-black/10 dark:border-white/15 bg-[#faf8fb] dark:bg-[#1b1b1f] p-4 font-jp text-lg text-[#111111] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#111111] dark:focus:ring-white"
              />
            )}

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => evaluateMutation.mutate()}
                disabled={
                  evaluateMutation.isPending ||
                  (inputMode === 'canvas' ? !hasInk : !typedAnswer.trim())
                }
                className="inline-flex items-center gap-2 rounded-2xl bg-[#E8633A] hover:bg-[#D5552E] px-6 py-2.5 text-sm font-bold text-white shadow-sm disabled:opacity-50 transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>{evaluateMutation.isPending ? 'Checking...' : 'Check Answer'}</span>
              </button>
            </div>
          </div>

          {/* Evaluation Result */}
          {evaluation && (
            <div
              className={`rounded-3xl border p-5 shadow-xs space-y-3 ${
                evaluation.status === 'correct'
                  ? 'border-emerald-300 dark:border-emerald-800 bg-emerald-50/70 dark:bg-emerald-950/30'
                  : evaluation.status === 'almost'
                    ? 'border-amber-300 dark:border-amber-800 bg-amber-50/70 dark:bg-amber-950/30'
                    : 'border-rose-300 dark:border-rose-800 bg-rose-50/70 dark:bg-rose-950/30'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  {evaluation.status === 'correct' ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                  ) : evaluation.status === 'almost' ? (
                    <AlertCircle className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                  ) : (
                    <XCircle className="w-5 h-5 text-rose-600 dark:text-rose-400" />
                  )}
                  <span className="text-base font-black capitalize text-[#111111] dark:text-white">
                    {evaluation.status === 'correct'
                      ? 'Correct!'
                      : evaluation.status === 'almost'
                        ? 'Almost Correct'
                        : 'Needs Correction'}
                  </span>
                </div>
                {evaluation.provider && (
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#6a6670] dark:text-slate-400">
                    via {evaluation.provider}
                  </span>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                <div className="rounded-2xl bg-white/80 dark:bg-[#141416]/80 p-3.5 border border-black/5 dark:border-white/10">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#6a6670] dark:text-slate-400 mb-1">
                    What AI Read
                  </p>
                  <p translate="no" className="notranslate font-jp text-base font-bold text-[#111111] dark:text-white">
                    {evaluation.recognizedText || '—'}
                  </p>
                </div>

                <div className="rounded-2xl bg-white/80 dark:bg-[#141416]/80 p-3.5 border border-black/5 dark:border-white/10">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#6a6670] dark:text-slate-400 mb-1">
                    Natural Japanese
                  </p>
                  <p translate="no" className="notranslate font-jp text-base font-bold text-[#111111] dark:text-white">
                    {evaluation.correctedJapanese}
                  </p>
                  {evaluation.furigana && (
                    <p translate="no" className="notranslate font-jp text-xs text-[#6a6670] dark:text-slate-400 mt-0.5">
                      {evaluation.furigana}
                    </p>
                  )}
                  {showRomaji && evaluation.romaji && (
                    <p className="text-xs text-[#E8633A] mt-0.5">
                      {evaluation.romaji}
                    </p>
                  )}
                  {evaluation.englishMeaning && (
                    <p className="text-xs text-[#4a4550] dark:text-slate-300 mt-1">
                      “{evaluation.englishMeaning}”
                    </p>
                  )}
                </div>
              </div>

              <p className="text-sm text-[#2a2730] dark:text-slate-200 leading-relaxed">
                {evaluation.explanation}
              </p>

              <div className="flex justify-end pt-1">
                <button
                  type="button"
                  onClick={() => questionMutation.mutate()}
                  disabled={questionMutation.isPending}
                  className="inline-flex items-center gap-2 rounded-2xl bg-[#111111] dark:bg-white px-5 py-2 text-sm font-bold text-white dark:text-[#111111] hover:opacity-90"
                >
                  <span>Next Question</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="rounded-3xl border border-dashed border-black/15 dark:border-white/15 bg-white/60 dark:bg-[#141416]/60 p-10 text-center space-y-3">
          <Sparkles className="w-8 h-8 mx-auto text-[#E8633A]" />
          <p className="text-base font-bold text-[#111111] dark:text-white">
            Ready when you are
          </p>
          <p className="text-sm text-[#6a6670] dark:text-slate-400 max-w-md mx-auto">
            Enter a study theme above and tap <strong>Start Practice</strong> to get your first
            Japanese prompt.
          </p>
        </div>
      )}
    </div>
  );
}
