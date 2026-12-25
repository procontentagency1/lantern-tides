/* PLAY: the hero on the raft, played as in the game. He walks where one taps, climbs the ladder, works along a row, and only when his hand has met the
   thing does something happen to it. His body, the cat, and the boxes at the stern are the game's own (js/hero.js, js/cat.js, js/porch.js).
   PLAY(host) is made once by flow-page.js, which hands over what he needs to know and to cause.
   Here everything is in the measure of the toy; S is how large he is in it, as large as the people who visit */
'use strict';
const PLAY = host => {
  const { W, K, CW, WORLD, note } = host,
    S = 0.66,
    FOOT = [195, 94], // where he stands on each floor
    HIGH = FOOT[0] - FOOT[1],
    EDGE = [16, WORLD + 318],
    WALK = 126 * S,
    JOG = 205 * S,
    RUN = 300 * S; // along the whole raft, which is longer here than in the game
  const me = { x: WORLD - 40, y: FOOT[0], vx: 0, vy: 0, dir: -1, st: 'walk', on: 'ship', ground: true, jumps: 0 };
  let job = null, // where he is going: { steps, f }
    chain = 0, // the row he is working along; a new wish ends it
    want = 0,
    fast = false,
    held = 0, // -1 or 1 while an arrow is held
    pole = 0, // the same for up and down
    ladder = null, // the one he is on
    away = 0, // seconds he is still behind the door
    seen = 1;
  const say = (n, o) => SOUND.play(n, o);

  /* ---------- the upper floor and its ladders ---------- */
  let known = { key: null, L: [] };
  /* every stretch of boards has one ladder of its own, where it stands least in the way */
  function decks() {
    const key = W.things.map(t => t.k[0] + t.c + '.' + t.s).join();
    if (key === known.key) return known.L;
    const L = [];
    for (let q = 0; q < FLOW.COLS; q++) {
      if (!W.boards(q)) continue;
      const last = L.at(-1);
      if (last?.b === q) last.b++;
      else L.push({ a: q, b: q + 1 });
    }
    for (const d of L) {
      const cost = q =>
        (W.at('floor', q, 0) ? (K[W.at('floor', q, 0).k].bed ? 2 : 5) : 0) + (W.at('lane', q, 0) ? 1 : 0) + (W.at('floor', q, 1) ? (K[W.at('floor', q, 1).k].bed ? 3 : 6) : 0) + (W.at('lane', q, 1) ? 1.5 : 0) + (FLOW.COLS - q) * 0.01;
      let best = [Infinity, d.a];
      for (let q = d.a; q < d.b; q++) best = cost(q) < best[0] ? [cost(q), q] : best;
      Object.assign(d, { l: d.a * CW, r: d.b * CW, x: (best[1] + 0.5) * CW });
    }
    known = { key, L };
    return L;
  }
  const deckAt = x => decks().find(d => x > d.l - 2 && x < d.r + 2),
    upstairs = () => me.y < (FOOT[0] + FOOT[1]) / 2;

  /* ---------- the way there ---------- */
  function go(x, s, f, keep) {
    if (!keep) chain++;
    if (HERO.doing === 'wave') HERO.cancel();
    host.follow();
    const goal = s ? deckAt(x) : null,
      steps = [];
    x = goal ? clamp(x, goal.l + 9, goal.r - 9) : clamp(x, ...EDGE);
    if (me.st === 'climb') {
      const stay = goal && ladder === goal;
      steps.push({ climb: stay ? 1 : 0 });
      if (goal && !stay) steps.push({ x: goal.x }, { climb: 1, on: goal });
    } else {
      const here = upstairs() ? deckAt(me.x) : null;
      if (here !== goal && (here || goal)) {
        if (here) steps.push({ x: here.x }, { climb: 0, on: here });
        if (goal) steps.push({ x: goal.x }, { climb: 1, on: goal });
      }
    }
    steps.push({ x });
    job = { steps, f, t: 0 };
  }
  /* beside a thing, on the side he comes from; gap is an arm's length */
  function beside(x, s, gap, f, keep) {
    const d = s ? deckAt(x) : null,
      [a, b] = d ? [d.l + 9, d.r - 9] : EDGE;
    let side = me.x < x ? -1 : 1;
    if (x + side * gap < a || x + side * gap > b) side = -side;
    go(x + side * gap, s, () => ((me.dir = Math.sign(x - me.x) || me.dir), f()), keep);
  }
  /* a movement of the game: f when the hand is there. y: how high the thing is */
  const act = (name, f, x, y) => HERO.act(name, f, x === undefined ? undefined : () => ({ x: (x - me.x) / S, u: (me.y - y) / S }));
  const reach = (x, s, f, { gap = 15, y = FOOT[s] - 34, move = 'reach' } = {}) => beside(x, s, gap, () => act(move, f, x, y));

  /* ---------- work along a row (js/day.js, work): the bed that was touched says what is done, and then the whole floor ---------- */
  const need = t => (W.ripe(t) ? 'pull' : t.bare ? 'sow' : t.wet ? null : 'water');
  const may = t => !need(t) && !t.rich && W.bag?.compost?.n > 0; // a sack goes into the bed that was touched, and into no other
  function row(t) {
    const d = t.s ? deckAt((t.c + 0.5) * CW) : null,
      all = W.things.filter(q => K[q.k].bed && q.s === t.s && (!d || (q.c >= d.a && q.c < d.b))).sort((a, b) => a.c - b.c),
      k = need(t) || ['pull', 'sow', 'water'].find(n => all.some(q => need(q) === n));
    if (may(t)) {
      const x = (t.c + 0.5) * CW;
      HERO.s.show = (g, z) => host.show(g, 'compost', z * 1.5);
      return reach(x, t.s, () => may(t) && host.tend(t, 'spread'), { move: 'offer', y: FOOT[t.s] - 16 });
    }
    if (!k) return note('Everything is watered. The plants grow overnight.');
    const L = all.filter(q => need(q) === k),
      mid = q => (q.c + 0.5) * CW;
    if (Math.abs(mid(L[0]) - me.x) > Math.abs(mid(L.at(-1)) - me.x)) L.reverse();
    const side = L.length > 1 ? Math.sign(L[1].c - L[0].c) : mid(L[0]) < me.x ? -1 : 1,
      id = ++chain;
    const next = () => {
      const q = L.shift();
      if (!q || id !== chain) return;
      if (!W.things.includes(q) || need(q) !== k) return next();
      if (k !== 'pull' && W.energy < 1 && !W.free) return host.tired();
      const x = mid(q);
      go(
        x - side * (k === 'water' ? 25 : 13),
        t.s,
        () => {
          me.dir = side;
          if (k === 'pull') {
            say('tug');
            HERO.s.show = (g, z) => host.show(g, q.k, z * 1.5);
          }
          act(k === 'water' ? 'pour' : k === 'pull' && !L.length ? 'pick' : 'pluck', () => (host.tend(q, k), next()), x, me.y - 30);
        },
        true,
      );
    };
    next();
  }
  /* what sits fast on the wreck takes three pulls, one after the other */
  function tug(x, once) {
    const id = ++chain,
      pull = () => act('heave', () => once() && id === chain && setTimeout(() => id === chain && !job && pull(), 420), x, FOOT[0] - 14);
    beside(x, 0, 19, pull, true);
  }

  /* ---------- one step ---------- */
  function climb(d, dir, dt) {
    me.x = lerp(me.x, d.x, Math.min(1, dt * 11));
    me.vy = lerp(me.vy, -dir * 118 * S, 1 - Math.exp(-dt * 14));
    me.y += me.vy * (1 + (calm ? 0 : 0.28) * Math.sin((me.y / S / 21.3) * Math.PI * 2)) * dt;
    if (dir > 0 ? me.y <= FOOT[1] : me.y >= FOOT[0]) {
      me.y = FOOT[dir > 0 ? 1 : 0];
      me.vy = 0;
      me.st = 'walk';
      me.ground = true;
      ladder = null;
      return true;
    }
  }
  function mount(d) {
    if (me.st === 'climb') return;
    me.st = 'climb';
    me.vx = me.vy = 0;
    me.ground = false;
    ladder = d;
  }
  function follow(dt) {
    want = 0;
    if (!job) return;
    if ((job.t += dt) > 40) return (job = null);
    const q = job.steps[0];
    if (!q) {
      const f = job.f;
      job = null;
      return f?.();
    }
    if ('climb' in q) {
      const d = ladder || q.on;
      if (!d || !decks().some(o => o.l <= d.x && o.r >= d.x)) return (job = null);
      mount(d);
      if (climb(d, q.climb ? 1 : -1, dt)) job.steps.shift();
      return;
    }
    const d = q.x - me.x;
    if (Math.abs(d) < 2.2) {
      if (job.steps.length > 1 || Math.abs(me.vx) < 30) job.steps.shift();
      return;
    }
    want = Math.sign(d) * clamp(Math.abs(d) / 20, 0.34, 1);
    fast = Math.abs(d) > (fast ? 60 : 190);
    me.far = Math.abs(d) > 420 || (me.far && Math.abs(d) > 150);
  }
  function step(dt, still) {
    if (away > 0 && (away -= dt) <= 0) {
      say('door_open');
      go(host.DOOR - 30, 0, null);
    }
    seen = clamp(seen + (away > 0 ? -dt : dt) * 4, 0, 1);
    if (still) ((job = null), (want = held = pole = 0), chain++);
    if (HERO.busy() || away > 0) ((me.vx *= Math.exp(-dt * 14)), (want = 0));
    else if (held || pole) {
      if (job) ((job = null), chain++);
      const d = decks().find(d => Math.abs(d.x - me.x) < 16);
      want = held;
      fast = true;
      me.far = false;
      if (pole && d && me.st !== 'climb' && (pole > 0 ? !upstairs() : upstairs())) mount(d);
      if (me.st === 'climb') {
        want = 0;
        climb(ladder, pole, dt);
      }
    } else follow(dt);
    /* the boards under him were taken away, or he stands on a ladder that is gone */
    if (me.st === 'climb' && !decks().some(d => d.x === ladder?.x)) ((me.st = 'walk'), (ladder = null), (me.ground = false));
    if (me.st !== 'climb') {
      const goal = want * (fast ? (me.far ? RUN : JOG) : WALK) * (W.energy > 0 || W.free ? 1 : 0.72),
        rate = (!want ? 870 : me.vx * want < 0 ? 1035 : 600) * S * dt;
      me.vx += clamp(goal - me.vx, -rate, rate);
      if (want) me.dir = Math.sign(want);
      const d = upstairs() && deckAt(me.x),
        floor = me.y <= FOOT[1] + 1 && d && me.vy >= 0 ? FOOT[1] : FOOT[0];
      me.x += me.vx * dt;
      if (upstairs() && d && me.ground) me.x = clamp(me.x, d.l + 8, d.r - 8);
      me.x = clamp(me.x, ...EDGE);
      if (!me.ground || me.y < floor - 1) {
        me.vy = Math.min(me.vy + 1050 * S * dt, 560 * S);
        me.y += me.vy * dt;
        me.ground = false;
        if (me.vy >= 0 && me.y >= floor) Object.assign(me, { y: floor, vy: 0, ground: true, jumps: 0 });
      }
    }
    /* his body works in the measure of the game */
    const q = { ...me, x: me.x / S, y: me.y / S, vx: me.vx / S, vy: me.vy / S };
    const r = Math.round(q.y / 21.3);
    if (me.st === 'climb' && r !== me.rung) say('rung');
    me.rung = r;
    HERO.update(dt, q, ship, {
      calm,
      want,
      jog: fast,
      ladder: FOOT[0] / S,
      rail: HIGH / S + 26,
      step: (_, run) => {
        say('step_wood', { vol: 0.75 + 0.35 * run });
        if (run > 0.7) dust(me.x - me.dir * 4, 1);
      },
      land: (_, k) => (say('land', { vol: k }), dust(me.x, 5)),
      skid: () => dust(me.x + Math.sign(me.vx) * 8, 2),
    });
    /* the boxes and the cat live in the measure of the boat */
    [player.x, player.y, player.dir] = [host.toShip(me.x), upstairs() ? 0 : DECK, me.dir];
    PORCH.update(dt);
    CAT.update(dt);
  }
  const dust = (x, n) => {
    for (let i = 0; i < n; i++) host.puff(x + (i % 2 ? 4 : -4), me.y - 1, i % 2 ? 1 : -1);
  };

  /* ---------- Wren's cat: she goes where he goes, on the lower floor, and waits at the foot of the ladder ---------- */
  const puss = CAT.me;
  Object.assign(puss, { on: 'ship', room: null, x: (WORLD + 40) / S, y: (FOOT[0] + 0.5) / S, way: -1 });
  CAT.follow = dt => {
    const to = clamp((me.x - me.dir * 34) / S, EDGE[0] / S, EDGE[1] / S),
      d = to - puss.x,
      far = Math.abs(d);
    if (puss.wait > 0) return (puss.pace = 0);
    if (!puss.pace && far < 46) return;
    if (far < 6) return (puss.pace = 0);
    puss.way = Math.sign(d);
    puss.pace = Math.min(340, 60 + far * 1.7);
    puss.x += clamp(puss.way * puss.pace * dt, -far, far);
  };
  const pet = () => {
    beside(puss.x * S, 0, 17, () => {
      puss.wait = 3;
      puss.way = -me.dir;
      act('pet', () => ((puss.love = 1.5), (puss.still = puss.lick = 0), say('purr')), puss.x * S, FOOT[0] - 13);
    });
    puss.wait = 4;
  };

  /* ---------- the picture ---------- */
  const ladders = () => decks().forEach(d => host.art('ladder', d.x, FOOT[0] - 1));
  function draw(c) {
    c.save();
    c.scale(S, S);
    CAT.draw(c, 'ship');
    c.restore();
    if (!seen) return;
    const ground = me.st === 'climb' ? 0 : clamp(1 - (HERO.s.ground * S - me.y) / 80, 0, 1);
    c.save();
    c.globalAlpha = 0.26 * ground * seen;
    c.fillStyle = '#20130a';
    c.beginPath();
    c.ellipse(me.x, HERO.s.ground * S + 0.6, 12, 1.9, 0, 0, 7);
    c.fill();
    c.globalAlpha = seen;
    c.translate(me.x, me.y);
    c.scale(S, S);
    if (HERO_READY()) HERO.draw(c);
    c.restore();
  }
  const HERO_READY = () => !!images.hero?.dressed;

  return {
    me,
    S,
    FOOT,
    step,
    draw,
    ladders,
    go,
    reach,
    act,
    row,
    tug,
    pet,
    decks,
    upstairs,
    wave: () => ((job = null), chain++, act('wave')),
    hold: (h, p = pole) => ((held = h), (pole = p), h && host.follow()),
    pole: p => (pole = p),
    jump() {
      if (!me.ground || me.st !== 'walk' || HERO.busy()) return;
      Object.assign(me, { vy: -390 * S, ground: false, jumps: 1 });
      say('jump');
    },
    /* is he, or the cat, under this point? */
    hit: p => (Math.abs(p.x - me.x) < 13 && p.y > me.y - 64 && p.y < me.y + 4 ? 'me' : Math.abs(p.x - puss.x * S) < 17 && p.y > FOOT[0] - 32 && p.y < FOOT[0] + 6 ? 'cat' : ''),
    /* through the door: f happens while nobody sees it, and in the morning he comes out again */
    sleep(f) {
      go(host.DOOR, 0, () =>
        act('door', () => {
          say('door_shut');
          away = 1.6;
          f();
        }),
      );
    },
    /* somebody carried him home, or the raft is another one */
    home() {
      chain++;
      job = null;
      HERO.cancel();
      Object.assign(me, { x: host.DOOR - 60, y: FOOT[0], vx: 0, vy: 0, st: 'walk', ground: true, dir: -1 });
      ladder = null;
      away = 0;
      Object.assign(puss, { x: (host.DOOR - 20) / S, pace: 0, wait: 0 });
    },
    stop: () => ((job = null), chain++),
    get going() {
      return !!job || HERO.acting || away > 0;
    },
  };
};
