'use strict';
/* The rooms inside, furniture, items, and plants of the prototype, drawn as vectors. The painting kit in art/kit/ replaces this room by room. */
const { chromium } = require('playwright'),
  fs = require('fs'),
  path = require('path');
const D = path.join(__dirname, '..', '..', 'img') + '/',
  OL = '#43261a',
  K = 2;
const b64 = n => 'data:image/webp;base64,' + fs.readFileSync(D + n + '.webp').toString('base64');
let uid = 0,
  defs = '',
  sd = 5;
const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647,
  f1 = v => (+v).toFixed(2);
const lin = (c, x2 = 0, y2 = 1) => {
  const id = 'g' + uid++;
  defs += `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${c.map((q, i) => `<stop offset="${i / (c.length - 1)}" stop-color="${q}"/>`).join('')}</linearGradient>`;
  return `url(#${id})`;
};
const rad = (c, fx = 0.5, fy = 0.5, r = 0.5) => {
  const id = 'g' + uid++;
  defs += `<radialGradient id="${id}" cx="${fx}" cy="${fy}" r="${r}">${c.map(([o, q, a = 1]) => `<stop offset="${o}" stop-color="${q}" stop-opacity="${a}"/>`).join('')}</radialGradient>`;
  return `url(#${id})`;
};
const mixc = (a, b, k) => {
  const p = s => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16));
  const A = p(a),
    B = p(b);
  return (
    '#' +
    A.map((v, i) =>
      Math.round(v + (B[i] - v) * k)
        .toString(16)
        .padStart(2, '0'),
    ).join('')
  );
};
const li = (c, k) => mixc(c, '#fff3cf', k),
  dk = (c, k) => mixc(c, '#2a1430', k);
const st = (w = 1.3, c = OL) => `stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const P = (d, fill = 'none', s = st(), x = '') => `<path d="${d}" fill="${fill}" ${s} ${x}/>`;
const E = (x, y, rx, ry, fill, s = st(), t = '') =>
  `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" ${s} ${t}/>`;
const R = (x, y, w, h, fill, r = 1.2, s = st(), t = '') =>
  `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="${r}" fill="${fill}" ${s} ${t}/>`;
const no = 'stroke="none"',
  sh = (x, y, rx, ry, a = 0.3) => E(x, y, rx, ry, '#2a1420', no, `opacity="${a}" filter="url(#blur)"`);
/* a board with veins and a light edge */
function wood(x, y, w, h, c = '#b8743f', o = {}) {
  const vert = o.v ?? h > w;
  let s = R(
    x,
    y,
    w,
    h,
    lin(vert ? [li(c, 0.22), c, dk(c, 0.2)] : [li(c, 0.25), c, dk(c, 0.22)], vert ? 1 : 0, vert ? 0 : 1),
    o.r ?? 1,
  );
  const n = Math.max(1, Math.round((vert ? w : h) / 4));
  for (let i = 0; i < n; i++) {
    const q = (i + 0.3 + rnd() * 0.5) / n,
      a = 0.1 + rnd() * 0.1,
      l = rnd() * 0.3;
    s += vert
      ? P(
          `M${f1(x + w * q)} ${f1(y + h * l + 1)}q${f1(rnd() * 1.6 - 0.8)} ${f1(h * 0.3)} 0 ${f1(h * (0.9 - l))}`,
          'none',
          st(0.55, dk(c, 0.55)),
          `opacity="${a * 3}"`,
        )
      : P(
          `M${f1(x + w * l + 1)} ${f1(y + h * q)}q${f1(w * 0.3)} ${f1(rnd() * 1.6 - 0.8)} ${f1(w * (0.9 - l))} 0`,
          'none',
          st(0.55, dk(c, 0.55)),
          `opacity="${a * 3}"`,
        );
  }
  return (
    s +
    (vert
      ? P(`M${x + 1.3} ${y + 1.6}V${y + h - 1.6}`, 'none', st(0.8, li(c, 0.6)), 'opacity=".7"')
      : P(`M${x + 1.6} ${y + 1.3}H${x + w - 1.6}`, 'none', st(0.8, li(c, 0.6)), 'opacity=".75"'))
  );
}
const panel = (x, y, w, h, c) =>
  wood(x, y, w, h, c) +
  R(x + 3, y + 3, w - 6, h - 6, lin([dk(c, 0.22), c]), 1, st(0.8, dk(c, 0.55))) +
  P(`M${x + 4} ${y + h - 3.6}H${x + w - 4}`, 'none', st(0.7, li(c, 0.5)), 'opacity=".7"');
const knob = (x, y, r = 1.7) =>
  E(
    x,
    y,
    r,
    r,
    rad(
      [
        [0, '#ffe9a0'],
        [0.6, '#d99b35'],
        [1, '#8a5a1c'],
      ],
      0.35,
      0.3,
      0.8,
    ),
    st(0.8),
  );
/* rumpun daun: tua di belakang, terang di depan, tiap daun punya tulang */
function leaf(x, y, l, a, c) {
  const w = l * 0.36;
  return `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(a)})">${P(`M0 0C${f1(w)} ${f1(-l * 0.25)} ${f1(w)} ${f1(-l * 0.7)} 0 ${f1(-l)}C${f1(-w)} ${f1(-l * 0.7)} ${f1(-w)} ${f1(-l * 0.25)} 0 0Z`, lin([li(c, 0.34), c]), st(0.8, '#234a26'))}${P(`M0 ${f1(-l * 0.1)}V${f1(-l * 0.8)}`, 'none', st(0.5, li(c, 0.55)), 'opacity=".8"')}</g>`;
}
function bush(x, y, w, h, n = 22) {
  let s = '';
  for (const [c, k, m] of [
    ['#2f6b34', 1, n],
    ['#4f9a3a', 0.84, n],
    ['#8fc63f', 0.62, (n * 0.7) | 0],
  ])
    for (let i = 0; i < m; i++) {
      const a = (-Math.PI * (i + 0.5)) / m,
        q = 0.35 + 0.65 * rnd();
      s += leaf(
        x + Math.cos(a) * w * k * q * 0.8,
        y - h * 0.12 + Math.sin(a) * h * k * q * 0.62,
        7 + 4 * rnd(),
        Math.cos(a) * 62 + rnd() * 24 - 12,
        mixc(c, '#c5de58', rnd() * 0.22),
      );
    }
  return s;
}
const pot = (x, y, w, h) =>
  sh(x, y, w * 0.6, 2) +
  P(
    `M${x - w / 2 + 1} ${y - h + 3}L${x - w * 0.36} ${y}H${x + w * 0.36}L${x + w / 2 - 1} ${y - h + 3}Z`,
    lin(['#e08a58', '#c4683c', '#8d4327'], 1, 0.3),
  ) +
  R(x - w / 2, y - h, w, 4.4, lin(['#f0a478', '#c4683c']), 1.6);
const lamp = (x, y0, y) =>
  P(`M${x} ${y0}V${y - 9}`, 'none', st(1.4)) +
  E(
    x,
    y,
    34,
    34,
    rad([
      [0, '#ffe7a0', 0.75],
      [0.4, '#ffd070', 0.28],
      [1, '#ffc060', 0],
    ]),
    no,
  ) +
  P(`M${x - 6.5} ${y - 1}C${x - 6} ${y - 8} ${x + 6} ${y - 8} ${x + 6.5} ${y - 1}Z`, lin(['#d9913c', '#8a5420'])) +
  E(
    x,
    y + 1,
    4.6,
    5,
    rad([
      [0, '#fffef0'],
      [0.5, '#ffe58a'],
      [1, '#f5ac3c'],
    ]),
    st(0.9, '#9a5a1c'),
  );
const books = (x, y, w, h) => {
  let s = '',
    q = x;
  const C = ['#a8443c', '#2f7f7c', '#d9a545', '#5d7a46', '#46618a', '#c8bfa0', '#7a4a66', '#c97a3c'];
  while (q < x + w - 2.4) {
    const bw = 2.5 + rnd() * 2.6,
      bh = h * (0.68 + rnd() * 0.28),
      c = C[(rnd() * C.length) | 0],
      t = rnd() < 0.1 ? -9 : 0;
    s += `<g${t ? ` transform="rotate(${t} ${f1(q)} ${y + h})"` : ''}>${R(q, y + h - bh, Math.min(bw, x + w - q), bh, lin([li(c, 0.3), c, dk(c, 0.3)], 1, 0), 0.5, st(0.7))}${P(`M${f1(q + 0.8)} ${f1(y + h - bh * 0.8)}h${f1(bw - 1.6)}M${f1(q + 0.8)} ${f1(y + h - bh * 0.3)}h${f1(bw - 1.6)}`, 'none', st(0.5, '#f6dc9a'), 'opacity=".7"')}</g>`;
    q += bw + (t ? 2 : 0.2);
  }
  return s;
};
/* jendela berlubang: pemandangan asli terlihat menembusnya */
const windowAt = (x, y, w, h, cols = 2, rows = 2) => {
  const t = 3.2;
  let s = '';
  s +=
    wood(x - t, y - t, w + 2 * t, t, '#9a5f34') +
    wood(x - t, y + h, w + 2 * t, t, '#9a5f34') +
    wood(x - t, y - t, t, h + 2 * t, '#9a5f34', { v: 1 }) +
    wood(x + w, y - t, t, h + 2 * t, '#8a5230', { v: 1 });
  for (let i = 1; i < cols; i++) s += wood(x + (w * i) / cols - 1, y, 2, h, '#9a5f34', { v: 1, r: 0 });
  for (let i = 1; i < rows; i++) s += wood(x, y + (h * i) / rows - 1, w, 2, '#9a5f34', { r: 0 });
  s += P(
    `M${x + 3} ${y + h * 0.42}L${x + w * 0.36} ${y + 2}M${x + w * 0.6} ${y + h - 3}L${x + w - 3} ${y + h * 0.55}`,
    'none',
    st(1.6, '#ffffff'),
    'opacity=".35"',
  );
  return s + wood(x - 7, y + h + t, w + 14, 4, '#b8743f');
};
const jar = (x, y, c, h = 11, w = 8) =>
  R(x, y - h, w, h, lin([li(c, 0.55), c, dk(c, 0.22)], 1, 0), 1.6, st(0.9)) +
  R(x + 0.8, y - h - 2, w - 1.6, 3, lin(['#d9a868', '#9a6232']), 0.8, st(0.8)) +
  P(`M${x + 2} ${y - h + 3}V${y - 3}`, 'none', st(1, '#fff'), 'opacity=".6"');
