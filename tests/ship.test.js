/* The boat from outside: roofs follow the arrangement, feet follow the roofs, and the windows tell the truth. */
'use strict';
const { test, REPAIRED } = require('./helpers');
/* type, column, floor; the last number is how far the hull was made longer */
const HOUSES = [
  ['kitchen 0 0,ladder 5 0,library 6 0,bedroom 0 1,nook 5 1,greenhouse 6 1', 0],
  ['storeroom 0 0,kitchen 3 0', 0],
  ['library 0 0,workshop 5 0', 0],
  ['workshop 0 0,ladder 5 0,storeroom 6 0,library 0 1', 0],
  ['workshop 0 0,ladder 5 0,library 6 0,kitchen 0 1,ladder 5 1,storeroom 6 1,bedroom 0 2', 0],
  ['ladder 0 0,greenhouse 1 0,bedroom 6 0', 0],
  ['greenhouse 0 0,kitchen 5 0', 0],
  ['bedroom 0 0,ladder 5 0,kitchen 6 0,storeroom 6 1', 0],
  ['nook 0 0,workshop 1 0,library 6 0,storeroom 11 0', 1],
  ['library 0 0,ladder 5 0,kitchen 6 0,storeroom 11 0,bedroom 6 1', 1],
  ['ladder 0 0,greenhouse 1 0,bedroom 6 0,ladder 11 0,library 12 0,kitchen 12 1', 2],
  ['kitchen 0 0,ladder 5 0,library 6 0,storeroom 11 0,storeroom 14 0,workshop 0 1,nook 5 1,greenhouse 6 1', 2],
];
test(
  'ship',
  async t => {
    const { ok, eval: E, wait, shot } = t;
    for (const [i, [rooms, ext]] of HOUSES.entries()) {
      const q = await E(
        ([rooms, ext]) => {
          ship.ext = ext;
          ship.x = 4200;
          ship.rooms = nameRooms(
            rooms.split(',').map(q => {
              const [t, c, s] = q.split(' ');
              return addRoomId({ t, c: +c, s: +s });
            }),
          );
          shipDirty = true;
          player.room = null;
          player.st = 'helm';
          player.x = helmX() - 20;
          world.hour = 12;
          moveCamera(0, true);
          const flat = r => hasFloor(r.s + 1, roomX(r) + 20);
          return {
            bad: checkLayout(ship.rooms),
            wrong: ship.rooms.filter(r => r.t !== 'ladder' && flat(r) === hasRoof(r)).map(r => r.t),
            /* a ladder leads somewhere, and a room above has a floor to stand on */
            lost: ship.rooms.filter(r => r.s && !hasFloor(r.s, roomX(r) + 20)).map(r => r.t),
            top: ship.rooms
              .filter(
                r =>
                  ROOFS[r.t] &&
                  r.s === Math.max(...ship.rooms.map(o => o.s)) &&
                  !ship.rooms.some(o => o.t === 'ladder' && o.s === r.s) &&
                  !hasRoof(r),
              )
              .map(r => r.t),
          };
        },
        [rooms, ext],
      );
      ok(!q.bad, `house ${i}: a layout the game allows ${q.bad}`);
      ok(!q.wrong.length, `house ${i}: one walks where it is flat, and only there ${q.wrong}`);
      ok(!q.lost.length, `house ${i}: every upper room has a floor before it ${q.lost}`);
      ok(!q.top.length, `house ${i}: the highest rooms have a roof ${q.top}`);
      await wait(200);
      await shot('day');
      await E(() => (world.hour = 22));
      await wait(200);
      await shot('night');
    }

    /* the windows: put out every lamp in the kitchen, and its window goes dark; the picture behind the glass changes too */
    await E(() => {
      ship.ext = 0;
      ship.rooms = nameRooms(
        [
          ['kitchen', 0, 0],
          ['ladder', 5, 0],
          ['library', 6, 0],
        ].map(([t, c, s]) => addRoomId({ t, c, s })),
      );
      world.hour = 23;
      shipDirty = true;
      window.kitchen = ship.rooms.find(r => r.t === 'kitchen');
      window.pane = () => {
        const q = ROOMS.kitchen.panes[0],
          all = STAGE.picture(),
          k = all.width / viewW,
          x = (roomX(kitchen) + ship.x + q[0] - camera.x + viewW / 2) * k,
          y = (roomY(kitchen) - FLOOR + q[1] + ship.bob - camera.y + viewH / 2) * k,
          D = all.getContext('2d').getImageData(x, y, q[2] * k, q[3] * k).data;
        let n = 0;
        for (let i = 0; i < D.length; i += 4) n += D[i];
        return (n / D.length) * 4;
      };
    });
    await wait(400);
    const lit = await E(() => pane());
    await E(() => {
      DECOR.list(kitchen).forEach(o => DECOR.lights(kitchen).length && (o.off = 1));
      player.room = kitchen;
    });
    ok(await E(() => !DECOR.lights(kitchen).length), 'every lamp in the kitchen is out');
    await t.until(() => kitchen.a === 0);
    await E(() => {
      const f = cacheShip;
      window.painted = 0;
      cacheShip = c => (painted++, f(c));
      player.room = null;
      player.st = 'helm';
    });
    ok(await t.until(() => painted > 0), 'leaving a room paints the boat again');
    await t.until(() => kitchen.a === 1);
    await wait(400);
    const dark = await E(() => pane());
    ok(lit > dark * 1.5, `a lamp put out inside makes the window dark: ${lit.toFixed(0)} to ${dark.toFixed(0)}`);
    await shot('dark-kitchen');

    /* a touch on the house */
    const n = await E(() => {
      world.hour = 12;
      ship.rooms = ship.rooms.filter(r => r.t !== 'ladder');
      shipDirty = true;
      const r = kitchen,
        a = particles.length,
        q = tapHouse(roomX(r) + ROOFS.kitchen.smoke[0], roomY(r) - FLOOR + ROOFS.kitchen.smoke[1] + 10);
      return [q, particles.length - a, tapHouse(roomX(r) + 100, roomY(r) - 60)];
    });
    ok(n[0] && n[1] >= 5, 'the chimney answers a touch');
    ok(!n[2], 'a wall is still a wall');
  },
  { save: REPAIRED },
);
