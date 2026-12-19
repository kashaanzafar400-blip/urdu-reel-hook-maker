// HookBanao service worker — versioned cache, network-first for pages so updates never get stuck.
const VERSION = 'hookbanao-v3';
const CACHE = VERSION + '-shell';
const SHELL = [
  '/', '/index.html', '/about.html', '/contact.html', '/privacy.html', '/terms.html',
  '/urdu-reel-hooks.html', '/first-3-seconds.html', '/caption-hashtag-guide.html',
  '/manifest.webmanifest', '/pwa.js', '/icons/icon.svg', '/icons/icon-maskable.svg'
];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // ads/analytics/fonts: always network, never cached
  const isPage = req.mode === 'navigate' || (req.headers.get('accept') || '').includes('text/html');
  if (isPage) {
    // Network-first: fresh page when online, cached copy only when offline.
    e.respondWith(
      fetch(req).then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(req, copy));
        return res;
      }).catch(() => caches.match(req).then((hit) => hit || caches.match('/index.html')))
    );
    return;
  }
  // Static assets: cache-first, fill cache from network on miss.
  e.respondWith(
    caches.match(req).then((hit) => hit || fetch(req).then((res) => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
      return res;
    }))
  );
});
