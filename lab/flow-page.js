/* The page around FLOW (flow.js): pictures, fingers, sounds, and panels. FLOW decides at once what happens; here it is only shown */
'use strict';
{
  const IMG = '../img/',
    K = FLOW.KINDS,
    CW = 46, // one column
    DAY = 16; // seconds
  /* rows, from the top of the upper gutter lane */
  const Y = { lane1: 0, floor1: 36, boards: 92, lane0: 100, floor0: 136, deck: 192, under: 206, water: 218, end: 286 };
  const GUT = [124, 24], // the trough of each floor's lane
    BASE = [192, 92], // what things on each floor stand on
    WORLD = FLOW.COLS * CW;
  const $ = id => document.getElementById(id),
    canvas = $('c'),
    g0 = canvas.getContext('2d'),
    calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let c = g0; // the brush in use (the tray cards borrow it)
  const W = FLOW.make();
  let now = 0,
    clock = 0, // time of day
    muted = false,
    tipAt = 0,
    hand = null,
    whole = false,
    spin = 0,
    flash = 0;
  const past = [];
  let flights = [],
    drops = [],
    words = [];

  /* ---------- pictures ---------- */
  const pictures = {};
  for (const [n, f] of Object.entries({
    items: IMG + 'items.webp',
    plants: IMG + 'plants.webp',
    raft: IMG + 'raft.webp',
    crate: IMG + 'crate.webp',
    boat: 'flow_boat.webp',
    cl1: IMG + 'cl1.webp',
    cl2: IMG + 'cl2.webp',
    cl5: IMG + 'cl5.webp',
  })) {
    pictures[n] = new Image();
    pictures[n].onload = () => tray();
    pictures[n].src = f;
  }
  const ok = p => p.complete && p.naturalWidth;
  const ICON = { wood: 0, kelp: 1, clam: 5, radish: 6, potato: 8, soup: 13, chowder: 16, coin: 17, bottle: 28, flour: 61, egg: null, custard: null };
  const INK = '#4a2814';
  function box(x, y, w, h, fill, r = 3, line = 2) {
    c.beginPath();
    c.roundRect(x, y, w, h, r);
    c.fillStyle = fill;
    c.fill();
    if (line) {
      c.strokeStyle = INK;
      c.lineWidth = line;
      c.stroke();
    }
  }
  const disc = (x, y, r, fill, line = 0) => {
    c.beginPath();
    c.arc(x, y, r, 0, 7);
    c.fillStyle = fill;
    c.fill();
    if (line) ((c.strokeStyle = INK), (c.lineWidth = line), c.stroke());
  };
  const line = (x, y, x2, y2, col, w = 2) => {
    c.beginPath();
    c.moveTo(x, y);
    c.lineTo(x2, y2);
    c.strokeStyle = col;
    c.lineWidth = w;
    c.stroke();
  };
  const wood = (x, y, w, h, fill = '#a9662f') => {
    box(x, y, w, h, fill);
    c.fillStyle = '#ffffff38';
    c.fillRect(x + 1.5, y + 1.5, w - 3, Math.min(4, h * 0.3));
  };
  function words_(s, x, y, size = 12, fill = '#fff3d2') {
    c.font = `700 ${size}px Georgia,serif`;
    c.textAlign = 'center';
    c.lineWidth = 4;
    c.lineJoin = 'round';
    c.strokeStyle = '#3a2415';
    c.strokeText(s, x, y);
    c.fillStyle = fill;
    c.fillText(s, x, y);
  }
  /* a painted icon in the middle of a brush that is already in place */
  const icon_ = k => ok(pictures.items) && c.drawImage(pictures.items, ICON[k] * 96, 0, 96, 96, -12, -12, 24, 24);
  /* goods, drawn around x, y */
  function icon(k, x, y, z, a = 0) {
    c.save();
    c.translate(x, y);
    if (a) c.rotate(a);
    const s = z / 24;
    c.scale(s, s);
    if (k === 'egg') {
      c.beginPath();
      c.ellipse(0, 1, 7, 9, 0, 0, 7);
      c.fillStyle = '#fff6e2';
      c.fill();
      c.strokeStyle = INK;
      c.lineWidth = 1.6;
      c.stroke();
      disc(-2, 3, 1.6, '#d9a55a');
    } else if (k === 'custard' || k === 'butter') {
      box(-9, -1, 18, 10, '#c98645', 4, 1.6);
      box(-7, -6, 14, 7, k === 'butter' ? '#ffe47a' : '#ffd257', 3, 1.4);
    } else if (k === 'jam' || k === 'milk') {
      box(-7, -6, 14, 17, k === 'jam' ? '#c23b4e' : '#f4f7fb', 4, 1.6);
      box(-8, -10, 16, 5, k === 'jam' ? '#e9d3a2' : '#8d99a3', 2, 1.4);
    } else if (k === 'slime') (disc(0, 3, 7, '#8fdc8a', 1.6), disc(-2, 1, 2, '#e3ffe0'));
    else if (k === 'soap') (box(-9, -3, 18, 11, '#c9a7ea', 4, 1.6), disc(5, -5, 2.5, '#ffffffcc'), disc(-6, -7, 1.8, '#ffffffcc'));
    else if (k === 'wool') for (const [dx, dy] of [[-4, 2], [4, 2], [0, -3], [0, 4]]) disc(dx, dy, 5, '#f4ece0', 1);
    else if (k === 'cloth') (box(-9, -5, 18, 13, '#c7503f', 2, 1.6), line(-9, 0, 9, 0, '#f7e6bf', 2), line(0, -5, 0, 8, '#f7e6bf', 2));
    else if (k === 'weed') icon_('kelp');
    else if (k === 'plank') icon_('wood');
    else if (k === 'net') { c.strokeStyle = '#5b4a30'; c.lineWidth = 1.4; for (let i = -8; i <= 8; i += 4) (line(i, -7, i + 5, 9, '#d9b778', 1.6), line(i + 5, -7, i, 9, '#d9b778', 1.6)); }
    else if (k === 'shell') icon_('clam');
    else if (k === 'chest') (box(-10, -6, 20, 15, '#8a5a2e', 3, 1.8), box(-10, -9, 20, 7, '#a9662f', 4, 1.8), disc(0, -1, 2, '#ffd257', 1));
    else if (k in ICON) {
      if (ok(pictures.items)) c.drawImage(pictures.items, ICON[k] * 96, 0, 96, 96, -12, -12, 24, 24);
    } else if (k === 'fig') {
      disc(0, 2, 8, '#7b3f8c', 1.6);
      disc(-2.5, -0.5, 2, '#c58ad1');
      line(0, -6, 2, -10, '#3f7a3a', 2.5);
    } else if (k === 'wheat') {
      for (const d of [-5, 0, 5]) {
        line(d * 0.3, 11, d, -4, '#b88a2e', 1.8);
        for (let i = 0; i < 3; i++) disc(d, -3 - i * 3.4, 2.4, '#f2c94c', 0.8);
      }
    } else if (k === 'sunflower') {
      for (let i = 0; i < 9; i++) disc(Math.cos(i * 0.7) * 7, Math.sin(i * 0.7) * 7, 3.6, '#ffcf3d', 0.8);
      disc(0, 0, 5, '#6b4021', 1);
    } else if (k === 'oil' || k === 'juice') {
      box(-7, -6, 14, 17, k === 'oil' ? '#e3b32f' : '#d8577a', 4, 1.6);
      box(-4, -11, 8, 5, '#c98645', 1.5, 1.4);
      c.fillStyle = '#ffffff66';
      c.fillRect(-4, -3, 3, 10);
    }
    c.restore();
  }

  /* ---------- the things, drawn with x at the left of their column and y at their floor ---------- */
  function bed(t, x, y, left, right) {
    const nights = K[t.k].nights,
      full = t.age >= nights;
    c.fillStyle = '#a9662f';
    c.fillRect(x + (left ? -1 : 3), y - 15, CW + (left ? 1 : -3) + (right ? 1 : -3), 14);
    line(x + (left ? 0 : 3), y - 15, x + CW - (right ? 0 : 3), y - 15, INK);
    line(x + (left ? 0 : 3), y - 1, x + CW - (right ? 0 : 3), y - 1, INK);
    if (!left) line(x + 3, y - 15, x + 3, y - 1, INK);
    if (!right) line(x + CW - 3, y - 15, x + CW - 3, y - 1, INK);
    c.fillStyle = t.wet ? '#34212a' : '#a57a55';
    c.beginPath();
    c.ellipse(x + CW / 2, y - 15, CW / 2 - 5, 3, 0, 0, 7);
    c.fill();
    const sway = calm ? 0 : Math.sin(now * (full ? 4 : 1.3) + t.c * 1.7) * (full ? 0.07 : 0.025),
      s = full ? 3 : t.age > 0 ? 2 : t.wet ? 1 : 0;
    c.save();
    c.translate(x + CW / 2, y - 14);
    c.rotate(sway);
    if (t.k === 'radish' || t.k === 'potato') {
      if (ok(pictures.plants)) c.drawImage(pictures.plants, s * 72, (t.k === 'radish' ? 0 : 2) * 132, 72, 132, -14, -47, 28, 51);
    } else {
      const h = 9 + s * 8;
      for (const d of t.k === 'wheat' ? [-9, 0, 9] : [0]) {
        line(d * 0.5, 0, d, -h, t.k === 'wheat' && full ? '#b88a2e' : '#4f8f3a', 2.4);
        if (t.k === 'wheat' && s > 1) for (let i = 0; i < 3; i++) disc(d, -h + i * 4, 2.6, full ? '#f2c94c' : '#8fbc4f', 0.7);
      }
      if (t.k === 'sunflower') {
        if (s > 1) icon(full ? 'sunflower' : 'kelp', 0, -h, full ? 27 : 12);
        else disc(0, -h, 4, '#6fae4a', 1);
      }
    }
    c.restore();
    if (!t.wet && !full) {
      const by = y - 49 + (calm ? 0 : Math.sin(now * 3 + t.c) * 1.5);
      c.beginPath();
      c.moveTo(x + 35, by - 7);
      c.quadraticCurveTo(x + 43, by + 5, x + 35, by + 5);
      c.quadraticCurveTo(x + 27, by + 5, x + 35, by - 7);
      c.fillStyle = '#7fd3f7';
      c.fill();
      c.strokeStyle = '#17414d';
      c.lineWidth = 1.4;
      c.stroke();
    }
    if (full && !calm) disc(x + 10 + Math.sin(now * 2 + t.c) * 3, y - 42 + Math.cos(now * 3 + t.c) * 3, 1.6, '#fff6b8');
  }
  function gutterTrough(x, y, fed, s) {
    const water = fed?.by === 'water';
    for (const q of [x + 4]) line(q, y + 8, q, BASE[s] - (s ? 0 : 1), '#8a5a2e99', 3);
    c.fillStyle = water ? '#3f9fd2' : '#8a6a45';
    c.fillRect(x, y - 3, CW, 6);
    if (water) {
      c.fillStyle = '#d5f3ff';
      for (let i = 0; i < 2; i++) c.fillRect(x + ((((now * 44 * fed.dir + i * 23) % CW) + CW) % CW) * 0.82, y - 2, 8, 1.8);
    }
    box(x - 0.5, y + 2, CW + 1, 7, water ? '#c98645' : '#b5946a', 1, 1.5);
    if (fed) {
      const m = x + CW / 2;
      line(m - 3 * fed.dir, y + 3.4, m + 2 * fed.dir, y + 5.5, INK, 1.6);
      line(m + 2 * fed.dir, y + 5.5, m - 3 * fed.dir, y + 7.6, INK, 1.6);
    }
  }
  function drawBoards(t) {
    const x = t.c * CW,
      w = 4 * CW;
    for (const q of [x + 5, x + w - 9]) {
      c.fillStyle = '#9a7248cc';
      c.fillRect(q, Y.boards + 6, 4, Y.deck - Y.boards - 6);
    }
    line(x + 7, Y.boards + 30, x + 30, Y.boards + 8, '#9a7248cc', 3);
    line(x + w - 7, Y.boards + 30, x + w - 30, Y.boards + 8, '#9a7248cc', 3);
    wood(x, Y.boards, w, 8, '#b97c41');
  }
  function lantern(x, y) {
    box(x - 4, y, 8, 10, '#ffd97a', 3, 1.4);
    const gl = c.createRadialGradient(x, y + 5, 1, x, y + 5, 46);
    gl.addColorStop(0, '#ffd06a77');
    gl.addColorStop(1, '#ffd06a00');
    c.fillStyle = gl;
    c.fillRect(x - 46, y - 41, 92, 92);
  }
  function barrel(t, x, y, ready) {
    const top = y - 92,
      w = CW * 2;
    box(x + 6, top + 6, w - 12, 86, '#a9662f', 14, 2.4);
    c.fillStyle = '#5b6771';
    c.fillRect(x + 7, top + 22, w - 14, 5);
    c.fillRect(x + 7, top + 68, w - 14, 5);
    box(x + 22, top + 16, 16, 62, '#35241c', 6, 1.6);
    const h = 56 * (W.level && !W.off.pump ? 0.75 + Math.sin(now * 1.4 + t.c) * 0.06 : 0);
    c.fillStyle = '#58bdea';
    c.fillRect(x + 24, top + 75 - h, 12, h);
    if (W.level >= 2) {
      /* the lever */
      const a = -0.5 + (t.pulled > now ? 1.3 : 0);
      const px = x + w - 24,
        py = top + 50;
      if (ready) disc(px + Math.sin(a) * 26, py - Math.cos(a) * 26, 13 + Math.sin(now * 6) * 3, '#fff1a866');
      line(px, py, px + Math.sin(a) * 26, py - Math.cos(a) * 26, INK, 6);
      line(px, py, px + Math.sin(a) * 26, py - Math.cos(a) * 26, '#c98645', 3);
      disc(px + Math.sin(a) * 26, py - Math.cos(a) * 26, 7, '#d8432f', 2);
      disc(px, py, 5, '#8d99a3', 1.6);
    }
  }
  const badge = (n, x, y) => {
    if (!n) return;
    disc(x, y, 9, '#d8432f', 1.6);
    words_(n, x, y + 4, 11);
  };
  function crateBox(x, y, n, k, shake = 0) {
    if (ok(pictures.crate)) c.drawImage(pictures.crate, x + 1 - shake / 2, y - 34 + shake, CW - 2 + shake, 34 - shake);
    else wood(x + 4, y - 28, CW - 8, 28);
    if (n) {
      icon(k, x + CW / 2, y - 34, 22, -0.15);
      badge(n, x + CW - 8, y - 38);
    }
  }
  function pot(t, x, y, n) {
    const soup = t.k === 'soup';
    box(x + 6, y - 8, CW - 12, 8, '#8d99a3', 2);
    box(x + 5, y - 30, CW - 10, 22, soup ? '#c4472f' : '#6b4a86', 9, 2.4);
    box(x + 2, y - 33, CW - 4, 6, '#e9d3a2', 3, 2);
    disc(x + CW / 2, y - 18, 9, '#fbeed0');
    icon(t.k, x + CW / 2, y - 18.5, 17);
    K[t.k].of.forEach((q, i) => {
      c.globalAlpha = t.has?.[q] ? 1 : 0.35;
      icon(q, x + 12 + i * 22, y - 43, 17);
      c.globalAlpha = 1;
    });
    badge(n, x + CW - 6, y - 30);
  }
  const SIGN = { garden: 'radish', animals: 'egg', sea: 'kelp', kitchen: 'soup' };
  /* the post crates grow a box with every part of the Great Wheel; the signs on the side light up for what is inside */
  function postBox(t, x, y) {
    const n = Math.max(1, W.crates()),
      w = 2 * CW;
    for (let i = 0; i < n; i++) wood(x + 6 + (i % 2) * 4, y - 22 - i * 19, w - 16, 18, ['#a9662f', '#b97c41', '#c98645', '#d29450'][i]);
    const have = W.lit(t),
      may = W.open4(),
      top = y - 26 - n * 19;
    ['garden', 'animals', 'sea', 'kitchen'].forEach((o, i) => {
      const q = x + 13 + i * 22;
      disc(q, top, 10, have.includes(o) ? '#ffd257' : '#e9d3a2', 1.6);
      c.globalAlpha = have.includes(o) ? 1 : may.includes(o) ? 0.45 : 0.15;
      icon(SIGN[o], q, top, 15);
      c.globalAlpha = 1;
    });
    const full = Math.floor(Math.max(0, t.inside.length - flying(t.id)) / 4);
    badge(full, x + w - 8, y - 14);
  }
  function machine(t, x, y) {
    /* stands in the gutter line; y is the trough */
    const m = x + CW / 2;
    if (t.k === 'mill') {
      c.save();
      c.translate(m, y - 8);
      c.rotate(spin * 2);
      disc(0, 0, 15, '#aab2b8', 2);
      for (let i = 0; i < 6; i++) (c.rotate(Math.PI / 3), line(0, 4, 0, 13, '#6c757d', 2));
      disc(0, 0, 4, '#c98645', 1.4);
      c.restore();
    } else if (t.k === 'presser') {
      wood(m - 17, y - 22, 34, 6);
      const d = calm ? 0 : Math.abs(Math.sin(spin * 2)) * 6;
      box(m - 3, y - 17, 6, 8 + d, '#8d99a3', 1, 1.4);
      box(m - 12, y - 10 + d, 24, 6, '#c77b3c', 2, 1.6);
      line(m - 15, y - 18, m - 15, y, INK, 3);
      line(m + 15, y - 18, m + 15, y, INK, 3);
    }
  }
  function tree(t, x, y) {
    const w = 3 * CW,
      m = x + w / 2,
      s = calm ? 0 : Math.sin(now * 0.8 + t.c) * 2;
    c.strokeStyle = '#7a4a24';
    c.lineCap = 'round';
    for (const [x2, y2, wd] of [
      [m, y - 70, 14],
      [m - 34, y - 100, 7],
      [m + 36, y - 94, 7],
    ]) {
      c.lineWidth = wd;
      c.beginPath();
      c.moveTo(m, wd > 10 ? y : y - 50);
      c.quadraticCurveTo(m, y - 70, x2, y2);
      c.stroke();
    }
    for (const [dx, dy, r, col] of [
      [-40, -104, 24, '#2f7a4a'],
      [40, -100, 24, '#2f7a4a'],
      [0, -124, 30, '#3c9158'],
      [-16, -100, 22, '#49a465'],
      [20, -108, 20, '#49a465'],
    ])
      disc(m + dx + s, y + dy, r, col);
    for (let i = 0; i < 7; i++) if (i < W.figs / 3) icon('fig', m - 48 + ((i * 37) % 96) + s, y - 118 + ((i * 23) % 34), 13);
  }
  function rope(t, x, y) {
    const m = x + CW / 2,
      s = (calm ? 0 : Math.sin(now + t.c) * 3) - (W.sail ? 7 : 0),
      full = t.age >= K[t.k].nights;
    line(m, y, m + s, y + 70, '#d9b778', 3);
    disc(m, y + 2, 4, '#d9b778', 1.4);
    if (t.k === 'kelp') {
      const z = full ? 25 : t.age ? 18 : 12;
      icon('kelp', m - 8 + s * 0.4, y + 30, z);
      icon('kelp', m + 8 + s * 0.8, y + 46, z);
      if (full) icon('kelp', m - 6 + s, y + 64, z);
    } else {
      box(m - 14 + s, y + 46, 28, 20, '#b98542', 7, 2);
      line(m - 13 + s, y + 55, m + 13 + s, y + 55, INK, 1.2);
      if (full) icon('clam', m + s, y + 48, 24);
    }
    if (full) disc(m, y + 2, 5 + Math.sin(now * 5) * 1.5, '#fff1a8', 1.4);
  }
  function chain(t, x, y, power) {
    const m = x + CW / 2,
      top = Y.lane0 + 14,
      run = W.level >= 2 && !W.off.chain ? (spin * 30) % 16 : 0;
    for (const [d, dir] of [
      [-8, 1],
      [8, -1],
    ]) {
      line(m + d, top, m + d, y + 66, INK, 1.4);
      for (let q = top + (dir > 0 ? 16 - run : run); q < y + 62; q += 16) box(m + d - 4, q, 8, 7, '#e2a65c', 2, 1.3);
    }
    disc(m, top, 9, '#8d99a3', 2);
    disc(m, y + 68, 9, '#8d99a3', 2);
  }
  const wheelMid = () => [24 * CW, Y.water + 24];
  function wheel(power) {
    const [x, y] = wheelMid();
    if (!W.level) {
      c.setLineDash([7, 6]);
      c.beginPath();
      c.arc(x, y, 38, 0, 7);
      c.strokeStyle = '#fff3d2';
      c.lineWidth = 3;
      c.stroke();
      c.setLineDash([]);
      words_('Water wheel', x, y - 3, 13);
      words_(`${FLOW.WHEEL[1].price} coins`, x, y + 15, 12, '#ffd257');
      return;
    }
    if (W.level >= 4) {
      line(x + 60, Y.under, x + 60, Y.under + 62, '#8a5a2e', 4);
      c.beginPath();
      c.moveTo(x + 62, Y.under + 8);
      c.quadraticCurveTo(x + 62 + (W.sail ? 40 : 26), Y.under + 30, x + 62, Y.under + 58);
      c.fillStyle = '#f7e6bf';
      c.fill();
      c.stroke();
    }
    c.save();
    c.translate(x, y);
    c.rotate(spin);
    c.beginPath();
    c.arc(0, 0, 36, 0, 7);
    c.strokeStyle = INK;
    c.lineWidth = 9;
    c.stroke();
    c.strokeStyle = W.level >= 3 ? '#c77b3c' : '#c98645';
    c.lineWidth = 5;
    c.stroke();
    for (let i = 0; i < 8; i++) {
      c.rotate(Math.PI / 4);
      line(0, 0, 0, 36, '#8a5a2e', 4);
      wood(-8, 33, 16, 10, '#e2a65c');
    }
    disc(0, 0, 9, '#2e7d80', 2);
    c.restore();
    for (let i = 0; i < W.level; i++) disc(x - 20 + i * 10, y + 52, 3.5, '#ffd257', 1.2);
  }
  /* what the wheel drives: a copper pipe to every barrel, and a rope to every machine; a shared rope turns slower, and that is all the player needs to see */
  function drive(power) {
    if (!W.level) return;
    const [x, y] = wheelMid();
    const to = (tx, ty, col, on) => {
      c.beginPath();
      c.moveTo(x, y);
      c.lineTo(x, Y.deck + 8);
      c.lineTo(tx, Y.deck + 8);
      c.lineTo(tx, ty);
      c.strokeStyle = col;
      c.lineWidth = 3;
      c.stroke();
      if (!on) return;
      c.setLineDash([4, 10]);
      c.lineDashOffset = -spin * 22;
      c.strokeStyle = '#fff3d2';
      c.lineWidth = 2;
      c.stroke();
      c.setLineDash([]);
    };
    for (const t of W.things) {
      if (t.k === 'tank') to(t.c * CW + 14, BASE[t.s] - 6, '#c77b3c', !W.off.pump);
      else if (t.k === 'chain') to(t.c * CW + CW / 2 + 9, Y.lane0 + 14, '#b8975c', !W.off.chain);
      else if (t.k === 'mill' || t.k === 'presser' || t.k === 'post') to(t.c * CW + 6, t.k === 'post' ? Y.deck : GUT[0], '#b8975c', !(t.k === 'mill' && W.off.mill));
    }
    if (W.parts.shaft) {
      line(3 * CW, Y.deck + 8, x, Y.deck + 8, '#8a5a2e', 7);
      for (let q = 4; q < 22; q += 4) {
        c.save();
        c.translate(q * CW, Y.deck + 8);
        c.rotate(spin * 3);
        disc(0, 0, 7, '#e0a83e', 1.6);
        for (let i = 0; i < 4; i++) (c.rotate(Math.PI / 2), box(-2.5, 6, 5, 4, '#e0a83e', 1, 1.2));
        c.restore();
      }
    }
  }

  /* ---------- the farm ---------- */
  function hen(x, y, happy) {
    const bob = calm ? 0 : Math.abs(Math.sin(now * 3)) * 2;
    line(x - 4, y - 6, x - 5, y, '#d98a2e', 2.4);
    line(x + 4, y - 6, x + 5, y, '#d98a2e', 2.4);
    c.beginPath();
    c.moveTo(x - 15, y - 12);
    c.quadraticCurveTo(x - 14, y - 30 - bob, x + 2, y - 27 - bob);
    c.quadraticCurveTo(x + 8, y - 38 - bob, x + 15, y - 30 - bob);
    c.quadraticCurveTo(x + 18, y - 16 - bob, x + 11, y - 7);
    c.quadraticCurveTo(x - 6, y - 2, x - 15, y - 12);
    c.fillStyle = '#ffe39a';
    c.fill();
    c.strokeStyle = INK;
    c.lineWidth = 1.8;
    c.stroke();
    disc(x + 8, y - 28 - bob, 1.8, INK);
    line(x + 15, y - 27 - bob, x + 20, y - 24 - bob, '#d98a2e', 3);
    if (happy) words_('♥', x, y - 42, 13, '#ff8b8b');
  }
  function goat(x, y, happy) {
    for (const d of [-10, -4, 5, 11]) line(x + d, y - 12, x + d, y, '#8a7260', 3);
    box(x - 15, y - 27, 28, 17, '#d9cbb8', 7, 1.8);
    box(x + 8, y - 40, 14, 16, '#d9cbb8', 5, 1.8);
    line(x + 11, y - 40, x + 8, y - 48, '#7a5a3a', 3);
    line(x + 19, y - 40, x + 21, y - 48, '#7a5a3a', 3);
    disc(x + 17, y - 33, 1.7, INK);
    if (happy) words_('♥', x, y - 46, 13, '#ff8b8b');
  }
  function snail(x, y, happy) {
    box(x - 16, y - 8, 32, 8, '#a8dcae', 4, 1.6);
    disc(x - 3, y - 17, 12, '#d98ab0', 1.8);
    disc(x - 3, y - 17, 6, '#efb8d0', 1.2);
    line(x + 11, y - 7, x + 15, y - 19, '#5f9d68', 2);
    disc(x + 15, y - 20, 2.2, INK);
    if (happy) words_('♥', x, y - 34, 13, '#ff8b8b');
  }
  function rabbit(x, y, happy) {
    const hop = calm ? 0 : Math.max(0, Math.sin(now * 2.2)) * 4;
    box(x - 13, y - 19 - hop, 23, 18, '#e8ded2', 9, 1.8);
    disc(x + 9, y - 22 - hop, 9, '#e8ded2', 1.8);
    for (const d of [5, 12]) box(x + d - 2, y - 45 - hop, 6, 18, '#e8ded2', 3, 1.6);
    disc(x + 12, y - 23 - hop, 1.6, INK);
    disc(x - 13, y - 13 - hop, 4.5, '#fff', 1.2);
    if (happy) words_('♥', x, y - 52, 13, '#ff8b8b');
  }
  const DOES = [null, hen, goat, snail, rabbit];
  /* where the animal of a level stands, across the six columns of the house */
  const animalX = (t, l) => t.c * CW + [0, 30, 100, 165, 225][l] + (calm ? 0 : Math.sin(now * 0.5 + l * 2) * 12);
  function coopBox(t, x, y) {
    const w = 6 * CW;
    line(x + 4, y, x + 4, y - 56, '#8a5a2e', 4);
    line(x + w - 4, y, x + w - 4, y - 56, '#8a5a2e', 4);
    wood(x + 6, y - 46, 84, 45, '#c98a52');
    c.beginPath();
    c.moveTo(x, y - 44);
    c.lineTo(x + 48, y - 70 - W.house * 3);
    c.lineTo(x + 96, y - 44);
    c.closePath();
    c.fillStyle = '#b5402f';
    c.fill();
    c.strokeStyle = INK;
    c.lineWidth = 2.2;
    c.stroke();
    disc(x + 48, y - 20, 14, '#3a2415', 2);
    if (W.house >= 2) wood(x + 90, y - 58, w - 96, 7, '#b97c41');
    for (let q = x + 100; q < x + w - 6; q += 22) line(q, y, q, y - 17, '#b98a55', 3);
    line(x + 92, y - 13, x + w - 4, y - 13, '#b98a55', 3);
    if (W.house >= 5) words_('nursery', x + 48, y - 50, 10);
    for (let i = 0; i < Math.min(5, Math.floor(W.hearts / 4)); i++) words_('♥', x + 26 + i * 11, y - 74 - W.house * 3, 12, '#ff8b8b');
    for (let l = 1; l <= Math.min(4, W.house); l++) DOES[l](animalX(t, l), y - 1, W.animals[l]);
  }
  function machineBox(t, x, y) {
    const inside = t.inside.length,
      shake = inside && !calm ? Math.sin(now * 8) * 1.2 : 0;
    if (t.k === 'churn') {
      wood(x + 11 + shake, y - 34, 24, 33, '#b97c41');
      line(x + 23 + shake, y - 34, x + 23 + shake, y - 46, INK, 3);
      line(x + 16 + shake, y - 46, x + 30 + shake, y - 46, INK, 3);
      line(x + 11, y - 24, x + 35, y - 24, '#5b6771', 4);
    } else if (t.k === 'jar') {
      box(x + 8 + shake, y - 34, 30, 34, '#cfe9f2aa', 9, 2);
      box(x + 12 + shake, y - 41, 22, 8, '#c77b3c', 3, 1.6);
      if (inside || t.n) c.fillStyle = '#c23b4e', c.fillRect(x + 11 + shake, y - 20, 24, 17);
    } else if (t.k === 'soap') {
      box(x + 6 + shake, y - 26, 34, 24, '#6b4a86', 10, 2.2);
      for (let i = 0; i < inside; i++) disc(x + 14 + i * 9, y - 30 - Math.abs(Math.sin(now * 4 + i)) * 6, 4, '#e9d8ffcc', 1);
    } else {
      wood(x + 6, y - 40, 7, 40);
      wood(x + 33, y - 40, 7, 40);
      wood(x + 6, y - 40, 34, 7);
      for (let i = 0; i < 6; i++) line(x + 14 + i * 3.6, y - 33, x + 14 + i * 3.6, y - 8, inside ? '#c7503f' : '#d9cbb8', 1.6);
    }
    for (let i = 0; i < inside; i++) icon(t.inside[i].k, x + 10 + i * 13, y - 52, 14);
    const done = Math.max(0, t.n - flying(t.id));
    if (done) {
      icon(t.last, x + 34, y - 44, 22);
      badge(done, x + 42, y - 52);
    }
  }
  function stallBox(t, x, y) {
    const w = 2 * CW;
    for (const q of [x + 6, x + w - 6]) line(q, y, q, y - 60, '#8a5a2e', 4);
    for (let i = 0; i < 4; i++) {
      c.fillStyle = i % 2 ? '#f7e6bf' : '#d8543f';
      c.fillRect(x + 2 + (i * (w - 4)) / 4, y - 68, (w - 4) / 4, 13);
    }
    c.strokeStyle = INK;
    c.lineWidth = 2;
    c.strokeRect(x + 2, y - 68, w - 4, 13);
    wood(x + 3, y - 24, w - 6, 9);
    line(x + 12, y - 15, x + 12, y, INK, 3);
    line(x + w - 12, y - 15, x + w - 12, y, INK, 3);
    t.inside.slice(0, Math.max(0, t.inside.length - flying(t.id))).forEach((g, i) => icon(g.k, x + 16 + (i % 3) * 30, y - 34 - (i > 2 ? 14 : 0), 19));
    if (visitor > now) {
      const vx = x + w / 2 + (visitor - now - 0.8) * 45;
      box(vx - 7, y - 30, 14, 30, '#2e7d80', 6, 1.6);
      disc(vx, y - 37, 8, '#f0c49a', 1.6);
      box(vx - 11, y - 46, 22, 5, '#e2a65c', 2, 1.4);
    }
  }
  function hutBox(t, x, y) {
    const w = 6 * CW;
    wood(x + 8, y - 62, w - 16, 61, '#d9b98a');
    c.beginPath();
    c.moveTo(x, y - 60);
    c.lineTo(x + 36, y - 86);
    c.lineTo(x + w - 36, y - 86);
    c.lineTo(x + w, y - 60);
    c.closePath();
    c.fillStyle = '#4f7f86';
    c.fill();
    c.strokeStyle = INK;
    c.lineWidth = 2.2;
    c.stroke();
    box(x + 36, y - 44, 30, 43, '#8a5a2e', 8, 2);
    box(x + w - 100, y - 46, 46, 26, W.night ? '#ffd97a' : '#a9e3f2', 6, 2);
    words_(W.hutName, x + w / 2, y - 50, 12);
    badge(Math.max(0, t.n - flying(t.id)), x + w - 24, y - 24);
  }
  function wreck() {
    for (const q of W.lumps()) {
      const x = (q.c + 0.5) * CW,
        easy = W.loose(q.i),
        j = shaken.c === q.c && shaken.t > now ? Math.sin(now * 40) * 3 : 0;
      c.save();
      c.translate(x + j, BASE[0] - 15);
      c.scale(1.5, 1.5);
      icon(q.k, 0, 0, 24);
      c.restore();
      if (easy) disc(x + 14, BASE[0] - 34 + (calm ? 0 : Math.sin(now * 4 + q.c) * 2), 3, '#fff1a8', 1);
    }
  }
  let visitor = 0,
    shaken = { c: -1, t: 0 };

  /* ---------- the tray ---------- */
  const GROUPS = [
    ['Garden', ['radish', 'potato', 'wheat', 'sunflower', 'crate', 'tree']],
    ['Farm', ['coop', 'churn', 'jar', 'soap', 'loom']],
    ['Water', ['boards', 'tank', 'gutter']],
    ['Below', ['kelp', 'clam', 'chain']],
    ['Town', ['stall', 'hut', 'soup', 'chowder']],
    ['Machines', ['mill', 'presser', 'post']],
  ];
  /* a piece for a card or for a shadow, its left top near 0, 0 in a square of CW */
  function sample(k) {
    const t = { k, c: 0, s: 0, age: K[k].nights || 0, wet: true, has: {}, n: 0, inside: [] };
    if (k === 'coop') (c.save(), c.translate(1, 4), c.scale(0.46, 0.46), hen(30, 90, false), wood(52, 50, 36, 40, '#c98a52'), c.restore());
    else if (['churn', 'jar', 'soap', 'loom'].includes(k)) (c.save(), c.translate(0, -2), c.scale(0.95, 0.95), machineBox(t, 0, 50), c.restore());
    else if (k === 'stall') (c.save(), c.translate(0, 8), c.scale(0.5, 0.55), stallBox(t, 0, 72), c.restore());
    else if (k === 'hut') (c.save(), c.translate(0, 8), c.scale(0.17, 0.42), hutBox({ n: 0 }, 0, 90), c.restore());
    else if (K[k].bed) bed(t, 0, 50, false, false);
    else if (k === 'boards') (wood(0, 20, 46, 9, '#b97c41'), wood(4, 29, 5, 22), wood(37, 29, 5, 22));
    else if (k === 'tank') (c.save(), c.translate(1, 0), c.scale(0.48, 0.5), barrel(t, 0, 96, false), c.restore());
    else if (k === 'gutter') gutterTrough(0, 22, { by: 'water', dir: 1 }, 1);
    else if (k === 'crate') crateBox(0, 40, 0);
    else if (k === 'soup' || k === 'chowder') pot(t, 0, 48, 0);
    else if (k === 'kelp' || k === 'clam') (c.save(), c.translate(6, -2), c.scale(0.72, 0.72), rope(t, 0, 2), c.restore());
    else if (k === 'chain') for (const d of [15, 31]) for (let q = 4; q < 40; q += 11) box(d - 6, q, 12, 8, '#e2a65c', 3, 1.8);
    else if (k === 'tree') (c.save(), c.translate(-3, 2), c.scale(0.37, 0.33), tree(t, 0, 150), c.restore());
    else if (k === 'post') (c.save(), c.translate(1, 8), c.scale(0.48, 0.55), postBox({ inside: [], id: -2 }, 0, 68), c.restore());
    else machine(t, 0, 34);
  }
  /* why a card is pale, in one or two words */
  const locked = k =>
    W.raft !== 'whole'
      ? 'wreck'
      : !W.opened(K[k].day)
        ? 'day ' + K[k].day
        : k === 'churn' && !W.house
          ? 'coop'
          : K[k].level && W.level < K[k].level
            ? 'wheel ' + K[k].level
            : K[k].part && !W.parts[K[k].part]
              ? 'great'
              : '';
  function tray() {
    const el = $('bar'),
      was = el.scrollLeft;
    el.replaceChildren();
    const card = (k, name, under, draw) => {
      const b = document.createElement('button'),
        cv = document.createElement('canvas');
      cv.width = cv.height = 90;
      const back = c;
      c = cv.getContext('2d');
      c.scale(90 / 50, 90 / 50);
      c.translate(2, 1);
      draw();
      c = back;
      b.append(cv, name, document.createElement('br'), under);
      b.setAttribute('aria-pressed', hand === k);
      b.onclick = () => {
        const no = k !== 'away' && locked(k);
        if (no)
          return note(
            no === 'wreck' ? 'First the wreck: tap what lies on it.' : no === 'coop' ? 'The churn comes with the coop.' : no === 'great' ? 'A part of the Great Wheel. Tap the water wheel.' : no.startsWith('day') ? `The game offers this on ${no}. The menu can jump there.` : W.level ? `Needs the water wheel at level ${K[k].level}.` : 'Build the water wheel first (under the raft).',
          );
        hand = hand === k ? null : k;
        if (hand === 'gutter') note('Draw along the raft. Water runs away from the barrel by itself.');
        else if (hand === 'boards') note('A second floor. What grows up there can drop into a gutter below.');
        else if (hand === 'tank') note('A barrel is two wide. Set it upstairs to water both floors.');
        else if (hand === 'chain') note('Beside a rope. It lifts what hangs next to it.');
        else if (hand && K[hand]?.layer === 'under') note('Under the raft.');
        else if (hand === 'away') note('Tap what should go. You get your coins back.');
        tray();
      };
      el.append(b);
    };
    card('away', 'Remove', '', () => {
      c.lineCap = 'round';
      line(11, 11, 33, 33, '#b8391f', 7);
      line(33, 11, 11, 33, '#b8391f', 7);
    });
    for (const [title, list] of GROUPS) {
      const h = document.createElement('b');
      h.textContent = title;
      el.append(h);
      for (const k of list) {
        card(k, K[k].n, locked(k) || (K[k].price && !W.free ? K[k].price : ''), () => sample(k));
        if (locked(k)) el.lastChild.className = 'locked';
      }
    }
    el.scrollLeft = was;
    $('done').disabled = !hand;
    $('done').style.opacity = hand ? 1 : 0.4;
  }

  /* ---------- sound ---------- */
  let ear = null;
  const SCALE = [0, 2, 4, 7, 9];
  function tone(f, len, v, type = 'sine', after = 0) {
    if (!ear || muted) return;
    const o = ear.createOscillator(),
      a = ear.createGain(),
      t = ear.currentTime + after;
    o.type = type;
    o.frequency.value = f;
    a.gain.setValueAtTime(0, t);
    a.gain.linearRampToValueAtTime(v, t + 0.008);
    a.gain.exponentialRampToValueAtTime(0.0001, t + len);
    o.connect(a).connect(ear.destination);
    o.start(t);
    o.stop(t + len);
  }
  const pitch = n => 261.6 * 2 ** (SCALE[n % 5] / 12 + Math.floor(n / 5) - 1);
  const tok = col => tone(pitch(5 + (col % 10)), 0.16, 0.08, 'triangle');
  const coin = () => (tone(880, 0.1, 0.04, 'triangle'), tone(1318, 0.18, 0.03, 'triangle', 0.06));

  /* ---------- what FLOW says happened ---------- */
  const spot = p => [(p.c + 0.5) * CW, { f1: BASE[1] - 34, g0: GUT[0] - 7, f0: BASE[0] - 22, u: Y.under + 46 }[p.row]];
  function hear() {
    let n = 0;
    const list = W.events.splice(0),
      many = list.filter(e => e.e === 'fly').length;
    for (const e of list) {
      if (e.e === 'fly') {
        const pts = e.path.map(p => ({ at: spot(p), k: p.k }));
        flights.push({ pts, k: e.cooked ? e.k : e.path.find(p => p.k)?.k === e.k ? e.k : e.k, i: 0, wait: n++ * Math.min(0.14, 5 / many) + (e.cooked ? 1.4 : 0), x: pts[0].at[0], y: pts[0].at[1], v: 0, into: e.into, sold: e.sold });
      } else if (e.e === 'customer') {
        visitor = now + 1.6;
        words.push({ s: '+' + e.v, x: (e.c + 1) * CW, y: BASE[0] - 70, t: 1.2 });
        coin();
      } else if (e.e === 'post') {
        note(`The post boat took ${e.n} crate${e.n > 1 ? 's' : ''}: +${fmt(e.sum)} (${e.met.join(', ') || 'no sign'}).`);
        words.push({ s: '+' + fmt(e.sum), x: (e.c + 1) * CW, y: BASE[0] - 110, t: 2, size: 20 });
        coin();
      } else if (e.e === 'whole') {
        note('Tobi worked all night. Eight beds, and the raft is yours.');
        hand = null;
        tray();
      } else if (e.e === 'dawn') {
        if (e.fresh?.length) (note('New today: ' + e.fresh.join(', ') + '.'), tray());
        flash = 1;
        words.push({ s: `Morning ${W.day}`, x: cam.x + cam.w / 2, y: 60, t: 1.6, size: 24 });
        const F = W.solve();
        let i = 0;
        for (const t of W.things)
          if (K[t.k].bed && t.wet && F.fed.size) {
            const after = 0.2 + i++ * 0.06;
            for (let d = 0; d < 3; d++) drops.push({ x: (t.c + 0.5) * CW + d * 5 - 5, y: GUT[t.s] + 8, vy: 0, t: 0.45, wait: after });
            tone(pitch(8 + (t.c % 5)), 0.2, 0.025, 'sine', after);
          }
      }
    }
  }
  function fly(dt) {
    for (const f of flights) {
      if (f.wait > 0) {
        f.wait -= dt;
        continue;
      }
      const to = f.pts[f.i + 1];
      if (!to) {
        f.done = true;
        if (f.sold) (words.push({ s: '+' + f.sold, x: f.x, y: f.y - 20, t: 1 }), coin());
        else tok(Math.floor(f.x / CW));
        continue;
      }
      const [tx, ty] = to.at,
        dx = tx - f.x,
        dy = ty - f.y,
        d = Math.hypot(dx, dy);
      f.v = dy > 6 ? Math.min(420, f.v + 700 * dt) : 190;
      const step = Math.max(f.v, 150) * dt;
      if (d <= step) {
        ((f.x = tx), (f.y = ty), f.i++);
        if (to.k && to.k !== f.k) {
          f.k = to.k;
          tone(pitch(12), 0.2, 0.05);
          for (let i = 0; i < 5; i++) drops.push({ x: tx, y: ty, vx: Math.random() * 80 - 40, vy: -60 - Math.random() * 40, t: 0.4, col: '#ffe9a8' });
        }
      } else ((f.x += (dx / d) * step), (f.y += (dy / d) * step));
    }
    flights = flights.filter(f => !f.done);
  }
  const flying = id => flights.filter(f => f.into === id).length;

  /* ---------- the picture ---------- */
  const cam = { x: 12 * CW, z: 1, w: 600, h: 300, top: 0, k: 1 };
  const clampCam = () => (cam.x = Math.max(-30, Math.min(WORLD + 260 - cam.w, cam.x)));
  function size() {
    const b = $('sea').getBoundingClientRect(),
      k = Math.min(2.5, devicePixelRatio || 1);
    canvas.width = Math.round(b.width * k);
    canvas.height = Math.round(b.height * k);
    cam.k = k;
    cam.z = whole ? Math.min(b.width / (WORLD + 60), b.height / 320) : Math.min(1.9, b.height / 318);
    cam.w = b.width / cam.z;
    cam.h = b.height / cam.z;
    cam.top = Y.end - cam.h;
    if (cam.h > 340) cam.top = -((cam.h - Y.end) * 0.55);
    if (whole) cam.x = -30 - Math.max(0, cam.w - WORLD - 60) / 2;
    else clampCam();
  }
  let gone = 0;
  function hills(y, h, color, f, seed) {
    c.fillStyle = color;
    c.beginPath();
    c.moveTo(cam.x, Y.water + 4);
    for (let x = cam.x; x <= cam.x + cam.w + 16; x += 16) {
      const q = x * (1 - f) + gone * f * 3 + cam.x * f * 0.3;
      c.lineTo(x, y - Math.sin(q / 170 + seed) * h - Math.sin(q / 67 + seed * 2) * h * 0.35);
    }
    c.lineTo(cam.x + cam.w + 16, Y.water + 4);
    c.fill();
  }
  function world() {
    const l = cam.x,
      w = cam.w,
      sky = c.createLinearGradient(0, cam.top, 0, Y.water);
    sky.addColorStop(0, W.night ? '#10213f' : '#2e9fe6');
    sky.addColorStop(1, W.night ? '#3a4f77' : '#a9e3f2');
    c.fillStyle = sky;
    c.fillRect(l, cam.top, w, cam.h);
    [
      ['cl2', 0, 0],
      ['cl5', 420, 26],
      ['cl1', 760, -14],
    ].forEach(([n, x, y]) => {
      const p = pictures[n];
      if (!ok(p) || W.night) return;
      const q = ((((x - gone * 0.3 - now * 3) % (w + 300)) + w + 300) % (w + 300)) - 220;
      c.drawImage(p, l + q, 8 + y, 180, (180 * p.naturalHeight) / p.naturalWidth);
    });
    hills(130, 26, W.night ? '#2a4a63' : '#8fd0cf', 0.6, 1);
    hills(172, 20, W.night ? '#203f55' : '#63b7b9', 0.35, 4);
    const sea = c.createLinearGradient(0, Y.water, 0, Y.end);
    sea.addColorStop(0, W.night ? '#1c586c' : '#2f9db0');
    sea.addColorStop(1, '#0f4254');
    c.fillStyle = sea;
    c.fillRect(l, Y.water - 6, w, cam.top + cam.h - Y.water + 6);
    for (let i = 0; i < 4; i++) {
      const x = l + w - ((now * (14 + i * 5) + i * 300 + gone * 5) % (w + 80));
      c.globalAlpha = 0.3;
      icon('clam', x, Y.end - 12, 10);
      c.globalAlpha = 1;
    }
  }
  function raft(F) {
    /* faint columns while building */
    if (hand || grab?.far) {
      for (let q = 0; q < FLOW.COLS; q++) {
        c.fillStyle = q % 2 ? '#ffffff12' : '#ffffff24';
        c.fillRect(q * CW, Y.lane0, CW, Y.deck - Y.lane0);
        if (W.boards(q)) c.fillRect(q * CW, Y.lane1, CW, Y.boards - Y.lane1);
      }
    }
    /* the planks and the floats */
    wood(-10, Y.deck, WORLD + 14, 14, '#b97c41');
    for (let q = 0; q <= FLOW.COLS; q += 1) line(q * CW, Y.deck + 4, q * CW, Y.deck + 13, '#7d4a2266', 1.5);
    for (let q = 0; q < FLOW.COLS; q += 5) {
      box(q * CW + 6, Y.water - 8, 40, 22, '#94602f', 9, 2.2);
      c.fillStyle = '#4d5a64';
      c.fillRect(q * CW + 7, Y.water - 2, 38, 3);
    }
    /* the boat at the end */
    const x = WORLD + 4;
    if (ok(pictures.boat)) c.drawImage(pictures.boat, x - 6, Y.deck - 250, 328, 250);
    c.beginPath();
    c.moveTo(x, Y.deck);
    c.lineTo(x + 340, Y.deck);
    c.lineTo(x + 340, Y.end - 14);
    c.lineTo(x + 40, Y.end - 14);
    c.quadraticCurveTo(x + 8, Y.end - 30, x, Y.deck);
    c.fillStyle = '#e8c993';
    c.fill();
    c.strokeStyle = INK;
    c.lineWidth = 3;
    c.stroke();
    c.fillStyle = '#b5402f';
    c.fillRect(x + 26, Y.end - 30, 314, 14);
    for (const q of [80, 170, 260]) disc(x + q, Y.deck + 30, 16, '#2b90a6', 4);
  }
  /* where water and harvest will go; `extra` is the piece under the finger */
  function shadows(extra) {
    if (extra) W.things.push(extra);
    const F = W.solve();
    c.setLineDash([7, 6]);
    c.lineDashOffset = -now * 24;
    const poly = (pts, col) => {
      c.beginPath();
      pts.forEach((p, i) => (i ? c.lineTo(...p) : c.moveTo(...p)));
      c.strokeStyle = '#17414dcc';
      c.lineWidth = 5.5;
      c.stroke();
      c.strokeStyle = col;
      c.lineWidth = 3;
      c.stroke();
    };
    /* water: along the fed gutters, and down into the beds */
    for (const t of W.things) {
      if (!K[t.k].bed) continue;
      const fed = F.fed.get(t.s + ',' + t.c),
        fell = t.s === 0 && F.drip.has('0,' + t.c);
      if (fed?.by !== 'water' && !fell) continue;
      const x = (t.c + 0.5) * CW - 8;
      poly([[x, GUT[fell ? 1 : t.s]], [x, BASE[t.s] - 16]], '#8be4ff');
    }
    for (const [key, v] of F.fed) {
      if (v.by !== 'water') continue;
      const [s, q] = key.split(',').map(Number);
      poly([[q * CW + (v.dir > 0 ? 0 : CW), GUT[s] - 5], [q * CW + (v.dir > 0 ? CW : 0), GUT[s] - 5]], '#8be4ff');
    }
    /* harvest: from each upper bed, and from each chain, to the end of the line */
    const way = (from, path) => poly([from, ...path.map(p => spot(p))], '#ffb347');
    if (W.level >= 2 || extra) {
      const chains = W.things.filter(t => t.k === 'chain');
      for (const t of W.things)
        if (W.drops(t, F)) {
          const r = W.roll(t.k, FLOW.VALUE[t.k], t.c, F, true);
          way(spot({ c: t.c, row: 'f1' }), r.path);
          arrow(r.to);
        }
      for (const ch of chains) {
        const kinds = new Set(W.below(ch).map(r => r.k)),
          out = W.chainOut(ch.c),
          x = (ch.c + 0.5) * CW;
        for (const k of kinds) {
          if (!out) (poly([[x, Y.under + 46], [x, BASE[0] - 8]], '#ffb347'), arrow(ch.c));
          else {
            const r = W.roll(k, FLOW.VALUE[k], out.c, F, true);
            poly([[x, Y.under + 46], [x, GUT[0] - 7], ...r.path.map(p => spot(p))], '#ffb347');
            arrow(r.to);
          }
        }
      }
    }
    c.setLineDash([]);
    if (extra) W.things.pop();
  }
  function arrow(q) {
    const x = (q + 0.5) * CW,
      y = BASE[0] - 4 + Math.sin(now * 5) * 2;
    c.beginPath();
    c.moveTo(x - 7, y - 9);
    c.lineTo(x + 7, y - 9);
    c.lineTo(x, y);
    c.closePath();
    c.fillStyle = '#ffb347';
    c.fill();
  }
  const ghostOf = (k, col, s) => ({ id: -1, k, c: col, s, age: K[k].nights || 0, wet: true, has: {}, n: 0, inside: [] });
  function drawThing(t, F, power, ready) {
    const x = t.c * CW,
      y = BASE[t.s];
    if (K[t.k].bed) {
      const near = d => {
        const o = W.at('floor', t.c + d, t.s);
        return o && K[o.k].bed;
      };
      bed(t, x, y, near(-1), near(1));
    } else if (t.k === 'boards') drawBoards(t);
    else if (t.k === 'tank') barrel(t, x, y, ready);
    else if (t.k === 'gutter') gutterTrough(x, GUT[t.s], F.fed.get(t.s + ',' + t.c), t.s);
    else if (t.k === 'crate') crateBox(x, y, Math.max(0, t.n - flying(t.id)), t.last);
    else if (t.k === 'soup' || t.k === 'chowder') pot(t, x, y, Math.max(0, t.n - flying(t.id)));
    else if (t.k === 'post') postBox(t, x, y);
    else if (t.k === 'tree') tree(t, x, y);
    else if (t.k === 'coop') coopBox(t, x, y);
    else if (['churn', 'jar', 'soap', 'loom'].includes(t.k)) machineBox(t, x, y);
    else if (t.k === 'stall') stallBox(t, x, y);
    else if (t.k === 'hut') hutBox(t, x, y);
    else if (t.k === 'kelp' || t.k === 'clam') rope(t, x, Y.under);
    else if (t.k === 'chain') chain(t, x, Y.under, power);
    else {
      gutterTrough(x, GUT[0], F.fed.get('0,' + t.c), 0);
      machine(t, x, GUT[0]);
    }
  }
  const ORDER = ['boards', 'hut', 'coop', 'tree', 'post', 'stall', 'churn', 'jar', 'soap', 'loom', 'bed', 'tank', 'crate', 'soup', 'chowder', 'gutter', 'mill', 'presser', 'kelp', 'clam', 'chain'];
  const rank = t => ORDER.indexOf(K[t.k].bed ? 'bed' : t.k);
  function paint(dt) {
    const s = cam.z * cam.k;
    c.setTransform(s, 0, 0, s, -cam.x * s, -cam.top * s);
    const F = W.solve(),
      power = W.power(),
      ready = W.waiting();
    world();
    raft(F);
    drive(power);
    wheel(power);
    const moving = grab?.far && grab.t ? grab.t : null;
    for (const t of [...W.things].sort((a, b) => rank(a) - rank(b))) {
      c.globalAlpha = t === moving ? 0.25 : 1;
      drawThing(t, F, power, ready);
    }
    c.globalAlpha = 1;
    for (const [col, p] of Object.entries(W.piles)) {
      const x = (+col + 0.5) * CW;
      for (let i = 0; i < Math.min(4, p.n); i++) icon(p.k, x + ((i * 13) % 26) - 13, BASE[0] - 8 - (i > 2 ? 9 : 0), 19);
      badge(p.n, x + 15, BASE[0] - 24);
    }
    wreck();
    /* what the animals left, and the egg she hid */
    W.finds.forEach((f, i) => {
      const x = (f.c + 0.5) * CW + ((i % 3) - 1) * 8;
      disc(x, BASE[0] - 10, 13, '#fff6d8aa');
      icon(f.k, x, BASE[0] - 10, 22);
    });
    if (W.egg !== null) {
      const x = (W.egg + 0.5) * CW + 14;
      icon('egg', x, BASE[0] - 8, 15, 0.4);
      if (W.animals[1] || Math.sin(now * 2.4) > 0.9) disc(x + 5, BASE[0] - 16, 2.5, '#fff6b8');
    }
    /* the skin of the water, over everything that hangs below */
    c.fillStyle = '#2f9db024';
    c.fillRect(cam.x, Y.water + 2, Math.max(0, WORLD - cam.x), cam.top + cam.h - Y.water);
    c.strokeStyle = '#d9f6ff';
    c.lineWidth = 2;
    c.beginPath();
    for (let x = cam.x; x < Math.min(cam.x + cam.w, WORLD + 6); x += 6) {
      const y = Y.water + (calm ? 0 : Math.sin((x + gone * 4) / 21 + now * 2) * 1.8);
      x === cam.x ? c.moveTo(x, y) : c.lineTo(x, y);
    }
    c.stroke();
    if (W.night) {
      c.fillStyle = '#0c1a3a55';
      c.fillRect(cam.x, cam.top, cam.w, cam.h);
      const lit = Math.floor((now - W.nightAt) * 5);
      let i = 0;
      for (const t of W.things.filter(t => t.k === 'boards').sort((a, b) => a.c - b.c)) if (i++ < lit) lantern((t.c + 2) * CW, Y.boards + 8);
      for (const t of W.things.filter(t => t.k === 'tank')) if (i++ < lit) lantern((t.c + 1) * CW, BASE[t.s] - 98);
      if (i++ < lit) lantern(WORLD - 6, Y.lane0);
    }
    /* what is in the hand */
    if (hand && hand !== 'away' && hover && !grab?.t) {
      const t = ghostOf(hand, hover.c, hover.s),
        no = W.why(hand, t.c, t.s);
      shadows(no ? null : t);
      if (!no) ((c.globalAlpha = 0.55), drawThing(t, W.solve(), power, 0), (c.globalAlpha = 1));
    } else if (moving) {
      const q = grab.over,
        no = q.c === moving.c && q.s === moving.s ? '' : W.why(moving.k, q.c, q.s, moving);
      const old = [moving.c, moving.s];
      if (!no) [moving.c, moving.s] = [q.c, q.s];
      shadows(null);
      [moving.c, moving.s] = old;
      const m = { ...moving, c: q.c, s: q.s },
        k = K[moving.k];
      const y = k.layer === 'under' ? Y.under : k.layer === 'boards' ? Y.boards : BASE[m.s] - 56;
      c.fillStyle = no && !(k.bed && K[W.at('floor', q.c, q.s)?.k]?.bed) ? '#e2502f55' : '#fff5';
      c.fillRect(q.c * CW, y, CW * (k.w || 1), 56);
      c.save();
      c.translate(0, -14); // above the finger
      drawThing(m, W.solve(), power, 0);
      c.restore();
    } else if (hand && hand !== 'away') shadows(null);
    for (const f of flights) if (f.wait <= 0) icon(f.k, f.x, f.y, 22, calm ? 0 : f.x / 14);
    for (const d of drops) {
      if (d.wait > 0) continue;
      disc(d.x, d.y, 2.2, d.col || '#c9f0ff');
    }
    for (const w of words) words_(w.s, w.x, w.y, w.size || 14, '#ffe28a');
    if (flash > 0) {
      c.fillStyle = `rgba(255,214,140,${flash * 0.3})`;
      c.fillRect(cam.x, cam.top, cam.w, cam.h);
    }
  }

  /* ---------- notes, tips, and panels ---------- */
  let noted = 0;
  function note(s) {
    $('note').textContent = s;
    $('note').style.opacity = 1;
    noted = now + 3.4;
  }
  const beds = () => W.things.filter(t => K[t.k].bed);
  const TIPS = [
    ['Grandpa’s old raft. Tap what lies on it. What shimmers comes off at once; the rest takes three pulls.', () => W.raft !== 'wreck' || !W.lumps().length],
    ['Bare boards. Press “Tobi: make her whole”, then sleep.', () => W.raft === 'whole'],
    ['Your first garden. Tap a bed with a drop to water it, and tap the sun to sleep.', () => W.stats.watered >= 4],
    ['Tap a ripe crop to sell it. “Radish” below adds a bed; drag a bed to move it.', () => W.stats.picked >= 3],
    ['From day 8: tap the dashed ring under the raft to build the water wheel.', () => W.level >= 1],
    ['Set a barrel, then draw gutters over your beds. Water does the rest.', () => W.level >= 1 && W.count('tank') && beds().some(t => W.solve().fed.has(t.s + ',' + t.c))],
    ['From day 10: a Puffhen coop (under Farm). Pet her every day.', () => W.house >= 1 && W.hearts >= 1],
    ['The morning after petting, she hides an egg. Find it, and add a churn for custard.', () => W.stats.eggs >= 1],
    ['From day 11: ropes under the raft, and the wheel to level 2 for the lever and the chain.', () => W.level >= 2],
    ['Upstairs: beds up there, a gutter below them, a crate at its end. Then pull the lever.', () => W.stats.fell >= 1],
    ['It is yours now: jam, goat, stall, hut, and later the Great Wheel. The menu jumps to any day.', () => false],
  ];
  function tips() {
    while (tipAt < TIPS.length - 1 && TIPS[tipAt][1]()) (tipAt++, tone(pitch(10), 0.3, 0.05), tone(pitch(12), 0.4, 0.05, 'sine', 0.1));
    $('tip').textContent = TIPS[tipAt][0];
  }
  const fmt = n => Math.floor(n).toLocaleString('en-US');
  function hud() {
    $('coins').textContent = W.free ? '🪙 ∞' : '🪙 ' + fmt(W.coins);
    $('day').textContent = `☀ Day ${W.day} ` + '●'.repeat(1 + Math.floor((clock / DAY) * 4)).padEnd(4, '○') + '  Sleep';
    const tobi = W.raft === 'wreck' && !W.lumps().length;
    $('lever').textContent = tobi ? 'Tobi: make her whole' : 'Pull the lever';
    $('lever').style.display = tobi || (W.waiting() && !W.hooked()) ? 'block' : 'none';
  }
  let open = null; // which panel
  function panel(name) {
    open = name;
    const el = $('card');
    $('panel').classList.toggle('open', !!name);
    if (!name) return;
    const btn = (id, text, extra = '') => `<button data-do="${id}" ${extra}>${text}</button>`;
    if (name === 'coins')
      el.innerHTML = `<h2>Your coins</h2><p>Set whatever you like.</p>
        <div class="row"><input id="amount" type="number" inputmode="numeric" min="0" max="99999999" value="${Math.floor(W.coins)}" aria-label="Coins" />${btn('set', 'Set')}</div>
        <div class="row">${[0, 1000, 10000, 100000].map(n => btn('coins:' + n, fmt(n))).join('')}</div>
        <div class="row">${btn('free', 'Never runs out', `aria-pressed="${W.free}"`)}${btn('close', 'Back')}</div>`;
    else if (name === 'wheel') {
      const next = FLOW.WHEEL[W.level + 1],
        part = FLOW.PARTS.find(p => !W.parts[p.k]);
      let h = `<h2>Water wheel${W.level ? ', level ' + W.level : ''}</h2>`;
      const later = d => (W.opened(d) ? '' : ` <small>The game offers it on day ${d}.</small>`);
      if (W.level) h += `<p>${FLOW.WHEEL[W.level].gives}</p>`;
      if (next) h += `<p><b>Level ${W.level + 1}:</b> ${next.gives}${later(next.day)}</p><div class="row">${btn('up', `${W.level ? 'Upgrade' : 'Build'} for ${fmt(next.price)}`)}</div>`;
      else if (part) h += `<p><b>Great Wheel, ${part.n}:</b> ${part.gives}${later(part.day)}</p><div class="row">${btn('part', `Buy for ${fmt(part.price)}`)}</div>`;
      else h += `<p>The Great Wheel is complete.</p>`;
      const sw = [];
      if (W.parts.shaft) sw.push(btn('hook', 'Lever hook: falls by itself', `aria-pressed="${W.hook}"`));
      if (W.level >= 5) {
        for (const [k, n] of [
          ['pump', 'Water'],
          ['chain', 'Chain'],
          ['mill', 'Millstone'],
        ])
          sw.push(btn('run:' + k, n + (W.off[k] ? ' resting' : ' running'), `aria-pressed="${!W.off[k]}"`));
        sw.push(btn('night', W.night ? 'Wake up' : 'Light the lamps', `aria-pressed="${!!W.night}"`));
      }
      el.innerHTML = h + `<div class="row">${sw.join('')}${btn('close', 'Back')}</div>`;
    } else if (name === 'house') {
      const next = FLOW.HOUSE[W.house + 1],
        who = FLOW.HOUSE.slice(1, W.house + 1).map(l => l.who).join(', ');
      el.innerHTML = `<h2>Animal house, level ${W.house}</h2><p>Living here: ${who}. Pet each one every day; the next morning they leave you something.</p>
        ${next ? `<p><b>Level ${W.house + 1}:</b> ${next.who}${W.opened(next.day) ? '' : ` <small>The game offers it on day ${next.day}.</small>`}</p><div class="row">${btn('house', `Add for ${fmt(next.price)}`)}${btn('close', 'Back')}</div>` : `<div class="row">${btn('close', 'Back')}</div>`}`;
    } else if (name === 'hut')
      el.innerHTML = `<h2>A hut of your own</h2><p>What is it for? Give it a name.</p>
        <div class="row"><input id="hutname" maxlength="18" value="${W.hutName.replace(/[<>&"]/g, '')}" aria-label="Name of the hut" />${btn('name', 'Set')}${btn('close', 'Back')}</div>`;
    else if (name === 'menu')
      el.innerHTML = `<h2>The works</h2>
        <div class="row">${btn('small', 'Show me a working raft')}${btn('big', 'Show me the biggest one')}</div>
        <small>Your coins stay. Undo brings your own raft back.</small>
        <div class="row">Jump ahead to day ${[8, 10, 13, 24, 43, 91, 110].map(d => btn('jump:' + d, d, W.day >= d ? 'disabled' : '')).join('')}</div>
        <div class="row">${btn('open', 'Open everything, whatever the day', `aria-pressed="${W.open}"`)}</div>
        <div class="row">${btn('mute', 'Sound: ' + (muted ? 'off' : 'on'))}${btn('hold', W.hold ? 'Days: stopped' : 'Days: running', `aria-pressed="${!!W.hold}"`)}</div>
        <div class="row">${btn('reset', 'Start over')}${btn('close', 'Back')}</div>
        <small>Start over empties the raft and forgets everything here.</small>`;
  }
  function act(id, b) {
    const [what, arg] = id.split(':');
    if (what === 'close') return panel(null);
    if (what === 'set') {
      const n = Math.max(0, Math.min(99999999, Math.floor(+$('amount').value || 0)));
      W.coins = n;
      W.free = false;
      note(`You have ${fmt(n)} coins.`);
    } else if (what === 'coins') ((W.coins = +arg), (W.free = false));
    else if (what === 'free') W.free = !W.free;
    else if (what === 'up') {
      const price = W.free ? 0 : FLOW.WHEEL[W.level + 1].price,
        r = W.upgrade();
      if (r.no) return note(r.no);
      past.push([() => (W.level--, (W.coins += price), W.water())]);
      [0, 4, 7, 12].forEach((n, i) => tone(392 * 2 ** (n / 12), 0.6, 0.07, 'triangle', i * 0.11));
    } else if (what === 'part') {
      const paid = W.free ? 0 : FLOW.PARTS.find(p => !W.parts[p.k])?.price,
        r = W.buyPart();
      if (r.no) return note(r.no);
      past.push([
        () => {
          delete W.parts[r.part.k];
          if (r.part.k === 'shaft') W.hook = false;
          W.coins += paid;
        },
      ]);
      [0, 4, 7, 12, 16].forEach((n, i) => tone(330 * 2 ** (n / 12), 0.8, 0.07, 'triangle', i * 0.12));
    } else if (what === 'house') {
      const paid = W.free ? 0 : FLOW.HOUSE[W.house + 1]?.price,
        r = W.upgradeHouse();
      if (r.no) return note(r.no);
      past.push([() => (W.house--, delete W.animals[W.house + 1], (W.coins += paid))]);
      note(`${r.who} moved in.`);
      [0, 4, 7].forEach((n, i) => tone(392 * 2 ** (n / 12), 0.6, 0.07, 'triangle', i * 0.11));
    } else if (what === 'name') {
      W.hutName = $('hutname').value.replace(/[<>&"]/g, '').trim().slice(0, 18) || 'The hut';
      panel(null);
    } else if (what === 'open') W.open = !W.open;
    else if (what === 'jump') {
      if (W.raft !== 'whole') W.makeWhole();
      W.day = +arg - 1;
      clock = 0;
      tipAt = Math.max(tipAt, 2);
      panel(null);
      night();
    } else if (what === 'hook') W.hook = !W.hook;
    else if (what === 'run') ((W.off[arg] = !W.off[arg]), W.water());
    else if (what === 'night') ((W.night = !W.night), (W.nightAt = now), panel(null));
    else if (what === 'mute') muted = !muted;
    else if (what === 'hold') W.hold = !W.hold;
    else if (what === 'small' || what === 'big') {
      const before = W.save(); // a ready raft comes with the whole boards and every crop
      past.push([() => W.load({ ...before, coins: W.coins, free: W.free })]);
      FLOW.example(W, what === 'big');
      flights = [];
      hand = null;
      cam.x = (what === 'big' ? 0 : 8) * CW;
      clampCam();
      panel(null);
      note(what === 'big' ? 'The hook is on: watch them fall one by one. Undo brings your raft back.' : 'Everything is ripe. Pull the lever. Undo brings your raft back.');
    } else if (what === 'reset') {
      if (b.dataset.sure) return reset();
      b.dataset.sure = 1;
      b.textContent = 'Tap again: erase everything';
      return;
    }
    if (open) panel(open);
    tray();
    hud();
    keep();
  }
  $('card').addEventListener('click', e => {
    const b = e.target.closest('button');
    if (b) act(b.dataset.do, b);
  });
  $('panel').addEventListener('click', e => e.target === $('panel') && panel(null));

  /* ---------- fingers ---------- */
  let grab = null,
    hover = null,
    pans = new Map(); // fingers on the picture
  const at = e => {
    const b = canvas.getBoundingClientRect();
    return { x: (e.clientX - b.left) / cam.z + cam.x, y: (e.clientY - b.top) / cam.z + cam.top };
  };
  /* the place a finger means, for a piece of this kind: forgiving, so that a whole floor counts */
  function place(p, k) {
    const col = Math.floor(p.x / CW),
      w = K[k]?.w || 1,
      c0 = Math.max(0, Math.min(FLOW.COLS - w, col - Math.floor((w - 1) / 2)));
    const l = K[k]?.layer;
    return { c: col >= 0 && col < FLOW.COLS ? c0 : col, s: l === 'under' || K[k]?.low ? 0 : p.y < Y.boards + 4 || l === 'boards' ? 1 : 0 };
  }
  /* what stands under the finger */
  function under(p) {
    const col = Math.floor(p.x / CW),
      find = (layer, s) => (col >= 0 && col < FLOW.COLS ? W.at(layer, col, s) : null);
    if (p.y >= Y.under) return find('under');
    const s = p.y < Y.boards ? 1 : 0;
    if (p.y >= Y.boards - 2 && p.y < Y.lane0 + 2) return find('boards') || find('lane', 0) || find('floor', 1);
    const lane = p.y < (s ? Y.floor1 : Y.floor0);
    const hit = lane ? find('lane', s) || find('floor', s) : find('floor', s) || find('lane', s);
    if (hit) return hit;
    /* a tree reaches up high */
    const t = find('floor', 0);
    return ['tree', 'coop', 'hut', 'stall'].includes(t?.k) ? t : null;
  }
  const onWheel = p => {
    const [x, y] = wheelMid();
    return Math.hypot(p.x - x, p.y - y) < 52;
  };
  function lay(k, q) {
    const r = W.place(k, q.c, q.s);
    if (r.no) return r.no;
    grab.done.push(() => W.remove(r.t));
    tone(300 + Math.random() * 60, 0.09, 0.1, 'triangle');
    for (let i = 0; i < 4; i++) drops.push({ x: (r.t.c + 0.5) * CW, y: K[k].layer === 'under' ? Y.water : BASE[r.t.s], vx: Math.random() * 60 - 30, vy: -40, t: 0.3, col: '#f2dcae' });
  }
  function erase(p) {
    const t = under(p);
    if (!t) return;
    const r = W.remove(t);
    if (r.no) return note(r.no);
    grab.done.push(() => W.restore(t));
    tone(180, 0.12, 0.08, 'triangle');
  }
  canvas.addEventListener('pointerdown', e => {
    ear ??= new (window.AudioContext || window.webkitAudioContext)();
    ear.resume?.();
    pans.set(e.pointerId, e.clientX);
    canvas.setPointerCapture(e.pointerId);
    if (pans.size > 1) {
      if (grab) ((grab.two = true), (grab.t = null));
      return;
    }
    const p = at(e),
      pile = p.y > Y.floor0 && p.y < Y.under && W.piles[Math.floor(p.x / CW)];
    grab = { id: e.pointerId, p, over: null, sx: e.clientX, sy: e.clientY, last: e.clientX, far: false, done: [], t: null };
    if (W.raft !== 'whole' && !onWheel(p)) {
      grab.wreck = Math.floor(p.x / CW);
      return;
    }
    if (hand === 'away') return erase(p);
    const low = p.y > Y.lane0 && p.y < Y.under;
    if (!hand && low) {
      /* the egg, what an animal left, and the animals themselves come before what stands there */
      const h = W.coop();
      if (W.egg !== null && Math.abs(p.x - (W.egg + 0.5) * CW - 14) < 22) return (grab.egg = true);
      const i = W.finds.findIndex((f, i) => Math.abs(p.x - (f.c + 0.5) * CW - ((i % 3) - 1) * 8) < 20);
      if (i >= 0) return (grab.find = i);
      for (let l = 1; h && l <= Math.min(4, W.house); l++) if (p.y > BASE[0] - 34 && Math.abs(p.x - animalX(h, l)) < 26) return (grab.pet = l);
    }
    if (hand) {
      const q = place(p, hand),
        mine = W.at(K[hand].layer, q.c, q.s);
      if (mine) grab.t = under(p) || mine;
      else if (onWheel(p)) grab.wheel = true;
      else {
        const no = lay(hand, q);
        if (no) note(no);
        else grab.drew = q;
      }
    } else if (onWheel(p)) grab.wheel = true;
    else if (pile) grab.pile = Math.floor(p.x / CW);
    else grab.t = under(p);
    if (grab.t) grab.over = { c: grab.t.c, s: grab.t.s };
  });
  canvas.addEventListener('pointermove', e => {
    const p = at(e);
    if (e.pointerType === 'mouse' && hand && hand !== 'away') hover = place(p, hand);
    if (!pans.has(e.pointerId)) return;
    const dx = e.clientX - pans.get(e.pointerId);
    pans.set(e.pointerId, e.clientX);
    if (pans.size > 1) {
      cam.x -= dx / pans.size / cam.z;
      return clampCam();
    }
    if (grab?.id !== e.pointerId || grab.two) return;
    if (Math.hypot(e.clientX - grab.sx, e.clientY - grab.sy) > 10) grab.far = true;
    grab.screen = e.clientX;
    if (hand === 'away') return erase(p);
    if (grab.drew) {
      /* draw a row, with no gaps when the finger is fast */
      const q = place(p, hand),
        from = grab.drew;
      if (q.s !== from.s && K[hand].layer !== 'under') return;
      const step = K[hand].w || 1,
        d = Math.sign(q.c - from.c);
      for (let col = from.c + d * step; d && (q.c - col) * d >= 0; col += d * step) {
        if (!W.why(hand, col, from.s)) lay(hand, { c: col, s: from.s });
        grab.drew = { c: col, s: from.s };
      }
    } else if (grab.t && grab.far) grab.over = place(p, grab.t.k);
    else if (!grab.t && !hand && grab.far && !grab.wheel) {
      cam.x -= dx / cam.z;
      clampCam();
    }
  });
  const up = e => {
    pans.delete(e.pointerId);
    if (e.pointerType !== 'mouse') hover = null;
    if (grab?.id !== e.pointerId) return;
    const { t, far, over, done, p } = grab;
    if (e.type === 'pointerup' && !grab.two) {
      const sold = r => r && (r.sold ? (words.push({ s: '+' + r.sold, x: p.x, y: p.y - 20, t: 1 }), coin()) : (tok(Math.floor(p.x / CW)), words.push({ s: 'into the ' + K[r.into.k].n.toLowerCase(), x: p.x, y: p.y - 24, t: 1.1, size: 12 })));
      if (grab.wreck !== undefined && !far) {
        const r = W.clear(grab.wreck);
        if (r?.got) (words.push({ s: '+' + r.got, x: p.x, y: p.y - 24, t: 1 }), coin(), r.k === 'chest' && note('Under the moss, a chest. Sea glass, and a note in Grandpa’s hand.'));
        else if (r?.stuck) ((shaken = { c: grab.wreck, t: now + 0.4 }), tone(150, 0.12, 0.1, 'square'));
      } else if (grab.egg && !far) sold(W.findEgg());
      else if (grab.find !== undefined && !far) sold(W.collect(grab.find));
      else if (grab.pet && !far) {
        const r = W.pet(grab.pet);
        tone(pitch(9 + grab.pet), 0.25, 0.07);
        if (!r.again) words.push({ s: '♥', x: p.x, y: p.y - 30, t: 1, size: 20 });
        else note('Petted already today.');
      } else if (grab.wheel && !far) panel('wheel');
      else if (grab.pile !== undefined && !far) {
        const v = W.take(grab.pile);
        if (v) (words.push({ s: '+' + v, x: p.x, y: p.y - 20, t: 1 }), coin());
      } else if (t && !far) tap(t, p);
      else if (t && far && over) {
        const from = { c: t.c, s: t.s };
        const r = W.move(t, over.c, over.s);
        if (r.no) note(r.no);
        else if (!r.same) (done.push(() => W.move(t, from.c, from.s)), tone(320, 0.1, 0.1, 'triangle'));
      }
    }
    if (done.length) (past.push(done), past.length > 30 && past.shift(), W.water());
    grab = null;
    tray();
    hud();
    keep();
  };
  canvas.addEventListener('pointerup', up);
  canvas.addEventListener('pointercancel', up);
  canvas.addEventListener('pointerleave', e => e.pointerType === 'mouse' && (hover = null));
  function tap(t, p) {
    const pop = v => (words.push({ s: '+' + v, x: p.x, y: p.y - 20, t: 1 }), coin());
    if (K[t.k].bed || t.k === 'kelp' || t.k === 'clam') {
      const r = W.tend(t);
      if (r.got) pop(r.got);
      else if (r.wet) {
        tone(520, 0.1, 0.07, 'triangle');
        for (let i = 0; i < 7; i++) drops.push({ x: (t.c + 0.5) * CW + Math.random() * 24 - 12, y: BASE[t.s] - 46, vy: 0, t: 0.35 });
      } else note(K[t.k].bed ? 'Watered. It grows overnight.' : 'Still growing under there.');
    } else if (t.n !== undefined && (t.k === 'crate' || t.k === 'soup' || t.k === 'chowder')) {
      const v = W.sell(t);
      if (v) pop(v);
      else note(t.k === 'crate' ? 'Empty. What rolls off the end of a gutter lands here.' : `Waiting for ${K[t.k].of.filter(q => !t.has[q]).join(' and ')}.`);
    } else if (t.k === 'tank') {
      if (W.level < 2) note('The lever comes with the wheel at level 2.');
      else if (W.hooked()) note('The hook is on: ripe things fall one by one. Tap the wheel to take it off.');
      else pull();
    } else if (t.k === 'coop') panel('house');
    else if (['churn', 'jar', 'soap', 'loom'].includes(t.k)) {
      const r = W.gather(t);
      if (r.sold) pop(r.sold);
      else if (r.posted) (tok(t.c), note('Into the post crates.'));
      else note(t.inside.length ? 'Ready in the morning.' : { churn: 'Eggs and milk go in, by themselves.', jar: 'Let a gutter end here: radish, potato, or fig become jam overnight.', soap: 'Slime from the snail goes in.', loom: 'Wool from the rabbit goes in.' }[t.k]);
    } else if (t.k === 'post') note(t.inside.length ? `${t.inside.length} inside. Full crates of four leave in the morning; a lit sign pays more.` : 'End a gutter here. Four make a crate; the post boat takes it in the morning.');
    else if (t.k === 'stall') note(t.inside.length ? 'Somebody will come by and buy.' : 'Let a gutter end here. People pass and buy, a little dearer.');
    else if (t.k === 'hut') {
      const v = W.sell(t);
      if (v) pop(v);
      else panel('hut');
    } else if (t.k === 'gutter') note(W.solve().fed.has(t.s + ',' + t.c) ? 'Water runs away from the barrel.' : 'The water does not reach this one.');
    else if (t.k === 'chain') note('It lifts when the lever is pulled.');
    else if (t.k === 'tree') note('Figs fall all day, into the gutter below.');
  }
  function pull() {
    for (const t of W.things) if (t.k === 'tank') t.pulled = now + 0.35;
    tone(150, 0.1, 0.16, 'square');
    if (!W.lever()) note('Nothing is ready to fall yet.');
  }
  $('lever').onclick = () => {
    if (W.raft === 'wreck') {
      W.raft = 'tobi';
      note('Tobi will work tonight. Tap the sun to sleep.');
    } else pull();
    hud();
    keep();
  };

  $('undo').onclick = () => {
    const steps = past.pop();
    if (!steps) return note('Nothing to undo.');
    for (const f of steps.reverse()) f();
    flights = [];
    tray();
    hud();
    keep();
    note('Undone.');
  };
  $('done').onclick = () => ((hand = null), (hover = null), tray());
  $('sail').onclick = () => {
    W.sail = !W.sail;
    $('sail').setAttribute('aria-pressed', W.sail);
    $('sail').textContent = W.sail ? 'Anchor' : 'Sail';
    note(W.sail ? 'Under way: the wheel turns twice as fast.' : 'At anchor.');
    keep();
  };
  $('whole').onclick = () => {
    whole = !whole;
    $('whole').setAttribute('aria-pressed', whole);
    const mid = cam.x + cam.w / 2;
    size();
    if (!whole) ((cam.x = mid - cam.w / 2), clampCam());
  };
  let panning = 0;
  for (const [id, d] of [
    ['left', -1],
    ['right', 1],
  ]) {
    $(id).addEventListener('pointerdown', () => (panning = d));
    for (const ev of ['pointerup', 'pointercancel', 'pointerleave']) $(id).addEventListener(ev, () => (panning = 0));
  }
  addEventListener('keydown', e => {
    if (e.target.tagName === 'INPUT') return e.key === 'Enter' && act('set');
    if (e.key === 'ArrowLeft') cam.x -= CW * 2;
    if (e.key === 'ArrowRight') cam.x += CW * 2;
    if (e.key === 'Escape') ((hand = null), panel(null), tray());
    clampCam();
  });
  $('coins').onclick = () => panel('coins');
  $('menu').onclick = () => panel('menu');
  $('day').onclick = () => night();
  $('tip').onclick = () => ((tipAt = (tipAt + 1) % TIPS.length), ($('tip').textContent = TIPS[tipAt][0]));

  /* ---------- time ---------- */
  function night() {
    clock = 0;
    W.dawn();
    hear();
    tone(pitch(3), 0.5, 0.05);
    hud();
    keep();
  }

  /* ---------- keeping ---------- */
  const NAME = 'lantern-works-3';
  const state = () => ({ w: W.save(), tipAt, clock, muted, x: cam.x });
  let erased = false;
  const keep = () => {
    if (erased) return;
    try {
      localStorage.setItem(NAME, JSON.stringify(state()));
    } catch {}
  };
  function reset() {
    W.load(FLOW.make().save());
    W.night = W.hold = false;
    past.length = 0;
    flights = [];
    words = [];
    drops = [];
    hand = null;
    tipAt = 0;
    clock = 0;
    cam.x = 12 * CW;
    if (whole) $('whole').click();
    clampCam();
    $('sail').setAttribute('aria-pressed', false);
    $('sail').textContent = 'Sail';
    panel(null);
    tray();
    hud();
    tips();
    keep();
    note('A fresh, empty raft.');
  }
  function wake(s) {
    try {
      s ??= JSON.parse(localStorage.getItem(NAME));
    } catch {}
    if (s?.w) {
      W.load(s.w);
      tipAt = s.tipAt || 0;
      clock = s.clock || 0;
      muted = !!s.muted;
      cam.x = s.x ?? cam.x;
      $('sail').setAttribute('aria-pressed', W.sail);
      $('sail').textContent = W.sail ? 'Anchor' : 'Sail';
    }
    size();
    tray();
    hud();
    tips();
    if (innerWidth < innerHeight) note('Turn the phone on its side: there is much more room.');
  }

  /* ---------- the loop ---------- */
  let was = 0,
    hooked = 0,
    buyer = 0,
    fig = 0,
    second = 0;
  function frame(ms) {
    const dt = Math.min(0.1, (ms - was) / 1000 || 0);
    was = ms;
    now += dt;
    const power = W.power();
    spin += calm || !W.level ? 0 : dt * 1.6 * power.speed;
    if (W.sail) gone += dt * 20;
    if (!open && !W.hold && !grab) {
      clock += dt;
      if (clock >= DAY) night();
      for (fig += dt; fig >= DAY / FLOW.FRUIT; fig -= DAY / FLOW.FRUIT) W.fruit();
      /* the hook: what is ripe falls one at a time, spread over what is left of the day */
      hooked += dt;
      const left = W.hooked() ? W.waiting() : 0;
      if (left && hooked >= Math.max(0.5, (DAY - clock) / (left + 1))) {
        hooked = 0;
        for (const t of W.things) if (t.k === 'tank') t.pulled = now + 0.35;
        W.drip();
      }
      if ((buyer += dt) > 3.5) ((buyer = 0), W.customer());
    }
    if (panning) ((cam.x += panning * 420 * dt), clampCam());
    if (grab?.screen !== undefined && (grab.t || grab.drew) && grab.far) {
      /* near an edge the view follows */
      const b = canvas.getBoundingClientRect(),
        d = grab.screen < b.left + 44 ? -1 : grab.screen > b.right - 44 ? 1 : 0;
      if (d) ((cam.x += d * 260 * dt), clampCam());
    }
    if ((second += dt) > 0.4) {
      second = 0;
      hud();
      tips();
    }
    hear();
    fly(dt);
    for (const d of drops) {
      if (d.wait > 0) d.wait -= dt;
      else ((d.t -= dt), (d.x += (d.vx || 0) * dt), (d.y += d.vy * dt), (d.vy += 300 * dt));
    }
    drops = drops.filter(d => d.t > 0);
    for (const w of words) ((w.t -= dt), (w.y -= 18 * dt));
    words = words.filter(w => w.t > 0);
    flash = Math.max(0, flash - dt * 1.4);
    if (now > noted) $('note').style.opacity = 0;
    paint(dt);
    requestAnimationFrame(frame);
  }
  new ResizeObserver(size).observe($('sea'));
  addEventListener('pagehide', keep);
  setInterval(keep, 4000);
  window.claude?.hot?.snapshot(state);
  if (window.claude?.hot?.ready) window.claude.hot.ready(d => wake(d?.w ? d : null));
  else wake();
  requestAnimationFrame(frame);
  /* for trying it out by script */
  window.works = {
    W,
    cam,
    night,
    screen: (x, y) => {
      const b = canvas.getBoundingClientRect();
      return [(x - cam.x) * cam.z + b.left, (y - cam.top) * cam.z + b.top];
    },
    CW,
    BASE,
    GUT,
    Y,
  };
}
