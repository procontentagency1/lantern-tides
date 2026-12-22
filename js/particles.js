/* Smoke, dust, and drops. */
'use strict';

const particles = [];
const addParticle = o => particles.length < 260 && particles.push({ vx: 0, vy: 0, g: 0, t: 0, ...o });
const puff = (x, y, n) => {
  for (let i = 0; i < n; i++)
    addParticle({
      x: x + Math.random() * 12 - 6,
      y,
      vx: Math.random() * 10 - 5,
      vy: -18 - Math.random() * 14,
      life: 1.6,
      r: 5,
      c: '#fffaf0',
      loc: 1,
      grow: 5,
    });
};
const drops = (x, y, w = 60) => {
  for (let i = 0; i < 12; i++)
    addParticle({
      x: x + (Math.random() - 0.5) * w,
      y,
      vx: Math.random() * 30 - 15,
      vy: -40 * Math.random(),
      g: 260,
      life: 0.6,
      r: 2,
      c: '#a9e4ff',
      loc: 1,
    });
};
