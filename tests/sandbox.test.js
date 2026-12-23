/* The sandbox: every moment and place opens, and the real voyage is never touched. */
'use strict';
const { test, REPAIRED } = require('./helpers');
const real = { ...REPAIRED, life: { ...REPAIRED.life, n: 5, coins: 77, inv: { radish: 1 } } };
test(
  'sandbox',
  async t => {
    const { ok, eval: E, page } = t,
      closed = () => E(() => document.getElementById('modal').hidden),
      open = async tab => {
        await E(() => {
          for (let i = 0; i < 12 && STORY.talking; i++) STORY.tap({});
        }); // a place may begin with a talk
        await t.click('#bSand');
        await t.click(`button[data-a="tab ${tab}"]`);
      },
      before = await E(() => localStorage.getItem('rumah-perahu-1'));
    ok(/Sandbox/.test(await t.panel()), 'the first visit opens the page');
    ok((await t.state()).coins === 77, 'and begins as a copy of the real game');
    await t.click('#mClose');

    for (const tab of ['story', 'places', 'things', 'state', 'day']) {
      await open(tab);
      const bad = await E(() => {
        const m = document.getElementById('mBody'),
          small = [...m.querySelectorAll('button')].filter(b => b.offsetHeight < 36).map(b => b.textContent);
        return [m.scrollWidth > m.clientWidth + 1 && 'sticks out sideways', ...small].filter(Boolean).join();
      });
      ok(!bad, `${tab}: ${bad || 'fits'}`);
      await t.shot(tab);
      await t.click('#mClose');
    }

    for (const k of await E(() => Object.keys(SCENES))) {
      await open('story');
      await t.act('scene ' + k);
      const q = await E(() => ({ goal: DAY.goal(), room: player.room?.t, on: player.on, letter: !$('modal').hidden }));
      ok(k === 'first' ? q.letter : !q.letter, `${k}: ${q.goal}`);
      if (await page.$('#mBody .first'))
        for (const a of ['next', 'next', 'who cat', 'next']) await t.click(`#mBody [data-a="${a}"]`);
      if (q.letter) await t.click('#mClose');
      await t.wait(250);
    }
    ok((await t.state()).inv.wood === 20, 'everything is in the bag');
    ok((await E(() => SCENES.first.life().n)) === undefined, 'the table of moments stays as it was');

    /* one mission from its start: the stew turns the page */
    await open('story');
    await t.act('scene stew');
    await E(() => DAY.people.marisol());
    await t.click('button[data-a="gift "], button[data-a="gift"]');
    ok(/page complete/.test(await t.panel()) && (await t.state()).page, 'the stew turns the page');
    await t.click('#mClose');

    for (const k of await E(() => Object.values(PLACES()).flatMap(L => Object.keys(L)))) {
      await open('places');
      await t.click(`button[data-a="go ${k}"]`);
      await t.wait(150);
      ok(
        (await closed()) &&
          (await E(() => Math.abs(camera.x - player.x - (player.on === 'ship' ? ship.x : 0)) < viewW / 2 + 5)),
        'go to ' + k,
      );
    }

    await open('things');
    const wood = (await t.state()).inv.wood || 0;
    await t.act('ten wood');
    ok((await t.state()).inv.wood === wood + 10, 'ten more driftwood');
    await t.click('button[data-a="furniture"]');
    ok(await E(() => DECOR.stock('telescope') > 0 && DECOR.stock('clock') > 0), 'furniture in storage');

    await open('day');
    await t.click('button[data-a="hour 21"]');
    await t.click('button[data-a="rule clock"]');
    await t.click('button[data-a="ripen"]');
    await t.click('#mClose');
    await E(() => (DAY.state.energy = 5));
    await t.wait(1500);
    const s = await E(() => [world.hour, DAY.state.energy, DAY.state.beds.filter(Boolean).every(b => b.d >= 4)]);
    ok(s[0] === 21 && s[1] === 60 && s[2], `the clock stands still, energy never ends, plants are ripe (${s})`);
    const n = (await t.state()).n;
    await open('day');
    await t.click('button[data-a="morrow"]');
    ok(await t.until(n => DAY.state.n === n + 1, n), 'the next morning');
    await t.click('#mClose');

    ok((await E(() => localStorage.getItem('rumah-perahu-1'))) === before, 'the real voyage was never touched');
    await E(() => (DAY.state.coins = 5));
    await open('day');
    await Promise.all([page.waitForNavigation(), t.click('button[data-a="copy"]')]);
    await page.waitForFunction(() => window.game && document.getElementById('load').classList.contains('off'));
    ok((await t.state()).coins === 77, 'the real game copied over the sandbox');
    await open('day');
    await Promise.all([page.waitForNavigation(), t.click('button[data-a="leave"]')]);
    await page.waitForFunction(() => window.game && document.getElementById('load').classList.contains('off'));
    ok(
      (await E(() => !location.search && document.getElementById('bSand').hidden)) &&
        (await t.state()).coins === 77 &&
        (await t.state()).n === 5,
      'back in the real game, as it was left',
    );
  },
  { save: real, query: '?sandbox' },
);
