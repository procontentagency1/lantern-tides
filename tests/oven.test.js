/* The kitchen, level 2 (js/oven.js): longer, nothing in it moves away from the door, and the oven bakes by itself. */
'use strict';
const { test, REPAIRED } = require('./helpers');
test(
  'oven',
  async t => {
    const { ok, eval: E, click, until, shot, wait } = t;
    const room = () => ship.rooms.find(r => r.t === 'kitchen');
    await E(() => {
      Object.assign(DAY.state, {
        n: 9,
        raft: { st: 2, day: 4, off: [], field: [] },
        page: true,
        gift: true,
        coins: 400,
        dishes: ['broth', 'soup', 'stew'],
      });
      for (const [k, n] of Object.entries({ wood: 10, scrap: 6, glass: 2 })) DAY.state.inv[k] = n;
    });
    ok(await E(() => RAFT.jobs().some(q => q.k === 'oven')), 'Tobi offers it once the first page is done');
    const before = await E(() => {
      const r = ship.rooms.find(r => r.t === 'kitchen');
      return DECOR.list(r).map(o => [o.i, Math.round(DECOR.zone(r).x0 + o.x)]);
    });
    await E(() => RAFT.hire('oven'));
    ok(await E(() => DAY.state.coins === 80 && !DAY.state.inv.glass && OVEN.S().st === 1), 'paid with what he brought');
    await E(() => OVEN.dawn());
    const after = await E(() => {
      const r = ship.rooms.find(r => r.t === 'kitchen');
      return [DECOR.list(r).filter(o => o.i !== 'oven').map(o => [o.i, Math.round(DECOR.zone(r).x0 + o.x)]), DECOR.frame(r).w, DECOR.list(r).filter(o => o.i === 'oven').length]; // prettier-ignore
    });
    ok(JSON.stringify(before) === JSON.stringify(after[0]), 'in the morning everything hangs where it hung');
    ok(after[1] === 530 && after[2] === 1, 'and there is a corner more');
    await E(() => {
      const r = ship.rooms.find(r => r.t === 'kitchen');
      Object.assign(player, { on: 'ship', room: r, st: 'walk', y: roomY(r), x: DECOR.frame(r).x + 60, vx: 0 });
    });
    await wait(1200);
    await shot('cloth');
    await E(() => perform({ ...OVEN.doing(), act: undefined }));
    ok(await E(() => OVEN.whole() && DAY.state.inv.flour === 4), 'the cloth is off, and there is flour');
    await wait(400);
    await shot('corner');
    await E(() => OVEN.bake());
    await shot('bake');
    if (await t.page.$('#modal [data-a="pick loaf"]')) await click('#modal [data-a="pick loaf"]');
    await click('#modal [data-a="bake loaf"]');
    ok(
      await E(() => OVEN.how() === 'in' && DAY.state.inv.flour === 2 && /Look into/.test(OVEN.doing().s)),
      'in it goes',
    );
    await wait(300);
    await shot('fire');
    await E(() => loadGame());
    ok(await E(() => OVEN.S().k === 'loaf'), 'saved and loaded, it is still in there');
    await E(() => (world.hour += 1.2));
    ok(await until(() => /smells of/.test($('toast').textContent), null, 4000), 'an hour later one smells it');
    await E(() => OVEN.out());
    ok(
      await E(() => DAY.state.inv.loaf === 3 && DAY.state.dishes.includes('loaf') && !OVEN.how()),
      'out in time: three',
    );
    await E(() => {
      Object.assign(OVEN.S(), { k: 'loaf', at: DAY.state.n * 24 + world.hour - 9 });
      OVEN.out();
    });
    ok(await E(() => DAY.state.inv.loaf === 5), 'forgotten: two, never burnt');
    ok(
      await E(() => {
        Object.assign(OVEN.S(), { k: 'loaf', at: 0 });
        const had = DAY.state.inv;
        DAY.state.inv = Object.fromEntries(
          Object.keys(DAY.ITEMS)
            .filter(k => k !== 'loaf')
            .slice(0, 16)
            .map(k => [k, 1]),
        );
        OVEN.out();
        const kept = OVEN.S().k === 'loaf';
        DAY.state.inv = had;
        delete OVEN.S().k;
        return kept;
      }),
      'with a full bag it stays in the oven',
    );
    ok(await E(() => (Object.assign(OVEN.S(), { day: DAY.state.n, n: 3 }), OVEN.bake(), document.querySelector('#modal [data-a^="bake "]').disabled)), 'three loads a day'); // prettier-ignore
    void room;
  },
  { save: REPAIRED },
);
