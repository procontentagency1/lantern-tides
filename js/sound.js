/* Every sound, made in code: no files to load. A sound is a row in SOUNDS: how loud, how much it varies, and its layers.
   A layer is a tone or a hiss (noise through a filter); a new sound is a new row. lab/sound.html plays them one by one.
   SOUND.play(name, { pitch, vol, pan }) for something that happens; SOUND.mood({...}) every frame for the sea, the engine, gulls, and crickets. */
'use strict';
const SOUND = (() => {
  /* tone: shape, pitch from -> to (Hz), seconds, loudness, after how many seconds, seconds to swell */
  const tone = (w, a, b, d, v, at = 0, up = 0.004) => ({ w, a, b, d, v, at, up });
  /* hiss: filter, from -> to (Hz), seconds, loudness, after how many seconds, sharpness, seconds to swell */
  const hiss = (f, a, b, d, v, at = 0, q = 1, up = 0.003) => ({ f, a, b, d, v, at, q, up });
  const bell = (p, d, v, at = 0) => [
    tone('sine', p, p, d, v, at),
    tone('sine', p * 2.01, p * 2, d * 0.6, v * 0.35, at),
    tone('sine', p * 3.9, p * 3.9, d * 0.25, v * 0.14, at),
  ];
  const pluck = (p, d, v, at = 0) => [
    tone('triangle', p, p, d, v, at),
    tone('sine', p * 2, p * 2, d * 0.45, v * 0.3, at),
  ];
  const again = (n, gap, f) => Array.from({ length: n }, (_, i) => f(i * gap, i)).flat();

  /* v: loudness; vary: how far the pitch may wander each time (0.1 = 10 %) */
  const SOUNDS = {
    /* --- his feet --- */
    step_wood: { v: 0.34, vary: 0.13, L: [hiss('lowpass', 900, 260, 0.07, 0.9), tone('sine', 165, 92, 0.07, 0.6)] },
    step_floor: { v: 0.26, vary: 0.12, L: [hiss('lowpass', 620, 220, 0.07, 0.9), tone('sine', 140, 84, 0.08, 0.6)] },
    step_stone: {
      v: 0.3,
      vary: 0.12,
      L: [hiss('bandpass', 1900, 1100, 0.045, 0.9, 0, 1.2), tone('sine', 210, 120, 0.04, 0.35)],
    },
    step_sand: { v: 0.34, vary: 0.15, L: [hiss('bandpass', 1500, 900, 0.13, 0.7, 0, 0.7, 0.03)] },
    rung: { v: 0.3, vary: 0.08, L: [tone('triangle', 250, 190, 0.07, 0.7), hiss('bandpass', 1300, 800, 0.05, 0.6)] },
    jump: { v: 0.32, vary: 0.08, L: [hiss('bandpass', 500, 1300, 0.16, 0.8, 0, 0.8, 0.05)] },
    land: { v: 0.42, vary: 0.1, L: [hiss('lowpass', 700, 180, 0.12, 0.9), tone('sine', 130, 62, 0.13, 0.9)] },
    /* --- work --- */
    cast: { v: 0.44, vary: 0.06, L: [hiss('bandpass', 500, 2300, 0.32, 0.8, 0, 1.4, 0.14)] },
    snag: { v: 0.4, vary: 0.05, L: [...pluck(196, 0.16, 0.6), hiss('bandpass', 2600, 1600, 0.05, 0.7)] },
    reel: {
      v: 0.42,
      vary: 0.05,
      L: again(8, 0.062, (t, i) => [hiss('bandpass', 2100 + i * 90, 1500, 0.026, 0.9, t, 4)]),
    },
    splash: {
      v: 0.4,
      vary: 0.12,
      L: [
        hiss('lowpass', 2600, 420, 0.38, 0.9, 0, 0.7, 0.01),
        tone('sine', 330, 640, 0.09, 0.3, 0.05),
        tone('sine', 420, 780, 0.08, 0.22, 0.14),
      ],
    },
    pour: {
      v: 0.32,
      vary: 0.08,
      L: [
        hiss('bandpass', 1500, 2100, 0.62, 0.6, 0, 0.7, 0.09),
        ...again(7, 0.075, (t, i) => [
          tone('sine', 480 + ((i * 137) % 260), 760 + ((i * 91) % 300), 0.06, 0.24, t + 0.04),
        ]),
      ],
    },
    tug: {
      v: 0.5,
      vary: 0.1,
      L: [hiss('bandpass', 900, 1500, 0.2, 0.7, 0, 2, 0.08), hiss('bandpass', 700, 1200, 0.1, 0.6, 0.2, 2, 0.04)],
    },
    pull: { v: 0.46, vary: 0.03, L: [hiss('lowpass', 1000, 260, 0.1, 0.8), tone('sine', 190, 520, 0.09, 0.8)] },
    sow: {
      v: 0.32,
      vary: 0.12,
      L: [
        hiss('lowpass', 800, 240, 0.1, 0.9),
        hiss('lowpass', 700, 200, 0.09, 0.7, 0.11),
        tone('sine', 150, 90, 0.08, 0.4, 0.11),
      ],
    },
    pick: {
      v: 0.36,
      vary: 0.1,
      L: [hiss('bandpass', 2400, 1300, 0.11, 0.7, 0, 0.8, 0.02), tone('triangle', 300, 420, 0.06, 0.5, 0.03)],
    },
    stir: {
      v: 0.36,
      vary: 0.06,
      L: again(5, 0.24, (t, i) => [
        hiss('bandpass', 700 + (i % 2) * 260, 1000, 0.2, 0.7, t, 1.6, 0.08),
        tone('sine', 230 + i * 26, 300 + i * 30, 0.05, 0.22, t + 0.1),
      ]),
    },
    tarp: {
      v: 0.5,
      vary: 0.05,
      L: [
        hiss('bandpass', 420, 1700, 0.5, 0.9, 0, 0.6, 0.12),
        hiss('lowpass', 900, 200, 0.34, 0.7, 0.5),
        tone('sine', 110, 60, 0.2, 0.5, 0.52),
      ],
    },
    /* --- what things are made of: heard as they land in his bag --- */
    wood: {
      v: 0.4,
      vary: 0.05,
      L: [
        tone('triangle', 330, 300, 0.09, 0.8),
        tone('sine', 660, 600, 0.05, 0.4),
        hiss('bandpass', 1400, 900, 0.03, 0.6),
      ],
    },
    leaf: {
      v: 0.36,
      vary: 0.08,
      L: [hiss('bandpass', 1900, 900, 0.14, 0.8, 0, 0.8, 0.02), tone('sine', 360, 470, 0.09, 0.4, 0.02)],
    },
    metal: {
      v: 0.26,
      vary: 0.03,
      L: [
        tone('triangle', 1240, 1230, 0.3, 0.6),
        tone('sine', 1890, 1880, 0.22, 0.35),
        tone('sine', 3010, 3000, 0.1, 0.2),
      ],
    },
    glass: { v: 0.26, vary: 0.02, L: [...bell(1568, 0.6, 0.6), ...bell(2093, 0.5, 0.35, 0.07)] },
    shell: {
      v: 0.36,
      vary: 0.05,
      L: [
        tone('triangle', 840, 760, 0.05, 0.7),
        tone('triangle', 1010, 930, 0.05, 0.6, 0.06),
        hiss('bandpass', 3000, 2200, 0.03, 0.5),
      ],
    },
    soft: { v: 0.4, vary: 0.06, L: [tone('sine', 250, 460, 0.09, 0.9), hiss('lowpass', 900, 400, 0.05, 0.4)] },
    crop: { v: 0.36, vary: 0, L: [...pluck(523.25, 0.32, 0.8), hiss('bandpass', 1800, 1100, 0.04, 0.5)] },
    dish: {
      v: 0.34,
      vary: 0,
      L: [...pluck(392, 0.3, 0.6), ...pluck(523.25, 0.3, 0.6, 0.1), ...bell(784, 0.6, 0.5, 0.2)],
    },
    /* --- the house --- */
    door_open: {
      v: 0.62,
      vary: 0.05,
      L: [
        hiss('bandpass', 1900, 1500, 0.03, 0.9, 0, 3),
        hiss('bandpass', 1500, 1200, 0.03, 0.7, 0.09, 3),
        tone('sawtooth', 150, 215, 0.24, 0.07, 0.14, 0.08),
        hiss('lowpass', 420, 240, 0.26, 0.5, 0.14, 1, 0.08),
      ],
    },
    door_shut: {
      v: 0.42,
      vary: 0.05,
      L: [
        hiss('lowpass', 620, 160, 0.13, 0.9),
        tone('sine', 120, 70, 0.14, 0.9),
        hiss('bandpass', 1700, 1400, 0.03, 0.5, 0.05, 3),
      ],
    },
    drawer: {
      v: 0.32,
      vary: 0.06,
      L: [hiss('bandpass', 520, 800, 0.2, 0.8, 0, 1.2, 0.06), tone('triangle', 210, 170, 0.06, 0.6, 0.2)],
    },
    lamp_on: {
      v: 0.28,
      vary: 0.02,
      L: [hiss('bandpass', 2400, 1900, 0.025, 0.9, 0, 3), tone('sine', 440, 660, 0.2, 0.4, 0.03, 0.03)],
    },
    lamp_off: {
      v: 0.28,
      vary: 0.02,
      L: [hiss('bandpass', 2000, 1500, 0.025, 0.9, 0, 3), tone('sine', 520, 330, 0.16, 0.36, 0.02, 0.02)],
    },
    chair: {
      v: 0.6,
      vary: 0.07,
      L: [tone('sawtooth', 128, 104, 0.12, 0.09, 0, 0.03), hiss('lowpass', 520, 200, 0.12, 0.8)],
    },
    bed: {
      v: 0.5,
      vary: 0.04,
      L: [hiss('lowpass', 900, 260, 0.42, 0.9, 0, 0.6, 0.1), hiss('lowpass', 700, 200, 0.3, 0.6, 0.35, 0.6, 0.08)],
    },
    /* --- good news --- */
    coin: { v: 0.28, vary: 0.01, L: [...bell(1319, 0.16, 0.6), ...bell(1760, 0.42, 0.7, 0.07)] },
    goal: {
      v: 0.3,
      vary: 0,
      L: [
        ...pluck(523.25, 0.4, 0.6),
        ...pluck(659.25, 0.4, 0.6, 0.11),
        ...pluck(784, 0.4, 0.6, 0.22),
        ...bell(1046.5, 0.9, 0.5, 0.33),
      ],
    },
    morning: {
      v: 0.26,
      vary: 0,
      L: [...bell(392, 1.2, 0.6), ...bell(587.33, 1.2, 0.5, 0.26), ...bell(784, 1.5, 0.5, 0.52)],
    },
    page: {
      v: 0.42,
      vary: 0.1,
      L: [
        hiss('bandpass', 1400, 2700, 0.16, 0.7, 0, 0.7, 0.06),
        hiss('bandpass', 2300, 1200, 0.1, 0.5, 0.13, 0.7, 0.02),
      ],
    },
    tap: { v: 0.24, vary: 0.05, L: [tone('triangle', 420, 360, 0.045, 0.8), hiss('bandpass', 1600, 1100, 0.02, 0.6)] },
    /* --- Pip --- */
    pip_step: {
      v: 0.2,
      vary: 0.2,
      L: [hiss('bandpass', 3300, 2500, 0.018, 0.9, 0, 4), tone('triangle', 900, 700, 0.015, 0.4)],
    },
    pip_click: {
      v: 0.32,
      vary: 0.05,
      L: again(2, 0.11, t => [
        hiss('bandpass', 2700, 2100, 0.025, 0.9, t, 5),
        tone('triangle', 1320, 980, 0.03, 0.6, t),
      ]),
    },
    pip_sad: {
      v: 0.26,
      vary: 0.04,
      L: [hiss('bandpass', 1900, 1500, 0.03, 0.8, 0, 5), tone('triangle', 760, 480, 0.09, 0.4)],
    },
    pip_lamp: {
      v: 0.3,
      vary: 0,
      L: [...bell(659.25, 0.9, 0.4, 0.05), ...bell(987.77, 1.1, 0.4, 0.3), ...bell(1318.5, 1.5, 0.4, 0.62)],
    },
    scratch: {
      v: 0.75,
      vary: 0.12,
      L: again(5, 0.1, (t, i) => [
        hiss('bandpass', 2300 + (i % 2) * 500, 1500, 0.07, 0.8, t + (i > 2 ? 0.16 : 0), 3, 0.02),
      ]),
    },
    pot: {
      v: 0.42,
      vary: 0.03,
      L: [
        tone('triangle', 520, 470, 0.13, 0.7),
        tone('sine', 1040, 960, 0.08, 0.3),
        hiss('lowpass', 900, 300, 0.09, 0.7),
        tone('triangle', 410, 380, 0.12, 0.5, 0.2),
        hiss('lowpass', 700, 260, 0.09, 0.5, 0.2),
      ],
    },
    /* --- heard from far away, now and then --- */
    gull: {
      v: 0.22,
      vary: 0.12,
      L: again(3, 0.27, (t, i) => [
        tone('triangle', 1050 - i * 60, 1480 - i * 90, 0.09, 0.6, t, 0.03),
        tone('triangle', 1480 - i * 90, 900, 0.16, 0.6, t + 0.08, 0.02),
      ]),
    },
    cricket: {
      v: 0.05,
      vary: 0.04,
      L: again(2, 0.34, t => again(4, 0.045, u => [tone('sine', 4300, 4250, 0.032, 0.8, t + u, 0.008)])),
    },
    lap: {
      v: 0.32,
      vary: 0.2,
      L: [hiss('lowpass', 420, 900, 0.5, 0.8, 0, 0.8, 0.22), tone('sine', 190, 300, 0.12, 0.18, 0.3, 0.04)],
    },
  };

  const LEVELS = { full: 1, soft: 0.4, off: 0 },
    MASTER = 0.9,
    LONGEST = s => Math.max(...SOUNDS[s].L.map(l => l.at + l.d)) + 0.08,
    has = typeof AudioContext === 'function' || typeof webkitAudioContext === 'function';
  let ac = null,
    out = null,
    sea = null,
    level = 'full';

  const white = new WeakMap(); // one second of noise for each context
  function noise(ac) {
    if (!white.has(ac)) {
      const b = ac.createBuffer(1, ac.sampleRate, ac.sampleRate),
        d = b.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      white.set(ac, b);
    }
    return white.get(ac);
  }
  function sing(ac, to, name, { pitch = 1, vol = 1, pan = 0, at = ac.currentTime } = {}) {
    const S = SOUNDS[name],
      p = pitch * (1 + (Math.random() * 2 - 1) * S.vary),
      G = ac.createGain();
    G.gain.value = S.v * vol * (1 - S.vary * Math.random());
    if (pan && ac.createStereoPanner) {
      const P = ac.createStereoPanner();
      P.pan.value = pan;
      G.connect(P).connect(to);
    } else G.connect(to);
    let last = null;
    for (const l of S.L) {
      const t = at + l.at,
        g = ac.createGain();
      let n;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(l.v, t + Math.min(l.up, l.d * 0.6));
      g.gain.exponentialRampToValueAtTime(0.0008, t + l.d);
      if (l.w) {
        n = ac.createOscillator();
        n.type = l.w;
        n.frequency.setValueAtTime(l.a * p, t);
        n.frequency.exponentialRampToValueAtTime(l.b * p, t + l.d);
        n.connect(g);
        n.start(t);
      } else {
        const F = ac.createBiquadFilter();
        n = ac.createBufferSource();
        n.buffer = noise(ac);
        n.loop = true;
        F.type = l.f;
        F.Q.value = l.q;
        F.frequency.setValueAtTime(l.a * p, t);
        F.frequency.exponentialRampToValueAtTime(l.b * p, t + l.d);
        n.connect(F).connect(g);
        n.start(t, Math.random() * 0.9);
      }
      n.stop(t + l.d + 0.03);
      g.connect(G);
      if (!last || t + l.d > last.t) last = { n, t: t + l.d };
    }
    last.n.onended = () => G.disconnect();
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
      const C = ac.createDynamicsCompressor();
      C.threshold.value = -14;
      C.ratio.value = 4;
      C.connect(ac.destination);
      out = ac.createGain();
      out.gain.value = MASTER * LEVELS[level];
      out.connect(C);
      sea = water(ac, out);
    }
    if (ac.state !== 'running' && !document.hidden) ac.resume().catch(() => {});
  }
  /* the sea and the engine never stop; mood() only turns them up and down */
  function water(ac, to) {
    const bed = (loop, type, f, q) => {
      const s = ac.createBufferSource(),
        F = ac.createBiquadFilter(),
        g = ac.createGain();
      s.buffer = loop;
      s.loop = true;
      F.type = type;
      F.frequency.value = f;
      F.Q.value = q;
      g.gain.value = 0;
      s.connect(F).connect(g).connect(to);
      s.start();
      return { F, g };
    };
    /* deep noise, long enough that nobody hears it come round */
    const n = ac.sampleRate * 6,
      join = 9000,
      b = ac.createBuffer(1, n, ac.sampleRate),
      d = b.getChannelData(0),
      raw = new Float32Array(n + join);
    for (let i = 0, l = 0; i < raw.length; i++) raw[i] = 3.2 * (l = (l + 0.02 * (Math.random() * 2 - 1)) / 1.02);
    d.set(raw.subarray(0, n));
    for (let i = 0; i < join; i++) d[i] = (raw[i] * i + raw[n + i] * (join - i)) / join; // what follows its end is its beginning
    const swell = bed(b, 'lowpass', 700, 0.3),
      wave = ac.createOscillator(),
      deep = ac.createGain();
    wave.frequency.value = 0.11;
    deep.gain.value = 0;
    wave.connect(deep).connect(swell.g.gain);
    wave.start();
    const hum = ac.createOscillator(),
      beat = ac.createOscillator(),
      F = ac.createBiquadFilter(),
      g = ac.createGain(),
      throb = ac.createGain();
    hum.type = 'sawtooth';
    hum.frequency.value = 44;
    beat.frequency.value = 7;
    F.type = 'lowpass';
    F.frequency.value = 170;
    g.gain.value = throb.gain.value = 0;
    beat.connect(throb).connect(g.gain);
    hum.connect(F).connect(g).connect(to);
    hum.start();
    beat.start();
    return { swell, deep, hum, beat, engine: g, throb };
  }

  const lately = {}, // the same sound twice within a blink is one sound
    chance = {};
  const play = (name, o) => {
    if (!ac || ac.state !== 'running' || level === 'off') return;
    const t = ac.currentTime;
    if (t - (lately[name] ?? -1) < 0.035) return;
    lately[name] = t;
    sing(ac, out, name, o);
  };
  /* inside: in a room; speed: 0 to 1; night: 0 to 1; shore: 0 at sea, 1 at a quay */
  function mood({ dt, inside, speed, night, shore }) {
    if (!sea || ac.state !== 'running') return;
    const t = ac.currentTime,
      set = (p, v) => p.setTargetAtTime(v, t, 0.35),
      far = inside ? 0.45 : 1;
    set(sea.swell.F.frequency, inside ? 260 : 620 + 500 * speed);
    set(sea.swell.g.gain, (0.2 + 0.16 * speed) * far);
    set(sea.deep.gain, 0.09 * far);
    set(sea.hum.frequency, 38 + 20 * speed);
    set(sea.beat.frequency, 5 + 6 * speed);
    set(sea.engine.gain, speed > 0.02 ? (0.05 + 0.07 * speed) * (inside ? 0.6 : 1) : 0);
    set(sea.throb.gain, speed > 0.02 ? 0.03 : 0);
    const now = (name, every, o) => {
      chance[name] = (chance[name] ?? every * Math.random()) - dt;
      if (chance[name] > 0) return;
      chance[name] = every * (0.5 + Math.random());
      play(name, { pan: Math.random() * 1.4 - 0.7, ...o });
    };
    if (night < 0.4) now('gull', 15, { vol: (0.5 + 0.5 * Math.random()) * far * far });
    else if (shore > 0.05) now('cricket', 1.6, { vol: shore * far * (0.4 + 0.6 * Math.random()) });
    now('lap', 5.5, { vol: far });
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
  /* one sound as numbers, for the test and the lab: no loudspeaker needed */
  const record = async name => {
    const o = new OfflineAudioContext(1, Math.ceil(LONGEST(name) * 44100), 44100),
      g = o.createGain();
    g.gain.value = MASTER;
    g.connect(o.destination);
    sing(o, g, name, { at: 0 });
    return (await o.startRendering()).getChannelData(0);
  };
  return {
    SOUNDS,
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
