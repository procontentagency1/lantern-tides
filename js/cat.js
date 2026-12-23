/* CAT: the ship's cat of Grandpa Wren. She has been waiting in the greenhouse since he left. The player chooses her fur and her name.
   Pictures in parts: art/kit/creatures.py, on img/cat.webp, one row for each fur. How she walks beside the hero: js/company.js.
   Kept: DAY.state.cat = { st: 0 two eyes behind the plants, 1 a friend; k: her fur, name; home; pet: the last day; fed: the last day she had a fish; finds, dry } */
'use strict';
const CAT = (() => {
  const COATS = {
      ginger: ['Marmalade', 'Captain', 'Pumpkin'],
      smoke: ['Drizzle', 'Anchor', 'Sardine'],
      calico: ['Patches', 'Marble', 'Tansy'],
      ink: ['Pickle', 'Midnight', 'Button'],
    },
    IRIS = { ginger: '#7fb45c', smoke: '#e2b04a', calico: '#7fb45c', ink: '#e8c352', shade: '#f2d873' },
    PETTED = ['She pushes her whole head into your hand.', 'A small engine starts somewhere inside her.', 'She allows it. She even closes her eyes.'], // prettier-ignore
    FINDS = 'feather feather nut mushroom clam glass'.split(' '),
    LUCK = 0.4, // how often there is something the morning after a fish; the first time always, and after three without
    BED = 21;
  const me = { on: 'ship', room: null, x: 0, y: DECK, way: 1, pace: 0, step: 0, v: 40, amp: 0, hop: 0, wait: 0, ask: 0, rest: 2, aim: null, blink: 2, still: 0, lick: 0, love: 0, eat: 0, seen: false }; // prettier-ignore
  const S = () => DAY.state.cat,
    friend = () => S().st === 1,
    green = () => ship.rooms.find(r => r.t === 'greenhouse'),
    sleeping = () => friend() && !me.pace && !me.wait && !me.love && (world.hour >= BED ? me.still > 1.5 : me.still > 26 && !!S().home); // prettier-ignore

  const WALK = COMPANY.walker({
    me,
    S,
    name: () => S().name,
    friend,
    who: 'cat',
    face: () => face(S().k, 72),
    can: 'Fits where you do not: touch a paw mark and she goes in. After a fish she may bring you something in the morning.',
    unmet: () => (away() ? 'Seen on Shell Islet, by the pool.' : 'Two eyes behind the plants in the greenhouse.'),
    gap: 52,
    bed: BED,
    call: (vol = 1) => SOUND.play('mew', { vol }),
    /* at the foot of the bed, or where she was found */
    nest() {
      const r = ship.rooms.find(r => r.t === 'bedroom'),
        b = r && DECOR.bed(r);
      return b ? { k: r.k, x: Math.round(clamp(b.x - 18, 40, DECOR.zone(r).b - 30)) } : green() ? { k: green().k, x: 250 } : null; // prettier-ignore
    },
    get stay() {
      return `${S().name} turns round twice and sits down.`;
    },
  });

  /* the crab kept house: then she is on Shell Islet, on the edge of the pool, once the player has looked into it */
  const away = () => OPENING.first() === 'pip' && !friend();
  function settle() {
    Object.assign(me, { pace: 0, wait: 0, ask: 0, aim: null, still: 0, lick: 0, love: 0, eat: 0, hop: 0 });
    const r = green();
    if (S().st === 0) Object.assign(me, { on: 'ship', room: r ? r.k : 'none', x: r ? DECOR.zone(r).x0 + 338 : 0, y: r ? roomY(r) : DECK, way: -1 }); // prettier-ignore
    if (away()) {
      S().st = STORY.did('whole') ? 2 : 0;
      Object.assign(me, S().st ? { on: 'land', room: null, x: SHELLS.POOL + 100, y: DECK, way: -1 } : { room: 'none' });
    }
    WALK.settle();
  }

  /* ---------- the first meeting ---------- */
  function sardines() {
    me.eat = 1.8;
    me.wait = 3;
    SOUND.play('dish', { vol: 0.5 });
    toast('One tin of sardines on the shelf, in Grandpa’s hand: “For her. She was here before either of us.”', 5);
  }
  function choose() {
    const q = S(),
      L = Object.keys(COATS),
      pool = away(),
      known = !!q.k; // she and her name stand in the letter already: js/first.js
    Object.assign(q, { st: 1, k: q.k || L[0], name: q.name || COATS[L[0]][0], home: null, pet: DAY.state.n });
    if (!COMPANY.along(WALK)) me.still = 0;
    if (known) return mine_();
    let i = 0;
    const own = () => {
      const s = ($('catName')?.value || '')
        .replace(/[<>&"]/g, '')
        .trim()
        .slice(0, 12);
      return s;
    };
    const mine = () => L.some(k => COATS[k].includes(own())) || !own(); // nothing typed yet
    DAY.open(
      `<h2>${pool ? 'She turns round' : 'She comes into the light'}</h2><p>${pool ? 'Grandpa’s cat. She has looked after the whole coast by herself, and now she looks at you. It seems you will do.' : 'Grandpa’s cat. She has kept the greenhouse all this time, and she has not made up her mind about you.'}</p><div class="coats">${L.map(k => `<button data-a="coat ${k}" data-coat="${k}" aria-label="${k}" aria-pressed="${k === q.k}">${face(k, 72)}</button>`).join('')}</div><div class="hen"><div><input id="catName" maxlength="12" autocomplete="off" spellcheck="false" aria-label="Her name" value="${q.name}"></div><div class="do">${DAY.btn('other', 'Another name')}${DAY.btn('yes', 'That is her', false, true)}</div></div>`,
      v => {
        const [w, k] = v.split(' ');
        if (w === 'coat') {
          const typed = !mine() && own();
          q.k = k;
          i = 0;
          $('catName').value = typed || COATS[k][0];
          q.name = $('catName').value;
          for (const b of document.querySelectorAll('.coats button')) b.setAttribute('aria-pressed', b.dataset.coat === k); // prettier-ignore
          SOUND.play('mew', { pitch: 0.9 + 0.08 * L.indexOf(k) });
          return;
        }
        if (w === 'other') {
          $('catName').value = q.name = COATS[q.k][++i % 3];
          return;
        }
        if (own()) q.name = own();
        closeModal();
        mine_();
      },
    );
    saveGame();
  }
  function mine_() {
    Object.assign(me, { love: 1.5, hop: 1, wait: 2 });
    SOUND.play('purr');
    toast(`${S().name}. She goes where you go. Touch her to pet her, and to ask her to stay or to come.`, 5);
    saveGame();
    updateHud();
  }
  const face = (k, z) => `<canvas data-cat="${k}" width="${z * 2}" height="${z * 2}" style="width:${z}px;height:${z}px"></canvas>`; // prettier-ignore
  function portraits(m) {
    for (const q of m.querySelectorAll('canvas[data-cat]')) {
      const c = q.getContext('2d'),
        z = q.width / 58;
      c.setTransform(z, 0, 0, z, z, z * 4);
      sitting(c, q.dataset.cat, { worn: friend() && q.dataset.cat === S().k });
    }
  }

  /* ---------- with her ---------- */
  function pet() {
    const q = S(),
      n = DAY.state.n,
      first = q.pet !== n;
    player.dir = Math.sign(me.x - player.x) || player.dir;
    me.way = -player.dir;
    Object.assign(me, { love: 1.5, wait: 3, ask: 12, still: 0, lick: 0 });
    SOUND.play('purr');
    q.pet = n;
    if (first && q.fed === n - 1 && (!q.finds || (q.dry || 0) >= 3 || Math.random() < LUCK)) {
      const k = FINDS[(Math.random() * FINDS.length) | 0];
      if (!DAY.crammed(k)) {
        q.finds = (q.finds || 0) + 1;
        q.dry = 0;
        DAY.gain(k, 1, me.x, me.y - 24, me.on === 'ship' ? 1 : 0);
        toast(`${q.name} drops something at your feet, and looks the other way.`, 4);
      }
    } else {
      if (first && q.fed === n - 1) q.dry = (q.dry || 0) + 1;
      toast(PETTED[(me.n = (me.n || 0) + 1) % PETTED.length], 2.6);
    }
    saveGame();
  }
  function fish(k) {
    DAY.take(k);
    S().fed = DAY.state.n;
    Object.assign(me, { eat: 1.8, wait: 3.4, still: 0 });
    player.dir = Math.sign(me.x - player.x) || player.dir;
    SOUND.play('mew', { pitch: 1.15 });
    toast('She eats it from the tail to the nose, and thanks nobody.', 3.5);
    saveGame();
  }
  const aim = () => ({ x: me.x, y: me.y - 20 });
  function doing() {
    if (S().st === 2) return { s: 'Sit down beside the cat', act: 'pet', aim: aim(), f: choose };
    if (!friend())
      return DAY.state.seen.harvest
        ? { s: 'Open Grandpa’s sardines', act: 'reach', aim: aim(), f: sardines }
        : { s: 'Two eyes', act: 'look', f: () => toast('They look at the ripe radishes, then at you. You first.', 4) };
    const k = BAG.held();
    if (k && DAY.ITEMS[k].fish && S().fed !== DAY.state.n)
      return { s: `Give ${S().name} the ${DAY.ITEMS[k].n.toLowerCase()}`, act: 'offer', aim: aim(), f: () => fish(k) };
    return { s: `Pet ${S().name}`, act: 'pet', aim: aim(), f: pet };
  }
  const call = () => WALK.visit(() => perform(doing()));
  const awake = () => WALK.here() && !me.job && !(me.eat > 0 && !friend());
  const at = (wx, y, slack = 6) => {
    if (!awake()) return false;
    const x = me.x + (me.on === 'ship' ? ship.x : 0);
    return Math.abs(wx - x) < 18 + slack && y > me.y - 42 - slack && y < me.y + 5 + slack;
  };
  const close = d => awake() && Math.abs(player.x - me.x) < d && Math.abs(player.y - me.y) < 12;
  const option = () => (friend() && me.ask > 0 && close(60) ? (WALK.option() ?? ERRAND.wish('cat')) : null);
  /* the last thing the action key offers, like Pip */
  const nearby = () => {
    const k = friend() && BAG.held();
    return close(56) && (!friend() || S().pet !== DAY.state.n || (k && DAY.ITEMS[k].fish && S().fed !== DAY.state.n))
      ? { ...doing(), x: player.x, y: player.y }
      : null;
  };
  const goal = () =>
    S().st === 2
      ? 'Shell Islet: a cat is watching the pool'
      : !friend() && !away() && green() && DAY.state.seen.harvest
        ? 'Two eyes are watching you in the greenhouse'
        : '';

  function update(dt) {
    for (const k of ['wait', 'ask', 'love', 'lick']) me[k] = Math.max(0, me[k] - dt);
    me.hop = Math.max(0, me.hop - dt * 3.4);
    me.blink = me.blink < 0 ? 2 + 4 * Math.random() : me.blink - dt;
    if (me.eat > 0 && (me.eat -= dt) <= 0) {
      me.eat = 0;
      if (!friend()) return choose();
      me.love = 1.5;
      SOUND.play('purr');
    }
    const from = [me.x, me.y, me.room, me.on];
    WALK.update(dt);
    if (me.pace) {
      me.still = me.lick = 0;
      /* what she really went, not what she meant to */
      const way = from[2] === me.room && from[3] === me.on ? Math.min(Math.hypot(me.x - from[0], me.y - from[1]), 500 * dt) / SIZE : 0; // prettier-ignore
      me.v = lerp(me.v, way / Math.max(dt, 1e-3), 1 - Math.exp(-dt * 7));
      me.amp = Math.min(1, me.amp + dt * 7);
      me.step += way / gait(me.v).long;
    } else {
      me.amp = Math.max(0, me.amp - dt * 6);
      me.v = lerp(me.v, 40, 1 - Math.exp(-dt * 7));
      const was = me.still;
      me.still += dt;
      if (friend() && ((was / 9) | 0) !== ((me.still / 9) | 0) && Math.random() < 0.7) me.lick = 2.6;
    }
  }

  /* ---------- the picture ---------- */
  const BOX = 56,
    SIZE = 0.8,
    ROW = ['ginger', 'smoke', 'calico', 'ink', 'shade'],
    PART = ['body', 'sit', 'curl', 'head', 'tail', 'arm', 'fore', 'thigh', 'shank', 'paw'];
  /* one part: the point px, py of its box comes to x, y and it is turned there */
  const part = (c, k, n, x, y, turn, px, py, z = 1, far = 0) => {
    c.save();
    c.translate(x, y);
    c.rotate(turn);
    c.scale(z, z);
    c.drawImage(
      images.cat,
      PART.indexOf(n) * BOX * 3,
      (ROW.indexOf(k) + far * ROW.length) * BOX * 3,
      BOX * 3,
      BOX * 3,
      -px,
      -py,
      BOX,
      BOX,
    );
    c.restore();
  };
  const dot = (c, x, y, a, b, colour) => {
    c.fillStyle = colour;
    c.beginPath();
    c.ellipse(x, y, a, b, 0, 0, 7);
    c.fill();
  };
  const HEAD = 0.84;
  function head(c, k, x, y, turn, mood) {
    c.save();
    c.translate(x, y);
    c.rotate(turn);
    c.scale(HEAD, HEAD);
    part(c, k, 'head', 0, 0, 0, 28, 34);
    for (const e of [-6, 6]) {
      if (mood === 'shut' || mood === 'glad') {
        c.strokeStyle = k === 'ink' ? '#f0dcc0' : '#2a1a22';
        c.lineWidth = 1.2;
        c.lineCap = 'round';
        c.beginPath();
        if (mood === 'glad') c.arc(e, -6, 2.6, Math.PI * 1.1, Math.PI * 1.9);
        else c.arc(e, -8.6, 2.5, Math.PI * 0.12, Math.PI * 0.88);
        c.stroke();
        continue;
      }
      if (k === 'shade') {
        dot(c, e, -7.4, 3.1, 3.3, IRIS[k]); // all one sees of her
        dot(c, e, -7.4, 1, 2.6, '#20141c');
        continue;
      }
      dot(c, e, -7.4, 2.7, 3, '#2a1a22');
      dot(c, e, -7.4, 2.2, 2.5, IRIS[k]);
      dot(c, e + 0.3, -7.4, 1.35, 2.2, '#20141c');
      dot(c, e + 0.9, -8.6, 0.7, 0.75, '#fffaf0');
    }
    c.restore();
  }
  /* in a box of 56, standing on y = 53.5 and looking right */
  function sitting(c, k, { mood = 'up', breath = 0, lick = 0, low = 0, worn = false }) {
    part(c, k, 'sit', 27, 53.5, 0, 27, 53.5, 1 + breath * 0.004);
    if (worn) COMPANY.scarf(c, 'cat', 34.5 + lick, 27.5 + lick * 3 + low * 14, 0.8, 0.04 * breath);
    head(c, k, 34 + lick * 2, 25 + lick * 7 + low * 20 - breath * 0.4, lick * 0.5 + low * 0.35, lick ? 'shut' : mood);
  }
  /* ---------- on her feet ----------
     A paw on the ground stays where it is while she passes over it: the step is counted by the way she goes, not by time.
     Three gaits, one row each; between two rows she is in between.
     at: how fast (box lengths a second), long: one whole stride, down: the part of it a paw is on the ground, beat: when each leg begins (hind near, front near, hind far, front far), lift: how high a paw comes, reach: how far the back bends, low: how much she crouches */
  const GAITS = [
    { at: 60, long: 27, down: 0.64, beat: [0, 0.25, 0.5, 0.75], lift: 3.2, bend: 0, low: 0 },
    { at: 190, long: 45, down: 0.44, beat: [0, 0.5, 0.5, 1], lift: 5, bend: 0.12, low: 0.6 },
    { at: 340, long: 88, down: 0.26, beat: [0, 0.5, 0.12, 0.62], lift: 8, bend: 1, low: 2 },
  ];
  const mix = (a, b, t) => (Array.isArray(a) ? a.map((v, i) => lerp(v, b[i], t)) : lerp(a, b, t));
  function gait(v) {
    const i = v < GAITS[1].at ? 0 : 1,
      [A, B] = [GAITS[i], GAITS[i + 1]],
      t = clamp((v - A.at) / (B.at - A.at), 0, 1);
    return Object.fromEntries(Object.keys(A).map(q => [q, mix(A[q], B[q], t)]));
  }
  const UPPER = 9,
    LOWER = 9.5,
    ANKLE = 4, // from the wrist down to the ground
    GROUND = 53.5;
  /* one leg from its joint to a paw at x, y above the ground; the hind knee points forward, the elbow back */
  function limb(c, k, hind, jx, jy, x, up, toe, far) {
    const dx = x - jx,
      dy = GROUND - ANKLE - up - jy,
      d = clamp(Math.hypot(dx, dy), 4, UPPER + LOWER - 0.15),
      line = Math.atan2(dy, dx),
      open = Math.acos(clamp((UPPER * UPPER + d * d - LOWER * LOWER) / (2 * UPPER * d), -1, 1)),
      a = line + (hind ? -open : open),
      kx = jx + Math.cos(a) * UPPER,
      ky = jy + Math.sin(a) * UPPER,
      fx = jx + Math.cos(line) * d,
      fy = jy + Math.sin(line) * d,
      b = Math.atan2(fy - ky, fx - kx),
      down = Math.PI / 2; // the pieces hang straight down in the picture
    part(c, k, 'paw', fx, fy, toe, 28, 18, 1, far);
    part(c, k, hind ? 'shank' : 'fore', kx, ky, b - down, 28, 18, 1, far);
    part(c, k, hind ? 'thigh' : 'arm', jx, jy, a - down, 28, 18, 1, far);
  }
  /* amp: 0 she stands, 1 she goes; sink: 0 to 1, about to sit down */
  function walking(c, k, { step, v, amp, sink = 0, mood }) {
    const G = gait(v),
      turn = 2 * Math.PI,
      gallop = G.bend * amp,
      /* the back: long when the hind legs push off, short when they come forward under her */
      spine = 1 + 0.09 * gallop * Math.cos((step - 0.24) * turn),
      pitch = 0.1 * gallop * Math.sin((step - 0.1) * turn) - 0.26 * sink + 0.012 * amp * Math.sin(step * 2 * turn),
      bob = amp * (gallop * 2.6 * Math.sin((step - 0.02) * turn) + (1 - G.bend) * 0.55 * Math.sin(step * 2 * turn)),
      by = 31.8 + (G.low * amp + 3 * sink) - bob,
      on = (x, y) => {
        const q = (x - 28) * spine;
        return [28 + q * Math.cos(pitch) - (y - 33) * Math.sin(pitch), by + q * Math.sin(pitch) + (y - 33) * Math.cos(pitch)]; // prettier-ignore
      },
      hip = on(17.4, 34.5),
      chest = on(41.2, 34);
    const leg = (n, far) => {
      const hind = n % 2 === 0,
        [jx, jy] = hind ? hip : chest,
        t = (((step - G.beat[n]) % 1) + 1) % 1,
        R = (G.long * G.down) / 2,
        ahead = hind ? 0.5 : -0.5; // where the paw stands under a cat who only stands
      let x,
        up = 0,
        toe = 0;
      if (t < G.down) {
        const u = t / G.down;
        x = R * (1 - 2 * u);
        toe = 0.55 * clamp((u - 0.72) / 0.28, 0, 1) ** 2; // the heel comes up first
        up = 1.2 * toe;
      } else {
        const u = (t - G.down) / (1 - G.down),
          e = u * u * (3 - 2 * u);
        x = R * (2 * e - 1);
        up = 0.7 * (1 - u) ** 3 + G.lift * Math.sin(Math.PI * u ** 0.85);
        toe = (0.55 + 0.75 * Math.sin(Math.PI * Math.min(1, u * 1.35))) * (1 - e) - 0.22 * Math.sin(Math.PI * u) * u;
      }
      limb(c, k, hind, jx + (far ? 2.2 : 0), jy, jx + ahead + (far ? 2.6 : -0.6) + x * amp, up * amp, toe * amp, far ? 1 : 0); // prettier-ignore
    };
    const root = on(12.6, 30.5),
      neck = on(46.4, 27.6),
      wave = Math.sin(step * turn - 1.2);
    /* walking she carries it up, like a flag; running it streams behind her and beats once in a stride */
    part(c, k, 'tail', root[0], root[1], lerp(0.12, -0.05, amp) - 0.72 * gallop + 0.07 * amp * wave * (1 + gallop) + 0.05 * Math.sin(time * 1.9), 40, 44, 0.92); // prettier-ignore
    leg(3, true);
    leg(2, true);
    c.save();
    c.translate(28, by);
    c.rotate(pitch);
    c.scale(spine, 1 / Math.sqrt(spine));
    part(c, k, 'body', 0, 0, 0, 28, 33);
    c.restore();
    leg(0, false);
    leg(1, false);
    COMPANY.scarf(c, 'cat', neck[0] - 0.6 + gallop, lerp(neck[1], 28.4 + G.low * amp, 0.4) + 2.2 + gallop, 0.8, 0.25 * amp + 0.7 * gallop + 0.12 * amp * wave); // prettier-ignore
    /* her eyes stay level: the head takes only a third of what the back does */
    head(c, k, neck[0] + 1.6 * gallop, lerp(neck[1], 27.2 + G.low * amp, 0.65) + 1.2 * gallop, 0.3 * pitch + 0.05 * gallop, mood); // prettier-ignore
  }
  const RISE = 0.7; // so long she stands before she sits down
  const asleepNow = () => sleeping();
  function draw(c, where) {
    const k = friend() ? S().k : 'shade',
      sleep = asleepNow(),
      breath = calm ? 0 : Math.sin(time * (sleep ? 1.3 : 2.2)),
      hop = Math.sin(Math.min(1, me.hop) * Math.PI) * 6 * (calm ? 0.3 : 1),
      mood = me.love > 0 ? 'glad' : me.blink < 0.12 ? 'shut' : 'up',
      ask = where === 'land' ? player.on === 'land' : player.on === 'ship',
      climbs = me.pace && ask && (me.job ? me.y < DECK - 1 : me.on === 'ship' && !me.room && floorAt(me.y) < 0),
      seen = 1 - (me.hid || 0); // into a gap: smaller, darker, gone
    if (seen < 0.02) return;
    c.globalAlpha = 0.26 * seen * (climbs ? 0 : 1);
    dot(c, me.x, me.y + 0.6, 17, 2.3, '#20130a');
    c.globalAlpha = seen;
    c.save();
    c.translate(me.x, me.y - hop);
    if (seen < 1) c.scale(0.7 + 0.3 * seen, 0.7 + 0.3 * seen);
    if (climbs) c.rotate(-0.9 * me.way);
    c.scale(me.way * SIZE, SIZE * (sleep ? 1 + breath * 0.012 : 1));
    c.translate(-28, -53.5);
    if (sleep) part(c, k, 'curl', 28, 53.5, 0, 28, 53.5);
    else if (me.pace || me.amp > 0 || (me.still < RISE && me.v !== 40 && !me.eat))
      walking(c, k, { step: me.step, v: me.v, amp: me.amp, sink: me.pace ? 0 : clamp((me.still - RISE + 0.16) / 0.16, 0, 1), mood }); // prettier-ignore
    else {
      const l = me.lick > 0 ? Math.min(1, me.lick * 3, (2.6 - me.lick) * 3) * (0.8 + 0.2 * Math.sin(time * 9)) : 0;
      sitting(c, k, { worn: true, mood, breath, lick: l, low: me.eat > 0 ? 0.75 + 0.12 * Math.sin(time * 13) : 0 });
    }
    c.restore();
    if (me.carry) DAY.pic(c, me.carry, me.x + me.way * 19, me.y - 19 - hop, 17);
    c.globalAlpha = 1;
    if (me.love > 0 && friend()) {
      const t = 1.5 - me.love;
      c.globalAlpha = Math.min(1, me.love * 2);
      DAY.pic(c, 'heart', me.x + 3 * Math.sin(t * 5), me.y - 52 - t * 16, 17);
      c.globalAlpha = 1;
    }
  }
  function box(where) {
    const on = where === 'land' ? 'land' : 'ship';
    return me.on === on && me.room === (where.k || null) ? [me.x - 44, me.y - 94, me.x + 44, me.y + 8] : null;
  }
  const lively = () =>
    !!(me.pace || me.amp || me.still < 0.8 || me.hop || me.love || me.lick || me.eat || me.job || me.blink < 0.2);
  return { COATS, face, me, S, WALK, friend, settle, update, option, nearby, at, call, goal, portraits, draw, box, lively, sleeping }; // prettier-ignore
})();
