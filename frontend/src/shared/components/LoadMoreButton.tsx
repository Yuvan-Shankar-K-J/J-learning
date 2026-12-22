'use client';

interface LoadMoreButtonProps {
  onClick: () => void;
  remainingCount: number;
  label?: string;
}

export default function LoadMoreButton({
  onClick,
  remainingCount,
  label = 'Load More',
}: LoadMoreButtonProps) {
  if (remainingCount <= 0) return null;

  return (
    <div className="flex justify-center pt-4">
      <button
        type="button"
        onClick={onClick}
        className="px-6 py-2.5 rounded-xl bg-white dark:bg-[#1a1a1e] border border-[#E8633A]/35 text-xs font-bold text-[#E8633A] hover:bg-[#E8633A] hover:text-white transition-all shadow-xs cursor-pointer"
      >
        {label} ({remainingCount.toLocaleString()} remaining)
      </button>
    </div>
  );
}
