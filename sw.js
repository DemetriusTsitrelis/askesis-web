// Askesis study-mode service worker. scripts/build-web.mjs replaces the two
// placeholders below with the build id and the list of files to precache.
const BUILD_ID = "0c92a56137be46a1";
const PRECACHE = ["./","./assets/icons-BjRzzYzT.js","./assets/index-8WFoFPus.js","./assets/index-Bl6T2zHX.css","./assets/react-vendor-BntQk2Yz.js","./assets/rolldown-runtime-Dl_DZoUm.js","./assets/xterm-CU3yXxL8.js","./assets/xterm-kHJ-D0s7.css","./catalog/registry.json","./catalog/tracks/ace.json","./catalog/tracks/aip-c01.json","./catalog/tracks/az-104.json","./catalog/tracks/ccar-f.json","./catalog/tracks/ccar-p.json","./catalog/tracks/cks.json","./catalog/tracks/gitlab-cicd.json","./catalog/tracks/helm-k8s.json","./catalog/tracks/ica.json","./catalog/tracks/lcae.json","./catalog/tracks/sap-c03.json","./catalog/tracks/scs-c03.json","./catalog/tracks/secai-plus.json","./catalog/tracks/security-plus.json","./catalog/tracks/terraform-004.json","./fonts/JetBrainsMono-OFL.txt","./fonts/JetBrainsMono-Regular.woff2","./icon-192.png","./icon-512.png","./icon.svg","./index.html","./manifest.webmanifest"];
const CACHE = `askesis-web-${BUILD_ID}`;

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll(PRECACHE.map((p) => new Request(p, { cache: 'reload' }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys.filter((k) => k.startsWith('askesis-web-') && k !== CACHE).map((k) => caches.delete(k))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  event.respondWith(
    caches.open(CACHE).then(async (cache) => {
      const cached = await cache.match(req, { ignoreSearch: req.mode === 'navigate' });
      if (cached) return cached;
      if (req.mode === 'navigate') {
        const shell = await cache.match('./index.html');
        if (shell) return shell;
      }
      return fetch(req);
    })
  );
});
