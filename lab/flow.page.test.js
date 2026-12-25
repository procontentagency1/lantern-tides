/* The page of the toy on two phones and a PC: no note may lie on the large button. Run: node lab/flow.page.test.js (it needs Playwright) */
'use strict';
const { chromium } = require('playwright'),
  http = require('http'),
  fs = require('fs'),
  path = require('path');
const ROOT = path.join(__dirname, '..'),
  TYPE = { '.js': 'text/javascript', '.html': 'text/html', '.webp': 'image/webp', '.css': 'text/css' };
let bad = 0,
  all = 0;
const check = (name, ok, more = '') => {
  all++;
  if (!ok) (bad++, console.log('FAIL', name, more));
};
(async () => {
  const server = http
    .createServer((q, r) => {
      const p = path.join(ROOT, decodeURI(q.url.split('?')[0]));
      if (!p.startsWith(ROOT) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) return r.writeHead(404).end();
      r.writeHead(200, { 'content-type': TYPE[path.extname(p)] || 'text/plain' }).end(fs.readFileSync(p));
    })
    .listen(0);
  const browser = await chromium.launch();
  for (const [w, h] of [[640, 320], [860, 360], [1280, 720]]) {
    const c = await browser.newContext({ viewport: { width: w, height: h }, hasTouch: w < 1000, isMobile: w < 1000 }),
      p = await c.newPage(),
      errors = [];
    p.on('pageerror', e => errors.push(e.message));
    await p.goto(`http://localhost:${server.address().port}/lab/flow.html`);
    await p.waitForTimeout(700);
    await p.click('[data-do=close]');
    /* where the note and the button are, in the words of the page itself or in longer ones */
    const look = async (name, text) => {
      if (text) await p.evaluate(s => (document.getElementById('note').textContent = s), text);
      const q = await p.evaluate(() => {
        const [n, l] = ['note', 'lever'].map(i => document.getElementById(i).getBoundingClientRect());
        return { over: l.width > 0 && n.width > 0 && n.left < l.right && l.left < n.right && n.top < l.bottom && l.top < n.bottom, button: document.getElementById('lever').textContent, wide: l.width, high: n.height, note: document.getElementById('note').textContent };
      });
      check(`${w} ${name}`, !q.over && q.wide > 0, JSON.stringify(q));
      return q;
    };
    const LONG = 'The Breakwater got its 3 potatoes and 3 clam chowders. +1,055, and good stone. New orders hang at the boom.';
    await p.click('#menu2');
    await p.click('[data-do=rafts]');
    await p.click('[data-do="raft:trader"]');
    await p.waitForTimeout(500);
    /* at the boat, where the button steps aside, and out on the raft */
    for (const x of [1200, 300]) {
      await p.evaluate(x => ((works.PLAY.me.x = x), (works.cam.x = x - works.cam.w / 2)), x);
      await p.waitForTimeout(900);
      await look('the lever, at ' + x, LONG);
    }
    /* two full booms */
    await p.click('#lever');
    await p.waitForTimeout(1000);
    await p.evaluate(() => {
      for (const t of works.W.things) if (t.k === 'boom') t.inside = Object.entries(t.order.want).flatMap(([k, n]) => Array.from({ length: n }, () => ({ k, v: 1 })));
      works.W.things.find(t => t.k === 'boom').order.to = 'the Breakwater';
    });
    await p.waitForFunction(() => /^Sail/.test(document.getElementById('lever').textContent), null, { timeout: 9000 });
    for (const x of [1200, 300]) {
      await p.evaluate(x => ((works.PLAY.me.x = x), (works.cam.x = x - works.cam.w / 2)), x);
      await p.waitForTimeout(900);
      const q = await look('two full booms, at ' + x, '14 things, worth 740 coins.');
      check(w + ' a short button', q.wide <= w * 0.32, q.wide);
      await look('two full booms, a long note, at ' + x, LONG);
    }
    await p.click('#lever');
    await p.waitForTimeout(400);
    await p.evaluate(() => (works.W.trip.left = 0.001));
    await p.waitForFunction(() => /\+\d/.test(document.getElementById('note').textContent), null, { timeout: 5000 });
    const lines = await p.evaluate(() => {
      const n = document.getElementById('note');
      return Math.round((n.clientHeight - 10) / parseFloat(getComputedStyle(n).lineHeight) || 0);
    });
    check(w + ' the arrival in three lines at most', lines <= 3, lines);
    check(w + ' no page errors', !errors.length, errors.join());
    await c.close();
  }
  await browser.close();
  server.close();
  console.log(`${all - bad} of ${all} checks passed`);
  process.exit(bad ? 1 : 0);
})();
