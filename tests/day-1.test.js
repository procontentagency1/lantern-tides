/* Day one: the letter, the beds, and hooking things from the sea. */
'use strict';
const { test } = require('./helpers');
test('day-1', async (t, open) => {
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

  /* day one: the letter, the beds */
  ok(/letter/i.test(await panel()), 'the letter opens the game');
  await click('#mClose');
  await wait(300);
  await enter('greenhouse');
  await bed(0);
  ok((await state()).inv.radish === 2, 'harvest two radishes from one bed');
  await bed(1);
  ok((await state()).beds.filter(b => b && b.w).length === 2, 'one tap waters the row');
  await bed(3);
  let s = await state();
  ok(s.beds.filter(Boolean).length === 5 && !s.inv.s_radish, 'plant three seeds');
  await bed(3);
  s = await state();
  ok(s.beds.filter(b => b && b.w).length === 5, 'all beds are wet');
  await shot('beds');

  /* hooking from the deck, then from the helm under way */
  await put({ x: 900 });
  const drift = await E(() => {
    const o = game.DAY.drift.find(o => o.x - game.ship.x > 380 && o.x - game.ship.x < 1150);
    return o && [o.x - game.ship.x, o.y];
  });
  if (ok(drift, 'something drifts near the boat')) {
    await E(x => (game.player.x = Math.min(1100, Math.max(400, x - 60))), drift[0]);
    await tap(...drift);
    await idle();
    await wait(1100);
    ok(
      Object.keys((await state()).inv).some(k => ['wood', 'kelp', 'scrap', 'glass'].includes(k)),
      'hook it',
    );
  }
  await put({ x: 1000 });
  await tap(1123, 560);
  await idle();
  ok(await E(() => game.player.st === 'helm'), 'take the helm');
  await E(() => {
    game.ship.x = 1700;
    game.steer(0.5);
  });
  await wait(1500);
  let hooked = 0;
  for (let i = 0; i < 50 && !hooked; i++) {
    const d = await E(() => {
      const o = game.DAY.drift.find(o => !o.st && Math.abs(o.x - game.ship.x - 1103) < 420 && o.x > game.ship.x + 900);
      return o && [o.x - game.ship.x, o.y];
    });
    if (d) {
      const q = await t.toScreen(...d);
      if (q[0] > 2 && q[0] < t.view.width - 2) {
        await t.press(q);
        await wait(500);
        if (await E(() => !!game.player.back)) hooked++;
      }
    }
    await wait(250);
  }
  await wait(1400);
  ok(hooked, 'hook from the helm');
  await t.until(() => game.player.st === 'helm', null, 4000);
  ok(await E(() => game.player.st === 'helm'), 'back at the helm');
});
