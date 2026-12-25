/* The tools, their cards, what a thing says of itself, and "Show me" (js/guide.js). */
'use strict';
const { test, REPAIRED } = require('./helpers');
const save = {
  ...REPAIRED,
  hour: 10,
  life: { ...REPAIRED.life, n: 5, gift: true, inv: { clam: 3, mushroom: 1, radish: 2, s_pea: 2 } },
};
test(
  'guide',
  async t => {
    const { ok, eval: E, click, wait, shot } = t;

    ok(
      await E(() => GUIDE.tools().join() === 'can,hook'),
      'at first the can and the hook; the rod and the axe come when he has them',
    );
    await click('#bBag');
    ok((await t.page.locator('#belt [data-tool]').count()) === 2, 'the tools stand beside the things on the belt');
    await wait(300);
    await shot('belt');
    await click('#belt [data-tool="can"]');
    ok(/Watering can/.test(await t.panel()) && /one bed at a time/.test(await t.panel()), 'a touch tells what it does');
    await shot('tool');
    await click('button[data-a="back"]');
    ok(/Bag/.test(await t.panel()), 'and leads back to the bag');
    ok((await t.page.locator('#mBody .toolbtn').count()) === 2, 'the tools are on the bag page too');
    ok((await t.page.locator('#mBody .slot').count()) === 16, 'and take none of the sixteen squares');
    await click('[data-a="pick clam"]');
    let p = await t.panel();
    ok(/Found at/.test(p) && /Shell/.test(p) && /Breakwater/.test(p), 'a clam says where it is found');
    ok(/Good for/.test(p) && /Clam chowder/.test(p), 'and what it is good for');
    await shot('card');
    await click('[data-a="pick s_pea"]');
    ok(/Marisol sells them/.test(await t.panel()), 'seeds say who sells them');

    /* a card never names a wrong place */
    const wrong = await E(() => {
      const L = [];
      for (const k of Object.keys(DAY.ITEMS))
        for (const [s, port] of GUIDE.found(k)) {
          if (port == null) continue;
          if (port < 0) L.push(k + ' ' + s);
          else if (TABLES.NODES.some(n => n.k === k) && !/sells|park|Kites|Birds|tree/i.test(s)) {
            const q = PORTS[port].quay;
            if (!TABLES.NODES.some(n => n.k === k && n.x > q[0] - 100 && n.x < q[1] + 100)) L.push(k + ' ' + s);
          }
          const F = FISH.KINDS[k];
          if (F && !F.where.split(' ').some(w => PORTS[port].name.toLowerCase().includes(w)))
            L.push(k + ' ' + s);
        }
      return L;
    });
    ok(!wrong.length, 'every place on every card is one where it really is' + (wrong.length ? ': ' + wrong : ''));
    ok(await E(() => Object.keys(DAY.ITEMS).every(k => GUIDE.found(k).length)), 'everything is found somewhere');

    /* four tools, a full bag, every card: nothing is cut off, and every button is large enough for a finger */
    const tight = await E(() => {
      const S = DAY.state,
        was = [S.inv, S.axe, S.energy, S.page],
        L = [],
        all = Object.keys(DAY.ITEMS),
        few = () => [...document.querySelectorAll('#modal button, #belt button')].filter(e => { const q = e.getBoundingClientRect(); return q.width && Math.min(q.width, q.height) < 43.9; }).length; // prettier-ignore
      Object.assign(S, { axe: 1, page: 1, energy: 40 });
      for (const k of all) {
        S.inv = Object.fromEntries([...all.filter(q => q !== k).slice(0, 15), k].map(q => [q, 1]));
        DAY.bag();
        document.querySelector(`[data-a="pick ${k}"]`).click();
        const B = $('mBody');
        if (B.scrollHeight > B.clientHeight || B.scrollWidth > B.clientWidth || few()) L.push(k);
      }
      closeModal();
      BAG.show();
      if (few()) L.push('belt');
      BAG.show(false);
      [S.inv, S.axe, S.energy, S.page] = was;
      DAY.bag();
      return L;
    });
    if (process.argv[2] !== 'portrait') ok(!tight.length, 'nothing on the bag page is cut off or too small' + (tight.length ? ': ' + tight : '')); // prettier-ignore

    await click('[data-a="pick clam"]');
    await click('#mBody .chip');
    ok(/Sea map/.test(await t.panel()) && /Sail here/.test(await t.panel()), 'a place opens the map there');
    await shot('map');
    await E(() => closeModal());

    /* Show me */
    await E(() => DAY.toolCard('hook'));
    await click('button[data-a="show"]');
    ok(await E(() => !!GUIDE.point), 'Show me puts an arrow over what drifts');
    await wait(400);
    await shot('arrow');
    ok(await E(() => GUIDE.toolOf('Hook it') === 'hook' && GUIDE.toolOf('Hello') === ''), 'the sign knows its tool');
    await E(() => DAY.adrift('kelp', game.ship.x + player.x + 40));
    await wait(700);
    await shot('sign');
    await click('#bBag');
    await click('#bBag');
    await click('[data-a="pick radish"]');
    await shot('radish');
    await E(() => closeModal());
    await E(() => (DAY.state.beds[0].w = false));
    await E(() => DAY.toolCard('can'));
    await click('button[data-a="show"]');
    ok(await E(() => !!GUIDE.point), 'and over a thirsty bed');
    await wait(400);
    await shot('thirsty');
    const jobs = await E(() => ['marisol', 'tobi', 'salma', 'mira', 'pell'].map(id => LINES[id].first).join(' | '));
    ok(/Seeds\? I buy/.test(jobs) && /I build/.test(jobs) && /buy dishes/.test(jobs) && /find Puffhens/.test(jobs) && /sell rods/.test(jobs), 'each one says at the first meeting what they are for'); // prettier-ignore
    ok(await E(() => GUIDE.showMe('axe') === 1), 'for the axe it points at Gullrest on the map');
  },
  { save },
);
