/* Not a test: the hero's movements as strips of pictures, big enough to judge a hand or a neck.
   node tests/frames.js door stir          eight moments of each move
   node tests/frames.js turn               the standing body seen from all round
   node tests/frames.js climb              up a ladder
   node tests/frames.js door -1            the same, facing left
   node tests/frames.js head turn          only the upper half, larger
   The strip is tests/out/frames.png */
'use strict';
const { chromium } = require('playwright'),
  path = require('path'),
  ROOT = path.join(__dirname, '..');
const words = process.argv.slice(2),
  dir = words.includes('-1') ? -1 : 1,
  close = words.includes('head'),
  moves = words.filter(w => w !== '-1' && w !== 'head');
(async () => {
  const b = await chromium.launch(),
    p = await b.newPage({ viewport: { width: 1720, height: 400 } });
  p.on('pageerror', e => console.log('ERROR', e.message));
  await p.goto('file://' + path.join(ROOT, 'package.json'));
  await p.setContent('<body style="margin:0;background:#c9b48c"><canvas id="c"></canvas>');
  await p.addScriptTag({ path: path.join(ROOT, 'js', 'hero-art.js') });
  await p.addScriptTag({ path: path.join(ROOT, 'js', 'hero.js') });
  await p.evaluate(
    async ({ moves, dir, src, close }) => {
      const img = new Image();
      img.src = src;
      await img.decode();
      HERO.setArt(img);
      HERO.s.show = (c, z) => ((c.fillStyle = '#d2503c'), c.fillRect(-z / 2, -z / 2, z, z)); // the game shows the real thing here
      const Z = close ? 5.6 : 3.3,
        W = 215,
        H = 400,
        c = document.getElementById('c');
      c.width = W * 8;
      c.height = H * moves.length;
      const x = c.getContext('2d'),
        hero = { st: 'walk', x: 0, y: 0, vx: 0, vy: 0, dir, ground: true },
        ship = { x: 0, v: 0, thr: 0 },
        env = { calm: false, want: 0, land() {}, step() {}, skid() {} },
        run = (t, f) => {
          for (let i = 0; i < t * 60; i++) {
            HERO.update(1 / 60, hero, ship, env);
            f && f();
          }
        },
        shot = (i, r, text) => {
          x.save();
          x.beginPath();
          x.rect(i * W, r * H, W, H);
          x.clip();
          x.translate((i + 0.5) * W, r * H + H - (close ? -200 : 28));
          x.scale(Z, Z);
          HERO.draw(x);
          x.restore();
          x.fillStyle = '#3a2415';
          x.font = '14px sans-serif';
          x.fillText(text, i * W + 8, r * H + H - 8);
        };
      moves.forEach((m, r) => {
        HERO.cancel();
        run(1);
        for (let i = 0; i < 8; i++) {
          if (m === 'climb') {
            hero.st = 'climb';
            env.ladder = 1; // the foot of the ladder
            for (let n = 0; n < (i ? 5 : 40); n++) {
              hero.y -= 1;
              hero.vy = -60;
              run(1 / 60);
            }
            shot(i, r, `climb ${i}`);
          } else if (m === 'turn') {
            HERO.ACTS.turn = { d: 99, at: 2, yaw: i * 25.7143, f() {} };
            HERO.act('turn');
            run(1);
            shot(i, r, `${Math.round(i * 25.7)} degrees`);
          } else {
            const habit = HERO.ACTS[m].at >= 2; // starts by itself after standing a while
            if (!i && habit) {
              run(1.5);
              HERO.s.look = 0;
              HERO.s.fidget = { A: HERO.ACTS[m], t: 0 };
            } else if (!i) HERO.act(m, () => {});
            else run(Math.min(HERO.ACTS[m].d, 6) / 8);
            shot(i, r, `${m} ${i}/8`);
          }
        }
        delete HERO.ACTS.turn;
        Object.assign(hero, { st: 'walk', y: 0, vy: 0 });
      });
    },
    { moves, dir, close, src: 'file://' + path.join(ROOT, 'img', 'hero.webp') },
  );
  await p.waitForTimeout(100);
  await p.locator('#c').screenshot({ path: path.join(__dirname, 'out', 'frames.png') });
  await b.close();
})();
