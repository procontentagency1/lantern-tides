/* Pip: the empty pot, the pool on Shell Islet, the first meal, following, staying, and what he leaves in the morning. */
'use strict';
const { test, REPAIRED } = require('./helpers');
test('pip', async (t, open) => {
  const { ok, eval: E, click, panel, state, tap, idle, wait, enter, use, shot, until } = t,
    goal = () => t.page.textContent('#goalS'),
    pip = async () => (await state()).pip,
    toast = () => t.page.textContent('#toast');
  const tapPip = async () => {
    await until(() => !game.PIP.me.pace);
    await t.settle();
    const q = await E(() => [game.PIP.me.x, game.PIP.me.y - 12, game.PIP.me.on === 'land']);
    await tap(...q);
    await idle();
  };
  await click('#mClose');
  await enter('greenhouse');
  await use('greenhouse', 'pippot');
  ok(/Knock first.*Nobody/.test(await toast()), 'the old pot is empty, and has a name in it');
  ok(await E(() => /Who is Pip/.test(STORY.page())), 'and leaves a question in the logbook');

  /* the pool on Shell Islet: the other half of the map, and he sits beside it */
  await E(() => {
    Object.assign(DAY.state, { kitchen: 3, n: 6, cat: { st: 1, k: 'ink', name: 'Pickle', pet: 6, home: null } });
    Object.assign(DAY.state.seen, { harvest: 1, water: 1 });
    Object.assign(STORY.fresh() || DAY.state.story, {
      did: { ...DAY.state.story.did, shadow: 1, penny: 2, map: 3, song: 4 },
    });
    world.hour = 9;
    CAT.settle();
    PIP.settle();
  });
  ok(await E(() => DAY.state.pip.st === 0 && !PIP.box('land')), 'before that nobody is there');
  await E(() => {
    sandGo('shell');
    Object.assign(player, { x: SHELLS.POOL + 58 });
    STORY.tell('whole');
  });
  ok(/lantern that is out/.test(await panel()), 'something red beside the pool');
  await click('#mClose');
  await wait(500);
  await shot('found');
  ok(/hungry/.test(await goal()) || (await until(() => /hungry/.test(document.getElementById('goalS').textContent))), 'the star says what he needs'); // prettier-ignore
  await tapPip();
  ok(/three letters/i.test(await toast()), 'the lantern says his name');
  await E(
    () =>
      nearbyAction &&
      SHELLS.spots()
        .find(o => /Look into/.test(o.s))
        .f(),
  );
  ok((await state()).inv.kelp === 1, 'there is kelp in the pool');
  await tapPip();
  ok(await until(() => DAY.state.pip.st === 3), 'he eats, and is a friend');
  ok(await E(() => /in the pool on Shell Islet, and he knocks/.test(STORY.page())), 'the question is answered');
  ok(await E(() => PIP.WALK.follows() && !CAT.WALK.follows()), 'he comes along, and the cat goes home');
  await wait(2200);
  await shot('lit');
  await E(() => {
    sandGo('greenhouse');
    game.DAY.give('kelp', 2);
  });
  await wait(500);

  /* he comes along: out of the door, down the ladder */
  const me = await E(() => game.player.room.k);
  await tap((await t.room('greenhouse')).x + 90, (await t.room('greenhouse')).y - 50);
  await idle();
  await t.put({ x: 700 });
  await wait(600);
  const near = () => E(() => Math.hypot(game.PIP.me.x - game.player.x, game.PIP.me.y - game.player.y));
  ok((await near()) < 60, 'set down elsewhere, he is beside me');
  await tap(960, 585);
  await idle();
  await wait(900);
  ok((await near()) < 75, `he walks along (${Math.round(await near())})`);
  await tap((await t.room('ladder')).x + 27, 591 - 158 - 60);
  await idle();
  ok(
    await until(() => game.player.y < 440 && Math.abs(game.PIP.me.y - game.player.y) < 20, 0, 6000),
    'he climbs the ladder',
  );
  await shot('deck');

  /* stay, and follow again */
  await enter('kitchen');
  const from = await E(() => [Date.now(), Math.round(game.PIP.me.x), Math.round(game.PIP.me.y), game.PIP.me.room]),
    came = await until(() => game.PIP.me.room === 'kitchen1', 0, 6000);
  if (process.env.V) console.log('  he came after', (await E(() => Date.now())) - from[0], 'ms, from', from.slice(1));
  ok(came, 'he comes into the room');
  await E(() => (game.DAY.state.pip.fed = game.DAY.state.n));
  ok(
    await E(() => {
      DAY.give('glass');
      BAG.hold('glass');
      Object.assign(PIP.me, { x: player.x + 20, y: player.y });
      const o = PIP.nearby();
      o?.f();
      BAG.hold('glass');
      return /Show Pip/.test(o?.s) && DAY.has('glass') > 0;
    }),
    'he is shown what the hero holds, and hands it back',
  );
  await tapPip();
  await wait(300);
  const chip = await E(() => nearbyAction()?.s);
  ok(chip === 'Pip: stay here', `the label offers to stay (${chip})`);
  await E(() => nearbyAction().f());
  ok((await pip()).home?.k === 'kitchen1', 'the kitchen is his home now');
  await t.put({ x: 700 });
  await wait(700);
  ok(await E(() => game.PIP.me.room === 'kitchen1'), 'he stays there');

  /* the first breakfast always brings something */
  await E(() => {
    game.DAY.state.pip.home = null;
    game.DAY.dawn(false);
  });
  await wait(300);
  ok(/Pip left something/.test(await panel()), 'the morning tells of a find');
  await click('#mClose');
  await wait(500);
  await shot('gift');
  const k = (await pip()).gift,
    had = (await state()).inv[k] || 0,
    q = await E(() => {
      const r = game.ship.rooms.find(r => r.t === 'bedroom'),
        Z = game.DECOR.zone(r);
      return [Z.x0 + game.DECOR.list(r).find(o => o.i === 'bed').x - 6, 591 - 158 * r.s - 12];
    });
  await tap(...q);
  await idle();
  const s = await state();
  ok(!s.pip.gift && (s.inv[k] || 0) === had + 1, `it is mine now (${k})`);
  /* never more than three breakfasts for nothing */
  const dry = await E(() => {
    const S = game.DAY.state,
      was = Math.random;
    Math.random = () => 0.99;
    let n = 0;
    S.pip.gift = null;
    S.pip.dry = 0;
    while (n < 9 && !S.pip.gift) {
      S.pip.fed = S.n++;
      game.PIP.dawn();
      n++;
    }
    S.pip.gift = null;
    S.pip.fed = 0;
    game.PIP.dawn();
    Math.random = was;
    return [n, S.pip.gift];
  });
  ok(dry[0] === 4 && !dry[1], `with bad luck the fourth breakfast is certain, without breakfast nothing (${dry})`);

  /* a voyage in which he was still under the pot */
  const old = await open(t.device, { ...REPAIRED, life: { ...REPAIRED.life, pip: { st: 1 } } });
  ok(await old.eval(() => DECOR.list(ship.rooms.find(r => r.t === 'greenhouse')).some(o => o.i === 'pippot') && DAY.state.pip.st === 0), 'an old voyage gets its pot, and he waits on the islet'); // prettier-ignore
});
