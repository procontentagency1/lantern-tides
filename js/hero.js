/* The figure template: one skeleton with all its moves, dressed in the parts cut from a character's portrait.
   makeFigure(ART) gives an independent character: ART.part and ART.pos come from tools/hero.py, ART.look (optional) holds flat colours and size.
   The skeleton is posed and drawn in code, so every move blends into the next.
   Body space: f forward, l the hero's own left(-)/right(+) as seen from the front, u up, in picture units.
   Yaw turns the whole body: 0 faces us, 90 faces right, 180 faces away. Nothing is mirrored, so turning is one real movement. */
/* the same picture in the shade, for the far arm and leg; made once, however many people wear parts from it */
const SHADED = new Map();
const shaded = im => {
  if (SHADED.has(im)) return SHADED.get(im);
  const k = document.createElement('canvas'),
    c = k.getContext('2d');
  k.width = im.width;
  k.height = im.height;
  c.drawImage(im, 0, 0);
  c.globalCompositeOperation = 'source-atop';
  c.fillStyle = 'rgba(16,26,58,.17)';
  c.fillRect(0, 0, im.width, im.height);
  SHADED.set(im, k);
  return k;
};
const makeFigure = ART => {
  const { PI, sin, cos, abs, min, max, sign, hypot, atan2, sqrt, floor, exp } = Math,
    D = PI / 180;
  const cl = (v, a, b) => (v < a ? a : v > b ? b : v),
    mix = (a, b, k) => a + (b - a) * k,
    sm = t => (t = cl(t, 0, 1)) * t * (3 - 2 * t),
    bell = t => sin(PI * cl(t, 0, 1));
  /* flat colours sampled from the portrait; everything with a pattern or a fold comes from its cut-out parts (HERO_ART) */
  const PAINTED = {
    LINE: '#0f0d11',
    SKIN: '#fec286',
    SKIN2: '#e7a066',
    HAIR: '#2f231d',
    HAIR2: '#211813',
    HAIR3: '#4d392d',
    SHIRT: '#f8ead2',
    SHIRT2: '#b2a28d',
    SLEEVE: '#f8ead2',
    SLEEVE2: '#b2a28d',
    COLLAR: '#f8ead2',
    COLLAR2: '#b2a28d',
    STRAP: '#954a20',
    JEAN: '#245571',
    JEAN2: '#142f43',
    NECK: '#db8c57',
    HAT: '#fcd589',
    HAT2: '#ce9e55',
    BANDC: '#33291f',
    SHOE: '#894924',
    SHOE2: '#542d17',
    size: 1,
    wear: null, // what somebody else wears over the same body (js/wardrobe.js)
  };
  const BORN = ART.look; // the colours he was painted in, or those of his row
  let {
    LINE,
    SKIN,
    SKIN2,
    HAIR,
    HAIR2,
    HAIR3,
    SHIRT,
    SHIRT2,
    SLEEVE,
    SLEEVE2,
    COLLAR,
    COLLAR2,
    STRAP,
    JEAN,
    JEAN2,
    NECK,
    size,
    HAT,
    HAT2,
    BANDC,
    SHOE,
    SHOE2,
    wear,
  } = { ...PAINTED, ...BORN };
  const LW = 0.9;
  /* the same colour on the far side of the body, matching the shaded copy of the parts */
  const dim = (hex, k = 0.17) =>
    '#' +
    [16, 26, 58]
      .map((v, i) =>
        Math.round(parseInt(hex.slice(1 + i * 2, 3 + i * 2), 16) * (1 - k) + v * k)
          .toString(16)
          .padStart(2, '0'),
      )
      .join('');
  /* the build of somebody else: belly, shoulders, head, cheeks; how long the legs and the back are; how thick arms and legs. On the hero all are 1 */
  const {
      girth = 1,
      broad = 1,
      head: big = 1,
      face: cheek = 1,
      leg: legLong = 1,
      back: backLong = 1,
      limb: thick = 1,
      calf = 1,
      belly: round = 0,
    } = wear || {},
    /* heights of the hero's own body, stretched between ankle and hip, and above the hip */
    grown = u => (u <= 5 ? u : u <= 45.6 ? 5 + (u - 5) * legLong : 5 + 40.6 * legLong + (u - 45.6) * backLong);
  const HIP = 45.6,
    THIGH = 20.6,
    SHIN = 20.6,
    UP = 13.85,
    LOW = 8.1,
    ELBOW = 9.3, // from the shoulder to the elbow inside the sleeve
    FORE = 14.2, // from there to the hand
    CHEST = 20.4,
    SH = 9.4,
    RUNG = 21.3;

  /* pose = one flat list of numbers, so any two poses can be mixed */
  const K = [
    'hf',
    'hu',
    'lean',
    'roll',
    'twist',
    'nod',
    'h0f',
    'h0l',
    'h0u',
    'h1f',
    'h1l',
    'h1u',
    'a0f',
    'a0l',
    'a0u',
    'a0p',
    'a1f',
    'a1l',
    'a1u',
    'a1p',
    'grip',
    'bend',
    'neck',
    'hy',
    'w0',
    'w1',
    'hl',
    'ht',
    'g0',
    'g1',
    'd0', // elbow: 0 out to the side, 1 hanging down
    'd1',
    'b0', // the elbow inside the sleeve: 0 straight down to the cuff, 1 bent, for whatever is held or folded before the body
    'b1',
    'e0', // that elbow: 0 close to the ribs, 1 out to the side
    'e1',
    'c0', // the hand: 1 closed round something, thumb up, seen from its back
    'c1',
  ];
  const blank = () => ({
    hf: 0,
    hu: HIP - 0.7,
    lean: 0,
    roll: 0,
    twist: 0,
    nod: 0,
    h0f: 1,
    h0l: -11,
    h0u: 42,
    h1f: 1,
    h1l: 11,
    h1u: 42,
    a0f: 0,
    a0l: -6.2,
    a0u: 4,
    a0p: 0,
    a1f: 0,
    a1l: 6.2,
    a1u: 4,
    a1p: 0,
    grip: 0,
    bend: 0,
    neck: 0,
    hy: 0,
    w0: 0,
    w1: 0,
    hl: 0,
    ht: 0,
    g0: 0.3,
    g1: 0.3,
    d0: 0,
    d1: 0,
    b0: 0,
    b1: 0,
    e0: 0,
    e1: 0,
    c0: 0,
    c1: 0,
  });
  /* hips always turn some way against the shoulders; walking adds its own on top */
  const hipTurn = o => (o.ht - o.twist * 0.4) * D;
  /* the back is two pieces, loins and chest, so it can round and unroll; the neck is a third that carries the head ahead of the chest */
  const LOIN = 9,
    RIB = CHEST - LOIN;
  function spine(o) {
    const a = o.lean * 0.7,
      b = o.lean * 1.22 + o.bend,
      mf = o.hf + LOIN * sin(a),
      mu = o.hu + LOIN * cos(a);
    return { mf, mu, b, sf: mf + RIB * sin(b), su: mu + RIB * cos(b) };
  }
  const shoulderAt = (o, q, i, side) => {
    const l = (i ? 1 : -1) * mix(9.85, SH, side) * broad;
    return [
      q.sf - l * sin(o.twist * D) - side,
      l * cos(o.twist * D) + o.roll * CHEST + o.hl,
      q.su - mix(0.6, 2, side) - l * o.roll * 0.8,
    ];
  };
  const spring = (k, d) => ({
    x: 0,
    v: 0,
    k,
    d,
    to(t, dt) {
      for (let n = dt > 0.02 ? 3 : 2, h = dt / n; n--; ) {
        this.v += ((t - this.x) * this.k - this.v * this.d) * h;
        this.x += this.v * h;
      }
      return this.x;
    },
  });

  const s = {
    seat: 26,
    eager: 0,
    go: 0,
    goK: 0,
    skid: 0,
    turning: false,
    yaw: 25,
    yawV: 0,
    head: 25,
    headV: 0,
    phase: 0,
    run: 0,
    wIdle: 1,
    wGait: 0,
    wAir: 0,
    wClimb: 0,
    wHelm: 0,
    t: 0,
    still: 0,
    lead: 0,
    airT: 0,
    spin: 0,
    spinTo: 0,
    blink: 0,
    nextBlink: 2,
    look: 0,
    nextLook: 3,
    fidget: null,
    nextFidget: 9,
    feet: [0, 0],
    step: [null, null],
    wasG: true,
    lastVx: 0,
    breath: 0,
    fall: 0,
    ground: 0,
    up: 0,
  };
  const squash = spring(360, 25),
    lean = spring(150, 19),
    hat = spring(210, 13),
    headLag = spring(170, 17),
    sway = spring(60, 11);
  let pose = blank(),
    base = null;
  const off = {},
    offV = {},
    baseV = {};
  for (const k of K) off[k] = offV[k] = baseV[k] = 0;

  /* ---------- the poses ---------- */
  const ankle = (toeF, q) => [toeF - 7 * cos(q) + 4 * sin(q), 7 * sin(q) + 4 * cos(q)]; // heel up by q, pivoting on the ball of the foot
  /* smooth curve through [time, value] keys (Catmull-Rom), with the slope at both ends given so contact has no jolt */
  const curve = (t, Q, va, vb) => {
    let i = 0;
    while (i < Q.length - 2 && t > Q[i + 1][0]) i++;
    const [t0, a] = Q[i],
      [t1, b] = Q[i + 1],
      h = t1 - t0,
      u = (t - t0) / h,
      m = n => (n === 0 ? va : n === Q.length - 1 ? vb : (Q[n + 1][1] - Q[n - 1][1]) / (Q[n + 1][0] - Q[n - 1][0])),
      u2 = u * u,
      u3 = u2 * u;
    return (2 * u3 - 3 * u2 + 1) * a + (u3 - 2 * u2 + u) * h * m(i) + (3 * u2 - 2 * u3) * b + (u3 - u2) * h * m(i + 1);
  };
  function gaitFoot(c, run, reach, duty) {
    c -= floor(c);
    const heel = mix(17, 4, run) * D,
      off = mix(42, 60, run) * D,
      fwd = mix(-2.8, -6.2, run);
    if (c < duty) {
      // planted: moves back exactly as fast as the body goes forward
      const k = c / duty,
        f = fwd + reach * (1 - 2 * k),
        q = Math.pow(cl((k - 0.52) / 0.48, 0, 1), 1.6) * off,
        st = (1 - sm(k / 0.22)) * heel;
      if (q > 0) {
        const [af, au] = ankle(f + 7, q);
        return [af, au, -q];
      }
      return [f, 4 + 2 * sin(st), st];
    }
    /* swing: the heel lifts first, the knee folds, the foot passes low under the body, then the leg opens and the heel leads */
    const t = (c - duty) / (1 - duty),
      [f0, u0] = ankle(fwd - reach + 7, off),
      v = ((-2 * reach) / duty) * (1 - duty),
      f1 = fwd + reach,
      u1 = 4 + 2 * sin(heel);
    return [
      curve(
        t,
        [
          [0, f0],
          [0.3, mix(f0, f1, 0.2)],
          [0.62, mix(f0, f1, 0.7)],
          [0.88, f1 + 0.8],
          [1, f1],
        ],
        -v * 0.55,
        v * 0.6,
      ),
      curve(
        t,
        [
          [0, u0],
          [0.22, mix(11, 17, run)],
          [0.52, mix(8.3, 14.5, run)],
          [0.8, mix(6.6, 8, run)],
          [1, u1],
        ],
        22,
        -9,
      ),
      curve(
        t,
        [
          [0, -off],
          [0.22, mix(-0.72, -1.05, run)],
          [0.55, mix(-0.08, -0.4, run)],
          [0.82, mix(0.3, 0.1, run)],
          [1, heel],
        ],
        0,
        0,
      ),
    ];
  }
  /* the gaits were drawn for 110 (walk) and 168 (jog). He now goes PACE times as fast: half of that is a longer stride, half a quicker one */
  const PACE = 1.15,
    STRIDE = 1.07,
    gaitRun = v => sm((v / PACE - 125) / 45),
    gaitCycle = v => {
      const u = v / PACE;
      return STRIDE * (u < 125 ? mix(40, 55, sm((u - 20) / 95)) : mix(55, 98, sm((u - 125) / 55)));
    },
    gaitDuty = v => mix(0.6, 0.35, gaitRun(v));
  function gait(v) {
    const o = blank(),
      run = gaitRun(v),
      easy = sm(v / 90),
      cyc = gaitCycle(v),
      duty = gaitDuty(v),
      reach = (cyc * duty) / 2 / 0.94,
      c = s.phase,
      w = 2 * PI;
    const mid = c - duty / 2,
      bob = cos(mid * 2 * w); // walking rides highest over the straight leg, jogging lowest
    /* everything above the hips answers the step a little later the higher up it is: hips, chest, elbow, then hand */
    const m2 = mid * 2 * w,
      A = mix(1.25 * easy, -0.75, run),
      rise = 1.25 * run * cos((c - 0.33) * 2 * w),
      flex = -0.044 * mix(0.85 * easy, -0.75, run) * cos(m2 - 0.7);
    o.hu = mix(HIP - 0.8 - 0.55 * easy, HIP - 2.1, run) + bob * A + rise;
    o.lean = mix(0.03 + 0.1 * easy, 0.34, run) + 0.014 * sin(m2);
    o.bend = mix(0.11 * easy, 0.04, run) + flex;
    /* the eyes hold steady while the body works: neck and head undo the chest's flexing and a little of the bounce, so there is no nod on every step */
    const stir = flex + 0.017 * sin(m2);
    o.neck = mix(0.12 * easy, 0.08, run) - 1.95 * stir;
    o.nod = mix(0.05 * easy, 0.035, run) - 0.33 * stir;
    o.hy = -0.42 * (A * bob + rise);
    /* weight rolls over the standing leg: that hip rides high and that shoulder sinks. The shoulders turn with their own arm, against the hips */
    o.roll = -mix(0.07 * easy, 0.06, run) * cos((mid - 0.02) * w);
    o.twist = -mix(13 * easy, 17, run) * cos((c - 0.035) * w);
    /* the pelvis starts each step: it slides over the standing foot, swings the other side forward ahead of the shoulders, and slows and surges with every stride */
    o.hl = -mix(1.5 * easy, 1.1, run) * cos((mid - 0.01) * w);
    o.ht = mix(5.5 * easy, 6, run) * cos((c + 0.025) * w);
    o.hf = -mix(0.5 * easy, 0.7, run) * sin(m2 + 0.4);
    for (const i of [0, 1]) {
      const [f, u, a] = gaitFoot(c + i * 0.5, run, reach, duty);
      o[`a${i}f`] = f;
      o[`a${i}u`] = u;
      o[`a${i}p`] = a;
      o[`a${i}l`] = (i ? 1 : -1) * mix(3.4, 2.8, run);
      const ph = (c + i * 0.5 - 0.05) * w,
        th = -cos(ph) * mix(0.5 * easy, 0.76, run) + mix(0.05, -0.1, run),
        e = mix(0.3, 1.4, run) - cos(ph - 0.75) * mix(0.2 * easy, 0.34, run);
      o['w' + i] = -sin(ph - 0.55) * mix(0.26 * easy, 0.1, run) + mix(0.04, 0, run);
      o['g' + i] = mix(0.34 - 0.14 * cos(ph - 0.9) * easy, 0.86, run);
      armFk(o, i, th, e, mix(0.9, 0.3, run) - max(0, th) * mix(1.8, 6, run));
    }
    return o;
  }
  /* jogging to a halt: the front heel digs in, hips sink back, arms open for balance. Turning at speed plants the outside foot instead */
  function brake(v, turning, dir) {
    const o = blank(),
      k = sm(v / 62),
      A = s.lead,
      B = 1 - A;
    if (turning) {
      // the outside foot stays where it landed while the body swings round over it, leaning the new way all along
      const fs = sin(s.yaw * D) * dir,
        ls = cos(s.yaw * D) * dir,
        put = (n, i, x, l) => {
          o[n + i + 'f'] = x * fs;
          o[n + i + 'l'] = (i ? 1 : -1) * l + x * ls;
        };
      o.hu = HIP - 2 - 4.4 * k;
      o.lean = (0.08 + 0.2 * k) * fs;
      o.roll = (0.04 + 0.1 * k) * ls;
      o.bend = 0.08 * k * fs;
      o.neck = 0.1 * k * fs;
      o.hf = 1.5 * k * fs;
      o.hl = 1.5 * k * ls;
      put('a', A, -3 - 12 * k, 4.6);
      put('a', B, 2 + 3 * k, 4.6);
      o[`a${A}u`] = 4 + 1.6 * k;
      o[`a${A}p`] = -0.3 * k * abs(fs);
      put('h', A, -1 - 9 * k, 14);
      put('h', B, 1 + 8 * k, 14);
      o[`h${A}u`] = 44 + 6 * k;
      o[`h${B}u`] = 43.5 + 1.5 * k;
      o.g0 = o.g1 = 0.3 - 0.25 * k;
      return o;
    }
    o.hu = HIP - 1 - 4.4 * k;
    o.lean = 0.05 - 0.24 * k;
    o.nod = 0.1 * k;
    o.bend = 0.16 * k;
    o.neck = 0.26 * k;
    o.hf = -4.5 * k;
    o[`a${A}f`] = 2 + 17 * k;
    o[`a${A}p`] = 0.34 * k;
    o[`a${A}u`] = 4 + 0.9 * k;
    o[`a${B}f`] = -2 - 3 * k;
    o[`a${B}p`] = -0.22 * k;
    o[`a${B}u`] = 4 + 1.3 * k;
    o[`h${A}f`] = 2 - 9 * k;
    o[`h${A}u`] = 45 + 5 * k;
    o[`h${B}f`] = 3 + 12 * k;
    o[`h${B}u`] = 45 + 8 * k;
    o.h0l = -12 - 5 * k;
    o.h1l = 12 + 5 * k;
    o.a0l = -5 - k;
    o.a1l = 5 + k;
    o.g0 = o.g1 = 0.3 - 0.25 * k;
    return o;
  }
  function armFk(o, i, th, e, out) {
    // hand position from a shoulder and an elbow angle
    const [f, l, u] = shoulderAt(o, spine(o), i, 0.9);
    o[`h${i}f`] = f + UP * sin(th) + LOW * sin(th + e);
    o[`h${i}l`] = l + (i ? 1 : -1) * out;
    o[`h${i}u`] = u - UP * cos(th) - LOW * cos(th + e);
  }
  function idle(t) {
    const o = blank(),
      b = sin(t * 1.9),
      shift = sway.x;
    o.hu = HIP + 0.2 + b * 0.22 - abs(shift) * 0.25;
    o.roll = shift * 0.026;
    o.hl = shift * 0.6;
    o.lean = 0.012 + b * 0.004;
    o.bend = -b * 0.014;
    o.nod = -b * 0.012;
    o.hy = b * 0.1;
    for (const i of [0, 1]) {
      const sd = i ? 1 : -1;
      o[`h${i}u`] = 44.2 + b * 0.3;
      o[`h${i}l`] = sd * 14.4 + shift * 0.5;
      o[`h${i}f`] = 0.6 + b * 0.2;
      o[`a${i}f`] = s.feet[i];
      if (s.step[i]) {
        const k = s.step[i];
        o[`a${i}u`] = 4 + 3.4 * bell(k.t);
        o[`a${i}p`] = -0.35 * sin(PI * k.t) * (1 - k.t) * 1.6;
      }
    }
    if (W) W.stand(o, b);
    return o;
  }
  function air(vy) {
    /* four moments: the push stretches the whole body, the top folds it, the fall opens it again and the legs reach for the floor */
    const T = cl((vy + 400) / 820, 0, 1),
      A = s.lead,
      B = 1 - A,
      o = blank(),
      run = s.run,
      tw = sin(s.airT * 11) * sm((vy - 330) / 200) * 1.6;
    const P = (a, b, c, d) =>
      curve(
        T,
        [
          [0, a],
          [0.34, b],
          [0.62, c],
          [1, d],
        ],
        (b - a) * 1.5,
        (d - c) * 1.2,
      );
    o.hu = P(HIP + 0.4, HIP - 0.6, HIP - 1, HIP - 1.6);
    o.lean = P(0.1 + 0.12 * run, 0.13 + 0.06 * run, 0.16, 0.1);
    o.bend = P(-0.1, 0.06, 0.13, 0.06);
    o.neck = P(0.02, 0.1, 0.14, 0.16);
    o.nod = P(-0.14, -0.04, 0.1, 0.2);
    o[`a${A}f`] = P(8 + 3 * run, 12.5, 11, 6.5 + 4 * run);
    o[`a${A}u`] = P(12, 19, 15, 5);
    o[`a${A}p`] = P(-0.45, -0.35, -0.05, 0.2);
    o[`a${B}f`] = P(-8 - 7 * run, -7 - 3 * run, -6, -4.5);
    o[`a${B}u`] = P(3.5, 9.5, 12, 6.2);
    o[`a${B}p`] = P(-1.15, -0.95, -0.6, -0.28);
    o[`h${B}f`] = P(17, 18, 16, 14) - tw;
    o[`h${B}u`] = P(66, 67, 65, 69) + tw;
    o[`h${A}f`] = P(mix(13, -13, run), mix(2, -12, run), -11, -13) + tw;
    o[`h${A}u`] = P(mix(62, 48, run), 55, 58, 65) - tw;
    const wide = P(10, 13, 17, 19);
    o.h0l = -wide;
    o.h1l = wide;
    o.twist = P(A ? 10 : -10, A ? 5 : -5, 0, 0) * mix(0.4, 1, run);
    o.g0 = o.g1 = P(0.75, 0.4, 0, -0.7);
    return o;
  }
  /* hands and feet hold real rungs: a limb stays put while the body passes, then reaches for the next one */
  function climb(h, rail) {
    const o = blank(),
      L = 2 * RUNG,
      limb = (off, from) => {
        const c = h / L + off,
          n = floor(c),
          k = c - n,
          e = sm((k - 0.56) / 0.44);
        return [from + (n + e - c) * L, bell((k - 0.56) / 0.44) * (k > 0.56 ? 1 : 0), k];
      };
    const [h0, r0, k0] = limb(0, 87),
      [h1, r1] = limb(0.5, 87),
      [f0, q0] = limb(0.5, 18),
      [f1, q1] = limb(0, 18),
      w = (2 * PI * h) / L;
    o.h0u = h0;
    o.h1u = h1;
    o.h0f = 11.5 - 3 * r0;
    o.h1f = 11.5 - 3 * r1;
    o.h0l = -17 + 0.5 * r0;
    o.h1l = 17 - 0.5 * r1;
    o.a0u = max(4, f0 + 4);
    o.a1u = max(4, f1 + 4);
    o.a0f = 9 - 4 * q0;
    o.a1f = 9 - 4 * q1;
    o.a0l = -6 - q0 * 1.5;
    o.a1l = 6 + q1 * 1.5;
    o.a0p = 0.1 - q0 * 0.5;
    o.a1p = 0.1 - q1 * 0.5;
    /* near the top the rails end: the hands stay on the posts and push down while the body rises past them */
    const top = max(40, (rail || 1e9) - h);
    for (const i of [0, 1]) {
      const u = `h${i}u`,
        over = sm((o[u] - top + 6) / 8);
      o[u] = min(o[u], top);
      o[`h${i}l`] += (i ? 1 : -1) * over;
      o[`h${i}f`] -= 2 * over;
    }
    /* the body hangs from the holding arm, sinks a little while the free limbs travel, then the standing leg drives it up */
    const c = cos(w - 0.15),
      up = sin(2 * w + 0.5);
    o.hf = -1.6 - 0.5 * up;
    o.hu = HIP - 2.2 + 1.5 * up;
    o.lean = 0.1 + 0.02 * up;
    o.bend = 0.06 - 0.05 * up;
    o.roll = 0.11 * c;
    o.hl = 1.9 * c;
    o.ht = -7 * c;
    o.twist = 11 * cos(w - 0.35);
    o.nod = -0.16 + 0.03 * up;
    o.neck = -0.04;
    o.grip = 1;
    o.g0 = mix(0.95, 0.15, r0);
    o.g1 = mix(0.95, 0.15, r1);
    return o;
  }
  /* low: how far below the wheel of the boat this one stands */
  function helm(thr, low = 0) {
    const o = blank(),
      a = -0.35 + thr * 0.75,
      C = [20 + low * 0.14, 57 - low],
      R = 9;
    for (const i of [0, 1]) {
      const q = a + (i ? 0.5 : 2.1);
      o[`h${i}f`] = C[0] + R * 0.62 * cos(q) - 1;
      o[`h${i}u`] = C[1] + R * sin(q);
      o[`h${i}l`] = i ? 6 : -6;
    }
    o.a0f = 6;
    o.a1f = -5;
    o.a0l = -5.5;
    o.a1l = 5.5;
    o.hu = HIP - 2 + sin(s.t * 1.9) * 0.2;
    o.lean = 0.07 + low * 0.006 + sin(s.t * 1.9) * 0.006 + thr * 0.035;
    o.roll = thr * 0.03;
    o.grip = 1;
    o.g0 = o.g1 = 0.95;
    return o;
  }
  /* short acted moments; each edits the standing pose by how far it is along */
  /* put hand i where the thing is: x across the picture, u up, for a body turned by yaw degrees toward s.side.
     Give how far in front of him it is (f) or, side on, how far to his left or right (l) */
  const meet = (o, i, x, u, f, yaw, e, l) => {
    const S = sin(yaw * D) * s.side,
      C = cos(yaw * D),
      Cv = cos(view(yaw, 0.9) * D);
    if (f == null) f = (x - l * Cv) / S;
    else l = (x - f * S) / Cv;
    o[`h${i}f`] = mix(o[`h${i}f`], f, e);
    o[`h${i}l`] = mix(o[`h${i}l`], l, e);
    o[`h${i}u`] = mix(o[`h${i}u`], u + 0.08 * (f * C - l * S), e);
    o[`d${i}`] = e;
  };
  const near = () => (s.yaw < 0 ? 1 : 0); // the arm on our side when he stands sideways
  /* an arm bent before the body: hand i goes to forward f, across l, up u; x = elbow out to the side; g = how far the hand is closed */
  const fore = (o, i, f, l, u, e, x = 0, g = null) => {
    o[`h${i}f`] = mix(o[`h${i}f`], f, e);
    o[`h${i}l`] = mix(o[`h${i}l`], l, e);
    o[`h${i}u`] = mix(o[`h${i}u`], u, e);
    o[`b${i}`] = mix(o[`b${i}`], 1, e);
    o[`e${i}`] = mix(o[`e${i}`], x, e);
    o[`c${i}`] = mix(o[`c${i}`], 1, e);
    if (g != null) o[`g${i}`] = mix(o[`g${i}`], g, e);
  };
  /* down to what lies at s.aim: a little for a planter, on one knee for the ground */
  const stoop = (o, c, tug = 0) => {
    const to = s.aim || { x: 21 * s.side, u: 16 },
      low = cl((42 - to.u) / 26, 0, 1),
      i = near(),
      j = 1 - i;
    o.hu = mix(o.hu, mix(HIP - 2.5, 26, low), c) + tug * 0.5;
    o.lean += mix(0.34, 0.6, low) * c;
    o.hf = mix(-1.5, -1.2, low) * c;
    o.nod -= mix(0.04, 0.2, low) * c;
    o[`a${j}f`] += mix(3, 4.5, low) * c;
    o[`a${i}f`] -= mix(3, 9, low) * c;
    o[`a${i}u`] += 3.4 * low * c;
    o[`a${i}p`] -= 0.75 * low * c;
    for (const n of [0, 1]) meet(o, n, s.side * cl(abs(to.x), 14, 25), to.u + 2 + tug, null, 74, c, n ? 4.5 : -4.5);
    o.g0 = o.g1 = mix(0.3, 0.75, c);
  };
  /* where the axe is in a swing: f, u: his lower hand; a: which way the handle points (0 up, 1.6 forward); w: how far wound up, h: how deep in the blow */
  const swingAt = t => {
    const w = sm(t / 0.27) * (1 - sm((t - 0.33) / 0.1)),
      h = sm((t - 0.33) / 0.11) * (1 - sm((t - 0.66) / 0.3)),
      out = 0.05 * bell((t - 0.44) / 0.12);
    return { w, h, f: 9 - 13 * w + 5 * h, u: 55 + 20 * w - 9 * h, a: 0.55 - 1.45 * w + 1.12 * h + out };
  };
  /* the same for knocking: four blows; w: how high the axe is, h: it has just met the plank */
  const knockAt = t => {
    const p = cl((t - 0.17) / 0.68, 0, 0.9999) * 4,
      q = p % 1,
      on = t > 0.17 && t < 0.85 ? 1 : 0,
      w = on * sm(q / 0.5) * (1 - sm((q - 0.58) / 0.15));
    return { w, h: on * bell((q - 0.7) / 0.25), a: 1.86 - 1.3 * w };
  };
  const ACTS = {
    door: {
      d: 0.95,
      at: 0.72,
      yaw: 158,
      side: true, // turns toward the knob, wherever he came from
      f(o, t) {
        // the hand finds the knob, turns it, and goes with the door as it gives way
        const e = sm((t - 0.06) / 0.24) * (1 - sm((t - 0.74) / 0.2)),
          turn = bell((t - 0.3) / 0.16),
          push = sm((t - 0.44) / 0.3),
          i = s.side > 0 ? 0 : 1,
          q = i ? 1 : -1,
          to = s.aim || { x: 20 * s.side, u: 50 };
        meet(o, i, to.x, to.u - 0.7 * turn, 13 + 3 * push, 158, e);
        o[`g${i}`] = mix(0.3, 0.95, e);
        o.roll += q * 0.02 * turn;
        o.nod += 0.1 * e;
        o.lean += (0.04 + 0.08 * push) * e;
        o.hf += 2 * push * e;
        o[`a${1 - i}f`] += 9 * push;
        o[`a${1 - i}u`] += 3.5 * bell(push);
      },
    },
    leave: {
      d: 0.42,
      at: 0.35,
      yaw: 0,
      f(o, t) {
        const e = bell(t);
        o.lean += 0.05 * e;
        o.h0u += 5 * e;
        o.h0f += 4 * e;
      },
    },
    stir: {
      d: 1.9,
      at: 0.8,
      yaw: 150,
      prop: 'spoon',
      f(o, t) {
        const e = sm(t / 0.15) * (1 - sm((t - 0.85) / 0.15)),
          q = t * 1.9 * 9;
        // the spoon is in the hand that shows past his back
        const i = near(),
          j = 1 - i,
          w = i ? 1 : -1;
        o[`h${i}f`] = mix(o[`h${i}f`], 16 + 2.5 * cos(q), e);
        o[`h${i}l`] = mix(o[`h${i}l`], w * (11.5 + 2 * sin(q)), e);
        o[`h${i}u`] = mix(o[`h${i}u`], 57 + sin(q), e);
        o[`h${j}f`] = mix(o[`h${j}f`], 7, e); // the other rests on the edge of the stove, its elbow clear of the back
        o[`h${j}l`] = mix(o[`h${j}l`], -w * 16, e);
        o[`h${j}u`] = mix(o[`h${j}u`], 48.5, e);
        o.g0 = o.g1 = mix(0.3, 0.95, e);
        o[`d${i}`] = e;
        o.lean += 0.13 * e;
        o.nod += 0.22 * e;
        o.roll += 0.02 * sin(q) * e;
      },
    },
    water: {
      d: 1.5,
      at: 0.45,
      yaw: 72,
      side: true,
      prop: 'can',
      f(o, t) {
        // the can is held so that its mouth is over the plant; a plant on a high shelf gets a jet from below
        const e = sm(t / 0.22) * (1 - sm((t - 0.8) / 0.2)),
          q = sin(t * 14) * 0.6,
          to = s.aim || { x: 30 * s.side, u: 47 },
          up = to.u > 84 ? 1 : 0,
          u = up ? 78 : cl(to.u + 22, 52, 76),
          x = s.side * cl(abs(to.x) - 13, 6, 21),
          i = near(),
          l = i ? 6 : -6;
        // the hand on our side has the handle, the other steadies the can from beyond
        meet(o, i, x, u + q, null, 72, e, l);
        meet(o, 1 - i, x - s.side * 2, u - 9 + q, null, 72, e, -l);
        for (const n of [0, 1]) ((o[`b${n}`] = o[`c${n}`] = e), (o[`e${n}`] = 0.2 * e));
        o.g0 = o.g1 = mix(0.3, 0.95, e);
        o.lean += (0.12 - 0.12 * up) * e;
        o.hu += (1.2 * up - 1.2) * e;
        o.nod += (0.2 - 0.46 * up) * e;
        o.a0f += 5 * e;
        o.a1f -= 4 * e;
      },
    },
    /* the last one of a row comes up before his chest, and he looks at it. s.show draws what it is */
    pick: {
      d: 1.5,
      at: 0.5,
      yaw: 74,
      side: true,
      prop: 'find',
      f(o, t) {
        const c = sm(t / 0.26) * (1 - sm((t - 0.42) / 0.24)),
          up = sm((t - 0.44) / 0.22) * (1 - sm((t - 0.88) / 0.12));
        stoop(o, c, t > 0.26 && t < 0.44 ? sin((t - 0.26) * 60) * 0.8 : 0);
        for (const i of [0, 1]) fore(o, i, 14, i ? 4 : -4, 57, up, 0.2, 0.7);
        o.lean -= 0.05 * up;
        o.nod += 0.12 * up;
      },
    },
    /* both hands reach out with what he holds, wait until it is taken, and come back empty. s.show draws it */
    offer: {
      d: 1.15,
      at: 0.6,
      yaw: 72,
      prop: 'gift',
      f(o, t) {
        const e = sm(t / 0.34) * (1 - sm((t - 0.66) / 0.3)),
          c = 1 - sm((t - 0.62) / 0.3);
        for (const i of [0, 1]) fore(o, i, mix(11.5, 21, e), i ? 4 : -4, mix(52.5, 57, e), c, 0.2, 0.75);
        o.lean += 0.07 * e;
        o.nod += 0.05 * bell((t - 0.55) / 0.35);
      },
    },
    /* quick versions for working along a row, and the throw of the boat hook */
    pour: {
      d: 0.95,
      at: 0.5,
      yaw: 72,
      side: true,
      prop: 'can',
      f(o, t) {
        ACTS.water.f(o, t);
      },
    },
    pluck: {
      d: 0.7,
      at: 0.5,
      yaw: 74,
      side: true,
      f(o, t) {
        stoop(o, bell(t));
      },
    },
    /* down on one side of a small friend, a hand on his shell */
    pet: {
      d: 1.7,
      at: 0.4,
      yaw: 70,
      side: true,
      f(o, t) {
        const c = sm(t / 0.24) * (1 - sm((t - 0.78) / 0.22)),
          q = sin(t * 19) * 2.2 * sm((t - 0.25) / 0.1) * (1 - sm((t - 0.7) / 0.1)),
          i = s.side > 0 ? 1 : 0,
          j = 1 - i,
          to = s.aim || { x: 26 * s.side, u: 26 };
        o[`g${i}`] = mix(0.3, 0.15, c);
        o.hu = mix(o.hu, 28, c);
        o.lean += 0.5 * c;
        o.hf = -5 * c;
        o.nod -= 0.12 * c;
        o.a0f += 6 * c;
        o.a1f -= 6 * c;
        meet(o, i, s.side * (cl(abs(to.x), 18, 28) + q), cl(to.u, 20, 40) + 6 + abs(q) * 0.3, null, 70, c, i ? 4 : -4);
        o[`h${j}f`] = mix(o[`h${j}f`], 13, c);
        o[`h${j}u`] = mix(o[`h${j}u`], 34, c);
      },
    },
    /* the line with the hook: over the shoulder, a throw, then hand over hand. THROW in js/day.js knows when it leaves the hand */
    hook: {
      d: 1.45,
      at: 0.3,
      yaw: 76,
      prop: 'line',
      f(o, t) {
        const i = near(),
          j = 1 - i,
          q = i ? 1 : -1,
          w = sm(t / 0.1) * (1 - sm((t - 0.11) / 0.07)),
          go = sm((t - 0.1) / 0.08) * (1 - sm((t - 0.3) / 0.12)),
          c = sm((t - 0.3) / 0.12) * (1 - sm((t - 0.88) / 0.12)),
          all = max(w, go, c),
          turn = (t - 0.36) * 24,
          a = 0.5 + 0.5 * cos(turn),
          b = 1 - a;
        // wind up and throw with the arm on our side; the other holds the coil
        o[`h${i}f`] = mix(mix(o[`h${i}f`], -11, w), 21, go);
        o[`h${i}u`] = mix(mix(o[`h${i}u`], 77, w), 68, go);
        o[`h${i}l`] = mix(o[`h${i}l`], q * 9, max(w, go));
        o[`b${i}`] = w;
        fore(o, j, 12, -q * 5, 50, max(w, go), 0.2, 0.8);
        // then one hand reaches out as the other comes home with the rope
        fore(o, i, 8 + 12 * a, q * 3.5, 54 + 6 * a, c, 0.35);
        fore(o, j, 8 + 12 * b, -q * 3.5, 54 + 6 * b, c, 0.35);
        o.g0 = o.g1 = mix(0.3, 0.95, all);
        o.lean += -0.2 * w + 0.2 * go + (-0.13 - 0.05 * cos(turn * 2)) * c;
        o.hf += -2.5 * w + 2.5 * go - 2.5 * c;
        o.hu -= 1 * w + 1.5 * go + 3 * c;
        o.twist += (i ? -1 : 1) * (12 * w - 8 * go - 6 * (a - 0.5) * c);
        o[`a${j}f`] += 8 * all; // a wide stand: the sea pulls back
        o[`a${i}f`] -= 7 * all;
        o.nod += 0.08 * c;
      },
    },
    /* he stands with the rod, for as long as it takes; js/fish.js says how it leans (s.rod) */
    fish: {
      d: 9000,
      at: 0.00001,
      yaw: 74,
      side: true,
      prop: 'rod',
      f(o, t) {
        const e = sm((t * 9000) / 0.22),
          i = near(),
          a = s.rod ? s.rod.lean : 0.85,
          pull = s.rod ? s.rod.pull : 0,
          back = max(0, 0.6 - a);
        fore(o, i, 15 - 9 * back, i ? 3 : -3, 56 + 10 * back, e, 0.3, 0.95);
        fore(o, 1 - i, 8 - 8 * back, i ? -3 : 3, 48 + 11 * back, e, 0.3, 0.95);
        o.lean += (0.03 - 0.16 * pull - 0.08 * back + 0.008 * sin(s.t * 1.7)) * e;
        o.hf += -5 * pull * e;
        o.hu -= 2.6 * pull * e;
        o[`a${1 - i}f`] += 6 * e;
        o[`a${i}f`] -= 5 * e;
        o.nod += 0.06 * e;
      },
    },
    /* one swing of the axe: up over the shoulder, a short rest, and round into the trunk with the whole back behind it */
    chop: {
      d: 0.62,
      at: 0.44,
      yaw: 78,
      side: true,
      prop: 'axe',
      f(o, t) {
        const q = swingAt(t),
          i = near(),
          j = 1 - i,
          all = sm(t / 0.08) * (1 - sm((t - 0.94) / 0.06)) * 0.4 + 0.6;
        // both hands on the handle: the far one at its end, the near one slides toward the head as it goes up
        const gap = mix(8, 13, q.w),
          c = cos(q.a),
          z = sin(q.a);
        fore(o, j, q.f, j ? 3 : -3, q.u, 1, 0.3, 0.95);
        fore(o, i, q.f + z * gap, i ? 3 : -3, q.u + c * gap, 1, 0.45, 0.95);
        o.lean += (-0.17 * q.w + 0.3 * q.h) * all;
        o.hf += -3 * q.w + 3.5 * q.h;
        o.hu -= 0.6 * q.w + 3.2 * q.h;
        o.twist += (i ? -1 : 1) * (16 * q.w - 14 * q.h);
        o.nod += 0.06 * q.h - 0.08 * q.w;
        o[`a${j}f`] += 9;
        o[`a${i}f`] -= 8;
        o[`a${i}u`] += 1.6 * q.h;
      },
    },
    /* something sits fast: both hands on it, and he leans away from it with all his weight */
    heave: {
      d: 1.05,
      at: 0.62,
      yaw: 76,
      side: true,
      f(o, t) {
        const c = sm(t / 0.26) * (1 - sm((t - 0.76) / 0.24)),
          p = sm((t - 0.26) / 0.3) * (1 - sm((t - 0.66) / 0.14)),
          to = s.aim || { x: 26 * s.side, u: 50 },
          shake = sin(t * 60) * 0.6 * p;
        for (const n of [0, 1])
          meet(
            o,
            n,
            s.side * (cl(abs(to.x), 14, 26) - 3 * p) + shake,
            to.u + 2 * p + (n ? 3 : -3),
            null,
            76,
            c,
            n ? 4 : -4,
          );
        o.lean += (0.16 - 0.44 * p) * c;
        o.hf -= 7 * p;
        o.hu -= 2 * c + 3 * p;
        o.a0f += 9 * c;
        o.a1f -= 5 * c;
        o.nod += 0.1 * p;
        o.g0 = o.g1 = mix(0.3, 0.95, c);
      },
    },
    /* down on one knee, one hand holds the plank, and the back of the axe drives it home with four good blows */
    mend: {
      d: 2.6,
      at: 0.9,
      yaw: 74,
      side: true,
      prop: 'axe',
      f(o, t) {
        const c = sm(t / 0.13) * (1 - sm((t - 0.88) / 0.12)),
          q = knockAt(t),
          i = near(),
          j = 1 - i;
        stoop(o, c, 0);
        fore(o, i, 13 + 4 * q.w, i ? 4 : -4, 23 + 26 * q.w, c, 0.5, 0.95);
        o.lean -= (0.16 * q.w + 0.08) * c;
        o.twist += (i ? -1 : 1) * (9 * q.w - 6 * q.h) * c;
        o.hu += 1.5 * q.w * c;
        o.nod += 0.1 * c - 0.05 * q.h;
      },
    },
    /* the same strength without a line: a tarp */
    haul: {
      d: 1.25,
      at: 0.4,
      yaw: 76,
      f(o, t) {
        ACTS.hook.f(o, 0.24 + 0.76 * t);
      },
    },
    /* a light touch: a drawer, a lamp, a jar */
    reach: {
      d: 0.7,
      at: 0.42,
      yaw: 158,
      side: true,
      f(o, t) {
        const e = sm(t / 0.32) * (1 - sm((t - 0.62) / 0.38)),
          i = s.side > 0 ? 0 : 1, // the arm on the side of the thing, so it is seen past the body
          to = s.aim || { x: 18 * s.side, u: 57 },
          up = sm((to.u - 70) / 14);
        meet(o, i, s.side * cl(abs(to.x), 14, 24), cl(to.u, 44, 86), 13 - 6 * up, 158, e);
        o[`g${i}`] = mix(o[`g${i}`], 0.7, e);
        o.lean += (0.08 - 0.06 * up) * e;
        o.hu += 1.4 * up * e;
        o.neck += 0.05 * e;
        o.nod += (0.06 - 0.24 * up) * e;
      },
    },
    /* sitting stays until the hero walks off; s.seat is how high the seat is */
    sit: {
      d: 9000,
      at: 0.00001,
      yaw: 38,
      f(o, t) {
        const e = sm((t * 9000) / 0.5),
          b = sin(s.t * 1.7),
          k = max(0, s.seat - 20) * 0.3;
        o.hu = mix(o.hu, s.seat + 4 + b * 0.15, e);
        o.hf = mix(o.hf, -7, e);
        o.lean = mix(o.lean, -0.03 + b * 0.008, e);
        o.bend = mix(o.bend, 0.07, e);
        o.neck += 0.05 * e;
        o.nod += 0.05 * e;
        o.hl *= 1 - e;
        o.roll *= 1 - e;
        for (const i of [0, 1]) {
          const q = i ? 1 : -1;
          o[`a${i}f`] = mix(o[`a${i}f`], 14 + (i ? 1.6 : -1) + k, e);
          o[`a${i}l`] = mix(o[`a${i}l`], q * 5.6, e);
          o[`h${i}f`] = mix(o[`h${i}f`], 3.5, e); // a hand on each thigh, as far as his arms reach
          o[`h${i}l`] = mix(o[`h${i}l`], q * 7, e);
          o[`h${i}u`] = mix(o[`h${i}u`], s.seat + 5, e);
          o[`g${i}`] = mix(o[`g${i}`], 0.2, e);
        }
        if (!s.ride) return;
        /* on a swing (js/swing.js): a hand on each rope, his legs out as it goes forward and under him as it comes back */
        const v = cl(s.ride.v / 1.1, -1, 1) * e;
        s.kick = mix(s.kick || 0, v, 0.14);
        for (const i of [0, 1]) {
          fore(o, i, 1.5 + 1.5 * s.kick, (i ? 1 : -1) * 14.5, s.seat + 31, e, 0.7, 0.95);
          o[`a${i}f`] += 7 * s.kick - 1;
          o[`a${i}u`] += (6 + 7 * s.kick + (i ? 1.2 : 0)) * e;
        }
        o.lean -= 0.13 * s.kick;
        o.nod += 0.09 * s.kick;
      },
    },
    /* down a slide: his feet lie on it before him (s.slope: where, from where he sits), the body stays upright, both arms reach ahead */
    slide: {
      d: 9000,
      at: 0.00001,
      yaw: 66,
      f(o, t) {
        const e = sm((t * 9000) / 0.22),
          b = sin(s.t * 9) * 1.2,
          to = s.slope || { x: 30, u: 0 },
          a = Math.atan2(-to.u, to.x); // how steep it is there
        o.hu = mix(o.hu, 5.5, e);
        o.hf = mix(o.hf, -3, e);
        o.lean = mix(o.lean, -0.2, e);
        o.bend = mix(o.bend, 0.16, e);
        o.nod += 0.08 * e;
        o.hl *= 1 - e;
        o.roll *= 1 - e;
        for (const i of [0, 1]) {
          const q = i ? 1 : -1;
          o[`a${i}f`] = mix(o[`a${i}f`], to.x + 4 * sin(a) + (i ? 1.5 : -1.5), e);
          o[`a${i}l`] = mix(o[`a${i}l`], q * 4.5, e);
          o[`a${i}u`] = mix(o[`a${i}u`], to.u + 4 * cos(a) + (i ? 1 : 0), e);
          o[`a${i}p`] = mix(o[`a${i}p`], 0.62 + (i ? 0.1 : 0), e); // on his heels, toes up
          fore(o, i, 23 + b * 0.6, q * 9, 38 + b * q + 3 * i, e, 0.5, -0.6);
        }
      },
    },
    /* both hands on somebody's back, and off he goes (js/park.js) */
    shove: {
      d: 0.8,
      at: 0.42,
      yaw: 74,
      f(o, t) {
        const e = sm(t / 0.24) * (1 - sm((t - 0.66) / 0.34)),
          p = sm((t - 0.24) / 0.24) * (1 - sm((t - 0.6) / 0.36));
        for (const i of [0, 1]) fore(o, i, mix(12, 25, p), i ? 5 : -5, mix(54, 57, p), e, 0.4, -0.5);
        o.lean += (0.16 * p - 0.05 * e) * e;
        o.hf += 3.5 * p;
        o.a1f += 9 * e;
        o.a0f -= 6 * e;
        o.hu -= 1.4 * p;
      },
    },
    wave: {
      d: 1.5,
      at: 0.3,
      f(o, t) {
        const e = sm(t / 0.16) * (1 - sm((t - 0.78) / 0.22)),
          q = sin(t * 26) * 4.5;
        fore(o, 1, 6, 23.5 + q, 79 - q * 0.3, e, 0.9);
        o.c1 = 0;
        o.roll -= 0.05 * e;
        o.nod -= 0.05 * e;
        o.hu += 0.5 * e;
      },
    },
    nod: {
      d: 1,
      at: 0.3,
      f(o, t) {
        const e = bell(t / 0.6) + 0.5 * bell((t - 0.55) / 0.45);
        o.nod += 0.17 * e;
        o.neck += 0.05 * e;
        o.lean += 0.03 * e;
      },
    },
    /* through a door in the wall behind him, and out of it again: the gait goes on, only the body turns */
    inward: { d: 1.7, at: 0.5, yaw: 165, f() {} },
    outward: { d: 0.75, at: 0.5, yaw: 4, f() {} },
    /* saying something: a small nod, and the free hand helps */
    tell: {
      d: 1.6,
      at: 0.4,
      f(o, t) {
        const e = sm(t / 0.2) * (1 - sm((t - 0.7) / 0.3)),
          free = !(wear && wear.hold);
        o.nod += (0.05 * sin(t * 15) - 0.02) * e;
        o.neck += 0.03 * e;
        if (!free) return;
        fore(o, 1, 11, 10 + 2 * sin(t * 9), 52 + 2.5 * sin(t * 11), e, 0.35, 0.25);
        o.c1 = 0;
      },
    },
    /* up at a roof, a lamp, or the weather */
    peer: {
      d: 3.2,
      at: 0.5,
      yaw: 46,
      f(o, t) {
        const e = sm(t / 0.16) * (1 - sm((t - 0.8) / 0.2));
        o.nod -= 0.36 * e;
        o.neck -= 0.14 * e;
        o.lean -= 0.05 * e;
        o.hf += 0.8 * e;
      },
    },
    /* with a broom (wear.hold): one hand leads above, the other sweeps below */
    sweep: {
      d: 3.4,
      at: 0.5,
      yaw: 50,
      f(o, t) {
        const e = sm(t / 0.1) * (1 - sm((t - 0.9) / 0.1)),
          q = sin(t * 3.4 * 4.4);
        s.sweep = e;
        fore(o, 0, 7 - q * 1.2, -4, 60 - q * 0.6, e, 0.5, 0.95);
        fore(o, 1, 17 + q * 2.4, 5.5, 41 + abs(q), e, 0.5, 0.95);
        o.lean += (0.1 + 0.03 * q) * e;
        o.nod += 0.13 * e;
        o.twist -= 5 * q * e;
        o.hf += q * 0.8 * e;
        o.a0f += 5 * e;
        o.a1f -= 5 * e;
      },
    },
    /* with a hammer (wear.hold): down on one knee, three strokes, a look at the work. s.aim is the nail */
    hammer: {
      d: 2.6,
      at: 0.4,
      yaw: 66,
      side: true,
      f(o, t) {
        const e = sm(t / 0.16) * (1 - sm((t - 0.86) / 0.14)),
          to = s.aim || { x: 21 * s.side, u: 17 },
          k = t > 0.18 && t < 0.72 ? ((t - 0.18) / 0.18) % 1 : 0,
          up = k < 0.6 ? sm(k / 0.6) : 1 - sm((k - 0.6) / 0.16),
          i = 0,
          far = cl(abs(to.x) / 1.1, 14, 24);
        stoop(o, e);
        s.strike = up * e;
        s.hammering = e;
        fore(o, i, mix(far - 4, 9, up), -4, mix(to.u + 9, to.u + 33, up), e, 0.3, 0.95);
        o.nod += (t > 0.74 ? 0.1 : 0) * e;
        o.lean -= 0.05 * up * e;
      },
    },
    look: {
      d: 1.1,
      at: 0.55,
      yaw: 168,
      f(o, t) {
        // hands folded behind the back, the way a child studies a painting
        const e = sm(t / 0.25) * (1 - sm((t - 0.78) / 0.22));
        for (const i of [0, 1]) {
          o[`h${i}f`] = mix(o[`h${i}f`], -8, e);
          o[`h${i}l`] = mix(o[`h${i}l`], i ? 1.5 : -1.5, e);
          o[`h${i}u`] = mix(o[`h${i}u`], i ? 47 : 49, e);
          o[`g${i}`] = mix(o[`g${i}`], 0.55, e);
        }
        o.neck += 0.06 * e;
        o.lean += 0.04 * e;
        o.roll += 0.04 * bell(t);
      },
    },
    yawn: {
      d: 1.9,
      at: 0.8,
      yaw: 38, // turned a little, so that the bent arm is seen and its elbow can hang
      shut: t => 0.5 * sm((t - 0.18) / 0.12) * (1 - sm((t - 0.74) / 0.1)),
      f(o, t) {
        // a hand before the mouth, the other loose at his side; the chest fills and sinks again
        const e = sm(t / 0.28) * (1 - sm((t - 0.8) / 0.2)),
          k = sm((t - 0.14) / 0.34) * (1 - sm((t - 0.62) / 0.24)),
          i = near(),
          j = 1 - i,
          q = i ? 1 : -1;
        fore(o, i, 10, q * 3, 77.5, e, 0.1, 0.45);
        o[`h${j}f`] = mix(o[`h${j}f`], -2, e);
        o[`h${j}l`] = mix(o[`h${j}l`], -q * 16, e);
        o[`g${j}`] = mix(o[`g${j}`], 0.6, k);
        o.lean -= 0.1 * k;
        o.nod -= 0.1 * k;
        o.roll += q * 0.03 * k;
        o.hu += 0.9 * k;
      },
    },
    /* habits while standing still. They start by themselves, seldom, and end when he moves. gaze turns the head */
    fold: {
      d: 5.2,
      at: 2,
      gaze: t => 26 * bell((t - 0.35) / 0.35),
      f(o, t) {
        const e = sm(t / 0.12) * (1 - sm((t - 0.86) / 0.14)),
          b = sin(s.t * 1.9) * 0.3;
        // the arm further from us goes under
        const i = s.yaw < 0 ? 1 : 0,
          j = 1 - i,
          q = i ? -1 : 1;
        fore(o, i, 4.5, 5.4 * q, 57 + b, e, 0.3);
        fore(o, j, 7, -5.6 * q, 56 + b, e, 0.3);
        o.g0 = o.g1 = mix(0.3, 0.5, e);
        o.lean -= 0.03 * e;
        o.hl += 0.7 * e;
        o.roll += 0.02 * e;
      },
    },
    braces: {
      d: 4.4,
      at: 2,
      gaze: t => -22 * bell((t - 0.3) / 0.4),
      f(o, t) {
        const e = sm(t / 0.14) * (1 - sm((t - 0.84) / 0.16)),
          up = bell((t - 0.4) / 0.25);
        for (const i of [0, 1]) {
          const q = i ? 1 : -1;
          fore(o, i, 7, q * 5.2, 56.5 + up, e, 0.4, 0.85);
          o[`a${i}p`] -= 0.16 * up * e; // up on the toes for a moment
          o[`a${i}u`] += 1.2 * up * e;
        }
        o.hu += 1.3 * up * e;
        o.lean -= 0.02 * e;
      },
    },
    hip: {
      d: 4.1,
      at: 2,
      gaze: t => 30 * bell((t - 0.2) / 0.5),
      f(o, t) {
        const e = sm(t / 0.14) * (1 - sm((t - 0.84) / 0.16));
        fore(o, 1, 1, 9.8, 48.5, e, 1, 0.7);
        o.c1 = 0; // open, pressed on the hip
        o.hl -= 1.3 * e;
        o.roll -= 0.045 * e;
      },
    },
    glance: {
      d: 3.1,
      at: 2,
      gaze: t => 46 * bell(t / 0.45) * (t < 0.45 ? 1 : 0) - 44 * bell((t - 0.5) / 0.5) * (t > 0.5 ? 1 : 0),
      f(o, t) {
        const e = bell(t);
        o.nod -= 0.07 * e;
        o.twist += 6 * sin(t * 6.3) * e;
        o.hy += 0.3 * e;
      },
    },
    hat: {
      d: 1.5,
      at: 2,
      f(o, t) {
        const e = sm(t / 0.25) * (1 - sm((t - 0.75) / 0.25));
        fore(o, 1, 9, 14.5, 82, e, 1);
        o.c1 = 0;
        o.nod += 0.1 * bell(t);
        if (t > 0.4 && t < 0.6) hat.v += 0.12;
      },
    },
    stretch: {
      d: 2,
      at: 2,
      f(o, t) {
        const e = sm(t / 0.3) * (1 - sm((t - 0.75) / 0.25));
        for (const i of [0, 1]) {
          const q = i ? 1 : -1;
          fore(o, i, -3.5, q * 11, 47.8, e, 0.7);
          o[`c${i}`] = 0;
        }
        o.lean -= 0.11 * e;
        o.nod -= 0.06 * e;
        o.roll += 0.05 * sin(t * 6.3) * e;
      },
    },
  };

  /* ---------- each frame ---------- */
  let cur = null;
  /* aim (optional) says where the thing is that the hand must meet: a function giving { x, u }, across from the hero and up from his feet */
  const act = (name, fn, aim) => {
    cur = { name, A: ACTS[name], t: 0, fn, aim, fired: false };
    s.aim = aim ? aim() : null;
    s.side = (s.aim && sign(s.aim.x)) || sign(s.yaw) || 1;
    s.fidget = null;
  };
  const busy = () => !!cur && !cur.fired;
  function update(dt, p, ship, env) {
    s.t += dt;
    const v = abs(p.vx),
      g0 = p.ground,
      calm = env.calm,
      kind =
        p.st === 'helm' || p.st === 'wheel'
          ? 'wHelm'
          : p.st === 'climb'
            ? 'wClimb'
            : !g0
              ? 'wAir'
              : (v > 14 && (p.vx * p.dir < 0 || (!env.want && (s.run > 0.45 || s.last === 'wStop')))) ||
                  (v <= 14 && env.want && s.last === 'wStop' && s.turning)
                ? 'wStop'
                : v > 9
                  ? 'wGait'
                  : 'wIdle';
    /* acted moments run their effect part-way through, like a real hand reaching the thing */
    if (cur) {
      if (!env.still) cur.t += dt / cur.A.d; // his arm rests a moment on what it met (js/feel.js)
      if (!cur.fired && cur.t >= cur.A.at) {
        cur.fired = true;
        const f = cur.fn;
        f && f();
      }
      if (cur && (cur.t >= 1 || (cur.fired && kind !== 'wIdle'))) cur = null;
    }
    /* setting off: a short coil, then a push. Bigger when breaking into a run. The world waits for it by accelerating gently at first */
    const eager = env.want ? (env.jog ? 2 : 1) : 0;
    if (eager > s.eager && g0 && p.st === 'walk' && s.last !== 'wStop') {
      s.go = 1;
      s.goK = eager === 2 ? 1 : 0.5;
    }
    s.eager = eager;
    s.go = max(0, s.go - dt / mix(0.3, 0.4, s.goK));
    if (!g0 || !eager) s.go = max(0, s.go - dt * 6);
    if (kind === 'wStop' && s.last !== 'wStop') {
      s.turning = p.vx * p.dir < 0;
      s.lead = s.turning ? (p.dir < 0 ? 1 : 0) : pose.a0f > pose.a1f ? 0 : 1;
      s.skid = 0;
    }
    if (kind === 'wStop') {
      s.turning = p.vx * p.dir < 0 || (s.turning && v <= 14);
      if ((s.skid += dt) > 0.06 && v > 50) {
        s.skid = 0;
        env.skid && env.skid(p);
      }
    }
    /* fade between states; quick into the air, softer to rest */
    for (const k of ['wIdle', 'wGait', 'wAir', 'wClimb', 'wHelm'])
      s[k] += ((k === kind ? 1 : 0) - s[k]) * (1 - exp(-dt * (kind === 'wAir' ? 22 : kind === 'wIdle' ? 13 : 16)));
    s.run += (gaitRun(v) - s.run) * (1 - exp(-dt * 10));
    /* gait phase follows distance, never time, so planted feet do not slide */
    if (kind === 'wGait') {
      if (s.last !== 'wGait' && s.last !== 'wAir') {
        if (s.last === 'wStop') s.feet = [pose.a0f, pose.a1f];
        s.phase = s.feet[0] > s.feet[1] ? 0.12 : 0.62;
        if (abs(s.feet[0] - s.feet[1]) < 2) s.phase = gaitDuty(60) - 0.04;
      }
      const was = floor(s.phase * 2);
      s.phase += (v * dt) / gaitCycle(v);
      if (floor(s.phase * 2) !== was) env.step && env.step(p, s.run);
    }
    if ((s.last === 'wGait' || s.last === 'wStop') && kind === 'wIdle') {
      s.feet = [pose.a0f, pose.a1f];
      s.step = [null, null];
      if (s.last === 'wStop' && !calm) {
        squash.v -= 26;
        lean.v += 0.9;
      }
    }
    if (kind === 'wIdle') {
      // after a stop each foot steps home by itself, one at a time
      const rest = [1.6, -1.6];
      for (const i of [0, 1]) {
        const k = s.step[i];
        if (k) {
          k.t += dt / 0.2;
          s.feet[i] = mix(k.a, rest[i], sm(k.t));
          if (k.t >= 1) {
            s.feet[i] = rest[i];
            s.step[i] = null;
          }
        } else if (!s.step[1 - i] && abs(s.yawV) > 70 && s.foot !== i) {
          s.step[i] = { t: 0, a: s.feet[i] };
          s.foot = i;
        } else if (
          !s.step[1 - i] &&
          abs(s.feet[i] - rest[i]) > 1.2 &&
          abs(s.feet[i] - rest[i]) >= abs(s.feet[1 - i] - rest[1 - i]) - 0.01
        )
          s.step[i] = { t: 0, a: s.feet[i] };
      }
    } else if (kind !== 'wGait') {
      s.feet = [1.6, -1.6];
      s.step = [null, null];
    }
    /* jumps */
    if (kind === 'wAir') {
      if (s.wasG) {
        s.airT = 0;
        const a = pose.a0f,
          b = pose.a1f;
        s.lead = a > b ? 0 : 1;
      }
      s.airT += dt;
      s.fall = max(s.fall, p.vy);
    }
    if (!s.wasG && g0) {
      const hit = cl(s.fall / 520, 0.15, 1);
      squash.v -= hit * (calm ? 60 : abs(p.vx) > 60 ? 290 : 480);
      hat.v += hit * 7;
      s.fall = 0;
      if (hit > 0.5) env.land && env.land(p, hit);
      if (s.spin) s.spin = 0;
    }
    if (p.jumps === 2 && s.jumps === 1 && !calm) s.spin = 1;
    s.jumps = p.jumps;
    if (s.spin > 0) s.spin = max(0, s.spin - dt / 0.42);
    if (g0 || p.st === 'climb') s.ground = p.y;
    s.wasG = g0 || p.st === 'climb' || p.st === 'helm' || p.st === 'wheel';
    /* looking alive: blink, glance, shift weight, now and then a small habit */
    s.axe = env.axe;
    s.rod = env.rod;
    if (kind === 'wIdle' && !cur && !env.hold && !env.item) s.still += dt;
    else {
      s.still = 0;
      if (kind !== 'wIdle') s.fidget = null;
    }
    if ((s.nextBlink -= dt) < 0) {
      s.blink = 1;
      s.nextBlink = Math.random() < 0.2 ? 0.22 : 1.8 + Math.random() * 3.4;
    }
    s.blink = max(0, s.blink - dt / 0.15, cur && cur.A.shut ? cur.A.shut(cur.t) : 0);
    if ((s.nextLook -= dt) < 0) {
      s.look = s.still > 1.5 && Math.random() < 0.7 ? (Math.random() < 0.5 ? -1 : 1) * (18 + 30 * Math.random()) : 0;
      s.nextLook = s.look ? 0.9 + Math.random() * 1.6 : 1.6 + Math.random() * 3;
      s.shift = Math.random() < 0.5 ? 0 : Math.random() < 0.5 ? -1.7 : 1.7;
    }
    if (kind !== 'wIdle') s.look = s.shift = 0;
    sway.to(calm ? 0 : s.shift || 0, dt);
    if (s.still > s.nextFidget && !s.fidget) {
      // never the same one twice in a row
      const L = (wear?.habits || ['fold', 'glance', 'braces', 'hip', 'glance', 'hat', 'stretch']).filter(
        (n, i, all) => n !== s.habit || all.length < 2,
      );
      s.habit = L[floor(Math.random() * L.length)];
      s.fidget = { A: ACTS[s.habit], t: 0 };
      s.nextFidget = s.still + s.fidget.A.d + 5 + Math.random() * 8;
    }
    if (!s.still) s.nextFidget = 5 + Math.random() * 4;
    if (s.fidget && (s.fidget.t += dt / s.fidget.A.d) >= 1) s.fidget = null;
    /* which way the body and the head want to face */
    const ac = cur || s.fidget,
      dir = p.dir;
    let want =
      kind === 'wClimb' ? 180 : kind === 'wHelm' ? 66 : kind === 'wIdle' ? dir * (s.still > 0.7 ? 20 : 42) : dir * 72;
    if (cur && cur.A.yaw != null) want = cur.A.yaw === 180 ? 180 : cur.A.yaw * dir;
    if (cur && cur.name === 'wave') want = dir * 40;
    if (cur && cur.A.side) {
      want = cur.A.yaw * s.side;
      if (abs(want - s.yaw) > 180) want -= 360 * sign(want); // the short way round, over his back
    } else if (abs(s.yaw) > 180) {
      const q = 360 * sign(s.yaw);
      s.yaw -= q;
      s.head -= q;
    }
    if (abs(want) > 140 && !(cur && cur.A.side)) want = abs(want) * (s.yaw < 0 ? -1 : 1);
    const ease = (k, to, w) => {
      const d = s[k] - to,
        r = s[k + 'V'] + w * d,
        e = exp(-w * dt);
      s[k] = to + (d + r * dt) * e;
      s[k + 'V'] = (s[k + 'V'] - w * r * dt) * e;
    };
    ease('yaw', want, kind === 'wIdle' && !cur ? 12 : 17);
    let hw =
      want === 180 || want === -180
        ? want * 0.97
        : kind === 'wIdle'
          ? want * 0.8 + (env.gaze != null && !cur ? env.gaze * 62 - want * 0.8 : cur ? 0 : s.look)
          : want * 0.8;
    if (ac && ac.A.gaze && env.gaze == null) hw = want * 0.8 + ac.A.gaze(cl(ac.t, 0, 1)) * dir;
    if (abs(want) > 180) hw = sign(want) * (360 - (360 - abs(want)) * 0.8); // over his back: the head turns to the same side as the body
    if (kind === 'wClimb') hw = sign(want) * 172;
    ease('head', cl(hw, s.yaw - 75, s.yaw + 75), kind === 'wIdle' && !cur ? 12 : 27);
    /* one pose at a time. When the move changes, the gap to the old pose, and the speed of each joint, is carried over and
       eased away (inertialization), so nothing ever snaps and nothing turns to mush the way averaged poses do */
    const o =
      kind === 'wGait'
        ? gait(max(v, 26))
        : kind === 'wAir'
          ? air(p.vy)
          : kind === 'wStop'
            ? brake(v, s.turning, p.dir)
            : kind === 'wClimb'
              ? climb((env.ladder || p.y) - p.y, env.rail)
              : kind === 'wHelm'
                ? p.st === 'wheel'
                  ? helm(sin(s.t * 0.7) * 0.7, wear ? 0 : 14)
                  : helm(ship.thr)
                : idle(s.t);
    if (W && kind !== 'wIdle' && kind !== 'wClimb' && kind !== 'wHelm') W.carry(o, (o.hu - HIP) * 1.6);
    /* what he took from his bag rides before his chest in both hands; for work, a ladder, or the helm it is put away */
    s.carry = !wear && env.item && !cur && kind !== 'wClimb' && kind !== 'wHelm' ? env.item : null;
    if (s.carry) for (const i of [0, 1]) fore(o, i, 11.5, i ? 4.2 : -4.2, 52.5 + (o.hu - HIP) * 1.3, 1, 0.3, 0.75);
    if (cur && cur.aim) s.aim = cur.aim();
    if (ac) ac.A.f(o, cl(ac.t, 0, 1));
    const tag = kind + (ac ? ac.A.d : '') + (s.carry ? 'c' : ''),
      om = kind === 'wAir' ? 24 : kind === 'wStop' ? 26 : kind === 'wIdle' ? 17 : 20,
      dec = exp(-om * dt);
    if (tag !== s.tag && base) {
      s.tag = tag;
      for (const k of K) {
        off[k] = base[k] - o[k];
        offV[k] = cl(baseV[k], -260, 260);
      }
    }
    s.tag = tag;
    const out = {};
    for (const k of K) {
      const q = off[k],
        r = offV[k] + om * q;
      out[k] = o[k] + q;
      off[k] = (q + r * dt) * dec;
      offV[k] = (offV[k] - om * r * dt) * dec;
    }
    if (base && dt) for (const k of K) baseV[k] = mix(baseV[k], (out[k] - base[k]) / dt, 0.6);
    base = { ...out };
    Object.assign(o, out);
    const acc = cl((p.vx - s.lastVx) / max(dt, 0.001), -1400, 1400);
    s.lastVx = p.vx;
    const face = sign(s.yaw) || 1,
      deck = p.on === 'ship' ? cl((env.shipA || 0) / 95, -1, 1) : 0;
    lean.to((g0 && p.st === 'walk' ? (kind === 'wStop' ? 0 : (acc / 1400) * 0.2) * face : 0) - deck * 0.1 * face, dt);
    squash.to(0, dt);
    s.up += ((g0 || calm || p.st === 'climb' ? 0 : cl(p.vy / 380, -0.5, 1)) - s.up) * (1 - exp(-dt * 14));
    headLag.to(cl(-acc / 1400, -1, 1) * 0.1 * face + cl(p.vy / 500, -1, 1) * 0.05, dt);
    hat.to(cl(p.vy / 430, -1, 1) * 2.6 * (g0 ? 0 : 1), dt);
    o.twist += cl(s.yawV * 0.035, -20, 20);
    if (s.go > 0) {
      const t = 1 - s.go,
        q = s.goK * (calm ? 0.4 : 1),
        coil = bell(t / 0.42) * (t < 0.42 ? 1 : 0),
        push = bell((t - 0.25) / 0.75) * (t > 0.25 ? 1 : 0);
      o.hu -= (3.6 * coil + 0.6 * push) * q;
      o.hf -= 2.2 * coil * q;
      o.lean += (0.1 * coil + 0.13 * push) * q;
      o.nod += (0.05 * coil - 0.04 * push) * q;
      o.bend += (0.16 * coil - 0.05 * push) * q;
      o.neck += (0.06 * coil + 0.14 * push) * q;
      for (const i of [0, 1])
        if (o.grip < 0.5) {
          const d = i === s.lead ? 1 : -1;
          o[`h${i}f`] += (-4 * coil + d * 5 * push) * q;
          o[`h${i}u`] += (1 * coil + 4 * push) * q;
        }
    }
    o.lean += lean.x * (calm ? 0.4 : 1);
    const sq = cl(squash.x, -13, 3) * (g0 ? 1 : 1 - s.wAir);
    o.hu += sq;
    o.lean += -sq * 0.026;
    o.bend += -sq * 0.016;
    o.nod += -sq * 0.01;
    o.hf += sq * 0.34;
    for (const i of [0, 1]) {
      if (o.grip > 0.5) continue;
      o[`h${i}u`] += sq * 0.8;
      o[`h${i}f`] -= sq * 0.45;
      o[`h${i}l`] -= (i ? 1 : -1) * sq * 0.3;
    }
    o.nod += headLag.x;
    pose = o;
    s.last = kind;
    s.calm = calm;
    s.prop = cur ? cur.A.prop : s.carry ? 'carry' : null;
    if (cur?.name !== 'sweep') s.sweep = 0;
    if (cur?.name !== 'hammer') s.strike = s.hammering = 0;
    s.pt = cur ? cur.t : 0;
    s.wind = calm ? 0 : cl((p.on === 'ship' ? ship.v : 0) / 330 + p.vx / 400, -1, 1);
  }

  /* ---------- drawing ---------- */
  let art = null,
    dark = null,
    plain = null;
  const setArt = im => {
    art = im;
    shirts.clear();
    dark = shaded(im);
    const q = P.legL,
      w = Math.round(q[2] * 0.46);
    plain = [im, dark].map(m => {
      const k = document.createElement('canvas'),
        g = k.getContext('2d');
      k.width = q[2];
      k.height = q[3];
      g.drawImage(m, q[0], q[1], q[2], q[3], 0, 0, q[2], q[3]);
      g.drawImage(m, q[0] + w, q[1], 2, q[3] * 0.9, 0, 0, w + 1, q[3] * 0.9);
      return k;
    });
  };
  const mixed = (a, b, t) =>
    '#' +
    [1, 3, 5]
      .map(i =>
        Math.round(mix(parseInt(a.slice(i, i + 2), 16), parseInt(b.slice(i, i + 2), 16), t))
          .toString(16)
          .padStart(2, '0'),
      )
      .join('');
  const wardrobe = (look, wear) =>
    WARDROBE({
      ...look,
      wear,
      LINE,
      LW,
      cl,
      mix,
      sm,
      bell,
      dim,
      mixed,
      state: () => s,
      spr: (c, n) => spr(c, n),
      tin: c => tin(c),
    });
  const W = wear && wardrobe(BORN, wear);
  /* hair and hat alone: the same helper on other people. The hero has none of his own while he wears the straw hat of the painting */
  let crowned = W,
    shin = calf; // how thick the legs are below the knee
  /* the hero dresses: colours by name, as in PAINTED, a sheet of parts dyed to match (js/looks.js), and, without the straw hat, { hair, cut, hat } */
  function dress(look, im, top) {
    ({ SKIN, SKIN2, NECK, HAIR, HAIR2, HAIR3, SHIRT, SHIRT2, SLEEVE, SLEEVE2, COLLAR, COLLAR2, STRAP, JEAN, JEAN2, HAT, HAT2, BANDC, SHOE, SHOE2 } = { ...PAINTED, ...look }); // prettier-ignore
    shin = top?.calf || calf;
    crowned = top ? wardrobe({ ...PAINTED, ...look }, top) : null;
    if (art !== im) SHADED.delete(art);
    setArt(im);
  }
  const braces = []; // the upper ends of the crossed straps, kept to be drawn again over the sleeves
  const BAND = [0.25, 0.25, 0.24, 0.22, 0.2, 0.18, 0.18, 0.2, 0.27, 0.37, 0.3];
  const P = ART.part,
    Q = ART.pos,
    spr = (c, n, far) => {
      const q = P[n];
      c.drawImage(far ? dark : art, q[0], q[1], q[2], q[3], q[4], q[5], q[6], q[7]);
    };
  const poly = (c, V) => {
    c.beginPath();
    V.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])));
    c.closePath();
  };
  /* the portrait only shows a front, so side-on the torso and head keep about a three-quarter view, where the painted parts still read right */
  const view = (y, m) => {
    const a = abs(y) % 360 > 180 ? 360 - (abs(y) % 360) : abs(y) % 360,
      g = abs(y) % 360 > 180 ? -sign(y) : sign(y);
    return g * (a <= 72 ? a * m : 72 * m + ((a - 72) * (180 - 72 * m)) / 108);
  };
  /* wrap a flat painted part round an upright cylinder and turn it */
  function wrap(c, n, xc, R, R2, yaw, shift, drop) {
    const q = P[n],
      N = 26,
      X = x => {
        const t = Math.asin(cl((x - xc) / R, -1, 1)) + yaw;
        return abs(t) >= PI / 2 ? (t > 0 ? 9e3 : -9e3) : R2 * sin(t) + shift;
      };
    for (let i = 0; i < N; i++) {
      const a = q[4] + (q[6] * i) / N,
        b = q[4] + (q[6] * (i + 1)) / N;
      let x0 = X(a),
        x1 = X(b);
      if (x0 > 8e3 || x1 < -8e3) continue;
      x0 = max(x0, -R2 + shift);
      x1 = min(x1, R2 + shift);
      if (x1 - x0 < 0.02) continue;
      const dy = drop ? drop(x0, x1, (a + b) / 2) : 0;
      c.drawImage(art, q[0] + (q[2] * i) / N, q[1], q[2] / N, q[3], x0 - 0.06, q[5] + dy, x1 - x0 + 0.12, q[7]);
    }
  }
  const ik = (a, b, l1, l2, pole) => {
    // joint between a and b, bent toward the pole; b is pulled in when out of reach
    let d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]],
      n = hypot(...d) || 0.001;
    const m = (l1 + l2) * 0.998;
    if (n > m) {
      d = d.map(q => (q * m) / n);
      b = [a[0] + d[0], a[1] + d[1], a[2] + d[2]];
      n = m;
    }
    const e = d.map(q => q / n),
      k = (l1 * l1 - l2 * l2 + n * n) / (2 * n),
      h = sqrt(max(0, l1 * l1 - k * k)),
      dot = pole[0] * e[0] + pole[1] * e[1] + pole[2] * e[2],
      q = [pole[0] - e[0] * dot, pole[1] - e[1] * dot, pole[2] - e[2] * dot],
      z = hypot(...q) || 1;
    return [[a[0] + e[0] * k + (q[0] / z) * h, a[1] + e[1] * k + (q[1] / z) * h, a[2] + e[2] * k + (q[2] / z) * h], b];
  };
  function draw(c) {
    if (!art) return;
    const o = pose,
      spin = s.spin > 0 ? sm(1 - s.spin) * 360 * (s.yaw < 0 ? -1 : 1) : 0,
      yd = s.yaw + spin,
      S = sin(yd * D),
      C = cos(yd * D),
      yt = view(yd, 0.5) * D,
      Cv = cos(view(yd, 0.9) * D),
      side = S * S,
      yh = view(s.head + spin, 0.6) * D,
      Sh = sin(yh),
      Ch = cos(yh);
    const pr = (f, l, u) => {
        const d = f * C - l * S;
        return [f * S + l * Cv, -(wear ? grown(u) : u) + d * 0.08, d];
      },
      P3 = q => pr(q[0], q[1], q[2]);
    const tilt = o.roll,
      sp = spine(o),
      { sf, su } = sp,
      tw = o.twist * D,
      pt = hipTurn(o);
    const skew = -0.85 * max(0, C) ** 3,
      shoulder = i => {
        const v = shoulderAt(o, sp, i, side);
        v[1] += skew;
        return v;
      },
      hipJ = i => {
        const l = (i ? 1 : -1) * mix(5, 2.6, side) * mix(1, girth, 0.7);
        const g = (i ? 1 : -1) * 5;
        return [o.hf + 0.7 * side - g * sin(pt) * 0.8, l + o.hl, o.hu - 0.8 + g * tilt * 0.8];
      };
    const A = [0, 1].map(i => {
      const a = shoulder(i),
        sd = i ? 1 : -1,
        [e, h] = ik(a, [o[`h${i}f`], o[`h${i}l`] + skew, o[`h${i}u`]], UP, LOW, [
          mix(-1, -0.15, s.wClimb),
          sd * mix(mix(0.45, 2.4 - 2 * o['d' + i], s.wIdle), 0.3, s.wClimb),
          mix(-0.35 - 2 * o['d' + i], -1.5, s.wClimb),
        ]);
      const b = o['b' + i],
        q = {
          i,
          a: P3(a),
          e: P3(e),
          h: P3(h),
          w: -o['w' + i] * S,
          curl: o['g' + i],
          fw: o[`h${i}f`] - a[0],
          b,
          clasp: o['c' + i],
        };
      if (b > 0.01) {
        /* a true elbow: the same arm, folded inside the sleeve. The cuff then rides on the forearm */
        const x = o['e' + i],
          [j, w] = ik(a, [o[`h${i}f`], o[`h${i}l`] + skew, o[`h${i}u`]], ELBOW, FORE, [
            mix(-0.5, -0.2, x),
            sd * mix(0.2, 2.6, x),
            mix(-1, -0.35, x),
          ]),
          t = (UP - ELBOW) / FORE + 0.06,
          m = e.map((v, n) => mix(a[n], v, ELBOW / UP));
        q.mid = m.map((v, n) => mix(v, j[n], b));
        q.j = P3(q.mid);
        q.e = P3(e.map((v, n) => mix(v, mix(j[n], w[n], t), b)));
      }
      q.raw = [a, e, h];
      if (b > 0.01) q.raw[1] = q.mid;
      return q;
    });
    s.hands = A.map(q => [q.h[0] * size, -q.h[1] * size]); // across and up from his feet: tests ask whether a hand meets the thing
    s.elbows = A.map(q => (q.j || q.e).slice(0, 2).map((v, n) => (n ? -v : v) * size));
    const G = [0, 1]
      .map(i => {
        const a = hipJ(i),
          sd = i ? 1 : -1,
          [k, f] = ik(a, [o[`a${i}f`], o[`a${i}l`], o[`a${i}u`]], THIGH, SHIN, [1, sd * mix(0.08, 0.27, s.wClimb), 0]);
        return { i, a: P3(a), k: P3(k), F: P3(f), p: o[`a${i}p`], raw: [a, k, f] };
      })
      .sort((a, b) => a.a[2] * 2 + a.F[2] - (b.a[2] * 2 + b.F[2]));
    /* where the joints are, for the bench (tests/bench.js): arms and legs, left then right, in the body's own measure (forward, across, up),
       and where the ball of each foot is seen */
    const toe = q => {
      const [f, l, u] = q.raw[2],
        c = cos(q.p),
        n = sin(q.p);
      return { x: P3([f + 7 * c - 4 * n, l, u])[0] * size, u: u - 7 * n - 4 * c };
    };
    const legsIn = [0, 1].map(i => G.find(q => q.i === i));
    s.rig = { arms: A.map(q => q.raw), legs: legsIn.map(q => q.raw), toes: legsIn.map(toe) };
    const pel = P3([o.hf, o.hl, o.hu]),
      nk = P3([sf, tilt * CHEST + o.hl, su + 3]),
      na = sp.b * 0.75 + o.neck,
      hd = P3([
        sf + 6 * sin(na) + 3 * sin(o.nod),
        (tilt * CHEST + o.hl) * 0.45,
        su + 9.3 - 0.7 * side + 6 * cos(na) + o.hy,
      ]),
      md = P3([sp.mf, tilt * LOIN + o.hl, sp.mu]),
      tn = [o.nod * Sh * 1.1 + sp.b * Sh * 0.36 + o.roll * Ch * 0.8, o.nod * Ch * 4];
    const rear = C < -0.5,
      behind = A.filter(q => !rear && q.a[2] * 2 + q.e[2] + q.h[2] < -2.5 && !(abs(S) < 0.5 && C > 0)).sort(
        (a, b) => a.h[2] - b.h[2],
      ),
      front = A.filter(q => !behind.includes(q)).sort((a, b) => a.h[2] - b.h[2]);
    c.save();
    c.scale(size, size);
    c.imageSmoothingEnabled = true;
    c.imageSmoothingQuality = 'high';
    c.lineJoin = c.lineCap = 'round';
    const away = C < -0.2,
      back = () => {
        for (const q of behind) (shoulderCap(c, q, S, C), arm(c, q, abs(S) > 0.5, S, C));
        if (away && s.prop)
          prop(
            c,
            A.map(q => q.h),
            S,
          );
      };
    if (away) back();
    /* what he reaches for lies beyond him: forearm and hand first, then the body over them */
    const ahead = q => s.wClimb > 0.5 || q.fw > 4;
    if (rear) {
      for (const q of front) if (ahead(q)) foreBehind(c, q, s.wClimb > 0.5, 0.84);
      for (const q of front) sleeveBehind(c, q, true);
    }
    const above = Ch < -0.03; // his head is turned away: the hat is seen from behind. Fading would show two hats
    if (!above) {
      c.save();
      hatPose(c, hd, tn);
      hatSway(c);
      if (crowned) crowned.hatBack(c);
      else spr(c, 'hatBack');
      c.restore();
    }
    if (!away) back();
    if (!rear) for (const q of front) shoulderCap(c, q, S, C);
    legs(c, G, S, C, o.lean);
    const hang = A.map(q => cl((q.e[1] - q.a[1]) / 9, 0, 1));
    if (C < -0.15) hang.reverse();
    trunk(
      c,
      pel,
      md,
      nk,
      hd,
      yt + tw * 0.8,
      S,
      hang,
      (o.lean * 0.5 + o.bend * 0.15) * S - tilt * (Ch * 0.8 + abs(S) * 0.5),
      yt + pt * 0.9,
      o.bend + o.lean * 0.5,
    );
    if (crowned) crowned.below(c, { pel, nk, hd, G, A, S, C, yaw: yt + pt * 0.9 });
    const low = front.filter(q => rear || (!(s.prop && q.b > 0.05) && q.h[1] < nk[1] - 6 && q.h[2] < 3));
    if (rear) {
      for (const q of front) sleeveBehind(c, q);
      // the braces run over the shoulder, on top of where the sleeve begins
      for (const [m, f] of braces) {
        c.save();
        c.setTransform(m);
        f();
        c.restore();
      }
      for (const q of front) if (!ahead(q)) foreBehind(c, q);
    } else for (const q of low) arm(c, q, false, S, C);
    if (W) W.around(c, { nk, hd, A, S, C, yaw: yt });
    head(c, hd, yh, tn, o, above);
    const late = front.filter(q => !low.includes(q)),
      holds = s.prop && !away;
    if (holds) prop(c, A.map(q => q.h), S); // prettier-ignore
    for (const q of late) arm(c, q, false, S, C);
    c.restore();
  }
  /* trousers: each painted leg is a strip of cloth bent along thigh and shin; a gusset joins the two down to the crotch, so they read as one garment */
  function legs(c, G, S, C, bend) {
    const T = G.map(q => legShape(q, S)),
      [m0, m1] = T.map(t => t.at(0.27)),
      a = G[0].a,
      b = G[1].a,
      gusset = () => {
        c.beginPath();
        c.moveTo(...a);
        c.lineTo(...m0);
        c.quadraticCurveTo((m0[0] + m1[0]) / 2, (m0[1] + m1[1]) / 2 - max(0, abs(m0[0] - m1[0]) - 10) * 0.5, ...m1);
        c.lineTo(...b);
        c.closePath();
      };
    gusset();
    c.strokeStyle = LINE;
    c.lineWidth = LW;
    c.stroke();
    const seat = r => {
      c.beginPath();
      c.arc((a[0] + b[0]) / 2 - S * 1.5, (a[1] + b[1]) / 2 + 1.5, r * sm((bend - 0.3) / 0.3), 0, 7);
    };
    if (bend > 0.4) {
      seat(7.6);
      c.stroke();
    }
    leg(c, G[0], T[0], S, C, abs(S) > 0.4);
    leg(c, G[1], T[1], S, C, false);
    let tone = JEAN;
    if (abs(S) > 0.4 && abs(m0[0] - m1[0]) > 3) {
      tone = c.createLinearGradient(m1[0], 0, m0[0], 0);
      tone.addColorStop(0.35, JEAN);
      tone.addColorStop(1, dim(JEAN, 0.1));
    }
    gusset();
    c.fillStyle = tone;
    c.fill();
    c.lineWidth = 0.8;
    c.strokeStyle = tone;
    c.stroke(); /* the patch melts into both legs below it, as far down as they still touch */
    let r = 0.28;
    while (r < 0.4 && hypot(T[0].at(r)[0] - T[1].at(r)[0], T[0].at(r)[1] - T[1].at(r)[1]) < 10.5) r += 0.01;
    if (r > 0.29) {
      const [u0, u1] = T.map(t => t.at(r)),
        z0 = mid2(m0, m1, 0.5),
        z1 = mid2(u0, u1, 0.5),
        fade = c.createLinearGradient(...z0, ...z1),
        v = dim(JEAN, abs(S) > 0.4 ? 0.05 : 0);
      fade.addColorStop(0, v);
      fade.addColorStop(1, v + '00');
      c.fillStyle = fade;
      poly(c, [m0, u0, u1, m1]);
      c.fill();
      c.fillStyle = tone;
    }
    /* from behind: the seam down the seat, and the legs part in a point instead of a square */
    if (C < -0.75 && r > 0.3 && s.wClimb < 0.5) {
      const k = sm((-C - 0.75) / 0.1),
        w = mid2(a, b, 0.5),
        z = mid2(T[0].at(r), T[1].at(r), 0.5);
      c.globalAlpha = k;
      c.fillStyle = JEAN2;
      c.beginPath();
      c.moveTo(z[0], z[1] - 5);
      c.quadraticCurveTo(z[0] - 0.5, z[1] - 1.5, z[0] - 1.5, z[1] + 1.5);
      c.lineTo(z[0] + 1.5, z[1] + 1.5);
      c.quadraticCurveTo(z[0] + 0.5, z[1] - 1.5, z[0], z[1] - 5);
      c.fill();
      c.strokeStyle = LINE;
      c.lineWidth = 0.35;
      c.beginPath();
      c.moveTo(w[0], w[1] + 1);
      c.quadraticCurveTo(w[0] - 0.4, (w[1] + z[1]) / 2, z[0], z[1] - 4);
      c.stroke();
      c.globalAlpha = 1;
      c.fillStyle = tone;
    }
    /* and no line runs up between them past the crotch */
    if (abs(S) > 0.4) {
      const s0 = S > 0 ? T[1].R : T[1].L,
        F = T[0],
        ins = n => (s0[n][0] - F.L[n][0]) * (s0[n][0] - F.R[n][0]) < 0,
        q = s0.slice(0, 8);
      if ([1, 2, 3, 4, 5, 6].every(ins)) {
        const z = c.createLinearGradient(...s0[4], ...s0[7]),
          v = dim(JEAN, 0.06);
        z.addColorStop(0, v);
        z.addColorStop(1, v + '00');
        c.beginPath();
        q.forEach((v, n) => (n ? c.lineTo(...v) : c.moveTo(...v)));
        c.strokeStyle = z;
        c.lineWidth = LW + 0.7;
        c.stroke();
      }
    }
    if (bend > 0.4) {
      seat(7.6);
      c.fill();
    }
  }
  /* half width of a trouser leg from hip to hem, seen from the side; the front widths are measured from the portrait */
  const along = (A, t) => {
    const x = cl(t, 0, 1) * (A.length - 1),
      i = min(A.length - 2, floor(x));
    return mix(A[i], A[i + 1], x - i);
  };
  const LEGSIDE = [5.75, 6.15, 5.95, 5.55, 5.3, 5.1, 4.95, 4.8, 4.75, 4.85];
  /* cloth round a two-bone limb: straight along each bone, one tight curve at the joint, and square to the body at the top so no corner sticks out */
  function limb(a, j, b, N, joint, width, top) {
    const L = [],
      R = [],
      l1 = hypot(j[0] - a[0], j[1] - a[1]) || 0.01,
      l2 = hypot(b[0] - j[0], b[1] - j[1]) || 0.01,
      T = l1 / (l1 + l2),
      g = min(T, 1 - T) * joint;
    const at = t => {
      if (t < T - g) return [mix(a[0], j[0], t / T), mix(a[1], j[1], t / T)];
      if (t > T + g) {
        const k = (t - T) / (1 - T);
        return [mix(j[0], b[0], k), mix(j[1], b[1], k)];
      }
      const k = (t - T + g) / (2 * g),
        u = 1 - k,
        p = (T - g) / T,
        q = g / (1 - T);
      return [0, 1].map(i => u * u * mix(a[i], j[i], p) + 2 * u * k * j[i] + k * k * mix(j[i], b[i], q));
    };
    let dx, dy;
    for (let n = 0; n <= N; n++) {
      const t = n / N,
        z = at(t),
        u = at(max(0, t - 0.05)),
        v = at(min(1, t + 0.05));
      dx = v[0] - u[0];
      dy = v[1] - u[1];
      let m = hypot(dx, dy) || 1;
      dx /= m;
      dy /= m;
      if (top) {
        const k = sm(1 - t / 0.3) * top;
        dx = mix(dx, 0, k);
        dy = mix(dy, 1, k);
        m = hypot(dx, dy) || 1;
        dx /= m;
        dy /= m;
      }
      const w = width(t),
        r = w.length ? w[0] : w,
        r2 = w.length ? w[1] : w;
      L.push([z[0] - dy * r, z[1] + dx * r]);
      R.push([z[0] + dy * r2, z[1] - dx * r2]);
    }
    return { at, L, R, N, end: [dx, dy] };
  }
  function strip(c, img, tex, { L, R, N }) {
    for (let n = 0; n < N; n++) {
      const l0 = L[n],
        r0 = R[n],
        l1 = L[n + 1],
        r1 = R[n + 1],
        h = tex[3] / N,
        ux = (r0[0] - l0[0] + (r1[0] - l1[0])) / 2,
        uy = (r0[1] - l0[1] + (r1[1] - l1[1])) / 2,
        vx = (l1[0] + r1[0] - l0[0] - r0[0]) / 2,
        vy = (l1[1] + r1[1] - l0[1] - r0[1]) / 2;
      c.save();
      c.transform(
        ux,
        uy,
        vx,
        vy,
        (l0[0] + r0[0] + l1[0] + r1[0]) / 4 - ux / 2 - vx / 2,
        (l0[1] + r0[1] + l1[1] + r1[1]) / 4 - uy / 2 - vy / 2,
      );
      const u0 = max(0, n - 0.14),
        u1 = min(N, n + 1.14);
      c.drawImage(
        img,
        tex[0],
        tex[1] + h * u0,
        tex[2],
        h * (u1 - u0),
        -0.03,
        u0 - n - (n ? 0 : 0.14),
        1.06,
        u1 - u0 + (n && n < N - 1 ? 0 : 0.14),
      );
      c.restore();
    }
  }
  function legShape(q, S) {
    const W = Q[q.i ? 'legR' : 'legL'],
      j = q.k,
      b = [mix(q.F[0], j[0], 0.02), mix(q.F[1], j[1], 0.02)],
      k = S * S;
    /* how far the knee is folded, and to which side; a folded knee gets a rounder bend, fuller cloth over the kneecap and slack behind it */
    const u = [j[0] - q.a[0], j[1] - q.a[1]],
      v = [b[0] - j[0], b[1] - j[1]],
      X = u[0] * v[1] - u[1] * v[0],
      kb = abs(atan2(X, u[0] * v[0] + u[1] * v[1])),
      f = sm((kb - 0.25) / 1.1),
      T = hypot(...u) / (hypot(...u) + hypot(...v) || 1),
      near = t => bell(cl(0.5 + (t - T) / 0.5, 0, 1)),
      M = 24;
    const g = limb(
      q.a,
      j,
      b,
      M,
      mix(0.36, 0.6, f),
      t => {
        const w =
            mix(along(W, t) * 0.475, along(LEGSIDE, t), k) *
            mix(mix(1, girth, 0.7), shin, sm(t * 1.6)) *
            (t < 0.85 ? 1 : 1 + (t - 0.85) * 0.3),
          o = w + 1.5 * f * near(t),
          i = w * (1 - 0.16 * f * near(t));
        return X > 0 ? [i, o] : [o, i];
      },
      k,
    );
    const I = X > 0 ? g.L : g.R,
      m = cl(Math.round(T * M) || 0, 4, M - 4),
      r = Math.round(6 * f);
    for (let z = 0; z < 6 && r; z++)
      for (let n = max(1, m - r); n <= min(M - 1, m + r); n++)
        I[n] = [(I[n - 1][0] + I[n][0] * 2 + I[n + 1][0]) / 4, (I[n - 1][1] + I[n][1] * 2 + I[n + 1][1]) / 4];
    g.f = f;
    g.m = m;
    g.in = X > 0 ? 1 : -1;
    const { L, R, N, end } = g;
    g.hem = [(L[N][0] + R[N][0]) / 2 + end[0] * 1.3, (L[N][1] + R[N][1]) / 2 + end[1] * 1.3];
    return g;
  }
  function leg(c, q, { L, R, N, hem, f, m, in: inn }, S, C, far) {
    const [x, y] = q.F,
      a = q.a,
      out = q.i ? 1 : -1,
      clean = abs(S) >= 0.72 || C < -0.5,
      tex = P[q.i && !clean ? 'legR' : 'legL'];
    if (C < -0.5) heel(c, x, y, q.p, S, C, out, far);
    else {
      let d = S * 1.7 + out * C;
      d = (d < 0 ? -1 : 1) * cl(abs(d), 0.8, 1.08); // the shoe swings round with the body
      c.save();
      c.translate(x, y);
      c.rotate(-q.p * (S < 0 ? -1 : 1) * min(1, abs(S) * 1.4));
      c.scale(-d, 1.06 + (abs(S) < 0.4 ? abs(q.p) * 0.25 : 0));
      spr(c, 'shoe', far);
      c.restore();
    }
    const shape = () => {
      c.beginPath();
      c.moveTo(mix(L[0][0], a[0], 0.15), a[1] - 3);
      for (let n = 0; n < N; n++) c.quadraticCurveTo(...L[n], (L[n][0] + L[n + 1][0]) / 2, (L[n][1] + L[n + 1][1]) / 2);
      c.lineTo(...L[N]);
      c.quadraticCurveTo(...hem, ...R[N]);
      for (let n = N; n > 0; n--) c.quadraticCurveTo(...R[n], (R[n][0] + R[n - 1][0]) / 2, (R[n][1] + R[n - 1][1]) / 2);
      c.lineTo(...R[0]);
      c.lineTo(mix(R[0][0], a[0], 0.15), a[1] - 3);
      c.closePath();
    };
    shape();
    c.strokeStyle = LINE;
    c.lineWidth = LW;
    c.stroke();
    c.fillStyle = far ? dim(JEAN) : JEAN;
    c.fill();
    c.save();
    shape();
    c.clip();
    if (!q.i && !clean) {
      c.beginPath();
      L.forEach((v, n) => (n ? c.lineTo(...v) : c.moveTo(...v)));
      c.lineWidth = 3;
      c.strokeStyle = JEAN2;
      c.stroke();
    }
    if (!clean) strip(c, far ? dark : art, tex, { L, R, N });
    else {
      strip(c, plain[far ? 1 : 0], [0, 0, tex[2], tex[3]], { L, R, N });
      c.beginPath();
      c.moveTo(L[0][0] - 3, L[0][1] - 4);
      const e = L.map((v, n) => {
        const t = along(BAND, n / N);
        return [mix(v[0], R[n][0], t), mix(v[1], R[n][1], t)];
      });
      c.lineTo(e[0][0], e[0][1] - 4);
      for (let n = 0; n < N; n++) c.quadraticCurveTo(...e[n], ...mid2(e[n], e[n + 1], 0.5));
      c.lineTo(...e[N]);
      c.lineTo(...hem);
      c.lineTo(...L[N]);
      for (let n = N; n--; ) c.lineTo(L[n][0] - (L[n + 1][1] - L[n][1]), L[n][1] + (L[n + 1][0] - L[n][0]));
      c.closePath();
      const h = far ? dim(JEAN2) : JEAN2,
        z = c.createLinearGradient(0, L[0][1] + 0.5, 0, L[0][1] + 6);
      z.addColorStop(0, h + '00');
      z.addColorStop(1, h);
      c.fillStyle = z;
      c.fill();
    }
    /* folds gather in the hollow of the knee and fan out across the cloth */
    if (f > 0.15) {
      const I = inn > 0 ? L : R,
        O = inn > 0 ? R : L,
        k = sm((f - 0.15) / 0.6),
        at = (n, t) => [mix(I[n][0], O[n][0], t), mix(I[n][1], O[n][1], t)];
      c.beginPath();
      c.moveTo(...I[m - 4]);
      c.quadraticCurveTo(...at(m, 0.5 * k), ...I[min(N, m + 4)]);
      c.closePath();
      c.fillStyle = JEAN2;
      c.globalAlpha = 0.45 * k;
      c.fill();
      c.strokeStyle = LINE;
      c.lineCap = 'round';
      for (const [n0, n1, t, w] of C < -0.5
        ? [[1, 3, 0.5, 0.42]]
        : [
            [-1, -3, 0.5, 0.42],
            [0, 0, 0.42, 0.5],
            [1, 3, 0.56, 0.42],
          ]) {
        const A = I[m + n0],
          B = at(cl(m + n1, 0, N), t),
          Z = at(cl(m + n0 + (n1 - n0) / 3, 0, N) | 0, t * 0.55);
        c.globalAlpha = 0.85 * k;
        c.lineWidth = w;
        c.beginPath();
        c.moveTo(...A);
        c.quadraticCurveTo(...Z, ...B);
        c.stroke();
      }
      c.globalAlpha = 1;
    }
    c.restore();
  }
  /* arm: painted sleeve cloth on a bone, with the outline measured from the portrait; the painted cuff and hand ride the forearm
     as one rigid piece, so wrist and opening always fit. Nothing is ever squashed to reach */
  const ARMSIDE = [3.2, 3.7, 3.9, 3.85, 3.8, 3.75, 3.7, 3.6, 3.4],
    armKey = (i, C) => ((i ? 1 : -1) * (C < -0.15 ? -1 : 1) > 0 ? 'R' : 'L');
  function armShape(q, S, C) {
    const { a, e, i } = q,
      h = C < -0.5 ? [mix(q.h[0], e[0], 0.5 * s.wClimb), q.h[1] - 5 * s.wClimb] : q.h, // on a ladder the hands point up the rails
      x = h[0] - e[0] + (q.b || 0) * (i ? -2 : 2) * C, // a forearm that points at us still turns inward, so the hand never flips over
      m = hypot(x, h[1] - e[1]) || 1,
      d = [x / m, (h[1] - e[1]) / m],
      j = q.j || e,
      // a hanging sleeve is narrow at the top, where it grows out of the shirt. With the elbow out to the side its whole round shows
      open = q.b ? q.b * sm((0.93 - (j[1] - a[1]) / (hypot(j[0] - a[0], j[1] - a[1]) || 1)) / 0.3) : 0,
      turned = C < -0.5 ? 1 : sm(abs(S) * 1.25 - 0.15),
      k = max(turned, open),
      root = max(turned, open * 0.5), // it still starts beside the braces, not on them
      n = armKey(i, C),
      lo = Q['armLo' + n],
      hi = Q['armHi' + n];
    const tuck = n === 'L' ? 1.5 : 0,
      g = limb(a, q.j || e, [e[0] + d[0] * 1.6, e[1] + d[1] * 1.6], 21, 0.8, t =>
        [
          mix(-along(lo, t * 1.1) - tuck * sm(1 - t / 0.2), along(ARMSIDE, t), mix(root, k, sm(t / 0.4))),
          mix(along(hi, t * 1.1), along(ARMSIDE, t), mix(root, k, sm(t / 0.4))),
        ].map(v => thick * (C < -0.5 ? v * (1 - 0.3 * sm((t - 0.72) / 0.28)) : v)),
      );
    g.r0 = mix(1.2, ARMSIDE[0], root) * thick;
    g.k = k;
    g.open = open;
    g.n = n;
    g.up = abs(S) < 0.6 && d[1] < -0.1;
    g.f = m > 1.5 ? atan2(d[1], d[0]) : atan2(e[1] - a[1], e[0] - a[0]);
    return g;
  }
  /* the round of the shoulder is outlined under the shirt, so its line only shows where it stands clear of the body */
  const hangs = (q, C, k, e = q.j || q.e) =>
    C > 0.5 && k < 0.4 && e[1] - q.a[1] > 0.72 * hypot(e[0] - q.a[0], e[1] - q.a[1]);
  function shoulderCap(c, q, S, C) {
    const { L, R, r0, k } = armShape(q, S, C);
    if (hangs(q, C, k)) return;
    c.strokeStyle = LINE;
    c.lineWidth = LW * 0.56;
    if (k > 0.4) {
      c.beginPath();
      c.arc(q.a[0], q.a[1], r0, 0, 7);
      c.stroke();
    }
    c.beginPath();
    for (const E of [L, R]) E.forEach((v, n) => (n ? c.lineTo(...v) : c.moveTo(...v)));
    c.stroke();
  }
  /* shoulder line of the shirt, left by trunk() so a hanging sleeve can grow out of it in one curve */
  const mid2 = (a, b, t) => [mix(a[0], b[0], t), mix(a[1], b[1], t)],
    yoke = { L: null, R: null };
  function yokeCurve(g, q, C) {
    const Y = yoke[g.n],
      E = g.n === 'L' ? g.L : g.R;
    if (!Y || !hangs(q, C, g.k)) return null;
    const p1 = Y[19],
      y = Y[18],
      o = g.n === 'L' ? 1 : -1,
      w = hypot(y[0] - p1[0], y[1] - p1[1]) || 1,
      p = [y[0] + ((y[1] - p1[1]) / w) * LW * 0.27 * -o, y[1] - ((p1[0] - y[0]) / w) * LW * 0.27 * o],
      z = E[8],
      z1 = E[10],
      D = hypot(z[0] - p[0], z[1] - p[1]) * (o > 0 ? 0.4 : 0.28),
      u = w,
      v = hypot(z1[0] - z[0], z1[1] - z[1]) || 1;
    return [
      p,
      [p[0] + ((y[0] - p1[0]) / u) * D, p[1] + ((y[1] - p1[1]) / u) * D],
      [z[0] - ((z1[0] - z[0]) / v) * D, z[1] - ((z1[1] - z[1]) / v) * D],
      z,
    ];
  }
  /* the painted hand presses on a rail and is only right from the front. From the side and from behind the hand is built: a palm, four
     fingers of their own length and a thumb, each a bent rod. Every joint goes from loose (0) to fist (1); below 0 the fingers spread.
     Units run down the forearm from the elbow, thumb toward +x. inner = we look into the palm, so the fingers fold over it */
  const LOOSE = [
    [
      [-1.5, 6],
      [-1.72, 7.7],
      [-1.45, 8.9],
    ],
    [
      [-0.62, 6.4],
      [-0.72, 8.6],
      [-0.4, 10],
    ],
    [
      [0.42, 6.5],
      [0.45, 8.9],
      [0.75, 10.4],
    ],
    [
      [1.42, 6.2],
      [1.6, 8.3],
      [1.8, 9.7],
    ],
  ];
  const FIST = [
    [
      [-1.5, 5.6],
      [-1.68, 6.3],
      [-1.62, 6.6],
    ],
    [
      [-0.6, 5.9],
      [-0.64, 6.8],
      [-0.62, 7.15],
    ],
    [
      [0.42, 6],
      [0.46, 6.95],
      [0.46, 7.35],
    ],
    [
      [1.4, 5.7],
      [1.52, 6.55],
      [1.5, 6.95],
    ],
  ];
  const FOLD = [
    [
      [-1.45, 6.9],
      [-1.4, 6.2],
      [-1.15, 5.3],
    ],
    [
      [-0.55, 7.5],
      [-0.5, 6.6],
      [-0.35, 5.3],
    ],
    [
      [0.42, 7.7],
      [0.45, 6.8],
      [0.45, 5.4],
    ],
    [
      [1.42, 7.3],
      [1.4, 6.6],
      [1.25, 5.5],
    ],
  ];
  const THUMB = [
      [
        [1.3, 4],
        [2.45, 5.4],
        [2.75, 7],
      ],
      [
        [1.4, 4],
        [2.4, 5],
        [2.2, 6.5],
      ],
      [
        [1.7, 4],
        [2.35, 5.3],
        [1.1, 6.1],
      ],
    ],
    PALM = [
      [1.75, 0],
      [1.7, 3.2],
      [2, 4.4],
      [2.15, 5.6],
      [1.9, 6.5],
      [0.5, 6.9],
      [-0.7, 6.8],
      [-1.9, 6.4],
      [-2.2, 5.4],
      [-2, 4.3],
      [-1.7, 3.2],
      [-1.75, 0],
    ];
  function hand(c, curl, far, inner) {
    const t = cl(curl, 0, 1),
      fan = cl(-curl, 0, 1),
      to = inner ? FOLD : FIST,
      skin = far ? dim(SKIN) : SKIN,
      shade = far ? dim(SKIN2) : SKIN2,
      w = mix(1.02, 1.2, t);
    const F = LOOSE.map((f, i) =>
        f.map((v, n) => [mix(v[0], to[i][n][0], t) + (i - 1.35) * n * 0.42 * fan, mix(v[1], to[i][n][1], t)]),
      ),
      H = THUMB[0].map((v, n) => [
        mix(v[0], THUMB[inner ? 2 : 1][n][0], t) + n * 0.6 * fan,
        mix(v[1], THUMB[inner ? 2 : 1][n][1], t) - n * 0.3 * fan,
      ]);
    const rod = (V, wd, col) => {
        c.beginPath();
        c.moveTo(...V[0]);
        c.quadraticCurveTo(...V[1], ...V[2]);
        c.lineWidth = wd;
        c.strokeStyle = col;
        c.stroke();
      },
      B = PALM.map(v => [v[0] * (1 + 0.06 * t), v[1] > 5 ? v[1] - 0.75 * t : v[1]]),
      palm = () => {
        const PALM = B;
        c.beginPath();
        c.moveTo(...PALM[0]);
        for (let i = 1; i < PALM.length - 1; i++) c.quadraticCurveTo(...PALM[i], ...mid2(PALM[i], PALM[i + 1], 0.5));
        c.lineTo(...PALM[PALM.length - 1]);
      },
      thumb = () => {
        rod(H, 1.18 + 0.42, LINE);
        rod(H, 1.18, skin);
      };
    c.lineJoin = c.lineCap = 'round';
    palm();
    c.strokeStyle = LINE;
    c.lineWidth = 0.8;
    c.stroke();
    for (const f of F) rod(f, w + 0.8, LINE);
    rod(H, 1.18 + 0.8, LINE);
    const flesh = () => {
        palm();
        c.fillStyle = skin;
        c.fill();
        c.save();
        palm();
        c.clip();
        c.fillStyle = shade;
        c.fillRect(-4, 0, 8, 3);
        c.globalAlpha = 0.6;
        c.beginPath();
        c.moveTo(-4, 2);
        c.quadraticCurveTo(-1.2, 4.6, -1.7, 7.4);
        c.lineTo(-5, 7.4);
        c.closePath();
        c.fill();
        c.restore();
      },
      fingers = () =>
        F.forEach((f, i) => {
          rod(f, w + 0.42, LINE);
          rod(f, w, skin);
          if (!i) {
            c.globalAlpha = 0.45;
            rod(f, w, shade);
            c.globalAlpha = 1;
          }
        });
    if (inner && t > 0.5) {
      flesh();
      fingers();
    } else {
      fingers();
      flesh();
    }
    thumb();
    c.beginPath();
    c.moveTo(H[0][0] - 0.5, H[0][1] - 0.3);
    c.lineTo(H[0][0] - 0.1, H[0][1] + 0.2);
    c.lineWidth = 1.3;
    c.strokeStyle = skin;
    c.stroke();
  }
  function arm(c, q, far, S, C) {
    const g = armShape(q, S, C),
      { L, R, N, n: k } = g,
      { a, e } = q,
      im = far ? dark : art,
      kh = g.up ? (k === 'R' ? 'L' : 'R') : k,
      turn = g.f - atan2(Q['fore' + kh][1], Q['fore' + kh][0]);
    const ride = n => {
      c.save();
      c.translate(e[0], e[1]);
      c.rotate(turn);
      spr(c, n + kh, far);
      c.restore();
    };
    const body = () => {
      c.beginPath();
      L.forEach((v, n) => (n ? c.lineTo(...v) : c.moveTo(...v)));
      for (let n = N + 1; n--; ) c.lineTo(...R[n]);
      c.closePath();
    };
    const yc = yokeCurve(g, q, C),
      beside = STRAP && g.open > 0.1 && C > 0.4 && !far && (q.j || e)[1] > a[1] + 3;
    if (beside) {
      // the brace lies on the shoulder, and the sleeve begins beside it: nothing of the sleeve is painted there
      const w = q.i ? -1 : 1;
      c.save();
      c.beginPath();
      c.rect(-90, -160, 180, 220);
      c.rect(a[0] + (w > 0 ? 9.6 : -0.6), a[1] - 7, -9, 7 + 7 * g.open); // drawn backwards: a hole, for the canvas and for the card
      c.clip();
    }
    c.fillStyle = far ? dim(SLEEVE) : SLEEVE;
    if (yc) {
      c.beginPath();
      c.moveTo(...yc[0]);
      c.bezierCurveTo(...yc[1], ...yc[2], ...yc[3]);
      c.lineTo(...a);
      c.closePath();
      c.fill();
    }
    if (g.k > 0.4) {
      c.beginPath();
      c.arc(a[0], a[1], g.r0 - 0.1, 0, 7);
      c.fill();
    }
    body();
    c.fill();
    c.save();
    body();
    c.clip();
    strip(c, im, P['arm' + k], g);
    if (k === 'L') {
      c.beginPath();
      c.moveTo(...L[4]);
      for (let n = 5; n <= N; n++) c.lineTo(...L[n]);
      for (let n = N; n > 4; n--) c.lineTo(...mid2(L[n], R[n], 0.15 * sm((n - 4) / 9)));
      c.closePath();
      c.fillStyle = SLEEVE2;
      c.globalAlpha = 0.5;
      c.fill();
    }
    c.restore();
    /* the outer line runs from the shoulder; the crease against the body starts lower and thickens toward the elbow, as a sleeve does */
    if (yc) {
      const [p, u, v, z] = yc,
        inn = (g.n === 'L' ? R : L)[8],
        path = () => {
          c.beginPath();
          c.moveTo(...p);
          c.bezierCurveTo(...u, ...v, ...z);
        };
      path();
      c.lineTo(...mid2(z, inn, 0.5));
      c.lineTo(...mid2(p, a, 0.75));
      c.closePath();
      c.save();
      const G = c.createLinearGradient(...p, ...z);
      G.addColorStop(0, SLEEVE);
      G.addColorStop(0.45, SLEEVE + 'dd');
      G.addColorStop(1, SLEEVE + '00');
      c.fillStyle = G;
      c.fill();
      c.clip();
      if (k === 'L') {
        const H = c.createLinearGradient(...p, ...z);
        H.addColorStop(0, SLEEVE2 + '99');
        H.addColorStop(0.5, SLEEVE2 + '88');
        H.addColorStop(1, SLEEVE2 + '00');
        path();
        c.strokeStyle = H;
        c.lineWidth = 2.4;
        c.lineCap = 'butt';
        c.stroke();
      }
      c.restore();
      path();
      c.strokeStyle = LINE;
      c.lineWidth = LW * 0.44;
      c.stroke();
    }
    const folded = hypot(q.h[0] - a[0], q.h[1] - a[1]) < 8;
    c.strokeStyle = LINE;
    for (const E of [L, R]) {
      const outer = (E === L) === (k === 'L');
      for (let n = 0; n < N - 1; n++) {
        if (folded && n > 12) break;
        if (yc && outer && n < 8) continue;
        c.lineWidth = LW * mix(outer ? 0.44 : min(0.38, 0.14 + n * 0.02), min(0.46, 0.1 + n * 0.04), g.k);
        c.beginPath();
        c.moveTo(...(n ? mid2(E[n - 1], E[n], 0.5) : E[0]));
        c.quadraticCurveTo(...E[n], ...mid2(E[n], E[n + 1], 0.5));
        c.stroke();
      }
    }
    if (beside) c.restore();
    /* the wrist: the hand trails the forearm, turning inside the cuff */
    const rear = C < -0.5,
      th = rear ? (e[0] < 0 ? 1 : -1) : 0.85 * S - (q.i ? 0.6 : -0.6) * C,
      m = (th < 0 ? -1 : 1) * cl(abs(th) * 1.5, 0.72, 1),
      flat = (rear ? 0 : g.up ? 1 : sm((0.8 - abs(S)) / 0.14) * sm(s.wIdle * 1.1)) * (1 - sm(q.clasp * 2));
    if (flat < 0.98) {
      c.save();
      c.translate(e[0], e[1]);
      c.rotate(g.f - PI / 2);
      c.translate(0, 4);
      c.rotate(cl(q.w, -0.5, 0.5));
      c.translate(0, -4);
      const up = q.clasp > 0.4 && abs(cos(g.f)) > 0.3;
      c.scale(1.1 * (up ? (cos(g.f) > 0 ? 1 : -1) : m), 1.04);
      hand(c, q.curl, far, far && !rear && !up && th * S > 0);
      c.restore();
    }
    if (flat > 0.02) {
      c.globalAlpha = flat;
      ride('hand');
      c.globalAlpha = 1;
    }
    if (W && W.long) W.sleeve(c, a, e, g.f, far, thick);
    else ride('cuff');
  }
  /* ---------- seen from behind ----------
     The portrait only shows a front, so the parts that differ from behind are drawn here: the hat from above its brim, the arm with its
     elbow toward us, the back of the hand, the heel of the shoe. What he reaches for lies beyond him, so forearm and hand go behind the body */
  const capsule = (c, a, e, r0, r1, belly) => {
    const d = atan2(e[1] - a[1], e[0] - a[0]),
      nx = -sin(d),
      ny = cos(d),
      m = mid2(a, e, 0.5),
      w = (r0 + r1) / 2 + belly * sm(hypot(e[0] - a[0], e[1] - a[1]) / 9);
    c.beginPath();
    c.arc(a[0], a[1], r0, d + PI / 2, d - PI / 2);
    c.quadraticCurveTo(m[0] - nx * w, m[1] - ny * w, e[0] - nx * r1, e[1] - ny * r1);
    c.arc(e[0], e[1], r1, d - PI / 2, d + PI / 2);
    c.quadraticCurveTo(m[0] + nx * w, m[1] + ny * w, a[0] + nx * r0, a[1] + ny * r0);
    c.closePath();
  };
  function sleeveBehind(c, q, under) {
    const { a, e } = q,
      path = () => capsule(c, a, e, 3.3, 3.5, 0.45);
    if (under) {
      // its outline lies under the shirt, so no line cuts across the shoulder
      path();
      c.strokeStyle = LINE;
      c.lineWidth = LW;
      c.stroke();
      return;
    }
    path();
    c.fillStyle = SLEEVE;
    c.fill();
    c.save();
    path();
    c.clip();
    c.fillStyle = SLEEVE2;
    c.globalAlpha = 0.42;
    c.beginPath();
    c.arc(e[0] - 3.4, e[1] + 4.6, 4.6, 0, 7);
    c.fill();
    c.globalAlpha = 1;
    c.restore();
    /* both edges, fading out toward the shoulder, and the round of the elbow */
    const d = atan2(e[1] - a[1], e[0] - a[0]),
      l = hypot(e[0] - a[0], e[1] - a[1]),
      nx = -sin(d),
      ny = cos(d);
    c.strokeStyle = LINE;
    c.lineWidth = LW * 0.5;
    c.beginPath();
    c.arc(e[0], e[1], 3.5, d - PI / 2, d + PI / 2);
    c.stroke();
    if (l > 3)
      for (const g of [-1, 1]) {
        c.beginPath();
        for (let i = 0; i <= 6; i++) {
          const t = mix(0.34, 1, i / 6),
            w = 3.4 + 0.24 * sin(PI * t);
          c[i ? 'lineTo' : 'moveTo'](mix(a[0], e[0], t) + g * nx * w, mix(a[1], e[1], t) + g * ny * w);
        }
        c.stroke();
      }
    if (l > 7) {
      // slack cloth above the elbow
      c.lineWidth = 0.32;
      c.beginPath();
      const p = [mix(a[0], e[0], 0.72), mix(a[1], e[1], 0.72)];
      c.moveTo(p[0] + nx * 3.2, p[1] + ny * 3.2);
      c.quadraticCurveTo(p[0] + nx, p[1] + ny + 0.3, p[0] - nx * 0.6 + 0.4, p[1] - ny * 0.6 + 1);
      c.stroke();
    }
  }
  /* rolled cuff, forearm, and the back of the hand. No thumb: from here it is on the far side. The fingers curl away from us */
  function foreBehind(c, q, up, tuck = 1) {
    const { e, h } = q,
      l = hypot(h[0] - e[0], h[1] - e[1]),
      near = sm(l / 4),
      d = atan2(mix(-1, h[1] - e[1], near), mix(0, h[0] - e[0], near)),
      u = up ? mix(d, d < PI / 2 ? -PI / 2 : (3 * PI) / 2, 0.7) : d,
      t = cl(q.curl, 0, 1),
      len = mix(4.6, 3, t) * mix(0.72, 1, sm(l / LOW)),
      w = mix(2.15, 2.5, t);
    c.lineJoin = c.lineCap = 'round';
    const arm = (wd, col) => {
      c.beginPath();
      c.moveTo(...e);
      c.lineTo(...h);
      c.lineWidth = wd;
      c.strokeStyle = col;
      c.stroke();
    };
    const fist = () => {
      c.beginPath();
      c.moveTo(-1.6, -2.2);
      c.quadraticCurveTo(-1.7, -0.9, -w, 0.1);
      c.quadraticCurveTo(-w - 0.35, len * 0.5, -w + 0.1, len - 0.7);
      for (let i = 0; i < 4; i++) {
        const x0 = -w + 0.1 + ((2 * w - 0.2) * i) / 4,
          x1 = -w + 0.1 + ((2 * w - 0.2) * (i + 1)) / 4,
          y = len - 0.7 - (i === 3 ? 0.5 : 0);
        c.bezierCurveTo(x0, y + 1.15, x1, y + 1.15, x1, len - 0.7 - (i >= 2 ? 0.5 : 0));
      }
      c.quadraticCurveTo(w + 0.3, len * 0.45, w - 0.2, 0.1);
      c.quadraticCurveTo(1.7, -0.9, 1.6, -2.2);
      c.closePath();
    };
    const place = f => {
      c.save();
      c.translate(...h);
      c.rotate(u - PI / 2);
      f();
      c.restore();
    };
    arm(3.5 + LW * 0.95, LINE);
    place(() => {
      fist();
      c.strokeStyle = LINE;
      c.lineWidth = LW * 0.95;
      c.stroke();
    });
    arm(3.5, SKIN);
    place(() => {
      fist();
      c.fillStyle = SKIN;
      c.fill();
      c.strokeStyle = LINE;
      c.lineWidth = 0.32;
      for (let i = 1; i < 4; i++) {
        const x = -w + 0.1 + ((2 * w - 0.2) * i) / 4;
        c.beginPath();
        c.moveTo(x, len - 0.7);
        c.lineTo(x * 0.93, len - 0.7 - mix(1.9, 0.8, t));
        c.stroke();
      }
    });
    /* the shade of the sleeve */
    c.strokeStyle = SKIN2;
    c.lineCap = 'butt';
    c.lineWidth = 3.4;
    c.globalAlpha = 0.8;
    c.beginPath();
    c.moveTo(...e);
    c.lineTo(...mid2(e, h, 0.55));
    c.stroke();
    c.globalAlpha = 1;
    /* the cuff, a thick roll round the elbow end */
    c.save();
    c.translate(...e);
    c.rotate(d - PI / 2);
    c.scale(tuck, 1); // behind the elbow it may not stick out
    const b = mix(1.6, 2.6, sm(l / LOW)) + (tuck < 1 ? 1.3 : 0);
    c.beginPath();
    c.moveTo(-3.6, -1.2);
    c.quadraticCurveTo(-4.2, b * 0.5, -3.5, b + 0.4);
    c.quadraticCurveTo(0, b + 1.7, 3.5, b + 0.4);
    c.quadraticCurveTo(4.2, b * 0.5, 3.6, -1.2);
    c.quadraticCurveTo(0, -2.6, -3.6, -1.2);
    c.closePath();
    c.strokeStyle = LINE;
    c.lineWidth = LW * 0.95;
    c.stroke();
    c.fillStyle = SLEEVE;
    c.fill();
    c.strokeStyle = SLEEVE2;
    c.lineWidth = 0.7;
    c.globalAlpha = 0.7;
    c.beginPath();
    c.moveTo(-3.2, b + 0.1);
    c.quadraticCurveTo(0, b + 1.2, 3.2, b + 0.1);
    c.stroke();
    c.restore();
  }
  /* the shoe from behind: heel and sole. Turned a little, the toe shows past it */
  function heel(c, x, y, p, S, C, out, far) {
    const top = far ? dim(SHOE) : SHOE,
      dark2 = far ? dim(SHOE2) : SHOE2,
      toe = S * 5 + out * C * 0.9,
      lift = cl(-p, 0, 0.7);
    c.save();
    c.translate(x, y);
    c.lineJoin = 'round';
    c.strokeStyle = LINE;
    c.lineWidth = LW;
    c.beginPath();
    c.ellipse(toe, 2 + lift * 1.6, 3.2, 2 + lift * 0.8, 0, 0, 7);
    c.stroke();
    c.fillStyle = dark2;
    c.fill();
    const back = () => {
      c.beginPath();
      c.moveTo(-2.7, -2.2);
      c.quadraticCurveTo(-2.6, 0.2, -3.5, 1.9);
      c.quadraticCurveTo(-3.9, 4.2, -2.7, 4.3);
      c.quadraticCurveTo(0, 4.7 + lift, 2.7, 4.3);
      c.quadraticCurveTo(3.9, 4.2, 3.5, 1.9);
      c.quadraticCurveTo(2.6, 0.2, 2.7, -2.2);
      c.closePath();
    };
    back();
    c.stroke();
    c.fillStyle = top;
    c.fill();
    c.save();
    back();
    c.clip();
    c.fillStyle = dark2;
    c.fillRect(-5, -3, 2.9, 9);
    c.beginPath(); // the sole, seen more when the heel is up
    c.moveTo(-5, 3.3 - lift * 1.5);
    c.quadraticCurveTo(0, 3.9 - lift * 1.5, 5, 3.3 - lift * 1.5);
    c.lineTo(5, 7);
    c.lineTo(-5, 7);
    c.fill();
    c.strokeStyle = LINE;
    c.lineWidth = 0.32;
    c.beginPath();
    c.moveTo(-5, 3.3 - lift * 1.5);
    c.quadraticCurveTo(0, 3.9 - lift * 1.5, 5, 3.3 - lift * 1.5);
    c.moveTo(0.2, -2);
    c.lineTo(0.2, 1.2);
    c.stroke();
    c.restore();
    c.restore();
  }
  /* the hat from behind lies back on his head, so we look at the top of the brim, and the brim covers the hair */
  function hatBehind(c, S) {
    c.save();
    c.translate(-0.4, -8);
    c.rotate(-S * 0.15);
    c.lineJoin = 'round';
    const brim = () => {
      c.beginPath();
      c.ellipse(0, 0.6, 18.3, 6.7, 0, 0, 7);
    };
    brim();
    c.strokeStyle = LINE;
    c.lineWidth = LW * 1.1;
    c.stroke();
    c.fillStyle = HAT;
    c.fill();
    c.save();
    brim();
    c.clip();
    c.fillStyle = HAT2;
    c.beginPath(); // away from the light, and the shade the crown throws
    c.moveTo(-20, -8);
    c.lineTo(-13, -6);
    c.quadraticCurveTo(-15.5, 2, -8, 8);
    c.lineTo(-20, 9);
    c.fill();
    c.globalAlpha = 0.55;
    c.beginPath();
    c.ellipse(-1.8, 1.1, 14.6, 4.6, 0, 0, 7);
    c.fill();
    c.globalAlpha = 0.5;
    c.strokeStyle = HAT2;
    c.lineWidth = 0.45;
    c.beginPath();
    c.ellipse(0, -0.2, 17.1, 6.1, 0, 0.15, PI - 0.4);
    c.stroke();
    c.globalAlpha = 1;
    c.restore();
    const crown = () => {
      c.beginPath();
      c.moveTo(-12.6, -1.6);
      c.bezierCurveTo(-13, -9.6, -8.4, -14.7, 0, -14.7);
      c.bezierCurveTo(8.4, -14.7, 13, -9.6, 12.6, -1.6);
      c.quadraticCurveTo(10.6, 3.6, 0, 3.6);
      c.quadraticCurveTo(-10.6, 3.6, -12.6, -1.6);
      c.closePath();
    };
    crown();
    c.stroke();
    c.strokeStyle = LINE;
    c.lineWidth = LW;
    crown();
    c.stroke();
    c.fillStyle = HAT;
    c.fill();
    c.save();
    crown();
    c.clip();
    c.fillStyle = HAT2;
    c.beginPath();
    c.moveTo(-14, -16);
    c.lineTo(-6.2, -15);
    c.bezierCurveTo(-10.6, -11, -11, -5, -9.2, 4);
    c.lineTo(-14, 4);
    c.fill();
    c.fillStyle = BANDC;
    c.beginPath();
    c.moveTo(-14, -4.9);
    c.quadraticCurveTo(-10.4, -0.2, 0, -0.2);
    c.quadraticCurveTo(10.4, -0.2, 14, -4.9);
    c.lineTo(14, 5);
    c.lineTo(-14, 5);
    c.fill();
    c.strokeStyle = LINE;
    c.lineWidth = 0.4;
    c.stroke();
    c.restore();
    c.restore();
  }
  /* the shirt: outlines for a front and a side view, blended as the body turns, on a spine that bends instead of tipping like a board */
  const FRONTL = [
      9.6, 10, 10.2, 10.2, 10.1, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10.2, 10.8, 11.4, 11.5, 10.7, 9.2, 6.4,
    ],
    FRONTR = [9.8, 10.1, 10.2, 10.2, 10.1, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10.1, 10.2, 9.5, 8, 5.6],
    CHESTW = [7.6, 8.1, 8.3, 8.4, 8.4, 8.2, 7.6, 6.5, 4.8, 3],
    BACKW = [6.9, 7.3, 7.7, 8.1, 8.5, 8.7, 8.5, 7.5, 5.6, 3.5];
  /* the wrapped shirt front costs 26 slices, so each angle (in steps of about 2 degrees) is painted once, 10 units in radius, and kept.
     Width and offset change all the time while he moves, so those are applied when it is stamped */
  const shirts = new Map();
  /* The same cut straight from the painting, without a picture in between: the rows from v on, laid on as a slice of the body at y. For the brush of the
     graphics card (js/glass.js): to it twenty small pieces are nothing, and a new picture is much */
  function shirtSlice(c, a, v, high, x, y, k, h) {
    const q = P.shirt,
      N = 26,
      yaw = a / 28,
      v0 = max(v, q[5]),
      v1 = min(v + high, q[5] + q[7]),
      X = u => {
        const t = Math.asin(cl((u + 1.1) / 10.9, -1, 1)) + yaw;
        return abs(t) >= PI / 2 ? (t > 0 ? 9e3 : -9e3) : 10 * sin(t);
      };
    if (v1 <= v0) return;
    let x1 = X(q[4]);
    for (let i = 0; i < N; i++) {
      const x0 = x1;
      x1 = X(q[4] + (q[6] * (i + 1)) / N);
      if (x0 > 8e3 || x1 < -8e3) continue;
      const l = max(x0, -10),
        r = min(x1, 10);
      if (r - l < 0.02) continue;
      c.drawImage(
        art,
        q[0] + (q[2] * i) / N,
        q[1] + ((v0 - q[5]) / q[7]) * q[3],
        q[2] / N,
        ((v1 - v0) / q[7]) * q[3],
        x + (l - 0.06) * k,
        y + ((v0 - v) / high) * h,
        (r - l + 0.12) * k,
        ((v1 - v0) / high) * h,
      );
    }
  }
  function shirtAt(a) {
    let k = shirts.get(a);
    if (k) return k;
    if (shirts.size > 110) {
      const old = shirts.keys().next().value;
      k = shirts.get(old);
      shirts.delete(old);
    } else {
      k = document.createElement('canvas');
      k.width = k.height = 224;
    }
    const x = k.getContext('2d');
    x.setTransform(1, 0, 0, 1, 0, 0);
    x.clearRect(0, 0, 224, 224);
    x.setTransform(8, 0, 0, 8, 112, 216);
    wrap(x, 'shirt', -1.1, 10.9, 10, a / 28, 0);
    shirts.set(a, k);
    return k;
  }
  function trunk(c, a, md, b, hd, yaw, S0, hang, tip, yaw0, fold) {
    const S = sin(yaw),
      C = cos(yaw),
      k = S0 * S0,
      ang = atan2(b[0] - a[0], a[1] - b[1]),
      ht = cl(tip, -0.3, 0.3),
      ca = cos(ht),
      sa = sin(ht),
      dx = b[0] - a[0],
      dy = b[1] - a[1],
      bx = dx * ca + dy * sa,
      h = -(dy * ca - dx * sa);
    const mx = (md[0] - a[0]) * ca + (md[1] - a[1]) * sa,
      mt = cl(((md[0] - a[0]) * sa - (md[1] - a[1]) * ca) / h, 0.3, 0.6),
      sag = (bx * mt - mx) / (mt * (1 - mt)),
      off = t => {
        t = cl(t, 0, 1);
        return bx * t - sag * t * (1 - t);
      },
      Y = t => -1.4 - t * (h - 0.6),
      flat = (A, t, q) => (t > 0.66 && t < 0.9 ? mix(min(10.6, along(A, t)), along(A, t), q) : along(A, t)) * fat(t),
      fat = t => mix(girth, broad, sm((t - 0.12) * 1.3)) + round * sin(PI * cl(t * 1.7, 0, 1)),
      wR = t => mix(flat(FRONTR, t, hang[1]), along(S0 > 0 ? CHESTW : BACKW, t) * fat(t), k),
      wL = t => mix(flat(FRONTL, t, hang[0]), along(S0 > 0 ? BACKW : CHESTW, t) * fat(t), k),
      rr = (wR(0.4) + wL(0.4)) / 2 + 0.3,
      mid = (wR(0.4) - wL(0.4)) / 2,
      turn = t => mix(yaw0, yaw, sm(cl(t, 0, 1) * 1.1)),
      X = (t, y) => rr * sin(turn(y) + t) + mid + off(y);
    c.save();
    c.translate(a[0], a[1]);
    c.rotate(ht);
    /* waistband */
    const w0 = wL(0) - mix(0.5, 1.7, k),
      w1 = wR(0) - mix(0.5, 1.7, k),
      band = () => {
        c.beginPath();
        c.moveTo(-w0, -3);
        c.lineTo(w1, -3);
        c.quadraticCurveTo(w1 + 0.35, 0, w1 + 0.1, 2.4);
        c.lineTo(-w0 - 0.1, 2.4);
        c.quadraticCurveTo(-w0 - 0.35, 0, -w0, -3);
      };
    band();
    c.fillStyle = JEAN;
    c.fill();
    c.fillStyle = JEAN2;
    c.globalAlpha = 0.45;
    c.fillRect(-w0, -2, w0 + w1, 1.7);
    c.globalAlpha = 1;
    c.strokeStyle = LINE;
    c.lineWidth = 0.32;
    if (C > 0.3 || C < -0.8) {
      const x = X(C > 0 ? 0 : PI, 0);
      c.beginPath();
      c.moveTo(x, -1.6);
      c.lineTo(x, 5);
      c.stroke();
    }
    const n = 20,
      V = [];
    for (let i = 0; i <= n; i++) V.push([-wL(i / n) + off(i / n), Y(i / n)]);
    for (let i = n; i >= 0; i--) V.push([wR(i / n) + off(i / n), Y(i / n)]);
    V[0][0] += 0.8;
    V[V.length - 1][0] -= 0.8;
    V[0][1] = V[V.length - 1][1] = -1;
    V[1][0] -= 0.12;
    V[V.length - 2][0] += 0.12;
    V[1][1] += 0.5;
    V[V.length - 2][1] += 0.5;
    {
      const q = v => [a[0] + v[0] * cos(ht) - v[1] * sin(ht), a[1] + v[0] * sin(ht) + v[1] * cos(ht)];
      yoke.L = V.slice(0, n + 1).map(q);
      yoke.R = V.slice(n + 1)
        .reverse()
        .map(q);
    }
    const shape = () => {
      c.beginPath();
      c.moveTo(...V[0]);
      for (let i = 1; i < V.length - 1; i++)
        c.quadraticCurveTo(...V[i], (V[i][0] + V[i + 1][0]) / 2, (V[i][1] + V[i + 1][1]) / 2);
      c.lineTo(...V[V.length - 1]);
      c.quadraticCurveTo((V[0][0] + V[V.length - 1][0]) / 2, -0.35, ...V[0]);
      c.closePath();
    };
    shape();
    c.strokeStyle = LINE;
    c.lineWidth = LW;
    c.stroke();
    c.fillStyle = SHIRT;
    c.fill();
    c.save();
    shape();
    c.clip();
    const fit = 23.6 / (h + 1);
    for (let i = 0; i < 18; i++) {
      const y0 = 1 - i * 1.5,
        y1 = y0 - 1.5,
        t0 = (-1.4 - y0) / (h - 0.6),
        t1 = (-1.4 - y1) / (h - 0.6),
        qa = Math.round(turn((t0 + t1) / 2) * 28),
        q = qa / 28,
        sl = t => off(t) + rr * cos(yaw) * (turn(t) - q),
        o0 = sl(t0),
        m = (sl(t1) - o0) / (y1 - y0);
      c.save();
      c.transform(1, 0, m, 1, o0 - m * y0, 0);
      if (c.glass) shirtSlice(c, qa, y1 * fit, 2.2 * fit, mid, y1, 0.1 * rr, 2.2);
      else c.drawImage(shirtAt(qa), 0, 216 + y1 * fit * 8, 224, 17.6 * fit, mid - 1.4 * rr, y1, 2.8 * rr, 2.2);
      c.restore();
    }
    /* folds gather at the belt on the hollow side: slanted by the twist between hips and chest, deeper as the body bends */
    {
      const tw = sin(yaw - yaw0),
        k0 = cl(abs(tw) * 1.6 + max(0, fold) * 0.7 - 0.1, 0, 0.6) * sm((abs(S0) - 0.25) / 0.35),
        g = S0 < 0 ? -1 : 1;
      if (k0 > 0.03) {
        c.strokeStyle = LINE;
        c.globalAlpha = k0;
        c.lineWidth = 0.3;
        for (const [x, y, l] of [
          [0.97, 0.07, 3.4],
          [-0.97, 0.1, 3],
          [-0.93, 0.03, 2.2],
        ]) {
          const w = x * g > 0 ? wR(y) : wL(y),
            x0 = x * g * w + off(y),
            y0 = Y(y),
            d = -g * x * l * 0.75;
          c.beginPath();
          c.moveTo(x0, y0);
          c.quadraticCurveTo(x0 + d * 0.45, y0 - l * 0.08, x0 + d, y0 - l * 0.42 + tw * g * x * 1.5);
          c.stroke();
        }
        c.globalAlpha = 1;
      }
    }
    /* braces cross at the back */
    const strap = (t1, t2) => {
      /* only the part that lies on our side of the body */
      const seen = [];
      for (let i = 0; i <= 16; i++) {
        const t = i / 16,
          th = mix(t2, t1, t);
        if (cos(turn(t) + th) > -0.05) seen.push([X(th, t), Y(t * 1.05)]);
      }
      if (seen.length < 3) return;
      const q = mix(0.6, 1, max(0, (cos(yaw + t1) + cos(yaw0 + t2)) / 2)),
        line = L => {
          c.beginPath();
          L.forEach((z, i) => (i ? c.lineTo(...z) : c.moveTo(...z)));
        },
        paint = L => {
          c.lineCap = 'butt';
          line(L);
          c.lineWidth = 3.7 * q;
          c.strokeStyle = LINE;
          c.stroke();
          line(L);
          c.lineWidth = 2.8 * q;
          c.strokeStyle = STRAP;
          c.stroke();
          c.lineCap = 'round';
        };
      paint(seen);
      const top = seen.filter(z => z[1] < Y(0.3));
      if (top.length > 2) braces.push([c.getTransform(), () => (shape(), c.clip(), paint(top))]);
    };
    braces.length = 0;
    if (W) W.cloth(c, { X, Y, wL, wR, off });
    if (C < 0.75 && STRAP) {
      strap(PI - 0.66, PI + 0.5);
      strap(PI + 0.66, PI - 0.5);
    }
    /* the light comes from the right in the painting, so the left side rolls into shade */
    c.beginPath();
    c.moveTo(-20, 2);
    for (let i = 0; i <= 12; i++) {
      const t = i / 12;
      c.lineTo(-wL(t) + off(t) + mix(1.7, 3.2, k) * (0.55 + 0.45 * sin(PI * cl(t * 1.15, 0, 1))), Y(t));
    }
    c.lineTo(-20, -h - 3);
    c.closePath();
    c.fillStyle = SHIRT2;
    c.globalAlpha = mix(0.55, 0.75, k);
    c.fill();
    c.globalAlpha = 1;
    c.restore();
    const bt = W ? [] : C > -0.2 ? [-0.52, 0.52] : [PI - 0.5, PI + 0.5];
    for (const t of bt) {
      const v = cos(yaw0 + t);
      if (v > 0.3) {
        c.save();
        c.translate(cl(X(t, 0), 0.9 - wL(0), wR(0) - 0.9), -0.7);
        c.scale(mix(0.55, 1, v), 1);
        spr(c, 'button');
        c.restore();
      }
    }
    if (W) W.chest(c, { X, Y, wL, wR, off, yaw, yaw0, C });
    c.restore();
    /* neck, then the collar standing round it: a band at the back, the painted open collar in front */
    {
      const T = [hd[0] - S * 3.1, hd[1] + 5],
        from = sm((-C - 0.05) / 0.3), // seen from behind it lies in the light, not under the chin, and ends inside the collar
        N = [b[0] - S * 0.7, b[1] + mix(1.6, -0.2, from)],
        wt = mix(3.15, 3.3, abs(S)),
        wn = mix(3.15, 3.75, abs(S)),
        y = mix(T[1], N[1], 0.6),
        x = mix(T[0], N[0], 0.72);
      c.lineCap = 'butt';
      c.beginPath();
      c.moveTo(T[0] - wt, T[1]);
      c.quadraticCurveTo(x - wt, y, N[0] - wn, N[1]);
      c.lineTo(N[0] + wn, N[1]);
      c.quadraticCurveTo(x + wt, y, T[0] + wt, T[1]);
      c.closePath();
      c.fillStyle = from ? mixed(NECK, SKIN, from) : NECK;
      c.fill();
      if (from) {
        c.save();
        c.clip();
        c.fillStyle = SKIN2;
        c.globalAlpha = from * 0.9 * cl(1 + S * 3, 0, 1); // turned to the left, the cheek is on the dark side, not the neck
        c.beginPath();
        c.moveTo(T[0] - 9, T[1] - 1);
        c.lineTo(T[0] + wt * 0.5, T[1] - 1); // the shade of the hair, thinner toward the light
        c.quadraticCurveTo(T[0] - wt * 0.1, T[1] + 1.9, x - wt * 0.4, y + 1);
        c.quadraticCurveTo(x - wt * 0.45, N[1], N[0] - wn * 0.35, N[1] + 2);
        c.lineTo(T[0] - 9, N[1] + 2);
        c.closePath();
        c.fill();
        c.restore();
      }
      c.strokeStyle = LINE;
      c.lineWidth = LW * 0.55;
      for (const g of [-1, 1]) {
        c.beginPath();
        c.moveTo(T[0] + g * wt, T[1]);
        c.quadraticCurveTo(x + g * wt, y, N[0] + g * wn, N[1]);
        c.stroke();
      }
      c.lineCap = 'round';
    }
    if (abs(S) > 0.12 && C > -0.1) {
      const g = S < 0 ? -1 : 1;
      c.save();
      c.translate(b[0], b[1]);
      c.rotate(ang);
      c.scale(g, 1);
      c.beginPath();
      c.moveTo(-5.5, 2.5);
      c.bezierCurveTo(-6.1, 0.7, -5.7, -1, -4.5, -1.5);
      c.bezierCurveTo(-3.2, -1.9, -1.2, -0.9, 1, 0.2);
      c.lineTo(0.6, 3.2);
      c.quadraticCurveTo(-2.6, 3.6, -5.5, 2.5);
      c.closePath();
      c.strokeStyle = LINE;
      c.lineWidth = LW * 0.9;
      c.stroke();
      c.fillStyle = g > 0 ? mixed(COLLAR, COLLAR2, W ? 0.4 : 0.45) : COLLAR;
      c.fill();
      c.restore();
    }
    c.save();
    c.translate(b[0], b[1]);
    c.rotate(ang);
    c.translate(0, 2.6);
    if (C > -0.1) {
      const q = max(0.62, C);
      c.translate(S * 2.6, 0);
      c.transform(q, 0, -S * 0.12, 1, 0, 0);
      c.translate(0.6, 0);
      spr(c, 'collar');
    } else {
      c.translate(0, -3.4);
      const band = () => {
        c.beginPath();
        c.moveTo(-4, -1.5);
        c.quadraticCurveTo(0, -0.9, 4, -1.5);
        c.quadraticCurveTo(5.4, -0.2, 5.5, 1.1);
        c.quadraticCurveTo(0, 3, -5.5, 1.1);
        c.quadraticCurveTo(-5.4, -0.2, -4, -1.5);
        c.closePath();
        c.strokeStyle = LINE;
        c.lineWidth = LW * 0.9;
        c.stroke();
        c.fillStyle = COLLAR;
        c.fill();
        c.strokeStyle = COLLAR2;
        c.lineWidth = 0.6;
        c.globalAlpha *= 0.8;
        c.beginPath();
        c.moveTo(-4.6, 0.7);
        c.quadraticCurveTo(0, 2.3, 4.6, 0.7);
        c.stroke();
      };
      band();
      if (braces.length) braces.push([c.getTransform(), band]); // once more, for the braces lie under it
    }
    c.restore();
  }
  /* the head: painted features sit at their own angle on a ball and slide round as it turns. y = 0 is eye level */
  const CHIN = 9.6,
    half = y => cheek * (y <= 0 ? 8.5 : y >= CHIN ? 0 : 8.5 * Math.pow(1 - Math.pow(y / CHIN, 2.5), 0.513));
  function hatPose(c, at, tn) {
    c.translate(at[0], at[1]);
    c.rotate(tn[0]);
    c.translate(0, tn[1]);
    if (big !== 1) {
      c.translate(0, -(big - 1) * 8);
      c.scale(big, big);
    }
  }
  const hatSway = c => {
    c.translate(0, -6.5 - max(0, hat.x) * 0.75);
    c.rotate(-s.wind * 0.045);
    c.translate(0, 6.5);
  };
  /* the hair from the side and from behind: a shell on the head, cut round the ear and short at the nape. Everything on it has its own place
     round the head (th, 0 = face, PI = back), so locks and hairline turn with him */
  const TIPS = [0.9, 1.5, 0.7, 1.7, 1, 1.4, 0.8, 1.6, 1.1];
  function hairShell(c, yaw, flow, up) {
    const bare = crowned && crowned.bare, // no hat: the hair goes on over the top of the head
      low = crowned ? crowned.nape : 0,
      cap = y => (bare && y < -5 ? sqrt(max(0.02, 1 - ((-y - 5) / 10.6) ** 2)) : 1);
    const edge = y =>
        bare && y < -6
          ? 0.72 * sm((y + 11) / 5)
          : y < 3
            ? mix(0.72, 1.36, sm((y + 7) / 6))
            : mix(1.36, 1.95, sm((y - 3) / 1.6)),
      deep = th => 10 + 2.5 * max(0, -cos(th)) ** 1.4,
      slim = y => 1 - 0.36 * sm((y + 2.5) / 10) - 0.03 * sm((-y - 5) / 6),
      nape = th => low + mix(4.9, 6.3, sm((-cos(th) - 0.2) / 0.7)),
      X = (th, y) => deep(th) * slim(crowned ? min(y, 5.4) : y) * cap(y) * sin(yaw + th),
      span = y => {
        // the part of the hair we can see at this height
        let l = 99,
          r = -99,
          tl = 0,
          tr = 0;
        for (let i = 0, a = edge(y); i <= 40; i++) {
          const th = mix(a, 2 * PI - a, i / 40);
          if (cos(yaw + th) < -0.02) continue;
          const x = X(th, y);
          if (x < l) ((l = x), (tl = th));
          if (x > r) ((r = x), (tr = th));
        }
        return { l, r, tl, tr };
      },
      rows = [
        ...(bare ? [-15.4, -14.6, -13] : []),
        -11,
        -8,
        -5,
        -2.5,
        0,
        1.6,
        3,
        4,
        4.9,
        ...(low > 1 ? [4.9 + low] : []),
      ]
        .map(y => ({ y, ...span(y) }))
        .filter(q => q.l < q.r),
      last = rows[rows.length - 1],
      turn = th => ((((yaw + th + PI) % (2 * PI)) + 2 * PI) % (2 * PI)) - PI,
      locks = [];
    for (let i = 0; i < 18; i++) {
      const th = (i / 18) * 2 * PI,
        a = turn(th);
      if (th > 1.95 && th < 2 * PI - 1.95 && abs(a) < 1.5) locks.push({ a, th, x: X(th, 5.4), n: TIPS[i % 9] });
    }
    locks.sort((p, q) => q.a - p.a);
    const path = () => {
      c.beginPath();
      c.moveTo(rows[0].r, rows[0].y);
      for (let i = 1; i < rows.length - 1; i++)
        c.quadraticCurveTo(rows[i].r, rows[i].y, ...mid2([rows[i].r, rows[i].y], [rows[i + 1].r, rows[i + 1].y], 0.5));
      c.lineTo(last.r, last.y);
      locks.forEach((q, i) => {
        const x = cl(q.x, last.l + 0.5, last.r - 0.5),
          y = nape(q.th),
          to = i < locks.length - 1 ? (x + cl(locks[i + 1].x, last.l + 0.5, last.r - 0.5)) / 2 : last.l,
          tip = [x - 0.5 + flow * 0.3 - x * 0.05, y + q.n - up * 1.6];
        c.quadraticCurveTo(x + 0.7, y + 0.6, ...tip);
        c.quadraticCurveTo(mix(x, to, 0.4), y + 0.9, to, i < locks.length - 1 ? y + 0.15 : last.y);
      });
      for (let i = rows.length - 2; i > 0; i--)
        c.quadraticCurveTo(rows[i].l, rows[i].y, ...mid2([rows[i].l, rows[i].y], [rows[i - 1].l, rows[i - 1].y], 0.5));
      c.lineTo(rows[0].l, rows[0].y);
      c.closePath();
    };
    const all = crowned && crowned.tufts && bare ? [path, () => crowned.tufts(c, yaw)] : [path];
    for (const f of all) {
      f();
      c.strokeStyle = LINE;
      c.lineWidth = LW;
      c.stroke();
    }
    c.fillStyle = HAIR;
    for (const f of all) {
      f();
      c.fill();
    }
    c.save();
    path();
    c.clip();
    /* away from the light, and in the shade of the brim */
    c.fillStyle = HAIR2;
    c.beginPath();
    c.moveTo(-16, -11);
    c.lineTo(-5.6, -11);
    c.bezierCurveTo(-8.6, -4, -8, 3, -4.6, 9);
    c.lineTo(-16, 9);
    c.fill();
    if (!bare) {
      c.beginPath();
      c.moveTo(-16, -11);
      c.lineTo(16, -11);
      c.lineTo(16, -6.2);
      c.quadraticCurveTo(0, -3.4, -16, -6.2);
      c.fill();
    }
    /* locks: a parting line with a lit strand beside it */
    for (let i = 0; i < 18; i++) {
      const th = ((i + 0.5) / 18) * 2 * PI,
        a = turn(th),
        k = cos(a);
      if (th < 1.5 || th > 2 * PI - 1.5 || k < 0.12) continue;
      const top = 0.6 + TIPS[(i * 4) % 9] * 2, // only toward the nape, the rest is one soft mass
        end = nape(th) + 0.2,
        bow = sin(a) * 0.8;
      const strand = (d, w, col, y0, y1) => {
        c.beginPath();
        c.moveTo(X(th + d, y0) * 0.97, y0);
        c.quadraticCurveTo(X(th + d, (y0 + y1) / 2) + bow, (y0 + y1) / 2, X(th + d, y1) + flow * 0.15, y1);
        c.lineWidth = w;
        c.strokeStyle = col;
        c.stroke();
      };
      c.globalAlpha = 0.55 * sm(k * 1.6);
      strand(0, 0.42, '#130d0b', top, end);
      if (sin(a) > -0.35 && i % 2) strand(0.09, 0.5, HAIR3, top + 1.4, end - 2.2);
      c.globalAlpha = 1;
    }
    c.restore();
  }
  function head(c, at, yaw, tn, o, above) {
    const S = sin(yaw),
      C = cos(yaw),
      w = s.wind,
      sd = S < 0 ? -1 : 1,
      jut = y => S * (0.7 + Math.pow(cl(y / 9, 0, 1), 1.5) * 1.9),
      slim = 0.13 * S * S,
      X = (t, y, r = 1) => half(y) * (y > 0 ? 1 - slim * (y / CHIN) ** 2 : 1) * r * sin(yaw + t) + jut(y);
    const up = s.up,
      flow = s.calm ? 0 : -w * 1.4 + sin(s.t * 6) * abs(w) * 0.6,
      back = cl((0.9 - C) / 1.2, 0, 1),
      bx = -S * 2.9,
      R = mix(9.4, 11.4, back),
      ny = mix(3.4, 6.6, back);
    c.save();
    hatPose(c, at, tn);
    c.lineJoin = c.lineCap = 'round';
    const shell = C < 0.24; // from the side on, the hair is a shell in front of the face instead of a shape behind it
    /* hair behind, ragged at the nape */
    if (crowned && !shell) crowned.hairBack(c, yaw, flow, up);
    else if (!shell) {
      c.beginPath();
      c.moveTo(bx - R, -11);
      c.bezierCurveTo(bx - R - 0.9, -3, bx - R, ny - 2, bx - R * 0.78, ny);
      c.lineTo(bx - R * 0.74 + flow * 0.3, ny + 2.2 - up * 1.9);
      c.lineTo(bx - R * 0.5, ny + 1);
      c.lineTo(bx - R * 0.36 + flow * 0.3, ny + 2.9 - up * 1.9);
      c.lineTo(bx - R * 0.12, ny + 1.1);
      c.lineTo(bx + R * 0.1 + flow * 0.3, ny + 2.7 - up * 1.9);
      c.lineTo(bx + R * 0.34, ny + 1);
      c.lineTo(bx + R * 0.56 + flow * 0.3, ny + 2.3 - up * 1.9);
      c.lineTo(bx + R * 0.78, ny);
      c.bezierCurveTo(bx + R, ny - 2, bx + R + 0.9, -3, bx + R, -11);
      c.closePath();
      c.strokeStyle = LINE;
      c.lineWidth = LW;
      c.stroke();
      c.fillStyle = HAIR;
      c.fill();
    }
    /* turned away, the jaw runs up under the hair behind the ear, and is gone before we look straight at his back */
    const lim = shell ? 2 : 1.5,
      lift = mix(1, 0.62, sm((abs(yaw) - 2.15) / 0.5)),
      tL = max(-PI / 2, yaw - lim) - yaw,
      tR = min(PI / 2, yaw + lim) - yaw,
      seen = tL < tR - 0.02 && abs(yaw) < 2.8;
    const ear = q => {
      if (crowned && crowned.covers) return; // hair over the ears
      const v = cos(yaw + (q * PI) / 2);
      c.save();
      c.translate(q * 9.7 * C - S * 0.4 * q * q + (v > 0 ? 0 : S * 0.3), 2.4);
      c.rotate(-q * 0.05);
      c.scale(-q * mix(0.7, 1.04, cl(v * 1.3 + 0.75 * (C > 0.85 ? 1 : 0), 0, 1)), 1);
      spr(c, 'earL');
      const lit = sm((-C - 0.05) / 0.3) * (S > 0 ? 0.5 : 0.2);
      if (lit) {
        // painted for the front, where it lies in the shade
        c.globalAlpha = lit;
        c.fillStyle = SKIN;
        c.beginPath();
        c.ellipse(0, -0.1, 1.75, 2.75, -0.3, 0, 2 * PI);
        c.fill();
        c.globalAlpha = 1;
      }
      if (W) W.earring(c);
      c.restore();
    };
    if (C > 0.3) for (const q of [-1, 1]) if (cos(yaw + (q * PI) / 2) < -0.12 && C > 0.74) ear(q);
    if (seen) {
      const edge = t => {
          const q = [];
          for (let i = 0; i <= 24; i++) {
            const y = i < 8 ? mix(-11, 0, i / 8) : CHIN * sin((((i - 8) / 16) * PI) / 2);
            q.push([X(t, y), y > 0 ? y * lift : y]);
          }
          return q;
        },
        V = [...edge(tL), ...edge(tR).reverse()],
        face = () => {
          c.beginPath();
          c.moveTo(V[0][0], V[0][1]);
          for (let i = 1; i < V.length; i++) {
            const m = V[i],
              n = V[(i + 1) % V.length];
            c.quadraticCurveTo(m[0], m[1], (m[0] + n[0]) / 2, (m[1] + n[1]) / 2);
          }
          c.closePath();
        };
      /* from behind, cheek and neck are one piece of skin: no line between them, only the corner of the jaw */
      const from = sm((-C - 0.05) / 0.3);
      c.strokeStyle = LINE;
      c.lineWidth = LW;
      if (from) {
        const [rear, front] = S > 0 ? [edge(tL), edge(tR)] : [edge(tR), edge(tL)];
        for (const [q, k] of [
          [rear, 1 - from],
          [front.slice(0, -3), 1],
        ]) {
          if (k < 0.02) continue;
          c.globalAlpha = k;
          c.beginPath();
          q.forEach((z, i) => (i ? c.lineTo(...z) : c.moveTo(...z)));
          c.stroke();
        }
        c.globalAlpha = 1;
      } else {
        face();
        c.stroke();
      }
      face();
      c.fillStyle = SKIN;
      c.fill();
      if (abs(S) > 0.56) {
        const k = (abs(S) - 0.56) * 2.1,
          nx = X((sd * PI) / 2 - yaw, 3);
        c.beginPath();
        c.moveTo(nx - sd * 1.2, 0.4);
        c.quadraticCurveTo(nx + sd * 0.2 * k, 1.6, nx + sd * 1.1 * k, 2.8);
        c.quadraticCurveTo(nx + sd * 0.5 * k, 3.8, nx - sd * 1.2, 4.2);
        c.fill();
        c.strokeStyle = LINE;
        c.lineWidth = LW / 2;
        c.beginPath();
        c.moveTo(nx, 1);
        c.quadraticCurveTo(nx + sd * 0.3 * k, 1.8, nx + sd * 1.1 * k, 2.8);
        c.quadraticCurveTo(nx + sd * 0.5 * k, 3.7, nx - sd * 0.1, 3.9);
        c.stroke();
      }
      c.save();
      face();
      c.clip();
      {
        const q = edge(max(tL, -1.5)),
          x = edge(max(tL, -1.08)).reverse();
        poly(c, [[-20, -11], ...q, ...x]);
        c.fillStyle = SKIN2;
        c.globalAlpha = 0.9 * (1 - from);
        c.fill();
        if (from && S < 0) {
          // the far side of the light
          c.globalAlpha = 0.9 * from;
          poly(c, [[-20, -11], ...edge(tL).map(z => [z[0] + 1.7, z[1]]), [-20, 12]]);
          c.fill();
        }
        c.globalAlpha = 1;
      }
      const open = 1 - bell(1 - s.blink),
        put = (n, up) => {
          const [px, py] = Q[n],
            hw = half(py) + (n[0] === 'b' ? 0 : 0),
            t = Math.asin(cl(px / hw, -0.95, 0.95)),
            v = cos(yaw + t);
          if (v < 0.2) return;
          c.save();
          c.translate(X(t, py), py + (up || 0));
          c.scale(cl(v / cos(t), 0.42, 1.12), 1);
          spr(c, n);
          c.restore();
        };
      if (W) W.beard(c, X, cl(C * 1.6, 0.4, 1));
      for (const n of W ? ['blushL', 'blushR'] : ['blushL', 'blushR', 'mouth']) put(n);
      if (abs(S) < 0.8) put('nose');
      for (const n of ['eyeL', 'eyeR']) {
        if (open > 0.55) {
          put(n);
          continue;
        }
        const [px, py] = Q[n],
          t = Math.asin(px / 8.5),
          v = cos(yaw + t);
        if (v < 0.2) continue;
        const x = X(t, py),
          k = cl(v / cos(t), 0.42, 1.12);
        c.strokeStyle = LINE;
        c.lineWidth = 0.55;
        c.beginPath();
        c.moveTo(x - 1.7 * k, 0.6);
        c.quadraticCurveTo(x, 1.7, x + 1.7 * k, 0.6);
        c.stroke();
      }
      if (W) W.features(c, X, yaw, Q, (1 - open) * 0.5 - o.nod);
      else {
        for (const n of ['browL', 'browR']) put(n, (1 - open) * 0.5 - o.nod);
        if (crowned && open > 0.55) crowned.lashes(X, yaw, Q, c);
      }
      c.restore();
    }
    /* fringe and side locks from the painting, wrapped round the head */
    if (crowned) !shell && crowned.fringe(c, yaw, flow);
    else if (C > -0.55) {
      const hy = yaw * mix(0.72, 1, sm((abs(yaw) - 0.9) / 0.9)),
        brim = x => 0.026 * x * x;
      c.save();
      c.transform(1, 0, flow * 0.025, 1, 0, 0);
      c.fillStyle = HAIR2;
      wrap(c, 'hair', -0.2, 13.3, mix(13.3, 10.8, abs(S)), hy, S * 0.8, (a, b, x) => {
        const m = (a + b) / 2;
        if (abs(x) < 10.6 && abs(m) < 10.4) c.fillRect(a - 0.05, -10.3 + brim(m), b - a + 0.1, 2);
        return brim(m) - brim(x);
      });
      c.restore();
    }
    if (shell) {
      const far = q => cos(yaw + (q * PI) / 2);
      for (const q of [-1, 1]) if (abs(far(q)) < 0.3 && C < -0.8) ear(q);
      hairShell(c, yaw, flow, up);
      for (const q of [-1, 1]) if (far(q) >= 0.3) ear(q);
      if (crowned) crowned.hairBehind(c, yaw, flow);
    } else
      for (const q of [-1, 1]) {
        const v = cos(yaw + (q * PI) / 2);
        if ((v > 0.12 || (v >= -0.12 && C > 0.9)) && C > -0.86) ear(q);
      }
    hatSway(c);
    if (crowned) crowned.hat(c, yaw, above, () => hatBehind(c, S));
    else if (above) hatBehind(c, S);
    else spr(c, 'hatFront');
    c.restore();
  }
  /* the watering can, its handle at 0, 0, its spout to the right */
  function tin(c) {
    const TIN = '#2f8f8b',
      outline = (w, col) => {
        c.lineWidth = w;
        c.strokeStyle = col;
        c.stroke();
      };
    c.beginPath(); // the handle he holds, over the top
    c.moveTo(-5.4, 6.4);
    c.bezierCurveTo(-5.6, -0.8, 5.4, -0.8, 5.4, 6.4);
    outline(2.6, LINE);
    outline(1.4, TIN);
    c.beginPath(); // spout, with a wider mouth
    c.moveTo(5.6, 11.2);
    c.lineTo(14.4, 3.4);
    c.lineTo(14, 0.6);
    c.lineTo(19.4, 5);
    c.lineTo(16.6, 5.2);
    c.lineTo(6.4, 15.4);
    c.closePath();
    outline(LW * 2, LINE);
    c.fillStyle = TIN;
    c.fill();
    const can = () => {
      c.beginPath();
      c.moveTo(-6, 5.6);
      c.quadraticCurveTo(0, 4.6, 6, 5.6);
      c.lineTo(7, 15.6);
      c.quadraticCurveTo(0, 17.4, -7, 15.6);
      c.closePath();
    };
    can();
    outline(LW * 2, LINE);
    c.fill();
    c.save();
    can();
    c.clip();
    c.fillStyle = '#1f6a6b';
    c.fillRect(-8, 4, 4, 14);
    c.fillStyle = '#7fd0c4';
    c.fillRect(2.6, 4, 1.7, 14);
    c.restore();
  }
  function prop(c, H, S) {
    const h = H[near()],
      d = S < 0 ? -1 : 1,
      t = s.pt;
    c.save();
    c.lineJoin = c.lineCap = 'round';
    c.strokeStyle = LINE;
    if (s.prop === 'spoon' && t > 0.08 && t < 0.92) {
      c.translate(h[0], h[1]);
      c.lineWidth = 3.4;
      c.beginPath();
      c.moveTo(0, -5);
      c.lineTo(d * 2, 7);
      c.stroke();
      c.strokeStyle = '#c98b4a';
      c.lineWidth = 1.7;
      c.stroke();
    }
    if (s.prop === 'can' && t > 0.06 && t < 0.95) {
      const to = s.aim || { x: 30 * d, u: 47 },
        up = to.u > 84,
        a = (up ? -0.12 : 0.55) * sm((t - 0.2) / 0.14) * (1 - sm((t - 0.8) / 0.12)),
        pour = t > 0.32 && t < 0.82;
      c.translate(h[0], h[1] - 2);
      c.scale(d, 1);
      s.mouth = null;
      if (pour) {
        // the water leaves the mouth of the can and lands on the plant, wherever that is
        const x0 = 17.5 * cos(a) - 3.5 * sin(a),
          y0 = 17.5 * sin(a) + 3.5 * cos(a),
          x1 = (to.x - h[0]) * d,
          y1 = -to.u - h[1] + 2,
          top = up ? 14 : 0;
        s.mouth = [h[0] + d * x0, -(h[1] - 2 + y0)]; // of the can, across and up
        for (const j of [-1, 0, 1, 2]) {
          // three threads of water, and a glint running down the middle one
          c.strokeStyle = j > 1 ? '#fff' : '#a9e0f8';
          c.lineWidth = j > 1 ? 0.7 : 1;
          c.globalAlpha = j > 1 ? 0.9 : 0.75;
          c.setLineDash(j > 1 ? [4, 7] : []);
          c.lineDashOffset = -s.t * 80;
          c.beginPath();
          c.moveTo(x0, y0 + (j % 2) * 0.9);
          for (let i = 1; i <= 8; i++) {
            const k = i / 8;
            c.lineTo(mix(x0, x1 + (j % 2) * 2.2, k), mix(y0, y1, up ? k : k ** 1.8) - top * 4 * k * (1 - k));
          }
          c.stroke();
        }
        c.setLineDash([]);
        c.lineWidth = 0.9;
        for (let i = 0; i < 4; i++) {
          const k = (s.t * 3 + i / 4) % 1,
            q = (i - 1.5) * 3;
          c.globalAlpha = 1 - k;
          c.beginPath();
          c.arc(x1 + q * (0.6 + k), y1 - 5 * k * (1 - k) * 3, 0.8, 0, 7);
          c.stroke();
        }
        c.globalAlpha = 1;
      }
      c.rotate(a);
      tin(c);
    }
    if (s.prop === 'rod' && s.rod) {
      const h = H[near()],
        { lean, bend, long } = s.rod,
        stick = (w, col, from, to) => {
          c.beginPath();
          for (let i = 0; i <= 8; i++) {
            const k = from + ((to - from) * i) / 8,
              a = lean + bend * 0.55 * max(0, k) * k;
            c.lineTo(sin(a) * long * k, -cos(a) * long * k);
          }
          c.lineWidth = w;
          c.strokeStyle = col;
          c.stroke();
        };
      c.save();
      c.translate(h[0], h[1]);
      c.scale(d, 1);
      c.lineCap = 'round';
      stick(4, LINE, -0.24, 0.5);
      stick(2.8, LINE, 0.5, 1);
      stick(2.2, '#b9793f', -0.05, 0.5);
      stick(1.3, '#d9a05f', 0.5, 1);
      stick(3.1, '#e2b87c', -0.23, 0.04);
      c.restore();
    }
    if (s.prop === 'axe' && s.axe) {
      const knock = cur?.name === 'mend',
        h = H[knock ? near() : 1 - near()],
        k = knock ? sm(t / 0.1) * (1 - sm((t - 0.9) / 0.1)) : 1;
      c.translate(h[0], h[1]);
      c.scale(d, 1);
      c.rotate((knock ? knockAt(t) : swingAt(t)).a - PI / 2);
      if (knock) c.scale(k * 0.94, -k * 0.94); // the blunt side looks down
      c.translate(knock ? -9 : -7, 0);
      s.axe(c);
    }
    if (s.prop === 'carry' || (s.prop === 'gift' && s.show && t < 0.6)) {
      c.translate((H[0][0] + H[1][0]) / 2 + d * 1.5, (H[0][1] + H[1][1]) / 2 - 5.5);
      (s.carry || s.show)(c, 17);
    }
    if (s.prop === 'find' && s.show && t > 0.42 && t < 0.93) {
      c.translate((H[0][0] + H[1][0]) / 2 + d * 2, (H[0][1] + H[1][1]) / 2 - 4);
      s.show(c, 15);
    }
    if (s.prop === 'line' && t > 0.04 && t < 0.94) {
      // the rope runs through both hands, and what is hauled in hangs in a growing coil
      const [a, b] = [H[near()], H[1 - near()]].sort((p, q) => (p[0] - q[0]) * d),
        n = t < 0.18 ? 3 : t < 0.36 ? 1 : 1 + ((t - 0.36) / 0.58) * 2.6,
        rope = f => {
          for (const [w, col] of [
            [2.5, LINE],
            [1.3, '#e3cc94'],
          ]) {
            c.beginPath();
            f();
            c.lineWidth = w;
            c.strokeStyle = col;
            c.stroke();
          }
        },
        k = t < 0.2 ? H[1 - near()] : a;
      for (let i = 0; i < n; i++)
        rope(() => c.ellipse(k[0] + (i - n / 2) * 1.1, k[1] + 7.5, 3.4 + i * 0.35, 7 + i * 0.5, 0.12 * (i - 1), 0, 7));
      rope(() => {
        c.moveTo(a[0], a[1]);
        c.quadraticCurveTo((a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 2.5, b[0], b[1]);
      });
      if (t < 0.17) {
        // the hook itself, until it flies
        const e = H[near()];
        rope(() => {
          c.moveTo(e[0], e[1]);
          c.lineTo(e[0] - d * 1.5, e[1] + 6);
        });
        c.strokeStyle = LINE;
        c.lineWidth = 2;
        c.beginPath();
        c.arc(e[0] - d * 1.5, e[1] + 8.4, 2.4, -PI / 2, PI * 0.8);
        c.stroke();
      }
    }
    c.restore();
  }
  return {
    update,
    draw,
    setArt,
    dress,
    act,
    dip() {
      squash.v -= 150;
    },
    busy,
    cancel: () => (cur = null),
    get acting() {
      return !!cur;
    },
    /* how far along it is, 0 to 1 */
    get along() {
      return cur ? cur.t : 0;
    },
    get doing() {
      return cur ? cur.name : '';
    },
    get kind() {
      return s.last;
    },
    s,
    get pose() {
      return pose;
    },
    ACTS,
  };
};
const HERO = makeFigure(HERO_ART);
