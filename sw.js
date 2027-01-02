const CACHE = 'sirmee-v4';
const FILES = ['index.html','style.css','weather.html','calculator.html','todo.html','hela.html','manifest.json','icon-192.png','icon-512.png','logo.webp'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)));
});
self.addEventListener('fetch', e => {
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
});
