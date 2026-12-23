/* Pip, the crab with a lantern on his back: how he is found, what he does all day, and how he is drawn.
   What must be remembered is in DAY.state.pip (see fresh() in day.js); where he is this moment is in me. He always faces us, as crabs do. */
'use strict';
const PIP = (() => {
  const HUNGRY = ['Pip looks at you, then at the sea, then at you.'],
    STROKED = ['Click click.', 'He leans into your hand.', 'He pretends not to like it.'],
    WRITING = 'Scratched inside the pot, in Grandpa’s hand: “Pip’s. Knock first.”';
  /* what he may find overnight; twice in the list is twice as likely */
  const FINDS = 'glass glass glass clam clam s_lettuce s_lettuce s_potato s_potato scrap scrap mushroom'.split(' '),
    LUCK = 0.4, // chance of a find after a breakfast; certain after three breakfasts without one
    GAP = 46, // how far behind he walks
    BED = 21; // the hour he falls asleep
  const me = {
    on: 'ship',
    room: null, // the name (k) of the room he is in
    x: 0,
    y: DECK,
    step: 0,
    pace: 0,
    way: 1,
    hop: 0,
    glow: 0,
    joy: 0,
    eat: 0,
    wait: 0,
    ask: 0,
    blink: 2,
    rest: 2,
    aim: null,
    seen: false,
    told: 0,
    cheer: 0,
    pulse: 0,
  };
  let trail = [],
    scene = 0, // seconds since the pot was touched
    quiet = 0;
  const S = () => DAY.state.pip,
    hungry = () => S().fed !== DAY.state.n,
    friend = () => S().st === 3,
    follows = () => friend() && !S().home,
    asleep = () => friend() && world.hour >= BED && !me.joy && !me.eat && !me.pace && !me.wait && !follows();
  const roomOf = k => ship.rooms.find(r => r.k === k),
    here = () => me.on === player.on && me.room === (player.room ? player.room.k : null);

  /* ---------- the pot ---------- */
  function pot() {
    for (const r of ship.rooms)
      if (DECOR.isRoom(r.t)) {
        const o = DECOR.list(r).find(o => o.i === 'pippot');
        if (o) return { r, o, x: DECOR.zone(r).x0 + o.x + DECOR.w(o) / 2 };
      }
    return null;
  }
  /* voyages from before Pip have no pot yet */
  function placePot() {
    if (pot()) return;
    const r = ship.rooms.find(r => r.t === 'greenhouse');
    if (r) DECOR.list(r).push({ i: 'pippot', x: 266, y: DECOR.FRONT });
  }
  const usePot = () => {
    const st = S().st;
    return st >= 2
      ? { s: 'Look inside the pot', act: 'look', f: () => toast(WRITING, 4.5) }
      : st === 1
        ? { s: 'Look under the pot', act: 'reach', f: open }
        : { s: 'An old pot', act: 'look', f: () => toast('Upside down, and heavier than it looks.') };
  };
  function open() {
    if (scene || S().st !== 1) return;
    scene = 0.001;
    SOUND.play('scratch');
  }
  function comeOut() {
    const p = pot();
    p.o.off = 1;
    S().st = 2;
    Object.assign(me, { on: 'ship', room: p.r.k, y: roomY(p.r), hop: 1, wait: 0 });
    me.x = spotBy(p);
    SOUND.play('pot');
    addDust(p.x, roomY(p.r), 6, 0.8);
    saveGame();
  }
  /* on the side of the pot where the hero is not */
  const spotBy = p => {
    const Z = DECOR.zone(p.r),
      side = player.room === p.r && player.x > p.x ? -1 : 1,
      fits = x => x > Z.x0 + Z.a + 16 && x < Z.x0 + Z.b - 16;
    return fits(p.x + side * 36) ? p.x + side * 36 : p.x - side * 36;
  };
  function play(dt) {
    const was = scene;
    scene += dt;
    const at = t => was < t && scene >= t;
    if (at(0.12)) SOUND.play('pot', { vol: 0.4, pitch: 1.3 });
    if (at(1.75)) comeOut();
    if (at(2.1)) SOUND.play('pip_click');
    if (at(2.9)) {
      scene = 0;
      DAY.open(
        `<h2>Under the old pot</h2><p>A crab, with a lantern on his back. It has gone out.</p><p>${WRITING}</p>`,
        null,
        'Hello, Pip',
      );
    }
  }

  /* ---------- with him ---------- */
  function greet() {
    const p = S(),
      n = DAY.state.n;
    player.dir = Math.sign(me.x - player.x) || player.dir;
    if (hungry() && DAY.has('kelp')) {
      DAY.take('kelp');
      p.fed = n;
      me.eat = 1.6;
      me.first = p.st === 2;
      SOUND.play('leaf');
    } else if (p.st === 2 || hungry()) {
      toast(HUNGRY[0]);
      SOUND.play('pip_sad');
      me.told = 1.6;
    } else {
      toast(STROKED[(me.n = (me.n || 0) + 1) % STROKED.length], 2.4);
      happy();
    }
    if (p.st === 3) {
      p.pet = n;
      me.ask = 6;
    }
    me.wait = 3;
    saveGame();
  }
  function happy() {
    me.joy = 1.3;
    me.hop = 1;
    SOUND.play('pip_click');
    for (let i = 0; i < 5; i++)
      addParticle({ x: me.x + (Math.random() - 0.5) * 20, y: me.y - 30, vx: (Math.random() - 0.5) * 24, vy: -22 - 20 * Math.random(), life: 0.9, r: 2, c: '#ffe59a', loc: me.on === 'ship' ? 1 : 0 }); // prettier-ignore
  }
  function fed() {
    if (!me.first) {
      toast('He eats it all.', 2.4);
      return happy();
    }
    me.first = false;
    S().st = 3;
    me.wait = 4;
    me.ask = 9;
    SOUND.play('pip_lamp');
    toast('He eats it all. Then, slowly, the lantern comes back.', 5);
    me.cheer = 1.5;
    saveGame();
  }
  /* what a tap on him, or E beside him, does */
  /* he holds something out: Pip takes it between two claws, turns it round, and hands it back. He is a crab of principles */
  const THINKS = {
    clam: 'Pip knocks on it, and waits politely. Nobody is home.',
    glass: 'He looks at you through it. One of his eyes is green now, and enormous.',
    feather: 'It tickles. He sneezes, and pretends that was the feather.',
    nut: 'He tries it on. It is much too small a house.',
    log: 'Pip lifts one end. He would like you to have seen that.',
    wood: 'He taps it twice. Ship’s wood. He approves.',
    scrap: 'Pip salutes it. Metal always gets a salute.',
    egg: 'He holds it very, very still. Somebody else’s child.',
    dew: 'It shines, and his lantern shines, and for a while nobody moves.',
    custard: 'He walks around it twice. It wobbles. He wobbles back.',
    mushroom: 'He stands under it. It is not raining, but one never knows.',
    dish: 'Both claws go up. Then he remembers his manners, and gives it back.',
    seed: 'He counts them. All there. He counts them again.',
    '': 'Pip turns it round, looks at the back, and hands it over again. It passes.',
  };
  const shown = k => ({
    s: `Show Pip the ${DAY.ITEMS[k].n.toLowerCase()}`,
    act: 'offer',
    aim: { x: me.x, y: me.y - 24 },
    f: () => {
      me.hop = 1;
      SOUND.play('pip_click');
      toast(THINKS[k] || THINKS[DAY.ITEMS[k].dish ? 'dish' : k.startsWith('s_') ? 'seed' : ''], 4);
    },
  });
  const doing = () => (friend() && BAG.held() && !(hungry() && DAY.has('kelp')) ? shown(BAG.held()) : petting());
  const petting = () => ({
    s: hungry() && DAY.has('kelp') ? 'Give Pip some kelp' : S().st === 2 ? 'Look at the crab' : 'Pet Pip',
    act: 'pet',
    aim: { x: me.x, y: me.y - 24 },
    f: greet,
  });
  function call() {
    me.wait = 6;
    const side = player.x < me.x ? -1 : 1,
      q = player.room && DECOR.frame(player.room);
    let x = me.x + side * 27;
    if (q && (x < q.x + 26 || x > q.x + q.w - 26)) x = me.x - side * 27;
    travel({
      ...(me.on === 'land' ? { land: x } : player.room ? { room: player.room, x, s: player.room.s } : { x, s: Math.max(0, floorAt(me.y)), y: DECK }), // prettier-ignore
      f: () => perform(doing()),
    });
  }
  /* is he, or what he found, at this point of the world? */
  const awake = () => S().st >= 2 && !scene && here();
  const at = (wx, y, slack = 6) => {
    if (!awake()) return false;
    const x = me.x + (me.on === 'ship' ? ship.x : 0);
    return Math.abs(wx - x) < 15 + slack && y > me.y - 31 - slack && y < me.y + 5 + slack;
  };
  /* right after a greeting: whether he comes along. Otherwise only when he wants something */
  function option() {
    if (!awake() || Math.abs(player.x - me.x) > 60 || Math.abs(player.y - me.y) > 12) return null;
    if (friend() && me.ask > 0 && me.on === 'ship' && (player.room || floorAt(me.y) >= 0))
      return {
        x: player.x,
        y: player.y,
        s: S().home ? 'Follow me' : 'Stay here',
        f: () => {
          me.ask = 0;
          if (S().home) {
            S().home = null;
            trail = [];
            toast('Pip comes along.', 2);
          } else {
            S().home = me.room ? { k: me.room, x: Math.round(me.x - DECOR.zone(roomOf(me.room)).x0) } : { k: 'deck', x: Math.round(me.x), y: me.y }; // prettier-ignore
            toast('Pip makes himself at home.', 2);
          }
          SOUND.play('pip_click');
          me.hop = 1;
          saveGame();
        },
      };
    return null;
  }
  /* the last thing the action key offers, so he is never in the way of a door or a stove */
  const nearby = () =>
    awake() && Math.abs(player.x - me.x) < 60 && Math.abs(player.y - me.y) < 12 && (S().st === 2 || BAG.held() || S().pet !== DAY.state.n || (hungry() && DAY.has('kelp'))) // prettier-ignore
      ? { ...doing(), x: player.x, y: player.y }
      : null;

  /* ---------- the morning ---------- */
  function dawn() {
    const p = S();
    if (p.st !== 3) return [];
    if (p.fed === DAY.state.n - 1 && !p.gift) {
      /* the first one always comes: it shows what breakfast is good for */
      if (!p.finds || p.dry >= 3 || Math.random() < LUCK) {
        p.gift = FINDS[(Math.random() * FINDS.length) | 0];
        p.finds = (p.finds || 0) + 1;
        p.dry = 0;
      } else p.dry = (p.dry || 0) + 1;
    }
    return p.gift ? [['pip', 'Pip left something by the bed.']] : [];
  }
  const giftAt = () => {
    if (!S().gift) return null;
    const r = ship.rooms.find(r => r.t === 'bedroom'),
      b = r && DECOR.bed(r);
    if (!r) return { room: null, x: 1040 + extW(), y: DECK };
    const Z = DECOR.zone(r);
    return { room: r.k, x: clamp(Z.x0 + (b ? b.x - 6 : 150), Z.x0 + 30, Z.x0 + Z.b - 30), y: roomY(r) };
  };
  const giftSeen = () => {
    const g = giftAt();
    return g && player.on === 'ship' && g.room === (player.room ? player.room.k : null) ? g : null;
  };
  function takeGift(g) {
    const k = S().gift;
    if (!k || DAY.crammed(k)) return;
    S().gift = null;
    FEEL.hit('pick', g.x, g.y - 8, { quiet: k !== 'mushroom' });
    DAY.gain(k, 1, g.x, g.y - 30, 1);
    happy();
    saveGame();
  }
  const giftDoing = g => ({ s: 'What did Pip leave?', act: 'pluck', aside: false, f: () => takeGift(g) });
  const giftNear = () => {
    const g = giftSeen();
    return g && Math.abs(player.x - g.x) < 30 && Math.abs(player.y - g.y) < 6 ? { ...giftDoing(g), x: player.x, y: player.y } : null; // prettier-ignore
  };
  function tapGift(x, y) {
    const g = giftSeen();
    if (!g || Math.abs(x - g.x) > 20 || y < g.y - 34 || y > g.y + 8) return false;
    travel({ room: player.room, s: Math.max(0, floorAt(g.y)), y: DECK, x: g.x + (player.x < g.x ? -18 : 18), f: () => {
      player.dir = Math.sign(g.x - player.x) || 1;
      perform(giftDoing(g));
    } }); // prettier-ignore
    return true;
  }

  /* ---------- where he goes ---------- */
  const beside = () => {
    const q = player.room && DECOR.frame(player.room);
    trail = [];
    Object.assign(me, { on: player.on, room: player.room ? player.room.k : null, y: player.y });
    me.x = player.x - player.dir * GAP;
    if (q) me.x = clamp(me.x, q.x + 20, q.x + q.w - 20);
    else if (me.on === 'ship') me.x = clamp(me.x, tail() + 14, bowX() - 14);
    if (Math.abs(me.x - player.x) < 24) me.x = player.x + player.dir * GAP;
  };
  /* over the gangplank they go together */
  const come = () => follows() && beside();
  /* put him where he belongs: at the start, after a night, after rooms were moved */
  function settle() {
    placePot();
    const p = S(),
      q = pot();
    trail = [];
    scene = 0;
    Object.assign(me, { pace: 0, wait: 0, ask: 0, eat: 0, joy: 0, aim: null, glow: p.st === 3 ? 1 : 0 });
    if (q) p.st >= 2 ? (q.o.off = 1) : delete q.o.off;
    if (p.st === 2 && q) Object.assign(me, { on: 'ship', room: q.r.k, x: spotBy(q), y: roomY(q.r) });
    if (p.st !== 3) return;
    if (p.home && p.home.k !== 'deck' && !roomOf(p.home.k)) p.home = null; // his room went into storage
    if (!p.home) return beside();
    const r = roomOf(p.home.k);
    Object.assign(me, r ? { on: 'ship', room: r.k, x: DECOR.zone(r).x0 + p.home.x, y: roomY(r) } : { on: 'ship', room: null, x: clamp(p.home.x, sternX + 14, bowX() - 14), y: p.home.y }); // prettier-ignore
    if (!r && !hasFloor(Math.max(0, floorAt(me.y)), me.x)) me.y = DECK;
  }
  /* nobody stands on a small friend: he moves to the free side */
  function stepAside(dt) {
    const d = me.x - player.x;
    me.pace = 0;
    if (Math.abs(d) > 30 || player.vx || !player.ground || Math.abs(me.y - player.y) > 3) return;
    const q = player.room && DECOR.frame(player.room),
      free = x =>
        q ? x > q.x + 20 && x < q.x + q.w - 20 : me.on === 'land' || hasFloor(Math.max(0, floorAt(me.y)), x);
    let side = Math.sign(d) || -player.dir;
    if (!free(player.x + side * 40)) side = -side;
    me.way = side;
    me.pace = 60;
    me.x += side * 60 * dt;
    trail = [];
  }
  /* he walks exactly where the hero walked: over ladders, through doors, along the quay. Over the gangplank: come() */
  function follow(dt) {
    const now = { on: player.on, room: player.room ? player.room.k : null, x: player.x, y: player.y },
      last = trail.at(-1);
    if (!last || last.on !== now.on || last.room !== now.room || Math.hypot(last.x - now.x, last.y - now.y) > 5) {
      if (last && last.on === now.on && Math.hypot(last.x - now.x, last.y - now.y) > 120) return beside(); // carried off: a new day, a jump in the sandbox
      trail.push(now);
    }
    /* he comes all the way when a door or a ladder is between them */
    const gap = me.on !== now.on || me.room !== now.room ? 0 : player.ground && Math.abs(me.y - player.y) > 3 ? 0 : GAP,
      far = trail.length * 5 - gap;
    if (far > 1400) return beside();
    if (me.wait > 0) return (me.pace = 0);
    if (far <= 0) return stepAside(dt);
    me.pace = clamp(far * 2.6, 40, 420);
    for (let go = me.pace * dt; go > 0 && trail.length * 5 > gap; ) {
      const q = trail[0];
      if (q.on !== me.on || q.room !== me.room) {
        Object.assign(me, q);
        trail.shift();
        continue;
      }
      const dx = q.x - me.x,
        dy = q.y - me.y,
        d = Math.hypot(dx, dy);
      if (Math.abs(dx) > 0.5) me.way = Math.sign(dx);
      if (d <= go) {
        me.x = q.x;
        me.y = q.y;
        trail.shift();
        go -= d || 0.01;
      } else {
        me.x += (dx / d) * go;
        me.y += (dy / d) * go;
        go = 0;
      }
    }
  }
  /* at home he strolls, comes to look when someone enters, and sleeps by his pot */
  function stroll(dt) {
    const near = here(),
      Z = me.room && DECOR.zone(roomOf(me.room)),
      a = Z ? Z.x0 + Z.a + 18 : sternX + 14,
      b = Z ? Z.x0 + Z.b - 18 : bowX() - 14,
      p = pot();
    if (!near) return void (me.seen = false);
    if (!me.seen) {
      me.seen = true;
      if (me.room && world.hour < BED) {
        me.aim = clamp(player.x + (me.x < player.x ? -40 : 40), a, b);
        me.hop = 1;
        SOUND.play('pip_click', { vol: 0.7 });
      }
    }
    if (me.wait > 0) return (me.pace = 0);
    if ((me.rest -= dt) < 0) {
      me.rest = 3 + 6 * Math.random();
      if (world.hour >= BED) me.aim = p && p.r.k === me.room ? spotBy(p) : null;
      else {
        const x = clamp(me.x + (Math.random() - 0.5) * 170, a, b);
        if (me.room || hasFloor(floorAt(me.y), x)) me.aim = x;
      }
    }
    const d = me.aim == null ? 0 : me.aim - me.x;
    me.pace = Math.abs(d) < 2 ? 0 : 46;
    if (!me.pace) return void (me.aim = null);
    me.way = Math.sign(d);
    me.x += me.way * Math.min(Math.abs(d), me.pace * dt);
  }
  function update(dt) {
    const p = S();
    for (const k of ['joy', 'wait', 'ask', 'told']) me[k] = Math.max(0, me[k] - dt);
    me.hop = Math.max(0, me.hop - dt * 3.4);
    me.blink = me.blink < 0 ? 1.5 + 4 * Math.random() : me.blink - dt;
    me.glow += ((p.st === 3 ? (asleep() ? 0.5 : 1) : 0) - me.glow) * Math.min(1, dt * 1.3);
    if (me.cheer > 0 && (me.cheer -= dt) <= 0) happy();
    if (scene) {
      if (player.room && pot()?.r === player.room) play(dt);
      else {
        scene = 0;
        if (p.st === 1) comeOut();
      }
    }
    if (p.st < 2) {
      const q = player.room && !scene && pot();
      if (!q || q.r !== player.room || !DAY.state.seen.harvest) return void (quiet = 0);
      if ((quiet += dt) < (p.st ? 2.8 : 0.9) || HERO.acting || (!p.st && trip)) return;
      quiet = 0;
      if (!p.st) {
        p.st = 1;
        toast('Something is scratching under the old pot.', 4);
        saveGame();
      }
      SOUND.play('scratch');
      FEEL.wobble(q.o, 0.6);
      return;
    }
    if (me.eat > 0) {
      const was = me.eat;
      me.eat -= dt;
      if (((was * 3) | 0) !== ((me.eat * 3) | 0)) SOUND.play('leaf', { vol: 0.5, pitch: 1.2 });
      if (me.eat <= 0) {
        me.eat = 0;
        fed();
      }
    }
    if (p.st === 3) p.home ? stroll(dt) : follow(dt);
    if (me.pace) {
      const was = me.step;
      me.step += dt * clamp(me.pace / 7, 7, 22);
      if (((was / 1.6) | 0) !== ((me.step / 1.6) | 0) && here())
        SOUND.play('pip_step', { vol: clamp(me.pace / 120, 0.5, 1) });
    }
    /* his lantern blinks when something you need drifts by */
    const want = p.st === 3 && me.on === 'ship' && !me.room && here() && DAY.wantedNear(760);
    if (want && want.id !== me.saw) {
      me.saw = want.id;
      me.pulse = 2.6;
      me.hop = 1;
      SOUND.play('pip_click');
    }
    me.pulse = Math.max(0, me.pulse - dt);
  }

  /* ---------- the picture ---------- */
  /* on img/pip.webp: which box; the point it turns around */
  const PARTS = { dark: [0, 20, 36], lit: [1, 20, 36], claw: [2, 9, 26], leg: [3, 10, 14], eye: [4, 20, 20] },
    BOX = 40,
    SIZE = 0.86;
  const part = (c, n, x, y, turn = 0, side = 1, k = 1) => {
    const [i, px, py] = PARTS[n];
    c.save();
    c.translate(x, y);
    c.scale(side * k, k);
    c.rotate(turn);
    c.drawImage(images.pip, i * BOX * 3, 0, BOX * 3, BOX * 3, -px, -py, BOX, BOX);
    c.restore();
  };
  const dot = (c, x, y, rx, ry, colour) => {
    c.fillStyle = colour;
    c.beginPath();
    c.ellipse(x, y, rx, ry, 0, 0, 7);
    c.fill();
  };
  /* the outline of a lid, for the left and the right eye: as seen from the line it hangs on */
  const LID = Object.fromEntries(
    [-1, 1].map(q => {
      const s = Math.sin(q * 0.42),
        k = Math.cos(q * 0.42),
        P = Array.from({ length: 73 }, (_, i) => {
          const t = (i / 72) * 2 * Math.PI + 0.5 * Math.PI, // from below, once round
            a = 3.2 * Math.cos(t),
            b = 3.5 * Math.sin(t) + 1.1;
          return [a * k + b * s, b * k - a * s];
        });
      return [q, P.filter(p => p[1] <= 0)];
    }),
  );
  function eyes(c, y, look, mood, up = 0) {
    for (const q of [-1, 1]) {
      const x = q * 4.7,
        e = y - 8 - up;
      part(c, 'eye', x, y - up, 0, q);
      if (mood === 'shut' || mood === 'glad') {
        dot(c, x, e, 3.1, 3.4, '#c9665a');
        c.strokeStyle = '#4a2030';
        c.lineWidth = 1;
        c.lineCap = 'round';
        c.beginPath();
        if (mood === 'glad') c.arc(x, e + 1.2, 2, Math.PI * 1.12, Math.PI * 1.88);
        else c.arc(x, e - 0.8, 2.1, Math.PI * 0.12, Math.PI * 0.88);
        c.stroke();
      } else {
        dot(c, x + look * 1.2, e + (mood === 'sad' ? 0.9 : 0.2), 1.75, 2.05, '#2a1a22');
        dot(c, x + look * 1.2 + 0.7, e - 0.7, 0.6, 0.6, '#fffaf0');
        if (mood === 'sad') {
          /* heavy lids: the part of the eye above a slanted line */
          c.save();
          c.translate(x, e - 1.1);
          c.rotate(q * 0.42);
          c.fillStyle = '#c9665a';
          c.beginPath();
          LID[q].forEach(([a, b], i) => (i ? c.lineTo(a, b) : c.moveTo(a, b)));
          c.fill();
          const [l, r] = [LID[q][0][0], LID[q][LID[q].length - 1][0]];
          c.fillStyle = '#4a2030';
          c.fillRect(Math.min(l, r), -0.5, Math.abs(r - l), 0.7);
          c.restore();
        }
      }
    }
  }
  function drawPip(c) {
    const walk = me.pace ? 1 : 0,
      s = me.step,
      hop = Math.sin(Math.min(1, me.hop) * Math.PI) * 9 * (calm ? 0.3 : 1),
      sleep = asleep(),
      breath = calm ? 0 : Math.sin(time * (sleep ? 1.4 : 2.4)) * 0.35,
      look = clamp((player.x - me.x) / 40, -1, 1),
      sad = S().st === 2 || (hungry() && (world.hour > 12 || me.told > 0)),
      mood = sleep || (me.blink < 0.11 && !me.joy) ? 'shut' : me.joy > 0 || me.eat > 0 ? 'glad' : sad ? 'sad' : 'up',
      raise =
        me.joy > 0
          ? -0.55 - 0.3 * Math.sin(time * 22)
          : me.eat > 0
            ? -0.1
            : sleep || sad
              ? 0.5
              : 0.08 * Math.sin(time * 1.9);
    c.globalAlpha = 0.26 * (1 - hop / 20);
    dot(c, me.x, me.y + 0.6, 14, 2.2, '#20130a');
    c.globalAlpha = 1;
    c.save();
    c.translate(me.x, me.y - hop);
    c.scale(SIZE, SIZE);
    /* six legs, in two groups that take turns */
    for (const q of [-1, 1])
      for (let i = 2; i >= 0; i--) {
        const w = walk * Math.sin(s + i * 2.1 + (q > 0 ? 1 : 0));
        part(
          c,
          'leg',
          q * (9 - i * 2.6),
          -9 - Math.max(0, w) * 2.4 + (sleep ? 1 : 0),
          w * 0.3 * me.way * q + i * 0.16 + hop * 0.03,
          q,
          0.94,
        );
      }
    c.translate(0, (sleep ? 1.6 : 0) - 1 - Math.abs(Math.sin(s)) * walk * 1.3 + breath);
    c.rotate(walk * 0.05 * Math.sin(s));
    for (const q of [-1, 1]) part(c, 'claw', q * 9.6, -9 + breath, raise + walk * 0.12 * Math.sin(s + q), q, 0.94);
    part(c, 'dark', 0, 0);
    const flash = me.pulse > 0 ? 0.5 + 0.5 * Math.cos(me.pulse * 14) : 1;
    c.globalAlpha = clamp(me.glow * flash, 0, 1);
    if (c.globalAlpha > 0.01) part(c, 'lit', 0, 0);
    c.globalAlpha = 1;
    eyes(c, -11.4, look, mood, mood === 'up' ? 0.5 + breath : mood === 'shut' && sleep ? -2 : 0);
    if (me.eat > 0) DAY.pic(c, 'kelp', 0, -4, 15 * Math.min(1, me.eat));
    c.restore();
  }
  /* the pot lifts on one side, two eyes look out, and it tips over */
  function drawPot(c) {
    const p = pot();
    if (!p) return;
    const x = p.x,
      y = DECOR.zone(p.r).y0 - p.o.y,
      w = DECOR.w(p.o),
      h = DECOR.h(p.o),
      lift = smooth(scene / 0.4) * 0.44 + smooth((scene - 1.5) / 0.25) * 0.75,
      look = scene < 0.7 ? 0 : scene < 1.05 ? -1 : 1,
      side = player.x > p.x ? -1 : 1; // it opens on the side where the hero is not
    c.save();
    c.translate(x, y);
    c.scale(side, 1);
    c.translate(-x, -y);
    c.fillStyle = '#1f141c';
    c.globalAlpha = clamp((1.72 - scene) / 0.16, 0, 1);
    c.beginPath();
    c.moveTo(x - w * 0.46, y - 1);
    c.lineTo(x + w * 0.44, y - 1);
    c.lineTo(x + w * 0.42, y - 1 - w * Math.min(0.44, lift) * 0.9);
    c.fill();
    if (scene > 0.35 && scene < 1.55) {
      c.save();
      c.clip(); // only what the dark shows
      c.translate(x + 7.5, y + 1.6);
      c.scale(0.66, 0.66);
      eyes(c, -1.5, look, scene > 1.12 && scene < 1.24 ? 'shut' : 'up');
      c.restore();
    }
    c.globalAlpha = 1;
    c.save();
    c.translate(x - w * 0.47, y);
    c.rotate(-lift);
    DECOR.one(c, { x0: 0, y0: 0 }, { i: 'pippot', x: -w * 0.03, y: 0 });
    c.restore();
    c.restore();
  }
  /* where: 'land', 'deck', or the open room */
  /* what draw() would fill: [x0, y0, x1, y1], or null when there is nothing of him; and whether he moves now */
  function box(where) {
    const room = where.k || null,
      on = where === 'land' ? 'land' : 'ship',
      g = on === 'ship' && giftAt(),
      B = [];
    if (room && scene && scene < 1.75) {
      const f = DECOR.frame(where);
      B.push([f.x, f.y, f.x + f.w, f.y + f.h]);
    }
    if (g && g.room === room) B.push([g.x - 24, g.y - 38, g.x + 24, g.y + 6]);
    if (S().st >= 2 && me.on === on && me.room === room) B.push([me.x - 34, me.y - 56, me.x + 34, me.y + 8]);
    return B.length ? [0, 1, 2, 3].map(i => Math[i < 2 ? 'min' : 'max'](...B.map(b => b[i]))) : null;
  }
  const lively = () =>
    !!(me.pace || me.hop || me.joy > 0 || me.eat > 0 || me.blink < 0.2 || (scene > 0 && scene < 1.75));
  function draw(c, where) {
    const room = where.k || null,
      on = where === 'land' ? 'land' : 'ship';
    if (room && scene && scene < 1.75) drawPot(c);
    const g = on === 'ship' && giftAt();
    if (g && g.room === room) {
      DAY.pic(c, S().gift, g.x, g.y - 13, 30);
      DAY.glint(c, g.x + 11, g.y - 24, time);
    }
    if (S().st >= 2 && me.on === on && me.room === room) drawPip(c);
  }
  /* his light after dark: [x, y, how far], x on the boat or in the world */
  const light = (on, room) =>
    S().st === 3 && me.glow > 0.05 && me.on === on && me.room === room
      ? [me.x, me.y - 24, 66 * (0.55 + 0.45 * me.glow)]
      : null;

  const goal = () =>
    S().st === 1 && pot()
      ? 'Look under the old pot in the greenhouse'
      : S().st === 2 && pot()
        ? DAY.has('kelp')
          ? 'Give Pip the kelp'
          : 'Find something for Pip to eat · kelp 0/1'
        : '';
  return {
    me,
    update,
    draw,
    light,
    settle,
    come,
    box,
    lively,
    dawn,
    goal,
    at,
    call,
    option,
    nearby,
    giftNear,
    tapGift,
    usePot,
    /* while the pot is opening it is drawn here, not with the furniture */
    get opening() {
      return scene > 0 && scene < 1.75;
    },
    /* the whole moment, until its page is there: nothing else is offered */
    get showing() {
      return scene > 0;
    },
  };
})();
