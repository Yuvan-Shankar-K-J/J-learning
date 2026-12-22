'use client';

import { useEffect, useState } from 'react';
import { Volume2, Clock, CheckCircle2, RotateCcw, ChevronLeft, ChevronRight } from 'lucide-react';
import { playJapaneseAudio } from '@/shared/lib/sound';
import { BookPage } from '@/lib/book';

type CatalogBridgePage = Extract<BookPage, { kind: 'catalog_bridge' }>;
type JlptMockExamPage = Extract<BookPage, { kind: 'jlpt_mock_exam' }>;
type FreeOutputPage = Extract<BookPage, { kind: 'free_output' }>;

interface CatalogEntry {
  id: string;
  primary: string;
  reading: string;
  meaning: string;
  meta?: string;
}

export function CatalogBridgePanel({ page }: { page: CatalogBridgePage }) {
  const [tab, setTab] = useState<'kanji' | 'vocab'>('kanji');
  const [offset, setOffset] = useState(0);
  const [items, setItems] = useState<CatalogEntry[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [quizMode, setQuizMode] = useState(false);
  const [quizIdx, setQuizIdx] = useState(0);
  const [quizPicked, setQuizPicked] = useState<string | null>(null);
  const [quizScore, setQuizScore] = useState({ right: 0, answered: 0 });
  const limit = 24;

  useEffect(() => {
    setOffset(0);
    setQuizMode(false);
    setQuizIdx(0);
    setQuizPicked(null);
  }, [page.jlptLevel, tab]);

  useEffect(() => {
    setQuizIdx(0);
    setQuizPicked(null);
  }, [offset, quizMode]);

  useEffect(() => {
    let active = true;
    setLoading(true);
    fetch(`/api/book-catalog?level=${page.jlptLevel}&type=${tab}&offset=${offset}&limit=${limit}`)
      .then((res) => res.json())
      .then((data) => {
        if (!active) return;
        setItems(Array.isArray(data.items) ? data.items : []);
        setTotal(typeof data.total === 'number' ? data.total : 0);
      })
      .catch(() => {
        if (!active) return;
        setItems([]);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [page.jlptLevel, tab, offset]);

  return (
    <div className="space-y-4">
      <div className="rounded-xl bg-[#f7f2e8] dark:bg-indigo-950/30 p-3.5 border border-[#dfd5c5] dark:border-indigo-500/30 space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-block rounded-full bg-indigo-600 text-white px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider">
            JLPT {page.jlptLevel} Mastery Vault
          </span>
          <span className="text-[11px] font-semibold text-[#6a6258] dark:text-slate-300">
            Targets: {page.targetKanji} · {page.targetVocab}
          </span>
        </div>
        <p className="text-xs sm:text-sm text-[#4a4238] dark:text-slate-200">{page.summary}</p>
        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setTab('kanji')}
              className={`rounded-full px-3 py-1 text-xs font-bold ${
                tab === 'kanji'
                  ? 'bg-[#1f1a14] dark:bg-white text-white dark:text-[#111111]'
                  : 'bg-white dark:bg-white/10 text-[#4a4238] dark:text-slate-200 border border-[#dfd5c5] dark:border-white/15'
              }`}
            >
              Kanji Catalog
            </button>
            <button
              onClick={() => setTab('vocab')}
              className={`rounded-full px-3 py-1 text-xs font-bold ${
                tab === 'vocab'
                  ? 'bg-[#1f1a14] dark:bg-white text-white dark:text-[#111111]'
                  : 'bg-white dark:bg-white/10 text-[#4a4238] dark:text-slate-200 border border-[#dfd5c5] dark:border-white/15'
              }`}
            >
              Vocab Catalog
            </button>
            {items.length >= 4 && (
              <button
                onClick={() => setQuizMode((v) => !v)}
                className={`rounded-full px-3 py-1 text-xs font-bold ${
                  quizMode
                    ? 'bg-emerald-600 text-white'
                    : 'bg-indigo-600 text-white'
                }`}
              >
                {quizMode ? 'Exit Batch Quiz' : 'Drill This Batch (Quiz)'}
              </button>
            )}
          </div>
          <span className="text-[11px] font-bold text-[#8b7355] dark:text-indigo-300">
            {total.toLocaleString()} {tab === 'kanji' ? 'Kanji' : 'Words'} in {page.jlptLevel}
          </span>
        </div>
      </div>

      {loading ? (
        <div className="py-8 text-center text-xs font-semibold text-[#6a6258] dark:text-slate-300">
          Loading {page.jlptLevel} {tab} catalog…
        </div>
      ) : quizMode && items.length >= 4 ? (() => {
        const current = items[quizIdx % items.length];
        const distractors = items
          .filter((it) => it.id !== current.id)
          .slice(0, 12)
          .sort((a, b) => a.id.localeCompare(b.id))
          .slice(0, 3);
        const options = [current, ...distractors].sort((a, b) => a.meaning.localeCompare(b.meaning));
        return (
          <div className="rounded-xl border border-[#dfd5c5] dark:border-white/15 bg-[#fbf8f1] dark:bg-white/5 p-4 space-y-3">
            <div className="flex items-center justify-between text-xs font-bold text-[#6a6258] dark:text-slate-300">
              <span>Item {(quizIdx % items.length) + 1} / {items.length}</span>
              <span>Score: {quizScore.right} / {quizScore.answered}</span>
            </div>
            <div className="flex items-center justify-between gap-3">
              <div>
                <p translate="no" className="notranslate font-jp text-2xl sm:text-3xl font-bold text-[#1f1a14] dark:text-white">
                  {current.primary}
                </p>
                {quizPicked && current.reading && (
                  <p translate="no" className="notranslate font-jp text-xs text-[#8b7355] dark:text-indigo-300 mt-0.5">
                    {current.reading}
                  </p>
                )}
              </div>
              <button
                onClick={() => playJapaneseAudio(current.primary, { rate: 0.9 })}
                className="rounded-full bg-[#1f1a14] dark:bg-white text-white dark:text-[#111111] p-2"
                title="Listen"
              >
                <Volume2 className="h-4 w-4" />
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {options.map((opt) => {
                const isCorrect = opt.id === current.id;
                const isPicked = quizPicked === opt.id;
                let cls = 'bg-white dark:bg-[#1a1a1e] border-[#dfd5c5] dark:border-white/15 text-[#1f1a14] dark:text-white';
                if (quizPicked) {
                  if (isCorrect) cls = 'bg-emerald-600 text-white border-emerald-600';
                  else if (isPicked) cls = 'bg-amber-100 text-amber-900 border-amber-400';
                }
                return (
                  <button
                    key={opt.id}
                    disabled={!!quizPicked}
                    onClick={() => {
                      setQuizPicked(opt.id);
                      setQuizScore((s) => ({
                        right: s.right + (isCorrect ? 1 : 0),
                        answered: s.answered + 1,
                      }));
                    }}
                    className={`text-left rounded-lg border px-3 py-2 text-xs font-bold ${cls}`}
                  >
                    {opt.meaning}
                  </button>
                );
              })}
            </div>
            {quizPicked && (
              <div className="flex justify-end">
                <button
                  onClick={() => {
                    setQuizPicked(null);
                    setQuizIdx((i) => i + 1);
                  }}
                  className="rounded-lg bg-[#1f1a14] dark:bg-white text-white dark:text-[#111111] px-4 py-1.5 text-xs font-bold"
                >
                  Next Item →
                </button>
              </div>
            )}
          </div>
        );
      })() : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {items.map((item) => (
            <div
              key={item.id}
              className="rounded-xl border border-[#dfd5c5] dark:border-white/10 bg-[#fbf8f1] dark:bg-white/5 p-2.5 flex items-start justify-between gap-2"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span translate="no" className="notranslate font-jp text-base sm:text-lg font-bold text-[#1f1a14] dark:text-white">
                    {item.primary}
                  </span>
                  {item.meta && (
                    <span className="rounded bg-[#eee6d8] dark:bg-white/10 px-1.5 py-0.5 text-[10px] font-semibold text-[#5d5449] dark:text-slate-300">
                      {item.meta}
                    </span>
                  )}
                </div>
                {item.reading && (
                  <p translate="no" className="notranslate font-jp text-[11px] text-[#8b7355] dark:text-indigo-300 truncate">
                    {item.reading}
                  </p>
                )}
                <p className="text-xs text-[#4a4238] dark:text-slate-200 line-clamp-2">{item.meaning}</p>
              </div>
              <button
                onClick={() => playJapaneseAudio(item.primary, { rate: 0.9 })}
                className="shrink-0 rounded-full bg-[#1f1a14] dark:bg-white text-white dark:text-[#111111] p-1.5"
                title="Listen"
              >
                <Volume2 className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>
      )}

      {total > limit && (
        <div className="flex items-center justify-between pt-1">
          <button
            disabled={offset === 0}
            onClick={() => setOffset((o) => Math.max(0, o - limit))}
            className="inline-flex items-center gap-1 rounded-lg border border-[#dfd5c5] dark:border-white/15 px-3 py-1.5 text-xs font-bold disabled:opacity-40"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
            <span>Prev {limit}</span>
          </button>
          <span className="text-xs font-semibold text-[#6a6258] dark:text-slate-300">
            {offset + 1}–{Math.min(offset + limit, total)} of {total.toLocaleString()}
          </span>
          <button
            disabled={offset + limit >= total}
            onClick={() => setOffset((o) => o + limit)}
            className="inline-flex items-center gap-1 rounded-lg border border-[#dfd5c5] dark:border-white/15 px-3 py-1.5 text-xs font-bold disabled:opacity-40"
          >
            <span>Next {limit}</span>
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}

export function TimedMockExamPanel({ page }: { page: JlptMockExamPage }) {
  const [started, setStarted] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(page.durationMinutes * 60);
  const [answers, setAnswers] = useState<Record<string, string>>({});

  useEffect(() => {
    if (!started || submitted) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setSubmitted(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [started, submitted]);

  const totalQuestions = page.sections.reduce((acc, s) => acc + s.questions.length, 0);
  let correctCount = 0;
  page.sections.forEach((sec, si) => {
    sec.questions.forEach((q, qi) => {
      if (answers[`${si}_${qi}`] === q.answer) correctCount++;
    });
  });
  const scorePct = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;
  const passed = scorePct >= page.passingPercent;

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  const handleReset = () => {
    setAnswers({});
    setSubmitted(false);
    setStarted(true);
    setSecondsLeft(page.durationMinutes * 60);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#f7f2e8] dark:bg-indigo-950/30 p-3.5 border border-[#dfd5c5] dark:border-indigo-500/30">
        <div>
          <span className="inline-block rounded-full bg-rose-600 text-white px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider">
            JLPT {page.jlptLevel} Mock Exam · Pass ≥ {page.passingPercent}%
          </span>
          <p className="text-xs text-[#4a4238] dark:text-slate-200 mt-1">
            {totalQuestions} graded questions across {page.sections.length} sections ({page.durationMinutes} min limit).
          </p>
        </div>
        <div className="flex items-center gap-2">
          <div className="inline-flex items-center gap-1.5 rounded-lg bg-white dark:bg-[#1a1a1e] border border-[#dfd5c5] dark:border-white/15 px-3 py-1.5 text-xs font-mono font-bold">
            <Clock className="h-3.5 w-3.5 text-rose-600" />
            <span>{mins}:{secs}</span>
          </div>
          {!started ? (
            <button
              onClick={() => setStarted(true)}
              className="rounded-lg bg-[#1f1a14] dark:bg-white text-white dark:text-[#111111] px-3.5 py-1.5 text-xs font-bold"
            >
              Start Timer
            </button>
          ) : (
            <button
              onClick={handleReset}
              className="inline-flex items-center gap-1 rounded-lg border border-[#dfd5c5] dark:border-white/15 px-3 py-1.5 text-xs font-bold"
            >
              <RotateCcw className="h-3 w-3" />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>

      {submitted && (
        <div
          className={`rounded-xl p-3.5 border flex items-center justify-between gap-2 ${
            passed
              ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-400 text-emerald-900 dark:text-emerald-200'
              : 'bg-amber-50 dark:bg-amber-950/30 border-amber-400 text-amber-900 dark:text-amber-200'
          }`}
        >
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 shrink-0" />
            <div>
              <p className="text-sm font-bold">
                {passed ? `PASSED (${scorePct}%)` : `NOT YET (${scorePct}% — need ${page.passingPercent}%)`}
              </p>
              <p className="text-xs">
                Score: {correctCount} / {totalQuestions} correct
              </p>
            </div>
          </div>
        </div>
      )}

      <div className="space-y-4">
        {page.sections.map((sec, si) => (
          <div key={si} className="space-y-2.5 rounded-xl border border-[#e4dac9] dark:border-white/10 p-3.5">
            <p className="text-xs font-bold uppercase tracking-wider text-[#8b7355] dark:text-indigo-300">
              {sec.sectionTitle}
            </p>
            {sec.questions.map((q, qi) => {
              const key = `${si}_${qi}`;
              const picked = answers[key];
              return (
                <div key={qi} className="space-y-2 pt-2 border-t first:border-t-0 first:pt-0 border-[#efe7d8] dark:border-white/10">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-xs sm:text-sm font-bold text-[#1f1a14] dark:text-white">{q.prompt}</p>
                    {q.audioText && (
                      <button
                        onClick={() => playJapaneseAudio(q.audioText!, { rate: 0.9 })}
                        className="shrink-0 inline-flex items-center gap-1 rounded-full bg-[#1f1a14] dark:bg-white text-white dark:text-[#111111] px-2.5 py-1 text-[10px] font-bold"
                      >
                        <Volume2 className="h-3 w-3" />
                        <span>Audio</span>
                      </button>
                    )}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {q.options.map((opt) => {
                      let btnClass = 'bg-white dark:bg-[#1a1a1e] text-[#1f1a14] dark:text-white border-[#dfd5c5] dark:border-white/15';
                      if (submitted) {
                        if (opt === q.answer) btnClass = 'bg-emerald-600 text-white border-emerald-600';
                        else if (picked === opt) btnClass = 'bg-amber-100 text-amber-900 border-amber-400';
                      } else if (picked === opt) {
                        btnClass = 'bg-indigo-600 text-white border-indigo-600';
                      }
                      return (
                        <button
                          key={opt}
                          disabled={submitted}
                          onClick={() => {
                            if (!started) setStarted(true);
                            setAnswers((prev) => ({ ...prev, [key]: opt }));
                          }}
                          className={`text-left rounded-lg px-3 py-2 text-xs font-bold border ${btnClass}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {submitted && (
                    <p className="text-xs text-[#4a4238] dark:text-slate-300 bg-[#f7f2e8] dark:bg-white/5 rounded-lg p-2">
                      {picked === q.answer ? '✓ ' : '✗ '}
                      {q.explanation}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        ))}
      </div>

      {!submitted && (
        <button
          onClick={() => setSubmitted(true)}
          className="w-full rounded-xl bg-[#1f1a14] dark:bg-white text-white dark:text-[#111111] py-2.5 text-xs sm:text-sm font-bold"
        >
          Submit & Grade JLPT {page.jlptLevel} Mock Exam
        </button>
      )}
    </div>
  );
}

export function FreeOutputPanel({ page }: { page: FreeOutputPage }) {
  const [draft, setDraft] = useState('');
  const [showModel, setShowModel] = useState(false);
  const [checked, setChecked] = useState<Record<number, boolean>>({});
  const [evaluation, setEvaluation] = useState<{
    score: number;
    findings: string[];
  } | null>(null);

  const evaluateDraft = () => {
    const text = draft.trim();
    const findings: string[] = [];
    let score = 100;
    const sentences = text.split(/[。！？]/).filter((s) => s.trim().length > 0);
    const hasHiraganaOrKanji = /[\u3040-\u30ff\u4e00-\u9faf]/.test(text);
    const kanjiCount = (text.match(/[\u4e00-\u9faf]/g) || []).length;
    const kanjiRatio = text.length > 0 ? Math.round((kanjiCount / text.length) * 100) : 0;

    if (!hasHiraganaOrKanji || text.length < 15) {
      findings.push('Draft is too short or lacks Japanese script. Write complete Japanese sentences.');
      score -= 40;
    }
    if (sentences.length < 2) {
      findings.push(`Only ${sentences.length} sentence(s) detected. Aim for 3–5 well-structured sentences ending with 。.`);
      score -= 20;
    } else {
      findings.push(`✓ Sentence count: ${sentences.length} sentences.`);
    }

    const hasDesuMasu = /(です|ます|でした|ました|ません|ましょう)/.test(text);
    const hasPlainFormal = /(である|だ。|ではない|つつある|にほかならない|かねない|ざるを得ない)/.test(text);
    if (page.jlptLevel === 'N1') {
      if (hasDesuMasu) {
        findings.push('Register slip: N1 opinion essays require formal written style (だ・である), not です・ます.');
        score -= 20;
      } else if (hasPlainFormal) {
        findings.push('✓ Consistent N1 editorial/written register (だ・である).');
      }
      if (kanjiRatio < 20) {
        findings.push(`Kanji density is ${kanjiRatio}% (low for N1 academic prose; aim for 25–45%).`);
        score -= 10;
      } else {
        findings.push(`✓ Strong N1 Kanji density (${kanjiRatio}%).`);
      }
      const n1Markers = ['にほかならない', 'つつある', 'かねない', 'とはいえ', 'ずにはおかない', 'ざるを得ない', 'ものの', 'において', '一方で', 'したがって', 'むしろ', 'かえって'];
      const usedMarkers = n1Markers.filter((m) => text.includes(m));
      if (usedMarkers.length < 2) {
        findings.push(`Only ${usedMarkers.length} N1/N2 formal discourse marker(s) detected. Include at least 2 (e.g., とはいえ, にほかならない, つつある, かねない).`);
        score -= 15;
      } else {
        findings.push(`✓ Used advanced markers: ${usedMarkers.join('、')}.`);
      }
    } else if (hasDesuMasu && hasPlainFormal) {
      findings.push('Mixed register detected (combining です・ます with である). Keep one consistent style.');
      score -= 15;
    }

    setEvaluation({ score: Math.max(0, score), findings });
  };

  return (
    <div className="space-y-4">
      <div className="rounded-xl bg-[#f7f2e8] dark:bg-indigo-950/30 p-3.5 border border-[#dfd5c5] dark:border-indigo-500/30 space-y-2">
        <span className="inline-block rounded-full bg-emerald-600 text-white px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider">
          {page.jlptLevel} · Speaking & Writing Production
        </span>
        <p className="text-xs sm:text-sm font-bold text-[#1f1a14] dark:text-white">{page.prompt}</p>
        <ul className="list-disc pl-5 space-y-0.5 text-xs text-[#4a4238] dark:text-slate-300">
          {page.requirements.map((req, ri) => (
            <li key={ri}>{req}</li>
          ))}
        </ul>
      </div>

      <div className="space-y-1.5">
        <label className="block text-[11px] font-bold uppercase tracking-wider text-[#8b7355] dark:text-indigo-300">
          Your Draft (Write or Speak Aloud First)
        </label>
        <textarea
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          rows={4}
          placeholder="ここに日本語で書いてみましょう…"
          className="w-full rounded-xl border border-[#dfd5c5] dark:border-white/15 bg-white dark:bg-[#1a1a1e] p-3 font-jp text-sm text-[#1f1a14] dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[11px] text-[#6a6258] dark:text-slate-300">
            {draft.trim().length} characters
          </span>
          <div className="flex items-center gap-2">
            {draft.trim().length > 0 && (
              <button
                onClick={() => playJapaneseAudio(draft, { rate: 0.9 })}
                className="inline-flex items-center gap-1 rounded-full border border-[#dfd5c5] dark:border-white/15 px-3 py-1 text-xs font-bold"
              >
                <Volume2 className="h-3 w-3" />
                <span>Hear My Draft</span>
              </button>
            )}
            <button
              onClick={evaluateDraft}
              disabled={draft.trim().length === 0}
              className="rounded-full bg-indigo-600 text-white px-3.5 py-1 text-xs font-bold disabled:opacity-40"
            >
              Run Strict Teacher Check
            </button>
            <button
              onClick={() => setShowModel((v) => !v)}
              className="rounded-full bg-[#1f1a14] dark:bg-white text-white dark:text-[#111111] px-3.5 py-1 text-xs font-bold"
            >
              {showModel ? 'Hide Model Answer' : 'Compare Model Answer'}
            </button>
          </div>
        </div>
      </div>

      {evaluation && (
        <div className="rounded-xl border border-indigo-400/50 bg-indigo-50/70 dark:bg-indigo-950/30 p-3.5 space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-800 dark:text-indigo-300">
              Strict Teacher Diagnostic
            </span>
            <span className="text-xs font-bold text-indigo-900 dark:text-white">
              Score: {evaluation.score}%
            </span>
          </div>
          <ul className="space-y-1 text-xs text-[#2e2821] dark:text-slate-200">
            {evaluation.findings.map((f, i) => (
              <li key={i}>{f}</li>
            ))}
          </ul>
        </div>
      )}

      {showModel && (
        <div className="rounded-xl border border-emerald-400/60 bg-emerald-50/70 dark:bg-emerald-950/25 p-3.5 space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
              Teacher’s Model Answer
            </span>
            <button
              onClick={() => playJapaneseAudio(page.modelAnswer, { rate: 0.9 })}
              className="inline-flex items-center gap-1 rounded-full bg-emerald-700 text-white px-2.5 py-0.5 text-[10px] font-bold"
            >
              <Volume2 className="h-3 w-3" />
              <span>Shadow Audio</span>
            </button>
          </div>
          <p translate="no" className="notranslate font-jp text-sm font-semibold text-[#1f1a14] dark:text-white leading-relaxed">
            {page.modelAnswer}
          </p>
          <p className="text-xs text-[#4a4238] dark:text-slate-300">{page.modelEnglish}</p>
        </div>
      )}

      <div className="rounded-xl border border-[#e4dac9] dark:border-white/10 p-3.5 space-y-2">
        <p className="text-[11px] font-bold uppercase tracking-wider text-[#8b7355] dark:text-indigo-300">
          Strict Teacher Self-Check Rubric
        </p>
        <div className="space-y-1.5">
          {page.selfCheckRubric.map((item, idx) => (
            <label key={idx} className="flex items-start gap-2 text-xs text-[#2e2821] dark:text-slate-200 cursor-pointer">
              <input
                type="checkbox"
                checked={!!checked[idx]}
                onChange={() => setChecked((prev) => ({ ...prev, [idx]: !prev[idx] }))}
                className="mt-0.5 rounded border-[#dfd5c5]"
              />
              <span>{item}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}
