/* The mailbox and the shipping crate at the stern: a letter waits until it is opened, and two fingers' widths never meet. */
'use strict';
const { test, REPAIRED } = require('./helpers');
const FRESH = { n: 2, kitchen: 3, story: { did: { map: 1, shadow: 1 }, told: {} } };
test(
  'mailbox',
  async t => {
    const { ok, eval: E, wait, until, idle, tap, toScreen, press, panel, click, shot } = t;
    const night = () =>
      E(() => {
        DAY.dawn(false);
        closeModal();
        player.room = null;
        player.x = 800;
        landOn(DECK);
      });
    await press([t.view.width / 2, t.view.height * 0.9]); // the very first tap only brings the camera in
    await night();
    await until(() => STORY.mail());
    ok(!(await panel()) && !(await E(() => STORY.did('penny'))), 'the letter waits in the mailbox, unopened');
    ok(/mailbox/.test(await E(() => DAY.goal())), 'and the star says where');
    await night();
    ok(await E(() => STORY.mail()), 'unopened, it is still there the next morning');

    await t.put({ x: 640 });
    await wait(600);
    await shot('arrow');

    /* from upstairs, one touch */
    await t.put({ x: 800 });
    await E(() => Object.assign(player, { y: DECK - FLOOR, x: 800 }));
    await t.settle();
    await tap(356, 561);
    ok(await until(() => /pinned up two/.test($('mBody').textContent) && !$('modal').hidden, null, 20000), 'he comes down and opens it'); // prettier-ignore
    ok(await E(() => !STORY.mail() && STORY.did('penny')), 'the box is empty and the chapter is written down');
    ok(await E(() => PORCH.open), 'its little door stands open while he reads');
    await shot('letter');
    await click('#mClose');
    ok(await until(() => !PORCH.open, null, 6000), 'and shuts afterwards');

    /* both boxes by a finger, in the middle and fifteen pixels outward, with the whole boat in sight */
    await E(() => {
      (FISH.S().rod = 1), (DAY.state.raft = { st: 2, day: 1, off: [], field: Array(8).fill(null) }); // the rod and the wreck are out of the way: each has its own checks
      window.hit = '';
      window.real = [STORY.post, DAY.crate];
      STORY.post = () => (window.hit = 'mail');
      DAY.crate = () => (window.hit = 'crate');
      userZoom = 0.6; // the whole boat
    });
    for (const [x, out, want] of [
      [356, -15, 'mail'],
      [424, 15, 'crate'],
    ]) {
      for (const d of [0, out]) {
        await E(() => {
          window.hit = '';
          Object.assign(player, { room: null, st: 'walk', x: 640, y: DECK, vx: 0 });
        });
        await wait(1500);
        await t.settle();
        const q = await toScreen(x, 561);
        await press([q[0] + d, q[1]]);
        ok(await until(() => window.hit, null, 20000), `a finger at ${x}, ${d} pixels aside, does something`);
        ok((await E(() => window.hit)) === want, `and it is the ${want}`);
      }
    }
    await E(() => {
      [STORY.post, DAY.crate] = window.real;
      userZoom = 1;
    });

    /* what was put in before stays in it: an old voyage */
    ok(await E(() => ((DAY.state.crate = { radish: 3 }), saveGame(), JSON.parse(localStorage.getItem('rumah-perahu-1')).life.crate.radish === 3)), 'the crate is saved with the voyage'); // prettier-ignore
    await wait(900);
    ok((await E(() => PORCH.goods().join())) === 'radish,radish,radish', 'and shows what is in it');
    const coins = await E(() => DAY.state.coins);
    await night();
    await wait(600);
    ok((await E(() => !PORCH.goods().length && !Object.keys(DAY.state.crate).length)) && (await E(() => DAY.state.coins)) > coins, 'paid at dawn, and then empty'); // prettier-ignore

    /* the flag is up, and seen, by day and by night */
    await E(() => (PORCH.letters = true));
    await wait(1500);
    await shot('flag-day');
    await E(() => (world.hour = 22));
    await wait(600);
    await shot('flag-night');
    ok((await E(() => PORCH.flag)) > 0.98, 'the flag stands');
    await E(() => ((PORCH.letters = null), (world.hour = 11)));

    /* the old rod stands between them and takes nothing away from either */
    await E(() => {
      FISH.S().rod = 0;
      DAY.state.n = 3;
      Object.assign(player, { x: 424, y: DECK, st: 'walk', room: null });
    });
    ok(/old rod/.test(await E(() => nearbyAction()?.s)), 'the rod is still taken by the crate');
    ok(/mailbox/.test(await E(() => ((player.x = 356), nearbyAction()?.s))), 'and the mailbox still opens');
  },
  { save: { ...REPAIRED, life: { ...REPAIRED.life, ...FRESH } } },
);
