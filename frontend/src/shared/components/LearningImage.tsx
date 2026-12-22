'use client';

import { useState, useEffect } from 'react';

interface LearningImageProps {
  src?: string | null;
  alt: string;
  className?: string;
}

function toLocalAssetUrl(src?: string | null): string | null {
  if (!src) return null;
  const marker = '/learning-media/';
  const idx = src.indexOf(marker);
  if (idx === -1) return src;
  return `/api/assets/${src.slice(idx + marker.length)}?v=6`;
}

export default function LearningImage({ src, alt, className = '' }: LearningImageProps) {
  const [activeSrc, setActiveSrc] = useState<string | null>(() => toLocalAssetUrl(src));
  const [triedFallback, setTriedFallback] = useState(false);

  useEffect(() => {
    setActiveSrc(toLocalAssetUrl(src));
    setTriedFallback(false);
  }, [src]);

  if (!activeSrc) return null;

  const handleError = () => {
    if (!triedFallback && src && src !== activeSrc) {
      setTriedFallback(true);
      setActiveSrc(src);
      return;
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
