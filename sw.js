const CACHE_NAME = 'archive-store-v2'; // غيرنا اسم الكاش عشان نجبر المتصفح يحذف القديم

self.addEventListener('install', (e) => {
  self.skipWaiting(); // يجبر المتصفح يستخدم النسخة الجديدة فوراً
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll([
      './',
      './index.html',
      './manifest.json'
    ])),
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            return caches.delete(cacheName); // يمسح الكاش القديم
          }
        })
      );
    })
  );
});

self.addEventListener('fetch', (e) => {
  // يجيب من النت أولاً، وإذا مقطوع، يجيب من الكاش
  e.respondWith(
    fetch(e.request).catch(() => caches.match(e.request))
  );
});
