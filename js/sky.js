/* Sky, hills, and the colour of the sea through the day; sun, moon, stars, clouds, falling stars.
   The light of the hour (draw-light.js) is multiplied over the whole frame at the end. Blue under orange light turns to mud, so the colours in HOURS are
   what the player SEES, and lit() works out what has to be painted to get there. */
'use strict';
const AIR = (() => {
  /* hour: the sky from top to horizon, the haze on the hills, the sea from the shore down, the clouds */
  const HOURS = [
    [0, '#10153f', '#1f2a66', '#3c4a8a', '#33447e', '#2c4684', '#182f6c', '#0f2154', '#6a78c4'],
    [4.6, '#151a48', '#30346f', '#5b5a96', '#474f8a', '#3c5088', '#1e3670', '#13265a', '#8480c0'],
    [5.7, '#3d4a8c', '#8a76a4', '#dca2a8', '#8d7fa6', '#8c84aa', '#3f6392', '#25477c', '#e0a6bc'],
    [6.6, '#5f8fce', '#e8b4b4', '#ffd2a4', '#a894bc', '#e6b8b4', '#6f94ba', '#34699c', '#ffd2cc'],
    [8, '#1f8fe2', '#5bb6f0', '#cbeaf4', '#6cc0d0', '#5cb4cc', '#118cbc', '#026f9e', '#fff6ee'],
    [10, '#0885e0', '#1a9cec', '#8ad2f6', '#4fb8cc', '#2f9fc4', '#0b8bbd', '#016b99', '#ffffff'],
    [15, '#0885e0', '#1a9cec', '#8ad2f6', '#4fb8cc', '#2f9fc4', '#0b8bbd', '#016b99', '#ffffff'],
    [16.6, '#3b8fd0', '#86bfe0', '#f8dca4', '#9ab8a8', '#b9c0a0', '#2f8ab0', '#0f6792', '#fff0d6'],
    [17.8, '#8a6088', '#e88a62', '#ffbe6a', '#b06a78', '#eda072', '#8a7294', '#3d4f88', '#ffb890'],
    [18.6, '#4a3f7e', '#b0688a', '#f0987a', '#7f5a86', '#b87888', '#54568e', '#2b4076', '#f898a4'],
    [19.4, '#2a2a68', '#6a4c8a', '#a87098', '#58508a', '#6e5c92', '#34427e', '#1f2f66', '#d088ba'],
    [20.8, '#151a48', '#2c3270', '#565a98', '#3e4a86', '#36508c', '#1c3472', '#122458', '#7c84c8'],
    [24, '#10153f', '#1f2a66', '#3c4a8a', '#33447e', '#2c4684', '#182f6c', '#0f2154', '#6a78c4'],
  ].map(([h, ...c]) => [h, c.map(s => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16)))]);
  const MOON = 84;
  const css = (c, a = 1) => `rgba(${c.map(Math.round)},${a})`;
  let seen = [],
    light = [255, 255, 255];
  /* once each frame, before anything is painted */
  function now(day) {
    const h = world.hour % 24;
    let i = 0;
    while (i < HOURS.length - 2 && HOURS[i + 1][0] <= h) i++;
    const [h0, A] = HOURS[i],
      [h1, B] = HOURS[i + 1],
      t = clamp((h - h0) / (h1 - h0), 0, 1);
    light = day;
    seen = A.map((c, j) => c.map((v, k) => lerp(v, B[j][k], t)));
  }
  const lit = c => c.map((v, k) => Math.min(255, (v * 255) / light[k]));
  const paint = (j, a) => css(lit(seen[j]), a);

  /* ---------- where sun and moon stand; nothing of the world moves them ---------- */
  function orb(L, U) {
    const h = world.hour,
      sun = h > 5.6 && h < 18.9,
      k = sun ? (h - 5.6) / 13.3 : ((h < 12 ? h + 24 : h) - 18.4) / 9.4,
      room = Math.max(60, 350 - U), // from the upper edge to the hills
      up = Math.sin(Math.PI * clamp(k, 0, 1)) ** 0.8;
    return {
      sun,
      x: L + viewW * (sun ? 0.1 + 0.8 * k : 0.12 + 0.2 * k), // the moon keeps to the side: the boat would hide it
      y: U + room * (sun ? 1.02 - 0.86 * up : 1.2 - 0.66 * up),
      k,
      r: sun ? 28 : MOON,
    };
  }
  /* nothing of the boat, the tree, or a harbour is in front of this bit of sky */
  function open(x, y) {
    if (y > 300) return false;
    if (x > -908 && x < -908 + images.bigtree.width) return false;
    if (y > 200 && PORTS.some(q => x > q.x && x < q.x + images[q.img].width)) return false;
    return !ship.rooms.some(r => {
      const a = ship.x + roomX(r) - 14,
        b = roomY(r) - FLOOR;
      return x > a && x < a + ROOMS[r.t].w * CELL + 28 && y > b - (topsOf(r).length ? 0 : 92) && y < b + FLOOR;
    });
  }
  /* three layers of cloud: picture, x, y, how much it follows the camera, repeats after, units per second, strength */
  const LAYERS = [
    ['cl8', 0, 196, 0.05, 1010, 1.1, 1], // the bank on the horizon
    ...[
      [120, 60, 2700],
      [1500, 128, 2700],
      [2100, 24, 3100],
    ].map(q => ['cl7', q[0], q[1], 0.03, q[2], 1.6, 0.75]),
    ...CLOUDS.map(([n, x, y, par, per]) => [n, x, y, par, per, 3.4, 1]),
    ...[
      [980, 172, 3700],
      [2900, 120, 3700],
    ].map(q => ['cl6', q[0], q[1], 0.13, q[2], 8, 0.96]),
  ];
  function drawClouds(c, L, R, strength) {
    const wind = calm ? 0.25 : 1;
    c.imageSmoothingQuality = 'low'; // see drawHills
    for (const [n, x, y, par, per, speed, a] of LAYERS) {
      const im = clouds[n];
      let q = x + (camera.x - 800) * (1 - par) + time * speed * wind;
      q = L - im.width + ((((q - L + im.width) % per) + per) % per);
      c.globalAlpha = a * strength;
      for (; q < R; q += per) c.drawImage(im, q, y);
    }
    c.imageSmoothingQuality = 'medium';
    c.globalAlpha = 1;
  }
  function drawSky(c, L, U, R) {
    const G = c.createLinearGradient(0, 0, 0, 440);
    G.addColorStop(0, paint(0));
    G.addColorStop(0.5, paint(1));
    G.addColorStop(0.88, paint(2));
    c.fillStyle = G;
    if (U < 432) c.fillRect(L, U, viewW, 432 - U); // below that the hills are solid
    const o = orb(L, U);
    if (o.sun) {
      const low = 1 - Math.sin(Math.PI * o.k),
        fade = clamp(Math.min(o.k, 1 - o.k) * 18, 0, 1);
      const r = 150 + 150 * low;
      c.globalAlpha = fade * (0.5 + 0.35 * low);
      c.drawImage(sunHalo, o.x - r, o.y - r, r * 2, r * 2);
      c.globalAlpha = fade;
      c.fillStyle = css(lit([255, 248 - 34 * low, 222 - 80 * low]));
      c.beginPath();
      c.arc(o.x, o.y, 25 + 5 * low, 0, 7);
      c.fill();
    } else if (o.k < 1) {
      c.globalAlpha = clamp(Math.min(o.k * 9, (1 - o.k) * 9), 0, 1);
      c.drawImage(images.moon, o.x - MOON * 1.08, o.y - MOON * 1.08, MOON * 2.16, MOON * 2.16);
    }
    tintClouds();
    drawClouds(c, L, R, 1);
    c.globalAlpha = 1;
  }

  /* under way the hills and houses must move in every frame, but the sky hardly does: one picture of it serves three */
  const skyCanvas = document.createElement('canvas'),
    skyCtx = skyCanvas.getContext('2d');
  let skyWas = '',
    skyTurn = 0;
  function showSky(c, L, U, R) {
    const h = Math.min(screenH, Math.ceil((432 - U) * scale)),
      key = [U.toFixed(1), scale.toFixed(4), screenW].join();
    if (h < 1) return;
    if (!ship.v || key !== skyWas) {
      drawSky(c, L, U, R); // the camera stands still or zooms: draw.js keeps the whole view, or nothing can be kept
      skyTurn = 9;
    } else {
      if (++skyTurn > (effects ? 2 : 5)) {
        skyTurn = 0;
        fitCanvas(skyCanvas, screenW, h);
        skyCtx.setTransform(scale, 0, 0, scale, -L * scale, -U * scale);
        drawSky(skyCtx, L, U, R);
      }
      c.save();
      c.setTransform(1, 0, 0, 1, 0, 0);
      c.drawImage(skyCanvas, 0, 0);
      c.restore();
    }
    skyWas = key;
  }

  /* clouds are white only by day: rose in the morning, coral in the evening, blue at night, and darker below than above */
  const clouds = {};
  let cloudsFor = '';
  function tintClouds() {
    const key = [seen[7], seen[2], light].flat().map(v => (v / 5) | 0) + '';
    if (key === cloudsFor) return;
    cloudsFor = key;
    for (const n of new Set(LAYERS.map(q => q[0]))) {
      const im = images[n],
        k = (clouds[n] ??= document.createElement('canvas'));
      if (k.width !== im.width) {
        k.width = im.width;
        k.height = im.height;
      }
      const q = k.getContext('2d'),
        G = q.createLinearGradient(0, 0, 0, im.height);
      G.addColorStop(0.1, paint(7));
      G.addColorStop(1, css(lit(seen[7].map((v, i) => lerp(v, seen[2][i], 0.45)))));
      q.globalCompositeOperation = 'source-over';
      q.clearRect(0, 0, k.width, k.height);
      q.drawImage(im, 0, 0);
      q.globalCompositeOperation = 'multiply';
      q.fillStyle = G;
      q.fillRect(0, 0, k.width, k.height);
      q.globalCompositeOperation = 'destination-in';
      q.drawImage(im, 0, 0);
    }
  }

  /* the hills take the air of the hour. Tinting costs a little, so it is done again only when the colour has moved */
  const tinted = [0, 1].map(() => document.createElement('canvas'));
  let hillsFor = '';
  function tintHills() {
    const im = images.far,
      key = [seen[2], seen[3], light].flat().map(v => (v / 5) | 0) + '';
    if (key === hillsFor) return;
    hillsFor = key;
    const dim = clamp((255 - light[2]) / 90, 0, 1); // their green would turn grey in the light of evening and night
    tinted.forEach((k, i) => {
      if (k.width !== im.width) {
        k.width = im.width;
        k.height = im.height;
      }
      const q = k.getContext('2d'),
        G = q.createLinearGradient(0, 0, 0, im.height);
      q.globalCompositeOperation = 'source-over';
      q.clearRect(0, 0, k.width, k.height);
      q.drawImage(im, 0, 0);
      q.globalCompositeOperation = 'source-atop';
      G.addColorStop(0, paint(3, (i ? 0.52 : 0.62) + 0.3 * dim));
      G.addColorStop(1, paint(i ? 3 : 2, 0.72 + 0.16 * dim));
      q.fillStyle = G;
      q.fillRect(0, 0, k.width, k.height);
    });
  }
  function drawHills(c, L, R) {
    tintHills();
    const w = images.far.width;
    c.imageSmoothingQuality = 'low'; // 'medium' makes smaller copies of these big canvases again in every frame
    /* rows: how much of the picture shows; the rest of the hills behind is covered by the hills in front */
    for (const [i, par, y, k, off, rows] of [
      [0, 0.84, 272, 1.25, 700, 128],
      [1, 0.72, 322, 1, 0, 330],
    ]) {
      const W = w * k;
      let q = (camera.x - 800) * par - off;
      q += Math.floor((L - q) / W) * W;
      for (; q < R; q += W) c.drawImage(tinted[i], 0, 0, w, rows, q, y, W + 1, rows * k);
    }
    c.imageSmoothingQuality = 'medium';
  }

  /* mist on the water in the early morning; some days a breath, some days thick */
  const veil = lightBlob([
    [0, 'rgba(255,255,255,.8)'],
    [0.5, 'rgba(255,255,255,.36)'],
    [1, 'rgba(255,255,255,0)'],
  ]);
  const mist = () => {
    const h = world.hour % 24;
    return (
      clamp(Math.min((h - 4.4) / 1.2, (8.6 - h) / 1.8), 0, 1) * (0.4 + 0.6 * Math.abs(Math.sin((world.day || 1) * 2.4)))
    );
  };
  function drawMist(c, L, R, near) {
    const m = mist();
    if (m < 0.02 || effects < (near ? 2 : 1)) return;
    if (near) {
      c.save();
      c.beginPath();
      c.rect(L, near === 1 ? 0 : KEEL - 30, viewW, 1e4);
      c.clip();
    }
    for (let i = 0; i < 4; i++) {
      const w = 900 + 260 * (i % 2),
        per = 1500,
        y = near ? KEEL + 18 + i * 34 : 560 + i * 26;
      let x = i * 410 + camera.x * (near ? 0 : 0.6) + time * (calm ? 2 : 7 + 3 * i) * (i % 2 ? 1 : -1);
      x += Math.ceil((L - w - x) / per) * per;
      c.globalAlpha = m * (near ? 0.3 : 0.62);
      for (; x < R; x += per) c.drawImage(veil, x, y - 65, w, 130);
    }
    c.globalAlpha = 1;
    if (near) c.restore();
  }

  /* ---------- after dark, on top of the light ---------- */
  let fall = null,
    nextFall = 25;
  const HOPES = [
    'A falling star. You hope the wind is kind tomorrow.',
    'A falling star. You hope somebody else is looking up too.',
    'A falling star. You think of everyone you met this week.',
    'A falling star. You hope the radishes sleep well.',
    'A falling star. You hope to see the last beacon burn.',
    'A falling star. Gone already, and still you smile.',
  ];
  function update(dt) {
    if (fall && (fall.t += dt) > 5) fall = null;
    if (nightNow() < 0.8 || player.room || arranging) return;
    if ((nextFall -= dt) < 0) shoot();
  }
  function shoot() {
    nextFall = 45 + Math.random() * 50;
    const U = camera.y - viewH / 2,
      room = 300 - U;
    if (room < 80) return;
    for (let i = 0; i < 12; i++) {
      const x = (0.2 + 0.6 * Math.random()) * viewW,
        y = room * (0.12 + 0.35 * Math.random()),
        L = camera.x - viewW / 2;
      if (open(L + x, U + y) && open(L + x - 90, U + y + 45)) return (fall = { x, y, t: 0 });
    }
  }
  function drawNight(c, L, U, night) {
    if (night < 0.45) return;
    const rooms = ship.rooms.filter(r => r.a < 1).map(r => DECOR.frame(r)),
      indoors = (x, y) =>
        rooms.some(
          q =>
            x > ship.x + q.x - 6 &&
            x < ship.x + q.x + q.w + 6 &&
            y > ship.bob + q.y - 6 &&
            y < ship.bob + q.y + q.h + 6,
        );
    const room = Math.max(0, Math.min(300, 320 - U)),
      free = (x, y) => open(x, y) && !indoors(x, y),
      o = orb(L, U);
    for (const [a, b, d] of STARS) {
      const x = L + a * viewW,
        y = U + (b / 0.55) * room,
        big = d > 0.86 ? 3 : d > 0.5 ? 2 : 1.4;
      if (!free(x, y) || (!o.sun && Math.hypot(x - o.x, y - o.y) < MOON + 6)) continue;
      c.globalAlpha =
        clamp((night - 0.45) * 1.8, 0, 1) *
        (calm ? 0.7 : 0.55 + 0.45 * Math.sin(time * 1.3 + d * 40)) *
        (1 - (y - U) / (room + 60));
      c.fillStyle = d > 0.7 ? '#ffe9c4' : '#cfe0ff';
      c.fillRect(x - big / 2, y - big / 2, big, big);
      if (big === 3) {
        c.globalAlpha *= 0.4;
        c.fillRect(x - 4, y - 0.5, 8, 1);
        c.fillRect(x - 0.5, y - 4, 1, 8);
      }
    }
    if (fall) {
      const k = Math.min(1, fall.t / 0.7),
        x = L + fall.x - 90 * k,
        y = U + fall.y + 45 * k,
        a = fall.t < 0.7 ? 1 : 1 - (fall.t - 0.7) / 4.3,
        n = 22;
      c.fillStyle = '#fff6dc';
      for (let i = 0; i < n; i++) {
        c.globalAlpha = a * (1 - i / n) * (fall.t < 0.7 ? 1 : 0.45 + 0.3 * Math.sin(time * 6 + i));
        const r = 3 * (1 - i / n) + 0.6;
        if (i * 4 < 100 * k) c.fillRect(x + i * 4 - r / 2, y - i * 2 - r / 2, r, r);
      }
    }
    c.globalAlpha = 1;
  }
  const sunHalo = lightBlob([
    [0, 'rgba(255,246,214,.95)'],
    [0.2, 'rgba(255,238,190,.5)'],
    [0.55, 'rgba(255,226,160,.14)'],
    [1, 'rgba(255,220,150,0)'],
  ]);
  /* Sun and moon are brighter than the light of the hour, so that light gets a hole for them, cut out along everything that stands in front:
     boat, hills, trees, houses. The hole is as small as the picture of the light, a few thousand pixels, so it costs next to nothing */
  const hole = document.createElement('canvas'),
    holeCtx = hole.getContext('2d'),
    glow = [
      ['255,255,255', '190,206,255'],
      ['255,238,190', '255,214,150'],
    ].map(([core, col]) =>
      lightBlob([
        [0, `rgba(${core},1)`],
        [0.43, `rgba(${core},1)`],
        [0.47, `rgba(${col},.62)`],
        [0.68, `rgba(${col},.22)`],
        [1, `rgba(${col},0)`],
      ]),
    );
  function cutLight(target, night, L, U, R) {
    const o = orb(L, U),
      a = (o.sun ? clamp((250 - light[2]) / 60, 0, 1) : night) * clamp(Math.min(o.k, 1 - o.k) * 14, 0, 1),
      q = holeCtx,
      r = o.r / 0.45;
    if (a < 0.02) return;
    fitCanvas(hole, target.canvas.width, target.canvas.height);
    q.setTransform(1, 0, 0, 1, 0, 0);
    q.globalCompositeOperation = 'source-over';
    q.clearRect(0, 0, hole.width, hole.height);
    q.setTransform(target.getTransform());
    q.imageSmoothingQuality = 'low';
    q.globalAlpha = a;
    q.drawImage(glow[o.sun ? 1 : 0], o.x - r, o.y - r, r * 2, r * 2);
    q.globalAlpha = 1;
    q.globalCompositeOperation = 'destination-out';
    drawClouds(q, L, R, o.sun ? 0.85 : 0.6);
    drawHills(q, L, R);
    q.fillRect(L, SHORE, viewW, 1e4);
    for (const p of PORTS) if (p.x < R && p.x + images[p.img].width > L) q.drawImage(images[p.img], p.x, p.y);
    if (L < 820 && R > -910) q.drawImage(images.bigtree, -908, 0);
    q.drawImage(shipCanvas, ship.x + SHIP_PIC_X, SHIP_PIC_Y + ship.bob);
    for (const r of ship.rooms)
      if (r.a < 1) {
        const f = DECOR.frame(r);
        q.fillRect(ship.x + f.x, f.y, f.w, f.h);
      }
    target.save();
    target.setTransform(1, 0, 0, 1, 0, 0);
    target.globalAlpha = 1;
    target.drawImage(hole, 0, 0);
    target.restore();
  }
  function tap(x, y) {
    if (!fall) return false;
    const L = camera.x - viewW / 2,
      U = camera.y - viewH / 2;
    if (Math.hypot(x - (L + fall.x - 45), y - (U + fall.y + 22)) > 85) return false;
    fall = null;
    toast(HOPES[(Math.random() * HOPES.length) | 0], 4.5);
    SOUND.play('pip_lamp', { vol: 0.5, pitch: 1.12 });
    return true;
  }
  return { now, paint, lit, css, orb, open, drawSky, showSky, drawHills, drawNight, drawMist, cutLight, update, tap, shoot, HOPES, get fall() { return fall; } }; // prettier-ignore
})();
