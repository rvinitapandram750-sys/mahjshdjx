// Mawan EG High-Speed Service Worker (Cache-First for images/static assets, Network-First for HTML/API)
const CACHE_NAME = 'mawan-speed-v1';
const PRECACHE_ASSETS = [
  '/style.css',
  '/tailwind.config.js',
  '/logo.webp',
  '/101714.webp',
  '/101718.webp',
  '/101719.webp',
  '/101720.webp',
  '/101721.webp',
  '/101698.webp',
  '/101699.webp',
  '/favicon-48.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_ASSETS).catch(() => {}))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  // Never cache API, sitemap, or diagnostics
  if (url.pathname.startsWith('/api/') || url.pathname === '/sitemap.xml' || url.pathname === '/owner-diagnostics.html') return;

  // Images & CSS/JS: Stale-While-Revalidate for instant speed
  if (/\.(webp|png|jpg|jpeg|ico|css|js)$/i.test(url.pathname)) {
    event.respondWith(
      caches.match(req).then((cached) => {
        const fetched = fetch(req).then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(req, copy));
          }
          return res;
        }).catch(() => cached);
        return cached || fetched;
      })
    );
  }
});
