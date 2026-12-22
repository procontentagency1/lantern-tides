/* Not a test: every sign, menu, and panel, at the sizes Ardy plays on, on one sheet per device.
   node tests/ui.js            phone on its side, inside a browser with its bar showing
   node tests/ui.js tall pc    also upright, and a PC
   node tests/ui.js flat bag   only the screens whose name contains a word
   The sheets are tests/out/ui_<device>.png */
'use strict';
const { chromium } = require('playwright'),
  path = require('path'),
  fs = require('fs'),
  ROOT = path.join(__dirname, '..'),
  OUT = path.join(__dirname, 'out');
const SIZES = { flat: [720, 290, 2], tall: [360, 670, 2], pc: [1280, 720, 1] },
  words = process.argv.slice(2),
  devices = words.filter(w => SIZES[w]),
  only = words.filter(w => !SIZES[w]);
const LIFE = {
  v: 1,
  kitchen: 3,
  seen: { letter: 1, harvest: 1, water: 1 },
  coins: 1240,
  inv: { radish: 7, wood: 14, scrap: 5, s_radish: 3, s_lettuce: 2, clam: 2, stew: 1, mushroom: 2, kelp: 3 },
};
const ROOMS = [
  ['kitchen', 0, 0],
  ['ladder', 5, 0],
  ['library', 6, 0],
  ['bedroom', 0, 1],
  ['nook', 5, 1],
  ['greenhouse', 6, 1],
].map(([t, c, s]) => ({ t, c, s }));
/* name: what to do in the page to get there */
const SCREENS = {
  deck: () => {},
  menu: () => openMenu(),
  slips: () => (showSlip('status', 60), showSlip('goal', 60)),
  room: () => {
    const r = ship.rooms.find(r => r.t === 'kitchen');
    Object.assign(player, { room: r, x: roomX(r) + 120, y: roomY(r) });
  },
  helm: () => {
    Object.assign(player, { room: null, st: 'helm', x: helmX() - 20 });
    steer(0.6);
  },
  toast: () => toast('It has gone to seed. You save the seeds.', 60),
  bag: () => DAY.bag(),
  journal: () => DAY.journal(),
  help: () => openModal(HELP_TEXT),
  map: () => openMap(),
  cook: () => {
    const r = ship.rooms.find(r => r.t === 'kitchen');
    Object.assign(player, { room: r });
    USE.cook(r).f();
  },
  shop: () => DAY.people.marisol(),
  tobi: () => DAY.people.tobi(),
  repair: () => {
    DAY.state.kitchen = 0;
    DAY.people.tobi();
  },
  letter: () => {
    DAY.state.seen = {};
    DAY.begin();
  },
  craft: () => DECOR.doing('deck', { i: 'toolbox', x: 0, y: 0 }).f(),
  chest: () => DECOR.doing('deck', { i: 'smallcrate', x: 0, y: 0, b: { clam: 3 } }).f(),
  seeds: () => {
    const r = ship.rooms.find(r => r.t === 'greenhouse');
    player.room = r;
    DAY.state.beds = [null, null, null, null, null, null];
    USE.grow(r).f();
  },
  stall: () => {
    DAY.state.page = true;
    DAY.landOption(DAY.STALL.x);
    world.hour = 19;
    DAY.landOption(DAY.STALL.x).f();
  },
  crate: () => DAY.crate(),
  bed: () => USE.sleep().f(),
  arrange: () => setArrange(true),
  decorate: () => {
    const r = ship.rooms.find(r => r.t === 'bedroom');
    Object.assign(player, { room: r, x: roomX(r) + 120, y: roomY(r) });
    setDecorate(r);
    takeOut('stool');
  },
};
(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const b = await chromium.launch();
  await Promise.all(
    (devices.length ? devices : ['flat']).map(async d => {
      const [width, height, deviceScaleFactor] = SIZES[d],
        c = await b.newContext({
          viewport: { width, height },
          deviceScaleFactor,
          hasTouch: d !== 'pc',
          isMobile: d !== 'pc',
        });
      await c.addInitScript(
        s => localStorage.setItem('rumah-perahu-1', s),
        JSON.stringify({ rooms: ROOMS, ext: 0, x: 0, hour: 11, life: LIFE }),
      );
      const names = Object.keys(SCREENS).filter(n => !only.length || only.some(w => n.includes(w))),
        shots = [];
      for (const n of names) {
        const p = await c.newPage();
        p.on('pageerror', e => console.log('ERROR', d, n, e.message));
        await p.goto('file://' + path.join(ROOT, 'index.html'));
        await p.waitForFunction(() => window.game && document.getElementById('load').classList.contains('off'));
        await p.waitForTimeout(700);
        await p.evaluate(() => {
          closeModal();
          toastTime = 0.01;
          for (const k in slips) slips[k].t = 0;
        });
        await p.evaluate(SCREENS[n]).catch(e => console.log(d, n, e.message.split('\n')[0]));
        await p.waitForTimeout(1300);
        shots.push([n, (await p.screenshot()).toString('base64')]);
        await p.close();
      }
      const cols = d === 'tall' ? 6 : 3,
        w = d === 'tall' ? 300 : d === 'pc' ? 640 : 560,
        p = await b.newPage({ viewport: { width: cols * (w + 8), height: 400 } });
      await p.setContent(
        `<body style="margin:0;background:#222;color:#fff;font:14px sans-serif;display:grid;gap:8px;grid-template-columns:repeat(${cols},${w}px)">` +
          shots.map(([n, s]) => `<div>${n}<br><img width=${w} src="data:image/png;base64,${s}"></div>`).join(''),
      );
      await p.waitForTimeout(200);
      await p.screenshot({ path: path.join(OUT, `ui_${d}.png`), fullPage: true });
    }),
  );
  await b.close();
})();
