/* The hero's moves: every one can be drawn from both sides, and the small habits come only while standing still. */
'use strict';
const { test } = require('./helpers');
test(
  'figure',
  async t => {
    const { ok } = t;
    const r = await t.eval(() => {
      const c = document.createElement('canvas').getContext('2d'),
        p = { st: 'walk', x: 0, y: 0, vx: 0, vy: 0, dir: 1, ground: true },
        ship = { x: 0, v: 0, thr: 0 },
        env = { calm: false, want: 0, land() {}, step() {}, skid() {} },
        F = makeFigure(HERO_ART),
        step = n => {
          for (let i = 0; i < n; i++) F.update(1 / 60, p, ship, env);
        },
        bad = [],
        seen = new Set();
      F.setArt(document.createElement('canvas'));
      F.setArt(Object.assign(document.createElement('canvas'), { width: 1100, height: 700 }));
      let ms = 0;
      for (const dir of [1, -1])
        for (const n in F.ACTS) {
          p.dir = dir;
          F.act(n, () => {});
          for (let i = 0; i < 6; i++) {
            step(4);
            F.draw(c);
            for (const k in F.pose) if (!Number.isFinite(F.pose[k])) bad.push(n + '.' + k);
          }
          F.cancel();
        }
      F.act('door', () => {});
      step(20);
      const t0 = performance.now();
      for (let i = 0; i < 200; i++) F.draw(c);
      ms = (performance.now() - t0) / 200;
      F.cancel();
      let first = 0;
      for (let i = 0; i < 60 * 90; i++) {
        step(1);
        if (F.s.fidget) {
          first = first || i / 60;
          seen.add(F.s.habit);
        }
      }
      while (!F.s.fidget) step(1);
      Object.assign(p, { vx: 90 });
      env.want = 1;
      step(2);
      return { bad, ms, first, seen: [...seen], stopped: !F.s.fidget };
    });
    ok(!r.bad.length, 'every pose is made of numbers ' + r.bad.slice(0, 5));
    ok(r.first > 4, 'no habit in the first seconds: ' + r.first.toFixed(1));
    ok(r.seen.length >= 3, 'several habits in a minute and a half: ' + r.seen);
    ok(r.stopped, 'a habit ends as soon as he walks');
    /* from behind, his neck once had the colour of the shade under the chin beside a cheek in full light */
    const chin = await t.eval(() => {
      const c = Object.assign(document.createElement('canvas'), { width: 400, height: 640 }).getContext('2d', {
          willReadFrequently: true,
        }),
        F = makeFigure(HERO_ART),
        p = { st: 'walk', on: 'land', x: 0, y: 0, vx: 0, vy: 0, dir: 1, ground: true, jumps: 0 },
        count = act => {
          for (let i = 0; i < 60; i++) F.update(1 / 60, p, { v: 0, thr: 0 }, { calm: false, want: false, hold: true });
          if (act) F.act(act, () => {}, () => ({ x: 12, u: 50 })); // prettier-ignore
          for (let i = 0; i < 24; i++) F.update(1 / 60, p, { v: 0, thr: 0 }, { calm: false, want: false, hold: true });
          c.setTransform(1, 0, 0, 1, 0, 0);
          c.clearRect(0, 0, 400, 640);
          c.setTransform(5, 0, 0, 5, 200, 610);
          F.draw(c);
          const d = c.getImageData(0, 0, 400, 640).data;
          let n = 0;
          for (let i = 0; i < d.length; i += 4) if (Math.hypot(d[i] - 219, d[i + 1] - 140, d[i + 2] - 87) < 5) n++;
          return n;
        };
      F.setArt(images.hero);
      return [count(null), count('reach')];
    });
    ok(chin[0] > 60 && chin[1] < 30, `the shade under the chin is seen from the front only (${chin})`);
    ok(r.ms < 4, `seen from behind he is drawn in ${r.ms.toFixed(2)} ms`);
  },
  { device: 'phone' },
);
