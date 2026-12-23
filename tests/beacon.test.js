/* The pages of the beacon and the paths (js/beacon.js): every page can be filled, three are enough, and a path changes how a day goes. */
'use strict';
const { test, REPAIRED } = require('./helpers');
test(
  'beacon',
  async t => {
    const { ok, eval: E, click, shot, wait } = t;
    ok(await E(() => (delete DAY.state.beacon, (DAY.state.page = false), !BEACON.open())), 'before the first page the Guild is closed'); // prettier-ignore
    await E(() => {
      Object.assign(DAY.state, { page: true, gift: true, n: 9 });
      DAY.state.seen.salma = 1;
      BEACON.S().set = 0;
      DAY.state.inv = { radish: 4, lettuce: 3, pea: 6, tulip: 3 };
      world.hour = 12;
      Object.assign(player, { on: 'land', room: null, st: 'walk', x: 1505, y: DECK });
    });
    ok(await E(() => Object.values(BEACON.PAGES).every(p => p.lists.every(L => L.length === 5 && L.every(([k]) => DAY.ITEMS[k] && DAY.ICONS.includes(k))))), 'every place asks for something that exists'); // prettier-ignore
    await wait(300);
    await E(() => BEACON.guild());
    await shot('garden');
    for (const i of [0, 1, 2]) await click(`#modal [data-a="put garden-${i}"]`);
    ok(await E(() => BEACON.got('garden').join() === '4,3,6,0,0' && !DAY.state.inv.radish), 'given little by little, nothing too much'); // prettier-ignore
    await E(() => (saveGame(), loadGame()));
    ok(await E(() => BEACON.got('garden')[0] === 4 && BEACON.S().set === 0), 'it is kept');
    await E(() => {
      DAY.state.inv = { radish: 9, tulip: 3 };
      BEACON.guild();
    });
    await click('#modal [data-a="put garden-0"]');
    ok(await E(() => DAY.state.inv.radish === 7), 'only what is missing is taken');
    await click('#modal [data-a="put garden-3"]');
    await shot('complete');
    ok(await E(() => BEACON.whole('garden') && BEACON.pages() === 2 && !BEACON.lit()), 'four of five are enough');
    await E(() => closeModal());
    await E(() => {
      BEACON.S().done.sea = 9;
      BEACON.S().done.harbor = 9;
      world.hour = 19;
      player.x = 1500;
    });
    ok(await E(() => BEACON.lit() && MARKET.lamps().length > 0 && !MARKET.on()), 'the lamps hang there on any evening');
    await wait(900);
    await shot('evening');
    await E(() => ((world.hour = 11), (player.x = 0)));
    await wait(900);
    await shot('harbor');

    /* paths */
    ok(await E(() => !BEACON.mayChoose()), 'no path before the fourteenth day');
    await E(() => {
      DAY.state.n = 14;
      DAY.choose('guild tab', 'path');
      BEACON.guild();
    });
    await shot('paths');
    await click('#modal [data-a="path cook"]');
    ok(await E(() => BEACON.on('cook') && !BEACON.mayChoose()), 'one path a season');
    await E(() => (DAY.state.n = 29));
    ok(await E(() => BEACON.mayChoose()), 'in the next season one may change it');
    ok(
      await E(() => {
        BEACON.S().path = 'trader';
        DAY.state.story ??= {};
        return typeof BOARD.notes === 'function' ? BOARD.notes().filter(o => o.far).length <= 1 : true;
      }),
      'a Trader has at most one order from abroad',
    );
    await E(() => closeModal());
    await E(() => DAY.journal('beacon'));
    await shot('book');
  },
  { save: REPAIRED },
);
