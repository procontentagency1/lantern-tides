/* A trial, only in the sandbox: fishing with the water below in sight (docs/PLAN.md, 2a+f). One picture, two worlds: he stands above with his rod, the fish live below.
   One gesture does it all: hold and the hook rises, let go and it sinks. A fish that bites is held too, and let go while it fights.
   The pictures are made by art/kit/deep.py. What a catch costs and brings stays with js/fish.js. Kept: DAY.state.fish.ways = { kind: 1 once he knows how to tempt it } */
'use strict';
const DEEP = (() => {
  const TOP = KEEL, // the skin of the water
    FLOOR_Y = TOP + 284,
    REACH = 272, // as far down as the line goes
    WIDE = 1200,
    SINK = 46,
    RISE = 74,
    HOOKED = 17; // so near a fish must be to take it
  /* deep: between which depths it lives; n: how many; swim: its speed; big: its length beside its painting */
  const LIVES = {
    glassfin: { deep: [34, 130], n: 4, swim: 34, big: 0.86, hint: 'Curious. It comes to anything.', way: 'Comes to look at anything.' }, // prettier-ignore
    puffcod: { deep: [120, 240], n: 2, swim: 25, big: 1.3, hint: 'Hungry, and not very quick. It is faster to lift the hook than to argue.', way: 'Chases every hook. Lift yours to lose it.' }, // prettier-ignore
    ribbon: { deep: [90, 215], n: 2, swim: 40, big: 1.05, hint: 'It seems to like things that rise.', way: 'Dances after a hook that is rising.' }, // prettier-ignore
  };
  const NAMES = ['quay', 'pile', 'floor', 'weed1', 'weed2', 'weed3', 'hull', ...Object.keys(LIVES)];
  let trial = false, // the sandbox has opened it
    asked = false, // its pictures are on their way, or here
    here = 0, // how many pictures have come
    st = '', // cast, down, bite, pull, leap
    open = 0, // 0 the sea from above, 1 seen into
    held = false,
    t = 0,
    press0 = 0,
    from = 0,
    hook = null, // x, y, v, glow, was: the deepest it has been
    fish = [],
    f = null; // the one on the hook
  const land = () => player.on === 'land',
    heroX = () => (land() ? player.x : player.x + ship.x),
    ready = () => trial && here === NAMES.length && FISH.waters() === 'harbor',
    depth = y => clamp((y - TOP) / (FLOOR_Y - TOP), 0, 1),
    ways = () => (FISH.S().ways ??= {}),
    any = (a, b) => a + Math.random() * (b - a);
  /* the pictures come when the trial is opened, not before: nobody else pays for them */
  async function start() {
    trial = true;
    if (asked) return;
    asked = true;
    for (const n of NAMES) {
      await ARRIVALS.bring('deep_' + n);
      here++;
    }
  }

  /* every other moment of the sandbox fishes the old way, so the two can be compared */
  function end() {
    stop();
    trial = false;
    open = 0;
    document.body.classList.remove('deep');
  }

  /* ---------- the fish and their ways ---------- */
  function hatch(k, x = heroX() + any(-520, 520)) {
    const q = LIVES[k];
    return { k, x, y: TOP + any(...q.deep), dir: Math.random() < 0.5 ? -1 : 1, vx: 0, vy: 0, to: null, rest: any(0, 2), beat: any(0, 6), love: 0, shy: 0, a: 0, size: any(0.9, 1.12) }; // prettier-ignore
  }
  const awake = k => {
    const [a, b] = FISH.KINDS[k].h;
    return world.hour >= a && world.hour < b;
  };
  function people() {
    for (const k in LIVES) {
      const L = fish.filter(o => o.k === k);
      if (!awake(k)) L.forEach(o => (o.leaves = true));
      else for (let i = L.length; i < LIVES[k].n; i++) fish.push(hatch(k));
    }
  }
  /* does it care for the hook now? 0 not at all, 1 it comes */
  function cares(o) {
    if (st !== 'down' || o.shy > 0 || o.leaves) return 0;
    const d = Math.hypot(o.x - hook.x, (o.y - hook.y) * 1.2),
      far = hook.glow > 0 ? 1.5 : 1;
    if (o.k === 'glassfin') return d < 150 * far ? 1 : 0;
    if (o.k === 'puffcod') return d < 185 * far ? 1 : 0;
    return d < 190 * far && (hook.v < -20 || o.love > 0.25) ? 1 : 0; // the ribbon
  }
  function swim(o, dt) {
    const q = LIVES[o.k];
    o.a = clamp(o.a + dt * (o.leaves ? -0.7 : 0.8), 0, 1);
    o.shy = Math.max(0, o.shy - dt);
    if (o === f) return;
    const c = cares(o);
    let tx, ty, v;
    if (c) {
      /* the ribbon turns round the hook while it rises, the others come straight, and the glassfin stops short once before it dares */
      const dance = o.k === 'ribbon' ? Math.sin(t * 3.2 + o.beat) * 34 * (1 - o.love * 0.8) : 0;
      tx = hook.x + dance;
      ty = hook.y + (o.k === 'ribbon' ? 14 * (1 - o.love) : 2);
      v = { glassfin: o.love < 0.4 ? 70 : 105, puffcod: 62, ribbon: 125 }[o.k];
      o.love = clamp(o.love + dt * (o.k === 'ribbon' ? (hook.v < -20 ? 1 : -0.3) : 0.7), 0, 1);
      if (!o.met) {
        o.met = true;
        if (!ways()[o.k] && !told.has(o.k)) {
          told.add(o.k);
          say(q.hint);
        }
      }
      if (o.love > 0.62 && Math.hypot(o.x - hook.x, o.y - hook.y) < HOOKED) return bite(o);
    } else {
      o.love = Math.max(0, o.love - dt * 0.6);
      if ((o.rest -= dt) < 0 || !o.to) {
        o.rest = any(2.5, 6);
        const home = heroX();
        o.to = [clamp(o.x + any(-190, 190), home - 560, home + 560), TOP + any(...q.deep)];
      }
      [tx, ty] = o.to;
      v = q.swim * (o.shy > 0 ? 2.4 : 1);
    }
    const dx = tx - o.x,
      dy = ty - o.y,
      d = Math.hypot(dx, dy) || 1,
      go = Math.min(1, d / (c ? 12 : 26)) * v,
      k = 1 - Math.exp(-dt * (c ? 5 : 2.6));
    o.vx = lerp(o.vx, (dx / d) * go, k);
    o.vy = lerp(o.vy, (dy / d) * go * (c ? 1 : 0.8), k);
    o.x += o.vx * dt;
    o.y += o.vy * dt;
    if (Math.abs(o.vx) > 4) o.face = Math.sign(o.vx);
    o.dir = lerp(o.dir, o.face || 1, 1 - Math.exp(-dt * 9));
    o.beat += dt * (3 + Math.hypot(o.vx, o.vy) * 0.11);
  }
  const told = new Set();
  /* said beside the line, so that nothing lies over him */
  const say = s => {
    FISH.say(s, hook.x + player.dir * 150);
    speech.y = TOP - 16;
  };

  /* ---------- one cast ---------- */
  function tap(x, y) {
    if (!ready() || !FISH.can()) return false;
    if (st) return true;
    if (y < (land() ? SHORE + 8 : TOP - 6) || Math.abs(x - heroX()) > 330) return false;
    if (DAY.tired(FISH.PULL)) return true;
    stopTrip();
    const way = x < heroX() ? -1 : 1;
    player.dir = way;
    player.vx = 0;
    from = heroX();
    hook = { x: heroX() + way * clamp(Math.abs(x - heroX()), 96, 230), y: TOP, v: 0, glow: 0, was: 0, idle: 0 };
    st = 'cast';
    t = 0;
    held = false;
    HERO.act('fish');
    SOUND.play('soft', { pitch: 1.4 });
    people();
    /* one of the curious is always near where the line falls */
    const near = fish.find(o => o.k === 'glassfin' && o !== f);
    if (near && !fish.some(o => o.k === 'glassfin' && Math.abs(o.x - hook.x) < 130)) Object.assign(near, { x: hook.x + 190 * way, a: 0, to: [hook.x, TOP + 90] }); // prettier-ignore
    return true;
  }
  function stop() {
    if (f) Object.assign(f, { shy: 4, love: 0 });
    st = '';
    f = null;
    held = false;
    if (HERO.doing === 'fish') HERO.cancel();
  }
  function bite(o) {
    f = o;
    t = 0;
    st = 'bite';
    o.open = Object.keys(ways()).length ? (FISH.KINDS[o.k].easy ? 2 : 1.3) : 6;
    SOUND.play('splash', { vol: 0.45, pitch: 1.3 });
    FEEL.buzz?.(20);
    if (held) hooked();
  }
  function hooked() {
    const q = FISH.KINDS[f.k];
    st = 'pull';
    t = 0;
    Object.assign(f, { strain: 0, fights: false, turn: 0.8, cm: Math.round(q.cm[0] + (q.cm[1] - q.cm[0]) * Math.random() ** 1.6) }); // prettier-ignore
    SOUND.play('soft', { pitch: 0.9 });
    FEEL.buzz?.(12);
  }
  /* a finger or a key: true if it was meant for the line */
  function press(on) {
    if (!st) return false;
    if (on) {
      press0 = performance.now();
      if (st === 'bite') hooked();
    } else if (held && st === 'down' && performance.now() - press0 < 190) {
      hook.glow = 1; // a tap: it twinkles
      SOUND.play('soft', { pitch: 2, vol: 0.4 });
    }
    held = on;
    return true;
  }
  function update(dt) {
    open = clamp(open + dt * (st && st !== 'leap' ? 1.7 : -1.9), 0, 1);
    if (!trial) return;
    document.body.classList.toggle('deep', !!st);
    if (open > 0 || st) {
      t += dt;
      fish.forEach(o => swim(o, dt));
      fish = fish.filter(o => o.a > 0 || !o.leaves);
    }
    if (!st) return;
    if (HERO.doing !== 'fish' || Math.abs(heroX() - from) > 14 || player.st !== 'walk' || !$('modal').hidden)
      return stop();
    if (st === 'cast') {
      if (t < 0.75) return;
      drops(hook.x, 6);
      SOUND.play('splash', { vol: 0.35, pitch: 1.5 });
      st = 'down';
      t = 0;
    } else if (st === 'down') {
      hook.glow = Math.max(0, hook.glow - dt * 0.9);
      hook.v = lerp(hook.v, held ? -RISE : SINK, 1 - Math.exp(-dt * 7));
      hook.y = clamp(hook.y + hook.v * dt, TOP, TOP + REACH);
      hook.was = Math.max(hook.was, hook.y - TOP);
      hook.idle = hook.y <= TOP + 1 && held ? hook.idle + dt : 0;
      if (hook.idle && (hook.was > 20 || hook.idle > 0.7)) {
        SOUND.play('splash', { vol: 0.25, pitch: 1.7 });
        stop(); // held until it is out: he is done
      }
    } else if (st === 'bite') {
      f.x = lerp(f.x, hook.x, 0.3);
      hook.y += Math.sin(t * 26) * 0.7;
      f.y = hook.y;
      f.beat += dt * 12;
      if (t > f.open) {
        say('It took a taste, and went off to tell the others.');
        Object.assign(f, { shy: 5, love: 0 });
        f = null;
        st = 'down';
      }
    } else if (st === 'pull') {
      const q = FISH.KINDS[f.k];
      if ((f.turn -= dt) < 0) {
        f.fights = !f.fights;
        f.turn = f.fights ? 0.6 + Math.random() * 0.5 * q.pull : 1 + Math.random() * 0.9;
        if (f.fights) SOUND.play('soft', { pitch: 0.65, vol: 0.7 });
      }
      f.strain = clamp(f.strain + dt * (held ? (f.fights ? 1.05 * q.pull : -0.5) : -1.3), 0, 1);
      hook.v = lerp(hook.v, held ? (f.fights ? -8 : -86 / q.pull) : f.fights ? 34 : 12, 1 - Math.exp(-dt * 6));
      hook.y = Math.min(hook.y + hook.v * dt, TOP + REACH);
      if (f.strain >= 1) {
        f.strain = 0.4; // a common fish never breaks the line, it only takes some back
        hook.v = 110;
      }
      const side = f.fights ? Math.sin(t * 7) * 15 : Math.sin(t * 2.6) * 5;
      f.vx = side * 5;
      f.x = lerp(f.x, hook.x + side, 1 - Math.exp(-dt * 9));
      f.y = hook.y;
      f.dir = lerp(f.dir, f.fights ? Math.sign(Math.cos(t * 7)) : player.dir * -1, 1 - Math.exp(-dt * 8));
      f.beat += dt * (f.fights ? 22 : 9);
      if (hook.y <= TOP + 8) {
        st = 'leap';
        t = 0;
        drops(f.x, 14);
        SOUND.play('splash', { vol: 0.6, pitch: 1.2 });
      }
    } else if (st === 'leap' && t > 0.55) {
      const { k, cm } = f,
        x = heroX() + player.dir * 20;
      ways()[k] = 1;
      fish.splice(fish.indexOf(f), 1);
      f = null;
      stop();
      FISH.won(k, cm, x, player.y - 60);
    }
  }
  function drops(x, n) {
    for (let i = 0; i < n; i++) addParticle({ x, y: TOP, vx: -50 + Math.random() * 100, vy: -60 - Math.random() * 90, g: 260, life: 0.7, r: 1.7, c: '#dff6ff', loc: 0 }); // prettier-ignore
  }
  /* the one thing to do now */
  function advice() {
    if (!trial || !$('modal').hidden || STORY.talking) return '';
    const n = Object.values(FISH.S().book).reduce((s, q) => s + q[0], 0);
    if (!st) return ready() && FISH.can() && !Object.keys(ways()).length ? 'Touch the water' : '';
    if (st === 'bite') return 'Hold!';
    if (st === 'pull') return n > 4 ? '' : f.fights ? 'It pulls. Let go!' : 'Hold to bring it up';
    if (st === 'down') return n > 2 ? '' : 'Hold: the hook rises. Let go: it sinks';
    return '';
  }

  /* ---------- the picture ---------- */
  const lean = () => (st === 'cast' ? -0.9 + clamp((t - 0.15) / 0.25, 0, 1) * 1.75 : st === 'pull' || held ? (held ? 0.42 : 0.72) + (f?.fights ? 0.08 * Math.sin(t * 22) : 0) : 0.85), // prettier-ignore
    bend = () => (st === 'pull' ? 0.25 + 0.55 * f.strain + (held ? 0.2 : 0) : held ? 0.2 : 0.06);
  /* how he and the water below fit into one picture: from over his head down to the ground */
  function view(s0) {
    const small = innerHeight < 520,
      z = Math.min(VIEW_H / 558, screenW / (430 * s0)),
      h = VIEW_H / z,
      mid = hook ? (heroX() + hook.x) / 2 : heroX();
    return { z, x: mid, y: FLOOR_Y + (small ? 34 : 60) - h / 2 };
  }
  const P = (c, n, x, y) => {
    const [a, b, d, e] = DEEP_ART[n];
    c.drawImage(images['deep_' + n], x + a, y + b, d - a, e - b);
  };
  /* a picture that bends: cut across into strips, each leaning a little further than the one below it */
  function sway(c, n, x, y, by) {
    const [a, b, d, e] = DEEP_ART[n],
      im = images['deep_' + n],
      N = 9,
      H = e - b;
    for (let i = 0; i < N; i++) {
      const u0 = 1 - (i + 1) / N,
        u1 = 1 - i / N, // height above the ground, from 0 to 1, at the lower and upper edge
        s0 = by * u0 * u0,
        s1 = by * u1 * u1;
      c.save();
      c.transform(1, 0, (s0 - s1) / (H / N), 1, x + a + s1, y + b + (i * H) / N);
      c.drawImage(im, 0, (i * im.height) / N, im.width, im.height / N, 0, 0, d - a, H / N + 0.4);
      c.restore();
    }
  }
  /* a fish swims with its whole body: a wave runs from the head to the tail, and grows on its way */
  function body(c, o) {
    const im = images['deep_' + o.k],
      S = 64 * LIVES[o.k].big * 0.92 * o.size,
      N = 10,
      amp = (o.k === 'ribbon' ? 0.075 : o.k === 'puffcod' ? 0.03 : 0.05) * S,
      wave = u => Math.sin(o.beat - u * (o.k === 'ribbon' ? 6.5 : 3.4)) * amp * (0.15 + u * u * 1.3);
    c.save();
    c.translate(o.x, o.y);
    const w = -(Math.abs(o.dir) < 0.16 ? 0.16 * Math.sign(o.dir || 1) : o.dir); // painted looking left
    c.scale(w, 1);
    const up = st === 'pull' && o === f ? 0.75 : clamp((-o.vy / (Math.abs(o.vx) + 30)) * 0.6, -0.5, 0.5);
    c.rotate(up);
    for (let i = 0; i < N; i++) {
      const u0 = i / N,
        u1 = (i + 1) / N,
        a = wave(u0),
        b = wave(u1);
      c.save();
      c.transform(1, (b - a) / (S / N), 0, 1, -S * 0.4 + u0 * S, a);
      c.drawImage(im, u0 * im.width, 0, im.width / N, im.height, 0, -S * 0.55, S / N + 0.3, S);
      c.restore();
    }
    c.restore();
  }
  const FAR_WEED = [[60, 1], [210, 0.8], [450, 1.1], [790, 0.9], [980, 1.05]], // prettier-ignore
    WEED = [['weed1', 128, 34], ['weed2', 176, 44], ['weed3', 430, 40], ['weed2', 474, 52], ['weed1', 660, 30], ['weed3', 700, 44], ['weed2', 842, 60], ['weed1', 1160, 46], ['weed2', 1190, 58]]; // prettier-ignore
  const each = (L, R, f) => {
    for (let x = Math.floor((L - 60) / WIDE) * WIDE; x < R + 60; x += WIDE) f(x);
  };
  let motes = null;
  function draw(c, L, U, R, B, T) {
    if (open <= 0 || here < NAMES.length) return;
    const e = open * open * (3 - 2 * open),
      dusk = clamp((world.hour - 16.5) / 2.5, 0, 1),
      skin = land() ? SHORE + 14 : TOP; // before the quay the water begins higher up
    c.save();
    c.globalAlpha = e;
    /* the water itself, lighter near the light */
    let g = c.createLinearGradient(0, TOP, 0, FLOOR_Y + 60);
    g.addColorStop(0, '#5fb9c4');
    g.addColorStop(0.45, '#2f8199');
    g.addColorStop(1, '#1c5273');
    c.fillStyle = g;
    c.fillRect(L, skin, R - L, B - skin);
    /* what stands behind begins at the skin of the water, however deep the ground is */
    const below = (n, x, foot) => {
      const [a, b, d, q] = DEEP_ART[n],
        im = images['deep_' + n],
        k = im.height / (q - b),
        cut = Math.max(0, skin - (foot + b));
      c.drawImage(im, 0, cut * k, im.width, im.height - cut * k, x + a, foot + b + cut, d - a, q - b - cut);
    };
    each(L, R, x => below('quay', x, FLOOR_Y));
    /* the farther a thing is, the more water lies before it */
    const veil = (a0, a1) => {
      g = c.createLinearGradient(0, skin, 0, FLOOR_Y + 30);
      g.addColorStop(0, `rgba(104,190,200,${a0})`);
      g.addColorStop(1, `rgba(26,80,116,${a1})`);
      c.fillStyle = g;
      c.fillRect(L, skin, R - L, B - skin);
    };
    veil(0.66, 0.84);
    const move = (x, k) => (calm ? 0 : (Math.sin(T * 0.7 + x * 0.011) * 0.7 + Math.sin(T * 1.3 + x * 0.03) * 0.3) * k);
    each(L, R, x => {
      for (const [u, k] of FAR_WEED)
        if (x + u > L - 90 && x + u < R + 90) sway(c, 'weed1', x + u, FLOOR_Y + 8, move(x + u, 22 * k));
      for (const u of [170, 560, 1010]) below('pile', x + u, FLOOR_Y + 8);
    });
    veil(0.34, 0.44);
    /* long beams of the sun, slowly wandering */
    for (let i = 0; i < 7; i++) {
      const x = L + ((((i * 0.161 + T * 0.004) % 1) + 1) % 1) * (R - L + 260) - 130,
        w = 26 + 22 * Math.sin(i * 2.3) ** 2;
      c.globalAlpha = e * (0.1 + 0.05 * Math.sin(T * 0.5 + i * 1.7)) * (1 - dusk * 0.3);
      c.fillStyle = dusk > 0.5 ? '#ffd9a0' : '#e9fff0';
      for (const [q, s] of [
        [1, 0],
        [0.5, 1],
      ]) {
        // prettier-ignore
        c.beginPath();
        c.moveTo(x - w * 0.4 * q, skin);
        c.lineTo(x + w * 0.6 * q, skin);
        c.lineTo(x + w * 1.5 * q - 96, FLOOR_Y - 20 - s * 90);
        c.lineTo(x - w * q - 96, FLOOR_Y - 20 - s * 90);
        c.closePath();
        c.fill();
      }
    }
    c.globalAlpha = e;
    each(L, R, x => P(c, 'floor', x, FLOOR_Y));
    /* nets of light on the sand */
    for (let i = 0; i < 26; i++) {
      const x = L + ((i * 0.381) % 1) * (R - L),
        y = FLOOR_Y + 14 + ((i * 0.618) % 1) * 70;
      c.globalAlpha = e * 0.22 * (0.5 + 0.5 * Math.sin(T * 1.1 + i * 2.1));
      TIDE.glint(c, 'white', x + Math.sin(T * 0.4 + i) * 9, y, 60 + 24 * Math.sin(i), 5);
    }
    c.globalAlpha = e;
    if (!land() || Math.abs(ship.x + 700 - heroX()) < 1500) {
      const y = TOP - 3 + ship.bob,
        h = images.deep_hull,
        [a, b, d, q] = DEEP_ART.hull,
        x = ship.x + 366,
        w = 752 + extW();
      c.drawImage(h, x + a, y + b, w - a + 16, q - b);
    }
    veil(0.05, 0.3);
    c.globalAlpha = e;
    for (const o of fish) {
      if (o === f && st === 'leap') continue;
      c.globalAlpha = e * o.a * (0.96 - 0.26 * depth(o.y));
      body(c, o);
    }
    c.globalAlpha = e;
    each(L, R, x => {
      for (const [n, u, y] of WEED) if (x + u > L - 90 && x + u < R + 90) sway(c, n, x + u, FLOOR_Y + y, move(x + u + 40, n === 'weed1' ? 26 : 13)); // prettier-ignore
    });
    /* dust that lives */
    motes ??= Array.from({ length: 46 }, () => [Math.random(), Math.random(), any(0.5, 1.5), any(0, 6)]);
    c.fillStyle = '#eafff6';
    for (const [u, v, r, p] of motes) {
      c.globalAlpha = e * (0.3 + 0.2 * Math.sin(T * 0.9 + p));
      c.beginPath();
      c.ellipse(L + ((u + T * 0.003) % 1) * (R - L), TOP + 12 + ((v + T * 0.004 * r) % 1) * 284, r, r, 0, 0, 7);
      c.fill();
    }
    /* the skin of the water, from below and above */
    c.globalAlpha = e;
    c.fillStyle = 'rgba(214,248,240,0.75)';
    c.beginPath();
    c.moveTo(L, skin + 3);
    for (let x = L; x <= R + 16; x += 16) c.lineTo(x, skin + (calm ? 0 : Math.sin(x * 0.03 + T * 1.6) * 1.7 + Math.sin(x * 0.011 - T) * 1.3)); // prettier-ignore
    for (let x = R + 16; x >= L; x -= 16) c.lineTo(x, skin + 3.4 + (calm ? 0 : Math.sin(x * 0.03 + T * 1.6) * 1.7 + Math.sin(x * 0.014 + T) * 1.3)); // prettier-ignore
    c.closePath();
    c.fill();
    c.restore();
    line(c, T);
  }
  function line(c, T) {
    if (!st) return;
    const [x0, y0] = FISH.tip(),
      k = st === 'cast' ? clamp((t - 0.3) / 0.45, 0, 1) : 1,
      leap = st === 'leap' ? clamp(t / 0.55, 0, 1) : 0,
      hx = st === 'pull' && f ? f.x : hook.x,
      x = leap ? lerp(hook.x, heroX() + player.dir * 20, leap) : x0 + (hx - x0) * k,
      y = leap ? lerp(TOP, player.y - 60, leap) - Math.sin(leap * Math.PI) * 60 : y0 + (hook.y - y0) * k - (st === 'cast' ? 60 * k * (1 - k) : 0), // prettier-ignore
      s = st === 'pull' ? f.strain : 0;
    c.save();
    c.lineCap = 'round';
    c.lineWidth = 1.3 + s * 0.8;
    c.strokeStyle =
      s > 0.05 || f?.fights ? `rgb(240,${Math.round(210 - 140 * s)},${Math.round(190 - 130 * s)})` : '#f4f1e6';
    c.beginPath();
    c.moveTo(x0, y0);
    if (y > TOP + 4) {
      /* a loose line hangs in a bow over the water, a tight one is straight */
      const slack = st === 'pull' || held ? 0 : 1;
      c.quadraticCurveTo(lerp((x0 + x) / 2, x, slack * 0.4), lerp((y0 + TOP) / 2, TOP - 18, slack * 0.5), x, TOP);
      c.quadraticCurveTo(x + (calm ? 0 : Math.sin(T * 1.2) * 4 * slack), (TOP + y) / 2, x, y);
    } else c.quadraticCurveTo((x0 + x) / 2, (y0 + y) / 2 + 20, x, y);
    c.stroke();
    if (leap) {
      c.globalAlpha = 1;
      body(c, { ...f, x, y, vx: 60, vy: -60, dir: player.dir * -1, beat: t * 30 });
    } else if (st !== 'pull') {
      /* the hook: brass, a red feather, and a twinkle when he taps */
      if (hook.glow > 0) {
        c.globalAlpha = hook.glow * 0.9;
        TIDE.glint(c, 'white', x, y + 3, 46 * (1.2 - hook.glow * 0.4), 9);
        c.strokeStyle = '#fff6cf';
        c.lineWidth = 1.4;
        c.beginPath();
        for (const [a, r] of [
          [0.4, 13],
          [1.97, 13],
          [3.54, 13],
          [5.11, 13],
        ]) {
          // prettier-ignore
          c.moveTo(x + Math.cos(a) * 6, y + 3 + Math.sin(a) * 6);
          c.lineTo(x + Math.cos(a) * r * (1.4 - hook.glow * 0.5), y + 3 + Math.sin(a) * r * (1.4 - hook.glow * 0.5));
        }
        c.stroke();
        c.globalAlpha = 1;
      }
      for (const [w, q] of [
        [3.6, '#3d2730'],
        [1.8, '#ffe59a'],
      ]) {
        // prettier-ignore
        c.lineWidth = w;
        c.strokeStyle = q;
        c.beginPath();
        c.moveTo(x, y - 2);
        c.lineTo(x, y + 6);
        c.quadraticCurveTo(x, y + 11, x - 4, y + 10.6);
        c.quadraticCurveTo(x - 7, y + 10, x - 6.4, y + 6);
        c.stroke();
      }
      c.fillStyle = '#d8483f';
      c.strokeStyle = '#4a2c1f';
      c.lineWidth = 0.9;
      c.beginPath();
      c.moveTo(x, y - 3);
      c.lineTo(x + 5.4, y + 1);
      c.lineTo(x + 6.4, y + 7);
      c.lineTo(x + 2.4, y + 5.4);
      c.closePath();
      c.fill();
      c.stroke();
    }
    if (st === 'bite') {
      const u = 1 + 0.12 * Math.sin(t * 16);
      c.fillStyle = '#ffd25e';
      c.strokeStyle = '#4a2c1f';
      c.lineWidth = 4;
      c.lineJoin = 'round';
      c.beginPath();
      c.rect(x - 3.4 * u, y - 48 * u, 6.8 * u, 19 * u);
      c.rect(x - 3.4 * u, y - 25 * u, 6.8 * u, 6 * u);
      c.stroke();
      c.fill();
    }
    c.restore();
  }
  return {
    LIVES,
    start,
    end,
    ready,
    tap,
    press,
    update,
    advice,
    lean,
    bend,
    view,
    draw,
    stop,
    get trial() { return trial; },
    get st() { return st; },
    get open() { return open; },
    get hook() { return hook; },
    get fish() { return fish; },
    get f() { return f; },
  }; // prettier-ignore
})();
