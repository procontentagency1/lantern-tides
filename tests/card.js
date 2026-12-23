/* Not a test: what the game costs on a device with a graphics card. The card is imitated here, by the same processor, so pictures a second mean nothing;
   what counts is the work of the page itself. Where the card paints (js/glass.js) its part is left out, so it cannot disturb the measuring.
   node tests/card.js                 this version
   node tests/card.js ../old          another folder, for comparing
   SLOW=4 node tests/card.js          a processor four times as slow, like a modest phone
   page: milliseconds of all work of the page for one picture. longest: the longest single paintings. screens: how often the card fills the screen */
'use strict';
const { chromium } = require('playwright'),
  http = require('http'),
  fs = require('fs'),
  path = require('path'),
  { CARD, REPAIRED } = require('./helpers');
const ROOT = path.resolve(process.argv[2] || path.join(__dirname, '..')),
  slow = +process.env.SLOW || 1,
  TYPES = { '.js': 'text/javascript', '.css': 'text/css', '.html': 'text/html', '.webp': 'image/webp' };
const START = `Object.assign(ship,{x:0,v:0,thr:0});hasMoved=true;player.room=null;player.on='ship';player.st='walk';player.x=640;landOn(DECK);world.hour=13;moveCamera(0,true);held.left=held.right=false;WILD.clear();`,
  AT_HELM = `player.st='helm';player.x=helmX()-20;ship.x=4200;ship.v=250;ship.thr=.76;moveCamera(0,true);`,
  INSIDE = `(()=>{const r=ship.rooms.find(r=>r.t==='kitchen');player.room=r;player.x=roomX(r)+120;player.y=roomY(r)})();`,
  SWAY = ms => `(()=>{let k=0;iv=setInterval(()=>{k^=1;held.left=!!k;held.right=!k},${ms})})();`,
  HOURS = to => `iv=setInterval(()=>{world.hour=Math.min(${to},world.hour+.02)},16);`;
const SCENES = {
  'on deck, day': [START, ''],
  'on the raft': [
    START +
      `DAY.state.raft={st:2,day:1,off:[],field:Array.from({length:8},()=>({c:'pea',d:9,w:true}))};shipDirty=true;player.x=100;moveCamera(0,true);`,
    SWAY(900),
  ],
  'from afar, raft': [
    START + `DAY.state.raft={st:0,day:1,off:[]};userZoom=.42;player.x=100;moveCamera(0,true);`,
    SWAY(900),
  ],
  'walking, night': [START + 'world.hour=22;', SWAY(900)],
  'sailing, night': [
    START + 'world.hour=22;' + AT_HELM,
    'iv=setInterval(()=>{ship.v=250;if(ship.x>9000)ship.x=4200},30);',
  ],
  'in a room, night': [START + 'world.hour=22;' + INSIDE, SWAY(900)],
  'ashore, walking': [START + `player.on='land';player.x=1300;moveCamera(0,true);`, SWAY(900)],
  'in the wood': [
    START + `player.on='land';DAY.state.isle={t:{},bridge:1};ship.x=-9525;player.x=-7300;moveCamera(0,true);`,
    SWAY(900),
  ],
  'in the park': [START + `player.on='land';player.x=2660;world.hour=13.4;moveCamera(0,true);`, SWAY(900)],
  'indoors, ashore': [START + `player.on='land';player.x=40236;moveCamera(0,true);`, SWAY(900)],
  'turning about': [START, SWAY(350)],
  'entering a room': [START, INSIDE],
  'leaving a room': [START + INSIDE, 'player.room=null;landOn(DECK);'],
  dusk: [START + 'world.hour=16.9;', HOURS(20)],
  dawn: [START + 'world.hour=4.6;', HOURS(8)],
};
(async () => {
  const server = http.createServer((q, r) => {
    const f = path.join(ROOT, q.url.split('?')[0].replace(/\/$/, '/index.html'));
    fs.readFile(
      f,
      (e, b) => (
        r.writeHead(e ? 404 : 200, { 'content-type': TYPES[path.extname(f)] || 'text/plain' }),
        r.end(b || '')
      ),
    );
  });
  await new Promise(ok => server.listen(0, ok));
  const browser = await chromium.launch({ args: [...CARD, '--enable-gpu-rasterization'] }),
    page = await (
      await browser.newContext({ viewport: { width: 720, height: 290 }, deviceScaleFactor: 2.5, hasTouch: true })
    ).newPage();
  let errors = 0;
  page.on('pageerror', e => errors++ < 3 && console.log('ERROR', e.message));
  await page.addInitScript(s => {
    localStorage.setItem('rumah-perahu-1', s);
    window.iv = 0;
    /* how many dots the card is asked to fill */
    const P = WebGL2RenderingContext.prototype,
      data = P.bufferData;
    window.dots = 0;
    P.bufferData = function (t, d, u) {
      if (window.counting && d instanceof Float32Array && d.length % 40 === 0) {
        const [, , w, h] = this.getParameter(this.VIEWPORT),
          span = (i, max) => {
            const L = [0, 10, 20, 30].map(k => Math.max(0, Math.min(max, d[i + k])));
            return Math.max(...L) - Math.min(...L);
          };
        for (let i = 0; i < d.length; i += 40) window.dots += span(i, w) * span(i + 1, h);
      }
      return data.call(this, t, d, u);
    };
  }, JSON.stringify(REPAIRED));
  await page.goto(`http://localhost:${server.address().port}/?gl=on`);
  await page.waitForFunction(() => window.game && document.getElementById('load').classList.contains('off'));
  await page.waitForTimeout(800);
  const how = await page.evaluate(() => {
    const glass = typeof HOW !== 'undefined' && HOW === 'glass',
      P = WebGL2RenderingContext.prototype;
    if (glass) P.drawElements = P.blitFramebuffer = P.clear = () => {};
    const D = draw;
    window.T = [];
    draw = () => {
      const t = performance.now();
      D();
      T.push(performance.now() - t);
    };
    return glass ? 'glass' : 'film';
  });
  const cdp = await page.context().newCDPSession(page),
    work = async () =>
      (await cdp.send('Performance.getMetrics')).metrics.find(m => m.name === 'TaskDuration').value * 1000;
  await cdp.send('Performance.enable');
  if (slow > 1) await cdp.send('Emulation.setCPUThrottlingRate', { rate: slow });
  console.log(`${path.basename(ROOT)}: ${how}${slow > 1 ? `, processor ${slow} times as slow` : ''}`);
  for (const [name, [before, during]] of Object.entries(SCENES)) {
    await page.evaluate(`clearInterval(iv);${before}`);
    await page.waitForTimeout(1300);
    await page.evaluate(`T.length=0;${during}`);
    const w = await work();
    await page.waitForTimeout(2600);
    const w2 = await work(),
      r = await page.evaluate(() => {
        const S = [...T].sort((a, b) => b - a);
        window.dots = 0;
        window.counting = true;
        draw();
        window.counting = false;
        return { n: S.length, mid: S[S.length >> 1], top: S.slice(0, 4), screens: window.dots / screenW / screenH };
      });
    console.log(
      name.padEnd(18),
      `page ${((w2 - w) / r.n).toFixed(1).padStart(5)} ms`,
      ` painting ${r.mid.toFixed(1).padStart(4)}, longest ${r.top.map(v => v.toFixed(0)).join(' ')}`.padEnd(40),
      how === 'glass' ? `screens ${r.screens.toFixed(1)}` : '',
    );
  }
  await browser.close();
  server.close();
  process.exit(errors ? 1 : 0);
})();
