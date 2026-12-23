/* LOOKS: who he is, chosen on the first page (js/first.js) and at the wardrobe. Skin, hair, shirt, trousers, and hat of the hero.
   The painting is dyed, not painted again: every dot keeps its place between line, shade, and light, and only the colour changes. The same way
   art/kit/people.py dresses the town. A page opened by double-click may not read its pictures, so there he stays as he was painted.
   Kept: DAY.state.me = { name, boat, flag, and one word for each part below }. A part that is missing is as in the painting */
'use strict';
const LOOKS = (() => {
  const CLOTH = {
    linen: '#f8ead2',
    straw: '#f0c25a',
    rust: '#d0714a',
    rose: '#e39a92',
    sage: '#a3b888',
    sky: '#9cc3d2',
    teal: '#3d8583',
    plum: '#8d5f80',
  };
  /* part: [name, colour]; the first of each row is the painting's own */
  const PARTS = {
    who: { n: 'You are', of: { boy: 'A boy', girl: 'A girl' } },
    cut: { n: 'Hair', of: { short: 'crop', bob: 'bob', braid: 'braid', bun: 'bun' } },
    wear: { n: 'Trousers or skirt', of: { trousers: '', skirt: '' } },
    skin: { n: 'Skin', of: { own: '#fec286', fair: '#fdd3ab', tan: '#e3a26c', brown: '#c07f50', deep: '#8d5638' } },
    hair: { n: 'Hair', of: { own: '#33261f', black: '#2b2a38', chestnut: '#6d3f28', copper: '#b9582e', honey: '#cf9a4a', silver: '#cfc8c4' } }, // prettier-ignore
    shirt: { n: 'Shirt', of: CLOTH },
    legs: { n: 'Trousers', of: { own: '#245571', ink: '#3d3947', moss: '#4f6f50', earth: '#80553a', sand: '#c2a071', wine: '#7d3d4a' } }, // prettier-ignore
    hat: { n: 'Hat', of: { straw: '#fcd589', sun: '#f3e6c8', cap: '#35688a', red: '#c4513f', bandana: '#dda544', none: '' } }, // prettier-ignore
  };
  const FIRST = Object.fromEntries(Object.entries(PARTS).map(([k, q]) => [k, Object.keys(q.of)[0]]));
  const INK = [15, 13, 17],
    WAS = {
      skin: ['#fec286', '#e7a066'],
      shirt: ['#f8ead2', '#b2a28d'],
      legs: ['#245571', '#142f43'],
      straw: ['#fcd589', '#ce9e55'],
      hair: ['#3a2b23', '#16100d'],
    };
  const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)),
    hexa = c =>
      '#' +
      c
        .map(v =>
          Math.round(clamp(v, 0, 255))
            .toString(16)
            .padStart(2, '0'),
        )
        .join(''),
    lum = (r, g, b) => 0.3 * r + 0.59 * g + 0.11 * b,
    soft = (x, a, b) => {
      const t = clamp((x - a) / (b - a), 0, 1);
      return t * t * (3 - 2 * t);
    },
    /* the shaded side of a colour: darker, a little cooler */
    shade = c => {
      const k = 0.6 + (0.12 * (c[0] + c[1] + c[2])) / 765;
      return [c[0] * k * 0.98, c[1] * k * 0.95, c[2] * k * 1.03];
    },
    warm = c => [c[0] * 0.91, c[1] * 0.82, c[2] * 0.75]; // skin in the shade, never grey
  /* line stays line, shade becomes the new shade, light the new light. some(r, g, b): how much of a dot is meant, 0 to 1 */
  function dye(D, W, [x, y, w, h], was, lit, low = shade(lit), some) {
    const [b, s] = WAS[was].map(c => lum(...rgb(c))),
      ink = lum(...INK);
    for (let j = y; j < y + h; j++)
      for (let i = x; i < x + w; i++) {
        const k = (j * W + i) * 4;
        if (!D[k + 3]) continue;
        const v = lum(D[k], D[k + 1], D[k + 2]),
          m = some ? some(D[k], D[k + 1], D[k + 2]) : 1;
        if (!m) continue;
        const t = clamp((v - ink) / (s - ink), 0, 1) ** 1.3,
          u = clamp((v - s) / (b - s), 0, 1),
          glow = clamp((v - b) / (255 - b), 0, 1) * 0.5;
        for (let n = 0; n < 3; n++) {
          let c = v < s ? INK[n] + (low[n] - INK[n]) * t : low[n] + (lit[n] - low[n]) * u;
          c += (255 - c) * glow;
          D[k + n] += (c - D[k + n]) * m;
        }
      }
  }
  const hue = (r, g, b) => (r - b) / Math.max(r, 1), // skin and leather are far from grey, linen is near
    isSkin = (r, g, b) => soft(hue(r, g, b), 0.24, 0.36),
    isCloth = (r, g, b) => 1 - soft(hue(r, g, b), 0.24, 0.36);
  const now = () => ({ ...FIRST, ...Object.fromEntries(Object.entries(DAY.state.me || {}).filter(([k, v]) => PARTS[k]?.of[v] != null)) }); // prettier-ignore

  /* what makeFigure(...).dress wants, for a choice of parts */
  function outfit(q) {
    const own = k => q[k] === FIRST[k],
      col = k => rgb(PARTS[k].of[q[k]]),
      look = {},
      P = HERO_ART.part,
      straw = q.hat === 'straw' || q.hat === 'sun',
      plain = straw && q.cut === 'short' && q.who === 'boy' && q.wear === 'trousers', // as he was painted, his own hair included
      two = c => [hexa(c), hexa(shade(c))],
      top = plain ? null : { hair: q.hair, cut: q.cut === 'short' ? 'mop' : q.cut, lashes: q.who === 'girl', ...(q.wear === 'skirt' ? { skirt: [...two(col('legs')), 31], calf: 0.68 } : {}), hat: straw ? ['straw'] : q.hat === 'none' ? undefined : [q.hat === 'bandana' ? 'kerchief' : 'cap', ...two(col('hat'))] }; // prettier-ignore
    const put = (k, f) => own(k) || f(col(k));
    put('skin', c =>
      Object.assign(look, { SKIN: hexa(c), SKIN2: hexa(warm(c)), NECK: hexa(warm(c).map(v => v * 0.95)) }),
    );
    put('hair', c => Object.assign(look, { HAIR: hexa(c), HAIR2: hexa(shade(c)), HAIR3: hexa(c.map(v => v + (255 - v) * 0.16)) })); // prettier-ignore
    put('shirt', c => {
      for (const n of ['SHIRT', 'SLEEVE', 'COLLAR']) Object.assign(look, { [n]: hexa(c), [n + '2']: hexa(shade(c)) });
    });
    /* under a skirt the legs are stockings: dark under a light one, light under a dark one */
    const under = q.wear === 'skirt' ? rgb(lum(...col('legs')) > 80 ? '#4a4252' : '#e6d6bd') : null,
      legs = under || col('legs');
    if (under || !own('legs')) Object.assign(look, { JEAN: hexa(legs), JEAN2: hexa(shade(legs)) });
    if (q.hat === 'sun') Object.assign(look, { HAT: hexa(col('hat')), HAT2: hexa(shade(col('hat'))) });
    if (!Object.keys(look).length) return { look, im: images.hero, top };
    const im = document.createElement('canvas'),
      g = im.getContext('2d', { willReadFrequently: true });
    im.width = images.hero.width;
    im.height = images.hero.height;
    im.piece = true; // for the card it is a picture like the painting itself: js/glass.js
    g.drawImage(images.hero, 0, 0);
    let all;
    try {
      all = g.getImageData(0, 0, im.width, im.height);
    } catch {
      return { look: {}, im: images.hero, top };
    }
    const D = all.data,
      on = (names, ...a) => names.split(' ').forEach(n => dye(D, im.width, P[n], ...a));
    put('skin', c => {
      const low = warm(c);
      on('earL earR handL handR nose', 'skin', c, low);
      on('eyeL eyeR', 'skin', c, low, (r, g, b) => soft(hue(r, g, b), 0.18, 0.34) * soft(r, 120, 170));
      on('collar', 'skin', c, low, isSkin);
      for (const n of ['blushL', 'blushR']) {
        const [x, y, w, h] = P[n];
        for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) [214, 84, 66].forEach((v, k) => (D[(j * im.width + i) * 4 + k] = c[k] * 0.55 + v * 0.45)); // prettier-ignore
      }
    });
    put('hair', c => {
      on('hair', 'hair', c.map(v => v + (255 - v) * 0.08), shade(c)); // prettier-ignore
      const dark = shade(c).map(v => v * (q.hair === 'silver' ? 0.8 : 0.6));
      for (const n of ['browL', 'browR']) {
        const [x, y, w, h] = P[n];
        for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) dark.forEach((v, k) => (D[(j * im.width + i) * 4 + k] = v)); // prettier-ignore
      }
    });
    put('shirt', c => {
      on('cuffL cuffR armL armR', 'shirt', c);
      on('shirt collar', 'shirt', c, undefined, isCloth);
    });
    if (under || !own('legs')) on('legL legR', 'legs', legs);
    if (q.hat === 'sun') {
      const band = (r, g, b) => soft(lum(r, g, b), 62, 84);
      on('hatBack hatFront', 'straw', col('hat'), undefined, band);
    }
    g.putImageData(all, 0, 0);
    return { look, im, top };
  }
  /* the hero of the world puts it on; anybody else made by makeFigure can try it on, for the picture beside the page */
  function wear(f = HERO, q = now()) {
    const { look, im, top } = outfit({ ...FIRST, ...q });
    f.dress(look, im, top);
  }
  return { PARTS, CLOTH, FIRST, now, wear };
})();
