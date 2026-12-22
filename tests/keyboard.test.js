/* The same game with keys only. */
'use strict';
const { test, REPAIRED } = require('./helpers');
test(
  'keyboard',
  async t => {
    const { ok, eval: E, wait } = t,
      k = t.page.keyboard,
      // hold a key until the game shows what it did: a busy computer runs the game slower than the clock
      hold = async (key, done) => {
        await k.down(key);
        const r = await t.until(done, 0, 12000);
        await k.up(key);
        return r;
      };
    await t.put({ x: 640 });
    await wait(200);
    ok(await hold('KeyA', () => game.player.x < 610), 'A walks left');
    await t.put({ x: 640 });
    await k.down('Space');
    await t.until(() => game.player.y < 560 && game.player.vy > -90); // near the top, however slow this computer is
    await k.up('Space');
    await k.down('Space');
    ok(await t.until(() => game.player.ground && game.player.y === 433), 'a double jump reaches the upper floor');
    await k.up('Space');
    await t.put({ x: 733 });
    await wait(300);
    ok(await hold('KeyW', () => game.player.y === 433), 'W climbs the ladder');
    await t.put({ x: 1103 });
    await wait(300);
    await k.press('KeyE');
    ok(await t.until(() => game.player.st === 'helm'), 'E takes the helm');
    ok(await hold('KeyD', () => game.ship.thr > 0.3), 'D pushes the lever');
    await k.press('Escape');
    ok(await t.until(() => game.player.st === 'walk'), 'Escape lets go');
    await k.press('KeyB');
    await wait(300);
    ok(await E(() => game.arranging), 'B arranges the boat');
    await k.press('KeyB');
    await wait(200);
    ok(!(await E(() => game.arranging)), 'and closes again');
  },
  { save: REPAIRED },
);
