/* Partners' Calendar — service worker: keeps the app on this device so it opens offline.
   When you change any app file, bump VERSION so phones and computers pick up the update. */
const VERSION = 'pc-v2';
const FB_V = '10.12.2';
const SHELL = ['./', './index.html', './manifest.webmanifest', './firebase-config.js',
  './icons/icon-192.png', './icons/icon-512.png', './icons/maskable-512.png'];
const LIBS = ['firebase-app.js', 'firebase-auth.js', 'firebase-firestore.js']
  .map(f => `https://www.gstatic.com/firebasejs/${FB_V}/${f}`);
const RUNTIME_HOSTS = ['www.gstatic.com', 'fonts.googleapis.com', 'fonts.gstatic.com'];

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(VERSION);
    await c.addAll(SHELL);
    await Promise.all(LIBS.map(async u => {
      try { const r = await fetch(u, { mode: 'cors' }); if (r.ok) await c.put(u, r); } catch (x) {}
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k !== VERSION) await caches.delete(k);
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin === self.location.origin) {
    if (req.mode === 'navigate') return e.respondWith(networkFirst(req));
    return e.respondWith(staleWhileRevalidate(e, req));
  }
  const fbLib = url.hostname === 'www.gstatic.com' && url.pathname.startsWith('/firebasejs/');
  if (fbLib || (RUNTIME_HOSTS.includes(url.hostname) && url.hostname !== 'www.gstatic.com')) {
    return e.respondWith(cacheFirst(req));
  }
  /* Everything else (Firestore sync, Google sign-in) goes straight to the network. */
});

async function networkFirst(req) {
  const c = await caches.open(VERSION);
  try {
    const ctl = new AbortController();
    const t = setTimeout(() => ctl.abort(), 4000);
    const r = await fetch(req.url, { signal: ctl.signal, credentials: 'same-origin' });
    clearTimeout(t);
    if (r.ok) await c.put('./index.html', r.clone());
    return r;
  } catch (x) {
    return (await c.match('./index.html')) || (await c.match('./')) || Response.error();
  }
}
async function staleWhileRevalidate(e, req) {
  const c = await caches.open(VERSION);
  const hit = await c.match(req, { ignoreSearch: true });
  const net = fetch(req).then(r => { if (r.ok) c.put(req, r.clone()); return r; }).catch(() => null);
  e.waitUntil(net);
  return hit || (await net) || Response.error();
}
async function cacheFirst(req) {
  const c = await caches.open(VERSION);
  const hit = await c.match(req);
  if (hit) return hit;
  try { const r = await fetch(req); if (r.ok || r.type === 'opaque') c.put(req, r.clone()); return r; }
  catch (x) { return Response.error(); }
}
