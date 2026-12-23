/* The little park: swings, fountain, the ship on dry land, draughts, everybody's bed; by finger and by key, alone and in company. */
'use strict';
const { test, REPAIRED } = require('./helpers');
const met = Object.fromEntries('marisol tobi edda otto ivy percy rosa bas kiki'.split(' ').map(k => [k, { met: 1, day: 0, n: 0, said: {} }])); // prettier-ignore
const save = { ...REPAIRED, hour: 9, life: { ...REPAIRED.life, n: 3, energy: 40, folk: met } };
test(
  'park',
  async t => {
    const { ok, eval: E, wait, shot, until, settle, tap, idle, page, dev, click } = t,
      state = k => E(k => DAY.state.park?.[k], k),
      fun = id => E(id => DAY.state.folk[id]?.fun, id),
      pc = dev === 'pc',
      press = (k, ms = 60) => page.keyboard.press(k, { delay: ms }),
      X = await E(() => ({ ...PARK.X, ladder: PARK.LADDER, wheel: PARK.WHEEL, high: PARK.HIGH, swing: PARK.SWINGS.map(q => q.x) })); // prettier-ignore
    /* nobody in the way at first */
    const alone = () =>
      E(() => {
        PEOPLE.frozen = true;
        world.hour = 9;
        PEOPLE.lives.forEach((q, i) => PEOPLE.put(q.id, -500 + i * 40));
      });
    await E(() => sandGo('park'));
    await settle();
    await alone();

    /* ---------- the fountain ---------- */
    await tap(X.fountain - 30, 520, true);
    await idle();
    await until(() => DAY.state.park?.wash);
    ok((await E(() => DAY.state.energy)) >= 43, 'cold water wakes him up');
    await tap(X.fountain, 565, true);
    await idle();
    await until(() => DAY.state.park?.boat);
    ok((await E(() => PARK.fleet().length)) === 1, 'a paper boat sails');
    await wait(500);
    await shot('fountain');
    await tap(X.fountain + 32, 565, true);
    await until(() => HERO.doing === 'sit');
    await wait(600);
    await shot('rim');
    ok(await E(() => HERO.doing === 'sit'), 'he sits on the rim');

    /* ---------- everybody's bed ---------- */
    await tap(X.bed - 20, 575, true);
    await idle();
    await until(() => DAY.state.park?.wet);
    ok((await state('bed')) === 1 && (await E(() => PARK.stage())) === 0, 'watered; tomorrow something is green');
    ok(
      await E(() => {
        const S = DAY.state.park;
        const L = [];
        for (const bed of [0, 1, 2, 4, 6]) L.push(((S.bed = bed), (S.wet = 0), PARK.stage()));
        return L.join() === '0,1,2,3,4';
      }),
      'four times it looks different',
    );
    await tap(X.bed + 25, 575, true);
    await idle();
    await until(() => DAY.has('posy'));
    ok((await E(() => DAY.has('posy'))) === 1, 'a posy from the full bed');
    await wait(400);
    await shot('bed');
    ok(await E(() => PARK.option(PARK.X.bed + 34).s !== 'Cut a posy'), 'then it needs two days');

    /* ---------- the swings ---------- */
    await tap(X.swing[0], 540, true);
    await until(() => SWING.mine());
    for (let i = 0; i < 9; i++) {
      await tap(X.swing[0], 540, true);
      await wait(260);
    }
    await shot('swing');
    ok(await E(() => PARK.SWINGS[0].best > 0.3), 'touched in time it goes higher');
    ok(await E(() => PARK.SWINGS.every(q => Math.abs(q.a) <= 0.52)), 'and never into the trunk');
    await tap(X.swing[0] + 116, 588, true);
    await until(() => !SWING.mine());
    ok(await E(() => !PARK.SWINGS[0].who), 'he gets off');

    /* ---------- the ship ---------- */
    await tap(X.ship + 60, 540, true);
    await idle();
    await until(() => PARK.leg === 'up');
    await wait(350);
    await shot('ladder');
    await until(() => PARK.leg === 'deck');
    ok((await E(() => game.player.y)) === X.high, 'up the ladder, onto her deck');
    await tap(X.ship + 98, 490, true);
    await until(() => player.st === 'wheel');
    await wait(400);
    await shot('wheel');
    if (pc) await press('KeyE');
    else await tap(X.ship + 98, 490, true);
    await wait(150);
    ok(await E(() => !!speech && player.st === 'wheel'), 'he calls out from the wheel');
    await tap(X.ship + 180, 560, true);
    await until(() => PARK.leg === 'slide');
    await wait(180);
    await shot('slide');
    await until(() => !PARK.leg);
    ok(await E(() => player.y === DECK && player.x > PARK.X.ship + 190), 'down the slide, onto the sand');
    if (pc) {
      await E(() => Object.assign(player, { x: PARK.LADDER, vx: 0 }));
      await wait(200);
      await press('KeyE');
      await until(() => PARK.leg === 'deck');
      await press('KeyA', 700);
      await until(() => !PARK.leg);
      ok(await E(() => player.y === DECK && player.x < PARK.X.ship + 20), 'and back down by the ladder');
    }
    await E(() => (perform(PARK.option(PARK.LADDER)), 0));
    await until(() => PARK.leg === 'deck');
    await E(() => sandGo('deck'));
    await wait(200);
    ok(await E(() => !PARK.aloft() && player.y === DECK), 'whoever leaves her otherwise has left her');
    await E(() => sandGo('park'));
    await settle();
    await alone();

    /* ---------- draughts ---------- */
    await tap(X.table - 43, 575, true);
    await until(() => !$('modal').hidden);
    await wait(200);
    await shot('draughts');
    ok(await E(() => HERO.doing === 'sit'), 'he sits down at the table');
    const fits = await E(() => {
      const L = [];
      for (let n = 1; n < 170; n++) {
        const q = PARK.puzzle(n);
        if (!q || q.way.length !== 3) L.push(n);
        else {
          const whole = q.B.flatMap((p, i) => (p === 1 ? PARK.chains(q.B, i) : [])).filter(w => w.length === 3);
          if (whole.length !== 1) L.push(n);
        }
      }
      return L;
    });
    ok(!fits.length, `every day has a puzzle with one answer ${fits.slice(0, 5)}`);
    ok((await E(() => new Set(Array.from({ length: 60 }, (_, n) => PARK.puzzle(n + 1).B.join(''))).size)) === 60, 'and another one tomorrow'); // prettier-ignore
    /* a wrong way first: any jump, then set up again */
    const wrong = await E(() => {
      const q = PARK.puzzle(DAY.state.n);
      for (let i = 0; i < 36; i++) if (q.B[i] === 1) for (const w of PARK.chains(q.B, i)) if (w.length && w.length < 3) return [i, ...w]; // prettier-ignore
    });
    for (const i of wrong) await click(`.board [data-a="${i}"]`);
    ok(/Another way/.test(await E(() => $('mBody').textContent)), 'a wrong way only asks for another');
    await click('[data-a=again]');
    const way = await E(() => [PARK.puzzle(DAY.state.n).at, ...PARK.puzzle(DAY.state.n).way]);
    for (const i of way) await click(`.board [data-a="${i}"]`);
    ok(
      /All three/.test(await E(() => $('mBody').textContent)) && (await state('won')) === 3,
      'three jumps, and it is done',
    );
    await shot('won');
    await click('[data-a=close]');
    await tap(X.table - 130, 588, true);
    await idle();

    /* ---------- in company ---------- */
    await E(() => {
      PEOPLE.frozen = false;
      world.hour = 13.4;
      player.x = 2650;
      const k = PEOPLE.who('kiki'),
        b = PEOPLE.who('bas');
      PEOPLE.settle();
      for (const [q, n] of [
        [b, 0],
        [k, 1],
      ]) {
        // prettier-ignore
        PEOPLE.put(q.id, PARK.SWINGS[n].x);
        q.spot = { x: q.x, dir: 1, sec: 1e9, seat: 24, swing: n };
        PARK.SWINGS[n].who = q.id;
      }
    });
    const p0 = await E(() => DAY.state.folk.kiki.p || 0);
    await tap(X.swing[1], 540, true);
    await until(() => HERO.doing === 'shove');
    await wait(250);
    await shot('push');
    await idle();
    await wait(300);
    ok(
      (await fun('kiki')) === 3 && (await E(() => DAY.state.folk.kiki.p)) === p0 + 10,
      'a push, and ten points of a heart',
    );
    await E(() => PARK.push(PARK.SWINGS[1]));
    ok((await E(() => DAY.state.folk.kiki.p)) === p0 + 10, 'once a day');
    const gap = await E(async () => {
      for (const q of PARK.SWINGS) q.v = q.x < 2655 ? 3 : -3;
      let least = 1e9;
      for (let i = 0; i < 400; i++) {
        SWING.update(1 / 60);
        const [a, b] = PARK.SWINGS.map(q => q.x + Math.sin(q.a) * (DECK - q.seat - q.top));
        least = Math.min(least, b - a);
      }
      return least;
    });
    ok(gap > 26, `two on the swings never meet (${gap.toFixed(0)})`);
    ok(await E(() => PARK.option(PARK.SWINGS[0].x)?.s !== 'Sit on the swing'), 'a swing that is taken is taken');
    /* sitting beside somebody */
    await E(() => {
      const q = PEOPLE.put('percy', 2244, 1);
      q.spot = { x: 2244, dir: 1, sec: 1e9, seat: 29 };
      player.x = PARK.SEATS[0].x;
      PARK.option(player.x).f();
    });
    await until(() => DAY.state.folk.percy.fun, null, 8000);
    ok((await fun('percy')) === 3, 'to rest beside somebody counts too');
    await shot('rest');
    /* Ivy shares */
    await E(() => {
      HERO.cancel();
      Object.assign(DAY.state.park, { bed: 6, wet: 0, ivy: 0, cut: DAY.state.n });
      DAY.state.inv.posy = 0;
      const q = PEOPLE.put('ivy', 2368, -1);
      player.x = 2340;
      greet(q);
    });
    ok((await E(() => DAY.has('posy'))) === 1, 'Ivy shares what grew');
    /* on board with a captain */
    await E(() => {
      const q = PEOPLE.who('bas');
      PEOPLE.put('bas', 2930);
      Object.assign(q, { high: q.lane - PARK.HIGH });
      q.spot = { x: 2930, dir: 1, sec: 1e9, ship: 'wheel' };
      DAY.state.folk.bas.fun = 0;
      player.x = PARK.LADDER;
      perform(PARK.option(player.x));
    });
    await until(() => PARK.leg === 'deck');
    await E(() => ((player.x = PARK.WHEEL), PARK.option(player.x).f()));
    await E(() => PARK.option(player.x).f());
    ok((await fun('bas')) === 3, 'two on one ship are a crew');
    await wait(300);
    await shot('crew');
  },
  { save, query: '?sandbox' },
);
