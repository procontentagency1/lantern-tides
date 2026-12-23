/* The trial of fishing with the water below in sight (js/deep.js): one gesture, three fish with ways of their own, the same energy as before. */
'use strict';
const { test, REPAIRED } = require('./helpers');
test(
  'deep',
  async t => {
    const { eval: E, wait, ok, shot, tap, settle } = t;
    ok(await E(() => !DEEP.trial && DEEP.open === 0), 'nobody pays for it before it is opened');
    await E(() => {
      playScene('deep');
    });
    ok(await t.until(() => DEEP.ready(), null, 20000), 'the pictures come when the trial begins');
    await E(() => {
      closeModal();
      sandRules.energy = false;
      DAY.state.energy = 80;
      game.player.x = 700;
    });
    await settle();
    const hold = on => (on ? t.page.mouse.down() : t.page.mouse.up());
    await tap(860, 720);
    ok(await t.until(() => FISH.st === 'down' && DEEP.open === 1, null, 9000), 'a touch casts, and the water opens');
    await shot('open');
    const y0 = await E(() => DEEP.hook.y);
    ok(await t.until(y0 => DEEP.hook.y > y0 + 10 || DEEP.st !== 'down', y0, 6000), 'let go: it sinks');
    ok(await E(() => { const c = game.camera, h = innerHeight / 2 / ((innerHeight / 898) * c.z); return c.y - h < DECK - 90 && c.y + h > KEEL + 280; }), 'he and the ground are both in the picture'); // prettier-ignore

    /* the ways of the fish, one at a time, without the others */
    const alone = (k, dx, y) =>
      E(
        ([k, dx, y]) => {
          DEEP.stop();
          DEEP.tap(heroX_() + 150, KEEL + 40);
          for (const o of DEEP.fish) Object.assign(o, { shy: 99, love: 0, x: heroX_() - 900, to: [heroX_() - 900, KEEL + 200], rest: 99 }); // prettier-ignore
          const o = DEEP.fish.find(o => o.k === k);
          Object.assign(o, { shy: 0, x: DEEP.hook.x + dx, y: KEEL + y, a: 1 });
          function heroX_() {
            return game.player.x + game.ship.x;
          }
        },
        [k, dx, y],
      );
    const loved = k => E(k => Math.max(0, ...DEEP.fish.filter(o => o.k === k).map(o => o.love)), k);
    await alone('ribbon', 60, 150);
    /* by depth and not by the clock: on a busy computer the game runs slower than the clock */
    await t.until(
      () => (DEEP.st === 'down' && DEEP.hook.y > KEEL + 170) || /bite|pull|leap/.test(DEEP.st),
      null,
      15000,
    );
    ok(
      (await loved('ribbon')) < 0.3 && (await E(() => DEEP.st)) === 'down',
      'a ribbon does not care for a sinking hook',
    );
    await shot('ribbon');
    await t.page.mouse.move(300, 200);
    await hold(true);
    ok(await t.until(() => /bite|pull|leap/.test(DEEP.st), null, 15000), 'it follows one that rises, and takes it');
    await hold(false);
    await shot('bite');

    /* a whole fish: held in, let go while it fights */
    const e0 = await E(() => DAY.state.energy);
    await alone('glassfin', 80, 60);
    ok(await t.until(() => DEEP.st === 'bite', null, 9000), 'the glassfin comes by itself');
    await hold(true);
    ok(await E(() => DEEP.st === 'pull'), 'hold: it is on the hook');
    let shown = false;
    for (let i = 0; i < 160 && (await E(() => DEEP.st)) === 'pull'; i++) {
      await hold(!(await E(() => DEEP.f?.fights)));
      if (!shown && i > 5) shown = !!(await shot('pull')) || true;
      await wait(90);
    }
    await hold(false);
    ok(await t.until(() => !DEEP.st, null, 3000), 'it leaps out of the water');
    await wait(500);
    await shot('caught');
    ok(await E(() => FISH.S().book.glassfin?.[0] === 1 && DAY.has('glassfin', 1)), 'in the book and in the bag');
    ok((await E(() => DAY.state.energy)) === e0 - 5, 'five energy, as before');
    ok(await E(() => FISH.S().ways.glassfin === 1), 'and he knows its way now');
    await wait(1200);
    ok(await E(() => DEEP.open === 0), 'the water closes');

    /* held until the hook is out: done */
    await alone('ribbon', 900, 200);
    await wait(1500);
    await hold(true);
    ok(await t.until(() => !DEEP.st, null, 40000), 'holding until it is out ends the cast');
    await hold(false);
    ok(await E(() => (playScene('fish'), !DEEP.trial && !DEEP.ready())), 'another moment fishes the old way');
    ok(await E(() => (playScene('deep'), DEEP.ready())), 'and the trial opens again at once');
  },
  { save: REPAIRED, query: '?sandbox' },
);
