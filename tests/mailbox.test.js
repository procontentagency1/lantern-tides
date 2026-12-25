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

    /* from upstairs, one touch */
    await t.put({ x: 800 });
    await E(() => Object.assign(player, { y: DECK - FLOOR, x: 800 }));
    await t.settle();
    await tap(356, 561);
    ok(await until(() => /pinned up two/.test($('mBody').textContent) && !$('modal').hidden, null, 20000), 'he comes down and opens it'); // prettier-ignore
    ok(await E(() => !STORY.mail() && STORY.did('penny')), 'the box is empty and the chapter is written down');
    await shot('letter');
    await click('#mClose');

    /* both boxes by a finger, in the middle and fifteen pixels outward, with the whole boat in sight */
    for (const [x, out, what] of [
      [356, -15, /Nothing today/],
      [424, 15, /Shipping crate/],
    ]) {
      for (const d of [0, out]) {
        await E(() => {
          if (!$('modal').hidden) closeModal();
          Object.assign(player, { room: null, st: 'walk', x: 640, y: DECK, vx: 0 });
          game.camera.tz = 0;
        });
        await wait(1200);
        await t.settle();
        const q = await toScreen(x, 561);
        await press([q[0] + d, q[1]]);
        ok(
          await until(([s]) => new RegExp(s).test(document.body.textContent) && !player.path, [what.source], 20000),
          `a finger at ${x}, ${d} pixels aside, finds ${what.source}`,
        );
      }
    }
    await E(() => closeModal());

    /* the old rod stands between them and takes nothing away from either */
    await E(() => {
      delete DAY.state.gear;
      DAY.state.n = 3;
      Object.assign(player, { x: 424, y: DECK, st: 'walk', room: null });
    });
    ok(/old rod/.test(await E(() => nearbyAction()?.s)), 'the rod is still taken by the crate');
    ok(/mailbox/.test(await E(() => ((player.x = 356), nearbyAction()?.s))), 'and the mailbox still opens');
  },
  { save: { ...REPAIRED, life: { ...REPAIRED.life, ...FRESH } } },
);
