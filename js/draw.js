/* One whole frame, from sky to signs. */
'use strict';

/* While a room is open, the boat and harbour behind it lie in shade. That picture is kept and only repainted every sixth frame. */
const backdropCanvas = document.createElement('canvas'),
  backdropCtx = backdropCanvas.getContext('2d');
let backdropKey = '',
  backdropFrames = 0,
  mirror = { n: 0 };
/* Sky, hills, and harbour change slowly. As long as the camera stands still they are painted once and shown for three frames */
const farCanvas = document.createElement('canvas'),
  farCtx = farCanvas.getContext('2d');
let far = { n: 0 };
/* a new size throws the old memory away, so only when it really changed */
function fitCanvas(c, w, h) {
  w = Math.max(1, Math.ceil(w));
  h = Math.max(1, Math.ceil(h));
  if (c.width !== w) c.width = w;
  if (c.height !== h) c.height = h;
}
function draw() {
  if (shipDirty || shipNight !== nightStep() || shipDay !== DAY.state.n) cacheShip();
  const L = camera.x - viewW / 2,
    U = camera.y - viewH / 2,
    R = L + viewW,
    B = U + viewH,
    day = skyLight(),
    night = nightNow(day);
  /* a jolt moves the picture by a pixel or two; never when the player asked for less movement */
  const jolt = FEEL.jolt > 0.05 ? FEEL.jolt * Math.min(devicePixelRatio || 1, 2) : 0,
    jx = jolt * Math.sin(time * 71),
    jy = jolt * Math.cos(time * 53);
  const world = () => ctx.setTransform(scale, 0, 0, scale, -L * scale + jx, -U * scale + jy);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'medium';
  world();

  const bx = ship.x,
    by = ship.bob,
    wob = calm ? 0 : time,
    shade = anyRoomOpen() ? Math.max(...ship.rooms.map(r => 1 - r.a)) : 0;
  const bkey =
      shade === 1 && !ship.v
        ? [screenW, screenH, L.toFixed(1), U.toFixed(1), scale.toFixed(3), player.room?.id, decorZone?.id].join()
        : '',
    reuse = bkey && bkey === backdropKey && ++backdropFrames % 6;
  if (reuse) {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.drawImage(backdropCanvas, 0, 0);
    world();
  } else {
    AIR.now(day);
    const yS = (SHORE - U) * scale, // the shore, in pixels of the screen
      farH = Math.min(screenH, Math.ceil(yS + 2 * scale)),
      still = far.L === L.toFixed(2) && far.U === U.toFixed(2) && far.scale === scale && far.w === screenW && !jolt;
    if (still && farH > 0 && ++far.n < (effects ? 3 : 5)) {
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.drawImage(farCanvas, 0, 0);
      world();
    } else {
      AIR.showSky(ctx, L, U, R);
      AIR.drawHills(ctx, L, R);
      WILD.draw(ctx, 'far');
      AIR.drawMist(ctx, L, R);
      /* harbours */
      for (const q of PORTS) if (q.x < R && q.x + images[q.img].width > L) ctx.drawImage(images[q.img], q.x, q.y);
      if (L < 820 && R > -910) ctx.drawImage(images.bigtree, -908, 0);

      if (farH > 0) {
        fitCanvas(farCanvas, screenW, farH);
        if (still) farCtx.drawImage(canvas, 0, 0, screenW, farH, 0, 0, screenW, farH);
        far = { n: still ? 0 : 9, L: L.toFixed(2), U: U.toFixed(2), scale, w: screenW };
      }
    }

    /* keep a small copy of everything above the shore for the reflection */
    const rh = Math.min(yS, 250 * scale);
    const RS = 0.5;
    /* copying the screen is dear, and nobody sees a mirror in moving water that is two frames old */
    let fresh = Math.hypot(L - mirror.L, U - mirror.U) > 8 || mirror.scale !== scale || mirror.w !== screenW;
    fresh ||= ++mirror.n > (effects ? 2 : 5);
    if (rh > 1 && fresh) {
      mirror = { n: 0, L, U, scale, w: screenW };
      fitCanvas(reflectionCanvas, screenW * RS, rh * RS);
      reflectionCtx.drawImage(canvas, 0, yS - rh, screenW, rh, 0, 0, reflectionCanvas.width, reflectionCanvas.height);
    }

    /* water */
    world();
    TIDE.drawWater(ctx, L, B);
    if (rh > 1) TIDE.drawLandMirror(ctx, mirror.L, wob, fresh);
    TIDE.drawFoam(ctx, L, R);
    if (bx + 330 < R && bx + 1180 + extW() > L) TIDE.drawBoatMirror(ctx, wob, B > 1000 ? 1130 : 930); // an upright phone shows more water
    TIDE.drawWaves(ctx, L, R, B);
    TIDE.drawGlitter(ctx, L, U, R, B);
    for (const [n, x, y] of LILIES)
      if (x < R && x + 130 > L) ctx.drawImage(images[n], x, y + (calm ? 0 : Math.round(Math.sin(time + x) * 1.2)));

    /* ship */
    ctx.save();
    ctx.translate(bx, by);
    drawShipBody(ctx);
    drawFlag(ctx);
    if (!arranging) {
      for (const r of ship.rooms) if (r.open > 0.01) drawDoor(ctx, r);
      if (!anyRoomOpen()) PIP.draw(ctx, 'deck');
      if (player.on === 'ship' && !anyRoomOpen()) drawHero(player.x, player.y);
    }
    drawShipFront(ctx);
    if (!anyRoomOpen()) for (const o of particles) if (o.loc) drawParticle(o);
    ctx.restore();
    TIDE.drawWake(ctx, L, R);
    WILD.draw(ctx, 'sea');
    TIDE.drawReeds(ctx, L, R);
    AIR.drawMist(ctx, L, R, 2);
    /* foam where the hull meets the water */
    {
      const e = extW(),
        sp = ship.v / 330,
        r = calm ? 0 : (time * 0.7) % 1;
      for (const [x, s] of [
        [bx + 366, -1],
        [bx + 1118 + e, 1],
      ])
        for (let i = 0; i < 3; i++) {
          const k = (i + r) / 3,
            len = 30 + 90 * k + 120 * Math.max(0, -sp * s);
          ctx.globalAlpha = 0.85 * (1 - k);
          TIDE.glint(ctx, 'white', x + s * (len * 0.3 + 12 * k), KEEL - 2 + i * 3.5, len, 7);
        }
      for (let x = bx + 385, i = 0; x < bx + 1105 + e; x += 46, i++) {
        const s = Math.sin(wob * 0.9 + i * 1.9);
        ctx.globalAlpha = 0.55 + 0.25 * s;
        TIDE.glint(ctx, 'white', x + 8 * s, KEEL + by * 0.3, 74 + 18 * s, 5);
      }
      TIDE.plain(ctx);
    }
    DAY.drawLand(ctx, L, R, time);
    if (!arranging) PIP.draw(ctx, 'land');
    if (player.on === 'land' && !arranging) drawHero(player.x, player.y);
    if (!arranging) DAY.drawSea(ctx, L, R, time);
    if (!arranging) WILD.draw(ctx, 'air');
    /* a room you are in opens out over the boat; the rest steps back into shade */
    if (shade) {
      ctx.globalAlpha = 0.62 * shade;
      ctx.fillStyle = '#0e1a38';
      ctx.fillRect(L, U, viewW, viewH);
      ctx.globalAlpha = 1;
    }
    if (bkey) {
      if (backdropCanvas.width !== screenW || backdropCanvas.height !== screenH) {
        backdropCanvas.width = screenW;
        backdropCanvas.height = screenH;
      }
      backdropCtx.drawImage(canvas, 0, 0);
    }
    backdropKey = bkey;
  }
  if (shade) {
    ctx.save();
    ctx.translate(bx, by);
    for (const r of ship.rooms) if (r.a < 1) DECOR.inside(ctx, r, 1 - r.a);
    if (decorZone) drawMarks();
    for (const r of ship.rooms) if (r.a < 0.5 && !decorZone) PIP.draw(ctx, r);
    if (player.on === 'ship' && !decorZone) drawHero(player.x, player.y);
    for (const o of particles) if (o.loc) drawParticle(o);
    ctx.restore();
  } else if (decorZone) {
    ctx.save();
    ctx.translate(bx, by);
    drawMarks();
    ctx.restore();
  }
  for (const o of particles) if (!o.loc) drawParticle(o);

  /* time of day */
  if (night > 0.01 || day[2] < 250) {
    const n = Math.min(1, night * 1.05),
      bulbs = [],
      ex = L - 90,
      ey = R + 90;
    fitCanvas(lightCanvas, screenW / LIGHT_SCALE, screenH / LIGHT_SCALE);
    lightCtx.fillStyle = `rgb(${day.map(Math.round)})`;
    lightCtx.fillRect(0, 0, lightCanvas.width, lightCanvas.height);
    lightCtx.setTransform(
      scale / LIGHT_SCALE,
      0,
      0,
      scale / LIGHT_SCALE,
      (-L * scale) / LIGHT_SCALE,
      (-U * scale) / LIGHT_SCALE,
    );
    AIR.cutLight(lightCtx, night, L, U, R);
    const pool = (x, y, rx, ry, a) => {
        if (a < 0.01 || x + rx < L || x - rx > R) return;
        lightCtx.globalAlpha = a;
        lightCtx.drawImage(lightPool, x - rx, y - ry, rx * 2, ry * 2);
      },
      lamp = (x, y, r, a) => {
        pool(x, y, r, r, a * 0.9);
        if (x > ex && x < ey) bulbs.push([x, y, a]);
      };
    for (const r of ship.rooms) {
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
        lightCtx.globalAlpha = n * 0.92;
        lightCtx.fillStyle = '#ffdba4';
        lightCtx.fillRect(x + a, y + b, w, h);
        pool(cx - 8, y + FLOOR, w * 0.8, 26, n * 0.55);
        pool(cx, 2 * KEEL - cy, w * 0.75, h * 1.3, n * 0.6); // its mirror in the water
        if (cx > ex && cx < ey) bulbs.push([cx, cy, n * 0.4]);
      }
      pool(x + (m.leaf[0] + m.leaf[1]) / 2, y + FLOOR - m.leaf[2] + 28, 26, 26, n * 0.75);
      if (hasRoof(r) && ROOFS[r.t].pane) pool(x + ROOFS[r.t].pane[0], y + ROOFS[r.t].pane[1], 26, 26, n * 0.95);
    }
    for (const [x, y, r] of DECOR.lights('deck')) lamp(bx + x, by + y, r, n);
    for (const on of ['ship', 'land']) {
      const q = PIP.light(on, null);
      if (q) pool(q[0] + (on === 'ship' ? bx : 0), q[1], q[2], q[2], n * 0.8);
    }
    for (const [x, y, r, a] of WILD.lights()) lamp(x, y, r, n * a);
    lamp(bx + 399, 493 + by, 70, n); // by the stairs at the stern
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
      lightCtx.save();
      lightCtx.beginPath();
      lightCtx.rect(bx + q.x, q.y + by, q.w, q.h);
      lightCtx.clip();
      lightCtx.globalAlpha = a;
      lightCtx.fillStyle = N.length
        ? glass
          ? '#8f8aa8'
          : '#c9a58c'
        : glass
          ? `rgb(${day.map(Math.round)})`
          : '#8580a6';
      if (n > 0.3 || !glass) {
        lightCtx.globalAlpha = a * Math.min(1, n * 1.3);
        lightCtx.fillRect(bx + q.x, q.y + by, q.w, q.h);
      }
      if (day[2] < 250 || n > 0) {
        lightCtx.globalAlpha = a * (1 - Math.min(1, n * 1.3));
        lightCtx.fillStyle = '#fff4e2';
        lightCtx.fillRect(bx + q.x, q.y + by, q.w, q.h);
      }
      lightCtx.globalAlpha = a;
      if (pip) pool(bx + pip[0], by + pip[1], pip[2] * 1.3, pip[2] * 1.1, a * n * 0.8);
      for (const [x, y, R0] of N) {
        pool(bx + x, by + y + 10, R0 * 1.5, R0 * 1.25, a * n * 0.95);
        bulbs.push([bx + x, by + y, a * n]);
      }
      lightCtx.restore();
    }
    for (const [x, y] of PORT_LAMPS) lamp(x, y, 72, n);
    if (DAY.stallOpen()) for (const d of [-46, 0, 46]) lamp(DAY.STALL.x + d, DECK - 95, 70, n);
    lightCtx.setTransform(1, 0, 0, 1, 0, 0);
    lightCtx.globalAlpha = 1;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalCompositeOperation = 'multiply';
    ctx.drawImage(lightCanvas, 0, 0, lightCanvas.width * LIGHT_SCALE, lightCanvas.height * LIGHT_SCALE);
    ctx.globalCompositeOperation = 'lighter';
    world();
    AIR.drawNight(ctx, L, U, night);
    if (!shade) {
      TIDE.drawGlitter(ctx, L, U, R, B, night);
      TIDE.drawWake(ctx, L, R, night);
    }
    ctx.imageSmoothingQuality = 'low';
    for (const [x, y, a] of bulbs) {
      ctx.globalAlpha = a * 0.5;
      ctx.drawImage(lampHalo, x - 30, y - 30, 60, 60);
    }
    if (!shade) TIDE.drawPillars(ctx, bulbs);
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
  }
  world();
  if (FEEL.flights.length) {
    const q = $('bBag').getBoundingClientRect(),
      k = screenW / innerWidth / scale;
    FEEL.draw(ctx, bx, by, { x: L + (q.left + q.width / 2) * k, y: U + (q.top + q.height / 2) * k }, 22 * k);
  }
  if (arranging) drawArrange(L, U, R);
  else {
    drawTapMarker();
    const o = nearbyAction();
    actionChip = null;
    if (
      o &&
      !decorZone &&
      !(touch && o.quiet) &&
      !trip &&
      !hold &&
      !HERO.acting &&
      Math.abs(player.vx) < 60 &&
      $('modal').hidden &&
      !atHelm()
    )
      actionChip = drawLabel(o.x + (player.on === 'ship' ? bx : 0), o.y - 142, touch ? '' : 'E', o.s);
    if (speech) drawLabel(speech.x, speech.y, '', speech.s);
  }
  if (fade > 0) {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalAlpha = Math.min(1, fade);
    ctx.fillStyle = '#0d1c3a';
    ctx.fillRect(0, 0, screenW, screenH);
    ctx.globalAlpha = 1;
  }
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
