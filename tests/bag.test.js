/* The bag and its belt, a thing in his hands, gifts, hearts, and everybody's card. */
'use strict';
const { test, REPAIRED } = require('./helpers');
const save = {
  ...REPAIRED,
  hour: 10,
  life: { ...REPAIRED.life, n: 5, gift: true, inv: { clam: 3, glass: 2, soup: 1, scrap: 2, wood: 120, log: 1 } },
};
test(
  'bag',
  async t => {
    const { ok, eval: E, click, wait, shot, until, settle, tap, idle, act } = t,
      S = f => E(f),
      held = () => E(() => BAG.held()),
      hearts = id => E(id => FRIENDS.rec(id).p || 0, id);

    /* ---------- the belt ---------- */
    await click('#bBag');
    ok(await S(() => BAG.shown()), 'a touch on the bag brings the belt out');
    ok((await t.page.locator('#belt button[data-k]').count()) === 6, 'with what is in the bag');
    await wait(300);
    await shot('belt');
    await click('#belt [data-k="clam"]');
    ok((await held()) === 'clam' && !(await S(() => BAG.shown())), 'one is chosen, and the belt folds away');
    await wait(500);
    ok(await S(() => !!HERO.s.carry), 'he holds it in his hands');
    await settle();
    await shot('held');
    await click('#bBag');
    await click('#bBag');
    ok(/Bag/.test(await t.panel()), 'a second touch opens the whole bag');
    ok((await t.page.locator('#mBody .slot').count()) === 16, 'sixteen squares');
    ok(
      (await t.page.locator('#mBody .slot', { hasText: '99' }).count()) === 1,
      'a square holds 99; the rest lies in a second one',
    );
    await shot('page');
    await act('front log');
    ok((await S(() => BAG.belt()[0])) === 'log', 'one can bring a thing to the front');
    await act('hold clam');
    ok((await held()) === '', 'and put away what he holds');
    await click('#mClose');
    if (!t.touch) {
      await t.page.keyboard.press('Digit1');
      ok((await held()) === 'log', 'the keys 1 to 8 take from the belt');
      await t.page.keyboard.press('Digit1');
      ok((await held()) === '', 'and put it back');
    }

    /* ---------- a full bag ---------- */
    const many = await E(() => {
      const was = { ...DAY.state.inv };
      DAY.state.inv = Object.fromEntries(
        Object.keys(DAY.ITEMS)
          .filter(k => k !== 'clam')
          .slice(0, 16)
          .map(k => [k, 1]),
      );
      const r = [BAG.room('clam'), BAG.room('wood'), BAG.room('wood', 98), BAG.room('wood', 99)];
      const o = DAY.drift.find(o => !o.st);
      o.k = 'clam';
      const x = o.x;
      o.x = game.player.x + game.ship.x + 60;
      DAY.hook(o);
      r.push(o.st);
      o.x = x;
      o.k = 'wood';
      DAY.state.inv = Object.fromEntries(Object.keys(DAY.ITEMS).map(k => [k, 200]));
      r.push(BAG.squares().length === Object.keys(DAY.ITEMS).length * 3);
      DAY.bag();
      return [r, was];
    });
    ok(
      many[0].join() === 'false,true,true,false,0,true',
      'a full bag takes no new kind, and what drifts by stays: ' + many[0],
    );
    ok((await t.page.locator('#mBody .slot').count()) > 16, 'a bag from before that holds more loses nothing');
    await click('#mClose');
    await E(q => (DAY.state.inv = q), many[1]);

    /* ---------- gifts ---------- */
    await E(() => {
      PEOPLE.frozen = true;
      PEOPLE.lives.forEach((q, i) => PEOPLE.put(q.id, 1500 + i * 60));
      PEOPLE.put('tobi', 900);
      PEOPLE.put('otto', 700);
    });
    await t.ashore();
    const by = async (id, x) => {
      await E(([x]) => Object.assign(game.player, { x: x - 30, dir: 1, vx: 0, st: 'walk' }), [x, id]);
      await settle();
      return E(() => nearbyAction()?.s);
    };
    await E(() => {
      DAY.state.had = {}; // nobody asks for anything on the board
      DAY.state.board = { day: 0, notes: [], done: 0 };
      BAG.hold('glass');
    });
    ok((await by('tobi', 900)) === 'Talk to Tobi', 'first one says hello');
    await tap(900, 540, true);
    await idle();
    ok((await hearts('tobi')) === 20, 'the first word of the day: 20 points');
    ok((await E(() => nearbyAction()?.s)) === 'Give Tobi the sea glass', 'then what he holds can be given');
    await shot('give');
    await tap(900, 540, true);
    await until(() => FRIENDS.rising.length > 2, 0, 9000);
    await wait(350);
    await shot('hearts');
    await idle();
    ok((await hearts('tobi')) === 100, 'loved: 80 more, ' + (await hearts('tobi')));
    ok((await E(() => DAY.has('glass'))) === 1, 'it is out of the bag');
    ok(/bottle/.test(await E(() => speech?.s || '')), 'and he has something to say about it');
    ok((await E(() => nearbyAction()?.s)) === 'Talk to Tobi', 'one gift a day');
    ok((await E(() => FRIENDS.rec('tobi').likes.glass)) === 'love', 'his taste is known now');
    const more = await E(() => {
      const f = FRIENDS.rec('tobi'),
        give = k => {
          BAG.held() !== k && BAG.hold(k);
          const o = FRIENDS.offer(PEOPLE.who('tobi')),
            was = f.p;
          o?.f();
          return o ? f.p - was : null;
        };
      const L = [];
      DAY.state.n = 6;
      L.push(give('scrap')); // 45, and 10 for the second in a week, and 20 for the first word
      DAY.state.n = 7;
      L.push(give('scrap'));
      DAY.state.n = 8;
      L.push(give('soup'));
      f.p = 2600 / 2;
      f.hi = 8;
      DAY.state.n = 9;
      FRIENDS.dawn();
      L.push(f.p);
      DAY.state.n = 10;
      FRIENDS.dawn();
      L.push(f.p);
      f.p = 2500;
      FRIENDS.dawn();
      L.push(f.p, FRIENDS.hearts('tobi'));
      return L;
    });
    ok(more.join() === '75,,65,1300,1298,2500,10', 'the numbers of docs/PEOPLE.md: ' + more);
    await E(() => ((DAY.state.n = 5), (FRIENDS.rec('otto').met = 1), BAG.held() !== 'log' && BAG.hold('log')));
    ok((await by('otto', 700)) === 'Show Otto the good log', 'a neighbour only looks at it');
    await E(() => perform(nearbyAction()));
    await idle();
    ok((await E(() => DAY.has('log'))) === 1 && /arms are full/.test(await E(() => speech.s)), 'and gives it back');

    /* a friend's prices */
    const cost = await E(() => {
      const L = () => [furniturePrice('tobi', FURNITURE.today('tobi', DAY.state.n)[0][0])];
      const full = L();
      FRIENDS.rec('tobi').p = 0;
      return [full[0], L()[0]];
    });
    ok(Math.abs(cost[0] / cost[1] - 0.8) < 0.02, 'three hearts at Tobi’s: a fifth less, ' + cost);

    /* every line that thanks: short enough, everybody has all of them, and every item has a level */
    const odd = await E(() => {
      const L = [];
      for (const id in FRIENDS.WHO) {
        const s = FRIENDS.SAYS[id];
        for (const l in FRIENDS.LEVEL) if (!s[l]?.length) L.push(`${id} ${l}`);
        for (const q of Object.values(s).flat()) if (q.length > 90) L.push(q);
        for (const k in s) if (!(k in FRIENDS.LEVEL) && !DAY.ITEMS[k]) L.push(`${id}: ${k}?`);
        for (const l in FRIENDS.LEVEL)
          for (const k of FRIENDS.WHO[id][l] || []) if (!DAY.ITEMS[k]) L.push(`${id} ${l} ${k}?`);
      }
      return L;
    });
    ok(!odd.length, 'the words of thanks are in order ' + odd.join(' | '));

    /* ---------- lines that open with hearts, and hints that are true ---------- */
    const talk = await S(() => {
      const L = [];
      for (const id in LINES)
        for (const [q, c = {}, tells] of LINES[id].say) {
          if (q.length > 90) L.push('too long: ' + q);
          for (const k in c) if (!TALK.TEST[k]) L.push(`unknown condition ${k}: ${q}`);
          if (c.hearts && !(id in FRIENDS.WHO)) L.push('no hearts to open it: ' + q);
          if (tells && (!FRIENDS.WHO[tells[0]] || !DAY.ITEMS[tells[1]] || ['ok', 'meh'].includes(FRIENDS.level(...tells)))) L.push('no hint: ' + q); // prettier-ignore
        }
      return { L, n: LINES.marisol.say.length };
    });
    ok(!talk.L.length && talk.n > 35, 'every line can be said, and every hint is true ' + talk.L.join(' | '));

    /* ---------- the cards ---------- */
    await E(() => {
      for (const id of ['marisol', 'edda']) Object.assign(FRIENDS.rec(id), { met: 2, p: id === 'edda' ? 260 : 800 });
      Object.assign(FRIENDS.rec('marisol'), { likes: { stew: 'love', soup: 'love', clam: 'like', scrap: 'no' } });
      DAY.journal();
    });
    ok(/Logbook/.test(await t.panel()), 'the logbook opens on its own page');
    await click('button[data-a="tab people"]');
    ok((await t.page.locator('#mBody .slot canvas').count()) === 7, 'seven faces, Salma and Mira among them');
    await click('[data-a="pick marisol"]');
    ok(
      /Marisol/.test(await t.panel()) && (await t.page.locator('.hearts .ic').count()) === 10,
      'a card with ten hearts',
    );
    await wait(200);
    await shot('card');
    await click('[data-a="pick kiki"]');
    ok(/not met/.test(await t.panel()), 'whom he has not met stays a shadow: ' + (await t.panel()).slice(-90));
  },
  { save },
);
