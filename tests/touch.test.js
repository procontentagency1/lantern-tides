/* Fingers: tap, hold, swipe, pinch, the lever, and dragging a room. */
'use strict';
const { test, REPAIRED } = require('./helpers');
test(
  'touch',
  async t => {
    const { ok, eval: E, wait, idle, tap, toScreen } = t,
      cdp = await t.page.context().newCDPSession(t.page),
      finger = (type, points = []) =>
        cdp.send('Input.dispatchTouchEvent', { type, touchPoints: points.map(([x, y], id) => ({ x, y, id })) }),
      me = () => E(() => ({ x: game.player.x, y: Math.round(game.player.y), st: game.player.st }));
    await t.press([t.view.width / 2, t.view.height * 0.9]); // the very first tap only brings the camera in
    await wait(900);
    await t.put({ x: 640 });
    await tap(733, 380);
    await idle();
    ok((await me()).y === 433, 'a tap above the ladder climbs up ' + JSON.stringify(await me()));
    await tap(733, 520);
    await idle();
    ok((await me()).y === 591, 'and down again');
    await t.settle();
    let q = await toScreen(733, 380);
    await finger('touchStart', [q]);
    await wait(2600);
    await finger('touchEnd');
    ok((await me()).y < 591, 'holding above the ladder climbs');
    await t.put({ x: 640, vx: 0 });
    await t.settle();
    const x0 = (await me()).x;
    await finger('touchStart', [[t.view.width - 20, t.view.height * 0.6]]);
    await wait(900);
    await finger('touchEnd');
    ok((await me()).x > x0 + 40, 'holding to the right walks right');
    await wait(500);
    const at = [t.view.width / 2, t.view.height * 0.55];
    await finger('touchStart', [at]);
    for (const d of [20, 45, 70]) await finger('touchMove', [[at[0], at[1] - d]]);
    const jumped = await t.until(() => game.player.y < 560, null, 2500);
    await finger('touchEnd');
    ok(jumped, 'a swipe up jumps');
    await wait(700);
    const z = () => E(() => game.camera.z),
      z0 = await z(),
      c = [t.view.width / 2, t.view.height * 0.55];
    await finger('touchStart', [
      [c[0] - 40, c[1]],
      [c[0] + 40, c[1]],
    ]);
    for (let i = 1; i < 9; i++) {
      await finger('touchMove', [
        [c[0] - 40 - i * 10, c[1]],
        [c[0] + 40 + i * 10, c[1]],
      ]);
      await wait(16);
    }
    await finger('touchEnd');
    await wait(900);
    ok((await z()) > z0 * 1.1, 'a pinch zooms in');
    await t.put({ x: 1040 });
    await t.settle();
    await tap(1123, 560);
    await idle();
    ok((await me()).st === 'helm', 'a tap on the wheel takes the helm');
    await wait(400);
    const L = await t.page.locator('#lever').boundingBox();
    await finger('touchStart', [[L.x + L.width / 2, L.y + 20]]);
    await finger('touchMove', [[L.x + L.width * 0.8, L.y + 20]]);
    await finger('touchEnd');
    await wait(500);
    ok((await E(() => game.ship.thr)) > 0.4, 'the lever stays where it is left');
    await E(() => {
      game.steer(0);
      game.ship.v = 0;
    });
    await E(() => game.setArrange(true));
    await wait(1200);
    const rooms = () =>
        E(() =>
          game.ship.rooms
            .map(r => r.t + r.c + '/' + r.s)
            .sort()
            .join(' '),
        ),
      before = await rooms(),
      a = await toScreen(560, 500),
      b = await toScreen(890, 500);
    await finger('touchStart', [a]);
    for (let i = 1; i <= 8; i++) {
      await finger('touchMove', [[a[0] + ((b[0] - a[0]) * i) / 8, a[1]]]);
      await wait(16);
    }
    await finger('touchEnd');
    await wait(300);
    ok((await rooms()) !== before, 'two rooms swap places');
  },
  { save: REPAIRED },
);
