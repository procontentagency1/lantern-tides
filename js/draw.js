/* One whole frame: the sheets of the stage (js/stage.js) from back to front, and what is painted on each. */
'use strict';

/* a new size throws the old memory away, so only when it really changed */
function fitCanvas(c, w, h) {
  w = Math.max(1, Math.ceil(w));
  h = Math.max(1, Math.ceil(h));
  if (c.width !== w) c.width = w;
  if (c.height !== h) c.height = h;
}
const FAR = 1e6,
  shadeNow = () => Math.max(0, ...ship.rooms.map(r => 1 - r.a)),
  across = (y0, y1, dx = 0, dy = 0) => ({ x0: -FAR, x1: FAR, y0, y1, dx, dy });
/* paint on another sheet with the functions that know only ctx */
function onSheet(c, f) {
  const was = ctx;
  ctx = c;
  f();
  ctx = was;
}
/* paint in the numbers of the boat */
const aboard =
  f =>
  (c, ...a) => {
    c.translate(ship.x, ship.bob);
    f(c, ...a);
  };
const shipBox = (x0, y0, x1, y1) => ({
  x0: ship.x + x0,
  y0: ship.bob + y0,
  x1: ship.x + x1,
  y1: ship.bob + y1,
  dx: ship.x,
  dy: ship.bob,
});
/* the smallest box round those that are in view, in steps of n so that it seldom changes, moving along with dx, dy; null when none is in view */
function around(B, V, n, dx = 0, dy = 0) {
  let x0 = FAR,
    y0 = FAR,
    x1 = -FAR,
    y1 = -FAR;
  for (const [a, b, c, d] of B) {
    if (!(a <= V.R && c >= V.L && b <= V.B && d >= V.U)) continue;
    x0 = Math.min(x0, a);
    y0 = Math.min(y0, b);
    x1 = Math.max(x1, c);
    y1 = Math.max(y1, d);
  }
  if (x0 > x1) return null;
  const f = (v, d) => Math.floor((v - d) / n) * n + d;
  return { x0: f(x0, dx), y0: f(y0, dy), x1: f(x1, dx) + n, y1: f(y1, dy) + n, dx, dy };
}
let day = [255, 255, 255],
  night = 0,
  shade = 0,
  bulbs = [], // lamps that shine now: x, y, strength, true if it rides on the boat
  bulbsAt = [0, 0], // where the boat was when they were listed
  signs = null, // what the uppermost sheet shows
  hourWas = 0,
  epoch = 0, // counts leaps of the clock, after which everything is painted at once
  view0 = {};

/* ---------- behind the boat ---------- */
STAGE.sheet('sky', {
  flat: true,
  opaque: true,
  margin: 0.05,
  marginY: 0.04,
  where: () => across(-FAR, 432, camera.x * 0.96),
  key: () => epoch,
  /* the fastest cloud, and the sun, which stays with the camera */
  drift: (p, V) =>
    ((V.t - p.t) * (calm ? 2 : 8) + 0.07 * Math.abs(V.L - p.x) + 0.7 * Math.abs(V.U - p.y)) * Math.min(1.2, V.scale),
  paint: (c, L, U, R) => AIR.drawSky(c, L, U, R),
});
STAGE.sheet('rainbow', {
  flat: true,
  res: 0.5,
  margin: 0.05,
  where: () => (SURPRISE.bow > 0 ? across(-FAR, 471, camera.x * 0.96) : null),
  key: () => Math.round(SURPRISE.bow * 20),
  paint: c => SURPRISE.drawBow(c),
});
for (const [n, par, y0, y1] of [
  [0, 0.84, 272, 433],
  [1, 0.72, 322, SHORE + 2],
]) {
  let tone = '';
  STAGE.sheet('hills' + n, {
    flat: true,
    margin: 0.2,
    marginY: 0.15,
    where: () => across(y0, y1, camera.x * par),
    key: () => epoch,
    drift: () => (tone === AIR.hillsKey() ? 0 : 1),
    paint(c, L, U, R) {
      AIR.drawHills(c, L, R, n);
      tone = AIR.hillsKey();
    },
  });
}
STAGE.sheet('flock', {
  flat: true,
  margin: 0.03,
  where: () => (WILD.L.some(o => WILD.KINDS[o.k].far) ? across(-FAR, SHORE + 20, camera.x * 0.88) : null),
  every: 0.05,
  paint: c => WILD.draw(c, 'far'),
});
STAGE.sheet('mist', {
  flat: true,
  res: 0.3,
  margin: 0.08,
  where: () => (AIR.misty() ? across(485, SHORE + 6, camera.x * 0.6) : null),
  drift: (p, V) => (V.t - p.t) * 8,
  paint: (c, L, U, R) => AIR.drawMist(c, L, R),
});
/* While he is aboard, everything on land steps back: a veil of sky lies over the houses, the trees, and what stands on the quay, so that the boat and
   what can be used on it are read first. The people keep their colours, for they can be spoken to. Ashore the veil lifts, in half a second */
const VEIL = [196, 222, 232, 0.22];
let veil = 1; // 0 ashore, 1 aboard
function liftVeil(dt) {
  const to = player.on === 'land' ? 0 : 1;
  veil = calm ? to : clamp(veil + Math.sign(to - veil) * dt * 2, 0, 1);
}
const veilStep = () => (GLASS ? '' : ' ' + Math.ceil(veil * 5)), // without a card a sheet is painted again for it, five times in all
  veiled = f => (c, L, U, R, B) => {
    const a = VEIL[3] * smooth(GLASS ? veil : Math.ceil(veil * 5) / 5);
    if (c.glass) {
      c.veil = a > 0.002 ? [...VEIL.slice(0, 3), 255 * a] : null;
      f(c, L, U, R, B);
      c.veil = null;
      return;
    }
    f(c, L, U, R, B);
    if (!a) return;
    c.save();
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.globalCompositeOperation = 'source-atop';
    c.globalAlpha = a;
    c.fillStyle = `rgb(${VEIL.slice(0, 3)})`;
    c.fillRect(0, 0, c.canvas.width, c.canvas.height);
    c.restore();
  };
const inSight = V => PORTS.map(TOWN.ends).filter(([a, b]) => a < V.R + 0.3 * V.w && b > V.L - 0.3 * V.w);
STAGE.sheet('land', {
  flat: true,
  margin: 0.25,
  marginY: 0.2,
  where(V) {
    const L = inSight(V);
    return (
      L.length && {
        x0: Math.min(...L.map(q => q[0])),
        x1: Math.max(...L.map(q => q[1])),
        y0: -300,
        y1: SHORE + 16, // the rocks at both ends stand in the water
        dx: 0,
        dy: 0,
      }
    );
  },
  key: veilStep,
  paint: veiled((c, L, U, R) => {
    for (const q of PORTS) {
      const [a, b] = TOWN.ends(q);
      if (a < R && b > L) TOWN.drawPort(c, q, L, R);
    }
  }),
});

