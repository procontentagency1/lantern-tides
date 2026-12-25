/* FLOW: the works on the raft, without a page and without pictures. It follows the rules of docs/PLAN.md, B2a to B2c (water, the lever and the falling
   harvest, ropes and the chain), docs/BUILDINGS.md "Kincir" (shared power), and docs/BUILD.md, 3c (everfig, the Great Wheel). Every result is worked out
   at once; the page only shows afterwards what already happened. It is a toy: prices, growth and pots are its own (lab/flow.test.js checks the rules).
   A place is a column (0 to 27, the boat is to the right) and a floor s (0 the raft boards, 1 the upper boards). Each floor has things standing on it,
   and one gutter lane above them. Below the raft hang ropes and the chain */
'use strict';
const FLOW = (() => {
  const COLS = 28,
    WHEEL_AT = [22, 23, 24, 25]; // the wheel's own columns below the raft
  /* layer: floor (stands on a floor), lane (in a gutter line), boards, under. `day` is when the game first offers it (docs/BACKBONE.md, 2) */
  const KINDS = {
    radish: { n: 'Radish', layer: 'floor', price: 80, bed: 1, nights: 1 },
    potato: { n: 'Potato', layer: 'floor', price: 80, bed: 1, nights: 2 },
    wheat: { n: 'Wheat', layer: 'floor', price: 80, bed: 1, nights: 1 },
    sunflower: { n: 'Sunflower', layer: 'floor', price: 80, bed: 1, nights: 2 },
    tree: { n: 'Everfig', layer: 'floor', price: 2000, w: 3, max: 2, low: 1 },
    boards: { n: 'Upstairs', layer: 'boards', price: 120, w: 4 },
    tank: { n: 'Barrel', layer: 'floor', price: 150, w: 2, level: 1 },
    gutter: { n: 'Gutter', layer: 'lane', price: 60, level: 1 },
    crate: { n: 'Crate', layer: 'floor', price: 30 },
    soup: { n: 'Soup pot', layer: 'floor', price: 200, low: 1, of: ['radish', 'kelp'] },
    chowder: { n: 'Chowder', layer: 'floor', price: 300, low: 1, of: ['potato', 'clam'] },
    kelp: { n: 'Kelp rope', layer: 'under', price: 60, nights: 1, gives: 2 },
    clam: { n: 'Clam rope', layer: 'under', price: 60, nights: 2, gives: 1 },
    chain: { n: 'Chain', layer: 'under', price: 150, level: 2 },
    mill: { n: 'Millstone', layer: 'lane', price: 400, level: 3, low: 1 },
    presser: { n: 'Presser', layer: 'lane', price: 0, part: 'presser', max: 1, low: 1 },
    post: { n: 'Post', layer: 'floor', price: 0, w: 2, part: 'shaft', max: 1, low: 1, day: 107 },
    coop: { n: 'Coop', layer: 'floor', price: 350, w: 6, max: 1, low: 1, day: 10, tobi: 'house' },
    churn: { n: 'Churn', layer: 'floor', price: 0, max: 1, low: 1, day: 10, holds: ['egg', 'milk'], room: 3 },
    jar: { n: 'Jam jar', layer: 'floor', price: 200, low: 1, day: 13, holds: ['radish', 'potato', 'fig'], room: 3 },
    soap: { n: 'Soap pot', layer: 'floor', price: 250, low: 1, day: 43, holds: ['slime'], room: 3 },
    loom: { n: 'Loom', layer: 'floor', price: 300, low: 1, day: 48, holds: ['wool'], room: 3 },
    stall: { n: 'Stall', layer: 'floor', price: 350, w: 2, max: 1, low: 1, day: 24, tobi: 'stall' },
    hut: { n: 'Hut', layer: 'floor', price: 500, w: 6, max: 1, low: 1, day: 31, tobi: 'hut' },
  };
  const DAYS = { wheat: 43, sunflower: 43, soup: 20, chowder: 20, kelp: 11, clam: 11, tree: 106, boards: 8, mill: 43, chain: 11, presser: 108 };
  for (const [k, d] of Object.entries(DAYS)) KINDS[k].day = d;
  /* the wreck of Wren's raft: what lies on it, one to a column; six come loose every day, the others need three pulls (js/raft.js) */
  const WRECK = 'weed plank weed shell plank weed net weed plank weed shell plank weed net plank weed shell weed plank weed net plank shell chest'.split(' ');
  const LUMP = { weed: 5, plank: 6, shell: 20, net: 12, chest: 60 };
  /* what a building asks for besides coins (docs/BUILDINGS.md, 6; docs/CAVE.md), where the game has it, and what of it lies on the wreck */
  const MATS = {
    w: { n: 'Driftwood', from: 'drifts by while you sail' },
    k: { n: 'Kelp', from: 'the sea, and ropes under the raft' },
    l: { n: 'Good logs', from: 'the trees of Gullrest' },
    c: { n: 'Copper', from: 'four scrap metal at Tobi, or the Deep Cave' },
    g: { n: 'Sea glass', from: 'Shell Islet' },
    t: { n: 'Stone', from: 'the Deep Cave' },
    i: { n: 'Iron', from: 'the Deep Cave, floor 11 and below' },
    v: { n: 'Silver', from: 'The Deep' },
    m: { n: 'Gems', from: 'the Deep Cave' },
  };
  const FOUND = { plank: ['w', 2], weed: ['k', 1], shell: ['g', 1], chest: ['g', 2] };
  const needs = l => (l.need || '').split(' ').filter(Boolean).map(x => [x[0], +x.slice(1)]); // 'w8 k4' is eight driftwood and four kelp
  /* the animal house: who lives there at each level, and what they leave after a day in which they were petted */
  const HOUSE = [
    null,
    { price: 350, day: 10, need: 'w6', who: 'Puffhen', gives: 'egg' },
    { price: 1000, day: 28, need: 'w16 l3', who: 'Goat', gives: 'milk' },
    { price: 1200, day: 43, need: 'w10 k14 t14', who: 'Sea snail', gives: 'slime' },
    { price: 1700, day: 48, need: 'l8 i3', who: 'Rabbit', gives: 'wool' },
    { price: 3400, day: 85, need: 'l10 v2 g6', who: 'Nursery', gives: null },
  ];
  const MADE = { egg: ['custard', 70], milk: ['butter', 90], slime: ['soap', 110], wool: ['cloth', 140] };
  const VALUE = { radish: 30, potato: 70, wheat: 14, sunflower: 24, kelp: 5, clam: 20, fig: 8, flour: 40, oil: 60, soup: 90, chowder: 150, egg: 28, milk: 40, slime: 45, wool: 60 };
  const JAM = 26; // a jar adds this to what goes in (docs/SYSTEMS.md, 7)
  const FRUIT = 24, // a tree, a day
    ROPES = 6;
  /* the wheel: what each level costs and opens */
  const WHEEL = [
    null,
    { price: 300, day: 8, need: 'w8 k4', gives: 'Water: one barrel and three gutters. What the gutter covers needs no watering.' },
    { price: 600, day: 11, need: 'w8 c2 k8', gives: 'Barrels and gutters without limit. The lever: ripe crops upstairs drop into the gutter below. The rising chain.' },
    { price: 1300, day: 43, need: 'l4 c3 t24', gives: 'The millstone: flour and oil. Machines now share the wheel; too many and they slow down.' },
    { price: 2600, day: 64, need: 'l6 i4 k14', gives: 'Wind sail: much more power, even at anchor.' },
    { price: 4200, day: 85, need: 'l8 i4 v4', gives: 'The great clock: choose what runs, and light the lamps at night.' },
  ];
  /* the stall (docs/BUILDINGS.md, "Kedai"): how much lies on it, and what each level opens */
  const STALL = [
    null,
    { price: 350, day: 24, need: 'w8 k4', room: 3, gives: 'A folding table: three goods, sold a little dearer, one buyer at a time.' },
    { price: 900, day: 34, need: 'w12 k6', room: 6, gives: 'A roof and room for six goods. Every morning somebody orders one thing, and pays half as much again for it.' },
    { price: 1800, day: 45, need: 'l5 g4 c1', room: 6, gives: 'A board shows what this harbour likes today. All of that sells for a third more.' },
    { price: 3000, day: 63, need: 'l6 i2 k10', room: 6, gives: 'A keeper minds the stall: what is left is sold overnight.' },
    { price: 4600, day: 81, need: 'l10 m4 v1', room: 9, gives: 'The night market: lamps, room for nine goods, and good prices after dark.' },
  ];
  const HUT = [null, { price: 500, day: 31, need: 'w12', gives: 'A room of your own on the raft, with a name you choose. A gutter may end in it.' }];
  /* what comes with a level of the wheel, to be set for nothing */
  const GIFTS = [null, { tank: 1, gutter: 3 }, { chain: 1 }, { mill: 1 }];
  /* the Great Wheel (docs/BUILD.md, 3c): the post boat takes crates of four in the morning, pays everything in full, and more the more of the raft meets inside */
  const PARTS = [
    { k: 'shaft', n: 'Great shaft', day: 107, price: 6000, crates: 4, origin: 'garden', gives: 'The post crates (4 a day, for the garden) and a hook for the lever: ripe things fall by themselves all day.' },
    { k: 'presser', n: 'Presser', day: 108, price: 10000, crates: 6, origin: 'animals', gives: '6 crates a day, and eggs, milk, and wool count too. A press for fruit, to set in a gutter.' },
    { k: 'bottler', n: 'Bottler', day: 109, price: 14000, crates: 8, origin: 'sea', gives: '8 crates a day, and what comes from below the raft counts too.' },
    { k: 'tower', n: 'Box tower', day: 110, price: 20000, crates: 10, origin: 'kitchen', gives: '10 crates a day, and jam and soup count too.' },
  ];
  const BONUS = [0, 90, 135, 180, 230];
  const ORIGIN = {};
  for (const [o, list] of Object.entries({ garden: 'radish potato wheat sunflower fig juice flour oil', animals: 'egg milk wool slime custard butter cloth soap', sea: 'kelp clam', kitchen: 'soup chowder jam' }))
    for (const k of list.split(' ')) ORIGIN[k] = o;

  function make() {
    const W = {
      coins: 500,
      free: false,
      open: false, // everything may be had, whatever the day
      raft: 'wreck', // 'wreck', 'tobi' (he works tonight), 'whole'
      cleared: [],
      tugs: {},
      house: 0, // the level of the animal house
      animals: {}, // who has been petted today, by level
      hearts: 0,
      egg: null, // the column where she hid it
      finds: [], // what the animals left and nobody has taken up: { k, c }
      shop: 0, // the level of the stall
      want: null, // what somebody asks the stall for today
      mats: {}, // materials, by the letters of MATS
      gift: {}, // pieces that came with the wheel and are not set yet
      order: null, // Tobi's one job: { k, to, c, paid, need, done }. Done: he worked last night, and the tarp still hangs over it
      hutName: 'The hut',
      level: 0,
      parts: {},
      hook: false,
      sail: false,
      off: {},
      day: 1,
      things: [],
      piles: {}, // goods lying on the boards, by column: { n, v, kinds }
      seq: 1,
      figs: 0, // fruit still to fall today, per tree
      stats: {},
      events: [], // for the page: what happened, to be shown
    };
    const say = e => W.events.length < 300 && W.events.push(e);
    const width = k => KINDS[k].w || 1;
    const opened = d => W.open || !d || W.day >= d;
    const covers = (t, c) => c >= t.c && c < t.c + width(t.k);
    const at = (layer, c, s = 0) => W.things.find(t => KINDS[t.k].layer === layer && (layer === 'under' || layer === 'boards' || t.s === s) && covers(t, c));
    const boards = c => !!at('boards', c);
    const count = k => W.things.filter(t => t.k === k).length;

    /* may a thing of this kind stand here? Returns '' or why not. `self` is the thing being moved */
    function why(k, c, s, self) {
      const K = KINDS[k],
        w = width(k);
      if (W.raft !== 'whole') return 'First the wreck: clear it, and let Tobi make it whole.';
      const site = W.order?.c >= 0 && K.layer === 'floor' && !s && W.order;
      if (c < 0 || c + w > COLS) return 'That is off the edge of the raft.';
      if (K.layer === 'boards') s = 1;
      if (K.layer === 'under') s = 0;
      if (s === 1 && K.low) return 'This one only fits on the lower floor.';
      for (let q = c; q < c + w; q++) {
        const o = at(K.layer, q, s);
        if (o && o !== self) return 'Something stands there.';
        if (site && q >= site.c && q < site.c + width(site.kind)) return 'Tobi builds there.';
        if (K.layer === 'under' && WHEEL_AT.includes(q)) return 'That is where the wheel turns.';
        if (s === 1 && K.layer !== 'boards' && !boards(q)) return 'It needs boards to stand on. Place “Upstairs” first.';
        /* a barrel is tall: it fills the gutter lane of its own floor */
        if (K.layer === 'lane' && at('floor', q, s)?.k === 'tank' && at('floor', q, s) !== self) return 'The barrel stands there. Start beside it.';
        if (k === 'tank' && at('lane', q, s)) return 'Something stands there.';
      }
      if (self) return '';
      if (!opened(K.day)) return `The game offers this on day ${K.day}. (Menu can jump there.)`;
      if (k === 'churn' && !W.house) return 'The churn comes with the coop.';
      if (K.level && W.level < K.level) return K.level === 1 ? 'Build the water wheel first: tap Upgrade.' : `This needs the water wheel at level ${K.level}.`;
      if (K.part && !W.parts[K.part]) return 'Buy this part of the Great Wheel first: tap Upgrade.';
      if (K.max && count(k) >= K.max) return `Only ${K.max} of these.`;
      if (W.level === 1 && k === 'gutter' && count('gutter') >= 3) return 'Level 1 has three gutters. Upgrade the wheel for more.';
      if (W.level === 1 && k === 'tank' && count('tank') >= 1) return 'Level 1 fills one barrel. Upgrade the wheel for more.';
      if (K.layer === 'under' && K.nights && count('kelp') + count('clam') >= ROPES) return `Six ropes is all the raft can hold.`;
      return '';
    }
    const pay = n => {
      if (W.free) return true;
      if (W.coins < n) return false;
      W.coins -= n;
      return true;
    };
    /* place a new thing; returns { t } or { no: why } */
    function place(k, c, s = 0) {
      const K = KINDS[k];
      if (K.layer === 'boards') s = 1;
      if (K.layer === 'under') s = 0;
      const no = why(k, c, s);
      if (no) return { no };
      const gift = W.gift[k] > 0,
        paid = W.free || gift ? 0 : K.price;
      if (gift) W.gift[k]--;
      else if (!pay(K.price)) return { no: `Not enough coins (${K.price}). Tap your coins to set them.` };
      const t = { id: W.seq++, k, c, s, paid };
      if (gift) t.gift = true;
      if (K.bed) Object.assign(t, { age: 0, wet: false });
      if (K.nights && K.layer === 'under') t.age = 0;
      if (['crate', 'soup', 'chowder', 'hut', 'churn', 'jar', 'soap', 'loom', 'stall', 'post'].includes(k)) Object.assign(t, { n: 0, v: 0, has: {}, inside: [] });
      W.things.push(t);
      if (k === 'coop') W.house = Math.max(W.house, 1);
      if (k === 'stall') W.shop = Math.max(W.shop, 1);
      water();
      return { t };
    }
    /* what stands on a board keeps it */
    const loaded = b => W.things.some(t => t !== b && t.s === 1 && KINDS[t.k].layer !== 'under' && KINDS[t.k].layer !== 'boards' && t.c < b.c + 4 && t.c + width(t.k) > b.c);
    const thing = t => W.things.find(q => q.id === t.id); // by number: after a load the same thing is another object
    function remove(old) {
      const t = thing(old);
      if (!t) return { no: 'It is not there any more.' };
      if (t.k === 'boards' && loaded(t)) return { no: 'Clear what stands on it first.' };
      if (KINDS[t.k].tobi) return { no: 'Tobi built this to stay. Drag it to another place instead.' };
      if (t.n || t.inside?.length) empty(t);
      if (t.gift) W.gift[t.k] = (W.gift[t.k] || 0) + 1;
      W.things.splice(W.things.indexOf(t), 1);
      if (!W.free) W.coins += t.paid;
      water();
      return { t };
    }
    /* put a removed thing back, for Undo */
    function restore(t) {
      if (thing(t) || why(t.k, t.c, t.s, t)) return false;
      if (!pay(t.paid)) return false;
      if (t.gift) W.gift[t.k]--;
      W.things.push(t);
      water();
      return true;
    }
    /* move, or change places with another bed */
    function move(old, c, s) {
      const t = thing(old);
      if (!t) return { no: 'It is not there any more.' };
      const K = KINDS[t.k];
      if (K.layer === 'boards') s = 1;
      if (K.layer === 'under') s = 0;
      if (t.c === c && t.s === s) return { same: true };
      if (t.k === 'boards' && loaded(t)) return { no: 'Clear what stands on it first.' };
      const other = K.bed && at('floor', c, s);
      if (other && other !== t && KINDS[other.k].bed) {
        [other.c, other.s, t.c, t.s] = [t.c, t.s, other.c, other.s];
        water();
        return { swap: other };
      }
      const no = why(t.k, c, s, t);
      if (no) return { no };
      t.c = c;
      t.s = s;
      water();
      return {};
    }

    /* ---------- water (B2a): a barrel fills its own lane both ways, and the lane right below; water runs away from the barrel, never up ---------- */
    function solve() {
      const fed = new Map(), // "s,c" -> { dir, dist, by: 'water' | 'chain' }
        drip = new Set(); // lower beds wetted by water falling off the end of the upper lane
      const piece = (s, c) => c >= 0 && c < COLS && at('lane', c, s);
      function run(s, c, d, dist) {
        let any = false;
        while (piece(s, c)) {
          const k = s + ',' + c,
            o = fed.get(k);
          if (!o || o.dist > dist) fed.set(k, { dir: d, dist, by: 'water' });
          any = true;
          c += d;
          dist++;
        }
        if (any && s === 1 && c >= 0 && c < COLS && !boards(c)) {
          if (piece(0, c)) run(0, c, d, dist);
          else drip.add('0,' + c);
        }
      }
      const tanks = W.level && !W.off.pump ? W.things.filter(t => t.k === 'tank').sort((a, b) => a.c - b.c) : [];
      for (const t of tanks) {
        run(t.s, t.c - 1, -1, 1);
        run(t.s, t.c + 2, 1, 1);
        if (t.s === 1) {
          if (piece(0, t.c)) run(0, t.c, -1, 1);
          if (piece(0, t.c + 1)) run(0, t.c + 1, 1, 1);
        }
      }
      /* a gutter that only the chain feeds runs away from the chain (B2c, 4); where water comes, the water decides */
      for (const t of W.things.filter(q => q.k === 'chain')) {
        const out = chainOut(t.c);
        if (!out) continue;
        for (let c = out.c, n = 0; piece(0, c); c += out.d, n++) if (!fed.has('0,' + c)) fed.set('0,' + c, { dir: out.d, dist: 99 + n, by: 'chain' });
      }
      return { fed, drip };
    }
    function chainOut(c) {
      if (at('lane', c + 1, 0)) return { c: c + 1, d: 1 };
      if (at('lane', c - 1, 0)) return { c: c - 1, d: -1 };
      if (at('lane', c, 0)) return { c, d: 1 };
      return null;
    }
    const wetted = (t, F) => KINDS[t.k].bed && (F.fed.get(t.s + ',' + t.c)?.by === 'water' || (t.s === 0 && F.drip.has('0,' + t.c)));
    /* what the gutters cover is watered at once */
    function water() {
      const F = solve();
      for (const t of W.things) if (wetted(t, F)) t.wet = true;
      return F;
    }

    /* ---------- where a thing goes ---------- */
    const passes = (k, v, m) => {
      if (m.k === 'mill' && !W.off.mill) {
        if (k === 'wheat') return ['flour', VALUE.flour];
        if (k === 'sunflower') return ['oil', VALUE.oil];
      }
      if (m.k === 'presser' && (k === 'radish' || k === 'potato' || k === 'fig')) return ['juice', v];
      return [k, v];
    };
    /* ---------- the post crates ---------- */
    const crates = () => PARTS.filter(p => W.parts[p.k]).length;
    const limit = () => (crates() ? PARTS[crates() - 1].crates * 4 : 0);
    const open4 = () => PARTS.slice(0, crates()).map(p => p.origin);
    const postRoom = () => W.things.find(t => t.k === 'post' && t.inside.length < limit());
    /* which origins light up on the side of the crate that is being filled */
    const lit = t => {
      const start = Math.max(0, Math.floor((t.inside.length - 1) / 4) * 4);
      return [...new Set(t.inside.slice(start).map(g => ORIGIN[g.k]))].filter(o => open4().includes(o));
    };
    /* in the morning the boat takes every full crate; what is not full waits */
    function ship() {
      const t = W.things.find(t => t.k === 'post');
      if (!t) return;
      let n = 0,
        sum = 0;
      const met = new Set();
      while (t.inside.length >= 4 && n < limit() / 4) {
        const load = t.inside.splice(0, 4),
          from = new Set(load.map(g => ORIGIN[g.k]).filter(o => open4().includes(o)));
        from.forEach(o => met.add(o));
        sum += load.reduce((a, g) => a + g.v, 0) + BONUS[from.size];
        n++;
      }
      if (!n) return;
      earn('crate', sum);
      W.stats.shipped = (W.stats.shipped || 0) + n;
      say({ e: 'post', n, sum, met: [...met], c: t.c });
    }
    const wants = (t, k) =>
      !!t &&
      (t.k === 'crate' || t.k === 'hut' || (t.k === 'post' && t.inside.length < limit()) || (KINDS[t.k].of?.includes(k) && (t.has[k] || 0) < 3) || (KINDS[t.k].holds?.includes(k) && t.inside.length < KINDS[t.k].room) || (t.k === 'stall' && t.inside.length < STALL[W.shop].room));
    /* roll along the lower lane from column c. `dry` only traces (for the ghost lines) */
    function roll(k, v, c, F, dry) {
      const path = [{ c, row: 'g0' }];
      let d = F.fed.get('0,' + c).dir,
        q = c;
      for (;;) {
        const m = at('lane', q, 0);
        [k, v] = passes(k, v, m);
        path.push({ c: q, row: 'g0', k, via: m.k });
        const n = q + d;
        if (n < 0 || n >= COLS) return { k, v, to: q, path };
        if (!at('lane', n, 0) || F.fed.get('0,' + n)?.dir !== d) {
          q = n;
          break;
        }
        q = n;
      }
      /* the next column takes it; a pot that does not want it lets it go one further */
      let take = at('floor', q, 0);
      if (!wants(take, k) && KINDS[take?.k]?.of) {
        const next = at('floor', q + d, 0);
        if (next && (wants(next, k) || KINDS[next.k].of)) ((q += d), (take = next));
      }
      path.push({ c: q, row: 'f0' });
      return { k, v, to: q, take: wants(take, k) ? take : null, path };
    }
    function pile(c, k, v) {
      const p = (W.piles[c] ??= { n: 0, v: 0, k });
      p.n++;
      p.v += v;
      p.k = k;
    }
    /* put a thing where its way ends */
    function deliver(r, flight) {
      if (r.take && !wants(r.take, r.k)) r.take = null; // filled up by the one before
      const t = r.take;
      flight.to = r.to;
      if (!t) return (pile(r.to, r.k, r.v), say(flight));
      flight.into = t.id;
      say(flight);
      if (KINDS[t.k].holds || t.k === 'stall' || t.k === 'post') return t.inside.push({ k: r.k, v: r.v });
      if (t.k === 'crate' || t.k === 'hut') {
        t.n++;
        t.v += r.v;
        t.last = r.k;
        return;
      }
      t.has[r.k] = (t.has[r.k] || 0) + 1;
      cook(t);
    }
    function cook(p) {
      const of = KINDS[p.k].of;
      while (of.every(q => p.has[q])) {
        of.forEach(q => p.has[q]--);
        W.stats[p.k] = (W.stats[p.k] || 0) + 1;
        const beside = [p.c + 1, p.c - 1].map(c => at('floor', c, 0)).find(t => t && (t.k === 'crate' || wants(t, p.k)));
        const flight = { e: 'fly', k: p.k, path: [{ c: p.c, row: 'f0' }, { c: beside ? beside.c : p.c, row: 'f0' }], cooked: true };
        if (beside?.k === 'post') (beside.inside.push({ k: p.k, v: VALUE[p.k] }), (flight.into = beside.id));
        else {
          const into = beside || p;
          into.n++;
          into.v += VALUE[p.k];
          into.last = p.k;
          flight.into = into.id;
        }
        say(flight);
      }
    }
    function earn(k, v) {
      if (!W.free) W.coins += v;
      W.stats.earned = (W.stats.earned || 0) + v;
    }

    /* ---------- the chain and the falling harvest (B2b, B2c) ---------- */
    const ripe = t => (KINDS[t.k].nights || 0) > 0 && t.age >= KINDS[t.k].nights;
    /* the ropes a chain lifts: those that touch it, and those that touch them */
    function below(ch) {
      const list = [];
      for (const d of [-1, 1]) for (let c = ch.c + d, r; (r = at('under', c)) && KINDS[r.k].nights; c += d) list.push(r);
      return list;
    }
    function liftRopes(F, max = Infinity) {
      let n = 0;
      if (W.level < 2 || W.off.chain) return 0;
      let loads = 0;
      for (const ch of W.things.filter(t => t.k === 'chain').sort((a, b) => a.c - b.c)) {
        const out = chainOut(ch.c);
        for (const d of [-1, 1])
          for (let c = ch.c + d, r; (r = at('under', c)) && KINDS[r.k].nights; c += d) {
            if (!ripe(r) || loads >= max) continue;
            loads++;
            r.age = 0;
            for (let i = 0; i < KINDS[r.k].gives; i++) {
              n++;
              const start = [{ c: r.c, row: 'u' }, { c: ch.c, row: 'u' }, ...(out ? [{ c: ch.c, row: 'g0' }] : [])];
              if (!out) {
                pile(ch.c, r.k, VALUE[r.k]);
                say({ e: 'fly', k: r.k, path: [...start, { c: ch.c, row: 'f0' }], to: ch.c });
              } else {
                const res = roll(r.k, VALUE[r.k], out.c, F);
                deliver(res, { e: 'fly', k: r.k, path: [...start, ...res.path] });
              }
            }
          }
      }
      return n;
    }
    /* can the upper crop in this bed fall? only into a water-fed gutter right below (B2b, 1 and 2) */
    const drops = (t, F) => KINDS[t.k].bed && t.s === 1 && F.fed.get('0,' + t.c)?.by === 'water';
    function fallHarvest(F, max = Infinity) {
      let n = 0;
      if (W.level < 2) return 0;
      const beds = W.things.filter(t => ripe(t) && drops(t, F)).sort((a, b) => F.fed.get('0,' + a.c).dist - F.fed.get('0,' + b.c).dist);
      for (const t of beds.slice(0, max)) {
        t.age = 0; // in this toy a crop grows back by itself
        n++;
        W.stats.fell = (W.stats.fell || 0) + 1;
        const res = roll(t.k, VALUE[t.k], t.c, F);
        deliver(res, { e: 'fly', k: t.k, path: [{ c: t.c, row: 'f1' }, ...res.path] });
      }
      return n;
    }
    /* one pull: first what comes from below, then what comes from above */
    function lever() {
      if (W.level < 2) return 0;
      const F = solve();
      return liftRopes(F) + fallHarvest(F);
    }
    /* with the hook on, the next one only: from below first, else from above */
    function drip() {
      if (W.level < 2) return 0;
      const F = solve();
      return liftRopes(F, 1) || fallHarvest(F, 1);
    }
    /* how many pulls of the hook are still to come */
    const waiting = () => {
      if (W.level < 2) return 0;
      const F = solve(),
        chains = W.off.chain ? [] : W.things.filter(t => t.k === 'chain');
      const ropes = new Set(chains.flatMap(below).filter(ripe));
      return W.things.filter(t => ripe(t) && drops(t, F)).length + ropes.size;
    };
    const hooked = () => W.parts.shaft && W.hook;

    /* ---------- the wreck ---------- */
    const lumps = () => (W.raft === 'wreck' ? WRECK.map((k, i) => ({ k, c: 25 - i, i })).filter(q => !W.cleared.includes(q.i)) : []);
    const loose = i => i < 6 * W.day;
    function clear(c) {
      const q = lumps().find(q => q.c === c);
      if (!q) return null;
      W.tugs[q.i] = (W.tugs[q.i] || 0) + 1;
      if (!loose(q.i) && W.tugs[q.i] < 3) return { stuck: true };
      W.cleared.push(q.i);
      found(q.k);
      earn(q.k, LUMP[q.k]);
      return { got: LUMP[q.k], k: q.k, bare: !lumps().length };
    }
    const found = k => FOUND[k] && (W.mats[FOUND[k][0]] = (W.mats[FOUND[k][0]] || 0) + FOUND[k][1]);
    /* Tobi's work: tonight he builds, tomorrow there are eight beds beside the boat, where the game has them */
    function makeWhole() {
      if (W.raft === 'wreck') lumps().forEach(q => found(q.k)); // somebody jumped ahead
      W.raft = 'whole';
      W.cleared = WRECK.map((k, i) => i);
      for (let c = 20; c < 28; c++) if (!at('floor', c, 0)) W.things.push({ id: W.seq++, k: 'radish', c, s: 0, paid: 0, age: 0, wet: false });
      say({ e: 'whole' });
    }

    /* ---------- the animals (docs/BUILD.md, 4; docs/BUILDINGS.md) ---------- */
    const coop = () => W.things.find(t => t.k === 'coop');
    function pet(level) {
      if (W.animals[level]) return { again: true };
      W.animals[level] = true;
      if (level === 1) W.hearts++;
      return {};
    }
    function upgradeHouse() {
      const next = HOUSE[W.house + 1];
      if (!next) return { no: 'The animal house is complete.' };
      if (!opened(next.day)) return { no: `The game offers this on day ${next.day}. (Menu can jump there.)` };
      if (!pay(next.price)) return { no: `Not enough coins (${next.price}). Tap your coins to set them.` };
      W.house++;
      return { who: next.who };
    }
    /* a find goes into the machine that wants it, or is sold as it is */
    function into(k) {
      const m = W.things.find(t => KINDS[t.k].holds?.includes(k) && t.inside.length < KINDS[t.k].room);
      if (!m) {
        const post = postRoom();
        if (!post) return (earn(k, VALUE[k]), { sold: VALUE[k] });
        post.inside.push({ k, v: VALUE[k] });
        return { into: post };
      }
      m.inside.push({ k, v: VALUE[k] });
      return { into: m };
    }
    function collect(i) {
      const f = W.finds[i];
      if (!f) return null;
      W.finds.splice(i, 1);
      return { k: f.k, ...into(f.k) };
    }
    function findEgg() {
      if (W.egg == null) return null;
      W.egg = null;
      W.stats.eggs = (W.stats.eggs || 0) + 1;
      return { k: 'egg', ...into('egg') };
    }
    /* an egg nobody found rolls into the nest; a gutter against the coop takes it on (B4a) */
    function nest(F) {
      if (W.egg == null) return;
      W.egg = null;
      const h = coop();
      if (!h) return;
      const c = [h.c + 6, h.c - 1].find(c => c >= 0 && c < COLS && at('lane', c, 0));
      const away = c === undefined ? 0 : c < h.c ? -1 : 1;
      const fed = c !== undefined && F.fed.get('0,' + c);
      if (c === undefined || (fed && fed.by === 'water' && fed.dir !== away)) return W.finds.push({ k: 'egg', c: h.c + 1 });
      if (!fed) F.fed.set('0,' + c, { dir: away, dist: 0, by: 'nest' });
      for (let q = c + away; !fed && at('lane', q, 0) && !F.fed.has('0,' + q); q += away) F.fed.set('0,' + q, { dir: away, dist: 0, by: 'nest' });
      const res = roll('egg', VALUE.egg, c, F);
      deliver(res, { e: 'fly', k: 'egg', path: [{ c: h.c + (away > 0 ? 5 : 0), row: 'f1' }, ...res.path] });
    }
    function morning() {
      nest(solve());
      const h = coop();
      if (!h) return;
      for (let l = 1; l <= Math.min(4, W.house); l++) {
        if (!W.animals[l]) continue; // not petted: she only has nothing for you tomorrow
        if (l === 1) {
          const spots = [h.c - 2, h.c - 1, h.c + 6, h.c + 7, h.c + 9, h.c - 4].filter(c => c >= 0 && c < COLS);
          W.egg = spots[W.day % spots.length];
        } else if (W.finds.length < 12) W.finds.push({ k: HOUSE[l].gives, c: h.c + l });
      }
      W.animals = {};
    }

    /* ---------- the stall: somebody comes by and buys one thing, at 15 % more; what is wanted today goes first, and dearer ---------- */
    const stall = () => W.things.find(t => t.k === 'stall');
    function customer() {
      const t = stall();
      if (!t?.inside.length) return 0;
      const i = Math.max(0, t.inside.findIndex(g => g.k === W.want)),
        [g] = t.inside.splice(i, 1),
        liked = g.k === W.want && W.shop > 1,
        v = Math.round(g.v * (!liked ? 1.15 : W.shop > 2 ? 1.33 : 1.5));
      if (liked && W.shop === 2) W.want = null; // the order is filled
      earn(g.k, v);
      say({ e: 'customer', c: t.c, v, k: g.k, liked });
      return v;
    }
    /* what this raft can bring to its stall: one of them is asked for every day */
    function wanted() {
      const t = stall();
      if (!t || W.shop < 2) return null;
      const has = k => count(k) > 0,
        list = ['radish', 'potato'].filter(has);
      if (has('mill')) list.push(...[['wheat', 'flour'], ['sunflower', 'oil']].filter(q => has(q[0])).map(q => q[1])); // prettier-ignore
      if (has('jar')) list.push('jam');
      list.push(...['soup', 'chowder'].filter(has));
      if (has('churn')) list.push(...['custard', 'butter'].slice(0, W.house));
      if (has('soap') && W.house > 2) list.push('soap');
      if (has('loom') && W.house > 3) list.push('cloth');
      return list.length ? list[(W.day * 5) % list.length] : null;
    }
    /* the keeper sells what is left overnight, a little cheaper than you would; the night market a little dearer */
    function keeper() {
      const t = stall();
      if (!t?.inside.length || W.shop < 4) return;
      const n = t.inside.length,
        sum = t.inside.reduce((a, g) => a + Math.round(g.v * (W.shop > 4 ? 1.25 : 1.1)), 0);
      t.inside = [];
      earn('stall', sum);
      say({ e: 'keeper', c: t.c, n, v: sum });
    }

    /* ---------- Tobi: what hangs on the house is ordered today, built tonight, and uncovered tomorrow (docs/PLAN.md, B4b) ---------- */
    /* the next step of a building: 'wheel', 'house', 'stall', or 'hut' */
    function next(k) {
      const at = { wheel: W.level, house: W.house, stall: W.shop, hut: count('hut') }[k],
        part = k === 'wheel' && at === 5 && PARTS.find(p => !W.parts[p.k]),
        l = part || { wheel: WHEEL, house: HOUSE, stall: STALL, hut: HUT }[k][at + 1];
      return l ? { ...l, to: part ? 5 + crates() + 1 : at + 1, part: part ? part.k : null, need: needs(l) } : null;
    }
    const KIND = { house: 'coop', stall: 'stall', hut: 'hut' };
    /* a building that does not stand yet needs a place */
    const unplaced = k => !!KIND[k] && !count(KIND[k]);
    const lacks = l => (W.free ? [] : l.need.map(([m, n]) => [m, n - (W.mats[m] || 0)]).filter(q => q[1] > 0));
    function ask(k, col) {
      const l = next(k);
      if (!l) return { no: 'Complete. There is nothing left to build here.' };
      if (W.raft !== 'whole') return { no: 'First the raft has to be whole.' };
      if (W.order) return { no: W.order.done ? 'First pull off the tarp.' : 'Tobi does one job at a time. Sleep, and he is free again.' };
      if (!opened(l.day)) return { no: `The game offers this on day ${l.day}. (Menu can jump there.)` };
      if (unplaced(k)) {
        const no = col === undefined ? 'Choose a place first.' : why(KIND[k], col, 0);
        if (no) return { no };
      }
      const lack = lacks(l);
      if (lack.length) return { no: 'Still missing: ' + lack.map(([m, n]) => `${n} ${MATS[m].n.toLowerCase()}`).join(', ') + '.', lack };
      if (!pay(l.price)) return { no: `Not enough coins (${l.price}). Tap your coins to set them.` };
      const need = W.free ? [] : l.need;
      for (const [m, n] of need) W.mats[m] -= n;
      W.order = { k, to: l.to, part: l.part, paid: W.free ? 0 : l.price, need, done: false };
      if (unplaced(k)) Object.assign(W.order, { c: col, kind: KIND[k] });
      return { order: W.order };
    }
    /* until he starts, the order can be called off, and everything comes back */
    function cancel() {
      const o = W.order;
      if (!o || o.done) return false;
      W.coins += o.paid;
      for (const [m, n] of o.need) W.mats[m] = (W.mats[m] || 0) + n;
      W.order = null;
      return true;
    }
    /* the morning after: the player pulls off the tarp, and only then it works */
    function unveil() {
      const o = W.order;
      if (!o?.done) return null;
      W.order = null;
      if (o.kind) {
        const t = { id: W.seq++, k: o.kind, c: o.c, s: 0, paid: 0 };
        if (o.kind !== 'coop') Object.assign(t, { n: 0, v: 0, has: {}, inside: [] });
        W.things.push(t);
      }
      if (o.part) {
        W.parts[o.part] = true;
        if (o.part === 'shaft') W.hook = true;
      } else if (o.k === 'wheel') {
        W.level = o.to;
        for (const [k, n] of Object.entries(GIFTS[o.to] || {})) W.gift[k] = (W.gift[k] || 0) + n;
      } else if (o.k === 'house') W.house = o.to;
      else if (o.k === 'stall') ((W.shop = o.to), (W.want = wanted()));
      water();
      return o;
    }

    /* ---------- a night (B2c, 6): the chain, what was forgotten, growth, then water ---------- */
    function dawn() {
      if (W.stats.watered) W.stats.slept = 1; // the first lesson is learned
      W.day++;
      if (W.raft === 'tobi') makeWhole();
      if (W.order && !W.order.done) {
        W.order.done = true;
        say({ e: 'built', order: W.order });
      }
      keeper();
      ship();
      const n = lever();
      morning();
      for (const t of W.things) {
        const K = KINDS[t.k];
        if (K.holds && t.inside.length) {
          for (const g of t.inside) {
            const made = t.k === 'jar' ? ['jam', g.v + JAM] : MADE[g.k];
            t.n++;
            t.v += made[1];
            t.last = made[0];
          }
          t.inside = [];
          continue;
        }
        if (K.bed) {
          if (t.wet && t.age < K.nights) t.age++;
          t.wet = false;
        } else if (K.nights && t.age < K.nights) t.age++; // a rope keeps one load, never more
      }
      W.figs = count('tree') ? FRUIT : 0;
      water();
      W.want = wanted();
      const levels = (list, n) => list.map((l, i) => (i && l.day === W.day && (i > 1 || n === 'Water wheel') ? `${n} ${i}` : null)).filter(Boolean);
      const fresh = W.open ? [] : [...Object.values(KINDS).filter(K => K.day === W.day).map(K => K.n), ...levels(WHEEL, 'Water wheel'), ...levels(HOUSE, 'Animal house'), ...levels(STALL, 'Stall')];
      say({ e: 'dawn', n, fresh });
      return n;
    }
    /* one fruit from every tree; the page calls this through the day */
    function fruit() {
      if (W.figs <= 0) return;
      W.figs--;
      const F = solve();
      for (const t of W.things.filter(q => q.k === 'tree')) {
        const c = [t.c + 1, t.c, t.c + 2].find(c => F.fed.get('0,' + c)?.by === 'water');
        if (c === undefined) {
          pile(t.c + 1, 'fig', VALUE.fig);
          say({ e: 'fly', k: 'fig', path: [{ c: t.c + 1, row: 'f1' }, { c: t.c + 1, row: 'f0' }], to: t.c + 1 });
        } else {
          const res = roll('fig', VALUE.fig, c, F);
          deliver(res, { e: 'fly', k: 'fig', path: [{ c, row: 'f1' }, ...res.path] });
        }
      }
    }

    /* ---------- by hand ---------- */
    /* everything out of a thing that is taken away */
    function empty(t) {
      for (const g of t.inside || []) earn(g.k, g.v);
      t.inside = [];
      sell(t);
    }
    /* what a machine has made goes on to the post crates if there are any, else to the stall, and is sold otherwise */
    function gather(t) {
      const shop = stall(),
        post = postRoom() || (shop && shop.inside.length < STALL[W.shop].room && shop),
        room = post === shop ? STALL[W.shop]?.room : limit();
      if (!t.n || !post || !KINDS[t.k].holds) return { sold: sell(t) };
      while (t.n && post.inside.length < room) {
        const v = Math.round(t.v / t.n);
        post.inside.push({ k: t.last, v });
        t.n--;
        t.v -= v;
      }
      return { posted: post.k };
    }
    function sell(t) {
      const v = t.v;
      if (!t.n) return 0;
      if (!W.free) W.coins += v;
      W.stats.earned = (W.stats.earned || 0) + v;
      t.n = 0;
      t.v = 0;
      return v;
    }
    function take(c) {
      const p = W.piles[c];
      if (!p) return 0;
      delete W.piles[c];
      earn(p.k, p.v);
      return p.v;
    }
    function tend(t) {
      const K = KINDS[t.k];
      if (ripe(t)) {
        t.age = 0;
        const n = K.gives || 1;
        W.stats.picked = (W.stats.picked || 0) + 1;
        earn(t.k, VALUE[t.k] * n);
        return { got: VALUE[t.k] * n };
      }
      if (K.bed && !t.wet) {
        t.wet = true;
        W.stats.watered = (W.stats.watered || 0) + 1;
        return { wet: true };
      }
      return {};
    }

    /* ---------- the wheel ---------- */
    function upgrade() {
      const next = WHEEL[W.level + 1];
      if (!next) return { no: 'The wheel is complete.' };
      if (W.raft !== 'whole') return { no: 'First the raft has to be whole.' };
      if (!opened(next.day)) return { no: `The game offers this on day ${next.day}. (Menu can jump there.)` };
      if (!pay(next.price)) return { no: `Not enough coins (${next.price}). Tap your coins to set them.` };
      W.level++;
      water();
      return {};
    }
    function buyPart() {
      const next = PARTS.find(p => !W.parts[p.k]);
      if (!next) return { no: 'The Great Wheel is complete.' };
      if (W.level < 5) return { no: 'The Great Wheel is built on a level 5 wheel.' };
      if (!opened(next.day)) return { no: `The game offers this on day ${next.day}. (Menu can jump there.)` };
      if (!pay(next.price)) return { no: `Not enough coins (${next.price}). Tap your coins to set them.` };
      W.parts[next.k] = true;
      if (next.k === 'shaft') W.hook = true;
      return { part: next };
    }
    /* what draws on the wheel, and how fast everything turns: from level 3 on it can be too much (docs/BUILDINGS.md) */
    const SUPPLY = [0, 9, 9, 3, 6, 8];
    function power() {
      const need =
        (W.off.pump ? 0 : count('tank')) + (W.off.chain ? 0 : count('chain')) + (W.off.mill ? 0 : count('mill')) + count('presser') + count('post');
      let supply = SUPPLY[W.level];
      if (W.level >= 3 && W.level < 4 && W.sail) supply *= 2;
      const share = W.level >= 3 && need > supply ? supply / need : 1;
      return { need, supply, share, speed: share * (W.sail ? 2 : 1) };
    }

    const KEEP = ['coins', 'free', 'level', 'parts', 'hook', 'sail', 'off', 'day', 'things', 'piles', 'seq', 'figs', 'stats', 'open', 'raft', 'cleared', 'tugs', 'house', 'animals', 'hearts', 'egg', 'finds', 'hutName', 'shop', 'want', 'mats', 'gift', 'order'];
    const save = () => JSON.parse(JSON.stringify(Object.fromEntries(KEEP.map(k => [k, W[k]]))));
    const load = s => {
      for (const k of KEEP) if (s[k] !== undefined) W[k] = JSON.parse(JSON.stringify(s[k]));
      W.things = W.things.filter(t => KINDS[t.k]);
      if (s.shop === undefined) W.shop = count('stall') ? 2 : 0; // kept before the stall had levels
      W.events = [];
    };
    return Object.assign(W, { wanted, next, unplaced, lacks, ask, cancel, unveil, drip, below, chainOut, gather, lit, limit, open4, crates, opened, lumps, loose, clear, makeWhole, pet, upgradeHouse, collect, findEgg, customer, empty, coop, at, boards, count, why, place, remove, restore, move, solve, water, roll, drops, ripe, lever, waiting, hooked, dawn, fruit, sell, take, tend, upgrade, buyPart, power, save, load });
  }

  /* ---------- ready rafts, to see it run: [kind, column, floor, how many in a row] ---------- */
  const row = (k, c, s, n = 1) => Array.from({ length: n }, (_, i) => [k, c + i * (k === 'boards' ? 4 : 1), s]);
  const SMALL = [
    ...row('boards', 8, 1, 3),
    ['tank', 12, 1],
    ...row('gutter', 14, 1, 6),
    ...row('radish', 14, 1, 6),
    ...row('gutter', 13, 0, 7),
    ...row('potato', 14, 0, 6),
    ['soup', 20, 0],
    ['crate', 21, 0],
    ...row('kelp', 14, 0, 3),
    ['chain', 17, 0],
  ];
  /* the small one, moved beside the boat: barrel, falling harvest, pot, crate, and wheel in one look */
  const BESIDE = [
    ...row('boards', 16, 1, 3),
    ['tank', 18, 1],
    ...row('gutter', 20, 1, 6),
    ...row('radish', 20, 1, 6),
    ...row('gutter', 19, 0, 7),
    ...row('potato', 20, 0, 6),
    ['soup', 26, 0],
    ['crate', 27, 0],
    ...row('kelp', 18, 0, 3),
    ['chain', 21, 0],
  ];
  const BIG = [
    ...SMALL,
    ...row('boards', 0, 1, 2),
    ['tank', 1, 1],
    ...row('gutter', 3, 1, 5),
    ...row('wheat', 3, 1, 5),
    ...row('gutter', 2, 0, 5),
    ['tree', 3, 0],
    ['presser', 7, 0],
    ...row('gutter', 8, 0, 2),
    ['mill', 10, 0],
    ['post', 11, 0],
    ['coop', 22, 0],
    ['churn', 0, 0],
    ['jar', 1, 0],
  ];
  /* rafts of the middle and the end of the game, each living from something else. `steps` say how it works, in the order one sees it */
  // prettier-ignore
  const RAFTS = [
    {
      id: 'first', when: 'Early', n: 'First machine', day: 11, level: 2, house: 0, list: BESIDE,
      line: 'Radishes fall into the soup.',
      steps: ['The wheel pumps water into the barrel, and the barrel waters both floors.', 'Pull the lever: the radishes drop into the gutter and the chain lifts the kelp. Both roll to the pot.', 'Radish and kelp make soup. It lands in the crate; tap the crate to sell.'],
    },
    {
      id: 'kitchens', when: 'Middle', n: 'Two kitchens', day: 24, level: 2, house: 1, right: 1,
      line: 'One barrel in the middle, a pot at either end.',
      steps: ['One barrel in the middle: its water runs left and right.', 'Pull the lever. Radishes roll right and meet kelp: soup. Potatoes roll left and meet clams: chowder.', 'What a pot cannot use hops into the crate behind it. The beds below are watered too; pick them by hand.'],
      list: [
        ...row('boards', 12, 1, 3), ['tank', 18, 1],
        ...row('gutter', 13, 1, 5), ...row('potato', 13, 1, 5), ...row('gutter', 20, 1, 4), ...row('radish', 20, 1, 4),
        ...row('gutter', 13, 0, 6), ...row('gutter', 19, 0, 6),
        ['chowder', 12, 0], ['crate', 11, 0], ['soup', 25, 0], ['crate', 26, 0],
        ...row('clam', 13, 0, 2), ['chain', 15, 0], ...row('clam', 16, 0, 2), ...row('kelp', 19, 0, 2), ['chain', 21, 0],
        ...row('radish', 13, 0, 5), ...row('potato', 19, 0, 6), ['coop', 2, 0], ['churn', 9, 0], ['jar', 10, 0],
      ],
    },
    {
      id: 'mill', when: 'Middle', n: 'Mill and stall', day: 45, level: 3, house: 2, shop: 3, right: 1,
      line: 'Wheat becomes flour on its way to the stall.',
      steps: ['Pull the lever. On the right, wheat rolls through the millstone and comes out as flour.', 'The gutter ends in the stall. People come by, buy one thing at a time, and pay 15 % more.', 'Barrel, chain, and millstone are all a level 3 wheel can turn. One more machine, and everything slows down.'],
      list: [
        ...row('boards', 12, 1, 3), ['tank', 18, 1],
        ...row('gutter', 13, 1, 5), ...row('potato', 13, 1, 5), ...row('gutter', 20, 1, 4), ...row('wheat', 20, 1, 4),
        ...row('gutter', 13, 0, 11), ['mill', 24, 0], ['stall', 25, 0], ['chowder', 12, 0], ['crate', 11, 0],
        ...row('clam', 13, 0, 2), ['chain', 15, 0], ...row('clam', 16, 0, 2), ...row('potato', 13, 0, 5), ...row('potato', 19, 0, 6),
        ['coop', 2, 0], ['churn', 9, 0], ['jar', 10, 0],
      ],
    },
    {
      id: 'farmyard', when: 'Middle', n: 'Farmyard', day: 50, level: 3, house: 4, shop: 3, right: 1,
      line: 'Four animals, and a machine for each gift.',
      steps: ['Pet every animal today. Tomorrow each one leaves you something: tap it.', 'Eggs and milk go into the churn, slime into the soap pot, wool into the loom. They work overnight.', 'An egg you miss rolls along its own little gutter into the churn. Pull the lever, and radishes fall into the jam jar.'],
      list: [
        ['hut', 0, 0], ...row('boards', 4, 1, 2), ['tank', 6, 1], ...row('gutter', 8, 1, 3), ...row('radish', 8, 1, 3), ...row('gutter', 7, 0, 4), ['jar', 11, 0],
        ...row('potato', 7, 0, 4), ['coop', 13, 0], ...row('gutter', 19, 0, 2), ['churn', 21, 0], ['soap', 22, 0], ['loom', 23, 0], ['stall', 24, 0], ...row('potato', 26, 0, 2),
      ],
      hint: 'Tap the animals to pet them.',
      stall: ['custard', 'jam', 'butter', 'soap', 'cloth'],
    },
    {
      id: 'river', when: 'Late', n: 'The long river', day: 91, level: 5, house: 0, x: 0,
      line: 'One gutter as long as the raft.',
      steps: ['One barrel at the far end. Its water runs the whole raft, on both floors.', 'Pull the lever, then follow the harvest: wheat turns to flour on the way, and kelp joins in the middle.', 'All of it arrives beside the boat. Radish and kelp become soup, everything else fills the crate.'],
      list: [
        ...row('boards', 0, 1, 7), ['tank', 0, 1], ...row('gutter', 2, 1, 24),
        ...row('wheat', 2, 1, 6), ...row('sunflower', 8, 1, 4), ...row('potato', 12, 1, 7), ...row('radish', 19, 1, 7),
        ...row('gutter', 1, 0, 12), ['mill', 13, 0], ...row('gutter', 14, 0, 12), ['soup', 26, 0], ['crate', 27, 0],
        ...row('kelp', 16, 0, 3), ['chain', 19, 0], ...row('kelp', 20, 0, 2),
        ...row('potato', 2, 0, 5), ...row('sunflower', 7, 0, 5), ...row('radish', 12, 0, 5), ...row('potato', 17, 0, 9),
      ],
    },
    {
      id: 'orchard', when: 'Late', n: 'The orchard', day: 109, level: 5, parts: 3, house: 4, x: 0,
      line: 'Two everfigs give fruit all day, with no lever.',
      steps: ['The everfigs drop fruit all day long. No lever, no hook.', 'The left tree’s figs roll through the presser and reach the post crates as juice. The right tree fills a plain crate.', 'What the animals give goes into the post crates as well. Two kinds in one crate pay more: watch the round signs light up.'],
      list: [
        ['coop', 22, 0], ['churn', 0, 0], ['soap', 1, 0], ['loom', 2, 0], ['post', 3, 0], ...row('gutter', 5, 0, 1), ['presser', 6, 0], ...row('gutter', 7, 0, 6), ['tank', 13, 0], ...row('gutter', 15, 0, 5),
        ['tree', 8, 0], ['tree', 16, 0], ['crate', 20, 0], ...row('sunflower', 5, 0, 3), ...row('sunflower', 11, 0, 2), ['wheat', 15, 0], ['wheat', 19, 0],
      ],
    },
    {
      id: 'signs', when: 'Late', n: 'Four signs', day: 110, level: 5, parts: 4, house: 4, x: 0,
      line: 'Garden, animals, sea, and kitchen in one crate.',
      steps: ['The hook lets everything fall by itself, one after the other, all day.', 'Garden, animals, sea, and kitchen all end in the post crates. Each sign that lights up adds to the price.', 'The boat takes the full crates in the morning. On the right, a second line cooks chowder for the plain crate.'],
      list: [
        ['coop', 0, 0], ...row('gutter', 6, 0, 2), ['post', 8, 0], ['soup', 10, 0], ['churn', 6, 0], ['jar', 7, 0],
        ...row('boards', 12, 1, 4), ['tank', 20, 1], ...row('gutter', 12, 1, 8), ...row('radish', 12, 1, 4), ...row('wheat', 16, 1, 4), ...row('gutter', 22, 1, 4), ...row('potato', 22, 1, 4),
        ['gutter', 11, 0], ['mill', 12, 0], ...row('gutter', 13, 0, 8), ...row('gutter', 21, 0, 5), ['chowder', 26, 0], ['crate', 27, 0],
        ...row('kelp', 12, 0, 2), ['chain', 14, 0], ...row('kelp', 15, 0, 2), ...row('clam', 19, 0, 2), ['chain', 21, 0],
        ...row('potato', 12, 0, 8), ...row('radish', 20, 0, 6),
      ],
    },
    {
      id: 'biggest', when: 'Late', n: 'Everything at once', day: 110, level: 5, parts: 4, house: 1, x: 0, list: BIG,
      line: 'Every machine on one raft.',
      steps: ['The hook lets everything fall by itself, one after the other, all day.', 'Figs and wheat go left to right through presser and millstone into the post crates.', 'Radish and kelp still meet in the soup pot on the right.'],
    },
  ];
  /* build one of them on an empty raft, without paying */
  function example(W, id) {
    const r = RAFTS.find(q => q.id === id),
      { coins, free, open, mats } = W;
    W.load({ ...make().save(), coins, free, open, mats, day: r.day, raft: 'whole' });
    W.shop = r.shop || 0;
    W.free = true;
    W.open = true;
    W.level = r.level;
    PARTS.slice(0, r.parts || 0).forEach(p => (W.parts[p.k] = true));
    W.hook = !!r.parts;
    const no = [];
    for (const [k, c, s] of r.list) {
      const q = W.place(k, c, s);
      if (q.no) no.push(k + ' ' + c + ' ' + s + ': ' + q.no);
    }
    /* ready, so that the lever can be tried at once, and with the gifts of this morning */
    for (const t of W.things) if (KINDS[t.k].nights) t.age = KINDS[t.k].nights;
    W.house = r.house;
    const h = W.coop();
    if (h) {
      W.hearts = 12;
      W.egg = h.c + 6 < COLS ? h.c + 6 : h.c - 1;
      for (let l = 2; l <= Math.min(4, W.house); l++) W.finds.push({ k: HOUSE[l].gives, c: h.c + l });
    }
    const stall = W.things.find(t => t.k === 'stall');
    for (const k of r.stall || []) stall.inside.push({ k, v: k === 'jam' ? VALUE.radish + JAM : Object.values(MADE).find(m => m[0] === k)[1] });
    W.want = W.wanted();
    W.water();
    W.figs = W.count('tree') ? FRUIT : 0;
    W.free = free;
    W.open = open;
    return no;
  }
  /* what such a raft earns in a day, once it runs: somebody waters, pets, picks, and sells everything, and four people come to the stall */
  function income(id, days = 8) {
    const W = make();
    example(W, id);
    let from = 0;
    for (let d = -3; d < days; d++) {
      if (!d) from = W.stats.earned || 0;
      if (W.level > 1) W.lever();
      while (W.figs) W.fruit();
      W.findEgg();
      while (W.finds.length) W.collect(0);
      for (let l = 1; l <= Math.min(4, W.house); l++) W.pet(l);
      for (const t of W.things) {
        if (KINDS[t.k].bed && t.s === 0) (W.ripe(t) && W.tend(t), W.tend(t));
        if (t.n) W.gather(t);
      }
      for (let i = 0; i < 4; i++) W.customer();
      for (const c of Object.keys(W.piles)) W.take(c);
      W.dawn();
    }
    return Math.round(((W.stats.earned || 0) - from) / days / 10) * 10;
  }
  return { COLS, WHEEL_AT, KINDS, MATS, FOUND, VALUE, WHEEL, STALL, HUT, PARTS, BONUS, ORIGIN, FRUIT, HOUSE, WRECK, make, RAFTS, example, income };
})();
if (typeof module !== 'undefined') module.exports = FLOW;
