/* The game as an app: what is published can be installed, plays without a connection, takes a new version by itself, and keeps the voyage. */
const { chromium } = require('playwright'),
  { execFileSync } = require('child_process'),
  http = require('http'),
  fs = require('fs'),
  path = require('path');
const ROOT = path.join(__dirname, '..'),
  SITE = path.join(__dirname, 'out', 'site');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.png': 'image/png', '.webmanifest': 'application/manifest+json' }; // prettier-ignore
(async () => {
  let bad = 0,
    good = 0;
  const ok = (v, s) => {
    v ? good++ : bad++;
    if (!v || process.env.V) console.log(v ? '  ok  ' : '  FAIL', s);
  };
  fs.rmSync(SITE, { recursive: true, force: true });
  const build = () => execFileSync('node', [path.join(ROOT, 'site', 'build.js'), SITE]);
  build();
  const asked = [];
  const server = http.createServer((q, r) => {
    const f = q.url.split('?')[0].replace(/\/$/, '/index.html');
    asked.push(f);
    fs.readFile(path.join(SITE, f), (e, b) => {
      r.writeHead(e ? 404 : 200, { 'content-type': TYPES[path.extname(f)] || 'text/plain' });
      r.end(b || '');
    });
  });
  await new Promise(f => server.listen(0, f));
  const at = `http://localhost:${server.address().port}/`,
    browser = await chromium.launch(),
    context = await browser.newContext({ viewport: { width: 863, height: 360 } });
  await context.route(/fonts\./, r => r.abort());
  let page = await context.newPage();
  const errors = [];
  const open = async () => {
    page.on('pageerror', e => errors.push(e.message));
    await page.goto(at);
    await page.waitForFunction(() => typeof started !== 'undefined' && started, null, { timeout: 40000 });
  };
  try {
    const m = JSON.parse(fs.readFileSync(path.join(SITE, 'manifest.webmanifest'), 'utf8'));
    for (const i of m.icons) {
      const b = fs.readFileSync(path.join(SITE, i.src)); // width and height stand at byte 16 of a png
      ok(`${b.readUInt32BE(16)}x${b.readUInt32BE(20)}` === i.sizes, `${i.src} is ${i.sizes}`);
    }
    ok(m.display === 'fullscreen' && m.orientation === 'landscape', 'full screen, lying down');
    await open();
    await page.waitForFunction(() => navigator.serviceWorker.ready.then(r => !!r.active), null, { timeout: 60000 });
    ok(true, 'the game is kept on the device');
    await page.evaluate(() => ((DAY.state.coins = 1234), closeModal(), saveGame()));

    await page.close();
    page = await context.newPage();
    await context.setOffline(true);
    server.closeAllConnections();
    await open();
    ok((await page.evaluate(() => DAY.state.coins)) === 1234, 'it opens without a connection, with the same voyage');
    await page.waitForFunction(() => ARRIVALS.whole.size === Object.keys(LATER).length, null, { timeout: 40000 });
    ok(true, 'every place is there without a connection');
    await context.setOffline(false);

    /* a new version */
    const css = path.join(SITE, 'style.css'),
      sw = path.join(SITE, 'sw.js');
    fs.appendFileSync(path.join(SITE, 'js', 'core.js'), '\nwindow.NEWER = true;\n');
    const print = require('crypto').createHash('sha1').update(fs.readFileSync(path.join(SITE, 'js', 'core.js'))).digest('hex').slice(0, 12); // prettier-ignore
    fs.writeFileSync(sw, fs.readFileSync(sw, 'utf8').replace(/"js\/core\.js":"\w+"/, `"js/core.js":"${print}"`).replace(/const VERSION = '\w+'/, "const VERSION = 'newer'")); // prettier-ignore
    ok(fs.existsSync(css), 'the site is whole');
    asked.length = 0;
    await page.close();
    page = await context.newPage();
    await open();
    await page.waitForFunction(() => INSTALL.fresh, null, { timeout: 40000 });
    ok(!(await page.evaluate(() => window.NEWER)), 'while he plays the version stays the same');
    ok(asked.filter(f => /\.(js|webp)$/.test(f) && f !== '/sw.js').join() === '/js/core.js', `only what changed is fetched (${asked.join(' ')})`); // prettier-ignore
    await page.evaluate(() => ((DAY.state.coins = 77), saveGame(), openSettings()));
    ok(await page.locator('[data-a="renew"]').isVisible(), 'Settings offers the new version');
    await page.close();
    page = await context.newPage();
    page.on('pageerror', e => errors.push(e.message));
    await page.goto(at);
    await page.waitForFunction(() => window.NEWER && typeof started !== 'undefined' && started, null, {
      timeout: 60000,
    });
    ok((await page.evaluate(() => DAY.state.coins)) === 77, 'opened again it is the new version, with the same voyage');
    ok((await page.evaluate(() => caches.keys())).filter(n => !/fonts/.test(n)).length === 1, 'and the old one is cleared away'); // prettier-ignore
    ok(!errors.length, 'no page error: ' + errors.join(' | '));
  } catch (e) {
    ok(false, 'stopped: ' + e.message);
  }
  await browser.close();
  server.close();
  fs.rmSync(SITE, { recursive: true, force: true });
  console.log(`${bad ? 'FAIL' : 'ok  '} app phone: ${good} passed${bad ? `, ${bad} failed` : ''}`);
  process.exit(bad ? 1 : 0);
})();
