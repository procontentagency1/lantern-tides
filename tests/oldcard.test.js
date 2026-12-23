/* An old phone: its card takes no picture larger than 4096, or even 2048, and shows black instead. Nothing may be handed over larger, and it must look the same. */
'use strict';
const { test, REPAIRED } = require('./helpers');
const most = +process.env.MOST || 2048; // the least a card with WebGL 2 may offer; many phones: 4096
test(
  'oldcard',
  async ({ ok, eval: E, wait }) => {
    await wait(1500);
    const [largest, max] = await E(() => [GLASS_COUNT.largest, GLASS.limit()]);
    ok(max === most, `a card that takes ${most}: ${max}`);
    ok(largest > 0 && largest <= most, `nothing larger is handed to it (${largest})`);
    /* every icon and every creature, by the card and by a plain canvas */
    const off = await E(() => {
      const bad = [];
      for (const [n, one] of [
        ['items', 96],
        ['wild', 360],
        ['decor', 512],
      ]) {
        const im = images[n];
        for (let x = 0; x + one <= im.width; x += one) {
          const h = Math.min(im.height, 210),
            y = im.height - h,
            c = document.createElement('canvas');
          c.width = one;
          c.height = h;
          const g = c.getContext('2d', { willReadFrequently: true });
          g.fillStyle = '#fff';
          g.fillRect(0, 0, one, h);
          g.drawImage(im, x, y, one, h, 0, 0, one, h);
          const a = g.getImageData(0, 0, one, h).data,
            b = GLASS.proof(im, x, y, one, h);
          let d = 0;
          for (let i = 0; i < a.length; i += 4)
            d += Math.abs(a[i] - b[i]) + Math.abs(a[i + 1] - b[i + 1]) + Math.abs(a[i + 2] - b[i + 2]);
          if (d / (a.length / 4) > 6) bad.push(`${n} ${x}: ${(d / (a.length / 4)).toFixed(1)}`);
        }
      }
      return bad;
    });
    ok(!off.length, 'every picture looks as it should ' + off.slice(0, 5).join(', '));
  },
  { save: REPAIRED, device: 'phone', query: '?glmax=' + most, gl: true },
);
