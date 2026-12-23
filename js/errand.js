/* What a small friend can do that he cannot: the cat goes where it is narrow or high, the crab makes visible what was scratched for lantern light.
   The friend who comes along goes there and back by himself: job() in js/company.js. Three places for each of the two on every shore, nine and nine.
   Kept in DAY.state.err = { day, n: how often today, got: { place: day } } */
'use strict';
const ERRAND = (() => {
  const A_DAY = 2,
    G = u => TOWN_ART.gullrest.u0 + u,
    S_ = u => TOWN_ART.shell.u0 + u;
  /* x, y: the place itself. up: how high it is above the ground (she climbs), out: where she comes out again.
     s: the sign. thing: what of Wren's she brings, as the logbook lists it; line: what is said; gives: what comes with it */
  const PLACES = [
    { id: 'net', who: 'cat', shore: 'Lantern Harbor', x: -446, y: 530, out: -392, s: 'A gap behind the barrels', thing: 'A wooden button', line: 'A button, carved by hand. It fits no coat of his, and he kept looking for it anyway.', gives: 'glass' }, // prettier-ignore
    { id: 'steps', who: 'cat', shore: 'Lantern Harbor', x: 362, y: 528, out: 414, s: 'A hollow under the steps', thing: 'Half a pencil', line: 'Bitten at one end. So this is why the last pages are so faint.', gives: 's_berry' }, // prettier-ignore
    { id: 'flap', who: 'cat', shore: 'Lantern Harbor', x: 1003, y: 536, out: 1068, s: 'A very small door', thing: 'A tea spoon', line: 'With a W on it. Mira must have wondered whose it was. Or not wondered at all.', gives: 'custard' }, // prettier-ignore
    { id: 'hut', who: 'cat', shore: 'Gullrest', x: G(496), y: 562, out: G(606), s: 'A gap under the hut', thing: 'One grey sock', line: 'The left one. The right one is in your bedroom, and has been waiting.', gives: 'nut' }, // prettier-ignore
    { id: 'oak', who: 'cat', shore: 'Gullrest', x: G(1522), up: 92, s: 'High up in the hollow oak', thing: 'A brass thimble', line: 'Something small and bright from a very old nest. It is dented where a thumb would be.', gives: 'feather' }, // prettier-ignore
    { id: 'stump', who: 'cat', shore: 'Gullrest', x: G(108), out: G(150), s: 'A burrow in the dune', thing: 'A fishing float', line: 'Red once. “Lucky”, it says, and underneath, smaller: “sometimes”.', gives: 'glass' }, // prettier-ignore
    { id: 'conch', who: 'cat', shore: 'Shell Islet', x: S_(330), s: 'Inside the great shell', thing: 'A glass marble', line: 'It rolled in there in some other summer. When you hold it up, the sea is inside, upside down.', gives: 'clam' }, // prettier-ignore
    { id: 'arch', who: 'cat', shore: 'Shell Islet', x: S_(700), up: 150, s: 'The top of the arch', thing: 'His spectacles', line: 'He must have put them down to see further.', gives: 'dew' }, // prettier-ignore
    { id: 'root', who: 'cat', shore: 'Shell Islet', x: S_(150), out: S_(210), s: 'A burrow under the pine', thing: 'A small bell', line: 'A bell for a collar. She looks at it, then at the sea, and you put it in your pocket.', gives: 'feather' }, // prettier-ignore

    /* nine scratches, and under each of them one word */
    {
      id: 'm1',
      who: 'pip',
      shore: 'Lantern Harbor',
      x: -250,
      y: 512,
      s: 'Scratches in the wall',
      draw: 'boat',
      word: 'This',
    },
    {
      id: 'm2',
      who: 'pip',
      shore: 'Lantern Harbor',
      x: 1560,
      y: 512,
      s: 'Scratches in the wall',
      draw: 'tower',
      word: 'light',
    },
    {
      id: 'm3',
      who: 'pip',
      shore: 'Lantern Harbor',
      x: 540,
      y: 512,
      s: 'Scratches beside the door',
      draw: 'key',
      word: 'was',
    },
    { id: 'm4', who: 'pip', shore: 'Gullrest', x: G(590), y: 512, s: 'Scratches in the planks', draw: 'leaf', word: 'never' }, // prettier-ignore
    { id: 'm5', who: 'pip', shore: 'Gullrest', x: G(1545), y: 512, s: 'Scratches in the bark', draw: 'bird', word: 'mine.' }, // prettier-ignore
    { id: 'm6', who: 'pip', shore: 'Gullrest', x: G(140), y: 520, s: 'Scratches on the old fence', draw: 'fish', word: 'I' }, // prettier-ignore
    { id: 'm7', who: 'pip', shore: 'Shell Islet', x: S_(930), y: 505, s: 'Scratches in the arch', draw: 'moon', word: 'only' }, // prettier-ignore
    { id: 'm8', who: 'pip', shore: 'Shell Islet', x: S_(176), y: 520, s: 'Scratches in the bark', draw: 'crab', word: 'carried' }, // prettier-ignore
    { id: 'm9', who: 'pip', shore: 'Shell Islet', x: S_(350), y: 545, s: 'Scratches in the shell', draw: 'hands', word: 'it.' }, // prettier-ignore
  ];
  const FRIEND = { cat: () => CAT, pip: () => PIP },
    S = () => (DAY.state.err ??= { day: 0, n: 0, got: {} }),
    today = () => DAY.state.n,
    left = () => (S().day === today() ? A_DAY - S().n : A_DAY),
    got = p => !!S().got[p.id],
    mine = who => PLACES.filter(p => p.who === who),
    found = who => mine(who).filter(got).length,
    along = who => FRIEND[who]().friend() && FRIEND[who]().WALK.follows() && FRIEND[who]().me.on === 'land',
    nameOf = who => (who === 'cat' ? CAT.S().name : PIP.name()),
    say = (s, x, y = 430) => (speech = { x, y, s, t: 5.5 }),
    out = () => player.on === 'land' && !INDOORS.now();
  const PRIZE = { cat: 'lostshelf', pip: 'cutlamp' };

  /* ---------- sending ---------- */
  function send(p) {
    const f = FRIEND[p.who](),
      n = nameOf(p.who);
    if (f.me.job) return;
    if (left() <= 0) {
      f.me.hop = 1;
      f.call && SOUND.play(p.who === 'cat' ? 'mew' : 'pip_click');
      return toast(`${n} yawns. Two errands a day are plenty. Tomorrow again.`, 3.5);
    }
    if (S().day !== today()) Object.assign(S(), { day: today(), n: 0 });
    S().n++;
    player.dir = Math.sign(p.x - player.x) || player.dir;
    SOUND.play(p.who === 'cat' ? 'mew' : 'pip_click', { pitch: 1.1 });
    f.me.hop = 1;
    f.WALK.job(p.who === 'cat' ? prowl(p) : shine(p), () => finish(p));
  }
  /* she goes in here and comes out there, with something in her mouth */
  const prowl = p => {
    const me = CAT.me;
    return p.up
      ? [
          { x: p.x },
          { x: p.x, y: DECK - p.up, pace: 95 },
          { x: p.x, y: DECK - p.up, hide: 1, wait: 1.6, start: rustle },
          { x: p.x, y: DECK - p.up, hide: 0, wait: 0.5, start: () => (me.carry = p.gives) },
          { x: p.x, y: DECK, pace: 120 },
        ]
      : [
          { x: p.x },
          { x: p.x, hide: 1, wait: 1.5, start: rustle },
          { x: p.out ?? p.x, jump: true, hide: 1, wait: 0.7 },
          { x: p.out ?? p.x, hide: 0, wait: 0.4, start: () => ((me.carry = p.gives), rustle()) },
        ];
  };
  const rustle = () => (SOUND.play('leaf', { vol: 0.7 }), addDust(CAT.me.x, CAT.me.y, 3, 0.6));
  const shine = p => [
    { x: p.x },
    { x: p.x, wait: 3.6, start: () => ((PIP.me.beam = 1), SOUND.play('soft', { pitch: 1.3 })) },
    { end: 1 }, // the word is read there, and then he comes back
  ];
  /* also when she is called back half-way, over the gangplank or through a door: nothing is lost */
  function finish(p) {
    const f = FRIEND[p.who]();
    f.me.carry = null;
    f.me.beam = 0;
    if (got(p)) return;
    S().got[p.id] = today();
    if (p.who === 'cat') {
      f.me.love = 1.5;
      SOUND.play('dish');
      if (!DAY.crammed(p.gives)) DAY.gain(p.gives, 1, f.me.x, DECK - 26, 0);
      say(p.line, player.x);
    } else {
      f.me.joy = 1.2;
      say(`Under it, very small, one word: “${p.word}”`, p.x);
    }
    const n = found(p.who);
    if (n === 9) prize(p.who);
    else if (n === 1) setTimeout(() => toast(`${p.who === 'cat' ? 'Wren’s lost things' : 'Wren’s scratches'} · 1 of 9. The logbook keeps count.`, 4), 5200); // prettier-ignore
    saveGame();
    updateHud();
  }
  function prize(who) {
    DECOR.add(PRIZE[who]);
    SOUND.play('dish');
    DAY.open(
      who === 'cat'
        ? `<h2>${DAY.icon('heart', 40)} Everything he ever lost</h2><p>Nine small things on the table, and ${nameOf('cat')} beside them, as if she had always known where they were. She probably had.</p><div class="job"><b>A shelf for lost things</b><small>For a wall. It waits in storage: Decorate.</small></div>`
        : `<h2>${DAY.icon('pip', 40)} One sentence</h2><p>“${words()}”</p><p>He scratched it where only a small lantern would ever find it.</p><div class="job"><b>A lamp with cut-out pictures</b><small>All nine of them, going round the room. It waits in storage: Decorate.</small></div>`,
      null,
      'Close',
    );
  }
  const words = () => mine('pip').map(p => (got(p) ? p.word : '…')).join(' '); // prettier-ignore

  /* ---------- what answers here ---------- */
  function act(p) {
    if (along(p.who)) return got(p) ? again(p) : send(p);
    const w = p.who === 'cat' ? 'Too narrow for you. There is cat hair on the edge.' : 'Scratches, and no light that shows what they are. Not even the sun.'; // prettier-ignore
    say(p.up ? 'Too high for you. There are claw marks all the way up.' : w, p.x);
  }
  const again = p => (p.who === 'pip' ? FRIEND.pip().WALK.job(shine(p), () => ((PIP.me.beam = 0), say(`“${p.word}”`, p.x))) : say('Nothing more in there but dust, and she has checked.', p.x)); // prettier-ignore
  const near = x => out() && PLACES.filter(p => Math.abs(p.x - x) < 26 && (!got(p) || (p.who === 'pip' && along('pip')))).sort((a, b) => Math.abs(a.x - x) - Math.abs(b.x - x))[0]; // prettier-ignore
  /* the sign, last of all that can be done there */
  function option(x, close = 26) {
    const p = near(x);
    if (p && close < 26 && !along(p.who)) return null; // alone, he sees to the things themselves first
    return p && Math.abs(p.x - x) < close ? { s: along(p.who) && !got(p) ? `Send ${nameOf(p.who)}` : p.s, far: 20 + Math.abs(p.x - x), f: () => act(p) } : null; // prettier-ignore
  }
  /* a finger on the paw. He need not walk there himself, if the friend is with him and it is in sight */
  function tap(x, y, finger) {
    if (!out()) return false;
    const p = PLACES.find(p => shows(p) && Math.hypot(x - p.x, y - markY(p)) < 17 + finger);
    if (!p) return false;
    if (along(p.who) && !got(p)) send(p);
    else travel({ land: p.x, f: () => act(p) });
    return true;
  }
  /* after a greeting: he looks where he would like to go */
  function wish(who) {
    if (!out() || !along(who) || left() <= 0) return null;
    const p = mine(who)
      .filter(p => !got(p) && Math.abs(p.x - player.x) < 420)
      .sort((a, b) => Math.abs(a.x - player.x) - Math.abs(b.x - player.x))[0];
    return p ? { x: player.x, y: player.y, s: 'Go and look', f: () => send(p) } : null;
  }

  /* ---------- the pictures ---------- */
  const markY = p => (p.up ? DECK - p.up - 30 : (p.y ?? DECK - 40)),
    shows = p => !got(p) || (p.who === 'pip' && along('pip')),
    here = (L, R) => PLACES.filter(p => shows(p) && p.x > L - 60 && p.x < R + 60);
  /* small pictures as a child or a grandfather scratches them, each in a box of 40 */
  const LINES = {
    boat: 'M6 26q14 9 28 0l3-6H3zM20 20V5l11 11H20M20 8L9 17h11',
    tower: 'M14 36l3-22h6l3 22zM15 14h10V8H15zM17 8q3-6 6 0M28 9l8-3M28 12l8 1M12 9L4 6M12 12l-8 1',
    key: 'M12 20a6 6 0 1 1 .1 1zM18 21h17v5M30 21v4',
    leaf: 'M20 36Q4 24 20 4q16 20 0 32zM20 36V10M20 26l7-6M20 20l-6-5M20 30l-6-5',
    bird: 'M4 22q9-12 16-2q7-10 16 2M13 30q5-7 9-1q4-6 9 1',
    fish: 'M5 20q12-14 24 0q-12 14-24 0zM29 20l7-7v14zM12 18v1M18 14q4 6 0 12',
    moon: 'M25 5a15 15 0 1 0 8 24a13 13 0 0 1-8-24zM33 8v5M30.500 10.500h5',
    crab: 'M10 24q10-14 20 0q-10 10-20 0zM10 22L4 14l5-4M30 22l6-8-5-4M13 29l-4 5M27 29l4 5M17 19v-3M23 19v-3',
    hands: 'M5 30q6-14 13-9l-4 9M35 30q-6-14-13-9l4 9M20 5v9M14 8l3 6M26 8l-3 6M16 17h8',
    paw: 'M13 26q7-10 14 0q-1 6-7 4q-6 2-7-4zM9 19a2.500 3.500 0 1 0 .1 0M16 12a2.500 3.500 0 1 0 .1 0M24 12a2.500 3.500 0 1 0 .1 0M31 19a2.500 3.500 0 1 0 .1 0',
  };
  const SHEET = {};
  /* painted once: a dark scratch, or a line that shines */
  function mark(n, lit) {
    return (SHEET[n + lit] ??= (() => {
      const q = Object.assign(document.createElement('canvas'), { width: 192, height: 192 }),
        c = q.getContext('2d'),
        P = new Path2D(LINES[n]);
      c.scale(4, 4);
      c.translate(4, 4);
      c.lineCap = c.lineJoin = 'round';
      const paw = n === 'paw';
      if (paw && lit) {
        /* a round sign like the others on the screen, only smaller: seen on stone, leaves, and sand */
        c.beginPath();
        c.arc(20, 20, 20.5, 0, 7);
        c.fillStyle = '#f9e7bb';
        c.fill();
        c.lineWidth = 2.6;
        c.strokeStyle = '#6b3520';
        c.stroke();
        c.fillStyle = c.strokeStyle;
        c.lineWidth = 0.5;
      } else if (lit) {
        /* a dark edge keeps it in sight on pale stone; the shine is for the evening */
        for (const [w, a] of [[8, 0.12], [5.4, 0.22]]) { c.lineWidth = w; c.strokeStyle = `rgba(255,190,80,${a})`; c.stroke(P); } // prettier-ignore
        c.lineWidth = paw ? 3 : 3.6;
        c.strokeStyle = '#6b3520';
        c.stroke(P);
        c.lineWidth = paw ? 1 : 1.9;
        c.strokeStyle = c.fillStyle = '#ffdf86';
      } else {
        c.lineWidth = paw ? 0.8 : 1.8;
        c.strokeStyle = c.fillStyle = 'rgba(58,34,30,.72)';
      }
      if (paw) c.fill(P);
      c.stroke(P);
      q.piece = true;
      return q;
    })());
  }
  const put = (c, n, lit, x, y, size, a) => {
    if (a < 0.02) return;
    c.globalAlpha = a;
    c.drawImage(mark(n, lit), x - size / 2, y - size / 2, size, size);
    c.globalAlpha = 1;
  };
  function draw(c, p, T) {
    const go = along(p.who) && !got(p) && left() > 0,
      y = markY(p),
      beat = calm ? 0 : Math.sin(T * 3);
    if (p.who === 'cat') return put(c, 'paw', go ? 'lit' : '', p.x, y, go ? 31 + 1.5 * beat : 21, go ? 1 : 0.5);
    const d = Math.abs(PIP.me.x - p.x),
      a = along('pip') ? clamp(1 - (d - 20) / 60, 0, 1) * (got(p) ? 0.75 : PIP.me.beam ? 1 : 0.12) : 0;
    p.a = (p.a ?? 0) + (a - (p.a ?? 0)) * 0.12;
    put(c, p.draw, '', p.x, y, 38, got(p) ? 0 : 0.3);
    put(c, p.draw, 'lit', p.x, y, 46, p.a);
    if (go && !PIP.me.job) put(c, 'paw', 'lit', p.x, y - 38, 25 + beat, 1);
  }
  const stirs = p => along(p.who) || p.a > 0.02;

  /* ---------- the page in the logbook ---------- */
  const begun = () => PLACES.some(got);
  const list = who =>
    ['Lantern Harbor', 'Gullrest', 'Shell Islet']
      .map(
        h =>
          `<h3>${h}</h3><ul>${mine(who)
            .filter(p => p.shore === h)
            .map(
              p =>
                `<li class="${got(p) ? 'ok' : ''}">${got(p) ? (who === 'cat' ? p.thing : `<canvas class="scratch" data-mark="${p.draw}" width="60" height="60"></canvas>${p.word}`) : p.s}</li>`,
            )
            .join('')}</ul>`,
      ) // prettier-ignore
      .join('');
  const page = () =>
    `<div class="pages"><div><p class="now">Wren’s lost things · ${found('cat')} of 9</p>${list('cat')}</div><div><p class="now">Scratched for lantern light · ${found('pip')} of 9</p>${list('pip')}<p>“${words()}”</p></div></div>`;
  function portraits(m) {
    for (const q of m.querySelectorAll('canvas[data-mark]')) {
      const c = q.getContext('2d');
      c.drawImage(mark(q.dataset.mark, ''), 0, 0, 60, 60);
    }
  }
  return {
    PLACES,
    option,
    tap,
    wish,
    act,
    send,
    draw,
    stirs,
    here,
    markY,
    found,
    left,
    got,
    page,
    begun,
    portraits,
    words,
  };
})();
