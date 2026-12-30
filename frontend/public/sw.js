const SHELL_CACHE = 'jlearning-shell-v1';
const DATA_CACHE = 'jlearning-data-v1';
const SESSION_CACHE = 'jlearning-session-v1';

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

async function cacheFirst(request, cacheName) {
  const cache = await caches.open(cacheName);
  const cached = await cache.match(request);
  if (cached) return cached;

  const res = await fetch(request);
  if (res && res.ok) {
    cache.put(request, res.clone()).catch(() => undefined);
  }
  return res;
}

async function handleRootNavigation(request) {
  const shell = await caches.open(SHELL_CACHE);
  const cached = await shell.match('/');

  const networkFetch = fetch(request)
    .then((res) => {
      const finalPath = new URL(res.url).pathname;
      if (res.ok && !res.redirected && finalPath === '/') {
        shell.put('/', res.clone()).catch(() => undefined);
      }
      return res;
    })
    .catch(() => null);

  if (cached) {
    // Serve cached authenticated shell immediately without waiting on Render
    void networkFetch;
    return cached;
  }

  const fresh = await networkFetch;
  if (fresh) return fresh;
  return new Response('Offline — please connect once to load J learning.', {
    status: 503,
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}

async function handleSessionRequest(request) {
  const sessionCache = await caches.open(SESSION_CACHE);
  const cached = await sessionCache.match('/api/auth/session');

  const refresh = fetch(request)
    .then(async (res) => {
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
    })
    .catch(() => null);

  if (cached) {
    // Return local cached session immediately; refresh silently in background
    void refresh;
    return cached;
  }

  const fresh = await refresh;
  if (fresh) return fresh;
  return new Response('{}', {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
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
