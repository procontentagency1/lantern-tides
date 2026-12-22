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
    ok(r.ms < 4, `seen from behind he is drawn in ${r.ms.toFixed(2)} ms`);
  },
  { device: 'phone' },
);
