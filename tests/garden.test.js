/* The garden and the fish in balance: what a bed gives, peas that come again, bulbs, and a market that likes its fish fresh. */
const { test, REPAIRED } = require('./helpers');

test(
  'garden',
  async t => {
    const { eval: E, wait, ok, act, shot } = t;
    ok(await E(() => Object.keys(DAY.CROPS).every(c => DAY.YIELD[c] && DAY.ITEMS[c] && DAY.ITEMS['s_' + c]?.seed === c)), 'every crop has a yield, a price, and seeds'); // prettier-ignore
    ok(await E(() => Object.keys(DAY.CROPS).every(c => DAY.YIELD[c] * DAY.ITEMS[c].sell > (DAY.ITEMS['s_' + c].buy || 0))), 'every bed earns more than its seeds'); // prettier-ignore
    await t.enter('greenhouse');
    await E(() => {
      const S = DAY.state;
      S.inv = { s_pea: 1 };
      S.beds = ['pea', 'pea', 'tulip', 'tulip', 'potato', 'radish'].map((c, i) => ({ c, d: i % 2 ? 3 : 99, w: false }));
    });
    await wait(600);
    await shot('beds');
    const pick = i =>
      E(async i => {
        const S = DAY.state,
          had = { ...S.inv };
        DAY.work(player.room, i);
        for (let n = 0; n < 80 && JSON.stringify(S.inv) === JSON.stringify(had); n++) await new Promise(f => setTimeout(f, 100)); // prettier-ignore
        return { inv: { ...S.inv }, bed: S.beds[i] && { ...S.beds[i] } };
      }, i);
    const a = await pick(0);
    ok(a.inv.pea === 3 && a.bed?.p === 1 && a.bed.d === 3, 'three pea pods, and the plant stays for three more nights: ' + JSON.stringify(a)); // prettier-ignore
    await t.idle();
    const b = await pick(2);
    ok(
      b.inv.tulip === 2 && b.bed?.c !== 'tulip',
      'two tulips, and the bed is free for the next seed: ' + JSON.stringify(b),
    );
    await t.idle();
    await E(() => Object.assign(DAY.state.beds[0], { d: 99, p: 5 }));
    ok(!(await pick(0)).bed, 'after six times the pea has given all it has');
    await t.idle();

    /* the market */
    const w = await E(() => {
      const p = DAY.ITEMS.glassfin.sell,
        first = DAY.worthOf('glassfin', 5),
        eight = DAY.worthOf('glassfin', 8);
      DAY.state.day.sold = { glassfin: 5 };
      const after = DAY.worthOf('glassfin', 1);
      DAY.state.day.sold = {};
      return {
        p,
        first,
        eight,
        after,
        half: Math.round(p / 2),
        wood: DAY.worthOf('wood', 9) === 9 * DAY.ITEMS.wood.sell,
      };
    });
    ok(w.first === 5 * w.p && w.eight === 5 * w.p + 3 * w.half && w.after === w.half && w.wood, 'five of a kind at the full price, the rest at half: ' + JSON.stringify(w)); // prettier-ignore
    const g = await E(() => {
      const p = DAY.ITEMS.pea.sell,
        half = Math.round(p / 2);
      const twelve = DAY.worthOf('pea', 12),
        fifteen = DAY.worthOf('pea', 15);
      DAY.state.day.sold = { pea: 12 };
      const after = DAY.worthOf('pea', 1),
        other = DAY.worthOf('potato', 1) === DAY.ITEMS.potato.sell;
      DAY.state.day.sold = {};
      return { p, half, twelve, fifteen, after, other };
    });
    ok(g.twelve === 12 * g.p && g.fifteen === 12 * g.p + 3 * g.half && g.after === g.half && g.other, 'twelve of a garden thing a day at the full price, the rest at half, each kind for itself: ' + JSON.stringify(g)); // prettier-ignore
    await E(() => {
      player.room = null;
      DAY.state.inv = { pea: 14 };
      DAY.state.coins = 0;
      DAY.people.trade('marisol');
    });
    await wait(300);
    ok(/full price for 12 more today/.test(await t.panel()), 'the price label says how many still go at the full price');
    await shot('pea-market');
    await act('sellall pea');
    ok((await E(() => DAY.state.coins)) === 12 * g.p + 2 * g.half, 'and pays just that for the peas');
    await E(() => closeModal());
    await E(() => {
      player.room = null;
      DAY.state.inv = { glassfin: 7, s_pea: 1 };
      DAY.state.coins = 0;
      DAY.people.trade('marisol');
    });
    await wait(300);
    ok(/Five of a kind/.test(await t.panel()), 'Marisol says how it goes, before the first sale');
    await shot('market');
    await act('sellall glassfin');
    ok((await E(() => DAY.state.coins)) === 5 * w.p + 2 * w.half, 'and pays just that');
    await E(() => [...document.querySelectorAll('#modal .tabs button')].find(b => /Seeds/.test(b.textContent)).click());
    await wait(200);
    ok(/Ripe on day \d+/.test(await t.panel()), 'seeds say on which day they are ripe');
    await shot('seeds');
  },
  { save: { ...REPAIRED, life: { ...REPAIRED.life, n: 3, fish: { rod: 1, float: 0, book: { glassfin: [1, 20] } } } } },
);
