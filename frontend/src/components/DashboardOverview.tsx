'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { useSession } from 'next-auth/react';
import { useAppStore } from '@/shared/lib/store';
import type { AppTabId } from '@/shared/lib/navigation';
import { playJapaneseAudio } from '@/shared/lib/sound';
import {
  ArrowRight,
  Volume2,
  Eye,
  EyeOff,
  Plus,
  Check,
  Star,
  Sparkles,
  BookOpen,
  Zap,
  GraduationCap,
  MessageCircle,
  Compass,
  Layers,
  Send,
} from 'lucide-react';

interface GlossaryWord {
  word?: string;
  reading?: string;
  romaji?: string;
  meaning?: string;
}

interface PreviewParagraph {
  japanese?: string;
  furigana?: string;
  romaji?: string;
  english?: string;
}

interface PreviewPassage {
  id: string;
  title: string;
  japaneseTitle?: string;
  jlpt: string;
  estimatedReadingTime?: string;
  paragraphs?: PreviewParagraph[];
  vocabularyGlossary?: GlossaryWord[];
}


export default function DashboardOverview() {
  const { data: session } = useSession();
  const {
    setActiveTab,
    setEncyclopediaMode,
    selectedLevel,
    srsDeck,
    streakCount,
    totalXP,
    completedReviews,
    recentLogs,
    furiganaMode,
    showRomaji,
    recordReview,
  } = useAppStore();

  const learnerName = session?.user?.name || 'Learner';
  const [dueSRSCount, setDueSRSCount] = useState(0);
  const [featuredStory, setFeaturedStory] = useState<PreviewPassage | null>(null);
  const [showTranslation, setShowTranslation] = useState(false);
  const [selectedWord, setSelectedWord] = useState<GlossaryWord | null>(null);
  const [savedWords, setSavedWords] = useState<Record<string, boolean>>({});
  const [summaryRange, setSummaryRange] = useState<'Daily' | 'Weekly' | 'Monthly'>('Weekly');
  const [aiPrompt, setAiPrompt] = useState('');

  useEffect(() => {
    const now = Date.now();
    setDueSRSCount(
      Object.values(srsDeck || {}).filter((i) => i?.nextReviewDate <= now)
        .length,
    );
  }, [srsDeck]);

  useEffect(() => {
    let active = true;
    const lvl = selectedLevel === 'ALL' ? 'N5' : selectedLevel;
    fetch(`/api/reading?level=${lvl}&limit=1`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data) return;
        const first = Array.isArray(data.items) ? data.items[0] : null;
        if (first) {
          setFeaturedStory(first as PreviewPassage);
          if (
            Array.isArray(first.vocabularyGlossary) &&
            first.vocabularyGlossary.length > 0
          ) {
            setSelectedWord(first.vocabularyGlossary[0]);
          }
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [selectedLevel]);

  const srsItems = Object.values(srsDeck || {});
  const masteredCount = srsItems.filter((i) => i.repetition >= 2).length;
  const accuracyPct =
    srsItems.length === 0
      ? 0
      : Math.min(100, Math.round((masteredCount / srsItems.length) * 100));

  const dailyGoalTarget = 20;
  const dailyDone = Math.min(dailyGoalTarget, completedReviews);
  const dailyPct = Math.round((dailyDone / dailyGoalTarget) * 100);

  // Real activity bars for Desktop Summary
  const activitySeries = useMemo(() => {
    const bucketCount = summaryRange === 'Daily' ? 7 : summaryRange === 'Weekly' ? 10 : 12;
    const now = new Date();
    const counts: number[] = Array(bucketCount).fill(0);

    for (const log of recentLogs || []) {
      const d = new Date(log.createdAt);
      const daysAgo = Math.floor(
        (new Date(now).setHours(0, 0, 0, 0) -
          new Date(d).setHours(0, 0, 0, 0)) /
          86400000,
      );
      if (daysAgo >= 0 && daysAgo < bucketCount) {
        counts[bucketCount - 1 - daysAgo] += Math.max(1, log.xpEarned || 1);
      }
    }

    const maxVal = Math.max(1, ...counts);
    return counts.map((c) =>
      c === 0 ? 18 : Math.max(25, Math.round((c / maxVal) * 100)),
    );
  }, [summaryRange, recentLogs]);

  const handleSaveToSrs = (wordObj: GlossaryWord) => {
    const target = wordObj.word || '';
    if (!target) return;
    recordReview(
      `story_${target}`,
      'vocab',
      target,
      wordObj.meaning || '',
      wordObj.romaji || wordObj.reading || '',
      3,
    );
    setSavedWords((prev) => ({ ...prev, [target]: true }));
  };

  const firstPara = featuredStory?.paragraphs?.[0];
  const glossary = (featuredStory?.vocabularyGlossary || []).slice(0, 6);

  const desktopQuickActions: {
    id: AppTabId;
    label: string;
    icon: React.ElementType;
  }[] = [
    { id: 'kana', label: 'Kana', icon: Sparkles },
    { id: 'kanji', label: 'Kanji', icon: GraduationCap },
    { id: 'vocab', label: 'Vocab', icon: MessageCircle },
    { id: 'grammar', label: 'Grammar', icon: Compass },
    { id: 'reading', label: 'Stories', icon: BookOpen },
  ];

  const mobileMemoryCards: {
    id: AppTabId;
    jp: string;
    reading: string;
    title: string;
    bg: string;
    text: string;
    emoji: string;
  }[] = [
    {
      id: 'kana',
      jp: 'あいう',
      reading: '[a · i · u]',
      title: 'Kana',
      bg: 'bg-[#8BAEC6]',
      text: 'text-[#181814]',
      emoji: '✏️',
    },
    {
      id: 'kanji',
      jp: '漢字',
      reading: '[kan · ji]',
      title: 'Kanji',
      bg: 'bg-[#DFD89E]',
      text: 'text-[#181814]',
      emoji: '🏯',
    },
    {
      id: 'vocab',
      jp: '言葉',
      reading: '[ko · to · ba]',
      title: 'Vocab',
      bg: 'bg-[#FFA8BD]',
      text: 'text-[#181814]',
      emoji: '🌸',
    },
    {
      id: 'reading',
      jp: '物語',
      reading: '[mo · no · ga · ta · ri]',
      title: 'Stories',
      bg: 'bg-[#EA7E56]',
      text: 'text-[#181814]',
      emoji: '📖',
    },
  ];

  return (
    <>
      {/* ================================================================= */}
      {/* 1. DESKTOP DASHBOARD (hidden lg:block) — Paperpillar Style        */}
      {/* ================================================================= */}
      <div className="hidden lg:flex flex-col justify-between flex-1 h-full gap-6">
        {/* Top Split: Left Hero + Goal + 5 Quick Actions | Right AI / Reader Card */}
        <div className="grid grid-cols-12 gap-6 items-stretch flex-1">
          {/* Left 6 cols */}
          <div className="col-span-6 flex flex-col justify-between gap-5">
            <div>
              <h1 className="text-[40px] font-extrabold tracking-tight text-[#181814] dark:text-white leading-[1.08]">
                Let&apos;s start
                <br />
                strong, {learnerName}!
              </h1>
            </div>

            {/* Daily Goal Card */}
            <div className="rounded-[24px] bg-white dark:bg-[#222225] p-5 shadow-xs border border-stone-200/70 dark:border-white/10 space-y-4">
              <div className="flex items-center justify-between gap-3">
                <p className="text-base font-semibold text-[#181814] dark:text-white leading-snug">
                  You&apos;re {dailyPct}% to your
                  <br />
                  daily goal
                </p>
                <button
                  type="button"
                  onClick={() => setActiveTab('srs')}
                  title="Start SRS Review"
                  className="w-11 h-11 rounded-full bg-[#E8633A] hover:bg-[#D5552E] text-white flex items-center justify-center shadow-sm transition cursor-pointer shrink-0"
                >
                  <Zap className="w-5 h-5 fill-white" />
                </button>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex-1 h-6 rounded-full bg-[#F1F1F2] dark:bg-white/10 overflow-hidden p-1">
                  <div
                    className="h-full rounded-full bg-[#E8633A] transition-all duration-500"
                    style={{ width: `${Math.max(6, dailyPct)}%` }}
                  />
                </div>
                <span className="text-xs font-bold text-stone-500 dark:text-stone-400 tabular-nums">
                  {dailyDone}/{dailyGoalTarget}
                </span>
              </div>
            </div>

            {/* 5 Circular Quick-Action Buttons */}
            <div className="grid grid-cols-5 gap-3">
              {desktopQuickActions.map((act) => {
                const Icon = act.icon;
                return (
                  <button
                    key={act.id}
                    type="button"
                    onClick={() => setActiveTab(act.id)}
                    className="group flex flex-col items-center gap-2 cursor-pointer"
                  >
                    <span className="w-14 h-14 rounded-full bg-white dark:bg-[#222225] border border-stone-200/70 dark:border-white/10 shadow-xs flex items-center justify-center text-[#181814] dark:text-white group-hover:bg-[#E8633A] group-hover:text-white group-hover:border-[#E8633A] transition-colors">
                      <Icon className="w-5 h-5" />
                    </span>
                    <span className="text-xs font-semibold text-stone-600 dark:text-stone-300">
                      {act.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right 6 cols: AI Tutor + Live Story Companion Panel */}
          <div className="col-span-6 rounded-[26px] bg-gradient-to-b from-[#F5DCD3] via-[#F2ECEA] to-[#EAEAEA] dark:from-[#3A2722] dark:via-[#262324] dark:to-[#202022] p-5 flex flex-col justify-between gap-4 border border-white/70 dark:border-white/10 shadow-xs">
            <div className="flex items-center justify-between">
              <div />
              <button
                type="button"
                onClick={() => setActiveTab('aitrainer')}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#E8633A] text-white text-xs font-bold shadow-xs cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>AI Tutor · {selectedLevel}</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('reading')}
                className="text-xs font-bold text-[#181814] dark:text-white hover:underline cursor-pointer"
              >
                Full Reader →
              </button>
            </div>

            {/* Conversation / Story Bubbles */}
            <div className="space-y-3 flex-1 flex flex-col justify-center">
              <div className="self-end max-w-[85%] rounded-2xl bg-[#E4E4E7]/85 dark:bg-white/10 px-4 py-2.5 text-xs font-medium text-[#181814] dark:text-white">
                Give me a {selectedLevel} Japanese passage to read today
              </div>

              <div className="self-start max-w-[92%] rounded-2xl bg-white dark:bg-[#1E1E20] p-4 shadow-xs space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-jp text-sm font-bold text-[#181814] dark:text-white">
                    {featuredStory?.japaneseTitle ||
                      featuredStory?.title ||
                      'Today’s Story'}
                  </span>
                  <div className="flex items-center gap-1.5">
                    {firstPara?.japanese && (
                      <button
                        type="button"
                        onClick={() =>
                          playJapaneseAudio(firstPara.japanese || '')
                        }
                        className="p-1.5 rounded-full bg-stone-100 dark:bg-white/10 text-[#181814] dark:text-white cursor-pointer"
                        aria-label="Listen"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => setShowTranslation((v) => !v)}
                      className="p-1.5 rounded-full bg-stone-100 dark:bg-white/10 text-[#181814] dark:text-white cursor-pointer"
                      aria-label="Toggle translation"
                    >
                      {showTranslation ? (
                        <EyeOff className="w-3.5 h-3.5" />
                      ) : (
                        <Eye className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                </div>
                {firstPara?.japanese && (
                  <p className="font-jp text-sm leading-relaxed text-[#181814] dark:text-stone-200">
                    {firstPara.japanese}
                  </p>
                )}
                {showTranslation && firstPara?.english && (
                  <p className="text-xs text-stone-500 dark:text-stone-400">
                    {firstPara.english}
                  </p>
                )}
              </div>

              {/* Mini Stat Pills inside Assistant (mirrors Running / Push up circles) */}
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setActiveTab('srs')}
                  className="rounded-2xl bg-white dark:bg-[#1E1E20] px-4 py-3 flex items-center justify-between shadow-2xs cursor-pointer hover:ring-1 hover:ring-[#E8633A]"
                >
                  <div className="text-left">
                    <p className="text-[11px] font-semibold text-stone-500">
                      Due Cards
                    </p>
                    <p className="text-sm font-extrabold text-[#181814] dark:text-white">
                      {dueSRSCount} ready
                    </p>
                  </div>
                  <span className="w-8 h-8 rounded-full border-4 border-[#E8633A] flex items-center justify-center text-[10px] font-black">
                    {dueSRSCount}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('kanji')}
                  className="rounded-2xl bg-white dark:bg-[#1E1E20] px-4 py-3 flex items-center justify-between shadow-2xs cursor-pointer hover:ring-1 hover:ring-[#E8633A]"
                >
                  <div className="text-left">
                    <p className="text-[11px] font-semibold text-stone-500">
                      Mastery
                    </p>
                    <p className="text-sm font-extrabold text-[#181814] dark:text-white">
                      {accuracyPct}%
                    </p>
                  </div>
                  <span className="w-8 h-8 rounded-full border-4 border-[#E8633A]/30 border-t-[#E8633A] flex items-center justify-center text-[10px] font-black">
                    <Layers className="w-3.5 h-3.5 text-[#E8633A]" />
                  </span>
                </button>
              </div>
            </div>

            {/* Prompt Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setActiveTab('aitrainer');
              }}
              className="flex items-center gap-2 rounded-2xl bg-white dark:bg-[#1E1E20] px-4 py-2.5 shadow-xs"
            >
              <input
                type="text"
                value={aiPrompt}
                onChange={(e) => setAiPrompt(e.target.value)}
                placeholder="Ask AI Tutor anything in Japanese..."
                className="flex-1 bg-transparent text-xs text-[#181814] dark:text-white placeholder:text-stone-400 focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Open AI Tutor"
                className="p-1.5 rounded-full bg-[#E8633A] text-white cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Summary Section (mirrors Paperpillar Summary Row) */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-[#181814] dark:text-white">
              Summary
            </h2>
            <div className="flex items-center gap-1">
              {(['Daily', 'Weekly', 'Monthly'] as const).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setSummaryRange(r)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer ${
                    summaryRange === r
                      ? 'bg-white dark:bg-[#2A2A2D] text-[#181814] dark:text-white shadow-xs'
                      : 'text-stone-500 dark:text-stone-400 hover:text-[#181814]'
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-12 gap-5">
            {/* Summary Card 1: Progress Rings */}
            <div className="col-span-4 rounded-[24px] bg-white dark:bg-[#222225] p-5 border border-stone-200/70 dark:border-white/10 shadow-xs flex items-center justify-between gap-4">
              <div className="w-20 h-20 rounded-full border-[8px] border-[#E8633A]/20 border-t-[#E8633A] border-r-[#181814] dark:border-r-white flex items-center justify-center shrink-0">
                <span className="text-xs font-black">{accuracyPct}%</span>
              </div>
              <div className="space-y-2.5 flex-1">
                <div>
                  <p className="text-[11px] font-semibold text-stone-500 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#E8633A]" />
                    Reviews Done
                  </p>
                  <p className="text-base font-extrabold text-[#181814] dark:text-white">
                    {completedReviews} cards
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-semibold text-stone-500 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#181814] dark:bg-white" />
                    SRS Deck
                  </p>
                  <p className="text-base font-extrabold text-[#181814] dark:text-white">
                    {srsItems.length} words
                  </p>
                </div>
              </div>
            </div>

            {/* Summary Card 2: Real XP Bar Chart */}
            <div className="col-span-5 rounded-[24px] bg-white dark:bg-[#222225] p-5 border border-stone-200/70 dark:border-white/10 shadow-xs flex items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-stone-500">Total XP</p>
                <p className="text-2xl font-black text-[#181814] dark:text-white mt-0.5 tabular-nums">
                  {totalXP.toLocaleString()}
                </p>
              </div>
              <div className="flex-1 h-20 flex items-end justify-between gap-1.5">
                {activitySeries.map((h, i) => (
                  <div
                    key={i}
                    className="flex-1 flex flex-col items-center justify-end h-full"
                  >
                    <div
                      className={`w-1.5 rounded-full ${
                        h > 20
                          ? 'bg-[#181814] dark:bg-[#E8633A]'
                          : 'bg-stone-200 dark:bg-white/10'
                      }`}
                      style={{ height: `${h}%` }}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Summary Card 3: Dark Charcoal Streak Card */}
            <div className="col-span-3 rounded-[24px] bg-gradient-to-br from-[#3A3A3D] to-[#232325] text-white p-5 shadow-xs flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-stone-300">
                  Day Streak
                </span>
                <Star className="w-4 h-4 text-[#E8633A] fill-[#E8633A]" />
              </div>
              <div>
                <p className="text-2xl font-black">{streakCount} days</p>
                <p className="text-[11px] text-stone-400 mt-0.5">
                  JLPT {selectedLevel} active
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ================================================================= */}
      {/* 2. MOBILE APP (lg:hidden) — Easy Lang Oatmeal & Memory Cards      */}
      {/* ================================================================= */}
      <div className="lg:hidden space-y-5">
        {/* Streak Summary Card */}
        <section className="rounded-[28px] bg-[#FBF7F2] dark:bg-[#1B1A17] border border-stone-300/60 dark:border-white/10 p-5 shadow-xs">
          <div className="text-center space-y-2.5 pt-1">
            <div className="text-5xl font-black text-[#EA7E56] leading-none">
              {streakCount}
            </div>
            <h1 className="text-2xl font-black text-[#181814] dark:text-[#FBF7F2]">
              Day streak
            </h1>
            <div className="space-y-1 text-xs font-medium text-stone-700 dark:text-stone-300">
              <p>
                You learned{' '}
                <span className="inline-block px-2 py-0.5 rounded-full bg-[#8BAEC6] text-[#181814] font-bold">
                  {srsItems.length} words
                </span>{' '}
                in total
              </p>
              <p>
                With a{' '}
                <span className="inline-block px-2 py-0.5 rounded-full bg-[#EA7E56] text-[#181814] font-bold">
                  {accuracyPct}%
                </span>{' '}
                rate
              </p>
            </div>
          </div>
        </section>

        {/* Olive Your Memory Cards Section */}
        <section className="rounded-[28px] bg-[#8C8625] text-[#181814] p-5 space-y-5 shadow-xs">
          <div className="grid grid-cols-2 gap-3">
            {mobileMemoryCards.map((card) => (
              <button
                key={card.id}
                type="button"
                onClick={() => setActiveTab(card.id)}
                className={`rounded-2xl ${card.bg} ${card.text} p-3.5 text-left shadow-sm flex flex-col justify-between min-h-[120px]`}
              >
                <div>
                  <p className="font-jp text-base font-extrabold">{card.jp}</p>
                  <p className="text-[10px] opacity-75">{card.reading}</p>
                </div>
                <div className="pt-2">
                  <span className="text-xl block">{card.emoji}</span>
                  <span className="text-xs font-bold">{card.title}</span>
                </div>
              </button>
            ))}
          </div>

          <div className="space-y-3">
            <h2 className="text-3xl font-black leading-[1.05]">
              Your memory
              <br />
              cards
            </h2>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setActiveTab('srs')}
                className="flex-1 inline-flex items-center justify-center gap-1.5 py-3 rounded-full bg-[#FBF7F2] text-[#181814] text-xs font-extrabold"
              >
                <span>
                  {dueSRSCount > 0 ? `Review (${dueSRSCount})` : 'Start Review'}
                </span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setEncyclopediaMode(false)}
                className="px-4 py-3 rounded-full bg-[#181814] text-[#FBF7F2] text-xs font-bold"
              >
                Guided
              </button>
            </div>
          </div>
        </section>

        {/* Awesome work! Progress Ring & Swipeable Memory Cards (Easy Lang Mobile) */}
        <section className="rounded-[28px] bg-[#FBF7F2] dark:bg-[#1B1A17] border border-stone-300/60 dark:border-white/10 p-5 space-y-5 shadow-xs">
          <div>
            <h2 className="text-3xl font-black tracking-tight text-[#181814] dark:text-[#FBF7F2] leading-[1.05]">
              Awesome
              <br />
              work!
            </h2>
            <p className="text-xs font-bold text-[#181814] dark:text-stone-300 mt-2 flex items-center gap-1">
              <span className="text-[#EA7E56] font-black">⚡</span>
              <span>{srsItems.length} New words</span>
            </p>
          </div>

          <div className="flex flex-col items-center justify-center py-2">
            <div className="relative w-32 h-32 rounded-full border-[12px] border-[#F3EAE0] dark:border-white/10 flex items-center justify-center">
              <span
                className="absolute -right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full bg-[#EA7E56] shadow-xs"
              />
              <span className="text-xl font-black text-[#181814] dark:text-white">
                {accuracyPct}%
              </span>
            </div>
            <div className="w-full flex justify-end mt-1">
              <span className="text-[11px] font-bold text-stone-500 dark:text-stone-400">
                {new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            {mobileMemoryCards.map((c) => (
              <button
                key={`aw-${c.id}`}
                type="button"
                onClick={() => setActiveTab(c.id)}
                className={`${c.bg} ${c.text} rounded-2xl p-3 text-left flex flex-col justify-between min-h-[104px] shadow-xs`}
              >
                <div>
                  <p className="font-jp text-sm font-black truncate">{c.jp}</p>
                  <p className="text-[10px] font-semibold opacity-75 truncate">
                    [{c.reading}]
                  </p>
                </div>
                <p className="text-[11px] font-bold truncate">{c.title}</p>
              </button>
            ))}
          </div>
        </section>

        {/* Mastery Breakdown Card (Easy Lang Mobile: 75% Congratulations!) */}
        <section className="rounded-[28px] bg-[#FBF7F2] dark:bg-[#1B1A17] border border-stone-300/60 dark:border-white/10 p-5 space-y-4 shadow-xs">
          <div>
            <div className="text-5xl font-black text-[#746E1B] dark:text-[#DFD89E] leading-none">
              {accuracyPct}%
            </div>
            <p className="text-base font-extrabold text-[#746E1B] dark:text-[#DFD89E] mt-1">
              Congratulations!
            </p>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-bold text-[#181814] dark:text-stone-300">
              Got it!
            </p>
            <div className="grid grid-cols-2 gap-2">
              {mobileMemoryCards.map((c) => (
                <div
                  key={`got-${c.id}`}
                  className={`rounded-xl p-2.5 ${c.bg} ${c.text}`}
                >
                  <p className="font-jp text-xs font-black truncate">{c.jp}</p>
                  <p className="text-[10px] font-semibold opacity-75 truncate">{c.title}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-2 pt-1">
            <p className="text-xs font-bold text-[#181814] dark:text-stone-300">
              Needs review
            </p>
            <button
              type="button"
              onClick={() => setActiveTab('srs')}
              className="w-full rounded-2xl bg-[#F3EAE0] dark:bg-white/10 p-3 flex items-center justify-between text-left"
            >
              <span className="text-xs font-bold text-[#181814] dark:text-white">
                {dueSRSCount > 0 ? `${dueSRSCount} cards waiting` : 'All caught up — practice more'}
              </span>
              <ArrowRight className="w-4 h-4 text-[#EA7E56]" />
            </button>
          </div>
        </section>

        {/* Mobile Story Preview */}
        {featuredStory && (
          <section className="rounded-[28px] bg-[#FBF7F2] dark:bg-[#1B1A17] border border-stone-300/60 dark:border-white/10 p-5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold">
                Today&apos;s Story · {featuredStory.jlpt}
              </span>
              {firstPara?.japanese && (
                <button
                  type="button"
                  onClick={() => playJapaneseAudio(firstPara.japanese || '')}
                  className="p-2 rounded-full bg-[#F3EAE0] dark:bg-white/10"
                  aria-label="Listen"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
            <p className="font-jp text-base leading-relaxed">
              {firstPara?.japanese}
            </p>
            {furiganaMode === 'always' && firstPara?.furigana && (
              <p className="font-jp text-[11px] text-stone-500">
                {firstPara.furigana}
              </p>
            )}
            {showRomaji && firstPara?.romaji && (
              <p className="text-[11px] italic text-stone-500">
                {firstPara.romaji}
              </p>
            )}
            {glossary.length > 0 && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {glossary.map((g, idx) => (
                  <button
                    key={`${g.word}-${idx}`}
                    type="button"
                    onClick={() => setSelectedWord(g)}
                    className={`font-jp px-2.5 py-1 rounded-full text-xs font-bold ${
                      selectedWord?.word === g.word
                        ? 'bg-[#181814] text-[#FBF7F2]'
                        : 'bg-[#F3EAE0] dark:bg-white/10'
                    }`}
                  >
                    {g.word}
                  </button>
                ))}
              </div>
            )}
            {selectedWord && (
              <div className="rounded-2xl bg-[#DFD89E] text-[#181814] p-3.5 flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <p className="font-jp text-sm font-black truncate">
                    {selectedWord.word} [{selectedWord.reading}]
                  </p>
                  <p className="text-xs font-semibold truncate">
                    {selectedWord.meaning}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleSaveToSrs(selectedWord)}
                  disabled={Boolean(savedWords[selectedWord.word || ''])}
                  className="px-3 py-1.5 rounded-full bg-[#181814] text-[#FBF7F2] text-[11px] font-bold shrink-0"
                >
                  {savedWords[selectedWord.word || ''] ? (
                    <Check className="w-3.5 h-3.5" />
                  ) : (
                    <Plus className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>
            )}
          </section>
        )}
      </div>
    </>
  );
}
