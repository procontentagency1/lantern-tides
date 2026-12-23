/* Pictures come by place: the start waits only for the boat and the harbour, and nobody ever sees a place that is not there yet. */
const { test, REPAIRED } = require('./helpers');

test(
  'arrive',
  async t => {
    const { eval: E, wait, until, ok, page } = t;
    ok(await E(() => FIRST.length < PICTURES.length && ['hull', 'hero', 'town_square'].every(n => FIRST.includes(n))), 'the start waits for the boat and the harbour only'); // prettier-ignore
    ok(await E(() => { const L = [...FIRST, ...Object.values(LATER).flat()]; return L.length === PICTURES.length && new Set(L).size === new Set(PICTURES).size; }), 'every picture has one time to come'); // prettier-ignore
    await until(() => ARRIVALS.whole.size === Object.keys(LATER).length, null, 30000);
    ok(true, 'all places come by themselves');
    /* the line is slow, and he is there first */
    let hold = true;
    await page.route(/town_gull_|indoor_hut|gull/, async r => {
      while (hold) await wait(100);
      await r.continue();
    });
    await page.reload();
    await until(() => typeof started !== 'undefined' && started, null, 30000);
    await E(() => {
      const q = PORTS.find(q => q.img === 'gullrest');
      ship.x = q.dock;
      ship.v = ship.thr = 0;
    });
    ok(await until(() => ARRIVALS.lack() === 'gullrest' && !$('load').classList.contains('off'), null, 5000).then(() => 1, () => 0), 'a place that is not here yet is waited for in the dark'); // prettier-ignore
    const at = await E(() => time);
    await wait(500);
    ok((await E(() => time)) === at, 'meanwhile the world stands still');
    hold = false;
    ok(await until(() => $('load').classList.contains('off') && !ARRIVALS.lack(), null, 20000).then(() => 1, () => 0), 'then it is there, whole'); // prettier-ignore
    ok(await E(() => LATER.gullrest.every(n => images[n])), 'with every picture');
    await wait(900);
    await t.shot('gullrest');
  },
  { save: REPAIRED },
);
