'use client';

import React, { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { useSession } from 'next-auth/react';
import { signOutCleanly } from '@/shared/lib/offline-sync';
import DashboardOverview from '@/components/DashboardOverview';
import KanjiDetailModal from '@/components/KanjiDetailModal';
import MobileDrawer from '@/components/MobileDrawer';
import AppSelect from '@/shared/components/AppSelect';
import { useAppStore } from '@/shared/lib/store';
import type { AppTabId } from '@/shared/lib/navigation';
import { JLPTLevel } from '@/types';
import {
  Loader2,
  Flame,
  LogOut,
  Volume2,
  VolumeX,
  Sun,
  Moon,
  Home as HomeIcon,
  BookOpen,
  Layers,
  Compass,
  Sparkles,
  Zap,
  GraduationCap,
  Library,
  MessageCircle,
  Menu,
} from 'lucide-react';

function StudioLoader({ title }: { title: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-28 rounded-3xl border border-stone-200/80 dark:border-white/10 bg-white dark:bg-[#1E1E20] shadow-xs space-y-3">
      <Loader2 className="w-8 h-8 text-[#E8633A] animate-spin" />
      <p className="text-sm font-bold text-[#181814] dark:text-white">
        Loading {title}...
      </p>
      <p className="text-xs text-stone-500 dark:text-stone-400">Just a moment</p>
    </div>
  );
}

const KanaDojo = dynamic(() => import('@/components/KanaDojo'), {
  loading: () => <StudioLoader title="Kana Dojo" />,
  ssr: false,
});
const KanjiHub = dynamic(() => import('@/components/KanjiHub'), {
  loading: () => <StudioLoader title="Kanji Studio" />,
  ssr: false,
});
const VocabStudioHub = dynamic(() => import('@/components/VocabStudioHub'), {
  loading: () => <StudioLoader title="Vocabulary & Verbs" />,
  ssr: false,
});
const GrammarHub = dynamic(() => import('@/components/GrammarHub'), {
  loading: () => <StudioLoader title="Grammar Studio" />,
  ssr: false,
});
const TalkReadHub = dynamic(() => import('@/components/TalkReadHub'), {
  loading: () => <StudioLoader title="Talk & Read" />,
  ssr: false,
});
const SRSDrill = dynamic(() => import('@/components/SRSDrill'), {
  loading: () => <StudioLoader title="SRS Flashcard Drill" />,
  ssr: false,
});
const BookLibraryStudio = dynamic(
  () => import('@/components/BookLibraryStudio'),
  {
    loading: () => <StudioLoader title="Book Vault" />,
    ssr: false,
  },
);
const GuidedModeStudio = dynamic(
  () => import('@/components/GuidedModeStudio'),
  {
    loading: () => <StudioLoader title="Guided Mode" />,
    ssr: false,
  },
);
const AITrainerStudio = dynamic(() => import('@/components/AITrainerStudio'), {
  loading: () => <StudioLoader title="AI Trainer" />,
  ssr: false,
});

const LEVELS: ('ALL' | JLPTLevel)[] = ['N5', 'N4', 'N3', 'N2', 'N1', 'ALL'];

export default function Home() {
  const { data: session } = useSession();
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const {
    activeTab,
    setActiveTab,
    encyclopediaMode,
    setEncyclopediaMode,
    selectedLevel,
    setSelectedLevel,
    streakCount,
    totalXP,
    srsDeck,
    theme,
    setTheme,
    showRomaji,
    toggleRomaji,
    furiganaMode,
    toggleFuriganaMode,
    soundEnabled,
    toggleSound,
    hydrateUserProgress,
  } = useAppStore();

  const [dueSRSCount, setDueSRSCount] = useState(0);

  const sessionUserId = (session?.user as { id?: string } | undefined)?.id;
  useEffect(() => {
    if (sessionUserId) {
      void hydrateUserProgress(sessionUserId);
    }
  }, [sessionUserId, hydrateUserProgress]);

  useEffect(() => {
    const now = Date.now();
    setDueSRSCount(
      Object.values(srsDeck || {}).filter((i) => i?.nextReviewDate <= now)
        .length,
    );
  }, [srsDeck]);

  const currentTab: AppTabId = (activeTab as AppTabId) || 'dashboard';
  const isReadSection =
    encyclopediaMode && ['reading', 'conversations'].includes(currentTab);
  const isLearnSection =
    encyclopediaMode &&
    [
      'kana',
      'kanji',
      'kanjipositions',
      'kanjilab',
      'vocab',
      'verbs',
      'conjugations',
      'grammar',
      'particles',
      'wordforge',
    ].includes(currentTab);

  const username = session?.user?.name || 'Learner';
  const avatarLetter = username.charAt(0).toUpperCase();

  const goTab = (tab: AppTabId) => {
    setEncyclopediaMode(true);
    setActiveTab(tab);
  };

  const desktopNavItems: {
    id: AppTabId;
    label: string;
    icon: React.ElementType;
    matchIds?: AppTabId[];
  }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: HomeIcon },
    { id: 'reading', label: 'Stories', icon: BookOpen, matchIds: ['reading', 'conversations'] },
    { id: 'kanji', label: 'Kanji', icon: GraduationCap, matchIds: ['kanji', 'kanjipositions', 'kanjilab', 'kana'] },
    { id: 'vocab', label: 'Vocabulary', icon: MessageCircle, matchIds: ['vocab', 'verbs', 'conjugations'] },
    { id: 'grammar', label: 'Grammar', icon: Compass, matchIds: ['grammar', 'particles', 'wordforge'] },
    { id: 'srs', label: 'Reviews', icon: Layers },
    { id: 'books', label: 'Books', icon: Library },
    { id: 'aitrainer', label: 'AI Tutor', icon: Sparkles },
  ];

  const renderActiveStudio = () => {
    if (!encyclopediaMode) return <GuidedModeStudio />;
    return (
      <>
        {currentTab === 'dashboard' && <DashboardOverview />}
        {currentTab === 'kana' && <KanaDojo />}
        {currentTab === 'kanji' && <KanjiHub initialTab="vault" />}
        {currentTab === 'kanjipositions' && <KanjiHub initialTab="shapes" />}
        {currentTab === 'kanjilab' && <KanjiHub initialTab="parts" />}
        {currentTab === 'vocab' && <VocabStudioHub initialTab="words" />}
        {currentTab === 'verbs' && <VocabStudioHub initialTab="verbs" />}
        {currentTab === 'conjugations' && (
          <VocabStudioHub initialTab="conjugations" />
        )}
        {currentTab === 'grammar' && <GrammarHub initialTab="rules" />}
        {currentTab === 'particles' && <GrammarHub initialTab="particles" />}
        {currentTab === 'wordforge' && <GrammarHub initialTab="builder" />}
        {currentTab === 'conversations' && (
          <TalkReadHub initialTab="conversations" />
        )}
        {currentTab === 'reading' && <TalkReadHub initialTab="stories" />}
        {currentTab === 'srs' && <SRSDrill />}
        {currentTab === 'books' && <BookLibraryStudio />}
        {currentTab === 'aitrainer' && <AITrainerStudio />}
      </>
    );
  };

  return (
    <>
      <KanjiDetailModal />

      {/* ================================================================= */}
      {/* 1. DESKTOP APPLICATION (lg:flex) — Paperpillar Frosted Workspace  */}
      {/* ================================================================= */}
      <div className="hidden lg:flex min-h-screen w-full bg-gradient-to-br from-[#D6D6D8] via-[#E4E4E6] to-[#C8C8CC] dark:from-[#101012] dark:via-[#161618] dark:to-[#0E0E10] p-3 xl:p-4 items-stretch gap-4">
        <div className="w-full flex items-stretch gap-4">
          {/* Floating Dark Charcoal Pill Sidebar */}
          <aside className="w-56 shrink-0 rounded-[28px] bg-gradient-to-b from-[#3E3E40] to-[#262628] text-white p-4 flex flex-col justify-between shadow-xl sticky top-5 h-[calc(100vh-2.5rem)]">
            <div className="space-y-2 overflow-y-auto scrollbar-none">
              {/* Brand */}
              <div className="flex items-center gap-2.5 px-2 pb-4 pt-1">
                <img
                  src="/icons/icon-192.png"
                  alt="J learning"
                  className="w-8 h-8 rounded-xl object-cover shadow-sm bg-white"
                />
                <span className="text-base font-extrabold tracking-tight">
                  J learning
                </span>
              </div>

              {desktopNavItems.map((item) => {
                const Icon = item.icon;
                const isActive =
                  encyclopediaMode &&
                  (item.matchIds
                    ? item.matchIds.includes(currentTab)
                    : currentTab === item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => goTab(item.id)}
                    className={`w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-2xl text-xs font-semibold transition cursor-pointer ${
                      isActive
                        ? 'text-white'
                        : 'text-stone-300/80 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <span
                        className={`w-8 h-8 rounded-full flex items-center justify-center transition ${
                          isActive
                            ? 'bg-white text-[#E8633A] shadow-sm'
                            : 'bg-white/10 text-stone-300'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                      </span>
                      <span>{item.label}</span>
                    </span>
                    {item.id === 'srs' && dueSRSCount > 0 && (
                      <span className="px-1.5 py-0.5 rounded-full bg-[#E8633A] text-white text-[10px] font-bold">
                        {dueSRSCount}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Bottom Compact Guided Toggle & Logout */}
            <div className="pt-3 border-t border-white/10 space-y-2">
              <button
                type="button"
                onClick={() => setEncyclopediaMode(!encyclopediaMode)}
                className="w-full flex items-center justify-between px-3 py-2 rounded-2xl bg-white/10 hover:bg-white/15 transition cursor-pointer"
              >
                <span className="flex items-center gap-2.5 text-xs font-semibold text-white">
                  <Zap className="w-4 h-4 text-[#E8633A]" />
                  <span>Guided</span>
                </span>
                <span
                  className={`w-8 h-4.5 rounded-full p-0.5 transition-colors flex items-center ${
                    !encyclopediaMode ? 'bg-[#E8633A] justify-end' : 'bg-white/20 justify-start'
                  }`}
                >
                  <span className="w-3.5 h-3.5 rounded-full bg-white shadow-xs" />
                </span>
              </button>

              <button
                type="button"
                onClick={() => void signOutCleanly()}
                className="w-full flex items-center gap-2.5 px-3 py-2 rounded-2xl text-xs font-semibold text-stone-300 hover:text-white hover:bg-white/10 transition cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span>Sign out</span>
              </button>
            </div>
          </aside>

          {/* Main Frosted Soft-Stone Frame */}
          <div className="flex-1 min-w-0 rounded-[32px] bg-[#F5F5F6] dark:bg-[#18181A] border border-white/80 dark:border-white/10 shadow-xl p-6 flex flex-col gap-5">
            {/* Compact Desktop Utility Strip */}
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-stone-500 dark:text-stone-400">
                <span className="px-2.5 py-1 rounded-full bg-white dark:bg-white/5 border border-stone-200/80 dark:border-white/10 text-[#181814] dark:text-white">
                  {encyclopediaMode ? currentTab.toUpperCase() : 'GUIDED PATH'}
                </span>
                <span>·</span>
                <span>JLPT {selectedLevel}</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={toggleFuriganaMode}
                  className={`px-2.5 py-1.5 rounded-full text-xs font-semibold border transition cursor-pointer ${
                    furiganaMode === 'always'
                      ? 'bg-[#E8633A] text-white border-[#E8633A]'
                      : 'bg-white dark:bg-white/5 border-stone-200 dark:border-white/10 text-stone-600 dark:text-stone-300'
                  }`}
                >
                  ふり
                </button>
                <button
                  type="button"
                  onClick={toggleRomaji}
                  className={`px-2.5 py-1.5 rounded-full text-xs font-semibold border transition cursor-pointer ${
                    showRomaji
                      ? 'bg-[#E8633A] text-white border-[#E8633A]'
                      : 'bg-white dark:bg-white/5 border-stone-200 dark:border-white/10 text-stone-600 dark:text-stone-300'
                  }`}
                >
                  Romaji
                </button>
                <button
                  type="button"
                  onClick={toggleSound}
                  aria-label="Toggle audio"
                  className="p-2 rounded-full bg-white dark:bg-white/5 border border-stone-200 dark:border-white/10 text-stone-600 dark:text-stone-300 cursor-pointer"
                >
                  {soundEnabled ? (
                    <Volume2 className="w-3.5 h-3.5" />
                  ) : (
                    <VolumeX className="w-3.5 h-3.5" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                  aria-label="Toggle dark mode"
                  className="p-2 rounded-full bg-white dark:bg-white/5 border border-stone-200 dark:border-white/10 text-stone-600 dark:text-stone-300 cursor-pointer"
                >
                  {theme === 'dark' ? (
                    <Sun className="w-3.5 h-3.5" />
                  ) : (
                    <Moon className="w-3.5 h-3.5" />
                  )}
                </button>
                <AppSelect
                  ariaLabel="JLPT Level"
                  size="sm"
                  value={selectedLevel}
                  onChange={(val) => setSelectedLevel(val as 'ALL' | JLPTLevel)}
                  options={LEVELS.map((lvl) => ({ value: lvl, label: lvl }))}
                />
                <div className="flex items-center gap-2 pl-1.5 pr-2 py-1 rounded-full bg-white dark:bg-white/5 border border-stone-200 dark:border-white/10">
                  <span className="w-6 h-6 rounded-full bg-[#181814] text-white text-xs font-bold flex items-center justify-center">
                    {avatarLetter}
                  </span>
                  <span className="text-xs font-semibold text-[#181814] dark:text-white">
                    {username}
                  </span>
                  <button
                    type="button"
                    onClick={() => void signOutCleanly()}
                    aria-label="Sign out"
                    className="p-1 text-stone-400 hover:text-stone-700 dark:hover:text-white cursor-pointer"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

            <main id="main-content" className="flex-1 min-w-0 flex flex-col">
              {renderActiveStudio()}
            </main>
          </div>
        </div>
      </div>

      {/* ================================================================= */}
      {/* 2. MOBILE APPLICATION (lg:hidden) — Easy Lang Oatmeal Mobile App  */}
      {/* ================================================================= */}
      <div className="lg:hidden min-h-screen bg-[#F3EAE0] dark:bg-[#12110F] text-[#181814] dark:text-[#F3EAE0] pb-24">
        {/* Compact Mobile Top Bar */}
        <header className="sticky top-0 z-40 bg-[#FBF7F2]/95 dark:bg-[#181714]/95 backdrop-blur-md border-b border-stone-300/60 dark:border-white/10 px-4 py-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setMobileDrawerOpen(true)}
              aria-label="Open navigation menu"
              className="p-2 -ml-1 rounded-xl bg-[#F3EAE0] dark:bg-white/10 text-[#181814] dark:text-[#F3EAE0]"
            >
              <Menu className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => goTab('dashboard')}
              className="flex items-center gap-2"
            >
              <img
                src="/icons/icon-192.png"
                alt="J learning"
                className="w-7 h-7 rounded-xl object-cover shadow-xs border border-stone-200/80"
              />
              <span className="text-sm font-extrabold">J learning</span>
            </button>
          </div>

          <div className="flex items-center gap-1.5">
            <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-[#F3EAE0] dark:bg-white/10 text-[11px] font-bold">
              <Flame className="w-3 h-3 text-[#EA7E56]" />
              {streakCount}d · {totalXP}
            </span>
            <AppSelect
              ariaLabel="Mobile JLPT Level"
              size="sm"
              value={selectedLevel}
              onChange={(val) => setSelectedLevel(val as 'ALL' | JLPTLevel)}
              options={LEVELS.map((lvl) => ({ value: lvl, label: lvl }))}
            />
            <button
              type="button"
              onClick={() => void signOutCleanly()}
              aria-label="Sign out"
              className="p-1.5 rounded-full bg-[#F3EAE0] dark:bg-white/10 text-stone-600 dark:text-stone-300"
            >
              <LogOut className="w-3.5 h-3.5" />
            </button>
          </div>
        </header>

        <main className="px-3.5 py-4">{renderActiveStudio()}</main>

        <MobileDrawer
          isOpen={mobileDrawerOpen}
          onClose={() => setMobileDrawerOpen(false)}
        />

        {/* Mobile Bottom Tab Bar */}
        <nav className="fixed bottom-0 inset-x-0 z-40 bg-[#FBF7F2]/95 dark:bg-[#181714]/95 backdrop-blur-md border-t border-stone-300/60 dark:border-white/10 px-2 py-1.5 flex items-center justify-around">
          <button
            type="button"
            onClick={() => goTab('dashboard')}
            className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-xl text-[11px] font-bold ${
              encyclopediaMode && currentTab === 'dashboard'
                ? 'text-[#EA7E56]'
                : 'text-stone-500'
            }`}
          >
            <HomeIcon className="w-5 h-5" />
            <span>Today</span>
          </button>

          <button
            type="button"
            onClick={() => goTab('reading')}
            className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-xl text-[11px] font-bold ${
              isReadSection ? 'text-[#EA7E56]' : 'text-stone-500'
            }`}
          >
            <BookOpen className="w-5 h-5" />
            <span>Read</span>
          </button>

          <button
            type="button"
            onClick={() => goTab('kanji')}
            className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-xl text-[11px] font-bold ${
              isLearnSection ? 'text-[#EA7E56]' : 'text-stone-500'
            }`}
          >
            <Sparkles className="w-5 h-5" />
            <span>Learn</span>
          </button>

          <button
            type="button"
            onClick={() => goTab('srs')}
            className={`relative flex flex-col items-center gap-0.5 px-3 py-1 rounded-xl text-[11px] font-bold ${
              encyclopediaMode && currentTab === 'srs'
                ? 'text-[#EA7E56]'
                : 'text-stone-500'
            }`}
          >
            <Layers className="w-5 h-5" />
            <span>Review</span>
            {dueSRSCount > 0 && (
              <span className="absolute top-0.5 right-1.5 w-2 h-2 rounded-full bg-[#EA7E56]" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setEncyclopediaMode(false)}
            className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-xl text-[11px] font-bold ${
              !encyclopediaMode ? 'text-[#EA7E56]' : 'text-stone-500'
            }`}
          >
            <Compass className="w-5 h-5" />
            <span>Guided</span>
          </button>
        </nav>
      </div>
    </>
  );
}
