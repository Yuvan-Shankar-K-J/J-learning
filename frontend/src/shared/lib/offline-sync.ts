import { signOut } from 'next-auth/react';

const OFFLINE_SYNC_KEY = 'jlearning_offline_synced_v4';
const SHELL_CACHE = 'jlearning-shell-v3';
const DATA_CACHE = 'jlearning-data-v4';
const SESSION_CACHE = 'jlearning-session-v3';

const CURRICULUM_ENDPOINTS = [
  '/api/kana',
  '/api/radicals?limit=250',
  '/api/radicals/reactions',
  '/api/kanji/positions',
  '/api/kanji?level=N5&limit=100',
  '/api/vocabulary?level=N5&limit=100',
  '/api/grammar',
  '/api/verbs?limit=200',
  '/api/particles?limit=200',
  '/api/conjugations?limit=200',
  '/api/conversations?limit=100',
  '/api/reading?level=N5&limit=30&offset=0',
  '/api/books',
];

let syncInFlight: Promise<boolean> | null = null;

export async function registerServiceWorker(): Promise<ServiceWorkerRegistration | null> {
  if (typeof window === 'undefined' || !('serviceWorker' in navigator)) {
    return null;
  }
  try {
    return await navigator.serviceWorker.register('/sw.js', { scope: '/' });
  } catch {
    return null;
  }
}

export function isOfflinePackSynced(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return Boolean(localStorage.getItem(OFFLINE_SYNC_KEY));
  } catch {
    return false;
  }
}

async function fetchAndStore(url: string, cacheName: string): Promise<boolean> {
  try {
    const res = await fetch(url, { credentials: 'include' });
    if (!res.ok) return false;
    if (url.startsWith('/api/') && !url.startsWith('/api/assets/') && url !== '/api/auth/session') {
      const json = (await res.clone().json()) as { items?: unknown[] };
      if (json && Array.isArray(json.items) && json.items.length === 0) {
        return false;
      }
    }
    if ('caches' in window) {
      const cache = await caches.open(cacheName);
      await cache.put(url, res.clone());
    }
    return true;
  } catch {
    return false;
  }
}

export async function syncOfflineCurriculumPack(force = false): Promise<boolean> {
  if (typeof window === 'undefined') return false;
  if (!force && isOfflinePackSynced()) return true;
  if (syncInFlight) return syncInFlight;

  syncInFlight = (async () => {
    try {
      await registerServiceWorker();
      if ('serviceWorker' in navigator) {
        await navigator.serviceWorker.ready.catch(() => undefined);
      }

      // Wait briefly so initial UI renders first without competing for Render bandwidth
      await new Promise((r) => setTimeout(r, 3500));

      // Cache authenticated shell and session directly so SW always has them
      await Promise.all([
        fetchAndStore('/', SHELL_CACHE),
        fetchAndStore('/api/auth/session', SESSION_CACHE),
      ]);

      let successCount = 0;
      for (const url of CURRICULUM_ENDPOINTS) {
        const ok = await fetchAndStore(url, DATA_CACHE);
        if (ok) successCount++;
        await new Promise((r) => setTimeout(r, 200));
      }

      if (successCount > 0) {
        try {
          localStorage.setItem(OFFLINE_SYNC_KEY, new Date().toISOString());
        } catch {
          // Ignore storage write failures
        }
      }
      return successCount > 0;
    } catch {
      return false;
    } finally {
      syncInFlight = null;
    }
  })();

  return syncInFlight;
}

export async function clearOfflineAuthCache(): Promise<void> {
  if (typeof window === 'undefined') return;
  try {
    localStorage.removeItem(OFFLINE_SYNC_KEY);
  } catch {
    // Ignore
  }
  if ('caches' in window) {
    try {
      await caches.delete(SESSION_CACHE);
      const shell = await caches.open(SHELL_CACHE);
      await shell.delete('/');
    } catch {
      // Ignore
    }
  }
  if ('serviceWorker' in navigator) {
    try {
      const reg = await navigator.serviceWorker.getRegistration('/');
      reg?.active?.postMessage({ type: 'CLEAR_AUTH_CACHE' });
      navigator.serviceWorker.controller?.postMessage({ type: 'CLEAR_AUTH_CACHE' });
    } catch {
      // Ignore
    }
  }
}

export async function signOutCleanly(): Promise<void> {
  await clearOfflineAuthCache();
  await signOut({ callbackUrl: '/login' });
}