const crateBox = (x, y, w, h, c = '#b9793f') => {
  let s = sh(x + w / 2, y + h, w * 0.55, 2.4);
  s += R(x, y, w, h, lin([li(c, 0.1), dk(c, 0.2)]));
  const n = Math.max(2, Math.round(h / 8));
  for (let i = 0; i < n; i++)
    s += wood(x + 1, y + 1 + ((h - 2) / n) * i, w - 2, (h - 2) / n, mixc(c, '#8f5630', rnd() * 0.3), { r: 0.5 });
  return s + wood(x, y, 3.6, h, li(c, 0.1), { v: 1 }) + wood(x + w - 3.6, y, 3.6, h, dk(c, 0.1), { v: 1 });
};

const SIZE = {},
  PIC = {};
/* where the random wood grain of each room starts; another number gives another grain */
const GRAIN = {
  inside_kitchen: 7,
  inside_library: 8,
  inside_bedroom: 7,
  inside_workshop: 9,
  inside_storeroom: 8,
  inside_greenhouse: 6,
  front_kitchen_broken: 9,
};
const pic = (n, w, h, f, raw) => {
  SIZE[n] = [w, h];
  PIC[n] = () => {
    defs = '';
    sd = 5 + (GRAIN[n] || n.length) * 77;
    const s = f();
    return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${w * (SIZE[n][2] || K)}" height="${h * (SIZE[n][2] || K)}" viewBox="0 0 ${w} ${h}"><defs><filter id="blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.6"/></filter><clipPath id="roof"><rect width="275" height="36"/></clipPath>
  <filter id="paint" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency=".09 .16" numOctaves="4" seed="3" result="n"/><feColorMatrix in="n" values="0 0 0 0 .5  0 0 0 0 .4  0 0 0 0 .35  .9 .5 0 0 -.62" result="t"/><feComposite in="t" in2="SourceGraphic" operator="in" result="u"/><feBlend in="u" in2="SourceGraphic" mode="soft-light" result="v"/><feComposite in="v" in2="SourceGraphic" operator="in"/></filter>
${defs}</defs><g filter="url(#paint)">${s}</g></svg>`;
  };
};

const shelf = (x, w) => {
  let s = sh(x + w / 2, 145, w * 0.5, 2.4) + wood(x, 44, w, 101, '#8f5630', { v: 1 });
  for (const y of [50, 76, 102])
    s +=
      R(x + 4, y, w - 8, 21, lin(['#3b2018', '#5c3522']), 0.6, st(0.9)) +
      books(x + 5, y + 0.6, w - 10, 20) +
      wood(x + 2, y + 21, w - 4, 4, '#a9683a');
  s +=
    panel(x + 3, 128, w / 2 - 3, 16, '#a4653a') +
    panel(x + w / 2, 128, w / 2 - 3, 16, '#a4653a') +
    knob(x + w / 2 - 4, 136, 1.3) +
    knob(x + w / 2 + 4, 136, 1.3);
  return s + wood(x - 1.5, 41, w + 3, 4.4, '#b8743f');
};

/* ================= FURNITURE: every thing stands alone, so it can be arranged freely =================
   Drawings use the old, smaller units; G scales them to world units. All go on one sheet: img/decor.webp and js/decor-art.js */
const G = 1.15,
  KP = 3,
  PAD = 4,
  PCS = {};
const pc = (n, w, h, f) => (PCS[n] = { w, h, f }),
  at = (x, y, s) => `<g transform="translate(${-x} ${-y})">${s}</g>`;
/* the view through the windows */
const view = (x, y, w, h) =>
  R(x, y, w, h, lin(['#5fb8ec', '#a9e0f5', '#d8f3f4']), 0, no) +
  E(x + w * 0.3, y + h * 0.3, w * 0.2, h * 0.07, '#fff', no, 'opacity=".9"') +
  E(x + w * 0.42, y + h * 0.25, w * 0.13, h * 0.08, '#fff', no, 'opacity=".9"') +
  P(
    `M${x} ${y + h * 0.68}V${y + h * 0.56}Q${x + w * 0.25} ${y + h * 0.4} ${x + w * 0.5} ${y + h * 0.56}T${x + w} ${y + h * 0.5}V${y + h * 0.68}Z`,
    lin(['#7fc79a', '#3f9c86']),
    no,
  ) +
  R(x, y + h * 0.67, w, h * 0.33, lin(['#2fa3cc', '#0f7eae']), 0, no) +
  P(
    `M${x + 3} ${y + h * 0.8}h${w * 0.25}M${x + w * 0.5} ${y + h * 0.88}h${w * 0.3}`,
    'none',
    st(0.8, '#bfeaf5'),
    'opacity=".8"',
  );
const wind = (x, y, w, h, c, r) => view(x, y, w, h) + windowAt(x, y, w, h, c, r);

/* kitchen */
pc('stove', 74, 72, () =>
  at(
    14,
    73,
    sh(52, 145, 38, 3) +
      R(18, 98, 66, 47, lin(['#5d6673', '#3a4150', '#2a2f3c']), 2) +
      R(15, 94, 72, 6, lin(['#8b95a0', '#4c5462']), 1.5) +
      R(26, 114, 34, 22, lin(['#1d1a22', '#2c2028']), 2) +
      P('M31 134c-2-8 4-9 4-15 4 4 4 6 5 8 2-3 2-6 4-9 5 6 8 9 6 16z', lin(['#ffe07a', '#ff9838', '#e4552c']), no) +
      P('M38 134c-1-4 2-5 3-8 3 3 5 5 4 8z', '#fff3b0', no) +
      E(
        43,
        126,
        17,
        11,
        rad([
          [0, '#ffb450', 0.5],
          [1, '#ffb450', 0],
        ]),
        no,
      ) +
      P('M26 114H60M26 121H60', 'none', st(1, '#6d7686')) +
      [108, 119, 130].map(y => knob(74, y, 2.6)).join('') +
      sh(48, 95, 20, 1.6) +
      P('M31 78H67V90Q67 94 63 94H35Q31 94 31 90Z', lin(['#e2675a', '#b8413c', '#7d2a30'], 1, 0.4)) +
      R(28, 75, 42, 4.6, lin(['#ee8274', '#a83a38']), 2) +
      P('M31 83H25M67 83H73', 'none', st(3)) +
      P('M36 81V89', 'none', st(1.8, '#ffc9b8'), 'opacity=".8"'),
  ),
);
pc('hood', 66, 26, () =>
  at(
    22,
    42,
    P('M34 44H76V54L86 66H24L34 54Z', lin(['#b9c0c4', '#7f8a92'], 1, 1)) +
      P('M24 66H86', 'none', st(2)) +
      P('M37 47H52', 'none', st(1.4, '#e8edf0'), 'opacity=".8"'),
  ),
);
pc('pans', 30, 26, () =>
  at(
    86,
    54,
    P('M88 57H113', 'none', st(2, '#5a3422')) +
      [
        [93, 6.4],
        [106, 5.4],
      ]
        .map(
          ([x, r]) =>
            P(`M${x} 57V${72 - r}`, 'none', st(2, '#5a3422')) +
            E(
              x,
              71,
              r,
              r,
              rad(
                [
                  [0, '#f0b078'],
                  [0.6, '#b8683a'],
                  [1, '#7a3d22'],
                ],
                0.35,
                0.3,
                0.8,
              ),
            ) +
            P(
              `M${x - r * 0.5} ${71 - r * 0.2}q${r * 0.2} ${-r * 0.5} ${r * 0.6} ${-r * 0.5}`,
              'none',
              st(1, '#ffe2bc'),
              'opacity=".8"',
            ),
        )
        .join(''),
  ),
);
pc('winK', 64, 54, () =>
  at(
    106,
    50,
    wind(115, 58, 46, 36, 2, 2) +
      P('M112 55C124 58 124 72 116 82L111 84V55Z', lin(['#fff2d8', '#e8c79c'], 1, 0)) +
      P('M164 55C152 58 152 72 160 82L165 84V55Z', lin(['#f6e0bc', '#d9b083'], 1, 0)) +
      P('M108 54H168', 'none', st(2.4, '#6d4128')),
  ),
);
pc(
  'jars',
  84,
  24,
  () =>
    ['#c4524a', '#e0a93f', '#5f9a4a', '#efe2c4', '#a8507a']
      .map((c, i) => jar(5 + i * 15, 17, c, [11, 9, 12, 9, 11][i]))
      .join('') +
    wood(1, 17, 82, 4, '#a9683a') +
    P('M8 21v2M76 21v2', 'none', st(1.3)),
);
pc('counter', 88, 45, () =>
  at(
    0,
    100,
    sh(44, 145, 44, 3) +
      panel(3, 108, 41, 37, '#c07c43') +
      panel(44, 108, 41, 37, '#c07c43') +
      knob(38, 122) +
      knob(50, 122) +
      R(0, 101, 88, 7, lin(['#fff0cf', '#e2bd88', '#b98a58']), 1.6) +
      P('M4 103H84', 'none', st(1, '#fffbe8'), 'opacity=".9"'),
  ),
);
pc(
  'bread',
  26,
  9,
  () =>
    P('M2 8C2 1 24 1 24 8Z', lin(['#f3c98a', '#c98a48'])) +
    P('M7 4l2 2M12.500 3l2 2.400M17.500 4l1.600 2', 'none', st(0.8, '#8a5426')),
);
pc(
  'fruit',
  24,
  18,
  () =>
    [
      [7, '#d8503f'],
      [17, '#f0b43c'],
      [12, '#e8793a'],
    ]
      .map(
        ([x, c]) =>
          E(
            x,
            x === 12 ? 6 : 9,
            4.4,
            4.2,
            rad(
              [
                [0, li(c, 0.6)],
                [0.5, c],
                [1, dk(c, 0.3)],
              ],
              0.35,
              0.3,
              0.8,
            ),
          ) + P(`M${x} ${x === 12 ? 2 : 5}q1.4-2 3-1.6`, 'none', st(1.1, '#3f6d2f')),
      )
      .join('') +
    P('M1 10H23Q21 17 12 17T1 10Z', lin(['#5aa3c0', '#33718f', '#1f4c66'], 1, 0.5)) +
    P('M5 13q7 2 14 0', 'none', st(1.2, '#f4e6c4'), 'opacity=".8"'),
);
pc(
  'crock',
  20,
  25,
  () =>
    P('M7 16V4M12 16V2M16 16V6', 'none', st(1.6, '#a56a3a')) +
    P('M4 5q-2-4 2-5 5 2 3 6zM10 3q-1-3 3-3 4 2 1 5z', '#d9a565', st(1)) +
    P('M2 14H18L16 24H4Z', lin(['#5fa3a0', '#2c6d6b'], 1, 0)),
);
pc(
  'table',
  78,
  40,
  () =>
    sh(39, 39, 34, 2.4) +
    P('M34 8H44L46 32H32Z', lin(['#b8743f', '#8a4f2c'], 1, 0)) +
    P('M39 30Q24 30 18 39H26Q34 33 39 34Q44 33 52 39H60Q54 30 39 30Z', lin(['#b8743f', '#7d4729'])) +
    P('M1 6Q39 -1 77 6V9Q39 14 1 9Z', lin(['#d99a5e', '#a4653a'])) +
    E(39, 5, 37, 3.4, lin(['#e6b078', '#c98a50']), st(1)) +
    P('M12 4.6q20-2 40-.6', 'none', st(0.8, '#fff0cf'), 'opacity=".7"'),
);
pc(
  'chair',
  34,
  56,
  () =>
    sh(17, 55, 16, 2.2) +
    wood(4, 0, 4, 34, '#9a5f34', { v: 1 }) +
    wood(26, 0, 4, 34, '#8a5230', { v: 1 }) +
    [6, 14, 22].map(y => wood(7, y, 20, 4.4, '#b8743f')).join('') +
    wood(4, 36, 4, 19, '#8a5230', { v: 1 }) +
    wood(26, 36, 4, 19, '#7d4729', { v: 1 }) +
    wood(8, 46, 18, 3, '#8a5230') +
    P('M2 31H32Q33 37 30 37H4Q1 37 2 31Z', lin(['#d8645a', '#a13c3a'])) +
    P('M5 33H28', 'none', st(1, '#ffc9b8'), 'opacity=".7"'),
);
pc(
  'stool',
  30,
  26,
  () =>
    sh(15, 25, 14, 2) +
    P('M7 6L4 25M23 6L26 25M6 17H24', 'none', st(4.4)) +
    P('M7 6L4 25M23 6L26 25M6 17H24', 'none', st(2.6, '#a4653a')) +
    E(15, 5, 14, 4, lin(['#dca668', '#a4653a'])),
);
/* library */
pc('bookcase', 61, 105, () => at(-2, 41, shelf(0.5, 56)));
pc('map', 66, 40, () =>
  at(
    133,
    57,
    wood(134, 58, 64, 38, '#9a5f34') +
      R(137.6, 61.6, 56.8, 30.8, lin(['#f4e2b4', '#e0c488']), 0.5, st(0.9)) +
      P('M142 68c6-4 14-3 17 2 2 5-3 9-8 10-6 1-12-6-9-12z', '#7fae72', st(0.7, '#4d7a48')) +
      P('M172 70c5-4 14-3 16 2s-3 11-8 11-12-8-8-13z', '#93bd78', st(0.7, '#4d7a48')) +
      P('M152 74Q163 88 178 76', 'none', `${st(1.1, '#b8433c')} stroke-dasharray="2 2"`) +
      P('M176 73l4 4m0-4l-4 4', 'none', st(1.2, '#b8433c')),
  ),
);
pc('desk', 68, 33, () =>
  at(
    132,
    113,
    sh(166, 145, 32, 2.6) +
      wood(138, 119, 5, 26, '#8f5630') +
      wood(189, 119, 5, 26, '#7d4a2a') +
      wood(144, 120, 44, 10, '#a4653a') +
      knob(166, 125, 1.5) +
      wood(133, 114, 66, 6, '#bd7b45'),
  ),
);
pc('globe', 20, 22, () =>
  at(
    138,
    95,
    E(
      148,
      104,
      7,
      7,
      rad(
        [
          [0, '#a6d8e0'],
          [0.6, '#3f86a0'],
          [1, '#23566e'],
        ],
        0.35,
        0.3,
        0.8,
      ),
    ) +
      P('M144 101q4-3 6 0t-1 6-4-1-1-5z', '#79ac5c', st(0.5, '#3f6d3a')) +
      P('M141 98A9 9 0 1 0 156 109M148 112V115M143 116H153', 'none', st(1.6, '#7a4b22')),
  ),
);
pc('openbook', 26, 10, () =>
  at(
    160,
    105,
    P('M162 114q6-4 11 0 5-4 11 0v-5q-6-4-11 0-5-4-11 0z', lin(['#fffaf0', '#e6d2a8'])) +
      P('M173 109v5M164 110.500q4-2 7 0M175 110.500q4-2 7 0', 'none', st(0.5, '#9a7a50')),
  ),
);
pc(
  'books',
  16,
  13,
  () =>
    R(1, 8.5, 13, 4, lin(['#5a9aa8', '#33687a']), 0.8, st(0.9)) +
    R(2, 5, 12, 3.6, lin(['#e08a50', '#a8582c']), 0.8, st(0.9)) +
    R(1.5, 1.6, 11, 3.4, lin(['#b8564e', '#7d2a30']), 0.8, st(0.9)),
);
pc(
  'armchair',
  62,
  60,
  () =>
    sh(31, 59, 29, 3) +
    P('M9 50V57M53 50V57', 'none', st(4.4, '#5a3422')) +
    P('M10 40V16Q10 2 31 2T52 16V40Z', lin(['#4fa39a', '#2f7f7c', '#1f5a5c'])) +
    P('M16 34V18Q17 8 31 8T46 18V34', 'none', st(0.9, '#1f5a5c'), 'opacity=".7"') +
    [22, 31, 40].map(x => E(x, 18, 1.2, 1.2, '#1f5a5c', no)).join('') +
    P('M11 36H51V46H11Z', lin(['#6fbab0', '#3c8f88'])) +
    P('M10 46H52V53H10Z', lin(['#2f7f7c', '#1c5456'])) +
    P(
      'M2 34Q2 25 8 25T14 34V54H4Q2 54 2 50ZM60 34Q60 25 54 25T48 34V54H58Q60 54 60 50Z',
      lin(['#5fb0a6', '#2f7f7c', '#1f5a5c']),
    ) +
    P('M5 31q1-4 4-3M51 31q1-4 4-3', 'none', st(1.2, '#c9f0e4'), 'opacity=".7"'),
);
pc(
  'floorlamp',
  32,
  98,
  () =>
    sh(16, 97, 11, 2) +
    P('M16 24V94', 'none', st(4)) +
    P('M16 24V94', 'none', st(2.2, '#c98a50')) +
    E(16, 95, 9, 2.6, lin(['#b8743f', '#7d4729'])) +
    P('M8 2H24L31 26H1Z', lin(['#fff3c4', '#f6cf7e', '#dca050'])) +
    P('M10 5L5 23M16 4V24M22 5L27 23', 'none', st(0.8, '#b8843c'), 'opacity=".5"') +
    P('M26 26v8', 'none', st(1.1)) +
    E(26, 35, 1.5, 1.5, '#ffd766', st(0.8)),
);
pc(
  'floorlamp_off',
  32,
  98,
  () =>
    sh(16, 97, 11, 2) +
    P('M16 24V94', 'none', st(4)) +
    P('M16 24V94', 'none', st(2.2, '#b57b48')) +
    E(16, 95, 9, 2.6, lin(['#b8743f', '#7d4729'])) +
    P('M8 2H24L31 26H1Z', lin(['#dccaa8', '#bfa47c', '#94784f'])) +
    P('M10 5L5 23M16 4V24M22 5L27 23', 'none', st(0.8, '#7a5c34'), 'opacity=".5"') +
    P('M26 26v8', 'none', st(1.1)) +
    E(26, 35, 1.5, 1.5, '#a8987a', st(0.8)),
);
pc(
  'rugR',
  92,
  12,
  () =>
    E(46, 6, 45, 5.4, lin(['#d8786a', '#a84a46'])) +
    E(46, 5.6, 38, 4, lin(['#f6e2bc', '#e0bd88']), st(0.8)) +
    E(46, 5.6, 27, 2.6, lin(['#d8786a', '#b85a50']), st(0.7)),
);
pc(
  'rugT',
  104,
  12,
  () =>
    P('M8 1H96L103 11H1Z', lin(['#3f8f8a', '#2a6a6c'])) +
    P('M12 3H92L97 9H7Z', 'none', st(1, '#f3dcae')) +
    P('M2 11.500v1M10 11.500v1M94 11.500v1M102 11.500v1', 'none', st(1, '#f3dcae')) +
    [26, 39, 52, 65, 78].map(x => P(`M${x} 3.600l4 2.400-4 2.400-4-2.400z`, '#f0c060', st(0.6))).join(''),
);
/* bedroom */
pc('winB', 116, 104, () =>
  at(
    14,
    41,
    wind(48, 56, 48, 40, 2, 2) +
      P(
        'M24 48H56C60 66 50 82 33 92L34 98C38 112 39 126 38 140H22C24 110 23 78 24 48Z',
        lin(['#fffaf0', '#f3e0c2', '#d3b28e'], 1, 0.15),
      ) +
      P(
        'M120 48H88C84 66 94 82 111 92L110 98C106 112 105 126 106 140H122C120 110 121 78 120 48Z',
        lin(['#e2c7a2', '#f6e6cc', '#d0ae8a'], 1, 0.15),
      ) +
      P(
        'M32 52Q36 74 28 90M42 52Q46 70 34 86M50 52Q51 66 42 80M112 52Q108 74 116 90M102 52Q98 70 110 86M94 52Q93 66 102 80M30 100Q32 120 30 138M114 100Q112 120 114 138',
        'none',
        st(0.8, '#b08f70'),
        'opacity=".65"',
      ) +
      P('M25 94q6 4 12-1M119 94q-6 4-12-1', 'none', st(4.4)) +
      P('M25 94q6 4 12-1M119 94q-6 4-12-1', 'none', st(2.6, '#d8645a')) +
      wood(18, 45, 108, 3.6, '#8a5230') +
      knob(18, 47, 2.6) +
      knob(126, 47, 2.6),
  ),
);
pc('nightstand', 50, 38, () =>
  at(
    19,
    108,
    sh(44, 145, 23, 2.4) +
      wood(23, 112, 42, 33, '#9a5f34') +
      panel(26, 117, 36, 12, '#b8743f') +
      panel(26, 131, 36, 12, '#b8743f') +
      knob(44, 123) +
      knob(44, 137) +
      wood(21, 109, 46, 4.4, '#bd7b45'),
  ),
);
const tl = on => () =>
  P('M12 16V25', 'none', st(3)) +
  E(12, 26, 6, 1.8, lin(['#c98a50', '#7d4729'])) +
  P('M7 1H17L22 16H2Z', lin(on ? ['#fff8d0', '#f6cf7e'] : ['#dccaa8', '#a89068'])) +
  P('M9 3L6 14', 'none', st(1, '#fff'), 'opacity=".6"');
pc('tablelamp', 24, 28, tl(1));
pc('tablelamp_off', 24, 28, tl(0));
pc('painting', 32, 26, () =>
  at(
    158,
    56,
    wood(160, 58, 28, 22, '#9a5f34') +
      R(163, 61, 22, 16, lin(['#8fd0ea', '#d8f0ee']), 0.4, st(0.8)) +
      P('M163 77V73q5-5 9-1 4-5 13 1v4z', '#5f9a58', st(0.6)) +
      P('M168 69q3-7 7 0 2-3 5 0', '#fff', st(0.6)),
  ),
);
pc('bed', 120, 66, () =>
  at(
    130,
    80,
    sh(190, 145, 56, 3) +
      wood(237, 86, 9, 59, '#8a5230', { v: 1 }) +
      P('M236 88q5.500-8 11 0z', lin(['#c98a50', '#8a5230'])) +
      wood(133, 100, 7, 45, '#9a5f34', { v: 1 }) +
      knob(136.5, 97, 4) +
      wood(138, 132, 102, 10, '#9a5f34') +
      P('M140 114Q190 108 238 112V133H140Z', lin(['#fdf2dc', '#dcc4a0'])) +
      P('M140 113Q174 107 206 112Q210 122 206 134H140Z', lin(['#d8645a', '#b8443f', '#8a2f34'])) +
      [150, 166, 182, 197]
        .map(x => P(`M${x} 112.400q2 10 0 19`, 'none', st(4.6, '#f3dcae'), 'opacity=".92"'))
        .join('') +
      P('M140 113Q174 107 206 112Q210 122 206 134H140Z') +
      P('M143 131Q176 136 205 131', 'none', st(1, '#5d1f28'), 'opacity=".5"') +
      P('M208 112C206 100 236 98 237 106V115Q222 119 208 114Z', lin(['#fffdf4', '#e4d0ae'])) +
      P('M214 106q8-3 16-1', 'none', st(0.8, '#c9ae88')),
  ),
);
pc(
  'wardrobe',
  66,
  106,
  () =>
    sh(33, 105, 31, 3) +
    wood(3, 6, 60, 96, '#8f5630', { v: 1 }) +
    panel(6, 11, 26, 74, '#b8743f') +
    panel(34, 11, 26, 74, '#b8743f') +
    R(10.5, 16, 17, 30, lin(['#5fa3a0', '#2c6d6b']), 1, st(0.8)) +
    R(38.5, 16, 17, 30, lin(['#5fa3a0', '#2c6d6b']), 1, st(0.8)) +
    [19, 47].map(x => P(`M${x} 41c-6-6-5-12 0-15 5 3 6 9 0 15zM${x} 41v3`, '#f3dcae', st(0.7))).join('') +
    knob(29.5, 54) +
    knob(36.5, 54) +
    panel(6, 87, 54, 13, '#a4653a') +
    knob(33, 93.5) +
    wood(0.6, 1, 65, 6, '#c4844c') +
    P('M6 102v3M60 102v3', 'none', st(4)),
);
/* workshop and storeroom */
pc('toolboard', 88, 49, () =>
  at(
    19,
    52,
    wood(20, 53, 86, 47, '#a0673c') +
      P('M36 62V84', 'none', st(4)) +
      P('M36 62V84', 'none', st(2.4, '#d9a565')) +
      R(28, 58, 17, 7, lin(['#c4ccd2', '#6d7884']), 1.2) +
      P('M52 62L80 60V74L54 66Z', lin(['#e6ecef', '#94a0aa'])) +
      P(
        'M54 66l3 2.500 1.500-1.800 3 2.600 1.500-1.800 3 2.600 1.500-1.800 3 2.700 1.500-1.900 3 2.700',
        'none',
        st(0.7),
      ) +
      P('M80 58h6q4 8 0 17h-6z', lin(['#d8645a', '#8a2f34'])) +
      P('M96 66V88', 'none', st(4.4)) +
      P('M96 66V88', 'none', st(2.8, '#a8b4bd')) +
      P('M91 58q-3 8 5 9 8-1 5-9l-3 4h-4z', lin(['#d3dbe0', '#7d8994'])),
  ),
);
pc('window', 58, 48, () => at(145, 54, wind(153, 58, 42, 34, 2, 2)));
pc('workbench', 107, 33, () =>
  at(
    15,
    113,
    sh(66, 145, 50, 2.6) +
      wood(24, 122, 7, 23, '#8a5230') +
      wood(106, 122, 7, 23, '#75452a') +
      wood(42, 130, 54, 14, '#a4653a') +
      panel(44, 131, 24, 12, '#b8743f') +
      panel(70, 131, 24, 12, '#b8743f') +
      wood(17, 114, 103, 8, '#c4844c'),
  ),
);
pc('blueprint', 48, 11, () =>
  at(
    47,
    103,
    P('M48 113L54 104H92L86 113Z', lin(['#5f9fc4', '#33688f'])) +
      P('M56 108.500h28M66 105.500l-3 6M78 105.500l-3 6', 'none', st(0.8, '#dff2fa')),
  ),
);
pc(
  'toolbox',
  20,
  17,
  () =>
    P('M6 5V1.500H14V5', 'none', st(1.6)) +
    R(1.5, 5, 17, 11, lin(['#d8645a', '#8a2f34']), 1.2) +
    P('M2 9H18', 'none', st(1)) +
    R(8, 7.6, 4, 3, '#e8c070', 0.5, st(0.8)),
);
pc('rack', 38, 88, () =>
  at(
    224,
    58,
    sh(243, 145, 17, 2.4) +
      wood(226, 60, 34, 85, '#7d4a2a', { v: 1 }) +
      [
        [78, ['#c4524a', '#efe2c4']],
        [98, ['#5f9a4a', '#d98a45']],
        [118, ['#4a7fa8', '#e0a93f']],
        [137, ['#7a8a96', '#c4524a']],
      ]
        .map(
          ([y, L]) =>
            R(229, y - 15, 28, 15, lin(['#3b2018', '#5c3522']), 0.5, st(0.8)) +
            L.map((c, i) => jar(232 + i * 12, y, c, 9)).join('') +
            wood(227, y, 32, 3.6, '#a9683a'),
        )
        .join(''),
  ),
);
pc('bigcrate', 40, 35, () => crateBox(2, 1, 36, 33));
pc('smallcrate', 30, 23, () => crateBox(1.5, 1, 27, 21));
pc('jarshelf', 74, 28, () =>
  at(
    11,
    63,
    ['#c4524a', '#e0b33f', '#5f9a4a', '#4a7fa8'].map((c, i) => jar(18 + i * 16, 80, c, 15, 11)).join('') +
      wood(13, 80, 70, 4.4, '#a9683a') +
      P('M18 84v5h5M78 84v5h-5', 'none', st(1.3)),
  ),
);
pc('ring', 60, 58, () =>
  at(
    97,
    46,
    E(
      127,
      75,
      28,
      28,
      rad(
        [
          [0, '#ff8a72'],
          [0.6, '#e2503f'],
          [1, '#a83434'],
        ],
        0.4,
        0.3,
        0.7,
      ),
      st(),
      'mask="url(#rh)"',
    ) +
      `<g clip-path="url(#ringc)">` +
      [0, 90, 180, 270]
        .map(a => `<path d="M121 46h12l-1.500 17h-9z" transform="rotate(${a} 127 75)" fill="#fbf3df" ${st(1)}/>`)
        .join('') +
      '</g>' +
      E(127, 75, 14, 14, 'none') +
      P('M127 48.500A26.500 26.500 0 0 1 153.500 75', 'none', st(1.6, '#ffd9c8'), 'opacity=".6"') +
      ((defs +=
        '<clipPath id="ringc"><path clip-rule="evenodd" d="M99 75a28 28 0 1 0 56 0a28 28 0 1 0-56 0zM113 75a14 14 0 1 1 28 0a14 14 0 1 1-28 0z"/></clipPath><mask id="rh"><rect x="90" y="40" width="80" height="80" fill="#fff"/><circle cx="127" cy="75" r="14" fill="#000"/></mask>'),
      ''),
  ),
);
pc('barrel', 32, 40, () =>
  at(
    92,
    106,
    sh(108, 145, 14, 2.2) +
      P('M97 109H119Q124 127 119 145H97Q92 127 97 109Z', lin(['#d19256', '#a4653a', '#6d3f26'], 1, 0)) +
      P('M95 116Q108 119 121 116M94 137Q108 140 122 137', 'none', st(3)) +
      P('M95 116Q108 119 121 116M94 137Q108 140 122 137', 'none', st(1.6, '#8d9aa6')) +
      E(108, 109, 11, 2.6, lin(['#dca668', '#a4653a'])) +
      P('M103 112V143M113 112V143', 'none', st(0.7, '#5a3420'), 'opacity=".7"'),
  ),
);
pc('sack', 32, 27, () =>
  at(
    123,
    119,
    sh(139, 145, 13, 1.8) +
      P('M127 145C122 134 130 128 135 126L133 121H145L143 126C150 129 155 136 151 145Z', lin(['#f4e2ba', '#cda874'])) +
      P('M134 126.500H144', 'none', st(2, '#a8683a')) +
      P('M132 134q3 4 2 9M146 133q-2 5 0 9', 'none', st(0.8, '#9a7a50')),
  ),
);
/* plants, greenhouse, deck */
pc('trough', 125, 32, () =>
  at(
    81,
    116,
    sh(143, 147, 60, 2.6) +
      wood(85, 120, 117, 27, '#b8743f') +
      wood(85, 129, 117, 9, '#a9683a') +
      wood(85, 138, 117, 9, '#9a5f34') +
      R(86, 118, 115, 3.4, '#4a2a1a', 1) +
      wood(83, 119.5, 121, 4, '#cf9058') +
      wood(86, 123, 5, 24, '#bd7b45', { v: 1 }) +
      wood(196, 123, 5, 24, '#a4653a', { v: 1 }),
  ),
);
pc('bigplant', 62, 66, () => bush(31, 54, 27, 42, 28) + pot(31, 65, 38, 18));
pc('smallplant', 38, 44, () => bush(19, 34, 16, 30, 20) + pot(19, 43, 20, 14));
pc(
  'tree',
  58,
  92,
  () =>
    P('M29 76V46', 'none', st(5)) +
    P('M29 76V46', 'none', st(3, '#9a6238')) +
    bush(29, 54, 26, 58, 30) +
    bush(29, 34, 18, 34, 18) +
    pot(29, 91, 30, 19),
);
pc('plank', 74, 11, () => wood(1, 1, 72, 4.4, '#a9683a') + P('M7 5.500v4h5M67 5.500v4h-5', 'none', st(1.3)));
pc(
  'can',
  28,
  20,
  () =>
    P('M10 18l-3-12h15l-3 12zM8 13L2 5M19 7q8-5 6 6-1 4-6 3', lin(['#a5ccd6', '#4a7480']), st(1.2)) +
    P('M10 18l-3-12h15l-3 12z', lin(['#a5ccd6', '#4a7480']), st(1.2)) +
    E(2.6, 4.6, 2, 1.5, '#cfe6ea', st(0.9)) +
    P('M11 9v6', 'none', st(1.2, '#fff'), 'opacity=".6"'),
);
pc(
  'bench',
  84,
  42,
  () =>
    sh(42, 41, 38, 2.6) +
    wood(8, 2, 5, 39, '#7d4729', { v: 1 }) +
    wood(71, 2, 5, 39, '#75422a', { v: 1 }) +
    wood(3, 3, 78, 5.6, '#c4844c') +
    wood(3, 11, 78, 5.6, '#b8743f') +
    wood(1, 23, 82, 6, '#cf9058') +
    wood(6, 29, 72, 3, '#8a5230'),
);
pc(
  'deckchair',
  52,
  48,
  () =>
    sh(27, 47, 22, 2.4) +
    P('M6 4L40 46M46 24L12 46', 'none', st(5)) +
    P('M6 4L40 46M46 24L12 46', 'none', st(3, '#b8743f')) +
    P('M4 5Q16 32 46 25L48 29Q14 38 1 7Z', lin(['#fbeed2', '#e2c79a'])) +
    P('M9 14q3 7 9 11l-2 4q-7-5-10-12zM26 26q8 1 14 0l2 4q-9 2-17 0z', '#2f8a86', st(0.8)),
);
const lp = on => () =>
  sh(13, 91, 9, 1.8) +
  wood(10.5, 22, 5, 66, '#7d4729', { v: 1 }) +
  P('M5 91L8 86H18L21 91Z', lin(['#9a5f34', '#6d3d25'])) +
  P('M4 5H22L19 1H7Z', lin(['#5c6673', '#2f3642'])) +
  R(
    5,
    5,
    16,
    16,
    on
      ? rad([
          [0, '#fffbe0'],
          [0.6, '#ffd766'],
          [1, '#f0a83c'],
        ])
      : lin(['#8fa8b4', '#5c7684']),
    1,
  ) +
  P('M10.500 5V21M15.500 5V21', 'none', st(1.2, '#3a4150')) +
  P('M4 21H22', 'none', st(2.4, '#3a4150'));
pc('lantern', 26, 92, lp(1));
pc('lantern_off', 26, 92, lp(0));
pc(
  'flowerbox',
  54,
  34,
  () =>
    bush(27, 21, 26, 15, 22) +
    [
      [8, 11, '#ff7fa0'],
      [17, 6, '#ffd23f'],
      [27, 9, '#ff7fa0'],
      [37, 5, '#fff2da'],
      [46, 11, '#ff9a5a'],
      [22, 15, '#fff2da'],
      [40, 15, '#ff7fa0'],
    ]
      .map(
        ([x, y, c]) =>
          [0, 72, 144, 216, 288]
            .map(
              g =>
                `<ellipse cx="0" cy="-2.500" rx="1.900" ry="2.500" transform="translate(${x} ${y}) rotate(${g})" fill="${c}" ${st(0.6, '#7d2a40')}/>`,
            )
            .join('') + E(x, y, 1.5, 1.5, '#ffe58a', st(0.4)),
      )
      .join('') +
    wood(3, 19, 48, 13, '#b8743f') +
    wood(1, 17.5, 52, 4, '#cf9058'),
);
const hg = on => () =>
  P('M10 0V17', 'none', st(1.6)) +
  P('M2 25C2.600 16 17.400 16 18 25Z', lin(['#d9913c', '#8a5420'])) +
  E(
    10,
    27,
    5,
    5.2,
    on
      ? rad([
          [0, '#fffef0'],
          [0.5, '#ffe58a'],
          [1, '#f5ac3c'],
        ])
      : lin(['#c9d3d6', '#8d989c']),
    st(1, on ? '#9a5a1c' : '#4a4038'),
  );
pc('hanglamp', 20, 34, hg(1));
pc('hanglamp_off', 20, 34, hg(0));
pc(
  'clock',
  34,
  34,
  () =>
    E(17, 17, 15.5, 15.5, lin(['#d99a5e', '#8a4f2c'])) +
    E(
      17,
      17,
      12,
      12,
      rad([
        [0, '#fffaf0'],
        [1, '#ecd2a0'],
      ]),
      st(1),
    ) +
    [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]
      .map(i =>
        P(`M17 6.800v${i % 3 ? 1.2 : 2.4}`, 'none', st(i % 3 ? 0.8 : 1.3), `transform="rotate(${i * 30} 17 17)"`),
      )
      .join(''),
);
pc(
  'wreck',
  126,
  46,
  () =>
    '<g transform="translate(4 1)">' +
    P('M8 6L64 40', 'none', st(9)) +
    P('M8 6L64 40', 'none', st(6.6, '#b57c4a')) +
    P('M20 41L116 35', 'none', st(9)) +
    P('M20 41L116 35', 'none', st(6.6, '#9a673c')) +
    P('M70 30l40 8', 'none', st(7)) +
    P('M70 30l40 8', 'none', st(4.6, '#8a5a38')) +
    '</g>',
);
pc(
  'cobweb',
  50,
  46,
  () =>
    [0, 1, 2, 3]
      .map(i => P(`M1 1L${[46, 40, 26, 8][i]} ${[4, 24, 40, 44][i]}`, 'none', st(0.8, '#eef2f4'), 'opacity=".7"'))
      .join('') +
    [0.4, 0.68, 0.95]
      .map(k =>
        P(
          `M${1 + 44 * k} ${1 + 3 * k}Q${1 + 36 * k} ${1 + 11 * k} ${1 + 38 * k} ${1 + 23 * k}Q${1 + 26 * k} ${1 + 26 * k} ${1 + 24 * k} ${1 + 38 * k}Q${1 + 13 * k} ${1 + 34 * k} ${1 + 7 * k} ${1 + 42 * k}`,
          'none',
          st(0.7, '#eef2f4'),
          'opacity=".6"',
        ),
      )
      .join(''),
);

/* ================= RUANGAN KOSONG: 440 x 210, digambar sekali tanpa isi =================
   Pintu ada di dinding belakang, lantai 20 satuan. Perabot berdiri di garis 16 satuan di atas lantai depan */
const doorArt = (x, c, round) =>
  sh(x, 193, 30, 2) +
  wood(x - 30, 76, 6, 116, '#8a5230', { v: 1 }) +
  wood(x + 24, 76, 6, 116, '#7d4729', { v: 1 }) +
  wood(x - 32, 71, 64, 7, '#a4653a') +
  R(x - 24, 78, 48, 113, lin([li(c, 0.18), c, dk(c, 0.22)]), 0.5) +
  [-8, 8].map(d => P(`M${x + d} 79V190`, 'none', st(0.8, dk(c, 0.45)), 'opacity=".6"')).join('') +
  (round
    ? E(x, 108, 15, 15, lin(['#a9e0f5', '#5fa8c4']), st(3.4, '#8a5230')) +
      P(`M${x - 14} 108H${x + 14}M${x} 94V122`, 'none', st(2, '#8a5230'))
    : P(`M${x - 15} 120V104Q${x - 15} 90 ${x} 90T${x + 15} 104V120Z`, lin(['#a9e0f5', '#5fa8c4']), st(2, '#6d3d25')) +
      P(`M${x - 5} 92V120M${x + 5} 92V120M${x - 15} 106H${x + 15}`, 'none', st(1.4, '#6d3d25')) +
      R(x - 16, 132, 13, 48, dk(c, 0.12), 1, st(0.8, dk(c, 0.5))) +
      R(x + 3, 132, 13, 48, dk(c, 0.12), 1, st(0.8, dk(c, 0.5)))) +
  knob(x + 18, 138, 2.6) +
  P(`M${x - 34} 199L${x - 28} 193H${x + 28}L${x + 34} 199Z`, lin(['#c98a5a', '#9a5a3a'])) +
  P(`M${x - 27} 196H${x + 27}`, 'none', st(0.9, '#f3dcae'), 'opacity=".7"');
function shell(w, o) {
  let s = '',
    n;
  const H = 210;
  if (o.glass) {
    s +=
      R(0, 0, w, 150, lin(['#4fb0ea', '#9fdcf4', '#d8f3f4']), 0, no) +
      [
        [60, 40, 40],
        [96, 34, 26],
        [300, 52, 46],
        [338, 44, 30],
      ]
        .map(([x, y, r]) => E(x, y, r, r * 0.26, '#fff', no, 'opacity=".85"'))
        .join('') +
      P(`M0 150V112Q60 84 128 108T250 100T360 112T${w} 98V150Z`, lin(['#8fcf9e', '#4fa58a']), no) +
      R(0, 138, w, 30, lin(['#2fa3cc', '#0f7eae']), 0, no) +
      P('M20 146h50M110 152h70M240 145h60M330 153h50', 'none', st(1.2, '#bfeaf5'), 'opacity=".7"');
    s +=
      P('M70 160L150 6h34L100 160ZM260 160L340 6h18L282 160Z', '#fff', no, 'opacity=".2"') +
      wood(0, 156, w, 36, '#9a5f34');
    n = Math.round(w / 40);
    for (let i = 0; i < n; i++) s += panel((w / n) * i + 1, 159, w / n - 2, 30, '#b8743f');
    n = Math.round(w / 55);
    for (let i = 0; i <= n; i++) s += wood((w / n) * i - 2, 10, 4, 148, '#a9683a', { v: 1, r: 0 });
    for (const y of [44, 100, 152]) s += wood(0, y, w, 4, '#b8743f', { r: 0 });
  } else {
    s += R(0, 8, w, 186, lin([li(o.wall, 0.2), o.wall, dk(o.wall, 0.1)]), 0, no);
    if (o.style === 'stripe')
      for (let x = 6; x < w; x += 22)
        s +=
          R(x, 8, 10, 146, dk(o.wall, 0.09), 0, no, 'opacity=".5"') +
          P(
            `M${x + 16} 20v4M${x + 16} 58v4M${x + 16} 96v4M${x + 16} 134v4`,
            'none',
            st(2, o.dot || '#fff4d6'),
            'opacity=".55"',
          );
    if (o.style === 'plank')
      for (let y = 12; y < 154; y += 14) s += wood(0, y, w, 14, mixc(o.wall, dk(o.wall, 0.2), rnd() * 0.5), { r: 0 });
    if (!o.style)
      for (let i = 0; i < w / 20; i++)
        s += P(
          `M${f1(rnd() * w)} ${f1(18 + rnd() * 120)}q${f1(4 + rnd() * 10)} ${f1(-2 + rnd() * 3)} ${f1(12 + rnd() * 16)} 0`,
          'none',
          st(1.6, rnd() < 0.5 ? '#fff4d6' : dk(o.wall, 0.25)),
          'opacity=".25"',
        );
    n = Math.round(w / 18);
    for (let i = 0; i < n; i++)
      s += wood((w / n) * i, 152, w / n, 40, mixc(o.dado, dk(o.dado, 0.2), rnd() * 0.5), { v: 1, r: 0 });
    s += wood(0, 148, w, 5, li(o.dado, 0.2)) + wood(0, 187, w, 5, dk(o.dado, 0.1));
    s += `<rect y="8" width="${w}" height="30" fill="${lin(['#3a1c22', '#3a1c2200'])}" opacity=".45"/>`;
  }
  const F = o.floor || '#b0693a';
  for (let j = 0; j < 3; j++) {
    const y = [190.5, 195.5, 202][j],
      h = [5, 6.5, 8][j];
    let x = -rnd() * 50;
    while (x < w) {
      const l = 48 + rnd() * 50;
      s += wood(x, y, l, h, mixc(F, j ? li(F, 0.18) : dk(F, 0.2), 0.3 + rnd() * 0.4), { r: 0 });
      x += l;
    }
  }
  s += `<rect y="190" width="${w}" height="8" fill="${lin(['#2a141c', '#2a141c00'])}" opacity=".4"/>`;
  s +=
    doorArt(o.door, o.dc, o.round) +
    wood(-2, 0, w + 4, 10, '#8a4f2c', { r: 0 }) +
    wood(-1, 8, 8, 202, '#8a4f2c', { v: 1, r: 0 }) +
    wood(w - 7, 8, 8, 202, '#75422a', { v: 1, r: 0 });
  return (
    s +
    `<rect width="${w}" height="210" fill="${rad(
      [
        [0, '#ffe2a4', 0.45],
        [0.6, '#ffcf80', 0.1],
        [1, '#4a2038', 0.3],
      ],
      0.5,
      0.35,
      0.75,
    )}" style="mix-blend-mode:soft-light"/>`
  );
}
const shellPic = (n, w, o) => {
  pic(n, w, 210, () => shell(w, o));
  SIZE[n][2] = 3;
};
shellPic('inside_kitchen', 440, { wall: '#f4cf94', dado: '#2f7f7c', door: 380, dc: '#b8703c' });
shellPic('inside_library', 440, {
  wall: '#a9b98a',
  dot: '#e8e6b8',
  dado: '#7d4a2c',
  style: 'stripe',
  door: 60,
  dc: '#2f7f7c',
  round: 1,
});
shellPic('inside_bedroom', 440, {
  wall: '#f3cfa6',
  dot: '#e2877a',
  dado: '#a14a50',
  style: 'stripe',
  door: 380,
  dc: '#a86438',
});
shellPic('inside_workshop', 440, {
  wall: '#d9a468',
  dado: '#7a4a2e',
  style: 'plank',
  door: 380,
  dc: '#8f5630',
  floor: '#9a5f38',
});
shellPic('inside_storeroom', 300, {
  wall: '#c99a66',
  dado: '#6d452c',
  style: 'plank',
  door: 250,
  dc: '#8f5630',
  floor: '#8f5a38',
});
shellPic('inside_greenhouse', 440, { glass: 1, door: 60, dc: '#3f8f78', round: 1 });

