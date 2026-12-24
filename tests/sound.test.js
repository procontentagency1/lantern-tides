/* Sound without a loudspeaker: every row is played into memory and measured, and the bell in the menu is remembered. */
'use strict';
const { test, REPAIRED } = require('./helpers');
test(
  'sound',
  async (t, open) => {
    const { ok, eval: E, click, wait, page } = t;
    const L = await E(async () => {
      const out = {};
      for (const name of [...Object.keys(SOUND.SOUNDS), ...SOUND.BEDS]) {
        /* the sea is made of chance, and one take in forty has a higher wave: the middle one of three counts */
        const takes = [];
        const high = d => d.reduce((m, v) => Math.max(m, Math.abs(v)), 0);
        for (let i = 0; i < (SOUND.BEDS.includes(name) ? 3 : 1); i++) takes.push(await SOUND.record(name));
        const d = takes.sort((a, b) => high(a) - high(b))[takes.length >> 1];
        let peak = 0,
          sum = 0,
          bad = 0;
        for (const v of d) {
          if (!Number.isFinite(v)) bad++;
          peak = Math.max(peak, Math.abs(v));
          sum += v * v;
        }
        const end = Math.max(...d.slice(-400).map(Math.abs));
        /* how fast it jumps up, and how much of it lies above 2.5 kHz: what a simple filter takes away */
        let i0 = 0;
        while (Math.abs(d[i0]) < peak * 0.1) i0++;
        let i1 = i0;
        while (Math.abs(d[i1]) < peak * 0.9) i1++;
        let low = 0,
          low2 = 0,
          sharp = 0;
        const k = 1 - Math.exp((-2 * Math.PI * 2500) / 44100);
        for (const v of d) {
          low += k * (v - low);
          low2 += k * (low - low2);
          sharp += (v - 2 * low + low2) ** 2;
        }
        out[name] = {
          rise: (i1 - i0) / 44.1,
          sharp: sharp / sum,
          peak,
          loud: Math.sqrt(sum / d.length),
          sec: d.length / 44100,
          bad,
          end,
        };
      }
      return out;
    });
    const all = Object.entries(L);
    if (process.env.V)
      for (const [n, q] of all)
        console.log(
          n.padEnd(11),
          q.sec.toFixed(2),
          'peak',
          q.peak.toFixed(3),
          'sharp',
          q.sharp.toFixed(3),
          'rise',
          q.rise.toFixed(1),
          'loud',
          q.loud.toFixed(4),
        );
    ok(all.length > 35, `${all.length} sounds`);
    // breath in a sound is made of chance: the same one measures up to a tenth louder or softer
    const beds = await E(() => SOUND.BEDS);
    for (const [n, q] of all) {
      ok(n === 'cricket' || q.sharp < 0.06, `${n} is not sharp (${(q.sharp * 100).toFixed(1)} %)`);
      ok(q.rise > 5, `${n} does not begin at once (${q.rise.toFixed(1)} ms)`);
      if (beds.includes(n)) {
        ok(q.peak < 0.2, `${n} stays in the background (${q.peak.toFixed(3)})`);
        continue;
      }
      ok(!q.bad && q.peak > 0.006, `${n} can be heard (${q.peak.toFixed(3)})`);
      ok(q.peak < 0.38, `${n} is not too loud (${q.peak.toFixed(3)})`);
      ok(q.sec < 3.6, `${n} is short (${q.sec.toFixed(1)} s)`);
      ok(q.end < 0.02, `${n} fades out, no click at its end (${q.end.toFixed(3)})`);
    }
    /* every name the game asks for exists */
    const fs = require('fs'),
      path = require('path'),
      dir = path.join(__dirname, '..', 'js');
    for (const f of fs.readdirSync(dir))
      for (const m of fs
        .readFileSync(path.join(dir, f), 'utf8')
        .matchAll(/(?:SOUND\.play|host\.sound|\bnow)\('(\w+)'|sound: '(\w+)'/g))
        if (f !== 'sound.js' || m[0].startsWith('now')) ok(L[m[1] || m[2]], `${f} plays ${m[1] || m[2]}, which exists`);

    /* no sound before the first touch, then it runs; the bell goes round and is remembered */
    ok(!(await E(() => SOUND.running)), 'silent before the first touch');
    await page.touchscreen.tap(300, 150);
    ok(await t.until(() => SOUND.running), 'a touch starts it');
    await click('#bMenu');
    ok((await page.textContent('#bSound')) === 'Sound', 'the bell says Sound');
    await click('#bSound');
    ok((await page.textContent('#bSound')) === 'Soft', 'then Soft');
    await click('#bSound');
    ok((await page.textContent('#bSound')) === 'Muted', 'then Muted');
    ok(await page.isVisible('#menu'), 'the menu stays open');
    await page.reload();
    await page.waitForFunction(() => window.game && document.getElementById('load').classList.contains('off'));
    ok((await E(() => SOUND.level)) === 'off', 'still muted after a visit');
    await page.mouse.click(300, 150);
    await wait(200);
    ok(!(await E(() => SOUND.running)), 'muted: nothing runs at all');
    await t.shot('menu');
  },
  { save: REPAIRED },
);
