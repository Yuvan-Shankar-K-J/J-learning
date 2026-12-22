'use client';

import React, { useState, useEffect } from 'react';
import { Loader2 } from 'lucide-react';

export function TabLoader() {
  return (
    <div className="flex items-center justify-center py-20">
      <Loader2 className="h-6 w-6 animate-spin text-[#111111] dark:text-white" />
    </div>
  );
}

export interface StudioHubMode<T extends string> {
  id: T;
  label: string;
  icon: React.ElementType;
}

interface StudioHubShellProps<T extends string> {
  title: string;
  badge: React.ReactNode;
  initialTab: T;
  modes: StudioHubMode<T>[];
  renderContent: (activeTab: T) => React.ReactNode;
}

export function StudioHubShell<T extends string>({
  title,
  badge,
  initialTab,
  modes,
  renderContent,
}: StudioHubShellProps<T>) {
  const [subTab, setSubTab] = useState<T>(initialTab);

  useEffect(() => {
    setSubTab(initialTab);
  }, [initialTab]);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl lg:rounded-[22px] bg-white dark:bg-[#141416] px-3 py-2 lg:px-4 lg:py-3 shadow-xs border border-black/5 dark:border-white/10">
        <div className="flex items-center gap-2.5">
          {badge}
          <span className="text-sm font-bold text-[#111111] dark:text-white">{title}</span>
        </div>

        <div className="flex flex-nowrap overflow-x-auto scrollbar-none lg:flex-wrap items-center gap-1 lg:gap-1.5 rounded-full bg-[#f7f4f7] dark:bg-white/5 p-1 border border-black/5 dark:border-white/10">
          {modes.map((m) => {
            const Icon = m.icon;
            const isActive = subTab === m.id;
            return (
              <button
                key={m.id}
                onClick={() => setSubTab(m.id)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 lg:px-4 lg:py-1.5 text-[11px] lg:text-xs font-bold whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-[#E8633A] text-white dark:lg:bg-white dark:lg:text-[#111111] shadow-xs'
                    : 'text-[#6a6670] dark:text-slate-300 hover:text-[#111111] dark:hover:text-white'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{m.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {renderContent(subTab)}
    </div>
  );
}
