/* Not a test: everyone who lives on the quays beside the hero, from four sides, waving, and walking. The pictures are tests/out/people-*.png.
   node tests/people.js            everybody
   node tests/people.js clerk kid  only these */
'use strict';
const { chromium } = require('playwright'),
  http = require('http'),
  fs = require('fs'),
  path = require('path');
const ROOT = path.join(__dirname, '..'),
  OUT = path.join(__dirname, 'out'),
  TYPES = { '.js': 'text/javascript', '.css': 'text/css', '.html': 'text/html', '.webp': 'image/webp' },
  only = process.argv.slice(2);
(async () => {
  const server = http
    .createServer((q, r) => {
      const f = path.join(ROOT, decodeURI(q.url.split('?')[0]).replace(/\/$/, '/index.html'));
      if (!f.startsWith(ROOT) || !fs.existsSync(f)) return r.writeHead(404).end();
      r.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'text/plain' }).end(fs.readFileSync(f));
    })
    .listen(0);
  const browser = await chromium.launch(),
    page = await browser.newPage();
  page.on('pageerror', e => console.log(e.stack));
  await page.route(/fonts\./, r => r.abort());
  await page.goto(`http://localhost:${server.address().port}/?gl=off`);
  await page.waitForFunction(() => window.game && document.getElementById('load').classList.contains('off'));
  fs.mkdirSync(OUT, { recursive: true });
  for (const [name, dir, act, vx] of [
    ['front', 0, null, 0],
    ['side', 1, null, 0],
    ['behind', 2, 'reach', 0],
    ['wave', 1, 'wave', 0],
    ['walk', 1, null, 105],
    ['away', -2, 'reach', 0],
  ]) {
    const url = await page.evaluate(
      ([only, dir, act, vx]) => {
        const names = only.length ? only : Object.keys(FOLK_ART),
          K = 5,
          W = 62,
          c = document.createElement('canvas'),
          g = c.getContext('2d'),
          hero = makeFigure(HERO_ART);
        hero.setArt(images.hero);
        c.width = (names.length + 1) * W * K;
        c.height = 138 * K;
        g.fillStyle = '#b9d3cf';
        g.fillRect(0, 0, c.width, c.height);
        [hero, ...names.map(PEOPLE.make)].forEach((f, i) => {
          const p = { st: 'walk', on: 'land', x: 0, y: 0, vx: 0, vy: 0, dir: 1, ground: true, jumps: 0 },
            still = { v: 0, thr: 0 },
            env = { calm: false, want: !!vx, gaze: dir ? null : 0, hold: true };
          p.vx = Math.abs(dir) === 2 ? 0 : vx;
          for (let t = 0; t < 60 + (vx ? i * 4 : 0); t++) f.update(1 / 60, p, still, env);
          if (act) {
            f.act(act, () => {}, Math.abs(dir) === 2 ? () => ({ x: dir * 6, u: 50 }) : null);
            for (let t = 0; t < (Math.abs(dir) === 2 ? 24 : 40); t++) f.update(1 / 60, p, still, env);
          }
          g.save();
          g.setTransform(K, 0, 0, K, (i + 0.5) * W * K, 128 * K);
          f.draw(g);
          g.restore();
        });
        return c.toDataURL();
      },
      [only, dir, act, vx],
    );
    fs.writeFileSync(path.join(OUT, `people-${name}.png`), Buffer.from(url.split(',')[1], 'base64'));
  }
  console.log('tests/out/people-{front,side,behind,wave,walk,away}.png');
  await browser.close();
  server.close();
})();
