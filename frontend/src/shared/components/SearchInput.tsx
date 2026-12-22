'use client';

import { Search } from 'lucide-react';

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
  inputClassName?: string;
  ariaLabel?: string;
}

export default function SearchInput({
  value,
  onChange,
  placeholder = 'Search...',
  className = '',
  inputClassName = '',
  ariaLabel,
}: SearchInputProps) {
  return (
    <div className={`relative ${className}`}>
      <Search className="w-4 h-4 text-[#8c857d] dark:text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={ariaLabel ?? placeholder}
        className={`w-full pl-10 pr-14 py-2.5 rounded-xl border border-stone-200/80 dark:border-white/10 bg-[#FBF7F2] lg:bg-[#F5F5F6] dark:bg-[#262629] text-sm text-[#181814] dark:text-white placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-[#E8633A]/40 transition ${inputClassName}`}
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-[11px] font-bold text-[#E8633A] hover:underline cursor-pointer"
        >
          Clear
        </button>
      )}
    </div>
  );
}
