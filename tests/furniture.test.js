/* Furniture in styles: buying, making, putting it in the place of the old one, using it, and keeping what was in it. */
'use strict';
const { test, REPAIRED } = require('./helpers');
const save = {
  ...REPAIRED,
  life: { ...REPAIRED.life, n: 5, hour: 12, coins: 900, inv: { wood: 12, kelp: 4, glass: 2, soup: 1 } },
};
test(
  'furniture',
  async t => {
    const { ok, eval: E, thing, wait, click, shot, use, until } = t,
      message = () => t.page.textContent('#dMsg'),
      body = () => t.page.textContent('#mBody'),
      card = name => t.page.locator('#dlist .card', { hasText: name }).click(),
      coins = () => E(() => game.DAY.state.coins),
      sells = who => E(w => FURNITURE.today(w, game.DAY.state.n), who);

    /* every piece in every style has a picture as large as the plain one, and does what that one does */
    const odd = await E(() => {
      const T = game.DECOR.THINGS,
        L = [];
      for (const s in FURNITURE.STYLES)
        for (const p of FURNITURE.ROUND) {
          const i = `${p}_${s}`,
            b = p === 'rug' ? 'rugR' : p,
            [a, q] = [DECOR_ART.at[i], DECOR_ART.at[b]];
          if (!a || a[4] !== q[4] || a[5] !== q[5]) L.push(i + ' size');
          if (T[i].do !== T[b].do || T[i].t !== T[b].t || T[i].seat !== T[b].seat) L.push(i + ' behaviour');
          if (T[i].off && !DECOR_ART.at[i + '_off']) L.push(i + ' put out');
        }
      return L;
    });
    ok(!odd.length, 'thirty pieces, each like its plain sister ' + odd.join(', '));
    const week = await E(() => {
      const n = who => new Set([0, 1, 2, 3].flatMap(d => FURNITURE.today(who, d).map(q => q[0]))).size;
      return [n('marisol'), n('tobi'), FURNITURE.today('salma', 1).length];
    });
    ok(week.join() === '10,10,0', 'four days show all ten: ' + week);

    /* at Marisol's */
    await E(() => game.DAY.people.marisol('home'));
    await wait(300);
    const three = await sells('marisol');
    ok(three.length === 3 && (await t.page.locator('#mBody .slot').count()) === 3, 'three pieces today');
    await shot('marisol');
    const had = await coins(),
      cheap = three.reduce((a, b) => (a[1] < b[1] ? a : b));
    await t.act('home ' + cheap[0]);
    ok((await coins()) === had - cheap[1], 'it costs what it says');
    ok((await E(i => game.DECOR.stock(i), cheap[0])) === 1, 'and waits aboard');
    await click('#mClose');

    /* at Tobi's, and too few coins */
    await E(() => ((game.DAY.state.coins = 3), game.DAY.people.trade('tobi')));
    await wait(300);
    await click('button[data-a="tab home"]');
    ok(/Captain|Ship|Compass/.test(await body()), 'Tobi has the captain’s things');
    ok(await t.page.locator('#mBody .do button').first().isDisabled(), 'without coins he keeps them');
    await shot('tobi');
    await click('#mClose');

    /* made by hand */
    await E(() => game.DECOR.craft());
    await wait(300);
    await click('button[data-a="tab driftwood"]');
    await shot('craft');
    await t.act('make nightstand_driftwood');
    ok(
      await E(() => game.DECOR.stock('nightstand_driftwood') === 1 && game.DAY.state.inv.wood === 7),
      'a nightstand of driftwood',
    );
    await click('#mClose');

    /* in place of the old one, with what was in it */
    await E(() => {
      const r = game.ship.rooms.find(r => r.t === 'bedroom');
      game.player.room = r;
      game.player.x = game.DECOR.zone(r).x0 + 120;
      game.player.y = roomY(r);
      game.DECOR.list(r).find(o => o.i === 'nightstand').b = { clam: 2 };
      for (const i of ['bed_cottage', 'tablelamp_cottage', 'bookcase_captain', 'rug_cottage']) game.DECOR.add(i);
    });
    await wait(900);
    await t.menu('#bDeco');
    await t.settle();
    const old = await thing('bedroom', 'nightstand');
    await t.press(await t.toScreen(old.x, old.y));
    await card('Driftwood nightstand');
    const now = await thing('bedroom', 'nightstand_driftwood');
    ok(Math.abs(now.x - old.x) < 2 && /takes its place/.test(await message()), 'it takes the place of the old one');
    const q = await E(() => {
      const L = game.DECOR.list(game.ship.rooms.find(r => r.t === 'bedroom'));
      return [
        L.find(o => o.i === 'nightstand_driftwood').b?.clam,
        L.some(o => o.i === 'nightstand'),
        L.find(o => o.i === 'tablelamp').y,
        game.DECOR.stock('nightstand'),
      ];
    });
    ok(q[0] === 2 && !q[1] && q[3] === 1, 'the clams are still in the drawer, and the old one is in store');
    ok(q[2] > 40, 'the lamp still stands on it');
    const lamp = await thing('bedroom', 'tablelamp');
    await t.press(await t.toScreen(lamp.x, lamp.y));
    await card('Teapot lamp');

    /* the bed: the room needs one, whichever it is */
    const bed = await thing('bedroom', 'bed');
    await t.press(await t.toScreen(bed.x, bed.y));
    await click('#dStore');
    ok(/needs it/.test(await message()), 'the only bed stays');
    await card('Cottage bed');
    ok(
      await E(() => game.DECOR.bed(game.ship.rooms.find(r => r.t === 'bedroom')).i === 'bed_cottage'),
      'the new bed is the bed now',
    );
    await click('#dStore');
    ok(/needs it/.test(await message()), 'and it stays as well');
    await click('#dUndo');
    ok(await E(() => game.DECOR.stock('bed_cottage') === 1), 'undo brings the old one back');
    await t.press(await t.toScreen(bed.x, bed.y));
    await card('Cottage bed');
    await shot('bedroom');
    await click('#dDone');
    await wait(700);
    await use('bedroom', 'tablelamp_cottage');
    ok(
      await E(() => game.DECOR.list(game.player.room).find(o => o.i === 'tablelamp_cottage').off === 1),
      'the teapot lamp goes out',
    );
    await use('bedroom', 'nightstand_driftwood');
    await until(() => !document.getElementById('modal').hidden);
    ok(/drawer|nightstand/i.test(await body()), 'the drawer opens');
    await click('#mClose');

    /* kept */
    const a = await E(() => (game.saveGame(), JSON.stringify(game.DECOR.pack())));
    await t.page.reload();
    await until(() => window.game && document.getElementById('load').classList.contains('off'));
    ok(a === (await E(() => JSON.stringify(game.DECOR.pack()))), 'saved');
  },
  { save },
);