/* what stands on the quay: behind the boat, whose sheets come later */
STAGE.sheet('quay', {
  flat: true,
  loose: true,
  margin: 0.1,
  where: V =>
    inSight(V).length
      ? across(
          DECK - (ISLE.near() ? 400 : PARK.near() || MARKET.lamps().length ? 212 : 170),
          ISLE.near() ? SHORE + 4 : DECK + 24,
        )
      : null, // whole trees stand on Gullrest
  key: () =>
    DAY.state.n +
    '' +
    DAY.state.page +
    MARKET.on() +
    MARKET.lamps().length +
    BEACON.pages() +
    CONTEST.here() +
    SHELLS.low() +
    SHELLS.built() +
    !!MOLE.kite +
    veilStep(),
  every: 0.066,
  always: () => ISLE.near() && ISLE.moving(),
  paint: veiled((c, L, U, R) => {
    TOWN.draw(c, L, R, time);
    ISLE.draw(c, L, R, time);
    SHELLS.draw(c, L, R, time);
    MOLE.draw(c, L, R);
    BEACON.draw(c, L, R);
    MARKET.draw(c, L, R, time);
    PARK.draw(c, L, R, time);
    DAY.drawLand(c, L, R, time);
  }),
});
/* inside a house in town (js/indoors.js) the room covers everything outside; the dark round it is painted with it */
STAGE.sheet('indoors', {
  flat: true,
  opaque: true,
  margin: 0.1,
  where: () => (INDOORS.now() ? across(-FAR, FAR) : null),
  key: () => INDOORS.now().n,
  paint(c, L, U, R, B) {
    c.fillStyle = '#1b1626';
    c.fillRect(L, U, R - L, B - U);
    INDOORS.draw(c);
  },
});
/* what moves in the park, each thing by itself: small pictures, painted only while they are in sight */
STAGE.sheet('windbells', {
  flat: true,
  loose: true,
  small: true,
  where: V => (INDOORS.now() || V.R < 680 || V.L > 860 ? null : { x0: 684, y0: 354, x1: 856, y1: 440, dx: 0, dy: 0 }),
  always: () => LEAP.moving(),
  every: 0.05,
  key: veilStep,
  paint: veiled(c => LEAP.drawBells(c)),
});
STAGE.sheet('fountain', {
  flat: true,
  loose: true,
  small: true,
  margin: 0.2,
  where: V => {
    const x = PARK.X.fountain,
      y = TOWN.GROUND;
    return V.L < x + 70 && V.R > x - 70 ? { x0: x - 62, y0: y - 122, x1: x + 62, y1: y + 6, dx: x, dy: y } : null;
  },
  every: 0.05,
  key: veilStep,
  paint: veiled(c => PARK.drawFountain(c, time)),
});
for (const [i, q] of PARK.SWINGS.entries())
  STAGE.sheet('swing-' + i, {
    flat: true,
    loose: true,
    small: true,
    margin: 0.2,
    where: V => (q.who || q.a) && V.L < q.x + 130 && V.R > q.x - 130 ? { x0: q.x - 120, y0: q.top - 4, x1: q.x + 120, y1: DECK, dx: q.x, dy: DECK } : null, // prettier-ignore
    always: () => true,
    paint: veiled(c => SWING.draw(c, q)),
  });

/* everyone on the quay, each on a sheet of his own like the hero, painted more often while he moves */
for (const [i, q] of PEOPLE.lives.entries())
  STAGE.sheet('folk-' + q.id, {
    figure: true,
    plain: true,
    loose: true,
    small: true,
    margin: 1,
    marginY: 1,
    where() {
      if (!q.fig || !PEOPLE.seen(q)) return null;
      const [x0, y0, x1, y1] = PEOPLE.box(q);
      return { x0, y0, x1, y1, dx: q.x, dy: DECK - q.high };
    },
    always: () => q.busy > 0,
    every: 0.125 + i * 0.004,
    pace: () => (player.on === 'land' ? 1 : 2), // seen from the boat they are small
    paint: c => PEOPLE.draw(c, q),
  });
/* inside a house in town: a counter hides whoever stands behind it */
STAGE.sheet('counter', {
  flat: true,
  where() {
    const r = INDOORS.now();
    if (!r?.counter) return null;
    const [x, y, w, h] = INDOORS.front(r).box;
    return { x0: x - 2, y0: y - 2, x1: x + w + 2, y1: y + h + 2, dx: x, dy: y };
  },
  key: () => INDOORS.now().n,
  paint(c) {
    const { img, box } = INDOORS.front(INDOORS.now());
    c.drawImage(img, ...box);
  },
});

/* ---------- water ---------- */
/* a harbour is mirrored where it stands; without one only the hills are mirrored, and they move with the camera */
STAGE.sheet('sea', {
  flat: true,
  opaque: true,
  margin: 0.06,
  marginY: 0.04,
  where: V => across(SHORE, FAR, inSight(V).length ? 0 : camera.x * 0.78),
  key: V => epoch + (inSight(V).length ? 'land' : ''),
  every: 0.085,
  paint(c, L, U, R, B) {
    TIDE.drawWater(c, L, R, B);
    TIDE.drawLandMirror(c, L, R);
    TIDE.drawFoam(c, L, R);
  },
});
const boatAt = (y0, y1) => ({
  x0: ship.x + SHIP_PIC_X,
  x1: ship.x + SHIP_PIC_X + 900 + extW(),
  y0: y0 + ship.bob,
  y1: y1 + ship.bob,
  dx: ship.x,
  dy: ship.bob,
});
const mirrorRows = V => (V.B > 1000 ? 448 : 248); // an upright phone shows more water
STAGE.sheet('boatmirror', {
  flat: true,
  whole: true,
  res: 1,
  where: V => boatAt(KEEL - 4, KEEL - 4 + mirrorRows(V)),
  key: V => mirrorRows(V) + extW(),
  every: 0.075,
  paint: c => TIDE.drawBoatMirror(c, mirrorRows(view0)),
});
STAGE.sheet('raftmirror', {
  flat: true,
  whole: true,
  res: 1,
  where: V =>
    RAFT.here() && { ...shipBox(RAFT.LEFT - 8, KEEL - 4, RAFT.RIGHT + 8, KEEL - 4 + Math.min(mirrorRows(V), 180)) },
  key: V => mirrorRows(V) + RAFT.key(),
  every: 0.075,
  paint: c => RAFT.mirror(c, Math.min(mirrorRows(view0), 180)),
});
STAGE.sheet('ripples', {
  flat: true,
  fine: 0.8,
  margin: 0.06,
  marginY: 0.04,
  where: () => across(SHORE, FAR),
  every: 0.066,
  paint(c, L, U, R, B) {
    TIDE.drawWaves(c, L, R, B);
    TIDE.drawGlitter(c, L, R, view0.B);
  },
});

STAGE.sheet('lilies', {
  flat: true,
  loose: true,
  margin: 0.1,
  where: V =>
    around(
      LILIES.map(([n, x, y]) => [x, y - 3, x + images[n].width, y + images[n].height + 3]),
      V,
      40,
    ),
  every: 0.12,
  paint(c, L, U, R) {
    for (const [n, x, y] of LILIES)
      if (x < R && x + 130 > L) c.drawImage(images[n], x, y + (calm ? 0 : Math.sin(time + x) * 1.2));
  },
});

