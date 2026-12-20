const CACHE_NAME = 'kairo-tutor-v4-fix1';
const SHELL_ASSETS = ['./', './index.html', './manifest.json', './icon-512.png'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE_NAME).then((c) => c.addAll(SHELL_ASSETS))); self.skipWaiting(); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))); self.clients.claim(); });
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (u.pathname.startsWith('/api/') || u.origin !== self.location.origin) return;
  e.respondWith(
    fetch(e.request)
      .then((r) => {
        if (r && r.status === 200 && e.request.method === 'GET') {
          const cp = r.clone();
          caches.open(CACHE_NAME).then((ca) => ca.put(e.request, cp));
        }
        return r;
      })
      .catch(() => caches.match(e.request))
  );
});