/* ---------- the broken kitchen from outside ---------- */
const board = (x0, y0, x1, y1, c) =>
  P(`M${x0} ${y0}L${x1} ${y1}`, 'none', `stroke="${OL}" stroke-width="13.500"`) +
  P(`M${x0 + 1.3} ${y0}L${x1 - 1.3} ${y1}`, 'none', `stroke="${c}" stroke-width="11"`) +
  P(`M${x0 + 2} ${y0 - 4}L${x1 - 2} ${y1 - 4}`, 'none', st(1.4, li(c, 0.55)), 'opacity=".8"') +
  P(
    `M${x0 + 4} ${y0 + 1}L${x1 - 14} ${y1 + 1.6}M${x0 + 20} ${y0 + 4}L${x1 - 3} ${y1 + 3.6}`,
    'none',
    st(0.7, dk(c, 0.5)),
    'opacity=".55"',
  ) +
  [
    [x0 + 5, y0],
    [x1 - 5, y1],
  ]
    .map(q => E(q[0], q[1], 1.5, 1.5, '#6d7884', st(0.7)))
    .join('');
pic(
  'front_kitchen_broken',
  275,
  158,
  () => {
    defs += '<clipPath id="wc"><rect x="41" y="46" width="129" height="79"/></clipPath>';
    return (
      `<image href="${b64('front_kitchen')}" width="275" height="158"/><g clip-path="url(#wc)"><rect x="36" y="40" width="142" height="90" fill="#1c2536" opacity=".78"/></g>` +
      P('M44 48l22 30-8 12M150 52l-16 22', 'none', st(1, '#c8dbe4'), 'opacity=".6"') +
      board(34, 54, 180, 74, '#b98550') +
      board(33, 116, 181, 98, '#a87444') +
      board(37, 87, 178, 85, '#c69560') +
      P('M12 72l5 9-4 7 5 8M196 118l-5 8 5 7M14 126l6 5-3 8', 'none', st(1.1, '#a58a64'))
    );
  },
  true,
);
pic('tarp', 275, 158, () => {
  let s = P(
    'M4 30Q70 34 138 30T271 30L273 148Q252 158 232 149T186 151 140 153 92 149 48 153 2 149Z',
    lin(['#ecd6a0', '#dcc087', '#b8985f']),
  );
  for (const x of [26, 68, 112, 158, 204, 246])
    s +=
      P(
        `M${x} 33Q${x - 7} 90 ${x - 3} 148L${x + 9} 149Q${x + 4} 90 ${x + 6} 33Z`,
        lin(['#a4834e', '#c9ab70'], 1, 0),
        no,
        'opacity=".42"',
      ) + P(`M${x + 13} 34Q${x + 9} 90 ${x + 15} 146`, 'none', st(2.4, '#fbeec4'), 'opacity=".5"');
  s += wood(1, 24, 273, 7, '#9a5f34');
  for (let x = 14; x < 270; x += 41)
    s += P(`M${x} 23V34`, 'none', st(4)) + P(`M${x} 23V34`, 'none', st(2.4, '#f0dfb2'));
  return (
    s +
    `<g transform="rotate(-3 138 92)">` +
    sh(139, 110, 27, 2, 0.25) +
    R(112, 74, 52, 34, lin(['#fff4d4', '#ecd2a0'])) +
    P('M124 100L146 85', 'none', st(4.4)) +
    P('M124 100L146 85', 'none', st(2.6, '#c98a50')) +
    P('M141 79l11 11 4-4-11-11z', lin(['#b9c4cc', '#6d7884'])) +
    E(138, 77, 1.6, 1.6, '#c4524a', st(0.7)) +
    '</g>'
  );
});
pic(
  'crate',
  52,
  40,
  () =>
    crateBox(3, 9, 46, 29) +
    wood(1, 4, 50, 7, '#cf9058') +
    `<g transform="rotate(-4 26 24)">` +
    R(16, 16, 20, 14, lin(['#fff4d4', '#ecd2a0']), 0.8, st(0.9)) +
    P('M19 25q4-7 9-3 4-1 5-4 1 9-6 9-5 1-8-2z', '#4a7fa8', st(0.7)) +
    '</g>',
);
const stall = open => () => {
  let s = sh(86, 164, 82, 4) + wood(12, 50, 7, 114, '#8f5630', { v: 1 }) + wood(153, 50, 7, 114, '#7d4a2a', { v: 1 });
  if (open) {
    s +=
      R(19, 62, 134, 60, lin(['#f6d79c', '#e0a864']), 0) +
      E(
        86,
        84,
        70,
        40,
        rad([
          [0, '#ffe9a8', 0.7],
          [1, '#ffd070', 0],
        ]),
        no,
      ) +
      wood(26, 90, 56, 4, '#a9683a');
    ['#c4524a', '#e0b33f', '#5f9a4a', '#efe2c4'].forEach((c, i) => (s += jar(29 + i * 13, 90, c, 12, 9)));
    s +=
      P('M96 104H134V114Q134 122 126 122H104Q96 122 96 114Z', lin(['#6d7884', '#3a4150'])) +
      R(93, 100, 44, 5, lin(['#a4b0ba', '#5c6673']), 2) +
      P('M106 98q-4-6 0-10t0-9M116 98q-4-6 0-10t0-9M126 98q-4-5 0-9', 'none', st(2, '#fff'), 'opacity=".55"') +
      P('M46 122v-7h22v7', lin(['#3f8fae', '#28607a'])) +
      E(57, 115, 11, 2.6, '#f0b06a', st(1)) +
      wood(6, 120, 160, 8, '#d9a062');
    for (let i = 0; i < 9; i++)
      s += wood(11 + i * 16.7, 128, 16.7, 36, mixc('#b8743f', '#9a5f34', rnd() * 0.6), { v: 1, r: 0 });
    for (const x of [40, 86, 132])
      s +=
        P(`M${x} 56V64`, 'none', st(1.2)) +
        E(
          x,
          72,
          17,
          17,
          rad([
            [0, '#ffe7a0', 0.8],
            [1, '#ffd070', 0],
          ]),
          no,
        ) +
        E(
          x,
          71,
          6,
          7.4,
          rad([
            [0, '#fffbe0'],
            [0.5, '#ffd766'],
            [1, '#e8913c'],
          ]),
        ) +
        P(`M${x - 5.5} 68q5.500 2 11 0M${x - 5.5} 74q5.500 2 11 0`, 'none', st(0.7, '#b8682c'));
  } else {
    for (let i = 0; i < 9; i++) s += wood(16, 64 + i * 11, 140, 11, mixc('#9a7450', '#7d5a3c', rnd() * 0.7), { r: 0 });
    s +=
      board(22, 72, 150, 156, '#b08a5c') +
      board(22, 156, 150, 72, '#b9946a') +
      `<g transform="rotate(-2 86 113)">` +
      R(60, 102, 52, 22, lin(['#f8ead0', '#dcc59a'])) +
      `<text x="86" y="117" font-family="Georgia,serif" font-weight="700" font-size="12" text-anchor="middle" fill="#5a3720">Salma’s</text></g>`;
  }
  const A = open ? '#2f8a86' : '#6d8a86',
    B = open ? '#fbeed2' : '#d3c7a8';
  for (let i = 0; i < 8; i++) {
    const x = 5 + i * 20.2,
      c = i % 2 ? A : B;
    s += P(
      `M${f1(x + (86 - x) * 0.1)} 24H${f1(x + 20.2 + (86 - x - 20.2) * 0.1)}L${f1(x + 20.2)} 54q-10 10-20.200 0Z`,
      lin([li(c, 0.3), c, dk(c, 0.26)]),
    );
  }
  return s + wood(10, 18, 152, 7, '#b8743f') + P('M20 28q60 3 132 0', 'none', st(1.2, '#fff'), 'opacity=".4"');
};
pic('stall_open', 172, 168, stall(true));
pic('stall_shut', 172, 168, stall(false));

