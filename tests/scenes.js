/* Not a test: the hero at work in the real game, eight moments of each scene, big enough to see whether a hand meets the thing.
   node tests/scenes.js                    all scenes
   node tests/scenes.js beds pot           watering the trough, watering a pot
   node tests/scenes.js door:library ladder
   node tests/scenes.js harvest hook gather pump sit sleep
   node tests/scenes.js chop heave mend swing campfire   on Gullrest
   The sheet is tests/out/scenes.png */
'use strict';
const { chromium } = require('playwright'),
  path = require('path'),
  ROOT = path.join(__dirname, '..');
const asked = process.argv.slice(2),
  ALL = ['ladder', 'door:kitchen', 'door:library', 'door:bedroom', 'door:greenhouse', 'beds', 'pot', 'shelf', 'lamp'];
const bed = (c, d, w) => ({ c, d, w });
const VOYAGE = {
  rooms: [
    { t: 'kitchen', c: 0, s: 0 },
    { t: 'ladder', c: 5, s: 0 },
    { t: 'library', c: 6, s: 0 },
    { t: 'bedroom', c: 0, s: 1 },
    { t: 'nook', c: 5, s: 1 },
    { t: 'greenhouse', c: 6, s: 1 },
    { t: 'workshop', c: 11, s: 0 },
    { t: 'storeroom', c: 0, s: 2 },
  ],
  ext: 3,
  x: 0,
  hour: 11,
  life: {
    v: 1,
    kitchen: 3,
    seen: { letter: 1, harvest: 1, water: 1 },
    pip: { st: 3, fed: 1 }, // or he would introduce himself, and everything waits
    beds: [bed('radish', 2, 1), bed('lettuce', 3, 0), bed('potato', 5, 0), bed('radish', 1, 1), null, null],
  },
};
(async () => {
  const b = await chromium.launch(),
    p = await b.newPage({ viewport: { width: 1720, height: 900 } });
  p.on('pageerror', e => console.log('ERROR', e.message));
  await p.route(/^https?:/, r => r.abort());
  await p.addInitScript(s => {
    localStorage.setItem('rumah-perahu-1', s);
    let next = null;
    window.requestAnimationFrame = f => ((next = f), 1);
    let now = 0;
    window.step = n => {
      for (let i = 0; i < n; i++) next((now += 1000 / 60));
    };
  }, JSON.stringify(VOYAGE));
  await p.goto('file://' + path.join(ROOT, 'index.html'));
  await p.waitForFunction(() => window.game && document.getElementById('load').classList.contains('off'));
  await p.evaluate(
    names => {
      /* global step, player, camera, STAGE, screenW, scale, ship, roomX, roomY, ROOMS, DECOR, HERO, moveCamera, tapWorld, perform, nearbyAction, landOn, DAY, DECK */
      const W = 215,
        H = 330,
        out = document.createElement('canvas'),
        x = out.getContext('2d');
      out.id = 'sheet';
      out.width = W * 8;
      out.height = H * names.length;
      out.style.cssText = 'position:fixed;left:0;top:0;z-index:99999';
      const room = t => ship.rooms.find(r => r.t === t),
        put = (r, X, inside) => {
          HERO.cancel();
          Object.assign(player, {
            room: inside ? r : null,
            on: 'ship',
            st: 'walk',
            x: X,
            y: roomY(r),
            vx: 0,
            vy: 0,
            ground: true,
          });
          for (const q of ship.rooms) q.a = q === player.room ? 0 : 1;
          stopTrip();
          step(90);
        },
        Z = 2.35,
        shot = (i, r, text) => {
          const all = STAGE.picture(),
            k = all.width / viewW,
            q = SWING.mine(),
            cx =
              (player.x + (q ? Math.sin(q.a) * 110 : 0) + (player.on === 'land' ? 0 : ship.x) - camera.x) * k +
              all.width / 2,
            cy = (player.y - 65 - (q ? (1 - Math.cos(q.a)) * 110 : 0) - camera.y) * k + all.height / 2,
            w = (W / Z) * k,
            h = (H / Z) * k;
          x.drawImage(all, cx - w / 2, cy - h / 2, w, h, i * W, r * H, W - 3, H - 3);
          x.fillStyle = '#fff';
          x.font = '14px sans-serif';
          x.fillText(text, i * W + 8, r * H + H - 12);
        },
        act = (r, i) => {
          const o = DECOR.list(r).find(o => o.i === i);
          useThing(r, o);
        };
      names.forEach((n, row) => {
        const [k, t] = n.split(':');
        let every = 5;
        if (k === 'door') {
          const r = room(t || 'kitchen');
          put(r, roomX(r) + ROOMS[r.t].door - 40);
          openDoor(r);
        } else if (k === 'ladder') {
          const r = room('ladder');
          put(r, roomX(r) + 27);
          held.up = true;
          every = 10;
        } else if (k === 'beds') {
          const r = room('greenhouse');
          put(r, roomX(r) + 90, true);
          DAY.work(r, 1);
        } else if (k === 'pot') {
          const r = room('greenhouse');
          put(r, roomX(r) + 200, true);
          act(r, 'bigplant');
        } else if (k === 'shelf') {
          const r = room('greenhouse');
          put(r, roomX(r) + 200, true);
          act(r, 'smallplant');
        } else if (k === 'lamp') {
          const r = room('bedroom');
          put(r, roomX(r) + 100, true);
          act(r, 'tablelamp');
        }
        if (k === 'harvest') {
          const r = room('greenhouse');
          DAY.state.beds = [null, null, { c: 'potato', d: 9, w: 1 }, { c: 'radish', d: 9, w: 1 }, null, null];
          put(r, roomX(r) + 90, true);
          DAY.work(r, 2);
          for (let i = 0; i < 600 && HERO.doing !== 'pick'; i++) step(1);
        } else if (k === 'hook') {
          const r = room('kitchen');
          put(r, 700);
          player.y = DECK;
          step(60);
          DAY.hook(DAY.near());
        } else if (k === 'gather' || k === 'pump') {
          Object.assign(player, {
            room: null,
            on: 'land',
            st: 'walk',
            y: DECK,
            x: k === 'pump' ? 703 : -7340,
            dir: -1,
          });
          if (k === 'gather') ship.x = -9525;
          for (const q of ship.rooms) q.a = 1;
          HERO.cancel();
          moveCamera(0, true);
          step(60);
          perform(nearbyAction());
        } else if (['chop', 'heave', 'mend', 'swing', 'campfire'].includes(k)) {
          Object.assign(DAY.state, {
            axe: k === 'heave' ? 0 : 1,
            isle: { t: {}, bridge: k === 'swing' ? 1 : 0, fire: DAY.state.n },
          });
          DAY.state.inv.log = 6;
          const at = { chop: 655, heave: 705, mend: 714, swing: 1424, campfire: 180 }[k];
          HERO.cancel();
          Object.assign(player, { room: null, on: 'land', st: 'walk', y: DECK, x: ISLE.X(at), dir: 1, vx: 0 });
          ship.x = -9525;
          for (const q of ship.rooms) q.a = 1;
          moveCamera(0, true);
          step(60);
          const o = nearbyAction();
          perform(o);
          if (k === 'swing') {
            for (let i = 0; i < 500; i++) (step(1), i % 60 === 0 && SWING.mine()?.v > 0 && SWING.push());
            every = 22;
          }
        } else if (k === 'sit' || k === 'sleep') {
          const r = room(k === 'sit' ? 'library' : 'bedroom');
          ship.x = 0;
          put(r, roomX(r) + 100, true);
          act(r, k === 'sit' ? 'armchair' : 'bed');
        }
        if (k !== 'ladder') for (let i = 0; i < 600 && !HERO.doing; i++) step(1);
        const d = HERO.doing && k !== 'swing' ? Math.min(HERO.ACTS[HERO.doing].d, 2) * 60 : 0;
        for (let i = 0; i < 8; i++) {
          step(d ? Math.max(1, Math.round(d / 8.5)) : every);
          shot(i, row, `${n} ${i}`);
        }
        held.up = false;
      });
      document.body.append(out);
    },
    asked.length ? asked : ALL,
  );
  await p.locator('#sheet').screenshot({ path: path.join(__dirname, 'out', 'scenes.png') });
  await b.close();
})();