/* ---------- the boat, and what stands and moves on it ---------- */
/* the canvas that is there from the start: it takes the taps, and nothing is painted on it */
STAGE.sheet('game', { el: canvas, free: true });
/* the raft behind the stern, what grows on it, and small signs over it */
STAGE.sheet('raft', {
  flat: true,
  whole: true,
  res: () => fineness(),
  where: () => RAFT.here() && RAFT.box(),
  key: () => RAFT.key(),
  always: () => RAFT.moving,
  every: 0.5,
  paint: aboard(c => RAFT.draw(c)),
});
STAGE.sheet('boat', {
  flat: true,
  whole: true,
  res: () => fineness(),
  where: () => boatAt(SHIP_PIC_Y, KEEL + 6),
  key: () => shipKey(),
  paint: c => (c.glass ? drawShip(c) : cacheShip(c)),
});
/* the mailbox and the chest at the stern, before the wall and behind the hero */
STAGE.sheet('boxes', {
  flat: true,
  whole: true,
  small: true,
  res: () => fineness(),
  where: () => shipBox(...PORCH.box()),
  key: () => fineness() + PORCH.goods().join() + PORCH.letters,
  always: () => PORCH.moving(),
  every: 0.5,
  drift: (p, V) => (PORCH.flies() ? (V.t - p.t) / 0.06 : 0), // the flag in the wind
  paint: aboard(c => PORCH.draw(c)),
});
STAGE.sheet('ondeck', {
  flat: true,
  whole: true,
  small: true,
  where() {
    const Z = DECOR.zone('deck'),
      up = Math.min(DECK - 60, ...DECOR.list('deck').map(o => Z.y0 - o.y - DECOR.h(o) - 14));
    return shipBox(Math.min(sternX, ...DECOR.list('deck').map(o => o.x)) - 10, up, bowX() + 40, DECK + 10);
  },
  key: () => shipTurn + '' + fineness(),
  always: () => FEEL.moving,
  every: 0.5,
  res: () => fineness(),
  paint: aboard(c => drawOnDeck(c)),
});
STAGE.sheet('raftplants', {
  flat: true,
  loose: true,
  small: true,
  where: () => RAFT.here() && RAFT.box(),
  always: () => RAFT.moving,
  every: 0.1,
  paint: aboard(c => {
    RAFT.plants(c);
    RAFT.marks(c);
  }),
});
STAGE.sheet('gangplank', {
  flat: true,
  loose: true,
  small: true,
  where() {
    const b = !arranging && ASHORE.box();
    return b && shipBox(...b);
  },
  always: () => ASHORE.busy(),
  every: 0.5,
  paint: aboard(c => ASHORE.draw(c)),
});
/* a door that opens, and the tarp */
STAGE.sheet('doors', {
  flat: true,
  loose: true,
  small: true,
  where() {
    const F = ship.rooms.filter(r => (r.open > 0.01 && !arranging) || (r.t === 'kitchen' && DAY.falling));
    return (
      F.length &&
      shipBox(
        Math.min(...F.map(roomX)) - 40,
        Math.min(...F.map(r => roomY(r) - FLOOR)),
        Math.max(...F.map(r => roomX(r) + ROOMS[r.t].w * CELL)) + 40,
        Math.max(...F.map(roomY)) + 24,
      )
    );
  },
  always: () => true,
  paint: aboard(c => {
    for (const r of ship.rooms) {
      if (r.t === 'kitchen' && DAY.falling) DAY.drawKitchen(c, roomX(r), roomY(r), 1);
      if (r.open > 0.01 && !arranging) drawDoor(c, r);
    }
  }),
});
STAGE.sheet('sail', {
  flat: true,
  small: true,
  res: () => fineness(),
  where() {
    const b = !arranging && SAIL.sailBox();
    return b && shipBox(...b);
  },
  always: () => true,
  every: calm ? 0 : 0.03,
  paint: aboard(c => SAIL.drawSail(c)),
});
STAGE.sheet('flag', {
  flat: true,
  whole: true,
  small: true,
  res: () => fineness(),
  where() {
    const [, , w, h] = BOAT_ART.at.flag;
    return shipBox(1034 - w + extW(), 172, 1044 + extW(), 192 + h);
  },
  key: () => shipTurn + '' + fineness(),
  every: calm ? 0 : 0.045,
  paint: aboard(c => drawFlag(c)),
});
/* The hero and Pip each have a small sheet, and that is all that is painted in every frame. There are three places in the stack for them:
   behind the rails of the boat, before everything on land, and in the open room */
let movedAt = 0;
function people(place, here, room, extra = {}) {
  const land = place === 'land',
    on = land ? 'land' : 'ship',
    o = () => (land ? [0, 0] : [ship.x, ship.bob]),
    at = c => {
      const [x, y] = o();
      c.translate(x, y);
    };
  const small = (name, who) =>
    STAGE.sheet(name + '-' + place, {
      flat: true,
      loose: true,
      small: true,
      fine: 1,
      margin: 1,
      marginY: 1,
      ...extra,
      where() {
        const b = here() && !arranging && !(room && decorZone) && who().box(room ? room() : place),
          [x, y] = o();
        return b && { x0: x + b[0], y0: y + b[1], x1: x + b[2], y1: y + b[3], dx: x, dy: y };
      },
      always: () => who().lively(),
      every: 0.06,
      paint(c) {
        at(c);
        who().draw(c, room ? room() : place);
      },
    });
  small('cat', () => CAT);
  small('pip', () => PIP);
  STAGE.sheet('hero-' + place, {
    figure: true,
    loose: true,
    small: true,
    margin: 1,
    marginY: 1,
    ...extra,
    where() {
      if (!here() || arranging || (room && decorZone) || player.on !== on) return null;
      const [x, y] = o(),
        X = x + player.x,
        Y = y + player.y,
        swung = SWING.mine() ? 90 : 0;
      return {
        x0: X - 100 - swung,
        y0: Y - 190,
        x1: X + 100 + swung,
        y1: Y + Math.max(40, HERO.s.ground - player.y + 12),
        dx: X,
        dy: Y,
      };
    },
    /* standing still he only breathes: twenty pictures a second show that just as well */
    always(V) {
      if (player.vx || player.vy || player.st === 'climb' || HERO.busy() || HERO.doing || HERO.acting) movedAt = V.t;
      return V.t - movedAt < 1;
    },
    every: 0.045,
    paint(c) {
      at(c);
      onSheet(c, () => drawHero(player.x, player.y));
    },
  });
  small('bird', () => BIRD); // she sits on his shoulder
}
/* the hen, her egg, and the crank of the churn: three small sheets, so that a step of hers paints nothing else */
for (const [name, box, always, paint] of [
  ['churn', () => HEN.churnBox(), () => HEN.turning(), c => HEN.drawCrank(c)],
  ['egg', () => HEN.eggBox(), () => HEN.glows(), c => HEN.drawEgg(c)],
  ['hen', () => HEN.box(), () => HEN.lively(), c => HEN.draw(c)],
])
  STAGE.sheet(name, {
    flat: true,
    loose: true,
    small: true,
    fine: 1,
    margin: 1,
    marginY: 1,
    where() {
      const b = !shade && !arranging && box();
      return b && { x0: ship.x + b[0], y0: ship.bob + b[1], x1: ship.x + b[2], y1: ship.bob + b[3], dx: ship.x, dy: ship.bob };
    }, // prettier-ignore
    always,
    every: 0.06,
    paint(c) {
      c.translate(ship.x, ship.bob);
      paint(c);
    },
  });
