/* 시장말 계산기 PWA 서비스 워커 — 오프라인에서도 바로 열리게
   이 파일은 /market-calc/ 아래에서만 동작한다(scope: /market-calc/).
   같은 출처의 다른 앱 캐시는 건드리지 않는다. */
const CACHE_NAME = 'market-calc-easyshop-v1';
const SCOPE_PATH = new URL('./', self.location).pathname; /* '/market-calc/' */
const CORE = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icon-192.png',
  './icon-512.png',
  './icon.svg'
];

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await Promise.all(CORE.map(async (url) => {
      try {
        const res = await fetch(url, { cache: 'reload' });
        if (res && res.ok) await cache.put(url, res);
      } catch (e) { /* 한 파일이 실패해도 설치는 계속 */ }
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    /* 이 앱의 옛 캐시만 정리한다 (다른 앱 캐시 보존) */
    const keys = await caches.keys();
    await Promise.all(
      keys
        .filter((k) => k.startsWith('market-calc-') && k !== CACHE_NAME)
        .map((k) => caches.delete(k))
    );
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  /* 이 앱의 범위(/market-calc/) 밖 요청은 직접 다루지 않는다 */
  if (!url.pathname.startsWith(SCOPE_PATH)) return;

  /* 페이지 열기: 온라인이면 최신본을 받고, 오프라인이면 저장본을 보여 준다 */
  if (req.mode === 'navigate') {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);
      try {
        const res = await fetch(req);
        if (res && res.ok) cache.put('./index.html', res.clone());
        return res;
      } catch (e) {
        return (await cache.match('./index.html')) || (await cache.match('./')) || Response.error();
      }
    })());
    return;
  }

  /* 아이콘·매니페스트 등: 저장본 먼저, 없으면 인터넷에서 받아 저장 */
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(req, { ignoreSearch: true });
    if (cached) return cached;
    try {
      const res = await fetch(req);
      if (res && res.ok && res.type === 'basic') cache.put(req, res.clone());
      return res;
    } catch (e) {
      return cached || Response.error();
    }
  })());
});
