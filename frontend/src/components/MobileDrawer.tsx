'use client';

import React from 'react';
import { useAppStore } from '@/shared/lib/store';
import { CURRICULUM_NAV_GROUPS } from '@/shared/lib/navigation';
import { JLPTLevel } from '@/types';
import {
  X,
  Type,
  Flame,
  Sparkles,
  CheckCircle2,
  Sun,
  Moon,
  ChevronRight,
  Volume2,
  VolumeX,
  Compass,
} from 'lucide-react';
import { stopAllAudio } from '@/shared/lib/sound';

const LEVELS: ('ALL' | JLPTLevel)[] = ['ALL', 'N5', 'N4', 'N3', 'N2', 'N1'];

interface MobileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MobileDrawer({ isOpen, onClose }: MobileDrawerProps) {
  const {
    activeTab,
    setActiveTab,
    encyclopediaMode,
    setEncyclopediaMode,
    selectedLevel,
    setSelectedLevel,
    showRomaji,
    toggleRomaji,
    soundEnabled,
    toggleSound,
    theme,
    toggleTheme,
    streakCount,
    totalXP,
    srsDeck,
    setShowChecklistModal,
  } = useAppStore();

  const handleToggleMute = () => {
    const nextSoundEnabled = !soundEnabled;
    toggleSound();
    if (!nextSoundEnabled) {
      stopAllAudio();
    }
  };

  const [dueSRSCount, setDueSRSCount] = React.useState<number>(0);

