// Service Worker cho app VLCM: lưu sẵn vỏ app (trang chính, dữ liệu đề,
// tài liệu PDF, icon) để mở nhanh và dùng được khi mạng chập chờn.
// Chỉ cache file của chính web mình; Firebase, CDN... để mạng xử lý.
const CACHE_NAME = 'vlcm-v427';
const APP_SHELL = [
    'index.html',
    'gioi-thieu.html',
    'phong-thuc-chien.html',
    'thpt.html',
    'hsa.html',
    'tsa.html',
    'dieu-khoan.html',
    'chinh-sach.html',
    'css/vlcm.css',
    'css/vlcm-plus.css',
    'css/graph-plotter.css',
    'css/lab-toolbox.css',
    'css/campfire.css',
    'css/weakness-daily.css',
    'css/khao-thi.css',
    'css/analytics.css',
    'css/timetable.css',
    'css/quiz.css',
    'css/exam-bento.css',
    'data/exams-meta.js',
    'js/exam-data-loader.js',
    'js/vlcm-security.js',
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
    'js/mixed-combo.js',
    'js/wallet.js',
    'js/guard.js',
    'js/vlcm-plus.js',
    'js/graph-plotter.js',
    'js/lab-toolbox.js',
    'js/lab-catalog.js',
    'js/campfire.js',
    'js/weakness-daily.js',
    'js/khao-thi.js',
    'js/analytics.js',
    'js/timetable.js',
    'js/quiz.js',
    'manifest.json',
    'icon-192.png',
    'icon-512.png',
    'icon-maskable-512.png',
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
    // Điều hướng sang trang mới (VD: gioi-thieu) ưu tiên lấy bản mới từ
    // mạng, chỉ dùng cache khi mất mạng — tránh trình duyệt kẹt cache cũ
    // rồi báo ERR_FAILED với trang chưa từng mở.
    if (event.request.mode === 'navigate') {
        event.respondWith(
            fetch(event.request).then((res) => {
                if (res && res.ok) {
                    const copy = res.clone();
                    caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
                }
                return res;
            }).catch(() => caches.match(event.request)
                .then((cached) => cached || caches.match('index.html')))
        );
        return;
    }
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

// Bấm thông báo nhắc lịch: mở lại VLCM và nhảy vào Thời khóa biểu.
self.addEventListener('notificationclick', (event) => {
    event.notification.close();
    const target = (event.notification.data && event.notification.data.url) || './?view=timetable';
    event.waitUntil(
        self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clients) => {
            for (const client of clients) {
                if ('focus' in client) {
                    client.postMessage({ type: 'vlcm-open-timetable' });
                    return client.focus();
                }
            }
            return self.clients.openWindow(target);
        })
    );
});
