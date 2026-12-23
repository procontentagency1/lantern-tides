/* The little park at the east end of the quay: two swings, a fountain, a ship on dry land, a draughts table, and a flower bed that belongs to everybody.
   Painted by art/kit/park.py. Nothing here can fail and nothing must be done; most of it is nicer with somebody beside him (together, below).
   The townspeople use the same things: a spot in ROUTINE (js/town-life.js) says { swing: 0 or 1 } or { ship: 'wheel' or 'bow' }. */
'use strict';
const PARK = (() => {
  const X = { arch: 2142, fountain: 2215, bed: 2330, table: 2432, tree: 2655, ship: 2850 }, // as in art/kit/park.py
    GROUND = 579,
    S = () => (DAY.state.park ??= {}),
    today = () => DAY.state.n,
    say = (s, x, y = 440) => (speech = { x, y, s, t: Math.max(4, 1.7 + s.length * 0.052) }),
    near = () => camera.x > X.arch - 1400 && camera.x < X.ship + 1500;

  /* ---------- the swings ---------- */
  const SWINGS = [X.tree - 100, X.tree + 100].map(x => SWING.add({ x, top: GROUND - 186, seat: 24, most: 0.48 }));
  const rider = q => q.who && q.who !== 'hero' && PEOPLE.who(q.who),
    BEHIND = 50; // from there he pushes
  const PUSH = {
    kiki: [
      'Higher! I can nearly see Tuesday!',
      'That was a small one. Again!',
      'You push like an engine. A good engine.',
    ],
    bas: ['I am a bird now. A slow one.', 'Not too high. The Admiral gets dizzy.', 'If I let go, do I land in the sea? I will not let go.'], // prettier-ignore
  };
  const push = q => {
    const p = rider(q);
    if (!p) return;
    q.v += q.v > -0.2 ? 0.55 : 0.2;
    SOUND.play('cast', { vol: 0.6, pitch: 1.05 });
    if (Math.random() < 0.5 || p.fun !== today()) PEOPLE.speak(p, PUSH[p.id]?.[Math.floor(Math.random() * 3)] || 'Oh! Well. Once more, then.'); // prettier-ignore
    p.fun = today();
    together(p);
  };

  /* ---------- the ship on dry land ---------- */
  const HIGH = GROUND - 62, // where one stands on her deck
    LADDER = X.ship + 7.5,
    DECKS = [X.ship + 22, X.ship + 118],
    WHEEL = X.ship + 80, // his feet, the wheel before him
    LANDS = X.ship + 198;
  /* the slide, from the edge of the deck to the sand */
  const WAY = [[118, -62], [130, -62], [140, -60], [150, -52], [186, -9], [192, -4], [200, -1], [240, 6]].map(([x, y]) => [X.ship + x, GROUND + y]); // prettier-ignore
  function slideAt(x) {
    let i = 1;
    while (i < WAY.length - 1 && WAY[i][0] < x) i++;
    const [[a, b], [c, d]] = [WAY[i - 1], WAY[i]],
      k = clamp((x - a) / (c - a), 0, 1);
    return { y: b + (d - b) * k, turn: Math.atan2(d - b, c - a) };
  }
  /* where his feet lie when he sits at x, legs of this length: { x, u } from there */
  function feetAt(x, long = 31) {
    const y = slideAt(x).y;
    let a = x;
    while (Math.hypot(a - x, slideAt(a).y - y) < long && a < x + long) a += 0.5;
    return { x: a - x, u: y - slideAt(a).y };
  }
  /* one step down the slide for whoever q is ({ x, v }). true: he has arrived */
  function glide(q, dt) {
    const at = slideAt(q.x);
    q.v = Math.min(190, Math.max(q.v, 45) + (60 + 330 * Math.sin(at.turn)) * dt);
    q.x += q.v * Math.cos(at.turn) * dt;
    q.y = slideAt(q.x).y;
    return q.x >= LANDS;
  }
  let me = null; // the hero on her: { leg: 'up', 'deck', 'down', 'slide' }
  const aloft = () => !!me && player.on === 'land';
  function board() {
    stopTrip();
    me = { leg: 'up', v: 0 };
    Object.assign(player, { x: LADDER, dir: 1, vx: 0, vy: 0, st: 'climb' });
  }
  function off() {
    if (player.st === 'climb' || player.st === 'wheel') player.st = 'walk';
    if (HERO.doing === 'slide') HERO.cancel();
    me = null;
  }
  const slide = () => {
    me = { leg: 'slide', v: 40 };
    Object.assign(player, { st: 'walk', dir: 1, vx: 0, x: Math.max(player.x, WAY[0][0]) });
    HERO.act('slide');
    HERO.s.slope = feetAt(player.x);
    SOUND.play('cast', { vol: 0.5, pitch: 0.7 });
  };
  /* js/update.js asks before he walks. true: this step belongs to the ship */
  function step(dt, ax) {
    if (!me) return false;
    if (player.on !== 'land' || Math.abs(player.x - X.ship - 100) > 160) return (off(), false);
    if (me.leg === 'up' || me.leg === 'down') {
      const d = me.leg === 'up' ? -1 : 1;
      player.x = lerp(player.x, LADDER, Math.min(1, dt * 11));
      player.y = clamp(player.y + d * 78 * dt, HIGH, DECK);
      if (player.y === HIGH && d < 0) {
        me.leg = 'deck';
        Object.assign(player, { st: 'walk', x: DECKS[0] + 2 });
        landOn(HIGH);
      } else if (player.y === DECK && d > 0) {
        off();
        landOn(DECK);
      }
      return true;
    }
    if (me.leg === 'slide') {
      me.x = player.x;
      const there = glide(me, dt);
      HERO.s.slope = feetAt(me.x);
      Object.assign(player, { x: me.x, y: me.y, vx: 0, vy: 0, ground: true, jumps: 0 });
      if (!there) return true;
      off();
      landOn(DECK);
      player.vx = 90;
      addDust(player.x, DECK, 5, 0.9);
      SOUND.play('land', { vol: 0.5 });
      return true;
    }
    if (player.st === 'wheel' && (ax || pressed.jump)) player.st = 'walk';
    if (!ax || !player.ground) return false;
    if (ax > 0 && player.x >= DECKS[1] - 1) return (slide(), true);
    if (ax < 0 && player.x <= DECKS[0] + 1) {
      me = { leg: 'down', v: 0 };
      Object.assign(player, { st: 'climb', dir: 1, vx: 0, ground: false });
      return true;
    }
    return false;
  }
  const floor = () => (me?.leg === 'deck' && player.on === 'land' ? HIGH : DECK),
    bounds = q => (me?.leg === 'deck' ? [DECKS[0] - 14, DECKS[1] + 14] : q); // js/update.js keeps 14 from every end
  const CRY = ['Land ho! It is a bench.', 'Hard to starboard! Mind the tulips.', 'Steady as she goes. She goes very steadily.', 'Full speed! The harbor does not move an inch. Excellent.', 'A whale! No. That is Otto with a crate.']; // prettier-ignore
  const CREW = {
    kiki: ['You are crew now. Crew pulls the ropes. We have no ropes. Easy job!', 'First mate, more wind!'],
    bas: ['Aye aye. I practised that. Aye aye.', 'You can be the lookout. Look out!'],
  };
  function cry() {
    say(CRY[(today() + (S().cry = (S().cry || 0) + 1)) % CRY.length], player.x, 366);
    SOUND.play('horn', { vol: 0.35, pitch: 1.4 });
    const q = PEOPLE.lives.find(q => q.high > 50 && q.st === 'stay');
    if (!q) return;
    later = { t: 3.4, f: () => PEOPLE.speak(q, CREW[q.id]?.[S().cry % 2] || 'Aye!') };
    together(q);
  }
  let later = null; // an answer, after a moment

  /* ---------- the fountain ---------- */
  const RIM = 30,
    SEATS = [
      { x: X.fountain - 27, h: RIM, dir: -1 },
      { x: X.fountain + 29, h: RIM, dir: 1 },
      { x: X.table - 43, h: 31, dir: 1, table: 1 },
      { x: X.table + 43, h: 31, dir: -1, table: 1 },
    ],
    taken = s => PEOPLE.lives.some(q => q.st !== 'in' && q.spot && !q.spot.house && Math.abs(q.spot.x - s.x) < 14 && Math.abs(q.x - s.x) < 60); // prettier-ignore
  function sit(s) {
    stopTrip();
    Object.assign(player, { x: s.x, dir: s.dir, vx: 0 });
    HERO.s.seat = s.h;
    seatTarget = 0;
    sitTime = 0;
    HERO.act('sit');
    SOUND.play('chair', { vol: 0.6 });
  }
  function wash() {
    SOUND.play('splash', { vol: 0.35, pitch: 1.3 });
    for (let i = 0; i < 9; i++) addParticle({ x: X.fountain - 46, y: GROUND - 30, vx: -40 + Math.random() * 60, vy: -40 - Math.random() * 60, g: 260, life: 0.7, r: 1.6, c: '#dff6ff', loc: 0 }); // prettier-ignore
    if (S().wash === today()) return say('Cold again. It was a good idea the first time, too.', X.fountain - 60);
    S().wash = today();
    DAY.state.energy = Math.min(DAY.ENERGY, DAY.state.energy + 3);
    toast('Awake now. 3 energy.');
    updateHud();
    saveGame();
  }
  const fleet = []; // paper boats in the great bowl: { a: where on the ring, c: colour }
  function fold() {
    if (S().boat === today()) return say('It has found the current. Round and round, like the best days.', X.fountain);
    S().boat = today();
    SOUND.play('page');
    say('One sheet, four folds. She floats.', X.fountain);
    const q = PEOPLE.lives.find(q => q.id === 'bas' && PEOPLE.outside(q) && Math.abs(q.x - X.fountain) < 130);
    if (q) {
      later = { t: 3.6, f: () => PEOPLE.speak(q, 'Two ships make a fleet! The Admiral says you may stay.') };
      together(q);
    }
    saveGame();
  }

  /* ---------- everybody's bed ---------- */
  const NEEDS = [1, 2, 4, 6]; // days of water until it looks like bloom_1, 2, 3, 4
  const stage = () => NEEDS.filter(n => (S().bed || 0) - (S().wet === today() ? 1 : 0) >= n).length;
  const GROWS = [
    'Good dark earth, and a sign: “Everybody’s. Please water.”',
    'Green noses, a whole row of them.',
    'The first ones are open. Somebody has counted them in chalk: seven.',
    'It has stopped being a bed. It is a crowd.',
    'There is hardly room for the bees.',
  ];
  function water() {
    S().wet = today();
    S().bed = (S().bed || 0) + 1;
    SOUND.play('pour', { vol: 0.7 });
    if (S().bed === 1) toast('Everybody’s bed. A little water each day, and see what comes up.');
    const q = PEOPLE.lives.find(q => q.id === 'ivy' && PEOPLE.outside(q) && Math.abs(q.x - X.bed) < 130);
    if (q) {
      PEOPLE.speak(q, 'Look at that. They stand up straighter when it is you.');
      together(q);
    }
    saveGame();
  }
  const ripe = () => stage() === 4 && today() - (S().cut ?? -9) >= 2;
  function cut() {
    if (DAY.crammed('posy')) return;
    S().cut = today();
    DAY.gain('posy', 1, X.bed + 10, GROUND - 40, 0);
    DAY.state.seen.posy ??= (toast('A posy. Somebody on the quay would like that.'), 1);
    saveGame();
  }
  /* Ivy shares what they grew together: once in three days, when the hero speaks to her beside the bed. true: she did */
  function shares(q) {
    if (q.id !== 'ivy' || stage() < 3 || Math.abs(q.x - X.bed) > 90 || today() - (S().ivy ?? -9) < 3 || DAY.has('posy') > 98) return false; // prettier-ignore
    S().ivy = today();
    PEOPLE.greet(q);
    PEOPLE.speak(q, 'You carried the water, so you carry some of these. That is how a bed works.', 5);
    DAY.gain('posy', 1, q.x, DECK - 60, 0);
    saveGame();
    return true;
  }

  /* ---------- draughts: one small puzzle a day ---------- */
  /* six by six, only the dark squares. One of the light pieces can jump over all three dark ones, one after the other, in any direction */
  const dice = n => () => {
    n = (n + 0x6d2b79f5) | 0;
    let t = Math.imul(n ^ (n >>> 15), 1 | n);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const jumps = (B, at) => {
    const L = [],
      r = Math.floor(at / 6),
      c = at % 6;
    for (const [a, b] of [
      [-1, -1],
      [-1, 1],
      [1, -1],
      [1, 1],
    ]) {
      // prettier-ignore
      const r2 = r + 2 * a,
        c2 = c + 2 * b;
      if (r2 < 0 || r2 > 5 || c2 < 0 || c2 > 5) continue;
      const over = at + a * 6 + b,
        to = r2 * 6 + c2;
      if (B[over] === 2 && !B[to]) L.push({ over, to });
    }
    return L;
  };
  /* every way to take what can be taken, from one square: lists of the squares he lands on */
  function chains(B, at) {
    const L = jumps(B, at);
    if (!L.length) return [[]];
    return L.flatMap(({ over, to }) => {
      const N = [...B];
      N[at] = N[over] = 0;
      N[to] = 1;
      return chains(N, to).map(q => [to, ...q]);
    });
  }
  const SQUARES = [...Array(36).keys()].filter(i => (Math.floor(i / 6) + (i % 6)) % 2);
  /* a pack of a hundred and sixty, no two alike; a new one from the pack every day */
  const PACK = [],
    d = dice(1804),
    pick = L => L[Math.floor(d() * L.length)];
  function puzzle(n) {
    n %= 160;
    while (PACK.length <= n) {
      const q = deal();
      if (!PACK.some(o => o.key === q.key)) PACK.push(q);
    }
    return PACK[n];
  }
  function deal() {
    for (;;) {
      /* first the answer: three jumps from somewhere, then what stands in between, and two light pieces too many */
      const B = Array(36).fill(0),
        from = pick(SQUARES);
      let at = from;
      for (let i = 0; i < 3; i++) {
        const [a, b] = pick([[-1, -1], [-1, 1], [1, -1], [1, 1]]), // prettier-ignore
          r = Math.floor(at / 6) + 2 * a,
          c = (at % 6) + 2 * b;
        if (r < 0 || r > 5 || c < 0 || c > 5) break;
        B[at + a * 6 + b] = 2;
        at = r * 6 + c;
      }
      const mine = [from, pick(SQUARES), pick(SQUARES)];
      for (const i of mine) B[i] ||= 1;
      if (B.filter(q => q === 2).length !== 3 || B.filter(q => q === 1).length !== 3) continue;
      const all = mine.flatMap(at => chains(B, at).map(way => ({ at, way }))),
        whole = all.filter(q => q.way.length === 3);
      if (whole.length === 1 && all.some(q => q.way.length && q.way.length < 3))
        return { B, key: B.join(''), ...whole[0] };
    }
  }
  let game_ = null; // { n, B, at: the chosen piece, moving: it has jumped already }
  const fresh = () => (game_ = { n: today(), B: [...puzzle(today()).B], at: null, moving: false });
  const MATES = {
    edda: ['Hm. That took me until lunch.', 'You looked before you touched. Somebody raised you.'],
    otto: ['Ha! Hop, hop, hop! Like Kiki on the stairs!', 'I never saw that one coming, and I set it up!'],
  };
  const partners = () => PEOPLE.lives.filter(q => PEOPLE.outside(q) && q.st === 'stay' && Math.abs(q.x - X.table) < 70);
  function draughts() {
    if (game_?.n !== today()) fresh();
    const G = game_,
      left = G.B.filter(q => q === 2).length,
      can = G.at == null ? [] : jumps(G.B, G.at).map(q => q.to),
      stuck = G.moving && !can.length && left,
      done = !left;
    const word = done
      ? 'All three. The board is quiet and rather impressed.'
      : stuck
        ? 'No jump from here. Another way round, perhaps.'
        : G.moving
          ? 'And on. The same piece jumps again.'
          : G.at != null
            ? 'Now the empty square behind a dark one.'
            : 'One light piece can jump over all three dark ones, one after the other, forwards or backwards.';
    openPanel(
      `<h2>Today’s puzzle</h2><div class="draughts"><div class="board" role="grid">${G.B.map((q, i) => {
        const dark = SQUARES.includes(i),
          to = can.includes(i);
        return dark
          ? `<button data-a="${i}" class="sq${q ? ' p' + q : ''}${i === G.at ? ' on' : ''}${to ? ' to' : ''}" aria-label="${['empty', 'light piece', 'dark piece'][q]}, row ${Math.floor(i / 6) + 1}, column ${(i % 6) + 1}">${q ? '<i></i>' : ''}</button>`
          : '<b></b>';
      }).join('')}</div><div class="side"><p>${word}</p><div class="planks">${done ? DAY.btn('close', 'Good game', false, true) : DAY.btn('again', 'Set them up again', !G.moving, !!stuck)}</div></div></div>`, // prettier-ignore
      a => {
        if (a === 'close') return closeModal();
        if (a === 'again') return (fresh(), SOUND.play('wood', { vol: 0.5 }), draughts());
        const i = +a;
        if (can.includes(i)) {
          const { over } = jumps(G.B, G.at).find(q => q.to === i);
          G.B[G.at] = G.B[over] = 0;
          G.B[i] = 1;
          G.at = i;
          G.moving = true;
          SOUND.play('wood', { vol: 0.8, pitch: 1.1 + 0.12 * (3 - left) });
          if (!G.B.includes(2)) won();
        } else if (G.B[i] === 1 && !G.moving) {
          G.at = i;
          SOUND.play('tap');
        }
        draughts();
      },
    );
  }
  function won() {
    SOUND.play('goal');
    if (S().won === today()) return;
    S().won = today();
    S().wins = (S().wins || 0) + 1;
    const L = partners();
    for (const q of L) together(q);
    if (L[0]) later = { t: 0.4, f: () => PEOPLE.speak(L[0], MATES[L[0].id]?.[S().wins % 2] || 'Well jumped.') };
    saveGame();
  }
  const play = s => {
    if (s) sit(s);
    draughts();
  };

  /* ---------- together ---------- */
  /* to enjoy something beside somebody counts like a warm word: once a day for each (js/friends.js) */
  const together = q => FRIENDS.share(q);
  let since = 0;
  function company(dt) {
    const rides = SWING.mine(),
      rests = HERO.doing === 'sit' && !INDOORS.now();
    if (player.on !== 'land' || !(rests || (me && player.st === 'wheel'))) return void (since = 0);
    if ((since += dt) < 3) return;
    since = 0;
    for (const q of PEOPLE.lives)
      if (
        q.st === 'stay' &&
        (rides ? q.spot.swing != null : me ? q.high > 50 : q.spot.seat && q.spot.swing == null) &&
        Math.abs(q.x - player.x) < (rides ? 320 : 110) &&
        together(q)
      )
        // prettier-ignore
        return;
  }

  /* ---------- what one can do, and where he goes for it ---------- */
  const look = (x, s, w) => ({ x, s, f: () => say(w, x) });
  function spots() {
    if (me)
      return [
        { x: WHEEL, s: player.st === 'wheel' ? 'Call out' : 'Take the wheel', far: 18, f: () => {
          if (player.st === 'wheel') return cry();
          Object.assign(player, { st: 'wheel', x: WHEEL, dir: 1, vx: 0 });
          SOUND.play('wood', { vol: 0.4 });
        } }, // prettier-ignore
        { x: DECKS[1], s: 'Down the slide', far: 16, f: slide },
        { x: DECKS[0], s: 'Climb down', far: 14, f: () => ((me = { leg: 'down', v: 0 }), Object.assign(player, { st: 'climb', dir: 1, vx: 0, ground: false })) }, // prettier-ignore
      ];
    const L = [
      look(X.arch - 26, 'Smell the roses', 'Rose, and salt, and a little of Rosa’s mint from down the quay.'),
      { x: X.fountain - 66, s: 'Wash your face', act: 'pluck', from: 1, aim: { x: X.fountain - 46, y: GROUND - 28 }, f: wash }, // prettier-ignore
      { x: X.fountain, s: S().boat === today() ? 'Watch the paper boat' : 'Fold a paper boat', act: S().boat === today() ? null : 'pluck', from: 1, aim: { x: X.fountain + 14, y: GROUND - 26 }, f: fold }, // prettier-ignore
      S().wet === today() ? look(X.bed - 36, 'Look at the flower bed', GROWS[stage()]) : { x: X.bed - 36, s: 'Water everybody’s flowers', act: 'water', from: 1, aim: { x: X.bed - 8, y: GROUND - 14 }, f: water }, // prettier-ignore
      ripe() ? { x: X.bed + 34, s: 'Cut a posy', act: 'pluck', from: -1, aim: { x: X.bed + 14, y: GROUND - 16 }, f: cut } : look(X.bed + 34, 'Look at the flower bed', GROWS[stage()]), // prettier-ignore
      look(X.tree, 'Look up into the wisteria', 'It hums. There are more bees up there than people in this town.'),
      { x: LADDER, s: 'Climb aboard', far: 24, f: board },
    ];
    for (const s of SEATS)
      if (!taken(s)) L.push(s.table ? { x: s.x, s: 'Play draughts', far: 24, f: () => play(s) } : { x: s.x, s: 'Sit on the rim', far: 13, f: () => sit(s) }); // prettier-ignore
    if (SEATS.filter(s => s.table).every(taken)) L.push({ x: X.table, s: 'Look over the board', far: 26, f: () => play() }); // prettier-ignore
    for (const q of SWINGS) {
      const p = rider(q);
      if (p) L.push({ x: q.x - BEHIND, s: 'Push ' + p.name, far: 30, act: 'shove', from: 1, f: () => push(q) });
      else if (!q.who && !claimed(q)) L.push({ x: q.x, s: 'Sit on the swing', f: () => SWING.sit(q) });
    }
    return L;
  }
  const claimed = q => PEOPLE.lives.some(p => p.spot && p.spot.swing === SWINGS.indexOf(q) && p.st === 'walk' && Math.abs(p.x - q.x) < 60); // prettier-ignore
  const on = x => x > X.arch - 60 && x < X.ship + 340;
  function option(x) {
    if (!on(x) || me?.leg === 'slide') return null;
    if (SWINGS.includes(SWING.mine())) return { s: 'Higher', far: 0, f: () => SWING.push() };
    if (HERO.doing === 'sit') {
      const s = SEATS.find(s => s.table && Math.abs(s.x - x) < 3);
      return s ? { s: 'Play draughts', far: 0, f: draughts } : null;
    }
    const o = spots()
      .filter(o => Math.abs(o.x - x) < (o.far || 22))
      .sort((a, b) => Math.abs(a.x - x) - Math.abs(b.x - x))[0];
    return o && { s: o.s, far: Math.abs(o.x - x), act: o.act, aim: o.aim, f: o.f, pre: o.from ? () => ((player.dir = o.from), true) : undefined }; // prettier-ignore
  }
  /* a finger on a thing: where he goes */
  function target(x, y) {
    if (!on(x) || y > DECK + 8) return;
    const hit = (a, b, top) => x > a && x < b && y > top;
    if (me) return x > X.ship + 84 && x < X.ship + 118 && y > 440 ? WHEEL : x > X.ship + 118 && x < X.ship + 210 ? LANDS : undefined; // prettier-ignore
    if (hit(X.ship - 10, X.ship + 200, 380)) return LADDER;
    for (const q of SWINGS) if (hit(q.x - 30, q.x + 30, 420)) return rider(q) ? q.x - BEHIND : q.x;
    if (hit(X.fountain - 58, X.fountain + 58, 480)) return y < 545 ? X.fountain - 66 : [X.fountain - 27, X.fountain, X.fountain + 29].sort((a, b) => Math.abs(a - x) - Math.abs(b - x))[0]; // prettier-ignore
    if (hit(X.bed - 54, X.bed + 54, 520))
      return X.bed + (ripe() && S().wet === today() ? 34 : ripe() && x > X.bed ? 34 : -36);
    if (hit(X.table - 58, X.table + 58, 530)) {
      const s = SEATS.filter(s => s.table && !taken(s)).sort((a, b) => Math.abs(a.x - x) - Math.abs(b.x - x))[0];
      return s ? s.x : X.table;
    }
    if (hit(X.tree - 30, X.tree + 30, 430)) return X.tree;
    if (hit(X.arch - 46, X.arch + 40, 410) && y < 520) return X.arch - 26;
  }
  /* a finger on something that moves: true when it was meant */
  function tap(x, y) {
    const q = SWING.mine();
    if (q && SWINGS.includes(q) && Math.abs(x - q.x) < 110 && y > 380) return SWING.push();
    if (player.st === 'wheel' && Math.abs(x - X.ship - 95) < 34 && y > 420 && y < HIGH + 6) return (cry(), true);
    return false;
  }

  function update(dt) {
    if (me && (player.on !== 'land' || Math.abs(player.x - X.ship - 100) > 160)) off();
    if (later && (later.t -= dt) <= 0) {
      const { f } = later;
      later = null;
      f();
    }
    company(dt);
  }

  /* ---------- how it looks ---------- */
  const P = TOWN_ART.harbour.parts;
  /* what stands still or moves only once in a while: painted with the quay */
  function draw(c, L, R, T) {
    if (R < X.arch || L > X.ship + 300) return;
    const n = stage();
    if (n && X.bed + 60 > L && X.bed - 60 < R) {
      const [x0, y0, x1, y1] = P['bloom_' + n];
      c.drawImage(images['town_bloom_' + n], X.bed + x0, GROUND + y0, x1 - x0, y1 - y0);
      if (ripe() && player.on === 'land') DAY.glint(c, X.bed + 14, GROUND - 46, T);
    }
    pieces(c, T);
    for (const q of SWINGS) if (!q.who && !q.a) SWING.draw(c, q);
  }
  /* the board on the table: when two sit there, they play yesterday’s puzzle, move by move */
  function pieces(c, T) {
    const q = puzzle(Math.max(1, today()) + 5000),
      busy = !calm && partners().length > 1,
      n = busy ? Math.floor(T / 6) % 5 : 0,
      B = [...q.B];
    let at = q.at;
    for (let i = 0; i < Math.min(n, 3); i++) {
      const j = jumps(B, at).find(j => j.to === q.way[i]);
      B[at] = B[j.over] = 0;
      B[(at = j.to)] = 1;
    }
    B.forEach((q, i) => {
      if (!q) return;
      const r = Math.floor(i / 6),
        y = GROUND - 40 + r * 1.18,
        x = X.table + ((i % 6) - 2.5) * (5 + r * 0.2);
      for (const [d, col] of [
        [0.9, '#3a2419'],
        [0, q === 1 ? '#f6e3bd' : '#7a3b2c'],
      ]) {
        // prettier-ignore
        c.fillStyle = col;
        c.beginPath();
        c.ellipse(x, y + d - 0.7, 2.1, 0.95, 0, 0, 7);
        c.fill();
      }
    });
  }
  /* water never stands still. t: 0 to 1 along the way of a drop */
  const FALLS = [
    ...[-22, -13, 15, 24].map((x, i) => ({ x0: 5, y0: -97, x1: x, y1: -66, up: 11 + (i % 2) * 5, n: 5 })), // out of the mouth of the fish
    ...[-26, -20, -11, 12, 21, 27].map(x => ({ x0: x, y0: -65, x1: x * 1.28, y1: -25, up: -7, n: 7 })), // over the rim of the small bowl
  ];
  const along = (q, t) => [q.x0 + (q.x1 - q.x0) * t, q.up > 0 ? q.y0 + (q.y1 - q.y0) * t * t - 4 * q.up * t * (1 - t) : q.y0 + (q.y1 - q.y0) * t ** 1.8]; // prettier-ignore
  function drawFountain(c, T) {
    if (calm) T = 1;
    c.save();
    c.translate(X.fountain, GROUND);
    c.lineCap = 'round';
    /* rings on both pools */
    for (const [y, w, h, n] of [
      [-26, 47, 6.4, 3],
      [-66, 23, 2.9, 2],
    ])
      for (let i = 0; i < n; i++) {
        const k = (T * 0.42 + i / n) % 1;
        c.globalAlpha = 0.55 * (1 - k);
        c.strokeStyle = '#e8fbff';
        c.lineWidth = 0.9;
        c.beginPath();
        c.ellipse(0, y, w * (0.35 + 0.62 * k), h * (0.35 + 0.62 * k), 0, 0, 7);
        c.stroke();
      }
    for (const q of FALLS) {
      for (const [w, col, a] of [
        [2.4, '#9fdcec', 0.5],
        [1, '#ffffff', 0.75],
      ]) {
        c.globalAlpha = a;
        c.strokeStyle = col;
        c.lineWidth = w;
        c.beginPath();
        for (let i = 0; i <= 8; i++) {
          const [x, y] = along(q, i / 8);
          i ? c.lineTo(x, y) : c.moveTo(x, y);
        }
        c.stroke();
      }
      c.globalAlpha = 0.95;
      c.fillStyle = '#ffffff';
      for (let i = 0; i < q.n; i++) {
        const [x, y] = along(q, (T * 1.25 + i / q.n + 9 + q.x1 * 0.13) % 1);
        c.beginPath();
        c.ellipse(x + Math.sin(i * 5 + q.x1) * 0.7, y, 0.9, 1.7, 0, 0, 7);
        c.fill();
      }
      const k = (T * 2.1 + q.x1 + 90) % 1; // where it lands
      c.globalAlpha = 0.7 * (1 - k);
      c.beginPath();
      c.ellipse(q.x1, q.y1, 1.5 + 4 * k, 0.6 + 1.1 * k, 0, 0, 7);
      c.fill();
    }
    c.globalAlpha = 1;
    for (const [i, b] of boats().entries()) {
      const a = (T * 0.16 + i * 2.2) % (2 * Math.PI),
        x = Math.cos(a) * 36,
        y = -25.5 + Math.sin(a) * 4.2;
      if (Math.sin(a) < 0 && Math.abs(x) < 13) continue; // behind the foot of the small bowl
      paper(c, x, y + (calm ? 0 : Math.sin(T * 2.3 + i) * 0.4), Math.sin(a) > 0 ? -1 : 1, b);
    }
    c.restore();
  }
  function paper(c, x, y, d, col) {
    c.save();
    c.translate(x, y);
    c.scale(d, 1);
    for (const [P, f] of [
      [[-3.4, -4, 0.2, -10.6, 3.8, -4], '#fffdf4'],
      [[0.2, -10.6, 3.8, -4, 0.8, -4], '#d9dfe0'],
      [[-8, -4.8, 8, -4.8, 4.6, 0.6, -4.6, 0.6], col],
    ]) {
      c.fillStyle = f;
      c.strokeStyle = '#4a3b3f';
      c.lineWidth = 0.55;
      c.beginPath();
      for (let i = 0; i < P.length; i += 2) i ? c.lineTo(P[i], P[i + 1]) : c.moveTo(P[i], P[i + 1]);
      c.closePath();
      c.fill();
      c.stroke();
    }
    c.restore();
  }
  const boats = () => {
    fleet.length = 0;
    if (S().boat === today()) fleet.push('#fff3d2');
    if (PEOPLE.lives.some(q => q.id === 'bas' && q.st === 'stay' && Math.abs(q.x - X.fountain) < 90)) fleet.push('#e98f7c', '#8fc7d8'); // prettier-ignore
    return fleet;
  };
  return {
    X,
    HIGH,
    LADDER,
    LANDS,
    DECKS,
    WHEEL,
    SWINGS,
    SEATS,
    near,
    option,
    target,
    tap,
    step,
    floor,
    bounds,
    aloft,
    slideAt,
    feetAt,
    glide,
    update,
    draw,
    drawFountain,
    shares,
    stage,
    puzzle,
    jumps,
    chains,
    push,
    fleet: boats,
    get leg() {
      return me?.leg || '';
    },
  };
})();
