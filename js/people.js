/* PEOPLE: everyone who is not the hero, on his skeleton. Their rows and dyed parts are made by art/kit/people.py (FOLK_ART in js/town-art.js), their
   clothes by js/wardrobe.js, every movement by js/hero.js. Here they live: each walks his day (ROUTINE in js/town-life.js) from spot to spot, goes in
   and out through doors that open, stops when spoken to, and talks with whoever stands beside him (js/town-talk.js).

   Someone is always in one of these states:
     walk    on the way to his spot          stay    there, busy with what the spot says
     enter   knob, step inside, door shuts   in      behind the door      leave   the other way round
     play    on the ship in the park: up her ladder, over the deck, down the slide (q.leg; q.high is how far above the ground) */
'use strict';

const PEOPLE = (() => {
  /* a figure like HERO: update() moves it, draw() paints it with its feet at 0, 0. The sheet holds the hero's own parts, dyed, at half his sharpness.
     f.wear belongs to this one alone: wear.hold is what is in his hands now */
  const make = name => {
    const { look, at } = FOLK_ART[name],
      wear = { ...look.wear },
      part = {};
    for (const [n, q] of Object.entries(HERO_ART.part))
      part[n] = [at[0] + q[0] / 2, at[1] + q[1] / 2, q[2] / 2, q[3] / 2, ...q.slice(4)];
    const f = makeFigure({ part, pos: HERO_ART.pos, look: { ...look, wear } });
    f.setArt(images.people);
    f.wear = wear;
    return f;
  };
  const NEAR = 120, // from here on you are noticed
    ROOM = 30, // so far apart people stand
    RUN = 168,
    ENTER = 2.1, // seconds through a door, and out of it
    LEAVE = 1.15,
    INSIDE = TOWN.GROUND - 3, // where the feet are behind a door
    STILL = { v: 0, thr: 0 },
    quietly = { step() {}, land() {}, skid() {} };
  const lives = Object.entries(TOWNSFOLK)
    .map(([id, f]) => ({
      id,
      ...f,
      size: FOLK_ART[id].look.size,
      fig: null,
      x: 0,
      v: 0,
      dir: 1,
      st: 'in',
      inside: f.house, // which house, when he is in one
      depth: 1, // 0 on the quay, 1 behind the door
      high: 0,
      rise: 0, // a small jump, because the hero jumped: hop counts down to it and through it
      hop: 0,
      leg: '',
      t: 0,
      left: 0,
      row: null,
      i: 0,
      spot: null,
      hold: '',
      pause: 0, // stops for somebody
      face: null, // whom he looks at meanwhile
      busy: 0, // while he moves he is painted in every frame, otherwise a few times a second
      body: { st: 'walk', on: 'land', x: 0, y: DECK, vx: 0, vy: 0, dir: 1, ground: true, jumps: 0 },
      env: { ...quietly, calm, want: 0, gaze: null },
    }))
    .sort((a, b) => a.lane - b.lane); // painted from back to front
  const who = id => lives.find(q => q.id === id),
    outside = q => q.st !== 'in' && q.depth < 0.5,
    seen = q => q.st !== 'in' && Math.abs(q.x - camera.x) < viewW / 2 + 80,
    footY = q => q.lane + (INSIDE - q.lane) * q.depth - q.high - q.rise,
    swing = q => (q.st === 'stay' && q.spot?.swing != null ? PARK.SWINGS[q.spot.swing] : null),
    /* he lets go of what he was playing with */
    release = q => {
      for (const o of PARK.SWINGS)
        if (o.who === q.id) {
          o.who = '';
          if (q.fig) q.fig.s.ride = null;
        }
    },
    UP = q => q.lane - PARK.HIGH,
    top = q => footY(q) - 112 * q.size - 27; // where his words hang

  /* ---------- the day ---------- */
  const rowNow = q =>
    MARKET.row(q.id) ||
    ROUTINE[q.id].filter(r => r.at <= world.hour && (!r.page || DAY.state.page)).at(-1) ||
    ROUTINE[q.id][0];
  const place = s => (s.house ? TOWN.doors[s.house].x : s.ship ? PARK.LADDER : s.x);
  const free = (x, me) =>
    !lives.some(q => q !== me && !q.spot?.counter && ((outside(q) && Math.abs(q.x - x) < ROOM) || (/walk|wait|leave/.test(q.st) && q.spot && !q.spot.house && Math.abs(q.spot.x - x) < ROOM))); // prettier-ignore
  const wants = (q, s) =>
    s.house || s.counter || s.own || (free(s.x, q) && (s.swing == null || !PARK.SWINGS[s.swing].who) && !(s.ship && lives.some(o => o !== q && (o.st === 'play' || (o.spot?.ship === s.ship && o.st !== 'in'))))); // prettier-ignore
  /* what he holds at spot i of a row: whatever the last door before it gave him */
  function holdAt(row, i) {
    for (let k = 1; k <= row.do.length; k++) {
      const s = row.do[(i - k + row.do.length) % row.do.length];
      if (s.house && s.hold != null) return s.hold;
    }
    return row.hold;
  }
  const calmly = s => (s.sec === Infinity ? s.sec : s.sec * (0.8 + Math.random() * 0.5));
  /* everyone where he belongs at this hour, without walking there: after a night, a voyage, a jump of the clock */
  function settle() {
    talk = null;
    for (const q of lives) q.lane = TOWNSFOLK[q.id].lane;
    for (const d of Object.values(TOWN.doors)) Object.assign(d, { open: 0, by: null });
    for (const q of lives) {
      release(q);
      Object.assign(q, { st: 'in', inside: q.house, spot: null, pause: 0, v: 0, high: 0 });
    }
    for (const q of lives) {
      const row = rowNow(q),
        n = row.do.length,
        from = Math.floor((world.hour - row.at) * 3 + lives.indexOf(q));
      q.row = row;
      let i = -1;
      for (let k = 0; k < n; k++) {
        const j = (from + k) % n,
          s = row.do[j];
        if ((s.sec === Infinity && s.house) || (!s.house && wants(q, s))) {
          i = j;
          break;
        }
      }
      const s = row.do[i] || { house: q.house, sec: 4 }; // no room anywhere: he is still at home
      q.i = i;
      q.spot = s;
      q.x = s.house ? place(s) : s.x;
      q.t = 0;
      q.left = calmly(s) * Math.random();
      if (s.house) Object.assign(q, { st: 'in', inside: s.house, depth: 1 });
      else Object.assign(q, { st: 'stay', inside: null, depth: 0, dir: s.dir, high: s.ship ? UP(q) : 0 });
      if (swing(q)) swing(q).who = q.id;
      carry(q, s.house && s.hold != null ? s.hold : holdAt(row, Math.max(0, i)));
      q.fig?.cancel();
    }
  }
  function carry(q, what) {
    q.hold = what;
    if (q.fig) q.fig.wear.hold = q.spot?.seat && q.st === 'stay' ? '' : what; // whoever sits has put it beside him
  }
  function next(q) {
    const row = rowNow(q);
    if (row !== q.row) Object.assign(q, { row, i: -1 });
    const n = row.do.length;
    let j = (q.i + 1) % n;
    for (let k = 0; k < n; k++, j = (j + 1) % n) if (wants(q, row.do[j])) break;
    const s = row.do[j];
    if (!wants(q, s)) return void (q.left = 3); // all taken: wait here a little
    q.i = j;
    if (q.st === 'in' && s.house === q.inside) {
      /* already there: only something else in his hands, or he stays */
      q.spot = s;
      q.left = s.sec === Infinity ? Infinity : 1.5;
      if (s.hold != null) carry(q, s.hold);
      return;
    }
    q.spot = s;
    q.t = 0;
    q.fig?.cancel();
    release(q);
    if (q.st === 'in') q.st = 'wait';
    else if (q.high > 1) Object.assign(q, { st: 'play', leg: 'off' });
    else q.st = 'walk';
    carry(q, q.hold);
  }

  /* ---------- one step ---------- */
  const doorOf = q => TOWN.doors[q.st === 'enter' || q.st === 'walk' ? q.spot.house : q.inside];
  const shut = d => (d.by = null); // and falls shut by itself (moveDoors)
  function step(q, dt) {
    q.t += dt;
    q.gait = 0;
    if (q.pause > 0 && (q.st === 'walk' || q.st === 'stay')) {
      q.pause -= dt;
      q.v = Math.max(0, q.v - 420 * dt);
      q.x += q.v * Math.sign(q.dir) * dt;
      q.gait = q.v;
      if (q.face && q.v < 12) {
        const d = q.face.x - q.x;
        if (Math.abs(d) > 6 && !q.spot?.seat) q.dir = Math.sign(d);
      }
      return;
    }
    q.face = null;
    if (q.st === 'in') {
      q.left -= dt;
      if (q.left === Infinity ? rowNow(q) !== q.row : q.left <= 0) next(q);
    } else if (q.st === 'wait') {
      const d = TOWN.doors[q.inside];
      if (d.by && d.by !== q) return;
      d.by = q;
      Object.assign(q, { st: 'leave', t: 0, x: d.x, way: 0 });
      if (near(q, 420)) SOUND.play('door_open', { vol: 0.35, pan: pan(q) });
    } else if (q.st === 'leave') {
      const d = TOWN.doors[q.inside];
      d.open = Math.max(d.open, smooth(q.t / 0.5));
      q.depth = 1 - smooth((q.t - 0.35) / 0.7);
      if (q.t > 0.35 && q.t < 1) q.gait = 40;
      if (q.t >= LEAVE) {
        shut(d);
        Object.assign(q, { st: 'walk', inside: null, depth: 0, t: 0 });
      }
    } else if (q.st === 'walk') {
      const to = place(q.spot),
        d = to - q.x,
        far = Math.abs(d),
        most = q.spot.pace || (q.spot.run ? RUN : q.pace);
      if (far > 2) {
        q.dir = Math.sign(d);
        q.v = Math.min(q.v + 260 * dt, most, Math.sqrt(2 * 200 * far) + 6);
        q.x += q.dir * Math.min(far, q.v * dt);
        q.gait = q.v;
        return;
      }
      q.x = to;
      q.v = 0;
      if (q.spot.ship) return void Object.assign(q, { st: 'play', leg: 'up', t: 0, dir: 1 });
      if (!q.spot.house) {
        if (q.spot.swing != null && PARK.SWINGS[q.spot.swing].who) return void next(q); // somebody was faster
        Object.assign(q, { st: 'stay', t: 0, left: calmly(q.spot), dir: q.spot.dir });
        if (swing(q)) Object.assign(swing(q), { who: q.id, v: swing(q).v + 0.35 });
        carry(q, q.hold);
        return;
      }
      const o = TOWN.doors[q.spot.house];
      if (o.by && o.by !== q) return;
      o.by = q;
      Object.assign(q, { st: 'enter', t: 0, way: 0 });
      if (near(q, 420)) SOUND.play('door_open', { vol: 0.35, pan: pan(q) });
    } else if (q.st === 'enter') {
      const d = TOWN.doors[q.spot.house];
      if (q.t < 1.6) d.open = Math.max(d.open, 0.3 * smooth((q.t - 0.4) / 0.25) + 0.7 * smooth((q.t - 0.63) / 0.32));
      else shut(d);
      q.depth = smooth((q.t - 0.9) / 0.7);
      if (q.t > 0.9 && q.t < 1.55) q.gait = 40;
      if (q.t >= ENTER) {
        Object.assign(q, { st: 'in', inside: q.spot.house, depth: 1, left: calmly(q.spot) });
        if (q.spot.hold != null) carry(q, q.spot.hold);
      }
    } else if (q.st === 'play') play(q, dt);
    else if (q.st === 'stay') {
      q.left -= dt;
      if (swing(q) && Math.abs(swing(q).a) > 0.09 && q.left < 1) return; // first the swing comes back to the middle
      if (q.left <= 0 || (rowNow(q) !== q.row && q.left > 6)) next(q);
    }
  }
  /* on the ship in the park */
  function play(q, dt) {
    if (q.leg === 'up') {
      q.high = Math.min(UP(q), q.high + 62 * dt);
      if (q.high < UP(q)) return;
      q.leg = 'deck';
    }
    if (q.leg === 'slide') {
      const there = PARK.glide(q, dt);
      q.high = Math.max(0, q.lane - q.y);
      if (there) Object.assign(q, { st: 'walk', high: 0, v: 60, t: 0 });
      return;
    }
    const to = q.leg === 'deck' ? q.spot.x : PARK.DECKS[1],
      d = to - q.x;
    if (Math.abs(d) > 2) {
      q.dir = Math.sign(d);
      q.gait = q.v = 52;
      q.x += q.dir * Math.min(Math.abs(d), q.v * dt);
      return;
    }
    q.v = 0;
    if (q.leg === 'off') Object.assign(q, { leg: 'slide', dir: 1, v: 40 });
    else {
      Object.assign(q, { st: 'stay', t: 0, left: calmly(q.spot), dir: q.spot.dir });
      carry(q, q.hold);
    }
  }
  const pan = q => Math.max(-0.8, Math.min(0.8, (q.x - camera.x) / 500)),
    near = (q, far) => player.on === 'land' && Math.abs(q.x - player.x) < far;
  function moveDoors(dt) {
    for (const d of Object.values(TOWN.doors))
      if (d.open && !d.by) {
        d.open = Math.max(0, d.open - dt * 2.4);
        if (!d.open && player.on === 'land' && Math.abs(d.x - player.x) < 420)
          SOUND.play('door_shut', { vol: 0.3, pan: Math.max(-0.8, Math.min(0.8, (d.x - camera.x) / 500)) });
      }
  }

  /* the children jump when he does */
  const HOP = 0.55;
  const copy = x => {
    for (const q of lives)
      if (q.id === 'kiki' || q.id === 'bas')
        if (!q.hop && outside(q) && Math.abs(q.x - x) < 170 && /stay|walk/.test(q.st) && !q.high && q.spot?.swing == null && !q.spot?.seat && !q.spot?.act) q.hop = HOP + 0.15 + Math.random() * 0.3; // prettier-ignore
  };
  /* ---------- how it looks ---------- */
  function move(q, dt) {
    const { body, env } = q;
    q.hop = Math.max(0, q.hop - dt);
    const u = q.hop && q.hop < HOP ? 1 - q.hop / HOP : 0;
    q.rise = calm ? 0 : 4 * u * (1 - u) * 30;
    body.ground = !u;
    body.vy = u ? (u - 0.5) * 420 : 0;
    if (q.hop) q.busy = 0.3;
    if (!q.fig) {
      q.fig = make(q.id);
      carry(q, q.hold);
    }
    const { fig, spot } = q,
      d = player.x - q.x,
      close = player.on === 'land' && Math.abs(d) < NEAR && q.depth === 0,
      seated = q.st === 'stay' && spot.seat,
      work = q.st === 'stay' && spot.act;
    body.x = q.x;
    body.y = footY(q);
    body.vx = (q.gait * q.dir) / q.size; // a short leg makes more steps
    const ride = swing(q),
      wheel = q.st === 'stay' && spot.ship === 'wheel',
      climbs = q.st === 'play' && q.leg === 'up',
      slides = q.st === 'play' && q.leg === 'slide';
    body.st = climbs ? 'climb' : wheel ? 'wheel' : 'walk';
    env.ladder = climbs ? body.y + (q.high + DECK + 1.25 - q.lane) / q.size : 0;
    env.rail = climbs ? 106 / q.size : 0;
    if (climbs || slides || ride) q.busy = 0.3;
    if (q.st === 'stay' && close && !work && !wheel && !seated && !q.pause && Math.abs(d) > 8) {
      if (q.dir !== Math.sign(d)) q.busy = 0.8;
      q.dir = Math.sign(d);
    }
    body.dir = q.dir;
    env.calm = calm;
    env.want = q.gait > 12 ? q.dir : 0;
    env.gaze = q.face ? Math.sign(q.face.x - q.x) : close ? Math.max(-1, Math.min(1, d / 40)) : null;
    env.hold = close || !!q.pause || !!work || q.high > 0; // no yawning in your face
    if (q.st === 'enter') {
      if (!q.way) {
        const o = TOWN.doors[spot.house];
        q.way = 1;
        fig.act(
          'door',
          () => {},
          () => ({ x: o.knob - q.x, u: q.lane - TOWN.GROUND + 50 }),
        );
      } else if (q.way === 1 && q.t > 0.88) {
        q.way = 2;
        fig.act('inward', () => {});
      }
    } else if (q.st === 'leave') {
      if (!q.way) {
        q.way = 1;
        fig.act('outward', () => {});
      }
    } else {
      if (q.way) fig.cancel();
      q.way = 0;
      if (seated && q.v < 1) {
        if (fig.doing !== 'sit' && !fig.acting) {
          fig.s.seat = spot.seat / q.size;
          fig.s.ride = ride;
          fig.act('sit', () => {});
        }
      } else if (slides) {
        const f = PARK.feetAt(q.x, 31 * q.size);
        fig.s.slope = { x: f.x / q.size, u: f.u / q.size };
        if (fig.doing !== 'slide') fig.act('slide', () => {});
      } else if (fig.doing === 'sit' || fig.doing === 'slide') fig.cancel();
      else if (work && !q.pause && !fig.acting && q.t > (q.again || 0)) {
        fig.act(work, () => {}, spot.aim && (() => ({ x: spot.aim[0], u: spot.aim[1] })));
        q.again = q.t + fig.ACTS[work].d + { sweep: 0, hammer: 0.7, water: 1.2 }[work] || 5;
      }
      if (!work) q.again = 0;
      if (q.pause && work && fig.doing === work) fig.cancel();
    }
    fig.update(dt, body, STILL, env);
    q.busy = Math.max(0, q.busy - dt);
    if (q.gait || q.st === 'enter' || q.st === 'leave') q.busy = Math.max(q.busy, 0.25);
    if (wheel) q.busy = Math.max(q.busy, 0.05);
    if ((fig.acting && fig.doing !== 'sit') || fig.s.fidget || fig.s.blink) q.busy = Math.max(q.busy, 0.15);
  }
  /* with his feet at x, footY. Behind a door he is seen only through it, darker, and the door closes before him */
  function draw(c, q) {
    const ride = swing(q),
      behind = q.st === 'stay' && q.spot.counter; // of Salma's stall: only what is above the counter is seen
    if (!behind && q.depth < 0.5 && !(q.st === 'play' && q.high > 1)) {
      c.fillStyle = `rgba(32,19,10,${(0.26 * (1 - q.depth * 2)).toFixed(3)})`;
      c.beginPath();
      c.ellipse(q.x, footY(q) + 1, 16 * q.size, 2.4, 0, 0, 7);
      c.fill();
    }
    const k = 1 - 0.07 * q.depth,
      d = q.depth > 0 && doorOf(q);
    c.save();
    if (d) {
      /* on the threshold only the door holds him in, below it nothing does */
      c.beginPath();
      if (q.depth > 0.35) c.rect(d.x0, d.top, d.w, 200);
      else c.rect(q.x - 60, d.top - 40, 120, 300);
      c.clip();
    }
    c.save();
    if (behind) {
      c.beginPath();
      c.rect(q.x - 60, DECK - 160, 120, 160 - 45);
      c.clip();
    }
    if (ride) SWING.lean(c, ride);
    c.translate(q.x, footY(q) + (behind ? 17 : 0));
    c.scale(k, k);
    q.fig.draw(c);
    c.restore();
    if (d && q.depth > 0.35) {
      c.fillStyle = `rgba(29,18,24,${(0.62 * smooth((q.depth - 0.35) / 0.65)).toFixed(3)})`;
      c.fillRect(d.x0 + 0.8, d.top + 1, d.w - 1.6, d.h - 1);
      TOWN.drawLeaf(c, d);
    }
    c.restore();
  }

  /* ---------- talk ---------- */
  let talk = null, // two of them: { who, lines, n }
    quiet = 5, // until somebody says something of his own accord
    meet = 3, // until two may begin a talk
    heard = new Set(), // today
    today = 0;
  const earshot = q => Math.abs(q.x - player.x) < Math.min(380, viewW * 0.42),
    long = s => 1.7 + s.length * 0.052;
  /* words over somebody's head, that go with him */
  function speak(q, s, t = long(s)) {
    speech = { who: q, get x() { return q.x; }, get y() { return top(q); }, s, t, whole: t }; // prettier-ignore
    if (q.fig && !q.fig.acting && !q.gait) q.fig.act('tell', () => {});
  }
  function chatter(dt) {
    if (talk) {
      const [a, b] = talk.who;
      for (const [q, o] of [[a, b], [b, a]]) Object.assign(q, { pause: Math.max(q.pause, 0.5), face: o }); // prettier-ignore
      if (speech && speech !== talk.now) return void (talk = null); // you spoke to one of them: that goes first
      if (speech) return;
      if (++talk.n >= talk.lines.length) {
        talk = null;
        return;
      }
      speak(talk.who[talk.n % 2], talk.lines[talk.n]);
      talk.now = speech;
      return;
    }
    if (player.on !== 'land' || speech || trip?.goal.f) return;
    if (today !== DAY.state.n) {
      today = DAY.state.n;
      heard.clear();
    }
    quiet -= dt;
    /* two who stand together, or meet on the way: they stop for a few words */
    if ((meet -= dt) < 0) {
      meet = 0.4;
      const L = lives.filter(q => (q.st === 'stay' || (q.st === 'walk' && q.v < 100)) && !q.pause && !q.spot.act && earshot(q)); // prettier-ignore
      for (const a of L)
        for (const b of L) {
          const d = b.x - a.x;
          if (d < 36 || d > (a.st === b.st && a.st === 'stay' ? 100 : 62)) continue;
          const q = TALK.duet(a, b, heard);
          if (!q) continue;
          heard.add(q.lines);
          talk = { ...q, n: 0 };
          speak(q.who[0], q.lines[0]);
          talk.now = speech;
          meet = 7 + Math.random() * 6;
          quiet = Math.max(quiet, 5);
          return;
        }
    }
    if (quiet > 0) return;
    const L = lives.filter(q => q.st === 'stay' && !q.pause && earshot(q)),
      q = L[Math.floor(Math.random() * L.length)];
    quiet = q ? 7 + Math.random() * 9 : 1;
    if (q) speak(q, TALK.aside(q));
  }
  /* somebody walks up to him, or calls: he waits */
  function hail(q, sec = 6) {
    q.pause = Math.max(q.pause, sec);
    q.face = player;
    if (q.fig?.acting && q.fig.doing !== 'sit') q.fig.cancel();
  }
  /* spoken to: a wave when a hand is free, a nod when it is not */
  function greet(q) {
    hail(q, 4);
    if (q.fig && !q.fig.acting) q.fig.act(q.hold ? 'nod' : 'wave', () => {});
    q.busy = 1.7;
  }

  /* ---------- everyone, every frame ---------- */
  let last = -1,
    page = false;
  /* the clock jumped, or the town comes into sight: everyone to his place */
  function arrive() {
    const jump = Math.abs(world.hour - last) > 0.3 || page !== DAY.state.page;
    last = world.hour;
    page = DAY.state.page;
    if (!jump) return;
    settle();
    INDOORS.again(); // whoever was with him in a room
  }
  function update(dt) {
    if (!TOWN.near() && !INDOORS.now() && !MOLE.near()) {
      last = -1;
      return;
    }
    arrive();
    if (!PEOPLE.frozen) {
      for (const q of lives) step(q, dt);
      moveDoors(dt);
      chatter(dt);
    }
    for (const q of lives) if (seen(q)) move(q, dt);
  }
  /* for tests, pictures, and the sandbox: he stands there and stays */
  function put(id, x, dir = 1, hold = '') {
    arrive(); // else the next frame would send him where he belongs
    const q = who(id);
    release(q);
    Object.assign(q, {
      high: 0,
      st: 'stay',
      inside: null,
      depth: 0,
      x,
      dir,
      v: 0,
      t: 0,
      left: 1e9,
      spot: { x, dir, sec: 1e9 },
      pause: 0,
    });
    q.fig?.cancel();
    carry(q, hold);
    return q;
  }
  /* inside a house (js/indoors.js): he walks to x and stays; afterwards he is behind that door for a while */
  const send = (q, x, dir) =>
    release(q) || Object.assign(q, { st: 'walk', spot: { x, dir, sec: 1e9, pace: 105 }, t: 0 });
  function keep(q, house, sec) {
    q.fig?.cancel();
    release(q);
    Object.assign(q, {
      high: 0,
      st: 'in',
      inside: house,
      depth: 1,
      v: 0,
      pause: 0,
      left: sec,
      lane: TOWNSFOLK[q.id].lane,
      x: TOWN.doors[house].x,
    });
    carry(q, q.hold);
  }
  /* faces for the cards in the logbook: <canvas data-face="tobi">. Each is painted by a figure of its own, that nobody else moves */
  const heads = {};
  function portraits(el) {
    for (const c of el.querySelectorAll('canvas[data-face]')) {
      const id = c.dataset.face,
        z = c.width,
        g = c.getContext('2d'),
        size = FOLK_ART[id].look.size;
      const f = (heads[id] ??= (() => {
        const f = make(id),
          body = { st: 'walk', on: 'land', x: 0, y: DECK, vx: 0, vy: 0, dir: 1, ground: true, jumps: 0 };
        for (let i = 0; i < 40; i++)
          f.update(0.03, body, STILL, { ...quietly, calm: true, want: 0, gaze: null, hold: true });
        return f;
      })());
      const k = z / 46 / size;
      g.clearRect(0, 0, z, z);
      g.save();
      g.beginPath();
      g.arc(z / 2, z / 2, z / 2 - 1, 0, 7);
      g.fillStyle = '#a9cfc4';
      g.fill();
      g.clip();
      g.translate(z / 2 - 1.5 * k * size, z * 0.93 + 66 * size * k);
      g.scale(k, k);
      f.draw(g);
      g.restore();
      if (!DAY.state.folk[id]?.met) {
        g.globalCompositeOperation = 'source-atop';
        g.fillStyle = '#6d5646';
        g.globalAlpha = 0.93;
        g.fillRect(0, 0, z, z);
        g.globalAlpha = 1;
        g.globalCompositeOperation = 'source-over';
      }
    }
  }
  const sign = (x, s) => (speech = { x, y: 452, s, t: Math.max(4, long(s)) }); // words that belong to a thing
  const quarter = x => INDOORS.now()?.part || QUARTERS.find(([b]) => x < b)[1];
  return {
    make,
    lives,
    who,
    seen,
    /* the part of the world he may be painted in: wider on a swing, higher on the ship */
    box(q) {
      const y = footY(q);
      return swing(q) ? [q.x - 140, DECK - 210, q.x + 140, DECK + 5] : q.high ? [q.x - 66, y - 118, q.x + 66, Math.min(DECK, y + 40) + 5] : [q.x - 44, DECK - 134, q.x + 44, DECK + 5]; // prettier-ignore
    },
    outside,
    footY,
    update,
    settle,
    draw,
    greet,
    hail,
    speak,
    put,
    send,
    keep,
    sign,
    portraits,
    quarter,
    frozen: false,
    /* the nearest one within reach. Whoever only passes by does not count */
    near: (x, far = 34, passing) =>
      lives
        .filter(q => outside(q) && (passing || q.st === 'stay' || q.pause > 0) && Math.abs(q.x - x) < far)
        .sort((a, b) => Math.abs(a.x - x) - Math.abs(b.x - x))[0],
    /* under a finger */
    hit: (x, y) =>
      lives
        .filter(q => outside(q) && Math.abs(q.x - x) < 28 && y > footY(q) - 125 * q.size && y < DECK + 10)
        .sort((a, b) => Math.abs(a.x - x) - Math.abs(b.x - x))[0],
    /* is somebody of this house in, and up? */
    copy,
    home: (house, id) => lives.some(q => q.st === 'in' && q.inside === house && (!id || q.id === id)),
    lit: house => lives.some(q => q.house === house && q.st === 'in' && q.inside === house && world.hour < q.up && world.hour > 5.5), // prettier-ignore
    /* "by the old steps" */
    where(id) {
      const q = who(id);
      if (q.st === 'in') return (q.inside === q.house ? 'at home, in ' : 'inside ') + HOUSE_NAMES[q.inside];
      return QUARTERS.find(([b]) => q.x < b)[2];
    },
  };
})();
