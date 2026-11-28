/* kredit-maliki: Template oleh Maliki Saputra (@malikisaputra) — https://malikisaputra.biz.id. Lisensi Nonkomersial Maliki Studio: wajib kredit, dilarang dijual (lihat LICENSE). */
/* Service worker: simpan semua berkas agar aplikasi jalan tanpa internet. */
var CACHE = 'kasir-umkm-v8';
var BERKAS = [
  './',
  './index.html',
  './style.css',
  './app.js',
  './manifest.webmanifest',
  './ikon.svg',
  './qris.svg',
  './tema.css',
  './tema.js',
  './img/menu/kopi-susu-gula-aren.jpg',
  './img/menu/americano.jpg',
  './img/menu/cappuccino.jpg',
  './img/menu/matcha-latte.jpg',
  './img/menu/cokelat-panas.jpg',
  './img/menu/teh-lemon.jpg',
  './img/menu/nasi-goreng-kampung.jpg',
  './img/menu/mie-goreng.jpg',
  './img/menu/roti-bakar.jpg',
  './img/menu/kentang-goreng.jpg',
  './img/menu/pisang-goreng.jpg',
  './img/menu/produk-contoh.jpg'
];
var TW_CDN = 'https://cdn.tailwindcss.com';

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) {
    return c.addAll(BERKAS).then(function () {
      return c.add(new Request(TW_CDN, { mode: 'no-cors' })).catch(function () {});
    });
  }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(function (r) {
    return r || fetch(e.request).then(function (res) {
      var salin = res.clone();
      caches.open(CACHE).then(function (c) { c.put(e.request, salin); });
      return res;
    });
  }).catch(function () { return caches.match('./index.html'); }));
});
