/* Shell Islet, the hut on Gullrest, and the moon market */
const { test, REPAIRED } = require('./helpers');
test(
  'shell',
  async t => {
    const { eval: E, ok, wait } = t;
    const quiet = () =>
      E(() => {
        for (let i = 0; i < 12 && STORY.talking; i++) STORY.tap({});
      });

    /* the islet */
    await E(() => playScene('pool'));
    await wait(500);
    ok(await E(() => SHELLS.low() && !!quayAt(SHELLS.POOL)), 'at nine the tide is out, and one stands on sand');
    ok(
      await E(() => SHELLS.spots().every(o => quayAt(o.x) && SHELLS.option(o.x)?.s)),
      'every thing on the islet can be reached and answers',
    );
    const feet = await E(() => {
      DAY.state.energy = 20;
      const o = SHELLS.spots().find(o => /feet/.test(o.s));
      o.f();
      const a = DAY.state.energy;
      o.f();
      return [a, DAY.state.energy];
    });
    ok(feet[0] === 26 && feet[1] === 26, 'warm feet give energy, once a day: ' + feet);
    const castle = await E(() => {
      const n = [];
      for (let i = 0; i < 3; i++) (SHELLS.spots()[5].f(), n.push(SHELLS.built()));
      const s = SHELLS.spots()[5].s;
      DAY.state.n++;
      const next = SHELLS.built();
      DAY.state.n--;
      return { n, s, next };
    });
    ok(castle.n.join() === '1,2,3' && /Admire/.test(castle.s), 'three touches make a castle');
    ok(castle.next === 0, 'the next day the sea has taken it');
    const pool = await E(() => {
      const look = () => SHELLS.spots()[4].f();
      world.hour = 14;
      look();
      const early = STORY.did('whole');
      world.hour = 9;
      look();
      return { early: !!early, now: !!STORY.did('whole'), open: !$('modal').hidden, goal: STORY.goal() };
    });
    ok(!pool.early, 'at high tide the pool shows only sky');
    ok(pool.now && pool.open, 'at low tide the other half of the map lies in it');
    await E(() => closeModal());

    /* the hut */
    ok(
      await E(() => {
        delete DAY.state.story.did.whole;
        const s = ISLE.option(ISLE.HUT)?.s;
        DAY.state.story.did.whole = 4;
        return s === 'Try the door' && ISLE.option(ISLE.HUT)?.s === 'Unlock the door';
      }),
      'the hut stays shut until the map is whole',
    );
    await E(() => playScene('hut'));
    await wait(300);
    await E(() => INDOORS.enter('hut'));
    await t.until(() => STORY.did('hut'), null, 9000);
    ok(await E(() => INDOORS.now()?.n === 'hut' && !!STORY.did('hut')), 'inside, the names on the wood tell the rest');
    await quiet();
    const stove = await E(() => {
      DAY.state.energy = 20;
      STORY.stove();
      const a = DAY.state.energy;
      STORY.stove();
      return [a, DAY.state.energy];
    });
    ok(stove[0] === 28 && stove[1] === 28, 'the stove warms once a day: ' + stove);
    await E(() => INDOORS.leave());
    await t.until(() => !INDOORS.now(), null, 9000);
    ok(await E(() => !INDOORS.now() && Math.abs(player.x - ISLE.HUT) < 80), 'out again, before the same door');
    ok(
      await E(() => {
        const q = PEOPLE.lives.find(q => q.id === 'percy');
        return STORY.speaks(q) && STORY.talking;
      }),
      'Percy has something to say about the stove',
    );
    for (let i = 0; i < 14 && (await E(() => STORY.talking)); i++) {
      await E(() => {
        const b = document.querySelector('#talk button');
        b ? b.click() : STORY.tap({});
      });
      await wait(60);
    }
    ok(await E(() => !!STORY.did('percy')), 'and says it');

    /* the market */
    await E(() => playScene('market'));
    await wait(900);
    const fair = await E(() => ({
      on: MARKET.on(),
      crowd: PEOPLE.lives.filter(q => q.st !== 'in' && q.x > 1100 && q.x < 2060).length,
      lamps: MARKET.lamps().length,
    }));
    ok(fair.on && fair.crowd >= 10, `on the seventh evening nobody stays at home: ${fair.crowd}`);
    ok(fair.lamps === 15, 'fifteen paper lamps hang between the houses');
    ok(
      await E(() => {
        const n = DAY.state.n;
        DAY.state.n = 8;
        const off = !MARKET.on();
        DAY.state.n = n;
        return off;
      }),
      'the next evening the carts are gone',
    );
    ok(
      await E(() => MARKET.SWAPS.every(([a, n, b, m]) => DAY.ITEMS[a] && DAY.ITEMS[b] && n > 0 && m > 0)),
      'everything that is swapped exists',
    );
    ok(
      await E(() => {
        const worth = k => DAY.ITEMS[k].sell ?? DAY.ITEMS[k].buy ?? 0;
        return !MARKET.SWAPS.some(([a, n, b, m]) =>
          MARKET.SWAPS.some(([c, p, d, q]) => c === b && d === a && (m / p) * q > n),
        );
      }),
      'no two swaps make something out of nothing',
    );
    const swap = await E(() => {
      const [a, n, b, m] = MARKET.offers()[0],
        had = [DAY.has(a), DAY.has(b)];
      MARKET.option(MARKET.SWAP).f();
      const press = () => document.querySelector('#modal [data-a="swap 0"], #modal [data-act="swap 0"]')?.click();
      press();
      const once = [DAY.has(a), DAY.has(b)];
      press();
      return { ok: once[0] === had[0] - n && once[1] === had[1] + m, again: DAY.has(a) === once[0] };
    });
    ok(swap.ok && swap.again, 'a swap changes hands, once an evening');
    await E(() => closeModal());
    const seeds = await E(() => {
      const c = DAY.state.coins,
        n = DAY.has('s_radish');
      MARKET.option(MARKET.FLOWERS).f();
      document.querySelector('#modal [data-a="half s_radish"], #modal [data-act="half s_radish"]')?.click();
      return [c - DAY.state.coins, DAY.has('s_radish') - n];
    });
    ok(seeds[0] === 8 && seeds[1] === 1, 'seeds cost half: ' + seeds);
    await E(() => closeModal());
    await E(() => {
      world.hour = 21;
    });
    await t.until(() => STORY.did('light'), null, 6000);
    ok(await E(() => !!STORY.did('light')), 'late in the evening Pip lifts his lantern');
    await E(() => STORY.tap({}));
    await t.until(() => MARKET.shine() > 0.6, null, 5000);
    ok(await E(() => MARKET.shine() > 0.6), 'and a light answers from the sea');
    await E(() => ((MARKET.shine = () => 1), STAGE.stale?.()));
    await wait(1500);
    await t.shot('beam');
  },
  { save: REPAIRED, query: '?sandbox' },
);
