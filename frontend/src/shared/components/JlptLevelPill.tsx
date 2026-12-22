'use client';

import { useAppStore } from '@/shared/lib/store';

interface JlptLevelPillProps {
  className?: string;
}

export default function JlptLevelPill({ className = '' }: JlptLevelPillProps) {
  const selectedLevel = useAppStore((s) => s.selectedLevel);

  return (
    <span
      className={`inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold border border-[#E8633A]/25 bg-[#E8633A]/10 text-[#E8633A] whitespace-nowrap ${className}`}
    >
      {selectedLevel === 'ALL' ? 'All JLPT Levels' : `JLPT ${selectedLevel}`}
    </span>
  );
}
