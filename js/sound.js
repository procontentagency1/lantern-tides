/* Every sound, made in code: no files to load. A sound is a row in SOUNDS: how loud, how much it varies, how much of the room answers, and its layers.
   A layer is a note or a breath (soft noise); a new sound is a new row. lab/sound.html plays them one by one.
   SOUND.play(name, { pitch, vol, pan }) for something that happens; SOUND.mood({...}) every frame for the sea, the engine, gulls, and crickets.
   The rules, after Ardy heard the first version as a broken radio (docs/CODE.md): notes lead and noise only colours them, nothing begins at once,
   little above 2.5 kHz, no saws, and nothing that hisses on and on. tests/sound.test.js measures them. */
'use strict';
const SOUND = (() => {
  /* note: pitch from -> to (Hz), seconds, loudness, after how many seconds, seconds to swell. Always a sine */
  const note = (a, b, d, v, at = 0, up = 0.012) => ({ w: 1, a, b, d, v, at, up });
  /* breath: soft noise below a pitch that moves from -> to */
  const breath = (a, b, d, v, at = 0, up = 0.03) => ({ a, b, d, v, at, up });
  /* a wooden bar struck with felt, and a small bell */
  const bar = (p, d, v, at = 0) => [note(p, p, d, v, at), note(p * 2, p * 2, d * 0.4, v * 0.16, at)];
  const bell = (p, d, v, at = 0) => [
    note(p, p, d, v, at, 0.016),
    note(p * 2, p * 2, d * 0.6, v * 0.2, at, 0.02),
    note(p * 1.003, p * 1.003, d, v * 0.35, at, 0.03),
  ];
  const again = (n, gap, f) => Array.from({ length: n }, (_, i) => f(i * gap, i)).flat();

  /* v: loudness; vary: how far the pitch may wander each time (0.1 = 10 %); room: how much the room answers (0.15 if nothing is said).
     What is heard all the time (steps, taps) is the quietest */
  const SOUNDS = {
    /* --- his feet --- */
    step_wood: { v: 0.17, vary: 0.09, L: [note(300, 205, 0.1, 0.8), breath(620, 260, 0.09, 0.5, 0, 0.012)] },
    step_floor: { v: 0.13, vary: 0.09, L: [note(255, 180, 0.11, 0.8), breath(480, 220, 0.09, 0.5, 0, 0.012)] },
    step_stone: { v: 0.14, vary: 0.08, L: [note(400, 290, 0.07, 0.7), breath(900, 420, 0.07, 0.5, 0, 0.01)] },
    step_sand: { v: 0.16, vary: 0.12, L: [breath(850, 380, 0.17, 0.9, 0, 0.045)] },
    rung: { v: 0.17, vary: 0.05, L: [...bar(330, 0.13, 0.8), breath(600, 300, 0.07, 0.3)] },
    jump: { v: 0.13, vary: 0.06, L: [note(240, 370, 0.16, 0.6, 0, 0.04), breath(400, 850, 0.18, 0.5, 0, 0.07)] },
    land: { v: 0.24, vary: 0.07, L: [note(210, 120, 0.16, 0.9), breath(480, 190, 0.15, 0.7, 0, 0.012)] },
    /* --- work --- */
    cast: { v: 0.24, vary: 0.05, L: [breath(350, 1150, 0.36, 0.9, 0, 0.17), note(260, 420, 0.3, 0.25, 0, 0.14)] },
    snag: { v: 0.24, vary: 0.04, L: [...bar(196, 0.24, 0.8), ...bar(294, 0.2, 0.4, 0.02)] },
    reel: { v: 0.16, vary: 0.04, L: again(6, 0.085, (t, i) => bar(392 + i * 28, 0.07, 0.55, t)) },
    splash: {
      v: 0.26,
      vary: 0.1,
      L: [
        breath(950, 260, 0.48, 0.9, 0, 0.035),
        note(300, 520, 0.12, 0.4, 0.06, 0.03),
        note(390, 640, 0.11, 0.3, 0.17, 0.03),
      ],
    },
    pour: {
      v: 0.21,
      vary: 0.06,
      L: [
        breath(650, 900, 0.74, 0.5, 0, 0.16),
        ...again(7, 0.082, (t, i) => [
          note(400 + ((i * 137) % 220), 560 + ((i * 137) % 220), 0.09, 0.32, t + 0.05, 0.025),
        ]),
      ],
    },
    tug: { v: 0.2, vary: 0.07, L: [breath(380, 750, 0.26, 0.8, 0, 0.1), note(170, 230, 0.24, 0.5, 0, 0.09)] },
    pull: { v: 0.28, vary: 0.02, L: [note(210, 440, 0.13, 0.8, 0, 0.018), breath(620, 260, 0.13, 0.5, 0, 0.015)] },
    sow: {
      v: 0.2,
      vary: 0.08,
      L: [breath(560, 230, 0.14, 0.8), breath(500, 210, 0.13, 0.7, 0.13), note(230, 165, 0.12, 0.6, 0.13)],
    },
    pick: { v: 0.22, vary: 0.06, L: [breath(900, 420, 0.13, 0.6), note(300, 440, 0.12, 0.7, 0.03, 0.02)] },
    stir: {
      v: 0.17,
      vary: 0.05,
      L: again(5, 0.24, (t, i) => [
        breath(420 + (i % 2) * 140, 560, 0.26, 0.8, t, 0.1),
        note(262 + i * 22, 330 + i * 24, 0.12, 0.3, t + 0.09, 0.04),
      ]),
    },
    tarp: {
      v: 0.28,
      vary: 0.04,
      L: [
        breath(300, 900, 0.62, 0.9, 0, 0.26),
        breath(560, 180, 0.42, 0.6, 0.5, 0.05),
        note(190, 110, 0.28, 0.6, 0.52),
      ],
    },
    chop: {
      v: 0.27,
      vary: 0.06,
      L: [note(235, 120, 0.12, 0.9), ...bar(392, 0.07, 0.35), breath(760, 300, 0.1, 0.6, 0, 0.01)],
    },
    crack: { v: 0.26, vary: 0.04, L: again(5, 0.11, (t, i) => [note(330 - i * 26, 210 - i * 18, 0.06, 0.5, t + (i % 2) * 0.03), breath(700, 420, 0.07, 0.35, t)]) }, // prettier-ignore
    timber: {
      v: 0.3,
      vary: 0.03,
      L: [note(120, 62, 0.42, 0.9), breath(420, 150, 0.7, 0.9, 0, 0.03), breath(980, 520, 0.8, 0.35, 0.05, 0.08)],
    },
    peck: { v: 0.12, vary: 0.05, room: 0.3, L: again(6, 0.055, t => note(620, 520, 0.03, 0.6, t)) },
    /* --- what things are made of: heard as they land in his bag --- */
    wood: { v: 0.26, vary: 0.03, L: [...bar(330, 0.16, 0.8), ...bar(262, 0.13, 0.3, 0.07)] },
    leaf: { v: 0.22, vary: 0.05, L: [breath(850, 420, 0.17, 0.6), note(370, 470, 0.14, 0.55, 0.02, 0.025)] },
    metal: { v: 0.16, vary: 0.02, L: [...bell(784, 0.42, 0.6), ...bell(1175, 0.3, 0.2, 0.01)] },
    glass: { v: 0.17, vary: 0.01, room: 0.3, L: [...bell(1047, 0.7, 0.55), ...bell(1319, 0.6, 0.35, 0.09)] },
    shell: { v: 0.2, vary: 0.03, L: [...bar(588, 0.09, 0.7), ...bar(698, 0.11, 0.6, 0.075)] },
    soft: { v: 0.22, vary: 0.04, L: [note(290, 430, 0.13, 0.9, 0, 0.02)] },
    crop: { v: 0.25, vary: 0, room: 0.22, L: bar(523.25, 0.42, 0.8) },
    dish: {
      v: 0.22,
      vary: 0,
      room: 0.28,
      L: [...bar(392, 0.45, 0.6), ...bar(523.25, 0.45, 0.6, 0.12), ...bell(659.25, 0.8, 0.5, 0.24)],
    },
    eat: { v: 0.19, vary: 0.04, L: again(3, 0.17, (t, i) => [note(270 + i * 40, 350 + i * 45, 0.11, 0.6, t, 0.025), breath(620, 330, 0.1, 0.4, t)]) }, // prettier-ignore
    /* --- the house --- */
    puff: { v: 0.18, vary: 0.05, L: [breath(300, 520, 0.4, 0.8, 0, 0.12), note(196, 262, 0.22, 0.4, 0.04, 0.05)] },
    door_open: {
      v: 0.22,
      vary: 0.04,
      L: [...bar(440, 0.06, 0.4), note(175, 235, 0.34, 0.45, 0.08, 0.14), breath(330, 520, 0.36, 0.6, 0.08, 0.15)],
    },
    door_shut: { v: 0.26, vary: 0.04, L: [note(205, 130, 0.18, 0.9), breath(420, 170, 0.17, 0.7, 0, 0.012)] },
    drawer: { v: 0.2, vary: 0.05, L: [breath(330, 620, 0.26, 0.8, 0, 0.11), ...bar(247, 0.12, 0.6, 0.23)] },
    lamp_on: { v: 0.15, vary: 0.01, room: 0.25, L: [note(392, 392, 0.24, 0.5, 0, 0.02), note(587, 587, 0.34, 0.5, 0.08, 0.03)] }, // prettier-ignore
    lamp_off: { v: 0.14, vary: 0.01, room: 0.25, L: [note(494, 494, 0.2, 0.5, 0, 0.02), note(330, 330, 0.3, 0.5, 0.08, 0.03)] }, // prettier-ignore
    chair: { v: 0.18, vary: 0.05, L: [note(215, 165, 0.17, 0.7, 0, 0.03), breath(400, 200, 0.16, 0.6)] },
    bed: { v: 0.22, vary: 0.03, L: [breath(520, 220, 0.5, 0.9, 0, 0.16), breath(420, 180, 0.4, 0.6, 0.36, 0.12)] },
    /* --- good news --- */
    coin: { v: 0.18, vary: 0.005, room: 0.25, L: [...bell(784, 0.24, 0.55), ...bell(1047, 0.5, 0.6, 0.085)] },
    goal: {
      v: 0.2,
      vary: 0,
      room: 0.35,
      L: [
        ...bar(392, 0.6, 0.55),
        ...bar(523.25, 0.6, 0.55, 0.14),
        ...bar(659.25, 0.6, 0.5, 0.28),
        ...bell(784, 1.2, 0.5, 0.42),
      ],
    },
    morning: {
      v: 0.18,
      vary: 0,
      room: 0.4,
      L: [...bell(262, 1.5, 0.6), ...bell(392, 1.5, 0.5, 0.32), ...bell(523.25, 1.7, 0.45, 0.64)],
    },
    horn: {
      v: 0.2,
      vary: 0.01,
      room: 0.4,
      L: [note(147, 147, 1.1, 0.7, 0, 0.14), note(220, 220, 1.1, 0.4, 0, 0.16), note(294, 294, 1, 0.2, 0.03, 0.18)],
    },
    gust: { v: 0.2, vary: 0.04, room: 0.3, L: [breath(300, 900, 0.7, 0.9, 0, 0.2), note(120, 95, 0.12, 0.5, 0.1)] },
    chime: { v: 0.17, vary: 0, room: 0.4, L: [...bell(523.25, 1, 0.6), ...bar(261.6, 0.3, 0.25)] },
    shutter: { v: 0.17, vary: 0.02, L: [...bar(520, 0.05, 0.6), breath(700, 420, 0.07, 0.5, 0.02), ...bar(390, 0.06, 0.6, 0.1)] }, // prettier-ignore
    arrive: { v: 0.18, vary: 0, room: 0.4, L: [...bell(523.25, 1.1, 0.6), ...bell(392, 1.4, 0.6, 0.42)] },
    page: { v: 0.15, vary: 0.07, L: [breath(480, 1000, 0.2, 0.8, 0, 0.09), breath(850, 420, 0.16, 0.5, 0.15, 0.04)] },
    tap: { v: 0.12, vary: 0.03, L: bar(392, 0.09, 0.7) },
    /* --- Pip --- */
    pip_step: { v: 0.055, vary: 0.14, L: bar(620, 0.045, 0.7) },
    pip_click: { v: 0.17, vary: 0.03, L: again(2, 0.12, (t, i) => bar(740 + i * 140, 0.08, 0.65, t)) },
    pip_sad: { v: 0.16, vary: 0.03, L: [note(520, 370, 0.26, 0.6, 0, 0.04)] },
    pip_lamp: {
      v: 0.19,
      vary: 0,
      room: 0.4,
      L: [...bell(523.25, 1.1, 0.4, 0.05), ...bell(659.25, 1.2, 0.4, 0.34), ...bell(988, 1.5, 0.3, 0.68)],
    },
    /* --- Wren's cat --- */
    mew: {
      v: 0.12,
      vary: 0.05,
      L: [
        note(520, 700, 0.12, 0.5, 0, 0.04),
        note(700, 470, 0.26, 0.6, 0.1, 0.05),
        note(1400, 940, 0.24, 0.1, 0.1, 0.05),
      ],
    },
    purr: {
      v: 0.13,
      vary: 0.04,
      L: again(9, 0.075, (t, i) => [
        note(96, 82, 0.06, 0.5 + 0.3 * Math.sin(i / 2.6), t, 0.02),
        breath(260, 180, 0.06, 0.4, t, 0.02),
      ]),
    },
    /* --- the Puffhen --- */
    cluck: { v: 0.13, vary: 0.08, L: [note(430, 610, 0.07, 0.5, 0, 0.02), note(520, 440, 0.11, 0.6, 0.11, 0.025)] },
    coo: {
      v: 0.15,
      vary: 0.05,
      room: 0.25,
      L: again(3, 0.13, (t, i) => [note(392 + i * 40, 440 + i * 40, 0.16, 0.6, t, 0.05)]),
    },
    scratch: {
      v: 0.24,
      vary: 0.08,
      L: again(5, 0.11, (t, i) => [
        breath(820 + (i % 2) * 200, 520, 0.09, 0.9, t + (i > 2 ? 0.18 : 0), 0.03),
        note(330, 290, 0.07, 0.25, t + (i > 2 ? 0.18 : 0), 0.02),
      ]),
    },
    pot: { v: 0.24, vary: 0.02, room: 0.22, L: [...bar(440, 0.2, 0.7), ...bar(349, 0.18, 0.5, 0.2)] },
    /* --- heard from far away, now and then --- */
    gull: {
      v: 0.05,
      vary: 0.08,
      room: 0.7,
      L: again(2, 0.42, (t, i) => [note(820 - i * 70, 1060 - i * 90, 0.13, 0.5, t, 0.05), note(1060 - i * 90, 740, 0.28, 0.5, t + 0.1, 0.06)]), // prettier-ignore
    },
    cricket: { v: 0.014, vary: 0.02, room: 0.5, L: again(3, 0.07, t => [note(2350, 2330, 0.06, 0.8, t, 0.022)]) },
    dolphin: { v: 0.1, vary: 0.06, room: 0.4, L: again(3, 0.13, (t, i) => [note(880 + i * 90, 1250 + i * 110, 0.11, 0.6, t, 0.03)]) }, // prettier-ignore
    lap: {
      v: 0.12,
      vary: 0.14,
      room: 0.3,
      L: [breath(260, 480, 0.7, 0.8, 0, 0.32), note(270, 350, 0.16, 0.25, 0.3, 0.06), note(330, 420, 0.14, 0.16, 0.5, 0.05)], // prettier-ignore
    },
  };

  const LEVELS = { full: 1, soft: 0.45, off: 0 },
    MASTER = 0.9,
    TAIL = 0.9, // seconds the room goes on
    LONGEST = s => Math.max(...SOUNDS[s].L.map(l => l.at + l.d)) + TAIL,
    has = typeof AudioContext === 'function' || typeof webkitAudioContext === 'function';
  let ac = null,
    out = null,
    hall = null,
    sea = null,
    level = 'full';

  /* noise without its hiss: every sample leans on the ones before it, and its end runs into its beginning */
  const made = new WeakMap();
  function noise(ac) {
    if (!made.has(ac)) {
      const n = ac.sampleRate * 5,
        join = ac.sampleRate >> 1,
        b = ac.createBuffer(1, n, ac.sampleRate),
        d = b.getChannelData(0),
        raw = new Float32Array(n + join);
      for (let i = 0, l = 0; i < raw.length; i++) raw[i] = 2.6 * (l += 0.06 * (Math.random() * 2 - 1 - l));
      d.set(raw.subarray(0, n));
      for (let i = 0; i < join; i++) {
        const k = i / join;
        d[i] = raw[i] * Math.sqrt(k) + raw[n + i] * Math.sqrt(1 - k);
      }
      made.set(ac, b);
    }
    return made.get(ac);
  }
  const low = (ac, f) => {
    const F = ac.createBiquadFilter();
    F.type = 'lowpass';
    F.Q.value = 0.5; // no peak: it only rounds off
    F.frequency.value = f;
    return F;
  };
  /* what every sound passes on its way out: a small wooden room that answers, and a filter that keeps all of it warm */
  function desk(ac, to) {
    const dry = ac.createGain(),
      room = ac.createConvolver(),
      warm = low(ac, 2600),
      n = (ac.sampleRate * TAIL) | 0,
      b = ac.createBuffer(2, n, ac.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const d = b.getChannelData(ch);
      for (let i = 0, l = 0; i < n; i++) {
        const t = i / n;
        l += (0.35 - 0.27 * t) * (Math.random() * 2 - 1 - l);
        d[i] = l * Math.min(1, i / 500) * (1 - t) ** 3.2;
      }
    }
    room.buffer = b;
    dry.connect(warm);
    room.connect(warm);
    warm.connect(to);
    return { dry, room };
  }
  function sing(ac, to, name, { pitch = 1, vol = 1, pan = 0, at = ac.currentTime } = {}) {
    const S = SOUNDS[name],
      p = pitch * (1 + (Math.random() * 2 - 1) * S.vary),
      G = ac.createGain(),
      wet = ac.createGain();
    G.gain.value = S.v * vol * (1 - S.vary * Math.random());
    wet.gain.value = S.room ?? 0.15;
    if (pan && ac.createStereoPanner) {
      const P = ac.createStereoPanner();
      P.pan.value = pan;
      G.connect(P).connect(to.dry);
    } else G.connect(to.dry);
    G.connect(wet).connect(to.room);
    let last = null;
    for (const l of S.L) {
      const t = at + l.at,
        up = Math.min(l.up, l.d * 0.6),
        g = ac.createGain();
      let n;
      /* in and out along a curve, never a step */
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(l.v, t + up);
      g.gain.setTargetAtTime(0, t + up, (l.d - up) / 4.2);
      if (l.w) {
        n = ac.createOscillator();
        n.frequency.setValueAtTime(l.a * p, t);
        n.frequency.exponentialRampToValueAtTime(l.b * p, t + l.d);
        n.connect(g);
        n.start(t);
      } else {
        const F = low(ac, l.a),
          F2 = low(ac, l.a);
        n = ac.createBufferSource();
        n.buffer = noise(ac);
        n.loop = true;
        for (const f of [F, F2]) {
          f.frequency.setValueAtTime(l.a * p, t);
          f.frequency.exponentialRampToValueAtTime(l.b * p, t + l.d);
        }
        n.connect(F).connect(F2).connect(g);
        n.start(t, Math.random() * 4);
      }
      n.stop(t + l.d * 1.5 + 0.05);
      g.connect(G);
      if (!last || t + l.d * 1.5 > last.t) last = { n, t: t + l.d * 1.5 };
    }
    last.n.onended = () => {
      G.disconnect();
      wet.disconnect();
    };
  }

  /* browsers allow sound only after a touch or a key, so the first one starts it */
  function wake() {
    if (!has || level === 'off') return;
    if (!ac) {
      try {
        ac = new (window.AudioContext || webkitAudioContext)();
      } catch {
        return;
      }
      /* only holds back when many things sound at once */
      const C = ac.createDynamicsCompressor();
      C.threshold.value = -10;
      C.knee.value = 20;
      C.ratio.value = 3;
      C.connect(ac.destination);
      out = ac.createGain();
      out.gain.value = MASTER * LEVELS[level];
      out.connect(C);
      hall = desk(ac, out);
      sea = water(ac, hall.dry);
    }
    if (ac.state !== 'running' && !document.hidden) ac.resume().catch(() => {});
  }
  /* the sea breathes: two swells of different length that come and go down to nothing, so it is never one long hiss.
     The engine is three low notes that beat softly against each other. mood() only turns them up and down */
  function water(ac, to) {
    const swells = [
      [0.093, 1, 0],
      [0.061, 0.8, 2.3],
    ].map(([often, k, late]) => {
      const s = ac.createBufferSource(),
        F = low(ac, 300),
        F2 = low(ac, 300),
        tide = ac.createGain(),
        g = ac.createGain(),
        wave = ac.createOscillator(),
        half = ac.createGain();
      s.buffer = noise(ac);
      s.loop = true;
      tide.gain.value = 0.5;
      half.gain.value = 0.5;
      g.gain.value = 0;
      wave.frequency.value = often;
      wave.connect(half).connect(tide.gain); // 0 to 1 and back
      s.connect(F).connect(F2).connect(tide).connect(g).connect(to);
      s.start(ac.currentTime, late);
      wave.start(ac.currentTime + late);
      return { F, F2, g, k };
    });
    const engine = ac.createGain(),
      hum = [1, 2.01, 3].map((k, i) => {
        const o = ac.createOscillator(),
          g = ac.createGain();
        o.frequency.value = 62 * k;
        g.gain.value = [0.6, 0.4, 0.14][i];
        o.connect(g).connect(engine);
        o.start();
        return { o, k };
      });
    engine.gain.value = 0;
    engine.connect(to);
    return { swells, hum, engine };
  }
  function weather(sea, t, { inside, speed }, slow = 0.8) {
    const set = (p, v) => p.setTargetAtTime(v, t, slow),
      f = inside ? 210 : 380 + 160 * speed;
    for (const w of sea.swells) {
      set(w.F.frequency, f);
      set(w.F2.frequency, f);
      set(w.g.gain, w.k * (0.12 + 0.03 * speed) * (inside ? 0.45 : 1));
    }
    for (const h of sea.hum) set(h.o.frequency, (58 + 16 * speed) * h.k);
    set(sea.engine.gain, speed > 0.02 ? (0.035 + 0.03 * speed) * (inside ? 0.6 : 1) : 0);
  }

  const lately = {}, // the same sound twice within a blink is one sound
    chance = {};
  const play = (name, o) => {
    if (!ac || ac.state !== 'running' || level === 'off') return;
    const t = ac.currentTime;
    if (t - (lately[name] ?? -1) < 0.035) return;
    lately[name] = t;
    sing(ac, hall, name, o);
  };
  /* inside: in a room; speed: 0 to 1; night: 0 to 1; shore: 0 at sea, 1 at a quay */
  function mood({ dt, inside, speed, night, shore }) {
    if (!sea || ac.state !== 'running') return;
    const far = inside ? 0.4 : 1;
    weather(sea, ac.currentTime, { inside, speed });
    const now = (name, every, o) => {
      chance[name] = (chance[name] ?? every * Math.random()) - dt;
      if (chance[name] > 0) return;
      chance[name] = every * (0.5 + Math.random());
      play(name, { pan: Math.random() * 1.4 - 0.7, ...o });
    };
    if (night < 0.4) now('gull', 32, { vol: (0.5 + 0.5 * Math.random()) * far * far });
    else if (shore > 0.05) now('cricket', 4.5, { vol: shore * far * (0.4 + 0.6 * Math.random()) });
    now('lap', 8, { vol: far });
  }
  function setLevel(k) {
    level = k in LEVELS ? k : 'full';
    if (out) out.gain.setTargetAtTime(MASTER * LEVELS[level], ac.currentTime, 0.03);
    if (level !== 'off') wake();
  }
  if (has) {
    for (const e of ['pointerdown', 'pointerup', 'keydown']) addEventListener(e, wake, true);
    document.addEventListener('visibilitychange', () => {
      if (!ac) return;
      if (document.hidden) ac.suspend().catch(() => {});
      else wake();
    });
  }
  /* one sound as numbers, for the test and the lab: no loudspeaker needed. The names in BEDS are what never stops: twenty seconds of it */
  const BEDS = { sea: { speed: 0 }, sailing: { speed: 0.8 }, 'sea from inside': { speed: 0, inside: true } };
  const record = async name => {
    const o = new OfflineAudioContext(1, Math.ceil((BEDS[name] ? 20 : LONGEST(name)) * 44100), 44100),
      g = o.createGain(),
      D = desk(o, g);
    g.gain.value = MASTER;
    g.connect(o.destination);
    if (BEDS[name]) weather(water(o, D.dry), 0, BEDS[name], 0.05);
    else sing(o, D, name, { at: 0 });
    return (await o.startRendering()).getChannelData(0);
  };
  return {
    SOUNDS,
    BEDS: Object.keys(BEDS),
    LEVELS: Object.keys(LEVELS),
    play,
    mood,
    setLevel,
    record,
    get level() {
      return level;
    },
    get running() {
      return !!ac && ac.state === 'running';
    },
  };
})();
/* five notes that always sound well together: each next one of a row is higher */
const SCALE = [0, 2, 4, 7, 9, 12, 14, 16].map(n => 2 ** (n / 12));
