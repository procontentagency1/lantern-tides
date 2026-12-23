/* SURPRISE: small things nobody planned. At most one in the morning and one later, never more than two quiet days in a row, and every one answers a touch.
   Missing one costs nothing. What comes is settled at dawn: DAY.state.sur = { day, am, pm: names or '', met: { name: last day }, quiet: days without } */
'use strict';
const SURPRISE = (() => {
  const S = () => (DAY.state.sur ??= { day: 0, am: '', pm: '', met: {}, quiet: 0 }),
    AGAIN = 5, // days until the same one may come back
    AM = 0.4,
    PM = 0.42;
  const met = k => {
    S().met[k] = DAY.state.n;
    S()[k in MORNING ? 'am' : 'pm'] = '';
    saveGame();
    updateHud();
  };
  const cabin = () => Math.min(bowX() - 60, helmX() - 70); // free deck, before the helm
  const kitchen = () => ship.rooms.find(r => r.t === 'kitchen');
  /* can: is it possible today; x: where on deck; look: its picture; s: what the sign says; f: what happens */
  const MORNING = {
    mushrooms: {
      can: () => true,
      x: cabin,
      look: 'mushroom',
      s: 'Mushrooms, on the deck',
      f(x) {
        if (DAY.crammed('mushroom', 2)) return;
        FEEL.hit('pick', x, DECK - 6, { loc: 1 });
        DAY.gain('mushroom', 2, x, DECK - 30, 1);
        toast('They came up between two boards overnight. The boat is a garden, too.', 4);
        met('mushrooms');
      },
    },
    gull: {
      can: () => true,
      x: cabin,
      bird: true,
      s: 'The gull has left something',
      f(x) {
        const k = ['clam', 'glass', 'feather', 'nut'][DAY.state.n % 4];
        if (DAY.crammed(k)) return;
        DAY.gain(k, 1, x, DECK - 30, 1);
        SOUND.play('puff', { pitch: 1.5 });
        toast(`${DAY.ITEMS[k].n}. She looks at you as if you owed her a receipt.`, 4);
        met('gull');
      },
    },
    pot: {
      can: () => DAY.state.kitchen === 3 && DAY.state.pip.st === 3 && !DAY.state.pip.home && !!kitchen(),
      room: kitchen,
      s: 'The soup pot is snoring',
      f() {
        SOUND.play('pot');
        DAY.state.energy = Math.min(DAY.ENERGY, DAY.state.energy + 5);
        toast('Pip, asleep in the soup pot, with the lid for a blanket. You laugh so hard it gives you 5 energy.', 5);
        met('pot');
      },
    },
  };
  const LATER = {
    /* it drifts by, wherever he is on the water */
    bottle: { can: () => true, from: 9 },
    rainbow: { can: () => true, from: 14 },
    dolphins: { can: () => true, from: 8 },
  };
  /* settled at dawn, the same whenever one asks */
  function plan() {
    const s = S(),
      n = DAY.state.n;
    if (s.day === n || n < 2) return;
    s.day = n;
    let q = n * 69621 + 5;
    const r = () => (q = (q * 16807) % 2147483647) / 2147483647;
    r();
    const choose = K => {
      const L = Object.keys(K).filter(k => K[k].can() && n - (s.met[k] ?? -99) >= AGAIN),
        fresh = L.filter(k => !s.met[k]);
      const P = fresh.length ? fresh : L;
      return P[Math.floor(r() * P.length)] || '';
    };
    const due = s.quiet >= 2;
    s.am = r() < AM || due ? choose(MORNING) : '';
    s.pm = r() < PM && !(due && s.am) ? choose(LATER) : '';
    s.quiet = s.am || s.pm ? 0 : s.quiet + 1;
    s.race = 0;
  }

  /* ---------- on deck ---------- */
  const morning = () => (world.hour < 14 && MORNING[S().am]) || null;
  /* what lies here, if anything: { x, y, s, f } in the coordinates of the boat */
  function here() {
    const o = morning();
    if (!o) return null;
    const r = o.room?.();
    if (o.room ? !r || player.room !== r : player.room) return null;
    const x = r ? roomX(r) + (ROOMS[r.t].w * CELL) / 2 : o.x();
    return { o, x, y: r ? roomY(r) : DECK, s: o.s, act: 'look', f: () => o.f(x) };
  }
  function option() {
    const h = player.on === 'ship' && here();
    return h && Math.abs(player.x - h.x) < 30 && Math.abs(player.y - h.y) < 6 ? { s: h.s, act: h.act, f: h.f, x: player.x, y: player.y } : null; // prettier-ignore
  }
  function tap(x, y) {
    const h = player.on === 'ship' && here();
    if (!h || h.o.room || Math.abs(x - h.x) > 26 || y < h.y - 46 || y > h.y + 8) return false;
    travel({ room: null, s: 0, y: DECK, x: h.x + (player.x < h.x ? -20 : 20), f: () => {
      player.dir = Math.sign(h.x - player.x) || 1;
      perform(h);
    } }); // prettier-ignore
    return true;
  }
  const box = () => {
    const h = here();
    return h && !h.o.room && player.on === 'ship' ? [h.x - 30, DECK - 56, h.x + 30, DECK + 4] : null;
  };
  function draw(c) {
    const h = here();
    if (!h) return;
    if (h.o.bird) {
      DAY.pic(c, 'clam', h.x + 13, DECK - 9, 20);
      WILD.pic(c, 'gull_sit', h.x - 9, DECK - 13, 0.42, 1);
    } else for (const [d, z] of [[-9, 26], [8, 32]]) DAY.pic(c, h.o.look, h.x + d, DECK - z * 0.42, z); // prettier-ignore
    DAY.glint(c, h.x + 16, DECK - 34, time);
  }

  /* ---------- later in the day ---------- */
  /* a rainbow after a short shower far out: it stands an hour and a half of the clock. fade 0 to 1 */
  let bow = 0,
    dropped = 0;
  const FROM = 14,
    TO = 15.8;
  const shown = () => S().pm === 'rainbow' && world.hour > FROM && world.hour < TO && !player.room;
  const bowAt = () => [camera.x * 0.96 + Math.min(560, viewW * 0.34), 470, Math.min(330, viewH * 0.62)]; // it stays with the sky, as the sun does
  function drawBow(c) {
    if (bow <= 0) return;
    const [x, y, R] = bowAt(),
      G = ['#e8665c', '#f0a04c', '#f5dc6a', '#7fc77a', '#5aa9d8', '#8a7cc8'];
    c.save();
    c.lineWidth = R * 0.034;
    for (const [i, g] of G.entries()) {
      c.strokeStyle = g;
      c.globalAlpha = 0.46 * bow;
      c.beginPath();
      c.arc(x, y, R * (1 - i * 0.031), Math.PI, 2 * Math.PI);
      c.stroke();
    }
    c.restore();
  }
  function touchBow(wx, y) {
    const [x, y0, R] = bowAt(),
      d = Math.hypot(wx - x, y - y0);
    if (bow < 0.5 || y > y0 || Math.abs(d - R * 0.92) > R * 0.14) return false;
    [1, 1.12, 1.25, 1.33, 1.5, 1.68].forEach((p, i) => setTimeout(() => SOUND.play('soft', { pitch: p }), i * 110));
    DAY.state.energy = Math.min(DAY.ENERGY, DAY.state.energy + 5);
    toast('It rained for a minute, far out. You stand a little straighter: 5 energy.', 4.5);
    met('rainbow');
    return true;
  }
  /* a note in a bottle: [words, coins] */
  const LETTERS = [
    ['“To whoever finds this: I am well, and the soup was too hot. Yours, a stranger with a burnt tongue.”', 15],
    ['“If you can read this, wave towards Fernwick at four o’clock. I will not see it, but I shall be glad.”', 20],
    ['“I threw this in to see how far it goes. Please put it back when you are done. P.S. Keep the coins.”', 25],
    ['“My brother says bottles always sink. Tell him, if you meet him. He has a blue hat.”', 15],
  ];
  function open() {
    const [s, c] = LETTERS[(S().read = (S().read || 0) + 1) % LETTERS.length];
    DAY.state.coins += c;
    met('bottle');
    DAY.open(`<h2>${DAY.icon('bottle')} A letter in a bottle</h2><p>${s}</p><p class="need ok">${DAY.icon('coin', 24)} +${c}</p>`, null, 'How kind'); // prettier-ignore
  }
  function update(dt) {
    plan();
    const s = S(),
      k = s.pm,
      h = world.hour;
    bow = Math.max(0, Math.min(1, bow + (shown() ? dt : -dt) / 3));
    if (!k || h < LATER[k].from || h > 21 || player.on !== 'ship' || arranging) return;
    if (k === 'bottle' && dropped !== DAY.state.n && !player.room) {
      dropped = DAY.state.n;
      DAY.adrift('bottle', player.x + ship.x - 330);
    }
    if (k === 'dolphins' && Math.abs(ship.v) > 130 && TIDE.openness() > 0.4) {
      if (!WILD.L.some(o => o.k === 'dolphins')) {
        WILD.call('dolphins');
        if (!s.race) toast('Dolphins at the bow. They want to know how fast she is.', 4);
        s.race ||= 0.01;
      }
      if (Math.abs(ship.v) > 215 && (s.race += dt) > 7) {
        if (!DAY.crammed('glass')) DAY.gain('glass', 1, player.x, DECK - 90, 1);
        toast('A draw, they decide, and one of them throws you something green.', 4.5);
        met('dolphins');
      }
    }
  }
  return {
    bowTop: () => (bow > 0.6 ? [bowAt()[0], bowAt()[1] - bowAt()[2] * 0.6] : null),
    MORNING,
    LATER,
    LETTERS,
    plan,
    update,
    open,
    option,
    touchBow,
    tap,
    box,
    draw,
    drawBow,
    met,
    get bow() {
      return bow;
    },
    again: () => (dropped = 0),
  };
})();
