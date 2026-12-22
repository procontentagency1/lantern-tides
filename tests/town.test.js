/* Lantern Harbor: its people are alive, everything on the square answers, and the birds know when to go. */
'use strict';
const { test, REPAIRED } = require('./helpers');
test(
  'town',
  async (t, open) => {
    const { ok, eval: E, tap, wait, idle, settle, ashore, state, panel, click, shot } = t;
    await E(() => Object.assign(game.player, { x: 640, vx: 0 }));
    await wait(400);
    ok(await E(() => !!ASHORE.sign()), 'before the first time the gangplank says what it is for');
    await ashore();
    const stand = async (x, dir = 1) => {
      await E(([x, dir]) => Object.assign(game.player, { x, dir, vx: 0, st: 'walk' }), [x, dir]);
      await settle();
    };
    const act = async () => {
      await E(() => {
        speech = null;
        perform(nearbyAction());
      });
      await idle();
      return E(() => speech?.s || '');
    };

    /* the people */
    const P = await E(() => PEOPLE.lives.map(q => [q.f.look, q.f.x]));
    ok(P.length === 8, 'eight people stand on the quay');
    ok(await E(() => PEOPLE.lives.every(q => FOLK_ART[q.f.look])), 'and everyone has a row of his own');
    ok(
      await E(() => new Set(Object.values(FOLK_ART).map(q => [q.look.size, q.look.wear.leg, q.look.wear.girth, q.look.wear.broad].join())).size === Object.keys(FOLK_ART).length), // prettier-ignore
      'no two of them are built alike',
    );
    for (const [look, x] of P) {
      await stand(x - 60);
      await wait(700);
      const l = await E(n => PEOPLE.lives.find(q => q.f.look === n).fig.s.yaw, look);
      await stand(x + 60, -1);
      await wait(700);
      const r = await E(n => PEOPLE.lives.find(q => q.f.look === n).fig.s.yaw, look);
      ok(l < -8 && r > 8, `${look} turns to whoever comes by (${l.toFixed(0)}, ${r.toFixed(0)})`);
    }
    await shot('people');
    const kid = P.find(q => q[0] === 'kid')[1];
    await stand(kid - 20);
    await tap(kid, 540, true);
    await idle();
    ok(/ride the boat/.test(await E(() => speech?.s || '')), 'a finger on the kid, and he speaks');

    /* the square */
    await E(() => (game.DAY.state.energy = 30));
    await stand(703);
    await act();
    ok((await state()).energy === 35, 'a drink from the pump gives 5 energy');
    ok(/once|One good drink/.test(await act()) && (await state()).energy === 35, 'once a day');
    await stand(850);
    await act();
    ok(await E(() => HERO.doing === 'sit'), 'he sits down under the tree');
    await E(() => HERO.cancel());
    await stand(648);
    ok((await act()).length > 10, 'the notice board has something to say');
    await stand(1014);
    await act();
    ok(await E(() => TOWN.guest > 0), 'somebody looks out of the round window at Mira’s');
    await stand(1505);
    ok(/Guild/.test(await act()), 'the brass plate can be read');

    /* the birds */
    await E(() => TOWN.BIRDS.forEach(b => ((b.st = 'walk'), (b.y = 0))));
    const bird = await E(() => TOWN.BIRDS[0].x);
    await stand(bird - 160);
    const [bx] = await E(() => [TOWN.BIRDS[0].x]);
    ok(await E(x => TOWN.tap(x, 581), bx), 'a finger on a pigeon');
    await wait(500);
    ok(await E(() => TOWN.aloft().length > 0), 'sends it up');

    /* at night the lamps burn */
    await E(() => (world.hour = 21));
    await wait(500);
    ok(await E(() => TOWN.lamps.length > 8 && TOWN.windows().length > 5), 'lamps and windows shine at night');
    await shot('night');

    /* the boat hides the town, not the other way round */
    ok(
      await E(() => {
        const at = n => STAGE.sheets.findIndex(q => q.name === n);
        return at('quay') < at('boat') && at('folk-kid') < at('boat') && at('hero-land') > at('folk-kid');
      }),
      'the quay lies behind the boat, and he walks in front of the people',
    );
  },
  { save: REPAIRED },
);
