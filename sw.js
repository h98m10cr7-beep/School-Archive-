// ملف Service Worker بسيط جداً لتلبية متطلبات PWABuilder
self.addEventListener('install', (e) => {
  self.skipWaiting();
});

self.addEventListener('fetch', (e) => {
  // نتركه فارغاً، المتصفح سيتصرف بشكل طبيعي ويجلب البيانات من الإنترنت
});
