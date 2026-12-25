/* The kitchen, level 2: a corner more, with an oven (docs/PLAN.md, 2a++). The stove cooks while he stirs; the oven bakes while he is elsewhere: put it in, go, come back after an hour.
   Kept: DAY.state.oven = { st: 0 none, 1 Tobi builds tonight, 2 behind a cloth, 3 his; k: what is in it, at: since when, in hours; day, n: loads that day } */
'use strict';
const OVEN = (() => {
  const NEED = { coins: 320, wood: 10, scrap: 6, glass: 2 },
    WIDER = 90, // how much longer the kitchen becomes, away from its door
    PLACE = 9, // where the oven stands in the new corner
    LOADS = 3, // a day
    DONE = 1, // hours until it is baked
    LATE = 3; // until then its colour is just right
  const BAKES = { loaf: { flour: 2 }, nutbun: { flour: 1, egg: 1, nut: 1 }, tart: { flour: 1, berry: 2 }, gratin: { mossback: 1, potato: 1 } }; // prettier-ignore
  const S = () => (DAY.state.oven ??= { st: 0 }),
    whole = () => S().st === 3,
    grown = () => S().st > 1,
    now = () => DAY.state.n * 24 + world.hour,
    since = () => (S().k ? now() - S().at : 0),
    loads = () => (S().day === DAY.state.n ? S().n : 0),
    kitchen = () => ship.rooms.find(r => r.t === 'kitchen'),
    /* '', 'in', 'right', 'late' */
    how = () => (!S().k ? '' : since() < DONE ? 'in' : since() <= LATE ? 'right' : 'late');
  const offered = () => S().st === 0 && DAY.state.kitchen === 3 && DAY.state.page && DAY.state.dishes.length >= 3 && !!kitchen(); // prettier-ignore
  const job = () => offered() && { k: 'oven', name: 'A corner with an oven', need: NEED, go: 'Build it', line: 'The kitchen grows by an arm and a half. Bread, buns, tarts. It bakes by itself while you are out on deck.' }; // prettier-ignore
  function hire() {
    S().st = 1;
    toast('“Bricks from the old mole. They know about weather.” Ready in the morning!', 4.5);
    SOUND.play('goal');
  }
  /* the things in the kitchen follow its size, whatever was loaded */
  function fit() {
    for (const r of ship.rooms.filter(r => r.t === 'kitchen')) {
      const has = DECOR.list(r).some(o => o.i === 'oven');
      if (has !== grown()) DECOR.grow(r, has ? -WIDER : WIDER, { i: 'oven', x: PLACE, y: 0 });
    }
  }
  function dawn() {
    if (S().st !== 1) return [];
    S().st = 2;
    fit();
    return [['loaf', 'The kitchen has a new corner. Something stands there under a cloth']];
  }
  function unveil() {
    S().st = 3;
    SOUND.play('tarp');
    const q = DECOR.frame(player.room || kitchen());
    for (let i = 0; i < 4; i++) addDust(q.x + 30 + i * 20, player.y, 6, 0.8);
    toast('An oven! Marisol has flour now. Three loads a day.', 5);
    DAY.give('flour', 4);
    updateHud();
    saveGame();
  }
  function bake() {
    DAY.panel(
      'bake',
      () => {
        const left = LOADS - loads();
        return `<h2>Bake</h2><p>${left > 0 ? `Ready after an hour, two at a time. Out before three hours are over, and there is a third. ${left} load${left > 1 ? 's' : ''} left today.` : 'The bricks have to cool. Three loads a day.'}</p>${DAY.shelf(
          'bake',
          Object.keys(BAKES).map(k => ({ k, dim: !DAY.all(BAKES[k]), dot: !DAY.state.dishes.includes(k) })),
          k => DAY.about(k, `${DAY.ITEMS[k].eat} energy · sells for ${DAY.ITEMS[k].sell}`, DAY.btn('bake ' + k, 'Into the oven', !DAY.all(BAKES[k]) || left < 1, true), DAY.parts(BAKES[k])),
        )}`;
      },
      (v, k) => {
        if (v !== 'bake' || !DAY.all(BAKES[k]) || loads() >= LOADS || S().k) return;
        for (const [i, n] of Object.entries(BAKES[k])) DAY.take(i, n);
        Object.assign(S(), { k, at: now(), n: loads() + 1, day: DAY.state.n });
        closeModal();
        SOUND.play('wood');
        toast('In it goes. Come back in an hour.', 3);
        rang = false;
        saveGame();
        return true;
      },
    ); // prettier-ignore
  }
  function out() {
    const k = S().k,
      n = how() === 'right' ? 3 : 2;
    if (DAY.crammed(k, n)) return;
    delete S().k;
    DAY.gain(k, n, player.x, player.y - 70, 1);
    SOUND.play('dish');
    const first = !DAY.state.dishes.includes(k);
    if (first) DAY.state.dishes.push(k);
    toast(first ? `${DAY.ITEMS[k].n}! That is a new dish for the logbook.` : n === 3 ? 'Just the right colour. Three!' : 'A little dark at the edges. Tobi likes it so.', 4); // prettier-ignore
    updateHud();
    saveGame();
  }
  /* what the oven does when it is touched */
  function doing() {
    if (S().st === 2) return { s: 'Pull off the cloth', act: 'haul', f: unveil };
    if (!whole()) return { s: 'Look at the oven', act: 'look', f: () => {} };
    if (!S().k) return { s: 'Bake something', act: 'reach', f: bake };
    if (how() === 'in') return { s: 'Look into the oven', act: 'look', f: () => toast(`${DAY.ITEMS[S().k].n}. Still pale. ${Math.max(5, Math.ceil(((DONE - since()) * 60) / 5) * 5)} minutes more.`, 3) }; // prettier-ignore
    return { s: `Take out the ${DAY.ITEMS[S().k].n.toLowerCase()}`, act: 'reach', f: out };
  }
  let rang = true;
  function update() {
    if (!whole() || rang || how() !== 'right') return;
    rang = true;
    SOUND.play('chime', { vol: 0.5, pitch: 1.5 });
    toast(`It smells of ${DAY.ITEMS[S().k].n.toLowerCase()}. Into the kitchen!`, 4);
  }
  /* the glow behind its little door, and the cloth before it is his */
  function draw(c, x, y) {
    if (S().st === 2) {
      const i = images.tarp,
        w = 100;
      return c.drawImage(i, x - 8, y - 14, w, 114);
    }
    if (!S().k) return;
    const f = calm ? 0.8 : 0.72 + 0.16 * Math.sin(time * 7) + 0.08 * Math.sin(time * 17);
    c.save();
    c.globalAlpha = f;
    const g = c.createRadialGradient(x + 42, y + 58, 2, x + 42, y + 58, 26);
    g.addColorStop(0, 'rgba(255,214,120,.95)');
    g.addColorStop(0.5, 'rgba(255,140,60,.55)');
    g.addColorStop(1, 'rgba(255,120,50,0)');
    c.fillStyle = g;
    c.fillRect(x + 14, y + 32, 56, 52);
    c.restore();
    DAY.pic(c, S().k, x + 42, y + 62, 20);
  }
  const goal = () => (S().st === 2 ? 'Something stands under a cloth in the kitchen' : how() === 'right' ? `Take the ${DAY.ITEMS[S().k].n.toLowerCase()} out of the oven` : offered() ? 'Tobi has an idea for your kitchen' : ''); // prettier-ignore
  const waiting = () => (S().st === 1 ? [['loaf', 'Tobi builds an oven']] : []);
  return { NEED, WIDER, BAKES, LOADS, S, offered, whole, grown, how, since, job, hire, dawn, fit, unveil, bake, out, doing, update, draw, goal, waiting }; // prettier-ignore
})();
