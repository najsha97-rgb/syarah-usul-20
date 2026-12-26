const CACHE_NAME = 'usul20-dwibuku-v31-fix-starturl-fulllock1';
const ASSETS = [
  './',
  './kitab-lock.js',
  './manifest.json?v=2',
  './css/style.css?v=u20_v28_fokus1',
  './js/app.js?v=u20_v28_fokus1',
  './js/music-box.js?v=1',
  './data/usul20_data.js?v=b1_sum2',
  './data/usul20_extras.js?v=u20_fasa2_ui',
  './data/usul20_quiz.js',
  './data/fahm_data.js?v=u20_tasykil_v22',
  './data/fahm_extras.js?v=u20_fasa2_toc66',
  './data/fahm_quiz.js?v=u20_fasa2_toc66',
  './icons/favicon.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './images/cover-book.png',
  './images/hero-dark.jpg',
  './images/hero-dark.webp',
  './images/hero-light.jpg',
  './images/hero-light.webp',
  './images/bab-masjid.jpg',
  './images/bab-masjid.webp',
  './images/section-portal-masjid.jpg',
  './images/section-portal-masjid.webp',
  './images/bukhari-masjid.jpg',
  './images/bukhari-masjid.webp',
  './images/qr-infaq-duitnow.jpg',
  './images/infografik-01.svg',
  './images/infografik-02.svg',
  './images/infografik-03.svg',
  './images/infografik-04.svg',
  './Gagasan_Ummah_Fadhilah_Kuasa_Nasional_dan_PBI.pdf'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).catch(() => null)
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.headers.has('range') || /\.mp3(\?|$)/i.test(event.request.url)) return;
  if (event.request.method !== 'GET') return;
  const reqUrl = new URL(event.request.url);
  if (reqUrl.origin !== self.location.origin) return;
  if (reqUrl.pathname.startsWith('/api/')) return;

  // Elak ralat ERR_FAILED akibat redirect 308 Cloudflare Pages (/index.html -> /)
  if (event.request.mode === 'navigate') {
    event.respondWith(
      (async () => {
        const cleanResponse = (resp) => {
          if (!resp) return resp;
          if (!resp.redirected) return resp;
          return new Response(resp.body, {
            status: resp.status,
            statusText: resp.statusText,
            headers: resp.headers
          });
        };
        try {
          const targetUrl = reqUrl.pathname.endsWith('/index.html') ? './' : event.request;
          const netResp = await fetch(targetUrl);
          const safeResp = cleanResponse(netResp);
          if (safeResp && safeResp.ok) {
            const cache = await caches.open(CACHE_NAME);
            cache.put('./', safeResp.clone());
          }
          return safeResp;
        } catch {
          const cachedRoot = await caches.match('./');
          if (cachedRoot) return cleanResponse(cachedRoot);
          const cachedReq = await caches.match(event.request);
          return cleanResponse(cachedReq) || Response.error();
        }
      })()
    );
    return;
  }

  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).then((resp) => {
        if (resp && resp.status === 200 && resp.type === 'basic' && !resp.redirected) {
          const clone = resp.clone();
          caches.open(CACHE_NAME).then((c) => c.put(event.request, clone));
        }
        return resp;
      });
    })
  );
});
