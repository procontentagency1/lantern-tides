/* The surface of the sea: its colour, waves in rows, the glitter under sun and moon, foam at the quay, and what the boat leaves behind it. */
'use strict';
const TIDE = (() => {
  /* A brush stroke of light on water: thick in the middle, nothing at its ends. Everything that glints is one of these */
  const stroke = (c, x, y, l, h, bend) => {
    c.beginPath();
    c.moveTo(x - l / 2, y);
    c.quadraticCurveTo(x, y - h - bend, x + l / 2, y);
    c.quadraticCurveTo(x, y + h - bend, x - l / 2, y);
    c.fill();
  };
  const GLINTS = Object.fromEntries(
    Object.entries({ white: '255,255,255', gold: '255,190,92', moon: '206,220,255', glow: '84,226,212' }).map(
      ([k, rgb]) => {
        const c = document.createElement('canvas');
        c.width = 128;
        c.height = 16;
        const q = c.getContext('2d');
        for (const [h, a] of [
          [7.5, 0.22],
          [5, 0.4],
          [2.6, 0.75],
        ]) {
          q.fillStyle = `rgba(${rgb},${a})`;
          stroke(q, 64, 8, 124 - h * 2, h, 0);
        }
        return [k, c];
      },
    ),
  );
  /* 'medium' would make smaller copies of the source canvas for every single stroke, so strokes are laid on with 'low' (plain sets it back) */
  function glint(c, k, x, y, w, h) {
    if (c.imageSmoothingQuality !== 'low') c.imageSmoothingQuality = 'low';
    c.drawImage(GLINTS[k], x - w / 2, y - h / 2, w, h);
  }
  function plain(c) {
    c.globalAlpha = 1;
    c.imageSmoothingQuality = 'medium';
  }

  /* Ripples: two sheets are painted once and then only moved, one against the other. Every ripple is a light stroke with its own shade below.
     A sheet is seen from far away at the shore (small) and from near by at the lower edge (large) */
  const W = 760,
    H = 100,
    K = 2;
  const sheets = [0, 1].map(n => {
    const c = document.createElement('canvas');
    c.width = W * K;
    c.height = H * K;
    const q = c.getContext('2d');
    q.scale(K, K);
    const put = (x, y, l, h, bend, col) => {
      q.fillStyle = col;
      for (const d of [-W, 0, W]) if (x + d > -l && x + d < W + l) stroke(q, x + d, y, l, h, bend);
    };
    /* broad and faint: the swell itself */
    for (let i = 0; i < 9; i++) {
      const x = scatter() * W,
        y = 16 + scatter() * (H - 32),
        l = 180 + 200 * scatter();
      for (const h of [9, 6, 3]) put(x, y, l, h, 3, i % 2 ? 'rgba(6,46,104,.05)' : 'rgba(190,240,246,.05)');
    }
    /* families of ripples: a long one and a few small ones beside it */
    for (let i = 0; i < 26; i++) {
      const x = scatter() * W,
        y = 12 + scatter() * (H - 24),
        l = 34 + 66 * scatter() ** 2;
      for (let k = 0; k < 4; k++) {
        const s = k ? 0.25 + 0.4 * scatter() : 1,
          a = x + (k ? (scatter() - 0.5) * l * 2 : 0),
          b = clamp(y + (k ? (scatter() - 0.5) * 15 : 0), 7, H - 7),
          t = 0.55 + 0.75 * s,
          bend = 1.6 * s + n;
        put(a, b + 1.7 * t, l * s * 1.12, t * 1.5, bend, 'rgba(5,48,104,.17)');
        put(a, b, l * s, t, bend, `rgba(222,249,252,${(0.26 + 0.4 * scatter() * s).toFixed(2)})`);
      }
    }
    return c;
  });
  /* top of the band, size */
  const BANDS = [
    [SHORE, 0.34],
    [SHORE + 28, 0.52],
    [SHORE + 70, 0.76],
    [SHORE + 134, 1.05],
    [SHORE + 226, 1.4],
    [SHORE + 352, 1.8],
    [SHORE + 516, 2.2],
    [SHORE + 716, 2.6],
    [SHORE + 956, 3],
  ];
  /* 0 in a harbour, 1 on the open sea */
  function openness(x = ship.x + 750) {
    const d = Math.min(...PORTS.map(q => Math.max(q.quay[0] - x, x - q.quay[1], 0)));
    return clamp(d / 1500, 0, 1);
  }
  function drawWater(c, L, R, B) {
    const G = c.createLinearGradient(0, SHORE, 0, Math.max(930, Math.min(1250, camera.y + viewH / 2)));
    G.addColorStop(0, AIR.paint(4));
    G.addColorStop(0.3, AIR.paint(5));
    G.addColorStop(1, AIR.paint(6));
    c.fillStyle = G;
    c.fillRect(L, SHORE - 2, R - L, Math.max(1, B - SHORE + 2)); // a little higher: the edge of its sheet may lie between two pixels
  }
  /* how fast the nearest waves in view drift, in units a second */
  const waveSpeed = B => 9 * (0.4 + BANDS.findLast(([y]) => y < B)[1]);
  function drawWaves(c, L, R, B) {
    const wild = 0.65 + 0.35 * openness(),
      slow = calm ? 0.2 : 1;
    c.imageSmoothingQuality = 'low';
    BANDS.forEach(([y0, k], i) => {
      if (y0 > B) return;
      const w = W * k;
      sheets.forEach((sheet, n) => {
        if (n && (i < 1 || !effects)) return;
        const breath = Math.sin(time * 0.55 * slow + i * 1.3 + n * Math.PI),
          y = y0 + Math.sin(time * 0.8 * slow + i * 1.7 + n * 2) * 2.6 * k * wild;
        let x = ((n ? -9 : 7) * time * slow * (0.4 + k) + i * 287 + n * 140) % w;
        x += Math.floor((L - x) / w) * w;
        c.globalAlpha = wild * (0.74 + 0.26 * breath);
        for (; x < R; x += w) c.drawImage(sheet, x, y, w, H * k);
      });
    });
    c.globalAlpha = 1;
    c.imageSmoothingQuality = 'medium';
  }

  /* A mirror picture, bent by the water: rows of the picture, upside down, each a little to the side, and fainter further out.
     c is empty, one pixel a unit of its own; k: how many rows go together; h: how much the water shortens it */
  function bend(c, from, rows, k, h, u, fade) {
    const st = k * (effects ? 1 : 2),
      t = calm ? 0 : time;
    c.imageSmoothingQuality = 'low';
    for (let y = 0; y < rows; y += st) {
      const sy = from.height - (y + st) * h;
      if (sy < 0) break;
      c.drawImage(from, 0, sy, from.width, st * h, sway(y, t, 1 / u) * (u === 1 ? 1 : u * 1.3), y, from.width, st);
    }
    const G = c.createLinearGradient(0, 0, 0, rows);
    for (const [t, a] of fade) G.addColorStop(t, `rgba(0,0,0,${a})`);
    c.globalCompositeOperation = 'destination-in';
    c.fillStyle = G;
    c.fillRect(0, 0, from.width, rows);
    c.globalCompositeOperation = 'source-over';
  }
  const sway = (y, t, k) =>
    (Math.sin(y * 0.16 * k - t * 1.7) * 1.3 + Math.sin(y * 0.047 * k + t * 0.9) * 2.4) *
    Math.min(1, 0.25 + (y * k) / 60);
  /* the scene above the shore, half as fine as the screen, put together from the sheets that stand there */
  const above = document.createElement('canvas'),
    aboveCtx = above.getContext('2d'),
    below = document.createElement('canvas'),
    belowCtx = below.getContext('2d');
  function drawLandMirror(c, L, R) {
    const u = scale * 0.5,
      top = Math.min(SHORE - camera.y + viewH / 2, 250),
      high = c.glass ? top : Math.floor(top * u) / u; // in whole rows, or the first one is half empty and a dark line lies where the sea begins
    if (high * u < 2) return;
    const names = ['sky', 'hills0', 'hills1', 'flock', 'mist', 'land'];
    /* the card paints the scene small and lays it upside down, strip by strip, each strip bent from its upper to its lower edge */
    if (c.glass) {
      const t = calm ? 0 : time,
        im = GLASS.layer('above', (R - L) * u, high * u, q => {
          q.setTransform(u, 0, 0, u, -L * u, (high - SHORE) * u);
          q.fillStyle = AIR.paint(2);
          q.fillRect(L - 9, SHORE - high - 9, R - L + 18, high + 18);
          for (const n of names) STAGE.lay(q, n);
        });
      return c.mirror(
        im,
        L,
        SHORE - 2,
        im.width / u,
        im.height / u,
        2 / u,
        u,
        d => sway(d * u, t, 1 / u) * 1.3,
        d => {
          const k = (d * u) / im.height;
          return k < 0.5 ? 0.66 - 0.48 * k : 0.84 * (1 - k);
        },
      );
    }
    fitCanvas(above, (R - L) * u, high * u);
    fitCanvas(below, above.width, above.height);
    aboveCtx.setTransform(u, 0, 0, u, -L * u, (high - SHORE) * u);
    aboveCtx.imageSmoothingQuality = 'low';
    aboveCtx.fillStyle = AIR.paint(2);
    aboveCtx.fillRect(L, SHORE - high, R - L, high);
    for (const n of names) STAGE.lay(aboveCtx, n);
    belowCtx.clearRect(0, 0, below.width, below.height);
    bend(belowCtx, above, above.height, 2, 1, u, [
      [0, 0.66],
      [0.5, 0.42],
      [1, 0],
    ]);
    c.imageSmoothingQuality = 'low';
    c.drawImage(below, L, SHORE - 2, below.width / u, below.height / u); // as high as the water, see drawWater
    c.imageSmoothingQuality = 'medium';
  }
  /* another picture that stands on the water, x: its left end in the world. Without a card c is a sheet of its own size */
  function drawMirror(c, im, x, rows) {
    if (c.glass)
      return c.mirror(im, x, KEEL - 4 + ship.bob, RAFT.WIDE, rows, 3, 1.04, d => sway(d, calm ? 0 : time, 1), d => 0.86 * (1 - d / rows)); // prettier-ignore
    c.setTransform(1, 0, 0, 1, 0, 0);
    bend(c, im, rows, 3, 1.04, 1, [
      [0, 0.86],
      [1, 0],
    ]);
  }
  function drawBoatMirror(c, rows) {
    if (c.glass)
      return c.mirror(
        smallShip(),
        ship.x + SHIP_PIC_X,
        KEEL - 4 + ship.bob,
        900 + extW(),
        rows,
        3,
        1.04,
        d => sway(d, calm ? 0 : time, 1),
        d => {
          const k = d / rows;
          return k < 0.45 ? 0.86 - (0.26 * k) / 0.45 : (0.6 * (1 - k)) / 0.55;
        },
      );
    c.setTransform(1, 0, 0, 1, 0, 0);
    bend(c, shipCanvas, rows, 3, 1.04, 1, [
      [0, 0.86],
      [0.45, 0.6],
      [1, 0],
    ]);
  }

  /* small lights below the sun or the moon, thick in the middle and thinner outward */
  const SPARKS = Array.from({ length: 90 }, () => [
    (scatter() + scatter() + scatter() - 1.5) / 1.5,
    scatter() ** 1.4,
    scatter() * 6.3,
    scatter(),
  ]);
  function drawGlitter(c, L, R, B, moon) {
    const o = AIR.orb(camera.x - viewW / 2, camera.y - viewH / 2);
    if (o.sun === !!moon) return;
    const low = 1 - Math.sin(Math.PI * clamp(o.k, 0, 1)),
      fade = clamp(Math.min(o.k, 1 - o.k) * 12, 0, 1) * (moon || 1),
      deep = Math.min(B, 900) - SHORE - 6;
    SPARKS.forEach(([a, b, f, s], i) => {
      if (i > [24, 54, 90][effects]) return;
      if (!moon && low < 0.4 && i > 54) return;
      const y = SHORE + 5 + b * deep,
        x = o.x + a * (moon ? 80 + 110 * b : 26 + 150 * b + 90 * (1 - low)),
        t = calm ? 0.55 : 0.5 + 0.5 * Math.sin(time * (1.4 + s * 1.8) + f),
        w = (6 + 20 * b) * (0.5 + s) * (0.5 + 0.5 * t);
      if (
        x < L - 20 ||
        x > R + 20 ||
        (moon && player.on === 'ship' && y < KEEL + 4 && x > ship.x + 350 && x < ship.x + 1140 + extW())
      )
        return;
      c.globalAlpha = fade * t * t * (moon ? 0.85 : 0.4 + 0.5 * low);
      glint(c, moon ? 'moon' : low > 0.45 ? 'gold' : 'white', x, y, w * 1.7, 4 + 4 * b);
    });
    plain(c);
  }
  /* every lamp stands on the water as a pillar of light, broken by the waves */
  function drawPillars(c, bulbs) {
    for (const [x, y, a] of bulbs) {
      const own = player.on === 'ship' && x > ship.x + 350 && x < ship.x + 1140 + extW(),
        top = own ? KEEL + 6 : SHORE + 10,
        far = clamp((DECK - y) / 300, 0, 1); // a lamp higher up reaches further
      for (let i = 0; i < [5, 9, 11][effects]; i++) {
        const k = i / 11,
          s = Math.sin(i * 2.3 + x + (calm ? 0 : time * (1.5 + (i % 3) * 0.4)));
        c.globalAlpha = a * (1 - k * 0.9) * (0.75 + 0.25 * s);
        const w = (9 + 17 * k) * (0.75 + 0.35 * s);
        glint(c, 'gold', x + 2.5 * Math.sin(i * 1.7 + time * (calm ? 0 : 1)), top + i * (8 + 4 * far), w * 2.1, 8.5);
      }
    }
    plain(c);
  }

  /* ---------- water plants in front of every shore: picture, x, y of the foot, size ---------- */
  const REEDS = PORTS.flatMap(({ quay: [a, b] }, p) =>
    [
      [1, a - 70, 868, 1.05],
      [2, a + 25, 836, 0.8],
      [2, a + 190, 900, 1],
      [1, b - 150, 884, 1.1],
      [2, b - 40, 846, 0.85],
      [1, b + 60, 862, 0.95],
    ].map(([n, x, y, s], i) => ({
      n: 'reeds' + n,
      x: x + 23 * Math.sin(p * 7 + i * 3),
      y,
      s,
      push: 0,
      f: i * 1.7 + p,
    })),
  );
  function drawReeds(c, L, R) {
    for (const q of REEDS) {
      if (q.x < L - 100 || q.x > R + 100) continue;
      const w = 130 * q.s,
        h = 150 * q.s,
        lean = (calm ? 0 : 0.035 * Math.sin(time * 1.1 + q.f)) + 0.16 * q.push * Math.sin(q.push * 14);
      c.save();
      c.transform(1, 0, -lean, 1, q.x, q.y);
      c.drawImage(images[q.n], -w / 2, -h, w, h);
      c.restore();
    }
  }
  function tap(x, y) {
    const q = REEDS.find(q => Math.abs(x - q.x) < 40 * q.s && y > q.y - 120 * q.s && y < q.y);
    if (!q) return false;
    if (q.push < 0.3) {
      SOUND.play('splash', { vol: 0.35, pitch: 1.4 });
      WILD.splash(q.x + 34, q.y - 8, 5, 44);
      if (!q.seen) toast('Something small and green jumps into the water.', 3.5);
      q.seen = true;
    }
    q.push = 1;
    return true;
  }

  /* the sea licks the foot of every quay */
  function drawFoam(c, L, R) {
    for (const q of PORTS) {
      const a = Math.max(L - 60, q.quay[0] - 6),
        b = Math.min(R + 60, q.quay[1] + 6);
      for (let i = Math.floor(a / 38); i * 38 < b; i++) {
        const x = i * 38,
          s = Math.sin(time * (calm ? 0.25 : 0.9) + i * 1.7),
          w = 15 + 13 * s + 6 * Math.sin(i * 5.3);
        if (x < q.quay[0] - 6 || w < 4) continue;
        c.globalAlpha = 0.42 + 0.22 * s;
        glint(c, 'white', x, SHORE + 2.5, w * 2, 6);
        c.globalAlpha *= 0.55;
        glint(c, 'white', x + 7, SHORE + 7, w * 1.3, 4);
      }
    }
    plain(c);
  }

  /* ---------- behind the boat: foam by day, and by night the water glows where it was stirred ---------- */
  const wake = [];
  let owed = 0;
  function update(dt) {
    for (const q of REEDS) q.push = Math.max(0, q.push - dt * 0.6);
    for (let i = wake.length; i--; ) if ((wake[i].t += dt) > wake[i].life) wake.splice(i, 1);
    const v = Math.abs(ship.v);
    if (v < 25) return;
    owed += dt * (8 + v * 0.085) * [0.35, 0.7, 1][effects];
    while (owed > 1) {
      owed--;
      if (wake.length > 110) wake.shift();
      const back = ship.v > 0 ? ship.x + 380 : ship.x + 1105 + extW(),
        along = Math.random() < 0.3;
      wake.push({
        x: along ? ship.x + 380 + Math.random() * (725 + extW()) : back - Math.sign(ship.v) * Math.random() * 26,
        y: KEEL - 1 + (along ? Math.random() * 7 : Math.random() ** 1.6 * 34),
        w: 5 + Math.random() * 15,
        t: 0,
        life: 1.6 + Math.random() * 2.6,
      });
    }
  }
  function wakeBox(V) {
    let a = 1e6,
      b = 1e6,
      c = -1e6,
      d = -1e6;
    for (const o of wake) {
      const w = o.w * 1.9;
      a = Math.min(a, o.x - w);
      c = Math.max(c, o.x + w);
      b = Math.min(b, o.y - 6);
      d = Math.max(d, o.y + 6);
    }
    return a > c || a > V.R || c < V.L ? null : { x0: a, y0: b, x1: c, y1: d, dx: 0, dy: 0 };
  }
  function drawWake(c, L, R, glow) {
    if (!wake.length || (!glow && nightNow() > 0.7)) return; // after dark only the glow
    wake.forEach((o, i) => {
      if (o.x < L - 20 || o.x > R + 20) return;
      const k = o.t / o.life,
        w = o.w * (1 + k);
      c.globalAlpha = (1 - k) * (glow ? 0.85 * glow : 0.6) * Math.min(1, o.t * 6);
      glint(c, glow ? 'glow' : 'white', o.x, o.y, w * 1.8, glow ? 7 : 5);
      if (glow && effects && i % 4 === 0) {
        c.globalAlpha *= 0.5;
        glint(c, 'glow', o.x, o.y, w * 5, 17);
      }
    });
    plain(c);
  }
  return {
    openness,
    drawWater,
    glint,
    plain,
    drawWaves,
    waveSpeed,
    drawLandMirror,
    drawBoatMirror,
    drawMirror,
    drawGlitter,
    drawFoam,
    drawWake,
    wakeBox,
    drawPillars,
    drawReeds,
    REEDS,
    tap,
    update,
  };
})();
