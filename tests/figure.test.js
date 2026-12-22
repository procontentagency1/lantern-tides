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
    /* folded arms and held things: the elbow bends inside the sleeve, and nobody lets go while walking or waving */
    const arms = await t.eval(() => {
      const c = document.createElement('canvas').getContext('2d'),
        still = { x: 0, v: 0, thr: 0 },
        out = [];
      const run = (F, n, p, env) => {
        for (let i = 0; i < n; i++) F.update(1 / 60, p, still, env);
        F.draw(c);
      };
      for (const dir of [1, -1]) {
        const F = makeFigure(HERO_ART),
          p = { st: 'walk', x: 0, y: 0, vx: 0, vy: 0, dir, ground: true },
          env = { calm: true, want: 0, hold: true };
        F.setArt(Object.assign(document.createElement('canvas'), { width: 1100, height: 700 }));
        run(F, 60, p, env);
        F.act('fold', () => {});
        run(F, 120, p, env);
        const E = F.s.elbows,
          H = F.s.hands;
        out.push({
          what: 'folded ' + dir,
          ok:
            E &&
            Math.abs(E[0][0] - E[1][0]) > 10 &&
            E.every((e, i) => Math.abs(e[1] - H[i][1]) < 5) &&
            (H[0][0] - H[1][0]) * (E[0][0] - E[1][0]) < 0,
        });
        F.cancel();
        run(F, 60, p, env);
        F.act('stir', () => {});
        run(F, 60, p, env);
        const free = dir > 0 ? 1 : 0; // the hand without the spoon
        out.push({
          what: `stirring ${dir}: the free elbow stays clear of the back (${F.s.elbows[free][0].toFixed(1)})`,
          ok: F.s.elbows[free][0] * -dir > 10,
        });
      }
      {
        /* the yawn: a hand before the mouth, eyes shut. On his knees for what lies on the ground, only a little for a planter */
        const F = makeFigure(HERO_ART),
          p = { st: 'walk', x: 0, y: 0, vx: 0, vy: 0, dir: 1, ground: true },
          env = { calm: true, want: 0, hold: true };
        F.setArt(Object.assign(document.createElement('canvas'), { width: 1100, height: 700 }));
        run(F, 60, p, env);
        F.act('yawn', () => {});
        run(F, 55, p, env);
        const h = F.s.hands[0];
        out.push({
          what: `yawning: a hand before the mouth (${h.map(v => v.toFixed(0))}), eyes shut (${F.s.blink.toFixed(2)})`,
          ok: Math.abs(h[0]) < 14 && h[1] > 68 && F.s.blink > 0.4,
        });
        F.cancel();
        run(F, 60, p, env);
        const hips = [48, 16].map(u => {
          F.act(
            'pluck',
            () => {},
            () => ({ x: 20, u }),
          );
          run(F, 21, p, env);
          const v = F.pose.hu;
          F.cancel();
          run(F, 60, p, env);
          return v;
        });
        out.push({
          what: `stooping as deep as the thing lies (${hips.map(v => v.toFixed(0))})`,
          ok: hips[0] > 38 && hips[1] < 32,
        });
      }
      for (const n of Object.keys(FOLK_ART).filter(n => FOLK_ART[n].look.wear.hold)) {
        const F = PEOPLE.make(n),
          p = { st: 'walk', on: 'land', x: 0, y: 0, vx: 0, vy: 0, dir: 1, ground: true },
          env = { calm: true, want: 0, hold: true };
        run(F, 60, p, env);
        const own = [F.pose.h0f, F.pose.h0l],
          near = () => Math.hypot(F.pose.h0f - own[0], F.pose.h0l - own[1]) < 2 && F.pose.c0 > 0.9;
        let kept = near();
        F.act('wave', () => {});
        run(F, 40, p, env);
        kept = kept && near();
        F.cancel();
        p.vx = 90;
        env.want = 1;
        for (let i = 0; i < 12; i++) (run(F, 5, p, env), (kept = kept && (i < 4 || near())));
        out.push({ what: n + ' keeps the ' + FOLK_ART[n].look.wear.hold, ok: kept });
      }
      return out;
    });
    ok(arms.length === 12, 'both sides and six people who hold something');
    for (const q of arms) ok(q.ok, q.what);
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
