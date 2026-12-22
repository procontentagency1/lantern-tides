/* Moving furniture, sitting, making things, and what the rooms remember. */
'use strict';
const { test, REPAIRED } = require('./helpers');
test(
  'decorate',
  async t => {
    const { ok, eval: E, thing, drag, tap, idle, wait, use, click, shot } = t,
      message = () => t.page.textContent('#dMsg'),
      card = name => t.page.locator('#dlist .card', { hasText: name }).click(),
      has = i => E(i => game.DECOR.list(game.ship.rooms[0]).some(o => o.i === i), i);
    await E(() => {
      const r = game.ship.rooms[0];
      game.player.room = r;
      game.player.x = game.DECOR.zone(r).x0 + 230;
    });
    await wait(1000);
    await click('#bBuild');
    await t.settle();
    ok(await E(() => !!game.decorZone), 'Decorate opens in the kitchen');
    const table = await thing('kitchen', 'table'),
      crock = await thing('kitchen', 'crock'),
      low = q => ({ ...q, y: q.y + 10 });
    await drag(low(table), 10, 0);
    const table2 = await thing('kitchen', 'table'),
      crock2 = await thing('kitchen', 'crock');
    ok(table2.left > table.left, 'the table moves');
    ok(Math.abs(crock2.left - crock.left - (table2.left - table.left)) < 0.1, 'what stands on it comes along');
    await drag(table2, 130, 0);
    ok(/door/i.test(await message()) && (await thing('kitchen', 'table')).left === table2.left, 'the door stays clear');
    const bread = await thing('kitchen', 'bread'),
      s = await E(() => (innerHeight / 898) * game.camera.z);
    await drag(bread, table2.x - bread.x - 22, -20 / s);
    ok(Math.abs((await thing('kitchen', 'bread')).foot - table2.foot - 45) < 4, 'bread lands on the table');
    const jars = await thing('kitchen', 'jars');
    await drag(jars, 0, 20);
    ok((await thing('kitchen', 'jars')).foot < jars.foot - 14, 'wall things hang anywhere');
    const stove = await thing('kitchen', 'stove');
    await t.press(await t.toScreen(stove.x, stove.y));
    await click('#dStore');
    ok(/needs it/.test(await message()), 'the stove cannot go into store');
    await card('Potted plant');
    ok(await has('smallplant'), 'take a plant out');
    await click('#dUndo');
    ok(!(await has('smallplant')), 'undo');
    await shot('kitchen');
    await click('#dDone');
    await wait(700);
    await use('kitchen', 'chair');
    ok((await E(() => HERO.doing)) === 'sit', 'sit down');
    await E(() => (game.DAY.state.energy = 30));
    ok(await t.until(() => game.DAY.state.energy >= 32, null, 12000), 'sitting gives energy back');
    await shot('sitting');
    await use('kitchen', 'jars');
    ok((await E(() => game.DAY.state.day.u?.spice)) === 1, 'spice from the jars');
    await E(() => (game.DAY.state.inv.soup = 1));
    await use('kitchen', 'table', 8);
    await click('button[data-a=soup]');
    ok(
      (await E(() => game.DECOR.list(game.ship.rooms[0]).find(o => o.i === 'table').h)) === 'soup',
      'soup on the table',
    );
    await use('kitchen', 'hanglamp');
    ok(
      (await E(() => game.DECOR.list(game.ship.rooms[0]).find(o => o.i === 'hanglamp').off)) === 1,
      'the lamp goes out',
    );
    await E(() => {
      game.player.room = null;
      game.setDecorate('deck');
    });
    await wait(900);
    for (const n of ['Toolbox', 'Lantern post', 'Deck chair']) await card(n);
    ok((await E(() => game.DECOR.list('deck').length)) === 3, 'three things on deck');
    await drag(await thing('deck', 'deckchair'), 60, 0);
    await shot('deck');
    await click('#dDone');
    await wait(700);
    await E(() => {
      game.DAY.state.inv.wood = 5;
      game.player.x = game.DECOR.list('deck').find(o => o.i === 'toolbox').x + 10;
      game.player.y = 591;
    });
    await wait(700);
    await use('deck', 'toolbox');
    await click('button[data-a=stool]');
    ok(await E(() => game.DECOR.stock('stool') === 2 && game.DAY.state.inv.wood === 3), 'make a stool');
    await click('#mClose');
    await use('deck', 'deckchair');
    ok((await E(() => HERO.doing)) === 'sit', 'sit on deck');
    await E(() => game.setArrange(true));
    await wait(300);
    await E(() => game.setArrange(false));
    ok((await E(() => game.DECOR.list('deck').length)) === 3, 'arranging rooms leaves the deck alone');
    const a = await E(() => {
      game.saveGame();
      return JSON.stringify(game.DECOR.pack());
    });
    await t.page.reload();
    await t.until(() => window.game && document.getElementById('load').classList.contains('off'));
    await wait(400);
    ok(a === (await E(() => JSON.stringify(game.DECOR.pack()))), 'saved');
    await E(() => {
      game.DAY.state.energy = 60;
      game.world.hour = 25.99;
    });
    await wait(2600);
    ok(/Breakfast/.test(await t.page.textContent('#mBody')), 'breakfast from the table');
  },
  { save: REPAIRED },
);
