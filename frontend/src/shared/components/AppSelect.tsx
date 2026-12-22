'use client';

import { useState, useRef, useEffect } from 'react';
import { ChevronDown, Check } from 'lucide-react';

export interface AppSelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

interface AppSelectProps {
  value: string;
  onChange: (value: string) => void;
  options: AppSelectOption[];
  ariaLabel?: string;
  id?: string;
  className?: string;
  size?: 'sm' | 'md';
}

export default function AppSelect({
  value,
  onChange,
  options,
  ariaLabel,
  id,
  className = '',
  size = 'md',
}: AppSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [alignRight, setAlignRight] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const selectedOption = options.find((opt) => opt.value === value) ?? options[0];

  useEffect(() => {
    if (!isOpen) return;

    const handleOutsideClick = (event: MouseEvent | TouchEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('touchstart', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('touchstart', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const handleToggle = () => {
    if (!isOpen && containerRef.current && typeof window !== 'undefined') {
      const rect = containerRef.current.getBoundingClientRect();
      setAlignRight(rect.left > window.innerWidth / 2);
    }
    setIsOpen((prev) => !prev);
  };

  const handleSelect = (opt: AppSelectOption) => {
    if (opt.disabled) return;
    onChange(opt.value);
    setIsOpen(false);
  };

  const paddingClass =
    size === 'sm' ? 'pl-3 pr-2.5 py-1.5 text-[11px]' : 'pl-3.5 pr-3 py-2.5 text-xs';

  return (
    <div ref={containerRef} className={`relative inline-block ${className}`}>
      <button
        type="button"
        id={id}
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        onClick={handleToggle}
        className={`w-full flex items-center justify-between gap-2 rounded-xl border ${
          isOpen
            ? 'border-[#E8633A] ring-2 ring-[#E8633A]/25'
            : 'border-[#E8633A]/35 hover:border-[#E8633A]'
        } bg-[#FBF7F2] lg:bg-[#F5F5F6] dark:bg-[#262629] ${paddingClass} font-bold text-[#181814] dark:text-white shadow-sm transition-all cursor-pointer select-none`}
      >
        <span className="truncate">{selectedOption?.label ?? ''}</span>
        <ChevronDown
          className={`w-3.5 h-3.5 text-[#E8633A] shrink-0 transition-transform duration-150 ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>

      {isOpen && (
        <div
          role="listbox"
          aria-label={ariaLabel}
          className={`absolute ${
            alignRight ? 'right-0' : 'left-0'
          } top-full mt-1.5 z-50 min-w-full w-max max-w-[min(20rem,calc(100vw-2rem))] rounded-2xl border border-[#E8633A]/25 bg-white dark:bg-[#1E1E22] shadow-xl shadow-black/10 dark:shadow-black/40 p-1.5 max-h-72 overflow-y-auto`}
        >
          {options.map((opt) => {
            const isSelected = opt.value === value;
            return (
              <button
                key={opt.value}
                type="button"
                role="option"
                aria-selected={isSelected}
                disabled={opt.disabled}
                onClick={() => handleSelect(opt)}
                className={`w-full flex items-center justify-between gap-3 px-3 py-2 rounded-xl text-left text-xs transition-colors ${
                  opt.disabled
                    ? 'opacity-45 cursor-not-allowed text-stone-400'
                    : isSelected
                    ? 'bg-[#E8633A]/12 text-[#E8633A] font-bold cursor-pointer'
                    : 'text-[#181814] dark:text-stone-200 font-semibold hover:bg-[#FBF7F2] dark:hover:bg-white/10 cursor-pointer'
                }`}
              >
                <span className="truncate">{opt.label}</span>
                {isSelected && <Check className="w-3.5 h-3.5 text-[#E8633A] shrink-0" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
