/* Service worker : garde une copie du site pour l'ouvrir même sans connexion. Toujours la version en ligne en priorité. */
const CACHE = 'dahira-20261117211818';
const FILES = ["./", "index.html", "bibliotheque/tazawudu-cours.html", "app.js", "vendor/vue.global.prod.js", "vendor/jspdf.umd.min.js", "logo-dahira.jpg", "affiches/saas-kst-2027.jpg", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "icons/apple-touch-icon.png"];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin || new URL(r.url).pathname.indexOf('/api/') === 0) return;
  e.respondWith(fetch(r).then(res => { const copy = res.clone(); caches.open(CACHE).then(c => c.put(r, copy)); return res; })
    .catch(() => caches.match(r).then(m => m || caches.match('index.html'))));
});
