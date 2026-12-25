/* The mailbox and the chest at the stern, and the veil over the town: what they show in each state (js/porch.js, js/draw.js). */
'use strict';
const { test, REPAIRED } = require('./helpers');
test(
  'porch',
  async t => {
    const { ok, eval: E, wait, shot, tap, idle, panel, click, ashore, aboard } = t;
    const stand = x => E(x => Object.assign(player, { x, y: DECK, room: null, vx: 0 }), x);
    /* does the picture near a point of the boat differ from what it was? */
    const look = (x, y, w, h) => E(([x, y, w, h]) => {
      const k = document.createElement('canvas'), c = k.getContext('2d', { willReadFrequently: true });
      k.width = w * 2; k.height = h * 2;
      c.setTransform(2, 0, 0, 2, -x * 2, -y * 2);
      PORCH.draw(c);
      return [...c.getImageData(0, 0, w * 2, h * 2).data].filter((v, i) => i % 4 === 3 && v > 128).length / (w * h * 4);
    }, [x, y, w, h]); // prettier-ignore
    const FLAG = [320, 484, 14, 14],
      LID = [410, 508, 28, 12];

    await stand(700);
    await wait(1200);
    ok((await E(() => PORCH.flag)) === 0 && (await look(...FLAG)) < 0.05, 'no letter: the flag hangs');
    ok((await E(() => PORCH.lid)) === 0 && (await look(...LID)) < 0.05, 'nothing in the chest: its lid is shut');
    await shot('empty');

    await E(() => (PORCH.letters = true));
    const top = await E(() => { let m = 0; for (let i = 0; i < 90; i++) { PORCH.update(1 / 60); m = Math.max(m, PORCH.flag); } return m; }); // prettier-ignore
    ok(top > 1.05, 'a letter: the flag swings past the top once');
    await wait(1500);
    ok((await E(() => PORCH.flag)) === 1 && (await look(...FLAG)) > 0.4, 'and stands');

    await stand(470);
    await wait(900);
    ok(
      (await E(() => PORCH.lid)) === 1 && !(await E(() => PORCH.goods().length)),
      'he comes near: it opens, and it is empty',
    );
    await shot('near');
    await stand(700);
    await wait(900);
    ok((await E(() => PORCH.lid)) === 0, 'he goes: it shuts');

    await E(() => (DAY.state.crate = { radish: 1 }));
    await wait(1200);
    ok((await E(() => PORCH.goods().join())) === 'radish', 'one thing looks like one');
    ok((await E(() => PORCH.lid)) === 1 && (await look(...LID)) > 0.6, 'with something in it, it stays open');
    await E(() => (DAY.state.crate = { radish: 40, kelp: 9, puffcod: 1 }));
    await wait(1200);
    const many = await E(() => PORCH.goods());
    ok(many.length === 8 && new Set(many).size === 3, `many fill it, every kind among them (${many})`);
    await E(() => (world.hour = 22));
    await wait(600);
    await shot('full-night');
    await E(() => (world.hour = 11));

    await tap(await E(() => PORCH.CHEST), 570);
    await idle();
    ok(/crate/i.test(await panel()), 'a touch on its middle opens the page');
    await click('#mClose');

    ok((await E(() => veil)) === 1, 'aboard, the town lies under the veil');
    await ashore();
    await wait(700);
    ok((await E(() => veil)) === 0, 'ashore it lifts');
    await aboard();
    await wait(700);
    ok((await E(() => veil)) === 1, 'and comes back');
  },
  { save: REPAIRED },
);
