/* The sandbox, "Set up": any part of the voyage, put the way one wants it. */
'use strict';
const { test, REPAIRED } = require('./helpers');
test(
  'sandbox-set',
  async t => {
    const { ok, eval: E } = t,
      open = async tab => {
        await t.click('#bSand');
        await t.click(`button[data-a="tab ${tab}"]`);
      };
    await t.click('#mClose');
    /* any part of the voyage, put the way one wants it */
    const set = async a => {
      await open('state');
      await t.click(`button[data-a="${a}"]`);
      if (!(await E(() => document.getElementById('modal').hidden))) await t.click('#mClose');
    };
    await set('raft clear');
    ok(await E(() => RAFT.here() && !RAFT.left().length && player.x < sternX), 'the raft cleared, and he stands on it');
    await set('raft hen');
    ok(await E(() => RAFT.whole() && HEN.stands()), 'the raft whole, with a coop');
    await set('friend pip');
    ok(await E(() => PIP.WALK.follows() && !CAT.WALK.follows()), 'Pip comes along');
    await set('hearts 4');
    ok(await E(() => FRIENDS.hearts('mira') === 4), 'four hearts with everybody');
    await set('rod 1');
    ok(
      await t.until(() => FISH.can() && FISH.shadows.some(o => o.a > 0.3), null, 9000),
      'a rod in his hand, and he stands where fish are',
    );
    ok(
      await E(() => FISH.near(player.x + ship.x + 40, KEEL + 60) && FISH.st === 'cast'),
      'a touch anywhere on the water casts to the nearest shadow',
    );
    await E(() => FISH.stop(''));
    await open('day');
    await t.click('button[data-a="date 12"]');
    ok(await E(() => DAY.state.n === 12), 'any day of the season');
    await t.click('#mClose');
  },
  { save: REPAIRED, query: '?sandbox' },
);
