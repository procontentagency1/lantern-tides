/* Old voyages must open for ever. Add a case here whenever the shape of the save changes. */
'use strict';
const { test } = require('./helpers');
const INDONESIAN = {
  rooms: [
    { t: 'dapur', c: 0, s: 0, k: 'dapur1' },
    { t: 'tangga', c: 5, s: 0, k: 'tangga1' },
    { t: 'bengkel', c: 6, s: 0, k: 'bengkel1' },
    { t: 'kamar', c: 0, s: 1, k: 'kamar1' },
  ],
  ext: 1,
  x: 500,
  hour: 15,
  life: { v: 1, kitchen: 3, coins: 77, seen: { letter: 1 } },
  decor: {
    z: {
      kamar1: [
        { i: 'bed', x: 100, y: 0 },
        { i: 'floorlamp', x: 260, y: 0 },
      ],
    },
    s: { stool: 2 },
  },
};
const BEFORE_DAYS = {
  rooms: [
    { t: 'dapur', c: 0, s: 0 },
    { t: 'perpus', c: 5, s: 0 },
  ],
  ext: 0,
  x: 900,
  hour: 11,
};
/* past the first harvest, from before the raft, the cat, and the empty pot */
const BEFORE_CAT = {
  ...BEFORE_DAYS,
  life: { v: 1, n: 3, kitchen: 3, seen: { letter: 1, harvest: 1, water: 1 }, pip: { st: 3, fed: 2, home: null } },
};
test(
  'saves',
  async (t, open) => {
    const { ok } = t,
      all = () =>
        t.eval(() => ({
          rooms: game.ship.rooms.map(r => r.k).join(),
          ext: game.ship.ext,
          coins: game.DAY.state.coins,
          stool: game.DECOR.stock('stool'),
          bedroom: game.DECOR.list(game.ship.rooms.find(r => r.t === 'bedroom'))
            .map(o => o.i + o.x)
            .join(),
        }));
    const a = await all();
    ok(a.rooms === 'kitchen1,ladder1,workshop1,bedroom1', 'rooms get their new names: ' + a.rooms);
    ok(a.ext === 1 && a.coins === 77 && a.stool === 2, 'hull, coins, and store');
    ok(
      a.bedroom === 'bed100,floorlamp260,pegs184',
      'the bedroom keeps its furniture, and gets pegs where the wall is free: ' + a.bedroom,
    );
    await t.eval(() => game.saveGame());
    ok(
      !/dapur|kamar|tangga/.test(await t.eval(() => localStorage.getItem('rumah-perahu-1'))),
      'the next save uses the new names',
    );
    await t.page.reload();
    await t.until(() => window.game && document.getElementById('load').classList.contains('off'));
    ok(JSON.stringify(await all()) === JSON.stringify(a), 'and opens the same');
    const kept = await t.eval(() => {
      const D = game.DECOR,
        r = game.ship.rooms.find(r => r.t === 'bedroom'),
        lamp = D.list(r).find(o => o.i === 'floorlamp');
      Object.assign(lamp, { off: 1, f: 1, paint: 'blue' });
      D.store(D.zone(r), lamp);
      D.load(JSON.parse(JSON.stringify(D.pack())));
      return JSON.stringify(D.take('floorlamp')) + D.stock('floorlamp') + D.stock('stool');
    });
    ok(kept === '{"i":"floorlamp","off":1,"paint":"blue"}02', 'the store remembers the whole thing: ' + kept);
    const o = await open('phone', BEFORE_DAYS);
    ok(
      (await o.eval(() => game.ship.rooms.map(r => r.t).join())) === 'kitchen,library',
      'a save from before the day loop keeps its rooms',
    );
    const c = await open('phone', BEFORE_CAT);
    ok(await c.eval(() => PIP.WALK.follows() && CAT.S().st === 0 && DAY.sides().length > 0), 'a voyage from before the cat keeps Pip'); // prettier-ignore
    const broken = await open('phone', { rooms: 'x' });
    ok((await broken.eval(() => game.ship.rooms.length)) === 6, 'a broken save starts a new voyage');
  },
  { device: 'phone', save: INDONESIAN },
);
