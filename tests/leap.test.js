/* Reasons to jump (js/leap.js): the same prize for a touch and for a jump by hand, and no jump where nothing is. */
'use strict';
const { test, REPAIRED } = require('./helpers');
test(
  'leap',
  async t => {
    const { ok, eval: E, page } = t,
      key = async (k, ms) => {
        await page.keyboard.down(k);
        await t.wait(ms);
        await page.keyboard.up(k);
      },
      stand = x => E(x => (stopTrip(), Object.assign(player, { x, y: DECK, vx: 0, vy: 0, dir: 1, ground: true })), x),
      ground = () => t.until(() => player.ground && !trip, null, 9000),
      has = k => E(k => DAY.state.inv[k] || 0, k);
    await E(() => {
      Object.assign(DAY.state, { n: 6, page: true });
      Object.assign(player, { on: 'land', room: null, st: 'walk', x: 760, y: DECK });
      PEOPLE.frozen = true;
      for (const q of PEOPLE.lives) PEOPLE.put(q.id, 2300); // nobody’s sign in the way
    });
    await stand(760);
    await t.wait(1500); // the camera comes in
    await t.tap(740, 585, true);
    await t.idle();
    await stand(760);

    /* the wind: once by touch, once by hand */
    const wind = k => E(k => Object.assign(LEAP.blow(k), { x: player.x + 30, y: DECK - 150, v: 0 }) && 0, k);
    await wind('s_mystery');
    await t.shot('wind');
    await t.settle();
    await E(() => (LEAP.gift.x = player.x + 60));
    let at = await E(() => [LEAP.gift.x, LEAP.gift.y]);
    await t.tap(...at, true);
    ok(
      await t.until(() => !LEAP.gift && DAY.state.inv.s_mystery === 1, null, 4000),
      'a touch: he leaps, and has the seed',
    );
    await ground();
    await wind('goldleaf');
    await key('Space', 260);
    ok(await t.until(() => !LEAP.gift && DAY.state.inv.goldleaf === 1, null, 4000), 'a jump by hand gives the same');
    await ground();
    await E(() => Object.assign(LEAP.blow('feather'), { x: camera.x + viewW / 2 + 40, v: 60 }) && 0);
    ok(await t.until(() => !LEAP.gift, null, 5000), 'what is missed drifts on');
    ok(!(await has('feather')), 'and costs nothing');

    /* wind bells: three touches, and the wind answers */
    await E(() => (DAY.state.leap.got = []));
    await stand(600); // away from the bench, whose sign hangs before the first bell
    for (const i of [0, 1, 2]) {
      const b = await E(i => [LEAP.BELLS[i].x, LEAP.BELLS[i].y], i);
      await t.tap(...b, true);
      ok(await t.until(i => LEAP.BELLS[i].rung > 0 || LEAP.gift, i, 5000), 'bell ' + (i + 1) + ' rings');
      await ground();
    }
    ok(await t.until(() => !!LEAP.gift, null, 2000), 'all three call the wind');
    await t.shot('bells');

    /* the bough, and an awning */
    await stand(1185);
    await E(() => LEAP.gift && (LEAP.gift.x = 1e6));
    await t.tap(...(await E(() => [LEAP.BOUGH.x, 460])), true);
    ok(
      await t.until(() => DAY.state.leap.got.includes('bough') && DAY.state.inv.nut === 1, null, 5000),
      'a nut from the bough',
    );
    await ground();
    await stand(420); // Marisol stands under the middle of it, and people go first
    await t.wait(700);
    await t.tap(256, 470, true);
    ok(await t.until(() => LEAP.row >= 1, null, 5000), 'a touch on the awning: he lands on it');
    ok(await t.until(() => player.y < DECK - 240, null, 2000), 'and flies higher than he can jump');
    await t.shot('awning');
    await ground();
    ok(await t.until(() => LEAP.row === 0 && player.ground && player.y === DECK, null, 3000), 'he comes down safely');

    /* the sky is only sky */
    await t.tap(420, 380, true);
    await t.wait(400);
    ok(await E(() => player.ground), 'a touch on the sky makes nobody jump');

    /* the children, and a friend */
    await E(() => (stopTrip(), PEOPLE.put('kiki', player.x + 70, -1)));
    await key('Space', 200);
    ok(await t.until(() => PEOPLE.lives.find(q => q.id === 'kiki').rise > 6, null, 3000), 'Kiki jumps along');

    /* a mystery seed says what it is when it sprouts */
    await E(() => (DAY.state.beds[0] = { c: 'pea', d: 0, w: true, q: 1 }));
    await E(() => DAY.dawn(false));
    ok(await E(() => !('q' in DAY.state.beds[0]) && /mystery seed has sprouted: sea peas/.test($('modal').textContent)), 'the seed has told what it is'); // prettier-ignore
  },
  { save: REPAIRED },
);
