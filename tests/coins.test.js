/* Coins come and go as the pages say: the crate at dawn, a note sent by courier, and every single thing that stands on a shelf of a shop can be bought. */
'use strict';
const { test, REPAIRED } = require('./helpers');
test(
  'coins',
  async t => {
    const { ok, eval: E, tap, until, idle } = t;
    /* every shelf of every seller, whatever has been built so far: each thing is touched, bought, and paid */
    const shops = await E(() => {
      const L = [];
      Object.assign(DAY.state, { page: true, gift: true, n: 12, inv: {}, dishes: ['broth', 'soup', 'stew'], oven: { st: 3 } }); // prettier-ignore
      for (const [who, tab] of [
        ['marisol', 'buy'],
        ['marisol', 'home'],
        ['tobi', 'buy'],
        ['tobi', 'home'],
      ]) {
        const $a = a => $('mBody').querySelector(`[data-a="${a}"]`);
        DAY.people.trade(who, false);
        $a('tab ' + tab)?.click();
        const K = [...$('mBody').querySelectorAll('[data-a^="pick "]')].map(b => b.dataset.a.slice(5));
        for (const k of K) {
          DAY.state.coins = 9999;
          DAY.state.inv = {};
          let why = '';
          const oops = e => (why = e.message);
          window.addEventListener('error', oops);
          $a('pick ' + k)?.click();
          const b = $a((tab === 'home' ? 'home ' : 'buy ') + k),
            price = +(b?.textContent.match(/\d+/) || [0])[0];
          b?.click();
          window.removeEventListener('error', oops);
          const got = tab === 'home' || DAY.has(k) === 1;
          L.push([who, k, price, DAY.state.coins === 9999 - price && got && price > 0 && !why, why]);
        }
        closeModal();
      }
      return L;
    });
    ok(shops.length > 12 && shops.some(q => q[1] === 'flour'), `${shops.length} things on the shelves, flour among them`); // prettier-ignore
    const bad = shops.filter(q => !q[3]);
    ok(!bad.length, 'each of them can be looked at, bought, and costs what it says: ' + JSON.stringify(bad));

    /* Penny sells the crate at dawn: five of a kind of fish at the full price, the rest at half */
    const crate = await E(() => {
      const S = DAY.state;
      Object.assign(S, { coins: 100, crate: { radish: 3, puffcod: 7 }, day: { got: {}, crop: 0, coins: 0 } });
      const want = 3 * DAY.ITEMS.radish.sell + 5 * DAY.ITEMS.puffcod.sell + 2 * Math.round(DAY.ITEMS.puffcod.sell / 2);
      DAY.dawn(false);
      const said = $('mBody').textContent;
      closeModal();
      return [S.coins - 100, want, Object.keys(S.crate).length, said.includes(`+${want} coins`)];
    });
    ok(crate[0] === crate[1] && !crate[2], `the crate brings what it is worth (${crate[0]} of ${crate[1]})`);
    ok(crate[3], 'and the morning says so');

    /* Tobi's wide can: paid once, his, and not offered again */
    const can = await E(() => {
      const S = DAY.state;
      Object.assign(S, { n: 12, coins: 500, can: 0, raft: { st: 2, day: 4, off: [], field: Array(8).fill(null) } });
      const q = RAFT.jobs().find(q => q.k === 'can');
      RAFT.hire('can');
      return [q?.need.coins, 500 - S.coins, S.can, RAFT.jobs().some(q => q.k === 'can')];
    });
    ok(can[0] > 0 && can[1] === can[0] && can[2] > 0 && !can[3], `the wide can is paid and his (${can})`);

    /* a note on the board, brought by courier */
    const sent = await E(() => {
      const S = DAY.state,
        o = { id: 'edda', k: 'lettuce', n: 1, t: 1, to: S.n + 2 };
      Object.assign(S, { coins: 10, inv: { lettuce: 3 }, board: { day: S.n, notes: [o], done: 0 } });
      BOARD.sent(o);
      return [S.coins - 10, BOARD.pay(o), S.inv.lettuce, S.board.notes.length, S.board.done];
    });
    ok(sent[0] === sent[1] && sent[1] > 0, `a note sent by courier is paid (${sent[0]} of ${sent[1]})`);
    ok(sent[2] === 2 && !sent[3] && sent[4] === 1, 'and what it asked for has left the bag');

    /* the boat, come home by herself, lays her plank down right before the flower cart: a touch on the cart is still the cart, and the plank still the way home */
    for (const i of [3, 2]) {
      await E(i => (closeModal(), VOYAGE.go(PORTS[i])), i);
      ok(await until(i => !VOYAGE.to && VOYAGE.here(PORTS[i]), i, 150000), 'the boat arrives');
    }
    await until(() => ASHORE.plank(), null, 5000);
    const land = await E(() => {
      Object.assign(DAY.state, { n: 7, coins: 200, inv: {} });
      world.hour = 18;
      PEOPLE.settle();
      if (!$('modal').hidden) closeModal();
      Object.assign(player, { on: 'land', room: null, x: 1560, y: DECK, ground: true, st: 'walk', vx: 0 });
      return ASHORE.plank().land;
    });
    ok(Math.abs(land - 1700) < 40, `the plank lies near the cart (${Math.round(land)})`);
    await tap(1652, 520, true);
    await idle();
    ok(await until(() => /flower cart/.test($('mBody').textContent) && !$('modal').hidden, null, 6000), 'a touch on the flower cart opens it'); // prettier-ignore
    ok(await E(() => player.on === 'land'), 'and does not send him aboard');
    await E(() => closeModal());
    ok(await E(() => ((player.x = 1660), nearbyAction()?.s === 'Seeds at half price')), 'and the sign beside him says the cart too, for the keyboard'); // prettier-ignore
    ok(await E(x => ((player.x = x), nearbyAction()?.s === 'Back aboard'), land), 'on the plank itself he goes aboard');
  },
  { save: REPAIRED },
);
