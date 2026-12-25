/* The page around FLOW (flow.js): pictures, fingers, sounds, and panels. FLOW decides at once what happens; here it is only shown */
'use strict';
{
  const IMG = '../img/',
    K = FLOW.KINDS,
    CW = 46, // one column
    LENGTHS = { fast: 16, short: 180, game: 720 }; // seconds a day takes; the last one is the game's
  /* rows, from the top of the upper gutter lane */
  const Y = { lane1: 0, floor1: 36, boards: 92, lane0: 100, floor0: 136, deck: 192, under: 206, water: 218, end: 286 };
  const GUT = [124, 24], // the trough of each floor's lane
    BASE = [192, 92], // what things on each floor stand on
    WORLD = FLOW.COLS * CW;
  /* the hold under the deck (its picture: hold in flow_art.py): its floor, the rail its goods roll on, the ladder down to it, and the hole in the hull */
  const LOW = Y.deck + 73.4,
    RAIL = Y.deck + 17,
    LADDER = WORLD + 208,
    HOLE = [WORLD + 17, Y.deck + 26],
    CHUTE = WORLD - 3,
    below = t => t.c > FLOW.COLS,
    foot = t => (below(t) ? LOW : BASE[t.s]),
    home = () => FLOW.HOLD_IS_OPEN && !!W.at('lane', FLOW.COLS - 1, 0); // the lower gutter reaches the boat
  const $ = id => document.getElementById(id),
    canvas = $('c'),
    g0 = canvas.getContext('2d');
  let c = g0; // the brush in use (the tray cards borrow it)
  const W = FLOW.make();
  W.bag = {}; // he plays by hand
  const long = () => LENGTHS[pace],
    hour = () => 6 + (clock / long()) * 20,
    /* how far the evening has come, 0 to 1. Days of a few seconds stay bright */
    evening = () => (W.night ? 1 : pace === 'fast' ? 0 : smooth((hour() - 17.3) / 2.6)),
    rgb = s => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16)),
    tint = (day, night) => (dusk <= 0 ? day : `rgb(${rgb(day).map((v, i) => Math.round(lerp(v, rgb(night)[i], dusk)))})`);
  let dusk = 0,
    litAt = -99; // when the first lantern was lit
  let now = 0,
    clock = 0, // time of day
    muted = false,
    tipAt = 0,
    hand = null,
    pace = 'short', // which of LENGTHS
    building = false, // the drawer is open, and the day stands still
    spin = 0,
    flash = 0;
  const past = [];
  let flights = [],
    pulls = [], // pulls of the lever that are still coming down, and what will be said of them
    drops = [],
    words = [];

  /* ---------- pictures: the game's own, and those painted for the toy with the same kit (lab/flow_art.py) ---------- */
  const pictures = {};
  let trayDue = 0;
  for (const [n, f] of Object.entries({
    items: IMG + 'items.webp',
    plants: IMG + 'plants.webp',
    raft: IMG + 'raft.webp',
    wreck: IMG + 'raft_wreck.webp',
    coop: IMG + 'raft_coop.webp',
    crank: IMG + 'raft_crank.webp',
    hen: IMG + 'hen.webp',
    crate: IMG + 'crate.webp',
    bell: IMG + 'windbell.webp',
    hut: IMG + 'town_h_mira.webp',
    seat: IMG + 'town_seat.webp',
    tarp: IMG + 'tarp.webp',
    lamp: IMG + 'town_m_lamp.webp',
    far: IMG + 'far.webp',
    wild: IMG + 'wild.webp',
    moon: IMG + 'moon.webp',
    weed: IMG + 'lump_weed.webp',
    plank: IMG + 'lump_plank.webp',
    shell: IMG + 'lump_shell.webp',
    net: IMG + 'lump_net.webp',
    chest: IMG + 'lump_chest.webp',
    fish0: IMG + 'deep_glassfin.webp',
    fish1: IMG + 'deep_ribbon.webp',
    fish2: IMG + 'deep_puffcod.webp',
    reed1: IMG + 'deep_weed1.webp',
    reed2: IMG + 'deep_weed2.webp',
    boat: 'flow_boat.webp',
    ledge: 'flow_ledge.webp', // the same boat without the flowers on her ledge
    art: 'flow_art.webp',
    folk: 'flow_folk.webp',
    cl4: IMG + 'cl4.webp',
    cl6: IMG + 'cl6.webp',
    cl2: IMG + 'cl2.webp',
    cl8: IMG + 'cl8.webp',
  })) {
    pictures[n] = new Image();
    pictures[n].onload = () => {
      clearTimeout(trayDue);
      trayDue = setTimeout(() => tray(), 60);
    };
    pictures[n].src = f;
  }
  /* what the game's own files draw with (flow-world.js) */
  for (const n of ['hero', 'cat', 'items', 'mail', 'mail_flag', 'mail_door', 'mail_letter', 'salebox', 'salebox_lid', 'salebox_in', 'salebox_shut']) {
    images[n] = new Image();
    images[n].src = IMG + n + '.webp';
  }
  images.hero.onload = () => (HERO.setArt(images.hero), (images.hero.dressed = true));
  const ok = p => p.complete && p.naturalWidth;
  const ICON = { wood: 0, kelp: 1, glass: 3, log: 24, clam: 5, ribbon: 32, eel: 34, bream: 38, fish: 38, radish: 6, potato: 8, soup: 13, chowder: 16, coin: 17, heart: 21, egg: 53, custard: 54, dew: 55, flour: 61 };
  const INK = '#4a2814';
  const TAU = Math.PI * 2;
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
  /* a piece of flow_art.webp, its own 0, 0 at x, y. cut: [from, to] in its units across, to lay a row of any length */
  function art(n, x, y, { z = 1, a = 0, flip = 0, cut = null, tall = 1 } = {}) {
    const p = pictures.art;
    if (!ok(p)) return;
    const [sx, sy, x0, y0, x1, y1] = FLOW_ART[n],
      [f, t] = cut || [x0, x1];
    if (!a && !flip && z === 1 && tall === 1) return c.drawImage(p, sx + (f - x0) * 3, sy, (t - f) * 3, (y1 - y0) * 3, x + (cut ? 0 : x0), y + y0, t - f, y1 - y0);
    c.save();
    c.translate(x, y);
    if (a) c.rotate(a);
    c.scale(flip ? -z : z, z * tall);
    c.drawImage(p, sx + (f - x0) * 3, sy, (t - f) * 3, (y1 - y0) * 3, cut ? 0 : x0, y0, t - f, y1 - y0);
    c.restore();
  }
  /* one of three pieces in a row: open where a neighbour goes on */
  const span = (n, x, y, left, right, tall = 1) => {
    if (left && right) art(n, x, y, { cut: [46, 92], tall });
    else if (left) art(n, x, y, { cut: [92, 138], tall });
    else if (right) art(n, x, y, { cut: [0, 46], tall });
    else (art(n, x, y, { cut: [0, 23], tall }), art(n, x + 23, y, { cut: [115, 138], tall }));
  };
  /* a picture of the game, its foot at x, y; w: how wide it is here */
  function pic(n, x, y, w, { flip = 0, sx = 0, sw = 0, a = 0 } = {}) {
    const p = pictures[n];
    if (!ok(p)) return;
    const W_ = sw || p.naturalWidth,
      h = (w * p.naturalHeight) / W_;
    c.save();
    c.translate(x, y);
    if (a) c.rotate(a);
    if (flip) c.scale(-1, 1);
    c.drawImage(p, sx, 0, W_, p.naturalHeight, -w / 2, -h, w, h);
    c.restore();
  }
  const shade = (x, y, w, a = 0.22) => {
    c.beginPath();
    c.ellipse(x, y, w, 2.2, 0, 0, 7);
    c.fillStyle = `rgba(42,22,34,${a})`;
    c.fill();
  };
  function glow(x, y, r, col = '255,208,106', a = 0.5) {
    const g = c.createRadialGradient(x, y, 1, x, y, r);
    g.addColorStop(0, `rgba(${col},${a})`);
    g.addColorStop(1, `rgba(${col},0)`);
    c.fillStyle = g;
    c.fillRect(x - r, y - r, r * 2, r * 2);
  }
  /* goods, drawn around x, y */
  function icon(k, x, y, z, a = 0) {
    if (k === 'puffhen') {
      c.save();
      c.translate(x, y + z * 0.44);
      c.scale(z / 32, z / 32);
      hen(0, 0, 1, 0);
      return c.restore();
    }
    if (k in ICON) {
      if (!ok(pictures.items)) return;
      if (!a) return c.drawImage(pictures.items, ICON[k] * 96, 0, 96, 96, x - z / 2, y - z / 2, z, z);
      c.save();
      c.translate(x, y);
      c.rotate(a);
      c.drawImage(pictures.items, ICON[k] * 96, 0, 96, 96, -z / 2, -z / 2, z, z);
      c.restore();
    } else if (FLOW_ART['i_' + k]) art('i_' + k, x, y, { z: z / 32, a });
    else if (ok(pictures[k])) pic(k, x, y + z * 0.35, z * 1.2, { a });
  }

  /* ---------- water: everything that runs, falls, and drips ---------- */
  const wave = x => (calm ? 0 : Math.sin((x + gone * 4) / 21 + now * 2) * 1.8 + Math.sin((x + gone * 4) / 9.5 - now * 2.7) * 0.6);
  /* a fall of water from y to y2: a body that wavers, bright strands that run down in it, and foam where it lands */
  function fall(x, y, y2, w = 7, foam = true) {
    if (y2 - y < 3) return;
    const h = y2 - y,
      edge = (t, s) => x + s * w * (0.36 + 0.16 * t) + (calm ? 0 : Math.sin(now * 9 + t * 7 + s + x) * 0.55);
    c.beginPath();
    c.moveTo(edge(0, -1), y);
    for (let i = 1; i <= 6; i++) c.lineTo(edge(i / 6, -1), y + (h * i) / 6);
    for (let i = 6; i >= 0; i--) c.lineTo(edge(i / 6, 1), y + (h * i) / 6);
    c.closePath();
    const g = c.createLinearGradient(x - w / 2, 0, x + w / 2, 0);
    g.addColorStop(0, '#3f9fd2');
    g.addColorStop(0.55, '#8bdcf6');
    g.addColorStop(1, '#4fb0dc');
    c.globalAlpha *= 0.92;
    c.fillStyle = g;
    c.fill();
    const was = c.globalAlpha;
    c.lineCap = 'round';
    for (let i = 0; i < 4; i++) {
      const t = (now * (1.5 + i * 0.13) * (90 / Math.max(40, h)) + i * 0.27) % 1,
        q = y + t * h,
        l = Math.min(12, h * 0.3);
      line(x + (i - 1.5) * w * 0.17, q, x + (i - 1.5) * w * 0.19, Math.min(y2, q + l), i % 2 ? '#ffffffcc' : '#d5f6ffcc', 1.3);
    }
    c.globalAlpha = was / 0.92;
    if (foam)
      for (let i = 0; i < 6; i++) {
        const t = (now * 1.9 + i / 6) % 1;
        disc(x + (i % 2 ? 1 : -1) * t * (4 + i * 1.3), y2 - Math.sin(t * Math.PI) * (3 + (i % 3) * 2), 2.1 * (1 - t) + 0.5, '#f2fdff');
      }
  }
  /* drops from the hole over a bed: slow, round, and each one ends in the soil */
  function drip(x, y, y2, n) {
    for (let i = 0; i < 3; i++) {
      const t = (now * 0.95 + i / 3 + n * 0.37) % 1,
        q = y + (y2 - y) * t * t;
      if (t < 0.93) {
        c.beginPath();
        c.moveTo(x + (i - 1) * 7, q - 4.6);
        c.quadraticCurveTo(x + (i - 1) * 7 + 2.9, q + 1.6, x + (i - 1) * 7, q + 2);
        c.quadraticCurveTo(x + (i - 1) * 7 - 2.9, q + 1.6, x + (i - 1) * 7, q - 4.6);
        c.fillStyle = '#7fd6f6';
        c.fill();
        disc(x + (i - 1) * 7 + 0.6, q - 0.4, 0.7, '#fff');
      } else {
        c.beginPath();
        c.ellipse(x + (i - 1) * 7, y2, (t - 0.93) * 80, (t - 0.93) * 18, 0, 0, 7);
        c.strokeStyle = '#c9f1ffaa';
        c.lineWidth = 1;
        c.stroke();
      }
    }
  }
  /* copper pipes; a light runs along the glass in them */
  function pipe(pts, on) {
    const go = () => {
      c.beginPath();
      pts.forEach((p, i) => (i ? c.lineTo(...p) : c.moveTo(...p)));
      c.stroke();
    };
    c.save();
    c.lineJoin = 'round';
    c.lineCap = 'butt';
    for (const [col, w, d] of [
      [INK, 7.4, 0],
      ['#a9583a', 5.8, 0],
      ['#e39a6c', 2, -1],
    ]) {
      c.save();
      c.translate(-d * 1.1, d * 1.1);
      c.strokeStyle = col;
      c.lineWidth = w;
      go();
      c.restore();
    }
    for (const [x, y] of pts.slice(1, -1)) (disc(x, y, 5, '#c98a3e', 1.2), disc(x + 1.2, y - 1.4, 1.4, '#ffe9a8'));
    if (on) {
      c.setLineDash([5, 13]);
      c.lineDashOffset = -now * 46;
      c.strokeStyle = '#a5e8ff';
      c.lineWidth = 2.6;
      go();
    }
    c.restore();
  }

  /* ---------- the things, drawn with x at the left of their column and y at their floor ---------- */
  const bump = {}; // when something fell into a thing, by its number
  const jolt = t => Math.max(0, 1 - (now - (bump[t.id] ?? -9)) / 0.35);
  function plant(k, s, x, y) {
    if (k === 'wheat' || k === 'sunflower') return art(`${k}_${s}`, x, y, { z: 0.76 });
    if (ok(pictures.plants)) c.drawImage(pictures.plants, s * 72, (k === 'radish' ? 0 : 2) * 132, 72, 132, x - 13, y - 45.4, 26, 47.2);
  }
  /* what was let go stays where it grew until its own moment comes */
  const held = (t, row) => t.id >= 0 && flights.some(f => f.wait > 0 && f.from === row + t.c);
  function bed(t, x, y, left, right) {
    const nights = K[t.k].nights,
      going = t.s === 1 && held(t, 'f1'),
      full = (t.age >= nights && !t.bare) || going;
    if (!left && !right) shade(x + 23, y, 22);
    span('bed', x, y, left, right);
    art('soil_' + (t.wet ? 'wet' : 'dry'), x, y);
    if (t.rich && !flights.some(f => f.k === 'compost' && f.into === t.id && !f.done)) art('strewn', x, y);
    if (t.wet && !calm) disc(x + 13 + ((t.c * 7) % 20), y - 16.6, 1 + Math.sin(now * 2 + t.c) * 0.4, '#bfe9ff88');
    const wind = calm ? 0 : Math.sin(now * 1.3 + t.c * 0.55) * 0.03 + Math.sin(now * 0.37 + t.c * 0.2) * 0.025,
      eager = full && !calm ? (going ? Math.sin(now * 38 + t.c) * 0.07 : Math.sin(now * 4.4 + t.c * 1.7) * 0.045) : 0,
      s = full ? 3 : t.age > 0 ? 2 : t.wet ? 1 : 0,
      b = jolt(t);
    c.save();
    c.translate(x + CW / 2, y - 15);
    c.rotate(wind + eager);
    c.scale(1 + b * 0.16 - eager * 0.4, 1 - b * 0.2 + eager * 0.4);
    if (!t.bare || going) plant(t.k, s, 0, 0);
    c.restore();
    if (t.bare && !going) {
      /* bare soil: a packet of what grew here waits to be sown */
      const by = y - 38 + hover_(x + 23);
      disc(x + 26, by + 13, 2.4, '#fffaf0', 1);
      disc(x + 23, by, 10, '#fffaf0', 1.4);
      c.save();
      c.translate(x + 23, by + 8);
      c.scale(0.34, 0.34);
      plant(t.k, 3, 0, 0);
      c.restore();
    } else if (!t.wet && !full) {
      wants(x + 33, y - 45, ['dew'], 0.84);
    }
    if (full && !calm) {
      const q = (now * 0.6 + t.c * 0.31) % 1;
      star(x + 9 + ((t.c * 13) % 26), y - 30 - q * 22, 3.6 * Math.sin(q * Math.PI));
    }
  }
  /* a small glint with four points */
  function star(x, y, r, col = '#fff6c8') {
    if (r < 0.3) return;
    c.beginPath();
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4,
        q = i % 2 ? r * 0.28 : r;
      c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q);
    }
    c.closePath();
    c.fillStyle = col;
    c.fill();
  }
  function trough(x, y, fed, s, left, right, col) {
    if (col % 2 === 0 || !right) {
      const h = BASE[s] - y - 10;
      if (ok(pictures.art)) {
        const [sx, sy, x0] = FLOW_ART.gut_post;
        c.drawImage(pictures.art, sx, sy, 30, Math.min(70, h) * 3, x + (right || col % 2 === 0 ? 0 : 44) + x0 + 1, y + 10, 10, h);
      }
    }
    span('gut_back', x, y, left, right);
    if (fed?.by === 'water') {
      const g = c.createLinearGradient(0, y - 5, 0, y + 4),
        l = left ? 0 : 2,
        r = right ? CW : CW - 2;
      g.addColorStop(0, '#a4e6fa');
      g.addColorStop(0.45, '#4fb6e2');
      g.addColorStop(1, '#2d86bd');
      c.fillStyle = g;
      c.beginPath();
      c.moveTo(x + l, y + 5);
      for (let q = l; ; q = Math.min(r, q + 4)) {
        c.lineTo(x + q, y - 4.6 + (calm ? 0 : Math.sin((x + q) / 7 - now * 7 * fed.dir) * 0.7));
        if (q >= r) break;
      }
      c.lineTo(x + r, y + 5);
      c.fill();
      if (!calm) {
        c.save();
        c.beginPath();
        c.rect(x + l, y - 6, r - l, 10);
        c.clip();
        /* light on the water; it runs through the whole line, not from piece to piece */
        for (const [v, w, gap, dy, a] of [
          [62, 15, 41, -3.2, 'ee'],
          [48, 8, 29, -1, '99'],
          [70, 11, 53, 1, '66'],
        ]) {
          const off = (((now * v * fed.dir) % gap) + gap) % gap;
          for (let q = Math.floor((x - off) / gap) * gap + off - gap; q < x + CW + gap; q += gap) line(q, y + dy, q + w, y + dy, '#f0fcff' + a, 1.2);
        }
        c.restore();
      }
    }
    span('gut_front', x, y + 4.4, left, right, 0.7); // its board stands low, so that one sees the water run
    if (fed) {
      const m = x + CW / 2,
        d = fed.dir;
      c.lineCap = 'round';
      line(m - 3 * d, y + 5.4, m + 2 * d, y + 7.8, '#f1cf95cc', 1.6);
      line(m + 2 * d, y + 7.8, m - 3 * d, y + 10.2, '#f1cf95cc', 1.6);
    }
  }
  function drawBoards(t) {
    art('boards', t.c * CW, Y.boards);
    /* where something works below, the leaves are so short that they end above it */
    const z = [0, 1, 2, 3].some(q => W.at('floor', t.c + q, 0) || W.at('lane', t.c + q, 0)) ? 0.36 : 0.7;
    if ((t.c / 4) % 2 < 1) art('vine', t.c * CW + 12, Y.boards + 3, { z });
    else art('vine', (t.c + 4) * CW - 12, Y.boards + 3, { z, flip: 1 });
  }
  function lantern(x, y) {
    glow(x, y + 7, 60, '255,206,104', 0.62);
    if (ok(pictures.lamp)) c.drawImage(pictures.lamp, x - 7, y - 2, 14, 16);
  }
  function barrel(t, x, y, ready) {
    const on = W.level && !W.off.pump,
      h = on ? 17 + (calm ? 0 : Math.sin(now * 1.4 + t.c) * 1.2) : 3;
    shade(x + 46, y, 40);
    c.fillStyle = '#2a1a20';
    c.fillRect(x + 40, y - 80, 12, 24);
    const g = c.createLinearGradient(0, y - 57 - h, 0, y - 57);
    g.addColorStop(0, '#9fe6fb');
    g.addColorStop(0.2, '#4fb4e0');
    g.addColorStop(1, '#2878ae');
    c.fillStyle = g;
    c.fillRect(x + 41, y - 56 - h, 10, h + 0.5);
    if (on && !calm)
      for (let i = 0; i < 3; i++) {
        const q = (now * 0.7 + i / 3) % 1;
        disc(x + 43 + i * 3, y - 57 - q * (h - 2), 0.9, '#ffffffbb');
      }
    art('tank', x, y);
    if (W.level >= 2) {
      const pull = t.pulled > now ? Math.sin(((t.pulled - now) / 0.35) * Math.PI) : 0,
        a = -0.55 + pull * 1.35 + (ready && !calm ? Math.sin(now * 5) * 0.05 : 0),
        px = x + 46,
        py = y - 10;
      if (ready) glow(px + Math.sin(a) * 30, py - Math.cos(a) * 30, 24 + Math.sin(now * 5) * 4, '255,240,150', 0.95);
      art('lever_foot', px, py);
      art('lever', px, py, { a });
    }
  }
  /* ---------- the signs over things: three, the same everywhere. A thought: it wants this. A ring that runs: it is working. Gold: ready, take it ---------- */
  const hover_ = x => (calm ? 0 : Math.sin(now * 2.6 + x) * 1.4);
  const tick = (x, y) => {
    disc(x, y, 4.2, '#5b9a3c', 1);
    c.lineCap = 'round';
    line(x - 1.9, y + 0.1, x - 0.5, y + 1.7, '#fff', 1.4);
    line(x - 0.5, y + 1.7, x + 2, y - 1.6, '#fff', 1.4);
    c.lineCap = 'butt';
  };
  /* list: goods, or [good, whether it is there already] */
  let over = null; // while the things are painted the signs wait here, so that no gutter hides one
  function wants(x, y, list, z = 1) {
    if (over) return over.push(() => wants(x, y, list, z));
    const w = (list.length - 1) * 17;
    c.save();
    c.translate(x, y + hover_(x));
    c.scale(z, z);
    disc(3, 13, 2.6, '#fffaf0', 1);
    disc(5.6, 17.6, 1.5, '#fffaf0', 0.9);
    c.beginPath();
    c.roundRect(-w / 2 - 10, -10, w + 20, 20, 10);
    c.fillStyle = '#fffaf0';
    c.fill();
    c.strokeStyle = INK;
    c.lineWidth = 1.4;
    c.stroke();
    list.forEach((q, i) => {
      const [k, there] = Array.isArray(q) ? q : [q];
      icon(k, i * 17 - w / 2, 0, 15);
      if (there) tick(i * 17 - w / 2 + 6, 6);
    });
    c.restore();
  }
  /* a pot that has one half of a dish: what is there, a plus, and what may join it, in broken lines */
  function lacking(x, y, has, lacks, z = 1) {
    if (over) return over.push(() => lacking(x, y, has, lacks, z));
    const w = 32 + lacks.length * 21 + (lacks.length - 1) * 5;
    c.save();
    c.translate(x, y + hover_(x));
    c.scale(z, z);
    disc(3, 13.4, 2.6, '#fffaf0', 1);
    disc(5.6, 18, 1.5, '#fffaf0', 0.9);
    c.beginPath();
    c.roundRect(-w / 2, -11, w, 22, 11);
    c.fillStyle = '#fffaf0';
    c.fill();
    c.strokeStyle = INK;
    c.lineWidth = 1.4;
    c.stroke();
    let q = -w / 2 + 11;
    icon(has, q, 0, 16);
    c.lineCap = 'round';
    line(q + 10, 0, q + 16, 0, INK, 1.8);
    line(q + 13, -3, q + 13, 3, INK, 1.8);
    q += 27;
    lacks.forEach((k, i) => {
      if (i) (line(q - 11.4, 5, q - 7.6, -5, INK, 1.5), (q += 3));
      c.setLineDash([3, 2.6]);
      c.beginPath();
      c.arc(q, 0, 8.6, 0, TAU);
      c.strokeStyle = '#b5662c';
      c.lineWidth = 1.5;
      c.stroke();
      c.setLineDash([]);
      c.globalAlpha = 0.72;
      icon(k, q, 0, 13);
      c.globalAlpha = 1;
      q += 23;
    });
    c.lineCap = 'butt';
    c.restore();
  }
  /* part: how far it is, 0 to 1; without it nobody knows, and the ring only runs */
  function works_(x, y, k, part, z = 1) {
    if (over) return over.push(() => works_(x, y, k, part, z));
    c.save();
    c.translate(x, y);
    c.scale(z, z);
    disc(0, 0, 11, '#e3f4f1', 1.4);
    icon(k, 0, 0, 14);
    const from = part === undefined ? (calm ? 0 : now * 3.2) : -Math.PI / 2;
    c.lineCap = 'round';
    c.lineWidth = 3;
    c.beginPath();
    c.arc(0, 0, 9.4, from, from + (part === undefined ? 4 : Math.max(0.1, part * TAU)));
    c.strokeStyle = '#2f9a8f';
    c.stroke();
    c.lineCap = 'butt';
    c.restore();
  }
  function ready_(x, y, k, n, z = 1) {
    if (over) return over.push(() => ready_(x, y, k, n, z));
    c.save();
    c.translate(x, y - (calm ? 0 : Math.abs(Math.sin(now * 2.4 + x)) * 2.4));
    c.scale(z, z);
    glow(0, 0, 22, '255,224,120', 0.75);
    disc(0, 0, 11.5, '#ffd257', 1.6);
    disc(0, 0, 8.8, '#ffe795');
    icon(k, 0, 0, 16);
    c.restore();
    if (n > 1) badge(n, x + 9 * z, y + 8 * z);
  }
  const badge = (n, x, y) => {
    if (!n) return;
    const w = n > 9 ? 3.4 : 0;
    c.beginPath();
    c.roundRect(x - 6.6 - w, y - 6.6, 13.2 + 2 * w, 13.2, 6.6);
    c.fillStyle = '#ffd257';
    c.fill();
    c.strokeStyle = INK;
    c.lineWidth = 1.3;
    c.stroke();
    c.font = '700 10.5px Georgia,serif';
    c.textAlign = 'center';
    c.fillStyle = INK;
    c.fillText(n, x, y + 3.7);
  };
  /* what lies in an open thing: a small heap */
  const heap = (k, n, x, y, z = 19) => {
    for (let i = Math.min(5, n) - 1; i >= 0; i--) icon(k, x + [0, -9, 9, -4, 5][i], y - (i > 2 ? 8 : 0), z, [-0.15, -0.5, 0.4, 0.2, -0.3][i]);
  };
  function crateBox(t, x, y, n, k) {
    const b = jolt(t);
    shade(x + 23, y, 22);
    if (n) heap(k, n, x + 23, y - 33 + b * 3);
    if (ok(pictures.crate)) c.drawImage(pictures.crate, x + 1 - b * 1.5, y - 34 + b * 3, CW - 2 + b * 3, 34.5 - b * 3);
    badge(n, x + CW - 6, y - 34);
  }
  function steam(x, y, n = 3, col = '255,255,255') {
    if (calm) return;
    for (let i = 0; i < n; i++) {
      const t = (now * 0.42 + i / n) % 1;
      disc(x + Math.sin(now * 1.4 + i * 2 + t * 3) * 4 + (i - 1) * 5, y - t * 26, 2 + t * 5, `rgba(${col},${0.46 * Math.sin(t * Math.PI)})`);
    }
  }
  const DISH = Object.fromEntries(FLOW.DISHES.map(d => [d.k, d]));
  const COOKS = 0.8; // seconds a pot is seen cooking
  const STEAM = { stew: '255,236,190', soup: '255,226,196', chowder: '255,250,232', golden: '255,238,170', pancakes: '246,226,196' };
  function pot(t, x, y, n) {
    const b = jolt(t),
      /* what is on its way does not count yet; what cooks right now shows its ring */
      pan = flights.filter(f => f.pot === t.id && f.wait > 0),
      fire = pan.find(f => f.after.every(q => q.done)),
      has = {},
      up = below(t) ? RAIL - 8 : y - 50,
      z = below(t) ? 0.82 : 1,
      out = t.id < 0 || below(t) ? 0 : W.at('floor', t.c + 1, 0)?.k === 'table' ? -1 : W.at('floor', t.c - 1, 0)?.k === 'table' ? 1 : 0; // its signs keep clear of whoever sits beside it
    for (const q of K.pot.of) has[q] = (t.has?.[q] || 0) + pan.reduce((a, f) => a + (f.used || DISH[f.k].of).filter(u => u === q).length, 0) - flights.filter(f => f.into === t.id && f.last === q).length;
    const inIt = (t.came || Object.keys(has)).filter(q => has[q] > 0).slice(-3),
      dish = fire?.k || (n || !inIt.length ? t.dish : null);
    glow(x + 22, y - 5, 17 + (calm ? 0 : Math.sin(now * 11) * 2 + Math.sin(now * 17) * 1.4), '255,150,50', 0.55);
    c.save();
    c.translate(x + 23, y);
    c.scale(1 + b * 0.05, 1 - b * 0.08);
    art('pot', -23, 0);
    if (dish) art('in_' + dish, -23, 0);
    else if (inIt.length) {
      /* what waits looks out over the rim */
      c.beginPath();
      c.rect(-18, -60, 36, 27.4);
      c.clip();
      inIt.forEach((q, i) => icon(q, (i - (inIt.length - 1) / 2) * 11, -35 + (i % 2) + (calm ? 0 : Math.sin(now * 2 + i * 2) * 0.7), 14, [-0.2, 0.25, 0.1][i]));
    }
    c.restore();
    if (dish || inIt.length) steam(x + 23, y - 38, 3, STEAM[dish]);
    if (fire) works_(x + 23, up, fire.k, 1 - fire.wait / COOKS, z * 1.1);
    else {
      const w = W.waits({ has, came: t.came });
      if (w) lacking(x + (out ? 23 + out * (w.lacks.length * 13 - 3) : n ? 12 : 23), up, w.has, w.lacks, z);
    }
    if (n) ready_(x + (out < 0 ? 4 : 42), y - 36, t.last || t.dish, n, 0.86);
  }
  const SIGN = { garden: 'radish', animals: 'egg', sea: 'kelp', kitchen: 'soup' };
  /* the post crates grow a tier with every part of the Great Wheel; the signs light up for what is inside */
  function postBox(t, x, y) {
    const n = Math.max(1, W.crates()),
      b = jolt(t);
    shade(x + 46, y, 44);
    for (let i = 0; i < n; i++) art('chest', x + 10 + (i % 2) * 3, y - i * 15 + b * (i + 1) * 0.8, { z: 0.8 });
    const have = W.lit(t),
      may = W.open4(),
      top = y - 12 - n * 15;
    line(x + 5, top + 10, x + 87, top + 10, INK, 3);
    ['garden', 'animals', 'sea', 'kitchen'].forEach((o, i) => {
      const q = x + 13 + i * 22,
        on = have.includes(o),
        was = c.globalAlpha;
      if (on) glow(q, top, 20, '255,214,90', 0.7);
      c.globalAlpha = was * (on ? 1 : may.includes(o) ? 0.9 : 0.4);
      art(on ? 'sign_lit' : 'sign', q, top);
      c.globalAlpha = was * (on ? 1 : may.includes(o) ? 0.55 : 0.25);
      icon(SIGN[o], q, top, 13);
      c.globalAlpha = was;
    });
    badge(Math.floor(Math.max(0, t.inside.length - flying(t.id)) / 4), x + 86, y - 14);
  }
  function machine(t, x, y) {
    /* stands in the gutter line; y is the trough */
    const m = x + CW / 2;
    if (t.k === 'mill') {
      art('mill_frame', m, y);
      art('mill_stone', m, y - 11, { a: spin * 2 });
      if (W.level && !calm)
        for (let i = 0; i < 3; i++) {
          const q = (now * 0.8 + i / 3) % 1;
          disc(m - 10 + i * 9 + Math.sin(now + i) * 2, y + 4 - q * 8, 1.3, `rgba(255,248,224,${1 - q})`);
        }
      if (t.id >= 0 && !ways().some(w => w.via.includes(t.id) && w.k !== w.was)) wants(m, y - 34, ['wheat']);
    } else if (t.k === 'presser') {
      art('press_plate', m, y - 13 + (calm ? 0 : Math.abs(Math.sin(spin * 1.6)) * 10));
      art('press_frame', m, y);
      if (t.id >= 0 && !ways().some(w => w.via.includes(t.id) && w.k === 'juice')) wants(m, y - 38, ['fig']);
    }
  }
  function tree(t, x, y) {
    const m = x + 1.5 * CW,
      s = calm ? 0 : Math.sin(now * 0.8 + t.c) * 0.011 + Math.sin(now * 1.9) * 0.004,
      b = jolt(t);
    shade(m, y, 34);
    c.save();
    c.translate(m, y - 20);
    c.rotate(s + b * 0.012);
    art('tree', 0, 0, { z: 0.86 });
    for (let i = 0; i < 8; i++)
      if (i < W.figs / 3 || t.id < 0) icon('fig', -58 + ((i * 37) % 118), -122 + ((i * 41) % 62), 14, Math.sin(now * 1.6 + i) * (calm ? 0 : 0.12));
    c.restore();
    art('tub', m, y);
    if (!calm)
      for (let i = 0; i < 2; i++) {
        const q = (now * 0.11 + i * 0.5) % 1;
        c.save();
        c.translate(m - 40 + i * 70 + Math.sin(now * 1.3 + i) * 12, y - 100 + q * 98);
        c.rotate(now * 1.2 + i);
        c.fillStyle = '#7fbf4d';
        c.globalAlpha *= Math.min(1, (1 - q) * 5);
        c.beginPath();
        c.ellipse(0, 0, 3, 1.4, 0, 0, 7);
        c.fill();
        c.restore();
      }
  }
  /* a fish that swims: its picture from the bag, or only its shape where one can not see it well */
  function swims(k, x, y, z, left, clear) {
    const sway = calm ? 0 : Math.sin(now * 5 + x * 0.2) * 0.09;
    c.save();
    c.translate(x, y);
    c.scale(left ? 1 : -1, 1);
    c.rotate(sway);
    if (clear) icon(k, 0, 0, z);
    else {
      const [l, h] = { bream: [0.42, 0.2], eel: [0.62, 0.075], ribbon: [0.52, 0.11] }[k] || [0.44, 0.15];
      c.fillStyle = 'rgba(12,38,58,.8)';
      c.beginPath();
      c.ellipse(0, 0, z * l, z * h, 0, 0, 7);
      c.moveTo(z * l * 0.8, 0);
      c.lineTo(z * (l + 0.24), -z * 0.17 + sway * 20);
      c.lineTo(z * (l + 0.17), 0);
      c.lineTo(z * (l + 0.24), z * 0.17 + sway * 20);
      c.closePath();
      c.fill();
    }
    c.restore();
  }
  const SWIM = 1.7; // seconds until a fish that comes is in the net
  let comes = [], // fish on their way into a net: { id, at }
    dip = null; // the small hand net in the water: { at, x, k }
  /* the net under the raft. Level 1 is small and hides what is in it; from level 2 on one sees it; at level 3 the lever lifts it */
  function netBox(t, x, y) {
    const l = W.craftOf('net').lvl || 1,
      m = x + 1.5 * CW,
      small = l < 2,
      up = calm || !t.lifted ? 0 : Math.max(0, Math.sin(Math.min(1, (now - t.lifted) / 1.1) * Math.PI)),
      low = y + 26 - up * 18 + (calm ? 0 : Math.sin(now * 0.9 + t.c) * 0.8),
      late = t.id < 0 ? 0 : comes.filter(q => q.id === t.id).length,
      goes = t.id < 0 ? [] : flights.filter(f => f.net === t.id && f.wait > 0).map(f => f.k),
      list = goes.length ? goes : t.inside.slice(0, t.inside.length - late).map(g => g.k);
    c.save();
    c.translate(m, low);
    c.rotate((calm ? 0 : Math.sin(now * 0.8 + t.c) * 0.012) + (W.sail ? 0.04 : 0));
    art(small ? 'net1_back' : 'net2_back', 0, 0);
    /* the fish once behind the meshes, and once more faintly before them, so that one can tell them apart */
    const all = () =>
      list.forEach((k, i) => {
        const q = calm ? i * 0.9 : now * (0.5 + i * 0.11) + i * 2.1 + t.c;
        swims(small ? 'any' : k, small ? Math.sin(q) * 5 : (i - (list.length - 1) / 2) * 35 + Math.sin(q) * 7, (small ? 19 : 22 + (i % 2) * 9) + Math.sin(q * 1.7) * 2, small ? 34 : 40, Math.cos(q) < 0, !small);
      });
    if (list.length) glow(0, 24, small ? 24 : 58, '214,250,255', small ? 0.35 : 0.4);
    all();
    art(`net${l}_front`, 0, 0);
    c.globalAlpha *= 0.5;
    all();
    c.restore();
    if (list.length === W.room(t) && t.id >= 0 && !calm) star(m + (small ? 20 : 58), y + 20, 3 + Math.sin(now * 4 + t.c) * 1.5);
  }
  /* a fish comes from the open water and slips over the rim */
  function swimIn() {
    comes = comes.filter(q => now - q.at < SWIM && byId(q.id));
    for (const q of comes) {
      const t = byId(q.id),
        s = (now - q.at) / SWIM,
        m = (t.c + 1.5) * CW,
        e = 1 - (1 - s) ** 2;
      swims(W.craftOf('net').lvl > 1 ? q.k : 'any', m + 120 * (1 - e), Y.under + 62 - Math.sin(s * Math.PI) * 26 - e * 6, 30, true, W.craftOf('net').lvl > 1);
    }
  }
  /* the shadows beside the raft that a small hand net can reach: two a day, in water where nothing hangs. One that comes to lie under a button of
     the screen swims to the nearest water where a finger can reach it */
  const REACH = 24; // half of what a finger needs, on the screen
  let shoal = [],
    shoaled = 0;
  function within() {
    if (W.stage || W.raft !== 'whole' || trial || W.scoops >= FLOW.SCOOPS) return [];
    return shoal.slice(0, FLOW.SCOOPS - W.scoops).map((q, i) => {
      const a = calm ? i : now * 0.45 + i * 2.6;
      return { i, x: q.x + Math.sin(a) * 7, y: Y.water + 34 + Math.sin(a * 1.9) * 4, left: Math.abs(q.to - q.x) > 4 ? q.to < q.x : Math.cos(a) < 0 };
    });
  }
  /* the columns of water with nothing in them and beside them, from the boat outwards */
  const openWater = () => {
    const free = W.at('under', FLOW.COLS - 1) ? [] : [FLOW.COLS - 1];
    for (let q = FLOW.COLS - 3; q > 0; q--) if (![-1, 0, 1].some(d => W.at('under', q + d)) && !FLOW.WHEEL_AT.some(w => Math.abs(w - q) < 2)) free.push(q);
    return free.map(q => (q + 0.5) * CW);
  };
  function shoalSwims(dt) {
    if ((shoaled += dt) > 0.25 || !shoal.length) {
      shoaled = 0;
      const free = openWater(),
        sea = $('sea').getBoundingClientRect(),
        at = x => sea.left + (x - cam.x) * cam.z,
        deep = sea.top + (Y.water + 34 - cam.top) * cam.z,
        shut = building ? [] : ['left', 'right', 'closer', 'farther', 'lever'].map(n => $(n).getBoundingClientRect()).filter(b => b.width && b.bottom > deep - REACH && b.top < deep + REACH),
        hidden = x => shut.some(b => at(x) > b.left - REACH - 7 * cam.z && at(x) < b.right + REACH + 7 * cam.z),
        seen = x => at(x) > sea.left + REACH && at(x) < sea.right - REACH;
      if (!shoal.length) shoal = [free[0], free[Math.floor(free.length * 0.65)]].filter(x => x !== undefined).map(x => ({ x, to: x }));
      shoal.forEach((q, i) => {
        if (q.wanted && he.going) return; // he is on his way to it
        q.wanted = false;
        const other = shoal[1 - i],
          open = free.filter(x => !other || Math.abs(x - other.to) > CW * 1.5);
        if (free.includes(q.to) && !hidden(q.to) && (i || seen(q.to) || !open.some(x => seen(x) && !hidden(x)))) return; // the first one keeps where he can see it
        const far = x => Math.abs(x - q.x) + (hidden(x) ? 1e5 : seen(x) ? 0 : 1e3);
        q.to = open.sort((a, b) => far(a) - far(b))[0] ?? q.to;
      });
      if (!free.length) shoal = [];
    }
    for (const q of shoal) q.x += clamp(q.to - q.x, -230 * dt, 230 * dt);
  }
  const night_ = () => dusk > 0.45; // eels come after dark
  function drawShadows() {
    for (const q of within()) {
      if (!calm) glow(q.x, q.y, 40, '205,246,255', 0.26 + Math.sin(now * 2.4 + q.x) * 0.08);
      swims(W.swims(night_()), q.x, q.y, 42, q.left, false);
      if (!calm) {
        const s = (now * 0.4 + q.y) % 1;
        c.beginPath();
        c.ellipse(q.x, Y.water + 4, 5 + s * 17, 1.4 + s * 2.4, 0, 0, 7);
        c.strokeStyle = `rgba(235,252,255,${(1 - s) * 0.7})`;
        c.lineWidth = 1.5;
        c.stroke();
      }
    }
    if (!dip) return;
    const s = (now - dip.at) / 0.75;
    if (s >= 1) return (dip = null);
    const y = Y.water + 26 - s * 74;
    line(dip.x + 4, y - 46, dip.x + 1, y, INK, 5);
    line(dip.x + 4, y - 46, dip.x + 1, y, '#c08a50', 3);
    art('net1_back', dip.x, y, { z: 0.62 });
    icon(dip.k, dip.x, y + 11, 22);
    art('net1_front', dip.x, y, { z: 0.62 });
  }
  /* he kneels at the edge and takes one fish with the small net */
  function scoop(q) {
    shoal[q.i].wanted = true;
    he.reach(
      q.x,
      0,
      () => {
        const k = W.scoop(night_());
        if (!k) return;
        dip = { at: now, x: q.x, k };
        shoal.push(...shoal.splice(q.i, 1)); // the other one stays where it is
        for (let i = 0; i < 14; i++) drops.push({ x: q.x + Math.random() * 26 - 13, y: Y.water, vx: Math.random() * 80 - 40, vy: -60 - Math.random() * 70, t: 0.5, r: 1.8 });
        SOUND.play('pick');
        got(k, 1, q.x, BASE[0] - 44);
        hear();
        hud();
        keep();
      },
      { move: 'heave', y: BASE[0] + 2, gap: 17 },
    );
  }
  function rope(t, x, y) {
    const m = x + CW / 2,
      s = (calm ? 0 : Math.sin(now * 0.9 + t.c) * 0.05) + (W.sail ? 0.13 : 0),
      full = t.age >= K[t.k].nights || held(t, 'u'),
      young = t.age > 0;
    c.save();
    c.translate(m, y + 2);
    c.rotate(s);
    c.lineCap = 'round';
    line(0, -3, 0, t.k === 'kelp' ? 14 : 36, INK, 3.4);
    line(0, -3, 0, t.k === 'kelp' ? 14 : 36, '#cba66d', 2.2);
    if (t.k === 'kelp') {
      c.translate(0, 6);
      c.rotate(s * 0.7);
      art('kelp_' + (full ? 2 : young ? 1 : 0), 0, 0, { z: 0.95 });
      if (full) glow(0, 34, 26, '255,230,120', 0.25 + (calm ? 0 : Math.sin(now * 3 + t.c) * 0.08));
    } else art('clam_' + (full ? 1 : 0), 0, 32, { z: 0.8 });
    c.restore();
    art('buoy', m, y + 4 + wave(m) * 0.4);
    if (full && !calm) star(m + 9, y - 1, 3 + Math.sin(now * 4 + t.c) * 1.5);
  }
  /* over the deck the chain runs behind the plants, and only below it in front */
  function chain(t, x, y, front) {
    const m = x + CW / 2,
      top = Y.lane0 + 10,
      foot = y + 64,
      run = W.level >= 2 && !W.off.chain && !calm ? (spin * 22) % 26 : 0;
    c.save();
    c.beginPath();
    if (front) c.rect(x - 9, Y.deck, CW + 18, 200);
    else c.rect(x - 9, top - 20, CW + 18, Y.deck - top + 20);
    c.clip();
    c.strokeStyle = INK;
    c.lineWidth = 2;
    for (const d of [-9, 9]) {
      c.setLineDash([]);
      line(m + d, top, m + d, foot, '#2f2a35', 2.6);
      c.setLineDash([3, 3]);
      c.lineDashOffset = d < 0 ? run : -run;
      line(m + d, top, m + d, foot, '#b9b4b8', 1.6);
      c.setLineDash([]);
    }
    for (let q = foot - run; q > top + 4; q -= 26) (art('bucket', m - 9, q, { z: 0.86 }), q < Y.water + 4 && !calm && disc(m - 9 + Math.sin(q) * 5, q + 9 + (run % 9), 1.1, '#a5e8ff'));
    for (let q = top + 10 + run; q < foot - 4; q += 26) {
      c.save();
      c.translate(m + 9, q);
      c.scale(0.86, -0.86);
      art('bucket', 0, 0);
      c.restore();
    }
    art('gear', m, foot, { a: spin * 1.4, z: 1.05 });
    c.restore();
    if (front) art('gear', m, top, { a: spin * 1.4, z: 0.9 });
  }
  /* the buildings Tobi works on; whether the next step can be ordered now (what is missing besides coins, the card says) */
  const BUILDINGS = { wheel: 'Water wheel', house: 'Animal house', stall: 'Stall', hut: 'Hut', trough: 'Trough', net: 'Net', table: 'Long table', boom: 'Cargo boom' };
  /* the machines of the ways to live show up once he has done their work by hand on three days */
  const met = k => !K[k]?.craft || W.open || W.guest || W.craftOf(k).open,
    built = () => Object.keys(BUILDINGS).filter(met);
  /* whom Tobi has to be asked for: the buildings, and the first machine of a way to live */
  const tobis = k => K[k]?.tobi || (K[k]?.craft && !W.open && !W.guest && !W.craftOf(k).lvl ? k : undefined);
  let resting = null; // the raft carries two of these: { k: the new one, t: which one rests in the shed for it }
  const forIt = k => (resting?.k === k && W.things.includes(resting.t) ? resting.t : undefined);
  const whyNot = (k, c, s, self) => W.why(k, c, s, self ?? forIt(k) ?? (K[k].craft && tobis(k) ? {} : undefined));
  const can = k => {
    const n = W.next(k);
    return !!n && W.raft === 'whole' && !W.order && !W.first(k, n) && (W.free || W.coins >= n.price);
  };
  const STANDS = { house: 'coop', stall: 'stall', hut: 'hut', trough: 'trough', net: 'net', table: 'table', boom: 'boom' }; // what stands on the raft for it
  const standing = k => W.things.find(t => t.k === STANDS[k]);
  /* where a building is, or will be: [left, right, top, bottom] */
  function plot(k, col) {
    if (k === 'wheel') return [21.4 * CW, 26.6 * CW, Y.deck + 6, Y.water + 78];
    const q = col ?? W.order?.c ?? standing(k)?.c ?? 0;
    if (k === 'net') return [q * CW - 5, q * CW + 143, Y.deck + 8, Y.water + 58];
    if (k === 'trough') return [q * CW - 4, q * CW + 96, BASE[0] - 66, BASE[0] + 3];
    if (k === 'boom') return [q * CW - 4, q * CW + 96, BASE[0] - 98, BASE[0] + 3];
    if (k === 'table') return [q * CW - 4, q * CW + 142, BASE[0] - 98, BASE[0] + 3];
    return k === 'stall' ? [q * CW - 9, q * CW + 101, BASE[0] - 100, BASE[0] + 3] : [q * CW - 5, q * CW + 281, BASE[0] - (k === 'hut' ? 134 : 116), BASE[0] + 3];
  }
  const middle = k => {
    const [a, b, y, z] = plot(k);
    return [(a + b) / 2, (y + z) / 2];
  };
  function arrowUp(x, y) {
    const q = y + (calm ? 0 : Math.sin(now * 3.4) * 3);
    disc(x, q, 13, '#58ab48', 2);
    disc(x, q - 1.5, 10, '#7fce5f');
    c.beginPath();
    for (const [a, b] of [[0, -7.5], [7, 0.5], [2.8, 0.5], [2.8, 6.5], [-2.8, 6.5], [-2.8, 0.5], [-7, 0.5]]) c.lineTo(x + a, q - 0.5 + b); // prettier-ignore
    c.closePath();
    c.fillStyle = '#fffbe6';
    c.fill();
  }
  /* something was made better: look there, and let it shine */
  const look = k => (glide = middle(k)[0] - cam.w / 2);
  function shine(k) {
    const [x, y] = middle(k);
    look(k);
    for (let i = 0; i < 34; i++) {
      const a = i * 2.4,
        v = 60 + (i % 5) * 34;
      drops.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 90, t: 0.9 + (i % 4) * 0.12, r: 1.6 + (i % 3), col: ['#ffe28a', '#fff6d8', '#a5e8ff'][i % 3] });
    }
  }

  /* ---------- Tobi ---------- */
  let tobi = null, // on the raft: { at, from, x, to, say, stay }
    fallen = null, // a tarp on its way down: { at, plot }
    dark = 0, // the short night in which he works
    site = null, // a place chosen for a building, before he is asked: { k, c }
    asking = null; // whose card opens as soon as the finger is up
  const SAYS = {
    wheel: ['Hm. Water wants to help. You only have to let it.', 'Copper. Good. Wood alone would not last the winter.', 'A stone that turns. Your flour will taste of the sea.', 'So she turns at anchor too. Hold on to your hat.', 'A clock for a wheel. Wren would have laughed.'],
    house: ['A house for something with feathers. Small door, then.', 'A goat? She will eat my plans.', 'Moss. It comes by itself if you leave it alone.', 'High up, dry, one round window. Rabbits are easy.', 'Little ones. I will sand the corners twice.'],
    stall: ['A table that folds. It wobbles. They all wobble.', 'A roof. People stay longer under a roof.', 'A board, so they can tell you what they want.', 'Somebody to mind it. Good. You look tired.', 'Lamps. The whole quay will come and see.'],
    hut: ['Four walls. What is it for? No. Do not tell me.'],
    trough: ['You feed them by hand every day. I could build you a trough.', 'Longer. They will stand in a row, you will see.', 'A mouth for the gutter, a loft for the sacks. You only pet them now.'],
    net: ['You keep reaching over the rail. A net would do it.', 'Three at once. Then you want to see what they are.', 'Iron, a hoop, two chains. Pull your lever, and up it comes.'],
    table: ['People keep coming to eat. They could use a table.', 'Three chairs. Now they will talk to each other.', 'Copper trays for the pots, and lanterns. You cook, they find it.'],
    boom: ['Two in a bag, four trips. I could build you a boom.', 'Six at a time. And a winch, for your back.', 'It reaches into your gutter now. It only takes what is on the flag.'],
    great: ['That is a lot of wheel. Hm. Yes. Let us.'],
  };
  const MORNING = 'Go on, pull it off yourself. That part is yours.';
  function visit(k, say, there) {
    const [a, b] = plot(k),
      x = Math.min((a + b) / 2 + (k === 'wheel' ? 0 : 20), 27 * CW),
      door = 28.4 * CW;
    tobi = { at: now, x, door, walk: there ? 0 : Math.min(2.2, Math.max(0.5, (door - x) / 330)), stay: Math.max(2.6, say.length / 14), say };
  }
  function bubble(s, x, y) {
    const lines = [''];
    c.font = '700 12px Georgia,serif';
    for (const w of s.split(' ')) c.measureText(lines.at(-1) + w).width > 158 ? lines.push(w + ' ') : (lines[lines.length - 1] += w + ' ');
    const l = Math.max(...lines.map(q => c.measureText(q).width)) + 18,
      h = lines.length * 15 + 11,
      m = Math.max(cam.x + l / 2 + 6, Math.min(cam.x + cam.w - l / 2 - 6, x));
    box(m - l / 2, y - h, l, h, '#fffaf0', 9, 2);
    c.beginPath();
    c.moveTo(x - 6, y - 1.5);
    c.lineTo(x, y + 8);
    c.lineTo(x + 6, y - 1.5);
    c.fillStyle = '#fffaf0';
    c.fill();
    c.strokeStyle = INK;
    c.lineWidth = 2;
    c.stroke();
    c.fillStyle = INK;
    c.textAlign = 'center';
    lines.forEach((q, i) => c.fillText(q.trim(), m, y - h + 17 + i * 15));
  }
  function drawTobi() {
    if (!tobi) return;
    const s = now - tobi.at,
      { walk, stay, x, door } = tobi,
      go = Math.min(2.2, Math.max(0.5, (door - x) / 330));
    if (s < 0) return;
    if (s > walk + stay + go) return (tobi = null);
    if (s < walk) person(0, door + (x - door) * (s / walk), BASE[0] + 3, -1, true, s * 4);
    else if (s < walk + stay) (person(0, x, BASE[0] + 3, -1, false), bubble(tobi.say, x, BASE[0] - 92));
    else person(0, x + (door - x) * ((s - walk - stay) / go), BASE[0] + 3, 1, true, (walk + stay + go - s) * 4);
  }
  /* what he will need lies ready in the evening; in the morning the tarp hangs over it */
  function works() {
    const o = W.order;
    if (o && !o.done) {
      const [a, b, y, z] = plot(o.k, o.c);
      if (o.kind) {
        c.setLineDash([7, 6]);
        c.lineDashOffset = calm ? 0 : -now * 8;
        c.beginPath();
        c.roundRect(a + 6, y + 8, b - a - 12, z - y - 9, 8);
        c.fillStyle = '#fff6d822';
        c.fill();
        c.strokeStyle = '#fff6d8';
        c.lineWidth = 2.4;
        c.stroke();
        c.setLineDash([]);
      }
      const x = o.k === 'wheel' ? 24 * CW : (a + b) / 2;
      art('stack', x, BASE[0] + 1, { z: 1.15 });
      if (!tobi) words_('Tonight', x, BASE[0] - 44, 13);
    }
    if (o?.done) tarp(plot(o.k, o.c), 0);
    if (fallen) {
      const q = (now - fallen.at) / 0.9;
      if (q >= 1) fallen = null;
      else tarp(fallen.plot, q);
    }
  }
  /* the tarp of the game, and its fall (js/day.js) */
  function tarp([a, b, y, z], q) {
    if (!ok(pictures.tarp)) return;
    const w = b - a,
      h = z - y;
    if (!q) {
      for (const x of [a + 5, b - 5]) (line(x, y + 4, x, z, INK, 7), line(x, y + 4, x, z, '#8d6238', 4.4));
      c.drawImage(pictures.tarp, a - 5, y - h * 0.08, w + 10, h * 1.08);
      if (tobi) return; // he points at it himself
      const m = (a + b) / 2,
        d = calm ? 0 : Math.sin(now * 3.4) * 4;
      c.beginPath();
      for (const [u, v] of [[-7, -22], [7, -22], [7, -9], [15, -9], [0, 8], [-15, -9], [-7, -9]]) c.lineTo(m + u, y - 14 + d + v); // prettier-ignore
      c.closePath();
      c.fillStyle = '#ffd257';
      c.fill();
      c.strokeStyle = INK;
      c.lineWidth = 2.4;
      c.stroke();
      return;
    }
    const high = h * (1 - q * 0.8);
    c.globalAlpha = Math.min(1, (1 - q) * 2.2);
    c.drawImage(pictures.tarp, 0, 60, 825, 414, a + 6 * q, z - high + 20 * q, w, high - 20 * q);
    c.globalAlpha = 1;
  }
  const onTarp = p => {
    if (!W.order?.done) return false;
    const [a, b, y, z] = plot(W.order.k, W.order.c);
    return p.x > a - 6 && p.x < b + 6 && p.y > y - 40 && p.y < z + 6;
  };
  function haul() {
    const at = plot(W.order.k, W.order.c),
      o = W.unveil();
    fallen = { at: now, plot: at };
    tobi = null;
    shine(o.k);
    for (let i = 0; i < 26; i++) drops.push({ x: at[0] + ((at[1] - at[0]) * i) / 26, y: at[3] - 4, vx: Math.random() * 80 - 40, vy: -30 - Math.random() * 50, t: 0.6, r: 2.4, col: '#e8d2a6' });
    tone(130, 0.35, 0.12, 'triangle');
    [0, 4, 7, 12].forEach((n, i) => tone(392 * 2 ** (n / 12), 0.6, 0.07, 'triangle', 0.25 + i * 0.11));
    const list = o.part ? FLOW.PARTS.find(q => q.k === o.part) : { wheel: FLOW.WHEEL, house: FLOW.HOUSE, stall: FLOW.STALL, hut: FLOW.HUT, ...FLOW.CRAFT }[o.k][o.to],
      gifts = Object.entries(W.gift).filter(q => q[1]);
    if (o.k === 'house' && o.to === 1) visitor = { at: now + 0.6, x: at[0] + 90, who: 2, k: 'heart' }; // Mira brings the Puffhen
    note(o.k === 'house' ? (o.to === 1 ? 'Mira brings the Puffhen. Tap her every day, and look for her egg in the morning.' : `${list.who} moved in. Pet them every day.`) : (gifts.length ? 'The green cards below came with it: set them on the raft.' : list.gives));
    if (gifts.length) reveal = gifts[0][0];
    tray();
    hud();
    keep();
  }
  let reveal = null; // a card that the tray should bring into sight
  const wheelMid = () => [24 * CW, Y.water + 24];
  function wheel() {
    if (W.raft !== 'whole') return;
    const [x, y] = wheelMid();
    if (!W.level) {
      c.globalAlpha = 0.32 + (calm ? 0 : Math.sin(now * 2.4) * 0.1);
      art('wheel', x, y);
      c.globalAlpha = 1;
      if (W.order) return;
      words_(`Water wheel, ${FLOW.WHEEL[1].price} coins`, x, y - 8, 13); // one line, so that the note below never covers the price
      return;
    }
    if (W.level >= 5) glow(x, y, 74, '255,214,110', 0.3);
    art(W.level >= 3 ? 'wheel_copper' : 'wheel', x, y, { a: spin });
    for (let i = 0; i < W.level; i++) star(x - (W.level - 1) * 6 + i * 12, y + 54, 5, '#ffd257');
    if (calm) return;
    /* it lifts water on one side and throws it off on the other */
    for (let i = 0; i < 10; i++) {
      const t = (now * 0.9 + i / 10) % 1,
        a = i * 1.9;
      disc(x + 40 + Math.sin(a) * 6 + t * 13, y - 20 - Math.sin(t * Math.PI) * (13 + (i % 3) * 5) + t * 16, 1.8 * (1 - t * 0.5), '#d9f6ffdd');
      if (i < 7) disc(x - 36 - t * 26 - i, y + 8 + Math.sin(a) * 16 - t * 16, 1 + (i % 3) * 0.6, '#eafcff77');
    }
  }
  /* what the wheel drives: a copper pipe to every barrel, and a belt to every machine; a shared belt turns slower, and that is all one needs to see */
  function drive() {
    if (!W.level) return;
    const [x, y] = wheelMid(),
      low = Y.deck + 9;
    const belt = (tx, ty, on) => {
      c.lineJoin = 'round';
      for (const [col, w] of [
        [INK, 5],
        ['#8f6a4a', 3.4],
      ]) {
        c.beginPath();
        c.moveTo(x, y);
        c.lineTo(x, low);
        c.lineTo(tx, low);
        c.lineTo(tx, ty);
        c.strokeStyle = col;
        c.lineWidth = w;
        c.stroke();
      }
      if (!on) return;
      c.setLineDash([4, 9]);
      c.lineDashOffset = -spin * 22;
      c.strokeStyle = '#f3dcab';
      c.lineWidth = 1.6;
      c.stroke();
      c.setLineDash([]);
    };
    for (const t of W.things) {
      if (t.k === 'tank')
        pipe(
          [
            [x, y],
            [x, low],
            [t.c * CW + 30, low],
            [t.c * CW + 30, BASE[t.s] - 46],
          ],
          !W.off.pump,
        );
      else if (t.k === 'chain') belt(t.c * CW + CW / 2, low, !W.off.chain);
      else if (t.k === 'mill' || t.k === 'presser' || t.k === 'post') belt(t.c * CW + 5, t.k === 'post' ? Y.deck : GUT[0], !(t.k === 'mill' && W.off.mill));
    }
    if (W.parts.shaft) {
      line(2 * CW, low, x, low, INK, 9);
      line(2 * CW, low, x, low, '#8d6238', 6.6);
      line(2 * CW, low - 1.8, x, low - 1.8, '#d29a5c', 1.6);
      for (let q = 3; q < 23; q += 4) art('gear', q * CW, low, { a: spin * (q % 8 === 3 ? 2 : -2), z: 0.78 });
    }
  }

  /* ---------- the farm ---------- */
  /* the Puffhen of the game, joined from the same parts and in the same way (js/hen.js) */
  const BOX = 56;
  const henPart = (n, x = 0, y = 0, turn = 0, px = 0, py = 0) => {
    c.save();
    c.translate(x + px, y + py);
    c.rotate(turn);
    c.drawImage(pictures.hen, n * BOX * 3, 0, BOX * 3, BOX * 3, -px, -py, BOX, BOX);
    c.restore();
  };
  function eye(x, y, glad) {
    c.strokeStyle = '#2a1a22';
    c.lineWidth = 1.2;
    c.lineCap = 'round';
    if (glad || (now * 0.31) % 1 < 0.03) {
      c.beginPath();
      if (glad) c.arc(x, y + 1.2, 2.3, Math.PI * 1.1, Math.PI * 1.9);
      else c.arc(x, y - 0.6, 2.2, Math.PI * 0.1, Math.PI * 0.9);
      c.stroke();
      return;
    }
    disc(x, y, 1.95, '#2a1a22');
    disc(x + 0.7, y - 0.8, 0.7, '#fffaf0');
  }
  function hen(x, y, dir, walk, glad) {
    if (!ok(pictures.hen)) return;
    const step = calm ? 0 : now * 9,
      s = Math.sin(step) * walk,
      peck = !walk && !calm ? Math.max(0, Math.sin(now * 1.1)) ** 6 * (0.5 + 0.5 * Math.sin(now * 13)) : 0,
      breath = calm ? 0 : Math.sin(now * 2.6) * 0.4;
    c.save();
    c.translate(x, y);
    c.scale(dir * 0.5, 0.5); // she reaches the goat's knee
    c.translate(-27, -52);
    for (const [q, w] of [
      [3, 1],
      [-4, -1],
    ])
      henPart(4, q, 19 - Math.max(0, s * w) * 2.5, -s * w * 0.55, 28, 20);
    if (glad) {
      henPart(2, -1, -10.5 + breath);
      henPart(1, 0, breath * 0.6);
      c.fillStyle = '#f0913c';
      c.strokeStyle = '#7a3c1c';
      c.lineWidth = 1.2;
      c.beginPath();
      c.ellipse(47, 27.4, 3.9, 2.3, 0.1, 0, 7);
      c.fill();
      c.stroke();
      eye(38.6, 24, true);
      return c.restore();
    }
    c.translate(27, 40);
    c.rotate(peck * 0.3 + 0.05 * s);
    c.translate(-27, -40 - Math.abs(Math.cos(step)) * walk * 1.6 + breath);
    henPart(0);
    c.save();
    c.translate(33.5 + walk * 1.8 * Math.sin(step * 2), 33);
    c.rotate(peck * 1.15);
    c.translate(-26, -42);
    henPart(2);
    eye(31.5, 27, false);
    c.restore();
    henPart(3, -4, 2, -0.1 * Math.abs(s) + breath * 0.03, 34, 22);
    c.restore();
  }
  function goat(x, y, dir, walk, glad) {
    const s = calm ? 0 : Math.sin(now * 7) * walk,
      chew = calm ? 0 : Math.sin(now * 5) * 0.03,
      nod = walk || calm ? 0 : Math.max(0, Math.sin(now * 0.7)) ** 4 * 0.5;
    c.save();
    c.translate(x, y);
    c.scale(dir * 0.94, 0.94);
    for (const [q, w] of [
      [-11, 1],
      [9, -1],
      [-15, -1],
      [13, 1],
    ])
      art('goat_leg', q, -16, { a: s * w * 0.4 });
    art('goat_body', 0, -4 - Math.abs(s) * 1.2);
    art('goat_head', 14, -27 - Math.abs(s) * 1.2, { a: chew + nod + (glad ? -0.12 : 0) });
    c.restore();
  }
  function snail(x, y, dir, walk, glad) {
    const s = calm ? 0 : Math.sin(now * 2.2);
    c.save();
    c.translate(x, y);
    c.scale(dir * (0.6 + s * 0.024 * walk), 0.6 - s * 0.02 * walk);
    art('snail_body', 0, 0);
    art('snail_shell', -4, -4, { a: s * 0.04 + (glad ? Math.sin(now * 4) * 0.06 : 0) });
    c.restore();
  }
  function rabbit(x, y, dir, walk, glad) {
    const q = calm ? 0 : Math.max(0, Math.sin(now * 5.5)) * walk,
      twitch = calm ? 0 : Math.max(0, Math.sin(now * 1.7)) ** 12 * Math.sin(now * 30) * 0.05;
    c.save();
    c.translate(x, y - q * 5);
    c.scale(dir * 0.45, 0.45);
    c.rotate(-Math.cos(now * 5.5) * 0.12 * walk);
    art('rabbit_body', 0, 0, { tall: 1 + q * 0.06 });
    art('rabbit_head', 10, -20, { a: twitch + (glad ? -0.1 : 0) });
    c.restore();
  }
  const DOES = [null, hen, goat, snail, rabbit];
  /* each walks a little and stands a little: where it is, which way it looks, and whether it walks */
  const HOME = [0, [20, 14], [136, 7], [194, 4], [246, 8]],
    TOP = [0, 40, 70, 40, 42]; // how high over each its sign floats
  /* what the animals left: { x, y, k, n, f }. It floats over the one who gave it, and only when it is taken she asks for her pat */
  function gifts() {
    const h = W.coop(),
      L = [];
    for (const f of W.finds) {
      const l = FLOW.HOUSE.findIndex(q => q?.gives === f.k),
        mine = h && l > 0 && l <= W.house,
        x = mine ? animalX(h, l) : (f.c + 0.5) * CW,
        was = L.find(q => q.k === f.k && q.x === x);
      if (was) was.n++;
      else L.push({ x, y: BASE[0] - (mine ? TOP[l] : 12), l: mine ? l : 0, k: f.k, n: 1, f });
    }
    return L;
  }
  function stroll(l) {
    if (stay.l === l && stay.t > now) return { ...stay.x, walk: 0 };
    const [m, r] = HOME[l],
      u = (now * [0, 0.09, 0.07, 0.035, 0.08][l] + l * 0.31) % 1,
      leg = u < 0.32 ? u / 0.32 : u < 0.5 ? 1 : u < 0.82 ? 1 - (u - 0.5) / 0.32 : 0;
    if (calm) return { x: m, dir: 1, walk: 0 };
    return { x: m - r + 2 * r * leg, dir: u < 0.5 ? 1 : -1, walk: (u < 0.32 || (u >= 0.5 && u < 0.82)) && !W.animals[l] ? 1 : 0.0001 };
  }
  const animalX = (t, l) => guests_[l]?.x ?? t.c * CW + stroll(l).x;
  /* ---------- the night's meal: whoever was petted stands at the trough in the first light and eats, a sack drops for every bite, and then they walk home.
     FLOW has counted it all already; here it is only shown ---------- */
  const BITE = 0.75; // seconds for one of them
  let guests_ = {}, // who is not at home: l → { x, dir, walk, to, until }
    feasts = [], // { id, n, ate, at }: at a trough, from this moment on
    munch = null; // who eats out of his hand: { l, k, t }
  const MOUTH = [0, [13, 17], [22, 24], [17, 6], [9, 14]]; // from the feet of each to its mouth
  const FED = f => f.at + f.ate.length * BITE;
  function feastFrom(e) {
    const t = byId(e.id),
      h = W.coop();
    if (!t || !h) return 0;
    const at = now + (dark > 0 || W.day > 0 ? (calm ? 0.2 : 1.1) : 0),
      s = Math.sign(h.c + 3 - t.c - 1) || 1,
      edge = (t.c + (s > 0 ? 2 : 0)) * CW - (sacksTo(t) === s ? s * 30 : 0); // the trough itself stands away from the sacks
    feasts.push({ id: e.id, ate: e.ate, who: e.who, at });
    [...new Set(e.who)].forEach((l, i) => {
      if (guests_[l]) return;
      const stop = edge + s * (i * 25 - 8);
      guests_[l] = { x: stop, dir: -s, walk: 0, s, at: e.id, until: at + e.ate.length * BITE + 0.5 };
    });
    return at - now + e.ate.length * BITE + 0.35;
  }
  function eating(dt) {
    feasts = feasts.filter(f => now < FED(f) + 0.2 && byId(f.id));
    const h = W.coop();
    for (const [l, q] of Object.entries(guests_)) {
      if (now < q.until) continue;
      if (!h) {
        delete guests_[l];
        continue;
      }
      const to = h.c * CW + stroll(+l).x,
        d = to - q.x;
      q.walk = 1;
      q.dir = Math.sign(d) || 1;
      q.x += clamp(d, -120 * dt, 120 * dt);
      if (Math.abs(d) < 3 || calm) delete guests_[l];
    }
    if (munch && now > munch.t) munch = null;
  }
  /* what still lies in the trough, and how many sacks stand there by now */
  const eaten = t => {
    const f = feasts.find(f => f.id === t.id);
    return f ? { left: f.ate.slice(clamp(Math.floor((now - f.at) / BITE) + 1, 0, f.ate.length)), gone: clamp(Math.floor((now - f.at) / BITE + 0.35), 0, f.ate.length), f } : { left: [], gone: 0 };
  };
  const animal = (l, x, dir, walk, glad) => (shade(x, BASE[0] + 0.5, [0, 10, 20, 15, 10][l]), DOES[l](x, BASE[0] + (l === 1 ? 1 : 0), dir, walk, glad));
  /* a bite at its mouth, smaller and smaller, and crumbs */
  function bite(l, x, dir, k, part) {
    const [a, b] = MOUTH[l];
    icon(k, x + dir * a, BASE[0] - b, 15 * (1 - part * 0.75));
    if (!calm) for (let i = 0; i < 3; i++) disc(x + dir * a + Math.sin(i * 2.4 + now * 3) * 5, BASE[0] - b + 4 + ((part * 3 + i / 3) % 1) * 12, 1.1, '#f0c860');
  }
  function drawGuests() {
    for (const [l, q] of Object.entries(guests_)) {
      const f = feasts.find(f => f.id === q.at),
        i = f ? Math.floor((now - f.at) / BITE) : -1,
        eats = f && now >= f.at && f.who[i] === +l;
      animal(+l, q.x, q.dir, q.walk && !calm ? 1 : 0, true);
      if (eats) bite(+l, q.x, q.dir, f.ate[i], ((now - f.at) / BITE) % 1);
    }
  }
  /* where the sacks are: 1 to the right, -1 to the left. At level 3 on the side of the gutter that leads away, before that on the far side of the animals */
  function sacksTo(t) {
    if (t.id < 0) return -1;
    const h = W.coop(),
      far = h && h.c + 3 < t.c + 1 ? 1 : -1,
      F = W.solve();
    if (W.craftOf('trough').lvl < 3) return far;
    for (const [d, q] of [[-1, t.c - 1], [1, t.c + 2]]) { // prettier-ignore
      const g = F.fed.get('0,' + q);
      if (g?.by === 'water') return g.dir === d ? d : -d;
    }
    return far;
  }
  /* the trough of a Grower: small, long, and at last with a mouth for the gutter and a loft for the sacks */
  function feeder(t, x, y) {
    const l = W.craftOf('trough').lvl || 1,
      m = x + CW,
      d = sacksTo(t),
      flip = d > 0,
      b = jolt(t),
      e = eaten(t),
      wait = t.id < 0 ? 0 : flights.filter(f => f.trough === t.id && f.wait > 0).length,
      sacks = Math.max(0, (t.sacks || 0) + wait - (e.f ? e.f.ate.length - e.gone : 0)),
      list = [...e.left, ...t.inside.slice(0, Math.max(0, t.inside.length - (t.id < 0 ? 0 : flying(t.id)))).map(g => g.k)].slice(0, 3),
      side = q => m - d * q; // the goods' side is plus
    art(`trough${l}_back`, m, y, { flip });
    list.forEach((k, i) => icon(k, side(l < 2 ? 12 : [0, 15, 30][i]), y - (l < 2 ? 24 : 27) + b * 3, 19, [-0.2, 0.25, 0.1][i]));
    art(`trough${l}_front`, m, y, { flip });
    for (let i = 0; i < Math.min(3, sacks); i++) l > 2 ? icon('compost', side(-28 + (i - 1) * 11), y - 74 + i * 0.8, 19) : icon('compost', side(-30 + (i === 1 ? 11 : 0)), y - 10 - (i > 1 ? 13 : 0), 21);
    if (t.id < 0) return;
    if (sacks && !wait && !e.f) ready_(side(-29), y - (l > 2 ? 96 : 38), 'compost', sacks, 0.8);
    if (!list.length && !e.f && !sacks) wants(side(l < 2 ? 12 : 15), y - (l > 2 ? 76 : 46), W.coop() ? [FLOW.FEED[Math.floor(now / 2.4) % FLOW.FEED.length]] : ['puffhen'], 0.9);
  }
  function coopBox(t, x, y) {
    /* the house of the game, without its churn: the churn is a thing of its own here */
    if (ok(pictures.coop)) {
      const z = 0.6;
      shade(x + 48, y, 42);
      c.drawImage(pictures.coop, 0, 0, 146 * 3, 450, x + 2, y - 146 * z, 146 * z, 150 * z);
    }
    /* each has a home of its own: the goat under thatch, the snail at the basin, the rabbit under its loft */
    if (W.house >= 2) (art('goat_home', x + 136, y - 1, { z: 0.98 }), art('gate', x + 102, y));
    if (W.house >= 3) (art('moss', x + 196, y - 1, { z: 0.72 }), art('gate', x + 171, y));
    if (W.house >= 4) (art('hutch', x + 251, y - 1, { z: 0.78 }), art('gate', x + 222, y));
    if (W.house >= 5) {
      lantern(x + 57, y - 64);
      const s = stroll(1);
      for (const [d, z] of [[24, 0.5], [40, 0.42]]) { // prettier-ignore
        c.save();
        c.translate(x + s.x - s.dir * d, y + 1);
        c.scale(z, z);
        hen(0, 0, s.dir, s.walk, true);
        c.restore();
      }
    }
    for (let i = 0; i < Math.min(5, Math.floor(W.hearts / 4)); i++) icon('heart', x + 24 + i * 11, y - 96, 12);
    for (let l = Math.min(4, W.house); l >= 1; l--) {
      const s = stroll(l),
        q = x + s.x,
        glad = W.animals[l];
      if (t.id >= 0 && guests_[l]) continue; // at the trough
      shade(q, y + 0.5, [0, 10, 20, 15, 10][l]);
      DOES[l](q, y + (l === 1 ? 1 : 0), s.dir, s.walk >= 1 ? 1 : 0, glad);
      if (t.id >= 0 && munch?.l === l) bite(l, q, s.dir, munch.k, 1 - (munch.t - now) / 1.3);
      /* once he has petted it he may feed it: shown until he has done it for the first time */
      else if (t.id >= 0 && glad && !W.stats.fed && !W.guest && !W.stage) wants(q, y - TOP[l], [W.crop() || 'radish'], 0.9);
      if (!glad && !W.finds.some(f => f.k === FLOW.HOUSE[l].gives)) wants(q, y - TOP[l], ['heart'], 0.9); // a pat, please
    }
  }
  const MADE_OF = { egg: 'custard', milk: 'butter', slime: 'soap', wool: 'cloth' };
  function machineBox(t, x, y) {
    const inside = t.inside.length,
      work = inside && !calm,
      done = Math.max(0, t.n - flying(t.id)),
      b = jolt(t);
    shade(x + 23, y, 20);
    c.save();
    c.translate(x + 23, y);
    c.scale(1 + b * 0.05, 1 - b * 0.08);
    c.rotate(work && t.k !== 'loom' ? Math.sin(now * 9) * 0.012 : 0);
    if (t.k === 'churn') {
      if (ok(pictures.coop)) {
        c.drawImage(pictures.coop, 148 * 3, 72 * 3, 84 * 3, 78 * 3, -24, -42, 48, 44.6);
        c.save();
        c.translate(4, -21.6);
        c.scale(0.62, 0.62);
        c.rotate(work ? now * 4 : 0.5);
        if (ok(pictures.crank)) c.drawImage(pictures.crank, -6, -20, 26, 26);
        c.restore();
      }
    } else if (t.k === 'jar') (c.scale(0.78, 0.78), art(inside || done ? 'jar_full' : 'jar', -23, 0));
    else if (t.k === 'soap') {
      art('soap', -23, 0);
      if (work)
        for (let i = 0; i < 4; i++) {
          const q = (now * 0.5 + i / 4) % 1;
          disc(-12 + i * 8 + Math.sin(now * 2 + i) * 3, -34 - q * 20, 3 - q, `rgba(236,226,255,${0.9 * (1 - q)})`, 0);
        }
    } else art(inside || done ? 'loom_full' : 'loom', -23, 0);
    c.restore();
    const up = below(t) ? RAIL - 8 : y - 56,
      z = below(t) ? 0.82 : 1,
      may = K[t.k].holds.filter(q => t.k !== 'churn' || q === 'egg' || W.house > 1);
    if (done) ready_(x + 23, below(t) ? up : y - 54, t.last, done, z);
    else if (inside) {
      works_(x + 23, up, t.k === 'jar' ? 'jam' : MADE_OF[t.inside[0].k], undefined, z);
      if (inside > 1) over?.push(() => badge(inside, x + 23 + 10 * z, up + 8 * z));
    } else if (t.id >= 0) wants(x + 23, up, [may[Math.floor(now / 2.4) % may.length]], z);
  }
  const POSES = { sit: 7, low: 8, bite: 9 };
  function person(row, x, y, dir, walk, a = 1, pose) {
    const p = pictures.folk;
    if (!ok(p) || a <= 0) return;
    const f = pose ? POSES[pose] : walk && !calm ? 1 + (Math.floor(now * 10) % 6) : 0,
      z = 0.66;
    c.save();
    c.globalAlpha *= Math.min(1, a);
    shade(x, y, 14);
    c.translate(x, y);
    c.scale(dir, 1);
    c.drawImage(p, f * 124, row * 256, 124, 256, -31 * z, -122 * z, 62 * z, 128 * z);
    c.restore();
  }
  /* ---------- the long table: FLOW has counted who eats what; here they come, sit down, eat, pay, and go ---------- */
  const SEATS = [-47, -6, 35], // the chairs, from the middle of the table
    COME = 1.7,
    MEAL = 5.2,
    LEAVE = 1.5;
  let diners = [], // { id, seat, k, v, first, who, at, up }: up is when they rise again
    host_ = null; // whoever stands on the raft in the evening and would like a dish: { x, at, who, k, fed }
  const seatOf = (t, i) => (W.room(t) < 2 ? 1 : i % 3);
  function sitDown(e) {
    const t = byId(e.id);
    if (!t) return;
    const wait = flights.filter(f => f.into === e.id).length ? 1.1 : 0.2,
      many = e.ate.length + e.from,
      warm = new Set([...diners.filter(d => d.id === e.id).map(d => d.k), ...e.ate.map(g => g.k)]).size > 2;
    e.ate.forEach((g, i) => {
      const at = now + wait + i * 0.8;
      diners.push({ id: e.id, seat: seatOf(t, e.from + i), k: g.k, v: g.v, first: g.v > FLOW.VALUE[g.k] * 1.3, who: 1 + (guest++ % 4), at, up: at + COME + MEAL + (warm ? 5 + (many - i) * 0.4 : 0), warm });
    });
    if (warm) for (const d of diners) if (d.id === e.id && d.up > now) ((d.warm = true), (d.up = Math.max(d.up, now + wait + COME + MEAL + 4)));
    if (!W.stats.dined) ((W.stats.dined = 1), note('The lamps are lit, and somebody sits down at your table.'));
  }
  function dining() {
    diners = diners.filter(d => now < d.up + LEAVE && byId(d.id));
    for (const d of diners)
      if (!d.paid && now > d.at + COME + MEAL) {
        d.paid = true;
        const x = (byId(d.id).c + 1.5) * CW + SEATS[d.seat];
        words.push({ s: '+' + d.v + (d.first ? ' ♥' : ''), k: d.k, x, y: BASE[0] - 84, t: 1.6 });
        coin();
      }
  }
  function longTable(t, x, y) {
    const l = W.craftOf('table').lvl || 1,
      m = x + 1.5 * CW,
      b = t.id < 0 ? 0 : jolt(t),
      here = t.id < 0 ? [] : diners.filter(d => d.id === t.id),
      late = t.id < 0 ? 0 : Math.min(t.inside.length, flying(t.id)),
      list = t.inside.slice(0, t.inside.length - late).map(g => g.k),
      warm = here.some(d => d.warm && now > d.at + COME),
      free = [0, 1, 2].slice(l < 2 ? 1 : 0, l < 2 ? 2 : 3).filter(i => !here.some(d => d.seat === i && now < d.at + COME + MEAL)),
      top = y - 26 + b * 2;
    art(`long${l}_back`, m, y);
    if (l > 2) {
      c.beginPath();
      c.moveTo(m - 66, y - 88);
      c.quadraticCurveTo(m, y - 74, m + 66, y - 88);
      c.strokeStyle = INK;
      c.lineWidth = 1.4;
      c.stroke();
    }
    for (const d of here) {
      const s = now - d.at,
        q = m + SEATS[d.seat] + 5,
        away = now - d.up;
      if (s < 0) continue;
      if (calm ? s < COME : s < COME) person(d.who, q + (calm ? 0 : 118 * (1 - s / COME)), y - 1, -1, true, s * 3);
      else if (away > 0) person(d.who, q - (calm ? 0 : 105 * (away / LEAVE)), y - 1, -1, true, (LEAVE - away) * 3);
      else person(d.who, q, y - (d.who === 3 ? 19 : 7), 1, false, 1, now > d.at + COME + MEAL || calm ? 'sit' : (s - COME) % 1.05 > 0.55 ? 'bite' : 'low');
    }
    art(`long${l}_front`, m, y);
    /* what stands before each of them grows less with every bite */
    for (const d of here) {
      const e = (now - d.at - COME) / MEAL;
      if (e < 1) icon(d.k, m + SEATS[d.seat] + 15, top - 4, 18 * (e < 0 ? 1 : 1 - 0.4 * e));
      if (e > 0 && e < 1 && !calm) warmth(m + SEATS[d.seat] + 15, top - 12, d.seat, 1 - e);
    }
    list.slice(0, free.length).forEach((k, i) => icon(k, m + SEATS[free[i]] + 4, top - 5, 20));
    const lamps = l > 2 ? [[-44, -76], [0, -72], [44, -76]] : [[l < 2 ? 22 : 56, -32]]; // prettier-ignore
    for (const [a, h] of lamps) {
      if (dusk > 0.3) lights.push([m + a, y + h + 4, warm ? 40 : 26]);
      glow(m + a, y + h, warm ? 24 : 15, '255,214,120', warm ? 0.6 : 0.35);
      if (ok(pictures.lamp)) c.drawImage(pictures.lamp, m + a - 5, y + h - 6, 10, 11.4);
    }
    if (t.id >= 0 && !list.length && !late && !here.length) wants(m - 6, y - 60, [FLOW.MENU[Math.floor(now / 2.4) % FLOW.MENU.length]], 0.9);
  }
  /* ---------- the cargo boom: a mast, a net, and a flag with what was ordered ---------- */
  let hauls = [], // goods on their way from a net or his bag into the boat: { k, x, y, at }
    landed = null, // she has come in: { at, to }
    asks = null; // whoever stands on the raft by day and asks for two things: { x, at, who }
  const flagUp = {}, // when a flag was last run up
    HAUL = 1.1;
  /* the towns of what is loaded, or already under way */
  const whereTo = () => [...new Set((W.trip ? W.trip.load : loaded().map(t => t.order)).map(o => o.to))].join(' and ');
  const sailWord = () => (loaded().length > 1 ? 'Sail both over' : `Sail it to ${whereTo()}`);
  const loaded = () => W.things.filter(t => t.k === 'boom' && W.full(t));
  const MANY = { radish: 'radishes', potato: 'potatoes', sunflower: 'sunflowers', clam: 'clams', fig: 'figs', egg: 'eggs', eel: 'eels', stew: 'fish stews', chowder: 'clam chowders', soup: 'radish soups' };
  const some = want => Object.entries(want).map(([k, n]) => `${n} ${(n > 1 && MANY[k]) || called(k).toLowerCase()}`).join(' and '); // prettier-ignore
  const brought = e => `${e.load.map(o => `${o.to[0].toUpperCase() + o.to.slice(1)} got its ${some(o.want)}.`).join(' ')}`;
  function sailSign(x, y) {
    glow(x, y, 22, '255,224,120', 0.75);
    disc(x, y, 11.5, '#ffd257', 1.6);
    c.beginPath();
    c.moveTo(x - 7, y + 2.6);
    c.lineTo(x + 7, y + 2.6);
    c.lineTo(x + 4.4, y + 6.6);
    c.lineTo(x - 4.4, y + 6.6);
    c.closePath();
    c.fillStyle = '#a9653a';
    c.fill();
    c.beginPath();
    c.moveTo(x - 0.4, y - 7.6);
    c.lineTo(x + 6, y + 1);
    c.lineTo(x - 0.4, y + 1);
    c.closePath();
    c.fillStyle = '#fffaf0';
    c.fill();
    c.strokeStyle = INK;
    c.lineWidth = 1.1;
    c.stroke();
    line(x - 0.4, y - 8, x - 0.4, y + 2.6, INK, 1.2);
  }
  function cargoBoom(t, x, y) {
    const l = W.craftOf('boom').lvl || 1,
      m = x + CW,
      b = t.id < 0 ? 0 : jolt(t),
      late = t.id < 0 ? 0 : Math.min(t.inside.length, flying(t.id)),
      list = t.inside.slice(0, t.inside.length - late).map(g => g.k),
      size = t.order ? W.size(t.order) : 0,
      full = size && list.length >= size,
      r = l < 2 ? 1 : 2,
      sx = m + (l < 2 ? 10 : 15);
    shade(m, y, 42);
    art(`boom${l}_back`, m, y);
    c.save();
    c.translate(sx, y - 48);
    c.rotate((calm || t.id < 0 ? 0 : Math.sin(now * 1.1 + t.c) * (W.sail ? 0.06 : 0.025)) + b * 0.05);
    c.translate(0, 14 + b * 2 - (full && !calm ? 2 + Math.sin(now * 2.2) * 0.8 : 0));
    if (full) glow(0, 12, 34, '255,226,130', 0.6);
    art(`sling${r}_back`, 0, 0);
    const heap = () => list.forEach((k, i) => (l < 2 ? icon(k, i * 11 - (list.length - 1) * 5.5, 11, 16) : icon(k, [-9, 9, 0, -16, 16, 0][i], [17, 17, 19, 8, 8, 6][i], 19)));
    heap();
    art(`sling${r}_front`, 0, 0);
    /* once more before the meshes, so that one can tell them apart */
    c.globalAlpha *= 0.55;
    heap();
    c.restore();
    const flag = () => {
      const up = calm || !flagUp[t.id] ? 1 : Math.min(1, (now - flagUp[t.id]) / 0.8),
        fy = y - 85 + (1 - up) * 26;
      if (t.order) {
        c.save();
        c.translate(m - 27, fy);
        c.transform(1, calm ? 0 : Math.sin(now * 2.6 + t.c) * 0.05, 0, 1, 0, 0);
        art('flag', 0, 0);
        const L = Object.keys(t.order.want);
        L.forEach((k, i) => icon(k, L.length > 1 ? 9 + i * 14 : 16, 0.4, L.length > 1 ? 14.5 : 17));
        c.restore();
      }
      if (t.id < 0) return;
      if (full) return sailSign(m + 24, y - 84 - (calm ? 0 : Math.abs(Math.sin(now * 2.4)) * 2.4));
      if (!t.order) {
        const d = calm ? 0 : Math.sin(now * 3) * 1.4;
        glow(m - 12, y - 84, 22, '255,226,130', 0.6);
        c.beginPath();
        c.roundRect(m - 25, y - 93 + d, 27, 18, 5);
        c.fillStyle = '#ffd257';
        c.fill();
        c.strokeStyle = INK;
        c.lineWidth = 1.5;
        c.stroke();
        for (const q of [0, 1, 2]) disc(m - 18.5 + q * 7, y - 84 + d, 2, '#fffaf0', 1);
        return;
      }
      c.beginPath();
      c.roundRect(m + 9, y - 92, 27, 14, 7);
      c.fillStyle = '#fffaf0';
      c.fill();
      c.strokeStyle = INK;
      c.lineWidth = 1.3;
      c.stroke();
      c.fillStyle = INK;
      c.font = '700 10px Georgia,serif';
      c.textAlign = 'center';
      c.fillText(`${list.length}/${size}`, m + 22.5, y - 81.5);
    };
    if (over) over.push(flag);
    else flag();
  }
  /* cast off: what is in the nets, or in his bag for whoever asked, goes over to the boat, and she sails */
  function castOff(small) {
    const from = small ? [] : loaded().map(t => ({ t, L: t.inside.map(g => g.k) })),
      mine_ = small ? Object.entries(W.small.want).flatMap(([k, n]) => Array(n).fill(k)) : [],
      r = W.depart(small);
    if (r.no) return note(r.no);
    let i = 0;
    for (const { t, L } of from) for (const k of L) hauls.push({ k, x: (t.c + 1) * CW + 15, y: BASE[0] - 24, at: now + i++ * 0.09 });
    for (const k of mine_) hauls.push({ k, x: he.me.x, y: BASE[0] - 40, at: now + i++ * 0.16 });
    if (small && asks) asks.left = now;
    landed = null;
    panel(null);
    if (building) build(false);
    SOUND.play('wood');
    tone(196, 0.9, 0.05, 'triangle', 0.5);
    tone(147, 1.2, 0.05, 'triangle', 0.9);
    note(`Under way to ${whereTo()}. The raft comes along, and everything on it goes on.`);
    hud();
    keep();
  }
  function stowing() {
    hauls = hauls.filter(h => now - h.at < HAUL);
    for (const h of hauls) {
      const s = Math.max(0, (now - h.at) / HAUL),
        e = s * s * (3 - 2 * s);
      icon(h.k, lerp(h.x, WORLD + 60, e), lerp(h.y, BASE[0] - 26, e) - Math.sin(e * Math.PI) * 52, 18 * (1 - 0.3 * e));
    }
  }
  /* she is there: paid, and one more thing for the workshop */
  function moor(e) {
    landed = { at: now };
    const x = clamp(he.me.x + 40, cam.x + 60, cam.x + cam.w - 90),
      y = BASE[0] - 62;
    words.push({ s: '+' + fmt(e.sum), k: 'coin', x, y, t: 2.4, size: 20 });
    e.load.filter(o => o.mat).forEach((o, i) => words.push({ s: '+1', k: MAT[o.mat], x: x + 8, y: y + 22 * (i + 1), t: 2.4 }));
    coin();
    tone(660, 0.5, 0.04, 'sine', 0.2);
    note(`${e.load.length > 1 ? 'Both orders are delivered.' : brought(e)} +${fmt(e.sum)}${e.load.some(o => o.mat) ? `, and ${[...new Set(e.load.filter(o => o.mat).map(o => FLOW.MATS[o.mat].n.toLowerCase()))].join(' and ')}` : ''}.${loadedAny() ? ' New orders hang at the boom.' : ''}`);
    hud();
    keep();
  }
  const loadedAny = () => W.things.some(t => t.k === 'boom' && !t.order);
  /* the town she sails to, on the edge of the sea: it comes nearer, stays a moment, and falls behind */
  function town() {
    const s = W.trip ? clamp((1 - W.trip.left - 0.45) / 0.55, 0, 1) : landed ? 1 + (now - landed.at - 2.5) / 7 : 0;
    if (landed && !W.trip && s > 2) landed = null;
    if (s <= 0 || s > 2) return;
    const q = s <= 1 ? 1 - (1 - s) ** 2 : 1,
      z = 0.5 + 0.95 * q ** 2,
      x = cam.x + cam.w * (1.18 - 0.62 * q) - (s > 1 ? (s - 1) * cam.w * 0.95 : 0);
    c.save();
    c.translate(x, 183);
    c.scale(z, z);
    c.globalAlpha = lerp(1, 0.62, dusk);
    art('port', 0, 0);
    c.globalAlpha = 1;
    if (dusk > 0.3) for (const [a, b] of [[88, -58], [-78, -20], [-6, -22], [40, -24], [20, -36]]) glow(a, b, a === 88 ? 30 : 13, '255,220,130', dusk * 0.8); // prettier-ignore
    c.restore();
  }
  /* somebody from another town, by day. Two things, no hurry */
  function asker() {
    if (!asks) {
      if (!W.small || building || trial || dark > 0 || W.trip || dusk > 0.45 || W.stage) return;
      const clear = q => !W.at('floor', q, 0) || K[W.at('floor', q, 0).k].bed,
        q = Array.from({ length: 12 }, (_, i) => 26 - i).find(clear) ?? 26;
      asks = { x: (q + 0.5) * CW, at: now, who: 1 + (guest++ % 4) };
      if (!W.stats.brought) note('Somebody has a question for you. Tap them.');
    }
    const h = asks,
      s = now - h.at,
      y = BASE[0] + 3;
    if (!h.left && (!W.small || dusk > 0.45)) h.left = now;
    if (h.left) {
      const e = now - h.left;
      if (e > 1.6 || calm) return (asks = null);
      return person(h.who, h.x + 110 * (e / 1.6), y, 1, true, e * 3);
    }
    if (s < 1.6 && !calm) return person(h.who, h.x + 110 * (1 - s / 1.6), y, -1, true, s * 3);
    person(h.who, h.x, y, Math.sign(he.me.x - h.x) || -1, false);
    wants(h.x, y - 92, Object.entries(W.small.want).flatMap(([k, n]) => Array.from({ length: n }, (_, i) => [k, (W.bag[k]?.n || 0) > i])), 1);
  }
  const askerAt = p => asks && !asks.left && now - asks.at > 0.6 && Math.abs(p.x - asks.x) < 24 && p.y > BASE[0] - 104 && p.y < BASE[0] + 8;
  function warmth(x, y, i, a) {
    c.strokeStyle = `rgba(255,255,255,${0.5 * a})`;
    c.lineWidth = 1.6;
    c.beginPath();
    for (let q = 0; q < 7; q++) c.lineTo(x + Math.sin(now * 3 + q * 0.9 + i) * 2.4, y - q * 2.2);
    c.stroke();
  }
  /* somebody who comes by in the evening and has no table yet. A dish out of his hand, once an evening */
  function caller_() {
    if (!host_) {
      if (!W.caller() || building || trial || dark > 0) return;
      const clear = q => !W.at('floor', q, 0) || K[W.at('floor', q, 0).k].bed,
        q = Array.from({ length: 9 }, (_, i) => 24 - i).find(clear) ?? 24;
      host_ = { x: (q + 0.5) * CW, at: now, who: 1 + (guest++ % 4) };
      if (!W.stats.hosted) note('Somebody is hungry. Carry a dish over, and they pay half as much again.');
    }
    const h = host_,
      s = now - h.at,
      y = BASE[0] + 3;
    if (h.fed) {
      const e = now - h.fed;
      if (e > 3.6) return (host_ = null);
      if (e < 2.1) (person(h.who, h.x, y, h.dir, false), icon(h.k, h.x + h.dir * 13, y - 45 - Math.abs(Math.sin(e * 4)) * 5, 18 * (1 - e * 0.25)));
      else person(h.who, h.x - 90 * ((e - 2.1) / 1.5), y, -1, true, (3.6 - e) * 3);
      return;
    }
    if (!W.caller()) return (host_ = null);
    if (s < 1.6 && !calm) return person(h.who, h.x + 110 * (1 - s / 1.6), y, -1, true, s * 3);
    h.dir = Math.sign(he.me.x - h.x) || 1;
    person(h.who, h.x, y, h.dir, false);
    const L = W.servable();
    wants(h.x, y - 92, [L[0] || FLOW.MENU[Math.floor(now / 2.4) % 5]], 1);
  }
  const callerAt = p => host_ && !host_.fed && now - host_.at > 0.6 && Math.abs(p.x - host_.x) < 24 && p.y > BASE[0] - 104 && p.y < BASE[0] + 8;
  function serveIt() {
    const h = host_,
      k = W.servable()[0];
    if (!k) return note('They would like a dish. A pot makes one of two things; carry it here in your bag.');
    HERO.s.show = (g, z) => ((c = g), icon(k, 0, 0, z * 1.5), (c = g0));
    he.reach(h.x, 0, () => {
      const r = host_ === h && !h.fed && W.serve();
      if (!r) return;
      Object.assign(h, { fed: now, k: r.k });
      W.stats.hosted = (W.stats.hosted || 0) + 1;
      words.push({ s: `+${r.v} ♥`, k: r.k, x: h.x, y: BASE[0] - 84, t: 1.6 });
      coin();
      hud();
      keep();
    }, { move: 'offer', y: BASE[0] - 34, gap: 24 }); // prettier-ignore
  }
  function stallBox(t, x, y) {
    const l = W.shop,
      top = l > 1 ? 38 : 39,
      goods = t.inside.slice(0, Math.max(0, t.inside.length - flying(t.id)));
    shade(x + 46, y, 46);
    art(l > 1 ? 'stall' : 'table', x, y);
    if (l > 3) person(5, x + 106, y + 2, -1, false); // the keeper
    goods.forEach((g, i) => icon(g.k, x + 17 + (i % 3) * 29, y - top - (l > 1 ? Math.floor(i / 3) * 12 : 0), 20));
    if (l > 2) art('board', x - 8, y + 2, { z: 0.86 });
    if (W.want && l > 1 && t.id >= 0) {
      if (l > 2) icon(W.want, x - 8, y - 24, 19);
      else wants(x + 46, y - 116, [W.want], 1.15);
    }
    const lamps = l > 4 ? [-14, 16, 46, 76, 106] : l > 1 ? [22, 70] : [];
    if (l > 4) {
      c.beginPath();
      c.moveTo(x - 22, y - 104);
      c.quadraticCurveTo(x + 46, y - 84, x + 114, y - 104);
      c.strokeStyle = INK;
      c.lineWidth = 1.6;
      c.stroke();
    }
    for (const q of lamps) {
      const h = l > 4 ? y - 94 - Math.abs(q - 46) * 0.09 : y - 54;
      if (dusk > 0.3) lights.push([x + q, h + 4, 44]);
      glow(x + q, h, 16, '255,214,120', 0.4);
      if (ok(pictures.lamp)) c.drawImage(pictures.lamp, x + q - 5, h - 7 + (l > 4 ? 6 : 0), 10, 11.4);
    }
  }
  /* somebody comes along the raft, takes a thing, and walks on */
  function guests() {
    if (!visitor) return;
    const s = now - visitor.at,
      x = visitor.x;
    if (s < 0) return;
    if (s > 3.4) return (visitor = null);
    if (s < 1.2) person(visitor.who, x + 96 * (1 - s / 1.2), BASE[0] + 3, -1, true, s * 4);
    else if (s < 2.1) (person(visitor.who, x, BASE[0] + 3, 1, false), icon(visitor.k, x + 14, BASE[0] - 44 - Math.sin((s - 1.2) * 3.4) * 9, 18));
    else (person(visitor.who, x - 96 * ((s - 2.1) / 1.3), BASE[0] + 3, -1, true, (3.4 - s) * 4), icon(visitor.k, x - 96 * ((s - 2.1) / 1.3) - 9, BASE[0] - 26, 15));
  }
  function hutBox(t, x, y) {
    const roof = [2, 3].some(q => W.boards(t.c + q)), // under an upper floor it stays low
      w = roof ? 100 : 136;
    shade(x + 140, y, 92);
    pic('seat', x + 42, y + 1, 56);
    pic('hut', x + 146, y + 2, w);
    c.save();
    c.translate(x + 232, y);
    span('bed', -23, 0, false, false);
    art('soil_wet', -23, 0);
    plant('sunflower', 3, 0, -15);
    c.restore();
    if (dusk > 0.3) lights.push([x + 168, y - 36, 46], [x + 144, y - 52, 26]);
    const s = W.hutName,
      l = Math.max(56, s.length * 7.4 + 14);
    box(x + 146 - l / 2, y - (roof ? 98 : 128), l, 17, '#c98f55', 4, 1.8);
    words_(s, x + 146, y - (roof ? 85.5 : 115.5), 11.5);
    badge(Math.max(0, t.n - flying(t.id)), x + 206, y - 24);
  }
  function wreck() {
    for (const q of W.lumps()) {
      const x = (q.c + 0.5) * CW,
        easy = W.loose(q.i),
        j = shaken.c === q.c && shaken.t > now ? Math.sin(now * 40) * 0.09 : 0,
        w = { weed: 54, plank: 60, shell: 48, net: 60, chest: 56 }[q.k];
      pic(q.k, x, BASE[0] + 5, w, { a: j });
      if (easy && !calm) star(x + 14, BASE[0] - 32 + Math.sin(now * 3 + q.c) * 2, 4 + Math.sin(now * 5 + q.c) * 2);
      else if (easy) star(x + 14, BASE[0] - 32, 5);
    }
    if (W.raft === 'tobi') person(0, 25.4 * CW, BASE[0] + 3, -1, false);
  }
  let visitor = null,
    shaken = { c: -1, t: 0 };

  /* ---------- the tray ---------- */
  const GROUPS = [
    ['Garden', ['radish', 'potato', 'wheat', 'sunflower', 'crate', 'tree']],
    ['Farm', ['coop', 'churn', 'jar', 'soap', 'loom']],
    ['Water', ['boards', 'tank', 'gutter']],
    ['Below', ['kelp', 'clam', 'chain']],
    ['Ways to live', ['trough', 'net', 'table', 'boom']],
    ['Town', ['stall', 'hut', 'pot']],
    ['Machines', ['mill', 'presser', 'post']],
  ];
  /* a piece for a card or for a shadow, its left top near 0, 0 in a square of CW */
  function sample(k) {
    const t = { id: -1, k, c: 0, s: 0, age: K[k].nights || 0, wet: true, has: {}, n: 0, inside: [] };
    const small = (z, x, y, f) => (c.save(), c.translate(x, y), c.scale(z, z), f(), c.restore());
    if (k === 'coop') small(0.5, 6, 50, () => ok(pictures.coop) && c.drawImage(pictures.coop, 0, 0, 438, 450, -10, -98, 98, 101));
    else if (['churn', 'jar', 'soap', 'loom'].includes(k)) small(0.98, 0, 48, () => machineBox(t, 0, 0));
    else if (k === 'stall') small(0.5, 0, 44, () => art('table', 0, 0));
    else if (k === 'hut') pic('hut', 23, 50, 48);
    else if (K[k].bed) small(k === 'wheat' || k === 'sunflower' ? 0.86 : 0.94, 2, 50, () => bed(t, 0, 0, false, false));
    else if (k === 'boards') small(0.26, -1, 20, () => art('boards', 0, 0));
    else if (k === 'tank') small(0.52, -1, 49, () => barrel(t, 0, 0, 0));
    else if (k === 'gutter') small(1, 0, 24, () => (span('gut_back', 0, 0, false, false), (c.fillStyle = '#58bdea'), c.fillRect(2, -3.4, 42, 5), span('gut_front', 0, 0, false, false)));
    else if (k === 'crate') crateBox(t, 0, 42, 0);
    else if (k === 'pot') small(0.82, 4, 47, () => art('pot', 0, 0));
    else if (k === 'kelp' || k === 'clam') small(k === 'kelp' ? 0.62 : 0.74, k === 'kelp' ? 9 : 6, 2, () => rope(t, 0, 2));
    else if (k === 'chain') for (const q of [6, 24, 42]) (line(23, q - 18, 23, q - 6, '#5a5563', 2.4), art('bucket', 23, q, { z: 1.1 }));
    else if (k === 'trough') small(0.56, 23, 46, () => feeder(t, -46, 0));
    else if (k === 'table') small(0.34, 23, 44, () => longTable({ ...t, inside: ['stew', 'soup', 'chowder'].slice(0, W.room(t)).map(q => ({ k: q })) }, -69, 0));
    else if (k === 'boom') small(0.44, 23, 47, () => cargoBoom({ ...t, order: { want: { potato: 2 } }, inside: [{ k: 'potato' }] }, -46, 0));
    else if (k === 'net') small(0.34, 23, 20, () => netBox({ ...t, inside: [] }, -69, -14));
    else if (k === 'tree') small(0.32, 23, 49, () => (art('tree', 0, -20, { z: 0.86 }), art('tub', 0, 0)));
    else if (k === 'post') small(0.5, 1, 46, () => (art('chest', 0, 0), art('chest', 3, -19), art('chest', 0, -38)));
    else if (k === 'mill') art('mill_stone', 23, 25, { z: 1.25 });
    else small(1, 23, 40, () => (art('press_plate', 0, -10), art('press_frame', 0, 0)));
  }
  const stored = k => W.shed.filter(t => t.k === k).length;
  const price = k => (W.free || W.gift[k] > 0 || stored(k) ? 0 : K[k].price);
  const afford = k => W.coins >= price(k);
  /* the small word under a card: the price, what is left of a gift, or what became of a building */
  function tag(k) {
    if (locked(k)) return locked(k);
    const b = tobis(k);
    if (b && W.order?.kind === k) return W.order.done ? 'tarp' : 'tonight';
    if (b && standing(b)) return b === 'hut' ? 'yours' : 'level ' + { house: W.house, stall: W.shop }[b];
    if (W.stage) return W.gift[k] > 0 ? `${W.gift[k]} left` : 'none left';
    if (stored(k)) return `${stored(k)} in shed`;
    if (K[k].craft && !W.open && !W.guest && W.craftOf(k).lvl === 1) return 'level 1';
    if (W.gift[k] > 0) return `free × ${W.gift[k]}`;
    return b ? 'by Tobi' : W.free || !K[k].price ? '' : K[k].price;
  }
  /* why a card is pale, in one or two words */
  const locked = k =>
    W.raft !== 'whole'
      ? 'wreck'
      : !W.lock(k) || K[k].craft
        ? ''
        : K[k].house > W.house
          ? ['', 'coop', 'goat', 'snail', 'rabbit'][K[k].house]
          : W.level < K[k].level
            ? 'wheel ' + K[k].level
            : 'great';
  /* what to do with a card, in one line */
  const HOW = {
    gutter: 'Then pull its end along to make it longer. Water runs away from the barrel by itself.',
    boards: 'A second floor. What grows up there can drop into a gutter below.',
    tank: 'A barrel is two wide. Set it upstairs to water both floors.',
    chain: 'Set it beside a rope. It lifts what hangs next to it.',
    kelp: 'It hangs under the raft.',
    clam: 'It hangs under the raft.',
    crate: 'Set it where a gutter ends. What rolls off lands inside.',
    pot: 'Set it where a gutter ends. What falls in decides the dish.',
    jar: 'Set it where a gutter ends. Radish, potato, and fig become jam overnight.',
    stall: 'Set it where a gutter ends. People come by and buy.',
    post: 'Set it where a gutter ends. The boat takes full crates in the morning.',
    mill: 'It sits in the lower gutter line. Wheat becomes flour, sunflowers oil.',
    presser: 'It sits in the lower gutter line. Fruit becomes juice.',
    tree: 'It wants a gutter with water below its branches.',
    trough: 'Best where a gutter ends, near the animals.',
    table: 'Best with a pot beside it. In the evening every dish on it seats one guest.',
    boom: 'Best under a gutter that runs on. It takes only what was ordered; all the rest rolls past.',
    net: 'It hangs under the raft, below the gutter. What swims in depends on the hour.',
  };
  let drag = null, // a card on its way to the raft: { k, p, q }
    dragged = -9,
    glide = null; // where the view is going by itself
  /* every place where a thing of this kind may stand: the green ones */
  let known = { key: '' };
  function spots(k, self) {
    const key = k + (self?.id ?? forIt(k)?.id ?? '') + W.things.map(t => t.id + '.' + t.c + '.' + t.s).join() + W.level + W.house + W.open;
    if (known.key === key) return known.list;
    const list = [];
    for (const s of K[k].layer === 'under' || K[k].low ? [0] : K[k].layer === 'boards' ? [1] : [1, 0]) for (let q = 0; q + (K[k].w || 1) <= FLOW.COLS; q++) if (!whyNot(k, q, s, self)) list.push({ c: q, s });
    if (K[k].hold && FLOW.HOLD_IS_OPEN) for (let q = FLOW.HOLD[0]; q <= FLOW.HOLD[1]; q++) if (!whyNot(k, q, 0, self)) list.push({ c: q, s: 0 });
    known = { key, list };
    return list;
  }
  /* the place meant by the finger, or the nearest good one beside it */
  function snap(p, k, self) {
    const q = place(p, k);
    if (!whyNot(k, q.c, q.s, self)) return q;
    const near = spots(k, self)
      .map(o => ({ o, d: Math.abs(o.c - q.c) + (o.s === q.s ? 0 : 1.5) }))
      .sort((a, b) => a.d - b.d)[0];
    return near && near.d <= 2.5 ? near.o : q;
  }
  /* take a card in the hand: say what to do, and show the nearest place for it */
  function pick(k, old) {
    resting = old ? { k, t: old } : null;
    hand = k;
    sel = last = null;
    offer(null);
    hover = null;
    const own = tobis(k);
    if (own && (standing(own) || W.order?.kind === k)) return ((hand = null), tray(), panel('build:' + own));
    if (own && W.order) return ((hand = null), tray(), note(W.order.done ? 'First pull off the tarp.' : 'Tobi does one job at a time. Sleep, and he is free again.'));
    if (K[k]?.craft && !old && W.standing().length >= FLOW.CARRIES) return ((hand = null), tray(), panel('rests:' + k));
    if (k === 'away') note('Tap what should go. You get your coins back.');
    else if (k) {
      const list = spots(k);
      if (!list.length) {
        const no = [0, 1].flatMap(s => Array.from({ length: FLOW.COLS }, (_, q) => whyNot(k, q, s))).filter(q => !/off the edge|stands there|wheel turns|lower floor|carries two/.test(q));
        note(no[0] || 'No room for it now. Move or remove something first.');
        hand = null;
      } else {
        note((own ? 'Where should it stand? Tap a green place. Then ask Tobi. ' : 'Tap a green place. ') + (HOW[k] || ''));
        show(list, k);
      }
    }
    tray();
  }
  function show(list, k) {
    const w = (K[k].w || 1) * CW,
      off = q => Math.max(cam.x + 30 - q.c * CW, q.c * CW + w + 30 - cam.x - cam.w, 0),
      best = [...list].sort((a, b) => off(a) - off(b))[0];
    if (off(best) > 0 && cam.w < WORLD) glide = best.c * CW + w / 2 - cam.w / 2;
  }
  /* pull a card up out of the tray: it comes along under the finger */
  function pullOut(b, k) {
    let from = null;
    b.addEventListener('pointerdown', e => (from = { x: e.clientX, y: e.clientY }));
    b.addEventListener('pointermove', e => {
      if (!from) return;
      if (!drag) {
        const up = from.y - e.clientY,
          own = tobis(k);
        if (up < 9 || up < Math.abs(e.clientX - from.x) || locked(k)) return;
        if (own && (standing(own) || W.order)) return ((from = null), pick(k));
        const list = spots(k);
        if (!list.length) return ((from = null), pick(k));
        b.setPointerCapture(e.pointerId);
        hand = null;
        drag = { k };
        for (const q of $('bar').querySelectorAll('button')) q.setAttribute('aria-pressed', q === b);
        note(HOW[k] || 'Let go on a green place.');
        show(list, k);
      }
      const p = at(e);
      p.y -= e.pointerType === 'mouse' ? 0 : 26 / cam.z; // above the finger, so that it can be seen
      Object.assign(drag, { x: e.clientX, y: e.clientY, p, q: snap(p, k) });
    });
    const end = e => {
      from = null;
      if (!drag) return;
      const { q, y } = drag,
        done = [];
      drag = null;
      dragged = now;
      if (e.type === 'pointerup' && q && y < $('bar').getBoundingClientRect().top) {
        const no = lay(k, q, done);
        if (no) note(no);
        else again(k);
        if (done.length) (past.push(done), W.water(), (lacking_ = []), changed());
      }
      tray();
      hud();
      keep();
      ask();
    };
    b.addEventListener('pointerup', end);
    b.addEventListener('pointercancel', end);
  }
  /* what comes in rows stays in the hand as long as there is money and room for another; the rest is put down after one */
  const ROWS = ['boards', 'gutter', 'kelp', 'clam'];
  function again(k) {
    hand = (K[k].bed || ROWS.includes(k) || W.stage) && afford(k) && spots(k).length ? k : null;
    if (hand) note(ROWS.includes(k) || K[k].bed ? 'Tap the next place, or pull this one along to make a row. Tap its card again to let go.' : 'Another one? Tap a green place.');
    else {
      last = null;
      const g = W.stage && W.gaps()[0];
      if (W.stage) note(g ? g.say : 'Nothing is missing any more. Tap “Try it”.');
    }
  }
  /* a place was chosen for something that Tobi builds: his card opens once the finger is up */
  function ask() {
    if (!asking) return;
    const k = asking;
    asking = null;
    panel('build:' + k);
  }
  /* the green places themselves, each with a plus, so that it does not hang on the colour alone */
  function greens(k, self) {
    const list = spots(k, self),
      w = K[k].w || 1,
      l = K[k].layer,
      beat = calm ? 0.5 : 0.5 + Math.sin(now * 4) * 0.5;
    for (const s of [0, 1]) {
      const on = new Set(list.filter(q => q.s === s).flatMap(q => Array.from({ length: w }, (_, i) => q.c + i))),
        [top, h] = l === 'under' ? [Y.under + 4, 62] : l === 'boards' ? [Y.boards - 9, 20] : l === 'lane' ? [GUT[s] - 8, 24] : [BASE[s] - 52, 52];
      for (let q = 0; q <= FLOW.HOLD[1]; q++) {
        if (!on.has(q)) continue;
        const y = q > FLOW.COLS ? LOW - 46 : top;
        c.fillStyle = `rgba(104,214,96,${0.3 + beat * 0.16})`;
        c.beginPath();
        c.roundRect(q * CW + 1.5, y, CW - 3, h, 7);
        c.fill();
        c.strokeStyle = `rgba(226,255,190,${0.65 + beat * 0.35})`;
        c.lineWidth = 2;
        c.stroke();
        const x = (q + 0.5) * CW,
          m = y + h / 2,
          d = Math.min(7, h / 2 - 4);
        c.lineCap = 'round';
        for (const [col, t] of [['#2f6b2ecc', 6.4], ['#fffbe6', 3]]) (line(x - d, m, x + d, m, col, t), line(x, m - d, x, m + d, col, t)); // prettier-ignore
        c.lineCap = 'butt';
      }
    }
  }
  function tray() {
    const el = $('bar'),
      was = el.scrollLeft;
    let seen = null;
    el.replaceChildren();
    const card = (k, name, under, draw) => {
      const b = document.createElement('button'),
        cv = document.createElement('canvas');
      cv.width = cv.height = 90;
      const back = c;
      c = cv.getContext('2d');
      c.scale(90 / 56, 90 / 56);
      c.translate(5, 0);
      draw();
      c = back;
      b.append(cv, name, document.createElement('br'), under);
      b.setAttribute('aria-pressed', hand === k);
      b.onclick = () => {
        if (now - dragged < 0.3) return; // that was the end of a drag
        const no = k !== 'away' && locked(k);
        if (no)
          return note(no === 'wreck' ? 'First the wreck: tap what lies on it.' : W.lock(k));
        if (K[k]?.craft && !stored(k) && W.craftOf(k).lvl === 1) return panel('build:' + k); // a second one comes with level 2
        pick(hand === k ? null : k);
      };
      if (k !== 'away') pullOut(b, k);
      el.append(b);
    };
    card('away', 'Remove', '', () => {
      c.lineCap = 'round';
      line(11, 11, 33, 33, '#b8391f', 7);
      line(33, 11, 11, 33, '#b8391f', 7);
    });
    for (const [title, list] of W.stage ? [['Pieces', Object.keys(lessonOf().give)]] : GROUPS.map(([n, l]) => [n, l.filter(met)]).filter(q => q[1].length)) {
      const h = document.createElement('b');
      h.textContent = title;
      el.append(h);
      for (const k of list) {
        card(k, K[k].n, tag(k), () => sample(k));
        if (locked(k)) el.lastChild.className = 'locked';
        else if (W.gift[k] > 0 || stored(k)) el.lastChild.className = 'gift';
        if (reveal === k) seen = el.lastChild;
      }
    }
    el.scrollLeft = seen ? seen.offsetLeft - el.clientWidth / 2 : was;
    reveal = null;
  }

  /* ---------- sound ---------- */
  let ear = null,
    guest = 0;
  const SCALE = [0, 2, 4, 7, 9];
  function tone(f, len, v, type = 'sine', after = 0) {
    if (!ear || muted || document.hidden) return;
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
  const spot = p => (p.row === 'g0' && p.c === FLOW.COLS ? [CHUTE, GUT[0] - 7] : p.row === 'rail' && p.c === FLOW.COLS ? HOLE : [(p.c + 0.5) * CW, { f1: BASE[1] - 34, g0: GUT[0] - 7, f0: BASE[0] - 22, u: Y.under + 46, rail: RAIL, h0: LOW - 22 }[p.row]]);
  /* down the chute first, then through the hole */
  const track = path => path.flatMap(p => (p.row === 'rail' && p.c === FLOW.COLS ? [{ at: [CHUTE, HOLE[1]] }, { at: HOLE }, { at: [HOLE[0] + 15, RAIL] }] : [{ at: spot(p), k: p.k }]));
  function hear() {
    let n = 0,
      fed = 0; // how long they eat, before the first sack rolls
    const list = W.events.splice(0),
      many = list.filter(e => e.e === 'fly').length;
    for (const e of list) {
      if (e.e === 'fly') {
        const pts = track(e.path);
        flights.push({ pts, k: e.cooked ? e.k : e.path.find(p => p.k)?.k === e.k ? e.k : e.k, i: 0, fresh: e.fresh, used: e.used, wait: e.cooked ? COOKS : e.trough !== undefined ? fed + n++ * 0.3 : n++ * Math.min(0.14, 5 / many), trough: e.trough, pot: e.pot, net: e.net, last: e.path.findLast(p => p.k)?.k || e.k, after: e.cooked ? flights.filter(f => f.into === e.pot || f.pot === e.pot) : [], x: pts[0].at[0], y: pts[0].at[1], v: 0, into: e.into, sold: e.sold, from: e.cooked ? '' : e.path[0].row + e.path[0].c });
      } else if (e.e === 'feast') {
        fed = Math.max(fed, feastFrom(e));
      } else if (e.e === 'customer') {
        visitor = { at: now, who: 1 + (guest++ % 4), x: (e.c + 1) * CW, k: e.k };
        setTimeout(() => (words.push({ s: '+' + e.v + (e.liked ? ' ♥' : ''), k: e.k, x: (e.c + 1) * CW, y: BASE[0] - 84, t: 1.4 }), coin()), 1300);
      } else if (e.e === 'dine') {
        sitDown(e);
      } else if (e.e === 'moored') {
        moor(e);
      } else if (e.e === 'keeper') {
        words.push({ s: '+' + e.v, k: 'coin', x: (e.c + 1) * CW, y: BASE[0] - 84, t: 2 });
      } else if (e.e === 'swim') {
        comes.push({ id: e.id, k: e.k, at: now });
        tone(pitch(4), 0.25, 0.02);
      } else if (e.e === 'craft') {
        const say = SAYS[e.k][0],
          x = clamp(he.me.x + 70, 60, 27 * CW),
          door = 28.4 * CW;
        tobi = { at: now + 0.8, x, door, walk: Math.min(2.2, Math.max(0.5, (door - x) / 330)), stay: Math.max(3.4, say.length / 14), say };
        note(`Tobi has an idea: a ${BUILDINGS[e.k].toLowerCase()}. Press Build, and look under “Ways to live”.`);
        reveal = e.k;
        tray();
      } else if (e.e === 'built') {
        visit(e.order.k, MORNING, true);
        look(e.order.k);
        note('Tobi is done. Tap the tarp to pull it off.');
      } else if (e.e === 'post') {
        note(`The post boat took ${e.n} crate${e.n > 1 ? 's' : ''}: +${fmt(e.sum)} (${e.met.join(', ') || 'no sign'}).`);
        words.push({ s: '+' + fmt(e.sum), x: (e.c + 1) * CW, y: BASE[0] - 110, t: 2, size: 20 });
        coin();
      } else if (e.e === 'whole') {
        note('Tobi worked all night. Eight beds, and the raft is yours.');
        hand = null;
        tray();
      } else if (e.e === 'dawn') {
        if (e.fresh?.length) (W.order || note('An idea for today: ' + e.fresh.join(', ') + '. Press Build when you like.'), tray());
        flash = 1;
        words.push({ s: `Morning ${W.day}`, x: cam.x + cam.w / 2, y: 60, t: 1.6, size: 24 });
        const F = W.solve();
        let i = 0;
        for (const t of W.things)
          if (K[t.k].bed && t.wet && F.fed.size) {
            const after = 0.2 + i++ * 0.06;
            for (let d = 0; d < 6; d++) drops.push({ x: (t.c + 0.5) * CW + d * 5 - 12, y: GUT[t.s] + 11, vy: 20, t: 0.45, wait: after + (d % 3) * 0.05, r: 1.8 });
            tone(pitch(8 + (t.c % 5)), 0.2, 0.025, 'sine', after);
          }
      }
    }
  }
  /* a few leaves come off with what falls */
  const leaves = (x, y) => {
    for (let i = 0; i < 6; i++) drops.push({ x: x + Math.random() * 16 - 8, y: y - 6, vx: Math.random() * 70 - 35, vy: -50 - Math.random() * 40, t: 0.7, leaf: Math.random() * 6, col: i % 2 ? '#7fbf4d' : '#4d9150' });
  };
  /* wind bells hang under the lower gutter at every fourth place: what rolls past makes them ring, each in its own tone */
  const rung = {};
  const bellAt = q => q % 4 === 2 && W.at('lane', q, 0) && W.at('lane', q - 1, 0);
  function chime(x) {
    const q = Math.floor(x / CW);
    if (!bellAt(q) || now - (rung[q] ?? -9) < 0.12) return;
    rung[q] = now;
    const f = pitch(5 + ((q / 2) % 10));
    tone(f, 1.3, 0.05);
    tone(f * 2.76, 0.5, 0.014);
  }
  function bells() {
    if (!ok(pictures.bell)) return;
    for (let q = 2; q < FLOW.COLS; q += 4) {
      if (!bellAt(q)) continue;
      const s = Math.max(0, 1 - (now - (rung[q] ?? -9)) / 1.4);
      c.save();
      c.translate(q * CW, GUT[0] + 10);
      c.rotate((calm ? 0 : Math.sin(now * 1.3 + q) * 0.06) + Math.sin(now * 13) * 0.42 * s);
      if (s > 0.1) glow(0, 12, 22, '255,240,170', s * 0.6);
      c.drawImage(pictures.bell, ((q >> 2) % 3) * 78, 0, 78, 132, -5, 0, 10, 17);
      c.restore();
    }
  }
  function fly(dt) {
    for (const f of flights) {
      if (f.wait > 0) {
        if (!f.after.every(q => q.done)) continue; // a pot waits for what is still rolling
        if ((f.wait -= dt) <= 0 && f.pot) {
          tone(pitch(9), 0.3, 0.05);
          if (f.fresh && !trial) (note(`New dish: ${called(f.k)}`), SOUND.play('goal', { vol: 0.5 }));
        }
        continue;
      }
      const to = f.pts[f.i + 1];
      if (!to) {
        f.done = true;
        if (f.into === 'shelf') shelved = now;
        if (f.into) bump[f.into] = now;
        for (let i = 0; i < 6; i++) drops.push({ x: f.x, y: f.y + 6, vx: Math.random() * 90 - 45, vy: -50 - Math.random() * 60, t: 0.42, col: i % 2 ? '#fff0b8' : '#e9c58a', r: 1.6 });
        if (f.sold) (words.push({ s: '+' + f.sold, x: f.x, y: f.y - 20, t: 1 }), coin());
        else tok(Math.floor(f.x / CW));
        continue;
      }
      const [tx, ty] = to.at,
        dx = tx - f.x,
        dy = ty - f.y,
        d = Math.hypot(dx, dy);
      if (dy > 6 && !f.v && f.i === 0) leaves(f.x, f.y);
      f.v = dy > 6 ? Math.min(400, f.v + 620 * dt) : 165;
      const step = Math.max(f.v, dy > 6 ? 40 : 150) * dt;
      if (d <= step) {
        if (f.v > 200 && f.y < ty) {
          /* it falls into the water of the gutter */
          for (let i = 0; i < 7; i++) drops.push({ x: tx, y: ty + 3, vx: Math.random() * 110 - 55, vy: -70 - Math.random() * 70, t: 0.4, r: 1.7 });
          tone(pitch(3 + (Math.floor(tx / CW) % 5)), 0.09, 0.05, 'triangle');
        }
        if (f.i) f.bob = now;
        ((f.x = tx), (f.y = ty), f.i++, chime(tx));
        if (to.k && to.k !== f.k) {
          f.k = to.k;
          tone(pitch(12), 0.2, 0.05);
          for (let i = 0; i < 5; i++) drops.push({ x: tx, y: ty, vx: Math.random() * 80 - 40, vy: -60 - Math.random() * 40, t: 0.4, col: '#ffe9a8' });
        }
      } else ((f.x += (dx / d) * step), (f.y += (dy / d) * step));
    }
    flights = flights.filter(f => !f.done);
    if (pulls.length) sayPull();
  }
  let shelved = -9; // when something came onto the shelf
  const flying = id => flights.filter(f => f.into === id).length;

  /* ---------- the picture ---------- */
  const cam = { x: 12 * CW, z: 1, w: 600, h: 300, top: 0, k: 1, zoom: 1, base: 1, low: 0.4, high: 0 };
  const CLOSEST = 2.3;
  let following = true; // the view goes with him, until a finger moves it
  const harbor = () => (cam.x = Math.max(12 * CW, WORLD + 196 - cam.w)), // the first look: the beds beside the boat, and the boat
    clampCam = () => {
      const wide = WORLD + 360;
      cam.x = cam.w >= wide ? -30 - (cam.w - wide) / 2 : Math.max(-30, Math.min(WORLD + 330 - cam.w, cam.x));
      cam.top = cam.h > cam.high ? Y.end - cam.h + (cam.h - cam.high) * 0.45 : Math.max(Y.end - cam.high - (building ? 26 : 0), Math.min(Y.end - cam.h, cam.top));
    };
  function size() {
    const b = $('sea').getBoundingClientRect(),
      k = Math.min(2.5, devicePixelRatio || 1);
    if (!b.width || !b.height) return;
    if (canvas.width !== Math.round(b.width * k) || canvas.height !== Math.round(b.height * k)) {
      canvas.width = Math.round(b.width * k);
      canvas.height = Math.round(b.height * k);
    }
    cam.k = k;
    cam.base = Math.min(1.9, b.height / ((b.height < 280 ? 336 : 318) + (W.things.some(t => t.k === 'boards') ? 27 : 0))); // on a low screen the signs need more sky, and so does an upper floor: its barrels stand clear of the bar
    cam.low = Math.min(0.8, Math.min(b.width / (WORLD + 210), b.height / 320) / cam.base);
    cam.zoom = clamp(cam.zoom, cam.low, CLOSEST);
    cam.z = cam.base * cam.zoom;
    cam.w = b.width / cam.z;
    cam.h = b.height / cam.z;
    cam.high = b.height / cam.base;
    clampCam();
    $('closer').disabled = cam.zoom >= CLOSEST - 0.01;
    $('farther').disabled = cam.zoom <= cam.low + 0.01;
  }
  /* closer or farther; what lies under (x, y) of the picture, in pixels, stays there */
  function zoom(to, x, y) {
    const b = canvas.getBoundingClientRect(),
      wx = (x ?? b.width / 2) / cam.z + cam.x,
      wy = (y ?? b.height * 0.7) / cam.z + cam.top;
    cam.zoom = to;
    size();
    cam.x = wx - (x ?? b.width / 2) / cam.z;
    cam.top = wy - (y ?? b.height * 0.7) / cam.z;
    clampCam();
  }
  let zooming = null; // a button was pressed: { to }
  /* after a pull the view goes along with the harvest until it has landed, and then back to him. A finger on the picture ends it */
  let show_ = null; // { back, l, r, end }
  function watchHarvest() {
    const pts = flights.flatMap(f => f.pts.map(p => p.at[0]));
    if (pts.length) ((show_ = { back: cam.zoom, l: Math.min(...pts), r: Math.max(...pts), end: 0 }), (zooming = glide = null));
  }
  function goAlong(dt) {
    const q = show_,
      go = flights.filter(f => f.wait <= 0),
      k = calm ? 1 : 1 - Math.exp(-dt * 3.4);
    if (q.look ? traced !== q.look : (q.meal === undefined ? !flights.length : !feasts.some(f => f.id === q.meal) && !flights.some(f => f.trough === q.meal && !f.done)) && !q.end) q.end = now + (q.look ? 0 : 1.6); // one look at what has become of it
    if (q.end && now >= q.end) {
      show_ = null;
      if (!trial) ((zooming = q.back), (following = !building));
      return;
    }
    const wide = cam.w * cam.zoom, // what is seen at zoom 1
      need = q.r - q.l + 170,
      to = clamp(wide / need, Math.max(cam.low, Math.min(q.back, 0.6)), q.near || q.back);
    zoom(cam.zoom + (to - cam.zoom) * k);
    /* too long for one look: go with what rolls in front */
    const last = go.length ? go.reduce((a, f) => a + f.x, 0) / go.length : null;
    q.at = need * to <= wide + 1 ? (q.l + q.r) / 2 : (last ?? q.at ?? cam.x + cam.w / 2);
    cam.x += (q.at - cam.w / 2 - cam.x) * k;
    cam.top += (Y.end - cam.h * 0.98 - cam.top) * k;
    clampCam();
  }
  const nearer = f => ((zooming = clamp((zooming ?? cam.zoom) * f, cam.low, CLOSEST)), (glide = null));
  let gone = 0;
  const mod = (a, n) => ((a % n) + n) % n;
  function clouds(n, y, w, v, i, x0) {
    const p = pictures[n],
      l = cam.x,
      r = cam.w + w + 60;
    if (ok(p)) c.drawImage(p, l + mod(x0 - gone * v * 3 - now * v * 12 - l * v, r) - w - 30, y, w, (w * p.naturalHeight) / p.naturalWidth);
  }
  /* a strip that repeats, farther away than the raft */
  function strip(n, y, h, v, a = 1) {
    const p = pictures[n];
    if (!ok(p)) return;
    const w = (h * p.naturalWidth) / p.naturalHeight,
      from = cam.x - mod(cam.x * v + gone * v * 6, w);
    c.globalAlpha = a;
    for (let x = from; x < cam.x + cam.w; x += w) c.drawImage(p, x, y - h, w + 0.6, h);
    c.globalAlpha = 1;
  }
  const WILD = { up: 0, down: 1, glide: 2, dolphin: 5, turtle: 6, sail: 7 };
  function creature(n, x, y, w, flip = 0, a = 0) {
    const p = pictures.wild;
    if (!ok(p)) return;
    c.save();
    c.translate(x, y);
    c.scale(flip ? -1 : 1, 1);
    c.rotate(a);
    c.drawImage(p, WILD[n] * 360, 0, 360, 210, -w / 2, -w * 0.29, w, w * 0.583);
    c.restore();
  }
  function fish(i, x, y, w, dir, k = 1) {
    const p = pictures['fish' + i];
    if (!ok(p)) return;
    c.save();
    c.translate(x, y);
    c.scale(-dir, 1);
    c.rotate(calm ? 0 : Math.sin(now * 5 * k + i + x * 0.02) * 0.07);
    c.scale(1 + (calm ? 0 : Math.sin(now * 8 * k + i) * 0.04), 1);
    c.drawImage(p, -w / 2, -w / 2, w, w);
    c.restore();
  }
  function world() {
    const l = cam.x,
      w = cam.w,
      top = cam.top,
      sky = c.createLinearGradient(0, top, 0, Y.water),
      dark = dusk;
    sky.addColorStop(0, tint('#3c9fe0', '#13234a'));
    sky.addColorStop(0.6, tint('#93d3ee', '#2f4a7c'));
    sky.addColorStop(1, tint('#e6f3df', '#4a6796'));
    c.fillStyle = sky;
    c.fillRect(l, top, w, cam.h);
    if (dark > 0) {
      for (let i = 0; i < 46; i++) {
        c.globalAlpha = dark * (0.45 + (calm ? 0 : Math.sin(now * 1.7 + i * 2.3) * 0.35));
        disc(l + mod(i * 137.5 - l * 0.03, w), top + ((i * 61) % 120), i % 5 ? 0.8 : 1.4, '#fff6d8');
      }
      c.globalAlpha = dark;
      glow(l + w * 0.66, top + 60, 90, '214,232,255', 0.5);
      if (ok(pictures.moon)) c.drawImage(pictures.moon, l + w * 0.66 - 22, top + 38, 44, 44);
      c.globalAlpha = 1;
    }
    if (dark < 1) glow(l + w * 0.8, top + 24, 190, dark ? '255,206,140' : '255,246,205', 0.62 * (1 - dark));
    /* the hour before night is warm */
    if (dark > 0 && dark < 1) glow(l + w * 0.78, 176, 260, '255,170,96', 0.55 * Math.sin(dark * Math.PI));
    c.globalAlpha = lerp(1, 0.25, dark);
    strip('cl8', 150, 96, 0.05, lerp(0.85, 0.2, dark));
    c.globalAlpha = lerp(1, 0.25, dark);
    clouds('cl6', top + 16, 210, 0.16, 0, 90);
    clouds('cl4', top + 58, 118, 0.22, 1, 520);
    clouds('cl2', top + 34, 96, 0.3, 2, 760);
    c.globalAlpha = 1;
    strip('far', Y.water + 6, 92, 0.12, lerp(1, 0.75, dark));
    if (dark > 0) {
      c.globalAlpha = dark;
      const g = c.createLinearGradient(0, 90, 0, Y.water);
      g.addColorStop(0, '#16294f00');
      g.addColorStop(0.6, '#16294f88');
      g.addColorStop(1, '#16294f88');
      c.fillStyle = g;
      c.fillRect(l, 90, w, Y.water - 90);
      c.globalAlpha = 1;
    }
    /* the far water, up to where the raft floats: light on every small wave */
    const near = c.createLinearGradient(0, 178, 0, Y.water + 4);
    near.addColorStop(0, tint('#7cc9d4', '#2d5a86'));
    near.addColorStop(1, tint('#3aa3b8', '#1f4f70'));
    c.fillStyle = near;
    c.fillRect(l, 178, w, Y.water - 172);
    const s = l + mod(now * 5 + 200 - gone * 2 - l * 0.6, w + 160) - 80;
    town();
    if (dark < 0.7) (creature('sail', s, 176 + Math.sin(now * 1.2) * 0.8, 58), (c.globalAlpha = 1));
    c.lineCap = 'round';
    for (let i = 0; i < 34; i++) {
      const y = 182 + ((i * 11) % 34),
        x = l + mod(i * 97 - gone * (1 + (y - 178) / 14) - l * 0.7 - now * 3, w + 60) - 30,
        a = calm ? 0.5 : 0.5 + Math.sin(now * 2.2 + i * 1.7) * 0.5;
      c.globalAlpha = a * 0.75;
      line(x, y, x + 6 + (y - 178) * 0.5, y, '#f4fdf4', 1.1);
    }
    c.globalAlpha = 1;
    /* gulls: a few beats, then a glide */
    if (dark < 0.4 && !calm)
      for (let i = 0; i < 3; i++) {
        const x = l + mod(now * (22 + i * 3) + i * 260 - l * 0.4, w + 240) - 120,
          beat = Math.sin(now * 0.9 + i * 2) > -0.1;
        creature(beat ? (Math.sin(now * 10 + i) > 0 ? 'up' : 'down') : 'glide', x - i * 18, top + 62 + i * 19 + Math.sin(now * 0.7 + i) * 8, 46 - i * 6);
      }
    depths();
  }
  /* the skin of the water between two places */
  function skin(from, right) {
    if (right <= from) return;
    c.beginPath();
    c.moveTo(from, cam.top + cam.h);
    for (let x = from; x < right; x += 6) c.lineTo(x, Y.water + wave(x));
    c.lineTo(right, Y.water + wave(right));
    c.lineTo(right, cam.top + cam.h);
    const g = c.createLinearGradient(0, Y.water, 0, Y.end);
    g.addColorStop(0, '#5fd0d640');
    g.addColorStop(1, '#1d6f8a5c');
    c.fillStyle = g;
    c.fill();
    for (const [dy, col, wd] of [
      [3.4, '#a9ecf055', 3],
      [0, '#effdfa', 1.8],
    ]) {
      c.beginPath();
      for (let x = from; x < right; x += 6) x === from ? c.moveTo(x, Y.water + dy + wave(x)) : c.lineTo(x, Y.water + dy + wave(x));
      c.strokeStyle = col;
      c.lineWidth = wd;
      c.stroke();
    }
  }
  /* the sea, cut open under the raft */
  function depths() {
    const l = cam.x,
      w = cam.w,
      end = cam.top + cam.h,
      sea = c.createLinearGradient(0, Y.water, 0, Math.max(end, Y.end));
    sea.addColorStop(0, tint('#3fb1be', '#1d5d78'));
    sea.addColorStop(0.35, tint('#2689a0', '#184c66'));
    sea.addColorStop(1, tint('#0f4c63', '#0c2c42'));
    c.fillStyle = sea;
    c.beginPath();
    c.moveTo(l, end);
    for (let x = l; x <= l + w + 8; x += 8) c.lineTo(x, Y.water + wave(x));
    c.lineTo(l + w + 8, end);
    c.fill();
    /* sunlight comes down in shafts */
    c.save();
    c.beginPath();
    c.rect(l, Y.water, w, end - Y.water);
    c.clip();
    for (let i = 0; i < 7; i++) {
      const x = l + mod(i * 171 - gone * 3 - l, w + 220) - 90,
        b = 26 + (i % 3) * 16,
        d = end - Y.water,
        g = c.createLinearGradient(0, Y.water, 0, end);
      const a = lerp(0.17, 0.05, dusk) + (calm ? 0 : Math.sin(now * 0.8 + i * 1.9) * 0.05);
      g.addColorStop(0, `rgba(226,255,240,${a})`);
      g.addColorStop(1, 'rgba(226,255,240,0)');
      c.fillStyle = g;
      c.beginPath();
      c.moveTo(x, Y.water);
      c.lineTo(x + b, Y.water);
      c.lineTo(x + b - d * 0.45 + 12, end);
      c.lineTo(x - d * 0.45 - 12, end);
      c.fill();
    }
    /* weed far below sways; the raft floats over it */
    for (let i = 0; i < 13; i++) {
      const x = l + mod(i * 113 - gone * 3.4 - l, w + 160) - 80,
        p = pictures[i % 3 ? 'reed2' : 'reed1'],
        z = 34 + ((i * 17) % 22);
      if (!ok(p)) continue;
      c.save();
      c.globalAlpha = 0.5;
      c.translate(x, Math.max(end, Y.end) + 6);
      c.transform(1, 0, calm ? 0 : Math.sin(now * 0.9 + i) * 0.12 + (W.sail ? 0.2 : 0), 1, 0, 0);
      c.drawImage(p, -z * 0.36, -z, z * 0.72, z);
      c.restore();
    }
    /* fish: two shoals and a few that are on their own */
    for (let i = 0; i < 11; i++) {
      const shoal = i < 7,
        dir = i < 4 || i === 8 ? 1 : -1,
        v = i < 4 ? 17 : i < 7 ? 13 : 9 + i,
        x = l + mod(dir * now * v + (i < 4 ? i * 24 : i < 7 ? 380 + i * 21 : i * 190) - gone * 4 - l, w + 160) - 80,
        y = Y.water + (i < 4 ? 40 + (i % 2) * 9 : i < 7 ? 60 - (i % 2) * 8 : 24 + ((i * 23) % 40)) + (calm ? 0 : Math.sin(now * 0.8 + i) * 4);
      c.globalAlpha = shoal ? 0.6 : 0.82;
      fish(i < 4 ? 0 : i < 7 ? 1 : i % 3, x, y, shoal ? 19 : 26 + (i % 2) * 5, dir);
    }
    /* bubbles */
    if (!calm)
      for (let i = 0; i < 16; i++) {
        const t = (now * (0.12 + (i % 4) * 0.03) + i * 0.19) % 1,
          x = l + mod(i * 83 - gone * 4 - l, w) + Math.sin(now * 2 + i) * 3;
        c.globalAlpha = 0.55 * Math.sin(t * Math.PI);
        c.beginPath();
        c.arc(x, end - t * (end - Y.water - 6), 1.2 + (i % 3) * 0.8, 0, 7);
        c.strokeStyle = '#dffaff';
        c.lineWidth = 0.9;
        c.stroke();
      }
    c.restore();
    c.globalAlpha = 1;
    skin(Math.max(cam.x, WORLD + 6), cam.x + cam.w); // behind the boat; before the raft it comes last
  }
  /* the raft of the game, made as long as this one: its left end with the lamp, its middle again and again, and the end that is tied to the boat */
  const AB = [-448, 344];
  function painted(n, x0, high) {
    const p = pictures[n];
    if (!ok(p)) return;
    /* cut where a post hides the seam, and on the wreck between two barrels */
    const parts = n === 'raft' ? [[-448, -90], [30, 150], [-90, 30], [30, 150], [-90, 30], [-90, 344]] : [[-448, 136.5], [-242, -52.5], [-147, 344]], // prettier-ignore
      z = (WORLD + 14) / parts.reduce((sum, [a, b]) => sum + b - a, 0);
    let x = -10;
    for (const [a, b] of parts) {
      const w = (b - a) * z;
      if (x + w > cam.x && x < cam.x + cam.w) c.drawImage(p, (a - AB[0]) * 3, 0, (b - a) * 3, high * 3, x, Y.deck - (591 - x0) * 0.98 + 1, w + 0.5, high * 0.98);
      if (n === 'raft' && x > 0) line(x, Y.deck + 1.6, x, Y.deck + 13, INK, 1.1); // where two boards meet
      x += w;
    }
  }
  function floats() {
    for (let q = 1; q < FLOW.COLS; q += 4) {
      const x = q * CW + 6 + (q > 20 && q < 26 ? 60 : 0);
      art('float', x, Y.water - 12 + (calm ? 0 : Math.sin(now * 1.1 + q) * 0.7) + (W.standing().length > 1 ? 3.5 : 0), { z: 0.62 }); // two heavy machines press her down a little
    }
  }
  /* the boat's own measure (js/boat-art.js) laid over this picture of her (lab/flow_boat.js) */
  const SHIP = { x0: 299, k: 0.744 },
    aboard = x => WORLD - 20 + (x - SHIP.x0) * SHIP.k,
    DOOR = aboard(663),
    CHEST = aboard(424),
    MAIL = aboard(356);
  function boat() {
    const x = WORLD + 4,
      b = pictures.boat;
    /* the sea behind her round window */
    for (const q of [118]) {
      const wx = x + q * 0.94,
        wy = Y.deck + 2 + 45 * 0.94;
      if (wx < cam.x - 40 || wx > cam.x + cam.w + 40) continue;
      c.save();
      c.beginPath();
      c.arc(wx, wy, 19, 0, 7);
      const g = c.createLinearGradient(0, wy - 19, 0, wy + 19);
      g.addColorStop(0, '#5cc4cb');
      g.addColorStop(1, '#1b6f8c');
      c.fillStyle = g;
      c.fill();
      c.clip();
      for (let i = 0; i < 3; i++) fish(i, wx + 34 - mod(now * (8 + i * 4) + i * 37 + q, 72), wy - 9 + i * 9, 17, -1);
      c.restore();
    }
    if (ok(b)) c.drawImage(b, x - 24, Y.deck - 400 * 0.98 + 3, 525, 400);
    c.save();
    c.translate(WORLD - 20 - SHIP.x0 * SHIP.k, Y.deck + 4 - DECK * SHIP.k);
    c.scale(SHIP.k, SHIP.k);
    PORCH.draw(c);
    c.restore();
    art('hold', x, Y.deck + 2, { z: 0.94 });
    livery();
    if (dusk > 0.3) for (const [wx, wy, wr] of WINDOWS) lights.push([x + wx, Y.deck + wy, wr]);
    if (!calm) for (const q of [190]) glow(x + q * 0.94, Y.deck + 34, 27 + Math.sin(now * 7 + q) * 1.5, '255,200,104', 0.3);
    if (FLOW.HOLD_IS_OPEN) shelf();
    c.font = 'italic 700 9px Georgia,serif';
    c.textAlign = 'center';
    c.fillStyle = '#ffe9c4';
    c.fillText('the hold, under the deck', x + 176, Y.deck + 88.5);
  }
  /* the way of living, seen from afar: the machine farther left gives the awning over the door, the one farther right what lies on the ledge,
     where the flowers were, and the pennant flies for both. Without such a machine she looks as ever */
  const LEDGE = [234, 716, 0.375]; // lab/flow_boat.js cut it there
  function livery() {
    const own = W.standing()
      .filter(t => 'awning_' + t.k in FLOW_ART) // the others get theirs once Ardy has seen this one
      .sort((a, b) => a.c - b.c);
    if (!own.length) return;
    const x = WORLD - 20,
      y = Y.deck - 389,
      left = own[0].k,
      right = own[own.length - 1].k;
    if (ok(pictures.ledge)) c.drawImage(pictures.ledge, x + LEDGE[0] * LEDGE[2], y + LEDGE[1] * LEDGE[2], 75, 33.75);
    art('ledge_' + right, x + 140, Y.deck - 91);
    art('awning_' + left, x + 271, Y.deck - 84);
    if (W.level < 4) art('mast', WORLD + 2, Y.deck); // later the sail stands there, and carries it
    pennant(left, WORLD + 4, Y.deck - 92);
  }
  /* in slices, so that it ripples from the mast outwards */
  function pennant(k, x, y) {
    for (let i = 0; i < 46; i += 2) {
      c.save();
      c.beginPath();
      c.rect(x + i, y - 20, 2.4, 40);
      c.clip();
      art('pennant_' + k, x, y + (calm ? 0 : Math.sin(now * 4.2 - i * 0.16) * i * 0.05));
      c.restore();
    }
  }
  /* the shelf in the hold: what came in, kind by kind, on three boards */
  function shelf() {
    const n = Math.max(0, W.pantry.n - flying('shelf')),
      L = Object.entries(W.pantry.mix).flatMap(([k, q]) => Array(q.n).fill(k)),
      hop = Math.max(0, 1 - (now - shelved) / 0.35) * 3;
    L.slice(0, Math.min(n, 15)).forEach((k, i) => icon(k, WORLD + 246 + (i % 5) * 16.5, [LOW, Y.deck + 57.5, Y.deck + 40.5][Math.floor(i / 5)] - 8 - (i === Math.min(n, 15) - 1 ? hop : 0), 17));
    if (n) ready_(WORLD + 279, Y.deck + 19, L[L.length - 1], n, 0.8);
  }
  const WINDOWS = [[100, -38, 58], [100, -152, 54], [196, -38, 50], [196, -152, 50], [182, 34, 52], [70, 40, 40]]; // prettier-ignore
  let lights = []; // lights of this picture, laid over the dark of the night
  function raft() {
    if (W.level >= 4) {
      c.save();
      c.translate(WORLD + 2, Y.deck);
      c.scale(1, 1 + (calm ? 0 : Math.sin(now * 2.1) * 0.02));
      art('vane', 0, 0, { z: W.sail ? 1.6 : 1.5 });
      c.restore();
    }
    boat();
    const old = W.raft !== 'whole';
    if (old) painted('wreck', 534, 156);
    else (floats(), painted('raft', 500, 106));
  }
  /* where the water of a line goes when the gutter ends, and out of the barrels into the lines */
  function falls(F) {
    if (!W.level || W.off.pump) return;
    for (const t of W.things)
      if (t.k === 'tank') {
        const y = GUT[t.s] - 1;
        if (W.at('lane', t.c - 1, t.s)) fall(t.c * CW + 1, BASE[t.s] - 64, y + 2, 6);
        if (W.at('lane', t.c + 2, t.s)) fall((t.c + 2) * CW - 1, BASE[t.s] - 64, y + 2, 6);
        if (t.s === 1 && (W.at('lane', t.c, 0) || W.at('lane', t.c + 1, 0))) fall(t.c * CW + (W.at('lane', t.c, 0) ? 30 : 62), Y.boards + 8, GUT[0] - 1, 7);
      }
    for (const [key, v] of F.fed) {
      if (v.by !== 'water') continue;
      const [s, q] = key.split(',').map(Number),
        n = q + v.dir;
      if (W.at('lane', n, s)) continue;
      const x = v.dir > 0 ? (q + 1) * CW + 3 : q * CW - 3,
        inside = n >= 0 && n < FLOW.COLS;
      if (s === 1) {
        if (!inside || W.boards(n) || W.at('floor', n, 1)) continue;
        fall(x, GUT[1] + 1, W.at('lane', n, 0) ? GUT[0] - 1 : BASE[0] - 16, 7);
      } else if (!inside) fall(v.dir > 0 && home() ? WORLD - 19 : x, GUT[0] + 1, Y.water, 7); // beside the chute: water stays out of the boat
      else if (!W.at('floor', n, 0)) (fall(x, GUT[0] + 1, BASE[0], 7), fall(x, Y.deck + 12, Y.water + 1, 6));
    }
  }
  /* where water and harvest will go; `extra` is the piece under the finger */
  function shadows(extra) {
    if (extra) W.things.push(extra);
    const F = W.solve(),
      quiet = !extra && !hand && grab?.mode !== 'move'; // only to look at: thinner
    c.setLineDash([7, 6]);
    if (quiet) c.globalAlpha = 0.8;
    c.lineDashOffset = -now * 24;
    const poly = (pts, col) => {
      c.beginPath();
      pts.forEach((p, i) => (i ? c.lineTo(...p) : c.moveTo(...p)));
      c.strokeStyle = '#17414dcc';
      c.lineWidth = quiet ? 4 : 5.5;
      c.stroke();
      c.strokeStyle = col;
      c.lineWidth = quiet ? 2.2 : 3;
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
    const way = (from, path) => poly([from, ...track(path).map(p => p.at)], '#ffb347');
    if (W.level >= 2 || extra) {
      const chains = W.things.filter(t => t.k === 'chain');
      for (const t of W.things)
        if (W.drops(t, F)) {
          const r = W.roll(t.k, FLOW.VALUE[t.k], t.c, F, true);
          way(spot({ c: t.c, row: 'f1' }), r.path);
          r.hold || arrow(r.to);
        }
      for (const ch of chains) {
        const kinds = new Set(W.below(ch).map(r => r.k)),
          out = W.chainOut(ch.c),
          x = (ch.c + 0.5) * CW;
        for (const k of kinds) {
          if (!out) (poly([[x, Y.under + 46], [x, BASE[0] - 8]], '#ffb347'), arrow(ch.c));
          else {
            const r = W.roll(k, FLOW.VALUE[k], out.c, F, true);
            poly([[x, Y.under + 46], [x, GUT[0] - 7], ...track(r.path).map(p => p.at)], '#ffb347');
            r.hold || arrow(r.to);
          }
        }
      }
    }
    c.setLineDash([]);
    c.globalAlpha = 1;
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
  /* ---------- arrangements: things slide to their new places, and what is missing is only an outline ---------- */
  const slides = new Map(), // number of the thing: { x, y, at }: how far from its place it began, and when
    SLIDE = 0.9;
  let lacking_ = []; // places of an arrangement nobody stands in: [kind, column, floor]
  const high = (k, c, s) => (K[k].layer === 'lane' ? GUT[s] : K[k].layer === 'under' ? Y.under : K[k].layer === 'boards' ? Y.boards : foot({ k, c, s }));
  function arrange(i) {
    const was = new Map(W.things.map(t => [t.id, [t.k, t.c, t.s]])),
      n = W.layouts[i].n,
      u = W.useLayout(i);
    if (u.no) return note(u.no);
    hand = sel = last = null;
    offer(null);
    traced = null;
    slides.clear();
    if (!calm)
      for (const t of W.things) {
        const q = was.get(t.id);
        if (!q) slides.set(t.id, { x: 0, y: -46, at: now });
        else if (q[1] !== t.c || q[2] !== t.s) slides.set(t.id, { x: (q[1] - t.c) * CW, y: high(...q) - high(t.k, t.c, t.s), at: now });
      }
    lacking_ = u.places;
    /* the view shows all that moved, and goes back to where it was */
    const seen = [...W.things.filter(t => slides.has(t.id)).map(t => t.c), ...u.places.map(q => q[1])];
    if (seen.length) ((show_ = { back: cam.zoom, l: Math.min(...seen) * CW, r: (Math.max(...seen) + 2) * CW, end: 0 }), (zooming = glide = null));
    past.push([u.undo]);
    if (past.length > 30) past.shift();
    if (he.upstairs() && !W.boards(Math.floor(he.me.x / CW))) he.home();
    const lost = Object.values(u.missing).reduce((a, q) => a + q, 0),
      kinds = Object.keys(u.missing).map(k => K[k].n.toLowerCase()); // three by name, the dashed places tell the rest
    note(
      (lost
        ? `${lost} piece${lost > 1 ? 's are' : ' is'} missing: ${kinds.slice(0, 3).join(', ')}${kinds.length > 3 ? `, and ${kinds.length - 3} more` : ''}.`
        : `“${n}” is in place.${u.stored ? ` ${u.stored} piece${u.stored > 1 ? 's wait' : ' waits'} in the shed.` : ''}`) + ' Undo is in Build.',
    );
    tone(pitch(7), 0.25, 0.06, 'triangle');
    tone(pitch(9), 0.3, 0.05, 'triangle', 0.12);
  }
  function outlines() {
    if (!lacking_.length) return;
    c.save();
    c.setLineDash([5, 4]);
    c.lineWidth = 2;
    c.strokeStyle = '#fff6dc';
    for (const [k, col, s] of lacking_) {
      const w = (K[k].w || 1) * CW,
        l = K[k].layer,
        y = high(k, col, s),
        [a, b] = l === 'lane' ? [y - 8, 20] : l === 'under' ? [y + 2, 60] : l === 'boards' ? [y - 6, 16] : [y - 44, 44];
      c.beginPath();
      c.roundRect(col * CW + 3, a, w - 6, b, 6);
      c.fillStyle = '#3a241555';
      c.fill();
      c.stroke();
    }
    c.restore();
  }
  /* an arrangement, small: only the part where something stands */
  function mini(L, w, h) {
    const all = [W.things, W.shed, over, lights, dusk],
      ends = L.length ? L : [['crate', 14, 0]],
      left = Math.min(...ends.map(q => q[1])),
      right = Math.max(...ends.map(q => q[1] + (K[q[0]]?.w || 1))),
      z = Math.min(w / ((Math.max(right - left, 12) + 1) * CW), h / (Y.end - Y.boards + 100)),
      wide = w / z,
      x0 = ((left + right) / 2) * CW - wide / 2;
    c.save();
    c.fillStyle = '#a9dbe6';
    c.fillRect(0, 0, w, h);
    c.scale(z, z);
    c.translate(-x0, h / z - Y.end + 6);
    c.fillStyle = '#4fa6b4';
    c.fillRect(x0, Y.water, wide, 400);
    c.fillStyle = '#a8703c';
    c.fillRect(Math.max(x0, 0), Y.deck, Math.min(WORLD, x0 + wide) - Math.max(x0, 0), 14);
    W.things = L.filter(q => K[q[0]]).map(q => ({ ...ghostOf(...q), v: 0 }));
    W.shed = [];
    over = null;
    lights = [];
    const F = W.solve();
    for (const t of [...W.things].sort((a, b) => rank(a) - rank(b))) drawThing(t, F, 0, 0);
    [W.things, W.shed, over, lights] = all;
    c.restore();
  }
  function drawThing(t, F, power, ready) {
    const g = slides.get(t.id);
    if (!g) return drawAt(t, F, power, ready);
    const q = 1 - Math.min(1, (now - g.at) / SLIDE),
      e = q * q * (3 - 2 * q);
    if (!q) slides.delete(t.id);
    c.save();
    c.translate(g.x * e, g.y * e);
    drawAt(t, F, power, ready);
    c.restore();
  }
  function drawAt(t, F, power, ready) {
    const x = t.c * CW,
      y = foot(t);
    if (K[t.k].bed) {
      const near = d => {
        const o = W.at('floor', t.c + d, t.s);
        return o && K[o.k].bed;
      };
      bed(t, x, y, near(-1), near(1));
      const fed = F.fed.get(t.s + ',' + t.c);
      if (fed?.by === 'water' && !calm) drip(x + CW / 2, GUT[t.s] + 12, y - 16, t.c);
    } else if (t.k === 'boards') drawBoards(t);
    else if (t.k === 'tank') barrel(t, x, y, ready);
    else if (t.k === 'gutter') trough(x, GUT[t.s], F.fed.get(t.s + ',' + t.c), t.s, !!W.at('lane', t.c - 1, t.s), !!W.at('lane', t.c + 1, t.s), t.c);
    else if (t.k === 'crate') crateBox(t, x, y, Math.max(0, t.n - flying(t.id)), t.last);
    else if (t.k === 'pot') pot(t, x, y, Math.max(0, t.n - flying(t.id)));
    else if (t.k === 'post') postBox(t, x, y);
    else if (t.k === 'tree') tree(t, x, y);
    else if (t.k === 'coop') coopBox(t, x, y);
    else if (['churn', 'jar', 'soap', 'loom'].includes(t.k)) machineBox(t, x, y);
    else if (t.k === 'stall') stallBox(t, x, y);
    else if (t.k === 'hut') hutBox(t, x, y);
    else if (t.k === 'kelp' || t.k === 'clam') rope(t, x, Y.under);
    else if (t.k === 'net') netBox(t, x, Y.under);
    else if (t.k === 'trough') feeder(t, x, y);
    else if (t.k === 'table') longTable(t, x, y);
    else if (t.k === 'boom') cargoBoom(t, x, y);
    else if (t.k === 'chain') {
      if (t.id < 0) chain(t, x, Y.under, false);
      chain(t, x, Y.under, true);
    }
    else {
      trough(x, GUT[0], F.fed.get('0,' + t.c), 0, !!W.at('lane', t.c - 1, 0), !!W.at('lane', t.c + 1, 0), t.c);
      machine(t, x, GUT[0]);
    }
  }
  const ORDER = ['tree', 'boards', 'hut', 'coop', 'post', 'stall', 'churn', 'jar', 'soap', 'loom', 'bed', 'tank', 'crate', 'pot', 'trough', 'table', 'boom', 'gutter', 'mill', 'presser', 'kelp', 'clam', 'net', 'chain'];
  const rank = t => ORDER.indexOf(K[t.k].bed ? 'bed' : t.k);
  const signs = () => {
    const L = over || [];
    over = null;
    for (const f of L) f();
  };
  let upper = false; // whether there is an upper floor: then the view stands a little farther off
  function paint(dt) {
    const two = W.things.some(t => t.k === 'boards');
    if (two !== upper) ((upper = two), zoom(cam.zoom));
    const s = cam.z * cam.k;
    c.setTransform(s, 0, 0, s, -cam.x * s, -cam.top * s);
    const F = W.solve(),
      power = W.power(),
      ready = W.waiting() + W.lifts(night_());
    world();
    raft(F);
    drive();
    wheel();
    const moving = grab?.mode === 'move' ? grab.t : null;
    he.ladders();
    over = [];
    for (const t of W.things) if (t.k === 'chain' && t !== moving) chain(t, t.c * CW, Y.under, false);
    for (const t of [...W.things].sort((a, b) => rank(a) - rank(b))) {
      c.globalAlpha = t === moving ? 0.25 : 1;
      drawThing(t, F, power, ready);
    }
    c.globalAlpha = 1;
    drawGuests();
    outlines();
    falls(F);
    if (home()) art('chute', CHUTE, GUT[0] - 1, { z: 0.8, tall: 1.26 });
    bells();
    caller_();
    asker();
    signs();
    guests();
    for (const [col, p] of Object.entries(W.piles)) {
      const x = (+col + 0.5) * CW;
      for (let i = 0; i < Math.min(4, p.n); i++) icon(p.k, x + ((i * 13) % 26) - 13, BASE[0] - 8 - (i > 2 ? 9 : 0), 19);
      badge(p.n, x + 15, BASE[0] - 24);
    }
    wreck();
    eating(dt);
    dining();
    stowing();
    swimIn();
    drawShadows();
    works();
    drawTobi();
    if (W.raft === 'whole' && building && !hand && !drag && !W.stage) {
      /* a green arrow stands over what can be made better now */
      const [wx, wy] = wheelMid(),
        h = W.coop(),
        shop = standing('stall');
      if (can('wheel')) arrowUp(wx, wy - (W.level ? 18 : 40));
      if (h && can('house')) arrowUp(h.c * CW + 52, BASE[0] - 124);
      const net = standing('net');
      if (net && can('net')) arrowUp((net.c + 1.5) * CW, Y.under + 40);
      const eats = standing('trough');
      if (eats && can('trough')) arrowUp((eats.c + 1) * CW, BASE[0] - 74);
      const laid = standing('table');
      if (laid && can('table')) arrowUp((laid.c + 1.5) * CW, BASE[0] - 74);
      const mast = standing('boom');
      if (mast && can('boom')) arrowUp((mast.c + 1) * CW + 34, BASE[0] - 58);
      if (shop && can('stall')) arrowUp(shop.c * CW + (W.shop > 1 ? 82 : 46), BASE[0] - (W.shop > 1 ? 106 : 70));
    }
    /* what the animals left, and the egg she hid */
    for (const g of gifts()) {
      if (g.l && guests_[g.l]) continue;
      if (g.k === 'compost') for (let i = 0; i < Math.min(3, g.n); i++) icon('compost', g.x + [0, -11, 6][i], BASE[0] - 10 - (i > 1 ? 13 : 0), 21);
      ready_(g.x, g.y - (g.k === 'compost' ? 27 : 0), g.k, g.n, 0.95);
    }
    if (W.egg !== null) {
      const x = (W.egg + 0.5) * CW + 14;
      icon('egg', x, BASE[0] - 5, 10, 0.4);
      if (W.animals[1] || Math.sin(now * 2.4) > 0.9) star(x + 5, BASE[0] - 12, 4 + Math.sin(now * 5) * 2);
    }
    lightUp(F, power, ready);
    he.draw(c);
    /* the skin of the water, over everything that hangs below */
    skin(cam.x, Math.min(cam.x + cam.w, WORLD + 6));
    if (dusk > 0) {
      c.fillStyle = `rgba(12,26,58,${0.33 * dusk})`;
      c.fillRect(cam.x, cam.top, cam.w, cam.h);
      const lit = dusk > 0.45 ? Math.floor((now - litAt) * 5) : 0;
      let i = 0;
      for (const t of W.things.filter(t => t.k === 'boards').sort((a, b) => a.c - b.c)) if (i++ < lit) lantern((t.c + 2) * CW, Y.boards + 8);
      for (const t of W.things.filter(t => t.k === 'tank')) if (i++ < lit) lantern((t.c + 1) * CW, BASE[t.s] - 112);
      if (i++ < lit) lantern(WORLD - 6, Y.lane0);
      c.globalCompositeOperation = 'lighter';
      if (lit > 1) for (const [x, y, w] of lights) glow(x, y, w, '255,170,70', (0.5 + (calm ? 0 : Math.sin(now * 5 + x) * 0.02)) * dusk);
      c.globalCompositeOperation = 'source-over';
      lights = [];
    }
    /* what is in the hand */
    const held = drag?.k || (hand !== 'away' && !moving ? hand : null),
      to = drag ? drag.q : hover;
    if (held) greens(held);
    else if (sel && !moving) (greens(sel.k, sel), frameOf(sel));
    else if (moving) greens(moving.k, moving);
    if (held && to) {
      const t = ghostOf(held, to.c, to.s),
        no = whyNot(held, t.c, t.s);
      shadows(no ? null : t);
      if (no && drag) {
        /* not here: it hangs at the finger, pale */
        c.save();
        c.globalAlpha = 0.5;
        c.translate(drag.p.x - (t.c + (K[held].w || 1) / 2) * CW, drag.p.y + 20 - foot(t));
        drawThing(t, W.solve(), power, 0);
        c.restore();
      } else if (!no) ((c.globalAlpha = drag ? 0.85 : 0.6), drawThing(t, W.solve(), power, 0), (c.globalAlpha = 1));
    } else if (moving) {
      const q = grab.over,
        no = q.c === moving.c && q.s === moving.s ? '' : whyNot(moving.k, q.c, q.s, moving);
      const old = [moving.c, moving.s];
      if (!no) [moving.c, moving.s] = [q.c, q.s];
      shadows(null);
      [moving.c, moving.s] = old;
      const m = { ...moving, c: q.c, s: q.s },
        k = K[moving.k];
      const y = k.layer === 'under' ? Y.under : k.layer === 'boards' ? Y.boards : foot(m) - 56;
      c.fillStyle = no && !(k.bed && K[W.at('floor', q.c, q.s)?.k]?.bed) ? '#e2502f55' : '#fff5';
      c.fillRect(q.c * CW, y, CW * (k.w || 1), 56);
      c.save();
      c.translate(0, -14); // above the finger
      drawThing(m, W.solve(), power, 0);
      c.restore();
    } else if (building && !trial && !traced) shadows(null); // while one builds, water and harvest always show their way
    if (building && !trial) hints(moving || held);
    else if (!building) point();
    for (const f of flights) {
      if (f.wait > 0) continue;
      const rolls = f.i > 0 && Math.abs(f.y - GUT[0] + 7) < 3,
        b = f.bob ? Math.exp(-(now - f.bob) * 9) * Math.sin((now - f.bob) * 30) : 0;
      if (rolls && !calm && Math.random() < 0.3) drops.push({ x: f.x + Math.random() * 8 - 4, y: f.y + 6, vx: Math.random() * 40 - 20, vy: -45, t: 0.22, r: 1.2 });
      icon(f.k, f.x, f.y + (rolls ? b * 1.6 : 0), 25, calm ? 0 : f.x / 13 + (f.y > GUT[0] ? 0 : f.y / 60));
    }
    for (const d of drops) {
      if (d.wait > 0) continue;
      if (d.leaf) {
        c.save();
        c.translate(d.x, d.y);
        c.rotate(d.leaf + d.t * 9);
        c.fillStyle = d.col;
        c.beginPath();
        c.ellipse(0, 0, 4, 1.9, 0, 0, 7);
        c.fill();
        c.restore();
      } else disc(d.x, d.y, d.r || 2, d.col || '#c9f0ff');
    }
    for (const w of words) {
      c.globalAlpha = Math.min(1, w.t * 3);
      if (w.k) icon(w.k, w.x - 24, w.y - 5, 20);
      if (w.s === '♥') icon('heart', w.x, w.y, w.size || 16);
      else words_(w.s, w.x, w.y, w.size || 14, '#ffe28a');
      c.globalAlpha = 1;
    }
    if (site && open) {
      c.globalAlpha = 0.7;
      drawThing(ghostOf(STANDS[site.k], site.c, 0), F, power, 0);
      c.globalAlpha = 1;
    }
    if (dark > 0) {
      c.fillStyle = `rgba(10,22,52,${Math.min(0.86, dark * 0.9)})`;
      c.fillRect(cam.x, cam.top, cam.w, cam.h);
    }
    if (flash > 0) {
      c.fillStyle = `rgba(255,214,140,${flash * 0.3})`;
      c.fillRect(cam.x, cam.top, cam.w, cam.h);
    }
  }

  /* ---------- a thing was touched: where its goods come from and where they go lights up, and everything else steps back ---------- */
  let traced = null, // { t, q: links, at, end }
    wayKey = '',
    wayList = [];
  const mapKey = () => W.things.map(t => t.k + t.c + '.' + t.s).join() + W.level + W.house + W.shop + JSON.stringify(W.parts) + JSON.stringify(W.off);
  function ways() {
    const key = mapKey();
    if (key !== wayKey) ((wayKey = key), (wayList = W.ways()));
    return wayList;
  }
  const byId = i => W.things.find(t => t.id === i);
  function trace(t, secs) {
    const q = W.links(t);
    traced = q.ways.length || q.water.length ? { t, q, at: now, end: now + secs, key: mapKey() } : null;
    /* both ends belong in the picture: when one is outside, the view makes room, and goes back after */
    if (traced && !building && !flights.length) {
      const ends = [t.id, ...q.from, ...q.to, ...(t.k === 'tank' ? q.water : [])].flatMap(i => (i === 'shelf' ? [WORLD + 240, WORLD + 320] : byId(i) ? [byId(i).c * CW, (byId(i).c + (K[byId(i).k].w || 1)) * CW] : [])),
        l = Math.min(...ends),
        r = Math.max(...ends);
      if (l < cam.x + 10 || r > cam.x + cam.w - 10) ((show_ = { back: cam.zoom, l, r, end: 0, look: traced }), (zooming = glide = null));
    }
    return traced;
  }
  /* in Play a tap only works. What a thing is for shows when a finger rests on it, until the next touch */
  const LOOK = 0.55; // longer than a slow tap
  const said = new Set();
  let looked = false;
  let teach = 0; // 1: a machine was tapped, so say once that a finger may rest on it; 2: said
  function explain() {
    const p = grab.p,
      t = p.x > WORLD ? (FLOW.HOLD_IS_OPEN && p.y > Y.deck - 14 ? W.at('floor', Math.floor(p.x / CW), 0) : null) : under(p);
    if (!t) return;
    grab.mode = 'look';
    teach = 2;
    looked = true;
    trace(t, 9);
    note(`${K[t.k].n}. ${told(t) || (K[t.k].bed ? 'Water it, and it grows overnight.' : ABOUT[t.k] || HOW[t.k] || '')}`);
    navigator.vibrate?.(18);
    keep();
  }
  function unlook() {
    if (building || !looked) return;
    looked = false;
    if (show_?.look) ((zooming = show_.back), (show_ = null), (following = false));
    traced = null;
    noted = now;
    $('note').style.opacity = 0;
  }
  /* the same in words: what goes in, and what comes out where */
  function told(t) {
    if (t.k === 'boom') return t.order ? `It waits for ${some(t.order.want)}, for ${t.order.to}.${W.craftOf('boom').lvl > 2 ? ' All the rest rolls on.' : ' Load it from your bag.'}` : '';
    const q = W.links(t),
      set = L => [...new Set(L)],
      list = L => set(L.map(k => called(k).toLowerCase())).join(', '),
      place = i => (i === 'shelf' ? 'the shelf in the hold' : i === null ? 'the bare deck' : 'the ' + K[byId(i).k].n.toLowerCase());
    if (t.k === 'tank') return (q.water.length ? `It waters ${q.water.length} beds.` : 'Its water reaches no bed yet.') + (W.best && !W.guest && !W.stage ? ` Best pull: ${fmt(W.best.v)} coins, on day ${W.best.day}.` : '');
    if (!q.ways.length) return '';
    const pass = q.ways.filter(w => w.start !== t.id && w.end !== t.id),
      into = q.ways.filter(w => w.end === t.id).concat(pass),
      out = q.ways.filter(w => w.start === t.id).concat(pass);
    return [into.length && `In: ${list(into.map(w => (w.end === t.id ? w.k : w.was)))}.`, out.length && `Out: ${list(out.map(w => w.k))}, to ${set(out.map(w => place(w.end))).slice(0, 2).join(' and ')}.`].filter(Boolean).join(' ');
  }
  /* a frame around a thing, with a word on it */
  function framed(t, col, word) {
    const shelf = t === 'shelf',
      l = !shelf && K[t.k].layer,
      w = shelf ? 90 : (K[t.k].w || t.run || 1) * CW,
      x = shelf ? WORLD + 234 : t.c * CW,
      [y, h] = shelf ? [Y.deck + 28, 48] : l === 'under' ? [Y.under - 2, 74] : l === 'lane' ? [GUT[t.s] - 12, 26] : [foot(t) - (below(t) ? 46 : 58), below(t) ? 48 : 60];
    c.beginPath();
    c.roundRect(x - 1, y, w + 2, h, 8);
    c.strokeStyle = '#fffbe6';
    c.lineWidth = 4.6;
    c.stroke();
    c.strokeStyle = col;
    c.lineWidth = 2.6;
    c.stroke();
    if (!word) return;
    const l2 = word.length * 5.6 + 12,
      m = x + w / 2;
    c.beginPath();
    c.roundRect(m - l2 / 2, y + h - 5, l2, 14, 7);
    c.fillStyle = col;
    c.fill();
    c.strokeStyle = '#fffbe6';
    c.lineWidth = 1.4;
    c.stroke();
    c.font = '700 10px Georgia,serif';
    c.textAlign = 'center';
    c.fillStyle = '#fff';
    c.fillText(word, m, y + h + 5.4);
  }
  function lightUp(F, power, ready) {
    if (!traced) return;
    if (now > traced.end || traced.key !== mapKey() || !byId(traced.t.id)) return (traced = null);
    const { t, q, at, end } = traced,
      a = Math.min(1, (now - at) * 5, (end - now) * 4),
      ids = new Set([t.id, ...q.from, ...q.to, ...q.ways.flatMap(w => w.via)]);
    c.save();
    c.globalAlpha = a;
    if (!building) {
      c.fillStyle = '#10223f7a';
      c.fillRect(cam.x, cam.top, cam.w, cam.h);
      over = [];
      for (const o of [...W.things].sort((x, y) => rank(x) - rank(y))) if (ids.has(o.id)) (drawThing(o, F, power, 0), (c.globalAlpha = a));
      signs();
      if (q.to.includes('shelf')) shelf();
      if (home() && q.ways.some(w => w.path.some(p => p.row === 'rail'))) art('chute', CHUTE, GUT[0] - 1, { z: 0.8, tall: 1.26 });
    }
    /* the ways themselves, with light running along them */
    const done = new Set();
    for (const w of q.ways) {
      let pts = track(w.path).map(p => p.at);
      const key = pts.join(),
        [a, b] = pts;
      /* what goes by hand flies over the others in a bow */
      if (w.hand) pts = Array.from({ length: 17 }, (_, i) => [lerp(a[0], b[0], i / 16), lerp(a[1], b[1], i / 16) - Math.sin((i / 16) * Math.PI) * Math.min(64, 16 + Math.abs(b[0] - a[0]) * 0.3)]);
      /* along the gutter first, then straight down */
      else pts = pts.flatMap((q, i) => (i && Math.abs(q[0] - pts[i - 1][0]) > 12 && q[1] - pts[i - 1][1] > 30 ? [[q[0], pts[i - 1][1]], q] : [q]));
      if (done.has(key)) continue;
      done.add(key);
      c.lineJoin = c.lineCap = 'round';
      for (const [col, wide, dash] of [['#4a2814', 6.4, []], ['#ffb93e', 4, []], ['#fffbe0', 2.4, [3, 15]]]) { // prettier-ignore
        c.setLineDash(dash);
        c.lineDashOffset = -now * 52;
        c.beginPath();
        pts.forEach((p, i) => (i ? c.lineTo(...p) : c.moveTo(...p)));
        c.strokeStyle = col;
        c.lineWidth = wide;
        c.stroke();
      }
      c.setLineDash([]);
      c.lineCap = 'butt';
      if (w.hand) (disc(...pts[8], 9, '#fffaf0', 1.4), icon(w.k, ...pts[8], 14));
    }
    /* neighbours of one kind share a frame */
    const rows = L => {
      const R = [];
      for (const o of L.map(i => (i === 'shelf' ? i : byId(i))).filter(Boolean).sort((a, b) => a.s - b.s || a.c - b.c)) {
        const last = R.at(-1);
        if (last?.k && last.k === o.k && last.s === o.s && last.c + last.run === o.c) last.run++;
        else R.push(o === 'shelf' ? o : { id: o.id, k: o.k, s: o.s, c: o.c, run: 1 });
      }
      return R;
    };
    for (const o of rows(q.from)) framed(o, '#2f8f86', 'from');
    for (const o of rows(q.to)) framed(o, t.k === 'tank' ? '#3a93c4' : '#c9762a', t.k === 'tank' ? 'water' : 'to');
    framed(t, '#7a4a2a', '');
    c.restore();
  }

  /* ---------- the hero (flow-play.js), and what happens when his hand has met a thing ---------- */
  const NAMES = { egg: 'Egg', milk: 'Milk', slime: 'Slime', wool: 'Wool', custard: 'Custard', compost: 'Compost', butter: 'Butter', soap: 'Soap', cloth: 'Cloth', jam: 'Jam', flour: 'Flour', oil: 'Oil', juice: 'Juice', fig: 'Fig', kelp: 'Kelp', clam: 'Clam', bream: 'Bream', eel: 'Eel', ribbon: 'Ribbon fish', fish: 'Fish', ...Object.fromEntries(FLOW.DISHES.map(d => [d.k, d.n])) },
    called = k => NAMES[k] || K[k]?.n || k;
  const he = PLAY({
    W,
    K,
    CW,
    WORLD,
    DOOR,
    note,
    art,
    toShip: x => (x - WORLD + 20) / SHIP.k + SHIP.x0,
    follow: () => ((following = true), (glide = null)),
    puff: (x, y, d) => drops.push({ x, y, vx: d * (12 + Math.random() * 16), vy: -16, t: 0.28, r: 1.5, col: '#e8d2a688' }),
    show(g, k, z) {
      const back = c;
      c = g;
      icon(k, 0, 0, z);
      c = back;
    },
    tired: () => (note('He is tired. Eat something: tap the cup. Or sleep: tap the door of the boat.'), SOUND.play('tap')),
    tend(t) {
      const r = W.tend(t),
        x = (t.c + 0.5) * CW,
        y = BASE[t.s];
      if (r.got) {
        bump[t.id] = now;
        SOUND.play(K[t.k].bed ? 'pull' : 'pick');
        if (K[t.k].bed) leaves(x, y - 26);
        got(t.k, r.n, x, K[t.k].bed ? y - 50 : Y.deck - 30);
      } else if (r.wet) {
        SOUND.play('pour');
        for (let i = 0; i < 14; i++) drops.push({ x: x + Math.random() * 28 - 14, y: y - 40 - Math.random() * 12, vy: 20, t: 0.36, r: 1.8 });
      } else if (r.spread) {
        SOUND.play('sow');
        bump[t.id] = now;
        words.push({ s: 'next harvest × 2', x, y: y - 50, t: 1.6, size: 12 });
        for (let i = 0; i < 16; i++) drops.push({ x: x + Math.random() * 24 - 12, y: y - 40, vx: Math.random() * 50 - 25, vy: -10, t: 0.42, r: 1.4, col: i % 3 ? '#f0c860' : '#5a3a24' });
      } else if (r.sown) {
        SOUND.play('sow');
        for (let i = 0; i < 5; i++) drops.push({ x: x + Math.random() * 16 - 8, y: y - 34, vy: 10, t: 0.3, r: 1.3, col: '#7a4a26' });
      }
      hud();
    },
  });
  /* something came into the bag: it is said where it happened, and the bag nods */
  function got(k, n, x, y) {
    words.push({ s: '+' + n, k, x, y, t: 1.2 });
    const b = $('bag');
    b.style.animation = 'none';
    void b.offsetWidth;
    b.style.animation = '';
  }
  const inBag = () => Object.fromEntries(Object.entries(W.bag || {}).map(([k, q]) => [k, q.n]));
  /* do something that may fill the bag, and show what came */
  function bagged(f, x, y) {
    const was = inBag(),
      r = f();
    let i = 0;
    for (const [k, n] of Object.entries(inBag())) if (n > (was[k] || 0)) got(k, n - (was[k] || 0), x, y - 17 * i++);
    if (i) SOUND.play('crop');
    hud();
    keep();
    return i ? r : null;
  }
  const uncover = () => {
    if (!W.order?.done) return;
    const [a, b] = plot(W.order.k, W.order.c);
    he.reach(clamp((a + b) / 2, 30, WORLD), 0, () => W.order?.done && (SOUND.play('tarp'), haul()), { move: 'haul', y: BASE[0] - 40, gap: 20 });
  };
  const goSleep = () => {
    if (building) build(false);
    he.sleep(() => night(false, true));
  };
  /* the lever of the nearest barrel; the one of an upper barrel is pulled from below, with a rope one has to imagine */
  function toLever(t) {
    t ??= W.things.filter(t => t.k === 'tank').sort((a, b) => Math.abs(a.c * CW - he.me.x) - Math.abs(b.c * CW - he.me.x))[0];
    if (!t) return;
    he.reach((t.c + 1) * CW + 16, t.s && he.upstairs() ? 1 : 0, pull, { y: BASE[t.s] - 30, gap: 13 });
  }
  const near = (x, y, w, h, p) => Math.abs(p.x - x) < w && p.y > y - h && p.y < y + 8;
  /* down in the hold: he kneels at the hatch and takes up what is on the shelf, or looks after a pot */
  function inHold(p) {
    const t = W.at('floor', Math.floor(p.x / CW), 0);
    if (t) return work(t, p);
    if (p.x < WORLD + 180 && !home()) return note('The hold, the cool room under the deck. Let the lower gutter reach the boat, and the harvest rolls in here.');
    he.reach(
      LADDER,
      0,
      () => {
        if (!W.pantry.n) return note(home() ? 'The shelf is empty. What no pot wants lands here.' : 'An empty shelf. In the game Tobi builds the hold first; here it is ready to try.');
        bagged(() => W.unshelve(), LADDER, BASE[0] - 44);
      },
      { move: 'heave', y: BASE[0] + 2, gap: 17 },
    );
  }
  /* a finger on the raft while he plays: he goes there and does what one does with it */
  function playTap(p) {
    const col = Math.floor(p.x / CW),
      mid = (col + 0.5) * CW;
    if (p.x > WORLD + 4 && p.y > Y.deck + 8 && FLOW.HOLD_IS_OPEN) return inHold(p);
    if (p.x > WORLD + 4) {
      if (near(CHEST, BASE[0], 24, 56, p)) return he.reach(CHEST, 0, () => (SOUND.play('wood'), panel('chest')), { y: BASE[0] - 30 });
      if (near(MAIL, BASE[0], 17, 66, p)) return he.reach(MAIL, 0, () => note('No letters today. In the game Mira and the others write to you here.'), { y: BASE[0] - 40 });
      if (near(DOOR, BASE[0], 26, 100, p)) return goSleep();
      const at = he.hit(p);
      return at === 'cat' ? he.pet() : at === 'me' ? he.wave() : he.go(p.x, 0);
    }
    if (W.raft !== 'whole') {
      const lump = W.lumps().find(q => Math.abs((q.c + 0.5) * CW - p.x) < 30 && p.y > Y.floor0);
      if (!lump) return he.hit(p) === 'cat' ? he.pet() : he.go(p.x, 0);
      const x = (lump.c + 0.5) * CW,
        y = BASE[0] - 30;
      return he.tug(x, () => {
        const r = W.clear(lump.c);
        if (r?.stuck) ((shaken = { c: lump.c, t: now + 0.4 }), SOUND.play('tug'));
        else if (r) {
          SOUND.play('pull');
          words.push({ s: '+' + r.got, x, y, t: 1 });
          const f = FLOW.FOUND[r.k];
          if (f) words.push({ s: '+' + f[1], k: MAT[f[0]], x: x + 14, y: y + 26, t: 1.4 });
          if (r.k === 'chest') note('Under the moss, a chest. Sea glass, and a note in Grandpa’s hand.');
          leaves(x, y);
        }
        hud();
        keep();
        return !!r?.stuck;
      });
    }
    if (onTarp(p)) return uncover();
    if (p.y > Y.deck && onWheel(p)) return panel('build:wheel');
    const low = p.y > Y.lane0 && p.y < Y.under,
      h = W.coop();
    if (callerAt(p)) return serveIt();
    if (askerAt(p)) return he.reach(asks.x, 0, () => W.small && (SOUND.play('tap'), panel('small')), { y: BASE[0] - 34, gap: 26 });
    if (low) {
      if (W.egg !== null && Math.abs(p.x - (W.egg + 0.5) * CW - 14) < 22) {
        const x = (W.egg + 0.5) * CW + 14;
        HERO.s.show = (g, z) => ((c = g), icon('egg', 0, 0, z * 1.4), (c = g0));
        return he.reach(x, 0, () => into(W.findEgg(), x, BASE[0] - 40), { move: 'pick', y: BASE[0] - 8 });
      }
      const g = gifts().find(g => Math.abs(p.x - g.x) < 24 && p.y > g.y - 16);
      if (g && g.l) stay = { l: g.l, x: stroll(g.l), t: now + 9 };
      if (g?.k === 'compost')
        return he.reach(g.x, 0, () => {
          bagged(() => { for (let i; (i = W.finds.findIndex(f => f.k === 'compost')) >= 0; ) W.collect(i); }, g.x, BASE[0] - 40); // prettier-ignore
          sackNote();
        }, { move: 'pluck', y: BASE[0] - 10 });
      if (g) return he.reach(g.x, 0, () => W.finds.includes(g.f) && into(W.collect(W.finds.indexOf(g.f)), g.x, BASE[0] - 40), { move: 'pluck', y: BASE[0] - 10 });
      for (let l = 1; h && l <= Math.min(4, W.house); l++)
        if (p.y > BASE[0] - 62 && Math.abs(p.x - animalX(h, l)) < 24) {
          if (guests_[l]) return; // it is eating
          stay = { l, x: stroll(l), t: now + 9 };
          const x = animalX(h, l);
          if (W.animals[l] && !W.meals[l] && W.crop()) {
            const k = W.crop();
            HERO.s.show = (g, z) => ((c = g), icon(k, 0, 0, z * 1.4), (c = g0));
            return he.reach(x, 0, () => feedIt(l, x), { move: 'offer', y: BASE[0] - 15, gap: 22 });
          }
          return he.reach(
            x,
            0,
            () => {
              const r = W.pet(l);
              stay.t = now + 1.6;
              SOUND.play(l === 1 ? 'cluck' : 'purr');
              if (!r.again) words.push({ s: '♥', x, y: BASE[0] - 54, t: 1, size: 20 });
              else note(W.meals[l] ? 'Petted and fed today.' : 'Petted already today. It would also eat a crop from your bag.');
              keep();
            },
            { move: 'pet', y: BASE[0] - 15, gap: 20 },
          );
        }
      if (W.piles[col] && p.y > Y.floor0) return he.reach(mid, 0, () => bagged(() => W.take(col), mid, BASE[0] - 40), { move: 'pluck', y: BASE[0] - 8 });
    }
    const t = under(p),
      swimmer = p.y > Y.under && !t && within().find(q => Math.abs(q.x - p.x) < 40);
    if (swimmer) return scoop(swimmer);
    if (!t || t.k === 'boards') {
      const at = he.hit(p);
      if (at === 'cat') return he.pet();
      if (at === 'me' && !he.going) return he.wave();
      return he.go(p.x, p.y < Y.boards + 6 ? 1 : 0);
    }
    work(t, p);
  }
  /* what to do with the first sacks */
  const sackNote = () => W.stats.spread || note('Compost. Tap a bed that has its water: its next harvest is double.');
  /* what came from an animal goes where it belongs, and otherwise into the bag */
  function into(r, x, y) {
    if (!r) return;
    SOUND.play('pick');
    if (r.sold) got(r.k, 1, x, y);
    else words.push({ s: 'into the ' + K[r.into.k].n.toLowerCase(), x, y, t: 1.2, size: 12 });
    hud();
    keep();
  }
  /* out of his hand: once a day for each of them, and in the morning there is a sack of compost */
  function feedIt(l, x) {
    const first = !W.stats.fed,
      r = W.feed(l);
    if (!r.ate) return;
    stay.t = now + 2;
    munch = { l, k: r.ate, t: now + 1.3 };
    SOUND.play(l === 1 ? 'cluck' : 'purr');
    words.push({ s: '♥', x, y: BASE[0] - 54, t: 1, size: 20 });
    if (first) note('It eats from your hand. Look beside the coop in the morning.');
    hud();
    keep();
  }
  let stay = { l: 0, t: 0 }; // the animal that waits for his hand
  function work(t, p) {
    const w = (K[t.k].w || 1) * CW,
      x = below(t) ? LADDER : clamp(p.x, t.c * CW + 14, t.c * CW + w - 14),
      s = t.s;
    if (!K[t.k].bed) teach ||= 1;
    const nudge = () => ((bump[t.id] = now), SOUND.play('wood'), he.go(x, s));
    if (K[t.k].bed) return he.row(t);
    if (t.k === 'kelp' || t.k === 'clam') {
      if (!W.ripe(t)) return note(`Still growing under there.`);
      return he.reach((t.c + 0.5) * CW, 0, () => W.ripe(t) && bagged(() => W.tend(t), x, BASE[0] - 44), { move: 'heave', y: BASE[0] + 2, gap: 17 });
    }
    if (t.k === 'trough') {
      const m = (t.c + 1) * CW;
      if (feasts.some(f => f.id === t.id)) return;
      return he.reach(p.x, 0, () => {
        bump[t.id] = now;
        if (t.sacks) return (bagged(() => W.takeSacks(t), m, BASE[0] - 50), sackNote());
        const n = W.give(t);
        SOUND.play('wood');
        if (n) (words.push({ s: `${n} from the bag`, x: m, y: BASE[0] - 56, t: 1.4, size: 12 }), hud(), keep());
        if (n && !Object.keys(W.animals).length) return note('Now pet the animals: only those you petted come and eat tonight.');
        if (!n && !said.has(t.k)) (said.add(t.k), note(t.inside.length >= W.room(t) ? 'Full. Tonight the animals you petted eat from it.' : W.coop() ? 'Any crop goes in. From your bag too.' : 'Nobody here eats from it yet. A Puffhen would.'));
      }, { y: BASE[0] - 24 });
    }
    if (t.k === 'table') {
      const m = (t.c + 1.5) * CW; // from the end that is nearer, so that he stands before nobody
      return he.reach(m + (he.me.x < m ? -58 : 58), 0, () => {
        bump[t.id] = now;
        const n = W.give(t);
        SOUND.play('wood');
        if (n) (words.push({ s: `${n} from the bag`, x: (t.c + 1.5) * CW, y: BASE[0] - 60, t: 1.4, size: 12 }), hud(), keep());
        if (n ? !W.stats.dined && !W.lamps : !said.has(t.k)) (said.add(t.k), note(t.inside.length ? 'It is laid. Guests come when the lamps are lit.' : 'Dishes from a pot go here, and custard. Nothing raw.'));
      }, { y: BASE[0] - 28 }); // prettier-ignore
    }
    if (t.k === 'boom') {
      const m = (t.c + 1) * CW;
      return he.reach(m + (he.me.x < m ? -50 : 44), 0, () => {
        bump[t.id] = now;
        SOUND.play('wood');
        panel('boom:' + t.id);
      }, { y: BASE[0] - 34 }); // prettier-ignore
    }
    if (t.k === 'net') {
      if (!t.inside.length) return note('Nothing in it yet. Something swims in every few hours.');
      return he.reach((t.c + 1.5) * CW, 0, () => ((t.lifted = now), bagged(() => W.liftNet(t), (t.c + 1.5) * CW, BASE[0] - 44)), { move: 'heave', y: BASE[0] + 2, gap: 17 });
    }
    if (t.k === 'tank') {
      if (W.level < 2) return note('The lever comes with the wheel at level 2.');
      if (W.hooked() && !W.lifts(true)) return note('The hook is on: ripe things fall one by one. Tap the wheel to take it off.');
      return toLever(t);
    }
    if (t.k === 'gutter') {
      const h = W.coop(),
        eggs = h && !t.s && t.c >= h.c - 1 && t.c <= h.c + (K.coop.w || 1) + 1; // the ones at the coop are not for water
      if (W.solve().fed.has(t.s + ',' + t.c) || W.links(t).ways.length || eggs || said.has(t.k)) return nudge();
      said.add(t.k);
      return note('The water does not reach this one. Press Build to change it.');
    }
    if (['chain', 'tree', 'mill', 'presser'].includes(t.k)) return nudge(); // they work by themselves
    he.reach(
      x,
      s,
      () => {
        if (t.k === 'coop') return panel('build:house');
        const sell = !t.n ? null : ['churn', 'jar', 'soap', 'loom'].includes(t.k) ? () => W.gather(t) : () => W.sell(t);
        let r = null;
        if (sell) {
          const was = t.n;
          bagged(() => (r = sell()), x, BASE[s] - 50);
          if (r?.posted) (SOUND.play('wood'), note(r.posted === 'post' ? 'Into the post crates.' : 'Onto the stall.'));
          if (t.n !== was) return tray();
        }
        if (t.k === 'pot') return panel('pot:' + t.id);
        const n = W.give(t);
        hear();
        if (n) {
          bump[t.id] = now;
          SOUND.play('wood');
          words.push({ s: `${n} from the bag`, x, y: BASE[s] - 56, t: 1.4, size: 12 });
          return (hud(), keep());
        }
        if (t.k === 'stall' || t.k === 'hut') return panel('build:' + t.k);
        /* why nothing happened: said once for every kind, and again only after the page was opened anew */
        bump[t.id] = now;
        SOUND.play('wood');
        if (!t.inside?.length && said.has(t.k)) return;
        said.add(t.k);
        note(
          t.inside?.length && t.k !== 'post'
            ? 'Ready in the morning.'
            : {
                crate: 'Empty. What rolls off the end of a gutter lands here.',
                churn: 'Eggs and milk go in. From your bag too.',
                jar: 'Radish, potato, or fig become jam overnight. From your bag too.',
                soap: 'Slime from the snail goes in.',
                loom: 'Wool from the rabbit goes in.',
                post: `${t.inside?.length || 0} inside. Full crates of four leave in the morning; a lit sign pays more.`,
              }[t.k],
        );
      },
      below(t) ? { move: 'heave', y: BASE[0] + 2, gap: 17 } : { y: BASE[s] - 30 },
    );
  }

  /* ---------- signs on the raft: where something is missing, and where to go next ---------- */
  let gapKey = '',
    gapList = [];
  function gaps() {
    const key = W.things.map(t => t.k + t.c + '.' + t.s).join() + W.level + W.house + W.open + JSON.stringify(W.gift);
    if (key !== gapKey) ((gapKey = key), (gapList = W.gaps().filter(g => !W.stage || g.fits.some(k => W.gift[k] > 0))));
    return gapList;
  }
  const gapAt = g => [(g.c + 0.5) * CW, g.layer === 'lane' ? GUT[g.s] - 2 : g.layer === 'under' ? Y.under + 40 : foot(g) - 25];
  function hints(busy) {
    if (busy || drag || sel) return;
    gaps().forEach((g, i) => {
      const [x, y] = gapAt(g),
        b = calm ? 0 : Math.sin(now * 3.6 - i) * 1.5,
        z = i ? 10 : 13;
      if (!i) glow(x, y, 34, '255,226,130', 0.7);
      disc(x, y, z + b, '#ffd257', 2.2);
      c.lineCap = 'round';
      line(x - 5, y, x + 5, y, INK, 3);
      line(x, y - 5, x, y + 5, INK, 3);
      c.lineCap = 'butt';
    });
  }
  /* a yellow arrow: here */
  function pointer(m, y) {
    const d = calm ? 0 : Math.sin(now * 3.4) * 4;
    c.beginPath();
    for (const [u, v] of [[-7, -22], [7, -22], [7, -9], [15, -9], [0, 8], [-15, -9], [-7, -9]]) c.lineTo(m + u, y - 14 + d + v); // prettier-ignore
    c.closePath();
    c.fillStyle = '#ffd257';
    c.fill();
    c.strokeStyle = INK;
    c.lineWidth = 2.4;
    c.stroke();
  }
  function point() {
    if (open || guide || he.going) return;
    const q = TIPS[tipAt]?.[2]?.();
    if (Array.isArray(q)) pointer(...q);
  }
  function frameOf(t) {
    const l = K[t.k].layer,
      w = (K[t.k].w || 1) * CW,
      [y, h] = l === 'under' ? [Y.under - 2, 70] : l === 'boards' ? [Y.boards - 7, 18] : l === 'lane' ? [GUT[t.s] - 12, 26] : [foot(t) - (below(t) ? 46 : 56), below(t) ? 48 : 58];
    c.strokeStyle = '#fffbe6';
    c.lineWidth = 5;
    c.beginPath();
    c.roundRect(t.c * CW - 2, y, w + 4, h, 8);
    c.stroke();
    c.strokeStyle = '#e2902f';
    c.lineWidth = 2.6;
    c.stroke();
  }
  /* ---------- notes, tips, and panels ---------- */
  let noted = 0;
  function note(s) {
    $('note').textContent = s;
    $('note').style.opacity = 1;
    /* where a net hangs, or is about to, the words stand in the sky instead of over the sea */
    const box = $('note').getBoundingClientRect(),
      from = cam.x + (box.left - $('sea').getBoundingClientRect().left) / cam.z,
      to = from + box.width / cam.z,
      hides = c => c * CW < to && (c + 3) * CW > from,
      hangs = k => !!K[k]?.craft && K[k].layer === 'under';
    $('note').classList.toggle('high', hangs(hand) || (W.order?.done && hangs(W.order.k) && hides(W.order.c)) || W.things.some(t => hangs(t.k) && hides(t.c)));
    noted = now + Math.max(3.4, s.length / 15); // long enough to be read
  }
  const beds = () => W.things.filter(t => K[t.k].bed);
  const above = t => t && [(t.c + (K[t.k].w || 1) / 2) * CW, BASE[t.s] - 50];
  /* one thing at a time: what to do, when it is done, and where it is: a place on the raft, or the name of a button */
  const TIPS = [
    ['Grandpa’s old raft. Tap what lies on it: he goes there and pulls it loose.', () => W.raft !== 'wreck' || !W.lumps().length, () => { const q = W.lumps().sort((a, b) => Math.abs(a.c * CW - he.me.x) - Math.abs(b.c * CW - he.me.x))[0]; return q && [(q.c + 0.5) * CW, BASE[0] - 34]; }], // prettier-ignore
    ['Bare boards. Ask Tobi to make her whole, then tap the door of the boat and sleep.', () => W.raft === 'whole', () => (W.raft === 'tobi' ? [DOOR, BASE[0] - 92] : 'lever')],
    ['Your first garden. Tap a bed with a drop: he waters the whole row.', () => W.stats.watered >= 4 || W.stats.slept || W.day >= 8, () => above(beds().find(t => !t.wet))],
    ['Enough for one day. Tap the door of the boat to sleep. The plants grow overnight.', () => W.stats.picked >= 1 || W.day >= 8 || beds().some(W.ripe), () => [DOOR, BASE[0] - 92]],
    ['Something is ripe. Tap it. Then tap the bare bed to sow, and once more to water.', () => (W.stats.picked >= 3 && W.stats.sown >= 1) || W.day >= 8 || W.level >= 1, () => above(beds().find(W.ripe) || beds().find(t => t.bare) || beds().find(t => !t.wet))],
    ['Now sell it: tap the chest beside the door. It is paid in the morning.', () => W.stats.sold >= 1 || W.day >= 10 || W.level >= 1, () => [CHEST, BASE[0] - 60]],
    ['Tobi can build a water wheel, and it waters for you. Press Build, then Upgrade.', () => W.level >= 1 || !!W.order, () => (building ? 'up' : 'build')],
    ['Tobi builds at night. Sleep, then pull off the tarp in the morning.', () => W.level >= 1, () => (W.order?.done ? null : [DOOR, BASE[0] - 92])],
    ['Press Build and set the barrel. After that, a yellow plus always shows what is missing next.', () => W.level >= 1 && W.count('tank') && beds().some(t => W.solve().fed.has(t.s + ',' + t.c)), () => 'build'],
    ['Would you like company? In Build, choose the coop (Farm) and ask Tobi. Pet the Puffhen every day.', () => W.house >= 1 && W.hearts >= 1, () => (W.house && W.coop() ? [animalX(W.coop(), 1), BASE[0] - 60] : 'build')],
    ['The morning after petting, she hides an egg. Find it. A churn makes custard of it.', () => W.stats.eggs >= 1, () => W.egg !== null && [(W.egg + 0.5) * CW + 14, BASE[0] - 18]],
    ['Upgrade the wheel again: it brings the lever and the chain. Hang ropes under the raft.', () => W.level >= 2, () => (building ? 'up' : 'build')],
    ['Beds upstairs, a gutter below them, a crate at its end. Then pull the lever.', () => W.stats.fell >= 1, () => (W.waiting() ? 'lever' : 'build')],
    ['It is yours now: jam, goat, stall, hut, and later the Great Wheel. The menu has puzzles and ready rafts.', () => false, () => null],
  ];
  let guide = null; // the three lines that say how a ready raft works
  const BUTTONS = ['lever', 'build', 'up', 'try'];
  function tips() {
    const say = s => $('tip').textContent !== s && ($('tip').textContent = s);
    let at = null;
    if (W.stage) {
      const l = lessonOf(),
        i = FLOW.LESSONS.indexOf(l);
      say(`Puzzle ${i + 1} of ${FLOW.LESSONS.length}: ${l.goal} ▸`);
    } else if (guide) say(`${guide.n}, ${guide.i + 1} of 3: ${guide.steps[guide.i]} ▸`);
    else {
      while (tipAt < TIPS.length - 1 && TIPS[tipAt][1]()) (tipAt++, tone(pitch(10), 0.3, 0.05), tone(pitch(12), 0.4, 0.05, 'sine', 0.1));
      say(TIPS[tipAt][0]);
      at = TIPS[tipAt][2]();
    }
    for (const k of BUTTONS) $(k).classList.toggle('here', at === k);
  }
  const fmt = n => Math.floor(n).toLocaleString('en-US');
  const clockText = () => {
    const h = hour() % 24;
    return `${String(Math.floor(h)).padStart(2, '0')}:${String(Math.floor((h % 1) * 6) * 10).padStart(2, '0')}`;
  };
  function hud() {
    $('coins').textContent = W.free ? '∞' : fmt(W.coins);
    $('day').textContent = `${dusk > 0.5 ? '☾' : '☀'} Day ${W.day}  ` + (pace === 'fast' ? '●'.repeat(1 + Math.floor((clock / long()) * 4)).padEnd(4, '○') : clockText());
    $('cupBar').style.width = (W.energy / FLOW.ENERGY) * 100 + '%';
    $('cup').classList.toggle('low', W.energy < 12);
    const n = Object.values(W.bag || {}).reduce((a, q) => a + q.n, 0);
    $('bagN').textContent = n || '';
    DAY.state.crate = Object.fromEntries(Object.entries(W.chest).map(([k, q]) => [DAY.ICONS.includes(k) ? k : 'custard', q.n]));
    const bare = W.raft === 'wreck' && !W.lumps().length,
      o = W.order,
      ripe = (W.waiting() && !W.hooked()) || W.lifts(night_()); // the hook leaves the nets alone, so they still want the lever
    /* one large button for the one thing that waits: the tarp, the lever, or the night */
    main = W.stage || trial ? null : o?.done ? 'haul' : bare ? 'raft' : building ? (o ? 'sleep' : null) : ripe ? 'pull' : loaded().length && !W.trip ? 'cargo' : o || W.raft === 'tobi' || W.energy < 1 || (pace !== 'fast' && hour() > 20) ? 'sleep' : null;
    $('lever').textContent = { haul: 'Pull off the tarp', raft: 'Tobi: make her whole', pull: 'Pull the lever', cargo: sailWord(), sleep: o || W.raft === 'tobi' ? 'Sleep: Tobi builds' : 'Go to bed' }[main] || '';
    $('lever').style.display = main ? 'block' : 'none';
    const up = built().some(can);
    $('up').classList.toggle('ready', up);
    $('build').classList.toggle('ready', up);
    $('build').classList.toggle('no', W.raft !== 'whole');
    document.body.classList.toggle('stage', !!W.stage);
    $('up').style.display = W.stage ? 'none' : '';
    $('try').style.display = W.level ? '' : 'none';
    $('try').textContent = trial ? 'Stop' : 'Try it';
    $('done').textContent = W.stage ? 'Leave' : 'Done';
  }

  /* ---------- the pages of the game that the toy has too: bag, chest, morning, and its own puzzles ---------- */
  const goods = (L, what, small) =>
    `<div class="goods">${Object.entries(L)
      .map(([k, q]) => `<button data-do="${what}:${k}" ${what === 'eat' && !FLOW.EAT[k] ? 'disabled' : ''}><canvas width="66" height="66" data-icon="${k}"></canvas>${called(k)} × ${q.n}<small>${small(k, q)}</small></button>`)
      .join('')}</div>`;
  let watched = 0; // nights he has looked on while they ate
  let dawnOf = null; // what the last night brought
  function page(name, el, btn) {
    const full = W.energy >= FLOW.ENERGY,
      any = Object.keys(W.bag).length;
    if (name === 'bag')
      el.innerHTML = `<h2>Bag</h2><small>Energy ${Math.round(W.energy)} of ${FLOW.ENERGY}. ${full ? 'You are not hungry.' : 'Tap something to eat it.'}</small>${any ? goods(W.bag, 'eat', (k, q) => (FLOW.EAT[k] ? `eat: +${FLOW.EAT[k]}` : `worth ${fmt(q.v)}`)) : '<p>Empty. Pick something, or tap a crate.</p>'}<div class="row">${btn('close', 'Back')}</div>`;
    else if (name === 'chest') {
      const v = W.worth(W.chest);
      el.innerHTML = `<h2>Market chest</h2><small>${v ? `Tomorrow morning: +${fmt(v)} coins.` : 'What lies in here is sold overnight.'}</small>
        <h3>In your bag: tap to put in</h3>${any ? goods(W.bag, 'put', (k, q) => fmt(q.v) + ' coins') : '<p>Your bag is empty.</p>'}
        ${v ? `<h3>In the chest: tap to take out</h3>${goods(W.chest, 'back', (k, q) => fmt(q.v) + ' coins')}` : ''}
        <div class="row">${any ? btn('all', 'Put everything in', 'class="go"') : ''}${btn('close', 'Back')}</div>`;
    } else if (name.startsWith('pot:')) {
      const t = byId(+name.slice(4)),
        w = W.waits(t),
        fits = Object.keys(W.bag).filter(k => K.pot.of.includes(k) && (t.has[k] || 0) < 3),
        a = k => ({ radish: 'a radish', potato: 'a potato', clam: 'a clam', egg: 'an egg', bream: 'a bream', eel: 'an eel', ribbon: 'a ribbon fish', fish: 'any fish' })[k] || k,
        img = k => `<canvas width="66" height="66" data-icon="${k}"></canvas>`;
      el.innerHTML = `<h2>${K.pot.n}</h2><p>${w ? `It has ${a(w.has)}. Now it waits for ${w.lacks.map(a).join(' or ')}.` : 'Two things that go together become a dish.'}</p>
        ${w ? `<div class="inpot">${Object.entries(t.has).filter(q => q[1]).map(([k, n]) => `<span>${img(k)}× ${n}</span>`).join('')}</div>` : ''}
        ${w || fits.length ? `<div class="row">${w ? btn('takeout:' + t.id, 'Take it out') : ''}${fits.length ? btn('putin:' + t.id, `Put in from the bag: ${fits.map(k => called(k).toLowerCase()).join(', ')}`, 'class="go"') : ''}</div>` : ''}
        <ul class="book">${[...FLOW.DISHES].reverse().map(d => (W.dishes[d.k] || (W.guest && W.stats[d.k]) ? `<li>${img(d.k)}<span><b>${d.n}</b><small>${d.of.map(k => called(k)).join(' + ')}</small></span></li>` : `<li class="dim"><i>?</i><span><b>Something with ${called(d.hint).toLowerCase()}</b><small>Not cooked yet</small></span></li>`)).join('')}</ul>
        <div class="row">${btn('close', 'Back')}</div>`; // prettier-ignore
    } else if (name.startsWith('boom:')) {
      const t = byId(+name.slice(5)),
        l = W.craftOf('boom').lvl || 1,
        have = t.inside.length,
        full = W.full(t),
        fits = Object.keys(W.bag).filter(k => W.lacking(t, k) > 0),
        img = k => `<canvas width="66" height="66" data-icon="${k}"></canvas>`,
        way = o => (o === t.order ? (full ? 'It is full' : `${have} of ${W.size(o)} loaded`) : Object.keys(o.want).every(k => W.falls(t).includes(k)) && l > 2 ? 'Rolls in by itself' : W.doable(o) ? 'This raft can make it' : 'This raft cannot make it yet');
      if (!t.offers?.length && !t.order) W.offers(t);
      const L = t.order && !t.offers.includes(t.order) ? [t.order, ...t.offers.filter(o => JSON.stringify(o) !== JSON.stringify(t.order))].slice(0, 3) : t.offers;
      el.innerHTML = `<h2>Cargo boom ${dots('boom')}</h2><p>${W.trip ? 'She is under way. You can load the next order already.' : full ? 'Everything is in the net.' : t.order ? (l > 2 ? 'It takes only what is on its flag. All the rest rolls on.' : 'Load it from your bag, then sail it over.') : 'Pick an order. The boom takes only what they asked for, and you sail it over.'}</p>
        <div class="orders">${L.map(o => btn('order_:' + t.offers.findIndex(q => JSON.stringify(q) === JSON.stringify(o)), `<b>${o.to[0].toUpperCase() + o.to.slice(1)}</b><span class="want">${Object.entries(o.want).map(([k, n]) => `${img(k)}${n}<i>${called(k)}</i>`).join('')}</span><span class="pay">${img('coin')}${fmt(o.pay)}${o.mat ? `${img(MAT[o.mat])}1` : ''}</span><small>${way(o)}</small>`, `data-id="${t.id}" ${o === t.order ? 'class="go" aria-pressed="true"' : ''}`)).join('')}</div>
        <div class="row">${full && !W.trip ? btn('cast', sailWord(), 'class="go"') : fits.length ? btn('load:' + t.id, `Load from the bag: ${fits.map(k => called(k).toLowerCase()).join(', ')}`, 'class="go"') : ''}${W.next('boom') ? btn('build:boom', 'Upgrade') : ''}${btn('close', 'Back')}</div>`; // prettier-ignore
    } else if (name === 'small') {
      const o = W.small,
        img = k => `<canvas width="66" height="66" data-icon="${k}"></canvas>`,
        ready = W.carries(o);
      el.innerHTML = `<h2>Somebody asks</h2><p>“Could you bring us this? It is for ${o.to}, and nobody sails there today.”</p>
        <div class="inpot">${Object.entries(o.want).map(([k, n]) => `<span>${img(k)}${Math.min(n, W.bag[k]?.n || 0)} of ${n} in your bag<br />${called(k)}</span>`).join('')}<span>${img('coin')}${fmt(o.pay)}</span></div>
        <small>${ready ? 'The raft comes along, and everything on it goes on.' : 'There is no hurry. They wait until you have it.'}</small>
        <div class="row">${ready ? btn('small_', `Sail it to ${o.to}`, 'class="go"') : ''}${btn('close', 'Back')}</div>`; // prettier-ignore
    } else if (name === 'day')
      el.innerHTML = `<h2>Day ${W.day}${pace === 'fast' ? '' : ', ' + clockText()}</h2><p>${pace === 'fast' ? 'Days pass by themselves, to watch the raft at work. Beds are sown by themselves too.' : 'The day ends at two in the night. Better be in bed before that.'}</p>
        <div class="row">${btn('sleep', 'Go to bed now', 'class="go"')}${btn('close', 'Back')}</div>
        <h3>A day takes</h3><div class="row">${[['fast', '16 seconds, to watch'], ['short', '3 minutes'], ['game', '12 minutes, as in the game']].map(([k, n]) => btn('pace:' + k, n, `aria-pressed="${pace === k}"`)).join('')}</div>`;
    else if (name === 'morning') {
      const d = dawnOf,
        li = (k, s) => `<li><canvas width="66" height="66" data-icon="${k}"></canvas>${s}</li>`,
        ripe = beds().filter(W.ripe).length,
        gave = W.finds.filter(f => f.k !== 'compost').length,
        thirst = beds().filter(t => !t.wet && !W.ripe(t) && !t.bare).length;
      el.innerHTML = `<h2>Good morning. Day ${W.day}</h2><ul>${[
        d.paid && li('coin', `The chest was sold: ${d.sold.map(([k, q]) => `${q.n} ${called(k).toLowerCase()}`).join(', ')}. <b>+${fmt(d.paid)}</b>`),
        d.post && li('coin', d.post),
        d.ate && li('soup', d.ate),
        d.trip && li('coin', d.trip),
        W.order?.done && li('wood', 'Tobi is done. A tarp hangs over it.'),
        W.egg !== null && li('egg', 'The Puffhen has hidden an egg somewhere.'),
        d.sacks && li('compost', `${d.sacks} sack${d.sacks > 1 ? 's' : ''} of compost from the animals.`),
        gave && li('heart', `${gave} gift${gave > 1 ? 's' : ''} from the animals.`),
        ripe && li('radish', `${ripe} bed${ripe > 1 ? 's are' : ' is'} ripe.`),
        thirst && li('dew', `${thirst} bed${thirst > 1 ? 's want' : ' wants'} water.`),
        d.late && li('soup', 'You dozed off on deck. Not quite rested today.'),
      ].filter(Boolean).join('') || li('kelp', 'A quiet night. The sea is calm.')}</ul><div class="row">${btn('close', 'Start the day', 'class="go"')}</div>`; // prettier-ignore
    } else if (name === 'lessons')
      el.innerHTML = `<h2>Learn by building</h2><small>Seven small puzzles, a minute each. One piece is missing; the raft shows where. Your own raft is kept.</small><div class="rafts">${FLOW.LESSONS.map((l, i) => btn('lesson:' + l.id, `<b>${i + 1}. ${l.n}${solved[l.id] ? ' ✓' : ''}</b><span>${l.goal}</span>`, FLOW.LESSONS.findIndex(q => !solved[q.id]) === i ? 'class="go"' : '')).join('')}</div><div class="row">${mine ? btn('mine', 'Back to my own raft') : ''}${btn('close', 'Back')}</div>`;
    else if (name === 'won') {
      const l = lessonOf(),
        n = FLOW.LESSONS[FLOW.LESSONS.indexOf(l) + 1];
      el.innerHTML = `<h2>It works!</h2><p>${l.after}</p><div class="row">${n ? btn('lesson:' + n.id, `Next: ${n.n}`, 'class="go"') : btn('raft:blank', 'Build freely on an open field', 'class="go"')}${btn('mine', 'Back to my own raft', n ? '' : 'class="go"')}${btn('close', 'Look at it a little longer')}</div>`;
    } else if (name === 'hello')
      el.innerHTML = `<h2>The works</h2><p>How would you like to begin?</p><div class="rafts">${btn('close', '<b>From the first day</b><span>An old raft, a hero, and a cat. As in the game.</span>', 'class="go"')}${btn('lessons', '<b>Learn by building</b><span>Seven small puzzles with water, chains, and pots.</span>')}${btn('rafts', '<b>Ready-made rafts</b><span>Look how it runs in the middle and at the end.</span>')}</div>`;
  }
  /* what the buttons on those pages do. true: done, nothing more to do */
  function does(what, arg) {
    if (what === 'eat') {
      const n = W.eat(arg);
      if (n) ((SOUND.play('pot'), 0), words.push({ s: '+' + n, x: he.me.x, y: he.me.y - 84, t: 1.2, size: 16 }));
      else note('Not hungry now.');
    } else if (what === 'takeout') {
      const n = W.takeOut(byId(+arg));
      if (n) (SOUND.play('pick'), note(`${n} back in your bag.`));
    } else if (what === 'putin') {
      if (W.give(byId(+arg))) SOUND.play('wood');
      hear();
      bump[arg] = now;
      panel(null); // to see it cook
    } else if (what === 'order_') {
      const t = byId(+arg.id),
        had = t.inside.length;
      if (W.pickOrder(t, +arg.i)) {
        SOUND.play('wood');
        flagUp[t.id] = now;
        if (had) note(`${had} back in your bag.`);
        W.stats.ordered = 1;
        if (!Object.keys(W.bag).some(k => W.lacking(t, k) > 0) && W.craftOf('boom').lvl > 2) panel(null); // to see the flag go up
      }
    } else if (what === 'load') {
      const n = W.give(byId(+arg));
      if (n) (SOUND.play('wood'), (bump[arg] = now), words.push({ s: `${n} from the bag`, x: (byId(+arg).c + 1) * CW, y: BASE[0] - 60, t: 1.4, size: 12 }));
    } else if (what === 'cast') return (castOff(), true);
    else if (what === 'small_') return (castOff(true), true);
    else if (what === 'put') (W.stow(arg), sale());
    else if (what === 'back') W.unstow(arg);
    else if (what === 'all') (Object.keys(W.bag).forEach(W.stow), sale());
    else if (what === 'pace') {
      const part = clock / long();
      pace = arg;
      clock = part * long();
      W.auto = pace === 'fast';
      if (W.auto) for (const t of W.things) t.bare = false;
    } else if (what === 'sail' && W.trip) note('She is on her way with an order. In a while she is back.');
    else if (what === 'sail') ((W.sail = !W.sail), note(W.sail ? 'Under way: the wheel turns twice as fast.' : 'At anchor.'));
    else if (what === 'mine') return (goHome(), true);
    else if (what === 'lesson') return (lesson(arg), true);
    else return false;
    hud();
    keep();
    if (open) panel(open);
    return true;
  }
  const sale = () => ((W.stats.sold = (W.stats.sold || 0) + 1), SOUND.play('coin'));

  /* ---------- his own raft is put away while he looks at another, and comes back as it was ---------- */
  let mine = null,
    solved = {},
    trial = null; // everything ripens for a moment: { back, end, won }
  const lessonOf = () => FLOW.LESSONS.find(l => l.id === W.stage);
  function putAway() {
    if (trial) stopTrial();
    mine ??= { w: W.save(), tipAt, clock };
    W.stage = null;
    past.length = 0;
    flights = [];
    pulls = [];
    lacking_ = [];
    tobi = fallen = site = asking = visitor = host_ = asks = null;
    hauls = [];
    landed = null;
    diners = [];
  }
  function goHome() {
    putAway();
    W.load(mine.w);
    ({ tipAt, clock } = mine);
    mine = guide = null;
    W.auto = pace === 'fast';
    panel(null);
    build(false);
    he.home();
    harbor();
    clampCam();
    tray();
    hud();
    tips();
    keep();
    note('Your own raft, as you left it.');
  }
  function lesson(id) {
    putAway();
    FLOW.lesson(W, id);
    W.bag ??= {};
    guide = null;
    clock = 0;
    panel(null);
    build(true);
    he.home();
    const l = lessonOf();
    requestAnimationFrame(() => {
      size();
      zoom(Math.max(cam.low, Math.min(1, cam.w / cam.zoom ? (cam.w * cam.zoom) / (13 * CW) : 1)));
      cam.x = (l.x - 1) * CW;
      cam.top = l.give.chain || l.id === 'home' ? Y.end : -999; // room above the upper floor, or below for the ropes
      clampCam();
    });
    hint = 0;
    tray();
    hud();
    tips();
    keep();
    note(l.steps[0]);
  }
  let hint = 0;
  /* after every change: is the puzzle solved? */
  function changed() {
    gapKey = '';
    if (!W.stage || trial) return;
    const l = lessonOf();
    if (l.won(FLOW.rehearse(W))) {
      solved[W.stage] = true;
      hand = sel = last = null;
      offer(null);
      tray();
      tryIt(true);
    }
  }
  function tryIt(won = false) {
    const rep = FLOW.rehearse(W);
    trial = { back: W.save(), rep, won, end: now + 1.6, view: [cam.zoom, cam.x, cam.top] };
    hand = sel = last = null;
    offer(null);
    tray();
    W.load(rep.to.save());
    W.water();
    for (const t of W.things) if (t.k === 'tank') t.pulled = now + 0.35;
    tone(150, 0.1, 0.16, 'square');
    W.lever();
    for (W.figs = W.count('tree') ? FLOW.FRUIT : 0; W.figs; ) W.fruit();
    hear();
    watchHarvest();
    note(won ? 'Watch.' : 'Trying: everything is ripe for a moment. Nothing is spent.');
    hud();
  }
  function stopTrial() {
    const { back, rep, won, view } = trial;
    trial = zooming = show_ = null;
    zoom(view[0]);
    [, cam.x, cam.top] = view;
    clampCam();
    flights = [];
    pulls = [];
    W.load(back);
    gapKey = '';
    hud();
    tray();
    if (won) {
      [0, 4, 7, 12].forEach((n, i) => tone(392 * 2 ** (n / 12), 0.6, 0.07, 'triangle', i * 0.11));
      return panel('won');
    }
    const made = Object.entries(rep.got).map(([k, n]) => `${n} ${called(k).toLowerCase()}`);
    note([made.length ? 'Caught: ' + made.join(', ') + '.' : W.level < 2 ? '' : 'Nothing was caught.', rep.lost ? `${rep.lost} landed on the bare deck.` : '', rep.thirsty ? `${rep.thirsty} beds stay dry.` : W.count('tank') ? 'Every bed gets water.' : ''].filter(Boolean).join(' '));
  }
  /* the drawer: the day stands still, nobody walks, and things can be set and moved */
  function build(on) {
    if (on && W.raft !== 'whole') return note('First the wreck: tap what lies on it. Then Tobi makes the raft whole.');
    if (trial) stopTrial();
    hand = sel = last = hover = drag = null;
    offer(null);
    if (on !== building) {
      building = on;
      if (!on) lacking_ = [];
      traced = null;
      document.body.classList.toggle('building', on);
      document.body.classList.toggle('play', !on);
      following = !on;
      he.stop();
      size();
      if (on) SOUND.play('wood');
    }
    tray();
    hud();
    tips();
  }
  let main = null; // what the large button does now

  /* ---------- the cards of the buildings: one shape for all (docs/BUILDINGS.md, 9) ---------- */
  const levelOf = k => ({ wheel: W.level, house: W.house, stall: W.shop, hut: standing('hut') ? 1 : 0 })[k] ?? W.craftOf(k).lvl;
  const dots = k => {
    if (k === 'hut') return '';
    const l = levelOf(k),
      great = k === 'wheel' && l === 5;
    return `<i>${'●'.repeat(great ? W.crates() : l)}${'○'.repeat(great ? 4 - W.crates() : (FLOW.CRAFT[k] ? 3 : 5) - l)}</i>`;
  };
  const named = k => (k === 'wheel' && W.level === 5 ? 'Great Wheel' : BUILDINGS[k]);
  const MAT = { w: 'wood', k: 'kelp', l: 'log', c: 'copper', g: 'glass', t: 'stone', i: 'iron', v: 'silver', m: 'gem' }; // their pictures
  const chip = (k, have, n, name) => `<span class="${have < n ? 'lack' : ''}"><canvas width="66" height="66" data-icon="${k}"></canvas>${fmt(n)}<small>${have < n ? `you have ${fmt(have)}` : name}</small></span>`;
  /* why it can not be ordered now, in few words, or '' */
  function wait(k, n) {
    if (W.raft !== 'whole') return 'First the wreck';
    if (W.order) return W.order.k !== k ? 'After Tobi’s work' : W.order.done ? 'Under the tarp' : 'Tobi builds tonight';
    if (!n) return k === 'hut' ? 'Yours' : 'Complete';
    if (W.first(k, n)) return FLOW.CRAFT[k] ? W.first(k, n).replace(/\.$/, '') : 'First water one harvest with it';
    if (!W.free && W.coins < n.price) return `${fmt(n.price)} coins, ${fmt(n.price - W.coins)} more to go`;
    return '';
  }
  /* the switches of a building */
  function extras(k, btn) {
    const sw = [];
    if (k === 'wheel') {
      if (W.parts.shaft) sw.push(btn('hook', 'Lever hook: falls by itself', `aria-pressed="${W.hook}"`));
      if (W.level >= 5) {
        for (const [q, n] of [
          ['pump', 'Water'],
          ['chain', 'Chain'],
          ['mill', 'Millstone'],
        ])
          sw.push(btn('run:' + q, n + (W.off[q] ? ' resting' : ' running'), `aria-pressed="${!W.off[q]}"`));
        sw.push(btn('night', W.night ? 'Wake up' : 'Light the lamps', `aria-pressed="${!!W.night}"`));
      }
    }
    if (k === 'hut' && standing('hut')) sw.push(`<input id="hutname" maxlength="18" value="${W.hutName.replace(/[<>&"]/g, '')}" aria-label="Name of the hut" />${btn('name', 'Name it')}`);
    return sw.join('');
  }
  /* what stands there now, in a sentence or two */
  function today(k) {
    if (!levelOf(k)) return '';
    if (k === 'wheel') return FLOW.WHEEL[W.level].gives;
    if (FLOW.CRAFT[k]) return FLOW.CRAFT[k][levelOf(k)].gives + (k === 'net' ? ' Bream by day, eel after dark, ribbon fish while you sail.' : '');
    if (k === 'house') return `Living here: ${FLOW.HOUSE.slice(1, W.house + 1).map(l => l.who).join(', ')}. Pet each one every day; the next morning they leave you something.`;
    if (k === 'stall') return `${standing('stall')?.inside.length || 0} of ${FLOW.STALL[W.shop].room} goods on it. Gutters and machines bring more.${W.want ? ` Wanted today: ${W.want}.` : ''}`;
    return 'It has no levels: what goes on in it is up to you. In the full game it can be widened, joined, and get a wall of glass.';
  }
  const GIVES = { egg: 'an egg', milk: 'milk', slime: 'slime', wool: 'wool' };
  const gain = (k, n) => (k !== 'house' ? n.gives : n.gives ? `${n.who} moves in, and leaves you ${GIVES[n.gives]} after a day with a pat.` : 'A nursery: little ones in new colours.');
  function cardOf(k, btn) {
    const n = W.next(k),
      why = wait(k, n),
      o = W.order,
      mine = o?.k === k,
      lack = n && !why ? W.lacks(n) : [],
      go = 'class="go"',
      face = (l, part, name) => `<figure><canvas width="396" height="240" data-build="${k}:${l}:${part}"></canvas><figcaption>${name}</figcaption></figure>`;
    let h = `<h2>${named(k)} ${dots(k)}</h2>`,
      tell = '',
      press = '';
    if (today(k)) h += `<p>${today(k)}</p>`;
    if (n) {
      const have = Object.keys(W.parts).length ? FLOW.PARTS[W.crates() - 1].k : '';
      h += `<div class="turn">${face(levelOf(k), have, 'Now')}<b>➜</b>${face(n.part ? 5 : n.to, n.part || '', n.part ? n.n : k === 'hut' ? 'Your hut' : 'Level ' + n.to)}</div><p>${gain(k, n)}</p>`;
      if (!mine) h += `<div class="cost">${chip('coin', W.free ? Infinity : W.coins, n.price, 'coins')}${n.need.map(([m, q]) => chip(MAT[m], W.free ? Infinity : W.mats[m] || 0, q, FLOW.MATS[m].n.toLowerCase())).join('')}</div>`;
    }
    if (mine) {
      tell = o.done ? 'Tobi is done.' : 'Tobi builds tonight. In the morning a tarp hangs over it, and you pull it off.';
      press = o.done ? btn('haul', 'Pull off the tarp', go) : btn('sleep', 'Sleep until morning', go) + btn('cancel', 'Call it off');
    } else if (why) tell = n ? why + '.' : '';
    else if (lack.length) {
      tell = lack.map(([m]) => `${FLOW.MATS[m].n}: ${FLOW.MATS[m].from}.`).join(' ') + ' This toy has no islands, so it can bring them to you.';
      press = btn('bring:' + k, 'Bring what is missing', go);
    } else if (W.unplaced(k) && site?.k !== k) {
      tell = 'First choose where it stands.';
      press = btn('get:' + STANDS[k], 'Choose a place', go);
    } else {
      tell = 'You pay today, he builds tonight, and tomorrow you pull off the tarp.';
      press = btn('order:' + k, 'Ask Tobi to build it', go);
    }
    return h + (tell ? `<small>${tell}</small>` : '') + `<div class="row">${press}${extras(k, btn)}${btn('up', 'All buildings')}${btn('close', 'Back')}</div>`;
  }
  /* a building as it looks at a level, for its card; 0: only where it will be */
  function portrait(k, l, part, w, h) {
    const kept = [W.house, W.shop, W.want],
      one = k === 'house' && !W.house && l < 2, // the coop alone, larger
      z = one ? 0.62 : { wheel: 0.62, house: 0.44, stall: 0.55, hut: 0.44, trough: 0.8, net: 0.78, table: 0.72, boom: 0.96 }[k],
      sea = k === 'wheel' || k === 'net';
    c.save();
    c.fillStyle = sea ? '#4fa6b4' : '#bfe3e6';
    c.fillRect(0, 0, w, h);
    c.fillStyle = '#c98f55';
    c.fillRect(0, sea ? 0 : h - 13, w, sea ? 12 : 13);
    c.translate(w / 2, sea ? h / 2 + 6 : h - 11);
    c.scale(z, z);
    if (!l) c.globalAlpha = 0.3;
    l ||= 1;
    if (k === 'net') {
      const was = W.craft.net;
      W.craft.net = { ...W.craftOf('net'), lvl: l };
      netBox({ id: -1, k, c: 0, s: 0, inside: ['bream', 'eel', 'bream'].slice(0, FLOW.CRAFT.net[l].room).map(q => ({ k: q })) }, -69, -40);
      W.craft.net = was;
    } else if (sea) {
      const n = part ? FLOW.PARTS.findIndex(p => p.k === part) + 1 : 0;
      if (l >= 4) art('vane', 58, 48, { z: 1.2 });
      if (l >= 5) glow(0, 0, 70, '255,214,110', 0.5);
      art(l >= 3 ? 'wheel_copper' : 'wheel', 0, 0);
      if (n) for (const q of [-76, 56, 80]) art('gear', q, -36, { z: 1.2 });
      for (let i = 0; i < n; i++) art('chest', -98, 50 - i * 19, { z: 0.72 });
      if (l === 2 || l === 3) for (const q of [-30, -6, 18, 42]) art('bucket', -74, q, { z: 1.2 });
      if (l === 3) art('mill_stone', 76, 6, { z: 1.3 });
    } else if (k === 'trough') {
      const was = W.craft.trough;
      W.craft.trough = { ...W.craftOf('trough'), lvl: l };
      feeder({ id: -1, k, c: 0, s: 0, sacks: Math.min(l, 2), inside: ['radish', 'wheat', 'potato'].slice(0, FLOW.CRAFT.trough[l].room).map(q => ({ k: q })) }, -46, 0);
      W.craft.trough = was;
    } else if (k === 'boom') {
      const was = W.craft.boom,
        n = FLOW.CRAFT.boom[l].room;
      W.craft.boom = { ...W.craftOf('boom'), lvl: l };
      cargoBoom({ id: -1, k, c: 0, s: 0, order: { want: n > 2 ? { potato: 4, flour: 2 } : { potato: 2 } }, inside: ['potato', 'flour', 'potato', 'flour', 'potato'].slice(0, n > 2 ? 5 : 1).map(q => ({ k: q })) }, -46, 0);
      W.craft.boom = was;
    } else if (k === 'table') {
      const was = W.craft.table;
      W.craft.table = { ...W.craftOf('table'), lvl: l };
      longTable({ id: -1, k, c: 0, s: 0, inside: ['stew', 'soup', 'chowder'].slice(0, FLOW.CRAFT.table[l].room).map(q => ({ k: q })) }, -69, 0);
      W.craft.table = was;
    } else {
      [W.house, W.shop, W.want] = [k === 'house' ? l : 0, k === 'stall' ? l : 0, k === 'stall' && l > 1 ? 'jam' : null];
      const goods = k === 'stall' ? ['radish', 'jam', 'custard', 'potato', 'soup', 'cloth', 'radish', 'soap', 'oil'].slice(0, FLOW.STALL[l].room) : [],
        t = { id: 0, k: STANDS[k], c: 0, s: 0, n: 0, has: {}, inside: goods.map(q => ({ k: q, v: 1 })) };
      if (k === 'house') coopBox(t, one ? -52 : -138, 0);
      else if (k === 'stall') stallBox(t, -46, 0);
      else hutBox(t, -138, 0);
    }
    c.restore();
    [W.house, W.shop, W.want] = kept;
  }
  let open = null; // which panel
  function panel(name) {
    open = name;
    if (!name?.startsWith('build:')) site = null;
    const el = $('card');
    $('panel').classList.toggle('open', !!name);
    if (!name) return;
    const btn = (id, text, extra = '') => `<button data-do="${id}" ${extra}>${text}</button>`;
    if (name === 'coins')
      el.innerHTML = `<h2>Your coins</h2><p>Set whatever you like.</p>
        <div class="row"><input id="amount" type="number" inputmode="numeric" min="0" max="99999999" value="${Math.floor(W.coins)}" aria-label="Coins" />${btn('set', 'Set')}</div>
        <div class="row">${[0, 1000, 10000, 100000].map(n => btn('coins:' + n, fmt(n))).join('')}</div>
        <div class="row">${btn('free', 'Never runs out', `aria-pressed="${W.free}"`)}${btn('close', 'Back')}</div>`;
    else if (name === 'up') {
      const o = W.order,
        what = o && named(o.k).toLowerCase();
      el.innerHTML = `<h2>Upgrade</h2><small>${o ? (o.done ? `The ${what} is ready: pull off the tarp.` : `Tobi builds the ${what} tonight.`) : 'Tobi builds what belongs to the house, one job a night. Choose one.'}</small><div class="builds">${built()
        .map(k => {
          const n = W.next(k),
            why = wait(k, n);
          return btn('build:' + k, `<canvas width="396" height="240" data-build="${k}:${n?.part ? 5 : n ? n.to : levelOf(k)}:${n?.part || (n || k !== 'wheel' ? '' : 'tower')}"></canvas><span><b>${named(k)}</b> ${dots(k)}<small>${why || fmt(n.price) + ' coins'}</small></span>`, why ? '' : 'class="go"');
        })
        .join('')}</div><div class="row">${btn('close', 'Back')}</div>`;
    } else if (name.startsWith('build:')) el.innerHTML = cardOf(name.slice(6), btn);
    else if (name.startsWith('rests:')) {
      const k = name.slice(6);
      el.innerHTML = `<h2>The raft carries two of these</h2><p>Which one rests in the shed?</p><div class="builds">${W.standing()
        .filter(t => t.k !== k)
        .sort((a, b) => a.c - b.c)
        .map((t, i, L) => btn('rests:' + k, `<canvas width="396" height="240" data-build="${t.k}:${levelOf(t.k)}:"></canvas><span><b>${K[t.k].n}</b><small>${L.length > 1 && L[0].k === L[1].k ? (i ? 'The one on the right' : 'The one on the left') : 'It keeps what is in it'}</small></span>`, `data-id="${t.id}" class="go"`))
        .join('')}</div><div class="row">${btn('close', 'Neither')}</div>`;
    }
    else if (name === 'rafts')
      el.innerHTML = `<h2>Ready-made rafts</h2><small>Look how they work, and change them as you like. Your own raft is kept: the menu brings it back.</small>${['Ways', 'Free', 'Early', 'Middle', 'Late'].map(w => `<h3>${{ Ways: 'Ways to live', Free: 'To try things', Early: 'Early game', Middle: 'Middle of the game', Late: 'Late game' }[w]}</h3><div class="rafts">${FLOW.RAFTS.filter(q => q.when === w).map(q => btn('raft:' + q.id, `<b>${q.n}</b><span>${q.line}</span><small>About day ${q.day}</small>`)).join('')}</div>`).join('')}<div class="row">${btn('close', 'Back')}</div>`;
    else if (name === 'menu')
      el.innerHTML = `<h2>The works</h2>
        <div class="row">${btn('lessons', 'Learn by building: seven small puzzles', 'class="go"')}${btn('rafts', 'Ready-made rafts', 'class="go"')}${mine ? btn('mine', 'Back to my own raft', 'class="go"') : btn('layouts', 'My layouts', W.raft === 'whole' ? 'class="go"' : 'disabled')}</div>
        <div class="row">A day takes ${[['fast', '16 seconds, to watch'], ['short', '3 minutes'], ['game', '12 minutes, as in the game']].map(([k, n]) => btn('pace:' + k, n, `aria-pressed="${pace === k}"`)).join('')}</div>
        <div class="row">${W.raft !== 'whole' ? btn('jump', 'Skip the wreck') : ''}${btn('mute', 'Sound: ' + (muted ? 'off' : 'on'))}${btn('hold', W.hold ? 'Days: stopped' : 'Days: running', `aria-pressed="${!!W.hold}"`)}${btn('sail', W.sail ? 'Under way' : 'At anchor', `aria-pressed="${!!W.sail}"`)}</div>
        <div class="row">${btn('reset', 'Start over')}${btn('close', 'Back')}</div>
        <small>Start over empties the raft and forgets everything here.</small>`;
    else if (name === 'layouts') {
      const no = W.layoutNo() || (flights.length ? 'First let everything land.' : '');
      el.innerHTML = `<h2>My layouts</h2><small>${no || 'Three ways to arrange your raft. Everything moves as it is; nothing is lost.'}</small><div class="plans">${W.layouts
        .map((p, i) =>
          p
            ? `<div><canvas width="396" height="150" data-plan="${i}"></canvas><span><input maxlength="18" value="${p.n}" id="plan${i}" aria-label="Name of layout ${i + 1}" />${btn('nameplan:' + i, 'Name it')}</span><span>${btn('useplan:' + i, 'Use this', `class="go" ${no ? 'disabled' : ''}`)}${btn('keepplan:' + i, 'Save over it', no ? 'disabled' : '')}</span></div>`
            : btn('keepplan:' + i, 'Keep the raft as it stands now', no ? 'class="bare" disabled' : 'class="bare"'),
        )
        .join('')}</div><div class="row">${btn('close', 'Back')}</div>`;
    } else page(name, el, btn);
    el.scrollTop = 0;
    /* the pictures on the page */
    for (const cv of el.querySelectorAll('canvas')) {
      const back = c;
      c = cv.getContext('2d');
      c.scale(3, 3);
      if (cv.dataset.kind) (c.scale(0.72, 0.72), sample(cv.dataset.kind));
      else if (cv.dataset.plan) mini(W.layouts[+cv.dataset.plan].L, 132, 50);
      else if (cv.dataset.icon) icon(cv.dataset.icon, 11, 11, 22);
      else {
        const [k, l, part] = cv.dataset.build.split(':');
        portrait(k, +l, part, 132, 80);
      }
      c = back;
    }
  }
  let ordered = null; // the step of Undo that calls Tobi off: gone once he has worked
  const drop = () => past.includes(ordered) && past.splice(past.indexOf(ordered), 1);
  function act(id, b) {
    const [what, arg] = id.split(':');
    if (what === 'order_') return void does(what, { i: arg, id: b.dataset.id });
    if (what === 'close') return panel(null);
    if (['rafts', 'lessons', 'bag', 'chest', 'menu', 'layouts'].includes(what)) return panel(what);
    if (what === 'get') return (panel(null), build(true), pick(arg));
    if (does(what, arg)) return;
    if (what === 'rests') return (panel(null), build(true), pick(arg, byId(+b.dataset.id)));
    if (what === 'set') {
      const n = Math.max(0, Math.min(99999999, Math.floor(+$('amount').value || 0)));
      W.coins = n;
      W.free = false;
      note(`You have ${fmt(n)} coins.`);
    } else if (what === 'coins') ((W.coins = +arg), (W.free = false));
    else if (what === 'free') W.free = !W.free;
    else if (what === 'up' || what === 'build') return panel(id);
    else if (what === 'haul') return (panel(null), build(false), uncover());
    else if (what === 'sleep') return (panel(null), build(false), goSleep());
    else if (what === 'cancel') {
      W.cancel();
      drop();
      tobi = null;
      note('Called off. Everything came back.');
    } else if (what === 'bring') {
      for (const [m, n] of W.lacks(W.next(arg))) W.mats[m] = (W.mats[m] || 0) + n;
      tone(pitch(7), 0.2, 0.06, 'triangle');
    } else if (what === 'order') {
      const old = forIt(arg),
        go = () => W.ask(arg, site?.c),
        q = old ? W.rest(old, go) : go();
      if (q.no) return note(q.no);
      if (old) ((W.order.rests = old.id), (resting = null));
      ordered = [() => (W.cancel(), (tobi = null))];
      past.push(ordered);
      const list = SAYS[W.order.part ? 'great' : arg];
      panel(null);
      look(arg);
      visit(arg, list[Math.min(list.length, W.order.to) - 1]);
      note('Tobi builds it tonight. Sleep, and pull off the tarp in the morning.');
      [0, 5].forEach((n, i) => tone(330 * 2 ** (n / 12), 0.3, 0.07, 'triangle', i * 0.1));
    } else if (what === 'name') {
      W.hutName = $('hutname').value.replace(/[<>&"]/g, '').trim().slice(0, 18) || 'The hut';
      panel(null);
    } else if (what === 'useplan') {
      panel(null);
      arrange(+arg);
    } else if (what === 'keepplan') {
      const was = W.keepLayout(+arg);
      past.push([() => (W.layouts[+arg] = was)]);
      if (past.length > 30) past.shift();
      note(was ? `Saved over “${was.n}”. Undo is in Build.` : `Kept as “${W.layouts[+arg].n}”.`);
    } else if (what === 'nameplan') {
      W.nameLayout(+arg, $('plan' + arg).value);
      note(`Its name is “${W.layouts[+arg].n}”.`);
    } else if (what === 'jump') {
      if (W.raft !== 'whole') W.makeWhole();
      tipAt = Math.max(tipAt, 2);
      panel(null);
      night();
      he.home();
    } else if (what === 'hook') W.hook = !W.hook;
    else if (what === 'run') ((W.off[arg] = !W.off[arg]), W.water());
    else if (what === 'night') ((W.night = !W.night), panel(null));
    else if (what === 'mute') ((muted = !muted), SOUND.setLevel(muted ? 'off' : 'full'));
    else if (what === 'hold') W.hold = !W.hold;
    else if (what === 'raft') {
      const plan = FLOW.RAFTS.find(q => q.id === arg);
      putAway(); // his own raft is put away safely
      W.free = !!mine.w.free;
      FLOW.example(W, arg);
      guide = { n: plan.n, steps: plan.steps, i: 0 };
      flights = [];
      pulls = [];
      hand = null;
      clock = 0;
      build(false);
      he.home();
      if (cam.zoom < 1 || plan.x !== undefined) zoom(Math.max(cam.low, 0.62)); // first the whole of it
      if (plan.x !== undefined) cam.x = plan.x * CW;
      else harbor();
      if (plan.right) cam.x = Math.min(cam.x, 11 * CW);
      following = false;
      clampCam();
      tips();
      panel(null);
      note(plan.hint || (W.hooked() ? 'Watch: it all runs by itself.' : W.waiting() ? 'Everything is ripe. Pull the lever.' : 'Watch: it runs by itself.'));
    } else if (what === 'reset') {
      if (b.dataset.sure) return reset();
      b.dataset.sure = 1;
      b.textContent = 'Tap again: erase everything';
      return;
    }
    if (open) panel(open);
    changed();
    tray();
    hud();
    keep();
  }
  $('card').addEventListener('click', e => {
    const b = e.target.closest('button');
    if (b) act(b.dataset.do, b);
  });
  $('panel').addEventListener('click', e => e.target === $('panel') && panel(null));

  /* ---------- fingers ----------
     While he plays, a tap is a wish: he goes there. While one builds, a tap chooses or sets something. A finger that slides only ever moves the view, and
     two fingers only zoom: a thing moves only when it was tapped before, or when the finger rested on it first */
  let grab = null,
    hover = null,
    sel = null, // the thing that was tapped, ready to be moved
    last = null, // what was set just now: pulled along, it makes a row
    pans = new Map(); // fingers on the picture
  const HOLD = 0.34; // seconds a finger rests before it lifts something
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
    if (K[k]?.hold && FLOW.HOLD_IS_OPEN && p.x > WORLD + 20 && p.y > Y.deck - 14) return { c: clamp(col, ...FLOW.HOLD), s: 0 };
    return { c: col >= 0 && col < FLOW.COLS ? c0 : col, s: l === 'under' || K[k]?.low ? 0 : p.y < Y.boards + 4 || l === 'boards' ? 1 : 0 };
  }
  /* what stands under the finger */
  function under(p) {
    const col = Math.floor(p.x / CW),
      find = (layer, s) => (col >= 0 && col < FLOW.COLS ? W.at(layer, col, s) : null);
    if (p.x > WORLD) return p.y > Y.deck ? W.at('floor', col, 0) : null;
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
  const covers = (t, p, more = 8) => {
    const l = K[t.k].layer,
      [a, b] = l === 'under' ? [Y.under - 6, Y.end] : l === 'boards' ? [Y.boards - 14, Y.boards + 16] : l === 'lane' ? [GUT[t.s] - 22, GUT[t.s] + 20] : [foot(t) - 66, foot(t) + 10];
    return p.x > t.c * CW - more && p.x < (t.c + (K[t.k].w || 1)) * CW + more && p.y > a && p.y < b;
  };
  function lay(k, q, done) {
    if (tobis(k)) {
      const no = whyNot(k, q.c, 0);
      if (no) return no;
      site = { k: tobis(k), c: q.c };
      asking = site.k;
      hand = null;
      return;
    }
    const old = forIt(k),
      set = () => W.place(k, q.c, q.s),
      r = old ? W.rest(old, set) : set();
    if (r.no) return W.stage && /coins/.test(r.no) ? 'That was the last one. Tap one that stands to move it.' : r.no;
    done.push(() => ((r.shed ? W.shelve(r.t) : W.remove(r.t)), old && W.restore(old)));
    if (old) (note(`The ${K[old.k].n.toLowerCase()} rests in the shed, with all that is in it.`), (resting = null));
    last = r.t;
    bump[r.t.id] = now;
    tone(300 + Math.random() * 60, 0.09, 0.1, 'triangle');
    for (let i = 0; i < 4; i++) drops.push({ x: (r.t.c + 0.5) * CW, y: K[k].layer === 'under' ? Y.water : foot(r.t), vx: Math.random() * 60 - 30, vy: -40, t: 0.3, col: '#f2dcae' });
  }
  function erase(t, done) {
    const r = W.remove(t);
    if (r.no) return note(r.no);
    done.push(() => W.restore(t));
    if (last === t) last = null;
    if (K[t.k].craft) note(`It rests in the shed. Tap its card to ${K[t.k].layer === 'under' ? 'hang it up' : 'set it up'} again.`);
    tone(180, 0.12, 0.08, 'triangle');
  }
  /* what was done with one finger is one step of Undo */
  function did(done) {
    if (done.length) (past.push(done), past.length > 30 && past.shift(), W.water(), (lacking_ = []));
    tray();
    hud();
    keep();
    if (done.length) changed();
    ask();
  }

  /* ---------- a small bar over the raft: what fits here, or what can be done with this ---------- */
  function offer(text, cards = [], buttons = []) {
    if (building) traced = null;
    const el = $('pick');
    el.replaceChildren();
    el.classList.remove('high');
    document.body.classList.toggle('picking', !!text);
    if (!text) return;
    const s = document.createElement('span');
    s.textContent = text;
    el.append(s);
    for (const [k, f] of cards) {
      const b = document.createElement('button'),
        cv = document.createElement('canvas'),
        back = c;
      cv.width = cv.height = 90;
      c = cv.getContext('2d');
      c.scale(90 / 56, 90 / 56);
      c.translate(5, 0);
      sample(k);
      c = back;
      b.append(cv, K[k].n, document.createElement('br'), String(tag(k)));
      b.dataset.k = k;
      b.onclick = f;
      el.append(b);
    }
    for (const [n, f, cls] of buttons) {
      const b = document.createElement('button');
      b.textContent = n;
      b.className = 'word ' + (cls || '');
      b.onclick = f;
      el.append(b);
    }
    el.scrollLeft = 0;
  }
  /* an empty place was touched: everything that may stand there. The place comes first, the piece second */
  function offerHere(c0, s, text, list) {
    list = list.filter(k => !locked(k) && (!tobis(k) || !standing(tobis(k))) && (!W.stage || W.gift[k] > 0));
    if (!list.length) return offer(null);
    offer(
      text,
      list.map(k => [
        k,
        () => {
          const done = [];
          const q = c0 > FLOW.COLS ? { c: c0, s: 0 } : { c: Math.max(0, Math.min(FLOW.COLS - (K[k].w || 1), c0 - Math.floor(((K[k].w || 1) - 1) / 2))), s: Math.max(0, s) };
          offer(null);
          const no = lay(k, q, done);
          if (no) note(no);
          else again(k);
          did(done);
        },
      ]),
      [['✕', () => offer(null)]],
    );
  }
  const ABOUT = {
    crate: 'What rolls off the end of a gutter lands here.',
    churn: 'Eggs and milk go in.',
    jar: 'Radish, potato, and fig become jam overnight.',
    soap: 'Slime from the snail goes in.',
    loom: 'Wool from the rabbit goes in.',
    chain: 'It lifts the ropes beside it when the lever is pulled.',
    boards: 'A second floor. Clear it before you move it.',
    coop: 'The animal house.',
    gutter: 'It carries water, or what the lever lets fall.',
    stall: 'People come by and buy.',
    hut: 'Yours, for whatever you like.',
    trough: 'What rolls in feeds the animals you petted. In the morning they leave compost: one more harvest.',
    table: 'Every dish seats one guest in the evening. A dish nobody else is having pays half as much again.',
    boom: 'Pick an order. The boom takes only what they asked for, and you sail it over.',
    tank: 'Its water runs both ways, and down into the line below.',
  };
  function choose(t) {
    sel = t;
    hand = null;
    const own = tobis(t.k),
      about = t.k === 'gutter' ? (W.solve().fed.has(t.s + ',' + t.c) ? 'Water runs through it.' : 'No water reaches it.') : ABOUT[t.k] || HOW[t.k] || '';
    const list = [];
    if (own) list.push(['Upgrade', () => panel('build:' + own), 'go']);
    else if (!t.fixed)
      list.push([
        'Put away',
        () => {
          const done = [];
          erase(t, done);
          sel = null;
          offer(null);
          did(done);
        },
      ]);
    list.push(['✕', () => ((sel = null), offer(null))]);
    tone(420, 0.07, 0.06, 'triangle');
    offer(t.fixed ? `${K[t.k].n}. It belongs to the puzzle and stays.` : `${K[t.k].n}. ${told(t) || about} Drag it, or tap a green place.`, [], list);
    trace(t, t.fixed ? 5 : 1e9);
    $('pick').classList.toggle('high', K[t.k].layer === 'under' || below(t)); // the green places are down there
    if (t.fixed) sel = null;
    tray();
  }
  /* a finger on the raft while one builds */
  function buildTap(p, done) {
    if (hand === 'away') {
      const t = under(p);
      if (t) erase(t, done);
      return;
    }
    if (hand) {
      const q = snap(p, hand),
        k = hand,
        no = lay(k, q, done);
      if (no) note(no);
      else again(k);
      return;
    }
    const gap = gaps().find(g => Math.hypot(p.x - gapAt(g)[0], p.y - gapAt(g)[1]) < Math.max(20, 24 / cam.z));
    if (gap && !sel) {
      note(gap.say);
      return offerHere(gap.c, gap.s, gap.say, gap.fits);
    }
    if (sel && W.things.includes(sel) && !covers(sel, p, 0)) {
      const q = place(p, sel.k),
        other = under(p);
      if (!whyNot(sel.k, q.c, q.s, sel) || (K[sel.k].bed && K[other?.k]?.bed)) return shift(sel, q, done);
    }
    const t = under(p);
    if (t && t !== sel) return choose(t);
    sel = null;
    offer(null);
    if (t) return;
    if (p.x > WORLD && p.y > Y.deck && FLOW.HOLD_IS_OPEN && !W.stage) {
      const q = clamp(Math.floor(p.x / CW), ...FLOW.HOLD),
        may = ['pot', 'jar'].filter(k => !whyNot(k, q, 0));
      return may.length ? offerHere(q, 0, 'The hold: what cooks here?', may) : null;
    }
    if (p.x > WORLD || p.x < 0) return;
    if (onWheel(p) && p.y > Y.deck) return W.stage || panel('build:wheel');
    /* an empty place */
    const col = Math.floor(p.x / CW),
      s = p.y > Y.under ? -1 : p.y < Y.boards ? 1 : 0,
      lane = s === 1 ? p.y < Y.floor1 : s === 0 && p.y < Y.floor0;
    let list = W.fits(col, s);
    if (s >= 0) list = list.filter(k => (K[k].layer === 'lane') === lane || K[k].layer === 'boards');
    if (list.length) offerHere(col, s, 'What goes here?', list);
    else if (s === 1) note('Up here it needs boards first: “Upstairs”.');
  }
  function shift(t, q, done) {
    const from = { c: t.c, s: t.s },
      r = W.move(t, q.c, q.s);
    if (r.no) return note(r.no);
    if (r.same) return;
    done.push(() => W.move(t, from.c, from.s));
    tone(320, 0.1, 0.1, 'triangle');
    bump[t.id] = now;
    sel = null;
    offer(null);
  }

  /* two fingers: the point between them stays between them */
  const pinch = () => {
    const [a, b] = [...pans.values()],
      r = canvas.getBoundingClientRect();
    return { x: (a.x + b.x) / 2 - r.left, y: (a.y + b.y) / 2 - r.top, d: Math.max(24, Math.hypot(a.x - b.x, a.y - b.y)) };
  };
  let two = null;
  /* a finger that rested on a thing lifts it; with a piece in the hand it begins a row */
  function lift() {
    const p = grab.p;
    if (hand && hand !== 'away') {
      if (!(ROWS.includes(hand) || K[hand].bed)) return;
      const q = place(p, hand);
      if (whyNot(hand, q.c, q.s) || lay(hand, q, grab.done)) return;
      ((grab.mode = 'draw'), (grab.drew = q));
    } else if (!hand) {
      const t = under(p);
      if (!t || t.fixed) return;
      sel = null;
      offer(null);
      Object.assign(grab, { mode: 'move', t, over: { c: t.c, s: t.s } });
      note('Lifted. Let go on a green place.');
    } else return;
    navigator.vibrate?.(18);
    tone(420, 0.07, 0.07, 'triangle');
  }
  canvas.addEventListener('pointerdown', e => {
    ear ??= new (window.AudioContext || window.webkitAudioContext)();
    ear.resume?.();
    pans.set(e.pointerId, { x: e.clientX, y: e.clientY });
    unlook();
    if (show_ && !trial) ((show_ = null), (following = false));
    try {
      canvas.setPointerCapture(e.pointerId);
    } catch {}
    if (pans.size > 1) {
      /* a second finger: whatever the first one had begun is taken back */
      if (grab) {
        for (const f of grab.done.reverse()) f();
        if (grab.done.length) W.water();
        if (grab.mode === 'move') ((noted = now), ($('note').style.opacity = 0)); // it was not lifted after all
      }
      grab = null;
      glide = zooming = null;
      following = false;
      two = { ...pinch(), zoom: cam.zoom };
      return;
    }
    if (trial) return;
    grab = { id: e.pointerId, p: at(e), sx: e.clientX, sy: e.clientY, at: now, mode: null, t: null, over: null, done: [] };
  });
  canvas.addEventListener('pointermove', e => {
    const p = at(e),
      was = pans.get(e.pointerId);
    if (building && e.pointerType === 'mouse' && hand && hand !== 'away' && !grab?.mode) hover = snap(p, hand);
    if (!was) return;
    const dx = e.clientX - was.x,
      dy = e.clientY - was.y;
    pans.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (two) {
      if (pans.size < 2) return;
      const q = pinch();
      zoom(clamp((two.zoom * q.d) / two.d, cam.low, CLOSEST), q.x, q.y);
      cam.x -= (q.x - two.x) / cam.z;
      cam.top -= (q.y - two.y) / cam.z;
      [two.x, two.y] = [q.x, q.y];
      return clampCam();
    }
    if (grab?.id !== e.pointerId) return;
    if (!grab.mode && Math.hypot(e.clientX - grab.sx, e.clientY - grab.sy) > 9) {
      /* it slides: only what was chosen before comes along, everything else is the view */
      if (building && hand && last && last.k === hand && W.things.includes(last) && covers(last, grab.p, 4)) ((grab.mode = 'draw'), (grab.drew = { c: last.c, s: last.s }));
      else if (building && sel && W.things.includes(sel) && covers(sel, grab.p)) (Object.assign(grab, { mode: 'move', t: sel, over: { c: sel.c, s: sel.s } }), offer(null), (sel = null));
      else ((grab.mode = 'pan'), (glide = zooming = null), (following = false));
    }
    if (grab.mode === 'look' && Math.hypot(e.clientX - grab.sx, e.clientY - grab.sy) > 24) (unlook(), (glide = zooming = null), (grab.mode = 'pan'));
    grab.screen = e.clientX;
    if (grab.mode === 'pan') {
      cam.x -= dx / cam.z;
      cam.top -= dy / cam.z;
      clampCam();
    } else if (grab.mode === 'draw') {
      /* a row, with no gaps when the finger is fast */
      const q = place(p, hand),
        from = grab.drew,
        step = K[hand].w || 1,
        d = Math.sign(q.c - from.c);
      for (let col = from.c + d * step; d && (q.c - col) * d >= 0; col += d * step) {
        if (!whyNot(hand, col, from.s) && lay(hand, { c: col, s: from.s }, grab.done)) break;
        grab.drew = { c: col, s: from.s };
      }
    } else if (grab.mode === 'move') {
      if (e.pointerType !== 'mouse') p.y -= 22 / cam.z; // above the finger, so that it can be seen
      grab.over = snap(p, grab.t.k, grab.t);
    }
  });
  const up = e => {
    pans.delete(e.pointerId);
    if (e.pointerType !== 'mouse') hover = null;
    if (two) {
      if (!pans.size) two = null;
      return;
    }
    if (trial && e.type === 'pointerup' && !grab) return trial.won || stopTrial();
    if (grab?.id !== e.pointerId) return;
    const { mode, t, over, done, p } = grab;
    grab = null;
    if (e.type !== 'pointerup' || mode === 'pan' || mode === 'look') return;
    if (!building) return playTap(p);
    if (mode === 'move') shift(t, over, done);
    else if (mode === 'draw') again(hand);
    else buildTap(p, done);
    did(done);
  };
  canvas.addEventListener('pointerup', up);
  canvas.addEventListener('pointercancel', up);
  canvas.addEventListener('pointerleave', e => e.pointerType === 'mouse' && (hover = null));
  canvas.addEventListener(
    'wheel',
    e => {
      e.preventDefault();
      const b = canvas.getBoundingClientRect();
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) ((cam.x += e.deltaX / cam.z), (following = false), clampCam());
      else zoom(clamp(cam.zoom * Math.exp(-e.deltaY * 0.0016), cam.low, CLOSEST), e.clientX - b.left, e.clientY - b.top);
    },
    { passive: false },
  );
  /* one line once the last thing of a pull has landed: what the raft as it stands brings in one go */
  function sayPull() {
    const p = pulls.find(q => q.falling.every(f => f.done));
    if (!p) return;
    pulls.splice(pulls.indexOf(p), 1);
    const dish = p.falling.filter(f => f.pot && f.fresh).map(f => called(f.k)),
      sum = `${fmt(p.n)} ${p.n === 1 ? 'thing' : 'things'}, worth ${fmt(p.v)} coins.`;
    note((dish.length ? `New dish: ${dish.join(', ')}. ` : '') + { first: 'First pull: ', best: 'Your best pull yet: ', '': '' }[p.kind] + sum);
    noted = Math.max(noted, now + 4);
    if (p.kind === 'best' && !dish.length) SOUND.play('goal', { vol: 0.4 });
  }
  function pull() {
    for (const t of W.things) if (t.k === 'tank') t.pulled = now + 0.35;
    if (W.craftOf('net').lvl > 2) for (const t of W.things) if (t.k === 'net' && t.inside.length) t.lifted = now;
    tone(150, 0.1, 0.16, 'square');
    traced = null;
    if (!W.lever()) return note('Nothing is ready to fall yet.');
    const old = new Set(flights);
    hear();
    if (W.pulled && !trial && !W.stage) pulls.push({ ...W.pulled, falling: flights.filter(f => !old.has(f)) });
    watchHarvest();
  }
  $('lever').onclick = () => {
    if (main === 'haul') (build(false), uncover());
    else if (main === 'sleep') goSleep();
    else if (main === 'cargo') castOff();
    else if (main === 'raft') {
      W.raft = 'tobi';
      note('Tobi will work tonight. Tap the door of the boat to sleep.');
    } else toLever();
    hud();
    keep();
  };

  $('undo').onclick = () => {
    if (trial) return;
    const steps = past.pop();
    if (!steps) return note('Nothing to undo.');
    lacking_ = [];
    slides.clear();
    for (const f of steps.reverse()) f();
    flights = [];
    pulls = [];
    sel = last = null;
    offer(null);
    W.water();
    gapKey = '';
    tray();
    hud();
    keep();
    note('Undone.');
  };
  $('done').onclick = () => (W.stage ? goHome() : build(false));
  $('build').onclick = () => build(true);
  $('try').onclick = () => (trial ? trial.won || stopTrial() : tryIt());
  $('closer').onclick = () => nearer(1.3);
  $('farther').onclick = () => nearer(1 / 1.3);
  for (const [id, d] of [
    ['left', -1],
    ['right', 1],
  ]) {
    $(id).addEventListener('pointerdown', () => he.hold(d));
    for (const ev of ['pointerup', 'pointercancel', 'pointerleave']) $(id).addEventListener(ev, () => he.hold(0));
  }
  const WAY = { ArrowLeft: -1, a: -1, A: -1, ArrowRight: 1, d: 1, D: 1 },
    CLIMB = { ArrowUp: 1, w: 1, W: 1, ArrowDown: -1, s: -1, S: -1 };
  addEventListener('keydown', e => {
    if (e.target.tagName === 'INPUT') return e.key === 'Enter' && act('set');
    if (e.key === '+' || e.key === '=') return nearer(1.3);
    if (e.key === '-') return nearer(1 / 1.3);
    if (e.key === 'Escape') {
      if (open) panel(null);
      else if (hand || sel) ((hand = sel = last = null), offer(null), tray());
      else if (building && !W.stage) build(false);
      return;
    }
    if (open || e.ctrlKey || e.metaKey) return;
    if (building) {
      if (e.key in WAY) ((cam.x += WAY[e.key] * CW * 2), clampCam());
      return;
    }
    if (e.key in WAY) he.hold(WAY[e.key]);
    else if (e.key in CLIMB) he.pole(CLIMB[e.key]);
    else if (e.key === ' ') (e.preventDefault(), e.repeat || he.jump());
    else if ((e.key === 'e' || e.key === 'E' || e.key === 'Enter') && !e.repeat) playTap({ x: he.me.x + he.me.dir * 14, y: he.me.y - 24 });
    else if (e.key === 'b' || e.key === 'B') build(true);
  });
  addEventListener('keyup', e => {
    if (e.key in WAY) he.hold(0);
    if (e.key in CLIMB) he.pole(0);
  });
  $('coins').onclick = () => panel('coins');
  $('menu').onclick = $('menu2').onclick = () => panel('menu');
  $('up').onclick = () => panel('up');
  $('bag').onclick = $('cup').onclick = () => panel('bag');
  $('day').onclick = () => (W.stage ? null : panel('day'));
  $('tip').onclick = () => {
    if (W.stage) note(lessonOf().steps[hint++ % 2]);
    else if (guide) ((guide.i = (guide.i + 1) % 3), tips());
    else {
      /* where is it? */
      const q = TIPS[tipAt][2]();
      if (Array.isArray(q) && !building) ((glide = q[0] - cam.w / 2), (following = false));
    }
  };
  /* ---------- time ---------- */
  function night(late = false, slept = false) {
    if (W.stage) return;
    clock = 0;
    const work = W.raft === 'tobi' || (W.order && !W.order.done);
    if (work && ordered) drop(); // what he has built stays built
    dawnOf = { sold: Object.entries(W.chest), late, post: '' };
    W.dawn(late);
    dawnOf.paid = W.paid;
    const post = W.events.find(e => e.e === 'post');
    if (post) dawnOf.post = `The post boat took ${post.n} crate${post.n > 1 ? 's' : ''}. <b>+${fmt(post.sum)}</b>`;
    const meals = W.events.filter(e => e.e === 'feast');
    dawnOf.sacks = meals.reduce((a, e) => a + e.ate.length, 0) + W.finds.filter(f => f.k === 'compost').length;
    /* whoever came while he slept has eaten already: the morning tells of it */
    const ate = W.events.filter(e => e.e === 'dine').flatMap(e => e.ate);
    dawnOf.ate = ate.length ? `${ate.length === 1 ? 'A guest' : ate.length + ' guests'} ate at your table. <b>+${fmt(ate.reduce((a, g) => a + g.v, 0))}</b>` : '';
    const home_ = W.events.find(e => e.e === 'moored');
    dawnOf.trip = home_ ? `${brought(home_)} <b>+${fmt(home_.sum)}</b>` : '';
    W.events = W.events.filter(e => e.e !== 'dine');
    diners = [];
    host_ = null;
    hear();
    /* the first nights one looks on: they eat, the sacks roll into the beds, and only then the morning is told */
    if (meals.length && slept && watched < 3 && !calm && !building) {
      watched++;
      const id = meals[0].id,
        c = byId(id).c,
        x = [c * CW - 30, (c + 2) * CW + 30, ...Object.values(guests_).filter(q => q.at === id).map(q => q.x), ...flights.filter(f => f.trough === id).flatMap(f => f.pts.map(p => p.at[0]))];
      show_ = { back: cam.zoom, near: Math.min(CLOSEST, 1.6), l: Math.min(...x), r: Math.max(...x), end: 0, meal: id };
      zooming = glide = null;
    }
    if (work || slept || late) dark = calm ? 0.6 : 1.7;
    if (work) for (const t of [0.05, 0.27, 0.49, 0.85, 1.07]) tone(210, 0.07, 0.13, 'square', t);
    const tell = () => (show_?.meal !== undefined ? setTimeout(tell, 200) : (SOUND.play('morning'), open || building || panel('morning'))); // a finger on the picture ends the looking
    if (slept || late) setTimeout(tell, 1900);
    else tone(pitch(3), 0.5, 0.05, 'sine', work ? 1.4 : 0);
    if (late) he.home();
    hud();
    keep();
  }

  /* ---------- keeping ---------- */
  const NAME = 'lantern-works-3';
  const state = () => ({ w: trial ? trial.back : W.save(), tipAt, clock, muted, x: cam.x, v: 4, pace, zoom: cam.zoom, mine, solved, stage: W.stage || null, guide, teach: teach > 1 ? 2 : 0 });
  let erased = false;
  const keep = () => {
    if (erased) return;
    try {
      localStorage.setItem(NAME, JSON.stringify(state()));
    } catch {}
  };
  function reset() {
    if (trial) stopTrial();
    tobi = fallen = site = asking = ordered = visitor = mine = host_ = asks = null;
    hauls = [];
    landed = null;
    diners = [];
    dark = 0;
    W.stage = null;
    W.load({ ...FLOW.make().save(), bag: {}, chest: {} });
    W.night = W.hold = false;
    past.length = 0;
    flights = [];
    pulls = [];
    words = [];
    drops = [];
    hand = null;
    tipAt = 0;
    guide = null;
    glide = null;
    clock = 0;
    solved = {};
    panel(null);
    build(false);
    he.home();
    zoom(1);
    harbor();
    clampCam();
    tray();
    hud();
    tips();
    keep();
    note('A fresh, empty raft.');
  }
  function wake(s) {
    let seen = false;
    try {
      s ??= JSON.parse(localStorage.getItem(NAME));
    } catch {}
    if (s?.w) {
      W.load(s.w);
      if (s.v >= 4) tipAt = Math.min(s.tipAt || 0, TIPS.length - 1); // the lines were others before
      if (s.v >= 4 && s.pace in LENGTHS) pace = s.pace;
      clock = s.v >= 4 ? s.clock || 0 : 0;
      muted = !!s.muted;
      mine = s.mine || null;
      solved = s.solved || {};
      guide = s.guide || null;
      teach = s.teach || 0;
      cam.zoom = s.zoom || 1;
      cam.x = s.x ?? cam.x;
      seen = s.x !== undefined;
    }
    W.bag ||= {};
    W.chest ||= {};
    W.auto = pace === 'fast';
    SOUND.setLevel(muted ? 'off' : 'full');
    size();
    if (!seen) (harbor(), clampCam());
    if (s?.stage && FLOW.LESSONS.some(l => l.id === s.stage)) ((W.stage = s.stage), build(true));
    tray();
    hud();
    tips();
    if (innerWidth < innerHeight) note('Turn the phone on its side: there is much more room.');
    if (!s?.w) panel('hello');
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
    time += dt;
    world.hour = hour();
    const wasDusk = dusk;
    dusk = evening();
    if (dusk > 0.45 && wasDusk <= 0.45) litAt = now;
    const power = W.power(),
      still = !!open || building;
    spin += calm || !W.level ? 0 : dt * 1.6 * power.speed;
    if (W.sail) gone += dt * (W.trip ? 34 : 20);
    if (!still && !W.stage && dark <= 0 && W.trip) W.voyage((dt / long()) * 4); // a quarter of a day, also while the days stand still
    if (!still && !W.hold && !W.stage && dark <= 0) {
      clock += dt;
      if (clock >= long()) night(pace !== 'fast');
      if (W.raft === 'whole') W.pass(Math.min(3, Math.floor((clock / long()) * 4)));
      /* guests sit down once the lamps are lit, and once what rolls to the table lies on it */
      if (W.raft === 'whole' && (dusk > 0.45 || W.lamps) && !W.things.some(t => t.k === 'table' && flying(t.id))) W.lamps ? W.dine() : W.light();
      for (fig += dt; fig >= long() / FLOW.FRUIT; fig -= long() / FLOW.FRUIT) W.fruit();
      /* the hook: what is ripe falls one at a time, spread over what is left of the day, but never so slowly that nothing seems to happen */
      hooked += dt;
      const left = W.hooked() ? W.waiting() : 0;
      if (left && hooked >= clamp((long() - clock) / (left + 1), 0.5, 2.2)) {
        hooked = 0;
        for (const t of W.things) if (t.k === 'tank') t.pulled = now + 0.35;
        W.drip();
      }
      if ((buyer += dt) > (long() * 3.5) / 16 / (pace === 'fast' ? 1 : 1.5)) ((buyer = 0), W.customer());
    }
    he.step(dt, still);
    shoalSwims(dt);
    SOUND.mood({ dt, inside: false, speed: W.sail ? 0.5 : 0, night: dusk, shore: 0.3 });
    if (grab && !building && !grab.mode && now - grab.at > LOOK) {
      grab.at = Infinity;
      explain();
    }
    if (teach === 1 && !building && !open && !W.stage && !he.going && !flights.length && now > noted) {
      teach = 2;
      note('Want to know what a thing is for? Rest your finger on it.');
      keep();
    }
    if (grab && building && !grab.mode && now - grab.at > HOLD) {
      grab.at = Infinity;
      lift();
    }
    if (zooming !== null) {
      const d = zooming - cam.zoom,
        b = canvas.getBoundingClientRect(),
        on = !building && following;
      zoom(Math.abs(d) < 0.004 || calm ? zooming : cam.zoom + d * Math.min(1, dt * 10), on ? clamp((he.me.x - cam.x) * cam.z, 0, b.width) : undefined, on ? clamp((he.me.y - 30 - cam.top) * cam.z, 0, b.height) : undefined);
      if (Math.abs(d) < 0.004 || calm) zooming = null;
    }
    if (glide !== null && !show_) {
      const before = cam.x;
      cam.x += (glide - cam.x) * Math.min(1, dt * 6);
      clampCam();
      if (Math.abs(cam.x - before) < 0.2) glide = null;
    } else if (show_) goAlong(dt);
    else if (following && !building && !zooming) {
      const k = calm ? 1 : 1 - Math.exp(-dt * 3.2);
      cam.x += (he.me.x + he.me.dir * Math.min(70, cam.w * 0.1) - cam.w / 2 - cam.x) * k;
      cam.top += (he.me.y - cam.h * 0.66 - cam.top) * k;
      clampCam();
    }
    if (drag) {
      const b = canvas.getBoundingClientRect(),
        d = drag.x < b.left + 44 ? -1 : drag.x > b.right - 44 ? 1 : 0;
      if (d) ((glide = null), (cam.x += d * 260 * dt), clampCam());
    }
    if (grab?.screen !== undefined && (grab.mode === 'move' || grab.mode === 'draw')) {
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
    if (trial && now > trial.end && !flights.length && !W.events.length && (!show_ || show_.end - now < 0.1)) stopTrial();
    for (const d of drops) {
      if (d.wait > 0) d.wait -= dt;
      else ((d.t -= dt), (d.x += (d.vx || 0) * dt), (d.y += d.vy * dt), (d.vy += 300 * dt));
    }
    drops = drops.filter(d => d.t > 0);
    for (const w of words) ((w.t -= dt), (w.y -= 18 * dt));
    words = words.filter(w => w.t > 0);
    if (dark > 0) dark = Math.max(0, dark - dt);
    else flash = Math.max(0, flash - dt * 1.4);
    /* with a piece in the hand nothing on the screen may stand before a green place */
    /* when the hold is in the picture, the lever's button steps aside from it */
    const wide = canvas.clientWidth,
      free = $('right').offsetLeft + $('right').offsetWidth + 7, // where the arrows end
      lever = $('lever').offsetWidth, // 0 when there is nothing to pull
      aside = !building && lever && FLOW.HOLD_IS_OPEN && cam.x + cam.w > WORLD + 30 ? Math.min(wide - lever - free, Math.round((cam.x + cam.w - WORLD) * cam.z + 8)) : 0;
    document.body.classList.toggle('inhold', aside > 0);
    document.body.classList.toggle('crowded', aside > 0 && wide - aside - lever < free + 98); // no room for the two zoom buttons between them
    $('lever').style.right = aside > 0 ? `${aside}px` : '';
    $('note').style.right = lever && aside <= 0 ? `${Math.max(building ? 190 : 200, lever + 26)}px` : ''; // the words end before the button, however long it is
    document.body.classList.toggle('noting', now < noted);
    document.body.classList.toggle('tracing', !!traced && !building);
    document.body.classList.toggle('holding', building && !!(hand || sel || drag || grab?.mode === 'move'));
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
    PLAY: he,
    night,
    build,
    zoom,
    /* the middle of every green place, on the screen */
    shadows: within,
    animalX: l => animalX(W.coop(), l),
    callerX: () => host_?.x,
    askerX: () => asks?.x,
    greens: () =>
      spots(hand || sel?.k, sel).map(q => {
        const k = hand || sel.k,
          l = K[k].layer;
        return [...window.works.screen((q.c + (K[k].w || 1) / 2) * CW, l === 'under' ? Y.under + 35 : l === 'boards' ? Y.boards + 1 : l === 'lane' ? GUT[q.s] + 4 : foot(q) - 26), q.c, q.s];
      }),
    at: h => (clock = ((h - 6) / 20) * long()),
    play: (x, y) => playTap({ x, y }),
    get busy() {
      return he.going || flights.length > 0;
    },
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
