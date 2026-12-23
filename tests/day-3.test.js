/* Fernwick, the first page of the logbook, the night stall, and saving. */
'use strict';
const { test } = require('./helpers');
test('day-3', async (t, open) => {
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
  await E(() =>
    Object.assign(game.DAY.state, {
      n: 2,
      kitchen: 3,
      dishes: ['broth', 'soup'],
      inv: {},
      beds: [null, null, null, null, null, null],
    }),
  );
  /* day three: mushrooms from Fernwick, Marisol's stew, the first page */
  await E(() => {
    Object.assign(game.player, { room: null, on: 'land', y: 591, x: -14900 });
    game.ship.x = -14750;
  });
  await wait(600);
  for (const x of [-14960, -14620]) {
    await tap(x, 575, true);
    await idle();
    await wait(200);
  }
  ok((await state()).inv.mushroom === 2, 'two mushrooms');
  await E(() => {
    game.DAY.state.inv.radish = 1;
    game.DAY.state.energy = 60;
    game.ship.x = 0;
    Object.assign(game.player, { on: 'ship', x: 700, y: 591, room: null });
  });
  await wait(500);
  await enter('kitchen');
  await use('kitchen', 'stove');
  await t.act('cook stew');
  await wait(2600);
  await E(() => {
    Object.assign(game.player, { room: null, on: 'land', x: 200, y: 591 });
    game.world.hour = 12;
  });
  await wait(500);
  await t.goIn('marisol');
  await tap(await E(() => PEOPLE.who('marisol').x), 520, true);
  await idle();
  await click('button[data-a=gift]');
  await wait(300);
  ok(/page complete/i.test(await panel()), 'the page is complete');
  await shot('page');
  await click('#mClose');
  await E(() => {
    game.world.hour = 18.5;
    game.player.x = 1700;
  });
  await wait(700);
  await tap(1840, 540, true);
  await idle();
  ok(/Salma/.test(await panel()), 'the night stall');
  await click('#mClose');
  ok((await goal()).length > 3, 'there is always a goal');
  await E(() => (game.world.hour = 25.98));
  await wait(3300);
  s = await state();
  ok(s.n === 3 && /dozed/.test(await panel()), 'falling asleep at two');
  ok(s.energy === 48, 'tired, but the rug helps');
  await click('#mClose');
  await wait(400); // the new day has begun for the wind as well
  await E(() => game.saveGame());
  const before = JSON.stringify(await state());
  await t.page.reload();
  await t.until(() => window.game && document.getElementById('load').classList.contains('off'));
  await wait(500);
  ok(JSON.stringify(await state()) === before && !(await panel()), 'the voyage is saved');
});
