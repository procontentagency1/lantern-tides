/* The same game with keys only. */
'use strict';
const { test, REPAIRED } = require('./helpers');
test(
  'keyboard',
  async t => {
    const { ok, eval: E, wait } = t,
      k = t.page.keyboard,
      hold = async (key, ms) => {
        await k.down(key);
        await wait(ms);
        await k.up(key);
      };
    await t.put({ x: 640 });
    await wait(200);
    await hold('KeyA', 600);
    ok((await E(() => game.player.x)) < 610, 'A walks left');
    await t.put({ x: 640 });
    await k.down('Space');
    await wait(330);
    await k.up('Space');
    await hold('Space', 350);
    await wait(900);
    ok((await E(() => game.player.y)) === 433, 'a double jump reaches the upper floor');
    await t.put({ x: 733 });
    await wait(300);
    await hold('KeyW', 2300);
    ok((await E(() => game.player.y)) === 433, 'W climbs the ladder');
    await t.put({ x: 1103 });
    await wait(300);
    await k.press('KeyE');
    await wait(400);
    ok((await E(() => game.player.st)) === 'helm', 'E takes the helm');
    await hold('KeyD', 500);
    ok((await E(() => game.ship.thr)) > 0.3, 'D pushes the lever');
    await k.press('Escape');
    await wait(200);
    ok((await E(() => game.player.st)) === 'walk', 'Escape lets go');
    await k.press('KeyB');
    await wait(300);
    ok(await E(() => game.arranging), 'B arranges the boat');
    await k.press('KeyB');
    await wait(200);
    ok(!(await E(() => game.arranging)), 'and closes again');
  },
  { save: REPAIRED },
);
