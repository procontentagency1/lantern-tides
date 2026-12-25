'use strict';
const { test, REPAIRED } = require('./helpers');
test('zz', async t => {
  const { eval: E, wait, shot, ok } = t;
  await E(() => (DAY.state.seen.plank = 1));
  for (const h of [11, 21]) {
    await E(h => (game.world.hour = h), h);
    await wait(1500);
    await shot('h' + h);
  }
  ok(true, 'x');
}, { save: REPAIRED });
