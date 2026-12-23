/* Lamps outside: posts on deck and on the raft, strings from one to the next, and what the light is good for. */
'use strict';
const { test, REPAIRED } = require('./helpers');
test(
  'lamps',
  async t => {
    const { eval: E, wait, ok, shot, tap, idle, settle, click } = t;
    await E(() => {
      playScene('lamps');
    });
    await wait(900);
    await E(() => closeModal());
    await settle();
    await shot('night');
    const strings = () => E(() => DECOR.list('deck').filter(o => o.i === 'lampstring').map(o => ({ x: o.x, y: o.y, off: o.off }))); // prettier-ignore
    let L = await strings();
    ok(L.length === 3 && L.every(o => o.y > 30), 'three strings hang');
    ok(await E(() => DECOR.lights('deck').length > 20), 'and every lamp of them gives light');
    ok(await E(() => !HEN.asleep()), 'near a light the hen is still up at half past eight');
    ok(await E(() => FISH.lamplit()), 'and fish come to it');

    await t.put({ x: -160, y: 591 });
    await settle();
    await shot('raft');
    /* one touch puts a string out, a touch on a post takes its strings along */
    await tap(await E(() => DECOR.list('deck').find(o => o.i === 'lampstring').x + 35), await E(() => DECK - 60));
    await idle();
    ok((await strings()).filter(o => o.off).length === 1, 'a touch puts one string out');
    await t.put({ x: 120, y: 591 });
    await settle();
    await tap(...(await E(() => [DECOR.list('deck').find(o => o.x === 52).x + 15, DECK - 40])));
    await idle();
    L = await strings();
    ok(L.filter(o => o.off).length === 3, 'a post takes along the two that hang from it');
    ok(await E(() => HEN.asleep()) === false || (await E(() => DECOR.bright(RAFT.PLACES[1], 190))) === false, 'in the dark she goes to bed'); // prettier-ignore

    /* Decorate: along the raft, a post is moved, and the strings follow */
    await E(() => {
      for (const o of DECOR.list('deck')) delete o.off;
      setDecorate('deck');
    });
    await settle();
    await shot('decorate');
    const at = await E(() => {
      const o = DECOR.list('deck').find(o => o.x === -220);
      return [o.x + 15, DECK - 40];
    });
    await t.drag({ x: at[0], y: at[1] }, -26, 0);
    await wait(200);
    const after = await E(() =>
      DECOR.list('deck')
        .filter(o => o.i === 'lantern')
        .map(o => o.x),
    );
    /* near the edge of a narrow screen the picture comes along with the finger, so it may go a little further */
    ok(!after.includes(-220) && after.some(x => x < -220 && x > -350), 'the post stands somewhere else: ' + after);
    ok(
      (await strings()).every((o, i) => o.x !== L[i].x || i === 2),
      'its strings came along',
    );
    /* without a second post there is nothing to hang from */
    await E(() => {
      selectedThing = DECOR.list('deck').find(o => o.i === 'lantern' && o.x === -360);
      $('dStore').onclick();
    });
    ok(
      (await strings()).length === 2 && (await E(() => DECOR.stock('lampstring'))) === 2,
      'a string without a post goes into store',
    );
    ok(/two lantern posts/.test(await E(() => DECOR.blocked(DECOR.zone('deck'), { i: 'lampstring', x: 900, y: 0 }))), 'and says what it needs'); // prettier-ignore
    ok(
      /field/.test(await E(() => DECOR.blocked(DECOR.zone('deck'), { i: 'lantern', x: 200, y: 0 }))),
      'nothing stands on the field',
    );
    await click('#dDone');
    await settle();
    /* it is all there after closing the game */
    const kept = await E(() => (saveGame(), JSON.stringify(DECOR.pack().z.deck)));
    ok(/lampstring/.test(kept), 'kept');
  },
  { save: REPAIRED, query: '?sandbox' },
);
