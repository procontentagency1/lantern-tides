/* The Breakwater: Pell who keeps a light that has gone out, his fishing things, the fog bell, a kite on the hill, and a telescope. Pictures: art/kit/breakwater.py.
   Kept: DAY.state.mole = { look: the day he last used the telescope, seen: how many views, kite: most loops in one flight } */
'use strict';
const MOLE = (() => {
  const A = TOWN_ART.mole,
    P = A.parts,
    X = u => A.u0 + u,
    FOOT = 588,
    LIGHT = A.light,
    BELL = X(790),
    HILL = X(1020),
    SCOPE = X(1250),
    HUT = TOWN.doors.pell.x;
  const S = () => (DAY.state.mole ??= {}),
    near = () => camera.x > A.ends[0] - 1200 && camera.x < A.ends[1] + 1200,
    on = x => x > A.ends[0] && x < A.ends[1],
    say = (s, x, y = 440) => (speech = { x, y, s, t: 4.5 });

  /* ---------- what Pell has for a fisherman ---------- */
  const GOODS = {
    rod: { n: 'The keeper’s rod', art: 'rod', price: 420, has: () => FISH.rod() > 1, buy: () => FISH.give(2), s: 'Long and patient. The line strains less, and the great ones come three times as often' },
    float: { n: 'A cork float', art: 'float', price: 120, has: () => !!FISH.S().float, buy: () => (FISH.S().float = 1), s: 'Sits still in any water. Everything bites sooner' },
  }; // prettier-ignore
  const HINTS = [
    'Sunsnapper, off this wall, three to eight. They like the late sun.',
    'Moonscale bream. After eight. Do not talk while it is dark, they listen.',
    'Eels come up to any quay at night. They are not in a hurry either.',
    'There is a velvet ray far out, where no harbour is in sight. Took me a year.',
    'When the line sings, let go. Everybody pulls. Pulling is easy.',
  ];
  function shop() {
    DAY.panel(
      'pell',
      () =>
        `<h2>Pell’s rods and floats <b class="coin">${DAY.icon('coin', 20)}${DAY.state.coins}</b></h2><p class="quote">“${HINTS[DAY.state.n % HINTS.length]}”</p>${Object.entries(
          GOODS,
        )
          .map(([k, q]) =>
            DAY.about(
              q.art,
              q.s,
              DAY.btn('buy ' + k, q.has() ? 'Yours' : `Buy · ${q.price}`, q.has() || DAY.state.coins < q.price, true),
              '',
              q.n,
            ),
          ) // prettier-ignore
          .join('')}`,
      (v, k) => {
        const q = GOODS[k];
        if (v !== 'buy' || q.has() || DAY.state.coins < q.price) return;
        DAY.state.coins -= q.price;
        q.buy();
        SOUND.play('coin');
        toast(
          k === 'rod' ? '“She was my spare. Now she is your first.”' : '“Red side up. That is all there is to know.”',
          4,
        );
        updateHud();
      },
    );
  }

  /* ---------- the bell and the door ---------- */
  let ring = 0;
  function bell() {
    ring = 2.4;
    SOUND.play('chime', { pitch: 0.5, vol: 1.2 });
    say(['Far out, another bell answers. Or it is the same one, coming back.', 'One stroke: I am here. Two would mean: come home.', 'Two gulls leave, and make a remark about it.'][DAY.state.n % 3], BELL); // prettier-ignore
  }

  /* ---------- the telescope: one long look a day ---------- */
  /* [picture on img/wild.webp or '', where, how large, sky, what one reads] */
  const VIEWS = [
    ['turtle', 0.5, 0.67, 1.1, 'day', 'A turtle, as big as a table, on her way to somewhere. She has been on her way since before the harbour.'],
    ['sail', 0.4, 0.53, 0.9, 'day', 'A small sail with a patch in it. The one at the rudder waves, though nobody can see anybody from there.'],
    ['', 0, 0, 0, 'whale', 'A back, long and dark, and then a breath. It takes a while before you take one, too.'],
    ['dolphin', 0.55, 0.62, 1, 'dusk', 'Three dolphins, in a hurry. The last one jumps twice, so as not to be the last.'],
    ['buoy_lit', 0.5, 0.6, 1, 'dusk', 'A buoy that still burns. Somebody rows out and fills it. Pell looks at his boots when you ask.'],
    ['', 0, 0, 0, 'light', 'A light, far out, where the chart has only water. It goes out while you count to nine.'],
  ]; // prettier-ignore
  function look() {
    if (S().look === DAY.state.n) return say('The sea has shown what it had for today.', SCOPE);
    const v = VIEWS[(S().seen || 0) % VIEWS.length];
    Object.assign(S(), { look: DAY.state.n, seen: (S().seen || 0) + 1 });
    SOUND.play('splash', { vol: 0.2, pitch: 0.5 });
    DAY.open(`<h2>Through the telescope</h2><div class="scope"><canvas id="scope" width="560" height="560"></canvas></div><p>${v[5]}</p>`, null, 'Look up again'); // prettier-ignore
    view($('scope').getContext('2d'), v);
    saveGame();
  }
  const SKY = { day: ['#8fc7dc', '#e9f1dc', '#3f8fa3', '#1f5f7c'], dusk: ['#6d6ba0', '#f2b48a', '#7a6d97', '#3c4372'], whale: ['#9cc9d6', '#f0eccf', '#4a93a0', '#235b75'], light: ['#1d2346', '#4a4f82', '#232c55', '#12183a'] }; // prettier-ignore
  function view(c, [pic, u, v, z, sky]) {
    const Z = 560,
      H = Z * 0.56,
      [a, b, d, e] = SKY[sky];
    c.beginPath();
    c.arc(Z / 2, Z / 2, Z / 2 - 6, 0, 7);
    c.clip();
    let g = c.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, a);
    g.addColorStop(1, b);
    c.fillStyle = g;
    c.fillRect(0, 0, Z, H);
    if (sky !== 'light') for (const [n, x, y, w] of [['cl2', 20, 90, 300], ['cl4', 300, 150, 230]]) if (images[n]) c.drawImage(images[n], x, y, w, (w * images[n].height) / images[n].width); // prettier-ignore
    g = c.createLinearGradient(0, H, 0, Z);
    g.addColorStop(0, d);
    g.addColorStop(1, e);
    c.fillStyle = g;
    c.fillRect(0, H, Z, Z - H);
    if (sky === 'whale') {
      c.fillStyle = '#2c4256';
      c.beginPath();
      c.moveTo(130, H + 46);
      c.bezierCurveTo(200, H - 8, 330, H - 6, 384, H + 26);
      c.bezierCurveTo(396, H + 14, 412, H + 12, 420, H + 16);
      c.quadraticCurveTo(410, H + 34, 430, H + 48);
      c.closePath();
      c.fill();
      c.strokeStyle = 'rgba(255,255,255,.85)';
      c.lineCap = 'round';
      for (let i = 0; i < 9; i++) {
        c.lineWidth = 5 - i * 0.3;
        c.beginPath();
        c.moveTo(212, H - 4);
        c.quadraticCurveTo(212 + (i - 4) * 7, H - 74, 212 + (i - 4) * 14, H - 62 + Math.abs(i - 4) * 8);
        c.stroke();
      }
    } else if (sky === 'light') {
      g = c.createRadialGradient(330, H - 6, 0, 330, H - 6, 90);
      g.addColorStop(0, 'rgba(255,236,170,1)');
      g.addColorStop(0.08, 'rgba(255,214,130,.8)');
      g.addColorStop(1, 'rgba(255,200,110,0)');
      c.fillStyle = g;
      c.fillRect(200, H - 100, 260, 200);
    } else WILD.pic(c, pic, u * Z, v * Z, z * 2.2, 1);
    /* the swell, nearer and nearer */
    c.lineCap = 'round';
    for (let i = 0; i < 46; i++) {
      const t = i / 46,
        y = H + 6 + (Z - H) * t * t,
        x = (i * 197) % Z,
        w = 14 + 60 * t;
      c.strokeStyle = `rgba(255,248,226,${0.16 + 0.2 * t})`;
      c.lineWidth = 1 + 3 * t;
      c.beginPath();
      c.moveTo(x - w, y);
      c.quadraticCurveTo(x, y - 3 - 5 * t, x + w, y);
      c.stroke();
    }
    g = c.createRadialGradient(Z / 2, Z / 2, Z * 0.36, Z / 2, Z / 2, Z / 2);
    g.addColorStop(0, 'rgba(30,18,24,0)');
    g.addColorStop(1, 'rgba(30,18,24,.7)');
    c.fillStyle = g;
    c.fillRect(0, 0, Z, Z);
  }

  /* ---------- the kite: he holds the line; a touch left or right of it, or the arrow keys, makes it dive that way ---------- */
  const LINE = 210;
  let kite = null; // { a: its place on the arc, 0 above; v; spin: how far round; n: loops; t; tail }
  function fly() {
    stopTrip();
    Object.assign(player, { x: HILL, dir: 1, vx: 0 });
    kite = { a: 0.35, v: 0, turned: 0, n: 0, t: 0, up: 0, tail: [] };
    SOUND.play('gust');
    toast('Touch left or right, and it dives. Twice the same way, and it goes round.', 5);
  }
  function pull(side) {
    if (!kite) return;
    kite.v += side * 3.4;
    SOUND.play('gust', { vol: 0.35, pitch: 1.4 });
  }
  /* a touch on himself reels it in */
  function press(wx, y) {
    if (!kite) return false;
    if (Math.abs(wx - player.x) < 26 && y > DECK - 100) land();
    else pull(wx < where()[0] ? -1 : 1);
    return true;
  }
  /* the middle of its circle hangs in the air; it rides on the rim */
  const RIM = 62,
    hand = () => [player.x + player.dir * 13, player.y - 78];
  function where() {
    const k = kite,
      [hx, hy] = hand(),
      up = Math.min(1, k.up),
      cx = hx + LINE * 0.52,
      cy = hy - LINE * 0.72,
      x = cx + Math.sin(k.a) * RIM * 1.25,
      y = cy - Math.cos(k.a) * RIM;
    return [lerp(hx + 14, x, up), lerp(hy - 10, y, up)];
  }
  function land() {
    if (!kite) return;
    const n = kite.n;
    kite = null;
    if (n > (S().kite || 0)) {
      S().kite = n;
      toast(`${n} loop${n > 1 ? 's' : ''} in one flight. Your best.`, 3);
      saveGame();
    }
  }
  function wind(dt) {
    if (!kite) return;
    const k = kite;
    if (player.on !== 'land' || Math.abs(player.x - HILL) > 6 || player.vx || !player.ground || !$('modal').hidden) return land(); // prettier-ignore
    k.t += dt;
    k.up += dt * 0.9;
    /* gravity pulls it back to the top of the arc: the wind blows from below */
    k.v += (-5.2 * Math.sin(k.a) + (calm ? 0 : 0.5 * Math.sin(k.t * 1.7))) * dt;
    k.v *= Math.exp(-dt * 0.5);
    k.a += k.v * dt;
    if (Math.abs(k.a) > Math.PI) {
      k.a -= 2 * Math.PI * Math.sign(k.a);
      k.n++;
      SOUND.play('soft', { pitch: Math.min(2, 0.9 + 0.12 * k.n) });
      if (k.n === 3 && !S().trick) {
        S().trick = 1;
        if (!DAY.crammed('feather')) DAY.gain('feather', 1, ...where(), 0);
        toast('Three loops! A gull lost a feather over it.', 4);
      }
    }
    const p = where();
    k.tail.unshift(p);
    k.tail.length = Math.min(k.tail.length, 26);
  }

  /* ---------- what answers ---------- */
  const spots = () => [
    { x: X(236 + 6), s: 'Look at the rods', act: 'reach', from: 1, aim: { x: X(246), y: DECK - 80 }, f: () => (FISH.rod() > 1 ? say('An empty place between two rods. Yours, now.', X(246)) : say('Three rods. The middle one is polished where a hand goes. Pell sells it, if you ask.', X(246))) }, // prettier-ignore
    { x: HUT, s: 'Knock', f: () => (SOUND.play('wood', { vol: 0.7 }), say(PEOPLE.home('pell', 'pell') ? '“It is open. I am asleep. Both are true.”' : 'Nobody. A kettle, still warm.', HUT)) }, // prettier-ignore
    { x: LIGHT, s: 'Try the lighthouse door', act: 'reach', aim: { x: LIGHT + 8, y: DECK - 60 }, f: () => (SOUND.play('wood', { vol: 0.5, pitch: 0.7 }), say('Locked. The hinges are oiled, though. Somebody means it to open again.', LIGHT)) }, // prettier-ignore
    { x: BELL - 24, s: 'Ring the fog bell', act: 'reach', from: 1, aim: { x: BELL - 4, y: DECK - 50 }, f: bell },
    kite
      ? { x: HILL, s: 'Reel it in', f: land }
      : { x: HILL, s: 'Fly the kite', act: 'pluck', from: 1, aim: { x: HILL + 14, y: DECK - 8 }, f: fly },
    { x: SCOPE - 34, s: 'Look through the telescope', act: 'reach', from: 1, aim: { x: SCOPE - 14, y: DECK - 74 }, f: look }, // prettier-ignore
  ];
  function option(x) {
    if (!on(x)) return null;
    const o = spots()
      .filter(o => Math.abs(o.x - x) < 24)
      .sort((a, b) => Math.abs(a.x - x) - Math.abs(b.x - x))[0];
    return o && { s: o.s, far: Math.abs(o.x - x), act: o.act, aim: o.aim, f: o.f, pre: o.from ? () => ((player.dir = o.from), true) : undefined }; // prettier-ignore
  }
  function target(x, y) {
    if (!on(x) || y > DECK + 22) return;
    const hit = (c, w, top) => Math.abs(x - c) < w && y > top;
    if (hit(X(240), 22, 468)) return X(242);
    if (hit(HUT, 27, 480)) return HUT;
    if (hit(LIGHT, 34, 484)) return LIGHT;
    if (hit(BELL, 34, 486)) return BELL - 24;
    if (hit(HILL, 34, 540)) return HILL;
    if (hit(SCOPE, 34, 496)) return SCOPE - 34;
  }
  function update(dt) {
    ring = Math.max(0, ring - dt);
    wind(dt);
  }

  /* ---------- how it looks ---------- */
  const pic = (c, n, x, y, turn = 0, py = 0) => {
    const [x0, y0, x1, y1] = P[n];
    c.save();
    c.translate(x, y + py);
    c.rotate(turn);
    c.drawImage(images['town_mole_' + n], x0, y0 - py, x1 - x0, y1 - y0);
    c.restore();
  };
  function draw(c, L, R) {
    if (L > A.ends[1] || R < A.ends[0]) return;
    pic(c, 'bell', BELL, FOOT);
    pic(c, 'scope', SCOPE, FOOT);
    if (!kite) pic(c, 'kite', HILL + 18, FOOT - 22, 0.5);
  }
  /* the kite in the air has a sheet of its own */
  function drawKite(c) {
    const [x, y] = where(),
      [hx, hy] = hand(),
      sag = 10 + 6 * Math.sin(kite.t * 2);
    c.strokeStyle = '#f6ead2';
    c.lineWidth = 0.9;
    c.beginPath();
    c.moveTo(hx, hy);
    c.quadraticCurveTo((hx + x) / 2 + 6, (hy + y) / 2 + sag, x, y);
    c.stroke();
    const turn = kite.a * 1.05 + (calm ? 0 : 0.06 * Math.sin(kite.t * 7));
    /* a tail with bows, that goes where the kite has been */
    const n = 9;
    let px = x - Math.sin(turn) * 24,
      py = y + Math.cos(turn) * 24;
    c.strokeStyle = '#c4513f';
    c.lineWidth = 1.2;
    c.beginPath();
    c.moveTo(px, py);
    const bows = [];
    for (let i = 1; i <= n; i++) {
      const o = kite.tail[Math.min(kite.tail.length - 1, i * 2)] || [x, y],
        tx = lerp(px, o[0], 0.25) - 1.5 + (calm ? 0 : Math.sin(kite.t * 6 - i) * 1.6),
        ty = lerp(py, o[1], 0.1) + 6,
        d = Math.hypot(tx - px, ty - py) || 1;
      px += ((tx - px) / d) * 7;
      py += ((ty - py) / d) * 7;
      c.lineTo(px, py);
      if (i % 2 === 0) bows.push([px, py, i]);
    }
    c.stroke();
    for (const [bx, by, i] of bows) {
      c.fillStyle = i % 4 ? '#e8b64c' : '#f6ead2';
      c.beginPath();
      c.moveTo(bx - 4.5, by - 3);
      c.lineTo(bx + 4.5, by + 3);
      c.lineTo(bx + 4.5, by - 3);
      c.lineTo(bx - 4.5, by + 3);
      c.fill();
    }
    pic(c, 'kite', x, y, turn);
  }
  const kiteBox = () => {
    if (!kite) return null;
    const [hx, hy] = hand();
    return [hx - 40, hy - LINE - 90, hx + LINE + 90, hy + 12];
  };
  return {
    A,
    X,
    HUT,
    LIGHT,
    HILL,
    SCOPE,
    BELL,
    S,
    near,
    on,
    shop,
    spots,
    option,
    target,
    press,
    pull,
    update,
    draw,
    drawKite,
    kiteBox,
    look,
    fly,
    land,
    get kite() {
      return kite;
    },
    get ring() {
      return ring;
    },
  };
})();
