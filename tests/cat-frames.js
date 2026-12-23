/* Not a test: Wren's cat, eight moments each: a slow walk, a walk, a trot, a run, a gallop, and how she sits down.
   node tests/cat-frames.js      The sheet is tests/out/cat-frames.png */
'use strict';
const { chromium } = require('playwright'),
  path = require('path');
(async () => {
  const b = await chromium.launch(),
    p = await b.newPage({ viewport: { width: 1000, height: 600 } });
  p.on('pageerror', e => console.log('ERROR', e.message));
  const http = require('http'),
    fs = require('fs');
  const srv = http
    .createServer((q, r) => {
      const f = path.join(
        process.cwd(),
        decodeURI(q.url.split('?')[0]) === '/' ? 'index.html' : decodeURI(q.url.split('?')[0]),
      );
      fs.readFile(f, (e, d) => {
        r.writeHead(e ? 404 : 200, {
          'content-type':
            { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp' }[
              path.extname(f)
            ] || 'application/octet-stream',
        });
        r.end(d);
      });
    })
    .listen(0);
  await p.goto('http://localhost:' + srv.address().port + '/?sandbox');
  await p.waitForFunction(() => window.DAY !== undefined || typeof DAY !== 'undefined');
  await p.waitForTimeout(2500);
  const d = await p.evaluate(() => {
    const c = document.createElement('canvas');
    const Z = 4.2,
      W = 220,
      H = 230,
      V = [60, 120, 190, 265, 340, -1];
    c.width = W * 8;
    c.height = H * V.length;
    const x = c.getContext('2d');
    x.fillStyle = '#96beaa';
    x.fillRect(0, 0, c.width, c.height);
    Object.assign(DAY.state.cat, { st: 1, k: 'ginger', home: null });
    const m = CAT.me;
    V.forEach((v, r) => {
      for (let i = 0; i < 8; i++) {
        x.save();
        x.translate(W * i + W / 2, H * r + H - 24);
        x.strokeStyle = '#567';
        x.beginPath();
        x.moveTo(-W / 2, 1);
        x.lineTo(W / 2, 1);
        x.stroke();
        x.scale(Z, Z);
        Object.assign(
          m,
          {
            x: 0,
            y: 0,
            way: 1,
            hop: 0,
            love: 0,
            lick: 0,
            eat: 0,
            blink: 2,
            on: 'land',
            room: null,
            hid: 0,
            job: false,
          },
          v < 0
            ? { pace: 0, still: i * 0.1, amp: Math.max(0, 1 - i * 0.35), v: 60, step: 0.3 }
            : { pace: 100, v, amp: 1, step: i / 8, still: 0 },
        );
        CAT.draw(x, 'land');
        x.restore();
      }
    });
    return c.toDataURL();
  });
  require('fs').writeFileSync(path.join(__dirname, 'out', 'cat-frames.png'), Buffer.from(d.split(',')[1], 'base64'));
  await b.close();
  srv.close();
})();
