'use client';

interface EmptyStateCardProps {
  message: string;
  onReset?: () => void;
  resetLabel?: string;
}

export default function EmptyStateCard({
  message,
  onReset,
  resetLabel = 'Reset Filters',
}: EmptyStateCardProps) {
  return (
    <div className="rounded-3xl border border-dashed border-black/15 dark:border-white/15 bg-white/60 dark:bg-white/5 p-10 text-center space-y-3">
      <p className="text-sm font-medium text-[#6a6670] dark:text-slate-300">{message}</p>
      {onReset && (
        <button
          type="button"
          onClick={onReset}
          className="px-4 py-2 rounded-xl bg-[#E8633A] text-white text-xs font-bold hover:opacity-90 transition cursor-pointer"
        >
          {resetLabel}
        </button>
      )}
    </div>
  );
}
