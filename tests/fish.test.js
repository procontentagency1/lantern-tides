/* Fishing: every fish can be met where the book says, a patient finger always wins, and nothing is lost when one gets away. */
const { test, REPAIRED } = require('./helpers');

test(
  'fish',
  async t => {
    const { eval: E, wait, until, ok } = t,
      is = (s, v) => ok(v, s);
    is(
      'without a rod no shadow answers',
      await E(
        () =>
          (DAY.state.fish = { rod: 0, float: 0, book: {} }) &&
          !FISH.can() &&
          !FISH.option() &&
          !FISH.tap(player.x, 684),
      ),
    );
    await E(
      () => (
        closeModal(), // the sandbox opens with its page
        (DAY.state.n = 3),
        (DAY.state.seen.fish = 0),
        Object.assign(player, { on: 'ship', room: null, st: 'walk', x: DAY.CRATE + 60, y: DECK, vx: 0 })
      ),
    );
    is('the star sends him to the old rod', await E(() => /old rod/.test(FISH.goal())));
    await t.tap(await E(() => DAY.CRATE + 44), 500); // it leans on the right side of the chest
    is('an old save finds the rod on deck, takes it, and has an empty book', await until(() => FISH.S().rod === 1 && !Object.keys(FISH.S().book).length, null, 9000)); // prettier-ignore
    is('the lesson begins, and marks an easy shadow near him', await until(() => /Touch the water/.test(FISH.advice()) && document.getElementById('lesson').classList.contains('on') && FISH.shadows.some(o => FISH.KINDS[o.k].easy && Math.abs(o.x - player.x - ship.x) < 260), null, 9000)); // prettier-ignore
    is(
      'every fish bites somewhere, at an hour the game has',
      await E(() => {
        const places = PORTS.map(p => FISH.waters((p.quay[0] + p.quay[1]) / 2)).concat('sea');
        return Object.keys(FISH.KINDS).every(k => {
          for (const p of places) for (let h = 6; h < 26; h++) if (FISH.bites(p, h).some(q => q[0] === k)) return true;
        });
      }),
    );
    is(
      'some fish bites everywhere, at every hour',
      await E(() => 'harbor gullrest shell breakwater fernwick sea'.split(' ').every(p => [...Array(20)].every((_, i) => FISH.bites(p, 6 + i + 0.5).length))), // prettier-ignore
    );
    is('every fish has a name, a price, and a picture', await E(() => Object.keys(FISH.KINDS).every(k => DAY.ITEMS[k]?.sell && DAY.ITEMS[k].n && DAY.icon(k).indexOf('NaN') < 0))); // prettier-ignore

    /* one cast, the way a finger does it */
    const place = (k, d) =>
      E(
        ([k, d]) => {
          FISH.shadows.length = 0;
          FISH.shadows.push({ k, x: player.x + (player.on === 'land' ? 0 : ship.x) + d, y: player.on === 'land' ? 684 : 760, dir: 1, v: 10, t: 0, turn: 99, a: 1, st: '' }); // prettier-ignore
          return FISH.tap(FISH.shadows[0].x, FISH.shadows[0].y);
        },
        [k, d],
      );
    const reel = patient =>
      E(
        patient =>
          new Promise(done => {
            let top = 0;
            const n = setInterval(() => {
              if (FISH.st === 'pull') {
                top = Math.max(top, FISH.f.strain);
                FISH.press(patient ? !FISH.f.fights : true);
              } else if (!FISH.st) {
                clearInterval(n);
                done(top);
              }
            }, 30);
            setTimeout(() => (clearInterval(n), done('late')), 40000);
          }),
        patient,
      );
    await E(() => (playScene('fish'), sandGo('guild'))); // the scene begins aboard; this part is fished from the quay
    await until(() => player.on === 'land' && player.ground && FISH.can());
    await E(() => (sandRules.energy = false));
    is('a touch on a shadow casts there', await place('puffcod', 90));
    is('he stands with the rod', await E(() => HERO.doing === 'fish' && FISH.st === 'cast'));
    await until(() => FISH.st === 'bite', null, 20000);
    const before = await E(() => DAY.state.energy);
    await E(() => FISH.press(true));
    is('a touch on the bite hooks it', await E(() => FISH.st === 'pull'));
    const top = await reel(true);
    is(`a patient finger wins, and the line stays loose enough (${top})`, top < 1);
    is('it is in the bag and in the book', await E(() => DAY.has('puffcod') === 1 && FISH.S().book.puffcod[0] === 1));
    is('it cost five energy', (await E(() => DAY.state.energy)) === before - 5);

    await until(() => !HERO.busy && FISH.can(), null, 8000);
    await place('glassfin', -90);
    await until(() => FISH.st === 'bite', null, 20000);
    await E(() => FISH.press(true));
    await reel(false);
    is('a common fish is caught even by a finger that never lets go', await E(() => !!FISH.S().book.glassfin));

    await until(() => !HERO.busy && FISH.can(), null, 8000);
    const had = await E(() => JSON.stringify([DAY.state.inv, DAY.state.energy, DAY.state.coins]));
    await place('bream', 90);
    await until(() => FISH.st === 'wait', null, 5000);
    await wait(1600);
    if (await E(() => FISH.st === 'wait')) {
      await E(() => FISH.press(true));
      is('too soon only makes it wait', await E(() => FISH.st === 'wait'));
    }
    await until(() => FISH.st === 'bite', null, 20000);
    await E(() => FISH.press(true));
    await E(() => (FISH.f.dist = 1.3));
    await reel(false);
    is('a rare one may get away, and takes nothing with it', (await E(() => JSON.stringify([DAY.state.inv, DAY.state.energy, DAY.state.coins]))) === had); // prettier-ignore

    await until(() => !HERO.busy && FISH.can(), null, 8000);
    await place('glassfin', 120);
    await until(() => FISH.st === 'wait', null, 5000);
    await E(() => DAY.journal());
    await wait(1200);
    is('while a page is open the fish waits', await E(() => FISH.st === 'wait'));
    is('the book has a page', await E(() => !!document.querySelector('[data-a="tab fish"]')));
    await E(() => document.querySelector('[data-a="tab fish"]').click());
    is('it shows what was caught, and shadows for the rest', await E(() => { const n = document.querySelectorAll('.fishes .dim').length; return n === Object.keys(FISH.KINDS).length - Object.keys(FISH.S().book).length; })); // prettier-ignore
    await E(() => closeModal());

    /* from the deck, with the keyboard */
    await E(() => (FISH.stop(''), playScene('quay')));
    await E(() => {
      DAY.state.fish = { rod: 1, float: 0, book: {} };
      Object.assign(player, { on: 'ship', room: null, st: 'walk', x: 300, y: DECK, vx: 0 });
    });
    if (
      await until(() => FISH.can(), null, 5000).then(
        () => true,
        () => false,
      )
    ) {
      const deck = await E(() => {
        FISH.shadows.length = 0;
        FISH.shadows.push({
          k: 'glassfin',
          x: player.x + ship.x + 60,
          y: 760,
          dir: 1,
          v: 0,
          t: 0,
          turn: 99,
          a: 1,
          st: '',
        });
        const o = FISH.option(); // in the same breath: a frame later the shadow may have turned away
        if (!o) return false;
        o.f();
        return FISH.st === 'cast';
      });
      is('from the deck too, by a button for the keyboard', deck);
    } else is('from the deck too', false);
    await E(() => FISH.stop(''));
    is('the catch is saved', await E(() => JSON.parse(localStorage['rumah-perahu-1']).life !== undefined));
  },
  { save: REPAIRED, query: '?sandbox' },
);

