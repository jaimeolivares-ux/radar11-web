// Radar11 · service worker mínimo para poder instalar la web como app.
// Siempre intenta cargar la versión más nueva; si no hay conexión, enseña la última guardada.
const CACHE = 'radar11-v1';

self.addEventListener('install', (event) => {
event.waitUntil(caches.open(CACHE).then((c) => c.addAll(['/'])).catch(() => {}));
self.skipWaiting();
});

self.addEventListener('activate', (event) => {
event.waitUntil(
caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
);
self.clients.claim();
});

self.addEventListener('fetch', (event) => {
const req = event.request;
if (req.method !== 'GET' || req.mode !== 'navigate') return;
event.respondWith(
fetch(req)
.then((res) => {
const copy = res.clone();
caches.open(CACHE).then((c) => c.put('/', copy)).catch(() => {});
return res;
})
.catch(() => caches.match('/'))
);
});
