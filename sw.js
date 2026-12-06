// Mawan EG Service Worker v3 (Network-First for Code/HTML, Cache-First for Images)
const CACHE_NAME = 'mawan-promax-v3';

self.addEventListener('install', () => {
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
  if (url.pathname.startsWith('/api/') || url.pathname === '/sitemap.xml' || url.pathname === '/owner-diagnostics.html' || url.pathname.startsWith('/__/')) return;

  // Code files (JS/CSS/HTML): ALWAYS Network-First so GitHub updates apply immediately!
  if (/\.(js|css|html)$/i.test(url.pathname) || url.pathname === '/') {
    event.respondWith(
      fetch(req).then((res) => {
        if (res && res.ok) caches.open(CACHE_NAME).then((c) => c.put(req, res.clone()));
        return res;
      }).catch(() => caches.match(req))
    );
    return;
  }

  // Images: Cache-First for instant scroll
  if (/\.(webp|png|jpg|jpeg|ico)$/i.test(url.pathname)) {
    event.respondWith(
      caches.match(req).then((cached) => cached || fetch(req).then((res) => {
        if (res && res.ok) caches.open(CACHE_NAME).then((c) => c.put(req, res.clone()));
        return res;
      }))
    );
  }
});
