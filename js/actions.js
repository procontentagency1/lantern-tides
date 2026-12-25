/* Where one can stand, and what the action key or a tap would do here. */
'use strict';

function platforms() {
  const L = [{ a: tail() - 70, b: bowX() + 70, y: deckAt, deck: true }];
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
  if (FISH.st) return null;
  const o = whatIsHere();
  /* a quiet sign is not seen on a touch screen: there it must not stand in the way of the line */
  return o && !(touch && o.quiet) ? o : FISH.option() || o;
}
function whatIsHere() {
  if (player.st === 'helm') return { x: player.x, y: player.y, s: 'Let go of the helm', f: () => (player.st = 'walk') };
  if (player.st === 'climb' || PARK.leg === 'slide' || STORY.talking) return null;
  if (PARK.aloft()) {
    const o = PARK.option(player.x);
    return o && { x: player.x, y: player.y, ...o };
  }
  const small =
    (!FRIENDS.calling() && (PIP.option() || CAT.option() || BIRD.option())) ||
    PIP.giftNear() ||
    HEN.eggNear() ||
    SURPRISE.option();
  if (small) return small;
  const way = player.on === 'land' || player.ground ? ASHORE.option() : null;
  if (player.on === 'land') {
    /* on market evenings a cart may stand where the plank comes down: the nearer of the two */
    const cart = way && MARKET.option(player.x);
    if (cart && cart.far <= way.far) return { x: player.x, y: player.y, ...cart };
    if (way) return way;
    const f = FOLK.find(f => Math.abs(f.x - player.x) < 34);
    if (f) return { x: player.x, y: player.y, s: 'Say hello', act: 'wave', f: () => greet(f) };
    const salma = DAY.stallOpen() && Math.abs(player.x - DAY.STALL.x) < 60 && toSalma();
    if (salma) return { x: player.x, y: player.y, ...salma };
    const o =
        INDOORS.option(player.x) ||
        ERRAND.option(player.x, 9) ||
        PARK.option(player.x) ||
        DAY.landOption(player.x) ||
        MARKET.option(player.x) ||
        TOWN.option(player.x) ||
        ISLE.option(player.x) ||
        SHELLS.option(player.x) ||
        MOLE.option(player.x) ||
        ERRAND.option(player.x),
      q = PEOPLE.near(player.x, INDOORS.now() ? 58 : 34) || (!o && PEOPLE.near(player.x, 34, true));
    /* somebody stands here too: he goes first, unless the hero is right in front of the thing */
    if (q && (INDOORS.now()?.host === q.id || !(o && (o.far ?? 20) < Math.abs(q.x - player.x) - 6)))
      return {
        x: player.x,
        y: player.y,
        act: 'wave',
        f: () => greet(q),
        s:
          INDOORS.now()?.host === q.id
            ? 'Trade with ' + q.name
            : TALK.met(q.id) || KNOWN.includes(q.id)
              ? 'Talk to ' + q.name
              : 'Say hello',
        ...FRIENDS.offer(q), // with something in his hand he gives it
      };
    if (o) return { x: player.x, y: player.y, ...o };
    return PIP.nearby() || CAT.nearby() || BIRD.nearby();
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
    return PIP.nearby() || CAT.nearby() || BIRD.nearby();
  }
  if (!player.ground) return null;
  if (way) return way;
  const raft = HEN.option() || RAFT.option();
  if (raft) return raft;
  const seat = SAIL.option();
  if (seat) return seat;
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
  if (!r && Math.abs(player.y - deckAt(player.x)) < 3) {
    const box = player.x > DAY.SPLIT && player.x < DAY.CRATE + 38;
    if ((box || Math.abs(player.x - DAY.SPLIT) < 14) && FISH.goal() && !FISH.rod())
      return { x: player.x, y: player.y, s: 'Take Grandpa’s old rod', f: FISH.take };
    if (box) return { x: player.x, y: player.y, s: 'Shipping crate', f: DAY.crate };
    if (player.x <= DAY.SPLIT && player.x > DAY.MAIL - 34)
      return { x: player.x, y: player.y, s: 'Open the mailbox', f: STORY.post };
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
    : PIP.nearby() || CAT.nearby() || BIRD.nearby();
}
const toSalma = () => FRIENDS.offer({ id: 'salma', name: 'Salma', x: DAY.STALL.x });
const KNOWN = ['marisol', 'tobi']; // Wren wrote about them
/* somebody spoken to: whoever stands behind his counter trades, Tobi mends wherever he is; otherwise a line, and later in the day a nod */
function greet(f) {
  if (f.say) return void (speech = { x: f.x, y: 456, s: f.say, t: 3.5 });
  if (FRIENDS.rec(f.id).met && STORY.speaks(f)) return;
  if (f.id === 'ondo' && BIRD.meet()) return;
  if (f.id === 'percy' && CONTEST.due()) return CONTEST.prize();
  if (PARK.shares(f)) return;
  PEOPLE.greet(f);
  if (f.id === 'salma' && f.spot?.counter) return DAY.people.salma();
  if (f.id === 'tobi' && DAY.state.kitchen < (INDOORS.now() ? 1 : 3)) return DAY.people.tobi();
  if (INDOORS.now()?.host === f.id) return DAY.people.trade(f.id);
  if (f.id === 'mira' && HEN.sells()) return HEN.shop();
  const s = TALK.line(f);
  if (!s && f.id === 'pell') return MOLE.shop(); // first a word, then the rods
  if (s) PEOPLE.speak(f, s, Math.max(3.5, 2 + s.length * 0.055));
  updateHud();
}
/* the picture leads: the effect lands when the hand does. o.aim is where the hand goes, o.aside means he works from beside the thing */
function perform(o) {
  if (o.pre && !o.pre()) return;
  if (!o.act) return o.f();
  if (o.aside && Math.abs(player.x - o.at) > 6)
    return travel(
      { room: player.room, s: floorAt(player.y), x: o.at, y: DECK, f: () => perform({ ...o, aside: false }) },
      true,
    );
  if (o.act === 'offer') HERO.s.show = BAG.inHand();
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
