// Service worker Materna Data, version espaces-v3
const CACHE = 'materna-espaces-v4';
const FICHIERS = [
 "./",
 "./LISEZMOI.txt",
 "./assets/8-DME6K2cs.jpg",
 "./assets/a1-Ce8UVCnf.jpg",
 "./assets/a2-Dj6RBJSn.jpg",
 "./assets/a3-BI95O9kb.jpg",
 "./assets/a4-CgRk3_A1.jpg",
 "./assets/a5-LPz2ZR-g.jpg",
 "./assets/a6-Cp_S1-YT.jpg",
 "./assets/accueil-BiWppHR7.jpg",
 "./assets/arimo-latin-400-normal-Co0sZWPK.woff2",
 "./assets/arimo-latin-400-normal-DGoGlN1d.woff",
 "./assets/arimo-latin-500-normal-CKUpTP4Q.woff",
 "./assets/arimo-latin-500-normal-_ypXPwCe.woff2",
 "./assets/arimo-latin-600-normal-CFtJsggd.woff",
 "./assets/arimo-latin-600-normal-Du-JiaR-.woff2",
 "./assets/arimo-latin-700-normal-5N4SOCHd.woff2",
 "./assets/arimo-latin-700-normal-B2tI4yrD.woff",
 "./assets/index-espaces-v3.js",
 "./assets/index-TZ2bky6m.css",
 "./assets/ubuntu-latin-400-italic-CcPVPnSL.woff2",
 "./assets/ubuntu-latin-400-italic-Dj_iBw3k.woff",
 "./assets/ubuntu-latin-400-normal-5Llmrjj6.woff2",
 "./assets/ubuntu-latin-400-normal-CB0YmOUt.woff",
 "./assets/ubuntu-latin-500-normal-DagxDTQR.woff2",
 "./assets/ubuntu-latin-500-normal-DgAzYdrC.woff",
 "./assets/ubuntu-latin-700-normal-BOBUN3KY.woff2",
 "./assets/ubuntu-latin-700-normal-CNhgAdGR.woff",
 "./icones/apple-touch-icon.png",
 "./icones/favicon-32.png",
 "./icones/icone-192.png",
 "./icones/icone-512.png",
 "./icones/icone-maskable-512.png",
 "./index.html",
 "./manifest.webmanifest"
];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FICHIERS)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then((r) => r || fetch(e.request).catch(() => caches.match('./index.html'))));
});
