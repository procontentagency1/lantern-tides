/* Not a test: how heavy is the game? node tests/speed.js [folder of another version ...]
   For every scene: pixels touched and drawing commands per frame (the same on every device), the time one frame takes here, its worst frames,
   and the processor time of the whole browser per second of play. Versions are measured one after the other in the same scenes.
   Flags: only=night  what=1 (which part paints how much)  size=720x290 */
'use strict';
const { chromium } = require('playwright'),
  path = require('path');
const args = process.argv.slice(2),
  flag = k => args.find(a => a.startsWith(k + '='))?.slice(k.length + 1),
  dirs = [...args.filter(a => !a.includes('=')), path.join(__dirname, '..')],
  sizes = (flag('size') || '720x290,360x670').split(',').map(s => s.split('x').map(Number));
const SCENES = {
  'deck, day': { h: 13, st: 'walk' },
  'deck, night': { h: 22, st: 'walk' },
  'walking, day': { h: 13, st: 'walk', go: 1 },
  'sailing, day': { h: 13, st: 'helm', x: 4200, v: 250 },
  'sailing, dusk': { h: 17.8, st: 'helm', x: 4200, v: 250 },
  'sailing, night': { h: 22, st: 'helm', x: 4200, v: 250 },
  'in a room, night': { h: 22, st: 'walk', room: 'kitchen' },
};
const SAVE = JSON.stringify({
  rooms: ['kitchen 0 0', 'ladder 5 0', 'library 6 0', 'bedroom 0 1', 'nook 5 1', 'greenhouse 6 1'].map(q => {
    const [t, c, s] = q.split(' ');
    return { t, c: +c, s: +s };
  }),
  ext: 0,
  x: 0,
  hour: 10,
  life: { v: 1, kitchen: 3, seen: { letter: 1, harvest: 1, water: 1 }, pip: { st: 3, fed: 1 } },
});
/* counts what every canvas is asked to do; laid over the drawing functions before the game starts */
const counter = () => {
  window.tally = { px: 0, n: 0, by: {}, on: false };
  const add = (c, w, h, what) => {
    if (!tally.on) return;
    const m = c.getTransform(),
      a = Math.min(Math.abs(w * m.a), c.canvas.width),
      b = Math.min(Math.abs(h * (m.d || 1)), c.canvas.height);
    tally.px += a * b;
    tally.n++;
    if (tally.part) {
      const k = tally.part;
      (tally.by[k] ??= [0, 0])[0] += a * b;
      tally.by[k][1]++;
    }
  };
  for (const P of [CanvasRenderingContext2D.prototype, OffscreenCanvasRenderingContext2D.prototype]) {
    const image = P.drawImage;
    P.drawImage = function (i, ...a) {
      if (tally.on)
        a.length === 2 ? add(this, i.width, i.height) : a.length === 4 ? add(this, a[2], a[3]) : add(this, a[6], a[7]);
      return image.call(this, i, ...a);
    };
    for (const k of ['fillRect']) {
      const f = P[k];
      P[k] = function (x, y, w, h) {
        add(this, w, h);
        return f.call(this, x, y, w, h);
      };
    }
    for (const k of ['fill', 'stroke']) {
      const f = P[k];
      P[k] = function (...a) {
        if (tally.on) tally.n++;
        return f.apply(this, a);
      };
    }
  }
};
const place = s => {
  Object.assign(ship, { x: s.x || 0, v: s.v || 0, thr: s.v ? 0.76 : 0 });
  hasMoved = true;
  player.room = null;
  player.on = 'ship';
  player.st = s.st;
  player.x = s.st === 'helm' ? helmX() - 20 : 640;
  landOn(DECK);
  if (s.room) {
    player.room = ship.rooms.find(r => r.t === s.room);
    player.room.a = 0;
    const q = DECOR.frame(player.room);
    player.x = q.x + q.w / 2;
  }
  world.hour = s.h;
  WILD.clear();
  moveCamera(0, true);
};
(async () => {
  for (const [w, h] of sizes) {
    console.log(`\n${w} x ${h}`);
    for (const [name, s] of Object.entries(SCENES)) {
      if (flag('only') && !name.includes(flag('only'))) continue;
      for (const dir of dirs) {
        const b = await chromium.launch({ args: ['--allow-file-access-from-files'] }),
          p = await (
            await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 2, hasTouch: true })
          ).newPage();
        await p.addInitScript(counter);
        await p.addInitScript(s => localStorage.setItem('rumah-perahu-1', s), SAVE);
        await p.goto('file://' + path.resolve(dir) + '/index.html');
        await p.waitForFunction(() => window.game && document.getElementById('load').classList.contains('off'));
        await p.waitForTimeout(300);
        await p.evaluate(place, s);
        /* 1. as it runs: the processor time of all of the browser, and the pictures it shows */
        const cdp = await b.newBrowserCDPSession(),
          cpu = async () =>
            (await cdp.send('SystemInfo.getProcessInfo')).processInfo.reduce(
              (n, q) => ((n[q.type === 'GPU' ? 1 : 0] += q.cpuTime), n),
              [0, 0],
            );
        if (flag('slow'))
          await (await p.context().newCDPSession(p)).send('Emulation.setCPUThrottlingRate', { rate: +flag('slow') });
        await p.waitForTimeout(700);
        const c0 = await cpu();
        const run = await p.evaluate(
          s =>
            new Promise(done => {
              const T = [];
              let last = performance.now(),
                t0 = last;
              const f = t => {
                const n = performance.now();
                T.push(n - last);
                last = n;
                world.hour = s.h;
                if (s.v) ((ship.v = s.v), ship.x > 9000 && (ship.x = 4200));
                if (s.go)
                  held[Math.floor((n - t0) / 900) % 2 ? 'left' : 'right'] = !(held[
                    Math.floor((n - t0) / 900) % 2 ? 'right' : 'left'
                  ] = false);
                n - t0 < 2500
                  ? requestAnimationFrame(f)
                  : done({
                      n: T.length,
                      s: (n - t0) / 1000,
                      worst: T.sort((a, b) => a - b)[Math.floor(T.length * 0.95)],
                    });
              };
              requestAnimationFrame(f);
            }),
          s,
        );
        const used = (await cpu()).map((n, i) => (((n - c0[i]) / run.n) * 1000).toFixed(1));
        /* 2. what is asked for: counted over 60 frames */
        const ask = await p.evaluate(
          ([s, what]) => {
            const R = window.requestAnimationFrame;
            window.requestAnimationFrame = () => 0;
            held.left = false;
            held.right = !!s.go;
            if (what) {
              const wrap = (o, k, n) => {
                const f = o[k];
                o[k] = function (...a) {
                  const was = tally.part;
                  tally.part = n;
                  const r = f.apply(this, a);
                  tally.part = was;
                  return r;
                };
              };
              for (const [n, o] of Object.entries({ AIR, TIDE, WILD, DAY, PIP, DECOR }))
                for (const k in o)
                  if (typeof o[k] === 'function' && /^(draw|show|cut|inside)/.test(k)) wrap(o, k, n + '.' + k);
              for (const k of ['drawShipBody', 'drawFlag', 'drawHero', 'cacheShip'])
                wrap(window, k, k);
              tally.part = 'draw.js';
            }
            let t = 1e7;
            tally.on = true;
            for (let i = 0; i < 60; i++) {
              world.hour = s.h;
              frame((t += 1000 / 60));
            }
            tally.on = false;
            return { px: tally.px / 60, n: tally.n / 60, by: tally.by, size: screenW * screenH };
          },
          [s, flag('what')],
        );
        console.log(
          name.padEnd(17),
          path.basename(path.resolve(dir)).padEnd(13).slice(0, 13),
          `${(ask.px / 1e6).toFixed(1)} Mpx = ${(ask.px / ask.size).toFixed(1)} screens`.padEnd(26),
          `${ask.n.toFixed(0)} commands`.padEnd(14),
          `page ${used[0]} + card ${used[1]} ms a frame`.padEnd(32),
          `${(run.n / run.s).toFixed(0)} fps, 95% under ${run.worst.toFixed(0)} ms`,
        );
        if (flag('what'))
          for (const [k, [px, n]] of Object.entries(ask.by)
            .sort((a, b) => b[1][0] - a[1][0])
            .slice(0, 12))
            console.log(
              '     ',
              k.padEnd(22),
              (px / 60 / ask.size).toFixed(2).padStart(6),
              'screens',
              (n / 60).toFixed(1).padStart(7),
              'commands',
            );
        await b.close();
      }
    }
  }
})();
