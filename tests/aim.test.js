/* The hand meets the thing: the knob of every door, and water falls on the plant, not beside it. */
'use strict';
const { test } = require('./helpers');
const bed = (c, d, w) => ({ c, d, w });
const SAVE = {
  rooms: [
    { t: 'kitchen', c: 0, s: 0 },
    { t: 'ladder', c: 5, s: 0 },
    { t: 'library', c: 6, s: 0 },
    { t: 'bedroom', c: 0, s: 1 },
    { t: 'nook', c: 5, s: 1 },
    { t: 'greenhouse', c: 6, s: 1 },
    { t: 'workshop', c: 11, s: 0 },
    { t: 'storeroom', c: 0, s: 2 },
  ],
  ext: 3,
  x: 0,
  hour: 11,
  life: {
    v: 1,
    kitchen: 3,
    seen: { letter: 1, harvest: 1, water: 1 },
    beds: [bed('radish', 0, 0), null, null, null, null, bed('lettuce', 1, 0)],
  },
};
test(
  'aim',
  async t => {
    const { ok, eval: E, until, use } = t;
    /* look at every frame the player sees */
    await E(() => {
      window.seen = [];
      const look = () => {
        requestAnimationFrame(look);
        const s = HERO.s,
          p = game.player;
        if (!HERO.doing || !s.aim || !s.hands) return;
        const near = Math.min(...s.hands.map(h => Math.hypot(h[0] - s.aim.x, h[1] - s.aim.u)));
        seen.push({
          k: HERO.doing,
          t: s.pt,
          near,
          open: Math.max(...game.ship.rooms.map(r => r.open || 0)),
          mouth: s.pt > 0.4 && s.pt < 0.7 && s.mouth ? [s.mouth[0] - s.aim.x, s.mouth[1] - s.aim.u] : null,
          aim: s.aim,
          facing: Math.sign(s.yaw) === Math.sign(s.aim.x),
          x: p.x + s.aim.x,
        });
      };
      look();
    });
    for (const n of ['kitchen', 'library', 'bedroom', 'greenhouse', 'workshop', 'storeroom'])
      for (const from of [-45, 45]) {
        const r = await E(
          ([n, from]) => {
            const r = game.ship.rooms.find(r => r.t === n);
            seen.length = 0;
            Object.assign(game.player, {
              room: null,
              on: 'ship',
              st: 'walk',
              x: roomX(r) + ROOMS[n].door + from,
              y: roomY(r),
              vx: 0,
              ground: true,
            });
            openDoor(r);
            return n;
          },
          [n, from],
        );
        ok(await until(n => game.player.room?.t === n && !HERO.doing, r), 'in: ' + n);
        const q = await E(() => {
          const L = seen.filter(q => q.k === 'door' && q.t > 0.3 && q.t < 0.5);
          return { near: Math.min(...L.map(q => q.near)), open: Math.max(...seen.map(q => q.open)), n: L.length };
        });
        ok(q.near < 7, `${n} from ${from}: the hand is on the knob (${q.near.toFixed(1)} away, ${q.n} frames)`);
        ok(q.open > 0.8, `${n}: the door swings open (${q.open.toFixed(2)})`);
      }
    /* watering: the mouth of the can is above the plant */
    const greenhouse = () =>
      E(() => {
        const r = game.ship.rooms.find(r => r.t === 'greenhouse'),
          Z = DECOR.zone(r);
        seen.length = 0;
        Object.assign(game.player, {
          room: r,
          on: 'ship',
          st: 'walk',
          x: Z.x0 + 200,
          y: roomY(r),
          vx: 0,
          ground: true,
        });
      });
    const poured = async (what, high) => {
      const L = await E(() => seen.filter(q => q.mouth).map(q => ({ m: q.mouth, f: q.facing, x: q.x })));
      ok(L.length > 2, `${what}: he pours (${L.length} frames)`);
      const dx = Math.max(...L.map(q => Math.abs(q.m[0]))),
        du = Math.min(...L.map(q => q.m[1]));
      ok(dx < (high ? 26 : 9), `${what}: the can is over it (${dx.toFixed(1)} beside)`);
      if (!high) ok(du > 0 && du < 34, `${what}: and above it (${du.toFixed(1)})`);
      ok(
        L.every(q => q.f),
        `${what}: he faces it`,
      );
      return L;
    };
    await greenhouse();
    await E(() =>
      DAY.work(
        game.ship.rooms.find(r => r.t === 'greenhouse'),
        0,
      ),
    );
    ok(await until(() => DAY.state.beds.every(b => !b || b.w) && !HERO.doing, null, 20000), 'both beds are wet');
    await poured('trough');
    /* harvesting: both hands at the plant, and the last of the row comes up before it goes to the bag */
    await greenhouse();
    await E(() => {
      const b = { c: 'radish', d: 9, w: true };
      DAY.state.beds = [{ ...b }, { ...b }, null, null, null, null];
      DAY.work(
        game.ship.rooms.find(r => r.t === 'greenhouse'),
        0,
      );
    });
    ok(await until(() => DAY.state.beds.every(b => !b) && !HERO.doing, null, 20000), 'the row is harvested');
    const row = await E(() =>
      ['pluck', 'pick'].map(k =>
        Math.min(99, ...seen.filter(q => q.k === k && q.t > 0.25 && q.t < 0.6).map(q => q.near)),
      ),
    );
    ok(
      row[0] < 8 && row[1] < 8,
      `his hands are at the plants, and the last one he looks at (${row.map(v => v.toFixed(1))})`,
    );
    await greenhouse();
    await use('greenhouse', 'bigplant');
    await until(() => !HERO.doing);
    await poured('potted bush');
    const wet = i =>
      E(
        i =>
          DECOR.list(game.player.room)
            .filter(o => o.i === i)
            .map(o => !!o.w),
        i,
      );
    ok((await wet('bigplant'))[0], 'the bush is watered');
    await greenhouse();
    await use('greenhouse', 'can');
    ok(
      await until(
        () =>
          DECOR.list(game.player.room)
            .filter(o => DECOR.THINGS[o.i].do === 'plant')
            .every(o => o.w) && !HERO.doing,
        null,
        25000,
      ),
      'the can: he goes from pot to pot until all are watered',
    );
    const L = await poured('shelves and tree', true);
    ok(new Set(L.map(q => Math.round(q.x / 8))).size >= 2, 'more than one pot');
  },
  { every: 1, save: SAVE, device: 'phone' },
);
