/* Sailing because it feels good (2a+e): wind to catch with the sail, a swell to ride, a whistle that is answered, an album of
   real pictures, a seat at the bow. One sign at the helm changes with what is there; whoever leaves it alone loses nothing. */
'use strict';

const SAIL = (() => {
  const ALBUM_KEY = SAVE_KEY + '-album',
    ROW = 7, // gusts in one row
    GAP = 1.35, // seconds between two of them, at the speed he had when they came
    NEAR = 135, // so near the mast a gust can be caught
    HIGH = 14, // how far a swell lifts the boat
    WIDE = 200, // half a swell
    STEPS = [1, 9 / 8, 5 / 4, 3 / 2, 5 / 3, 2, 9 / 4, 5 / 2]; // the tune of the wind, one note a gust
  const mast = () => ship.x + 1044 + extW(),
    middle = () => ship.x + 750,
    at = () => player.st === 'helm',
    S = () => {
      const s = (DAY.state.sail ??= {});
      s.best ??= 0;
      s.soft ??= {};
      s.album ??= {};
      s.met ??= {};
      return s;
    };
  let gusts = [], // { x, y, n, got, gone }
    swell = null, // { x, rode }
    next = 7,
    chain = 0,
    left = 0, // seconds the push still lasts
    power = 0,
    wide = 0, // how far the sail is open
    wish = 0, // a press a little early still counts
    quiet = 0, // the whistle rests
    reply = null, // { t, f }
    flash = 0,
    sat = 0, // how long he has been sitting at the bow
    glide = false, // the lever was let go under way: does she reach the quay by herself?
    was = 0,
    kept = { k: 'horn', t: 0 }; // what the sign shows; it holds on for a moment
  const meet = (k, s) => {
    if (S().met[k]) return;
    S().met[k] = 1;
    toast(s, 6);
  };
  const push = () => (left > 0 && ship.thr && !VOYAGE.to ? power * Math.min(1, left) : 0);
  const way = () => Math.sign(ship.v) || 1;
  const lift = () => {
    if (!swell || calm) return 0;
    const d = (middle() - swell.x) / WIDE;
    return Math.abs(d) < 2.5 ? -HIGH * Math.exp(-d * d * 1.6) : 0;
  };

  /* ---------- what comes ---------- */
  function wind() {
    const d = way(),
      v = Math.max(230, Math.abs(ship.v));
    gusts = [];
    for (let n = 0; n < ROW; n++) {
      const x = mast() + d * v * (2.8 + n * GAP);
      if (x > SEA_RANGE[0] + 900 && x < SEA_RANGE[1] + 900)
        gusts.push({ x, n, y: 462 + 24 * Math.sin(n * 1.7 + x), d, got: 0 });
    }
    meet('wind', 'A row of wind ahead. Touch the sail as each gust reaches the mast.');
  }
  function wave() {
    swell = { x: middle() + way() * Math.max(230, Math.abs(ship.v)) * 4, rode: false };
    meet('swell', 'A long swell. Touch the wave at its top, and slide down.');
  }
  const lost = () => {
    chain = 0;
  };
  function caught(g) {
    g.got = time;
    chain++;
    left = 3;
    power = 0.45;
    SOUND.play('gust');
    SOUND.play('chime', { pitch: STEPS[Math.min(chain - 1, STEPS.length - 1)] });
    const s = S();
    s.best = Math.max(s.best, chain);
    if (chain === ROW) {
      SOUND.play('goal', { vol: 0.7 });
      s.row = DAY.state.n;
      WILD.L.some(o => o.k === 'dolphins') || WILD.call('dolphins');
      meet('row', 'Seven in a row. Somebody wants to race you.');
    }
    if (chain % ROW === 0) saveGame();
  }

  /* ---------- the one sign ---------- */
  const ahead = () => gusts.find(g => !g.got && !g.gone && (g.x - mast()) * g.d > -NEAR),
    span = g => ((g.x - mast()) * g.d) / Math.max(120, Math.abs(ship.v)); // seconds until it is here
  const onTop = () => swell && !swell.rode && Math.abs(middle() - swell.x) < 105;
  function kindNow() {
    if (at()) {
      if (swell && !swell.rode) {
        const t = ((swell.x - middle()) * way()) / Math.max(120, Math.abs(ship.v));
        if (t < 1.4 && t > -0.5) return 'wave';
      }
      const g = ahead();
      if (g && span(g) < 1.9) return 'sail';
    }
    return subject() ? 'photo' : at() ? 'horn' : null;
  }
  function kind() {
    const k = kindNow();
    if (k !== kept.k) {
      /* wind and wave come at once; what they leave behind waits, so a late finger does not blow the whistle */
      if (/wave|sail/.test(kept.k || '') && !/wave|sail/.test(k || '') && at()) {
        if (!kept.t) kept.t = time;
        if (time - kept.t < 0.6) return kept.k;
      }
      kept = { k, t: 0 };
    } else kept.t = 0;
    return k;
  }
  const hot = () => {
    const g = ahead();
    return kept.k === 'wave' ? !!onTop() : kept.k === 'sail' && !!g && Math.abs(g.x - mast()) < NEAR;
  };
  function press() {
    const k = kind();
    if (k === 'wave') {
      if (!onTop()) return (wish = 0.4);
      swell.rode = true;
      left = 4;
      power = 0.6;
      SOUND.play('splash', { vol: 1, pitch: 0.7 });
      SOUND.play('gust');
      const x = ship.x + (way() > 0 ? 1130 + extW() : tail() + 20);
      for (let i = 0; i < 3; i++) WILD.splash(x + way() * i * 26, KEEL - 4, 12, 150 - i * 30);
      return;
    }
    if (k === 'sail') {
      const g = ahead();
      if (g && Math.abs(g.x - mast()) < NEAR) caught(g);
      else wish = 0.4;
      return;
    }
    if (k === 'photo') return shoot();
    if (k === 'horn') whistle();
  }

  /* ---------- the whistle ---------- */
  function whistle() {
    if (quiet > 0) return;
    quiet = 2.6;
    SOUND.play('horn');
    const o = k => WILD.L.find(q => q.k === k),
      bow = ship.x + helmX(),
      q = PORTS.find(q => bow > q.quay[0] - 500 && ship.x + tail() < q.quay[1] + 500);
    const far = o('sail'),
      d = o('dolphins');
    let f;
    if (far) f = () => (WILD.KINDS.sail.touch(far), SOUND.play('horn', { vol: 0.3, pitch: 1.35 }));
    else if (d) f = () => WILD.L.filter(q => q.k === 'dolphins').forEach(q => WILD.KINDS.dolphins.touch(q));
    else if (o('gulls')) f = () => WILD.L.filter(q => q.k === 'gulls').forEach(q => WILD.KINDS.gulls.touch(q));
    else if (q && world.hour > 7 && world.hour < 21)
      f = () => (SOUND.play('horn', { vol: 0.16, pitch: 1.6 }), toast(`Somebody at ${q.name.replace('The ', 'the ')} waves with both arms.`, 4)); // prettier-ignore
    else if (WILD.KINDS.dolphins.when() && (S().called || 0) < DAY.state.n)
      f = () => {
        S().called = DAY.state.n;
        WILD.call('dolphins');
        toast('They heard you from very far.', 4);
      };
    else f = () => SOUND.play('horn', { vol: 0.14, pitch: 0.98 }); // the hills give it back
    reply = { t: 1.3, f };
  }

  /* ---------- the album ---------- */
  const wild =
    (k, up = 0) =>
    () => {
      const o = WILD.L.find(o => o.k === k && !(o.t < 0));
      if (!o) return null;
      const [x, y] = WILD.KINDS[k].at(o);
      return [x, y - up];
    };
  const sky = f => () => {
    const o = AIR.orb(camera.x - viewW / 2, camera.y - viewH / 2);
    return f(o) ? [o.x, o.y + 95] : null;
  };
  /* n: its name in the album; hint: until it is taken; at: where it is now, in the world, or null */
  const VIEWS = {
    dolphins: { n: 'Dolphins, racing', hint: 'They like speed', at: wild('dolphins', 40) },
    turtle: { n: 'A turtle, in no hurry', hint: 'Slow, and older than the harbor', at: wild('turtle') },
    leap: { n: 'A fish that wanted to see', hint: 'A second out of the water', at: wild('leap', 20) },
    gulls: { n: 'Gulls', hint: 'White, and loud', at: wild('gulls') },
    flock: { n: 'Birds, far away', hint: 'High, and going somewhere', at: wild('flock') },
    sail: { n: 'A boat with a lantern', hint: 'Far out, somebody else', at: wild('sail', 20) },
    rainbow: { n: 'After the shower', hint: 'Early in the afternoon, some days', at: () => SURPRISE.bowTop() },
    sunrise: { n: 'Sunrise', hint: 'Be at sea before seven', at: sky(o => o.sun && o.k < 0.16) },
    sunset: { n: 'Sunset', hint: 'Be at sea when it turns gold', at: sky(o => o.sun && o.k > 0.84) },
    moon: { n: 'The moon on the water', hint: 'A clear night', at: sky(o => !o.sun && o.k > 0.1 && o.k < 0.9) },
    harbor: {
      n: 'Lantern Harbor, from the sea',
      hint: 'Look back when you leave',
      at: () => {
        const [a, b] = PORTS.find(q => q.name === 'Lantern Harbor').quay;
        return ship.x + helmX() < a - 60 || ship.x + tail() > b + 60 ? [clamp(camera.x, a + 200, b - 200), 440] : null;
      },
    },
    row: { n: 'Seven gusts in a row', hint: 'Catch the wind, and then again', at: () => (chain >= ROW ? [mast(), 400] : null) }, // prettier-ignore
  };
  const FRAME = [470, 314]; // what one picture shows, in units of the world
  /* wholly in sight, so that the picture has it in it */
  const inSight = p =>
    p &&
    Math.abs(p[0] - camera.x) < viewW / 2 - 70 &&
    p[1] > camera.y - viewH / 2 + 50 &&
    p[1] < Math.min(camera.y + viewH / 2 - 60, KEEL + 150);
  let seenAt = -1,
    seen = null;
  function subject() {
    if (seenAt === time) return seen;
    seenAt = time;
    seen = null;
    if (player.on !== 'ship' || player.room || arranging || decorZone || DEEP.st || !(at() || VOYAGE.to)) return null;
    const A = S().album;
    let old = null;
    for (const k in VIEWS) {
      if (A[k] === DAY.state.n || (A[k] && k === 'gulls')) continue; // one a day of each is plenty
      const p = VIEWS[k].at();
      if (!inSight(p)) continue;
      if (!A[k]) return (seen = { k, p });
      old ??= { k, p };
    }
    /* a second picture of the same is offered only when it is rare */
    return (seen = old && /dolphins|rainbow|row|moon/.test(old.k) ? old : null);
  }
  let shots = null; // the pictures themselves, apart from the save: they are large
  const pictures = () => {
    if (!shots)
      try {
        shots = JSON.parse(localStorage.getItem(ALBUM_KEY)) || {};
      } catch {
        shots = {};
      }
    return shots;
  };
  let loaded = {};
  /* as a canvas the brush of the graphics card can use */
  function print(k) {
    const d = pictures()[k];
    if (!d) return null;
    if (loaded[k]?.d === d) return loaded[k].q;
    const q = document.createElement('canvas');
    q.width = 288;
    q.height = 192;
    loaded[k] = { d, q: null };
    const im = new Image(),
      mine = loaded[k];
    im.onload = () => {
      q.getContext('2d').drawImage(im, 0, 0, 288, 192);
      q.piece = true;
      mine.q = q;
      shipDirty = true;
    };
    im.src = d;
    return null;
  }
  function shoot() {
    const o = subject();
    if (!o) return;
    const all = STAGE.picture(),
      w = Math.min(FRAME[0] * scale, screenW),
      h = (w * 2) / 3,
      x = clamp((o.p[0] - camera.x) * scale + screenW / 2 - w / 2, 0, screenW - w),
      y = clamp((o.p[1] - camera.y) * scale + screenH / 2 - h / 2, 0, Math.max(0, screenH - h)),
      q = document.createElement('canvas');
    q.width = 288;
    q.height = 192;
    q.getContext('2d').drawImage(all, x, y, w, h, 0, 0, 288, 192);
    SOUND.play('shutter');
    flash = 1;
    let d;
    try {
      d = q.toDataURL('image/jpeg', 0.8);
    } catch {
      return toast('Opened from a file, a browser keeps no pictures. On the site it does.', 5);
    }
    const s = S(),
      first = !s.album[o.k];
    s.album[o.k] = DAY.state.n;
    pictures()[o.k] = d;
    try {
      localStorage.setItem(ALBUM_KEY, JSON.stringify(shots));
    } catch {}
    const n = Object.keys(s.album).length;
    if (first && n >= 3 && !s.frame) {
      s.frame = 1;
      DECOR.add('photoframe');
      toast('Three pictures. A frame for them lies in your crates.', 5);
    } else toast(first ? `${VIEWS[o.k].n}. Picture ${n} of 12.` : `${VIEWS[o.k].n}, once more.`, 4);
    saveGame();
  }
  const taken = () => Object.keys(VIEWS).filter(k => S().album[k]);
  const page = () =>
    `<div class="album">${[...taken(), ...Object.keys(VIEWS).filter(k => !S().album[k])]
      .map(k =>
        S().album[k]
          ? `<figure>${pictures()[k] ? `<img src="${pictures()[k]}" alt="">` : '<i></i>'}<figcaption>${VIEWS[k].n}<small>Day ${S().album[k]}</small></figcaption></figure>`
          : `<figure class="no"><i>?</i><figcaption>${VIEWS[k].hint}</figcaption></figure>`,
      )
      .join('')}</div>${S().best ? `<p>Most gusts in a row: ${S().best}</p>` : ''}`;
  /* the frame on a wall: which one hangs in it, and the next */
  const inFrame = o => print(S().album[o.p] ? o.p : taken().at(-1));
  function turn(o) {
    const L = taken();
    if (!L.length) return toast('Empty still. The sign at the helm takes pictures.', 4);
    o.p = L[(L.indexOf(S().album[o.p] ? o.p : L.at(-1)) + 1) % L.length];
    print(o.p);
    shipDirty = true;
    toast(VIEWS[o.p].n, 3);
    SOUND.play('page');
    saveGame();
  }

  /* ---------- a seat at the bow ---------- */
  const SEAT = 26;
  const atBow = () => bowX() - 14;
  const option = () =>
    player.x > bowX() - 20 && Math.abs(player.y - DECK) < 3 && HERO.doing !== 'sit'
      ? {
          x: player.x,
          y: player.y,
          s: 'Sit at the bow',
          f: () => {
            Object.assign(player, { x: atBow() + 6, dir: 1, vx: 0 });
            HERO.s.seat = SEAT;
            seatTarget = -SEAT; // the deck is his seat, and his feet hang over the water
            sitTime = 0;
            HERO.act('sit');
            sat = 0.001;
            SOUND.play('chair', { vol: 0.6 });
            for (const q of [CAT, PIP, BIRD]) q.WALK.come?.();
            meet('bow', 'Nothing to do here but look. It gives a little energy back.');
          },
        }
      : null;
  const away = () => smooth(clamp((sat - 1.5) / 9, 0, 1)); // the picture widens slowly

  function update(dt) {
    left = Math.max(0, left - dt);
    quiet = Math.max(0, quiet - dt);
    flash = Math.max(0, flash - dt * 3);
    const blow = left > 0 && ship.thr && !VOYAGE.to && !swell?.rode ? 1 : 0;
    wide = clamp(wide + (blow ? 3.4 : -1.7) * dt, 0, 1);
    if (reply && (reply.t -= dt) <= 0) {
      reply.f();
      reply = null;
    }
    if (sat) sat = (HERO.doing === 'sit' || sat < 0.5) && player.on === 'ship' && !player.room ? sat + dt : 0;
    /* a press a little early */
    if (wish > 0) {
      wish -= dt;
      const g = ahead();
      if (kept.k === 'wave' ? onTop() : g && Math.abs(g.x - mast()) < NEAR) {
        wish = 0;
        press();
      }
    }
    for (const g of gusts)
      if (!g.got && !g.gone && (g.x - mast()) * g.d < -NEAR) {
        g.gone = time;
        if (at()) lost();
      }
    if (gusts.length && gusts.every(g => (g.got || g.gone) && time - (g.got || g.gone) > 1.5)) {
      gusts = [];
      next = 9 + Math.random() * 9;
    }
    if (gusts.length && (Math.sign(ship.v) === -gusts[0].d || (!at() && !VOYAGE.to) || !ship.v)) {
      gusts = gusts.filter(g => g.got && time - g.got < 1.5);
      if (!gusts.length) next = 6;
    }
    if (swell) {
      swell.x -= way() * 30 * dt;
      if (Math.abs(swell.x - middle()) > 2600 || (swell.x - middle()) * way() < -WIDE * 4) {
        swell = null;
        next = 8 + Math.random() * 8;
      }
    }
    if (
      at() &&
      !VOYAGE.to &&
      !gusts.length &&
      !swell &&
      Math.abs(ship.v) > 110 &&
      TIDE.openness() > 0.35 &&
      !FISH.st &&
      !DEEP.st
    ) {
      if ((next -= dt) <= 0) S().met.wind && Math.random() < 0.3 ? wave() : wind();
    }
    /* does she reach the quay by herself, with one good moment of the hand? */
    if (ship.thr) glide = false;
    else if (was && Math.abs(ship.v) > 90 && at()) glide = true;
    was = ship.thr;
    if (glide && !ship.v) {
      glide = false;
      const q = ASHORE.reaches(ship.x)?.port,
        n = DAY.state.n;
      if (q && S().soft[q.name] !== n) {
        S().soft[q.name] = n;
        SOUND.play('arrive');
        toast(['Softly done. The ropes hardly moved.', 'She lay down like a cat.', 'Not a cup fell over.'][(n + q.name.length) % 3], 4); // prettier-ignore
        saveGame();
      }
    }
  }

  /* ---------- how it looks ---------- */
  function drawSail(c) {
    if (wide < 0.01) return;
    const im = images.sail,
      [x0, y0, x1, y1] = BOAT_ART.at.sail,
      W = x1 - x0,
      H = y1 - y0,
      e = smooth(wide),
      N = 32;
    /* it opens from the mast outwards and then breathes */
    for (let i = 0; i < N; i++) {
      const a = i / N,
        t = calm ? 0 : Math.sin(time * 5 - a * 3.2) * 3.2 * a * e,
        w = (W * e) / N;
      c.drawImage(im, a * im.width, 0, im.width / N, im.height, 1040 + extW() + a * W * e, 188 + t, w + 0.4, H);
    }
  }
  const sailBox = () => (wide > 0.01 && player.on === 'ship' ? [1034 + extW(), 180, 1176 + extW(), 550] : null);
  const shown = (i, L, R) => {
    const g = gusts.filter(g => time - (g.got || g.gone || time) < 0.9 && g.x > L - 160 && g.x < R + 160)[i];
    return g || null;
  };
  /* three lines of wind, each with a curl at its head */
  function drawGust(c, g) {
    const t = time * 1.6 + g.n,
      near = Math.abs(g.x - mast()) < NEAR && !g.got && !g.gone,
      out = g.got ? (time - g.got) / 0.9 : g.gone ? (time - g.gone) / 0.9 : 0;
    c.save();
    c.translate(g.x - (g.got ? g.d * -out * 90 : 0), g.y);
    c.scale(-g.d, 1);
    c.lineCap = 'round';
    for (const [y, len, r, w] of [
      [-34, 118, 13, 4],
      [0, 156, 18, 5.4],
      [34, 98, 11, 3.6],
    ]) {
      const s = calm ? 0 : Math.sin(t * 2 + y) * 5,
        path = () => {
          c.beginPath();
          c.moveTo(-len / 2, y + s * 0.4);
          c.bezierCurveTo(-len / 6, y - 9 + s, len / 6, y + 9 - s, len / 2, y);
          c.bezierCurveTo(
            len / 2 + r * 1.4,
            y - r * 0.2,
            len / 2 + r * 1.2,
            y - r * 1.7,
            len / 2 - r * 0.1,
            y - r * 1.6,
          );
          c.bezierCurveTo(
            len / 2 - r * 1.1,
            y - r * 1.4,
            len / 2 - r * 0.9,
            y - r * 0.5,
            len / 2 - r * 0.2,
            y - r * 0.6,
          );
          c.stroke();
        };
      c.globalAlpha = (1 - out) * (near ? 0.5 : 0.28);
      c.strokeStyle = near ? '#fff0b8' : '#5f9fc4';
      c.lineWidth = w + (near ? 6 : 2.6);
      path();
      c.globalAlpha = (1 - out) * 0.95;
      c.strokeStyle = '#ffffff';
      c.lineWidth = w;
      path();
    }
    c.restore();
  }
  function drawSwell(c, L, R) {
    if (!swell) return;
    const x = swell.x,
      top = u => KEEL + 8 - 66 * Math.exp(-u * u * 2.2);
    if (x < L - 520 || x > R + 520) return;
    const P = [];
    for (let i = 0; i <= 28; i++) {
      const u = (i / 28) * 4 - 2;
      P.push([x + u * WIDE, top(u) + (calm ? 0 : Math.sin(u * 9 + time * 2) * 1.6)]);
    }
    for (const [dy, col, a] of [
      [0, '#d6f2f6', 0.62],
      [6, '#46a9c2', 0.78],
      [26, '#1f7599', 0.6],
    ]) {
      c.globalAlpha = a;
      c.fillStyle = col;
      c.beginPath();
      c.moveTo(P[0][0], KEEL + 14);
      for (const [a, b] of P) c.lineTo(a, Math.min(KEEL + 14, b + dy));
      c.lineTo(P.at(-1)[0], KEEL + 14);
      c.fill();
    }
    /* foam at its crest */
    c.globalAlpha = 0.9;
    c.strokeStyle = '#ffffff';
    c.lineCap = 'round';
    c.lineWidth = 3.4;
    c.beginPath();
    P.slice(9, 20).forEach(([a, b], i) => (i ? c.lineTo(a, b) : c.moveTo(a, b)));
    c.stroke();
    c.globalAlpha = 1;
  }
  const swellBox = () => (swell ? [swell.x - WIDE * 2 - 6, KEEL - 66, swell.x + WIDE * 2 + 6, KEEL + 18] : null);

  return {
    VIEWS,
    push,
    lift,
    kind,
    hot,
    press,
    option,
    away,
    update,
    page,
    taken,
    turn,
    inFrame,
    drawSail,
    sailBox,
    shown,
    drawGust,
    drawSwell,
    swellBox,
    wind,
    wave,
    get chain() {
      return chain;
    },
    get flash() {
      return flash;
    },
    get gusts() {
      return gusts;
    },
    get swell() {
      return swell;
    },
    calm() {
      gusts = [];
      swell = null;
      chain = left = wide = sat = 0;
      next = 7;
    },
  };
})();
