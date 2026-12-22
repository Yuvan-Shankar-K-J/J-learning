'use client';

import { useState, useEffect } from 'react';

interface LearningImageProps {
  src?: string | null;
  alt: string;
  className?: string;
}

function toLocalAssetUrl(src: string): string | null {
  const marker = '/learning-media/';
  const idx = src.indexOf(marker);
  if (idx === -1) return null;
  return `/api/assets/${src.slice(idx + marker.length)}?v=4`;
}

function resolveInitialSrc(src?: string | null): string | null {
  if (!src) return null;
  if (typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')) {
    return toLocalAssetUrl(src) ?? src;
  }
  return src;
}

export default function LearningImage({ src, alt, className = '' }: LearningImageProps) {
  const [activeSrc, setActiveSrc] = useState<string | null>(() => resolveInitialSrc(src));
  const [triedFallback, setTriedFallback] = useState(false);

  useEffect(() => {
    setActiveSrc(resolveInitialSrc(src));
    setTriedFallback(false);
  }, [src]);

  if (!activeSrc) return null;

  const handleError = () => {
    if (!triedFallback && src) {
      const localUrl = toLocalAssetUrl(src);
      const fallback = activeSrc === localUrl ? src : localUrl;
      if (fallback && fallback !== activeSrc) {
        setTriedFallback(true);
        setActiveSrc(fallback);
        return;
      }
    }
    setActiveSrc(null);
  };

  return (
    <div
      className={`overflow-hidden rounded-2xl border border-stone-200/80 dark:border-white/10 bg-[#FBF7F2] dark:bg-white/5 flex items-center justify-center shrink-0 ${className}`}
    >
      <img
        src={activeSrc}
        alt={alt}
        onError={handleError}
        className="w-full h-full object-contain p-1.5"
      />
    </div>
  );
}
