/* Fishing. Shadows swim in the water near him: touch one, and he casts there. The float goes under: touch. Then hold to reel, and let go while the line is red.
   Kept: DAY.state.fish = { rod: 0 none, 1 Wren's old one, 2 the keeper's; float: 1 once it is bought; book: { kind: [how many, longest in cm] } } */
'use strict';
const FISH = (() => {
  /* where: which waters; h: from which hour to which (past midnight counts on); w: how common; cm: how long; pull: how strong; easy: the line never breaks */
  const KINDS = {
    glassfin: { where: 'harbor gullrest shell breakwater fernwick sea', h: [6, 26], w: 10, cm: [8, 16], pull: 0.7, easy: 1, tip: 'Everywhere, at any hour' }, // prettier-ignore
    puffcod: { where: 'harbor breakwater', h: [6, 17], w: 8, cm: [18, 34], pull: 1, easy: 1, tip: 'Lantern Harbor and the Breakwater, by day' }, // prettier-ignore
    ribbon: { where: 'harbor shell fernwick', h: [17, 21], w: 9, cm: [10, 18], pull: 0.85, easy: 1, tip: 'Near the towns and Shell Islet, at dusk' }, // prettier-ignore
    mossback: { where: 'gullrest fernwick', h: [6, 26], w: 7, cm: [24, 40], pull: 1.1, easy: 1, tip: 'Gullrest and Fernwick, where trees hang over the water' }, // prettier-ignore
    wrasse: { where: 'shell', h: [6, 18], w: 8, cm: [16, 28], pull: 1.05, easy: 1, tip: 'Shell Islet, by day' },
    eel: { where: 'harbor gullrest breakwater', h: [20, 26], w: 6, cm: [40, 80], pull: 1.25, easy: 1, tip: 'By the quays, after eight in the evening' }, // prettier-ignore
    sunsnapper: { where: 'breakwater sea', h: [15, 20], w: 4, cm: [22, 38], pull: 1.35, tip: 'The Breakwater and the open sea, late in the day' }, // prettier-ignore
    ray: { where: 'sea', h: [6, 26], w: 3, cm: [50, 90], pull: 1.5, tip: 'The open sea, far from any quay' },
    bream: { where: 'sea shell breakwater', h: [20, 26], w: 4, cm: [28, 44], pull: 1.45, tip: 'The open sea, Shell Islet, and the Breakwater, by moonlight' }, // prettier-ignore
  };
  const S = () => (DAY.state.fish ??= { rod: 0, float: 0, book: {} }),
    rod = () => S().rod,
    land = () => player.on === 'land',
    heroX = () => (land() ? player.x : player.x + ship.x),
    say = (s, x = heroX()) => (speech = { x, y: 438, s, t: 3.4 });
  /* the water he stands at */
  function waters(x = heroX()) {
    const p = PORTS.find(q => x > q.quay[0] - 700 && x < q.quay[1] + 700);
    return !p ? 'sea' : { harbour: 'harbor', gullrest: 'gullrest', shell: 'shell' }[p.img] || (p.short === 'Fernwick' ? 'fernwick' : 'breakwater'); // prettier-ignore
  }
  const bites = (place = waters(), h = world.hour) => Object.entries(KINDS).filter(([, q]) => q.where.split(' ').includes(place) && h >= q.h[0] && h < q.h[1]); // prettier-ignore
  function pick(easy) {
    const L = bites().filter(([, q]) => q.easy || !easy),
      often = q => q.w * (q.easy ? 1 : (rod() > 1 ? 1 : OLD) * (BEACON.on('angler') ? 2 : 1));
    let v = Math.random() * L.reduce((n, [, q]) => n + often(q), 0);
    return (L.find(([, q]) => (v -= often(q)) < 0) || L[0])[0];
  }
  const can = () =>
    !!rod() &&
    player.st === 'walk' &&
    player.ground &&
    !player.room &&
    !INDOORS.now() &&
    !arranging &&
    !decorZone &&
    !PARK.aloft() &&
    (land() ? !!quayAt(player.x) : Math.abs(player.y - DECK) < 3 && Math.abs(ship.v) < 40);
  const PULL = 5, // energy for a fish on deck
    OLD = 0.3; // how much rarer the three great ones come to Wren's old rod
  /* the first fish is a lesson: it says one thing at a time, until it is done, and the fish waits for him */
  const lesson = () => !!rod() && !DAY.state.seen.fish,
    waits = () => !rod() && DAY.state.n >= 2, // the old rod stands beside the crate
    ROD = [DAY.CRATE + 50, DAY.CRATE + 38]; // on the boat: its foot, and its tip, on the free side of the chest
  const LEVEL = () => (land() ? [672, 696] : [742, 790]); // where the shadows swim: before the quay, or before the hull

  /* ---------- the shadows ---------- */
  const shadows = [];
  let next = 0,
    st = '', // cast, wait, bite, pull
    f = null, // what hangs on, or comes near: { k, cm, x, y, t, left, dist, strain, fights, turn }
    down = false,
    from = 0;
  /* at night fish come to a light: more of them, and sooner */
  const lamplit = () => !land() && night > 0.4 && DECOR.bright(player.x, 170);
  function swim(dt) {
    const X = heroX(),
      see = can() || st;
    for (const o of shadows) {
      o.t += dt;
      if (o.st === 'gone' || !see) o.a = Math.max(0, o.a - dt * 1.4);
      else o.a = Math.min(1, o.a + dt * 0.8);
      if (o.to != null) {
        const d = o.to - o.x;
        o.dir = Math.sign(d) || o.dir;
        o.x += clamp(d, -(o.rush || 34) * dt, (o.rush || 34) * dt);
      } else {
        o.x += o.dir * o.v * dt * (0.6 + 0.4 * Math.sin(o.t * 1.3));
        if (o.t > o.turn) Object.assign(o, { dir: -o.dir, turn: o.t + 4 + Math.random() * 6 });
      }
      if (Math.abs(o.x - X) > 640) o.st = 'gone';
      if (lesson() && o.to == null && Math.abs(o.x - X) > 150) o.dir = Math.sign(X - o.x); // it stays where he sees it
    }
    for (let i = shadows.length; i--;) if (shadows[i].st === 'gone' && !shadows[i].a) shadows.splice(i, 1);
    if (lesson() && see && !shadows.some(o => KINDS[o.k].easy && Math.abs(o.x - X) < 190)) {
      const [a, b] = LEVEL();
      shadows.push({ k: pick(true), x: X + 170 * (player.dir || 1), y: (a + b) / 2, dir: -(player.dir || 1), v: 9, t: 0, turn: 99, a: 0, st: '' }); // prettier-ignore
    }
    if (!see || shadows.length > (lamplit() ? 4 : 2) || (next -= dt) > 0 || !bites().length) return;
    next = (2 + Math.random() * 4) * (lamplit() ? 0.45 : 1);
    const [y0, y1] = LEVEL(),
      k = pick();
    shadows.push({ k, x: X + (Math.random() < 0.5 ? -1 : 1) * (70 + Math.random() * 190), y: y0 + Math.random() * (y1 - y0), dir: Math.random() < 0.5 ? -1 : 1, v: 12 + Math.random() * 12, t: 0, turn: 4 + Math.random() * 5, a: 0, st: '' }); // prettier-ignore
  }

  /* ---------- one cast ---------- */
  const REACH = 250;
  /* at: where the float is to fall, when he chose the water and not the fish; the fish then comes to it */
  function cast(o, at) {
    stopTrip();
    const x = clamp(at ? at.x : o.x, heroX() - REACH, heroX() + REACH);
    player.dir = x < heroX() ? -1 : 1;
    player.vx = 0;
    from = heroX();
    f = { o, x, y: at ? at.y : o.y, t: 0, k: o.k, called: !!at };
    hasMoved = true; // a first touch on the water brings the camera in too (js/camera.js)
    o.rush = at ? Math.max(34, Math.abs(o.x - x) / 3.3) : 0; // never more than a few seconds away
    st = 'cast';
    down = false;
    HERO.act('fish');
    SOUND.play('soft', { pitch: 1.4 });
  }
  function stop(why) {
    if (!st) return;
    if (f?.o) f.o.st = why === 'caught' ? 'gone' : ((f.o.to = null), why ? 'gone' : '');
    st = '';
    f = null;
    down = false;
    if (HERO.doing === 'fish') HERO.cancel();
  }
  const calmed = () => (S().rod > 1 ? 0.78 : 1);
  function bait(first) {
    st = 'wait';
    f.t = 0;
    /* to open water it bites within seven seconds */
    f.left = f.called && first ? 1.1 + Math.random() * (S().float ? 0.4 : 0.8) : (first ? 1.6 : 1.1) + Math.random() * (S().float ? 1.4 : 2.8); // prettier-ignore
    f.nibbles = Math.floor(Math.random() * (f.called && first ? 2 : 3));
    f.dip = 0;
    f.o.to = f.x;
  }
  function strike() {
    const q = KINDS[f.k];
    st = 'pull';
    Object.assign(f, { t: 0, dist: 1, strain: 0, fights: false, turn: 0.7, cm: Math.round(q.cm[0] + (q.cm[1] - q.cm[0]) * Math.random() ** (BEACON.on('angler') ? 1 : 1.6)) }); // prettier-ignore
    SOUND.play('splash', { vol: 0.5 });
    FEEL.buzz?.(12);
  }
  function splash(x, y, n = 6) {
    for (let i = 0; i < n; i++) addParticle({ x, y, vx: -40 + Math.random() * 80, vy: -50 - Math.random() * 60, g: 260, life: 0.6, r: 1.6, c: '#dff6ff', loc: 0 }); // prettier-ignore
  }
  function landed() {
    const { k, cm, x, y } = f;
    stop('caught');
    won(k, cm, x, y);
  }
  /* a fish is his: the book, the bag, his arms, what it cost him */
  function won(k, cm, x, y) {
    const B = S().book,
      had = B[k],
      long = !had || cm > had[1],
      first = lesson();
    B[k] = [(had?.[0] || 0) + 1, Math.max(cm, had?.[1] || 0)];
    DAY.state.seen.fish = 1;
    DAY.spend(PULL);
    splash(x, y, 12);
    SOUND.play('splash', { vol: 0.6, pitch: 1.2 });
    SOUND.play(had ? 'soft' : 'dish');
    HERO.s.show = DAY.shown(k);
    HERO.act('pick');
    if (DAY.crammed(k)) say(`${DAY.ITEMS[k].n}, ${cm} cm. Your bag is full, so it swims home.`);
    else {
      DAY.gain(k, 1, x, y, 0);
      say(`${DAY.ITEMS[k].n}, ${cm} cm!${had && long ? ' Your longest.' : ''}`);
    }
    if (first) toast('Your first fish! How it is done stands in the fish book, in the logbook.', 6);
    else if (!had) toast(`New in your fish book: ${DAY.ITEMS[k].n}`);
    CONTEST.caught(k, cm);
    updateHud();
    saveGame();
  }
  /* from the second day on Wren's old rod stands beside the crate, and he takes it himself; Pell will have a better one (2a2) */
  function take() {
    if (!waits()) return;
    give(1);
    shipDirty = true;
    HERO.s.show = DAY.shown('rod');
    HERO.act('pick');
    SOUND.play('dish');
    toast('Grandpa Wren’s old rod. The line is still good.', 4);
    saveGame();
  }
  const tapRod = (x, y) => waits() && x > ROD[1] - 16 && x < ROD[0] + 16 && y > DECK - 135 && y < DECK + 6,
    walkToRod = () => travel({ x: DAY.CRATE + 14, s: 0, y: DECK, f: take });
  function drawRod(c) {
    if (!waits()) return;
    const [a, b] = ROD,
      line = (w, s, P) => {
        c.lineWidth = w;
        c.strokeStyle = s;
        c.beginPath();
        c.moveTo(...P[0]);
        c.quadraticCurveTo(...P[1], ...P[2]);
        c.stroke();
      },
      foot = [a, DECK - 2],
      mid = [a - 12, DECK - 60],
      top = [b, DECK - 126];
    c.save();
    c.lineCap = 'round';
    line(5.4, '#4a2c1f', [foot, mid, top]);
    line(3, '#b98a4e', [foot, mid, top]);
    line(1, '#ecd09a', [[a - 1, DECK - 30], [a - 12, DECK - 66], [b + 1, DECK - 122]]); // prettier-ignore
    line(1.1, '#f4f1e6', [top, [b - 12, DECK - 100], [b - 7, DECK - 74]]);
    for (const [y, r, s] of [
      [-72, 4.4, '#4a2c1f'],
      [-72, 3.4, '#fbf7ea'],
      [-74, 2.8, '#d8483f'],
    ]) {
      // prettier-ignore
      c.fillStyle = s;
      c.beginPath();
      c.arc(b - 7, DECK + y, r, 0, 7);
      c.fill();
    }
    c.restore();
  }
  /* what the star says until the first fish is caught */
  const goal = () =>
    waits()
      ? 'Take Grandpa’s old rod, beside the crate on deck'
      : lesson() && DAY.state.n >= 2
        ? 'Catch your first fish, from the deck or a quay'
        : '';
  /* the one thing to do now, while he learns */
  function advice() {
    if (DEEP.trial) return DEEP.advice();
    if (!lesson() || !$('modal').hidden || STORY.talking) return '';
    if (!st) return can() ? 'Touch the water' : '';
    if (st === 'cast' || st === 'wait') return 'Wait until the float goes under';
    if (st === 'bite') return 'Now! Touch anywhere';
    return f.fights ? 'It pulls. Let go!' : 'Hold to reel it in';
  }
  let told = '';
  function teach() {
    const s = advice();
    if (s === told) return;
    told = s;
    if (s) $('lesson').textContent = s;
    $('lesson').classList.toggle('on', !!s);
    $('lesson').classList.toggle('bad', s.startsWith('It pulls'));
  }
  function update(dt) {
    DEEP.update(dt);
    if (!DEEP.ready()) swim(dt);
    else shadows.length = 0;
    teach();
    watch(dt);
    if (!st) return;
    if (HERO.doing !== 'fish' || Math.abs(heroX() - from) > 14 || player.st !== 'walk' || !$('modal').hidden)
      return stop('');
    f.t += dt;
    if (st === 'cast') {
      if (f.t > 0.75) {
        splash(f.x, f.y);
        SOUND.play('splash', { vol: 0.35, pitch: 1.5 });
        bait(true);
      }
    } else if (st === 'wait') {
      f.dip = Math.max(0, f.dip - dt * 4);
      if (Math.abs(f.o.x - f.x) > 8) f.t = Math.min(f.t, 0.4); // it is still on its way
      if (f.t < f.left) return;
      f.t = 0;
      if (f.nibbles-- > 0) {
        f.left = 0.5 + Math.random() * 0.7;
        f.dip = 1;
        SOUND.play('soft', { pitch: 1.8, vol: 0.6 });
      } else {
        st = 'bite';
        f.open = lesson() ? 9 : KINDS[f.k].easy ? 1.9 : 1.3;
        splash(f.x, f.y, 4);
        SOUND.play('splash', { vol: 0.5, pitch: 1.1 });
        FEEL.buzz?.(20);
      }
    } else if (st === 'bite') {
      if (f.t > f.open) {
        say('It took a taste, and went round once more.');
        bait();
      }
    } else if (st === 'pull') {
      const q = KINDS[f.k];
      if ((f.turn -= dt) < 0) {
        f.fights = !f.fights;
        f.turn = f.fights ? 0.55 + Math.random() * 0.5 * q.pull : 0.9 + Math.random() * 0.9;
        if (f.fights) splash(f.x, f.y, 7);
      }
      if (down) {
        f.dist -= dt * (f.fights ? 0.06 : 0.3 / q.pull);
        f.strain += dt * (f.fights ? 1.05 * q.pull * calmed() : -0.5);
      } else {
        f.dist += dt * (f.fights ? 0.05 * q.pull : 0.012);
        f.strain -= dt * 1.3;
      }
      f.strain = clamp(f.strain, 0, 1);
      f.dist = Math.min(f.dist, 1.4);
      /* it swims to and fro, and comes nearer */
      const home = heroX() + player.dir * 34;
      f.x = lerp(f.x, home + (f.x0 ??= f.x - home) * clamp(f.dist, 0, 1.2) + Math.sin(f.t * (f.fights ? 9 : 2.4)) * (f.fights ? 13 : 5), 1 - Math.exp(-dt * 7)); // prettier-ignore
      f.o.x = f.x;
      if (f.strain >= 1) {
        if (q.easy) {
          f.strain = 0.45;
          f.dist += 0.12;
          SOUND.play('soft', { pitch: 0.7 });
        } else {
          SOUND.play('soft', { pitch: 0.6 });
          say('The line sprang back. Somewhere down there somebody is very proud.');
          return stop('away');
        }
      }
      if (f.dist <= 0) landed();
    }
  }
  /* a finger or a key while he fishes: true if it was meant for the fish */
  function press(on) {
    if (DEEP.st) return DEEP.press(on);
    if (!st) return false;
    down = on;
    if (!on) return true;
    if (st === 'bite') strike();
    else if (st === 'wait' && f.t > 0.25) {
      if (Math.abs(f.o.x - f.x) < 60) {
        say('Too soon. It is only looking.');
        f.t = -0.6;
      } else stop('');
    }
    return true;
  }
  /* a touch on the water: a shadow, or close to one */
  function tap(x, y, finger = 8) {
    if (DEEP.tap(x, y)) return true;
    if (!can() || st) return false;
    const o = shadows.filter(o => o.a > 0.3 && !o.st && Math.abs(o.x - x) < 34 + finger && Math.abs(o.y - y) < 20 + finger).sort((a, b) => Math.abs(a.x - x) - Math.abs(b.x - x))[0]; // prettier-ignore
    if (!o) return false;
    if (Math.abs(o.x - heroX()) > REACH) return false;
    if (DAY.tired(PULL)) return true;
    cast(o);
    return true;
  }
  /* a cast at the water: the fish that is about comes to the float. With none about, one is called, and it stays when the line is taken in,
     so casting again and again does not shop for a rarer one */
  function castAt(x, y) {
    const [y0, y1] = LEVEL(),
      at = { x, y: clamp(y, y0 - 40, y1 + 20) };
    let o = shadows.filter(o => o.a > 0 && !o.st && Math.abs(o.x - heroX()) <= REACH + 130).sort((a, b) => Math.abs(a.x - x) - Math.abs(b.x - x))[0]; // prettier-ignore
    if (!o) {
      const side = Math.sign(heroX() - x) || 1; // from his side of the float, so it stays within a later cast
      o = { k: pick(lesson()), x: x + side * (90 + Math.random() * 30), y: (y0 + y1) / 2, dir: -side, v: 12, t: 0, turn: 5, a: 0.15, st: '' }; // prettier-ignore
      shadows.push(o);
    }
    cast(o, at);
  }
  /* a touch anywhere on the water beside him. Where no line can go, he says why, once in a while */
  let hinted = -99;
  function near(x, y) {
    if (y < (land() ? SHORE + 4 : KEEL + 8) || st || DEEP.st || DEEP.ready() || player.room || INDOORS.now() || Math.abs(x - heroX()) > REACH + 60) return false; // prettier-ignore
    const why = s => {
      if (time - hinted < 12) return false;
      hinted = time;
      toast(s, 4);
      return true;
    };
    /* on the first day and under way he is only told: the touch goes on to do what it did before, walk him and bring the camera in */
    if (!rod() && DAY.state.n < 2) return why('Something moves down there. A rod would be nice.') && false;
    if (!rod()) return why('Grandpa’s old rod leans beside the crate, at the stern. Take it, and fish from here.');
    if (!can()) {
      if (land()) return false;
      if (Math.abs(ship.v) >= 40) return why('Too fast for a line. Stop the boat first.') && false;
      return player.st === 'walk' && player.y < DECK - 60 && why('Too high up. Fish from the lower deck, the raft, or a quay.'); // prettier-ignore
    }
    if (!DAY.tired(PULL)) castAt(x, y);
    return true;
  }
  /* he stands still by the water: the sign comes, stays a while, and leaves the boat unlabelled again */
  const SOON = 0.5,
    LINGER = 4,
    FADE = 0.6;
  let still = 0;
  function watch(dt) {
    const quiet = can() && !st && !trip && !HERO.acting && !STORY.talking && $('modal').hidden && Math.abs(player.vx) < 5; // prettier-ignore
    still = quiet ? still + dt : 0;
  }
  /* 0 when the sign is not to be seen; before the first fish it does not leave */
  const glow = () => (still < SOON ? 0 : lesson() ? 1 : clamp((SOON + LINGER - still) / FADE, 0, 1));
  function option() {
    if (!can() || st || DEEP.st || STORY.talking) return null;
    const sign = { x: player.x, y: player.y, fish: true, s: 'Cast a line' };
    if (DEEP.ready()) return { ...sign, f: () => DEEP.tap(heroX() + player.dir * 150, KEEL + 40) };
    const f = () => {
      if (DAY.tired(PULL)) return;
      const o = shadows.filter(o => o.a > 0.3 && !o.st && Math.abs(o.x - heroX()) < 200).sort((a, b) => Math.abs(a.x - heroX()) - Math.abs(b.x - heroX()))[0]; // prettier-ignore
      if (o) return cast(o);
      const [a, b] = LEVEL();
      castAt(heroX() + player.dir * 110, (a + b) / 2);
    };
    return { ...sign, f };
  }

  /* ---------- how it looks ---------- */
  function shape(c, k) {
    const q = KINDS[k],
      l = 9 + Math.min(26, ((q.cm[0] + q.cm[1]) / 2) * 0.32),
      w = k === 'ray' ? l * 0.62 : k === 'eel' ? l * 0.14 : l * 0.27;
    c.beginPath();
    c.ellipse(0, 0, l, w, 0, 0, 7);
    c.fill();
    c.beginPath();
    c.moveTo(-l * 0.8, 0);
    c.lineTo(-l * 1.35, -w * 0.9);
    c.lineTo(-l * 1.35, w * 0.9);
    c.fill();
  }
  /* the tip of his rod, in the world. js/hero.js draws the rod with the same numbers */
  const lean = () => (DEEP.st ? DEEP.lean() : st === 'cast' ? -0.9 + Math.min(1, Math.max(0, f.t - 0.15) / 0.25) * 1.75 : st === 'pull' ? (down ? 0.42 : 0.72) + (f.fights ? 0.08 * Math.sin(f.t * 22) : 0) : 0.85); // prettier-ignore
  const HAND = [15, 56],
    LONG = 66;
  const bend = () => (DEEP.st ? DEEP.bend() : st === 'pull' ? 0.25 + 0.55 * f.strain + (down ? 0.2 : 0) : 0.06);
  const tip = () => {
    const a = lean() + bend() * 0.55;
    return [heroX() + player.dir * (HAND[0] + Math.sin(a) * LONG), player.y - HAND[1] - Math.cos(a) * LONG + (land() ? 0 : ship.bob)]; // prettier-ignore
  };
  function arrow(c, x, y) {
    c.beginPath();
    c.moveTo(x, y);
    c.lineTo(x - 10, y - 12);
    c.lineTo(x - 4, y - 12);
    c.lineTo(x - 4, y - 24);
    c.lineTo(x + 4, y - 24);
    c.lineTo(x + 4, y - 12);
    c.lineTo(x + 10, y - 12);
    c.closePath();
    c.lineJoin = 'round';
    c.lineWidth = 4;
    c.strokeStyle = '#4a2c1f';
    c.stroke();
    c.fillStyle = '#ffd25e';
    c.fill();
  }
  function draw(c, T) {
    for (const o of shadows) {
      if (!o.a || (o === f?.o && st === 'cast' && f.t > 9)) continue;
      c.save();
      c.globalAlpha = 0.5 * o.a;
      c.fillStyle = '#12304f';
      c.translate(o.x, o.y + 5 + (calm ? 0 : Math.sin(T * 1.6 + o.x * 0.01) * 1.4));
      c.scale(o.dir, 1);
      shape(c, o.k);
      c.restore();
    }
    /* during the lesson an arrow shows which shadow is meant */
    const near = !st && lesson() && can() && shadows.filter(o => o.a > 0.3 && !o.st).sort((p, q) => Math.abs(p.x - heroX()) - Math.abs(q.x - heroX()))[0]; // prettier-ignore
    if (near) arrow(c, near.x, near.y - 16 + (calm ? 0 : Math.sin(T * 4) * 4));
    /* one arrow at the stern: the rod first, then the post that waits (its flag is only a few dots on a small phone) */
    const at = player.on === 'ship' && !player.room && (waits() ? ROD[1] : STORY.mail() && PORCH.MAIL);
    if (at) arrow(c, at + ship.x, DECK - 136 + ship.bob + (calm ? 0 : Math.sin(T * 4) * 4));
    if (!st) return;
    const [x0, y0] = tip(),
      t = st === 'cast' ? clamp((f.t - 0.3) / 0.45, 0, 1) : 1,
      x = x0 + (f.x - x0) * t,
      y = y0 + (f.y - y0) * t - (st === 'cast' ? 60 * t * (1 - t) : 0) + (st === 'bite' ? 7 : st === 'wait' ? f.dip * 4 + (calm ? 0 : Math.sin(T * 2.2) * 1.2) : 0), // prettier-ignore
      s = st === 'pull' ? f.strain : 0;
    c.lineWidth = 1.4;
    c.strokeStyle = s > 0.05 || f.fights ? `rgb(${Math.round(240 - 10 * s)},${Math.round(200 - 130 * s)},${Math.round(180 - 120 * s)})` : '#f4f1e6'; // prettier-ignore
    c.beginPath();
    c.moveTo(x0, y0);
    c.quadraticCurveTo((x0 + x) / 2, (y0 + y) / 2 + (st === 'pull' ? 4 : 26), x, y);
    c.stroke();
    if (st !== 'pull') {
      c.fillStyle = '#fbf7ea';
      c.beginPath();
      c.ellipse(x, y, 4.2, 5, 0, 0, 7);
      c.fill();
      c.fillStyle = '#d8483f';
      c.beginPath();
      c.ellipse(x, y - 1.6, 4.2, 3.4, 0, 0, 7);
      c.fill();
    }
    if (st === 'bite') {
      c.strokeStyle = '#ffffff';
      c.globalAlpha = 0.8;
      for (const r of [0, 0.5]) {
        const q = (f.t * 1.6 + r) % 1;
        c.beginPath();
        c.ellipse(f.x, f.y + 4, 8 + 22 * q, 3 + 7 * q, 0, 0, 7);
        c.stroke();
      }
      c.globalAlpha = 1;
      c.fillStyle = '#ffd25e';
      c.strokeStyle = '#4a2c1f';
      c.lineWidth = 4;
      c.lineJoin = 'round';
      c.beginPath();
      c.rect(f.x - 3, f.y - 40, 6, 16);
      c.rect(f.x - 3, f.y - 20, 6, 5);
      c.stroke();
      c.fill();
    }
    if (st === 'pull') {
      /* how near it is, and how tight the line: one ring over his head */
      const X = heroX(),
        Y = player.y - 142 + (land() ? 0 : ship.bob),
        near = clamp(1 - f.dist, 0, 1);
      c.lineCap = 'round';
      c.lineWidth = 11;
      c.strokeStyle = '#4a2c1f';
      c.beginPath();
      c.arc(X, Y, 17, 0, 6.3);
      c.stroke();
      c.lineWidth = 7;
      c.strokeStyle = '#f3e2b8';
      c.beginPath();
      c.arc(X, Y, 17, 0, 6.3);
      c.stroke();
      c.strokeStyle = f.fights || s > 0.6 ? '#d8483f' : '#4fa36b';
      c.beginPath();
      c.arc(X, Y, 17, -1.57, -1.57 + 6.28 * Math.max(0.02, near));
      c.stroke();
      c.fillStyle = f.fights ? '#d8483f' : '#4fa36b';
      c.beginPath();
      if (f.fights) c.rect(X - 6, Y - 6, 12, 12);
      else c.ellipse(X, Y, 6, 6, 0, 0, 7);
      c.fill();
    }
  }
  const box = () => {
    const L = shadows.filter(o => o.a).map(o => [o.x - 55, o.y - (lesson() ? 50 : 22), o.x + 55, o.y + 26]);
    const at = player.on === 'ship' && (waits() ? ROD[1] : STORY.mail() && PORCH.MAIL);
    if (at) L.push([at + ship.x - 14, DECK - 175, at + ship.x + 14, DECK - 120]);
    if (st) {
      const [x, y] = tip();
      L.push([
        Math.min(x, f.x, heroX()) - 70,
        Math.min(y, player.y - 175) - 20,
        Math.max(x, f.x, heroX()) + 70,
        f.y + 40,
      ]);
    }
    return L;
  };

  /* ---------- the fish book ---------- */
  function page() {
    const B = S().book,
      n = Object.keys(B).length;
    const how = `<details${n ? '' : ' open'}><summary>How to fish</summary><ol><li>Stand on deck or at the edge of a quay, and touch the water. Touch a shadow, and that one comes.</li><li>Wait until the float goes under, then touch anywhere.</li><li>Hold to reel it in.</li><li>Let go while the line is red. Common fish never break it.</li></ol><p>A catch takes ${PULL} energy. Five of a kind a day sell at the full price, the rest at half.</p></details>`;
    return `${how}<p>${n ? `${n} of ${Object.keys(KINDS).length} kinds` : 'Nothing yet. Stand by the water and cast.'}</p><div class="fishes">${Object.entries(
      KINDS,
    )
      .map(([k, q]) =>
        B[k]
          ? `<div>${DAY.icon(k, 44)}<b>${DAY.ITEMS[k].n}</b><small>longest ${B[k][1]} cm · caught ${B[k][0]}</small></div>`
          : `<div class="dim">${DAY.icon(k, 44)}<b>?</b><small>${q.tip}</small></div>`,
      )
      .join('')}</div>`;
  }
  const give = n => (S().rod = Math.max(S().rod, n));
  return { KINDS, PULL, S, rod, lamplit, give, take, tapRod, walkToRod, drawRod, goal, advice, waters, bites, shadows, can, cast, stop, press, tap, near, option, glow, update, won, say, tip, draw, box, page, lean, bend, HAND, LONG, get st() { return DEEP.st || st; }, get f() { return f; } }; // prettier-ignore
})();
