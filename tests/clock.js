/* The clock of a page under test. The game is not changed and knows nothing of it: before the page begins, its four doors to the time
   (requestAnimationFrame, setTimeout and setInterval, performance.now) are led here.
   Between two steps of a test the world runs as fast as the wall clock, as for a player. While a test waits, it runs as fast as it can be
   worked out, picture after picture of a sixtieth of a second: every frame is lived through, only nobody waits for it. So "wait 2000" means two
   seconds of the game, also on a busy computer.
   REAL=1 in front of a command leaves the clock out: everything in real time, as before. */
'use strict';
function install(how) {
  const STEP = 1000 / 60,
    real = { raf: window.requestAnimationFrame.bind(window), now: performance.now.bind(performance) },
    door = new MessageChannel(),
    rest = []; // who waits for the browser to have its turn: pictures, messages, painting
  door.port1.onmessage = () => rest.shift()?.();
  const breathe = () => new Promise(f => (rest.push(f), door.port2.postMessage(0)));
  let now = how?.start ?? real.now(),
    last = real.now(),
    id = 0,
    frames = new Map(),
    hurry = 0;
  const timers = new Map();
  const report = e => window.reportError(e); // an error stays an error of the page, and the others go on
  window.requestAnimationFrame = f => (frames.set(++id, f), id);
  window.cancelAnimationFrame = n => void frames.delete(n);
  const later = (f, ms, every, a) => {
    ms = Math.max(+ms || 0, every ? 4 : 0);
    timers.set(++id, {
      at: now + ms,
      ms: every ? ms : 0,
      f: typeof f === 'function' ? () => f(...a) : () => (0, eval)(f),
      n: id,
    });
    return id;
  };
  window.setTimeout = (f, ms, ...a) => later(f, ms, false, a);
  window.setInterval = (f, ms, ...a) => later(f, ms, true, a);
  window.clearTimeout = window.clearInterval = n => void timers.delete(n);
  performance.now = () => now;
  function step(ms) {
    const end = now + ms;
    for (let guard = 0; guard < 1000; guard++) {
      let q = null;
      for (const t of timers.values()) if (t.at <= end && (!q || t.at < q.at || (t.at === q.at && t.n < q.n))) q = t;
      if (!q) break;
      now = Math.max(now, q.at);
      if (q.ms) q.at = now + q.ms;
      else timers.delete(q.n);
      try {
        q.f();
      } catch (e) {
        report(e);
      }
    }
    now = end;
    const L = frames;
    frames = new Map();
    for (const f of L.values())
      try {
        f(now);
      } catch (e) {
        report(e);
      }
  }
  /* run ahead until done() or for so many milliseconds of the game. The browser gets its turn every few milliseconds, so that pictures arrive */
  async function run(ms, done, show = true) {
    const end = now + ms,
      every = window.paintEvery;
    let began = real.now(),
      styled = now;
    /* what the style sheet moves goes along: a page unfolding, a sign fading */
    const style = () => {
      for (const q of document.getAnimations())
        if (q.playState === 'running' && q.currentTime != null) q.currentTime = +q.currentTime + now - styled;
      styled = now;
    };
    hurry++;
    if (every !== 1) window.paintEvery = Math.max(every || 1, 60); // 1: a test that looks at every picture
    try {
      while (now < end - 0.01) {
        if (show && end - now <= STEP) window.paintEvery = 1; // what the test looks at next is painted as it is now
        step(Math.min(STEP, end - now));
        await null; // what was promised in this picture happens before the next
        if (done?.()) return true;
        if (real.now() - began > 10) {
          style();
          await breathe();
          began = real.now();
        }
      }
    } finally {
      style();
      window.paintEvery = every;
      hurry--;
      last = real.now();
    }
    return false;
  }
  /* a finger or a key needs a moment of the browser until it reaches the page. It arrives first (felt, arrived: tests/helpers.js), then the world runs ahead */
  const arrived = async () => {
    for (let i = 0; i < 2; i++) await new Promise(real.raf);
  };
  const heard = {};
  for (const k of ['pointerdown', 'pointerup', 'keydown', 'keyup']) {
    heard[k] = 0;
    window.addEventListener(k, () => heard[k]++, true);
  }
  window.CLOCK = {
    heard,
    asleep: false, // the wall clock moves nothing: only run() does
    touch: false, // between down and up of a tap the world holds its breath
    /* the test pressed something: wait until the page has felt it */
    async felt(k, n) {
      for (let i = 0; i < 120 && heard[k] <= n; i++) await new Promise(real.raf);
      this.touch = false;
    },
    run,
    arrived,
    /* go on in steps of ms while more() says so, at most n times */
    async steps(ms, n, more) {
      for (let i = 0; i < n; i++) {
        await run(ms, null, false);
        if (!more()) break;
      }
      await run(STEP);
    },
    /* true as soon as f says so. When the time of the game is over, the wall clock goes on to the same length: what f waits for may be on its way over the network */
    async until(f, a, ms) {
      const start = real.now();
      let yes = false;
      const look = () => (yes = f(a));
      if (await look()) return true;
      if (await run(ms, () => (look(), yes && typeof yes.then !== 'function'))) return true;
      while (real.now() - start < ms) {
        await new Promise(real.raf);
        if (await look()) return true;
      }
      return false;
    },
  };
  /* nobody waits: as fast as the wall clock */
  (function live() {
    real.raf(live);
    const t = real.now(),
      gone = CLOCK.touch ? 1 : Math.min(t - last, 40); // a computer that is busy elsewhere is no reason for the world to leap, or for a tap to become a long press
    last = t;
    if (!hurry && !(how?.still && window.CLOCK.asleep)) step(gone);
  })();
}
module.exports = { install };