people('deck', () => !shade);
/* rails, porch, and vines in front of him; the wind bends the vines without any painting */
for (let i = 0; i < 12; i++) {
  let q = null;
  STAGE.sheet('front' + i, {
    flat: true,
    whole: true,
    res: () => fineness(),
    where() {
      q = frontParts()[i];
      if (!q) return null;
      const [a, b, w, h] = BOAT_ART.at[q[0]],
        x = ship.x + q[1],
        y = ship.bob + q[2];
      return { x0: x + a, y0: y + b, x1: x + w, y1: y + h, dx: x, dy: y };
    },
    key: () => q[0] + fineness(),
    skew: () => -swayOf(q),
    paint: c => stampPart(c, q[0], ship.x + q[1], ship.bob + q[2]),
  });
}
/* smoke, dust, drops: outside, or in the open room */
function bits(name, here, extra, which = () => true) {
  const shown = o => which(o) && !(o.loc && player.on === 'land');
  STAGE.sheet(name, {
    flat: true,
    loose: true,
    small: true,
    ...extra,
    where: V =>
      here()
        ? around(
            particles.filter(shown).map(o => {
              const r = o.r + (o.grow || 0) + 3,
                x = o.x + (o.loc ? ship.x : 0),
                y = o.y + (o.loc ? ship.bob : 0);
              return [x - r, y - r, x + r, y + r];
            }),
            V,
            60,
          )
        : null,
    always: () => true,
    paint: c =>
      onSheet(c, () => {
        for (const o of particles) if (!o.loc && shown(o)) drawParticle(o);
        c.translate(ship.x, ship.bob);
        for (const o of particles) if (o.loc && shown(o)) drawParticle(o);
      }),
  });
}

/* ---------- on the water, before the boat ---------- */
function drawHullFoam(c) {
  const e = extW(),
    wob = calm ? 0 : time,
    sp = ship.v / 330,
    r = calm ? 0 : (time * 0.7) % 1;
  for (const [x, s] of [
    [366, -1],
    [1118 + e, 1],
  ])
    for (let i = 0; i < 3; i++) {
      const k = (i + r) / 3,
        len = 30 + 90 * k + 120 * Math.max(0, -sp * s);
      c.globalAlpha = 0.85 * (1 - k);
      TIDE.glint(c, 'white', x + s * (len * 0.3 + 12 * k), KEEL - 2 + i * 3.5, len, 7);
    }
  if (RAFT.here())
    for (let x = RAFT.LEFT + 30, i = 0; x < RAFT.RIGHT; x += 46, i++) {
      const s = Math.sin(wob * 0.8 + i * 2.3);
      c.globalAlpha = 0.5 + 0.25 * s;
      TIDE.glint(c, 'white', x + 8 * s, KEEL, 66 + 18 * s, 5);
    }
  for (let x = 385, i = 0; x < 1105 + e; x += 46, i++) {
    const s = Math.sin(wob * 0.9 + i * 1.9);
    c.globalAlpha = 0.55 + 0.25 * s;
    TIDE.glint(c, 'white', x + 8 * s, KEEL, 74 + 18 * s, 5);
  }
  TIDE.plain(c);
}
STAGE.sheet('foam', {
  flat: true,
  small: true,
  margin: 0.05,
  where: () => shipBox(RAFT.here() ? RAFT.LEFT - 210 : 150, KEEL - 9, 1334 + extW(), KEEL + 13),
  every: 0.045,
  paint: aboard(drawHullFoam),
});
STAGE.sheet('swell', {
  flat: true,
  loose: true,
  small: true,
  where: V => {
    const b = !arranging && SAIL.swellBox();
    return b ? around([b], V, 40) : null;
  },
  always: () => true,
  every: 0.03,
  paint: (c, L, U, R) => SAIL.drawSwell(c, L, R),
});
STAGE.sheet('shore', {
  flat: true,
  loose: true,
  margin: 0.1,
  marginY: 0.1,
  where: V =>
    around(
      TIDE.REEDS.map(q => [q.x - 95 * q.s, q.y - 155 * q.s, q.x + 95 * q.s, q.y + 4]),
      V,
      40,
    ),
  always: () => TIDE.REEDS.some(q => q.push > 0.02),
  every: 0.066,
  paint: (c, L, U, R) => TIDE.drawReeds(c, L, R),
});
STAGE.sheet('wake', {
  flat: true,
  loose: true,
  margin: 0.02,
  where: V => (nightNow() > 0.7 ? null : TIDE.wakeBox(V)),
  every: 0.05,
  paint: (c, L, U, R) => TIDE.drawWake(c, L, R),
});
const creatures = (layer, V) =>
  around(
    WILD.L.filter(o => WILD.layer(o) === layer).map(o => {
      const [x, y] = WILD.KINDS[o.k].at(o),
        r = 60 + WILD.KINDS[o.k].r * 1.6;
      return [x - r, y - r, x + r, y + r];
    }),
    V,
    60,
  );
