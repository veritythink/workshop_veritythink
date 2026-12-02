/* Tapper: Plus Edition - service worker. Bump VERSION on every deploy so updates reach devices. */
const VERSION = 'tapper-plus-2026-12-02a';
const PREFIX = VERSION.replace(/-\d{4}-\d\d-\d\d[a-z]*$/, '') + '-'; // only ever touch this game's own caches
const ASSETS = [
  './',
  'index.html',
  'manifest.webmanifest',
  'icon-192.png',
  'icon-512.png',
  'icon-512-maskable.png',
  'apple-touch-icon.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(VERSION)
      .then((cache) => cache.addAll(ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith(PREFIX) && k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return; // cross-origin (fonts) goes straight to network

  const isPage = event.request.mode === 'navigate' || url.pathname.endsWith('/') || url.pathname.endsWith('/index.html');
  if (isPage) {
    // Network-first for the page itself, so updates arrive; cache is the offline fallback.
    event.respondWith(
      fetch(event.request).then((res) => {
        const copy = res.clone();
        caches.open(VERSION).then((cache) => cache.put(event.request, copy));
        return res;
      }).catch(() =>
        caches.match(event.request).then((cached) => cached || caches.match('index.html'))
      )
    );
  } else {
    // Cache-first for static assets (icons, manifest).
    event.respondWith(
      caches.match(event.request).then((cached) => cached || fetch(event.request).then((res) => {
        const copy = res.clone();
        caches.open(VERSION).then((cache) => cache.put(event.request, copy));
        return res;
      }))
    );
  }
});

