/* Reasons to jump (2a+b): what drifts by on the wind, awnings that throw him higher, wind bells and boughs that answer his head, and small folk who jump along.
   Missing one costs nothing, and nothing the story needs is ever only up there. A touch does the same as a jump by hand.
   Kept in DAY.state.leap = { day, by: how many drifted by today, got: names touched today, met: { name: 1 } } */
'use strict';
const LEAP = (() => {
  const S = () => {
    const s = (DAY.state.leap ??= { day: 0, by: 0, got: [], met: {} });
    if (s.day !== DAY.state.n) Object.assign(s, { day: DAY.state.n, by: 0, got: [] });
    return s;
  };
  const A_DAY = 5, // so many drift by in a day
    REACH = [44, 66], // from the middle of his body, across and up: kind to fingers
    HALF = 60,
    HEAD = 108,
    TOSS = -575; // how an awning throws him: a second jump on top of it is still his
  const outside = () =>
    !player.room && !INDOORS.now() && player.st === 'walk' && !arranging && !decorZone && !PARK.aloft();
  const first = (k, s, sec = 4) => {
    if (S().met[k]) return;
    S().met[k] = 1;
    toast(s, sec);
  };

  /* ---------- what the wind brings ---------- */
  let gift = null, // { k, x, y, v, t, f }
    next = 14;
  const kind = () => {
    const got = S().got;
    if (!got.includes('s_mystery') && Math.random() < 0.55) return 's_mystery';
    return Math.random() < 0.5 ? 'goldleaf' : 'feather';
  };
  function blow(k = kind(), side = Math.random() < 0.5 ? 1 : -1) {
    gift = { k, x: camera.x - side * (viewW / 2 + 30), y: DECK - 135 - Math.random() * 90, v: side * (46 + Math.random() * 16), t: 0 }; // prettier-ignore
    S().by++;
    first('wind', 'Something comes along on the wind. Jump for it, or touch it.', 5);
    return gift;
  }
  function wind(dt) {
    S(); // a new day begins here, wherever he is
    if (!gift) {
      if (DAY.state.n < 2 || !outside() || Math.abs(ship.v) > 20 || S().by >= A_DAY) return;
      if ((next -= dt) <= 0) {
        blow();
        next = 45 + Math.random() * 40;
      }
      return;
    }
    const g = gift;
    g.t += dt;
    g.x += (g.v + Math.sin(g.t * 1.3) * 14) * dt;
    if (!calm) g.y += Math.sin(g.t * 1.9) * 16 * dt;
    if ((g.x - camera.x) * Math.sign(g.v) > viewW / 2 + 60 || g.t > 60) gift = null;
    else if (
      !player.ground &&
      outside() &&
      Math.abs(player.x - g.x) < REACH[0] &&
      Math.abs(player.y - HALF - g.y) < REACH[1]
    ) {
      if (DAY.crammed(g.k)) return void (gift = null);
      gift = null;
      S().got.push(g.k);
      FEEL.hit('pick', g.x, g.y, { loc: 0 });
      DAY.gain(g.k, 1, g.x, g.y, 0);
      if (g.k === 's_mystery') first('seed', 'A seed that nobody knows. Plant it, and it will tell you.', 5);
      saveGame();
    }
  }

  /* ---------- awnings ---------- */
  const AWNINGS = [
    { id: 'marisol', x0: 44, x1: 286, y: 474, c: ['#d9604c', '#f8ead2'] },
    { id: 'salma', x0: 1764, x1: 1918, y: 452, c: ['#3f8f84', '#f8ead2'], can: () => DAY.state.page },
  ];
  const awning = (x, slack = 0) => AWNINGS.find(a => x > a.x0 - slack && x < a.x1 + slack && (!a.can || a.can()));
  let row = 0, // how often he has bounced without touching the ground
    tired = 0; // bounces he did not ask for: each is lower, and after three he comes through
  function bounce(oy) {
    if (player.on !== 'land' || !outside() || player.vy <= 0) return;
    const a = awning(player.x);
    if (!a || oy > a.y || player.y < a.y) return;
    tired = row && !(held.jump || (stick.jump && !aim)) ? tired + 1 : 0;
    if (tired > 2) return;
    player.y = a.y;
    player.vy = TOSS * 0.72 ** tired;
    aim = null;
    player.jumps = 1;
    row++;
    HERO.dip();
    SOUND.play('tarp', { vol: 0.5, pitch: 1.3 });
    SOUND.play('jump', { pitch: Math.min(1.7, 0.95 + row * 0.12) });
    for (let i = 0; i < 9; i++) addParticle({ x: player.x + (Math.random() - 0.5) * 40, y: a.y + 3, vx: (Math.random() - 0.5) * 90, vy: -20 - Math.random() * 60, g: 160, r: 2, life: 0.6, c: a.c[i % 2] }); // prettier-ignore
    if (row === 1) first('awning', 'The awning throws you higher than you can jump.');
    if (row === 4) said(a);
  }
  const said = a => {
    if (S().got.includes(a.id)) return;
    S().got.push(a.id);
    speech = { x: (a.x0 + a.x1) / 2, y: a.y - 90, t: 4, s: a.id === 'salma' ? 'If you fall into my soup, you eat it.' : PEOPLE.home('marisol', 'marisol') ? 'Three generations have tested that awning!' : 'The awning creaks. It sounds pleased.' }; // prettier-ignore
  };

  /* ---------- wind bells in the plane tree: all three soon after one another call the wind ---------- */
  const BELLS = [
      [700, 414],
      [768, 384],
      [838, 408],
    ].map(([x, y], i) => ({ i, x, y, a: 0, v: 0, rung: 0 })),
    PITCH = [1, 1.25, 1.5],
    SOON = 7;
  const ring = b => {
    if (b.rung > SOON - 0.5) return;
    b.rung = SOON;
    b.v = (Math.sign(player.vx) || 1) * 7;
    SOUND.play('chime', { pitch: PITCH[b.i] });
    if (!BELLS.every(b => b.rung > 0)) return;
    for (const b of BELLS) b.rung = 0.01;
    SOUND.play('goal', { vol: 0.6 });
    first('bells', 'All three together. Somewhere, the wind has heard it.', 5);
    if (!gift && !S().got.includes('bells')) {
      S().got.push('bells');
      blow(S().got.includes('s_mystery') ? undefined : 's_mystery');
      saveGame();
    }
  };
  const bells = dt => {
    for (const b of BELLS) {
      b.rung = Math.max(0, b.rung - dt);
      b.v += (-26 * b.a - 1.5 * b.v) * dt;
      b.a += b.v * dt;
      if (!calm && Math.abs(b.a) < 0.02 && Math.random() < dt * 0.15) b.v += 0.5;
    }
  };
  /* ---------- boughs ---------- */
  const BOUGH = { x: 1200, half: 62, y0: 420, y1: 520 };
  let shook = 0;
  function bough() {
    if (shook > 0) return;
    shook = 0.9;
    SOUND.play('leaf');
    for (let i = 0; i < (calm ? 6 : 18); i++) addParticle({ x: BOUGH.x + (Math.random() - 0.5) * 130, y: 440 + Math.random() * 70, vx: (Math.random() - 0.5) * 40, vy: 8 + Math.random() * 20, g: 16, r: 2.4, life: 1.8 + Math.random(), c: ['#f6b9c6', '#e893a8', '#fde3e6'][i % 3] }); // prettier-ignore
    if (S().got.includes('bough') || DAY.crammed('nut')) return;
    S().got.push('bough');
    DAY.gain('nut', 1, player.x, 500, 0);
    first('bough', 'A nut, in a cherry tree. Some squirrel will be looking for this.');
    saveGame();
  }
  function heads() {
    if (player.ground || player.on !== 'land' || !outside()) return;
    const top = player.y - HEAD;
    for (const b of BELLS) if (Math.abs(b.x - player.x) < 22 && b.y > top - 12 && b.y < player.y - 40) ring(b);
    if (top < BOUGH.y1 - 24 && Math.abs(player.x - BOUGH.x) < BOUGH.half) bough();
    if (top < DECK - 160) ISLE.bump(player.x);
  }

  /* ---------- who jumps along ---------- */
  let was = true;
  function along() {
    const up = !player.ground && player.vy < -250;
    if (was && up && !player.room) {
      for (const f of [CAT, PIP, BIRD])
        if (f.me.on === player.on && !f.me.room && !f.me.pace && f.friend() && Math.abs(f.me.x - player.x) < 130)
          f.me.hop = 1;
      if (player.on === 'land') PEOPLE.copy(player.x);
    }
    was = player.ground;
    if (player.ground) row = tired = 0;
  }
  function update(dt) {
    shook = Math.max(0, shook - dt);
    wind(dt);
    if (TOWN.near()) bells(dt);
    heads();
    along();
  }

  /* ---------- a touch: he jumps by himself ---------- */
  let aim = null;
  const go = (x, y, thing) => {
    if (!player.ground) return;
    player.dir = Math.sign(x - player.x) || player.dir;
    aim = { x, two: player.y - HALF - y > 118, thing, st: 0, t: 0 };
  };
  /* between his steps and his jump, in js/update.js */
  function steer(dt) {
    if (!aim) return;
    if (
      held.left ||
      held.right ||
      held.up ||
      held.down ||
      held.jump ||
      hold ||
      trip ||
      player.st !== 'walk' ||
      (aim.t += dt) > 4
    )
      return void (aim = null);
    const d = (aim.thing ? (gift === aim.thing ? gift.x : player.x) : aim.x) - player.x;
    stick.x = Math.abs(d) < 7 ? 0 : Math.sign(d) * clamp(Math.abs(d) / 24, 0.3, 1);
    stick.run = Math.abs(d) > 60;
    if (!aim.st && Math.abs(d) > 70) return; // too far for one leap: he runs up to it first
    stick.jump = true;
    if (!aim.st) {
      aim.t = 0;
      pressed.jump = true;
      aim.st = 1;
    } else if (aim.st === 1 && aim.two && !player.ground && player.jumps === 1 && player.vy > -90) {
      pressed.jump = true;
      aim.st = 2;
    } else if (player.ground && aim.t > 0.3) {
      aim = null;
      stick.x = 0;
    }
  }
  const walkAndLeap = (x, y) => (travel({ land: x, f: () => go(x, y) }), true);
  function tapWind(wx, y, finger) {
    if (!gift || !outside() || Math.hypot(wx - gift.x, y - gift.y) > 20 + finger) return false;
    stopTrip();
    go(gift.x, gift.y, gift);
    return true;
  }
  /* what hangs there: ashore only, and after the people */
  function tap(wx, y, finger) {
    if (!outside()) return false;
    const b = BELLS.find(b => Math.abs(b.x - wx) < 12 + finger && y > b.y - 22 - finger && y < b.y + 14 + finger);
    if (b) return walkAndLeap(b.x, b.y);
    if (Math.abs(wx - BOUGH.x) < BOUGH.half && y > BOUGH.y0 && y < BOUGH.y1 - 26) return walkAndLeap(wx, 470);
    const a = awning(wx);
    if (a && y > a.y - 24 && y < a.y + 20) return walkAndLeap(clamp(wx, a.x0 + 24, a.x1 - 24), a.y - 100);
    return false;
  }

  /* ---------- how it looks ---------- */
  function draw(c) {
    const g = gift,
      z = g.k === 's_mystery' ? 30 : 26;
    c.save();
    c.translate(g.x, g.y);
    c.rotate(Math.sin(g.t * 1.6) * 0.45);
    c.drawImage(images.items, DAY.ICONS.indexOf(g.k) * 96, 0, 96, 96, -z / 2, -z / 2, z, z);
    c.restore();
  }
  const drawBells = c => {
    for (const b of BELLS) {
      c.save();
      c.translate(b.x, b.y - 20);
      c.rotate(b.a * 0.35);
      c.drawImage(images.windbell, b.i * 78, 0, 78, 132, -13, 0, 26, 44);
      c.restore();
    }
  };
  return {
    update,
    bounce,
    steer,
    tap,
    tapWind,
    blow,
    draw,
    drawBells,
    BELLS,
    BOUGH,
    AWNINGS,
    get gift() {
      return gift;
    },
    get row() {
      return row;
    },
    moving: () => BELLS.some(b => Math.abs(b.a) > 0.01 || Math.abs(b.v) > 0.05),
  };
})();