STAGE.sheet('fish', {
  flat: true,
  loose: true,
  small: true,
  where: V => creatures('sea', V),
  always: () => true,
  paint: c => WILD.draw(c, 'sea'),
});
/* pigeons on their way up or down */
STAGE.sheet('pigeons', {
  flat: true,
  loose: true,
  small: true,
  where: V =>
    TOWN.near() &&
    around(
      TOWN.aloft().map(b => [b.x - 30, DECK - b.up + b.y - 40, b.x + 30, DECK - b.up + b.y + 14]),
      V,
      60,
    ),
  always: () => true,
  paint: c => TOWN.aloft().forEach(b => TOWN.drawBird(c, b, time)),
});
BEACON.BOATS.forEach(([x], i) =>
  STAGE.sheet('moored' + i, {
    flat: true,
    loose: true,
    small: true,
    where: V => (BEACON.anchored() && V.L < x + 90 && V.R > x - 90 ? { x0: x - 80, y0: SHORE - 110, x1: x + 80, y1: SHORE + 60, dx: 0, dy: 0 } : null), // prettier-ignore
    every: 0.12,
    paint: c => BEACON.drawBoats(c, i),
  }),
);
/* the kite over the Breakwater, its line, its tail */
STAGE.sheet('kite', {
  flat: true,
  loose: true,
  small: true,
  where() {
    const b = MOLE.kiteBox();
    return b && { x0: b[0], y0: b[1], x1: b[2], y1: b[3], dx: 0, dy: 0 };
  },
  always: () => true,
  paint: c => MOLE.kite && MOLE.drawKite(c),
});
STAGE.sheet('landing', {
  flat: true,
  loose: true,
  small: true,
  where() {
    const b = ASHORE.landingBox();
    return b && { x0: b[0], y0: b[1], x1: b[2], y1: b[3], dx: 0, dy: 0 };
  },
  every: 0.5,
  paint: c => ASHORE.drawLanding(c),
});
/* where a small friend can go, and what is scratched there: behind everybody */
for (let i = 0; i < 6; i++) {
  let p = null;
  STAGE.sheet('errand' + i, {
    flat: true,
    loose: true,
    small: true,
    fine: 1,
    where(V) {
      p = player.on === 'land' && !INDOORS.now() ? ERRAND.here(V.L, V.R)[i] : null;
      if (!p) return null;
      const y = ERRAND.markY(p);
      return { x0: p.x - 30, y0: y - 56, x1: p.x + 30, y1: y + 28, dx: p.x, dy: y };
    },
    key: () => p.id,
    always: () => ERRAND.stirs(p),
    every: 0.06,
    paint: c => onSheet(c, () => ERRAND.draw(c, p, time)),
  });
}
people('land', () => player.on === 'land');
/* what drifts by on the wind (js/leap.js) */
STAGE.sheet('wind', {
  flat: true,
  loose: true,
  small: true,
  where() {
    const g = LEAP.gift;
    return g && !arranging && { x0: g.x - 26, y0: g.y - 26, x1: g.x + 26, y1: g.y + 26, dx: g.x, dy: g.y };
  },
  always: () => true,
  every: 0.05,
  paint: c => LEAP.draw(c),
});
/* what a morning left on deck */
STAGE.sheet('left', {
  flat: true,
  loose: true,
  small: true,
  where() {
    const b = !arranging && SURPRISE.box();
    return b && { x0: ship.x + b[0], y0: b[1] + ship.bob, x1: ship.x + b[2], y1: b[3] + ship.bob, dx: ship.x, dy: ship.bob }; // prettier-ignore
  },
  every: 0.1,
  paint(c) {
    c.translate(ship.x, ship.bob);
    SURPRISE.draw(c);
  },
});
STAGE.sheet('drift', {
  flat: true,
  loose: true,
  small: true,
  margin: 0.05,
  where: V =>
    arranging
      ? null
      : DAY.drift.some(o => o.st)
        ? across(250, FAR)
        : around(
            DAY.drift.map(o => [o.x - 45, o.y - 36, o.x + 45, o.y + 32]),
            V,
            60,
          ),
  always: () => DAY.drift.some(o => o.st),
  every: 0.08,
  paint: (c, L, U, R) => DAY.drawSea(c, L, R, time),
});
/* shadows in the water, the line, and the float (js/fish.js) */
STAGE.sheet('fish', {
  flat: true,
  loose: true,
  small: true,
  margin: 0.05,
  where: V => (arranging ? null : around(FISH.box(), V, 20)),
  always: () => true,
  paint: c => FISH.draw(c, time),
});
/* the trial of js/deep.js: seen into the water */
STAGE.sheet('deep', {
  flat: true,
  where: () => (DEEP.open > 0 ? across(DECK - 260, FAR) : null),
  always: () => true,
  paint: (c, L, U, R, B) => DEEP.draw(c, L, U, R, B, time),
});
STAGE.sheet('float', {
  flat: true,
  loose: true,
  small: true,
  where: V => (arranging ? null : VOYAGE.box(V)),
  always: () => true,
  paint: (c, L, U, R) => VOYAGE.draw(c, L, R, time),
});
for (let i = 0; i < 4; i++) {
  let g = null;
  STAGE.sheet('gust' + i, {
    flat: true,
    loose: true,
    small: true,
    where(V) {
      g = arranging || player.room ? null : SAIL.shown(i, V.L, V.R);
      return g && { x0: g.x - 200, y0: g.y - 78, x1: g.x + 200, y1: g.y + 60, dx: g.x, dy: g.y };
    },
    always: () => true,
    every: 0.03,
    paint: c => SAIL.drawGust(c, g),
  });
}
STAGE.sheet('gulls', {
  flat: true,
  loose: true,
  small: true,
  where: V => (arranging ? null : creatures('air', V)),
  always: () => WILD.L.some(o => o.k === 'gulls' && o.st !== 'sit'),
  every: 0.06,
  paint: c => WILD.draw(c, 'air'),
});
/* smoke and spray apart: one sheet round both would be as large as the boat */
bits(
  'smoke',
  () => !shade,
  {},
  o => o.y < 500,
);
bits(
  'bits',
  () => !shade,
  {},
  o => o.y >= 500,
);
STAGE.sheet('nearmist', {
  flat: true,
  res: 0.3,
  margin: 0.08,
  where: () => (AIR.misty(true) ? across(KEEL - 30, KEEL + 190) : null),
  drift: (p, V) => (V.t - p.t) * 8,
  paint: (c, L, U, R) => AIR.drawMist(c, L, R, 2),
});

/* ---------- a room you are in opens out over the boat; the rest steps back into shade ---------- */
/* once it is open, the whole world outside and its shade become one picture, painted a few times a second */
const outside = STAGE.sheets.filter(q => !q.free).map(q => q.name);
STAGE.sheet('outside', {
  indoor: true,
  opaque: true,
  margin: 0,
  where: V => !GLASS && V.indoors && across(-FAR, FAR),
  key: () => epoch,
  every: 0.12,
  paint(c, L, U, R, B) {
    c.imageSmoothingQuality = 'low';
    for (const n of outside) STAGE.lay(c, n);
    c.globalAlpha = 0.62;
    c.fillStyle = '#0e1a38';
    c.fillRect(L, U, R - L, B - U);
  },
});
const shadeBox = document.createElement('div');
shadeBox.id = 'shade';
$('stage').append(shadeBox);
/* the card paints the shade like anything else */
STAGE.sheet('shade', {
  flat: true,
  where: () => (GLASS && shade ? across(-FAR, FAR) : null),
  paint(c, L, U, R, B) {
    c.globalAlpha = 0.62 * shade;
    c.fillStyle = '#0e1a38';
    c.fillRect(L, U, R - L, B - U);
  },
});
STAGE.sheet('room', {
  /* the broken kitchen is painted grey over its colours, which the card's brush cannot do */
  flat: () => !(DAY.state.kitchen < 3 && ship.rooms.some(r => r.t === 'kitchen' && r.a < 1)),
  indoor: true,
  margin: 0.02,
  marginY: 0.02,
  where() {
    const F = ship.rooms.filter(r => r.a < 1).map(DECOR.frame);
    return (
      F.length && {
        x0: ship.x + Math.min(...F.map(f => f.x)) - 5,
        x1: ship.x + Math.max(...F.map(f => f.x + f.w)) + 5,
        y0: ship.bob + Math.min(...F.map(f => f.y)) - 5,
        y1: ship.bob + Math.max(...F.map(f => f.y + f.h)) + 5,
        dx: ship.x,
        dy: ship.bob,
      }
    );
  },
  key: () => epoch + ship.rooms.filter(r => r.a < 1).map(r => r.k),
  always: () => !!decorZone || FEEL.moving || ship.rooms.some(r => r.a > 0 && r.a < 1),
  every: 0.12,
  paint(c) {
    c.translate(ship.x, ship.bob);
    for (const r of ship.rooms) if (r.a < 1) DECOR.inside(c, r, 1 - r.a);
  },
});
STAGE.sheet('marks', {
  own: true,
  indoor: true,
  where: () => (decorZone ? across(-FAR, FAR) : null),
  always: () => true,
  paint: aboard(c => onSheet(c, drawMarks)),
});
const openRoom = () => ship.rooms.find(r => r.a < 0.5);
people('room', () => shade && openRoom(), openRoom, { indoor: true });
bits('bits-room', () => shade, { indoor: true });

