/* Keeps the whole game on the device. site/build.js fills in FILES: { path: fingerprint }.
   One version is always whole: its scripts and pictures belong together. A new one is fetched beside it, only the files that changed, and waits
   until the page asks for it or every page of the game is closed. Saves are not here; they live in localStorage. */
'use strict';
const FILES = {};
const NAME = 'lantern-tides ' + VERSION,
  FONTS = 'lantern-tides fonts';
const key = p => new URL(p, registration.scope).href;

self.addEventListener('install', e =>
  e.waitUntil(
    (async () => {
      const now = await caches.open(NAME),
        old = [];
      for (const n of await caches.keys())
        if (n !== NAME && n !== FONTS) {
          const c = await caches.open(n),
            r = await c.match(key('files.json'));
          if (r) old.push([c, await r.json()]);
        }
      const left = Object.entries(FILES);
      const hand = async () => {
        while (left.length) {
          const [p, print] = left.shift();
          if (await now.match(key(p))) continue;
          let r;
          for (const [c, F] of old) if (F[p] === print && (r = await c.match(key(p)))) break;
          r ||= await fetch(key(p) + '?' + print, { cache: 'no-cache' });
          if (!r.ok) throw new Error(p);
          await now.put(key(p), r);
        }
      };
      await Promise.all([hand(), hand(), hand(), hand()]);
      await now.put(key('files.json'), new Response(JSON.stringify(FILES)));
    })(),
  ),
);
self.addEventListener('activate', e =>
  e.waitUntil(
    (async () => {
      for (const n of await caches.keys())
        if (n.startsWith('lantern-tides ') && n !== NAME && n !== FONTS) await caches.delete(n);
    })(),
  ),
);
self.addEventListener('message', e => e.data === 'now' && skipWaiting());
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  if (/^fonts\.(googleapis|gstatic)\.com$/.test(u.host))
    return e.respondWith(
      (async () => {
        const c = await caches.open(FONTS),
          had = await c.match(e.request);
        if (had) return had;
        const r = await fetch(e.request);
        if (r.ok || r.type === 'opaque') c.put(e.request, r.clone());
        return r;
      })(),
    );
  if (!u.href.startsWith(registration.scope)) return;
  const p = u.href.slice(registration.scope.length).split(/[?#]/)[0] || 'index.html';
  if (!(p in FILES)) return;
  e.respondWith(caches.open(NAME).then(async c => (await c.match(key(p))) || fetch(e.request)));
});
