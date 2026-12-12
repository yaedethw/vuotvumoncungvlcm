// Service Worker cho app VLCM: lưu sẵn vỏ app (trang chính, dữ liệu đề,
// tài liệu PDF, icon) để mở nhanh và dùng được khi mạng chập chờn.
// Chỉ cache file của chính web mình; Firebase, CDN... để mạng xử lý.
const CACHE_NAME = 'vlcm-v48';
const APP_SHELL = [
    'index.html',
    'css/vlcm.css',
    'data/exams-meta.js',
    'data/exams-questions.js',
    'data/courses.js',
    'data/library.js',
    'js/core.js',
    'js/auth.js',
    'js/courses.js',
    'js/home-community.js',
    'js/settings-library.js',
    'js/exam.js',
    'js/history.js',
    'js/realtime.js',
    'js/gemini-countdown.js',
    'js/guard.js',
    'manifest.json',
    'icon-192.png',
    'icon-512.png',
    'icon-maskable-512.png',
    'de-tsa-tong-hop-40-cau.pdf',
    'de-tsa-tong-hop-40-cau-402.pdf',
    'de-tsa-tu-duy-toan-hoc-40-cau.pdf',
    'bai-kiem-tra-toan-12-ham-so.pdf',
    'bai-thi-hoa-12-chuong-5.pdf'
];

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then((cache) => cache.addAll(APP_SHELL))
            .then(() => self.skipWaiting())
    );
});

self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys()
            .then((keys) => Promise.all(
                keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))
            ))
            .then(() => self.clients.claim())
    );
});

self.addEventListener('fetch', (event) => {
    if (event.request.method !== 'GET') return;
    const url = new URL(event.request.url);
    if (url.origin !== self.location.origin) return; // Firebase/CDN: để mạng xử lý
    event.respondWith(
        caches.match(event.request).then((cached) => {
            const network = fetch(event.request).then((res) => {
                if (res && res.ok) {
                    const copy = res.clone();
                    caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
                }
                return res;
            }).catch(() => cached);
            return cached || network;
        })
    );
});