/* ---------- time of day: one small picture of light, multiplied over all that is below ---------- */
const isDark = () => night > 0.01 || day[2] < 250;
STAGE.sheet('light', {
  flat: true,
  opaque: true,
  blend: 'multiply',
  fine: 1 / LIGHT_SCALE,
  indoor: true,
  margin: 0.06,
  marginY: 0.04,
  where: () => (isDark() ? across(-FAR, FAR, ship.x) : null),
  key: () => epoch,
  always: () => ship.rooms.some(r => r.a > 0 && r.a < 1),
  /* the sun stays with the camera and harbour lamps with the land: a few pixels of play in light this soft cannot be seen */
  drift: (p, V) =>
    (Math.abs(V.L - p.x - V.bx + p.dx) + Math.abs(V.U - p.y) + (inSight(V).length ? Math.abs(V.bx - p.dx) : 0)) * 0.2,
  every: 0.12,
  paint: (c, L, U, R, B) => paintLight(c, L, U, R, B),
});
function paintLight(c, L, U, R, B) {
  const n = Math.min(1, night * 1.05),
    bx = ship.x,
    by = ship.bob,
    ex = L - 90,
    ey = R + 90;
  bulbs = [];
  bulbsAt = [ship.x, ship.bob];
  c.fillStyle = `rgb(${day.map(Math.round)})`;
  c.fillRect(L, U, R - L, B - U);
  AIR.cutLight(c, night, L, R);
  const room = INDOORS.now();
  const pool = (x, y, rx, ry, a) => {
      if (a < 0.01 || x + rx < L || x - rx > R) return;
      c.globalAlpha = a;
      c.drawImage(lightPool, x - rx, y - ry, rx * 2, ry * 2);
    },
    lamp = (x, y, r, a) => {
      pool(x, y, r, r, a * 0.9);
      if (x > ex && x < ey) bulbs.push([x, y, a, aboard]);
    };
  if (room) {
    /* evening in a room: its lamp burns, and the corners stay dim */
    c.globalAlpha = Math.min(1, n * 1.3);
    c.fillStyle = '#a98d8f';
    c.fillRect(L, U, R - L, B - U);
    c.globalAlpha = (day[2] < 250 ? 1 : 0) * (1 - Math.min(1, n * 1.3));
    c.fillStyle = '#fff4e2';
    c.fillRect(L, U, R - L, B - U);
    const q = INDOORS.frame(room),
      [x, y, reach] = room.lamp;
    pool(q.x + x, q.y + y + 40, reach * 1.6, reach * 1.05, n * 0.95);
    bulbs.push([q.x + x, q.y + y, n, false]);
    return;
  }
  const aboat = player.on === 'ship'; // ashore the boat is out of the picture, and so are its lamps
  let aboard = aboat;
  for (const r of aboat ? ship.rooms : []) {
    const m = ROOMS[r.t];
    if (!m.door) continue;
    const x = bx + roomX(r),
      y = roomY(r) - FLOOR + by;
    for (const [q, v] of m.lamps) lamp(x + q, y + v, 74, n);
    /* a lamp that burns inside lights the window, the little pane on the roof, and the boards below. Put it out, and the house is dark */
    if (!DECOR.lights(r).length) continue;
    for (const [a, b, w, h] of m.panes) {
      const cx = x + a + w / 2,
        cy = y + b + h / 2;
      pool(cx, cy, w * 0.95, h * 1.1, n * 0.6);
      c.globalAlpha = n * 0.92;
      c.fillStyle = '#ffdba4';
      c.fillRect(x + a, y + b, w, h);
      pool(cx - 8, y + FLOOR, w * 0.8, 26, n * 0.55);
      pool(cx, 2 * KEEL - cy, w * 0.75, h * 1.3, n * 0.6); // its mirror in the water
      if (cx > ex && cx < ey) bulbs.push([cx, cy, n * 0.4, true]);
    }
    pool(x + (m.leaf[0] + m.leaf[1]) / 2, y + FLOOR - m.leaf[2] + 28, 26, 26, n * 0.75);
    if (hasRoof(r) && ROOFS[r.t].pane) pool(x + ROOFS[r.t].pane[0], y + ROOFS[r.t].pane[1], 26, 26, n * 0.95);
  }
  for (const [x, y, r] of aboat ? DECOR.lights('deck') : []) lamp(bx + x, by + y, r, n);
  {
    const on = player.on,
      q = PIP.light(on, null);
    if (q) pool(q[0] + (on === 'ship' ? bx : 0), q[1], q[2], q[2], n * 0.8);
  }
  if (aboat && RAFT.whole()) lamp(bx + RAFT.LAMP[0], by + RAFT.LAMP[1], 74, n);
  aboard = false;
  for (const [x, y, r, a] of WILD.lights()) lamp(x, y, r, n * a);
  aboard = aboat;
  if (aboat) lamp(bx + 399, 493 + by, 130, n); // by the stairs at the stern
  for (const r of ship.rooms)
    if (r.a < 1) {
      const q = DECOR.frame(r);
      for (const b of bulbs)
        if (b[0] > bx + q.x - 6 && b[0] < bx + q.x + q.w + 6 && b[1] > q.y && b[1] < q.y + q.h) b[2] *= r.a;
    } // lamps behind the open room stay behind it
  /* the open room: its own lamps light it */
  for (const r of ship.rooms) {
    const a = 1 - r.a;
    if (a < 0.01) continue;
    const q = DECOR.frame(r),
      N = DECOR.lights(r),
      pip = PIP.light('ship', r.k),
      glass = r.t === 'greenhouse';
    c.save();
    c.beginPath();
    c.rect(bx + q.x, q.y + by, q.w, q.h);
    c.clip();
    c.globalAlpha = a;
    c.fillStyle = N.length ? (glass ? '#8f8aa8' : '#c9a58c') : glass ? `rgb(${day.map(Math.round)})` : '#8580a6';
    if (n > 0.3 || !glass) {
      c.globalAlpha = a * Math.min(1, n * 1.3);
      c.fillRect(bx + q.x, q.y + by, q.w, q.h);
    }
    if (day[2] < 250 || n > 0) {
      c.globalAlpha = a * (1 - Math.min(1, n * 1.3));
      c.fillStyle = '#fff4e2';
      c.fillRect(bx + q.x, q.y + by, q.w, q.h);
    }
    c.globalAlpha = a;
    if (pip) pool(bx + pip[0], by + pip[1], pip[2] * 1.3, pip[2] * 1.1, a * n * 0.8);
    for (const [x, y, R0] of N) {
      pool(bx + x, by + y + 10, R0 * 1.5, R0 * 1.25, a * n * 0.95);
      bulbs.push([bx + x, by + y, a * n, true]);
    }
    c.restore();
  }
  aboard = false;
  /* what the boat hides does not shine through it */
  const hidden = (x, y) =>
    aboat &&
    x > bx + 350 &&
    x < bx + 1140 + extW() &&
    (y > DECK - 10 ||
      ship.rooms.some(r => x > bx + roomX(r) && x < bx + roomX(r) + ROOMS[r.t].w * CELL && y < roomY(r) && y > roomY(r) - FLOOR - 40)); // prettier-ignore
  for (const [x, y] of PORT_LAMPS) if (!hidden(x, y)) lamp(x, y, 72, n);
  if (TOWN.near()) {
    for (const [x, y] of TOWN.lamps) if (!hidden(x, y)) lamp(x, y, 72, n);
    for (const [x, y, w, h] of TOWN.windows()) {
      if (hidden(x, y)) continue;
      pool(x, y, w * 1.1, h * 1.1, n * 0.8);
      if (x > ex && x < ey) bulbs.push([x, y, n * WINDOW, false]);
    }
  }
  if (ISLE.near()) {
    for (const [x, y] of ISLE.A.lamps) if (!hidden(x, y)) lamp(x, y, 72, n);
    for (const [x, y] of ISLE.lamps()) if (!hidden(x, y)) lamp(x, y, 190, n);
  }
  if (MOLE.near()) {
    for (const [x, y] of MOLE.A.lamps) if (!hidden(x, y)) lamp(x, y, 72, n);
    if (PEOPLE.lit('pell'))
      for (const [x, y, w, h] of MOLE.A.windows) {
        pool(x + w / 2, y + h / 2, w * 1.1, h * 1.1, n * 0.8);
        if (x > ex && x < ey) bulbs.push([x + w / 2, y + h / 2, n * WINDOW, false]);
      }
  }
  for (const [x, y] of MARKET.lamps()) if (!hidden(x, y)) lamp(x, y + 14, 88, n);
  if (MARKET.shine()) pool(R - 60, SHORE - 60, 1300, 620, n * MARKET.shine());
  if (DAY.stallOpen()) for (const d of [-46, 0, 46]) lamp(DAY.STALL.x + d, DECK - 95, 70, n);
}

