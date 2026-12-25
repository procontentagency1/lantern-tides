/* Going ashore and back: every place, by finger and by key, with Pip, and what must not be there on land. */
'use strict';
const { test, REPAIRED } = require('./helpers');
test(
  'ashore',
  async (t, open) => {
    const { ok, eval: E, tap, wait, idle, settle, ashore, aboard, shot, page } = t,
      on = () => E(() => game.player.on),
      pip = () => E(() => [game.PIP.me.on, Math.abs(game.PIP.me.x - game.player.x)]);
    await E(() => game.DAY.state.pip && Object.assign(game.DAY.state.pip, { st: 3, fed: 1, home: null }));
    await E(() => game.PIP.settle());
    await wait(300);
    await shot('plank');
    /* the town is not entered by touching it from the deck */
    const quay = await E(() => ASHORE.plank().land + 140 - game.ship.x); // well past what the plank answers to
    await tap(quay, 560);
    await idle();
    ok((await on()) === 'ship', 'a tap on the town keeps him on the boat');
    ok(/gangplank/i.test(await page.textContent('#toast')), 'and says what to do');
    ok(await page.isHidden('#bShip'), 'no sign for the way back while he is aboard');
    const places = await E(() => PORTS.map(q => [q.name, portX(q)]));
    for (const [name, x] of places) {
      await E(x => {
        Object.assign(game.ship, { x, v: 0, thr: 0 });
        Object.assign(game.player, { on: 'ship', x: 1000, y: 591, room: null, st: 'walk' });
        game.PIP.settle();
      }, x);
      await wait(200);
      const began = Date.now();
      await ashore();
      const q = await E(() => ({
        on: game.player.on,
        in: !!quayAt(game.player.x),
        port: quayAt(game.player.x)?.name,
        boat: STAGE.sheets.filter(q => /^(boat|ondeck|flag|foam|front0)$/.test(q.name) && q.w).length,
        z: game.camera.z,
        dark: fade,
        low: game.camera.y + viewH / 2,
      }));
      ok(q.on === 'land' && q.port === name, `${name}: he is ashore`);
      ok(!q.boat, `${name}: the boat is out of the picture`);
      ok(q.dark === 0, `${name}: light again`);
      ok((await pip())[0] === 'land' && (await pip())[1] < 90, `${name}: Pip came along`);
      await shot(name.split(' ').pop().toLowerCase());
      if (name === places[2][0]) {
        /* a long way along the quay, then home by the sign */
        await E(() => (game.player.x = 200));
        await wait(700);
        await settle();
        ok((await E(() => nearbyAction()?.s)) !== 'Back aboard', 'the plank is far');
      } else {
        /* back by the plank itself */
        await tap(await E(() => ASHORE.plank().land), 612, true);
        for (let i = 0; i < 60 && (await on()) === 'land'; i++) await wait(100);
        await idle();
        ok((await on()) === 'ship', `${name}: back by the plank`);
        continue;
      }
      await aboard();
      ok((await on()) === 'ship', `${name}: back by the sign`);
      ok((await pip())[0] === 'ship', `${name}: Pip too`);
      const x2 = await E(() => game.player.x);
      ok(x2 > 344 && x2 <= (await E(() => bowX())), 'and he stands on the deck');
    }
    /* a finger that leads him over the plank, and by keys */
    await E(() => {
      Object.assign(game.ship, { x: 0, v: 0, thr: 0 });
      Object.assign(game.player, { on: 'ship', x: 1135, y: 591, room: null, st: 'walk' });
      held.right = true;
    });
    for (let i = 0; i < 40 && (await on()) === 'ship'; i++) await wait(100);
    await E(() => (held.right = false));
    ok((await on()) === 'land', 'he can simply walk over it');
    await E(() => {
      stopTrip();
      game.player.x = ASHORE.plank().land;
      pressed.act = true;
    });
    for (let i = 0; i < 40 && (await on()) === 'land'; i++) await wait(100);
    ok((await on()) === 'ship', 'and E at the plank takes him back');
    /* sailing: no plank; stopped before a short quay: the boat drifts on until one reaches it */
    await E(() => Object.assign(game.ship, { v: 200, thr: 1 }));
    ok(!(await E(() => ASHORE.plank())), 'no plank while the boat moves');
    await E(() => Object.assign(game.ship, { v: 0, thr: 0, x: 7120 }));
    ok(!(await E(() => ASHORE.plank())), 'the quay lies behind the boat');
    for (let i = 0; i < 80 && !(await E(() => ASHORE.plank())); i++) await wait(100);
    ok(await E(() => ASHORE.plank()?.port.name === 'Shell Islet'), 'the boat finds its place at the quay');
    await E(() => Object.assign(game.ship, { x: 3500 }));
    await wait(300);
    ok(await E(() => !ASHORE.plank() && game.ship.x === 3500), 'and stays where it is at sea');
  },
  { save: REPAIRED },
);
