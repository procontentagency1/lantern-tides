/* GUIDE: what a tool is for, where a thing is found, what it is good for, and "Show me".
   Everything said here is read from the tables that the game plays by, so a card cannot name a wrong place (docs/BACKBONE.md, 4 and 8; docs/UI.md, "Tools and cards of things").
   Kept: nothing. What is pointed at is forgotten after a few seconds. */
'use strict';
const GUIDE = (() => {
  const AXE_AT = 1, // Gullrest, in PORTS
    SHOWN = 7; // seconds an arrow stays
  /* verb: how the sign by the hero begins when this is the tool it takes */
  const TOOLS = {
    can: {
      n: 'Watering can',
      verb: /^Water/,
      has: () => true,
      line: () => (DAY.state.can ? 'Waters three beds side by side.' : 'Waters one bed at a time.'),
      next: () => (DAY.state.can ? '' : 'Later, Tobi can make a wide one: three beds at once.'),
    },
    hook: {
      n: 'Drift hook',
      verb: /^Hook/,
      has: () => true,
      line: () => 'Pulls in what drifts by: wood, kelp, scrap and sea glass.',
      next: () => '',
    },
    rod: {
      n: 'Fishing rod',
      verb: /^Cast/,
      has: () => !!FISH.rod(),
      line: () =>
        FISH.rod() > 1 ? 'Pell’s rod. Shy fish bite far more often.' : 'Wren’s old rod. Walk to the water and cast.',
      next: () => (FISH.rod() > 1 ? '' : 'Pell, on the Breakwater, sells a better one.'),
    },
    axe: {
      n: 'Axe',
      verb: /^(Fell|Pull out the axe)/,
      has: () => !!DAY.state.axe,
      line: () => 'Fells trees on Gullrest. Good logs come out of them.',
      next: () => '',
    },
  };
  const tools = () => Object.keys(TOOLS).filter(k => TOOLS[k].has());
  const toolOf = sign => tools().find(k => TOOLS[k].verb.test(sign)) || '';

  /* ---------- where a thing is found: rows of [words, port] ; without a port it is not a place on the map ---------- */
  const DRIFT = ['wood', 'kelp', 'scrap', 'glass'];
  const portAt = x => PORTS.findIndex(p => x > p.quay[0] - 100 && x < p.quay[1] + 100);
  const called = i => PORTS[i].short || PORTS[i].name;
  const at = (port, words = called(port)) => [words, port];
  const FROM = {
    wood: () => [['Tobi sells it', 2]],
    scrap: () => [['Tobi sells it', 2]],
    flour: () => [at(2, 'Marisol sells it')],
    s_berry: () => [['Wren’s harvest book, when it is full']],
    s_mystery: () => [['The wind brings it, when you jump into it']],
    egg: () => [['Your Puffhen’s nest, on the raft']],
    custard: () => [['The churn beside the coop']],
    dew: () => [['Moonlit crops, after a full moon']],
    posy: () => [at(2, 'The flower bed in the park')],
    feather: () => [at(4, 'Kites on the Breakwater'), at(1, 'Birds on Gullrest')],
    goldleaf: () => [['Wind bells, up where you jump']],
    nut: () => [at(1, 'Beech trees on Gullrest')],
    log: () => [at(1, 'Trees you fell on Gullrest')],
  };
  function found(k) {
    const I = DAY.ITEMS[k],
      L = [];
    for (const n of TABLES.NODES) if (n.k === k) L.push(at(portAt(n.x)));
    if (DRIFT.includes(k)) L.push(['Adrift on the water: use the hook']);
    const F = FISH.KINDS[k];
    if (F) {
      L.push([F.tip]);
      F.where.split(' ').forEach(w => {
        const i = PORTS.findIndex(p => p.name.toLowerCase().includes(w));
        if (i >= 0) L.push(at(i));
      });
    }
    if (I.seed && I.buy) L.push(at(2, 'Marisol sells them'));
    if (k in TABLES.CROPS) L.push(['Grown from seed, in a bed you water']);
    if (TABLES.DISHES[k]) L.push(['Cooked in your kitchen']);
    if (OVEN.BAKES[k]) L.push(['Baked in your oven']);
    L.push(...(FROM[k]?.() || []));
    return L.filter((r, i) => L.findIndex(q => q[0] === r[0]) === i);
  }

  /* ---------- what it is good for: only what is still to be done, and only what he can know ---------- */
  const names = L => L.map(k => DAY.ITEMS[k].n).join(', ');
  const usedIn = (R, k) => Object.keys(R).filter(d => k in R[d]);
  function uses(k) {
    const I = DAY.ITEMS[k],
      S = DAY.state,
      L = [];
    if (I.eat) L.push(`Eating: ${I.eat} energy`);
    if (I.seed === '?') L.push('Planting: nobody can say what comes up');
    else if (I.seed) L.push(`Planting: ripe after ${TABLES.CROPS[I.seed]} watered nights`);
    const cook = usedIn(TABLES.DISHES, k),
      bake = usedIn(OVEN.BAKES, k);
    if (cook.length) L.push(`Cooking: ${names(cook)}`);
    if (bake.length) L.push(`Baking: ${names(bake)}`);
    const build = [
      S.kitchen < 3 && k in TABLES.REPAIR && 'the stove',
      S.raft && !S.raft.st && k in RAFT.NEED && 'Wren’s raft',
      RAFT.whole() && !S.hen?.st && k in HEN.NEED && 'a coop for a Puffhen',
      OVEN.offered() && k in OVEN.NEED && 'an oven',
    ].filter(Boolean);
    if (build.length) L.push(`Building: ${build.join(', ')}`);
    if (S.page)
      for (const p of Object.keys(BEACON.PAGES))
        if (!BEACON.whole(p) && BEACON.list(p).some(([i, n], j) => i === k && BEACON.got(p)[j] < n))
          L.push(`The beacon page “${BEACON.PAGES[p].n}”`);
    const fond = Object.entries(S.folk || {})
      .filter(([, f]) => f.likes?.[k] === 'love' || f.likes?.[k] === 'like')
      .map(([id]) => FRIENDS.name(id));
    if (fond.length) L.push(`A gift for ${fond.join(', ')}`);
    if (I.sell) L.push(`Selling: ${I.sell} coins`);
    return L;
  }

  /* the two halves of the card of a thing; a place with a port opens the sea map there */
  function card(k) {
    const F = found(k),
      U = uses(k);
    const places = F.map(([s, p]) =>
      p == null ? `<span>${s}</span>` : `<button data-a="map ${p}" class="chip">${s}</button>`,
    ).join('');
    return `${F.length ? `<p class="know"><b>Found at</b>${places}</p>` : ''}${
      U.length ? `<p class="know"><b>Good for</b>${U.map(s => `<span>${s}</span>`).join('')}</p>` : ''
    }`;
  }

  /* ---------- Show me: an arrow over the nearest thing that this tool is for ---------- */
  let point = null; // { x, y } in the world, and t seconds left
  const heroX = () => player.x + (player.on === 'land' ? 0 : ship.x);
  const TARGET = {
    can: () => DAY.thirsty() || 'Nothing is thirsty just now.',
    hook: () => DAY.nearDrift() || 'Nothing is adrift nearby. Sail a little.',
    rod: () => 'Any quay, or your own deck: walk to the edge and cast.',
    axe: () => (player.on === 'land' && ISLE.standing(heroX())) || AXE_AT,
  };
  /* returns what to do: nothing when an arrow stands, words to say, or a port for the sea map */
  function showMe(k) {
    const to = TARGET[k]();
    if (typeof to === 'object') point = { x: to.x, y: to.y, t: SHOWN };
    else return to;
  }
  function update(dt) {
    if (point && (point.t -= dt) < 0) point = null;
  }
  /* over the world, and at the edge of the screen when the thing is out of sight */
  function draw(c, L, U, R, B, z) {
    if (!point) return;
    const bob = calm ? 0 : Math.sin(point.t * 6) * 4,
      m = 26 * z,
      x = clamp(point.x, L + m, R - m),
      y = clamp(point.y - 34 * z - bob * z, U + m, B - m),
      side = point.x < L + m ? 1 : point.x > R - m ? -1 : 0;
    c.save();
    c.translate(x, y);
    c.rotate(side * (Math.PI / 2));
    c.scale(z, z);
    c.beginPath();
    for (const [i, j] of [[-8, -20], [8, -20], [8, -4], [17, -4], [0, 16], [-17, -4], [-8, -4]]) c.lineTo(i, j); // prettier-ignore
    c.closePath();
    c.lineJoin = 'round';
    c.lineWidth = 7;
    c.strokeStyle = '#5a3720';
    c.stroke();
    c.fillStyle = '#ffd76a';
    c.fill();
    c.restore();
  }

  return {
    TOOLS,
    tools,
    toolOf,
    found,
    uses,
    card,
    showMe,
    update,
    draw,
    get point() {
      return point;
    },
  };
})();