  React.useEffect(() => {
    const now = Date.now();
    setDueSRSCount(
      Object.values(srsDeck || {}).filter((item) => item?.nextReviewDate <= now).length
    );
  }, [srsDeck]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden flex">
      <div
        className="fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      <div className="relative flex w-80 max-w-[85vw] flex-col bg-[#FBF7F2] dark:bg-[#181714] text-[#181814] dark:text-[#F3EAE0] h-full shadow-2xl border-r border-stone-300/60 dark:border-white/10 overflow-y-auto">
        <div className="flex items-center justify-between p-4 border-b border-stone-300/60 dark:border-white/10 sticky top-0 bg-[#FBF7F2]/95 dark:bg-[#181714]/95 backdrop-blur-md z-10">
          <div className="flex items-center gap-2.5">
            <img
              src="/icons/icon-192.png"
              alt="J learning"
              className="w-8 h-8 rounded-xl object-cover shadow-xs border border-stone-200/80"
            />
            <span className="text-sm font-extrabold tracking-tight">J learning</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="rounded-xl p-1.5 bg-[#F3EAE0] dark:bg-white/10 text-[#181814] dark:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-4 space-y-5 flex-1">
          {/* Streak & XP */}
          <div className="flex items-center justify-between rounded-2xl bg-[#F3EAE0] dark:bg-white/10 p-3 border border-stone-300/50 dark:border-white/10">
            <div className="flex items-center gap-2">
              <Flame className="h-4 w-4 text-[#EA7E56] fill-[#EA7E56]" />
              <span className="text-xs font-extrabold">{streakCount}d streak</span>
            </div>
            <div className="flex items-center gap-1 text-xs font-extrabold text-[#8C8625] dark:text-[#DFD89E]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>{totalXP} XP</span>
            </div>
          </div>

          {/* Guided Mode Pill */}
          <button
            type="button"
            onClick={() => {
              setEncyclopediaMode(!encyclopediaMode);
              onClose();
            }}
            className={`w-full flex items-center justify-between rounded-2xl px-3.5 py-2.5 text-xs font-extrabold border transition ${
              !encyclopediaMode
                ? 'bg-[#8C8625] text-[#FBF7F2] border-transparent'
                : 'bg-[#F3EAE0] dark:bg-white/10 border-stone-300/50 dark:border-white/10'
            }`}
          >
            <span className="flex items-center gap-2">
              <Compass className="h-4 w-4" />
              <span>Guided Path</span>
            </span>
            <span className="text-[11px] font-bold opacity-85">
              {!encyclopediaMode ? 'Active' : 'Open'}
            </span>
          </button>

          {/* JLPT Level */}
          <div>
            <p className="text-[10px] font-extrabold uppercase tracking-wider text-stone-500 dark:text-stone-400 mb-2 px-1">
              Target Level
            </p>
            <div className="grid grid-cols-3 gap-1.5">
              {LEVELS.map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setSelectedLevel(lvl)}
                  className={`rounded-xl py-1.5 text-xs font-extrabold border transition-all ${
                    selectedLevel === lvl
                      ? 'bg-[#EA7E56] text-white border-transparent shadow-xs'
                      : 'bg-[#F3EAE0] dark:bg-white/10 border-stone-300/50 dark:border-white/10 text-[#181814] dark:text-stone-200'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>

          {/* Grouped Curriculum Navigation */}
          <div className="space-y-4">
            {CURRICULUM_NAV_GROUPS.map((group) => (
              <div key={group.id}>
                <p className="px-2 pb-1.5 text-[10px] font-extrabold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                  {group.title}
                </p>
                <div className="space-y-1">
                  {group.items.map((item) => {
                    const Icon = item.icon;
                    const isActive = encyclopediaMode && activeTab === item.id;
                    const badge = item.getBadge ? item.getBadge(selectedLevel, dueSRSCount) : null;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setEncyclopediaMode(true);
                          setActiveTab(item.id);
                          onClose();
                        }}
                        className={`flex w-full items-center justify-between rounded-2xl px-3 py-2.5 text-xs font-bold transition-all ${
                          isActive
                            ? 'bg-[#EA7E56] text-white shadow-xs'
                            : 'text-[#181814] dark:text-stone-200 hover:bg-[#F3EAE0] dark:hover:bg-white/10'
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <Icon
                            className={`h-4 w-4 ${
                              isActive ? 'text-white' : 'text-[#8C8625] dark:text-[#DFD89E]'
                            }`}
                          />
                          <span>{item.label}</span>
                        </div>
                        {badge && (
                          <span
                            className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold ${
                              isActive
                                ? 'bg-white/25 text-white'
                                : 'bg-[#F3EAE0] dark:bg-white/10 text-[#181814] dark:text-stone-200'
                            }`}
                          >
                            {badge}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Quick Settings */}
          <div className="pt-3 border-t border-stone-300/60 dark:border-white/10 space-y-2">
            <button
              type="button"
              onClick={toggleRomaji}
              className="flex w-full items-center justify-between rounded-2xl px-3 py-2.5 text-xs font-bold bg-[#F3EAE0] dark:bg-white/10"
            >
              <span className="flex items-center gap-2">
                <Type className="h-4 w-4 text-[#8C8625] dark:text-[#DFD89E]" />
                Show romaji
              </span>
              <span className="font-extrabold text-[#EA7E56]">
                {showRomaji ? 'On' : 'Off'}
              </span>
            </button>

            <button
              type="button"
              onClick={handleToggleMute}
              className="flex w-full items-center justify-between rounded-2xl px-3 py-2.5 text-xs font-bold bg-[#F3EAE0] dark:bg-white/10"
            >
              <span className="flex items-center gap-2">
                {soundEnabled ? (
                  <Volume2 className="h-4 w-4 text-[#8C8625] dark:text-[#DFD89E]" />
                ) : (
                  <VolumeX className="h-4 w-4 text-stone-400" />
                )}
                Japanese audio
              </span>
              <span className="font-extrabold text-[#EA7E56]">
                {soundEnabled ? 'On' : 'Muted'}
              </span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              className="flex w-full items-center justify-between rounded-2xl px-3 py-2.5 text-xs font-bold bg-[#F3EAE0] dark:bg-white/10"
            >
              <span className="flex items-center gap-2">
                {theme === 'dark' ? (
                  <Sun className="h-4 w-4 text-[#DFD89E]" />
                ) : (
                  <Moon className="h-4 w-4 text-[#8C8625]" />
                )}
                Theme
              </span>
              <span className="font-extrabold text-[#EA7E56]">
                {theme === 'dark' ? 'Dark' : 'Light'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => {
                setEncyclopediaMode(true);
                setActiveTab('grammar');
                setShowChecklistModal(true);
                onClose();
              }}
              className="flex w-full items-center justify-between rounded-2xl px-3 py-2.5 text-xs font-bold bg-[#F3EAE0] dark:bg-white/10 border border-stone-300/50 dark:border-white/10"
            >
              <span className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#8C8625] dark:text-[#DFD89E]" />
                Learning checklist
              </span>
              <ChevronRight className="h-4 w-4 text-stone-500" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
