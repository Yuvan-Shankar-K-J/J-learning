import { signOut } from 'next-auth/react';

const OFFLINE_SYNC_KEY = 'jlearning_offline_synced_v1';

const CURRICULUM_ENDPOINTS = [
  '/',
  '/api/auth/session',
  '/api/kana',
  '/api/radicals?limit=250',
  '/api/radicals/reactions',
  '/api/kanji/positions',
  '/api/kanji?limit=200',
  '/api/vocabulary?limit=200',
  '/api/grammar?limit=200',
  '/api/verbs?limit=200',
  '/api/particles?limit=200',
  '/api/conjugations?limit=200',
  '/api/conversations?limit=100',
  '/api/reading?limit=100',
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

export async function syncOfflineCurriculumPack(force = false): Promise<boolean> {
  if (typeof window === 'undefined') return false;
  if (!force && isOfflinePackSynced()) return true;
  if (syncInFlight) return syncInFlight;

  syncInFlight = (async () => {
    try {
      await registerServiceWorker();
      // Wait briefly so the SW can claim the page on first load
      if ('serviceWorker' in navigator) {
        await navigator.serviceWorker.ready.catch(() => undefined);
      }

      // Fetch in small sequential batches of 3 to avoid spiking Render
      for (let i = 0; i < CURRICULUM_ENDPOINTS.length; i += 3) {
        const batch = CURRICULUM_ENDPOINTS.slice(i, i + 3);
        await Promise.all(
          batch.map((url) =>
            fetch(url, { credentials: 'include' }).catch(() => null),
          ),
        );
      }

      try {
        localStorage.setItem(OFFLINE_SYNC_KEY, new Date().toISOString());
      } catch {
        // Ignore storage write failures
      }
      return true;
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
