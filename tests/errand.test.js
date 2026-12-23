/* Errands of small friends: the paw, the gap, the climb, the light, two a day, nothing lost half-way, the page, and the two prizes. */
'use strict';
const { test } = require('./helpers');
test('errand', async t => {
  const { ok, eval: E, tap, wait, until, shot, panel, click } = t,
    toast = () => t.page.textContent('#toast'),
    at = (id, dx = -60) =>
      E(
        ([id, dx]) => {
          closeModal();
          const p = ERRAND.PLACES.find(p => p.id === id);
          Object.assign(player, { x: p.x + dx, y: DECK, vx: 0, st: 'walk' });
          CAT.WALK.come();
          PIP.WALK.come();
          speech = null;
        },
        [id, dx],
      ),
    paw = async id => {
      await t.settle();
      const [x, y] = await E(id => {
        const p = ERRAND.PLACES.find(p => p.id === id);
        return [p.x, p.up ? DECK - p.up - 30 : (p.y ?? DECK - 40)];
      }, id);
      await tap(x, y, true);
    },
    done = id => until(id => ERRAND.got(ERRAND.PLACES.find(p => p.id === id)) && !CAT.me.job && !PIP.me.job, id, 20000);

  await E(() => playScene('errand'));
  await E(() => closeModal());
  /* she goes in here and comes out there */
  await at('conch');
  await wait(400);
  await shot('paw');
  await paw('conch');
  ok(await until(() => CAT.me.job && CAT.me.hid > 0.9, null, 9000), 'a touch on the paw, and she is gone from sight');
  ok(await until(() => CAT.me.carry && CAT.me.hid < 0.3, null, 9000), 'she comes out with something in her mouth');
  await shot('carry');
  ok(await done('conch'), 'and brings it');
  ok(/marble|summer/.test(await E(() => speech?.s || '')), 'what it is, is said');
  ok((await t.state()).inv.clam >= 1, 'something useful came with it');
  /* high up */
  await at('arch', -140); // beside him the sign would lie over the paw
  await paw('arch');
  ok(await until(() => CAT.me.y < DECK - 60, null, 9000), 'she climbs');
  await shot('climb');
  ok(await done('arch'), 'and comes down again');
  ok(await until(() => CAT.me.y > DECK - 3 && Math.abs(CAT.me.x - player.x) < 90, null, 9000), 'and walks beside him');
  /* two a day */
  await at('root');
  await paw('root');
  ok(/yawns/.test(await toast()) && !(await E(() => CAT.me.job)), 'two a day are plenty');
  /* the wrong friend */
  await at('m9', -20);
  await E(() => ERRAND.act(ERRAND.PLACES.find(p => p.id === 'm9')));
  ok(/no light/.test(await E(() => speech.s)), 'without the crab the scratches stay scratches');

  /* the crab and his light */
  await E(() => playScene('scratch'));
  await E(() => closeModal());
  await at('m7');
  await wait(300);
  await paw('m7');
  ok(await until(() => PIP.me.beam === 1, null, 9000), 'his lantern grows');
  await wait(900);
  await shot('light');
  ok(await done('m7'), 'a picture, and a word under it');
  ok(
    /only/.test(await E(() => speech.s)) && /… … … … … … only/.test(await E(() => ERRAND.words())),
    'one word of nine',
  );
  /* called away half-way: nothing is lost */
  await at('m8');
  await paw('m8');
  await until(() => PIP.me.job, null, 4000);
  await E(() => PIP.WALK.come());
  ok(await E(() => ERRAND.got(ERRAND.PLACES.find(p => p.id === 'm8')) && !PIP.me.job && !PIP.me.beam), 'interrupted, and still found'); // prettier-ignore

  /* every place can be reached and is sent to; the last one brings the prize */
  const bad = await E(() => {
    const L = [];
    for (const p of ERRAND.PLACES) {
      if (![[-640, 3070], [-8360, -6800], [7410, 8290]].some(([a, b]) => p.x > a - 45 && p.x < b + 45)) L.push(p.id + ' stands in the sea'); // prettier-ignore
      if (p.line && p.line.length > 120) L.push(p.id + ' is long');
    }
    return L;
  });
  ok(!bad.length, 'every place is on land: ' + bad);
  await E(() => {
    DAY.state.err = { day: 0, n: 0, got: Object.fromEntries(ERRAND.PLACES.filter(p => p.id !== 'm9').map(p => [p.id, 1])) }; // prettier-ignore
    DAY.state.n++;
  });
  await at('m9');
  await E(() => ERRAND.send(ERRAND.PLACES.find(p => p.id === 'm9')));
  ok(await until(() => /This light was never mine\. I only carried it\./.test($('mBody').textContent), null, 20000), 'nine words, one sentence'); // prettier-ignore
  ok(await E(() => DECOR.stock('cutlamp') === 1), 'and a lamp');
  await click('#mClose');
  await E(() => DAY.journal('finds'));
  ok(/9 of 9/.test(await panel()) && /spectacles/.test(await panel()), 'the page in the logbook');
  await wait(300);
  await shot('page');

  /* the prizes on a wall and a table, in the evening */
  await E(() => {
    closeModal();
    sandGo('bedroom1');
    const L = DECOR.list(player.room);
    L.splice(
      L.findIndex(o => o.i === 'painting'),
      1,
    );
    L.push({ i: 'lostshelf', x: 250, y: 96 }, { i: 'cutlamp', x: 214, y: 0 });
    world.hour = 20;
  });
  await t.settle();
  await wait(500);
  await shot('prizes');

  /* a longer day: only the clock is slower */
  const ran = async v => {
    await E(v => (closeModal(), setSetting('day', v)), v);
    const a = await E(() => [world.hour, time]);
    await wait(1500);
    const b = await E(() => [world.hour, time]);
    return (b[0] - a[0]) / (b[1] - a[1]);
  };
  const one = await ran('1'),
    two = await ran('2');
  ok(Math.abs(one / two - 2) < 0.1, `twice as long a day: ${(one / two).toFixed(2)}`);
});