/* ---------- barang 48 x 48 ---------- */
const shine = (x, y, l, a = -20) =>
  `<path d="M0 0q${l / 2} -${l * 0.28} ${l} 0" transform="translate(${x} ${y}) rotate(${a})" fill="none" ${st(1.8, '#fff')} opacity=".75"/>`;
const log = (x, y, l, a, w, c) =>
  `<g transform="translate(${x} ${y}) rotate(${a})">` +
  P(
    `M0 ${-w / 2}Q${l / 2} ${-w * 0.62} ${l} ${-w / 2}V${w / 2}Q${l / 2} ${w * 0.4} 0 ${w / 2}Z`,
    lin([li(c, 0.45), c, dk(c, 0.3)]),
  ) +
  P(
    `M4 ${-w * 0.1}q${l * 0.3} -1 ${l * 0.55} 0M9 ${w * 0.2}q${l * 0.2} 1 ${l * 0.5} 0`,
    'none',
    st(0.9, dk(c, 0.5)),
    'opacity=".7"',
  ) +
  E(
    l,
    0,
    w * 0.3,
    w / 2,
    rad([
      [0, '#c98e54'],
      [0.3, '#f3d6a4'],
      [0.6, '#dba86c'],
      [1, '#f3d6a4'],
    ]),
  ) +
  '</g>';
