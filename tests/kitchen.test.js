/* Day two: the tarp comes off the repaired kitchen, and two dishes are cooked. */
'use strict';
const { test, REPAIRED } = require('./helpers');
test(
  'kitchen',
  async t => {
    const { ok, eval: E, panel, state, tap, idle, wait, use, enter, put } = t;
    /* day two: the tarp, two dishes */
    await E(() => {
      const S = game.DAY.state;
      S.inv = { radish: 2, kelp: 3 };
      S.energy = 60;
    });
    await put({ x: 700 });
    const k = await t.room('kitchen');
    await tap(k.x + 110, k.y - 70);
    await idle();
    await wait(200);
    ok((await state()).kitchen === 3, 'pull the tarp off');
    await enter('kitchen');
    for (const d of ['broth', 'soup']) {
      await use('kitchen', 'stove');
      ok(/Cook/.test(await panel()), 'the stove');
      await t.act('cook ' + d);
      await wait(2600);
    }
    ok((await state()).dishes.length === 2, 'two dishes');
  },
  { save: { ...REPAIRED, life: { ...REPAIRED.life, n: 2, kitchen: 2, dishes: [] } } },
);
