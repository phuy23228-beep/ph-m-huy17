const CACHE_NAME = 'huy-music-cache-v2';
const STATIC_ASSETS = ['./', './index.html', './manifest.json', './icon.svg'];
const scope = self.registration.scope;
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll(STATIC_ASSETS.map(url => new Request(new URL(url, scope), {cache:'reload'})));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (key.startsWith('huy-music-cache-') && key !== CACHE_NAME) await caches.delete(key);
    }
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  const req = event.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || !['https:', 'http:'].includes(url.protocol) || req.headers.has('range')) return;
  const local = url.href.startsWith(scope);
  const cdn = ['cdn.tailwindcss.com', 'unpkg.com'].includes(url.hostname);
  if (!local && !cdn) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    try {
      const response = await fetch(req, local ? {cache:'no-cache'} : {});
      if (response.ok || (cdn && response.type === 'opaque')) {
        try { await cache.put(req, response.clone()); } catch (err) { console.warn('Cache:', err); }
      }
      return response;
    } catch (err) {
      return (await cache.match(req)) || (req.mode === 'navigate' && local && await cache.match(new URL('./index.html', scope))) || Response.error();
    }
  })());
});
