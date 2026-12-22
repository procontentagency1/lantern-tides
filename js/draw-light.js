/* Colours of the hour, lamp light, and the fixed scatter of waves, lilies, stars, and clouds. */
'use strict';

const SKY_COLORS = [
  [0, 84, 104, 178],
  [5, 96, 112, 186],
  [6.3, 255, 206, 190],
  [8, 255, 255, 255],
  [16, 255, 255, 255],
  [17.8, 255, 190, 138],
  [19, 168, 134, 190],
  [20.5, 92, 108, 184],
  [24, 84, 104, 178],
];
function skyLight() {
  const h = world.hour % 24;
  let i = 0;
  while (SKY_COLORS[i + 1][0] < h) i++;
  const a = SKY_COLORS[i],
    b = SKY_COLORS[i + 1],
    t = (h - a[0]) / (b[0] - a[0]);
  return [1, 2, 3].map(j => lerp(a[j], b[j], t));
}
/* how dark it is outside: 0 by day, 1 at night */
const nightNow = (day = skyLight()) => clamp((255 - day[0] * 0.5 - day[1] * 0.5) / 160, 0, 1);
/* Night is one small picture of light, laid over the scene by multiplying. A lamp paints its warm colour into it, over the blue of the night,
   so the brightest a thing can get is its own daytime colour: no wall or face can burn out, however many lamps overlap.
   Only the bulb itself gets a little real glow on top */
const lightBlob = stops => {
  const k = document.createElement('canvas');
  k.width = k.height = 128;
  const q = k.getContext('2d'),
    G = q.createRadialGradient(64, 64, 0, 64, 64, 64);
  for (const [t, c] of stops) G.addColorStop(t, c);
  q.fillStyle = G;
  q.fillRect(0, 0, 128, 128);
  return k;
};
const lightPool = lightBlob([
  [0, 'rgba(255,226,172,1)'],
  [0.2, 'rgba(255,218,160,.86)'],
  [0.45, 'rgba(255,200,140,.5)'],
  [0.72, 'rgba(250,176,124,.17)'],
  [1, 'rgba(240,160,120,0)'],
]);
const lampHalo = lightBlob([
  [0, 'rgba(255,220,140,.8)'],
  [0.2, 'rgba(255,196,104,.36)'],
  [0.5, 'rgba(255,170,80,.1)'],
  [1, 'rgba(255,150,60,0)'],
]);
const LIGHT_SCALE = 6,
  lightCanvas = document.createElement('canvas'),
  lightCtx = lightCanvas.getContext('2d');
const PORT_LAMPS = [
  [80, 527],
  [221, 534],
  [1366, 513],
  [1508, 486],
  [1552, 480],
  [1620, 480],
  [1664, 486],
  [-14826, 487],
  [-14730, 480],
  [-14640, 487],
  [15743, 372],
];

/* ---------- water details: fixed scatter, wrapped over the camera ---------- */
let scatterSeed = 7;
const scatter = () => (scatterSeed = (scatterSeed * 16807) % 2147483647) / 2147483647;
const STREAKS = Array.from({ length: 420 }, () => {
  const d = Math.pow(scatter(), 0.8);
  return {
    x: scatter() * 2400,
    y: SHORE + 4 + d * 620,
    w: 8 + scatter() * 34 * (0.5 + d),
    c: scatter(),
    f: scatter() * 6.3,
  };
});
const LILIES = [
  ['lily1', 222, 796],
  ['lily2', 1445, 832],
  ['lily3', 290, 776],
  ['lily2', 1525, 772],
  ['lily3', 1385, 850],
  ['lily1', -360, 812],
  ['lily2', 2050, 802],
  ['lily2', -14800, 800],
  ['lily1', -14500, 850],
  ['lily2', 15700, 810],
  ['lily3', 15900, 780],
  ['lily1', -7300, 806],
  ['lily3', 7600, 812],
];
const STARS = Array.from({ length: 90 }, () => [scatter(), scatter() * 0.55, scatter()]);
const CLOUDS = [
  ['bank', 808, 0, 0.05, 3300],
  ['cl1', 588, 106, 0.07, 2300],
  ['cl2', 742, 50, 0.06, 2300],
  ['cl3', 302, 234, 0.08, 2300],
  ['cl4', 236, 212, 0.07, 3300],
  ['cl5', 1375, 18, 0.05, 2900],
  ['bank', -1300, 40, 0.05, 3300],
  ['cl2', -340, 150, 0.08, 2300],
  ['cl1', 1900, 190, 0.08, 2600],
];
