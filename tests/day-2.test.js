/* The harbour, the end of the day, and the repaired kitchen. */
'use strict';
const { test } = require('./helpers');
test('day-2', async (t, open) => {
  const { ok, eval: E, click, panel, state, tap, idle, wait, use, enter, put, shot } = t,
    goal = () => t.page.textContent('#goalS');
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
  const bed = async i => {
    const q = await E(() => {
      const D = game.DECOR,
        r = game.ship.rooms.find(r => r.t === 'greenhouse'),
        o = D.list(r).find(o => o.i === 'trough'),
        Z = D.zone(r);
      return [Z.x0 + o.x, Z.y0 - 46];
    });
    await tap(q[0] + (15 + 19 * i) * 1.15, q[1]);
    await idle();
  };

  await click('#mClose');
  let s;
  /* Tobi, Marisol, the crate, the bed */
  await E(() => {
    game.steer(0);
    game.ship.v = 0;
    game.ship.x = 0;
    const S = game.DAY.state;
    S.inv = { radish: 1, wood: 4, scrap: 1 };
    S.beds.forEach(b => b && (b.w = true));
    S.beds[0] = null;
    S.coins = 90;
    Object.assign(game.player, { st: 'walk', on: 'land', x: 1300, y: 591, room: null });
  });
  await tap(1461, 540, true);
  await idle();
  ok(/Tobi/.test(await panel()), 'Tobi answers');
  await click('button[data-a=fill]');
  await click('button[data-a=go]');
  await wait(300);
  ok((await state()).kitchen === 1, 'Tobi starts on the kitchen');
  if (await panel()) await click('#mClose');
  await E(() => (game.player.x = 300));
  await tap(108, 540, true);
  await idle();
  ok(/Marisol/.test(await panel()), 'Marisol answers');
  await click('button[data-a="sell radish"]');
  ok(!(await state()).inv.radish, 'sell a radish');
  await click('button[data-a="buy s_radish"]');
  ok((await state()).inv.s_radish === 1, 'buy seeds');
  await click('#mClose');
  await E(() => {
    game.player.on = 'ship';
    game.player.x = 400;
    game.world.hour = 20;
  });
  await tap(380, 575);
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

  /* day two: the tarp, two dishes */
  await E(() => {
    const S = game.DAY.state;
    S.inv = { radish: 2, kelp: 3 };
    S.energy = 60;
  });
  await put({ x: 700 });
  const k = await t.room('kitchen');
  await tap(k.x + 110, k.y - 70);
  await idle();
  await wait(200);
  ok((await state()).kitchen === 3, 'pull the tarp off');
  await enter('kitchen');
  for (const d of ['broth', 'soup']) {
    await use('kitchen', 'stove');
    ok(/Cook/.test(await panel()), 'the stove');
    await click(`button[data-a="cook ${d}"]`);
    await wait(2600);
  }
  ok((await state()).dishes.length === 2, 'two dishes');
});
