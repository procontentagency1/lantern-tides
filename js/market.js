/* The moon market: every seventh evening two carts stand on the quay before the Guild, paper lamps hang between the houses, and nobody stays at home.
   Pictures: art/kit/market.py. Where everybody stands: STANDS. Kept: DAY.state.fair = { day, done: { swap: 1 }, had: how many packets } */
'use strict';
const MARKET = (() => {
  const EVERY = 7,
    FROM = 17,
    TO = 23,
    SWAP = 1320,
    FLOWERS = 1660,
    /* each rope hangs from [x, y] to [x, y]; the name of the Guild stays free between them */
    ROPES = [
      [1150, 404, 1412, 396],
      [1612, 396, 1806, 388],
      [1806, 388, 1990, 412],
    ],
    P = TOWN_ART.harbour.parts;
  const day = () => DAY.state.n % EVERY === 0,
    on = () => day() && world.hour >= FROM && world.hour < TO,
    S = () => (DAY.state.fair?.day === DAY.state.n ? DAY.state.fair : (DAY.state.fair = { day: DAY.state.n, done: {}, had: 0 })); // prettier-ignore
  /* [x, looks to, holds] */
  const STANDS = {
    kiki: [1396, -1, ''],
    bas: [1240, 1, 'boat'],
    ivy: [1736, -1, 'flowers'],
    edda: [1440, 1, ''],
    percy: [1490, -1, ''],
    marisol: [1560, 1, ''],
    mira: [1186, 1, ''],
    tobi: [1784, 1, ''],
    otto: [1920, -1, 'bowl'],
    rosa: [1962, -1, 'bowl'],
    salma: [2006, -1, 'ladle'],
  };
  const rows = {};
  const row = id => BIRD.row(id) || CONTEST.row(id) || (on() && STANDS[id] /* Pell keeps his light, Ondo her days */ && (id !== 'salma' || !DAY.state.page) ? (rows[id] ??= { at: FROM, hold: STANDS[id][2], do: [{ x: STANDS[id][0], dir: STANDS[id][1], sec: 1e4 }] }) : null); // prettier-ignore

  /* ---------- swaps: [this many of that, for this many of this] ---------- */
  const SWAPS = [
    ['kelp', 4, 'glass', 1],
    ['clam', 2, 'feather', 1],
    ['wood', 5, 'scrap', 2],
    ['scrap', 3, 'log', 2],
    ['mushroom', 2, 's_potato', 2],
    ['glass', 2, 'mushroom', 4],
    ['radish', 2, 'nut', 1],
    ['log', 2, 'glass', 3],
  ];
  const offers = () => {
    const n = Math.floor(DAY.state.n / EVERY);
    return [0, 1, 2].map(i => SWAPS[(n * 3 + i * 3) % SWAPS.length]);
  };
  const thing = (k, n) => `<span class="need ok">${DAY.icon(k, 30)}${n}</span>`;
  function swaps() {
    DAY.panel(
      'swaps',
      () =>
        `<h2>${BIRD.here() ? 'Auntie Ondo’s cart' : 'Kiki and Bas'}</h2><p class="quote">“${BIRD.here() ? 'What is common here is rare in the south. So: what is common here?' : 'Too much of this? We have that! Bas counted twice.'}”</p>${offers()
          .map(([a, n, b, m], i) => {
            const done = S().done[a + b];
            return `<div class="deal">${thing(a, n)}<span>${DAY.ITEMS[a].n}</span><b>for</b>${thing(b, m)}<span>${DAY.ITEMS[b].n}</span>${DAY.btn('swap ' + i, done ? 'Swapped' : 'Swap', !!done || DAY.has(a) < n, true)}</div>`; // prettier-ignore
          })
          .join('')}`,
      (v, i) => {
        const [a, n, b, m] = offers()[+i];
        if (v !== 'swap' || S().done[a + b] || DAY.has(a) < n) return;
        DAY.take(a, n);
        if (DAY.crammed(b, m)) return void DAY.give(a, n);
        DAY.give(b, m);
        S().done[a + b] = 1;
        SOUND.play('coin');
        BAG.drawBelt();
      },
    );
  }
  const HALF = ['s_radish', 's_lettuce', 's_potato', 's_pea', 's_tulip', 's_moonbean', 's_cauliflower'],
    MOST = 8,
    half = k => Math.round(DAY.ITEMS[k].buy / 2);
  function flowers() {
    DAY.panel(
      'flowers',
      () =>
        `<h2>Ivy’s flower cart</h2><p class="quote">“Half price. They sleep better in the ground than in a drawer.”</p>${HALF.map(
          k =>
            `<div class="deal">${thing(k, DAY.has(k))}<span>${DAY.ITEMS[k].n}</span>${DAY.btn('half ' + k, `Buy · ${half(k)}`, DAY.state.coins < half(k) || S().had >= MOST, true)}</div>`,
        ).join(
          '',
        )}<p class="quote">${S().had >= MOST ? 'That was the last packet for tonight.' : `${MOST - S().had} packets left tonight.`}</p>`,
      (v, k) => {
        if (v !== 'half' || DAY.state.coins < half(k) || S().had >= MOST || DAY.crammed(k)) return;
        DAY.state.coins -= half(k);
        DAY.give(k, 1);
        S().had++;
        SOUND.play('coin');
        updateHud();
      },
    );
  }
  const spots = () => [
    { x: SWAP, s: 'Swap something', f: swaps },
    { x: FLOWERS, s: 'Seeds at half price', f: flowers },
  ];
  const open = () => (on() ? spots() : BIRD.here() ? spots().slice(0, 1) : []);
  function option(x) {
    const o = open().find(o => Math.abs(o.x - x) < 44);
    if (!o) return CONTEST.option(x);
    return o ? { s: o.s, f: o.f, far: Math.abs(o.x - x) * 0.4 } : null;
  }
  const target = (x, y) =>
    (y > 455 && y < DECK + 8 ? open().find(o => Math.abs(o.x - x) < 62)?.x : undefined) ?? CONTEST.target(x, y);

  /* ---------- how it looks ---------- */
  /* on market nights; every evening once the harbor's page is full (js/beacon.js) */
  const hung = () => on() || (BEACON.whole('harbor') && world.hour >= FROM);
  const lamps = () => {
    const L = [];
    if (hung())
      for (const [i, [a, b, d, e]] of ROPES.entries())
        for (let k = 0; k < 5; k++) {
          const t = (k + 0.5) / 5;
          L.push([a + (d - a) * t, b + (e - b) * t + 108 * t * (1 - t), (i * 5 + k) % 3]);
        }
    return L;
  };
  const pic = (c, n, x, y) => {
    const [x0, y0, x1, y1] = P[n];
    c.drawImage(images['town_' + n], x + x0, y + y0, x1 - x0, y1 - y0);
  };
  function draw(c, L, R, T) {
    if (L > 2100 || R < 1100) return;
    if (BIRD.here()) pic(c, 'm_swap', BIRD.CART, 583);
    if (CONTEST.here()) pic(c, 'm_contest', CONTEST.TABLE, 583);
    if (!hung()) return;
    c.strokeStyle = '#4a3428';
    c.lineWidth = 1.5;
    c.beginPath();
    for (const [a, b, d, e] of ROPES) {
      c.moveTo(a, b);
      c.quadraticCurveTo((a + d) / 2, (b + e) / 2 + 54, d, e);
    }
    c.stroke();
    for (const [x, y, k] of lamps()) pic(c, ['m_lamp', 'm_lamp2', 'm_lamp3'][k], x + (calm ? 0 : Math.sin(T * 1.1 + x) * 1.2), y - 1); // prettier-ignore
    if (!on()) return;
    pic(c, 'm_swap', SWAP, 583);
    pic(c, 'm_flowers', FLOWERS, 583);
  }

  /* ---------- the light from the sea: three long beams, out of the dark on the right ---------- */
  let beam = -1;
  const flash = () => (beam = 0);
  function update(dt) {
    if (beam >= 0 && (beam += dt) > 9) beam = -1;
  }
  const shine = () => (beam < 0 ? 0 : Math.max(0, Math.sin((beam / 3) * 2 * Math.PI)) ** 1.5);
  return {
    STANDS,
    SWAPS,
    EVERY,
    day,
    on,
    row,
    offers,
    option,
    target,
    draw,
    lamps,
    flash,
    update,
    shine,
    SWAP,
    FLOWERS,
  };
})();
