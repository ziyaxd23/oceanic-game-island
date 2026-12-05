const CACHE_NAME = 'ocean-games-v2';
const urlsToCache = [
    './',
    'index.html',
    'manifest.json'
];

// 安装阶段：强制跳过等待
self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => cache.addAll(urlsToCache))
            .then(() => self.skipWaiting()) // 强制进入激活状态
    );
});

// 激活阶段：立即接管所有客户端
self.addEventListener('activate', event => {
    event.waitUntil(self.clients.claim()); 
});

self.addEventListener('fetch', event => {
    event.respondWith(
        caches.match(event.request)
            .then(response => response || fetch(event.request))
    );
});