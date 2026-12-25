/* The story of the first seven days: chapters come once and in their time, talks go on by a tap or a key, notes on the board can always be done, the second
   heart of four people, and the six surprises. */
'use strict';
const { test, REPAIRED } = require('./helpers');
const PAGE = { n: 6, kitchen: 3, gift: true, page: true, dishes: ['broth', 'soup', 'stew'] };
test(
  'story',
  async t => {
    const { ok, eval: E, wait, until, ashore, state, panel, click, shot, page } = t;
    /* chapters */
    ok(!(await state()).story?.did.penny, 'on the first day no letter');
    const morning = () =>
      E(() => {
        DAY.dawn(false);
        closeModal();
        player.room = null; // up, and out on deck
        player.x = 1000;
        landOn(DECK);
      });
    await morning();
    await until(() => STORY.mail());
    ok(!(await panel()), 'the letter does not open by itself');
    await E(() => STORY.post());
    ok(/pinned up two/.test(await panel()), 'on the second morning Penny has left a letter');
    await click('#mClose');
    ok(await E(() => BOARD.open() && !!BOARD.notes().length), 'and the board has notes');
    await morning();
    ok(await until(() => /Half a map/.test($('mBody').textContent)), 'the next morning Pip brings half a map');
    await click('#mClose');
    await wait(400);
    ok(!(await panel()), 'one chapter a day');
    await E(() => DAY.journal());
    await click('button[data-a="tab asks"]');
    ok(/Why does Tobi/.test(await panel()) && /other half/.test(await panel()), 'the questions stand in the logbook');
    await click('#mClose');
    await E(() => {
      Object.assign(ship, { x: 4200, v: 260, thr: 0.8 });
      player.st = 'helm';
    });
    await until(() => STORY.did('shadow'));
    ok(await E(() => WILD.L.some(o => o.k === 'whale')), 'something large passes under the boat');
    await E(() => {
      WILD.clear();
      player.st = 'walk';
      Object.assign(ship, { x: 0, v: 0, thr: 0 });
    });

    /* the board */
    const B = await E(() => {
      const S = DAY.state,
        keep = structuredClone(S),
        bad = [],
        who = new Set();
      S.had = Object.fromEntries(['radish', 'wood', 'kelp'].map(k => [k, 1]));
      S.page = false;
      for (let d = 0; d < 90; d++) {
        S.n = 10 + d;
        if (d === 30) for (const k in DAY.ITEMS) S.had[k] = 1;
        if (d === 60) S.page = true;
        const L = BOARD.notes();
        if (!L.length || L.length > 6) bad.push(`${L.length} on day ${S.n}`);
        if (new Set(L.map(o => o.id)).size < L.length) bad.push('two of one person');
        for (const o of L) {
          who.add(o.id);
          if (!S.had[o.k]) bad.push(`${o.k} was never his`);
          if (o.id === 'salma' && !S.page) bad.push('Salma does not cook yet');
          if (BOARD.pay(o) <= DAY.ITEMS[o.k].sell * o.n) bad.push('pays too little');
        }
      }
      for (const [id, T] of Object.entries(BOARD.NOTES)) {
        if (!TOWNSFOLK[id] || !BOARD.THANKS[id]) bad.push(id);
        for (const [k, n, s] of T) if (!DAY.ITEMS[k]?.sell || !(n > 0) || s.length > 110) bad.push(s);
      }
      Object.assign(S, keep);
      return { bad, who: who.size };
    });
    ok(!B.bad.length && B.who === 11, `ninety days of notes, from everyone ${JSON.stringify(B)}`);
    await ashore();
    await E(() => {
      const S = DAY.state;
      S.board = { day: S.n, done: 0, notes: [{ id: 'edda', k: 'mushroom', n: 2, t: 2, to: S.n + 2 }] };
      S.inv = { mushroom: 3 };
      S.coins = 10;
      S.folk = { edda: { met: 1, day: 0, n: 0, said: {}, p: 0 } };
      BOARD.show();
    });
    await wait(200);
    ok(
      /Two mushrooms/.test(await panel()) && /\+54/.test(await panel()),
      'the note says what it wants and what it pays',
    );
    await shot('board');
    await click('#mClose');
    await E(() => {
      world.hour = 11;
      PEOPLE.settle();
      for (const q of PEOPLE.lives)
        if (Math.abs(q.x - 900) < 150) PEOPLE.put(q.id, 1500 + 40 * PEOPLE.lives.indexOf(q));
      PEOPLE.put('edda', 900, -1, 'basket');
      Object.assign(player, { x: 870, vx: 0, dir: 1, st: 'walk' });
    });
    await wait(100);
    ok(await E(() => /Hand over the mushroom/.test(nearbyAction()?.s)), 'before her he can hand it over');
    await E(() => perform(nearbyAction()));
    await until(() => DAY.state.board.done === 1);
    const s = await state();
    ok(
      s.coins === 64 && s.inv.mushroom === 1 && s.folk.edda.p === 170,
      `coins, and hearts ${s.coins} ${s.folk.edda.p}`,
    );

    /* the second heart */
    await E(q => {
      const S = DAY.state;
      Object.assign(S, q, { inv: {} });
      S.folk = Object.fromEntries(Object.keys(TOWNSFOLK).map(k => [k, { met: 1, day: 0, n: 0, said: {}, p: 520 }]));
      world.hour = 17.5;
      PEOPLE.settle();
    }, PAGE);
    ok(await E(() => Object.keys(STORY.HEARTS).every(STORY.wants) && !STORY.wants('edda')), 'four want to talk');
    for (const id of ['tobi', 'marisol', 'mira', 'salma']) {
      await E(id => {
        for (const q of PEOPLE.lives)
          if (Math.abs(q.x - 700) < 90) PEOPLE.put(q.id, 1500 + 40 * PEOPLE.lives.indexOf(q));
        PEOPLE.put(id, 700, -1);
        Object.assign(player, { x: 668, vx: 0, dir: 1, st: 'walk' });
        greet(PEOPLE.who(id));
      }, id);
      const h = await E(() => world.hour);
      let picks = 0;
      for (let i = 0; i < 20 && (await E(() => STORY.talking)); i++) {
        if (await E(() => STORY.asking)) {
          picks++;
          if (id === 'tobi') await shot('talk');
          await click('#talk [data-i="' + (id === 'mira' ? 1 : 0) + '"]');
        } else if (i % 2) await page.keyboard.press('e');
        else await click('#talk');
        await wait(60);
      }
      ok(!(await E(() => STORY.talking)) && picks === 1, `${id}: a talk with one answer`);
      ok((await E(() => world.hour)) - h < 0.05, 'and the clock waited');
      ok(await E(id => !STORY.wants(id) && !!STORY.memory(id) && Object.keys(STORY.HEARTS[id].gift).every(k => DAY.has(k)), id), 'once, with a gift, and it stays on the card'); // prettier-ignore
    }
    ok(await E(() => STORY.page().includes('three days adrift')), 'Tobi’s question has its answer');
    await E(() => (DAY.state.seen.salma = 1));
    ok(await E(() => /Salma has heard/.test(DAY.goal())), 'the star knows who has something to tell');
    await E(() => {
      PEOPLE.settle();
      player.x = PEOPLE.who('salma').x - 24;
    });
    await wait(200);
    ok(await E(() => !!PEOPLE.who('salma').spot.counter), 'Salma stands behind her counter');
    await shot('stall');
    await E(() => greet(PEOPLE.who('salma')));
    ok(await E(() => STORY.talking), 'she tells of the singing');
    for (let i = 0; i < 9 && (await E(() => STORY.talking)); i++)
      await click((await E(() => STORY.asking)) ? '#talk [data-i="1"]' : '#talk');
    ok(await E(() => STORY.did('song')), 'and it is a question now');
    await E(() => greet(PEOPLE.who('salma')));
    await wait(100);
    ok(/night stall/.test(await panel()), 'afterwards she sells');
    await click('#mClose');

    /* surprises */
    const Q = await E(() => {
      const S = DAY.state,
        keep = structuredClone(S),
        seen = {};
      let quiet = 0,
        most = 0,
        days = 0;
      S.sur = undefined;
      for (let d = 2; d < 400; d++) {
        S.n = d;
        SURPRISE.plan();
        const { am, pm, met } = S.sur;
        for (const k of [am, pm]) if (k) ((met[k] = d), (seen[k] ??= []).push(d));
        quiet = am || pm ? 0 : quiet + 1;
        most = Math.max(most, quiet);
        days += !!(am || pm);
      }
      Object.assign(S, keep);
      return { most, days: days / 398, kinds: Object.keys(seen).length, near: Math.min(...Object.values(seen).flatMap(L => L.slice(1).map((x, i) => x - L[i]))) }; // prettier-ignore
    });
    ok(Q.most <= 2 && Q.kinds === 6 && Q.near >= 5 && Q.days > 0.5 && Q.days < 0.85, `surprises: ${JSON.stringify(Q)}`);
    await t.aboard();
    const plan = o => E(o => (Object.assign((DAY.state.sur ??= {}), { day: DAY.state.n, am: '', pm: '', met: {}, quiet: 0, race: 0 }, o), SURPRISE.again()), o); // prettier-ignore
    await plan({ am: 'mushrooms' });
    await E(() => {
      world.hour = 8;
      player.x = SURPRISE.MORNING.mushrooms.x();
    });
    await wait(150);
    await shot('mushrooms');
    ok(await E(() => /Mushrooms/.test(nearbyAction()?.s)), 'mushrooms on deck');
    const had = await E(() => DAY.has('mushroom'));
    await E(() => perform(nearbyAction()));
    await until(n => DAY.has('mushroom') === n + 2, had);
    ok(await E(() => !SURPRISE.box()), 'and then they are gone');
    await plan({ am: 'gull' });
    await wait(150);
    await shot('gull');
    await E(() => perform(nearbyAction()));
    await until(() => !DAY.state.sur.am);
    ok(true, 'the gull leaves something');
    await plan({ am: 'pot' });
    await E(() => {
      const r = ship.rooms.find(r => r.t === 'kitchen');
      DAY.state.energy = 30;
      player.room = r;
      player.x = roomX(r) + (ROOMS[r.t].w * CELL) / 2;
      landOn(roomY(r));
    });
    await wait(150);
    await E(() => perform(nearbyAction()));
    await until(() => !DAY.state.sur.am);
    ok(await E(() => DAY.state.energy >= 35), 'Pip in the pot');
    await E(() => {
      player.room = null;
      player.x = 700;
      landOn(DECK);
    });
    await plan({ pm: 'bottle' });
    await E(() => (world.hour = 10));
    await until(() => DAY.drift.some(o => o.k === 'bottle'));
    const c = (await state()).coins;
    await E(() => DAY.hook(DAY.drift.find(o => o.k === 'bottle')));
    await until(() => /letter in a bottle/.test($('mBody').textContent), null, 15000);
    ok((await state()).coins > c && !(await E(() => DAY.has('bottle'))), 'a bottle with a letter');
    await click('#mClose');
    await plan({ pm: 'rainbow' });
    await E(() => (world.hour = 14.2));
    await until(() => SURPRISE.bow === 1);
    await shot('rainbow');
    ok(
      await E(() => {
        const R = Math.min(330, viewH * 0.62) * 0.92;
        return SURPRISE.touchBow(camera.x * 0.96 + Math.min(560, viewW * 0.34), 470 - R);
      }),
      'a rainbow answers a touch',
    );
    await plan({ pm: 'dolphins' });
    await E(() => {
      Object.assign(ship, { x: 4200, v: 300, thr: 0.95 });
      player.st = 'helm';
      DAY.state.sur.race = 6.9;
    });
    await until(() => !DAY.state.sur.pm);
    ok(true, 'and dolphins race the boat');
  },
  { save: { ...REPAIRED, life: { ...REPAIRED.life, story: undefined, pip: { st: 3, fed: 1 } } } },
);
