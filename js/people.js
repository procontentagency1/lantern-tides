/* PEOPLE: everyone who is not the hero, on his skeleton. Their rows and dyed parts are made by art/kit/people.py (FOLK_ART in js/town-art.js), their
   clothes by js/wardrobe.js, every movement by js/hero.js. Somebody with a look in FOLK (js/data.js) stands on the quay, breathes, blinks, passes the
   time with small habits, turns to whoever comes by, and greets when spoken to. */
const PEOPLE = (() => {
  /* a figure like HERO: update() moves it, draw() paints it with its feet at 0, 0. The sheet holds the hero's own parts, dyed, at half his sharpness */
  const make = name => {
    const { look, at } = FOLK_ART[name],
      part = {};
    for (const [n, q] of Object.entries(HERO_ART.part))
      part[n] = [at[0] + q[0] / 2, at[1] + q[1] / 2, q[2] / 2, q[3] / 2, ...q.slice(4)];
    const f = makeFigure({ part, pos: HERO_ART.pos, look });
    f.setArt(images.people);
    return f;
  };
  const NEAR = 120; // from here on you are noticed
  const lives = FOLK.filter(f => f.look).map((f, i) => ({
    f,
    fig: null,
    busy: 0, // while he moves he is painted in every frame, otherwise a few times a second
    body: { st: 'walk', on: 'land', x: f.x, y: DECK, vx: 0, vy: 0, dir: i % 2 ? -1 : 1, ground: true, jumps: 0 },
    env: { calm, want: 0, gaze: null },
  }));
  const seen = q => Math.abs(q.f.x - camera.x) < viewW / 2 + 80;
  function update(dt) {
    for (const q of lives) {
      if (!seen(q)) continue;
      const { f, body } = q,
        d = player.x - f.x,
        close = player.on === 'land' && Math.abs(d) < NEAR;
      q.fig ??= make(f.look);
      if (close && Math.abs(d) > 8 && body.dir !== Math.sign(d)) {
        body.dir = Math.sign(d);
        q.busy = 0.8;
      }
      q.env.calm = calm;
      q.env.gaze = close ? Math.max(-1, Math.min(1, d / 40)) : null;
      q.env.hold = close; // no yawning in your face
      q.fig.update(dt, body, STILL, q.env);
      q.busy = Math.max(0, q.busy - dt);
      if (q.fig.acting || q.fig.s.fidget || q.fig.s.blink) q.busy = Math.max(q.busy, 0.15);
    }
  }
  const STILL = { v: 0, thr: 0 };
  /* spoken to: a wave when a hand is free, a nod when it is not */
  function greet(f) {
    const q = lives.find(q => q.f === f);
    if (!q?.fig || q.fig.acting) return;
    q.fig.act(FOLK_ART[f.look].look.wear.hold ? 'nod' : 'wave', () => {});
    q.busy = 1.7;
  }
  return { make, lives, seen, update, greet };
})();
