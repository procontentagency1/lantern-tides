/* Every moment and place of the sandbox, painted by the graphics card (js/glass.js). The card knows fewer words than a canvas does,
   and one it does not know stops the whole picture on a real phone, while a browser without a card shows nothing wrong. */
'use strict';
const { test, REPAIRED } = require('./helpers');
test(
  'brush',
  async t => {
    const { ok, eval: E, wait } = t;
    ok((await E(() => HOW)) === 'glass', 'the card paints');
    /* its slow part is left out: only the words count here */
    await E(() => {
      const P = WebGL2RenderingContext.prototype;
      P.drawElements = P.blitFramebuffer = P.clear = () => {};
      window.trouble = [];
    });
    const names = await E(() => [
      ...Object.keys(SCENES).map(k => 'scene ' + k),
      ...Object.values(PLACES())
        .flatMap(Object.keys)
        .map(k => 'place ' + k),
    ]);
    for (const n of names) {
      const bad = await E(n => {
        const [what, k] = n.split(' ');
        try {
          what === 'scene' ? playScene(k) : sandGo(k);
          closeModal();
          for (let i = 0; i < 6; i++) {
            update(0.05);
            draw();
          }
          return '';
        } catch (e) {
          return e.message;
        }
      }, n);
      ok(!bad, `${n} ${bad}`);
    }
    /* what moves only for a moment */
    for (const [n, f] of [
      [
        'a tree falls',
        () => (
          sandGo('wood'),
          (ISLE.TREES[2].fall = 0.6),
          (ISLE.TREES[4].hits = 2),
          (DAY.state.isle.fire = DAY.state.n)
        ),
      ],
      ['the swing', () => (sandGo('wood'), (player.x = ISLE.board.x), SWING.sit(ISLE.board))],
      ['on the ship in the park', () => (sandGo('swings'), (player.x = PARK.LADDER), perform(PARK.option(player.x)))],
      ['paper boats and swings', () => (sandGo('park'), (DAY.state.park = { boat: DAY.state.n, bed: 9, cut: 0 }), (world.hour = 13.5), PEOPLE.settle())], // prettier-ignore
      ['the axe', () => (sandGo('gullrest'), HERO.act('chop'))],
      ['the hammer', () => (sandGo('gullrest'), HERO.act('mend'))],
      ['hearts', () => (sandGo('marisol'), DAY.give('clam'), BAG.held() || BAG.hold('clam'), FRIENDS.rising.push({ k: 'heart', x: player.x, y: 440, t: 0 }))], // prettier-ignore
    ]) {
      const bad = await E(
        `(() => { try { (${f})(); for (let i = 0; i < 8; i++) { update(0.05); draw(); } return ''; } catch (e) { return e.message; } })()`,
      );
      ok(!bad, `${n} ${bad}`);
    }
    /* fishing, from the throw to the catch: every step has marks of its own over the water */
    const cast = await E(() => {
      const seen = {};
      const step = () => {
        update(0.05);
        const st = FISH.st;
        try {
          draw();
          seen[st] ??= '';
        } catch (e) {
          seen[st] = e.message;
        }
      };
      playScene('fish');
      closeModal();
      stopTrip();
      Object.assign(player, { on: 'ship', room: null, st: 'walk', x: 640, y: DECK, vx: 0 });
      moveCamera(0, true);
      FISH.shadows.length = 0;
      FISH.shadows.push({
        k: 'glassfin',
        x: player.x + ship.x + 90,
        y: 760,
        dir: 1,
        v: 10,
        t: 0,
        turn: 99,
        a: 1,
        st: '',
      });
      FISH.tap(FISH.shadows[0].x, 760);
      for (let i = 0; i < 900 && FISH.st; i++) {
        step();
        if (FISH.st === 'bite' && seen.bite != null) FISH.press(true);
        if (FISH.st === 'pull') FISH.press(!/Let go/.test(FISH.advice()) && i % 8 < 5);
      }
      return seen;
    });
    for (const k of ['cast', 'wait', 'bite', 'pull']) ok(cast[k] === '', `fishing, ${k}: ${cast[k] ?? 'never seen'}`);
    /* and the same with the water below in sight */
    await E(() => playScene('deep'));
    ok(await t.until(() => DEEP.ready(), null, 30000), 'the pictures of the deep are here');
    const deep = await E(() => {
      const seen = {};
      closeModal();
      stopTrip();
      Object.assign(player, { on: 'ship', room: null, st: 'walk', x: 700, y: DECK, vx: 0 });
      DEEP.tap(player.x + ship.x + 150, KEEL + 40);
      for (let i = 0; i < 1500 && DEEP.st; i++) {
        update(0.04);
        const st = DEEP.st;
        try {
          draw();
          seen[st] ??= '';
        } catch (e) {
          seen[st] = e.message;
        }
        if (st === 'bite') DEEP.press(true);
        if (st === 'pull') DEEP.press(!DEEP.f.fights);
      }
      return seen;
    });
    for (const k of ['cast', 'down', 'bite', 'pull', 'leap']) ok(deep[k] === '', `under the water, ${k}: ${deep[k] ?? 'never seen'}`); // prettier-ignore

    /* one thing that cannot be painted is left out, and the rest of the picture is there */
    const kept = await E(() => {
      const q = STAGE.by.gulls,
        was = [q.where, q.paint],
        n = [];
      window.addEventListener('error', e => /on purpose/.test(e.message) && (e.preventDefault(), e.stopImmediatePropagation()), true); // prettier-ignore
      draw();
      GLASS_COUNT.quads = 0;
      draw();
      n.push(GLASS_COUNT.quads);
      q.where = () => ({ x0: -1e5, y0: -1e4, x1: 1e5, y1: 1e4, dx: 0, dy: 0 });
      q.paint = c => {
        c.save();
        c.translate(NaN, 0);
        throw new Error('on purpose');
      };
      GLASS_COUNT.quads = 0;
      let bad = '';
      try {
        draw();
        draw();
      } catch (e) {
        bad = e.message;
      }
      n.push(GLASS_COUNT.quads / 2);
      [q.where, q.paint] = was;
      return { n, bad };
    });
    ok(!kept.bad && kept.n[1] > kept.n[0] * 0.8, `one bad thing does not stop the picture ${JSON.stringify(kept)}`);
    await wait(300);
  },
  { save: REPAIRED, query: '?sandbox', gl: true },
);
