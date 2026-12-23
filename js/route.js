/* Finding the way: taps become a trip over floors and ladders. */
'use strict';

/* stick is the virtual joystick. The autopilot (tap) and a held finger write it; update() reads it beside the keys. */
const stick = { x: 0, up: false, down: false, jump: false };
let trip = null,
  fingers = new Map(),
  hold = null,
  pinch = null,
  userZoom = 1,
  actionChip = null,
  roomTipShown = false;
const stopTrip = () => {
  trip = null;
  DAY.breakChain();
};
const floorY = s => DECK - s * FLOOR;
const hasFloor = (s, x) => {
  // is there level floor for storey s at x?
  if (!s) {
    const p = ASHORE.plank();
    return x >= tail() - (p?.side < 0 ? 46 : 0) && x <= bowX() + (p?.side > 0 ? 46 : 0);
  }
  return ship.rooms.some(r => r.s === s - 1 && x >= roomX(r) && x <= roomX(r) + ROOMS[r.t].w * CELL && !hasRoof(r));
};
const floorJoined = (s, a, b) => {
  if (a > b) [a, b] = [b, a];
  for (let x = a; x < b; x += CELL / 2) if (!hasFloor(s, x)) return false;
  return hasFloor(s, b);
};
const floorAt = y => {
  if (y > DECK && y < DECK + 24) return 0; // the wreck behind the stern lies a little lower
  for (let s = 0; s <= MAX_FLOORS; s++) if (Math.abs(y - floorY(s)) < 5) return s;
  return -1;
};
/* shortest way over floors and ladders; a drop or a double jump is the fallback, so every floor can be reached */
function findRoute(x, s, tx, ts) {
  const N = [],
    node = (x, s) => {
      let i = N.findIndex(n => n.s === s && Math.abs(n.x - x) < 1);
      if (i < 0) i = N.push({ x, s, d: Infinity }) - 1;
      return i;
    };
  const a = node(x, s),
    z = node(tx, ts),
    lad = [];
  for (const r of ship.rooms)
    if (r.t === 'ladder') {
      const l = roomX(r) + 27;
      lad.push([node(l, r.s), node(l, r.s + 1)]);
    }
  for (const q of [x, tx]) for (let i = 0; i <= MAX_FLOORS; i++) if (hasFloor(i, q)) node(q, i);
  N[a].d = 0;
  const left = new Set(N.keys());
  while (left.size) {
    let u = -1;
    for (const i of left) if (u < 0 || N[i].d < N[u].d) u = i;
    left.delete(u);
    if (N[u].d === Infinity || u === z) break;
    const go = (v, c, k) => {
      if (N[u].d + c < N[v].d) Object.assign(N[v], { d: N[u].d + c, from: u, k });
    };
    for (const v of left) {
      if (N[v].s === N[u].s && floorJoined(N[u].s, N[u].x, N[v].x)) go(v, Math.abs(N[v].x - N[u].x), 'walk');
      if (Math.abs(N[v].x - N[u].x) < 1) {
        if (N[v].s === N[u].s - 1) go(v, 700, 'drop');
        if (N[v].s === N[u].s + 1) go(v, 1400, 'leap');
      }
    }
    for (const [lo, hi] of lad) {
      if (u === lo) go(hi, 120, 'climb');
      if (u === hi) go(lo, 120, 'climb');
    }
  }
  if (N[z].d === Infinity) return null;
  const out = [];
  for (let i = z; i !== a; i = N[i].from) out.unshift({ k: N[i].k, x: N[i].x, s: N[i].s });
  return out;
}
/* goal: { x, s } on the ship (local x) or { land: worldX }, plus f() to run on arrival */
function travel(goal, keep) {
  if (!keep) DAY.breakChain();
  trip = { goal, steps: null, t: 0, best: 1e9 };
  hasMoved = true;
}
function followTrip(dt) {
  stick.x = 0;
  stick.up = stick.down = stick.run = false;
  fullJumpTime -= dt;
  stick.jump = fullJumpTime > 0;
  if (hold) return followFinger();
  if (!trip) return;
  const G = trip.goal,
    walk = x => {
      const d = x - player.x;
      stick.x = Math.abs(d) < 3 ? 0 : Math.sign(d) * clamp(Math.abs(d) / 30, 0.3, 1);
      stick.run = Math.abs(d) > (player.jog ? 90 : 300);
      return !stick.x;
    };
  const done = () => {
    trip = null;
    stick.x = 0;
    player.vx = 0;
    G.f && G.f();
  };
  if ((trip.t += dt) > 14) return stopTrip();
  if (player.room) {
    // inside: walk to the thing, or leave by the door first
    if (G.room === player.room) {
      if (walk(G.x)) done();
      return;
    }
    if (G.room) return stopTrip();
    if (walk(roomX(player.room) + ROOMS[player.room.t].door))
      HERO.act('leave', () => {
        player.room = null;
        player.st = 'walk';
        if (trip) trip.steps = null;
      });
    return;
  }
  if (player.on === 'land') {
    if (G.land != null) {
      if (walk(G.land)) done();
      return;
    }
    const p = ASHORE.plank(); // the goal is on the boat: over the gangplank first
    if (!p) return stopTrip();
    if (walk(p.land)) ASHORE.goAboard();
    return;
  }
  if (!trip.steps) {
    if (player.st === 'climb') {
      const r = ladderAt();
      if (!r) {
        player.st = 'walk';
        return;
      }
      const s = G.land != null ? 0 : G.s;
      stick[s > r.s ? 'up' : 'down'] = true;
      return;
    }
    if (!player.ground) return;
    const s = floorAt(player.y);
    if (s < 0) {
      player.drop = 0.2;
      player.ground = false;
      return;
    } // down from a rooftop first
    const p = G.land != null && ASHORE.plank();
    if (G.land != null && !p) return stopTrip();
    trip.steps = p
      ? [...(findRoute(player.x, s, p.x - p.side * 6, 0) || []), { k: 'off', x: p.x + p.side * 34 }]
      : findRoute(player.x, s, G.x, G.s);
    if (!trip.steps) {
      toast('There is no way there yet.');
      return stopTrip();
    }
    trip.at = -1;
  }
  const st = trip.steps[0];
  if (!st) return done();
  const next = () => {
    trip.steps.shift();
    trip.go = false;
  };
  if (st.k === 'walk') {
    if (walk(st.x)) next();
    else if (player.ground && Math.abs(player.y - (st.s ? floorY(st.s) : deckAt(player.x))) > 12) trip.steps = null;
  } else if (st.k === 'off') {
    if (walk(st.x)) ASHORE.goAshore();
  } else if (st.k === 'climb') {
    if (Math.abs(player.y - floorY(st.s)) < 1 && player.st === 'walk') {
      player.ground = true;
      next();
    } else stick[floorY(st.s) < player.y ? 'up' : 'down'] = true;
  } else if (st.k === 'drop') {
    if (!trip.go) {
      trip.go = true;
      player.drop = 0.2;
      player.ground = false;
    } else if (player.ground) next();
  } else if (st.k === 'leap') {
    stick.jump = true;
    if (!trip.go) {
      trip.go = true;
      pressed.jump = true;
    } else if (player.ground) {
      if (floorAt(player.y) === st.s) next();
      else trip.go = false;
    } else if (player.jumps === 1 && player.vy > -30) pressed.jump = true;
  }
}
