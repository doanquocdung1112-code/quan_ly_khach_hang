// Bản v11. Trang và icon: lấy mới từ mạng trước, mất mạng thì dùng bản đã lưu. Không lưu dữ liệu khách (gọi máy chủ không qua đây).
var KHO = 'app-khach-v11';
var TEP = ['./', 'index.html', 'config.js?v=v11', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-96.png'];
self.addEventListener('install', function (e) { self.skipWaiting(); e.waitUntil(caches.open(KHO).then(function (c) { return c.addAll(TEP); })); });
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== KHO; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(function (r) {
    var b = r.clone(); caches.open(KHO).then(function (c) { c.put(e.request, b); }); return r;
  }).catch(function () { return caches.match(e.request).then(function (r) { return r || caches.match('index.html'); }); }));
});
