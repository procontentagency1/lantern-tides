/* Sound without a loudspeaker: every row is played into memory and measured, and the bell in the menu is remembered. */
'use strict';
const { test, REPAIRED } = require('./helpers');
test(
  'sound',
  async (t, open) => {
    const { ok, eval: E, click, wait, page } = t;
    const L = await E(async () => {
      const out = {};
      for (const name in SOUND.SOUNDS) {
        const d = await SOUND.record(name);
        let peak = 0,
          sum = 0,
          bad = 0;
        for (const v of d) {
          if (!Number.isFinite(v)) bad++;
          peak = Math.max(peak, Math.abs(v));
          sum += v * v;
        }
        const end = Math.max(...d.slice(-400).map(Math.abs));
        out[name] = { peak, loud: Math.sqrt(sum / d.length), sec: d.length / 44100, bad, end };
      }
      return out;
    });
    const all = Object.entries(L);
    if (process.env.V)
      for (const [n, q] of all)
        console.log(n.padEnd(11), q.sec.toFixed(2), 'peak', q.peak.toFixed(3), 'loud', q.loud.toFixed(4));
    ok(all.length > 35, `${all.length} sounds`);
    for (const [n, q] of all) {
      ok(!q.bad && q.peak > 0.015, `${n} can be heard (${q.peak.toFixed(3)})`);
      ok(q.peak < 0.75, `${n} is not too loud (${q.peak.toFixed(3)})`);
      ok(q.sec < 2.6, `${n} is short (${q.sec.toFixed(1)} s)`);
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
