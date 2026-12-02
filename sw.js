// 版本只用于更新预缓存与清理旧缓存；资源请求采用网络优先，在线时能立即拿到新文件。
const CACHE_NAME = 'lizzstar-v1.10.0';
const PRECACHE = [
  './',
  './index.html',
  './styles.css',
  './data.js',
  './app.js',
  './data/constellations-1.js',
  './data/constellations-2.js',
  './data/constellations-3.js',
  './data/constellations-4.js',
  './data/constellation-diagrams.js',
  './data/constellation-diagrams-extra.js',
  './data/constellation-diagrams-remaining.js',
  './data/stars-1.js',
  './data/stars-2.js',
  './data/stars-3.js',
  './data/lessons.js',
  './data/lessons-advanced.js',
  './data/glossary.js',
  './data/library-1.js',
  './data/library-2.js',
  './data/foundation.js',
  './data/learning-map.js',
  './data/topics.js',
  './data/mnemonics.js',
  './data/photography.js',
  './data/photography-extra.js',
  './data/photography-pro.js',
  './data/astronomy-expansion.js',
  './js/schema.js',
  './js/store.js',
  './js/core.js',
  './js/astro.js',
  './vendor/astronomy-engine.js',
  './vendor/LICENSE-astronomy-engine.txt',
  './js/ephemeris.js',
  './js/photo-planner.js',
  './js/photo-workflow.js',
  './js/almanac.js',
  './js/recognition-lab.js',
  './js/field-tools.js',
  './js/observing-kit.js',
  './js/field-courses.js',
  './js/labs.js',
  './js/games.js',
  './js/cosmos.js',
  './js/ancient-observatory.js',
  './js/postprocess-demo.js',
  './js/orion-atlas.js',
  './js/sky-tools.js',
  './js/canvas-utils.js',
  './js/celestial-guide.js',
  './js/sky-map.js',
  './js/a11y.js',
  './manifest.webmanifest',
  './assets/icon.svg',
  './assets/icon-192.png',
  './assets/icon-512.png',
  './sw.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const cacheNames = await caches.keys();
    await Promise.all(
      cacheNames
        .filter((name) => name.startsWith('lizzstar-') && name !== CACHE_NAME)
        .map((name) => caches.delete(name))
    );
    await self.clients.claim();
  })());
});

function isSameOrigin(urlString) {
  return new URL(urlString).origin === self.location.origin;
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET' || !isSameOrigin(request.url)) return;

  if (request.mode === 'navigate') {
    event.respondWith((async () => {
      try {
        const response = await fetch(request);
        if (response.ok && isSameOrigin(response.url)) {
          event.waitUntil(
            caches.open(CACHE_NAME)
              .then((cache) => cache.put(request, response.clone()))
              .catch(() => {})
          );
        }
        return response;
      } catch {
        const cached = await caches.match(request);
        if (cached) return cached;
        const fallback = await caches.match(
          new URL('./index.html', self.location.href).href
        );
        return fallback || Response.error();
      }
    })());
    return;
  }

  event.respondWith((async () => {
    try {
      const response = await fetch(request);
      if (response.ok && isSameOrigin(response.url)) {
        event.waitUntil(
          caches.open(CACHE_NAME)
            .then((cache) => cache.put(request, response.clone()))
            .catch(() => {})
        );
      }
      return response;
    } catch {
      const cached = await caches.match(request);
      return cached || Response.error();
    }
  })());
});
