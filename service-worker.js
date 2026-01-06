self.addEventListener('install', e => {
  e.waitUntil(
    caches.open('soap-calc-v1').then(cache => cache.addAll([
      './',
      './soap-calculator.html',
      './manifest.json'
    ]))
  );
});
self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(resp => resp || fetch(e.request))
  );
});
