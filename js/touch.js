/* Finger and mouse: tap to go there, hold to lead, swipe up to jump, pinch to zoom. */
'use strict';

/* a held finger leads the way: beside the hero walks (further is faster), above or below a ladder climbs */
function followFinger() {
  const s = (scale * innerWidth) / screenW,
    hx = (player.x + (player.on === 'ship' ? ship.x : 0) - camera.x) * s + innerWidth / 2,
    hy = (player.y - 55 - camera.y) * s + innerHeight / 2;
  const dx = hold.x - hx,
    dy = hold.y - hy,
    lad =
      !player.room &&
      player.on === 'ship' &&
      ship.rooms.find(
        r =>
          r.t === 'ladder' &&
          Math.abs(player.x - roomX(r) - 27) < 62 &&
          player.y <= roomY(r) + 3 &&
          player.y >= roomY(r) - FLOOR - 3,
      );
  if (player.st === 'climb') {
    if (Math.abs(dy) > 16) stick[dy < 0 ? 'up' : 'down'] = true;
    else if (Math.abs(dx) > 70) stick.x = Math.sign(dx);
    return;
  }
  if (
    lad &&
    Math.abs(dy) > 44 &&
    Math.abs(dy) > Math.abs(dx) * 0.7 &&
    (dy < 0 ? player.y > roomY(lad) - FLOOR + 4 : player.y < roomY(lad) - 4)
  ) {
    const d = roomX(lad) + 27 - player.x;
    if (Math.abs(d) > 14) stick.x = Math.sign(d) * 0.7;
    else stick[dy < 0 ? 'up' : 'down'] = true;
    return;
  }
  if (Math.abs(dx) > 20) {
    stick.x = Math.sign(dx) * clamp(Math.abs(dx) / 60, 0.45, 1);
    stick.run = Math.abs(dx) > (player.jog ? 105 : 130);
  }
}
/* only the door itself lets you in; on a small screen the target grows a little so a thumb can hit it */
const onDoor = (r, x, y) =>
  Math.abs(x - roomX(r) - ROOMS[r.t].door) < clamp((18 * screenW) / innerWidth / scale, 32, 44) &&
  y <= roomY(r) &&
  y > roomY(r) - 132;
