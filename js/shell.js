/* Shell Islet: a pool the tide leaves behind, a sand castle, a shell as big as a chair, a stone arch. The pictures come from art/kit/shell.py.
   Kept: DAY.state.shell = { castle: how much of it stands, day: when it was built, feet: day he put them in the pool, round: the night he carried the wood } */
'use strict';
const SHELLS = (() => {
  const A = TOWN_ART.shell,
    P = A.parts,
    X = u => A.u0 + u,
    GROUND = 588,
    POOL = A.pool,
    CASTLE = A.castle,
    CONCH = X(330),
    SEAT = X(200),
    ARCH = X(790),
    TREE = X(176);
  const S = () => (DAY.state.shell ??= {}),
    today = () => DAY.state.n,
    near = () => camera.x > A.ends[0] - 1200 && camera.x < A.ends[1] + 1200,
    say = (s, x, y = 440) => (speech = { x, y, s, t: 4.5 }),
    /* the sea goes out in the morning and again in the evening */
    low = () => world.hour < 12 || world.hour >= 18,
    built = () => (S().day === today() ? S().castle || 0 : 0); // the night's tide takes it back
  const HEARD = [
    'The sea, but further away. As if somebody left a door open.',
    'Louder than the real one. It has been practising.',
    'Today it sounds like the harbour at breakfast.',
  ];

  function look() {
    const p = DAY.state.pip;
    if (p.st === 2 && !DAY.has('kelp')) {
      if (DAY.crammed('kelp')) return;
      DAY.gain('kelp', 1, POOL + 30, DECK - 10, 0);
      return say('Kelp, caught under a stone. Somebody beside you is watching it very closely.', POOL);
    }
    if (!low()) return say('The tide is in. One sees only sky. It goes out again at six in the evening.', POOL);
    if (STORY.did('map') && !STORY.did('whole')) return STORY.tell('whole');
    say(['A starfish, thinking.', 'A small crab looks up. No lantern. Pip will want to hear about this.', 'Something waves back, with nine arms.'][today() % 3], POOL); // prettier-ignore
  }
  function rest(x, dir, h) {
    stopTrip();
    Object.assign(player, { x, dir, vx: 0 });
    HERO.s.seat = h;
    seatTarget = 0;
    sitTime = 0;
    HERO.act('sit');
  }
  function paddle() {
    rest(POOL - 58, 1, 11);
    SOUND.play('splash', { vol: 0.3, pitch: 1.2 });
    if (S().feet === today()) return;
    S().feet = today();
    DAY.state.energy = Math.min(DAY.ENERGY, DAY.state.energy + 6);
    toast('Warm as tea. 6 energy.');
    updateHud();
    saveGame();
  }
  function build() {
    const n = built() + 1;
    Object.assign(S(), { castle: n, day: today() });
    FEEL.hit('sow', CASTLE, DECK - 8, { loc: 0 });
    addDust(CASTLE, DECK, 5, 0.8);
    say(['One tower. It leans a little, like all good towers.', 'Walls, and a gate for very small people.', 'A flag. Now it is somewhere.'][n - 1], CASTLE, 424); // prettier-ignore
    if (n === 3 && !DAY.state.seen.castle) {
      DAY.state.seen.castle = 1;
      SOUND.play('dish');
      if (!DAY.crammed('glass')) DAY.gain('glass', 1, CASTLE, DECK - 70, 0);
    }
    saveGame();
  }
  function spots() {
    const n = built();
    return [
      { x: SEAT, s: 'Sit on the log', f: () => rest(SEAT, 1, 16) },
      { x: TREE - 26, s: 'Touch the old pine', act: 'reach', from: 1, aim: { x: TREE - 6, y: DECK - 84 }, f: () => say('All its life it has leaned away from the wind. It looks comfortable.', TREE) }, // prettier-ignore
      { x: CONCH - 30, s: 'Listen to the shell', act: 'pluck', from: 1, aim: { x: CONCH - 12, y: DECK - 16 }, f: () => (SOUND.play('splash', { vol: 0.25, pitch: 0.5 }), say(HEARD[today() % HEARD.length], CONCH)) }, // prettier-ignore
      { x: POOL - 58, s: 'Put your feet in the pool', f: paddle },
      { x: POOL + 58, s: 'Look into the pool', act: 'pluck', from: -1, aim: { x: POOL + 34, y: DECK - 2 }, f: look }, // prettier-ignore
      n < 3
        ? { x: CASTLE - 42, s: n ? 'Build on' : 'Build a sand castle', act: 'pluck', from: 1, aim: { x: CASTLE - 16, y: DECK - 6 }, f: build } // prettier-ignore
        : { x: CASTLE - 42, s: 'Admire the castle', f: () => say('Tonight the sea will move in. It always asks first, with one small wave.', CASTLE, 424) }, // prettier-ignore
      { x: ARCH, s: 'Call through the arch', f: () => (SOUND.play('soft', { pitch: 0.7 }), setTimeout(() => SOUND.play('soft', { pitch: 0.7, vol: 0.4 }), 600), say('Hello. ...Hello. It has better manners than most.', ARCH)) }, // prettier-ignore
    ];
  }
  const on = x => x > A.ends[0] && x < A.ends[1];
  function option(x) {
    if (!on(x)) return null;
    const o = spots()
      .filter(o => Math.abs(o.x - x) < 24)
      .sort((a, b) => Math.abs(a.x - x) - Math.abs(b.x - x))[0];
    return o && { s: o.s, far: Math.abs(o.x - x), act: o.act, aim: o.aim, f: o.f, pre: o.from ? () => ((player.dir = o.from), true) : undefined }; // prettier-ignore
  }
  /* a finger on a thing: where he goes. The pool has two sides: feet on the left, a look on the right */
  function target(x, y) {
    if (!on(x) || y > DECK + 22) return;
    const hit = (c, w, top) => Math.abs(x - c) < w && y > top;
    if (hit(POOL, 66, 560)) return x < POOL - 12 ? POOL - 58 : POOL + 58;
    if (hit(CASTLE, 42, 515)) return CASTLE - 42;
    if (hit(CONCH, 28, 545)) return CONCH - 30;
    if (hit(SEAT, 42, 560)) return SEAT;
    if (hit(TREE, 26, 430)) return TREE - 26;
    if (Math.abs(x - ARCH) < 190 && y > 340 && y < 560) return ARCH;
  }
  const pic = (c, n, x, y) => {
    const [x0, y0, x1, y1] = P[n];
    c.drawImage(images['town_shell_' + n], x + x0, y + y0, x1 - x0, y1 - y0);
  };
  function draw(c, L, R, T) {
    if (L > A.ends[1] || R < A.ends[0]) return;
    pic(c, 'seat', SEAT, GROUND + 2);
    pic(c, 'conch', CONCH, GROUND);
    pic(c, low() ? 'pool' : 'pool_full', POOL, GROUND + 4);
    if (built()) pic(c, 'castle' + built(), CASTLE, GROUND);
    if (low() && STORY.did('map') && !STORY.did('whole')) DAY.glint(c, POOL + 26, GROUND - 6, T);
  }
  return { X, POOL, CASTLE, near, low, built, spots, option, target, draw };
})();
