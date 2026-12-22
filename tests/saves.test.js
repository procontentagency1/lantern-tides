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
test(
  'saves',
  async (t, open) => {
    const { ok } = t,
      all = () =>
        t.eval(() => ({
          rooms: game.ship.rooms.map(r => r.k).join(),
          ext: game.ship.ext,
          coins: game.DAY.state.coins,
          stool: game.DECOR.stash.stool,
          bedroom: game.DECOR.list(game.ship.rooms.find(r => r.t === 'bedroom'))
            .map(o => o.i + o.x)
            .join(),
        }));
    const a = await all();
    ok(a.rooms === 'kitchen1,ladder1,workshop1,bedroom1', 'rooms get their new names: ' + a.rooms);
    ok(a.ext === 1 && a.coins === 77 && a.stool === 2, 'hull, coins, and store');
    ok(a.bedroom === 'bed100,floorlamp260', 'the bedroom keeps its furniture: ' + a.bedroom);
    await t.eval(() => game.saveGame());
    ok(
      !/dapur|kamar|tangga/.test(await t.eval(() => localStorage.getItem('rumah-perahu-1'))),
      'the next save uses the new names',
    );
    await t.page.reload();
    await t.until(() => window.game && document.getElementById('load').classList.contains('off'));
    ok(JSON.stringify(await all()) === JSON.stringify(a), 'and opens the same');
    const o = await open('phone', BEFORE_DAYS);
    ok(
      (await o.eval(() => game.ship.rooms.map(r => r.t).join())) === 'kitchen,library',
      'a save from before the day loop keeps its rooms',
    );
    const broken = await open('phone', { rooms: 'x' });
    ok((await broken.eval(() => game.ship.rooms.length)) === 6, 'a broken save starts a new voyage');
  },
  { device: 'phone', save: INDONESIAN },
);
