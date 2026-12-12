const CACHE = 'burraco-v42';
const FILES = [
  '/punteggio_burraco/burraco.html',
  '/punteggio_burraco/manifest.json',
  '/punteggio_burraco/icon-192.png',
  '/punteggio_burraco/icon-512.png'
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE).then(c => c.addAll(FILES))
  );
  self.skipWaiting(); // attiva subito senza aspettare che tutti i tab siano chiusi
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(cached => cached || fetch(e.request))
  );
});

self.addEventListener('message', e => {
  if (e.data === 'skipWaiting') self.skipWaiting();
  if (e.data && e.data.type === 'getVersion') {
    const v = parseInt(CACHE.replace('burraco-v', ''), 10);
    e.ports[0].postMessage({ version: v });
  }
});
