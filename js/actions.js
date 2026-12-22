/* Where one can stand, and what the action key or a tap would do here. */
'use strict';

function platforms() {
  const L = [{ a: sternX - 70, b: bowX() + 70, y: () => DECK, deck: true }];
  for (const r of ship.rooms) {
    const x = roomX(r),
      y = roomY(r),
      w = ROOMS[r.t].w * CELL;
    if (hasRoof(r)) {
      const P = ROOFS[r.t].top;
      L.push({
        a: x + P[0][0] + 8,
        b: x + P.at(-1)[0] - 8,
        y: q => {
          const i = Math.max(
              1,
              P.findIndex(p => p[0] >= q - x),
            ),
            [p, o] = [P[i - 1], P[i]];
          return y - FLOOR + p[1] + ((o[1] - p[1]) * clamp(q - x - p[0], 0, o[0] - p[0])) / (o[0] - p[0]);
        },
      });
    } else L.push({ a: x, b: x + w, y: () => y - FLOOR });
  }
  return L;
}
const ladderAt = () =>
  ship.rooms.find(
    r =>
      r.t === 'ladder' &&
      Math.abs(player.x - roomX(r) - 27) < 30 &&
      player.y <= roomY(r) + 3 &&
      player.y >= roomY(r) - FLOOR - 3,
  );
const quayAt = x => PORTS.find(q => x > q.quay[0] + 8 && x < q.quay[1] - 8);
const docked = () => Math.abs(ship.v) < 3 && ship.thr === 0;

/* ---------- what E would do here ---------- */
function nearbyAction() {
  if (player.st === 'helm') return { x: player.x, y: player.y, s: 'Let go of the helm', f: () => (player.st = 'walk') };
  if (player.st === 'climb') return null;
  if (PIP.showing) return null;
  const small = PIP.option() || PIP.giftNear();
  if (small) return small;
  const way = player.on === 'land' || player.ground ? ASHORE.option() : null;
  if (player.on === 'land') {
    if (way) return way;
    const f = FOLK.find(f => Math.abs(f.x - player.x) < 34);
    if (f)
      return { x: player.x, y: player.y, s: f.who ? 'Talk to ' + f.name : 'Say hello', act: 'wave', f: () => greet(f) };
    const o = DAY.landOption(player.x) || TOWN.option(player.x);
    if (o) return { x: player.x, y: player.y, ...o };
    return PIP.nearby();
  }
  if (player.room) {
    const r = player.room,
      d1 = Math.abs(player.x - roomX(r) - ROOMS[r.t].door),
      q = d1 > 24 && DECOR.near(r, player.x);
    if (q) return { ...DECOR.doing(r, q), x: player.x, y: player.y };
    if (d1 < 34)
      return {
        x: player.x,
        y: player.y,
        door: true,
        act: 'leave',
        s: 'Leave',
        f: () => {
          SOUND.play('door_open');
          player.room = null;
          player.st = 'walk';
        },
      };
    return PIP.nearby();
  }
  if (!player.ground) return null;
  if (way) return way;
  if (Math.abs(player.y - DECK) < 3 && Math.abs(player.x - helmX()) < 34)
    return {
      x: player.x,
      y: player.y,
      s: 'Take the helm',
      f: () => {
        player.st = 'helm';
        player.x = helmX() - 20;
        player.dir = 1;
        player.vx = 0;
      },
    };
  const r = ship.rooms.find(
    r => ROOMS[r.t].door && Math.abs(player.y - roomY(r)) < 4 && Math.abs(player.x - roomX(r) - ROOMS[r.t].door) < 32,
  );
  if (r) {
    const k = DAY.door(r);
    if (k) return { x: player.x, y: player.y, door: true, ...k };
  }
  if (!r && Math.abs(player.y - DECK) < 3) {
    if (Math.abs(player.x - DAY.CRATE) < 34) return { x: player.x, y: player.y, s: 'Shipping crate', f: DAY.crate };
    const o = Math.abs(ship.v) < 140 && DAY.near();
    if (o && Math.abs(o.x - player.x - ship.x) < 170)
      return { x: player.x, y: player.y, quiet: true, s: 'Hook it', f: () => DAY.hook(o) };
  }
  if (!r && Math.abs(player.y - DECK) < 3) {
    const q = DECOR.near('deck', player.x);
    if (q) return { ...DECOR.doing('deck', q), x: player.x, y: player.y };
  }
  return r
    ? { x: player.x, y: player.y, door: true, s: 'Enter the ' + ROOMS[r.t].name.toLowerCase(), f: () => openDoor(r) }
    : PIP.nearby();
}
const greet = f => (PEOPLE.greet(f), f.who ? DAY.people[f.who]() : (speech = { x: f.x, y: 456, s: f.say, t: 3.5 }));
/* the picture leads: the effect lands when the hand does. o.aim is where the hand goes, o.aside means he works from beside the thing */
function perform(o) {
  if (o.pre && !o.pre()) return;
  if (!o.act) return o.f();
  if (o.aside && Math.abs(player.x - o.at) > 6)
    return travel(
      { room: player.room, s: floorAt(player.y), x: o.at, y: DECK, f: () => perform({ ...o, aside: false }) },
      true,
    );
  HERO.act(o.act, o.f, o.aim && (() => ({ x: o.aim.x - player.x, u: player.y - o.aim.y })));
}
const enterRoom = r => {
  player.dir = player.x < roomX(r) + (ROOMS[r.t].w * CELL) / 2 ? 1 : -1;
  player.room = r;
  player.vx = 0;
};
const USE = {
  ...DAY.use,
  map: () => ({ s: 'Look at the map', f: () => openMap() }),
  build: () => ({ s: 'Arrange the boat', f: () => setArrange(true) }),
};
