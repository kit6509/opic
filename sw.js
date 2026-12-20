const CACHE_NAME = 'opic-v25';
const ASSETS = [
  './',
  './index.html',
  './manifest.json'
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

// ?sync=...·?v=25 같은 쿼리가 붙은 내비게이션도 항상 ./index.html 하나로 캐시하고
// 오프라인일 때는 쿼리와 무관하게 그 index.html로 되돌린다.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== self.location.origin) return;
  const isNavigate = e.request.mode === 'navigate';
  e.respondWith((async () => {
    try {
      const fresh = await fetch(e.request, { cache: 'no-cache' });
      if (fresh && fresh.ok) {
        const cache = await caches.open(CACHE_NAME);
        if (isNavigate) await cache.put('./index.html', fresh.clone());
        else await cache.put(e.request, fresh.clone());
      }
      return fresh;
    } catch (err) {
      if (isNavigate) {
        const fallback = await caches.match('./index.html');
        if (fallback) return fallback;
      }
      const cached = await caches.match(e.request);
      if (cached) return cached;
      const loose = await caches.match(e.request, { ignoreSearch: true });
      if (loose) return loose;
      if (e.request.mode === 'navigate') {
        const fallback = await caches.match('./index.html');
        if (fallback) return fallback;
      }
      throw err;
    }
  })());
});
