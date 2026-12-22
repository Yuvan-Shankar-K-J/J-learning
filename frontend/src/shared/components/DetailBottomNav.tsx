'use client';

import { ArrowLeft, ChevronLeft, ChevronRight } from 'lucide-react';

interface DetailBottomNavProps {
  onBack: () => void;
  backLabel?: string;
  onPrev: () => void;
  onNext: () => void;
  hasPrev: boolean;
  hasNext: boolean;
  prevLabel?: string;
  nextLabel?: string;
}

export default function DetailBottomNav({
  onBack,
  backLabel = 'Back to List',
  onPrev,
  onNext,
  hasPrev,
  hasNext,
  prevLabel = 'Previous',
  nextLabel = 'Next',
}: DetailBottomNavProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-black/5 dark:border-white/10">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white dark:bg-[#1a1a1e] border border-black/10 dark:border-white/10 text-xs font-bold text-[#181814] dark:text-white hover:border-[#E8633A]/40 transition cursor-pointer"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>{backLabel}</span>
      </button>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onPrev}
          disabled={!hasPrev}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white dark:bg-[#1a1a1e] border border-black/10 dark:border-white/10 text-xs font-bold text-[#181814] dark:text-white hover:border-[#E8633A]/40 disabled:opacity-40 disabled:cursor-not-allowed transition cursor-pointer"
        >
          <ChevronLeft className="w-3.5 h-3.5" />
          <span>{prevLabel}</span>
        </button>
        <button
          type="button"
          onClick={onNext}
          disabled={!hasNext}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#E8633A] text-white text-xs font-bold hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed transition cursor-pointer"
        >
          <span>{nextLabel}</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