/* ---------- what shines by itself, on top of the light ---------- */
/* the light from the sea sweeps over the water and the houses, before everything (js/market.js) */
STAGE.sheet('beam', {
  small: true,
  loose: true,
  res: 0.25,
  margin: 0,
  where: () => (MARKET.shine() > 0.01 ? across(180, SHORE + 90) : null),
  every: 0.05,
  key: () => Math.round(MARKET.shine() * 30),
  paint(c, L, U, R) {
    const a = MARKET.shine(),
      ray = c.createLinearGradient(R, 0, L, 0),
      tall = R - L;
    ray.addColorStop(0, `rgba(255,244,205,${0.85 * a})`);
    ray.addColorStop(0.5, `rgba(255,238,190,${0.42 * a})`);
    ray.addColorStop(1, 'rgba(255,236,190,0)');
    c.fillStyle = ray;
    for (const w of [0.16, 0.11, 0.06]) {
      c.globalAlpha = 0.45;
      c.beginPath();
      c.moveTo(R, SHORE - 66);
      c.lineTo(L, SHORE - 90 - tall * w);
      c.lineTo(L, SHORE - 40 + tall * w * 0.5);
      c.lineTo(R, SHORE - 50);
      c.fill();
    }
    c.globalAlpha = a * 0.9;
    c.drawImage(lightPool, R - 170, SHORE - 230, 340, 340);
    c.globalAlpha = 1;
  },
});
STAGE.sheet('stars', {
  flat: true,
  small: true,
  margin: 0,
  where: V => (night > 0.01 && V.U < 432 ? { ...across(-FAR, 432, V.L, V.U), y0: V.U } : null),
  every: 0.07,
  always: () => !!AIR.fall,
  paint: c => AIR.drawNight(c, view0.L, view0.U, night),
});
/* halos of the lamps, and what they lay on the water: those of the boat move with it, the others stay on land */
for (const own of [true, false]) {
  const mine = () => {
      const [x0, y0] = own ? [ship.x - bulbsAt[0], ship.bob - bulbsAt[1]] : [0, 0];
      return bulbs.filter(b => b[2] > 0.02 && b[3] === own).map(([x, y, a]) => [x + x0, y + y0, a]);
    },
    home = () => (own ? [ship.x, ship.bob] : [0, 0]),
    n = own ? 'boat' : 'land';
  STAGE.sheet('halos-' + n, {
    flat: true,
    blend: 'plus-lighter',
    indoor: true,
    loose: true,
    small: true,
    where: V =>
      around(
        mine().map(([x, y]) => [x - 31, y - 31, x + 31, y + 31]),
        V,
        40,
        ...home(),
      ),
    key: () =>
      bulbs
        .filter(b => b[2] > 0.02 && b[3] === own)
        .map(b => [(b[0] - (own ? bulbsAt[0] : 0)).toFixed(), b[2].toFixed(2)]) + '',
    paint(c) {
      c.imageSmoothingQuality = 'low';
      for (const [x, y, a] of mine()) {
        c.globalAlpha = a * 0.5;
        c.drawImage(lampHalo, x - 30, y - 30, 60, 60);
      }
    },
  });
  STAGE.sheet('pillars-' + n, {
    flat: true,
    blend: 'plus-lighter',
    loose: true,
    where: V =>
      shade
        ? null
        : around(
            mine()
              .filter(b => own || b[2] > WINDOW)
              .map(([x]) => [x - 45, SHORE, x + 45, 860]),
            V,
            40,
            ...home(),
          ),
    every: 0.066,
    paint(c) {
      c.globalCompositeOperation = 'lighter';
      TIDE.drawPillars(c, own ? mine() : mine().filter(b => b[2] > WINDOW)); // a window is too weak to reach the water
    },
  });
}
STAGE.sheet('gleam', {
  flat: true,
  blend: 'plus-lighter',
  margin: 0.02,
  where: () => (night > 0.01 && !shade ? across(SHORE, FAR) : null),
  every: 0.05,
  paint(c, L, U, R) {
    c.globalCompositeOperation = 'lighter'; // strokes that cross shine brighter
    TIDE.drawGlitter(c, L, R, view0.B, night);
    TIDE.drawWake(c, L, R, night);
  },
});

