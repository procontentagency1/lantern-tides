/* The brush of the graphics card (js/glass.js) paints like a canvas: the hero in every move, from both sides, walking, running, climbing, and turning,
   painted by both and compared. And the counters of the card: nothing is uploaded, and little is asked, while nothing new appears.
   SHEET=1 node tests/glass.test.js phone   also writes the moments that differ most to tests/out/glass.png: canvas, card, difference */
'use strict';
const { test, OUT } = require('./helpers');
const path = require('path');
test(
  'glass',
  async t => {
    const { ok, page } = t;
    ok((await t.eval(() => HOW)) === 'glass', 'the card paints');
    await page.waitForTimeout(500);
    const r = await t.eval(async () => {
      window.requestAnimationFrame = () => 0; // the game stands still from here on
      await new Promise(r => setTimeout(r, 100));
      const W = 220,
        H = 240,
        Z = 1.6,
        F = HERO,
        p = { st: 'walk', x: 0, y: 0, vx: 0, vy: 0, dir: 1, ground: true },
        ship = { x: 0, v: 0, thr: 0 },
        env = { calm: false, want: 0, land() {}, step() {}, skid() {} },
        step = n => {
          for (let i = 0; i < n; i++) F.update(1 / 60, p, ship, env);
        },
        mk = () =>
          Object.assign(document.createElement('canvas'), { width: W, height: H }).getContext('2d', {
            willReadFrequently: true,
          }),
        a = mk(),
        b = mk(),
        all = [];
      F.cancel();
      const look = name => {
        a.setTransform(1, 0, 0, 1, 0, 0);
        a.fillStyle = '#c9b48c';
        a.fillRect(0, 0, W, H);
        const at = c => (c.translate(W / 2, H - 40), c.scale(Z, Z), F.draw(c));
        at(a);
        GLASS.paint(W, H, c => {
          const im = GLASS.figure('try', W, H, at);
          c.fillStyle = '#c9b48c';
          c.fillRect(-9, -9, W + 18, H + 18);
          c.drawImage(im, 0, 0, W, H);
        });
        b.drawImage(GLASS.el, 0, 0);
        const A = a.getImageData(0, 0, W, H).data,
          B = b.getImageData(0, 0, W, H).data;
        /* edges may differ by a shade; a wrong shape is off by much, over several dots together */
        let far = 0;
        const off = (x, y) => {
          const i = (y * W + x) * 4;
          return Math.max(Math.abs(A[i] - B[i]), Math.abs(A[i + 1] - B[i + 1]), Math.abs(A[i + 2] - B[i + 2])) > 60;
        };
        for (let y = 0; y < H - 1; y++)
          for (let x = 0; x < W - 1; x++) if (off(x, y) && off(x + 1, y) && off(x, y + 1) && off(x + 1, y + 1)) far++;
        all.push({ name, far, a: a.canvas.toDataURL(), b: b.canvas.toDataURL() });
      };
      for (const dir of [1, -1])
        for (const n in F.ACTS) {
          p.dir = dir;
          step(30);
          F.act(n, () => {});
          const T = Math.min(F.ACTS[n].d || 1, 3);
          for (let i = 0; i < 6; i++) {
            step(Math.max(1, Math.round((T * 60) / 7)));
            look(`${n} ${dir} ${i}`);
          }
          F.cancel();
          step(20);
        }
      for (const [name, v] of [
        ['walk', 95],
        ['run', 210],
      ])
        for (const dir of [1, -1]) {
          Object.assign(p, { vx: v * dir, dir, jog: v > 100 });
          env.want = dir;
          env.jog = v > 100;
          step(30);
          for (let i = 0; i < 6; i++) (step(5), look(`${name} ${dir} ${i}`));
        }
      Object.assign(p, { vx: 0, jog: false });
      env.want = env.jog = 0;
      step(60);
      p.st = 'climb';
      p.vy = -80;
      for (let i = 0; i < 8; i++) {
        for (let j = 0; j < 6; j++) ((p.y -= 1.3), step(1));
        look('climb ' + i);
      }
      p.y = 0;
      Object.assign(p, { st: 'walk', ground: false, vy: -200 });
      for (let i = 0; i < 4; i++) (step(5), look('jump ' + i));
      return all.sort((x, y) => y.far - x.far).map((q, i) => (i < 12 ? q : { ...q, a: 0, b: 0 }));
    });
    console.log(
      '  ' +
        r.length +
        ' moments; most different: ' +
        r
          .slice(0, 8)
          .map(q => `${q.name} (${q.far})`)
          .join(', '),
    );
    ok(r[0].far <= 12, `the hero looks the same painted either way: ${r[0].name}, ${r[0].far} dots`);
    /* a strong device may show it: with a card nothing has a pace of its own, and nothing is handed over while playing */
    const pace = await page.evaluate(() => {
      const L = {};
      $('modal').hidden = true;
      hasMoved = true;
      for (const [name, go] of Object.entries({
        deck: () => Object.assign(player, { x: 640, vx: 120, room: null }),
        sea: () => Object.assign(ship, { x: 4200, v: 250 }),
      })) {
        go();
        landOn(DECK);
        moveCamera(0, true);
        for (let i = 0; i < 5; i++) ((time += 0.016), draw());
        const n = {},
          were = STAGE.sheets.map(q => q.paint);
        STAGE.sheets.forEach((q, i) => (q.paint = (...a) => ((n[q.name] = (n[q.name] || 0) + 1), were[i](...a))));
        GLASS_COUNT.uploads = 0;
        for (let i = 0; i < 10; i++) ((time += 0.016), (ship.x += name === 'sea' ? 4 : 0), draw());
        STAGE.sheets.forEach((q, i) => (q.paint = were[i]));
        L[name] = { n, uploads: GLASS_COUNT.uploads };
      }
      Object.assign(ship, { x: 0, v: 0 });
      moveCamera(0, true);
      return L;
    });
    for (const [name, of] of Object.entries({
      deck: ['sea', 'boatmirror', 'ripples', 'foam', 'hero-deck'],
      sea: ['sea', 'boatmirror', 'ripples', 'hero-deck'],
    })) {
      const slow = of.filter(k => !(pace[name].n[k] >= 10));
      ok(!slow.length, `${name}: water, mirror, and hero move in every picture ${slow}`);
      ok(pace[name].uploads <= 1, `${name}: nothing is handed to the card while playing (${pace[name].uploads})`);
    }
    ok(await page.isVisible('#meter'), 'the speed meter stands on the screen');
    await page.evaluate(() => (setSetting('meter', 0), showPace()));
    ok(!(await page.isVisible('#meter')), 'and can be turned off');
    /* a phone may take the card away */
    const back = await page.evaluate(async () => {
      const gl = GLASS.el.getContext('webgl2'),
        x = gl.getExtension('WEBGL_lose_context'),
        wait = ms => new Promise(ok => setTimeout(ok, ms)),
        light = () => {
          draw();
          const c = document.createElement('canvas').getContext('2d');
          c.drawImage(GLASS.el, 0, 0, 40, 20);
          return c.getImageData(0, 0, 40, 20).data.reduce((a, b) => a + b, 0);
        },
        before = light();
      x.loseContext();
      await wait(400);
      x.restoreContext();
      await wait(1500);
      return light() / before;
    });
    ok(Math.abs(back - 1) < 0.05, `the picture comes back after the card was taken away (${back.toFixed(2)})`);
    if (process.env.SHEET) {
      const q = await page.context().newPage();
      await q.setViewportSize({ width: 1340, height: 1000 });
      await q.setContent(
        '<body style="margin:0;font:12px sans-serif">' +
          r
            .slice(0, 12)
            .map(
              m =>
                `<div style="display:inline-block;width:445px">${m.name} ${m.far}<br><img src="${m.a}"><img src="${m.b}"></div>`,
            )
            .join(''),
      );
      await q.screenshot({ path: path.join(OUT, 'glass.png') });
    }
  },
  { device: 'phone', gl: true },
);
