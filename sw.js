// v2-offline: cache-first for navigation with SWR update; cache-first for static; offline fallback
const CACHE = 'sipa-calc-v2-offline-v1';
const CORE = ['./','./index.html','./manifest.json','./icon-192.png','./icon-512.png','./offline.html'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)));
  self.skipWaiting();
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.map(k => k!==CACHE ? caches.delete(k) : null))));
  self.clients.claim();
});
self.addEventListener('fetch', (e) => {
  const req = e.request;
  const isHTML = req.mode === 'navigate' || (req.headers.get('accept')||'').includes('text/html');
  if (isHTML) {
    e.respondWith((async () => {
      const cache = await caches.open(CACHE);
      const cached = await cache.match('./index.html');
      const network = fetch(req).then(res => { cache.put('./index.html', res.clone()); return res; }).catch(()=>null);
      return (cached || await network || await cache.match('./offline.html'));
    })());
    return;
  }
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const cached = await cache.match(req);
    if (cached) {
      e.waitUntil(fetch(req).then(res => cache.put(req, res.clone())).catch(()=>{}));
      return cached;
    }
    try {
      const res = await fetch(req);
      cache.put(req, res.clone());
      return res;
    } catch (e) {
      return new Response('Offline', {status:503, statusText:'Offline'});
    }
  })());
});