const bowl = (c, t) =>
  sh(24, 42, 15, 2.6) +
  P('M6 24Q8 42 24 42T42 24Z', lin(['#5aa3c0', '#33718f', '#1f4c66'], 1, 0.5)) +
  P('M10 31q14 6 28 0', 'none', st(1.8, '#f4e6c4'), 'opacity=".85"') +
  E(24, 24, 18.5, 6, lin(['#fff6e0', '#dcc7a0'])) +
  E(24, 24.4, 15.5, 4.5, lin([dk(c, 0.1), li(c, 0.3)]), st(0.9)) +
  t +
  P('M17 15q-3-4 0-7M25 14q-3-4 0-8M32 15q-3-4 0-7', 'none', st(1.8, '#fff'), 'opacity=".6"');
const bit = (x, y, r, c) =>
  E(
    x,
    y,
    r,
    r * 0.62,
    rad([
      [0, li(c, 0.5)],
      [1, c],
    ]),
    st(0.7),
  );
const packet = (c, art) =>
  sh(24, 43, 12, 2) +
  P('M11 10L13 8 16 10 19 8 22 10 25 8 28 10 31 8 34 10 37 8V42H11Z', lin(['#fff4d8', '#ecd2a0', '#c9a870'])) +
  R(11, 10.5, 26, 6.5, lin([li(c, 0.3), c]), 0, st(1)) +
  E(24, 29, 9.5, 9.5, '#fffaf0', st(1, '#b98a50')) +
  `<g transform="translate(12.500 17.500) scale(.42) translate(3 3)">${art}</g>`;
