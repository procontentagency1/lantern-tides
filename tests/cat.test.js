/* Wren's cat: two eyes behind the plants, a tin of sardines, her fur and her name, following, a fish, and one friend at a time. */
'use strict';
const { test, REPAIRED } = require('./helpers');
test('cat', async (t, open) => {
  const { ok, eval: E, click, panel, state, tap, idle, wait, enter, shot, until } = t,
    toast = () => t.page.textContent('#toast'),
    goal = () => t.page.textContent('#goalS');
  const touch = async () => {
    await until(() => !game.CAT.me.pace);
    await t.settle();
    await tap(...(await E(() => [game.CAT.me.x, game.CAT.me.y - 14, game.CAT.me.on === 'land'])));
    await idle();
  };
  await click('#mClose');
  await E(() => Object.assign(DAY.state.cat, { k: '', name: '' })); // as in a voyage from before the first pages: chosen here
  await enter('greenhouse');
  await shot('eyes');
  await touch();
  ok(/You first/.test(await toast()), 'before the harvest there are only two eyes');
  await tap((await t.thing('greenhouse', 'trough')).x - 55, (await t.thing('greenhouse', 'trough')).y);
  await idle();
  ok(await until(() => /Two eyes/.test(document.getElementById('goalS').textContent)), 'then the star speaks of her');
  await touch();
  ok(await until(() => !document.getElementById('modal').hidden, null, 6000), 'she eats, and comes into the light');
  await wait(400);
  await shot('choose');
  await click('#modal [data-a="coat calico"]');
  ok(
    (await state()).cat.k === 'calico' && (await t.page.inputValue('#catName')) === 'Patches',
    'another fur, another name',
  );
  await t.page.fill('#catName', 'Mo<b>');
  await click('#modal [data-a="coat ink"]');
  ok((await t.page.inputValue('#catName')) === 'Mob', 'a name of his own stays');
  await click('#modal [data-a="yes"]');
  const s = (await state()).cat;
  ok(s.st === 1 && s.name === 'Mob' && s.k === 'ink' && !s.home, 'she is his cat, and comes along');
  await shot('friend');

  /* the longer goals, folded under the star */
  await E(() => {
    DAY.state.seen.water = 1;
    showSlip('goal', 60);
  });
  await wait(400);
  ok((await t.page.textContent('#sides')) === '2 more', 'two longer goals, folded');
  await click('#sides');
  ok(/raft/.test(await t.page.textContent('#sides')) && (await t.page.$$('#sides span')).length === 2, 'and opened');
  await shot('sides');
  await click('#sides');
  await E(() => (slips.goal.t = 0));

  /* out of the door, down the ladder */
  const g = await t.room('greenhouse');
  await tap(g.x + 90, g.y - 50);
  await idle();
  await t.put({ x: 700 });
  await wait(500);
  await tap(960, 585);
  await wait(500);
  await shot('walk');
  await idle();
  await wait(900);
  ok(await E(() => Math.abs(CAT.me.x - player.x) < 85), 'she walks along');
  await tap((await t.room('ladder')).x + 27, 591 - 158 - 60);
  await idle();
  ok(await until(() => player.y < 440 && Math.abs(CAT.me.y - player.y) < 20, 0, 6000), 'and up the ladder');

  /* a paw on the ground stays where it is: the stride belongs to the way she goes */
  await until(() => !CAT.me.pace);
  const went = await E(async () => {
    const at = () => [CAT.me.step, Math.hypot(CAT.me.x, CAT.me.y)],
      still = at();
    await new Promise(f => setTimeout(f, 300));
    const stood = at();
    CAT.me.wait = 0;
    player.x += 60; // he is carried a little further, and she goes after him
    await new Promise(f => setTimeout(f, 900));
    return { stood: stood[0] - still[0], went: at()[0] - stood[0], far: Math.abs(at()[1] - stood[1]) };
  });
  ok(went.stood === 0 && (went.far < 4 || went.went > 0.1), 'standing, her legs stand too: ' + JSON.stringify(went));

  /* the page of small friends: home, and along again, from anywhere */
  await E(() => DAY.journal('pets'));
  ok(
    /Walks with you/.test(await panel()) && /Somebody small/.test(await panel()),
    'the logbook knows her, and leaves a place for the other',
  );
  ok(
    await E(() =>
      [...document.querySelectorAll('#mClose, #modal .tabs button')].every(
        b => b.getBoundingClientRect().right <= innerWidth && b.getBoundingClientRect().left >= 0,
      ),
    ),
    'every tab and the way out are on the screen',
  );
  await shot('pets');
  await click('#modal [data-a="go cat"]');
  ok(await E(() => !CAT.WALK.follows()), 'sent home from the logbook');
  await click('#modal [data-a="come cat"]');
  await click('#modal [data-a="scarf cat-rust"]');
  ok(
    (await state()).cat.scarf === 'rust' && (await t.page.$('#modal [data-a="scarf cat-rust"][aria-pressed="true"]')),
    'a scarf, chosen on her page',
  );
  await click('#mClose');
  ok(await until(() => CAT.WALK.follows() && Math.abs(CAT.me.x - player.x) < 90, null, 4000), 'and at his side again');

  /* petting, staying, and a fish */
  await touch();
  ok(
    (await state()).cat.pet === 1 && (await E(() => nearbyAction()?.s)) === 'Mob: stay here',
    'petted, she may be asked to stay',
  );
  await E(() => {
    DAY.give('puffcod', 2);
    BAG.hold('puffcod');
    CAT.me.ask = 0;
  });
  ok(/Give Mob the/.test(await E(() => CAT.nearby()?.s)), 'a fish in his hand is for her');
  await E(() => CAT.nearby().f());
  ok((await state()).cat.fed === 1 && (await state()).inv.puffcod === 1, 'she eats one a day');
  await E(() => {
    BAG.hold('');
    DAY.dawn(false);
  });
  await click('#mClose');
  await E(() => {
    Object.assign(CAT.me, { x: player.x + 30, y: player.y, room: player.room?.k || null, on: 'ship', wait: 9 });
    CAT.nearby().f();
  });
  ok(
    (await state()).cat.finds === 1 && /at your feet/.test(await toast()),
    'the morning after a fish she brings something',
  );

  /* one friend at a time */
  const one = await E(() => {
    Object.assign(DAY.state.pip, { st: 3, fed: DAY.state.n, home: { k: 'greenhouse1', x: 200 } });
    PIP.settle();
    Object.assign(PIP.me, { on: 'ship', room: player.room?.k || null, x: player.x, y: player.y });
    PIP.WALK.option().f();
    return [PIP.WALK.follows(), CAT.WALK.follows(), CAT.S().home?.k];
  });
  ok(one[0] && !one[1] && one[2] === 'bedroom1', `Pip comes along, she goes home (${one})`);
  await enter('bedroom');
  await wait(900);
  await shot('home');
  await E(() => {
    world.hour = 22;
    Object.assign(CAT.me, { still: 9, wait: 0 });
  });
  await wait(3000);
  await shot('asleep');
  ok(
    await until(() => CAT.sleeping(), null, 6000),
    `at night she sleeps by the bed (${await E(() => JSON.stringify([CAT.me, world.hour]))})`,
  );

  /* a voyage from before her */
  const life = { ...REPAIRED.life, pip: { st: 3, fed: 1, home: null } };
  delete life.cat;
  const old = await open(t.device, { ...REPAIRED, life });
  ok(await old.eval(() => DAY.state.cat.st === 0 && PIP.WALK.follows() && CAT.me.room === 'greenhouse1'), 'an old voyage keeps Pip, and she waits'); // prettier-ignore
});
