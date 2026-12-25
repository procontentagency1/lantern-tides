/* The harbour and the end of the day. What the morning brings is in kitchen.test.js. */
'use strict';
const { test } = require('./helpers');
test('day-2', async (t, open) => {
  const { ok, eval: E, click, panel, state, tap, idle, wait, use, enter, shot } = t;
  const land = async x => {
    for (let i = 0; i < 6; i++) {
      const me = await E(() => game.player.x + (game.player.on === 'ship' ? game.ship.x : 0));
      if (Math.abs(me - x) < 45) break;
      const half = await E(() => (innerWidth / ((innerHeight / 898) * game.camera.z) / 2) * 0.8);
      if (Math.abs(x - me) < half) break;
      await tap(me + Math.sign(x - me) * half, 625, true);
      await idle(160);
    }
    await tap(x, 540, true);
    await idle(160);
  };

  await click('#mClose');
  let s;
  /* Tobi, Marisol, the crate, the bed */
  await E(() => {
    game.steer(0);
    game.ship.v = 0;
    game.ship.x = 0;
    game.world.hour = 9; // the shop opens at seven
    const S = game.DAY.state;
    S.inv = { radish: 1, wood: 4, scrap: 1 };
    S.beds.forEach(b => b && (b.w = true));
    S.beds[0] = null;
    S.coins = 90;
    Object.assign(game.player, { st: 'walk', on: 'land', x: 1300, y: 591, room: null });
  });
  const meet = (id, x) => E(([id, x]) => PEOPLE.put(id, x, -1).x, [id, x]); // they walk about: here they wait
  await tap(await meet('tobi', 1424), 540, true);
  await idle();
  ok(/Tobi/.test(await panel()), 'Tobi answers');
  await click('button[data-a=fill]');
  await click('button[data-a=go]');
  await wait(300);
  ok((await state()).kitchen === 1, 'Tobi starts on the kitchen');
  if (await panel()) await click('#mClose');
  await t.goIn('marisol');
  await tap(await E(() => PEOPLE.who('marisol').x), 520, true);
  await t.until(() => /Marisol/.test($('mBody').textContent) && !$('modal').hidden, null, 9000);
  ok(/Marisol/.test(await panel()), 'Marisol answers');
  await t.act('sell radish');
  ok(!(await state()).inv.radish, 'sell a radish');
  await click('button[data-a="tab buy"]');
  await t.act('buy s_radish');
  ok((await state()).inv.s_radish === 1, 'buy seeds');
  await click('#mClose');
  await E(() => {
    game.player.on = 'ship';
    game.player.x = 400;
    game.world.hour = 20;
  });
  await tap(await E(() => DAY.CRATE), 575);
  await idle();
  ok(/crate/i.test(await panel()), 'the shipping crate');
  await click('#mClose');
  await enter('bedroom');
  await use('bedroom', 'bed');
  ok(/End of day 1/.test(await panel()), 'the day ends');
  await shot('evening');
  await click('button[data-a=sleep]');
  await wait(1700);
  s = await state();
  ok(s.n === 2 && s.kitchen === 2, 'day two, the kitchen is ready');
  if (await panel()) await click('#mClose');
});
