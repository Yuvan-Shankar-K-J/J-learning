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
        className="fixed inset-0 bg-indigo-950/60 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      <div className="relative flex w-80 max-w-[85vw] flex-col bg-white dark:bg-[#141416] h-full shadow-2xl border-r border-black/10 dark:border-white/15 overflow-y-auto">
        <div className="flex items-center justify-between p-4 border-b border-black/10 dark:border-white/15 sticky top-0 bg-white dark:bg-[#141416] backdrop-blur-md z-10">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#E8633A] text-white shadow-sm">
              <span translate="no" className="notranslate font-jp text-base font-black text-white">
                日
              </span>
            </div>
            <span className="text-sm font-black text-[#111111] dark:text-white tracking-tight">
              J learning
            </span>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-[#111111] dark:text-slate-200 hover:bg-[#efeaf0] dark:hover:bg-white/10 dark:hover:bg-white/10"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-4 space-y-5 flex-1">
          {/* Streak & XP */}
          <div className="flex items-center justify-between rounded-2xl bg-[#f6f3ff] dark:bg-white/10 p-3 border border-[#ebe6fa] dark:border-white/15">
            <div className="flex items-center gap-2">
              <Flame className="h-4 w-4 text-[#f97316] fill-[#f97316]" />
              <span className="text-xs font-bold text-[#251f47] dark:text-white">
                {streakCount}d streak
              </span>
            </div>
            <div className="flex items-center gap-1 text-xs font-extrabold text-[#6d5dfc] dark:text-purple-300">
              <Sparkles className="h-3.5 w-3.5" />
              <span>{totalXP} XP</span>
            </div>
          </div>

          {/* JLPT Level */}
          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#7a7299] dark:text-slate-300 mb-2">
              Target Level
            </p>
            <div className="grid grid-cols-3 gap-1.5">
              {LEVELS.map((lvl) => (
                <button
                  key={lvl}
                  onClick={() => setSelectedLevel(lvl)}
                  className={`rounded-xl py-1.5 text-xs font-bold border transition-all ${
                    selectedLevel === lvl
                      ? 'bg-[#6d5dfc] text-white border-transparent shadow-xs'
                      : 'bg-[#f6f3ff] dark:bg-white/10 border-[#ebe6fa] dark:border-white/15 text-[#251f47] dark:text-slate-200'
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
                <p className="px-2 pb-1.5 text-[10px] font-extrabold uppercase tracking-wider text-[#111111] dark:text-slate-200">
                  {group.title}
                </p>
                <div className="space-y-1">
                  {group.items.map((item) => {
                    const Icon = item.icon;
                    const isActive = activeTab === item.id;
                    const badge = item.getBadge ? item.getBadge(selectedLevel, dueSRSCount) : null;
                    return (
                      <button
                        key={item.id}
                        onClick={() => {
                          setActiveTab(item.id);
                          onClose();
                        }}
                        className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-xs font-bold transition-all ${
                          isActive
                            ? 'bg-gradient-to-r from-[#7c69ef] to-[#634ce6] text-white shadow-sm'
                            : 'text-[#251f47] dark:text-slate-200 hover:bg-[#f6f3ff] dark:hover:bg-white/10'
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <Icon
                            className={`h-4 w-4 ${
                              isActive ? 'text-white' : 'text-[#6a6670] dark:text-slate-200'
                            }`}
                          />
                          <span>{item.label}</span>
                        </div>
                        {badge && (
                          <span
                            className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold ${
                              isActive
                                ? 'bg-white/20 text-white'
                                : 'bg-[#f7f4f7] dark:bg-white/10 text-[#3d3a44] dark:text-slate-200'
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
          <div className="pt-3 border-t border-black/10 dark:border-white/15 space-y-2">
            <button
              onClick={toggleRomaji}
              className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-xs font-semibold text-[#111111] dark:text-slate-200 bg-[#f7f4f7] dark:bg-white/10"
            >
              <span className="flex items-center gap-2">
                <Type className="h-4 w-4 text-[#6a6670]" />
                Show romaji
              </span>
              <span className="font-bold text-[#3d3a44] dark:text-slate-200">
                {showRomaji ? 'On' : 'Off'}
              </span>
            </button>

            <button
              onClick={handleToggleMute}
              className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-xs font-semibold text-[#111111] dark:text-slate-200 bg-[#f7f4f7] dark:bg-white/10"
            >
              <span className="flex items-center gap-2">
                {soundEnabled ? (
                  <Volume2 className="h-4 w-4 text-[#6a6670]" />
                ) : (
                  <VolumeX className="h-4 w-4 text-[#6a6670]" />
                )}
                Japanese audio
              </span>
              <span className="font-bold">{soundEnabled ? 'On' : 'Muted'}</span>
            </button>

            <button
              onClick={toggleTheme}
              className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-xs font-semibold text-[#111111] dark:text-slate-200 bg-[#f7f4f7] dark:bg-white/10"
            >
              <span className="flex items-center gap-2">
                {theme === 'dark' ? (
                  <Sun className="h-4 w-4 text-[#6a6670]" />
                ) : (
                  <Moon className="h-4 w-4 text-[#6a6670]" />
                )}
                Theme
              </span>
              <span className="font-bold">{theme === 'dark' ? 'Dark' : 'Light'}</span>
            </button>

            <button
              onClick={() => {
                setActiveTab('grammar');
                setShowChecklistModal(true);
                onClose();
              }}
              className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-xs font-bold text-[#111111] dark:text-slate-200 bg-[#f7f4f7] dark:bg-white/10 border border-black/10 dark:border-white/15"
            >
              <span className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#6a6670]" />
                Learning checklist
              </span>
              <ChevronRight className="h-4 w-4 text-[#6a6670]" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
