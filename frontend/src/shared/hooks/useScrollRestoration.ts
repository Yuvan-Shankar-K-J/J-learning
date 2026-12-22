'use client';

import { useRef, useEffect, useCallback } from 'react';

export function useScrollRestoration(isDetailOpen: boolean) {
  const savedScrollRef = useRef<number | null>(null);

  const captureScroll = useCallback(() => {
    if (typeof window !== 'undefined') {
      savedScrollRef.current = window.scrollY;
    }
  }, []);

  useEffect(() => {
    if (!isDetailOpen && savedScrollRef.current !== null && typeof window !== 'undefined') {
      const targetY = savedScrollRef.current;
      savedScrollRef.current = null;
      requestAnimationFrame(() => {
        window.scrollTo({ top: targetY, behavior: 'auto' });
      });
    }
  }, [isDetailOpen]);

  return { captureScroll, savedScrollRef };
}
