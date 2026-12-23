/* Swings: a board on two ropes under a branch. He sits down, the swing finds its own time, and a touch while it goes forward sends it higher.
   A place adds a row to SWING.L: { x, top: where the ropes are tied, seat: how high the board hangs, most: how far it goes }. Whoever sits on it: 'hero', or the id of somebody (js/people.js). */
'use strict';
const SWING = (() => {
  const L = [],
    G = 620, // how heavy it swings
    SOFT = 0.3, // how far it goes by itself
    MOST = 0.86;
  const add = q => (L.push({ a: 0, v: 0, who: '', best: 0, ...q }), L.at(-1)),
    mine = () => L.find(q => q.who === 'hero');
  const long = q => DECK - q.seat - q.top;
  function sit(q) {
    stopTrip();
    Object.assign(player, { x: q.x, dir: 1, vx: 0 });
    Object.assign(q, { who: 'hero', v: q.v + 0.35, best: 0 });
    HERO.s.seat = q.seat;
    HERO.s.ride = q;
    seatTarget = 0;
    sitTime = 0;
    HERO.act('sit');
    SOUND.play('rung', { vol: 0.6 });
  }
  /* a push in time with it: strongest in the middle of the way forward, and nothing is lost by missing it */
  function push(q = mine()) {
    if (!q) return false;
    const fits = q.v > 0 ? 1 - Math.min(1, Math.abs(q.a) / 0.7) : 0;
    q.v += 0.16 + 0.75 * fits;
    SOUND.play('cast', { vol: 0.35 + 0.35 * fits, pitch: 0.8 + 0.3 * fits });
    return true;
  }
  function off() {
    const q = mine();
    if (!q) return;
    q.who = '';
    HERO.s.ride = null;
    if (HERO.doing === 'sit') HERO.cancel();
  }
  function update(dt) {
    for (const q of L) {
      if (q.who === 'hero' && (HERO.doing !== 'sit' || player.on !== 'land')) {
        q.who = '';
        HERO.s.ride = null;
      }
      const rest = !q.who && Math.abs(q.a) < 0.004 && Math.abs(q.v) < 0.01;
      if (rest || calm) {
        q.a = q.v = 0;
        continue;
      }
      const e = q.v * q.v * 0.5 + (G / long(q)) * (1 - Math.cos(q.a)),
        most = (G / long(q)) * (1 - Math.cos(q.most || MOST)),
        soft = (G / long(q)) * (1 - Math.cos(SOFT));
      q.v -= (G / long(q)) * Math.sin(q.a) * dt;
      if (q.who && e < soft)
        q.v += Math.sign(q.v || 1) * 0.22 * dt; // his legs
      else q.v *= Math.exp(-dt * (q.who ? 0.07 : 0.7));
      if (e > most) q.v *= Math.sqrt(most / e);
      q.a += q.v * dt;
      if (q.who === 'hero' && Math.abs(q.a) > q.best) {
        if (q.best < 0.7 && Math.abs(q.a) >= 0.7) q.high?.();
        q.best = Math.abs(q.a);
      }
    }
  }
  /* turn the brush so that whoever sits at q.x is drawn where the board is */
  function lean(c, q) {
    c.translate(q.x, q.top);
    c.rotate(-q.a);
    c.translate(-q.x, -q.top);
  }
  /* the ropes and the board, behind whoever sits there: his hands close around the ropes */
  function draw(c, q) {
    const y = DECK - q.seat + 1;
    c.save();
    lean(c, q);
    c.lineCap = 'round';
    for (const d of [-14, 11.5]) {
      for (const [w, col] of [
        [3.6, '#4a2f24'],
        [2, '#d9b981'],
      ]) {
        // prettier-ignore
        c.lineWidth = w;
        c.strokeStyle = col;
        c.beginPath();
        c.moveTo(q.x + d * 0.9, q.top);
        c.lineTo(q.x + d, y);
        c.stroke();
      }
    }
    c.fillStyle = '#4a2f24';
    c.beginPath();
    c.roundRect(q.x - 18, y - 1, 34, 6, 2);
    c.fill();
    c.fillStyle = '#c08a55';
    c.beginPath();
    c.roundRect(q.x - 17, y, 32, 4, 1.5);
    c.fill();
    c.fillStyle = '#e0b27a';
    c.fillRect(q.x - 16, y, 30, 1.3);
    c.restore();
  }
  return { L, add, sit, push, off, mine, update, lean, draw, moving: () => L.some(q => q.who || q.a) };
})();
