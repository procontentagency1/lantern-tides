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
    is('the lesson begins, and marks an easy shadow near him', await until(() => /shadow/.test(FISH.advice()) && document.getElementById('lesson').classList.contains('on') && FISH.shadows.some(o => FISH.KINDS[o.k].easy && Math.abs(o.x - player.x - ship.x) < 260), null, 9000)); // prettier-ignore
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
    await E(() => playScene('fish'));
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
