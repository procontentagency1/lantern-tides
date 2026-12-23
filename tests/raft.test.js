/* Wren's raft behind the stern: a wreck to clear, Tobi's night of work, a field, the wide can, and the way ashore over it. */
const { test, REPAIRED } = require('./helpers');
const life = x => ({ ...REPAIRED, life: { ...REPAIRED.life, n: 3, axe: 1, folk: { tobi: { met: 1, day: 0, n: 0, said: {}, p: 0 } }, ...x } }); // prettier-ignore

test(
  'raft',
  async (t, open) => {
    const { eval: E, wait, ok, shot, tap, idle, settle } = t;
    /* an old voyage has no raft today, and finds it tomorrow */
    ok(await E(() => !RAFT.here() && tail() === sternX), 'a voyage from before the raft is as it was');

    const w = await open(process.argv[2] || 'phone', life({ raft: { st: 0, day: 1, off: [] } }));
    const W = w.eval;
    await W(() => {
      hasMoved = true;
      player.x = 380;
    });
    await w.settle();
    await w.tap(await W(() => RAFT.at(0)), 588);
    for (let i = 0; i < 60 && !(await W(() => DAY.state.raft.off.length)); i++) await wait(150);
    const a = await W(() => ({ off: DAY.state.raft.off, inv: DAY.state.inv, e: DAY.state.energy, x: player.x, y: player.y, low: deckAt(0) - DECK, under: deckAt(player.x) })); // prettier-ignore
    ok(a.off.join() === '0' && a.inv.kelp === 1 && a.e === 59, 'one touch: he walks there and clears one lump, for one energy: ' + JSON.stringify(a)); // prettier-ignore
    ok(
      a.x < 340 && a.low > 8 && Math.abs(a.y - a.under) < 3,
      'the wreck lies lower than the deck, and he stands on it',
    );
    await w.idle();
    await w.shot('wreck');
    const b = await W(async () => {
      const low = deckAt(0);
      DAY.state.raft.off = RAFT.LUMPS.map((k, i) => i).slice(0, 18);
      for (let i = 0; i < 40 && RAFT.moving; i++) await new Promise(f => setTimeout(f, 100));
      const now = deckAt(0);
      player.x = RAFT.at(20);
      return { low, now, loose: [17, 18].map(RAFT.loose), s: RAFT.option().s };
    });
    ok(b.now < b.low - 6, 'the more is gone, the higher it floats: ' + JSON.stringify(b));
    ok(b.loose.join() === 'true,false' && b.s === 'Pull it free', 'six a day come loose; the rest says so');
    /* a stuck one: one touch, three pulls. Two touches quickly one after the other: both are done */
    await W(() => {
      Object.assign(DAY.state.raft, { off: RAFT.LUMPS.map((k, i) => i).filter(i => i < 15), tugs: {} });
      DAY.state.energy = 50;
      player.x = RAFT.at(20) - 40;
    });
    await w.settle();
    await w.tap(await W(() => RAFT.at(20)), 588);
    await w.tap(await W(() => RAFT.at(16)), 588);
    ok(await w.until(() => DAY.state.raft.off.includes(20) && DAY.state.raft.off.includes(16), null, 20000), 'two quick touches: he does both, one after the other'); // prettier-ignore
    ok(await W(() => DAY.state.energy) === 46, 'three pulls for the stuck one, one for the loose one: ' + (await W(() => DAY.state.energy))); // prettier-ignore
    await w.idle();
    /* over the wreck to an island in the west, and back */
    await W(() => {
      ship.x = 0;
      const q = PORTS.find(q => q.img === 'gullrest');
      ship.x = ISLE.moorings(q)[1] - 110 - tail() + ASHORE.LONG;
      player.x = -300;
      moveCamera(0, true);
    });
    await w.wait(400);
    ok(await W(() => ASHORE.plank()?.side === -1), 'the gangplank goes out from the far end of the raft');
    await w.shot('plank');
    await w.ashore();
    ok(await W(() => player.on === 'land'), 'he goes ashore over it');
    await w.aboard();
    ok(await W(() => player.on === 'ship' && player.x < sternX), 'and comes back over it');

    /* Tobi */
    await W(() => {
      ship.x = 0;
      DAY.state.inv = { log: 4, wood: 6 };
      DAY.people.trade('tobi');
    });
    await w.wait(300);
    ok(/Wren’s raft/.test(await w.panel()), 'Tobi offers the work on the raft');
    await w.shot('tobi');
    await W(() => document.querySelector('[data-a="job raft"]').click());
    ok(await W(() => DAY.state.raft.st === 1 && !DAY.state.inv.log), 'he takes the wood');
    await W(() => DAY.dawn(false));
    await w.wait(300);
    const c = await W(() => ({ st: DAY.state.raft.st, field: DAY.state.raft.field.length, inv: DAY.state.inv }));
    ok(c.st === 2 && c.field === 8 && c.inv.s_pea >= 3 && c.inv.glass === 1, 'in the morning it is whole, and nothing that lay on it is lost: ' + JSON.stringify(c)); // prettier-ignore
    ok(/raft is whole/.test(await w.panel()), 'and the morning says so');
    await W(() => {
      closeModal();
      player.room = null;
      player.x = 300;
      landOn(DECK);
      DAY.state.inv = { s_radish: 8 };
      DAY.state.can = 2;
    });
    await w.settle();
    await w.tap(await W(() => RAFT.bedX(4)), 580);
    for (let i = 0; i < 160 && !(await W(() => DAY.state.raft.field.every(Boolean))); i++) await wait(150);
    ok(await W(() => DAY.state.raft.field.every(b => b?.c === 'radish')), 'one touch sows the whole field');
    await w.idle();
    const e = await W(() => DAY.state.energy);
    await w.tap(await W(() => RAFT.bedX(4)), 580);
    for (let i = 0; i < 120 && !(await W(() => DAY.state.raft.field.every(b => b.w))); i++) await wait(150);
    ok(await W(e => DAY.state.raft.field.every(b => b.w) && e - DAY.state.energy === 3, e), 'the wide can waters eight beds in three goes'); // prettier-ignore
    await w.idle();
    /* leading him along a ripe row */
    await W(() => {
      DAY.state.raft.field.forEach(b => (b.d = 9));
      player.x = 88;
      held.right = true;
    });
    for (let i = 0; i < 40 && (await W(() => player.x < 320)); i++) await wait(100);
    await W(() => (held.right = false));
    const g = await W(() => ({ n: DAY.state.inv.radish, left: DAY.state.raft.field.filter(Boolean).length }));
    ok(g.n >= 14 && g.left <= 1, 'walking along a ripe row fills the bag: ' + JSON.stringify(g));
    await w.shot('field');
    await W(() => {
      DAY.state.raft.field[2] = { c: 'pea', d: 9, w: false };
      userZoom = leastZoom();
    });
    await w.settle();
    await w.shot('far');
    ok(await W(() => viewW > 1300 || viewH > 1500), 'from far away the whole train is in the picture');

    /* the old voyage again */
    await E(() => DAY.dawn(false));
    await wait(300);
    ok(await E(() => RAFT.here() && DAY.state.raft.day === DAY.state.n && RAFT.loose(5) && !RAFT.loose(6)), 'the next morning Wren’s raft is there'); // prettier-ignore
    ok(/old raft/.test(await t.panel()), 'and somebody says so');
    await shot('old');
  },
  { save: life({}) },
);
