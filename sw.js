/* Waypoint service worker.
   It saves the app files, the map outlines and the fonts on the first visit,
   so the app opens without internet afterwards.
   Change VERSION whenever you change any file, so installed copies refresh. */
const VERSION = 'waypoint-v1';

// Files of the app itself.
const CORE = ['./', './index.html', './manifest.json', './icons/icon-192.png', './icons/icon-512.png'];

// Files from other sites that the page needs.
const MAP_FILE = 'https://cdnjs.cloudflare.com/ajax/libs/jsvectormap/1.5.0/maps/world.min.js';
const CACHEABLE_HOSTS = ['cdnjs.cloudflare.com', 'fonts.googleapis.com', 'fonts.gstatic.com'];

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(VERSION);
    await cache.addAll(CORE);
    try {
      // Other sites do not allow a normal read, so ask in "no-cors" mode and store the reply as it is.
      const response = await fetch(MAP_FILE, { mode: 'no-cors' });
      await cache.put(MAP_FILE, response);
    } catch (err) {
      // The map file is saved later, the first time the page asks for it.
    }
  })());
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
});

// Answer from the saved copy when there is one, and refresh the copy in the background.
self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  const sameSite = url.origin === self.location.origin;
  if (!sameSite && !CACHEABLE_HOSTS.includes(url.hostname)) return;

  event.respondWith((async () => {
    const cache = await caches.open(VERSION);
    const saved = await cache.match(request);
    const refresh = fetch(request).then((response) => {
      if (response && (response.ok || response.type === 'opaque')) cache.put(request, response.clone());
      return response;
    }).catch(() => null);

    if (saved) {
      event.waitUntil(refresh);
      return saved;
    }
    const fresh = await refresh;
    if (fresh) return fresh;
    if (request.mode === 'navigate') {
      const page = await cache.match('./index.html');
      if (page) return page;
    }
    return Response.error();
  })());
});
