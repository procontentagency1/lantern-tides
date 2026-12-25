/* Paints lab/flow_boat.webp and lab/flow_ledge.webp (the ledge under the bedroom window, without its flowers: room for what a way of living puts there): the stern of the boat as the game itself draws it, without what stands loose on deck (flow-page.js adds the two boxes of
   js/porch.js). node lab/flow_boat.js (needs Playwright and Pillow). The page never loads this file */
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
  const urls = await page.evaluate(() => {
    /* K pixels a unit of the boat; X0 is the left edge, in her own measure (SHIP in flow-page.js says the same) */
    const K = 1.985,
      X0 = 299,
      c = document.createElement('canvas'),
      g = c.getContext('2d');
    c.width = 1400;
    c.height = 1066;
    DAY.state.kitchen = 3;
    return [() => true, q => q[0] !== 'vine'].map(keep => {
      g.setTransform(1, 0, 0, 1, 0, 0);
      g.clearRect(0, 0, c.width, c.height);
      g.setTransform(K, 0, 0, K, -X0 * K, 1050 - DECK * K);
      drawShip(g);
      for (const q of vines()) if (keep(q)) stampPart(g, ...q);
      return c.toDataURL();
    });
  });
  /* LEDGE in flow-page.js says the same place */
  for (const [i, name, cut] of [[0, 'boat', '0,0,1400,1066'], [1, 'ledge', '234,716,434,806']]) {
    const png = path.join(require('os').tmpdir(), `flow_${name}.png`);
    fs.writeFileSync(png, Buffer.from(urls[i].split(',')[1], 'base64'));
    execFileSync('python3', ['-c', 'import sys;from PIL import Image;Image.open(sys.argv[1]).crop([int(q) for q in sys.argv[3].split(",")]).save(sys.argv[2],quality=90)', png, path.join(__dirname, `flow_${name}.webp`), cut]);
  }
  await browser.close();
  server.close();
})();