const radish = () =>
  P(
    'M24 20C10 17 9 38 24 41 39 38 38 17 24 20Z',
    rad(
      [
        [0, '#ff9db4'],
        [0.5, '#e2486c'],
        [1, '#a32650'],
      ],
      0.35,
      0.3,
      0.8,
    ),
  ) +
  P('M24 41q0 3 2 5', 'none', st(1.6, '#c98a9a')) +
  leaf(24, 21, 18, -34, '#4f9a3a') +
  leaf(24, 21, 18, 34, '#4f9a3a') +
  leaf(24, 22, 20, 0, '#7fbf45') +
  shine(15, 29, 7, -50);
const lettuce = () =>
  sh(24, 42, 14, 2.4) +
  [
    [-15, 28, -58],
    [15, 28, 58],
    [-11, 20, -34],
    [11, 20, 34],
    [0, 16, 0],
  ]
    .map(([x, y, a]) => leaf(24 + x * 0.4, 40, 21, a, '#4f9a3a'))
    .join('') +
  P(
    'M24 41C8 41 9 20 17 16 20 11 28 11 31 16 39 20 40 41 24 41Z',
    rad(
      [
        [0, '#eaf9b0'],
        [0.55, '#a6d656'],
        [1, '#5fa53a'],
      ],
      0.45,
      0.4,
      0.7,
    ),
  ) +
  P('M24 39V20M24 32q-6-3-8-8M24 32q6-3 8-8M24 26q-3-2-4-6M24 26q3-2 4-6', 'none', st(1, '#f2fbd0'), 'opacity=".85"');
