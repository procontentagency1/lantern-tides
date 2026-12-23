/* Not a test: Lantern Harbor as it is seen in the game, in a few pictures in tests/out/. node tests/town.js [phone|pc] */
'use strict';
const { test, REPAIRED } = require('./helpers');
test(
  'town-look',
  async t => {
    const { eval: E, wait, ashore, shot } = t;
    await wait(600);
    await shot('boat');
    await ashore();
    for (const [n, x, h] of [
      ['west', 130, 11],
      ['square', 780, 11],
      ['east', 1400, 11],
      ['far', 1800, 16],
      ['night', 1400, 21.5],
    ]) {
      await E(
        ([x, h]) => {
          Object.assign(game.player, { x, vx: 0 });
          world.hour = h;
        },
        [x, h],
      );
      await wait(1800);
      await shot(n);
    }
    /* from close by, in the sharpness of the screen, and somebody answers */
    await E(() => {
      world.hour = 11;
    });
    for (const [n, x] of [
      ['zoom-a', 200],
      ['zoom-b', 1270],
      ['zoom-c', 1530],
    ]) {
      await E(x => Object.assign(game.player, { x, vx: 0, dir: 1 }), x);
      await wait(1600);
      await E(x => PEOPLE.lives.forEach(q => PEOPLE.outside(q) && Math.abs(q.x - x) < 200 && PEOPLE.greet(q)), x);
      await wait(650);
      const w = t.page.viewportSize();
      await t.page.screenshot({
        path: `tests/out/town-${n}-${t.device}.png`,
        clip: { x: w.width / 2 - w.height * 0.45, y: w.height * 0.55, width: w.height * 0.9, height: w.height * 0.4 },
      });
    }
  },
  { save: REPAIRED },
);
