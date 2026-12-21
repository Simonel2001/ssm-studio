// Versione c8d3c6646bc4: cambia a ogni build, così il telefono scarica l'aggiornamento.
const C = 'ssm-c8d3c6646bc4', FILES = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())));
// Copia locale prima (8 MB: niente download a ogni apertura); un nuovo sw.js a ogni build porta l'aggiornamento.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(h => h || fetch(e.request)));
});
