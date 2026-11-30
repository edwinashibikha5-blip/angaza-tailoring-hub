const CACHE_NAME = 'angaza-hub-v221';
const SHELL = ['/', '/index.html', '/styles.css', '/app.js', '/clients_seed.js', '/client_directory_v172.js', '/tailor_guide_v174.js', '/atelier_rates_v174.js', '/finance_books_v174.js', '/atelier_workflow_v176.js', '/tidy_folders_v182.js', '/daily_board_v198.js', '/ai_companion_v200.js', '/angaza_bus_v207.js', '/ai_studio_v201.js', '/stock_manager_v210.js', '/exclusive_scanners_v213.js', '/atelier_notebook_v216.js', '/manifest.json'];
self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE_NAME).then((c) => Promise.allSettled(SHELL.map((u) => fetch(u, { cache: 'reload' }).then((r) => r.ok && c.put(u, r))))));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin === location.origin) {
    e.respondWith(
      fetch(e.request, { cache: 'no-store' }).then((r) => {
        if (r && r.ok) { const cp = r.clone(); caches.open(CACHE_NAME).then((c) => c.put(e.request, cp)); }
        return r;
      }).catch(() => caches.match(e.request, { ignoreSearch: true }).then((c) => c || caches.match('/index.html')))
    );
  }
});
