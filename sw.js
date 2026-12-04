// Offline-Speicher: Nach dem ersten Aufruf läuft die Seite ohne Internet.
// Neue Version der Seite = neue Prüfsumme (wird beim Bauen eingesetzt) = automatische Aktualisierung.
const CACHE = 'befehls-adapter-81d3150f0c';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(hit => {
    if (hit) return hit;
    return fetch(e.request).catch(() => e.request.mode === 'navigate' ? caches.match('index.html') : Response.error());
  }));
});
