/* Inside the houses of Lantern Harbor: in by the door, trade at the counter, out again to the same spot; and what happens when a shop is shut or empty. */
'use strict';
const { test, REPAIRED } = require('./helpers');
test(
  'indoors',
  async t => {
    const { ok, eval: E, wait, ashore, state, panel, click, shot, tap, idle, settle, goIn, act } = t;
    const act_ = async () => {
      await E(() => perform(nearbyAction()));
      await idle();
    };
    await ashore();
    await E(() => {
      world.hour = 10;
      PEOPLE.settle();
      Object.assign(game.DAY.state, { coins: 200, inv: { radish: 2 } });
    });
    await goIn('marisol');
    ok(await E(() => PEOPLE.who('marisol').x === INDOORS.now().x0 + INDOORS.now().at), 'Marisol stands at her counter');
    ok(
      await E(() => /Trade with Marisol/.test(nearbyAction()?.s)),
      'he came to the counter by himself, and one touch trades',
    );
    ok(
      await E(() => {
        const s = (innerHeight / 898) * camera.z,
          q = INDOORS.frame(INDOORS.now());
        return innerHeight / 2 + (q.y - camera.y) * s > -4 && innerHeight / 2 + (DECK - camera.y) * s < innerHeight;
      }),
      'the room is seen from beam to floor',
    );
    await shot('shop');
    await tap(await E(() => PEOPLE.who('marisol').x), 520, true);
    await idle();
    ok(/Marisol’s/.test(await panel()), 'a finger on her opens the trade');
    if (await E(() => !!document.querySelector('[data-a="tab sell"]'))) await click('[data-a="tab sell"]');
    await act('sell radish');
    ok((await state()).inv.radish === 1 && (await state()).coins > 200, 'selling works inside');
    await click('#mClose');
    await tap(await E(() => INDOORS.now().x0 + 452), 520, true);
    await idle();
    ok(/seeds/i.test(await panel()), 'the seed drawers open the seeds');
    await click('#mClose');
    ok(await E(() => STAGE.sheets.every(q => !['sea', 'town', 'ship'].includes(q.name) || !q.where?.({}))), 'the world outside is not painted meanwhile'); // prettier-ignore

    /* a guest, and the clock */
    await E(() => {
      PEOPLE.put('otto', 700, 1);
      PEOPLE.keep(PEOPLE.who('otto'), 'marisol', 500);
      INDOORS.again();
    });
    ok(
      await E(() => INDOORS.has(PEOPLE.who('otto')) && PEOPLE.who('otto').x > INDOORS.now().x0),
      'whoever is in the shop is seen in the shop',
    );
    const h = await E(() => world.hour);
    await wait(600);
    ok((await E(() => world.hour)) > h, 'time goes on');
    await E(() => (world.hour = 20));
    await wait(700);
    ok(await E(() => INDOORS.seller(INDOORS.now())?.id === 'marisol'), 'she waits until he has gone, late as it is');
    await shot('evening');

    /* out by the inner door */
    await E(() => (player.x = INDOORS.now().x0 + 120));
    await settle();
    await tap(await E(() => INDOORS.now().x0 + INDOORS.now().door), 520, true);
    await t.until(() => !INDOORS.now() && !fade, 0, 20000);
    await wait(900);
    ok(await E(() => Math.abs(player.x - TOWN.doors.marisol.x) < 4), 'he comes out where he went in');
    ok(await E(() => PEOPLE.lives.every(q => q.x < 30000)), 'nobody is left behind in the picture of the room');
    ok(await E(() => TOWN.doors.marisol.open < 0.05), 'the door falls shut');
    await E(() => perform(nearbyAction()));
    await idle();
    ok(await E(() => !INDOORS.now() && /Seven to seven/.test(speech?.s)), 'after seven the shop is shut');

    /* the workshop: with and without Tobi */
    await E(() => {
      world.hour = 10;
      PEOPLE.settle();
      PEOPLE.put('tobi', 900, 1);
    });
    await goIn('netloft');
    ok(await E(() => INDOORS.now().n === 'netloft' && !INDOORS.seller(INDOORS.now()) && nearbyAction()?.s === 'Wood and scrap'), 'Tobi is out: the tin takes the coins'); // prettier-ignore
    await act_();
    const c = (await state()).coins;
    await act('buy wood');
    ok((await state()).inv.wood === 1 && (await state()).coins < c, 'and wood can be bought');
    await click('#mClose');
    await E(() => {
      PEOPLE.keep(PEOPLE.who('tobi'), 'netloft', 500);
      INDOORS.again();
    });
    await wait(200);
    ok(await E(() => /Trade with Tobi/.test(nearbyAction()?.s)), 'with Tobi in, he is the one to ask');
    await shot('workshop');
    for (const x of [84, 190, 410]) {
      await E(x => {
        speech = null;
        Object.assign(player, { x: INDOORS.now().x0 + x, vx: 0 });
      }, x);
      await settle();
      await act_();
      ok(await E(() => !!speech), `the thing at ${x} answers`);
    }
    ok(await E(() => PIP && Math.abs(PIP.x ?? player.x) < 1e6), 'Pip is somewhere');

    /* straight home */
    await t.aboard();
    ok(await E(() => player.on === 'ship' && !INDOORS.now()), 'the sign with the boat leads home from inside');
  },
  { save: REPAIRED },
);