/* what did a tap mean? specific things win over the room behind them */
/* something adrift: hook it from the helm or the deck, wherever the hero is standing; walk nearer only if the line is too short */
function hookDrift(o) {
  if (atHelm()) return DAY.hook(o);
  const go = () => DAY.hook(o),
    d = o.x - ship.x;
  if (player.ground && Math.abs(player.y - deckAt(player.x)) < 3 && Math.abs(d - player.x) < DAY.REACH - 60) {
    stopTrip();
    return go();
  }
  travel({ x: clamp(clamp(d, player.x - 9999, player.x + 9999), tail() + 20, bowX() - 40), s: 0, y: DECK, f: go });
}
/* on land: the plank, people, what lies or grows there, and otherwise only the way */
function tapAshore(wx, y, finger) {
  if (ASHORE.hit(0, wx, y, finger)) return ASHORE.home();
  let q = PEOPLE.hit(wx, y); // whoever stands before a pot or a pigeon goes first
  if (q && (PARK.aloft() || q.high || q.spot?.swing != null)) q = null; // on a swing he is pushed, on the ship one climbs after him
  if (
    !q &&
    !INDOORS.now() &&
    (PARK.tap(wx, y) ||
      LEAP.tap(wx, y, finger) ||
      TOWN.tap(wx, y, finger) ||
      ISLE.tap(wx, y, finger) ||
      WILD.tap(wx, y, finger) ||
      AIR.tap(wx, y) ||
      TIDE.tap(wx, y) ||
      FISH.near(wx, y))
  )
    return;
  if (y < 330 || y > SHORE + 60) return;
  const f = q || (y > 440 && FOLK.find(f => Math.abs(f.x - wx) < 30)),
    first = f
      ? null
      : INDOORS.now()
        ? INDOORS.target(wx)
        : (PARK.target(wx, y) ?? DAY.landTarget(wx, y) ?? MARKET.target(wx, y) ?? TOWN.target(wx, y)),
    isle = f || INDOORS.now() ? null : (ISLE.target(wx, y) ?? SHELLS.target(wx, y) ?? MOLE.target(wx, y)),
    t = first ?? isle;
  if (q) PEOPLE.hail(q, 9); // he sees you coming, and waits
  if (f)
    return travel({
      land: f.x + (player.x < f.x ? -1 : 1) * (INDOORS.now() ? 44 : 30), // there a counter lies between them
      f: () => {
        player.dir = Math.sign(f.x - player.x) || 1;
        perform((q && FRIENDS.offer(q)) || { act: 'wave', f: () => greet(f) });
      },
    });
  travel({
    land: t ?? wx,
    f:
      t != null &&
      (() => {
        const o =
          (t === DAY.STALL.x && DAY.stallOpen() && toSalma()) ||
          (first == null && (ISLE.option(player.x) || SHELLS.option(player.x) || MOLE.option(player.x))) || // what was touched goes before what lies next to it
          INDOORS.option(player.x) ||
          PARK.option(player.x) ||
          DAY.landOption(player.x) ||
          MARKET.option(player.x) ||
          TOWN.option(player.x) ||
          ISLE.option(player.x);
        if (o) perform(o);
      }),
  });
}
function tapAt(cx, cy) {
  if (actionChip && cx > actionChip[0] && cx < actionChip[2] && cy > actionChip[1] && cy < actionChip[3]) {
    const o = nearbyAction();
    if (o) {
      stopTrip();
      perform(o);
    }
    return;
  }
  const [x, y] = toShip(cx, cy),
    wx = x + ship.x,
    wet = FISH.tap(wx, y, clamp((14 * screenW) / innerWidth / scale, 6, 20)),
    land = player.on === 'land',
    F =
      !player.room && !land && y > KEEL - 24 && DAY.driftAt(wx, y, clamp((30 * screenW) / innerWidth / scale, 36, 80));
  if (wet) return;
  if (F) return hookDrift(F);
  if (SURPRISE.touchBow(wx, y)) return;
  const finger = clamp((9 * screenW) / innerWidth / scale, 5, 14);
  if (LEAP.tapWind(wx, y, finger)) return;
  if (player.st !== 'helm' && player.on === 'ship' && PIP.tapGift(x, y)) return; // it lies where the cat likes to sleep
  if (land && MOLE.press(wx, y)) return; // while the kite is up, a touch pulls its line
  if (land && ERRAND.tap(wx, y, finger / 2)) return; // a paw goes first, also with the friend sitting before it
  if (player.st !== 'helm' && BIRD.at(wx, y, finger)) return BIRD.call();
  if (player.st !== 'helm' && PIP.at(wx, y, finger)) return PIP.call();
  if (player.st !== 'helm' && CAT.at(wx, y, finger)) return CAT.call();
  if (land) return tapAshore(wx, y, finger);
  if (player.st !== 'helm' && SURPRISE.tap(x, y)) return;
  if (!player.room && ASHORE.hit(x, wx, y, finger)) {
    if (player.st === 'helm') player.st = 'walk';
    return ASHORE.leave();
  }
  /* the two boxes at the stern stand close: each takes at least a finger's width, outward from the line between them, and the wall behind them waits */
  if (!player.room && y > DECK - 92 && y < DECK + 10 && !FISH.tapRod(x, y)) {
    const w = (44 * screenW) / innerWidth / scale,
      /* (from the raft the mailbox keeps to itself: the beds beside it are meant) */
      mail = x <= DAY.SPLIT && !RAFT.lumpAt(x, finger) && x > (player.x < sternX ? DAY.MAIL - 34 : Math.min(DAY.MAIL - 34, DAY.SPLIT - w)),
      /* the chest is as high as it looks: with its lid shut, the wall of the house begins just above it */
      box = x > DAY.SPLIT && x < Math.max(DAY.CRATE + 38, DAY.SPLIT + w) && y > DECK - (PORCH.lid > 0.5 ? 92 : 57);
    if (mail || box) {
      if (player.st === 'helm') player.st = 'walk';
      return travel(
        mail
          ? { x: DAY.MAIL + 16, s: 0, y: DECK, f: STORY.post }
          : { x: DAY.CRATE - 14, s: 0, y: DECK, f: DAY.crate },
      );
    }
  }
  if (HEN.tap(x, y, finger) || RAFT.tap(x, y, finger)) return;
  if (!player.room && tapHouse(x, y)) return;
  if (!player.room && (WILD.tap(wx, y, finger) || AIR.tap(wx, y) || TIDE.tap(wx, y) || FISH.near(wx, y))) return;
  /* the whole picture of the wheel is the helm's, and never less than a thumb: it grows toward the deck, not toward the plank */
  const right = helmX() + ASHORE.WHEEL,
    left = Math.min(helmX() - 34, right - (44 * screenW) / innerWidth / scale),
    helm = x > left && x <= right && y > DECK - 90 && y < DECK + 14;
  if (player.st === 'helm') {
    if (helm || (Math.abs(x - player.x) < 24 && y > DECK - 115 && y < DECK)) {
      player.st = 'walk';
      return;
    }
    if (y > KEEL) return;
    player.st = 'walk';
  }
  if (player.room) {
    const r = player.room,
      q = DECOR.frame(r),
      door = roomX(r) + ROOMS[r.t].door,
      leave = () =>
        travel({
          room: r,
          x: door,
          s: r.s,
          f: () =>
            HERO.act('leave', () => {
              SOUND.play('door_open');
              player.room = null;
              player.st = 'walk';
            }),
        });
    if (x < q.x - 4 || x > q.x + q.w + 4 || y < q.y - 4 || y > q.y + q.h + 10) return leave();
    const o = DECOR.find(r, x, y, clamp((8 * screenW) / innerWidth / scale, 5, 12));
    if (!o)
      return Math.abs(x - door) < 30 && y > roomY(r) - 132
        ? leave()
        : travel({ room: r, x: clamp(x, q.x + 26, q.x + q.w - 26), s: r.s });
    if (o.i === 'trough') return DAY.work(r, clamp(Math.round(((x - q.x - o.x) / DECOR.G - 15) / 19), 0, 5));
    return useThing(r, o);
  }
  const walkDeck = f => travel({ x: clamp(x, tail() + 6, bowX() - 6), s: 0, y: DECK, f });
  if (helm)
    return travel({
      x: helmX() - 20,
      s: 0,
      y: DECK,
      f: () => {
        if (player.on === 'ship' && !player.room) {
          player.st = 'helm';
          player.dir = 1;
        }
      },
    });
  if (x < sternX - 8 || x > bowX() + 12) {
    /* the town is a place of its own: first over the gangplank */
    return quayAt(wx) && y > 330 && y < SHORE + 40 ? ASHORE.hint() : walkDeck();
  }
  if (FISH.tapRod(x, y)) return FISH.walkToRod();
  {
    const o = y > DECK - 125 && DECOR.find('deck', x, y, clamp((7 * screenW) / innerWidth / scale, 5, 14)),
      dr = ship.rooms.some(r => ROOMS[r.t].door && !r.s && onDoor(r, x, y));
    if (o && !dr) {
      const d = DECOR.doing('deck', o);
      return travel({
        x: clamp(d.at, sternX + 6, bowX() - 6),
        s: 0,
        y: DECK,
        f: () => perform(DECOR.doing('deck', o)),
      });
    }
  }
  const r =
    roomAt(cx, cy) ||
    ship.rooms.find(
      r =>
        ROOMS[r.t].door &&
        x >= roomX(r) &&
        x < roomX(r) + ROOMS[r.t].w * CELL &&
        !topsOf(r).length &&
        y <= roomY(r) &&
        y > roomY(r) - 290,
    );
  if (!r || y > DECK) return walkDeck();
  {
    const k = DAY.door(r);
    if (k)
      return travel({
        x: roomX(r) + ROOMS[r.t].door,
        s: r.s,
        f: () => {
          const o = DAY.door(r);
          if (o) perform(o);
        },
      });
  }
  if (r.t === 'ladder') {
    const here = player.ground ? floorAt(player.y) : 0;
    return travel({ x: roomX(r) + 27, s: here > r.s ? r.s : r.s + 1, y: 0 });
  }
  if (!ROOMS[r.t].door) return travel({ x: roomX(r) + (ROOMS[r.t].w * CELL) / 2, s: r.s });
  if (!onDoor(r, x, y)) return travel({ x: clamp(x, roomX(r) + 8, roomX(r) + ROOMS[r.t].w * CELL - 8), s: r.s }); // a wall or window: only walk there
  openDoor(r);
}
/* walk to a thing in a room and use it */
function useThing(r, o) {
  const q = DECOR.frame(r),
    d = DECOR.doing(r, o);
  travel({ room: r, x: clamp(d.at, q.x + 26, q.x + q.w - 26), s: r.s, f: () => perform(DECOR.doing(r, o)) });
}
/* walk to a door and go in. He stands where his hand can reach the knob */
function openDoor(r) {
  const knob = knobAt(r, 0).x,
    side = Math.sign(knob - roomX(r) - ROOMS[r.t].door);
  travel({
    x: knob - side * 22,
    s: r.s,
    f: () => {
      doorRoom = r;
      HERO.act(
        'door',
        () => {
          enterRoom(r);
          if (!roomTipShown) {
            roomTipShown = true;
            toast(
              touch
                ? 'Everything in here does something. Tap it. The door takes you out.'
                : 'Everything in here does something. Click it, or press E.',
              4.5,
            );
          }
        },
        () => {
          const k = knobAt(r);
          return { x: k.x - player.x, u: player.y - k.y };
        },
      );
    },
  });
}
let fullJumpTime = 0; // a swipe always gives the whole jump, not a key-tap hop
const jumpNow = dx => {
  pressed.jump = true;
  fullJumpTime = 0.5;
  stopTrip();
  if (Math.abs(dx) > 14) player.vx = Math.sign(dx) * 150;
};
canvas.addEventListener('pointerdown', e => {
  if (arranging || decorZone || !$('modal').hidden) return;
  canvas.setPointerCapture(e.pointerId);
  if (FISH.press(true)) return;
  fingers.set(e.pointerId, {
    x: e.clientX,
    y: e.clientY,
    x0: e.clientX,
    y0: e.clientY,
    t: performance.now(),
    far: false,
  });
  if (fingers.size === 2) {
    const [a, b] = fingers.values();
    pinch = { d: Math.hypot(a.x - b.x, a.y - b.y), z: userZoom, on: false };
  }
});
canvas.addEventListener('pointermove', e => {
  const f = fingers.get(e.pointerId);
  if (!f) return;
  f.x = e.clientX;
  f.y = e.clientY;
  const dx = f.x - f.x0,
    dy = f.y - f.y0,
    age = performance.now() - f.t;
  if (Math.hypot(dx, dy) > 12) f.far = true;
  if (pinch && fingers.size === 2) {
    const [a, b] = fingers.values(),
      d = Math.hypot(a.x - b.x, a.y - b.y);
    if (Math.abs(d - pinch.d) > 26) pinch.on = true;
    if (pinch.on) {
      hold = null;
      userZoom = clamp((pinch.z * d) / pinch.d, leastZoom(), 1.9);
    }
    return;
  }
  if (!f.jumped && age < 260 && dy < -38 && -dy > Math.abs(dx) * 1.1) {
    // swipe up: jump, or start climbing when at a ladder
    f.jumped = true;
    const l = !player.room && player.on === 'ship' && player.ground && ladderAt();
    if (l && player.y > roomY(l) - FLOOR + 4) travel({ x: roomX(l) + 27, s: l.s + 1 });
    else if (player.st !== 'helm') jumpNow(dx);
    return;
  }
  if (hold && hold.id === e.pointerId) {
    hold.x = f.x;
    hold.y = f.y;
  }
});
const liftFinger = e => {
  FISH.press(false);
  const f = fingers.get(e.pointerId);
  if (!f) return;
  fingers.delete(e.pointerId);
  const age = performance.now() - f.t,
    tap = e.type === 'pointerup' && !f.far && age < 260 && !pinch?.on;
  if (hold?.id === e.pointerId) hold = null;
  else if (tap && hold)
    jumpNow(0); // a second thumb tap jumps while the first one walks
  else if (tap && !fingers.size) tapAt(f.x, f.y);
  if (!fingers.size) pinch = null;
};
canvas.addEventListener('pointerup', liftFinger);
canvas.addEventListener('pointercancel', liftFinger);
function checkHold() {
  // a press becomes "lead me" once it stays or slides
  if (hold || pinch?.on || fingers.size !== 1 || player.st === 'helm') return;
  const [id, f] = fingers.entries().next().value,
    age = performance.now() - f.t;
  if (!f.jumped && (age > 260 || (f.far && age > 110))) {
    hold = { id, x: f.x, y: f.y };
    stopTrip();
  } else if (f.jumped && age > 420) {
    hold = { id, x: f.x, y: f.y };
  }
}
canvas.addEventListener(
  'wheel',
  e => {
    e.preventDefault();
    if (!arranging && !decorZone) userZoom = clamp(userZoom * Math.exp(-e.deltaY * 0.0012), leastZoom(), 1.9);
  },
  { passive: false },
);
