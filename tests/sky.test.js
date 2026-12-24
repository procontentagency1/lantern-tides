/* Sky and sea: what lives there comes, answers a touch, and never crowds; the settings of the picture are kept. */
'use strict';
const { test, REPAIRED } = require('./helpers');
test(
  'sky',
  async t => {
    const { ok, eval: E, click, wait, until, shot, page } = t;
    /* out at sea, nobody around */
    const at = (hour, x = 4200) =>
      page.evaluate(
        ([hour, x]) => {
          WILD.clear();
          Object.assign(ship, { x, v: 0, thr: 0 });
          world.hour = hour;
          player.st = 'helm';
          player.x = helmX() - 20;
          moveCamera(0, true);
        },
        [hour, x],
      );
    /* a finger at a place in the world */
    await E(() => {
      window.touchAt = (x, y) => {
        const k = innerWidth / viewW;
        tapAt((x - camera.x + viewW / 2) * k, (y - camera.y + viewH / 2) * k);
      };
    });
    /* what each one looks like after a touch */
    const AFTER = {
      gulls: "o.st === 'flee'",
      shoal: 'o.fled',
      leap: 'o.left > 1',
      leaves: 'o.spin > 0',
      turtle: 'o.dive > 0',
      flock: 'o.up > 0',
      sail: 'o.wave > 0',
      dolphins: 'o.high === 2',
      whale: '/hears you/.test(document.body.textContent)',
    };
    await at(10);
    ok(
      (await E(() => Object.keys(WILD.KINDS).sort().join())) === Object.keys(AFTER).sort().join(),
      'every kind is tested here',
    );
    for (const [k, after] of Object.entries(AFTER)) {
      const [stays, answers] = await page.evaluate(
        ([k, after]) => {
          WILD.clear();
          ship.v = k === 'dolphins' ? 200 : 0; // they only keep company with a boat under way
          WILD.call(k);
          const o = WILD.L[0];
          if (k === 'whale') o.q = 0;
          o.x += camera.x + 260 - WILD.KINDS[k].at(o)[0];
          if (k === 'dolphins') o.t = 0.4;
          const was = [player.x, trip, player.st].join();
          touchAt(...WILD.KINDS[k].at(o));
          return [
            was === [player.x, trip, player.st].join(),
            WILD.L.some(o => new Function('o', 'return ' + after)(o)),
          ];
        },
        [k, after],
      );
      ok(answers, `${k}: answers a touch`);
      ok(stays, `${k}: he does not walk off`);
    }
    /* ten quiet minutes: two groups at most, and some moments with nobody */
    const [most, empty] = await E(() => {
      WILD.clear();
      let most = 0,
        empty = 0;
      for (let i = 0; i < 60 * 600; i++) {
        WILD.update(1 / 60);
        most = Math.max(most, WILD.groups());
        empty += !WILD.groups();
      }
      WILD.clear();
      return [most, empty];
    });
    ok(most === 2, `never more than two at once (${most})`);
    ok(empty > 0, 'an empty sea stays possible');

    /* a falling star */
    await at(22);
    ok(await until(() => (AIR.fall || AIR.shoot(), !!AIR.fall)), 'a star falls');
    const line = await E(() => {
      const q = AIR.fall,
        x = player.x;
      touchAt(camera.x - viewW / 2 + q.x - 45, camera.y - viewH / 2 + q.y + 22);
      return x === player.x && !AIR.fall && AIR.HOPES.includes(document.getElementById('toast').textContent);
    });
    ok(line, 'touching it gives one line');
    await shot('night');

    /* the hour changes the colours */
    const seen = new Set();
    for (const h of [6.3, 12, 18, 23]) {
      await at(h);
      await wait(150);
      seen.add(await E(() => AIR.paint(1)));
    }
    ok(seen.size === 4, 'four hours, four skies');

    /* water plants near a shore */
    await at(12, 0);
    const reeds = await E(() => {
      const q = TIDE.REEDS.find(q => Math.abs(q.x) < 3000),
        x = player.x;
      touchAt(q.x, q.y - 40);
      return q.push > 0 && x === player.x;
    });
    ok(reeds, 'reeds rustle');

    /* settings: nothing changes by itself, and what is chosen stays */
    await click('#bMenu');
    await click('#bSet');
    await wait(400);
    await shot('settings');
    const w = await E(() => screenW);
    await click('[data-a="sharp 0.62"]');
    await click('[data-a="effects 0"]');
    ok((await E(() => screenW)) < w * 0.7, 'a lower sharpness means fewer pixels');
    ok(await page.isVisible('#pace'), 'the page tells how smooth it runs');
    ok((await page.locator('#mBody .on').count()) === (await E(() => Object.keys(SETTINGS).length)), 'one choice is marked in each row');
    await page.reload();
    await page.waitForFunction(() => window.game && document.getElementById('load').classList.contains('off'));
    ok((await E(() => [sharpness, effects].join())) === '0.62,0', 'remembered after a visit');
    await wait(300);
    await shot('few');
  },
  { save: REPAIRED },
);
