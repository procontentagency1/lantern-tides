/* One step of the world: ship, helm, ladders, walking, jumping. */
'use strict';

let sitTime = 0,
  coyoteTime = 0,
  jumpBuffer = 0,
  crouchTime = 0,
  climbSpeed = 0,
  startTime = 0;
function update(dt) {
  time += dt;
  if (!arranging && !decorZone && $('modal').hidden && !STORY.talking) DAY.tick(dt); // twelve minutes from six in the morning to two at night
  if (toastTime > 0 && (toastTime -= dt) <= 0) $('toast').classList.remove('on');
  if (speech && (speech.t -= dt) <= 0) speech = null;
  if (fadeAction) {
    fade += dt * (fadeFast ? 5.5 : 1.6);
    if (fade >= 1) {
      fadeAction();
      fadeAction = null;
    }
  } else if (!(fade = Math.max(0, fade - dt * (fadeFast ? 3.6 : 1.2)))) fadeFast = false;

  /* ship */
  ASHORE.update(dt);
  liftVeil(dt);
  TOWN.update(dt);
  ISLE.update(dt);
  GUIDE.update(dt);
  FISH.update(dt);
  MARKET.update(dt);
  PARK.update(dt);
  INDOORS.update(dt);
  PEOPLE.update(dt);
  VOYAGE.update();
  SAIL.update(dt);
  RAFT.update(dt);
  PORCH.update(dt);
  STORY.update();
  SURPRISE.update(dt);
  LEAP.update(dt);
  MOLE.update(dt);
  CONTEST.update();
  OVEN.update();
  const blown = SAIL.push(); // the sail helps for a moment, and hands her back gently
  ship.v += clamp(ship.thr * 330 * (1 + blown) - ship.v, -dt * 95, dt * (95 + 260 * blown));
  ship.x += ship.v * dt;
  if (ship.x < SEA_RANGE[0] || ship.x > SEA_RANGE[1]) {
    ship.x = clamp(ship.x, ...SEA_RANGE);
    ship.v = 0;
    if (ship.thr) {
      ship.thr = 0;
      toast('The waters ahead are not charted yet.');
    }
  }
  const sp = Math.abs(ship.v) / 330;
  ship.bob = calm
    ? 0
    : Math.sin(time * 1.15) * (0.9 + 1.5 * TIDE.openness()) + Math.sin(time * 2.6) * 2 * sp + SAIL.lift();
  if (sp > 0.08 && Math.random() < sp * dt * 60) {
    const right = ship.v > 0,
      x = ship.x + (right ? 1118 + extW() : 372);
    addParticle({
      x,
      y: KEEL - 2,
      vx: (right ? 1 : -1) * (30 + 60 * Math.random()),
      vy: -20 - 50 * sp * Math.random(),
      g: 170,
      life: 0.7,
      r: 3,
      c: '#f2fdff',
    });
  }
  /* chimney smoke */
  for (const r of ship.rooms)
    if (ROOFS[r.t]?.smoke && hasRoof(r) && Math.random() < dt * 1.6 && (r.t !== 'kitchen' || DAY.state.kitchen > 2))
      addParticle({
        x: roomX(r) + ROOFS[r.t].smoke[0],
        y: roomY(r) - FLOOR + ROOFS[r.t].smoke[1],
        vx: 7 - ship.v * 0.1,
        vy: -15,
        life: 3.6,
        r: 5,
        c: '#ffffff',
        loc: 1,
        grow: 5,
        soft: 1,
      });
  for (let i = particles.length; i--;) {
    const o = particles[i];
    o.t += dt;
    o.vy += o.g * dt;
    o.x += o.vx * dt;
    o.y += o.vy * dt;
    if (o.t > o.life) particles.splice(i, 1);
  }

  for (const r of ship.rooms) {
    const was = r.a;
    r.a = clamp(r.a + (player.room === r ? -1 : 1) * dt * (calm ? 9 : 3.4), 0, 1);
    if (was < 1 && r.a === 1) shipDirty = true; // what he moved, lit, or picked in there shows through the window
  }

  if (STORY.talking) {
    player.vx = 0;
    clearPressed();
    return;
  }
  if (pressed.build && !fadeAction) decorZone ? setDecorate(null) : toggleArrange();
  if (pressed.esc)
    decorZone ? setDecorate(null) : arranging ? setArrange(false) : player.st === 'helm' && (player.st = 'walk');
  if (arranging || decorZone) {
    stopTrip();
    HERO.cancel();
    clearPressed();
    return;
  }
  if (HERO.doing === 'sit') {
    if ((sitTime += dt) > 1.6) {
      sitTime = 0;
      const S = DAY.state,
        n = S.day.rest || 0;
      if (n < 12 && S.energy < DAY.ENERGY) {
        S.day.rest = n + 1;
        S.energy++;
        addParticle({
          x: player.x + 8,
          y: player.y - 112,
          vx: 4,
          vy: -16,
          life: 1.4,
          r: 3,
          c: '#bff08a',
          loc: 1,
          soft: 1,
        });
      }
    }
  }

  /* helm */
  if (player.st === 'helm') {
    player.x = helmX() - 20;
    player.y = DECK;
    const h = (held.right ? 1 : 0) - (held.left ? 1 : 0); // hold to push the lever; it rests at zero before reversing
    if (pressed.left || pressed.right) helmRest = false;
    if (h && !helmRest) {
      const v = clamp(ship.thr + h * dt * 1.5, -1, 1);
      if (ship.thr && Math.sign(v) !== Math.sign(ship.thr)) {
        steer(0);
        helmRest = true;
      } else steer(v);
    }
    if (pressed.down) steer(0);
    const k = pressed.jump && SAIL.kind(),
      o = pressed.jump && !/wave|sail/.test(k) && DAY.near();
    if (o) DAY.hook(o);
    else if (pressed.jump) SAIL.press();
    else if (pressed.act || pressed.up) player.st = 'walk';
    clearPressed();
    return;
  }

  if (HERO.busy() || player.back) {
    // finish the reach before moving on; doors take a quarter of a second
    player.vx *= Math.exp(-dt * 14);
    clearPressed();
    return;
  }
  const o = nearbyAction();
  if (held.left || held.right || held.up || held.down || pressed.jump) stopTrip();
  followTrip(dt);
  LEAP.steer(dt);
  const up = held.up || stick.up,
    down = held.down || stick.down;
  const jog = player.ground && !player.room ? held.run || stick.run : player.jog;
  player.jog = jog;
  const ax = held.left || held.right ? (held.right ? 1 : 0) - (held.left ? 1 : 0) : stick.x;
  if (ax) {
    player.dir = Math.sign(ax);
    hasMoved = true;
  }
  coyoteTime = player.ground ? 0.1 : coyoteTime - dt;
  jumpBuffer = pressed.jump ? 0.13 : jumpBuffer - dt;

  if (PARK.step(dt, ax)) {
    clearPressed();
    return;
  }

  /* ladder */
  const lad = !player.room && player.on === 'ship' && ladderAt();
  if (
    player.st !== 'climb' &&
    lad &&
    ((up && player.y > roomY(lad) - FLOOR + 3) || (down && player.y < roomY(lad) - 3 && player.ground))
  ) {
    player.st = 'climb';
    player.vx = player.vy = climbSpeed = 0;
    player.ground = false;
  }
  if (player.st === 'climb') {
    const vy = (down ? 1 : 0) - (up ? 1 : 0);
    if (!lad) player.st = 'walk';
    else {
      player.x = lerp(player.x, roomX(lad) + 27, Math.min(1, dt * 11));
      climbSpeed = lerp(climbSpeed, vy * 104, 1 - Math.exp(-dt * 14));
      player.y += climbSpeed * (1 + (calm ? 0 : 0.28) * Math.sin((player.y / 21.3) * Math.PI * 2)) * dt;
      const a = roomY(lad),
        b = a - FLOOR;
      if (player.y >= a) {
        player.y = a;
        player.vy = 0;
        if (vy > 0 || ax) {
          player.st = 'walk';
          player.ground = true;
        }
      }
      if (player.y <= b) {
        player.y = b;
        player.st = 'walk';
        player.ground = true;
      }
      if (pressed.jump || (Math.abs(ax) > 0.5 && !vy && player.st === 'climb')) {
        player.st = 'walk';
        player.vy = pressed.jump ? -260 : 0;
        player.vx = ax * 150;
        player.jumps = 1;
      }
    }
    clearPressed();
    return;
  }

  if ((pressed.act || (pressed.up && o?.door)) && o) {
    stopTrip();
    perform(o);
    clearPressed();
    return;
  }

  /* walking and jumping */
  player.want = ax;
  if (!ax) startTime = 0;
  else startTime += dt;
  const goal = ax * (jog ? 193 : 126) * (DAY.state.energy ? 1 : 0.72),
    rate =
      (player.ground
        ? !ax
          ? 870
          : player.vx * ax < 0
            ? 1035
            : 600 * (player.ground && Math.abs(player.vx) < 90 ? clamp(0.25 + startTime * 5, 0.25, 1) : 1)
        : 520) * dt; // gather speed, brake a little harder, steer less in the air
  /* an easy walk by default; jog for long trips, a far finger, or Shift */
  player.vx += clamp(goal - player.vx, -rate, rate);
  if (crouchTime > 0) {
    if ((crouchTime -= dt) <= 0) {
      player.vy = -430;
      SOUND.play('jump');
      player.jumps = 1;
      player.ground = false;
      coyoteTime = jumpBuffer = 0;
    }
  } else if (jumpBuffer > 0 && coyoteTime > 0 && player.jumps === 0) {
    jumpBuffer = 0;
    if (player.ground) {
      crouchTime = 0.055;
      HERO.dip();
    } else {
      player.vy = -430;
      player.jumps = 1;
      coyoteTime = 0;
    }
  } else if (pressed.jump && !player.ground && player.jumps < 2) {
    player.vy = -445;
    SOUND.play('jump', { pitch: 1.2 });
    player.jumps = 2;
    jumpBuffer = 0;
  }
  if (!held.jump && !stick.jump && player.vy < -190 && !LEAP.row) player.vy = Math.min(-190, player.vy + 2600 * dt);
  if (pressed.down && player.ground && !player.room && player.on === 'ship' && player.y < DECK - 3) {
    player.drop = 0.2;
    player.ground = false;
  }
  player.drop -= dt;
  const oy = player.y;
  player.vy = Math.min(player.vy + 1050 * dt, 560);
  player.x += player.vx * dt;
  player.y += player.vy * dt;

  if (player.room) {
    const r = player.room,
      q = DECOR.frame(r);
    player.x = clamp(player.x, q.x + 26, q.x + q.w - 26);
    if (player.y < roomY(r) - 74) {
      player.y = roomY(r) - 74;
      player.vy = Math.max(player.vy, 0);
    } // ceiling
    if (player.y >= roomY(r)) landOn(roomY(r));
    else player.ground = false;
  } else if (player.on === 'ship') {
    let best = null;
    if (player.vy >= 0 && player.drop <= 0)
      for (const q of platforms())
        if (player.x > q.a && player.x < q.b) {
          const y = q.y(player.x),
            was = player.ground && Math.abs(oy - y) < 9;
          if ((oy <= y + 3 && player.y >= y) || was) if (best === null || y < best) best = y;
        }
    if (player.drop > 0 && player.y > deckAt(player.x)) best = deckAt(player.x);
    if (best !== null) landOn(best);
    else player.ground = false;
    /* over the gangplank he walks a little farther, and at its end he is ashore */
    const p = ASHORE.plank(),
      far = side => (p && p.side === side ? ASHORE.LONG - 14 : 0);
    player.x = clamp(player.x, tail() - far(-1), bowX() + far(1));
    if (p && ax * p.side > 0 && (player.x - p.x) * p.side >= ASHORE.LONG - 15) ASHORE.goAshore();
  } else {
    const floor = PARK.floor();
    LEAP.bounce(oy);
    if (player.y >= floor) landOn(floor);
    else player.ground = false;
    const room = INDOORS.now(),
      q = room
        ? { quay: [room.x0 + 12, room.x1 - 12] }
        : quayAt(player.x) ||
          PORTS.reduce((a, b) => (Math.abs(portX(a) - player.x) < Math.abs(portX(b) - player.x) ? a : b));
    const [a, b] = ISLE.bounds(PARK.bounds(q.quay), player.x);
    player.x = clamp(player.x, a + 14, b - 14);
  }
  if (
    !player.room &&
    player.on === 'ship' &&
    ship.thr &&
    (player.x === bowX() || player.x === tail()) &&
    ax &&
    !(time % 4 > dt)
  )
    toast('Stop the boat first to go ashore.');
  clearPressed();
}
const clearPressed = () => {
  for (const k in pressed) delete pressed[k];
};
const landOn = y => {
  player.y = y;
  player.vy = 0;
  player.ground = true;
  player.jumps = 0;
};
