/* The boat sails by herself to every place and lies down at the quay; the lever takes over; by hand, the float and the anchor tell when to stop. */
'use strict';
const { test } = require('./helpers');
test('voyage', async t => {
  const { ok, eval: E, until } = t;
  await until(() => window.game && !document.getElementById('modal').hidden === false, 3000).catch(() => {});
  await E(() => {
    DAY.state.seen.letter = 1;
    closeModal();
    hasMoved = true;
    /* sail on without waiting for the clock: whole seconds of the world in one go */
    window.sail = s => {
      for (let i = 0; i < s * 60; i++) update(1 / 60);
    };
  });
  /* through the map, as a player does it */
  await E(() => {
    mapPick = 3;
    openMap();
  });
  ok(/Shell Islet/.test(await t.panel()), 'the map shows the place that was picked');
  await t.page.click('#modal button[data-a="go"]');
  ok(await E(() => $('modal').hidden && VOYAGE.to === PORTS[3]), 'Sail here closes the map and she is under way');
  ok(await until(() => !$('under').hidden && +$('under').textContent > 0, 3000), 'a sign counts the miles');
  const mid = await E(() => {
    sail(6);
    return { v: ship.v, lost: ship.thr };
  });
  ok(mid.v > 200 && mid.v < 300, `she sails at an easy speed, slower than by hand (${Math.round(mid.v)})`);
  await E(() => openMap());
  ok(/Under way/.test(await t.panel()) && /Stop the boat/.test(await t.panel()), 'the map says so and offers to stop');
  await E(() => closeModal());
  /* every place, from both sides, and the plank is out */
  const trips = await E(() => {
    const L = [];
    for (const i of [3, 4, 3, 2, 1, 0, 1, 2]) {
      VOYAGE.go(PORTS[i]);
      let s = 0,
        far = 0;
      const from = ship.x;
      while (VOYAGE.to && s < 120) {
        sail(0.5);
        s += 0.5;
        far = Math.max(far, (ship.x - portX(PORTS[i])) * Math.sign(portX(PORTS[i]) - from));
      }
      sail(1);
      const p = ASHORE.plank();
      L.push({ n: PORTS[i].name, s, far, ok: p?.port === PORTS[i] && !ship.v && !ship.thr });
    }
    return L;
  });
  for (const q of trips) ok(q.ok && q.far < 2, `${q.n}: at the quay after ${q.s} s, never past it`);
  /* he may do something else meanwhile */
  const busy = await E(() => {
    VOYAGE.go(PORTS[3]);
    sail(3);
    const r = ship.rooms.find(r => r.t === 'greenhouse') || ship.rooms.find(r => DECOR.isRoom(r.t));
    Object.assign(player, { room: r, x: roomX(r) + 100, y: roomY(r) });
    sail(3);
    return { v: ship.v, to: VOYAGE.to === PORTS[3] };
  });
  ok(busy.to && busy.v > 150, 'she sails on while he is in a room');
  /* arranging holds her, afterwards she goes on */
  const held = await E(() => {
    player.room = null;
    player.x = 700;
    landOn(DECK);
    setArrange(true);
    sail(5);
    const a = ship.v;
    setArrange(false);
    sail(3);
    return [a, ship.v, VOYAGE.to === PORTS[3]];
  });
  ok(Math.abs(held[0]) < 1 && held[1] > 100 && held[2], 'she waits while the rooms are arranged');
  /* the lever */
  await E(() => {
    Object.assign(player, { st: 'helm', x: helmX() - 20 });
    steer(-0.5);
  });
  ok(await E(() => !VOYAGE.to && ship.thr === -0.5), 'whoever moves the lever has the helm');
  /* asleep under way */
  const slept = await E(() => {
    steer(0);
    player.st = 'walk';
    VOYAGE.go(PORTS[4]);
    sail(2);
    world.hour = 25.99;
    for (let i = 0; i < 1200 && DAY.state.n < 2; i++) update(1 / 60);
    return [ship.x === portX(PORTS[4]), VOYAGE.to, $('mBody').textContent];
  });
  ok(slept[0] && !slept[1] && /found The Breakwater/.test(slept[2]), 'asleep under way, he wakes up at the quay');
  await E(() => closeModal());
  /* on land: first back aboard */
  const land = await E(() => {
    const p = ASHORE.plank();
    Object.assign(player, { on: 'land', room: null, st: 'walk', x: p.land + 200 });
    landOn(DECK);
    VOYAGE.go(PORTS[3]);
    const early = VOYAGE.to;
    for (let i = 0; i < 900 && !VOYAGE.to; i++) update(1 / 60);
    return [early, player.on, VOYAGE.to === PORTS[3]];
  });
  ok(!land[0] && land[1] === 'ship' && land[2], 'chosen on land: he goes aboard, then she sails');
  /* by hand: stop when the anchor shines, and she lies at the quay */
  for (const v of [120, 330]) {
    const r = await E(v => {
      Object.assign(player, { st: 'helm', x: helmX() - 20 });
      steer(0);
      ship.x = 4300;
      ship.v = v;
      steer(v / 330);
      let early = VOYAGE.wouldLand();
      for (let i = 0; i < 3000 && !VOYAGE.wouldLand(); i++) update(1 / 60);
      updateHud();
      const now = $('stop').classList.contains('lands');
      const [disc, mark] = [$('stop'), $('stop').firstElementChild].map(q => q.getBoundingClientRect());
      sail(0.3);
      $('stop').click();
      sail(9);
      return {
        early,
        now,
        off: Math.abs(disc.x + disc.width / 2 - mark.x - mark.width / 2),
        at: ASHORE.plank()?.port.name,
        x: ship.x,
      };
    }, v);
    ok(r.off < 1, `the shining anchor stays in the middle of its sign (${r.off.toFixed(1)} beside it)`);
    ok(!r.early && r.now && r.at === 'Shell Islet', `stopping when the anchor shines, at speed ${v}: ${r.at}`);
  }
  await t.shot('voyage');
});
