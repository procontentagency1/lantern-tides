/* The signs around the picture on many screen sizes: no overlaps, no clipped words, English only. */
'use strict';
const { test, REPAIRED, DEVICES } = require('./helpers');
const INDONESIAN =
  /\b(yang|dan|untuk|kapal|ruangan|tidak|belum|kiri|kanan|kemudi|geladak|atau|sudah|pulau|kamar|dapur|tangga|masuk|keluar|simpan)\b/i;
for (const [w, h] of [
  [390, 844],
  [360, 640],
  [640, 300],
  [412, 915],
  [915, 412],
])
  DEVICES[`${w}x${h}`] = { viewport: { width: w, height: h }, hasTouch: true, isMobile: true };
test(
  'screens',
  async (first, open) => {
    await Promise.all(
      ['390x844', '360x640', '640x300', '412x915', '915x412'].map(async size => {
        const t = await open(size, REPAIRED),
          look = async where => {
            const r = await t.eval(() => {
              const shown = i =>
                i === 'toast'
                  ? document.getElementById(i).classList.contains('on')
                  : !document.querySelector(`[aria-expanded=false] #${i}`);
              const B = ['voyage', 'status', 'info', 'btns', 'bHere', 'menu', 'goal', 'goalS', 'helm', 'toast']
                  .map(i => [i, document.getElementById(i).getBoundingClientRect()])
                  .filter(b => b[1].width && shown(b[0])),
                hits = [];
              for (const [a, p] of B)
                for (const [b, q] of B)
                  if (
                    a < b &&
                    !(a === 'info' && b === 'status') &&
                    !(a === 'goal' && b === 'goalS') &&
                    !(a === 'bHere' && (b === 'btns' || b === 'menu')) && // inside its row; away while the menu is open
                    p.left < q.right - 1 &&
                    q.left < p.right - 1 &&
                    p.top < q.bottom - 1 &&
                    q.top < p.bottom - 1
                  )
                    hits.push(a + '/' + b);
              return {
                hits,
                text: [...document.querySelectorAll('body *')]
                  .filter(e => !e.children.length && e.offsetParent && e.tagName !== 'SCRIPT')
                  .map(e => [e.textContent, e.clientWidth > 0 && e.scrollWidth > e.clientWidth + 2]),
              };
            });
            t.ok(!r.hits.length, `${size} ${where}: signs overlap ${r.hits}`);
            for (const [s, cut] of r.text) {
              if (cut) t.ok(false, `${size} ${where}: clipped "${s}"`);
              if (INDONESIAN.test(s)) t.ok(false, `${size} ${where}: not English "${s}"`);
            }
          };
        await look('deck');
        await t.click('#bMenu');
        await look('menu');
        await t.shot('menu');
        await t.click('#bHelp');
        await look('help');
        await t.click('#mClose');
        await t.menu('#bBuild');
        await t.wait(500);
        await look('arrange');
        await t.shot('arrange');
        await t.click('#bDone');
        await t.eval(() => {
          game.player.st = 'helm';
        });
        await t.wait(500);
        await look('helm');
        await t.shot('helm');
        await t.page.close();
      }),
    );
  },
  { device: 'phone', save: REPAIRED },
);
