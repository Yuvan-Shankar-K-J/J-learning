'use client';

import { useState, useCallback } from 'react';

export function useCollapsibleMap(initial: Record<string, boolean> = {}) {
  const [collapsedMap, setCollapsedMap] = useState<Record<string, boolean>>(initial);

  const toggleSection = useCallback((key: string) => {
    setCollapsedMap((prev) => ({ ...prev, [key]: !prev[key] }));
  }, []);

  const expandAll = useCallback(() => {
    setCollapsedMap({});
  }, []);

  const collapseAll = useCallback((keys: string[]) => {
    const next: Record<string, boolean> = {};
    for (const k of keys) next[k] = true;
    setCollapsedMap(next);
  }, []);

  return { collapsedMap, toggleSection, expandAll, collapseAll };
}
