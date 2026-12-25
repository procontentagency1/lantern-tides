/* The gangplank and the wheel beside it (docs/PLAN.md, A5): each is as large as a thumb, and a finger on one never does the other. */
'use strict';
const { test, REPAIRED } = require('./helpers');
test(
  'gangplank',
  async t => {
    const { ok, eval: E, tap, wait, idle, shot, until } = t,
      on = () => E(() => game.player.on),
      /* back on deck, a few steps from the wheel */
      reset = (x = 1000) =>
        E(x => {
          stopTrip();
          Object.assign(game.player, { on: 'ship', x, y: 591, room: null, st: 'walk', vx: 0 });
        }, x),
      px = n => E(n => (n * screenW) / innerWidth / scale, n);
    await wait(600);
    ok((await E(() => game.ship.x)) === 0, 'a boat at rest by the quay is not moved');
    await shot('plank');
    const size = await E(() => {
      const css = (innerWidth * scale) / screenW,
        [x0, , x1] = BOAT_ART.at.gangplank;
      return { picture: (x1 - x0) * css, css };
    });
    ok(size.picture >= 40, 'the plank is about twice as long as it was: ' + size.picture.toFixed(0) + ' pixels');

    const bow = await E(() => bowX() + ASHORE.plank().side * 0),
      spots = [
        ['its middle', bow + 56, 560],
        ['its far end', bow + 92, 570],
        ['ten pixels under it', bow + 56, 609 + (await px(10))],
      ];
    for (const [what, x, y] of spots) {
      await reset();
      await wait(300);
      await tap(x, y);
      await until(() => game.player.on === 'land', null, 8000).catch(() => {});
      ok((await on()) === 'land', `a tap on ${what} takes him ashore`);
      await idle();
    }
    for (const [what, dx] of [['the middle of the wheel', 19], ['the right edge of the wheel', 45]]) {
      await reset();
      await wait(300);
      await tap((await E(() => helmX())) + dx, 548);
      await until(() => game.player.st === 'helm', null, 8000).catch(() => {});
      ok((await on()) === 'ship' && (await E(() => game.player.st)) === 'helm', `a tap on ${what} takes the helm, not the plank`);
      await idle();
    }
    /* with the raft behind the stern, the plank goes out from its end */
    await reset();
    await E(() => {
      DAY.state.raft = { st: 2, day: 1, off: [], field: Array(8).fill(null) };
      const b = ISLE.moorings(PORTS[2])[1];
      Object.assign(game.ship, { x: b - bowX() - 20, v: 0, thr: 0 }); // the bow past the end of the quay
      shipDirty = true;
    });
    await wait(600);
    const p = await E(() => ASHORE.plank() && { side: ASHORE.plank().side, x: ASHORE.plank().x });
    if (p && p.side < 0) {
      await shot('raft');
      for (const [what, dx, y] of [['its middle', 56, 560], ['its far end', 92, 570]]) {
        await reset(400);
        await wait(300);
        await tap(p.x - dx, y);
        await until(() => game.player.on === 'land', null, 10000).catch(() => {});
        ok((await on()) === 'land', `beyond the raft, a tap on ${what} takes him ashore`);
        await idle();
      }
    } else ok(false, 'the plank goes out from the raft: ' + JSON.stringify(p));
  },
  { save: REPAIRED },
);
