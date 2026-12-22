/* The rules of docs/UI.md: a quiet screen, things that fold away and come back, and pages whose way out is always in sight. */
'use strict';
const { test, REPAIRED } = require('./helpers');
const save = {
  ...REPAIRED,
  life: { ...REPAIRED.life, coins: 200, inv: { radish: 3, wood: 9, scrap: 4, kelp: 2, s_radish: 2 } },
};
test(
  'ui',
  async t => {
    const { ok, eval: run } = t,
      open = id => run(id => document.getElementById(id).getAttribute('aria-expanded') === 'true', id);
    await t.wait(500);
    ok(await open('goal'), 'the goal introduces itself');
    ok(
      await t.until(() => !document.querySelector('#hud [aria-expanded=true]'), 0, 15000),
      'watch and star fold away by themselves',
    );
    await t.wait(400);
    const plain = await run(() => {
      const seen = q => {
        const r = document.querySelector(q).getBoundingClientRect();
        return r.width > 6 && document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2)?.closest('#status');
      };
      return !!seen('#energy .bar') && !!seen('#coins') && document.getElementById('coins').textContent === '200';
    });
    ok(plain, 'energy and coins can be read without a tap');
    const share = await run(() => {
      let hit = 0,
        n = 0;
      for (let x = 4; x < innerWidth; x += 8)
        for (let y = 4; y < innerHeight; y += 8) (n++, (hit += document.elementFromPoint(x, y)?.id !== 'game'));
      return hit / n;
    });
    ok(share < 0.09, `signs cover ${(share * 100).toFixed(1)} % of the screen`);

    await t.click('#status');
    ok(await open('status'), 'the watch opens');
    await t.wait(4000);
    ok(await open('status'), 'and stays open when asked for');
    ok(
      await run(() => JSON.parse(localStorage.getItem('lantern-tides-view')).watch),
      'the choice is remembered on this device',
    );
    await t.click('#status');
    ok(!(await open('status')), 'the watch closes');
    await t.click('#goal');
    ok((await open('goal')) && !(await t.panel()), 'a tap on the star says the goal');
    await t.click('#goal');
    ok(/Logbook/.test(await t.panel()), 'a second tap opens the logbook');
    await t.click('#mClose');

    const x = await run(() => game.player.x);
    await t.click('#bMenu');
    ok(await run(() => !document.getElementById('menu').hidden), 'the menu opens');
    await t.press([t.view.width / 2, t.view.height * 0.8]);
    await t.wait(500);
    ok(
      (await run(() => document.getElementById('menu').hidden && !game.trip)) &&
        Math.abs((await run(() => game.player.x)) - x) < 2,
      'a tap beside it puts it away, and he stays where he is',
    );

    /* the sign that changes with the place */
    const here = () =>
      run(() => {
        updateHud();
        const b = document.getElementById('bHere');
        return b.hidden ? '' : b.getAttribute('aria-label');
      });
    ok((await here()) === 'Decorate', 'on deck: Decorate');
    await run(() => {
      const r = ship.rooms.find(r => r.t === 'bedroom');
      Object.assign(player, { room: r, x: roomX(r) + 120 });
      landOn(roomY(r));
    });
    await t.settle();
    await t.click('#bHere');
    ok(
      await run(() => decorZone === player.room && decorZone.t === 'bedroom'),
      'in a room: one touch and that room can be decorated',
    );
    await t.click('#dDone');
    await run(() => {
      player.room = null;
      player.st = 'helm';
      player.x = helmX() - 20;
      landOn(DECK);
    });
    await t.settle();
    ok((await here()) === 'Sea map', 'at the helm: the sea map');
    await t.click('#bHere');
    ok(/Sea map/.test(await t.panel()), 'and it opens');
    await t.click('#mClose');
    const back = await run(() => {
      player.st = 'walk';
      player.on = 'land';
      updateHud();
      const gone = document.getElementById('bHere').hidden;
      player.on = 'ship';
      return gone;
    });
    ok(back, 'on land there is nothing to decorate, so it is away');

    /* hungry: the same sign offers food, and keeps what somebody waits for */
    const hungry = await run(() => {
      const S = DAY.state,
        keep = JSON.stringify([S.inv, S.pip, S.energy, S.kitchen]),
        out = {},
        ask = (inv, more = {}) => {
          Object.assign(S, { inv, energy: 8, kitchen: 0, ...more });
          return DAY.snack();
        };
      out.kelp = ask({ kelp: 1 }, { pip: { st: 3, fed: S.n - 1 } });
      out.two = ask({ kelp: 2 });
      out.stew = ask({ stew: 1 }, { kitchen: 3, dishes: ['broth', 'soup'] });
      out.wood = ask({ wood: 5 });
      out.full = ask({ broth: 1 }, { energy: 40 });
      out.best = ask({ radish: 2, broth: 1, chowder: 1 });
      updateHud();
      out.back = keep;
      return out;
    });
    ok(!hungry.kelp && hungry.two === 'kelp', 'the last kelp is for Pip, the second may be eaten');
    ok(!hungry.stew, 'Marisol’s stew is not offered');
    ok(!hungry.wood && !hungry.full, 'nothing to eat, or not hungry: no Eat');
    ok(hungry.best === 'broth' && (await here()) === 'Eat: Kelp broth', 'otherwise the cheapest good food');
    await t.shot('eat');
    await t.click('#bHere');
    const fed = await t.state();
    ok(fed.energy === 30 && !fed.inv.broth && fed.inv.radish === 2, 'one touch: eaten, 22 energy');
    ok((await here()) === 'Decorate', 'and the sign belongs to the place again');
    await run(back => {
      const S = DAY.state;
      [S.inv, S.pip, S.energy, S.kitchen] = JSON.parse(back);
      S.dishes = [];
      updateHud();
    }, hungry.back);

    /* every page: the way out is in sight, nothing sticks out sideways, and what can be pressed is big enough for a thumb */
    const pages = {
      bag: () => DAY.bag(),
      logbook: () => DAY.journal(),
      map: () => openMap(),
      shop: () => DAY.people.marisol(),
      tobi: () => DAY.people.tobi(),
      crate: () => DAY.crate(),
      cook: () => USE.cook(ship.rooms[0]).f(),
      evening: () => USE.sleep().f(),
      craft: () => DECOR.doing('deck', { i: 'toolbox', x: 0, y: 0 }).f(),
      help: () => openModal(HELP_TEXT),
    };
    for (const [n, f] of Object.entries(pages)) {
      await run(f);
      await t.wait(250);
      const bad = await run(() => {
        const L = [],
          m = document.getElementById('mBody'),
          r = document.getElementById('mClose').getBoundingClientRect(),
          top = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
        if (r.top < 0 || r.right > innerWidth || !top?.closest('#mClose')) L.push('way out hidden');
        if (m.scrollWidth > m.clientWidth + 1) L.push('scrolls sideways');
        for (const b of m.querySelectorAll('button')) {
          const q = b.getBoundingClientRect();
          if (Math.min(q.width, q.height) < 36) L.push(`${b.dataset.a}: ${q.width | 0} x ${q.height | 0}`);
        }
        return L;
      });
      ok(!bad.length, `${n}: ${bad.join(', ') || 'in order'}`);
      await t.click('#mClose');
    }

    /* buying five, and the crate gives back what it took */
    await run(() => DAY.people.marisol());
    await t.click('button[data-a="tab buy"]');
    await t.act('buyfive s_radish');
    ok((await t.state()).coins === 125 && (await t.state()).inv.s_radish === 7, 'five at once');
    await t.click('#mClose');
    ok(await t.until(() => document.getElementById('coins').textContent === '125'), 'money moved: the screen says so');
    await run(() => DAY.crate());
    await t.act('putall wood');
    await t.click('button[data-a="tab crate"]');
    await t.act('back wood');
    ok((await t.state()).inv.wood === 9, 'the crate gives it back');
    await t.click('#mClose');

    /* a room dragged out of the drawer with a finger */
    await t.menu('#bBuild');
    await t.settle();
    const n = await run(() => game.ship.rooms.length),
      low = await run(() => game.camera.z);
    await t.click('#bFold');
    await t.settle();
    ok((await run(() => game.camera.z)) >= low - 0.01, 'without the drawer the boat gets the room');
    await t.click('#bFold');
    await t.settle();
    const card = await t.page.locator('.card[data-t=storeroom]').boundingBox(),
      from = [card.x + card.width / 2, card.y + card.height / 2],
      to = await run(() => {
        // above the kitchen, on the third floor
        const s = (innerHeight / 898) * game.camera.z;
        return [
          innerWidth / 2 + (game.ship.x + 430 + 110 - game.camera.x) * s,
          innerHeight / 2 + (591 - 158 * 2 - 70 - game.camera.y) * s,
        ];
      });
    if (t.touch) {
      const c = await t.page.context().newCDPSession(t.page),
        send = (type, q) => c.send('Input.dispatchTouchEvent', { type, touchPoints: q ? [{ x: q[0], y: q[1] }] : [] });
      await send('touchStart', from);
      for (let i = 1; i <= 8; i++) {
        await send('touchMove', [from[0] + ((to[0] - from[0]) * i) / 8, from[1] + ((to[1] - from[1]) * i) / 8]);
        await t.wait(20);
      }
      await t.shot('drag');
      await send('touchEnd');
    } else {
      await t.page.mouse.move(...from);
      await t.page.mouse.down();
      await t.page.mouse.move(...to, { steps: 8 });
      await t.page.mouse.up();
    }
    await t.wait(200);
    ok(
      (await run(() => game.ship.rooms.length)) === n + 1,
      'a room from the drawer lands on the boat: ' + (await t.page.textContent('#bMsg')),
    );
    await t.click('#bUndo');
    ok((await run(() => game.ship.rooms.length)) === n, 'and undo takes it back');
    await t.click('#bDone');
  },
  { save },
);
