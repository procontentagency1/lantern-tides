/* The Puffhen: Tobi builds the coop, Mira sells her, she is petted, hides an egg, and the churn makes custard. And the richer garden: giants, moondew, better beds, the harvest book. */
const { test, REPAIRED } = require('./helpers');
const FIELD = { st: 2, day: 1, off: [], field: Array(8).fill(null) },
  MET = Object.fromEntries(['mira', 'tobi'].map(k => [k, { met: 1, day: 0, n: 0, said: {}, p: 0 }])),
  life = x => ({ ...REPAIRED, life: { ...REPAIRED.life, n: 4, coins: 700, inv: { wood: 6 }, folk: MET, raft: FIELD, seen: { ...REPAIRED.life.seen, field: 1 }, ...x } }); // prettier-ignore

test(
  'hen',
  async t => {
    const { eval: E, wait, ok, shot, tap, idle, settle, panel } = t;
    const until = async (f, a, n = 60) => {
      for (let i = 0; i < n; i++) {
        if (await E(f, a)) return true;
        await wait(150);
      }
      return false;
    };
    /* the coop */
    ok(await E(() => !HEN.S() && ['coop', 'can'].every(k => RAFT.jobs().some(q => q.k === k))), 'the raft whole, on day 4 Tobi offers a coop and a wide can'); // prettier-ignore
    ok(await E(() => ((DAY.state.n = 20), (DAY.state.raft.st = 0), !RAFT.jobs().some(q => q.k === 'coop' || q.k === 'can'))), 'and neither before it is whole'); // prettier-ignore
    await E(() => {
      Object.assign(DAY.state, { n: 4, coins: 100, inv: {} });
      DAY.state.raft.st = 2;
      DAY.people.trade('tobi');
    });
    await wait(300);
    await shot('tobi-short');
    ok(await E(() => { const b = document.querySelector('[data-a="job coop"]'); return b?.disabled && /250/.test($('mBody').textContent) && /6/.test($('mBody').textContent); }), 'without the coins and wood it is seen, cannot be pressed, and says what it needs'); // prettier-ignore
    await E(() => {
      closeModal();
      Object.assign(DAY.state, { coins: 700, inv: { wood: 6 } });
      DAY.people.trade('tobi');
    });
    await wait(300);
    await shot('tobi');
    await E(() => document.querySelector('[data-a="job coop"]').click());
    ok(await E(() => HEN.S().st === 1 && DAY.state.coins === 450 && !DAY.has('wood')), '250 coins and six wood');
    ok(await E(() => DAY.waiting().some(q => /coop/.test(q[1]))), 'the evening promises it');
    await E(() => DAY.dawn(false));
    await wait(300);
    ok(/coop on the raft/.test(await panel()), 'and in the morning it stands');
    ok(await E(() => /Mira/.test(HEN.star())), 'the star shows the way to Mira');

    /* Mira */
    await E(() => {
      closeModal();
      HEN.shop();
    });
    await wait(300);
    await shot('mira');
    await E(() => document.querySelector('[data-a="pick fog"]').click());
    await E(() => document.querySelector('[data-a="take fog"]').click());
    ok(await E(() => HEN.lives() && DAY.state.coins === 350 && HEN.S().name === 'Misty'), 'a hundred coins, and she has a name already'); // prettier-ignore
    await E(() => document.querySelector('[data-a="other"]').click());
    ok(await E(() => $('henName').value === 'Pebble'), 'another name with one touch');
    await shot('name');
    await E(() => {
      $('henName').value = '<b>Mo</b>';
      document.querySelector('[data-a="yes"]').click();
    });
    ok(await E(() => HEN.S().name === 'bMo/b' && $('modal').hidden), 'or any name one types, without signs that could break a page'); // prettier-ignore
    ok(!(await E(() => HEN.sells())), 'one hen for now');

    /* petting: one touch, wherever he stands */
    await E(() => {
      HEN.S().name = 'Misty';
      player.room = null;
      player.on = 'ship';
      player.x = 300;
      landOn(DECK);
      world.hour = 9;
      HEN.settle();
      Object.assign(HEN.me, { x: -180, wait: 60 });
      userZoom = 1;
      hasMoved = true;
      Object.assign(player, { x: -90 });
    });
    await settle();
    await shot('coop');
    await tap(-180, 575);
    ok(await until(() => HEN.S().pet === DAY.state.n), 'one touch: he goes to her and pets her');
    await wait(400);
    await shot('puff');
    await idle();
    ok(await E(() => HEN.S().p === 1 && DAY.waiting().some(q => q[0] === 'egg')), 'the evening promises an egg');
    await E(() => HEN.me.wait = 0); // prettier-ignore
    const twice = await E(() => {
      Object.assign(player, { x: HEN.me.x });
      return HEN.option()?.s || '';
    });
    ok(!/Pet/.test(twice), 'once a day is enough: the action key is free for the rest');

    /* the egg */
    await E(() => DAY.dawn(false));
    await wait(300);
    ok(/hidden an egg/.test(await panel()), 'the morning says she has hidden it');
    await E(() => {
      closeModal();
      HEN.S().egg = 1;
      player.room = null;
      player.x = -180;
      landOn(DECK);
    });
    await settle();
    await shot('egg');
    await tap(await E(() => HEN.eggAt()), 582);
    ok(await until(() => DAY.has('egg') === 1 && HEN.S().egg == null), 'a touch, and it is in the bag');
    await idle();
    /* not found: nothing is lost */
    const nest = await E(() => {
      HEN.S().pet = DAY.state.n;
      HEN.S().egg = 4;
      HEN.S().n = 2;
      DAY.dawn(false);
      closeModal();
      player.room = null;
      landOn(DECK);
      return [HEN.S().nest, HEN.S().egg != null];
    });
    ok(nest.join() === '2,true', 'eggs nobody found wait in the coop, and there is a new one: ' + nest);
    const alone = await E(() => {
      HEN.S().egg = null;
      DAY.dawn(false);
      closeModal();
      player.room = null;
      landOn(DECK);
      return HEN.S().egg == null && HEN.S().p === 1;
    });
    ok(alone, 'not petted: no egg, and nothing worse');

    /* the churn */
    await E(() => {
      HEN.S().egg = null;
      DAY.state.inv = { egg: 5 };
      world.hour = 9;
      Object.assign(HEN.me, { x: -200, wait: 60 });
      player.x = 60;
    });
    await settle();
    await tap(await E(() => HEN.CHURN), 560);
    ok(await until(() => HEN.turning()), 'eggs into the churn');
    ok(await E(() => DAY.has('egg') === 2 && HEN.S().mix.n === 3), 'three at a time');
    await idle();
    await shot('churn');
    await E(() => (world.hour = 12.1));
    await tap(await E(() => HEN.CHURN), 560);
    ok(await until(() => DAY.has('custard') === 3 && !HEN.turning()), 'three hours later: custard');
    await idle();

    /* hearts, and to bed */
    const h = await E(() => {
      const q = HEN.S();
      q.p = 19;
      const a = HEN.hearts();
      q.p = 99;
      return [a, HEN.hearts()];
    });
    ok(h.join() === '4,5', 'four petted days for a heart, five hearts at most');
    await E(() => {
      Object.assign(HEN.me, { x: -200, wait: 0, puff: 0, aim: null });
      world.hour = 20.5;
    });
    ok(await until(() => HEN.me.in && !HEN.me.pace && Math.abs(HEN.me.x - HEN.COOP + 47) < 3, 0, 120), 'at eight in the evening she walks up her ramp'); // prettier-ignore
    await shot('sleep');

    /* ---------- the garden ---------- */
    const g = await E(() => {
      const S = DAY.state,
        dice = Math.random,
        bed = (c, d, x) => ({ c, d, w: false, ...x });
      S.raft.field = [bed('cauliflower', 11), bed('cauliflower', 11), bed('cauliflower', 11), bed('moonbean', 9, { p: 3 }), bed('radish', 4), null, null, null]; // prettier-ignore
      S.harvest = {};
      S.n = 9;
      Math.random = () => 0.3;
      DAY.dawn(false);
      const none = S.raft.field[0].g;
      Math.random = () => 0.1;
      const trio = DAY.trios().length;
      DAY.dawn(false);
      Math.random = dice;
      closeModal();
      return {
        none,
        trio,
        g: S.raft.field
          .slice(0, 3)
          .map(b => b.g)
          .join(),
      };
    });
    ok(g.none === undefined && g.trio === 1 && g.g === '0,0,0', 'three ripe cauliflowers side by side become one, one night in four: ' + JSON.stringify(g)); // prettier-ignore
    const r = await E(() => {
      const S = DAY.state;
      S.inv = {};
      player.room = null;
      landOn(DECK);
      S.raft.field[4].m = 1;
      DAY.reap(RAFT.plot(), 1, true);
      const giant = [S.inv.cauliflower, S.raft.field.slice(0, 3).filter(Boolean).length, S.harvest.cauliflower.join()];
      DAY.reap(RAFT.plot(), 4, true);
      DAY.reap(RAFT.plot(), 3, true);
      return { giant, dew: S.inv.dew, rich: S.rich.join() };
    });
    ok(r.giant.join() === '5,0,5,1', 'a giant holds five and frees its three beds: ' + r.giant);
    ok(r.dew === 1, 'what shines brings a drop of moondew');
    ok(r.rich === 'field3', 'where the last moonbeans stood the bed is better');
    ok(
      await E(() => Object.keys(FRIENDS.WHO).every(k => FRIENDS.level(k, 'dew') === 'love')),
      'everybody loves moondew',
    );
    await E(() => {
      const S = DAY.state;
      S.inv = { s_radish: 1 };
      S.energy = 60;
      world.hour = 9;
      S.raft.field = S.raft.field.map((b, i) => (i === 3 ? null : { c: 'radish', d: 0, w: true }));
      player.x = 230;
      DAY.work(RAFT.plot(), 3);
    });
    ok(await until(() => DAY.state.raft.field[3]?.d === 1 && !DAY.state.rich.length), 'the next plant there is one night ahead'); // prettier-ignore
    await idle();
    /* the full moon */
    const moon = await E(() => {
      const S = DAY.state,
        dice = Math.random;
      S.raft.field = Array.from({ length: 8 }, () => ({ c: 'radish', d: 9, w: false }));
      S.beds = [];
      S.n = 7;
      Math.random = () => 0.99;
      DAY.dawn(false);
      Math.random = dice;
      closeModal();
      return S.raft.field.filter(b => b.m).length;
    });
    ok(moon === 1, 'after the full moon at least one of the ripe ones shines');
    const pearl = await E(() => {
      const S = DAY.state;
      S.harvest = Object.fromEntries(Object.keys(DAY.CROPS).filter(c => c !== 'berry').map(c => [c, [2, 0]])); // prettier-ignore
      S.inv = {};
      DAY.dawn(false);
      closeModal();
      return S.inv.s_berry;
    });
    ok(pearl === 3, 'the whole harvest book: Wren’s three pearlberry seeds');
    await E(() => DAY.journal());
    await E(() => document.querySelector('[data-a="tab harvest"]').click());
    await wait(200);
    ok(/Misty/.test(await panel()) && /Coral cauliflower/.test(await panel()), 'the harvest book, and her card in it'); // prettier-ignore
    await shot('book');
    /* nothing of it stands in the way of an old voyage */
    ok(await E(() => (DAY.load({ life: { v: 1, n: 4 } }), !HEN.S() && !HEN.option() && HEN.box() === null)), 'a voyage without a hen'); // prettier-ignore
  },
  { save: life({}) },
);
