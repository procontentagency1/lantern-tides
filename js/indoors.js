/* INSIDE THE HOUSES OF THE TOWN, where one trades. A room is a place on land far beyond the map (x0), so walking, talking, and touching work in it as they do on
   the quay; INDOORS.now() tells by where he stands. The pictures come from art/kit/indoors.py, the counter apart: whoever sells stands behind it. */
'use strict';

const INDOORS = (() => {
  const FOOT = 200, // of the 210 a room is high, his feet are here
    TALL = 210,
    WIDE = 520;
  const note = (x, s, text, sound = 'page') => ({
    x,
    s,
    f: () => (SOUND.play(sound, { vol: 0.6 }), PEOPLE.sign(x, text)),
  });
  /* x counts from the left wall. counter: [left edge, width, height of its picture, where its foot stands]; at: where the seller stands; guests: where visitors do;
     lamp: [x, y, reach]; open: hours; part: the quarter for lines; free: one may take and pay without the seller */
  const ROOMS_IN = {
    marisol: {
      x0: 40000, door: 58, host: 'marisol', at: 280, counter: [212, 136, 76, 197], guests: [384, 160], lamp: [280, 46, 170], part: 'shop',
      open: SHOP_HOURS, step: 'floor',
      closed: () => '“Seven to seven. Even I must sleep.”',
      spots: [
        note(146, 'Look at the fruit', 'Red, orange, green. She turns the best side forward each morning.', 'leaf'),
        { x: 452, s: 'Seed drawers', f: () => DAY.people.marisol('buy') },
      ],
    },
    netloft: {
      x0: 42000, door: 462, host: 'tobi', at: 338, counter: [268, 128, 68, 197], guests: [232], lamp: [330, 46, 170], part: 'net',
      open: [7, 20], step: 'floor', free: 'Wood and scrap',
      closed: () => (PEOPLE.home('netloft', 'tobi') ? '“Hm. Tomorrow.”' : 'Nobody home. It smells of tar and salt.'),
      spots: [
        note(84, 'Look out of the window', 'He can see every boat that comes in. He says he never looks.'),
        note(190, 'Look at the raft', 'Half a raft. Chalk on the first log: “Not for sale. Not yet.”', 'wood'),
        note(410, 'Look at the plan', 'Wren’s boat, drawn in blue pencil. A small heart where the stove goes.'),
      ],
    },
  }; // prettier-ignore
  /* Grandpa Wren's hut on Gullrest: nobody sells anything. gate: where its door is, for a house that is not in the town */
  ROOMS_IN.hut = {
    x0: 44000, door: 464, at: 280, guests: [], lamp: [110, 130, 190], part: 'net', open: [0, 26], step: 'wood', free: '', gate: () => ISLE.HUT, walk: 420,
    spots: [
      note(62, 'Look at the drawing', 'The coast, with every lamp on it. One more, far out at sea, where there is nothing.'),
      { x: 116, s: 'Sit by the stove', act: 'sit', f: () => STORY.stove() },
      note(151, 'Look between the boards', 'From here he could see the harbor. All of it, and every chimney.'),
      { x: 280, s: 'Read the names', f: () => STORY.wood() },
      note(390, 'Look at the coat', 'In the pocket: a pencil, a beech nut, and a list of who likes birch and who likes oak.'),
    ],
  }; // prettier-ignore
  for (const [n, r] of Object.entries(ROOMS_IN)) Object.assign(r, { n, x1: r.x0 + WIDE });
  const list = Object.values(ROOMS_IN),
    now = () =>
      (player.on === 'land' && player.x > 30000 && list.find(r => player.x >= r.x0 && player.x <= r.x1)) || null,
    open = n => world.hour >= ROOMS_IN[n].open[0] && world.hour < ROOMS_IN[n].open[1],
    frame = r => ({ x: r.x0, y: DECK - FOOT, w: WIDE, h: TALL });
  let shown = null, // the room whose people stand in it now
    guests = [], // [who, what he was doing outside]
    late = 0, // the seller comes after him in so many seconds
    door = null; // the house he goes into

  /* ---------- who is in ---------- */
  function seat(q, r, x, dir, lane) {
    guests.push(q);
    PEOPLE.put(q.id, r.x0 + x, dir, q.hold);
    q.lane = lane;
  }
  function fill(r, atOnce) {
    shown = r;
    guests = [];
    late = 0;
    const host = PEOPLE.who(r.host),
      free = [...r.guests];
    for (const q of PEOPLE.lives)
      if (q !== host && q.st === 'in' && q.inside === r.n && q.house !== r.n && free.length) {
        const x = free.shift();
        seat(q, r, x, x < r.at ? 1 : -1, DECK - 4);
      }
    if (!host) return;
    if ((atOnce && !r.free) || (host.st === 'in' && host.inside === r.n)) seat(host, r, r.at, 1, DECK - 9);
    else if (!r.free) late = 0.4; // she saw him go in
  }
  const again = () => shown && fill(shown, true);
  /* back to where they are when nobody looks: behind this door */
  function empty() {
    const r = shown;
    shown = null;
    for (const q of guests) if (!q.away) PEOPLE.keep(q, r.n, 8 + Math.random() * 14);
    guests = [];
  }
  function update(dt) {
    const r = now();
    if (door) {
      const d = TOWN.doors[door] || {};
      d.by = 'hero';
      d.open = Math.min(1, d.open + dt * 3.4);
    }
    if (shown !== r) {
      if (shown) empty();
      if (r) fill(r);
    }
    if (late && (late -= dt) <= 0) {
      late = 0;
      const q = PEOPLE.who(r.host);
      SOUND.play('door_open', { vol: 0.5 });
      seat(q, r, r.door, r.at > r.door ? 1 : -1, DECK - 2);
      PEOPLE.send(q, r.x0 + r.at, player.x > r.x0 + r.at ? 1 : -1);
    }
    /* behind the counter she steps back from the front edge of the floor */
    const h = r && guests.find(q => q.id === r.host);
    if (h) h.lane = DECK - 2 - 7 * smooth((40 - Math.abs(h.x - r.x0 - r.at)) / 24 + 0.2);
  }

  /* ---------- in and out ---------- */
  function enter(n) {
    const r = ROOMS_IN[n];
    if (fadeAction || door) return;
    door = n;
    SOUND.play('door_open');
    ASHORE.through(() => {
      if (TOWN.doors[n]) Object.assign(TOWN.doors[n], { by: null, open: 0 });
      door = null;
      Object.assign(player, { x: r.x0 + r.door, dir: r.at > r.door ? 1 : -1 });
      travel({ land: r.x0 + (r.walk ?? r.at + (r.door < r.at ? -44 : 44)) }); // straight to the counter
    });
  }
  function leave() {
    const r = now();
    if (!r || fadeAction) return;
    SOUND.play('door_open');
    ASHORE.through(() => {
      const d = TOWN.doors[r.n] || { x: r.gate() };
      d.open = 1; // it falls shut behind him
      Object.assign(player, { x: d.x, dir: 1 });
      SOUND.play('door_shut', { vol: 0.6 });
    });
  }
  /* before the door on the quay */
  const outside = n => ({
    s: open(n) ? (n === 'marisol' ? 'Go in to Marisol' : 'Go in to Tobi') : 'Knock',
    act: open(n) ? 'door' : undefined,
    aim: { x: TOWN.doors[n].knob, y: TOWN.GROUND - 50 },
    f: () => (open(n) ? enter(n) : (SOUND.play('wood', { vol: 0.7 }), PEOPLE.sign(TOWN.doors[n].x, ROOMS_IN[n].closed()))),
  }); // prettier-ignore

  /* ---------- what can be done ---------- */
  const seller = r => r.host && guests.find(q => q.id === r.host);
  function spots(r) {
    const L = [{ x: r.door, s: 'Leave', act: 'leave', f: leave }, ...r.spots];
    if (!seller(r) && r.free) L.push({ x: r.at, s: r.free, f: () => DAY.people.trade(r.host, true) });
    return L;
  }
  function option(x) {
    const r = now();
    if (!r) return null;
    const far = o => Math.max(0, Math.abs(r.x0 + o.x - x) - (o.x === r.at ? 50 : 0)), // the counter is wide
      o = spots(r)
        .filter(o => far(o) < 30)
        .sort((a, b) => far(a) - far(b))[0];
    return o && { s: o.s, act: o.act, f: o.f, far: far(o) };
  }
  /* the thing under a finger: where to stand for it */
  function target(wx) {
    const r = now(),
      o = r && spots(r).find(o => Math.abs(r.x0 + o.x - wx) < (o.x === r.at ? 62 : 36));
    return o ? r.x0 + o.x : null;
  }

  /* ---------- how it looks ---------- */
  function draw(c) {
    const r = now(),
      q = frame(r);
    c.drawImage(images['indoor_' + r.n], q.x, q.y, q.w, q.h);
  }
  const top = r => [r.x0 + r.counter[0], DECK - FOOT + r.counter[3] - r.counter[2], r.counter[1], r.counter[2]];
  return { ROOMS: ROOMS_IN, now, open, frame, update, again, enter, leave, outside, option, target, draw, seller, front: r => ({ img: images[`indoor_${r.n}_front`], box: top(r) }), has: q => guests.includes(q) }; // prettier-ignore
})();
