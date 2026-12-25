// Small offline cache. Pages: network first (fresh when online, cached when not).
// Hashed JS/CSS/fonts: cache first. Question data + PDFs: stale-while-revalidate.
const CACHE = 'study-v2';
const BASE = new URL(self.registration.scope).pathname.replace(/\/$/, '');
const CORE = ['/', '/courses/', '/mock/', '/viva/', '/progress/', '/timer/', '/about/', '/data/index.json', '/data/sample.json', '/data/topic-names.json'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE.map((p) => BASE + p))).catch(() => {}).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});

const put = (req, res) => { if (res && res.ok && res.type === 'basic') { const c = res.clone(); caches.open(CACHE).then((x) => x.put(req, c)); } return res; };

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return; // YouTube, form endpoint: never cached
  const p = url.pathname;
  if (p.includes('/api/') || p.includes('/stats')) return; // live counts: never cached
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).then((r) => put(req, r)).catch(() =>
      caches.match(req).then((r) => r || caches.match(BASE + '/'))));
    return;
  }
  if (p.includes('/_next/static/') || p.includes('/icons/') || p.includes('/img/') || /\.(woff2?|ttf)$/.test(p)) {
    e.respondWith(caches.match(req).then((r) => r || fetch(req).then((x) => put(req, x))));
    return;
  }
  if (p.includes('/data/record/')) { // teleprompter lists and scripts: never show an old one while online
    e.respondWith(fetch(req, { cache: 'no-cache' }).then((r) => put(req, r)).catch(() => caches.match(req).then((r) => r || Response.error())));
    return;
  }
  // data, PDFs, RSC payloads and everything else: cached copy now, refresh in the background
  e.respondWith(caches.match(req).then((cached) => {
    const net = fetch(req).then((x) => put(req, x)).catch(() => cached);
    return cached || net;
  }));
});
