/* VT Games launcher service worker. Only ever touches caches that start with "vtgames-".
   The games keep their own workers and caches; this worker never deletes or reads theirs. */
const VERSION = 'vtgames-2026-12-02b';
const PREFIX = 'vtgames-';
const SHELL = ['./', 'index.html', 'games.json', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-512-maskable.png', 'apple-touch-icon.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith(PREFIX) && k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const u = new URL(e.request.url);
  if (u.origin !== self.location.origin || !u.pathname.startsWith('/vt-games/')) return;
  // Network first (so a new games.json shows up), own cache as the offline fallback.
  e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(VERSION).then(x => x.put(e.request, c)); return r; })
    .catch(() => caches.open(VERSION).then(c => c.match(e.request, {ignoreSearch: true}).then(m => m || c.match('index.html')))));
});
