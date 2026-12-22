/* A town: its houses from back to front, and what can be touched on the square (its people: js/people.js). The pictures and where they stand come from
   art/kit/town.py by way of js/town-art.js. Nothing here is only decoration: every door, the pump, the bench, the board, and the birds answer. */
'use strict';

const TOWN = (() => {
  const A = TOWN_ART.harbour,
    GROUND = 579, // where the houses stand; people walk in front of them
    FINGER = 34;
  const near = () => camera.x > A.ends[0] - 1200 && camera.x < A.ends[1] + 1200;
  /* the left and the right end of a port in the world */
  const ends = q => (q.img === 'harbour' ? A.ends : [q.x, q.x + images[q.img].width]);
  function drawPort(c, q, L, R) {
    if (q.img !== 'harbour') return c.drawImage(images[q.img], q.x, q.y);
    for (const [n, x, y, w, h, times = 1] of A.order)
      for (let i = 0; i < times; i++) {
        const a = x + i * w;
        if (a < R && a + w > L) c.drawImage(images[n], a, y, w + (times > 1 ? 0.6 : 0), h); // a hair wider, so no seam shows
      }
  }

  /* ---------- what answers ---------- */
  const say = (s, x) => (speech = { x, y: 452, s, t: 4 }),
    knock = (x, s, name = 'Knock') => ({ x, s: name, f: () => (SOUND.play('wood', { vol: 0.7 }), say(s, x)) }),
    look = (x, name, s) => ({ x, s: name, f: () => say(s, x) });
  let swing = 0, // the handle of the pump
    guest = 0; // someone at Mira's window
  function pump() {
    const S = DAY.state;
    swing = 1.5;
    SOUND.play('pour');
    if (S.pump === S.n) return say('Cold and clear. One good drink a day is enough.', PUMP);
    S.pump = S.n;
    S.energy = Math.min(DAY.ENERGY, S.energy + 5);
    toast('Cold and clear. 5 energy.');
    updateHud();
    saveGame();
  }
  const PUMP = 740,
    BENCH = 850,
    MIRA = 968;
  /* where one stands, what the sign says, what happens. act: the movement of the hero; from: he faces right (1) or left (-1) */
  const SPOTS = [
    knock(-555, 'Nobody home. It smells of tar and salt.'),
    knock(-299, 'A piano stops, listens, and goes on.'),
    look(-135, 'Look over the gate', 'Lemon trees, and a path that climbs the hill.'),
    { x: 234, s: 'Go in to Marisol', f: () => DAY.people.marisol() },
    look(352, 'Look up the steps', 'Ninety-one steps to the upper town. They are being mended.'),
    look(470, 'Read the note', '“Back when the mail boat is. The post office.”'),
    { x: 648, s: 'Read the notice board', f: () => (SOUND.play('page'), say('“Lost: one mitten, the left one.” Nothing else today.', 652)) }, // prettier-ignore
    { x: 703, s: 'Drink from the pump', act: 'pluck', from: 1, aim: { x: 725, y: DECK - 36 }, f: pump },
    { x: BENCH, s: 'Sit under the plane tree', f: () => sit() },
    { x: MIRA + 46, s: 'Knock', f: () => ((guest = 2.6), SOUND.play('wood', { vol: 0.7 }), say('“In a moment!” Somebody small looks out instead.', MIRA + 70)) }, // prettier-ignore
    look(1505, 'Read the brass plate', '“Beacon Guild. Friends of the light, come in.” The door is shut today.'),
    look(1686, 'Look into the tea house', 'The kettle hums. Tea takes its time here.'),
    knock(2045, 'Boots by the door, still wet. Somebody is asleep.'),
  ];
  function sit() {
    stopTrip();
    Object.assign(player, { x: BENCH, dir: 1, vx: 0 });
    HERO.s.seat = 21;
    seatTarget = 0;
    sitTime = 0;
    HERO.act('sit');
    SOUND.play('chair');
  }
  /* what E would do on this spot */
  function option(x) {
    const o = SPOTS.filter(o => Math.abs(o.x - x) < 22).sort((a, b) => Math.abs(a.x - x) - Math.abs(b.x - x))[0];
    return (
      o && { s: o.s, act: o.act, aim: o.aim, f: o.f, pre: o.from ? () => ((player.dir = o.from), true) : undefined }
    );
  }
  /* doors and things under a finger: the spot to walk to */
  const TOUCH = [
    [-606, -500, 460, -555],
    [-324, -272, 468, -299],
    [-170, -108, 490, -135],
    [210, 260, 470, 234],
    [306, 400, 430, 352],
    [444, 520, 470, 470],
    [604, 702, 452, 648],
    [708, 780, 484, 703],
    [806, 896, 528, BENCH],
    [MIRA + 18, MIRA + 156, 470, MIRA + 46],
    [1612, 1760, 440, 1686],
    [2018, 2072, 470, 2045],
  ];
  const target = (x, y) => TOUCH.find(([a, b, top]) => x > a && x < b && y > top && y < DECK + 6)?.[3];

  /* ---------- pigeons ---------- */
  const BIRDS = [600, 668, 792, 902, 930].map((home, i) => ({ home, x: home, y: 0, dir: i % 2 ? 1 : -1, st: 'walk', t: i * 0.7, wait: 0 })), // prettier-ignore
    SIZE = 0.36;
  function scare(b, from) {
    if (b.st === 'up') return false;
    Object.assign(b, { st: 'up', t: 0, dir: Math.sign(b.x - from) || 1, v: 90 + Math.random() * 60 });
    return true;
  }
  function birds(dt) {
    const x = player.on === 'land' ? player.x : 1e9,
      fast = Math.abs(player.vx) > 10;
    for (const b of BIRDS) {
      b.t += dt;
      if (b.st === 'away') {
        if (b.t > b.wait && Math.abs(b.home - x) > 110)
          Object.assign(b, { st: 'down', t: 0, x: b.home - b.dir * 190, y: -230 });
      } else if (b.st === 'up') {
        b.x += b.dir * b.v * dt;
        b.y -= (150 + 40 * b.t) * dt;
        if (b.y < -330) Object.assign(b, { st: 'away', t: 0, wait: 9 + Math.random() * 9 });
      } else if (b.st === 'down') {
        const k = Math.min(1, b.t / 1.7);
        b.x = b.home - b.dir * 190 * (1 - k);
        b.y = -230 * (1 - k) ** 1.6;
        if (k === 1) Object.assign(b, { st: 'walk', t: 0, y: 0 });
      } else {
        if (Math.abs(b.x - x) < (fast ? 58 : 20) && scare(b, x)) {
          SOUND.play('puff', { vol: 0.5, pitch: 1.5 });
          for (const o of BIRDS) if (o !== b && Math.abs(o.x - b.x) < 90) scare(o, x);
          continue;
        }
        if (b.st === 'walk') {
          b.x += b.dir * 9 * dt;
          if (Math.abs(b.x - b.home) > 34) b.dir = Math.sign(b.home - b.x);
        }
        if (b.t > 1.4) {
          b.t = Math.random() * 0.8;
          b.st = Math.random() < 0.55 ? 'peck' : Math.random() < 0.5 ? 'stand' : 'walk';
          if (Math.random() < 0.3) b.dir *= -1;
        }
      }
    }
  }
  function drawBird(c, b, t) {
    if (b.st === 'away') return;
    const flying = b.st === 'up' || b.st === 'down',
      n = flying ? (Math.sin(t * 26 + b.home) > 0 ? 'pigeon_up' : 'pigeon_down') : b.st === 'peck' && Math.sin(b.t * 11) > 0 ? 'pigeon_peck' : 'pigeon', // prettier-ignore
      hop = b.st === 'walk' && !calm ? Math.abs(Math.sin(b.t * 9)) * 0.8 : 0;
    WILD.pic(c, n, b.x, DECK - 33 * SIZE + b.y - hop, SIZE, b.dir);
  }
  const aloft = () => BIRDS.filter(b => b.st === 'up' || b.st === 'down');

  /* ---------- the moving parts ---------- */
  function drawPump(c, t) {
    const [x0, y0, x1, y1] = A.arm,
      a = swing > 0 ? Math.sin((1.5 - swing) * 8.4) * 0.34 * Math.min(1, swing * 2) : 0;
    c.save();
    c.translate(744, GROUND - 64);
    c.rotate(a);
    c.drawImage(images.town_pumparm, x0 - 744, y0 - GROUND + 64, x1 - x0, y1 - y0);
    c.restore();
    if (swing > 0) {
      c.fillStyle = 'rgba(190,235,250,.9)';
      const w = 2.6 + Math.sin(t * 30) * 0.5;
      c.fillRect(PUMP - 17 - w / 2, GROUND - 46, w, 23);
      c.fillStyle = 'rgba(255,255,255,.8)';
      c.fillRect(PUMP - 17.6, GROUND - 46, 0.9, 23);
    } else if (DAY.state.pump !== DAY.state.n && DAY.state.energy < DAY.ENERGY - 4)
      DAY.glint(c, PUMP + 14, GROUND - 80, t);
  }
  /* two ears and two eyes over the flowers */
  function drawGuest(c) {
    if (guest <= 0) return;
    const x = MIRA + 124,
      y = GROUND - 52 + 17 * (1 - smooth(Math.min(1, (2.6 - guest) * 3.4, guest * 3.4)));
    c.save();
    c.beginPath();
    c.rect(MIRA + 99, GROUND - 87, 54, 34);
    c.clip();
    c.fillStyle = '#d98b4a';
    c.beginPath();
    c.ellipse(x, y, 10, 8.4, 0, 0, 7);
    c.moveTo(x - 9.4, y - 2);
    c.lineTo(x - 8.4, y - 14);
    c.lineTo(x - 1.6, y - 7.4);
    c.moveTo(x + 9.4, y - 2);
    c.lineTo(x + 8.4, y - 14);
    c.lineTo(x + 1.6, y - 7.4);
    c.fill();
    c.fillStyle = '#fff3d6';
    c.beginPath();
    c.ellipse(x, y + 4, 5, 3.4, 0, 0, 7);
    c.fill();
    const shut = guest % 1.3 < 0.12;
    for (const s of [-4, 4]) {
      c.fillStyle = shut ? '#7a4526' : '#cfe08a';
      c.beginPath();
      c.ellipse(x + s, y - 1, 2.1, shut ? 0.5 : 2.3, 0, 0, 7);
      c.fill();
      c.fillStyle = '#20161c';
      if (!shut) c.fillRect(x + s - 0.6, y - 3, 1.2, 4);
    }
    c.fillStyle = '#c4605a';
    c.fillRect(x - 0.9, y + 2.2, 1.8, 1.2);
    c.restore();
  }
  function draw(c, L, R, t) {
    if (L < A.ends[1] && R > A.ends[0]) {
      drawGuest(c);
      drawPump(c, t);
    }
    for (const b of BIRDS) if (b.x > L - 40 && b.x < R + 40 && b.y > -60) drawBird(c, b, t);
  }
  function update(dt) {
    if (!near()) return;
    swing = Math.max(0, swing - dt);
    guest = Math.max(0, guest - dt);
    birds(dt);
  }
  /* a finger on a bird sends the whole flock up */
  function tap(x, y, slack = 0) {
    const b = BIRDS.find(b => b.st !== 'away' && Math.abs(b.x - x) < 12 + slack * 0.6 && Math.abs(DECK - 10 + b.y - y) < 14 + slack * 0.6); // prettier-ignore
    if (!b || !scare(b, x)) return false;
    SOUND.play('puff', { vol: 0.5, pitch: 1.5 });
    for (const o of BIRDS) if (o !== b && Math.abs(o.x - b.x) < 160) scare(o, x);
    return true;
  }
  /* windows with someone at home: most in the evening, few late at night */
  const windows = () =>
    A.windows
      .filter((q, i) => (i * 7) % 10 < (world.hour > 23 || world.hour < 5 ? 2 : 7))
      .map(([x, y, w, h]) => [x + w / 2, y + h / 2, w, h]);
  return {
    get guest() {
      return guest;
    },
    ends,
    near,
    drawPort,
    draw,
    drawBird,
    aloft,
    update,
    option,
    target,
    tap,
    windows,
    lamps: A.lamps,
    BIRDS,
    SPOTS,
  };
})();
