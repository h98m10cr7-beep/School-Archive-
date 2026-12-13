self.addEventListener('install', (e) => {
  self.skipWaiting();
});

self.addEventListener('fetch', (e) => {
  // يخلي المتصفح يجيب من النت مباشرة
});
