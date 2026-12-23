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
/* one file from the site, kept in place of what was here. false: it could not be had */
async function renew(c, p) {
  const r = await fetch(key(p) + '?' + FILES[p], { cache: 'reload' }).catch(() => null);
  if (!r?.ok) return false;
  await c.put(key(p), r.clone());
  return r;
}
/* the player asks whether everything is here: every file is read and its fingerprint compared, and what is missing or broken is fetched again */
async function check(port) {
  const c = await caches.open(NAME),
    left = Object.keys(FILES),
    all = left.length;
  let mended = 0,
    bad = 0;
  const whole = async p => {
    const r = await c.match(key(p));
    if (!r) return false;
    const d = new Uint8Array(await crypto.subtle.digest('SHA-1', await r.arrayBuffer()));
    return [...d].map(v => v.toString(16).padStart(2, '0')).join('').startsWith(FILES[p]); // prettier-ignore
  };
  const hand = async () => {
    while (left.length) {
      const p = left.shift();
      if (!(await whole(p).catch(() => false))) (await renew(c, p)) && (await whole(p)) ? mended++ : bad++;
      port.postMessage({ all, left: left.length });
    }
  };
  await Promise.all([hand(), hand(), hand(), hand()]);
  port.postMessage({ all, mended, bad, done: true });
}
self.addEventListener('message', e => {
  if (e.data === 'now') skipWaiting();
  if (e.data === 'check') e.waitUntil(check(e.ports[0]));
});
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
  /* the page could not read a picture: past our copy. And what the browser threw away comes back by itself */
  const again = u.searchParams.has('again');
  e.respondWith(
    caches
      .open(NAME)
      .then(
        async c =>
          (!again && (await c.match(key(p)))) || (await renew(c, p)) || (await c.match(key(p))) || fetch(e.request),
      ),
  );
});