/* inside a house in town nothing of the world outside is painted */
for (const q of STAGE.sheets)
  if (
    !/^(indoors|counter|folk-.*|hero-land|pip-land|cat-land|bits-?.*|light|halos-land|game)$/.test(q.name) &&
    q.where
  ) {
    const f = q.where;
    q.where = V => (INDOORS.now() ? null : f(V));
  }
/* on land the boat is out of the picture */
for (const q of STAGE.sheets)
  if (
    /^(boat|boatmirror|raft|raftmirror|raftplants|churn|egg|hen|ondeck|gangplank|doors|flag|pip-deck|cat-deck|front\d+|foam|wake|drift)$/.test(
      q.name,
    )
  ) {
    const f = q.where;
    q.where = V => (player.on === 'land' ? null : f(V));
  }

/* ---------- signs, the marker of a tap, finds that fly into the bag, arranging, and the dark between two days ---------- */
STAGE.sheet('signs', {
  own: true,
  indoor: true,
  margin: 0,
  where: () => (signs ? across(...signs.band) : null),
  key: () => signs.key,
  always: () => signs.busy,
  paint: (c, L, U, R, B) => onSheet(c, () => paintSigns(c, L, U, R, B)),
});
let signTurn = 0;
/* what there is to show; key says when it must be written again */
function signsNow(V) {
  const o = arranging ? null : nearbyAction(),
    sign =
      o &&
      !decorZone &&
      !(touch && o.quiet) &&
      !(o.fish && !FISH.glow()) &&
      !trip &&
      !hold &&
      !HERO.acting &&
      Math.abs(player.vx) < 60 &&
      $('modal').hidden &&
      !atHelm()
        ? [o.x + (player.on === 'ship' ? ship.x : 0), o.y - 142, touch ? '' : 'E', o.s]
        : null,
    busy =
      arranging ||
      (trip && !calm) ||
      FEEL.flights.length > 0 ||
      FRIENDS.rising.length > 0 ||
      FRIENDS.calls() ||
      !!GUIDE.point ||
      fade > 0;
  if (!sign) {
    actionChip = null;
    signTurn++; // the next one is painted anew, and with it the place that answers a finger
  }
  const path = !DEEP.st && !sign && !busy && !trip && !decorZone && $('modal').hidden && ASHORE.sign();
  if (!busy && !sign && !trip && !speech && !path) return null;
  const glow = o?.fish ? FISH.glow() : 1;
  const label = sign && { ...labelAt(sign), alpha: glow },
    way = path && labelAt(path),
    words = speech && !arranging && wordsAt(speech, label || way);
  /* labels and the marker need a strip of the screen, the rest needs all of it */
  const Y = [];
  for (const q of [label, way, words]) if (q) Y.push(q.box[1] - 4 * q.z, q.box[3] + 4 * q.z);
  if (trip) {
    const y = trip.goal.land != null ? DECK : floorY(trip.goal.s) + ship.bob;
    Y.push(y - 34, y + 6);
  }
  return {
    label,
    way,
    words,
    band:
      arranging || FEEL.flights.length || FRIENDS.rising.length || FRIENDS.calls() || GUIDE.point || fade > 0
        ? [-FAR, FAR]
        : [Math.min(...Y), Math.max(...Y)],
    busy: !!busy,
    key: [
      signTurn,
      sign,
      glow.toFixed(1),
      label && label.hx.toFixed(1),
      way && way.hx.toFixed(1),
      path,
      trip && trip.goal.x,
      words && [words.x, words.y.toFixed(1), words.hx.toFixed(1), words.s],
      V.L.toFixed(1),
      V.U.toFixed(1),
      V.scale,
    ].join(),
  };
}
function paintSigns(c, L, U, R, B) {
  if (FEEL.flights.length) {
    const q = $('bBag').getBoundingClientRect(),
      k = screenW / innerWidth / scale;
    FEEL.draw(c, ship.x, ship.bob, { x: view0.L + (q.left + q.width / 2) * k, y: view0.U + (q.top + q.height / 2) * k }, 22 * k); // prettier-ignore
  }
  FRIENDS.draw(c);
  if (arranging) drawArrange();
  else {
    drawTapMarker();
    if (signs.label) actionChip = drawLabel(signs.label);
    if (signs.way) drawLabel(signs.way);
    if (signs.words) drawSpeech(signs.words);
    GUIDE.draw(c, L, U, R, B, signSize());
  }
  if (fade > 0) {
    c.globalAlpha = Math.min(1, fade);
    c.fillStyle = '#0d1c3a';
    c.fillRect(L, U, R - L, B - U);
  }
}

let rest = 0;
function draw() {
  const whole = v => Math.round(v * scale) / scale, // the view moves by whole pixels
    L = whole(camera.x - viewW / 2),
    U = whole(camera.y - viewH / 2),
    V = { L, U, R: L + viewW, B: U + viewH, w: viewW, h: viewH, scale, px: innerWidth / screenW, t: time };
  V.still =
    Math.abs(L - ship.x - view0.L + view0.bx) + Math.abs(U - view0.U) < 0.02 && Math.abs(scale / view0.scale - 1) < 2e-4 && !ship.v; // prettier-ignore
  V.bx = ship.x;
  V.steady = Math.abs(scale / view0.scale - 1) < 2e-4;
  const leap = Math.abs(world.hour - hourWas) > 0.04 || view0.effects !== effects || view0.scale === undefined;
  if (leap) epoch++;
  hourWas = world.hour;
  V.effects = effects;
  view0 = V;
  /* while a page lies over the game, nothing moves behind it */
  if (!$('modal').hidden && V.still && !leap && ++rest % 6) return;
  day = skyLight();
  night = nightNow(day);
  shade = shadeNow();
  V.indoors = shade === 1 && !GLASS;
  V.shut = shade === 1;
  AIR.now(day);
  if (!GLASS) AIR.tintHills();
  signs = signsNow(V);
  /* a jolt moves the picture by a pixel or two; never when the player asked for less movement */
  const j = FEEL.jolt > 0.05 ? FEEL.jolt : 0,
    jolt = j ? `translate(${j * Math.sin(time * 71)}px,${j * Math.cos(time * 53)}px)` : '';
  if ($('stage').style.transform !== jolt) $('stage').style.transform = jolt;
  shadeBox.style.display = shade && shade < 1 && !GLASS ? '' : 'none';
  shadeBox.style.opacity = 0.62 * shade;
  STAGE.show(V);
}
const anyRoomOpen = () => ship.rooms.some(r => r.a < 1);
function drawParticle(o) {
  const k = o.t / o.life,
    r = o.r + (o.grow || 0) * k;
  ctx.globalAlpha = (1 - k) * (o.soft ? 0.5 : 0.9);
  ctx.fillStyle = o.c;
  const q = Math.round(r / 2) * 2;
  if (q > 5) {
    ctx.fillRect(o.x - q / 2 + 2, o.y - q / 2, q - 4, q);
    ctx.fillRect(o.x - q / 2, o.y - q / 2 + 2, q, q - 4);
  } else ctx.fillRect(o.x - q / 2, o.y - q / 2, q, q);
  ctx.globalAlpha = 1;
}
