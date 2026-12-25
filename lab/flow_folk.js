/* Paints lab/flow_folk.webp: people of the game, each one standing, six pictures of one walk, and three at a table: sitting,
   and eating with the hand low and high. All taken from the game itself.
   node lab/flow_folk.js (needs Playwright and Pillow). The page never loads this file */
'use strict';
const { chromium } = require('playwright'),
  { execFileSync } = require('child_process'),
  http = require('http'),
  fs = require('fs'),
  path = require('path');
const ROOT = path.join(__dirname, '..'),
  TYPES = { '.js': 'text/javascript', '.css': 'text/css', '.html': 'text/html', '.webp': 'image/webp' };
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
  await page.route(/fonts\./, r => r.abort());
  /* the game has nobody who eats at a table, so its own way of sitting lends the body and only the arms are ours */
  await page.route(/js\/hero\.js/, r => {
    const s = fs.readFileSync(path.join(ROOT, 'js/hero.js'), 'utf8'),
      dine = `dine: { d: 9000, at: 0.00001, yaw: 38, f(o, t) {
        MOVES_SIT(o, t, this);
        const up = s.bite || 0;
        fore(o, 1, 15, 8, s.seat + 17, 1, 0.3, 0.7);
        fore(o, 0, 14 - up, -7 + 3 * up, s.seat + 17 + 14 * up, 1, 0.5 + 0.3 * up, 0.95);
        o.lean += 0.05 - 0.03 * up;
        o.nod += 0.1 - 0.04 * up;
      } },
    `;
    const from = s.indexOf('    sit: {'),
      f = s.indexOf('f(o, t) {', from),
      end = s.indexOf('if (!s.ride) return;', f),
      body = s.slice(f + 9, end);
    r.fulfill({ contentType: 'text/javascript', body: s.slice(0, from) + dine.replace('MOVES_SIT(o, t, this);', body) + s.slice(from) });
  });
  await page.goto(`http://localhost:${server.address().port}/?gl=off`);
  await page.waitForFunction(() => window.game && document.getElementById('load').classList.contains('off'));
  const url = await page.evaluate(() => {
    const who = ['tobi', 'marisol', 'mira', 'bas', 'percy', 'ivy'],
      K = 2,
      W = 62,
      H = 128,
      c = document.createElement('canvas'),
      g = c.getContext('2d');
    c.width = 10 * W * K;
    c.height = who.length * H * K;
    who.forEach((n, row) => {
      for (let i = 0; i < 7; i++) {
        const f = PEOPLE.make(n),
          p = { st: 'walk', on: 'land', x: 0, y: 0, vx: i ? 95 : 0, vy: 0, dir: 1, ground: true, jumps: 0 };
        for (let t = 0; t < 60 + Math.max(0, i - 1) * 6; t++)
          f.update(1 / 60, p, { v: 0, thr: 0 }, { calm: false, want: !!i, gaze: i ? null : 0, hold: true });
        g.setTransform(K, 0, 0, K, (i + 0.5) * W * K, (row * H + 122) * K);
        f.draw(g);
      }
      for (let i = 7; i < 10; i++) {
        const f = PEOPLE.make(n),
          p = { st: 'walk', on: 'land', x: 0, y: 0, vx: 0, vy: 0, dir: 1, ground: true, jumps: 0 };
        f.s.seat = 26;
        f.wear.hold = ''; // whoever sits has put it beside him
        f.s.bite = Math.max(0, i - 8);
        f.act(i > 7 ? 'dine' : 'sit', () => {});
        for (let t = 0; t < 90; t++) f.update(1 / 60, p, { v: 0, thr: 0 }, { calm: false, want: false, gaze: 0, hold: true });
        g.setTransform(K, 0, 0, K, (i + 0.5) * W * K, (row * H + 122) * K);
        f.draw(g);
      }
    });
    return c.toDataURL();
  });
  const png = path.join(require('os').tmpdir(), 'flow_folk.png');
  fs.writeFileSync(png, Buffer.from(url.split(',')[1], 'base64'));
  execFileSync('python3', ['-c', 'import sys;from PIL import Image;Image.open(sys.argv[1]).save(sys.argv[2],quality=88)', png, path.join(__dirname, 'flow_folk.webp')]);
  await browser.close();
  server.close();
})();
