/* Gullrest: the axe, trees that fall and grow again, the bridge, a nut, the fire, the swing, and what is made of good logs. */
'use strict';
const { test, REPAIRED } = require('./helpers');
const save = { ...REPAIRED, hour: 9, life: { ...REPAIRED.life, n: 3, inv: { wood: 2 } } };
test(
  'isle',
  async t => {
    const { ok, eval: E, wait, shot, until, settle, tap, idle, click } = t,
      X = u => E(u => ISLE.X(u), u),
      has = k => E(k => DAY.has(k), k),
      stage = id => E(id => ISLE.stage(ISLE.TREES[id]), id);
    await E(() => ((sandRules.energy = false), sandGo('gullrest')));
    await settle();
    await shot('beach');

    /* ---------- before the axe ---------- */
    await tap(await X(700), 520, true);
    await idle();
    ok((await stage(1)) === 'tree' && (await E(() => !!speech)), 'without an axe a tree stays, and he says so');
    await tap(await X(790), 580, true);
    await idle();
    ok((await E(() => game.player.x)) < (await X(742)), 'the broken bridge holds him back');
    await E(() => (game.player.x = ISLE.X(770)));
    await wait(200);
    ok((await E(() => game.player.x)) < (await X(742)), 'and no way leads past it');
    await tap(await X(676), 560, true);
    await idle();
    /* on a narrow screen the step towards it can already be a pull */
    for (let i = 0; i < 2 && !(await E(() => DAY.state.axe)); i++) {
      await tap(await X(676), 560, true);
      await wait(520);
      await shot('heave');
      await idle();
    }
    ok((await E(() => DAY.state.axe)) === 1, 'three pulls, and the axe is his');
    await wait(300);
    await shot('axe');
    await click('#mClose');

    /* ---------- two trees, six logs, one bridge ---------- */
    const fell = async (id, u) => {
      const e = await E(() => DAY.state.energy);
      await tap(await X(u), 520, true);
      await until(() => HERO.doing === 'chop');
      for (const i of [1, 2, 3, 4]) (await wait(90), await shot('chop' + i));
      await until(id => ISLE.stage(ISLE.TREES[id]) === 'stump', id, 14000);
      await wait(1500);
      return e - (await E(() => DAY.state.energy));
    };
    const tired = await fell(1, 700);
    ok((await stage(1)) === 'stump' && (await has('log')) === 3, 'one touch fells a birch: three logs');
    ok(tired === 3, `a birch takes three swings (${tired})`);
    ok((await fell(0, 374)) === 4 && (await has('log')) === 6, 'the pine gives three more');
    await tap(await X(790), 580, true);
    await idle();
    await until(() => HERO.doing === 'mend');
    await wait(700);
    await shot('mend');
    await until(() => DAY.state.isle?.bridge);
    ok(await E(() => DAY.state.isle.bridge === 1 && !DAY.has('log')), 'six logs mend the bridge');
    await wait(300);
    await shot('bridge');
    await click('#mClose');
    await tap(await X(1010), 588, true);
    await idle();
    ok((await E(() => game.player.x)) > (await X(860)), 'he walks over it into the wood');
    await settle();
    await shot('wood');

    /* ---------- a nut ---------- */
    await fell(2, 926);
    ok((await has('nut')) === 1, 'a beech gives a nut besides');
    ok((await stage(6)) === 'empty', 'the bare earth waits');
    await tap(await X(994), 572, true);
    await idle();
    ok((await stage(6)) === 'planted' && !(await has('nut')), 'and takes the nut');

    /* ---------- the swing ---------- */
    await E(() => (game.player.x = ISLE.X(1370)));
    await tap(await X(1424), 545, true);
    await idle();
    ok(await E(() => !!SWING.mine()), 'he sits on the swing');
    for (let i = 0; i < 9; i++) {
      await until(() => SWING.mine()?.v > 0.1 && Math.abs(SWING.mine().a) < 0.15);
      await E(() => SWING.push());
      await wait(250); // out of the middle again, or all nine pushes fall into one picture
    }
    const high = await E(() => SWING.mine().best);
    ok(high > 0.6 && high < 1, `pushes in time send it high, and never over (${high.toFixed(2)})`);
    await shot('swing');
    await tap(await X(1240), 612, true);
    await idle();
    ok(await E(() => !SWING.mine() && !HERO.acting), 'a touch elsewhere, and he walks away');

    /* ---------- days pass ---------- */
    const row = [];
    for (let i = 0; i < 4; i++) {
      await E(() => DAY.state.n++);
      row.push([await stage(1), await stage(6)].join(' '));
    }
    ok(row.join() === 'stump sprout,sprout sprout,sapling sapling,tree tree', 'a tree is back after four days: ' + row);
    await shot('grown');

    /* ---------- the fire ---------- */
    await E(() => (game.world.hour = 20));
    await E(() => (game.player.x = ISLE.X(420)));
    await tap(await X(240), 575, true);
    await idle();
    ok(await E(() => ISLE.lit()), 'driftwood lights the fire');
    await tap(await X(180), 575, true);
    await idle();
    ok(await E(() => HERO.doing === 'sit'), 'and he sits down beside it');
    await wait(900);
    await shot('fire');

    /* ---------- made of logs ---------- */
    const made = await E(() => ['longbench', 'hookshelf', 'birdhouse'].map(i => DECOR.makes().includes(i)));
    ok(made.every(Boolean), 'three new things at the workbench: ' + made);

    /* ---------- it lasts ---------- */
    await E(() => saveGame());
    await t.page.reload();
    await t.page.waitForFunction(() => window.game && document.getElementById('load').classList.contains('off'));
    ok(await E(() => DAY.state.axe === 1 && DAY.state.isle.bridge === 1 && ISLE.stage(ISLE.TREES[6]) === 'tree'), 'all of it is saved'); // prettier-ignore
  },
  { save, query: '?sandbox' },
);
