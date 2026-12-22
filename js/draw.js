/* One whole frame, from sky to signs. */
'use strict';

/* While a room is open, the boat and harbour behind it lie in shade. That picture is kept and only repainted every sixth frame. */
const backdropCanvas = document.createElement('canvas'),
  backdropCtx = backdropCanvas.getContext('2d');
let backdropKey = '',
  backdropFrames = 0;
function draw() {
  if (shipDirty) cacheShip();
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
    /* sky */
    const G = ctx.createLinearGradient(0, 0, 0, 420);
    G.addColorStop(0, '#0885e0');
    G.addColorStop(0.5, '#1a9cec');
    G.addColorStop(1, '#7ccbf5');
    ctx.fillStyle = G;
    ctx.fillRect(L, U, viewW, SHORE - U + 2);
    for (const [n, x, y, par, per] of CLOUDS) {
      const im = images[n];
      let q = x + (camera.x - 800) * (1 - par) + (calm ? 0 : time * 1.2 * (0.6 + par * 6));
      q = L - im.width + ((((q - L + im.width) % per) + per) % per);
      if (q < R) ctx.drawImage(im, q, y);
    }
    /* distant hills */
    {
      let q = (camera.x - 800) * 0.72;
      const w = images.far.width;
      q = q + Math.floor((L - q) / w) * w;
      for (; q < R; q += w) ctx.drawImage(images.far, q, 322, w + 1, 330);
    }
    /* harbours */
    for (const q of PORTS) if (q.x < R && q.x + images[q.img].width > L) ctx.drawImage(images[q.img], q.x, q.y);
    if (L < 820 && R > -910) ctx.drawImage(images.bigtree, -908, 0);

    /* keep a small copy of everything above the shore for the reflection */
    const yS = (SHORE - U) * scale,
      rh = Math.min(yS, 250 * scale);
    const RS = 0.5;
    reflectionCanvas.width = Math.ceil(screenW * RS);
    reflectionCanvas.height = Math.max(1, Math.ceil(rh * RS));
    if (rh > 1)
      reflectionCtx.drawImage(canvas, 0, yS - rh, screenW, rh, 0, 0, reflectionCanvas.width, reflectionCanvas.height);

    /* water */
    world();
    const WG = ctx.createLinearGradient(0, SHORE, 0, 898);
    WG.addColorStop(0, '#0a78aa');
    WG.addColorStop(0.35, '#0b8bbd');
    WG.addColorStop(0.7, '#0379ab');
    WG.addColorStop(1, '#016b99');
    ctx.fillStyle = WG;
    ctx.fillRect(L, SHORE, viewW, Math.max(1, B - SHORE));
    if (rh > 1) {
      const st = 4,
        max = Math.min(B, SHORE + rh / scale);
      for (let y = SHORE; y < max; y += st) {
        const d = y - SHORE,
          sy = reflectionCanvas.height - (d + st) * scale * RS;
        if (sy < 0) break;
        const o = Math.round((Math.sin(y * 0.42 + wob * 1.6) * (2 + d * 0.035) + Math.sin(y * 0.13 - wob) * 3) / 2) * 2;
        ctx.globalAlpha = Math.max(0.12, 0.42 - d * 0.0014);
        ctx.drawImage(reflectionCanvas, 0, sy, reflectionCanvas.width, st * scale * RS, L + o, y, viewW, st + 0.4);
      }
    }
    /* ship reflection: rows are mirrored, shifted, and now and then torn open */
    if (bx + 330 < R && bx + 1180 + extW() > L) {
      const st = 4,
        max = Math.min(B, 920);
      for (let y = KEEL - 4; y < max; y += st) {
        const d = y - KEEL + 4,
          sy = shipCanvas.height - (d + st) * 1.04;
        if (sy < 0) break;
        const o =
            Math.round((Math.sin(y * 0.21 + wob * 2) * (1 + d * 0.014) + Math.sin(y * 0.083 - wob * 1.3) * 1.6) / 2) *
            2,
          tear = Math.sin(y * 1.7 + Math.floor(wob * 2)) > 0.93;
        ctx.globalAlpha = (tear ? 0.3 : 0.84 - d * 0.0016) * Math.min(1, (max - y) / 70 + (max < 919 ? 1 : 0));
        ctx.drawImage(shipCanvas, 0, sy, shipCanvas.width, st, bx + SHIP_PIC_X + o, y + by, shipCanvas.width, st + 0.4);
      }
    }
    ctx.globalAlpha = 1;
    for (const s of STREAKS) {
      let q = L + ((((s.x - L) % 2400) + 2400) % 2400);
      if (q > R) q -= 2400;
      if (q + s.w < L || s.y > B) continue;
      const a = calm ? 0.6 : 0.5 + 0.5 * Math.sin(wob * 1.4 + s.f);
      ctx.globalAlpha = a * (s.c > 0.75 ? 0.85 : 0.5);
      ctx.fillStyle = s.c > 0.75 ? '#a6e6f7' : s.c > 0.4 ? '#2aa9d3' : '#045f92';
      const x = Math.round(q / 2) * 2,
        y = Math.round(s.y / 2) * 2;
      ctx.fillRect(x, y, s.w, 2);
      if (s.w > 20) ctx.fillRect(x + 6, y + 2, s.w * 0.55, 2);
    }
    ctx.globalAlpha = 1;
    for (const [n, x, y] of LILIES)
      if (x < R && x + 130 > L) ctx.drawImage(images[n], x, y + (calm ? 0 : Math.round(Math.sin(time + x) * 1.2)));

    /* ship */
    ctx.save();
    ctx.translate(bx, by);
    drawShipBody(ctx, true);
    drawFlag(ctx);
    if (!arranging) {
      for (const r of ship.rooms) if (r.open > 0.01) drawDoor(ctx, r);
      if (!anyRoomOpen()) PIP.draw(ctx, 'deck');
      if (player.on === 'ship' && !anyRoomOpen()) drawHero(player.x, player.y);
    }
    drawShipFront(ctx, true);
    if (!anyRoomOpen()) for (const o of particles) if (o.loc) drawParticle(o);
    ctx.restore();
    /* foam where the hull meets the water */
    {
      const e = extW(),
        sp = ship.v / 330,
        r = calm ? 0 : (time * 0.7) % 1;
      ctx.fillStyle = '#e9fbff';
      for (const [x, s] of [
        [bx + 366, -1],
        [bx + 1118 + e, 1],
      ])
        for (let i = 0; i < 3; i++) {
          const k = (i + r) / 3,
            len = 16 + 62 * k + 90 * Math.max(0, -sp * s),
            y = KEEL - 3 + i * 3;
          ctx.globalAlpha = 0.85 * (1 - k);
          ctx.fillRect(s > 0 ? x + 12 * k : x - 12 * k - len, y, len, 2);
          ctx.fillRect(s > 0 ? x + 20 * k : x - 20 * k - len * 0.7, y + 2, len * 0.7, 2);
        }
      ctx.globalAlpha = 0.7;
      ctx.fillRect(bx + 372, KEEL - 1 + by * 0.3, 738 + e, 2);
      ctx.globalAlpha = 1;
    }
    DAY.drawLand(ctx, L, R, time);
    if (!arranging) PIP.draw(ctx, 'land');
    if (player.on === 'land' && !arranging) drawHero(player.x, player.y);
    if (!arranging) DAY.drawSea(ctx, L, R, time);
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
    lightCanvas.width = Math.ceil(screenW / LIGHT_SCALE);
    lightCanvas.height = Math.ceil(screenH / LIGHT_SCALE);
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
    }
    for (const [x, y, r] of DECOR.lights('deck')) lamp(bx + x, by + y, r, n);
    for (const on of ['ship', 'land']) {
      const q = PIP.light(on, null);
      if (q) pool(q[0] + (on === 'ship' ? bx : 0), q[1], q[2], q[2], n * 0.8);
    }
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
    if (night > 0.55) {
      const rooms = ship.rooms.filter(r => r.a < 1).map(r => DECOR.frame(r)); // no stars indoors
      ctx.fillStyle = '#cfe0ff';
      for (const [a, b, c] of STARS) {
        ctx.globalAlpha = (night - 0.55) * 1.4 * (calm ? 0.7 : 0.5 + 0.5 * Math.sin(time * 1.5 + c * 40));
        const y = U + b * Math.min(260, 260 - U);
        const x = L + a * viewW,
          indoors = q => x > bx + q.x - 6 && x < bx + q.x + q.w + 6 && y > by + q.y - 6 && y < by + q.y + q.h + 6;
        if (y < 200 && !rooms.some(indoors)) ctx.fillRect(x, y, 2, 2);
      }
    }
    for (const [x, y, a] of bulbs) {
      ctx.globalAlpha = a * 0.5;
      ctx.drawImage(lampHalo, x - 30, y - 30, 60, 60);
    }
    ctx.fillStyle = '#ffc861';
    for (const x of [80, 221, 1366, 1508, 1552, 1620, 1664, bx + 399])
      for (let i = 0; i < 9; i++) {
        ctx.globalAlpha = n * 0.5 * (1 - i / 10);
        const w = 6 + 5 * Math.sin(i * 2 + wob * 2);
        ctx.fillRect(x - w / 2, SHORE + 22 + i * 8, w, 3);
      }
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
