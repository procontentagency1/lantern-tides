/* The longest fish (js/contest.js): on the twelfth day, for everybody, and a save loaded again changes nothing. */
'use strict';
const { test, REPAIRED } = require('./helpers');
test(
  'contest',
  async t => {
    const { ok, eval: E, click, until, shot, wait } = t;
    await E(() => {
      for (const k of Object.keys(TOWNSFOLK)) DAY.state.folk[k] = { met: 1, day: 0, n: 0, said: {}, p: 0 };
      Object.assign(DAY.state, { n: 12, coins: 10 });
      FISH.give(1);
      world.hour = 10.2;
      Object.assign(player, { on: 'land', room: null, st: 'walk', x: CONTEST.TABLE, y: DECK, dir: 1 });
    });
    ok(await E(() => [...Array(60)].map((_, i) => i + 1).filter(d => CONTEST.day(d)).join() === '12,40'), 'once a season'); // prettier-ignore
    ok(
      await until(() => Math.abs(PEOPLE.who('percy').x - CONTEST.TABLE) < 80, null, 25000),
      'Percy stands at the table',
    );
    await wait(500);
    await shot('table');
    ok(/longest fish/i.test(await E(() => CONTEST.goal())), 'the list says so');
    const a = await E(() => JSON.stringify([11, 13, 15.9].map(h => CONTEST.table(h))));
    await E(() => (saveGame(), loadGame()));
    ok(a === (await E(() => JSON.stringify([11, 13, 15.9].map(h => CONTEST.table(h))))), 'loaded again, everybody has the same fish'); // prettier-ignore
    await E(() => {
      world.hour = 13;
      Object.assign(player, { on: 'land', room: null, x: CONTEST.TABLE, y: DECK });
      CONTEST.caught('glassfin', 12);
    });
    ok(await E(() => CONTEST.S().cm === 12 && !CONTEST.due()), 'a small fish counts too');
    await E(() => CONTEST.caught('puffcod', 34));
    await E(() => CONTEST.caught('puffcod', 20));
    ok(await E(() => CONTEST.S().cm === 34 && CONTEST.place() === 1), 'the longest one stays');
    await E(() => CONTEST.board());
    await shot('board');
    ok((await t.page.$$('#modal .fishes li')).length === 5, 'five names on the board');
    await E(() => {
      closeModal();
      world.hour = 16.1;
    });
    ok(await E(() => CONTEST.due()), 'at four the prize waits');
    await until(() => !!nearbyAction(), null, 3000);
    await E(() => CONTEST.board());
    await shot('first');
    ok(await E(() => DAY.state.coins === 160 && DAY.state.inv.s_berry === 2 && CONTEST.S().wins === 1), 'first: coins, seeds'); // prettier-ignore
    ok(await E(() => DECOR.stock('rosette') === 1), 'and a ribbon to hang up');
    await E(() => closeModal());
    ok(await E(() => (CONTEST.due(), !CONTEST.due())), 'once');

    /* he went to bed instead: Percy keeps it */
    await E(() => {
      Object.assign(DAY.state, { n: 40 });
      world.hour = 11;
      CONTEST.caught('glassfin', 9);
    });
    await wait(200);
    await E(() => {
      DAY.state.n = 41;
      world.hour = 9;
      greet({ ...PEOPLE.who('percy') });
    });
    ok(await E(() => DAY.state.inv.pie === 1 && !CONTEST.due()), 'a day later the pie is still there');
    void click;
  },
  { save: REPAIRED },
);
