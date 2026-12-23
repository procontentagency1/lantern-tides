/* A whole day in Lantern Harbor, lived through in seconds: every row of ROUTINE can be walked, nobody stands in another, nothing appears in a hand on the
   open quay, every door shuts again; and what the people say fits the hour and does not come twice. */
'use strict';
const { test, REPAIRED } = require('./helpers');
test(
  'life',
  async t => {
    const { ok, eval: E, wait, ashore, state, panel, shot } = t;
    await ashore();
    const day = page =>
      E(page => {
        const S = game.DAY.state,
          keep = [S.page, S.kitchen, S.gift, world.hour, player.x],
          bad = {},
          note = (k, s) => (bad[k] ??= s),
          went = {},
          through = {},
          rows = new Set(),
          said = new Set();
        Object.assign(S, { page, kitchen: page ? 3 : 0, gift: page });
        world.hour = 6;
        player.x = 760;
        PEOPLE.settle();
        const dt = 1 / 20,
          was = {},
          close = {};
        for (; world.hour < 25.9; world.hour += dt / 36) {
          PEOPLE.update(dt);
          player.x = 760 + 700 * Math.sin(world.hour * 5);
          if (speech) {
            said.add(speech.s);
            if ((speech.t -= dt) <= 0) speech = null;
          }
          for (const q of PEOPLE.lives) {
            const w = was[q.id] || (was[q.id] = { st: q.st, hold: q.hold, x: q.x, t: 0 }),
              out = PEOPLE.outside(q),
              h = world.hour.toFixed(2);
            rows.add(q.id + q.row.at + !!q.row.page);
            went[q.id] = [Math.min(went[q.id]?.[0] ?? 1e9, q.x), Math.max(went[q.id]?.[1] ?? -1e9, q.x)];
            if (w.st !== q.st && (q.st === 'enter' || q.st === 'leave')) through[q.id] = (through[q.id] || 0) + 1;
            if (w.hold !== q.hold && w.st !== 'in' && w.st !== 'enter')
              note('hand', `${q.id} ${w.hold}>${q.hold} at ${h}`);
            if (out && Math.abs(w.x - q.x) > 200 * dt) note('jump', `${q.id} at ${h}`);
            if (!Number.isFinite(q.x)) note('nowhere', q.id);
            if (q.st === 'stay' && q.spot.seat && q.fig?.wear.hold) note('seat', `${q.id} at ${h}`);
            w.t = q.st === w.st && q.x === w.x && q.st !== 'in' && !q.pause ? w.t + dt : 0;
            if (w.t > 90) note('stuck', `${q.id} ${q.st} at ${h}`);
            Object.assign(w, { st: q.st, hold: q.hold, x: q.x });
            if (world.hour > 22 && q.st !== 'in') note('late', `${q.id} at ${h}`);
          }
          const L = PEOPLE.lives.filter(q => q.st === 'stay' && !q.spot.counter);
          for (const a of L)
            for (const b of L)
              if (a.id < b.id) {
                const k = a.id + ' ' + b.id;
                close[k] = Math.abs(a.x - b.x) < 24 ? (close[k] || 0) + dt : 0;
                if (close[k] > 1) note('crowd', `${k} at ${a.x.toFixed(0)}, ${world.hour.toFixed(2)}`);
              }
        }
        /* at any hour the clock can be put to */
        for (let h = 6; h < 26; h += 0.25) {
          world.hour = h;
          PEOPLE.settle();
          const L = PEOPLE.lives.filter(q => q.st === 'stay' && !q.spot.counter);
          for (const a of L)
            for (const b of L) if (a.id < b.id && Math.abs(a.x - b.x) < 24) note('settle', `${a.id} ${b.id} at ${h}`);
        }
        const open = Object.values(TOWN.doors).filter(d => d.by).length,
          all = Object.entries(ROUTINE).flatMap(([id, R]) =>
            R.filter(r => page || !r.page).map(r => id + r.at + !!r.page),
          );
        const r = { bad, went, through, open, missed: all.filter(k => !rows.has(k)), said: [...said] };
        [S.page, S.kitchen, S.gift, world.hour, player.x] = keep;
        speech = null;
        PEOPLE.settle();
        return r;
      }, page);
    for (const page of [false, true]) {
      const r = await day(page);
      ok(
        !Object.keys(r.bad).length,
        `a day ${page ? 'with' : 'without'} Salma’s stall goes well ${JSON.stringify(r.bad)}`,
      );
      ok(
        Object.entries(r.went).every(([id, [a, b]]) => id === 'ondo' || b - a > 120) /* she stays with her cart */,
        'everyone goes somewhere ' + JSON.stringify(Object.entries(r.went).filter(([, [a, b]]) => b - a <= 120)),
      );
      ok(Object.keys(r.through).length === 12 && Object.values(r.through).every(n => n >= 2), `and through doors ${JSON.stringify(r.through)}`); // prettier-ignore
      ok(!r.open, 'no door is left open');
      ok(r.missed.length <= (page ? 6 : 0), `every row has its hour ${r.missed}`);
      ok(r.said.length > 10, `they talk among themselves (${r.said.length} different lines)`);
    }

    /* the lines themselves */
    const L = await E(() => {
      const out = [];
      for (const [id, q] of Object.entries(LINES)) {
        out.push([id, q.first, {}], ...q.say.map(([s, c]) => [id, s, c || {}]), ...q.aside.map(s => [id, s, {}]));
      }
      for (const [w, l, c] of DUETS) out.push(...l.map(s => [w, s, c || {}]));
      return out.map(([id, s, c]) => [id, s, Object.keys(c).filter(k => !TALK.TEST[k])]);
    });
    ok(L.every(([, s]) => s.length <= 90), `no line is longer than 90 letters ${L.filter(([, s]) => s.length > 90).map(q => q[1])}`); // prettier-ignore
    ok(
      L.every(q => !q[2].length),
      'every condition is one the game knows',
    );
    const own = L.filter(q => !q[0].includes(' ')).map(q => q[1]);
    ok(new Set(own).size === own.length, 'nobody says what somebody else says');
    ok(await E(() => Object.keys(TOWNSFOLK).every(id => LINES[id] && ROUTINE[id] && FOLK_ART[id])), 'everyone has a look, a day, and a voice'); // prettier-ignore
    const week = await E(() => {
      const S = game.DAY.state,
        n = S.n,
        folk = structuredClone(S.folk),
        q = PEOPLE.who('edda'),
        L = [];
      S.folk = {};
      for (let d = 0; d < 2; d++) {
        S.n = n + d;
        L.push(TALK.line(q), TALK.line(q), TALK.line(q));
      }
      Object.assign(S, { n, folk });
      return L;
    });
    ok(week[0].startsWith('You have your grandfather’s ears'), 'the first time she introduces herself');
    ok(
      week.every((s, i) => (i % 3 === 2) === !s),
      'two lines a day, then a nod',
    );
    const w = week.filter(Boolean);
    ok(new Set(w).size === w.length, 'and the next day no line comes twice');

    /* in front of the hero: he stops her, the words hang over her and go with her */
    await E(() => {
      world.hour = 11;
      PEOPLE.settle();
      const q = PEOPLE.who('edda');
      PEOPLE.put('edda', 400, 1, 'basket');
      Object.assign(game.player, { x: 372, vx: 0, dir: 1, st: 'walk' });
      for (const o of PEOPLE.lives)
        if (o !== q && Math.abs(o.x - 380) < 120) PEOPLE.put(o.id, 700 + 40 * PEOPLE.lives.indexOf(o));
      game.DAY.state.folk = {};
      greet(q);
    });
    await wait(500);
    ok(
      await E(() => speech.who.id === 'edda' && speech.x === PEOPLE.who('edda').x),
      'the words belong to the one who speaks',
    );
    await shot('words');

    /* the shop: open by day, shut in the evening */
    await E(() => {
      speech = null;
      for (const o of PEOPLE.lives) if (Math.abs(o.x - 234) < 80) PEOPLE.put(o.id, 700 + 40 * PEOPLE.lives.indexOf(o));
      Object.assign(game.player, { x: 234, vx: 0 });
    });
    ok(await E(() => /Go in/.test(nearbyAction()?.s)), 'her door opens by day');
    await E(() => {
      world.hour = 21.5;
      PEOPLE.settle();
      game.player.x = 234;
    });
    await wait(300);
    await E(() => perform(nearbyAction()));
    await t.idle();
    ok(!(await panel()) && (await E(() => /Seven to seven/.test(speech?.s))), 'and is shut in the evening');
    ok((await state()).folk.edda.met, 'whom he met is kept');
  },
  { save: REPAIRED },
);
