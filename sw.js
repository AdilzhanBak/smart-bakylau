// Кезекші интернетсіз де бетті аша алуы үшін: алдымен желіден, болмаса сақталған көшірмеден.
const CACHE = 'sb-v1';
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(fetch(r).then(res => {
    if (res.ok) { const c = res.clone(); caches.open(CACHE).then(ch => ch.put(r.mode === 'navigate' ? u.pathname : r, c)); }
    return res;
  }).catch(() => caches.match(r.mode === 'navigate' ? u.pathname : r, { ignoreSearch: true }).then(m => m || caches.match(u.pathname, { ignoreSearch: true }))));
});
