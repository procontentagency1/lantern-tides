/* What makes work feel good: a blink of stillness when the hand meets the thing, bits that fly, a wobble, a light jolt, and the find that leaps into the bag.
   Each kind of work is a row in HITS. FEEL.hit('pull', x, y) does all of it at once. */
'use strict';
const FEEL = (() => {
  /* stop: seconds his arm rests on the thing; jolt: how far the picture jumps, in screen pixels, 2 at most; rises: each next one in a row sounds higher;
     bits: [how many, colours, how wide, how high, size] */
  const HITS = {
    pull: { stop: 0.06, jolt: 1.2, sound: 'pull', rises: 1, bits: [[9, ['#7a5434', '#5b3f38', '#8b6448'], 60, 105, 3], [4, ['#7fb04a', '#4b8348'], 46, 130, 3]] },
    sow: { stop: 0.06, jolt: 0, sound: 'sow', rises: 1, bits: [[7, ['#7a5434', '#5b3f38'], 40, 60, 2]] },
    water: { stop: 0.06, jolt: 0, sound: 'pour', bits: [[12, ['#a9e4ff', '#d9f5ff'], 40, 62, 2]] },
    pick: { stop: 0.06, jolt: 0.8, sound: 'pick', rises: 1, bits: [[7, ['#7fb04a', '#4b8348', '#b9d064'], 60, 110, 3]] },
    dig: { stop: 0.06, jolt: 0.8, sound: 'pick', rises: 1, bits: [[9, ['#f0d6a8', '#dcbc85', '#fff0c8'], 60, 100, 3]] },
    snag: { stop: 0.06, jolt: 1.2, sound: 'snag', bits: [[8, ['#e9fbff', '#a6e6f7'], 70, 110, 3]] },
    chop: { stop: 0.06, jolt: 2, sound: 'chop', bits: [[8, ['#f0cf96', '#dcae6c', '#8b6448'], 90, 120, 3], [3, ['#5b3f38'], 60, 80, 2]] },
    tarp: { stop: 0.09, jolt: 2, sound: 'tarp', bits: [] },
  }; // prettier-ignore
  /* how each find sounds as it lands in the bag; a dish has a tune of its own */
  const MADE_OF = {
    wood: 'wood',
    log: 'wood',
    nut: 'shell',
    feather: 'leaf',
    posy: 'leaf',
    kelp: 'leaf',
    scrap: 'metal',
    glass: 'glass',
    clam: 'shell',
    radish: 'crop',
    lettuce: 'crop',
    potato: 'crop',
    pea: 'crop',
    tulip: 'leaf',
    moonbean: 'crop',
    cauliflower: 'crop',
    berry: 'crop',
    egg: 'shell',
    dew: 'glass',
  };
  const LEAP = 0.4,
    HOME = 0.46;
  const flights = [],
    wobbles = new Map();
  let stop = 0,
    jolt = 0,
    row = { kind: '', n: 0, t: 0 };

  function hit(kind, x, y, { loc = 1, key, quiet } = {}) {
    const H = HITS[kind];
    row = row.kind === kind && row.t > 0 ? { kind, n: row.n + 1, t: 3.2 } : { kind, n: 0, t: 3.2 };
    stop = H.stop;
    if (!calm) jolt = Math.max(jolt, H.jolt);
    if (key != null) wobble(key);
    if (!quiet) SOUND.play(H.sound, { pitch: H.rises ? pitch() : 1 });
    for (const [n, colours, wide, high, r] of H.bits)
      for (let i = 0; i < n; i++)
        addParticle({
          x: x + (Math.random() - 0.5) * 12,
          y,
          vx: (Math.random() - 0.5) * 2 * wide,
          vy: -high * (0.35 + 0.65 * Math.random()),
          g: 330,
          life: 0.4 + 0.35 * Math.random(),
          r,
          c: colours[i % colours.length],
          loc,
        });
  }
  const pitch = () => SCALE[Math.min(row.n, SCALE.length - 1)];
  /* a thing that was touched sways and comes to rest; key is anything that stays the same for it */
  const wobble = (key, k = 1) => !calm && wobbles.set(key, { t: 0, k });
  const lean = key => {
    const w = wobbles.get(key);
    return w ? w.k * 0.17 * Math.sin(w.t * 26) * Math.exp(-w.t * 6) : 0;
  };
  /* draw something that may be swaying on its foot at x, y */
  function sway(c, key, x, y, f) {
    const a = lean(key);
    if (!a) return f();
    c.save();
    c.translate(x, y);
    c.rotate(a);
    c.scale(1 - Math.abs(a) * 0.4, 1 + Math.abs(a) * 0.6);
    c.translate(-x, -y);
    f();
    c.restore();
  }

  /* a find leaps up where it was, hangs for a moment, and goes home into the bag button */
  /* later: seconds it still stays in his hands */
  const fly = (k, n, x, y, loc, later = 0) =>
    flights.push({
      k,
      n,
      x,
      y,
      loc,
      t: -later,
      pitch: MADE_OF[k] === 'crop' ? pitch() : 1,
      way: Math.random() < 0.5 ? -1 : 1,
    });
  function land(o) {
    SOUND.play(MADE_OF[o.k] || (DAY.ITEMS[o.k].dish ? 'dish' : 'soft'), { pitch: o.pitch });
    bump($('bBag'));
  }
  function update(dt) {
    stop = Math.max(0, stop - dt);
    jolt *= Math.exp(-dt * 16);
    row.t -= dt;
    for (const [key, w] of wobbles) if ((w.t += dt) > 0.9) wobbles.delete(key);
    for (let i = flights.length; i--; ) {
      const o = flights[i];
      o.t += dt;
      if (o.t < LEAP + HOME) continue;
      land(o);
      flights.splice(i, 1);
    }
  }
  /* bag: where the bag button is, in world units */
  function draw(c, bx, by, bag, small) {
    for (const o of flights) {
      if (o.t < 0) continue;
      const x0 = o.x + (o.loc ? bx : 0),
        y0 = o.y + (o.loc ? by : 0),
        a = Math.min(1, o.t / LEAP),
        b = Math.max(0, (o.t - LEAP) / HOME),
        up = 34 * (1 - (1 - a) ** 3) - (calm ? 0 : 7 * Math.sin(a * Math.PI) * a),
        e = b * b * (2.2 - 1.2 * b);
      let x = x0,
        y = y0 - up,
        z = 34 * (calm ? 1 : 0.6 + 0.4 * Math.min(1, a * 2.4) + 0.18 * Math.sin(a * Math.PI));
      if (b > 0) {
        if (calm) c.globalAlpha = 1 - b;
        else {
          x += (bag.x - x) * e;
          y += (bag.y - y) * e + 26 * Math.sin(b * Math.PI) * (bag.y < y0 ? 1 : -1);
          z += (small - z) * e;
        }
      }
      DAY.pic(c, o.k, x, y, z);
      c.globalAlpha = 1;
      if (b < 0.35) {
        c.globalAlpha = Math.min(1, a * 4) * (1 - b / 0.35);
        c.font = '700 17px Bitter, Georgia, serif';
        c.textBaseline = 'middle';
        c.textAlign = 'left';
        c.lineWidth = 4;
        c.strokeStyle = '#3a2415';
        c.strokeText('+' + o.n, x0 + 17, y0 - up);
        c.fillStyle = '#fff6cf';
        c.fillText('+' + o.n, x0 + 17, y0 - up);
        c.globalAlpha = 1;
      }
    }
  }
  return {
    HITS,
    hit,
    wobble,
    sway,
    fly,
    update,
    draw,
    get moving() {
      return wobbles.size > 0;
    },
    get flights() {
      return flights;
    },
    get still() {
      return stop > 0;
    },
    get jolt() {
      return jolt;
    },
    set jolt(k) {
      if (!calm) jolt = k;
    },
  };
})();
