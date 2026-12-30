const SHELL_CACHE = 'jlearning-shell-v4';
const DATA_CACHE = 'jlearning-data-v4';
const SESSION_CACHE = 'jlearning-session-v3';

const DATA_PREFIXES = [
  '/api/kanji',
  '/api/radicals',
  '/api/vocabulary',
  '/api/words',
  '/api/grammar',
  '/api/kana',
  '/api/verbs',
  '/api/particles',
  '/api/conjugations',
  '/api/conversations',
  '/api/reading',
  '/api/books',
  '/api/book-catalog',
  '/api/flashcards',
  '/api/assets/',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(SHELL_CACHE).then((cache) =>
      cache.addAll(['/manifest.webmanifest', '/icons/icon-192.png', '/icons/icon-512.png']).catch(() => undefined)
    )
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  const allowed = new Set([SHELL_CACHE, DATA_CACHE, SESSION_CACHE]);
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => !allowed.has(k)).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

async function clearAuthCaches() {
  await caches.delete(SESSION_CACHE);
  const shell = await caches.open(SHELL_CACHE);
  await shell.delete('/');
}

self.addEventListener('message', (event) => {
  const data = event.data;
  if (!data || typeof data !== 'object') return;
  if (data.type === 'CLEAR_AUTH_CACHE') {
    event.waitUntil(clearAuthCaches());
  }
});

function isCurriculumRequest(pathname) {
  return DATA_PREFIXES.some((prefix) => pathname.startsWith(prefix));
}

async function shouldCacheResponse(pathname, res) {
  if (!res || !res.ok) return false;
  if (pathname.startsWith('/api/') && !pathname.startsWith('/api/assets/')) {
    try {
      const json = await res.clone().json();
      if (json && Array.isArray(json.items) && json.items.length === 0) {
        return false;
      }
    } catch {
      return false;
    }
  }
  return true;
}

async function cacheFirst(request, cacheName) {
  const cache = await caches.open(cacheName);
  const cached = await cache.match(request);
  if (cached) {
    const valid = await shouldCacheResponse(new URL(request.url).pathname, cached);
    if (valid) return cached;
    await cache.delete(request);
  }

  const res = await fetch(request);
  if (await shouldCacheResponse(new URL(request.url).pathname, res)) {
    cache.put(request, res.clone()).catch(() => undefined);
  }
  return res;
}

async function handleRootNavigation(request) {
  const shell = await caches.open(SHELL_CACHE);
  const cached = await shell.match('/');

  // Race network (with 2.5s timeout) so online deploys get matching chunk hashes,
  // while offline or sleeping Render falls back immediately to the cached app shell.
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 2500);

  try {
    const res = await fetch(request, { signal: controller.signal });
    clearTimeout(timer);
    const finalPath = new URL(res.url).pathname;
    if (res.ok && !res.redirected && finalPath === '/') {
      shell.put('/', res.clone()).catch(() => undefined);
      return res;
    }
    if (cached) return cached;
    return res;
  } catch {
    clearTimeout(timer);
    if (cached) return cached;
    return new Response('Offline — please connect once to load J learning.', {
      status: 503,
      headers: { 'Content-Type': 'text/plain; charset=utf-8' },
    });
  }
}

async function handleSessionRequest(request) {
  const sessionCache = await caches.open(SESSION_CACHE);
  const cached = await sessionCache.match('/api/auth/session');
  if (cached) {
    return cached;
  }

  try {
    const res = await fetch(request);
    if (res && res.ok) {
      try {
        const clone = res.clone();
        const json = await clone.json();
        if (json && json.user) {
          await sessionCache.put('/api/auth/session', res.clone());
        }
      } catch {
        // Ignore invalid JSON
      }
    }
    return res;
  } catch {
    return new Response('{}', {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Never intercept login/signout/callback/csrf/AI/progress endpoints
  if (
    url.pathname === '/login' ||
    url.pathname.startsWith('/api/auth/signin') ||
    url.pathname.startsWith('/api/auth/signout') ||
    url.pathname.startsWith('/api/auth/callback') ||
    url.pathname.startsWith('/api/auth/csrf') ||
    url.pathname.startsWith('/api/ai/') ||
    url.pathname.startsWith('/api/progress') ||
    url.pathname.startsWith('/api/organizer')
  ) {
    return;
  }

  // Authenticated session: serve cached session locally on launch
  if (url.pathname === '/api/auth/session') {
    event.respondWith(handleSessionRequest(request));
    return;
  }

  // Root navigation: open cached app shell instantly without hitting Render
  if (request.mode === 'navigate' && url.pathname === '/') {
    event.respondWith(handleRootNavigation(request));
    return;
  }

  // Static Next.js assets & PWA icons
  if (url.pathname.startsWith('/_next/static/') || url.pathname.startsWith('/icons/')) {
    event.respondWith(cacheFirst(request, SHELL_CACHE));
    return;
  }

  // Curriculum & media assets: cache-first from local device storage
  if (isCurriculumRequest(url.pathname)) {
    event.respondWith(cacheFirst(request, DATA_CACHE));
  }
});
