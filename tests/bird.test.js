/* The sea parrot (js/bird.js): how she comes, where she sits, and that nothing she carries is ever lost. */
'use strict';
const { test, REPAIRED } = require('./helpers');
test(
  'bird',
  async t => {
    const { ok, eval: E, click, until, shot, wait } = t,
      met = () => E(() => { for (const k of Object.keys(TOWNSFOLK)) DAY.state.folk[k] = { met: 1, day: 0, n: 0, said: {}, p: 0 }; }); // prettier-ignore
    await met();

    /* Auntie Ondo, on the ninth day */
    await E(() => {
      Object.assign(DAY.state, { n: 9, coins: 300 });
      world.hour = 10;
      Object.assign(player, { on: 'land', room: null, st: 'walk', x: 1340, y: DECK, dir: 1 });
      PEOPLE.settle(); // she has walked there already
    });
    ok(await until(() => BIRD.here() && Math.abs(PEOPLE.who('ondo').x - BIRD.CART) < 90, null, 25000), 'Ondo stands beside her cart'); // prettier-ignore
    ok(/stranger/.test(await E(() => BIRD.side())), 'and the list says that somebody is there');
    await shot('ondo');
    await E(() => greet(PEOPLE.who('ondo')));
    await shot('meet');
    await click('#modal [data-a="yes"]');
    ok(await E(() => BIRD.friend() && BIRD.WALK.follows() && !CAT.WALK.follows()), 'the bird comes along, nobody else');

    /* on his shoulder, and beside him */
    ok(await until(() => !BIRD.me.open && Math.abs(BIRD.me.x - player.x) < 14, null, 6000), 'she sits on his shoulder');
    await shot('shoulder');
    await E(() => travel({ land: player.x + 260 }));
    ok(await until(() => BIRD.me.open > 0.9 && player.vx > 60, null, 4000), 'and flies while he goes');
    await shot('flight');
    await until(() => !trip && !BIRD.me.open, null, 9000);

    /* a present */
    await E(() => {
      DAY.give('stew', 1);
      BIRD.page();
    });
    await click('#modal [data-a="at gift"]');
    if (await t.page.$('#modal [data-a="pick stew"]')) await click('#modal [data-a="pick stew"]');
    await shot('present');
    await click('#modal [data-a="to marisol"]');
    ok(await E(() => !DAY.state.inv.stew && DAY.state.bird.job.id === 'marisol' && BIRD.left() === 1), 'she took it, one flight is left'); // prettier-ignore
    ok(await until(() => BIRD.me.away === 1, null, 5000), 'and is gone');
    ok(await E(() => FRIENDS.rec('marisol').p > 0 && FRIENDS.rec('marisol').gift === 9 && !FRIENDS.mayGive('marisol')), 'it counts as today’s present'); // prettier-ignore

    /* saved while she is away: she comes back all the same */
    await E(() => {
      loadGame();
      BIRD.settle();
    });
    await met();
    await E(() => (world.hour += 1.1));
    ok(await until(() => !DAY.state.bird.job, null, 8000), 'an hour later she is back');
    ok(/Marisol’s voice/.test(await t.page.textContent('#toast')), 'and says it in Marisol’s voice');

    /* seeds, and a full bag */
    await E(() => BIRD.page());
    await click('#modal [data-a="at seeds"]');
    await click('#modal [data-a="buy 3"]');
    ok(await E(() => DAY.state.coins < 300 && DAY.state.bird.job.n === 3), 'three packets, paid');
    const k = await E(() => DAY.state.bird.job.k),
      had = await E(k => DAY.has(k), k);
    await E(() => {
      const L = Object.keys(DAY.ITEMS).filter(k => k !== DAY.state.bird.job.k && !DAY.state.inv[k]);
      window.kept = { ...DAY.state.inv };
      delete DAY.state.inv[DAY.state.bird.job.k];
      while (Object.keys(DAY.state.inv).length < 16) DAY.give(L.pop(), 1);
      world.hour += 1.1;
    });
    await until(() => !BIRD.me.away && Math.abs(BIRD.me.x - player.x) < 60, null, 8000);
    await wait(300);
    ok(await E(() => !!DAY.state.bird.job), 'the bag is full: she keeps them');
    await E(() => {
      DAY.state.inv = window.kept;
      world.hour += 0.5;
    });
    ok(await until(([k, n]) => DAY.has(k) === n + 3, [k, had], 6000), 'and gives them as soon as there is room');
    ok(await E(() => BIRD.left() === 0), 'two flights a day');

    /* home, the page, and a scarf */
    await E(() => DAY.journal('pets'));
    ok(await until(() => $('modal').firstElementChild.getBoundingClientRect().bottom <= innerHeight, null, 2000), 'the page ends above the edge of the screen'); // prettier-ignore
    await click('#modal [data-a="scarf bird-rose"]');
    await shot('page');
    await click('#modal [data-a="go bird"]');
    ok(await E(() => !!DAY.state.bird.home && DAY.state.bird.scarf === 'rose'), 'she stays at home, in her scarf');
  },
  { save: REPAIRED },
);
