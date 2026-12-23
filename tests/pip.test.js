/* Pip: the scratching pot, the first meal, following, staying, and what he leaves in the morning. */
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
  ok(/heavier/.test(await toast()), 'before the first harvest it is only an old pot');
  /* the first radish wakes him */
  const trough = await t.thing('greenhouse', 'trough');
  await tap(trough.x - 55, trough.y);
  await idle();
  ok((await state()).inv.radish === 2, 'the first two radishes');
  ok(await until(() => game.DAY.state.pip.st === 1), 'something scratches');
  ok(/old pot/.test(await goal()) || (await until(() => /old pot/.test(document.getElementById('goalS').textContent))), 'the star says where'); // prettier-ignore
  await use('greenhouse', 'pippot');
  await wait(500);
  await shot('eyes');
  ok(await until(() => !document.getElementById('modal').hidden), 'he comes out and the page opens');
  await shot('page');
  ok(/Knock first/.test(await panel()), 'the writing in the pot');
  await click('#mClose');
  await wait(400);
  await shot('out');
  ok(/to eat/.test(await goal()), 'the star asks for food');
  await tapPip();
  ok(/then at the sea/.test(await toast()), 'without kelp he looks at the sea');
  ok(await E(() => !!game.DAY.wantedNear(760)), 'kelp is adrift within sight');
  await E(() => game.DAY.give('kelp', 3));
  await wait(300);
  await tapPip();
  ok(await until(() => game.DAY.state.pip.st === 3), 'he eats, and is a friend');
  ok((await state()).inv.kelp === 2, 'one kelp is gone');
  await wait(2200);
  await shot('lit');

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
  ok(chip === 'Stay here', `the label offers to stay (${chip})`);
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

  /* a voyage from before Pip */
  const old = await open(t.device, REPAIRED);
  ok(await old.eval(() => game.DECOR.list(game.ship.rooms.find(r => r.t === 'greenhouse')).some(o => o.i === 'pippot')), 'an old voyage gets its pot'); // prettier-ignore
  await old.enter('greenhouse');
  ok(await old.until(() => game.DAY.state.pip.st === 1), 'and hears him on the next visit');
});
