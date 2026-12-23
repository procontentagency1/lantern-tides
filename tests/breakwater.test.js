/* The Breakwater (js/breakwater.js): Pell and his rods, the bell, the kite, the telescope. */
'use strict';
const { test, REPAIRED } = require('./helpers');
test(
  'breakwater',
  async t => {
    const { ok, eval: E, click, until, shot, wait } = t,
      go = (u, h) =>
        E(
          ([u, h]) => {
            if (h) world.hour = h;
            Object.assign(player, { on: 'land', room: null, st: 'walk', x: MOLE.X(u), y: DECK, vx: 0, dir: 1 });
            Object.assign(DAY.state, { n: 8, coins: 600 });
          },
          [u, h],
        );
    await go(420, 9.5);
    ok(await until(() => MOLE.near() && PEOPLE.who('pell').st !== 'in' && MOLE.on(PEOPLE.who('pell').x), null, 30000), 'Pell is out by nine'); // prettier-ignore
    await until(() => images.town_mole_ground && images.town_h_pell, null, 9000);
    await wait(600);
    await shot('cottage');
    ok(await E(() => FISH.waters() === 'breakwater'), 'the water is the Breakwater’s');
    ok(await E(() => [...Array(18)].every((_, i) => ((world.hour = 6 + i), PEOPLE.settle(), PEOPLE.who('pell').st === 'in' || MOLE.on(PEOPLE.who('pell').x)))), 'at every hour he is somewhere on his own rock'); // prettier-ignore
    await go(420, 9.5);

    /* the rods */
    await E(() => {
      PEOPLE.settle();
      PEOPLE.put('pell', player.x + 40, -1);
      greet(PEOPLE.who('pell'));
    });
    ok(/keep the stairs/.test(await E(() => speech.s)), 'first he says who he is');
    await E(() => {
      greet(PEOPLE.who('pell'));
      greet(PEOPLE.who('pell'));
    });
    if (!(await t.page.isVisible('#modal'))) await E(() => greet(PEOPLE.who('pell')));
    await shot('rods');
    await click('#modal [data-a="buy rod"]');
    await click('#modal [data-a="buy float"]');
    ok(
      await E(() => FISH.rod() === 2 && FISH.S().float === 1 && DAY.state.coins === 60),
      'a rod and a float, paid once',
    );
    ok(await E(() => [...document.querySelectorAll('#modal [data-a^="buy"]')].every(b => b.disabled)), 'and not twice');
    await E(() => closeModal());

    /* the bell */
    await go(766);
    await wait(200);
    ok((await E(() => nearbyAction()?.s)) === 'Ring the fog bell', 'the bell answers');
    await E(() => perform(nearbyAction()));
    ok(await until(() => MOLE.ring > 0, null, 3000), 'and rings');
    await shot('light');

    /* the kite */
    await go(1020, 15);
    await wait(200);
    await E(() => perform(nearbyAction()));
    ok(await until(() => MOLE.kite?.up > 1, null, 5000), 'the kite is up');
    await shot('kite');
    await t.tap(await E(() => player.x + 210), 380, true);
    ok(await until(() => Math.abs(MOLE.kite.v) > 1, null, 1500), 'a touch beside it, and it dives');
    ok(await E(() => player.vx === 0 && !trip), 'he stays where he is');
    await E(() => {
      window.puller = setInterval(() => MOLE.kite && MOLE.kite.v > 0 && MOLE.kite.v < 6 && MOLE.pull(1), 120);
    });
    ok(await until(() => MOLE.kite?.n >= 3, null, 15000), 'pulled the same way, it goes round');
    ok(
      await E(() => DAY.state.inv.feather >= 1 || DAY.state.mole.trick === 1),
      'three times, and a gull lost a feather',
    );
    await E(() => {
      clearInterval(window.puller);
      MOLE.land();
    });
    ok(await E(() => !MOLE.kite && DAY.state.mole.kite >= 3), 'the best flight is kept');

    /* the telescope */
    await go(1216, 15);
    await wait(200);
    await E(() => perform(nearbyAction()));
    ok(await until(() => !!document.querySelector('#scope'), null, 4000), 'the telescope shows the sea');
    await shot('scope');
    await E(() => closeModal());
    await E(() => MOLE.look());
    ok(!(await t.page.isVisible('#modal')), 'one look a day');

    /* the evening */
    await go(560, 21.5);
    await wait(700);
    await shot('evening');
  },
  { save: REPAIRED },
);