const potato = () =>
  sh(25, 40, 17, 2.4) +
  P(
    'M8 30C5 20 18 13 26 18 34 22 33 36 22 38 14 40 10 37 8 30Z',
    rad(
      [
        [0, '#f0cb92'],
        [0.6, '#cb9854'],
        [1, '#93662f'],
      ],
      0.35,
      0.3,
      0.8,
    ),
  ) +
  P(
    'M24 33C23 25 34 21 40 26 45 32 42 41 33 41 27 41 25 38 24 33Z',
    rad(
      [
        [0, '#e6bc80'],
        [0.6, '#ba8644'],
        [1, '#855a28'],
      ],
      0.35,
      0.3,
      0.8,
    ),
  ) +
  [
    [15, 26],
    [22, 31],
    [17, 34],
    [33, 31],
    [37, 36],
  ]
    .map(q => P(`M${q[0]} ${q[1]}q1.500 1 3 0`, 'none', st(1, '#7a5226')))
    .join('');
const IT = {
  wood: () => sh(24, 40, 18, 2.6) + log(9, 17, 25, 38, 8, '#96603a') + log(6, 33, 32, -26, 10, '#b57c4a'),
  kelp: () =>
    [
      [14, '#2f7a48', -6],
      [32, '#3a8a4c', 7],
      [23, '#69ad42', 0],
    ]
      .map(
        ([x, c, b]) =>
          P(
            `M${x} 43Q${x - 7} 34 ${x + b * 0.3} 26T${x + b} 6Q${x + 6 + b} 16 ${x + 5} 26T${x + 5} 43Z`,
            lin([li(c, 0.4), c, dk(c, 0.25)]),
          ) +
          [36, 28, 20, 13]
            .map((y, i) => leaf(x + (i % 2 ? 4 : 0) + b * (1 - y / 43) * 0.7, y + 3, 10, i % 2 ? 62 : -62, c))
            .join(''),
      )
      .join(''),
  scrap: () =>
    sh(24, 40, 17, 2.4) +
    P('M5 25L20 9 31 15 17 33Z', lin(['#d6dfe4', '#93a1ac', '#5f6c78'], 1, 1)) +
    P('M10 24L20 13M17 27L25 17', 'none', st(1.3, '#fff'), 'opacity=".6"') +
    P('M27 17l3 2M9 25l3 3', 'none', st(2, '#a85a30')) +
    `<g transform="translate(30 29)">` +
    [0, 45, 90, 135, 180, 225, 270, 315]
      .map(a => `<rect x="-3" y="-14" width="6" height="7" rx="1" transform="rotate(${a})" fill="#b8683a" ${st(1)}/>`)
      .join('') +
    E(
      0,
      0,
      10,
      10,
      rad(
        [
          [0, '#f0a870'],
          [0.6, '#b8683a'],
          [1, '#743b20'],
        ],
        0.35,
        0.3,
        0.8,
      ),
    ) +
    E(0, 0, 3.8, 3.8, '#4a2a1c') +
    '</g>',
  glass: () =>
    sh(24, 41, 14, 2.2) +
    P('M12 29L20 9 36 17 33 36 18 40Z', lin(['#c9fbee', '#62cbb9', '#2c8f8c'], 1, 1), st(1.3, '#1f5a5c')) +
    P('M12 29L24 22 20 9M24 22L36 17M24 22L33 36M24 22L18 40', 'none', st(0.9, '#eafff8'), 'opacity=".75"') +
    P('M20 9L24 22 36 17Z', '#fff', no, 'opacity=".3"'),
  mushroom: () =>
    sh(24, 42, 12, 2.2) +
    P('M19 25C20 33 17 38 17 41 21 44 28 44 31 41 31 38 28 33 29 25Z', lin(['#fff8e6', '#e2cba0'], 1, 0)) +
    P(
      'M5 26C5 12 15 6 24 6S43 12 43 26C38 30 30 28 24 28S10 30 5 26Z',
      rad(
        [
          [0, '#ff9a70'],
          [0.5, '#dd5a3a'],
          [1, '#97302c'],
        ],
        0.38,
        0.25,
        0.8,
      ),
    ) +
    [
      [16, 16, 4],
      [28, 12, 3.6],
      [35, 21, 3.2],
      [24, 22, 2.6],
      [11, 23, 2],
    ]
      .map(q => E(q[0], q[1], q[2], q[2] * 0.8, '#fff2da', no))
      .join('') +
    shine(12, 13, 9, -34),
  clam: () =>
    sh(24, 41, 16, 2.4) +
    P('M24 41C10 41 3 30 6 20 10 8 38 8 42 20 45 30 38 41 24 41Z', lin(['#fbe2d2', '#eab9a6', '#bd8074'])) +
    [-15, -10, -5, 0, 5, 10, 15]
      .map(a =>
        P(
          `M24 40Q${24 + a * 0.7} 26 ${24 + a} ${12 + Math.abs(a) * 0.35}`,
          'none',
          st(1.1, '#a8695f'),
          'opacity=".75"',
        ),
      )
      .join('') +
    P('M9 24q15-11 30 0', 'none', st(1.6, '#fff'), 'opacity=".4"') +
    P('M17 40q7 4 14 0l-2-4h-10z', lin(['#e2a898', '#a8695f'])),
  radish: () => sh(24, 44, 11, 2) + radish(),
  lettuce,
  potato,
  s_radish: () => packet('#e2486c', radish()),
  s_lettuce: () => packet('#7fbf45', lettuce()),
  s_potato: () => packet('#cb9854', potato()),
  broth: () =>
    bowl('#86ad4e', leaf(18, 26, 8, 60, '#2f7a48') + leaf(27, 27, 8, -70, '#3a8a4c') + bit(33, 24, 2.4, '#cfe88a')),
  soup: () =>
    bowl(
      '#e2764c',
      bit(16, 24, 3.2, '#ff9db4') +
        bit(24, 26, 3.2, '#e2486c') +
        bit(31, 23, 3, '#ff9db4') +
        leaf(22, 24, 6, 50, '#4f9a3a'),
    ),
  stew: () =>
    bowl(
      '#a5642f',
      bit(16, 24, 3.4, '#f3dfb8') +
        bit(25, 22.5, 3, '#dd5a3a') +
        bit(31, 25.5, 3.4, '#f3dfb8') +
        leaf(24, 27, 6, -60, '#4f9a3a'),
    ),
  salad: () =>
    sh(24, 42, 15, 2.6) +
    [-60, -30, 0, 30, 60].map((a, i) => leaf(24 + a * 0.12, 27, 17, a, i % 2 ? '#7fbf45' : '#4f9a3a')).join('') +
    bit(17, 19, 3.6, '#e2486c') +
    bit(30, 18, 3.6, '#ff9db4') +
    bit(24, 14, 3.2, '#e2486c') +
    P('M6 24Q8 42 24 42T42 24Q24 31 6 24Z', lin(['#d9a062', '#a4653a', '#6d3f26'], 1, 0.5)) +
    P('M12 32q12 5 24 0', 'none', st(1.3, '#f3cf98'), 'opacity=".6"'),
  chowder: () =>
    bowl(
      '#f0dcae',
      `<g transform="translate(11 14) scale(.24)">${P('M24 41C10 41 3 30 6 20 10 8 38 8 42 20 45 30 38 41 24 41Z', '#eab9a6', st(4))}</g>` +
        bit(28, 25, 3.2, '#cb9854') +
        bit(34, 23, 2.4, '#cb9854') +
        leaf(24, 27, 6, 50, '#4f9a3a'),
    ),
  coin: () =>
    sh(24, 42, 13, 2.2) +
    E(
      24,
      25,
      17,
      17,
      rad(
        [
          [0, '#fff0a0'],
          [0.6, '#f3b735'],
          [1, '#b0721a'],
        ],
        0.35,
        0.3,
        0.8,
      ),
    ) +
    E(24, 25, 12.5, 12.5, 'none', st(1.5, '#b57a1c')) +
    P('M24 17q8 8 0 16-8-8 0-16zM16 25h16', '#ffe58a', st(1.4, '#a86c18')) +
    shine(12, 18, 8, -42),
  star: () =>
    P(
      'M24 5L29.600 17.200 43 18.800 33 27.800 35.800 41 24 34.400 12.200 41 15 27.800 5 18.800 18.400 17.200Z',
      rad(
        [
          [0, '#fff6b8'],
          [0.5, '#ffd23f'],
          [1, '#e8971f'],
        ],
        0.42,
        0.32,
        0.7,
      ),
      st(1.8),
    ) + P('M24 10L27.500 19', 'none', st(1.8, '#fff'), 'opacity=".8"'),
};
const names = Object.keys(IT);
names.forEach(n => pic('_' + n, 48, 48, IT[n]));
/* ---------- plants in the bed, 24 x 44, four stages ---------- */
const CR = { radish: ['#4f9a3a', '#8fc63f'], lettuce: ['#5fa53a', '#b9e06a'], potato: ['#2f7a3c', '#69ad42'] };
for (const k in CR)
  for (let s = 0; s < 4; s++)
    pic(`_p_${k}_${s}`, 24, 44, () => {
      const [a, b] = CR[k],
        y = 43;
      let q = sh(12, y, 8, 1.4, 0.35);
      if (!s)
        return (
          q +
          P(`M12 ${y}V${y - 6}`, 'none', st(2.4)) +
          P(`M12 ${y}V${y - 6}`, 'none', st(1.3, '#9ad15a')) +
          leaf(12, y - 5, 7, -52, b) +
          leaf(12, y - 5, 7, 52, b)
        );
      if (k === 'lettuce') {
        const r = [0, 7, 9.5, 11.5][s];
        for (const g of [-72, 72, -46, 46, -20, 20]) q += leaf(12, y, r * 1.15, g, mixc(a, b, 1 - Math.abs(g) / 90));
        if (s > 1)
          q +=
            P(
              `M12 ${y}C${12 - r * 0.6} ${y} ${12 - r * 0.5} ${y - r * 1.15} 12 ${y - r * 1.25}S${12 + r * 0.6} ${y} 12 ${y}Z`,
              rad(
                [
                  [0, '#f0fbc4'],
                  [0.6, b],
                  [1, a],
                ],
                0.45,
                0.4,
                0.7,
              ),
              st(1, '#2f5a26'),
            ) + P(`M12 ${y - 2}V${y - r * 0.7}`, 'none', st(0.8, '#f6ffd8'));
        return q;
      }
      const h = [0, 13, 22, 27][s] + (k === 'potato' && s < 3 ? 2 : 0);
      q +=
        P(`M12 ${y}Q11 ${y - h / 2} 12 ${y - h}`, 'none', st(3)) +
        P(`M12 ${y}Q11 ${y - h / 2} 12 ${y - h}`, 'none', st(1.7, a));
      for (let j = 3, i = 0; j < h; j += 4.4, i++)
        q +=
          leaf(12, y - j, 10.5 - j * 0.12, i % 2 ? 62 : -62, a) +
          leaf(12, y - j - 1, 9.5 - j * 0.1, i % 2 ? -44 : 44, mixc(a, b, 0.5));
      q += leaf(12, y - h + 3, 10, -16, b) + leaf(12, y - h + 3, 9, 20, b);
      if (s === 3 && k === 'radish')
        q +=
          P(
            `M12 ${y - 11}C3 ${y - 12} 2 ${y} 12 ${y}S21 ${y - 12} 12 ${y - 11}Z`,
            rad(
              [
                [0, '#ff9db4'],
                [0.5, '#e2486c'],
                [1, '#a32650'],
              ],
              0.35,
              0.3,
              0.8,
            ),
          ) + shine(7, y - 6, 4, -40);
      if (s === 3 && k === 'potato')
        q +=
          [
            [7, -h - 3],
            [15, -h - 6],
            [13, -h + 3],
          ]
            .map(
              ([x, d]) =>
                [0, 72, 144, 216, 288]
                  .map(
                    g =>
                      `<ellipse cx="0" cy="-2.200" rx="1.500" ry="2.200" transform="translate(${x} ${y + d + 6}) rotate(${g})" fill="#f4e8ff" ${st(0.5, '#7a5a90')}/>`,
                  )
                  .join('') + E(x, y + d + 6, 1.2, 1.2, '#ffd23f', no),
            )
            .join('') +
          P(
            `M4 ${y}q-1-6 5-6t6 6z`,
            rad(
              [
                [0, '#f0cb92'],
                [1, '#a8763a'],
              ],
              0.4,
              0.3,
              0.8,
            ),
            st(1),
          );
      return q;
    });

