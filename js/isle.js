/* Gullrest: the axe in the stump, trees that fall and grow again, the bridge, the fire on the beach, and what lives there.
   The pictures come from art/kit/gullrest.py. u is how far along the island something stands: world x less A.u0.
   Kept in DAY.state: axe, and isle = { bridge, t: { tree: [day it was felled or planted, planted?] }, fire: day it was lit, nest, pecker: days they were touched } */
'use strict';
const ISLE = (() => {
  const A = TOWN_ART.gullrest,
    PORT = PORTS.find(q => q.img === 'gullrest'),
    GROUND = 584, // where the trees stand; people walk in front of them
    X = u => A.u0 + u,
    LOGS = 6, // what the bridge takes
    REACH = 47; // how far from a trunk he stands with the axe
  /* swings: how many a tree takes. gives: what leaps into the bag. half: how wide its crown is, to each side */
  const KINDS = {
    beech: { swings: 4, gives: { log: 3, nut: 1 }, half: 86, stump: 'stump', name: 'beech' },
    birch: { swings: 3, gives: { log: 3 }, half: 62, stump: 'stump_birch', name: 'birch' },
    pine: { swings: 4, gives: { log: 3 }, half: 48, stump: 'stump', name: 'pine' },
  };
  const TREES =
    [[372, 'pine'], [702, 'birch'], [926, 'beech'], [1062, 'birch'], [1180, 'pine'], [1300, 'beech'], [994, ''], [1122, '']] // prettier-ignore
      .map(([u, k], id) => ({ id, x: X(u), k: k || 'beech', empty: !k, hits: 0, fall: 0 }));
  const STUMP = X(668),
    HUT = X(549),
    FIRE = X(240),
    SEATS = [X(180), X(300)],
    OAK = X(1520),
    NEST = X(1500),
    [C0, C1] = A.creek,
    EDGE = C0 - 20; // as far as he gets while the bridge is broken
  const S = () => (DAY.state.isle ??= { t: {} }),
    today = () => DAY.state.n,
    near = () => camera.x > A.ends[0] - 1200 && camera.x < A.ends[1] + 1200,
    say = (s, x, y = 408) => (speech = { x, y, s, t: 4.5 }),
    lit = () => S().fire === today();
  /* four days: a stump, a stump with a shoot, a young tree, a tree. A planted nut needs as long */
  function stage(t) {
    const q = S().t[t.id];
    if (!q) return t.empty ? 'empty' : 'tree';
    const d = today() - q[0];
    return d > 3 ? 'tree' : d > 2 ? 'sapling' : d > 1 ? 'sprout' : q[1] ? (d ? 'sprout' : 'planted') : 'stump';
  }
  const stands = t => stage(t) === 'tree' && !t.fall;

  /* ---------- the axe ---------- */
  let tugs = 0,
    rock = 0; // the axe still trembles
  function pull() {
    rock = 1;
    if (++tugs < 3) {
      FEEL.hit('chop', STUMP, DECK - 18, { loc: 0, quiet: true });
      SOUND.play('tug', { pitch: 1 + tugs * 0.12 });
      return say(['It moves. A little.', 'Once more.'][tugs - 1], STUMP);
    }
    DAY.state.axe = 1;
    FEEL.hit('pull', STUMP, DECK - 18, { loc: 0 });
    SOUND.play('dish');
    DAY.open(
      `<h2>${DAY.icon('axe', 46)} Grandpa Wren’s axe</h2><p>The handle is worn smooth in two places, a hand apart. Yours fit. On the steel, scratched small: “Take what falls well. Plant what falls after.”</p><div class="job"><b>Touch a tree, and he takes out the axe by himself</b><small>A tree gives three logs, and grows back in four days. Six logs would mend the bridge.</small></div>`,
      null,
      'Try it',
    );
    saveGame();
  }

  /* ---------- felling: one touch, and he swings until it falls or until he is sent elsewhere ---------- */
  let job = null;
  const foot = t => t.x + (player.x < t.x ? -REACH : REACH);
  function begin(t) {
    const K = KINDS[t.k];
    if (DAY.crammed('log', K.gives.log) || DAY.tired(1)) return;
    job = { t, x: player.x };
    swing();
  }
  function swing() {
    const { t } = job;
    player.dir = Math.sign(t.x - player.x) || 1;
    HERO.act('chop', strike, () => ({ x: t.x - player.x, u: 40 }));
  }
  function strike() {
    const t = job?.t;
    if (!t || !stands(t)) return;
    const way = Math.sign(t.x - player.x) || 1,
      K = KINDS[t.k];
    DAY.spend(1);
    t.hits++;
    t.way = way;
    t.shake = 1;
    FEEL.hit('chop', t.x - way * 11, DECK - 40, { loc: 0 });
    leaves(t, 5);
    startle(t);
    if (t.hits < K.swings) return;
    t.fall = 0.001;
    job = null;
    SOUND.play('crack');
    updateHud();
  }
  /* his head in the crown (js/leap.js): leaves, and once a day a nut from a beech */
  function bump(x) {
    const t = near() && TREES.find(t => Math.abs(t.x - x) < 46 && stands(t) && !t.shake);
    if (!t) return;
    t.shake = 0.8;
    leaves(t, 4);
    startle(t);
    SOUND.play('leaf');
    const got = DAY.state.leap.got;
    if (t.k !== 'beech' || got.includes('beech') || DAY.crammed('nut')) return;
    got.push('beech');
    DAY.gain('nut', 1, x, DECK - 170, 0);
  }
  /* the nearest tree that can still be felled, while he is on this isle: for "Show me" (js/guide.js) */
  function standing(x) {
    const t = TREES.filter(stands).sort((a, b) => Math.abs(a.x - x) - Math.abs(b.x - x))[0];
    return t && Math.abs(t.x - x) < 1600 ? { x: t.x, y: GROUND - 90 } : null;
  }
  const HEIGHT = { beech: 290, birch: 290, pine: 270 },
    LEAF = { beech: ['#4b8348', '#7fb04a', '#b9d064'], birch: ['#7fb04a', '#b9d064', '#dcea8a'], pine: ['#2f6b4f', '#3f8258', '#5f9a5c'] }; // prettier-ignore
  function leaves(t, n, along = 0) {
    for (let i = 0; i < n; i++) {
      const h = 110 + Math.random() * (HEIGHT[t.k] - 120),
        a = along * 1.5;
      addParticle({
        x: t.x + t.way * Math.sin(a) * h + (Math.random() - 0.5) * 90 * Math.cos(a),
        y: GROUND - Math.cos(a) * h - Math.random() * 30 * Math.sin(a),
        vx: (Math.random() - 0.5) * 50,
        vy: 10 + Math.random() * 30 - 60 * along,
        g: 60,
        life: 0.9 + Math.random() * 0.7,
        r: 3,
        c: LEAF[t.k][i % 3],
        loc: 0,
      });
    }
  }
  /* it leans, it hurries, it lies down; then the logs leap up from where it lies */
  function fell(t, dt) {
    const was = t.fall;
    t.fall += dt;
    if (t.fall < 1.25) return;
    if (was < 1.25) {
      const K = KINDS[t.k];
      SOUND.play('timber');
      FEEL.jolt = 2;
      leaves(t, 26, 1);
      let i = 0;
      for (const [k, n] of Object.entries(K.gives))
        for (let j = 0; j < n; j++) DAY.gain(k, 1, t.x + t.way * (60 + 44 * i), DECK - 26, 0, 0.09 * i++);
      S().t[t.id] = [today()];
      t.hits = 0;
      DAY.state.seen.timber ??= (toast('Three logs. In four days a tree stands here again.'), 1);
      saveGame();
      updateHud();
    }
    if (t.fall > 1.7) t.fall = 0;
  }
  const down = t => {
    const k = Math.min(1, t.fall / 1.25);
    return t.way * 1.5 * (0.05 * Math.min(1, k * 5) + 0.95 * k ** 3.2) + (k === 1 ? t.way * -0.05 * Math.sin((t.fall - 1.25) * 16) * Math.exp((1.25 - t.fall) * 7) : 0); // prettier-ignore
  };

  /* ---------- the bridge ---------- */
  function mend() {
    if (DAY.has('log') < LOGS) return;
    DAY.take('log', LOGS);
    S().bridge = 1;
    FEEL.hit('chop', (C0 + C1) / 2, DECK, { loc: 0, quiet: true });
    SOUND.play('dish');
    addDust((C0 + C1) / 2 - 20, DECK, 8, 1.6);
    addDust((C0 + C1) / 2 + 30, DECK, 8, 1.6);
    DAY.open(
      `<h2>The bridge holds</h2><p>Five new planks, still pale. On the underside of an old one: “Mended twice. Third time is yours. W.”</p><div class="job"><b>The wood is open</b><small>And with good logs you can make three new things at the workbench: a long bench, a shelf with hooks, and a house for birds.</small></div>`,
      null,
      'Cross it',
    );
    saveGame();
  }

  /* ---------- small guests ---------- */
  const luck = n => ((today() * 7919 + n * 104729) % 97) / 97; // the same all day
  const pecker = { st: 'on', t: 0, x: 0, y: 0 };
  const peckerTree = () => {
    if (today() < 2 || luck(3) > 0.42 || world.hour > 13 || S().pecker === today()) return null;
    const L = TREES.filter(t => t.id > 1 && stands(t));
    return L[Math.floor(luck(5) * L.length)] || null;
  };
  /* he flies when someone swings an axe nearby, or reaches for him: and leaves a feather either way */
  function startle(t) {
    const q = peckerTree();
    if (q && (!t || Math.abs(q.x - t.x) < 200)) flyOff(q);
  }
  function flyOff(q) {
    Object.assign(pecker, { st: 'off', t: 0, x: q.x - 14, y: GROUND - 88 });
    S().pecker = today();
    SOUND.play('puff', { vol: 0.5, pitch: 1.6 });
    if (!DAY.crammed('feather')) DAY.gain('feather', 1, q.x - 16, DECK - 60, 0);
    saveGame();
  }
  const EGGS = ['Three eggs, the colour of the morning. He does not touch them.', 'Something warm has just left. It will be back.', 'One of them has a crack in it today.', 'Three open mouths. They think he is the food.']; // prettier-ignore

  /* ---------- the fire and the swing ---------- */
  function light() {
    if (!DAY.has('wood') && !DAY.has('log')) return toast('It wants one piece of driftwood.');
    DAY.take(DAY.has('wood') ? 'wood' : 'log', 1);
    S().fire = today();
    SOUND.play('puff');
    FEEL.wobble('fire');
    say('It catches at once. Somebody built this ring well.', FIRE);
    saveGame();
  }
  function rest(x) {
    stopTrip();
    Object.assign(player, { x, dir: x < FIRE ? 1 : -1, vx: 0 });
    HERO.s.seat = 15;
    seatTarget = 0;
    sitTime = 0;
    HERO.act('sit');
    if (lit() && night > 0.3 && !DAY.state.day.fire) {
      DAY.state.day.fire = 1;
      say('The sea on one side, the wood on the other. Nobody wants anything.', FIRE);
    }
  }
  const board = SWING.add({
    x: X(1424),
    top: GROUND - 163,
    seat: 24,
    high: () => say('From up here you can see the lantern on the harbour tower.', X(1424), 380),
  });

  /* ---------- what answers ---------- */
  const open = () => !!S().bridge,
    /* one step this way or that: he walks to whichever side is nearer and free */
    side = t => {
      const L = [t.x - REACH, t.x + REACH].filter(x => (open() ? x > C1 + 14 || x < C0 - 14 : x < EDGE));
      return L.sort((a, b) => Math.abs(a - player.x) - Math.abs(b - player.x))[0] ?? t.x - REACH;
    };
  function spots() {
    const L = [
      STORY.did('whole')
        ? { x: HUT, s: STORY.did('hut') ? 'Go into the hut' : 'Unlock the door', f: () => (STORY.did('hut') || SOUND.play('scratch'), INDOORS.enter('hut')) }
        : { x: HUT, s: 'Try the door', f: () => (SOUND.play('wood', { vol: 0.7 }), say('Locked, and the key is not under the mat. There is no mat.', HUT)) }, // prettier-ignore
      { x: OAK + 34, s: 'Look into the hollow', act: 'reach', from: -1, aim: { x: OAK + 6, y: DECK - 92 }, f: () => say('Acorns, a button, and a great deal of dark.', OAK) }, // prettier-ignore
      lit()
        ? { x: FIRE, s: 'Warm your hands', f: () => say('Warm. It smells of salt and beech.', FIRE) }
        : { x: FIRE, s: 'Light the fire', act: 'pluck', f: light },
      ...SEATS.map(x => ({ x, s: 'Sit by the fire', f: () => rest(x) })),
      { x: board.x, s: 'Sit on the swing', f: () => SWING.sit(board) },
      { x: NEST - 34, s: 'Look into the nest', act: 'reach', from: 1, aim: { x: NEST, y: DECK - 120 }, f: () => say(EGGS[Math.floor(today() / 2) % EGGS.length], NEST, 372) }, // prettier-ignore
    ];
    if (!DAY.state.axe) L.push({ x: STUMP + 37, s: tugs ? 'Pull again' : 'Pull out the axe', act: 'heave', from: -1, aim: { x: STUMP + 17, y: DECK - 47 }, f: pull }); // prettier-ignore
    if (!open())
      L.push({
        x: EDGE - 8,
        s: DAY.has('log') >= LOGS ? 'Mend the bridge' : `The bridge needs ${LOGS} logs (${DAY.has('log')})`,
        ...(DAY.has('log') >= LOGS
          ? { act: 'mend', from: 1, aim: { x: EDGE + 16, y: DECK - 4 }, f: mend }
          : { f: () => say(DAY.state.axe ? 'Two trees on this side should be enough.' : 'Planks do not grow on trees. Well. They do. One would need an axe.', EDGE - 8) }), // prettier-ignore
      });
    for (const t of TREES) {
      const st = stage(t);
      if (st === 'tree' && !t.fall)
        for (const x of [t.x - REACH, t.x + REACH])
          L.push({
            x,
            near: 14,
            s: DAY.state.axe ? `Fell the ${KINDS[t.k].name}` : `A ${KINDS[t.k].name}`,
            f: () =>
              DAY.state.axe
                ? begin(t)
                : say('A good straight one. With bare hands it stays where it is.', t.x),
          });
      else if (st === 'empty' && DAY.has('nut'))
        L.push({ x: t.x - 20, s: 'Plant a beech nut', act: 'pluck', from: 1, aim: { x: t.x, y: DECK - 4 }, f: () => plant(t) }); // prettier-ignore
      else if (st !== 'empty' && st !== 'tree')
        L.push({ x: t.x - 20, s: { stump: 'Look at the stump', planted: 'Look at the earth' }[st] || 'Look at the young tree', f: () => say(GROWS[st], t.x) }); // prettier-ignore
    }
    return L;
  }
  const GROWS = {
    stump: 'Forty rings, more or less. Something green will come up here in a day or two.',
    planted: 'Nothing to see yet. That is how it begins.',
    sprout: 'Four leaves, and very sure of itself.',
    sapling: 'Tomorrow it will be a tree. It is practising.',
  };
  function plant(t) {
    if (!DAY.has('nut') || stage(t) !== 'empty') return;
    DAY.take('nut', 1);
    S().t[t.id] = [today(), 1];
    FEEL.hit('sow', t.x, DECK - 4, { loc: 0 });
    saveGame();
  }
  const on = x => x > A.ends[0] && x < A.ends[1];
  function option(x) {
    if (!on(x)) return null;
    if (SWING.mine()) return { s: 'Higher', far: 0, f: () => SWING.push() };
    const o = spots()
      .filter(o => Math.abs(o.x - x) < (o.near || 22))
      .sort((a, b) => Math.abs(a.x - x) - Math.abs(b.x - x))[0];
    return (
      o && {
        s: o.s,
        far: Math.abs(o.x - x),
        act: o.act,
        aim: o.aim,
        f: o.f,
        pre: o.from ? () => ((player.dir = o.from), true) : undefined,
      }
    );
  }
  /* a finger on a thing: where he goes */
  function target(x, y) {
    if (!on(x) || y > DECK + 8) return;
    const hit = (a, b, top) => x > a && x < b && y > top;
    if (!DAY.state.axe && hit(STUMP - 26, STUMP + 34, 520)) return STUMP + 37;
    if (!open() && hit(C0 - 40, C1 + 30, 530)) return EDGE - 8;
    const s = SEATS.find(q => hit(q - 32, q + 32, 556));
    if (s) return s;
    if (hit(FIRE - 34, FIRE + 34, 545)) return FIRE;
    if (hit(HUT - 28, HUT + 28, 470)) return HUT;
    if (hit(NEST - 18, NEST + 18, 390) && y < 432) return NEST - 34;
    if (hit(board.x - 26, board.x + 26, 430)) return board.x;
    if (hit(OAK - 26, OAK + 30, 430)) return OAK + 34;
    const L = TREES.filter(t => {
      const st = stage(t);
      if (st === 'tree') return !t.fall && (y > 470 ? Math.abs(x - t.x) < 24 : Math.abs(x - t.x) < KINDS[t.k].half && y > GROUND - HEIGHT[t.k]); // prettier-ignore
      return (st !== 'empty' || DAY.has('nut')) && Math.abs(x - t.x) < 22 && y > (st === 'sapling' ? 470 : 550);
    }).sort((a, b) => Math.abs(a.x - x) - Math.abs(b.x - x));
    if (L[0]) return stands(L[0]) ? side(L[0]) : L[0].x - 20;
  }
  /* a finger on something that flies */
  function tap(x, y, slack = 0) {
    if (SWING.mine() && Math.abs(x - board.x) < 110 && y > 380) return SWING.push();
    const q = near() && peckerTree();
    if (!q || Math.hypot(x - q.x + 14, y - GROUND + 88) > 18 + slack) return false;
    flyOff(q);
    return true;
  }
  /* the creek holds him back until the bridge is mended */
  const bounds = ([a, b], x) => (a === PORT.quay[0] && !open() ? (x > (C0 + C1) / 2 ? [C1 + 6, b] : [a, EDGE + 14]) : [a, b]); // prettier-ignore
  /* a boat lies at the beach. Before the wood there are only stones */
  const moorings = q => (q === PORT ? [q.quay[0], C0 - 20] : q.quay);

  let knocks = 0;
  function update(dt) {
    const n = HERO.doing === 'mend' ? Math.floor(((HERO.along - 0.17) / 0.68) * 4 + 0.3) : 0;
    if (n > knocks) {
      SOUND.play('chop', { pitch: 1.2 + 0.05 * n, vol: 0.8 });
      addDust(EDGE + 18, DECK, 2, 0.5);
    }
    knocks = n;
    rock = Math.max(0, rock - dt * 1.4);
    if (job) {
      if (player.on !== 'land' || Math.abs(player.x - job.x) > 5 || trip || player.vx) job = null;
      else if (!HERO.acting) {
        if (DAY.crammed('log', 3) || DAY.tired(1)) job = null;
        else swing();
      }
    }
    for (const t of TREES) {
      if (t.fall) fell(t, dt);
      if (t.shake) t.shake = Math.max(0, t.shake - dt * 2.4);
    }
    SWING.update(dt);
    if (!near()) return;
    pecker.t += dt;
    if (pecker.st === 'off') {
      pecker.x -= 150 * dt;
      pecker.y -= 95 * dt;
      if (pecker.t > 3) pecker.st = 'on';
    } else if (peckerTree() && pecker.t % 2.6 < dt && player.on === 'land') SOUND.play('peck', { vol: 0.5 });
    if (lit() && Math.random() < dt * 5)
      addParticle({ x: FIRE + (Math.random() - 0.5) * 16, y: DECK - 26, vx: 4 + Math.random() * 8, vy: -30 - Math.random() * 30, life: 1.3, r: 2, c: '#ffcf6a', loc: 0 }); // prettier-ignore
  }

  /* ---------- how it looks ---------- */
  const P = A.parts;
  /* a picture on its foot, turned about it */
  function pic(c, n, x, y, turn = 0, k = 1) {
    const [x0, y0, x1, y1] = P[n],
      im = images['town_gull_' + n];
    if (!turn && k === 1) return c.drawImage(im, x + x0, y + y0, x1 - x0, y1 - y0);
    c.save();
    c.translate(x, y);
    c.rotate(turn);
    c.scale(k, k);
    c.drawImage(im, x0, y0, x1 - x0, y1 - y0);
    c.restore();
  }
  function drawTree(c, t, T) {
    const st = stage(t),
      K = KINDS[t.k];
    if (t.fall) {
      pic(c, K.stump, t.x, GROUND + 3);
      const a = 1 - clamp((t.fall - 1.35) / 0.35, 0, 1);
      c.globalAlpha = a;
      pic(c, t.k, t.x, GROUND, down(t));
      c.globalAlpha = 1;
      return;
    }
    if (st === 'tree') {
      const s = t.shake || 0,
        wind = calm ? 0 : Math.sin(T * 0.8 + t.x * 0.01) * 0.0035;
      pic(c, t.k, t.x, GROUND, wind + (t.way || 1) * Math.sin(s * 26) * s * s * 0.016 + (t.way || 1) * t.hits * 0.006);
      if (t.hits) {
        // the cut
        const x = t.x - t.way * 9,
          y = DECK - 42,
          d = 2.5 + t.hits * 2;
        c.fillStyle = '#f0cf96';
        c.strokeStyle = '#4a2f24';
        c.lineWidth = 0.9;
        c.beginPath();
        c.moveTo(x - t.way * 2.5, y - 2 - d * 0.8);
        c.lineTo(x + t.way * d, y);
        c.lineTo(x - t.way * 2.5, y + 2 + d * 0.5);
        c.closePath();
        c.fill();
        c.stroke();
      }
    } else if (st === 'stump') pic(c, K.stump, t.x, GROUND + 3);
    else if (st === 'planted') {
      c.fillStyle = '#6b4630';
      c.beginPath();
      c.ellipse(t.x, GROUND + 4, 9, 2.6, 0, 0, 7);
      c.fill();
    } else if (st === 'sprout') {
      if (S().t[t.id]?.[1] !== 1) pic(c, K.stump, t.x, GROUND + 3);
      pic(c, 'sprout', t.x + (S().t[t.id]?.[1] ? 0 : 15), GROUND + 4, calm ? 0 : Math.sin(T * 1.4 + t.id) * 0.04);
    } else if (st === 'sapling') pic(c, 'sapling', t.x, GROUND + 2, calm ? 0 : Math.sin(T + t.id) * 0.012);
    else if (DAY.has('nut') && player.on === 'land') DAY.glint(c, t.x, GROUND - 8, T);
  }
  function drawFire(c, T) {
    pic(c, 'fire', FIRE, GROUND + 6);
    if (!lit()) return;
    const f = i => (calm ? 0 : Math.sin(T * (7 + i * 1.7) + i * 2));
    for (const [w, h, col] of [
      [13, 34, '#e8622e'],
      [9, 25, '#ffa53c'],
      [5, 15, '#ffe58a'],
    ]) {
      // prettier-ignore
      c.fillStyle = col;
      c.beginPath();
      c.moveTo(FIRE - w, GROUND + 3);
      c.quadraticCurveTo(
        FIRE - w * 1.1,
        GROUND - h * 0.4,
        FIRE - w * 0.3 + f(1) * 1.5,
        GROUND - h * (0.72 + 0.06 * f(2)),
      );
      c.quadraticCurveTo(FIRE - w * 0.1, GROUND - h * 0.5, FIRE + w * 0.2 + f(0) * 2, GROUND - h * (1 + 0.08 * f(0)));
      c.quadraticCurveTo(FIRE + w * 1.2, GROUND - h * 0.4, FIRE + w, GROUND + 3);
      c.closePath();
      c.fill();
    }
  }
  function draw(c, L, R, T) {
    if (L > A.ends[1] || R < A.ends[0]) return;
    const seen = (x, w) => x + w > L && x - w < R;
    pic(c, 'nest', NEST, GROUND - 174);
    SWING.draw(c, board);
    /* those that lie down go last, over the others */
    for (const t of [...TREES].sort((a, b) => !!a.fall - !!b.fall))
      if (seen(t.x, t.fall ? 320 : 130)) drawTree(c, t, T);
    if (seen((C0 + C1) / 2, 120)) {
      const [x0, y0, x1, y1] = P[open() ? 'bridge' : 'bridge_broken'];
      c.drawImage(images['town_gull_' + (open() ? 'bridge' : 'bridge_broken')], x0, y0, x1 - x0, y1 - y0);
    }
    pic(c, 'axestump', STUMP, GROUND + 5);
    if (!DAY.state.axe) {
      const p = HERO.doing === 'heave' ? Math.sin(Math.PI * clamp((HERO.along - 0.26) / 0.5, 0, 1)) : 0; // it gives a little under his hands
      pic(c, 'axe', STUMP, GROUND - 9, Math.sin(rock * 30) * rock * 0.05 + 0.1 * p);
      DAY.glint(c, STUMP + 20, GROUND - 62, T);
    }
    for (const x of SEATS) pic(c, 'seatlog', x, GROUND + 4);
    drawFire(c, T);
    const q = peckerTree();
    if (q && pecker.st === 'on') pic(c, 'pecker', q.x - 14, GROUND - 88, !calm && pecker.t % 2.6 < 0.5 ? Math.sin(pecker.t * 60) * 0.12 : 0); // prettier-ignore
    if (pecker.st === 'off') pic(c, 'pecker', pecker.x, pecker.y, -0.5 + Math.sin(T * 30) * 0.3);
  }
  /* what he swings: js/hero.js asks for it with its grip at 0, 0 and its head to the right */
  const axe = c => {
    const [x0, y0, x1, y1] = P.axe_hand;
    c.drawImage(images.town_gull_axe_hand, x0, y0, x1 - x0, y1 - y0);
  };
  return {
    A,
    X,
    HUT,
    TREES,
    standing,
    board,
    near,
    stage,
    option,
    target,
    tap,
    bounds,
    moorings,
    update,
    draw,
    axe,
    lit,
    startle,
    bump,
    peckerTree,
    get job() {
      return job;
    },
    moving: () =>
      TREES.some(t => t.fall || t.shake) || SWING.moving() || pecker.st === 'off' || rock > 0 || HERO.doing === 'heave',
    lamps: () => (lit() ? [[FIRE, GROUND - 14]] : []),
  };
})();
