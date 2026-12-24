/* The page around FLOW (flow.js): pictures, fingers, sounds, and the seven small wishes that hand out the pieces */
'use strict';
{
  const IMG = '../img/',
    U = 44, // one place
    X0 = -256, // the left end of column 0, in the units of the boat's picture
    DECK = 591,
    BELOW = 603,
    KEEL = BELOW + 3 * U,
    WATER = 651;
  const $ = id => document.getElementById(id),
    canvas = $('c'),
    c = canvas.getContext('2d'),
    calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const W = FLOW.make();
  const px = x => X0 + x * U,
    py = y => (y < FLOW.DECK_ROW ? DECK - (FLOW.DECK_ROW - y) * U : BELOW + (y - FLOW.DECK_ROW) * U);

  /* ---------- pictures ---------- */
  const pictures = {};
  for (const [n, f] of Object.entries({
    items: IMG + 'items.webp',
    plants: IMG + 'plants.webp',
    raft: IMG + 'raft.webp',
    crate: IMG + 'crate.webp',
    pump: IMG + 'town_pump.webp',
    bell: IMG + 'windbell.webp',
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
  const ICON = {
    wood: 0,
    kelp: 1,
    clam: 5,
    radish: 6,
    potato: 8,
    soup: 13,
    chowder: 16,
    feast: 64,
    glassfin: 30,
    ribbon: 32,
    coin: 17,
    dew: 55,
  };
  const icon = (g, k, x, y, z, a = 0) => {
    if (!ok(pictures.items)) return;
    g.save();
    g.translate(x, y);
    if (a) g.rotate(a);
    g.drawImage(pictures.items, ICON[k] * 96, 0, 96, 96, -z / 2, -z / 2, z, z);
    g.restore();
  };
  const INK = '#4a2814';
  function box(g, x, y, w, h, fill, r = 3, line = 2) {
    g.beginPath();
    g.roundRect(x, y, w, h, r);
    g.fillStyle = fill;
    g.fill();
    if (line) {
      g.strokeStyle = INK;
      g.lineWidth = line;
      g.stroke();
    }
  }
  const wood = (g, x, y, w, h) => {
    box(g, x, y, w, h, '#a9662f');
    g.fillStyle = '#d29450';
    g.fillRect(x + 1.5, y + 1.5, w - 3, Math.min(4, h * 0.3));
  };
  /* each piece, drawn into a square of U by U with its top left at 0, 0 */
  const DRAW = {
    bed(g, p) {
      wood(g, 1, 28, 42, 15);
      g.fillStyle = p.wet > 0.05 ? '#2f1d22' : '#94694a';
      g.beginPath();
      g.ellipse(22, 29, 18, 3.4, 0, 0, 7);
      g.fill();
      if (!ok(pictures.plants)) return;
      const s = p.g >= 1 ? 3 : p.g > 0.55 ? 2 : p.g > 0.15 ? 1 : 0;
      g.save();
      g.translate(22, 30);
      g.rotate(calm ? 0 : Math.sin(now * 1.3 + p.c) * 0.025);
      if (p.g >= 1) g.scale(1 + Math.sin(now * 5) * 0.03, 1 - Math.sin(now * 5) * 0.03);
      g.drawImage(pictures.plants, s * 72, (p.bed === 'radish' ? 0 : 2) * 132, 72, 132, -15, -53, 30, 55);
      g.restore();
      if (p.wet < 0.05 && p.g < 1) {
        icon(g, 'dew', 34, 10 + Math.sin(now * 3) * 1.5, 17); // it is thirsty
      }
    },
    gutter(g, p) {
      const d = p.d;
      g.save();
      g.translate(22, 24);
      g.fillStyle = '#7d4a22';
      g.fillRect(-23, -5, 46, 13);
      g.fillStyle = p.w > 0 ? '#58bdea' : '#5c3517';
      g.fillRect(-23, -4, 46, 5);
      if (p.w > 0) {
        g.fillStyle = '#d5f3ff';
        for (let i = 0; i < 2; i++) g.fillRect(((((now * 60 * d + i * 23) % 46) + 46) % 46) - 23, -3.4, 9, 1.8);
      }
      g.fillStyle = '#c98645';
      g.fillRect(-23, 1, 46, 6);
      g.strokeStyle = INK;
      g.lineWidth = 1.8;
      g.beginPath();
      g.moveTo(-23, 1);
      g.lineTo(23, 1);
      g.moveTo(-23, 8);
      g.lineTo(23, 8);
      g.stroke();
      g.strokeStyle = '#7d4a22';
      g.beginPath();
      g.moveTo(-3 * d, 2.4);
      g.lineTo(2 * d, 4.5);
      g.lineTo(-3 * d, 6.6);
      g.stroke();
      g.restore();
    },
    sieve(g, p) {
      DRAW.gutter(g, p);
      g.fillStyle = '#46525c';
      for (let i = 0; i < 4; i++) g.fillRect(9 + i * 7, 26, 4, 5);
      box(g, 11, 33, 22, 11, '#fbeed0', 3, 1.5);
      icon(g, p.pick, 22, 38, 15);
    },
    seesaw(g, p) {
      g.beginPath();
      g.moveTo(22, 24);
      g.lineTo(32, 42);
      g.lineTo(12, 42);
      g.closePath();
      g.fillStyle = '#2e7d80';
      g.fill();
      g.strokeStyle = INK;
      g.lineWidth = 2;
      g.stroke();
      g.save();
      g.translate(22, 24);
      g.rotate((p.a = (p.a || 0) + (p.d * 0.3 - (p.a || 0)) * 0.2));
      wood(g, -21, -3, 42, 7);
      g.restore();
    },
    pump(g, p) {
      const a = calm ? 0 : now * (W.sail ? 5 : 2.4);
      g.save();
      g.translate(22, 24);
      g.rotate(a);
      for (let i = 0; i < 6; i++) {
        g.rotate(Math.PI / 3);
        box(g, -3, 4, 6, 14, '#c98645', 2, 1.6);
        box(g, -7, 13, 14, 6, '#e2a65c', 2, 1.6);
      }
      g.beginPath();
      g.arc(0, 0, 6, 0, 7);
      g.fillStyle = '#2e7d80';
      g.fill();
      g.strokeStyle = INK;
      g.lineWidth = 2;
      g.stroke();
      g.restore();
    },
    tank(g, p) {
      box(g, 3, 3, 38, 40, '#a9662f', 9, 2.4);
      const h = 32 * Math.min(1, (p.fill || 0) / 24);
      box(g, 14, 7, 16, 32, '#35241c', 5, 1.6);
      g.fillStyle = '#58bdea';
      g.fillRect(15, 38 - h, 14, h);
      g.fillStyle = '#5b6771';
      g.fillRect(3, 10, 10.5, 4);
      g.fillRect(30.5, 10, 10.5, 4);
      g.fillRect(3, 32, 10.5, 4);
      g.fillRect(30.5, 32, 10.5, 4);
    },
    crate(g, p) {
      if (!ok(pictures.crate)) return;
      const j = Math.sin((p.t || 0) * 9) * (p.t || 0) * 2;
      g.drawImage(pictures.crate, 0 - j / 2, 10 + j, 44 + j, 34 - j);
    },
    lift(g, p) {
      g.fillStyle = '#6e4120';
      g.fillRect(4, 0, 4, 44);
      g.fillRect(36, 0, 4, 44);
      const m = calm ? 0 : (now * 1.9 * U) % 22;
      g.save();
      g.beginPath();
      g.rect(0, 0, 44, 44);
      g.clip();
      for (let y = 44 - m; y > -14; y -= 22) box(g, 9, y, 26, 6, '#e2a65c', 2, 1.6);
      for (let y = 66 - m; y > 30; y -= 22) box(g, 9, y, 26, 6, '#e2a65c', 2, 1.6);
      g.restore();
      g.strokeStyle = INK;
      g.lineWidth = 1.4;
      for (const x of [4, 8, 36, 40]) {
        g.beginPath();
        g.moveTo(x, 0);
        g.lineTo(x, 44);
        g.stroke();
      }
    },
    rope(g, p, k) {
      const s = calm ? 0 : Math.sin(now + p.c) * 2;
      g.strokeStyle = '#d9b778';
      g.lineWidth = 3;
      g.beginPath();
      g.moveTo(22, -6);
      g.quadraticCurveTo(22 + s, 18, 22, 42);
      g.stroke();
      const z = 0.55 + 0.45 * Math.min(1, p.t || 1);
      icon(g, k, 15 + s, 13, 24);
      icon(g, k, 29 + s, 30, 26 * z);
    },
    pot(g, p, k) {
      const busy = p.t > 0,
        j = busy && !calm ? Math.sin(now * 22) * 0.8 : 0;
      box(g, 5, 35, 34, 8, '#8d99a3', 2);
      g.fillStyle = busy ? '#ff9a3d' : '#5b3a2a';
      g.fillRect(12, 38, 20, 3);
      box(g, 5 + j, 13, 34, 22, k === 'soup' ? '#c4472f' : k === 'chowder' ? '#6b4a86' : '#b98542', 9, 2.4);
      box(g, 2 + j, 10, 40, 6, '#e9d3a2', 3, 2);
      g.beginPath();
      g.arc(22 + j, 25, 9, 0, 7);
      g.fillStyle = '#fbeed0';
      g.fill();
      icon(g, k, 22 + j, 24.5, 17);
      const of = FLOW.POTS[k].of;
      of.forEach((q, i) => {
        g.globalAlpha = p.has?.[q] ? 1 : 0.4; // what it still waits for is pale
        icon(g, q, 12 + i * 20, 4, 16);
        g.globalAlpha = 1;
      });
    },
    chime(g, p) {
      if (!ok(pictures.bell)) return;
      g.save();
      g.translate(22, 0);
      g.rotate(Math.sin(now * 14) * 0.35 * (p.t || 0) + (calm ? 0 : Math.sin(now + p.c) * 0.04));
      g.drawImage(pictures.bell, ((p.c + p.r) % 3) * 78, 0, 78, 132, -13, 0, 26, 44);
      g.restore();
    },
  };
  function piece(g, p) {
    const k = p.k;
    if (k.startsWith('bed_')) DRAW.bed(g, { g: 0, wet: 0, bed: k.slice(4), ...p });
    else if (k.startsWith('rope_')) DRAW.rope(g, p, k.slice(5));
    else if (k.startsWith('pot_')) DRAW.pot(g, p, k.slice(4));
    else DRAW[k](g, p);
  }

  /* ---------- the wishes, and what each hands out ---------- */
  const PIECES = {
    bed_radish: 'Radish',
    pump: 'Pump',
    tank: 'Barrel',
    gutter: 'Gutter',
    crate: 'Crate',
    rope_kelp: 'Kelp',
    lift: 'Chain',
    pot_soup: 'Soup',
    bed_potato: 'Potato',
    rope_clam: 'Clams',
    pot_chowder: 'Chowder',
    seesaw: 'Seesaw',
    sieve: 'Sieve',
    pot_feast: 'Feast',
    chime: 'Chime',
  };
  const WISH = [
    [
      'Tap the beds to water them. Tap again when they are ripe.',
      ['bed_radish'],
      () => W.by.hand >= 3 || W.got.radish >= 3,
    ],
    [
      'Tired of watering? Pump into a barrel up high, and lead a gutter over the beds.',
      ['pump', 'tank', 'gutter'],
      () => W.by.water >= 8,
    ],
    ['Put a gutter under the beds. What is ripe drops in. Lead it to a crate.', ['crate'], () => W.got.radish >= 3],
    [
      'There is room under the raft. Kelp floats up; a chain lifts it into the hold.',
      ['rope_kelp', 'lift'],
      () => W.got.kelp >= 2,
    ],
    ['Radish and kelp in one pot make soup. Bring them together.', ['pot_soup'], () => W.got.soup >= 1],
    [
      'Potato and clam make chowder. Find room for a second line.',
      ['bed_potato', 'rope_clam', 'pot_chowder', 'seesaw', 'sieve'],
      () => W.got.chowder >= 1,
    ],
    ['Soup and chowder in one basket: a feast for the harbor.', ['pot_feast'], () => W.got.feast >= 1],
    ['Hang chimes where things fall. Your works can play a tune.', ['chime'], () => W.by.ring >= 12],
    ['It runs by itself now. Make it yours.', [], () => false],
  ];
  let step = 0,
    every = false,
    hand = 'bed_radish',
    ghosts = 0,
    muted = false,
    now = 0;
  const past = [],
    fresh = new Set();
  const owned = () => Object.keys(PIECES).filter(k => every || WISH.slice(0, step + 1).some(w => w[1].includes(k)));
  function tray() {
    const el = $('tray');
    el.replaceChildren();
    const card = (k, name, draw) => {
      const b = document.createElement('button'),
        g = document.createElement('canvas');
      g.width = g.height = 108;
      const q = g.getContext('2d');
      q.scale(108 / 50, 108 / 50);
      q.translate(3, 3);
      draw(q);
      b.append(g, name);
      b.setAttribute('aria-pressed', hand === k);
      if (fresh.has(k)) b.className = 'new';
      b.onclick = () => {
        hand = hand === k ? null : k;
        fresh.delete(k);
        tray();
        if (hand === 'gutter') note('Draw a line. It flows the way you draw.');
        if (hand === 'lift') note('Draw upwards, out of the water.');
        if (hand === 'sieve') note('Tap it to choose what falls through.');
      };
      el.append(b);
    };
    card('away', 'Remove', q => {
      q.strokeStyle = '#b8391f';
      q.lineWidth = 7;
      q.lineCap = 'round';
      q.beginPath();
      q.moveTo(11, 11);
      q.lineTo(33, 33);
      q.moveTo(33, 11);
      q.lineTo(11, 33);
      q.stroke();
    });
    for (const k of owned())
      card(k, PIECES[k], q =>
        piece(q, { k, c: 0, r: 0, d: 1, fill: 16, wet: 1, g: k.startsWith('bed') ? 1 : 0, pick: 'radish' }),
      );
  }
  let noted = 0;
  function note(s) {
    $('note').textContent = s;
    $('note').style.opacity = 1;
    noted = now + 3;
  }
  const wish = () => ($('ask').textContent = WISH[step][0]);
  function next() {
    step++;
    ghosts = 0;
    for (const k of WISH[step][1]) if (!every) fresh.add(k);
    wish();
    tray();
    tune([0, 4, 7, 12]);
    for (let i = 0; i < 26; i++)
      drops.push({
        x: 2 + Math.random() * 14,
        y: 1 + Math.random() * 2,
        vx: Math.random() * 3 - 1.5,
        vy: -2 - Math.random() * 3,
        t: 1.4,
        k: 'star',
      });
    keep();
  }

  /* ---------- sound, all of it made here ---------- */
  let ear = null;
  const SCALE = [0, 2, 4, 7, 9];
  function tone(f, len, v, type = 'sine') {
    if (!ear || muted) return;
    const o = ear.createOscillator(),
      a = ear.createGain(),
      t = ear.currentTime;
    o.type = type;
    o.frequency.value = f;
    a.gain.setValueAtTime(0, t);
    a.gain.linearRampToValueAtTime(v, t + 0.008);
    a.gain.exponentialRampToValueAtTime(0.0001, t + len);
    o.connect(a).connect(ear.destination);
    o.start(t);
    o.stop(t + len);
  }
  const ring = n => {
    const f = 261.6 * 2 ** ((SCALE[n % 5] + 12 * Math.floor(n / 5)) / 12 - 1);
    tone(f, 1.4, 0.09);
    tone(f * 2.76, 0.5, 0.025);
  };
  const tune = l => l.forEach((n, i) => setTimeout(() => tone(392 * 2 ** (n / 12), 0.7, 0.07, 'triangle'), i * 110));

  /* ---------- fingers ---------- */
  let cam = { s: 1, x: 0, y: 0, w: 0, h: 0 },
    grab = null;
  const place = e => {
    const b = canvas.getBoundingClientRect(),
      x = (e.clientX - b.left) / cam.s + cam.x,
      y = (e.clientY - b.top) / cam.s + cam.y;
    const col = Math.floor((x - X0) / U),
      row = y < DECK + 6 ? Math.min(4, Math.floor((y - DECK) / U) + 5) : Math.max(5, Math.floor((y - BELOW) / U) + 5);
    return { c: col, r: row, x, y };
  };
  const remember = () => {
    past.push(JSON.stringify(W.save()));
    if (past.length > 60) past.shift();
  };
  const WHY = k =>
    ['pump', 'rope_kelp', 'rope_clam'].includes(k)
      ? 'This one belongs in the water, under the raft.'
      : 'Only pumps, ropes, and the chain can stand in the water.';
  function lay(q, first) {
    if (hand === 'away') {
      if (W.at(q.c, q.r)) (W.take(q.c, q.r), tone(180, 0.12, 0.08, 'triangle'));
      return;
    }
    if (W.at(q.c, q.r)) return;
    if (!FLOW.may(hand, q.c, q.r)) return first && FLOW.zone(q.c, q.r) ? note(WHY(hand)) : 0;
    W.put(
      hand,
      q.c,
      q.r,
      hand === 'gutter' || hand === 'sieve'
        ? { d: grab?.d || W.at(q.c - 1, q.r)?.d || W.at(q.c + 1, q.r)?.d || 1 }
        : {},
    );
    tone(300 + Math.random() * 60, 0.09, 0.1, 'triangle');
  }
  canvas.addEventListener('pointerdown', e => {
    ear ??= new (window.AudioContext || window.webkitAudioContext)();
    ear.resume?.();
    $('more').classList.remove('open');
    if (grab) return;
    canvas.setPointerCapture(e.pointerId);
    const q = place(e),
      p = W.at(q.c, q.r);
    grab = {
      id: e.pointerId,
      q,
      last: q,
      at: { x: e.clientX, y: e.clientY },
      p: hand === 'away' ? null : p,
      far: false,
      d: 0,
    };
    if (!p || hand === 'away') {
      const b = W.bits.find(b => b.m === 'rest' && Math.hypot(px(b.x) - q.x, py(b.y) - q.y) < 30); // something lies here: pick it up
      if (b) {
        b.m = 'gone';
        W.coins += FLOW.GOODS[b.k];
        W.news.push({ e: 'coin', x: b.x, y: b.y, k: b.k });
        return (grab.p = { none: 1 });
      }
      if (hand) (remember(), lay(q, true), (grab.drew = true));
    }
  });
  canvas.addEventListener('pointermove', e => {
    if (grab?.id !== e.pointerId) return;
    const q = place(e),
      l = grab.last;
    if (Math.hypot(e.clientX - grab.at.x, e.clientY - grab.at.y) > 10) grab.far = true;
    if (grab.drew && (q.c !== l.c || q.r !== l.r)) {
      if (q.c !== l.c) {
        grab.d = Math.sign(q.c - l.c);
        const p = W.at(l.c, l.r);
        if (hand === 'gutter' && p?.k === 'gutter') p.d = grab.d;
      }
      /* no gaps when the finger is fast */
      const n = Math.max(Math.abs(q.c - l.c), Math.abs(q.r - l.r));
      for (let i = 1; i <= n; i++)
        lay({ c: Math.round(l.c + ((q.c - l.c) * i) / n), r: Math.round(l.r + ((q.r - l.r) * i) / n) });
    }
    grab.last = q;
  });
  const up = e => {
    if (grab?.id !== e.pointerId) return;
    const { p, q, last, far } = grab;
    if (p && !p.none) {
      if (!far) {
        if (['turn'].includes(turns(p))) remember();
        W.touch(p.c, p.r);
        tone(p.bed ? 520 : 340, 0.1, 0.07, 'triangle');
      } else if (e.type === 'pointerup' && (last.c !== p.c || last.r !== p.r)) {
        remember();
        if (!W.move(p, last.c, last.r)) (past.pop(), note(W.at(last.c, last.r) ? 'Something stands there.' : WHY(p.k)));
        else tone(320, 0.1, 0.1, 'triangle');
      }
    }
    grab = null;
    keep();
  };
  const turns = p => (['gutter', 'sieve', 'seesaw'].includes(p.k) ? 'turn' : '');
  canvas.addEventListener('pointerup', up);
  canvas.addEventListener('pointercancel', up);

  $('undo').onclick = () => (past.length ? (W.load(JSON.parse(past.pop())), keep()) : note('Nothing to undo.'));
  $('sail').onclick = () => {
    W.sail = !W.sail;
    $('sail').setAttribute('aria-pressed', W.sail);
    $('sail').textContent = W.sail ? 'Anchor' : 'Sail';
    note(W.sail ? 'Under way: the pumps turn twice as fast.' : 'At anchor.');
  };
  $('show').onclick = () => {
    ghosts = ghosts ? 0 : Math.min(8, step + 1);
    note(ghosts ? 'One way to do it. There are many others.' : 'Find your own way.');
  };
  $('menu').onclick = () => $('more').classList.toggle('open');
  $('all').onclick = () => ((every = true), tray(), $('more').classList.remove('open'), keep());
  $('whole').onclick = () => (
    remember(),
    W.load(FLOW.example(8)),
    (every = true),
    tray(),
    $('more').classList.remove('open'),
    note('Undo brings yours back.'),
    keep()
  );
  $('mute').onclick = () => ((muted = !muted), ($('mute').textContent = 'Sound: ' + (muted ? 'off' : 'on')));
  $('clear').onclick = () => (
    remember(),
    W.load([]),
    $('more').classList.remove('open'),
    note('Undo brings it back.'),
    keep()
  );

  /* ---------- keeping ---------- */
  const NAME = 'lantern-works-1',
    state = () => ({ list: W.save(), step, every, coins: W.coins, got: W.got, by: W.by });
  const keep = () => {
    try {
      localStorage.setItem(NAME, JSON.stringify(state()));
    } catch {}
  };
  function wake(s) {
    try {
      s ??= JSON.parse(localStorage.getItem(NAME));
    } catch {}
    if (s?.list) {
      W.load(s.list);
      Object.assign(W, { coins: s.coins || 0, got: s.got || {}, by: { ...W.by, ...s.by } });
      step = Math.min(WISH.length - 1, s.step || 0);
      every = !!s.every;
    } else W.load([2, 3, 4].map(q => ({ k: 'bed_radish', c: q, r: 1 })));
    wish();
    tray();
    if (innerWidth < innerHeight) note('Turn the phone on its side: everything gets twice as large.');
  }

  /* ---------- the picture ---------- */
  const drops = [];
  let gone = 0; // how far she has sailed
  function size() {
    const b = $('sea').getBoundingClientRect(),
      k = Math.min(2.5, devicePixelRatio || 1);
    canvas.width = Math.round(b.width * k);
    canvas.height = Math.round(b.height * k);
    const w = FLOW.COLS * U + 24,
      top = DECK - 5 * U - 10,
      h = KEEL + 12 - top;
    cam.s = Math.min(b.width / w, b.height / h);
    cam.w = b.width / cam.s;
    cam.h = b.height / cam.s;
    cam.x = X0 - 10 - (cam.w - w) / 2;
    cam.y = top - (cam.h - h) * 0.75;
    cam.k = k;
  }
  const hills = (y, h, color, f, seed) => {
    c.fillStyle = color;
    c.beginPath();
    c.moveTo(cam.x, WATER + 4);
    for (let x = cam.x; x <= cam.x + cam.w + 16; x += 16) {
      const q = x + gone * f;
      c.lineTo(x, y - Math.sin(q / 170 + seed) * h - Math.sin(q / 67 + seed * 2) * h * 0.35);
    }
    c.lineTo(cam.x + cam.w + 16, WATER + 4);
    c.fill();
  };
  function world() {
    const l = cam.x,
      w = cam.w,
      sky = c.createLinearGradient(0, cam.y, 0, WATER);
    sky.addColorStop(0, '#2e9fe6');
    sky.addColorStop(1, '#a9e3f2');
    c.fillStyle = sky;
    c.fillRect(l, cam.y, w, cam.h);
    [
      ['cl2', 0, 0],
      ['cl5', 420, 26],
      ['cl1', 760, -14],
    ].forEach(([n, x, y]) => {
      const p = pictures[n];
      if (!ok(p)) return;
      const z = 200,
        q = ((((x - gone * 0.05 - now * 2) % (w + 300)) + w + 300) % (w + 300)) - 220;
      c.drawImage(p, l + q, DECK - 5 * U - 5 + y, z, (z * p.naturalHeight) / p.naturalWidth);
    });
    hills(505, 26, '#8fd0cf', 0.1, 1);
    hills(560, 22, '#63b7b9', 0.22, 4);
    hills(610, 14, '#449ea4', 0.4, 7);
    /* the sea, seen from the side */
    const sea = c.createLinearGradient(0, WATER, 0, cam.y + cam.h);
    sea.addColorStop(0, '#2f9db0');
    sea.addColorStop(1, '#125064');
    c.fillStyle = sea;
    c.fillRect(l, WATER, w, cam.y + cam.h - WATER);
    c.fillStyle = '#ffffff12';
    for (let i = 0; i < 6; i++) {
      const x = l + ((((i * 190 - gone * 0.6) % (w + 200)) + w + 200) % (w + 200)) - 100;
      c.beginPath();
      c.moveTo(x, WATER);
      c.lineTo(x + 46, WATER);
      c.lineTo(x - 10, cam.y + cam.h);
      c.lineTo(x - 80, cam.y + cam.h);
      c.fill();
    }
    for (let i = 0; i < 3; i++) {
      const x = l + w - ((now * (14 + i * 5) + i * 300 + gone * 0.7) % (w + 80));
      c.save();
      c.globalAlpha = 0.55;
      c.translate(x, WATER + 34 + i * 26 + Math.sin(now + i) * 4);
      c.scale(-1, 1);
      icon(c, i % 2 ? 'glassfin' : 'ribbon', 0, 0, 22);
      c.restore();
    }
  }
  function boat() {
    const b = pictures.boat;
    if (ok(b)) c.drawImage(b, 0, 0, 1400, 1066, 300, 60, 700, 533);
    if (cam.x + cam.w > 1000) {
      // the house goes on beyond the picture's edge: a wall of boards
      c.fillStyle = '#c98645';
      c.fillRect(998, DECK - 6, cam.x + cam.w - 998, 12);
    }
    /* the hold, cut open */
    const x = px(FLOW.HULL) - 12,
      r = Math.max(px(FLOW.COLS) + 12, cam.x + cam.w + 20);
    c.beginPath();
    c.moveTo(x - 16, DECK);
    c.lineTo(r, DECK);
    c.lineTo(r, KEEL + 14);
    c.lineTo(x + 20, KEEL + 14);
    c.quadraticCurveTo(x - 2, KEEL, x - 16, DECK);
    c.fillStyle = '#e8c993';
    c.fill();
    c.strokeStyle = INK;
    c.lineWidth = 3;
    c.stroke();
    c.fillStyle = '#b5402f';
    c.fillRect(x + 5, KEEL + 1, r - x, 12);
    box(c, x + 10, BELOW - 2, px(FLOW.COLS) - x - 8, 3 * U + 3, '#5a3a22', 4, 3);
    c.fillStyle = '#6a4629';
    for (let y = BELOW + 2; y < KEEL; y += 22) c.fillRect(x + 12, y, px(FLOW.COLS) - x - 12, 18);
    c.fillStyle = '#7d5533';
    for (let q = FLOW.HULL; q <= FLOW.COLS; q += 3) c.fillRect(px(q) - 3, BELOW, 6, 3 * U);
    /* two windows to the sea: a taste of the glass room (docs/BUILD.md, 6d) */
    for (const [i, q] of [15.5, 18.5].entries()) {
      const wx = px(q),
        wy = py(6.55);
      c.save();
      c.beginPath();
      c.arc(wx, wy, 42, 0, 7);
      c.fillStyle = '#2b90a6';
      c.fill();
      c.clip();
      for (let f = 0; f < 3; f++)
        icon(
          c,
          f % 2 ? 'ribbon' : 'glassfin',
          wx + 60 - ((now * (9 + f * 4) + f * 47 + i * 30 + gone * 0.5) % 125),
          wy - 22 + f * 20,
          24,
        );
      c.fillStyle = '#ffffff1f';
      c.fillRect(wx - 26, wy - 42, 12, 84);
      c.restore();
      c.beginPath();
      c.arc(wx, wy, 42, 0, 7);
      c.strokeStyle = '#c99a4a';
      c.lineWidth = 6;
      c.stroke();
    }
    const glow = c.createRadialGradient(px(17), BELOW + 8, 4, px(17), BELOW + 8, 130);
    glow.addColorStop(0, '#ffcf6b66');
    glow.addColorStop(1, '#ffcf6b00');
    c.fillStyle = glow;
    c.fillRect(px(14), BELOW, 6 * U, 3 * U);
  }
  function raft() {
    const l = X0 - 8,
      r = px(FLOW.HULL) - 14;
    /* a frame at the back, on which everything hangs */
    for (let q = 0; q <= FLOW.HULL; q += 2) {
      c.fillStyle = '#8a5a2ecc';
      c.fillRect(Math.min(px(q), r) - 3, py(0) - 4, 6, 5 * U);
      c.fillRect(Math.min(px(q), r) - 3, BELOW, 6, 2.2 * U);
    }
    c.fillStyle = '#a8733fcc';
    for (let y = 0; y < 5; y++) c.fillRect(l, py(y) - 3, r - l, 4);
    if (ok(pictures.raft)) {
      const x = l + 448;
      c.drawImage(pictures.raft, x * 3, 60, (r - l) * 3, 250, l, 520, r - l, 83);
    }
    c.fillStyle = '#00000022';
    c.fillRect(l, BELOW, r - l, WATER - BELOW);
    for (const x of [l - 2, r - 32]) {
      box(c, x, WATER - 14, 34, 34, '#94602f', 9, 2.4);
      c.fillStyle = '#4d5a64';
      c.fillRect(x + 1, WATER - 8, 32, 4);
      c.fillRect(x + 1, WATER + 10, 32, 4);
    }
  }
  /* boards open where a chute or a chain goes through */
  function hatches() {
    for (let q = 0; q < FLOW.HULL; q++)
      if (W.at(q, 5)) {
        c.fillStyle = '#2b1a10';
        c.fillRect(px(q) + 6, DECK - 1, U - 12, 13);
        c.strokeStyle = '#d29450';
        c.lineWidth = 2;
        c.strokeRect(px(q) + 6, DECK - 1, U - 12, 13);
      }
    if (W.at(13, 5) && W.at(14, 5)) {
      c.fillStyle = '#2b1a10';
      c.beginPath();
      c.ellipse(px(14) - 2, py(5) + 24, 13, 15, 0, 0, 7);
      c.fill();
      c.strokeStyle = '#e0a83e';
      c.lineWidth = 3;
      c.stroke();
    }
  }
  function pipes() {
    for (const p of W.grid.values())
      if (p.k === 'pump' && p.to >= 0) {
        const x = px(p.c) + 18;
        box(c, x, py(p.to) + 30, 8, py(p.r) - py(p.to) - 14, '#c77b3c', 2, 1.8);
        c.fillStyle = '#f0b26b';
        c.fillRect(x + 1.5, py(p.to) + 32, 2, py(p.r) - py(p.to) - 20);
      }
  }
  function bits() {
    for (const b of W.bits) {
      const x = px(b.x),
        y = py(b.y);
      if (b.k === 'water') {
        if (b.m === 'pipe' || b.m === 'roll') continue; // inside the pipe; in the gutter it is a stream
        c.fillStyle = '#6fd0f5';
        c.beginPath();
        c.ellipse(x, y, 2.6, 3.5 + b.v * 0.7, 0, 0, 7);
        c.fill();
        c.fillStyle = '#ffffffb0';
        c.fillRect(x - 1, y - 3, 1.4, 3);
      } else {
        const z = b.m === 'rest' ? 26 : 25,
          bob = b.m === 'float' && !calm ? Math.sin(now * 3 + b.a) * 2 : 0;
        const a = calm ? 0 : b.m === 'roll' && !FLOW.POTS[b.k] ? b.x * 3.4 : Math.sin(now * 2 + b.a) * 0.12;
        icon(c, b.k, x, y + bob - (b.m === 'roll' ? 9 : b.m === 'lift' ? 6 : 0), z, a);
      }
    }
  }
  function shadow(k, q, a) {
    c.save();
    c.globalAlpha = a;
    c.translate(px(q.c), py(q.r));
    piece(c, { d: 1, wet: 1, pick: 'radish', ...q, k });
    c.restore();
  }
  function paint() {
    c.setTransform(cam.s * cam.k, 0, 0, cam.s * cam.k, -cam.x * cam.s * cam.k, -cam.y * cam.s * cam.k);
    world();
    boat();
    raft();
    hatches();
    pipes();
    /* where the thing in the hand may stand */
    if (hand && hand !== 'away') {
      c.fillStyle = '#ffffff';
      for (let r = 0; r < FLOW.ROWS; r++)
        for (let q = 0; q < FLOW.COLS; q++)
          if (FLOW.may(hand, q, r) && !W.at(q, r)) {
            c.globalAlpha = 0.13;
            c.beginPath();
            c.roundRect(px(q) + 3, py(r) + 3, U - 6, U - 6, 6);
            c.fill();
          }
      c.globalAlpha = 1;
    }
    const moving = grab?.far && grab.p && !grab.p.none ? grab.p : null;
    for (const p of W.grid.values()) {
      c.save();
      c.translate(px(p.c), py(p.r));
      if (p === moving) c.globalAlpha = 0.3;
      piece(c, p);
      c.restore();
    }
    if (ghosts)
      for (const g of FLOW.example(ghosts)) {
        const p = W.at(g.c, g.r);
        if (p?.k === g.k && (!g.d || g.d === p.d)) continue;
        c.strokeStyle = '#ffd257';
        c.lineWidth = 2;
        c.strokeRect(px(g.c) + 2, py(g.r) + 2, U - 4, U - 4);
        shadow(g.k, g, 0.5 + Math.sin(now * 4) * 0.12);
      }
    bits();
    if (moving) {
      const q = grab.last;
      c.fillStyle =
        FLOW.may(moving.k, q.c, q.r) && (!W.at(q.c, q.r) || W.at(q.c, q.r) === moving) ? '#fff6' : '#e2502f77';
      c.fillRect(px(q.c), py(q.r), U, U);
      shadow(moving.k, { ...moving, c: q.c, r: q.r }, 0.95);
    }
    /* the skin of the water, before everything under the raft */
    c.fillStyle = '#2f9db02e';
    c.fillRect(cam.x, WATER, px(FLOW.HULL) - 18 - cam.x, cam.y + cam.h - WATER);
    c.strokeStyle = '#d9f6ff';
    c.lineWidth = 2;
    c.beginPath();
    for (let x = cam.x; x < px(FLOW.HULL) - 14; x += 6) {
      const y = WATER + (calm ? 0 : Math.sin((x + gone) / 21 + now * 2) * 1.8);
      x === cam.x ? c.moveTo(x, y) : c.lineTo(x, y);
    }
    c.stroke();
    for (const d of drops) {
      c.globalAlpha = Math.min(1, d.t * 2.5);
      if (d.k === 'star') {
        c.fillStyle = ['#ffd257', '#fff6d8', '#ff9a5c'][Math.floor(d.x * 7) % 3];
        c.fillRect(px(d.x) - 3, py(d.y) - 3, 6, 6);
      } else if (d.say) {
        c.font = '700 15px Georgia,serif';
        c.textAlign = 'center';
        c.lineWidth = 4;
        c.strokeStyle = '#3a2415';
        c.strokeText(d.say, px(d.x), py(d.y));
        c.fillStyle = '#ffe28a';
        c.fillText(d.say, px(d.x), py(d.y));
      } else {
        c.fillStyle = '#c9f0ff';
        c.beginPath();
        c.arc(px(d.x), py(d.y), 1.8, 0, 7);
        c.fill();
      }
      c.globalAlpha = 1;
    }
  }
  let bell = 0;
  function hear() {
    for (const n of W.news) {
      if (n.e === 'coin') {
        drops.push({ x: n.x, y: n.y, vx: 0, vy: -1.3, t: 1, say: '+' + FLOW.GOODS[n.k] });
        tone(880, 0.12, 0.03, 'triangle');
      } else if (n.e === 'splash' || n.e === 'drink')
        for (let i = 0; i < 3 && drops.length < 160; i++)
          drops.push({
            x: n.x,
            y: n.y + (n.e === 'drink' ? 0.6 : 0),
            vx: Math.random() * 2 - 1,
            vy: -1.5 - Math.random(),
            t: 0.4,
          });
      else if (n.e === 'ring') ring(n.k % 15);
      else if (n.e === 'done') (tone(523, 0.3, 0.05), tone(659, 0.4, 0.04));
      else if (n.e === 'ripe' && now > bell) (tone(700, 0.08, 0.025, 'triangle'), (bell = now + 0.3));
    }
    W.news.length = 0;
  }
  let was = 0,
    late = 0,
    kept = 0;
  function frame(ms) {
    const dt = Math.min(0.1, (ms - was) / 1000 || 0);
    was = ms;
    now += dt;
    for (late += dt; late > 1 / 60; late -= 1 / 60) W.step(1 / 60);
    gone += dt * (W.sail ? 90 : 0);
    hear();
    for (const d of drops) ((d.t -= dt), (d.x += d.vx * dt), (d.y += d.vy * dt), d.say || (d.vy += 8 * dt));
    for (let i = drops.length; i--; ) if (drops[i].t <= 0) drops.splice(i, 1);
    if (WISH[step][2]()) next();
    if (now > noted) $('note').style.opacity = 0;
    if (now > kept) {
      kept = now + 1;
      const m = W.minute();
      $('purse').textContent = `${W.coins} coins` + (m ? `, ${m} a minute` : '');
    }
    paint();
    requestAnimationFrame(frame);
  }
  new ResizeObserver(size).observe($('sea'));
  size();
  addEventListener('pagehide', keep);
  window.claude?.hot?.snapshot(state);
  if (window.claude?.hot?.ready) window.claude.hot.ready(d => wake(d?.list ? d : null));
  else wake();
  requestAnimationFrame(frame);
  window.works = {
    W,
    cam,
    px,
    py,
    get step() {
      return step;
    },
  }; // for trying it out by script
}
