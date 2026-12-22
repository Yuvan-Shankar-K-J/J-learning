'use client';

import { useState, useRef, useCallback, useEffect } from 'react';

export function useAudioHighlight(durationMs = 1500) {
  const [playingId, setPlayingId] = useState<string | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const triggerHighlight = useCallback(
    (id: string) => {
      if (timerRef.current) clearTimeout(timerRef.current);
      setPlayingId(id);
      timerRef.current = setTimeout(() => setPlayingId(null), durationMs);
    },
    [durationMs]
  );

  return { playingId, triggerHighlight };
}