/* A8: fishing without waiting for a shadow. K1 to K9 of docs/PLAN.md. */
test(
  'fish',
  async t => {
    const { eval: E, wait, until, ok, press, toScreen, settle } = t;
    await press([t.view.width / 2, t.view.height * 0.9]);
    const stand = async (x, extra) => {
      await E(([x, extra]) => {
        closeModal();
        FISH.stop('');
        stopTrip();
        userZoom = 1;
        Object.assign(player, { on: 'ship', room: null, st: 'walk', x, y: DECK, vx: 0, ...extra });
        ship.v = 0;
        FISH.shadows.length = 0;
        DAY.drift.length = 0;
      }, [x, extra || {}]);
      await wait(900);
      await settle();
    };
    const sign = () => E(() => (actionChip ? nearbyAction()?.s : null));
    const tapWater = async (dx, y = 740) => press(await toScreen(await E(dx => player.x + (player.on === 'land' ? 0 : ship.x) + dx, dx), y));
    const fresh = () => E(() => ((DAY.state.n = 3), (DAY.state.fish = { rod: 1, float: 0, book: { glassfin: [1, 10] } }), (DAY.state.seen.fish = 1), (world.hour = 10), (DAY.state.energy = 100)));
    await E(() => closeModal());
    await fresh();

    /* K1: the sign, and a touch on it */
    await stand(560);
    await E(() => (FISH.shadows.length = 0));
    ok((await sign()) === 'Cast a line', 'K1: standing by the water with no shadow, the sign is there');
    await press(await E(() => [(actionChip[0] + actionChip[2]) / 2, (actionChip[1] + actionChip[3]) / 2]));
    ok(await until(() => FISH.st, null, 3000), 'K1: a touch on it casts');

    /* K2: a touch on the water, no shadow */
    await stand(560);
    await E(() => (FISH.shadows.length = 0));
    let at;
    for (const dx of [120, 90, 150]) {
      at = await E(dx => player.x + ship.x + dx, dx);
      await tapWater(dx);
      if (await until(() => FISH.st, null, 1500)) break;
    }
    ok(await until(() => FISH.st, null, 3000), `K2: a touch on the water casts ${await E(() => JSON.stringify([FISH.st, FISH.can(), player.x, player.y, $('toast').textContent, FISH.shadows.length]))}`);
    /* (now and then a new shadow swims in under the finger between the clearing and the touch: then it is that fish, as K3 says) */
    ok(await E(at => Math.abs(FISH.f.x - (FISH.f.called ? at : FISH.f.o.x)) < 25, at), 'K2: the float falls where it was touched');
    const from = Date.now();
    const bit = await E(() => new Promise(done => { let n = 0; const i = setInterval(() => { n += 30; if (FISH.st === 'bite' || n > 9000) (clearInterval(i), done(FISH.st === 'bite' ? n : 99999)); }, 30); }));
    ok(bit <= 7300, `K2: it bites within seven seconds (${bit})`);
    await E(() => FISH.press(true));
    ok(await E(() => FISH.st === 'pull'), 'K2: and can be caught');

    /* K3: a shadow near the touch is the one that comes */
    await stand(560);
    await E(() => (FISH.shadows.length = 0, FISH.shadows.push((window.put = { k: 'puffcod', x: player.x + ship.x + 115, y: 760, dir: 1, v: 0, t: 0, turn: 99, a: 1, st: '' }))));
    await tapWater(100);
    ok(await E(() => FISH.st === 'cast' && FISH.f.o === window.put), 'K3: that fish comes, and no new one is called for the float');

    /* K4: it fades, and comes back after a walk */
    await stand(560);
    await wait(5200);
    ok((await sign()) === null, 'K4: after a few seconds it is gone');
    await E(() => (player.vx = 120, player.x += 30));
    await wait(1200);
    ok((await sign()) === 'Cast a line', 'K4: after a step it is back');

    /* K5: what else is here wins */
    for (const [what, x] of [['mailbox', 'DAY.MAIL'], ['crate', 'DAY.CRATE'], ['door', 'roomX(ship.rooms.find(r => ROOMS[r.t].door && !r.s)) + ROOMS[ship.rooms.find(r => ROOMS[r.t].door && !r.s).t].door']]) {
      await stand(await E(x => eval(x), x));
      const s = await sign();
      ok(s && s !== 'Cast a line', `K5: at the ${what} its own sign (${s})`);
    }
    await stand(await E(() => helmX() - 20), { st: 'helm' });
    ok((await sign()) !== 'Cast a line', 'K5: at the helm no line');

    /* K6: the raft, and something drifting by */
    await E(() => (DAY.state.raft = { st: 2, day: 1, off: [], field: Array(8).fill(null) }, shipDirty = true));
    await stand(-200);
    ok((await sign()) === 'Cast a line', `K6: on the raft the line is offered (${await sign()})`);
    await stand(560);
    await E(() => (DAY.adrift('wood', player.x + ship.x + 60), (player.vx = 120), (player.x += 6)));
    await wait(900);
    const touched = await E(() => touch); // with a mouse the quiet sign is seen, and keeps its place
    ok((await sign()) === (touched ? 'Cast a line' : 'Hook it'), `K6: with something drifting by, ${touched ? 'still the line' : 'the hook'}`);
    await E(() => (window.hooked = 0, window.realHook = DAY.hook, DAY.hook = () => (window.hooked = 1)));
    await press(await toScreen(await E(() => DAY.drift.find(o => o.k === 'wood').x), await E(() => DAY.drift.find(o => o.k === 'wood').y)));
    ok(await until(() => window.hooked, null, 4000) && !(await E(() => FISH.st)), 'K6: a touch on it still hooks it');
    await E(() => (DAY.hook = window.realHook, DAY.drift.length = 0));

    /* K7: why not */
    const refuse = async (setup, words, what) => {
      await stand(560);
      await wait(12500);
      await E(setup);
      await E(() => ($('toast').textContent = ''));
      await E(() => FISH.near(player.x + ship.x + 90, KEEL + 54));
      await wait(100);
      const s = await E(() => $('toast').textContent);
      ok(words.test(s) && !(await E(() => FISH.st)), `K7: ${what} (${s})`);
    };
    await refuse(() => ((DAY.state.n = 1), (DAY.state.fish.rod = 0)), /A rod would be nice/, 'day 1');
    await refuse(() => ((DAY.state.n = 2), (DAY.state.fish.rod = 0)), /old rod leans/, 'the rod not taken');
    await refuse(() => ((DAY.state.n = 3), (DAY.state.fish.rod = 1), (ship.v = 300)), /Too fast/, 'under way');
    await refuse(() => (player.y = DECK - FLOOR), /Too high/, 'upstairs');

    /* K8: casting and giving up cannot shop for a fish */
    await fresh();
    await stand(560);
    await E(() => (FISH.shadows.length = 0, (window.called = 0)));
    for (let i = 0; i < 10; i++) {
      await E(dx => {
        const before = [...FISH.shadows];
        FISH.near(player.x + ship.x + dx, 740);
        if (!before.includes(FISH.f.o)) called++;
        FISH.stop('');
      }, i % 2 ? 200 : -200);
      await wait(150);
    }
    ok((await E(() => called)) <= 1, `K8: ten casts given up, one fish called (${await E(() => called)})`);

    /* K9: from a quay */
    await E(() => (FISH.stop(''), DAY.state.fish.rod = 1));
    await E(() => {
      const p = PORTS[0];
      Object.assign(ship, { x: p.dock ?? ship.x });
      Object.assign(player, { on: 'land', room: null, st: 'walk', x: p.quay[1] - 40, y: DECK, vx: 0, dir: 1 });
      FISH.shadows.length = 0;
    });
    await wait(1200);
    await settle();
    const s9 = await E(() => FISH.option()?.s);
    ok(s9 === 'Cast a line', 'K9: on a quay the line is offered');
    await E(() => (FISH.shadows.length = 0, FISH.option().f()));
    ok(await E(() => FISH.st === 'cast' && FISH.f.y > SHORE), 'K9: and it lands in the water');

    /* the whole of the water before a quay answers a finger, from just under the stones down */
    const quayTap = async y => {
      await E(() => (FISH.stop(''), (FISH.shadows.length = 0), Object.assign(player, { x: PORTS[0].quay[1] - 200, y: DECK, vx: 0, st: 'walk' })));
      await wait(900);
      await settle();
      await press(await toScreen(await E(() => player.x + 90), y, true));
      await wait(600);
      return E(() => [!!FISH.st, Math.abs(player.x - (PORTS[0].quay[1] - 200)) > 20]);
    };
    for (const y of [660, 680, 700]) ok((await quayTap(y))[0], `K9: a touch on the water at ${y} casts`);
    const [cast, walked] = await quayTap(630);
    ok(!cast && walked, `K9: a touch on the stones walks (${cast} ${walked})`);
  },
  { save: REPAIRED },
);
