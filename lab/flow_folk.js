/* Paints lab/flow_folk.webp: people of the game, each one standing and then six pictures of one walk, taken from the game itself.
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
  await page.goto(`http://localhost:${server.address().port}/?gl=off`);
  await page.waitForFunction(() => window.game && document.getElementById('load').classList.contains('off'));
  const url = await page.evaluate(() => {
    const who = ['tobi', 'marisol', 'mira', 'bas', 'percy', 'ivy'],
      K = 2,
      W = 62,
      H = 128,
      c = document.createElement('canvas'),
      g = c.getContext('2d');
    c.width = 7 * W * K;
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
    });
    return c.toDataURL();
  });
  const png = path.join(require('os').tmpdir(), 'flow_folk.png');
  fs.writeFileSync(png, Buffer.from(url.split(',')[1], 'base64'));
  execFileSync('python3', ['-c', 'import sys;from PIL import Image;Image.open(sys.argv[1]).save(sys.argv[2],quality=88)', png, path.join(__dirname, 'flow_folk.webp')]);
  await browser.close();
  server.close();
})();