(async () => {
  const b = await chromium.launch(),
    only = process.argv[2],
    out = {};
  const p = await b.newPage();
  for (const n in PCS) {
    const q = PCS[n];
    pic(
      '=' + n,
      q.w * G + PAD * 2,
      q.h * G + PAD * 2,
      () => `<g transform="translate(${PAD} ${PAD}) scale(${G})">${q.f()}</g>`,
    );
    SIZE['=' + n][2] = KP;
  }
  const L = Object.keys(PIC).filter(
    n => !only || n.includes(only) || (only === 'items' && n[0] === '_') || (only === 'decor' && n[0] === '='),
  );
  for (const n of L) {
    const [w, h, k = K] = SIZE[n];
    await p.setViewportSize({ width: Math.ceil(w * k), height: Math.ceil(h * k) });
    await p.setContent(`<style>*{margin:0;background:transparent}svg{display:block}</style>${PIC[n]()}`);
    if (n === 'front_kitchen_broken') await p.waitForTimeout(60);
    out[n] = (await p.screenshot({ omitBackground: true })).toString('base64');
  }
  await p.setContent('<canvas></canvas>');
  const webp = async (w, h, L, q = 0.93) =>
    Buffer.from(
      (
        await p.evaluate(
          async ([w, h, L, q]) => {
            const c = document.createElement('canvas');
            c.width = w;
            c.height = h;
            const g = c.getContext('2d');
            for (const [s, x, y] of L) {
              const i = new Image();
              i.src = 'data:image/png;base64,' + s;
              await i.decode();
              g.drawImage(i, x, y);
            }
            return c.toDataURL('image/webp', q);
          },
          [w, h, L, q],
        )
      ).split(',')[1],
      'base64',
    );
  for (const n of L)
    if (!'_='.includes(n[0])) {
      const [w, h, k = K] = SIZE[n];
      fs.writeFileSync(D + n + '.webp', await webp(w * k, h * k, [[out[n], 0, 0]], 0.9));
    }
  if (out._wood) {
    fs.writeFileSync(
      D + 'items.webp',
      await webp(
        96 * names.length,
        96,
        names.map((n, i) => [out['_' + n], i * 96, 0]),
      ),
    );
    fs.writeFileSync(
      D + 'plants.webp',
      await webp(
        192,
        264,
        Object.keys(CR).flatMap((k, r) => [0, 1, 2, 3].map(s => [out[`_p_${k}_${s}`], s * 48, r * 88])),
      ),
    );
  }
  if (out['=stove']) {
    // pack the furniture into one sheet
    const Q = Object.keys(PCS)
        .map(n => ({ n, w: Math.ceil(SIZE['=' + n][0] * KP), h: Math.ceil(SIZE['=' + n][1] * KP) }))
        .sort((a, b) => b.h - a.h),
      WD = 2048;
    let x = 0,
      y = 0,
      rh = 0;
    const A = {},
      S = [];
    for (const q of Q) {
      if (x + q.w > WD) {
        x = 0;
        y += rh + 2;
        rh = 0;
      }
      A[q.n] = [x, y, q.w, q.h, +(PCS[q.n].w * G).toFixed(1), +(PCS[q.n].h * G).toFixed(1)];
      S.push([out['=' + q.n], x, y]);
      x += q.w + 2;
      rh = Math.max(rh, q.h);
    }
    fs.writeFileSync(D + 'decor.webp', await webp(WD, y + rh, S));
    fs.writeFileSync(
      path.join(D, '..', 'js', 'decor-art.js'),
      `/* made by art/cutouts/interior.js: [x, y, width, height on the sheet, width, height in the world]; margin ${PAD} units, ${KP} pixels per unit */\nconst DECOR_ART = { pad: ${PAD}, k: ${KP}, G: ${G}, at: ${JSON.stringify(A)} };\n`,
    );
    console.log('furniture sheet', WD, y + rh, Q.length);
  }
  await b.close();
})();
