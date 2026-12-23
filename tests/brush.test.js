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
    await wait(300);
  },
  { save: REPAIRED, query: '?sandbox', gl: true },
);
