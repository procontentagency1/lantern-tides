/* FLOW: the works on the raft, without a page and without pictures. It follows the rules of docs/PLAN.md, B2a to B2c (water, the lever and the falling
   harvest, ropes and the chain), docs/BUILDINGS.md "Kincir" (shared power), and docs/BUILD.md, 3c (everfig, the Great Wheel). Every result is worked out
   at once; the page only shows afterwards what already happened. It is a toy: prices, growth and pots are its own (lab/flow.test.js checks the rules).
   A place is a column (0 to 27, the boat is to the right) and a floor s (0 the raft boards, 1 the upper boards). Each floor has things standing on it,
   and one gutter lane above them. Below the raft hang ropes and the chain. A lower gutter that reaches the boat runs into her hold: there the columns go
   on (29 to 31, for pots and jars), and what nobody wants lands on the shelf. One is free to leave it alone: a crate on the raft does as well.
   HOLD_IS_OPEN = false takes it away again */
'use strict';
const FLOW = (() => {
  const COLS = 28,
    WHEEL_AT = [22, 23, 24, 25], // the wheel's own columns below the raft
    HOLD_IS_OPEN = true, // Ardy tries it here first; in the game Tobi builds the hold (docs/BUILDINGS.md)
    HOLD = [29, 31],
    SHELF = 33.5;
  const inHold = c => c > COLS;
  const TWO = 'The raft carries two of these.';
  /* layer: floor (stands on a floor), lane (in a gutter line), boards, under; hold: it may stand in the boat's hold too. `day` is only when the game comes
     with the idea (docs/BACKBONE.md, 2): a day never locks anything. What locks is money, material, the level before, or whoever brings what goes in */
  const KINDS = {
    radish: { n: 'Radish', layer: 'floor', price: 80, bed: 1, nights: 1 },
    potato: { n: 'Potato', layer: 'floor', price: 80, bed: 1, nights: 2 },
    wheat: { n: 'Wheat', layer: 'floor', level: 3, price: 80, bed: 1, nights: 1 },
    sunflower: { n: 'Sunflower', layer: 'floor', level: 3, price: 80, bed: 1, nights: 2 },
    tree: { n: 'Everfig', layer: 'floor', level: 5, price: 2000, w: 3, max: 2, low: 1 },
    boards: { n: 'Upstairs', layer: 'boards', price: 120, w: 4 },
    tank: { n: 'Barrel', layer: 'floor', price: 150, w: 2, level: 1 },
    gutter: { n: 'Gutter', layer: 'lane', price: 60, level: 1 },
    crate: { n: 'Crate', layer: 'floor', price: 30 },
    pot: { n: 'Cooking pot', layer: 'floor', hold: 1, price: 200, low: 1, of: ['radish', 'potato', 'kelp', 'clam', 'oil', 'flour', 'egg', 'bream', 'eel', 'ribbon'] },
    kelp: { n: 'Kelp rope', layer: 'under', level: 2, price: 60, nights: 1, gives: 2 },
    clam: { n: 'Clam rope', layer: 'under', level: 2, price: 60, nights: 2, gives: 1 },
    chain: { n: 'Chain', layer: 'under', price: 150, level: 2 },
    mill: { n: 'Millstone', layer: 'lane', price: 400, level: 3, low: 1 },
    presser: { n: 'Presser', layer: 'lane', price: 0, part: 'presser', max: 1, low: 1 },
    post: { n: 'Post', layer: 'floor', price: 0, w: 2, part: 'shaft', max: 1, low: 1, day: 107 },
    coop: { n: 'Coop', layer: 'floor', price: 350, w: 6, max: 1, low: 1, day: 10, tobi: 'house' },
    churn: { n: 'Churn', layer: 'floor', house: 1, price: 0, max: 1, low: 1, day: 10, holds: ['egg', 'milk'], room: 3 },
    jar: { n: 'Jam jar', layer: 'floor', hold: 1, price: 200, low: 1, day: 13, holds: ['radish', 'potato', 'fig'], room: 3 },
    soap: { n: 'Soap pot', layer: 'floor', house: 3, price: 250, low: 1, day: 43, holds: ['slime'], room: 3 },
    loom: { n: 'Loom', layer: 'floor', house: 4, price: 300, low: 1, day: 48, holds: ['wool'], room: 3 },
    stall: { n: 'Stall', layer: 'floor', price: 350, w: 2, max: 1, low: 1, day: 24, tobi: 'stall' },
    hut: { n: 'Hut', layer: 'floor', price: 500, w: 6, max: 1, low: 1, day: 31, tobi: 'hut' },
    /* the machines of the ways to live (docs/PLAN.md, N1 to N6). Each one takes over what he did by hand before; the price is that of a second one */
    net: { n: 'Net', layer: 'under', price: 900, w: 3, max: 2, craft: 'Angler' },
    trough: { n: 'Trough', layer: 'floor', price: 900, w: 2, max: 2, low: 1, craft: 'Grower' },
    table: { n: 'Long table', layer: 'floor', price: 900, w: 3, max: 2, low: 1, craft: 'Cook' },
    boom: { n: 'Cargo boom', layer: 'floor', price: 900, w: 2, max: 2, low: 1, craft: 'Trader' },
  };
  const DAYS = { wheat: 43, sunflower: 43, pot: 20, kelp: 11, clam: 11, tree: 106, boards: 8, mill: 43, chain: 11, presser: 108 };
  for (const [k, d] of Object.entries(DAYS)) KINDS[k].day = d;
  /* what a pot makes of the two things that meet in it, the dearest first. Cooking always adds about the same, so no dish is the best one: what grows on the raft decides */
  const FISH = ['bream', 'eel', 'ribbon']; // by day, after dark, and while the boat sails. A pot takes any of them for its fish
  const DISHES = [
    { k: 'golden', n: 'Golden potatoes', of: ['potato', 'oil'], v: 185, eat: 40, hint: 'oil' },
    { k: 'stew', n: 'Fish stew', of: ['potato', 'fish'], v: 170, eat: 50, hint: 'fish' },
    { k: 'chowder', n: 'Clam chowder', of: ['potato', 'clam'], v: 150, eat: 48, hint: 'clam' },
    { k: 'pancakes', n: 'Egg pancakes', of: ['flour', 'egg'], v: 125, eat: 36, hint: 'flour' },
    { k: 'soup', n: 'Radish soup', of: ['radish', 'kelp'], v: 90, eat: 34, hint: 'radish' },
  ];
  const POT_HOLDS = 3; // of every kind, so that what has no partner never stops the others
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
  const VALUE = { radish: 30, potato: 70, wheat: 14, sunflower: 24, kelp: 5, clam: 20, fig: 8, flour: 40, oil: 60, egg: 28, milk: 40, slime: 45, wool: 60, bream: 40, eel: 60, ribbon: 55, compost: 20 };
  for (const d of DISHES) VALUE[d.k] = d.v;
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
  /* the machines of the ways to live: at most so many carry on one raft, and what the three levels of each cost. Level 1 and 2 are filled or emptied by hand; level 3 joins the works */
  const CARRIES = 2,
    PRACTICE = 3; // so many different days by hand open a machine, and so many days of use its next level
  const CRAFT = {
    net: [
      null,
      { price: 300, need: 'w4', room: 1, gives: 'A small net under the raft. One fish swims in; tap the net to lift it.' },
      { price: 500, need: 'l1', room: 3, gives: 'Room for three, and you see from above what swims in it.' },
      { price: 700, need: 'l1 c1', room: 3, wheel: 2, gives: 'The lever lifts it, and the fish drop into the gutter above.' },
    ],
  };
  const FEED = ['wheat', 'fig', 'sunflower', 'radish', 'potato'], // what animals eat, the cheapest first
    MEALS = 2; // so many a day for each animal, out of the hand and out of the trough together. Each one is a sack of compost in the morning
  CRAFT.trough = [
    null,
    { price: 300, need: 'w4', room: 1, gives: 'A small trough. Put in one crop from your bag; an animal you petted eats it overnight.' },
    { price: 500, need: 'l1', room: 3, gives: 'Room for three. Every crop they eat is a sack of compost in the morning.' },
    { price: 700, need: 'l1 c1', room: 3, wheel: 2, gives: 'It takes crops from the gutter, and the compost rolls on to the beds behind it.' },
  ];
  const MENU = [...DISHES.map(d => d.k), 'custard']; // what a guest sits down for
  CRAFT.table = [
    null,
    { price: 300, need: 'w4', room: 1, gives: 'A small table with one chair. Put a dish from your bag on it; a guest comes in the evening and pays half as much again.' },
    { price: 500, need: 'l1', room: 3, gives: 'Three chairs. A dish nobody else is having pays half as much again, the same one twice only a little more.' },
    { price: 700, need: 'l1 c1', room: 3, wheel: 2, gives: 'A pot beside it serves its dishes by itself. You only choose what grows.' },
  ];
  CRAFT.boom = [
    null,
    { price: 300, need: 'w4', room: 2, gives: 'A short pole with a net. Pick an order of two things, load it from your bag, and sail it over.' },
    { price: 500, need: 'l1', room: 6, gives: 'A taller pole. Orders of six things, and they pay in proportion.' },
    { price: 700, need: 'l1 c1', room: 6, wheel: 2, gives: 'It reaches into the gutter above and takes only what was ordered. All the rest rolls on.' },
  ];
  const PORTS = ['Fernwick', 'Lantern Harbor', 'the Breakwater'],
    ORDERED = 1.6, // an order pays three fifths more than the goods are worth
    REWARD = ['g', 'c', 't']; // and one of these on top, for the orders of a boom
  const SCOOPS = 2; // fish a day with the small hand net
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
  for (const [o, list] of Object.entries({ garden: 'radish potato wheat sunflower fig juice flour oil', animals: 'egg milk wool slime custard butter cloth soap', sea: 'kelp clam bream eel ribbon', kitchen: 'soup chowder golden pancakes stew jam' }))
    for (const k of list.split(' ')) ORIGIN[k] = o;

  /* what a day of work asks for, and what gives strength back (js/items.js; what only this toy has is ours) */
  const ENERGY = 60,
    EAT = { kelp: 4, radish: 8, egg: 8, custard: 26, milk: 8, fig: 8, juice: 12, jam: 14, bream: 10, eel: 12, ribbon: 12 };
  for (const d of DISHES) EAT[d.k] = d.eat;

  function make() {
    const W = {
      coins: 500,
      /* played by hand (B4b): what is picked goes into the bag, the chest pays in the morning, and a bed is sown again by hand. Without a bag everything is sold at once */
      bag: null, // { kind: { n, v } }
      chest: {}, // the same
      energy: ENERGY,
      auto: false, // days of a few seconds, only to watch: beds are sown by themselves
      paid: 0, // what the chest paid this morning
      free: false,
      open: false, // everything may be had, whatever it asks for
      pantry: { n: 0, v: 0, mix: {} }, // the shelf in the hold
      dishes: {}, // those he has cooked on his own raft: the recipe book
      guest: false, // a ready raft, only to look at: it adds nothing to his book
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
      best: null, // the pull of the lever that brought most: { v, day }
      hutName: 'The hut',
      layouts: [null, null, null], // arrangements he kept: { n: name, L: [[kind, column, floor], …] }
      shed: [], // pieces that are his but stand nowhere now, whole, with their age and what is in them
      craft: {}, // the machines of the ways to live: { net: { lvl, hand: [days], used: [days], open } }
      tide: 0, // quarters of this day that are over: at the end of each a fish swims in
      scoops: 0, // fish he took by hand today
      meals: {}, // what the animals ate out of his hand today, by level
      menu: {}, // the dishes guests have had this evening: how many of each, at the tables and out of his hand
      lamps: false, // the lamps are lit: from now on guests come
      hosted: false, // he has served somebody by hand today
      trip: null, // under way with goods: { left: quarters of a day, load: [{ to, n, pay, mat, by }] }
      small: null, // what somebody asks him to bring today, two things: an order without a boom
      brought: 0, // the day on which he last sailed a small order
      asked: 0, // how many orders were ever thought up, so that no two mornings are the same
      offered: 0, // the day on which Tobi last had an idea: he has one at a time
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
    const covers = (t, c) => c >= t.c && c < t.c + width(t.k);
    const at = (layer, c, s = 0) => W.things.find(t => KINDS[t.k].layer === layer && (layer === 'under' || layer === 'boards' || t.s === s) && covers(t, c));
    const boards = c => !!at('boards', c);
    const count = k => W.things.filter(t => t.k === k).length;

    const owned = k => count(k) + W.shed.filter(t => t.k === k).length;

    /* the machines of the ways to live that stand on the raft */
    const standing = () => W.things.filter(t => KINDS[t.k].craft),
      craft = k => (W.craft[k] ??= { lvl: 0, hand: [], used: [], open: false }),
      room = t => CRAFT[t.k][craft(t.k).lvl || 1].room;
    /* another day on which he did it by hand, or on which the machine was of use */
    function practice(k, what) {
      const q = craft(k);
      if (!q[what].includes(W.day)) q[what].push(W.day);
      offer();
    }
    /* Tobi offers what he did by hand on three days; two on one day would be one too many, so the second waits until the morning */
    function offer() {
      const k = !W.guest && W.offered !== W.day && Object.keys(CRAFT).find(k => !craft(k).open && craft(k).hand.length >= PRACTICE);
      if (k) ((craft(k).open = true), (W.offered = W.day), say({ e: 'craft', k }));
    }
    /* may a thing of this kind stand here? Returns '' or why not. `self` is the thing being moved */
    function why(k, c, s, self) {
      self ??= W.shed.find(t => t.k === k); // what waits in the shed is his already: no price, no limit
      const K = KINDS[k],
        w = width(k);
      if (W.raft !== 'whole') return 'First the wreck: clear it, and let Tobi make it whole.';
      const site = W.order?.c >= 0 && K.layer === KINDS[W.order.kind].layer && !s && W.order;
      if (inHold(c) && K.layer === 'floor' && !s) {
        if (!K.hold || !HOLD_IS_OPEN) return 'The hold is for pots and jars.';
        if (c < HOLD[0] || c > HOLD[1]) return 'No room there.';
        if (at('floor', c, 0) && at('floor', c, 0) !== self) return 'Something stands there.';
        return self ? '' : lock(k);
      }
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
      if (K.craft && standing().filter(t => t !== self).length >= CARRIES) return TWO;
      if (self) return '';
      if (lock(k)) return lock(k);
      if (K.max && owned(k) >= K.max) return `Only ${K.max} of these.`;
      if (W.level === 1 && k === 'gutter' && owned('gutter') >= 3) return 'Level 1 has three gutters. Upgrade the wheel for more.';
      if (W.level === 1 && k === 'tank' && owned('tank') >= 1) return 'Level 1 fills one barrel. Upgrade the wheel for more.';
      if (K.layer === 'under' && K.nights && owned('kelp') + owned('clam') >= ROPES) return `Six ropes is all the raft can hold.`;
      return '';
    }
    /* what a kind still asks for, besides coins and a place; '' when it may be had */
    function lock(k) {
      const K = KINDS[k];
      if (K.house && W.house < K.house && !W.open) return K.house === 1 ? 'It comes with the coop.' : `First the ${HOUSE[K.house].who.toLowerCase()}: upgrade the animal house.`;
      if (K.level && W.level < K.level) return K.level === 1 ? 'Build the water wheel first: tap Upgrade.' : `This needs the water wheel at level ${K.level}.`;
      if (K.craft && !W.open && !W.guest && craft(k).lvl < 2) return craft(k).lvl ? 'A second one comes with level 2.' : 'Tobi builds the first one.';
      if (K.part && !W.parts[K.part]) return 'Buy this part of the Great Wheel first: tap Upgrade.';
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
      /* what waits in the shed is his already, and comes out as it went in */
      const old = W.shed.find(t => t.k === k);
      if (old) {
        const no = why(k, c, s, old);
        if (no) return { no };
        W.shed.splice(W.shed.indexOf(old), 1);
        W.things.push(Object.assign(old, { c, s }));
        water();
        return { t: old, shed: true };
      }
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
      if (['crate', 'pot', 'hut', 'churn', 'jar', 'soap', 'loom', 'stall', 'post', 'net', 'trough', 'table', 'boom'].includes(k)) Object.assign(t, { n: 0, v: 0, has: {}, inside: [] });
      W.things.push(t);
      if (K.craft && !craft(k).lvl) craft(k).lvl = 3; // only where everything may be had
      if (k === 'boom') offers(t);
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
      if (t.fixed) return { no: 'This one belongs to the puzzle.' };
      if (t.k === 'boards' && loaded(t)) return { no: 'Clear what stands on it first.' };
      if (KINDS[t.k].tobi) return { no: 'Tobi built this to stay. Drag it to another place instead.' };
      if (KINDS[t.k].craft) return shelve(t) ? { t } : { no: 'It cannot go now.' }; // it rests in the shed, with what is in it
      if (t.n || t.inside?.length || Object.values(t.has || {}).some(Boolean)) empty(t);
      if (t.rich) ((t.rich = false), gain('compost', VALUE.compost));
      if (t.gift) W.gift[t.k] = (W.gift[t.k] || 0) + 1;
      W.things.splice(W.things.indexOf(t), 1);
      if (!W.free) W.coins += t.paid;
      water();
      return { t };
    }
    /* back into the shed, for Undo */
    function shelve(old) {
      const t = thing(old);
      if (!t || (t.k === 'boards' && loaded(t))) return false;
      W.things.splice(W.things.indexOf(t), 1);
      W.shed.unshift(t);
      water();
      return true;
    }
    /* put a removed thing back, for Undo */
    function restore(t) {
      if (thing(t) || why(t.k, t.c, t.s, t)) return false;
      const rests = W.shed.findIndex(q => q.id === t.id);
      if (rests >= 0) return (W.things.push(...W.shed.splice(rests, 1)), water(), true);
      if (!pay(t.paid)) return false;
      if (t.gift) W.gift[t.k]--;
      W.things.push(t);
      water();
      return true;
    }
    /* the third machine: the one he chose rests in the shed, and the new one stands. Nothing happens when that does not work out */
    function rest(old, then) {
      const t = thing(old);
      if (!t || !KINDS[t.k].craft || !shelve(t)) return { no: 'It cannot go now.' };
      const res = then();
      if (res.no) restore(t);
      return res;
    }
    /* move, or change places with another bed */
    function move(old, c, s) {
      const t = thing(old);
      if (!t) return { no: 'It is not there any more.' };
      const K = KINDS[t.k];
      if (K.layer === 'boards') s = 1;
      if (K.layer === 'under') s = 0;
      if (t.c === c && t.s === s) return { same: true };
      if (t.fixed) return { no: 'This one belongs to the puzzle.' };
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

    /* ---------- arrangements: only where things stand is kept. Whatever moves, moves whole; nothing is bought, sold, or emptied ---------- */
    const layoutNo = () => (W.stage || W.guest ? 'Only on your own raft.' : W.raft !== 'whole' ? 'First the wreck: clear it, and let Tobi make it whole.' : W.order ? 'Tobi is at work. Tomorrow.' : '');
    const NAME = n => String(n || '').replace(/[<>&"]/g, '').trim().slice(0, 18);
    /* returns what stood in that place before, for Undo */
    function keepLayout(i) {
      const was = W.layouts[i];
      W.layouts[i] = { n: was?.n || `Layout ${i + 1}`, L: W.things.map(t => [t.k, t.c, t.s]) };
      return was;
    }
    const nameLayout = (i, n) => W.layouts[i] && (W.layouts[i].n = NAME(n) || `Layout ${i + 1}`);
    /* what stands in a column now sends the goods that lay there into the bag */
    function clearPiles(before) {
      const gone = [];
      for (const c of Object.keys(W.piles)) {
        if (!at('floor', +c, 0) || before.has(+c)) continue;
        gone.push([c, W.piles[c]]);
        take(+c);
      }
      return gone;
    }
    /* a pile taken back out of the bag, for Undo; false when some of it has been used */
    function unbag(p) {
      const L = Object.entries(p.mix || {}),
        all = L.reduce((a, [, q]) => a + q.n, 0) === p.n ? L.map(([k, q]) => [k, q.n, q.v]) : [[p.last || p.k, p.n, p.v]];
      if (!W.bag || !all.every(([k, n, v]) => W.bag[k]?.n >= n && W.bag[k].v >= v)) return false;
      for (const [k, n, v] of all) if (((W.bag[k].v -= v), !(W.bag[k].n -= n))) delete W.bag[k];
      return true;
    }
    /* returns { no } or { missing: { kind: n }, places: [[kind, column, floor]], stored: n, undo } */
    function useLayout(i) {
      const plan = W.layouts[i];
      if (!plan) return { no: 'Nothing is kept here yet.' };
      if (layoutNo()) return { no: layoutNo() };
      const was = { day: W.day, stand: W.things.map(t => [t.id, t.c, t.s]), shed: W.shed.map(t => t.id), dry: [] },
        covered = new Set(W.things.filter(t => KINDS[t.k].layer === 'floor' && !t.s).flatMap(t => Array.from({ length: width(t.k) }, (_, q) => t.c + q)));
      const all = [...W.things],
        stays = t => KINDS[t.k].tobi || t.fixed,
        free = [...all.filter(t => !stays(t)), ...W.shed];
      W.things = [];
      const stand = (t, c, s) => {
        if (why(t.k, c, s, t)) return false;
        W.things.push(Object.assign(t, { c, s }));
        return true;
      };
      /* Tobi's buildings first: where the plan has them, or where they are, or as near to it as there is room */
      const mine = all.filter(stays),
        planned = t => plan.L.find(q => q[0] === t.k);
      for (const t of [...mine.filter(planned), ...mine.filter(t => !planned(t))]) {
        const c = planned(t)?.[1] ?? t.c;
        const near = Array.from({ length: COLS }, (_, q) => q).sort((a, b) => Math.abs(a - c) - Math.abs(b - c));
        if (!near.some(q => stand(t, q, 0))) W.things.push(t);
      }
      /* then every place of the plan, from the boards up, takes the nearest of its kind */
      const RANK = { boards: 0, floor: 1, lane: 2, under: 3 },
        places = plan.L.filter(q => KINDS[q[0]] && !KINDS[q[0]].tobi).sort((a, b) => RANK[KINDS[a[0]].layer] - RANK[KINDS[b[0]].layer]),
        far = (t, q) => (W.shed.includes(t) ? 1e3 : Math.abs(t.c - q[1]) + 40 * Math.abs(t.s - q[2])),
        pairs = places.flatMap((q, n) => free.filter(t => t.k === q[0]).map(t => ({ n, t, d: far(t, q) }))).sort((a, b) => a.d - b.d),
        took = new Map(),
        used = new Set();
      for (const { n, t } of pairs) if (!took.has(n) && !used.has(t)) (took.set(n, t), used.add(t));
      const missing = {},
        gaps = [],
        set = new Set();
      places.forEach((q, n) => {
        const t = took.get(n);
        if (t) stand(t, q[1], q[2]) && set.add(t);
        else if (!why(q[0], q[1], q[2], {})) ((missing[q[0]] = (missing[q[0]] || 0) + 1), gaps.push(q));
      });
      W.shed = free.filter(t => !set.has(t));
      const piles = clearPiles(covered),
        dry = W.things.filter(t => KINDS[t.k].bed && !t.wet);
      water();
      was.dry = dry.filter(t => t.wet).map(t => t.id); // those the new way of the water reached
      return { missing, places: gaps, stored: W.shed.filter(t => !was.shed.includes(t.id)).length, undo: () => backTo(was, piles) };
    }
    /* everything where it stood; what came or went since then is left as it is */
    function backTo(was, piles) {
      const pool = [...W.things, ...W.shed],
        find = id => pool.find(t => t.id === id),
        old = new Set([...was.stand.map(q => q[0]), ...was.shed]),
        since = W.things.filter(t => !old.has(t.id)),
        later = W.shed.filter(t => !old.has(t.id)),
        lost = [];
      W.things = [];
      for (const t of since) W.things.push(t);
      for (const pass of ['boards', '']) for (const [id, c, s] of was.stand) {
        const t = find(id);
        if (!t || (KINDS[t.k].layer === 'boards') !== !!pass) continue;
        if (why(t.k, c, s, t)) lost.push(t);
        else W.things.push(Object.assign(t, { c, s }));
      }
      const order = new Map(was.stand.map((q, n) => [q[0], n]));
      W.things.sort((a, b) => (order.get(a.id) ?? 1e6) - (order.get(b.id) ?? 1e6));
      for (const t of lost.filter(t => KINDS[t.k].tobi)) W.things.push(t);
      W.shed = [...was.shed.map(find).filter(Boolean), ...later, ...lost.filter(t => !KINDS[t.k].tobi)];
      for (const [c, p] of piles) if (!W.piles[c] && unbag(p)) W.piles[c] = p;
      if (W.day === was.day) for (const id of was.dry) if (find(id)) find(id).wet = false;
      water();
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
      (k !== 'compost' || t.k === 'crate' || t.k === 'hut') &&
      ((t.k === 'boom' && lacking(t, k) > 0) || (t.k === 'table' && MENU.includes(k) && t.inside.length < room(t)) || (t.k === 'trough' && FEED.includes(k) && t.inside.length < room(t)) || t.k === 'crate' || t.k === 'hut' || (t.k === 'post' && t.inside.length < limit()) || (KINDS[t.k].of?.includes(k) && (FISH.includes(k) ? FISH : [k]).reduce((a, q) => a + (t.has[q] || 0), 0) < POT_HOLDS) || (KINDS[t.k].holds?.includes(k) && t.inside.length < KINDS[t.k].room) || (t.k === 'stall' && t.inside.length < STALL[W.shop].room));
    /* the same for what rolls in by itself: a machine of the ways to live has to be at level 3 for that */
    const catches = (t, k) => wants(t, k) && (!KINDS[t.k].craft || craft(t.k).lvl > 2);
    /* roll along the lower lane from column c. `dry` only traces (for the ghost lines) */
    function roll(k, v, c, F, dry) {
      const path = [{ c, row: 'g0' }];
      let d = F.fed.get('0,' + c).dir,
        q = c;
      for (;;) {
        const m = at('lane', q, 0);
        [k, v] = passes(k, v, m);
        path.push({ c: q, row: 'g0', k, via: m.k });
        /* a boom reaches up into the gutter that runs over it */
        const boom = at('floor', q, 0);
        if (boom?.k === 'boom' && catches(boom, k)) return (path.push({ c: q, row: 'f0' }), { k, v, to: q, take: boom, path });
        const n = q + d;
        if (n >= COLS && HOLD_IS_OPEN) return hold(k, v, path);
        if (n < 0 || n >= COLS) return { k, v, to: q, path };
        if (!at('lane', n, 0) || F.fed.get('0,' + n)?.dir !== d) {
          q = n;
          break;
        }
        q = n;
      }
      /* the next column takes it. A pot that does not want it lets it go one further, if something stands there to go to; a machine of the ways to live lets it pass */
      let take = at('floor', q, 0);
      for (;;) {
        const K = KINDS[take?.k];
        if (catches(take, k) || !(K?.of || K?.craft)) break;
        const n = !K.craft ? q + d : d > 0 ? take.c + width(take.k) : take.c - 1,
          next = at('floor', n, 0);
        if (n < 0 || n >= COLS || (K.of && !(catches(next, k) || KINDS[next?.k]?.of || KINDS[next?.k]?.craft))) break;
        ((q = n), (take = next));
      }
      path.push({ c: q, row: 'f0' });
      return { k, v, to: q, take: catches(take, k) ? take : null, path };
    }
    /* off the end beside the boat: through the round hole, along the rail under her deck, and into the first thing that wants it. The shelf takes the rest */
    function hold(k, v, path) {
      const take = W.things.filter(t => inHold(t.c) && wants(t, k)).sort((a, b) => a.c - b.c)[0] || null,
        to = take ? take.c : SHELF;
      path.push({ c: COLS, row: 'g0' }, { c: COLS, row: 'rail' }, { c: to, row: 'rail' }, { c: to, row: 'h0' });
      return { k, v, to, take, path, hold: true };
    }
    function pile(c, k, v) {
      const p = (W.piles[c] ??= { n: 0, v: 0, k });
      put(p, k, v);
      p.k = k;
    }
    /* one more thing in a crate, a pot, or a pile: how many, what they are worth, and of which kind */
    function put(t, k, v) {
      t.n++;
      t.v += v;
      t.last = k;
      const q = ((t.mix ??= {})[k] ??= { n: 0, v: 0 });
      q.n++;
      q.v += v;
    }
    let tally = null; // while the lever is pulled: { n, v, pots }, what came down and what it is worth where it ends
    const count1 = v => tally && (tally.n++, (tally.v += v));
    /* put a thing where its way ends */
    function deliver(r, flight) {
      if (r.take && !r.bed && !wants(r.take, r.k)) r.take = null; // filled up by the one before
      const t = r.take;
      flight.to = r.to;
      if (!t || !KINDS[t.k].of) count1(r.v);
      else if (tally) tally.pots.set(t, { ...tally.pots.get(t), [r.k]: (tally.pots.get(t)?.[r.k] || 0) + 1 });
      if (!t && r.hold) return (put(W.pantry, r.k, r.v), (flight.into = 'shelf'), say(flight));
      if (!t) return (pile(r.to, r.k, r.v), say(flight));
      flight.into = t.id;
      say(flight);
      if (r.bed) return void (t.rich = true);
      if (KINDS[t.k].holds || t.k === 'stall' || t.k === 'post' || KINDS[t.k].craft) return t.inside.push({ k: r.k, v: r.v });
      if (t.k === 'crate' || t.k === 'hut') {
        put(t, r.k, r.v);
        return;
      }
      arrive(t, r.k);
      cook(t);
    }
    /* into a pot. `came` remembers in which order, for the sign above it */
    function arrive(p, k) {
      p.has[k] = (p.has[k] || 0) + 1;
      p.came = (p.came || []).filter(q => q !== k).concat(k);
    }
    /* what beside a pot takes its dishes: what was ordered first, then a long table, then a crate */
    const besidePot = (p, k) => [p.c + 1, p.c - 1].map(c => at('floor', c, 0)).sort((a, b) => ['table', 'boom'].indexOf(b?.k) - ['table', 'boom'].indexOf(a?.k)).find(t => t && inHold(t.c) === inHold(p.c) && (t.k === 'crate' || catches(t, k)));
    /* a long table takes one of each dish at once. A second one waits in the pot until the evening shows whether a chair stays empty */
    const twice = (t, k) => t?.k === 'table' && t.inside.some(g => g.k === k);
    function cook(p) {
      const part = q => (q === 'fish' ? FISH : [q]).find(f => p.has[f] > 0); // of the fish the cheapest first
      for (let dish; (dish = DISHES.find(d => d.of.every(part))); ) {
        const k = dish.k,
          used = dish.of.map(part);
        used.forEach(q => p.has[q]--);
        W.stats[k] = (W.stats[k] || 0) + 1;
        const next = besidePot(p, k),
          beside = twice(next, k) ? undefined : next,
          low = inHold(p.c),
          row = low ? 'h0' : 'f0',
          flight = { e: 'fly', k, path: [{ c: p.c, row }, { c: beside ? beside.c : low ? SHELF : p.c, row }], cooked: true, pot: p.id, used };
        p.dish = k;
        count1(VALUE[k]);
        if (!W.dishes[k] && !W.guest && !W.stage) ((W.dishes[k] = true), (flight.fresh = true));
        if (beside && beside.k !== 'crate') (beside.inside.push({ k, v: VALUE[k] }), (flight.into = beside.id));
        else {
          const into = beside || (low ? W.pantry : p);
          put(into, k, VALUE[k]);
          flight.into = into.id || 'shelf';
        }
        say(flight);
      }
    }
    const as = k => (FISH.includes(k) ? 'fish' : k);
    /* what a pot waits for: { has, lacks }, by the last thing that came and is still there; null for an empty one */
    function waits(p) {
      const has = (p.came || Object.keys(p.has || {})).findLast(k => p.has?.[k] > 0);
      return has ? { has, lacks: DISHES.filter(d => d.of.includes(as(has))).map(d => d.of.find(q => q !== as(has))).reverse() } : null;
    }
    /* everything out of a pot that has not become a dish. Returns how many */
    function takeOut(p) {
      let n = 0;
      for (const [k, q] of Object.entries(p.has || {})) if (q) (gain(k, VALUE[k] * q, q), (n += q));
      p.has = {};
      p.came = [];
      return n;
    }
    function earn(k, v) {
      if (!W.free) W.coins += v;
      W.stats.earned = (W.stats.earned || 0) + v;
    }

    /* ---------- by hand: the bag, the chest beside the door, and strength ---------- */
    function add(to, k, n, v) {
      const q = (to[k] ??= { n: 0, v: 0 });
      q.n += n;
      q.v += v;
    }
    /* what comes into his hands: into the bag, or, where nobody plays by hand, sold at once */
    const gain = (k, v, n = 1) => (W.bag ? add(W.bag, k, n, v) : earn(k, v));
    /* from the bag into the chest, and back. Returns how many */
    function shift(from, to, k) {
      const q = from[k];
      if (!q) return 0;
      delete from[k];
      add(to, k, q.n, q.v);
      return q.n;
    }
    const stow = k => shift(W.bag, W.chest, k),
      unstow = k => shift(W.chest, W.bag, k),
      worth = L => Object.values(L).reduce((a, q) => a + q.v, 0);
    function eat(k) {
      const q = W.bag?.[k];
      if (!q || !EAT[k] || W.energy >= ENERGY) return 0;
      q.v -= Math.round(q.v / q.n);
      if (!--q.n) delete W.bag[k];
      const was = W.energy;
      W.energy = Math.min(ENERGY, was + EAT[k]);
      return W.energy - was;
    }
    /* by hand into a machine, a pot, a stall, or the post crates: whatever of the bag fits. Returns how many */
    function give(t) {
      const K = KINDS[t.k];
      let n = 0;
      const list = Object.keys(W.bag || {});
      if (t.k === 'trough') list.sort((a, b) => VALUE[a] - VALUE[b]); // the cheapest first
      if (t.k === 'table') return setTable(t);
      for (const k of list)
        for (let q; (q = W.bag[k]) && t.k !== 'crate' && t.k !== 'hut' && wants(t, k); n++) {
          const v = Math.round(q.v / q.n);
          q.v -= v;
          if (!--q.n) delete W.bag[k];
          if (K.of) arrive(t, k);
          else t.inside.push({ k, v });
        }
      if (n && K.of) cook(t);
      return n;
    }
    /* ---------- guests (N4): in the evening each dish on a long table seats one of them ---------- */
    /* what one pays: half as much again for a dish nobody has had this evening, a tenth more for the others */
    const tip = k => Math.round(VALUE[k] * (W.menu[k] ? 1.1 : 1.5));
    function seat(k) {
      const v = tip(k);
      W.menu[k] = (W.menu[k] || 0) + 1;
      earn('guest', v);
      return v;
    }
    /* one dish out of his bag. Returns what it is worth */
    function dishUp(k) {
      const q = W.bag[k],
        v = Math.round(q.v / q.n);
      q.v -= v;
      if (!--q.n) delete W.bag[k];
      return v;
    }
    /* the dishes in his bag, the best choice first: what is not on the menu yet, then the dearest */
    const servable = (had = W.menu) => MENU.filter(k => W.bag?.[k]?.n > 0).sort((a, b) => !!had[a] - !!had[b] || VALUE[b] - VALUE[a]);
    /* from his bag onto the table, as many different ones as there are */
    function setTable(t) {
      const on = { ...W.menu };
      for (const q of standing().filter(q => q.k === 'table')) for (const g of q.inside) on[g.k] = 1;
      let n = 0;
      for (let k; t.inside.length < room(t) && (k = servable(on)[0]); n++) {
        t.inside.push({ k, v: dishUp(k) });
        on[k] = 1;
      }
      return n;
    }
    /* somebody comes by in the evening, once he has a dish to be known for */
    const caller = () => W.lamps && !W.hosted && W.raft === 'whole' && !W.stage && (Object.keys(W.dishes).length > 0 || servable().length > 0);
    /* out of his hand: once an evening. Returns { k, v } or null */
    function serve() {
      const k = caller() && servable()[0];
      if (!k) return null;
      dishUp(k);
      W.hosted = true;
      const v = seat(k);
      practice('table', 'hand');
      return { k, v };
    }
    /* chairs that are still empty: what the pots beside the table have kept goes there, another dish first */
    function fillUp(t) {
      if (craft('table').lvl < 3) return;
      const pots = [t.c - 1, t.c + width('table')].map(c => at('floor', c, 0)).filter(p => KINDS[p?.k]?.of && p.n);
      for (let free = room(t) - (t.sat || 0) - t.inside.length; free > 0; free--) {
        const L = pots.flatMap(p => Object.keys(p.mix).filter(k => p.mix[k].n && MENU.includes(k)).map(k => ({ p, k, had: twice(t, k) || !!W.menu[k] }))),
          q = L.sort((a, b) => a.had - b.had || VALUE[b.k] - VALUE[a.k])[0];
        if (!q) return;
        const m = q.p.mix[q.k],
          v = Math.round(m.v / m.n);
        m.v -= v;
        q.p.v -= v;
        q.p.n--;
        if (!--m.n) delete q.p.mix[q.k];
        t.inside.push({ k: q.k, v });
        say({ e: 'fly', k: q.k, path: [{ c: q.p.c, row: 'f0' }, { c: t.c + 1, row: 'f0' }], into: t.id });
      }
    }
    /* once the lamps are lit: one guest for every dish, and no more in an evening than there are chairs */
    function dine() {
      if (!W.lamps) return 0;
      let all = 0;
      for (const t of W.things.filter(t => t.k === 'table').sort((a, b) => a.c - b.c)) {
        fillUp(t);
        const ate = t.inside.splice(0, Math.max(0, room(t) - (t.sat || 0))).map(g => ({ k: g.k, v: seat(g.k) }));
        if (!ate.length) continue;
        say({ e: 'dine', id: t.id, from: t.sat || 0, ate });
        t.sat = (t.sat || 0) + ate.length;
        all += ate.length;
        practice('table', 'used');
      }
      return all;
    }
    const light = () => ((W.lamps = true), dine());
    /* ---------- orders (N5): somebody over there wants a few things, and the boat brings them ---------- */
    const lacking = (t, k) => (t.order?.want[k] || 0) - t.inside.filter(g => g.k === k).length,
      size = o => Object.values(o.want).reduce((a, n) => a + n, 0),
      full = t => !!t.order && t.inside.length >= size(t.order);
    /* what this raft can bring forth as it stands now */
    function makes() {
      const has = k => count(k) > 0,
        L = ['radish', 'potato', 'wheat', 'sunflower', 'kelp', 'clam'].filter(has);
      /* where a millstone stands, nobody is asked for the raw grain */
      if (has('mill')) for (const [raw, fine] of [['wheat', 'flour'], ['sunflower', 'oil']]) if (has(raw)) L[L.indexOf(raw)] = fine; // prettier-ignore
      if (has('net')) L.push('bream', 'eel');
      if (has('tree')) L.push('fig');
      if (W.house) L.push('egg');
      if (W.house > 1) L.push('milk');
      if (W.things.some(t => t.k === 'jar' && (t.n || t.inside.length))) L.push('jam'); // only where one is being cooked
      if (has('churn') && W.house) L.push('custard');
      if (has('pot')) L.push(...DISHES.filter(d => d.of.every(q => (q === 'fish' ? has('net') : L.includes(q) || has(q)))).map(d => d.k));
      return L;
    }
    /* the same number gives the same choice, so that what was thought up once is the same after a load */
    const dice = n => {
      const x = Math.sin(++W.asked * 12.9898 + W.day * 78.233) * 43758.5453;
      return Math.floor((x - Math.floor(x)) * n);
    };
    /* jam is worth what the jar is fed with */
    const worthOf = k => (k === 'jam' ? VALUE[count('radish') ? 'radish' : 'potato'] + JAM : k === 'custard' ? 70 : VALUE[k]);
    function think(from, n, i, mat) {
      const a = from[dice(from.length)],
        rest = from.filter(k => k !== a),
        b = rest.length && dice(3) ? rest[dice(rest.length)] : null,
        m = b ? Math.floor(n / 2) : 0,
        want = b ? { [a]: n - m, [b]: m } : { [a]: n },
        worth = Object.entries(want).reduce((s, [k, q]) => s + worthOf(k) * q, 0);
      return { to: PORTS[(i + W.day) % PORTS.length], want, pay: Math.round((worth * ORDERED) / 5) * 5, ...(mat && { mat }) };
    }
    /* what of it rolls past this boom when the lever is pulled */
    function falls(t) {
      if (W.level < 2) return [];
      const F = solve(),
        can = makes(),
        come = W.things.flatMap(q => (drops(q, F) ? [[q.k, q.c]] : q.k === 'net' && craft('net').lvl > 2 && over(q, F) !== undefined ? FISH.map(k => [k, over(q, F)]) : [])),
        past = come.map(([k, c]) => roll(k, 1, c, F, true)).filter(r => r.path.some(p => p.c <= t.c + 1) && r.path.some(p => p.c >= t.c));
      return can.filter(k => past.some(r => r.k === k));
    }
    /* three to choose from: one that fills by itself, a second one this raft can fill, and one that tempts him to change it */
    function offers(t) {
      const can = makes(),
        down = falls(t),
        others = ['radish', 'potato', 'flour', 'oil', 'kelp', 'clam', 'bream', 'egg', 'soup', 'chowder'].filter(k => !can.includes(k)),
        n = room(t),
        L = [];
      for (let i = 0, tries = 0; i < 3 && tries < 40; tries++) {
        const o = think(!i && down.length ? down : i < 2 && can.length ? can : others.length ? others : can, n, i, REWARD[(i + W.day) % 3]),
          key = JSON.stringify(o.want);
        if (L.some(q => JSON.stringify(q.want) === key) && tries < 30) continue;
        L.push(o);
        i++;
      }
      t.offers = L;
      return L;
    }
    const doable = o => Object.keys(o.want).every(k => makes().includes(k));
    /* one of the three. What was loaded for another one goes back into his bag */
    function pickOrder(t, i) {
      const o = t.offers?.[i];
      if (!o || (t.order && t.order === o)) return false;
      dropOrder(t);
      t.order = o;
      return true;
    }
    function dropOrder(t) {
      for (const g of t.inside.splice(0)) gain(g.k, g.v);
      t.order = null;
    }
    /* somebody asks for two things, once a day, as soon as he has picked something of his own */
    function smallOrder() {
      if (W.small || W.trip || W.stage || W.raft !== 'whole' || W.brought === W.day || count('boom') || !(W.stats.picked >= 8)) return null;
      const can = makes().filter(k => k in VALUE);
      return can.length ? (W.small = think(can, 2, 0)) : null;
    }
    const carries = o => !!o && Object.entries(o.want).every(([k, n]) => W.bag?.[k]?.n >= n);
    /* cast off: with every boom that is full, or with the small order out of his bag. The raft comes along, and the works go on */
    function depart(small) {
      if (W.trip) return { no: 'She is under way already.' };
      const load = [];
      if (small) {
        if (!carries(W.small)) return { no: 'Not all of it is in your bag yet.' };
        for (const [k, n] of Object.entries(W.small.want)) for (let i = 0; i < n; i++) dishUp(k);
        load.push({ ...W.small, n: size(W.small), by: 'hand' });
        W.small = null;
        W.brought = W.day;
      } else
        for (const t of W.things.filter(t => t.k === 'boom' && full(t))) {
          load.push({ ...t.order, n: t.inside.length, by: 'boom' });
          Object.assign(t, { inside: [], order: null, offers: [] });
        }
      if (!load.length) return { no: 'Nothing is loaded yet.' };
      W.trip = { left: 1, load, was: W.sail };
      W.sail = true;
      return { trip: W.trip };
    }
    /* so many quarters of a day have gone by under way */
    function voyage(q) {
      if (!W.trip || (W.trip.left -= q) > 1e-9) return null;
      const { load, was } = W.trip;
      W.trip = null;
      W.sail = was;
      let sum = 0;
      for (const o of load) {
        sum += o.pay;
        if (o.mat) W.mats[o.mat] = (W.mats[o.mat] || 0) + 1;
      }
      earn('order', sum);
      W.stats.brought = (W.stats.brought || 0) + load.length;
      for (const t of W.things) if (t.k === 'boom' && !t.order && !t.offers?.length) offers(t);
      const res = { e: 'moored', sum, load };
      say(res);
      for (const o of load) practice('boom', o.by === 'hand' ? 'hand' : 'used'); // and now Tobi may have an idea
      return res;
    }
    /* work asks for strength; false: he is too tired */
    function spend(n) {
      if (!W.bag || W.free) return true;
      if (W.energy < n) return false;
      W.energy -= n;
      return true;
    }
    /* a crop is off its bed. By hand it has to be sown again; otherwise it grows back by itself */
    function picked(t) {
      const n = (KINDS[t.k].gives || 1) * (t.rich ? 2 : 1);
      t.age = 0;
      t.rich = false;
      if (W.bag && !W.auto && KINDS[t.k].bed) t.bare = true;
      return n;
    }
    function sow(t) {
      if (!t.bare) return {};
      if (!spend(1)) return { tired: true };
      t.bare = false;
      return { sown: true };
    }

    /* ---------- building made easy: what fits here, and where something is missing ---------- */
    /* everything that may stand in this column and on this floor now */
    const fits = (c, s, only) =>
      Object.keys(KINDS).filter(k => {
        const K = KINDS[k];
        if (only && !only.includes(k)) return false;
        if (K.layer === 'under' ? s !== -1 : K.layer === 'boards' ? s !== 1 : s < 0) return false;
        return !why(k, Math.max(0, Math.min(COLS - width(k), c - Math.floor((width(k) - 1) / 2))), Math.max(0, s));
      });
    /* the places where water or harvest ends in nothing: { c, s, layer, say, fits }. The first is the one to mend first */
    function gaps() {
      const L = [];
      if (W.raft !== 'whole' || !W.level) return L;
      if (W.stage === 'home') {
        /* this lesson is about the way into the boat, and nothing else */
        for (let c = 25; c < COLS; c++) if (!at('lane', c, 0)) return [{ c, s: 0, layer: 'lane', say: 'On to the boat: her hull has a round hole.', fits: ['gutter'] }];
        return W.things.some(t => t.k === 'pot') ? L : [{ c: 30, s: 0, layer: 'floor', say: 'Under the rail there is room for a pot.', fits: ['pot'] }];
      }
      const F = solve(),
        add = (c, s, layer, say, list) => {
          const can = list.filter(k => fits(c, s).includes(k));
          if (can.length && !L.some(g => g.c === c && g.s === s && g.layer === layer)) L.push({ c, s, layer, say, fits: can });
        },
        lane = (c, s, say) => add(c, s, 'lane', say, ['gutter']),
        dry = (c, s) => {
          const t = at('floor', c, s);
          return t && KINDS[t.k].bed && !wetted(t, F);
        };
      const tanks = W.things.filter(t => t.k === 'tank');
      if (!tanks.length && W.things.some(t => KINDS[t.k].bed)) {
        for (let c = COLS - 2; c >= 0; c--) if (!why('tank', c, 1)) { add(c, 1, 'floor', 'A barrel up here waters both floors.', ['tank']); break; } // prettier-ignore
        if (L.length) return L; // without water nothing else matters
      }
      for (const t of tanks) {
        const both = [t.c - 1, t.c + 2];
        if (!both.some(c => at('lane', c, t.s)) && !(t.s && (at('lane', t.c, 0) || at('lane', t.c + 1, 0)))) lane(both.find(c => dry(c, t.s)) ?? both[1], t.s, 'The barrel is full, but its water has nowhere to go.');
      }
      /* a line that stops beside a dry bed, or just before it goes on */
      const holes = new Set();
      for (const [key, v] of F.fed) {
        const [s, q] = key.split(',').map(Number),
          n = q + v.dir;
        if (at('lane', n, s)) continue;
        if (at('lane', n + v.dir, s) && !L.some(g => g.layer === 'lane' && g.c === n)) (holes.add(n), add(n, s, 'lane', 'The line has a hole here.', ['mill', 'gutter', 'presser']));
        else if (v.by === 'water' && dry(n, s)) lane(n, s, 'The water stops here. The next bed is still dry.');
      }
      if (W.level < 2) return L;
      const up = W.things.filter(t => KINDS[t.k].bed && t.s === 1);
      for (const t of up) if (!drops(t, F)) lane(t.c, 0, F.fed.has('0,' + t.c) || at('lane', t.c, 0) ? '' : 'What falls from up there needs a gutter with water below it.');
      /* ropes no chain lifts */
      const held = new Set(W.things.filter(t => t.k === 'chain').flatMap(below));
      for (const t of W.things) if (KINDS[t.k].layer === 'under' && KINDS[t.k].nights && !held.has(t)) for (const c of [t.c - 1, t.c + 1]) if (!held.size || !at('under', c)) add(c, -1, 'under', 'Nothing lifts this rope yet.', ['chain']);
      if (craft('net').lvl > 2) for (const t of W.things) if (t.k === 'net' && over(t, F) === undefined) lane(t.c + 1, 0, 'What the net lifts needs a gutter to roll in.');
      /* what lands on the bare boards */
      const land = (c, k) => {
        const e = roll(k, 1, c, F, true);
        if (!e.take && !e.hold && !holes.has(e.to)) add(e.to, 0, 'floor', `${KINDS[e.k]?.n || e.k[0].toUpperCase() + e.k.slice(1)} ends up on the deck here.`, ['crate', 'pot', 'jar', 'post', 'stall']);
      };
      for (const t of up) if (drops(t, F)) land(t.c, t.k);
      for (const ch of W.things.filter(t => t.k === 'chain')) {
        const out = chainOut(ch.c);
        for (const k of new Set(below(ch).map(t => t.k))) if (out) land(out.c, k);
        if (!out && below(ch).length) lane(ch.c, 0, 'What the chain lifts needs a gutter to roll in.');
      }
      /* a pot with something in it whose partner grows in the sea, and nothing there yet */
      const all = W.things.some(t => t.k === 'pot') ? ways() : [];
      for (const p of W.things.filter(t => t.k === 'pot')) {
        const come = new Set(all.filter(w => w.end === p.id).map(w => as(w.k)));
        if (DISHES.some(d => d.of.every(q => come.has(q)))) continue;
        for (const [crop, rope] of [['radish', 'kelp'], ['potato', 'clam']]) {
          if (!come.has(crop) || W.things.some(t => t.k === rope)) continue;
          for (let c = COLS - 2; c >= 0; c--) if (at('lane', c + 1, 0) && fits(c, -1).includes(rope) && fits(c + 1, -1).includes('chain')) { add(c, -1, 'under', `The pot has ${crop}. It waits for ${rope}, which grows on a rope down here.`, [rope]); break; } // prettier-ignore
        }
      }
      return L.filter(g => g.say).slice(0, 4);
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
                count1(VALUE[r.k]);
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
    /* ---------- the net and the small hand net (N1): what swims in depends on the hour ---------- */
    const swims = dark => (W.sail ? 'ribbon' : dark ? 'eel' : 'bream');
    /* so many quarters of the day are over. A full net lets the next one swim by */
    function pass(quarters) {
      for (; W.tide < quarters; W.tide++) {
        const k = swims(W.tide > 1);
        for (const t of W.things) if (t.k === 'net' && t.inside.length < room(t)) (t.inside.push({ k, v: VALUE[k] }), say({ e: 'swim', k, id: t.id }));
      }
      if (quarters > 2 && !W.lamps) light();
    }
    /* above which of its three columns there is a gutter in which things roll */
    const over = (t, F) => [t.c + 1, t.c, t.c + 2].find(c => F.fed.has('0,' + c));
    function liftNets(F) {
      let n = 0;
      if (W.level < 2 || craft('net').lvl < 3) return 0;
      for (const t of W.things.filter(t => t.k === 'net' && t.inside.length).sort((a, b) => a.c - b.c)) {
        const c = over(t, F);
        if (c === undefined) continue; // they stay where they are, and he can lift the net by hand
        for (const g of t.inside.splice(0)) {
          n++;
          const res = roll(g.k, g.v, c, F);
          deliver(res, { e: 'fly', k: g.k, net: t.id, path: [{ c: t.c + 1, row: 'u' }, { c, row: 'g0' }, ...res.path] });
        }
        practice('net', 'used');
      }
      return n;
    }
    /* how many nets are worth a pull of the lever now: a full one lets the next fish swim by, and after dark any fish will do */
    function lifts(dark) {
      if (W.level < 2 || craft('net').lvl < 3) return 0;
      const F = solve();
      return W.things.filter(t => t.k === 'net' && t.inside.length >= (dark ? 1 : room(t)) && over(t, F) !== undefined).length;
    }
    /* by hand: everything of the net into the bag. Returns what it was */
    function liftNet(t) {
      const got = t.inside.splice(0);
      for (const g of got) gain(g.k, g.v);
      if (got.length) practice('net', 'used');
      return got.map(g => g.k);
    }
    /* a fish at the edge of the raft, with the small hand net. Returns its kind, or null when that was enough for today */
    function scoop(dark) {
      if (W.scoops >= SCOOPS || W.raft !== 'whole') return null;
      const k = swims(dark);
      W.scoops++;
      gain(k, VALUE[k]);
      practice('net', 'hand');
      return k;
    }
    /* ---------- feeding, the trough, and compost (N3): the garden feeds the animals, and they feed the garden ---------- */
    /* what he would give an animal now: the cheapest crop in his bag */
    const crop = () => FEED.find(k => W.bag?.[k]?.n > 0);
    /* out of his hand, once a day for each animal that was petted. Returns { ate } or {} */
    function feed(level) {
      const k = crop();
      if (!W.animals[level] || W.meals[level] || !k) return {};
      const q = W.bag[k];
      q.v -= Math.round(q.v / q.n);
      if (!--q.n) delete W.bag[k];
      W.meals[level] = 1;
      W.stats.fed = (W.stats.fed || 0) + 1;
      practice('trough', 'hand');
      return { ate: k };
    }
    /* one sack of compost out of his bag into a bed: its next harvest is double */
    function spread(t) {
      const q = W.bag?.compost;
      if (!q || t.rich || !KINDS[t.k].bed) return false;
      q.v -= Math.round(q.v / q.n);
      if (!--q.n) delete W.bag.compost;
      t.rich = true;
      W.stats.spread = (W.stats.spread || 0) + 1;
      return true;
    }
    /* the sacks beside a trough, into his bag */
    function takeSacks(t) {
      const n = t.sacks || 0;
      t.sacks = 0;
      if (n) gain('compost', VALUE.compost * n, n);
      return n;
    }
    /* in the night: whoever was petted goes to the troughs, and eats what is left of two meals */
    function feast() {
      const eats = [];
      if (coop()) for (let i = 1; i <= MEALS; i++) for (let l = 1; l <= Math.min(4, W.house); l++) if (W.animals[l] && (W.meals[l] || 0) < i) eats.push(l);
      for (const t of W.things.filter(t => t.k === 'trough').sort((a, b) => a.c - b.c)) {
        const who = eats.splice(0, t.inside.length),
          ate = t.inside.splice(0, who.length).map(g => g.k);
        if (!who.length) continue;
        t.sacks = (t.sacks || 0) + who.length;
        practice('trough', 'used');
        say({ e: 'feast', id: t.id, who, ate });
      }
    }
    /* the way of one sack from this trough: into the gutter that runs away from it, and from there into the first bed below that has none yet */
    function strews(t, F) {
      const side = [[t.c + width('trough'), 1], [t.c - 1, -1]].find(([c, d]) => F.fed.get('0,' + c)?.by === 'water' && F.fed.get('0,' + c).dir === d); // prettier-ignore
      if (!side || craft('trough').lvl < 3) return null;
      const [c, d] = side,
        path = [],
        from = { c: t.c + 0.5 + d * 0.6, row: 'g0' }; // the loft over the trough
      for (let q = c; at('lane', q, 0) && F.fed.get('0,' + q)?.dir === d; q += d) {
        path.push({ c: q, row: 'g0' });
        const b = at('floor', q, 0);
        if (b && KINDS[b.k].bed && !b.rich) return { from, k: 'compost', v: VALUE.compost, to: q, take: b, bed: true, path: [...path, { c: q, row: 'f0' }] };
      }
      const r = roll('compost', VALUE.compost, c, F);
      return r.take || r.hold ? { ...r, from } : null; // rather than onto the bare deck: it waits beside the trough
    }
    function strew(F) {
      for (const t of W.things.filter(t => t.k === 'trough' && t.sacks))
        for (let res; t.sacks && (res = strews(t, F)); t.sacks--) deliver(res, { e: 'fly', k: 'compost', trough: t.id, path: [res.from, ...res.path] });
    }
    /* can the upper crop in this bed fall? only into a water-fed gutter right below (B2b, 1 and 2) */
    const drops = (t, F) => KINDS[t.k].bed && t.s === 1 && F.fed.get('0,' + t.c)?.by === 'water';
    function fallHarvest(F, max = Infinity) {
      let n = 0;
      if (W.level < 2) return 0;
      const beds = W.things.filter(t => ripe(t) && drops(t, F)).sort((a, b) => F.fed.get('0,' + a.c).dist - F.fed.get('0,' + b.c).dist);
      for (const t of beds.slice(0, max)) {
        W.stats.fell = (W.stats.fell || 0) + 1;
        for (let i = picked(t); i > 0; i--) {
          n++;
          const res = roll(t.k, VALUE[t.k], t.c, F);
          deliver(res, { e: 'fly', k: t.k, path: [{ c: t.c, row: 'f1' }, ...res.path] });
        }
      }
      return n;
    }
    /* one pull: first what comes from below, then what comes from above. What was forgotten falls at night by itself, and that is nobody's pull */
    function lever(night) {
      if (W.level < 2) return 0;
      const F = solve();
      if (night) return liftRopes(F) + fallHarvest(F);
      const before = W.stats.pulls;
      tally = { n: 0, v: 0, pots: new Map() };
      const fell = liftRopes(F) + liftNets(F) + fallHarvest(F);
      /* what came into a pot and still waits there counts as itself; what waited before does not */
      for (const [p, came] of tally.pots) for (const [k, q] of Object.entries(came)) for (let i = Math.min(q, p.has[k]); i > 0; i--) count1(VALUE[k]);
      const { n, v } = tally;
      tally = null;
      W.pulled = null;
      if (!fell) return 0;
      W.stats.pulls = (W.stats.pulls || 0) + 1;
      /* only on his own raft, and not while coins never run out */
      const own = !W.guest && !W.stage && !W.free,
        more = own && v > (W.best?.v || 0);
      W.pulled = { n, v, kind: !more ? '' : W.best ? 'best' : before ? '' : 'first' };
      if (more) W.best = { v, day: W.day };
      return fell;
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

    /* ---------- where a thing comes from and where it goes, for the light that shows it ---------- */
    /* every way on this raft: { k, path, start, end, via }. start, end, and via are numbers of things; end 'shelf' is the shelf in the hold, null the bare deck */
    function ways() {
      const F = solve(),
        L = [],
        lanes = path => path.filter(p => p.row === 'g0').map(p => at('lane', p.c, 0)?.id),
        add = (k, start, head, r, via = []) => L.push({ k: r.k, was: k, start: start.id, path: [...head, ...r.path], end: r.take ? r.take.id : r.hold ? 'shelf' : null, via: [...new Set([...via, ...lanes(r.path)])].filter(Boolean) });
      if (W.level > 1) {
        for (const t of W.things) if (drops(t, F)) add(t.k, t, [{ c: t.c, row: 'f1' }], roll(t.k, 1, t.c, F, true));
        for (const ch of W.things.filter(t => t.k === 'chain')) {
          const out = chainOut(ch.c);
          for (const r of below(ch)) if (out) add(r.k, r, [{ c: r.c, row: 'u' }, { c: ch.c, row: 'u' }, { c: ch.c, row: 'g0' }], roll(r.k, 1, out.c, F, true), [ch.id]);
        }
      }
      if (W.level > 1 && craft('net').lvl > 2)
        for (const t of W.things.filter(q => q.k === 'net')) {
          const c = over(t, F);
          if (c !== undefined) add(swims(W.tide > 1), t, [{ c: t.c + 1, row: 'u' }, { c, row: 'g0' }], roll(swims(W.tide > 1), 1, c, F, true));
        }
      for (const t of W.things.filter(q => q.k === 'trough')) {
        const r = strews(t, F);
        if (r) add('compost', t, [{ c: t.c + 0.5, row: 'f0' }], r);
      }
      for (const t of W.things.filter(q => q.k === 'tree')) {
        const c = [t.c + 1, t.c, t.c + 2].find(c => F.fed.get('0,' + c)?.by === 'water');
        if (c !== undefined) add('fig', t, [{ c, row: 'f1' }], roll('fig', 1, c, F, true));
      }
      const row = t => (inHold(t.c) ? 'h0' : 'f0'),
        mid = t => t.c + (width(t.k) - 1) / 2,
        by = (k, a, b, hand) => L.push({ k, was: k, start: a.id, end: b ? b.id : 'shelf', via: [], hand, path: [{ c: mid(a), row: row(a) }, { c: b ? mid(b) : SHELF, row: row(b || a) }] });
      const laid = W.things.find(t => t.k === 'table');
      for (const p of W.things.filter(t => KINDS[t.k].of)) {
        /* the dishes that can be made of what comes here; where only half of one comes, his bag brings the other */
        const come = new Set(L.filter(w => w.end === p.id).map(w => as(w.k))),
          sure = DISHES.filter(d => d.of.every(q => come.has(q)));
        for (const { k } of sure.length ? sure : DISHES.filter(d => d.of.some(q => come.has(q)))) {
          const b = besidePot(p, k);
          if (b || inHold(p.c)) by(k, p, b);
          else if (laid) by(k, p, laid, true);
        }
      }
      const h = coop(),
        shop = W.things.find(t => t.k === 'post') || stall();
      if (h) for (const t of W.things.filter(q => q.k === 'trough')) by('compost', h, t, true);
      for (const m of W.things.filter(t => KINDS[t.k].holds)) {
        if (h) for (let l = 1; l <= Math.min(4, W.house); l++) if (KINDS[m.k].holds.includes(HOUSE[l].gives)) by(HOUSE[l].gives, h, m, true);
        const makes = m.k === 'jar' ? ['jam'] : KINDS[m.k].holds.filter((q, i) => !i || W.house > 1).map(q => MADE[q][0]);
        for (const k of makes)
          if (inHold(m.c)) by(k, m, null);
          else if (shop) by(k, m, shop, true);
      }
      return L;
    }
    /* what has to do with this thing: { from, to } numbers of things (or 'shelf'), the ways between them, and whom its water reaches */
    function links(t) {
      const near = ways().filter(w => w.start === t.id || w.end === t.id || w.via.includes(t.id)),
        from = new Set(near.filter(w => w.start !== t.id).map(w => w.start)),
        to = new Set(near.filter(w => w.end !== t.id && w.end !== null).map(w => w.end)),
        water = [];
      if (t.k === 'tank' || (KINDS[t.k].bed && !near.length)) {
        const F = solve(),
          tanks = W.things.filter(q => q.k === 'tank').sort((a, b) => Math.abs(a.c - t.c) - Math.abs(b.c - t.c));
        for (const b of t.k === 'tank' ? W.things : [t]) if (wetted(b, F)) water.push(b.id);
        if (t.k !== 'tank' && water.length && tanks[0]) from.add(tanks[0].id);
        if (t.k === 'tank') water.forEach(q => to.add(q));
      }
      return { from: [...from], to: [...to], ways: near, water };
    }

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
      if (!pay(next.price)) return { no: `Not enough coins (${next.price}). Tap your coins to set them.` };
      W.house++;
      return { who: next.who };
    }
    /* a find goes into the machine that wants it, or is sold as it is */
    function into(k) {
      if (k === 'compost') return (gain(k, VALUE[k]), { sold: VALUE[k] });
      const m = W.things.find(t => KINDS[t.k].holds?.includes(k) && t.inside.length < KINDS[t.k].room);
      if (!m) {
        const post = postRoom();
        if (!post) return (gain(k, VALUE[k]), { sold: VALUE[k] });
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
      for (const l of Object.keys(W.meals)) W.finds.push({ k: 'compost', c: h.c + 6 < COLS ? h.c + 6 : h.c - 1 }); // beside the coop
      W.animals = {};
      W.meals = {};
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
      const can = { oil: has('mill') && has('sunflower'), flour: has('mill') && has('wheat'), egg: W.house > 0, fish: has('net') };
      if (has('pot')) list.push(...DISHES.filter(d => d.of.every(q => can[q] ?? has(q))).map(d => d.k).reverse());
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
      const at = { wheel: W.level, house: W.house, stall: W.shop, hut: count('hut') }[k] ?? craft(k).lvl,
        part = k === 'wheel' && at === 5 && PARTS.find(p => !W.parts[p.k]),
        l = part || { wheel: WHEEL, house: HOUSE, stall: STALL, hut: HUT, ...CRAFT }[k][at + 1];
      return l ? { ...l, to: part ? 5 + crates() + 1 : at + 1, part: part ? part.k : null, need: needs(l) } : null;
    }
    const KIND = { house: 'coop', stall: 'stall', hut: 'hut', net: 'net', trough: 'trough', table: 'table', boom: 'boom' };
    /* a building that does not stand yet needs a place */
    const unplaced = k => !!KIND[k] && !(CRAFT[k] ? craft(k).lvl : count(KIND[k]));
    const lacks = l => (W.free ? [] : l.need.map(([m, n]) => [m, n - (W.mats[m] || 0)]).filter(q => q[1] > 0));
    /* one thing to have lived through first: the second wheel comes after a harvest the first one has watered */
    const first = (k, l) => {
      if (!CRAFT[k]) return early(k, l);
      const q = craft(k),
        left = PRACTICE - q.used.length;
      if (W.open || W.guest) return '';
      if (l.to === 1) return q.open ? '' : 'First by hand, on three different days.';
      if (left > 0) return `Use it on ${left} more day${left > 1 ? 's' : ''}.`;
      return l.wheel > W.level ? `This needs the water wheel at level ${l.wheel}.` : '';
    };
    const early = (k, l) => (k === 'wheel' && l.to === 2 && !W.stats.grown && !W.open ? 'First let the wheel water one harvest.' : '');
    function ask(k, col) {
      const l = next(k);
      if (!l) return { no: 'Complete. There is nothing left to build here.' };
      if (W.raft !== 'whole') return { no: 'First the raft has to be whole.' };
      if (W.order) return { no: W.order.done ? 'First pull off the tarp.' : 'Tobi does one job at a time. Sleep, and he is free again.' };
      if (first(k, l)) return { no: first(k, l) };
      if (unplaced(k)) {
        const no = col === undefined ? 'Choose a place first.' : why(KIND[k], col, 0, CRAFT[k] && {});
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
      const rested = o.rests !== undefined && W.shed.find(q => q.id === o.rests); // the machine that made room for it comes back too
      if (rested) restore(rested);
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
        if (o.kind === 'boom') t.offers = [];
      }
      if (o.part) {
        W.parts[o.part] = true;
        if (o.part === 'shaft') W.hook = true;
      } else if (o.k === 'wheel') {
        W.level = o.to;
        for (const [k, n] of Object.entries(GIFTS[o.to] || {})) W.gift[k] = (W.gift[k] || 0) + n;
      } else if (o.k === 'house') W.house = o.to;
      else if (o.k === 'stall') ((W.shop = o.to), (W.want = wanted()));
      else if (CRAFT[o.k]) Object.assign(craft(o.k), { lvl: o.to, used: [], open: true });
      if (o.k === 'boom') for (const t of W.things) if (t.k === 'boom' && !t.order) offers(t); // larger ones now
      water();
      return o;
    }

    /* ---------- a night (B2c, 6): the chain, what was forgotten, growth, then water ---------- */
    function dawn(late) {
      if (W.stage) return; // a lesson knows no night
      if (W.stats.watered) W.stats.slept = 1; // the first lesson is learned
      pass(4); // what swims by while he sleeps
      light(); // and whoever has not eaten yet
      voyage(9); // she is back by morning
      feast();
      W.tide = W.scoops = 0;
      W.menu = {};
      W.hosted = W.lamps = false;
      for (const t of W.things) if (t.sat) t.sat = 0;
      W.day++;
      if (W.raft === 'tobi') makeWhole();
      if (W.order && !W.order.done) {
        W.order.done = true;
        say({ e: 'built', order: W.order });
      }
      W.paid = worth(W.chest);
      if (W.paid) earn('chest', W.paid);
      W.chest = {};
      W.energy = late ? Math.round(ENERGY * 0.75) : ENERGY;
      keeper();
      ship();
      const n = lever(true);
      morning();
      strew(solve());
      offer();
      const F = solve();
      for (const t of W.things) {
        const K = KINDS[t.k];
        if (K.holds && t.inside.length) {
          for (const g of t.inside) {
            const made = t.k === 'jar' ? ['jam', g.v + JAM] : MADE[g.k];
            put(t, ...made);
          }
          t.inside = [];
          if (inHold(t.c)) {
            /* in the hold it goes on to the shelf by itself */
            for (const [k, q] of Object.entries(t.mix)) for (let i = 0; i < q.n; i++) (put(W.pantry, k, Math.round(q.v / q.n)), say({ e: 'fly', k, path: [{ c: t.c, row: 'h0' }, { c: SHELF, row: 'h0' }], into: 'shelf' }));
            Object.assign(t, { n: 0, v: 0, mix: {} });
          }
          continue;
        }
        if (K.bed) {
          if (t.wet && !t.bare && t.age < K.nights && ++t.age === K.nights && wetted(t, F)) W.stats.grown = 1;
          t.wet = false;
        } else if (K.nights && t.age < K.nights) t.age++; // a rope keeps one load, never more
      }
      W.figs = count('tree') ? FRUIT : 0;
      water();
      W.want = wanted();
      /* what nobody chose gives way to other orders, for the raft as it is now */
      for (const t of W.things) if (t.k === 'boom' && !t.order) offers(t);
      if (W.small && !doable(W.small)) W.small = null;
      smallOrder();
      /* an idea for today: only a word, never a lock */
      const have = { 'Water wheel': W.level, 'Animal house': W.house, Stall: W.shop, Hut: count('hut') },
        ideas = (n, list) => list.map((l, i) => l && l.day === W.day && have[n] < i && (i > 1 ? `${n} ${i}` : n)),
        fresh = [...Object.entries(KINDS).filter(([k, K]) => K.day === W.day && !K.tobi && !lock(k) && !count(k)).map(q => q[1].n), ...ideas('Water wheel', WHEEL), ...ideas('Animal house', HOUSE), ...ideas('Stall', STALL), ...ideas('Hut', HUT)].filter(Boolean);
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
      for (const g of t.inside || []) gain(g.k, g.v);
      t.inside = [];
      takeOut(t);
      sell(t);
    }
    /* what a machine has made goes on to the post crates if there are any, else to the stall, and is sold otherwise */
    function gather(t) {
      const shop = stall(),
        post = postRoom() || (shop && shop.inside.length < STALL[W.shop].room && shop),
        room = post === shop ? STALL[W.shop]?.room : limit();
      /* what somebody ordered goes to the boom before anything is sold */
      for (const b of W.things)
        if (b.k === 'boom' && KINDS[t.k].holds)
          while (t.n && lacking(b, t.last) > 0) {
            const v = Math.round(t.v / t.n);
            b.inside.push({ k: t.last, v });
            t.n--;
            t.v -= v;
          }
      if (!t.n || !post || !KINDS[t.k].holds) return { sold: sell(t) };
      while (t.n && post.inside.length < room) {
        const v = Math.round(t.v / t.n);
        post.inside.push({ k: t.last, v });
        t.n--;
        t.v -= v;
      }
      t.mix = t.n ? { [t.last]: { n: t.n, v: t.v } } : {};
      return { posted: post.k };
    }
    /* everything of a crate or a pile, kind by kind. What was kept before the kinds were counted goes by its last one */
    function out(t) {
      const L = Object.entries(t.mix || {});
      if (L.reduce((a, [, q]) => a + q.n, 0) === t.n) L.forEach(([k, q]) => gain(k, q.v, q.n));
      else gain(t.last || t.k, t.v, t.n);
    }
    function sell(t) {
      const v = t.v;
      if (!t.n) return 0;
      out(t);
      t.n = 0;
      t.v = 0;
      t.mix = {};
      return v;
    }
    function take(c) {
      const p = W.piles[c];
      if (!p) return 0;
      delete W.piles[c];
      out(p);
      return p.v;
    }
    /* what lies on the shelf in the hold, into his bag */
    function unshelve() {
      const p = W.pantry;
      if (!p.n) return 0;
      out(p);
      W.pantry = { n: 0, v: 0, mix: {} };
      return p.v;
    }
    function tend(t) {
      const K = KINDS[t.k];
      if (ripe(t)) {
        const n = picked(t);
        W.stats.picked = (W.stats.picked || 0) + 1;
        gain(t.k, VALUE[t.k] * n, n);
        return { got: VALUE[t.k] * n, n };
      }
      if (t.bare) return sow(t);
      if (K.bed && !t.wet) {
        if (!spend(1)) return { tired: true };
        t.wet = true;
        W.stats.watered = (W.stats.watered || 0) + 1;
        return { wet: true };
      }
      if (K.bed && spread(t)) return { spread: true };
      return {};
    }

    /* ---------- the wheel ---------- */
    function upgrade() {
      const next = WHEEL[W.level + 1];
      if (!next) return { no: 'The wheel is complete.' };
      if (W.raft !== 'whole') return { no: 'First the raft has to be whole.' };
      if (!pay(next.price)) return { no: `Not enough coins (${next.price}). Tap your coins to set them.` };
      W.level++;
      water();
      return {};
    }
    function buyPart() {
      const next = PARTS.find(p => !W.parts[p.k]);
      if (!next) return { no: 'The Great Wheel is complete.' };
      if (W.level < 5) return { no: 'The Great Wheel is built on a level 5 wheel.' };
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

    const KEEP = ['coins', 'free', 'level', 'parts', 'hook', 'sail', 'off', 'day', 'things', 'piles', 'seq', 'figs', 'stats', 'open', 'raft', 'cleared', 'tugs', 'house', 'animals', 'hearts', 'egg', 'finds', 'hutName', 'shop', 'want', 'mats', 'gift', 'order', 'bag', 'chest', 'energy', 'pantry', 'dishes', 'guest', 'layouts', 'shed', 'best', 'craft', 'tide', 'scoops', 'meals', 'offered', 'menu', 'hosted', 'lamps', 'trip', 'small', 'brought', 'asked'];
    const save = () => JSON.parse(JSON.stringify(Object.fromEntries(KEEP.map(k => [k, W[k]]))));
    const load = s => {
      for (const k of KEEP) if (s[k] !== undefined) W[k] = JSON.parse(JSON.stringify(s[k]));
      /* there used to be a pot for each dish: both are the one pot now, where they stood and with what was in them. The dishes keep their names */
      for (const t of W.things) if (t.k === 'soup' || t.k === 'chowder') ((t.last ??= t.k), (t.dish = t.k), (t.k = 'pot'));
      for (const k of ['soup', 'chowder']) if (W.gift[k] !== undefined) ((W.gift.pot = (W.gift.pot || 0) + W.gift[k]), delete W.gift[k]);
      W.things = W.things.filter(t => KINDS[t.k]);
      if (s.dishes === undefined) W.dishes = Object.fromEntries(DISHES.filter(d => W.stats[d.k]).map(d => [d.k, true]));
      if (s.guest === undefined) W.guest = false;
      if (!s.layouts) W.layouts = [null, null, null]; // kept before there were arrangements
      if (!s.shed) W.shed = [];
      if (!s.best) W.best = null;
      if (!s.craft) Object.assign(W, { craft: {}, tide: 0, scoops: 0 }); // kept before the machines of the ways to live
      if (!s.meals) Object.assign(W, { meals: {}, offered: 0 });
      if (!s.menu) Object.assign(W, { menu: {}, hosted: false, lamps: false });
      if (s.best === undefined && W.stats.fell) W.stats.pulls ??= 1; // kept before pulls were counted: his first is long past
      if (s.shop === undefined) W.shop = count('stall') ? 2 : 0; // kept before the stall had levels
      W.events = [];
    };
    return Object.assign(W, { craftOf: craft, room, standing, pass, swims, liftNet, lifts, scoop, tip, servable, caller, serve, dine, light, makes, falls, offers, doable, pickOrder, dropOrder, lacking, size, full, smallOrder, carries, depart, voyage, crop, feed, spread, takeSacks, strews, rest, gaps, fits, give, stow, unstow, worth, eat, wanted, next, unplaced, lacks, ask, cancel, unveil, drip, below, chainOut, gather, lit, limit, open4, crates, lock, first, links, ways, waits, takeOut, unshelve, lumps, loose, clear, makeWhole, pet, upgradeHouse, collect, findEgg, customer, empty, coop, at, boards, count, why, place, remove, restore, shelve, layoutNo, keepLayout, nameLayout, useLayout, move, solve, water, roll, drops, ripe, lever, waiting, hooked, dawn, fruit, sell, take, tend, upgrade, buyPart, power, save, load });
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
    ['pot', 20, 0],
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
    ...row('gutter', 19, 0, 9),
    ...row('potato', 20, 0, 6),
    ['crate', 26, 0],
    ['pot', 30, 0],
    ...row('kelp', 18, 0, 3),
    ['chain', 21, 0],
  ];
  const BIG = [
    /* one board less than the small raft: the fig tree grows up through that gap */
    ...SMALL.filter(q => q[0] !== 'boards' || q[1] !== 8),
    ...row('boards', 0, 1, 2),
    ['tank', 1, 1],
    ...row('gutter', 3, 1, 4),
    ...row('wheat', 3, 1, 4),
    ...row('gutter', 2, 0, 5),
    ['mill', 7, 0],
    ...row('gutter', 8, 0, 2),
    ['presser', 10, 0],
    /* in the open, beside the upper floor and not behind it */
    ['tree', 8, 0],
    ['post', 11, 0],
    ['coop', 22, 0],
    ['churn', 0, 0],
    ['jar', 1, 0],
  ];
  /* rafts of the middle and the end of the game, each living from something else. `steps` say how it works, in the order one sees it */
  // prettier-ignore
  const RAFTS = [
    {
      id: 'grower', when: 'Ways', n: 'Grower', day: 50, level: 3, house: 4, shop: 3, x: 4,
      line: 'The garden feeds the animals, and they feed the garden.',
      steps: ['Pull the lever: the wheat falls and rolls into the two troughs. Then pet the animals.', 'Sleep. Whoever you petted eats, and leaves compost. The sacks roll into the beds behind the troughs.', 'A bed with straw on it gives twice as much, once. Carry what is left over to the beds of your choice.'],
      list: [
        ['coop', 0, 0], ...row('boards', 9, 1, 3), ['tank', 14, 1], ...row('gutter', 9, 1, 5), ...row('wheat', 11, 1, 3), ...row('gutter', 16, 1, 5), ...row('wheat', 16, 1, 3),
        ...row('gutter', 11, 0, 8), ['trough', 9, 0], ['trough', 19, 0], ...row('gutter', 6, 0, 3), ...row('potato', 6, 0, 3), ...row('gutter', 21, 0, 7), ...row('potato', 21, 0, 7),
        ['churn', 11, 0], ['soap', 12, 0], ['loom', 13, 0], ['stall', 14, 0], ['crate', 17, 0],
      ],
      stall: ['custard', 'butter', 'soap', 'cloth'],
      hint: 'Tap the animals to pet them.',
    },
    {
      id: 'angler', when: 'Ways', n: 'Angler', day: 50, level: 3, house: 0, x: 7,
      line: 'Two nets under the raft. The hour decides what swims in.',
      steps: ['Look into the nets: bream by day, eel after dark, ribbon fish while you sail. A full net lets the next one swim by.', 'Pull the lever at noon and once more after dark. The fish drop into the gutter and roll to the pot.', 'A potato and any fish become a stew. What the pot does not want ends in the crate.'],
      list: [
        ...row('boards', 8, 1, 3), ['tank', 8, 1], ...row('gutter', 10, 1, 10), ...row('potato', 10, 1, 10),
        ...row('gutter', 8, 0, 13), ['pot', 21, 0], ['crate', 22, 0], ...row('potato', 14, 0, 6),
        ['net', 10, 0], ['net', 14, 0], ['clam', 18, 0], ['chain', 19, 0], ['clam', 20, 0],
      ],
    },
    {
      id: 'cook', when: 'Ways', n: 'Cook', day: 64, level: 4, house: 0, x: 7,
      line: 'Two pots, one long table. Every evening somebody sits down.',
      steps: ['Pull the lever. The left pot makes radish soup and chowder, the right one golden potatoes, and one of each lands on the table.', 'Wait until the lamps are lit. Every dish seats one guest, and a dish nobody else is having pays half as much again.', 'What a pot has left waits for tomorrow. Sow something else, and the menu changes.'],
      list: [
        ...row('boards', 4, 1, 6), ['tank', 4, 1], ...row('gutter', 6, 1, 7), ...row('radish', 6, 1, 2), ...row('potato', 8, 1, 5), ['tank', 25, 1], ...row('gutter', 18, 1, 7), ...row('sunflower', 18, 1, 2), ...row('potato', 20, 1, 5),
        ...row('gutter', 5, 0, 8), ['pot', 13, 0], ['table', 14, 0], ['pot', 17, 0], ['mill', 18, 0], ...row('gutter', 19, 0, 7),
        ...row('potato', 6, 0, 6), ['crate', 12, 0], ['crate', 18, 0], ...row('potato', 19, 0, 6), ['clam', 8, 0], ['chain', 9, 0], ['kelp', 10, 0],
      ],
    },
    {
      id: 'trader', when: 'Ways', n: 'Trader', day: 64, level: 4, house: 0, x: 6,
      line: 'Two booms, and three towns that ask for things.',
      steps: ['Tap a boom. Three orders: pick one that this raft can fill. Its picture goes up on the flag.', 'Pull the lever. The boom takes only what was ordered, and all the rest rolls on to the pot and the crate.', 'When it is full, sail it over. An order pays more than half as much again, and brings glass, copper, or stone home.'],
      list: [
        ...row('boards', 2, 1, 4), ['tank', 2, 1], ...row('gutter', 4, 1, 11), ...row('wheat', 4, 1, 3), ...row('potato', 7, 1, 8),
        ['clam', 4, 0], ['chain', 5, 0], ['clam', 6, 0], ['chain', 7, 0], ['clam', 8, 0],
        ...row('gutter', 3, 0, 13), ['mill', 16, 0], ...row('gutter', 17, 0, 5), ...row('potato', 3, 0, 12), ['boom', 17, 0], ['boom', 20, 0], ['pot', 22, 0], ['crate', 23, 0],
      ],
      hint: 'Tap a boom and pick an order.',
    },
    {
      id: 'trader-angler', when: 'Ways', n: 'Trader and Angler', day: 64, level: 4, house: 0, x: 6,
      line: 'What swims in is asked for on the other side.',
      steps: ['Tap the boom and look at the orders. Fish, stew, oil: this raft can bring them all.', 'Pull the lever by day and once more after dark. What was ordered goes into the net of the boom, the rest meets in the pot.', 'A pot beside the boom hands over its dishes by itself, if somebody ordered them.'],
      list: [
        ...row('boards', 2, 1, 4), ['tank', 2, 1], ...row('gutter', 4, 1, 11), ...row('sunflower', 4, 1, 2), ...row('potato', 6, 1, 9),
        ...row('gutter', 3, 0, 13), ['mill', 16, 0], ...row('gutter', 17, 0, 4), ...row('potato', 5, 0, 8), ['net', 8, 0], ['boom', 17, 0], ['pot', 21, 0], ['crate', 22, 0],
      ],
      hint: 'Tap the boom and pick an order.',
    },
    {
      id: 'trader-grower', when: 'Ways', n: 'Trader and Grower', day: 64, level: 4, house: 4, shop: 3, x: 4,
      line: 'The animals eat on one side, and the harvest sails away on the other.',
      steps: ['Pull the lever. To the left the wheat rolls into the trough, to the right the potatoes roll to the boom.', 'Eggs and milk can be ordered too. Carry them from your bag to the boom.', 'Pet the animals before you sleep. The compost makes the beds on the left give twice.'],
      list: [
        ['coop', 0, 0], ...row('boards', 9, 1, 4), ['tank', 14, 1], ...row('gutter', 9, 1, 5), ...row('wheat', 11, 1, 3), ...row('gutter', 16, 1, 8), ...row('potato', 16, 1, 8),
        ...row('gutter', 11, 0, 16), ['trough', 9, 0], ...row('gutter', 6, 0, 3), ...row('potato', 6, 0, 3), ...row('potato', 17, 0, 5), ['churn', 11, 0], ['stall', 13, 0], ['boom', 25, 0], ['crate', 27, 0],
      ],
      stall: ['custard', 'butter'],
      hint: 'Tap the boom and pick an order.',
    },
    {
      id: 'trader-cook', when: 'Ways', n: 'Trader and Cook', day: 64, level: 4, house: 0, x: 6,
      line: 'One pot between a boom and a table.',
      steps: ['The pot stands between the two. What was ordered goes to the boom, and the rest of the dishes to the table.', 'Pick an order of dishes for the most coins, or of crops for the quickest voyage.', 'In the evening the lamps are lit, and whoever finds a dish on the table sits down.'],
      list: [
        ...row('boards', 2, 1, 4), ['tank', 2, 1], ...row('gutter', 4, 1, 11), ...row('sunflower', 4, 1, 2), ...row('radish', 6, 1, 2), ...row('potato', 8, 1, 7),
        ...row('gutter', 3, 0, 13), ['mill', 16, 0], ...row('gutter', 17, 0, 3), ...row('potato', 3, 0, 12), ['kelp', 5, 0], ['chain', 6, 0], ['clam', 7, 0], ['boom', 17, 0], ['pot', 20, 0], ['table', 21, 0], ['crate', 24, 0],
      ],
      hint: 'Tap the boom and pick an order.',
    },
    {
      id: 'cook-angler', when: 'Ways', n: 'Cook and Angler', day: 64, level: 4, house: 0, x: 7,
      line: 'What swims in decides what is on the table.',
      steps: ['Pull the lever by day: the fish meet the potatoes, and the left pot makes a stew.', 'Stew, soup, and golden potatoes: three guests, three dishes, and each pays half as much again.', 'Pull once more after dark. That fish waits in the pot for the next potatoes.'],
      list: [
        ...row('boards', 4, 1, 6), ['tank', 4, 1], ...row('gutter', 6, 1, 4), ...row('radish', 6, 1, 2), ...row('potato', 8, 1, 2), ['tank', 25, 1], ...row('gutter', 18, 1, 7), ...row('potato', 18, 1, 3), ...row('sunflower', 21, 1, 2),
        ...row('gutter', 5, 0, 8), ['pot', 13, 0], ['table', 14, 0], ['pot', 17, 0], ['mill', 18, 0], ...row('gutter', 19, 0, 7),
        ...row('potato', 6, 0, 6), ['crate', 12, 0], ['crate', 18, 0], ...row('potato', 19, 0, 6), ['kelp', 7, 0], ['chain', 8, 0], ['net', 9, 0],
      ],
    },
    {
      id: 'cook-grower', when: 'Ways', n: 'Grower and Cook', day: 64, level: 4, house: 3, x: 6,
      line: 'The garden feeds the animals and the table.',
      steps: ['Pull the lever. On the left the wheat rolls into the trough; on the right it becomes flour for the pot.', 'Pet the animals. An egg you do not find rolls into the pot at night, and becomes pancakes.', 'In the morning carry the compost to the potatoes. In the evening look who sits down.'],
      list: [
        ...row('boards', 0, 1, 2), ['tank', 0, 1], ...row('gutter', 2, 1, 3), ...row('wheat', 2, 1, 3), ...row('gutter', 1, 0, 4), ...row('potato', 1, 0, 4), ['trough', 5, 0], ['crate', 7, 0], ['coop', 8, 0],
        ...row('boards', 12, 1, 4), ['tank', 13, 1], ...row('gutter', 15, 1, 3), ...row('wheat', 15, 1, 2), ['radish', 17, 1], ...row('gutter', 14, 0, 3), ['mill', 17, 0], ...row('potato', 14, 0, 3), ['crate', 17, 0],
        ['pot', 18, 0], ['table', 19, 0], ['pot', 22, 0], ['mill', 23, 0], ...row('gutter', 24, 0, 3), ['tank', 26, 1], ...row('gutter', 23, 1, 3), ...row('potato', 23, 1, 2), ['sunflower', 25, 1], ['crate', 23, 0], ...row('potato', 24, 0, 3), ['kelp', 16, 0], ['chain', 17, 0],
      ],
      hint: 'Tap the animals to pet them.',
    },
    {
      id: 'grower-angler', when: 'Ways', n: 'Grower and Angler', day: 50, level: 3, house: 2, shop: 3, x: 4,
      line: 'The garden feeds the animals on one side, and meets the fish on the other.',
      steps: ['One barrel in the middle. To the left the wheat rolls into the trough, to the right the potatoes roll into the pot.', 'The net gives fish to the potatoes. Pull the lever once by day and once after dark.', 'Pet the animals before you sleep. What they leave feeds the beds on the left. The three beds beside the boat want your watering can.'],
      list: [
        ['coop', 0, 0], ...row('boards', 9, 1, 3), ['tank', 14, 1], ...row('gutter', 9, 1, 5), ...row('wheat', 11, 1, 3), ...row('gutter', 16, 1, 5), ...row('potato', 16, 1, 5),
        ...row('gutter', 11, 0, 10), ['trough', 9, 0], ...row('gutter', 6, 0, 3), ...row('potato', 6, 0, 3), ['pot', 21, 0], ['crate', 22, 0], ['net', 16, 0],
        ['churn', 11, 0], ['stall', 13, 0], ...row('potato', 16, 0, 5), ...row('potato', 23, 0, 3),
      ],
      stall: ['custard', 'butter'],
      hint: 'Tap the animals to pet them.',
    },
    {
      id: 'garden', when: 'Early', n: 'By hand', day: 6, level: 0, house: 0,
      line: 'Eight beds and you. No machines yet.',
      steps: ['Tap one bed: you work along the whole row. Ripe ones come up first.', 'Tap again to sow the bare beds, and once more to water them.', 'Carry the bag to the chest beside the door. Sleep, and it is paid in the morning.'],
      list: [...row('radish', 16, 0, 4), ...row('potato', 20, 0, 4), ['crate', 25, 0]],
      hint: 'Tap a ripe bed.',
    },
    {
      id: 'spring', when: 'Early', n: 'First water', day: 9, level: 1, house: 0,
      line: 'One barrel and three gutters, all a first wheel can feed.',
      steps: ['The wheel fills the barrel. Its water pours down into the lower line.', 'The beds under the gutters are wet every morning, all by themselves.', 'The others still want your can. Press Build and see what one more gutter would ask for.'],
      list: [...row('boards', 14, 1, 1), ['tank', 16, 1], ...row('gutter', 17, 0, 3), ...row('radish', 17, 0, 3), ...row('potato', 20, 0, 4)],
      hint: 'Tap a ripe bed.',
    },
    {
      id: 'first', when: 'Early', n: 'First machine', day: 11, level: 2, house: 0, list: BESIDE,
      line: 'Radishes fall into the soup, down in your boat.',
      steps: ['The wheel pumps water into the barrel, and the barrel waters both floors.', 'Pull the lever: the radishes drop into the gutter and the chain lifts the kelp. Both roll into the boat.', 'In her hold a pot makes soup of them, and it lands on the shelf. Tap the shelf to take it.'],
    },
    {
      id: 'kitchens', when: 'Middle', n: 'Two kitchens', day: 24, level: 2, house: 1, right: 1,
      line: 'One barrel in the middle, a pot at either end.',
      steps: ['One barrel in the middle: its water runs left and right.', 'Pull the lever. Radishes roll right and meet kelp: soup. Potatoes roll left and meet clams: chowder.', 'What a pot cannot use hops into the crate behind it. The beds below are watered too; pick them by hand.'],
      list: [
        ...row('boards', 12, 1, 3), ['tank', 18, 1],
        ...row('gutter', 13, 1, 5), ...row('potato', 13, 1, 5), ...row('gutter', 20, 1, 4), ...row('radish', 20, 1, 4),
        ...row('gutter', 13, 0, 6), ...row('gutter', 19, 0, 6),
        ['pot', 12, 0], ['crate', 11, 0], ['pot', 25, 0], ['crate', 26, 0],
        ...row('clam', 13, 0, 2), ['chain', 15, 0], ...row('clam', 16, 0, 2), ...row('kelp', 19, 0, 2), ['chain', 21, 0],
        ...row('radish', 13, 0, 5), ...row('potato', 19, 0, 6), ['coop', 2, 0], ['churn', 9, 0], ['jar', 10, 0],
      ],
    },
    {
      id: 'jam', when: 'Middle', n: 'Jam street', day: 26, level: 2, house: 1, shop: 1, right: 0,
      line: 'Two jars, one at each end of the line.',
      steps: ['Pull the lever. Three radishes roll left, three potatoes roll right, and each fills a jar.', 'The jars work overnight. In the morning, tap one: the jam goes straight onto the stall.', 'People buy it one by one. What falls short, you can put into a jar by hand from your bag.'],
      list: [
        ...row('boards', 12, 1, 3), ['tank', 17, 1], ...row('gutter', 14, 1, 3), ...row('radish', 14, 1, 3), ...row('gutter', 19, 1, 3), ...row('potato', 19, 1, 3),
        ...row('gutter', 13, 0, 10), ['jar', 12, 0], ['jar', 23, 0], ['stall', 24, 0], ...row('potato', 13, 0, 5), ...row('radish', 18, 0, 5), ['coop', 2, 0], ['churn', 9, 0],
      ],
      stall: ['jam', 'custard'],
    },
    {
      id: 'sea', when: 'Middle', n: 'Sea garden', day: 26, level: 2, house: 0, shop: 1,
      line: 'No upper floor: the harvest comes from below.',
      steps: ['Six ropes hang under the raft. Two chains lift them when the lever is pulled.', 'Kelp rolls left into the crate. Clams roll right, onto the stall.', 'The beds in the middle are for you: put potatoes from your bag into the pot, and it cooks chowder.'],
      list: [
        ['tank', 15, 0], ...row('gutter', 10, 0, 5), ['crate', 9, 0], ...row('gutter', 17, 0, 6), ['pot', 23, 0], ['stall', 24, 0],
        ...row('kelp', 11, 0, 1), ['chain', 12, 0], ...row('kelp', 13, 0, 2), ['chain', 18, 0], ...row('clam', 19, 0, 3), ...row('potato', 10, 0, 5), ...row('radish', 17, 0, 6),
      ],
      hint: 'Tap the barrel: its lever lifts the chains.',
    },
    {
      id: 'mill', when: 'Middle', n: 'Mill and stall', day: 45, level: 3, house: 2, shop: 3, right: 1,
      line: 'Wheat becomes flour on its way to the stall.',
      steps: ['Pull the lever. On the right, wheat rolls through the millstone and comes out as flour.', 'The gutter ends in the stall. People come by, buy one thing at a time, and pay 15 % more.', 'Barrel, chain, and millstone are all a level 3 wheel can turn. One more machine, and everything slows down.'],
      list: [
        ...row('boards', 12, 1, 3), ['tank', 18, 1],
        ...row('gutter', 13, 1, 5), ...row('potato', 13, 1, 5), ...row('gutter', 20, 1, 4), ...row('wheat', 20, 1, 4),
        ...row('gutter', 13, 0, 11), ['mill', 24, 0], ['stall', 25, 0], ['pot', 12, 0], ['crate', 11, 0],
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
      steps: ['One barrel at the far end. Its water runs the whole raft, on both floors.', 'Pull the lever, then follow the harvest: wheat turns to flour on the way, and kelp joins in the middle.', 'All of it rolls into your boat. In the hold one pot makes soup and golden potatoes. The jar and the shelf take the rest.'],
      list: [
        ...row('boards', 0, 1, 7), ['tank', 0, 1], ...row('gutter', 2, 1, 24),
        ...row('wheat', 2, 1, 6), ...row('sunflower', 8, 1, 4), ...row('potato', 12, 1, 7), ...row('radish', 19, 1, 7),
        ...row('gutter', 1, 0, 12), ['mill', 13, 0], ...row('gutter', 14, 0, 14), ['pot', 29, 0], ['jar', 31, 0],
        ...row('kelp', 16, 0, 3), ['chain', 19, 0], ...row('kelp', 20, 0, 2),
        ...row('potato', 2, 0, 5), ...row('sunflower', 7, 0, 5), ...row('radish', 12, 0, 5), ...row('potato', 17, 0, 9), ['crate', 27, 0],
      ],
    },
    {
      id: 'twin', when: 'Late', n: 'Two rivers', day: 108, level: 5, parts: 2, house: 0, x: 0,
      line: 'Two barrels back to back, and a mill at either end.',
      steps: ['Two barrels stand back to back upstairs, so one line runs left and one runs right.', 'The hook lets wheat fall on the left: it becomes flour and leaves in the post crates.', 'On the right, sunflowers become oil and wait in a plain crate. Kelp joins them halfway.'],
      list: [
        ['post', 0, 0], ['gutter', 2, 0], ['mill', 3, 0], ...row('gutter', 4, 0, 10), ...row('boards', 4, 1, 5), ['tank', 12, 1], ['tank', 14, 1], ...row('gutter', 4, 1, 8), ...row('wheat', 4, 1, 8),
        ...row('gutter', 16, 1, 8), ...row('sunflower', 16, 1, 8), ...row('gutter', 14, 0, 10), ['mill', 24, 0], ['crate', 25, 0], ...row('kelp', 16, 0, 2), ['chain', 18, 0], ...row('kelp', 19, 0, 3),
        ...row('potato', 2, 0, 11), ...row('radish', 14, 0, 10),
      ],
    },
    {
      id: 'home', when: 'Late', n: 'A quiet home', day: 91, level: 5, house: 5, x: 0,
      line: 'A hut, flowers, and animals. Hardly a machine.',
      steps: ['Not everybody wants a factory. Here one barrel waters the flowers, and that is all.', 'Pet the animals, gather what they left, and pick what you like.', 'It earns the least of all late rafts, and it is just as right.'],
      list: [
        ['hut', 0, 0], ['coop', 8, 0], ['churn', 14, 0], ['soap', 15, 0], ['loom', 16, 0], ['tank', 17, 0], ...row('gutter', 19, 0, 8), ...row('sunflower', 19, 0, 4), ...row('wheat', 23, 0, 2), ...row('radish', 25, 0, 2),
      ],
      hint: 'Tap the animals to pet them.',
    },
    {
      id: 'blank', when: 'Free', n: 'Open field', day: 110, level: 5, parts: 4, house: 0, x: 0, free: true,
      line: 'An empty raft, every piece, and coins without end.',
      steps: ['Everything is open here. Press Build and put down whatever you like.', 'Press “Try it” while you build: everything ripens for a moment, and you see where it goes.', 'A plus on the raft shows where water or harvest still ends in nothing.'],
      list: [], hint: 'Press Build, and try anything.',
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
        ['coop', 0, 0], ...row('gutter', 6, 0, 2), ['post', 8, 0], ['pot', 10, 0], ['churn', 6, 0], ['jar', 7, 0],
        ...row('boards', 12, 1, 4), ['tank', 20, 1], ...row('gutter', 12, 1, 8), ...row('radish', 12, 1, 4), ...row('wheat', 16, 1, 4), ...row('gutter', 22, 1, 4), ...row('potato', 22, 1, 4),
        ['gutter', 11, 0], ['mill', 12, 0], ...row('gutter', 13, 0, 8), ...row('gutter', 21, 0, 5), ['pot', 26, 0], ['crate', 27, 0],
        ...row('kelp', 12, 0, 2), ['chain', 14, 0], ...row('kelp', 15, 0, 2), ...row('clam', 19, 0, 2), ['chain', 21, 0],
        ...row('potato', 12, 0, 8), ...row('radish', 20, 0, 6),
      ],
    },
    {
      id: 'biggest', when: 'Late', n: 'Everything at once', day: 110, level: 5, parts: 4, house: 1, x: 0, list: BIG,
      line: 'Every machine on one raft.',
      steps: ['The hook lets everything fall by itself, one after the other, all day.', 'Wheat and figs go left to right through millstone and presser into the post crates.', 'Radish and kelp still meet in the cooking pot on the right.'],
    },
  ];
  /* small puzzles that teach by building: a raft with one thing missing, a few pieces, and one wish. Each adds one idea to the one before */
  // prettier-ignore
  const LESSONS = [
    {
      id: 'water', n: 'Water', level: 1, x: 12, give: { gutter: 3 },
      goal: 'Bring water to the three dry beds.',
      steps: ['Put a gutter over the first dry bed, right beside the barrel.', 'Go on, one over every bed.'],
      after: 'Water runs away from the barrel, as far as the gutter goes. These beds never ask for a can again.',
      list: [['tank', 14, 0], ...row('radish', 16, 0, 3)],
      won: q => q.thirsty === 0,
    },
    {
      id: 'floors', n: 'Two floors', level: 2, x: 12, give: { tank: 1, gutter: 10 },
      goal: 'One barrel, six beds, two floors.',
      steps: ['Water falls down, but never climbs. So where does the barrel go?', 'Upstairs, beside the beds. Then gutters over both rows.'],
      after: 'A barrel upstairs fills its own floor and the line below it.',
      list: [...row('boards', 13, 1, 2), ...row('radish', 16, 1, 3), ...row('potato', 16, 0, 3)],
      won: q => q.thirsty === 0,
    },
    {
      id: 'fall', n: 'Let it fall', level: 2, x: 12, give: { crate: 1 },
      goal: 'Catch the harvest that falls from upstairs.',
      steps: ['Follow the orange line. Where does it end?', 'Set the crate right there, where the lower gutter ends.'],
      after: 'What is ripe upstairs drops into the gutter below, and rolls the way the water runs.',
      list: [...row('boards', 13, 1, 2), ['tank', 13, 1], ...row('gutter', 15, 1, 4), ...row('radish', 15, 1, 4), ...row('gutter', 14, 0, 6)],
      won: q => q.lost === 0 && q.got.radish >= 4,
    },
    {
      id: 'soup', n: 'First soup', level: 2, x: 12, give: { pot: 1, chain: 1, kelp: 1 },
      goal: 'Cook soup: a radish and a kelp in one pot.',
      steps: ['The pot goes where the gutter ends.', 'Kelp grows on ropes under the raft. A chain beside it lifts it into the gutter.'],
      after: 'Two ways meet in one gutter, and the pot takes what it needs. The crate behind it takes the rest.',
      list: [...row('boards', 13, 1, 2), ['tank', 13, 1], ...row('gutter', 15, 1, 4), ...row('radish', 15, 1, 4), ...row('gutter', 13, 0, 7), ['crate', 21, 0]],
      won: q => q.got.soup >= 1,
    },
    {
      id: 'home', n: 'Into the boat', level: 2, x: 19, give: { gutter: 3, pot: 1 },
      goal: 'Cook the soup in the hold, the room under the deck.',
      steps: ['See the round hole in the hull? A gutter that reaches the boat runs right in.', 'The pot goes inside, under the rail. What it does not want lands on the shelf.'],
      after: 'The harvest comes home by itself. The hold is the cool room under the deck: pots and jars fit in, and the shelf keeps what they make.',
      list: [...row('boards', 17, 1, 2), ['tank', 17, 1], ...row('gutter', 19, 1, 4), ...row('radish', 19, 1, 4), ...row('gutter', 18, 0, 7), ['chain', 18, 0], ...row('kelp', 19, 0, 2)],
      won: q => q.got.soup >= 1 && q.lost === 0 && q.to.things.some(t => t.k === 'pot' && inHold(t.c)),
    },
    {
      id: 'flour', n: 'On the way', level: 3, x: 12, give: { mill: 1, crate: 1 },
      goal: 'Turn all the wheat into flour before it lands.',
      steps: ['A millstone sits in the gutter line itself, not on the floor.', 'There is one gap in the line. The crate still belongs at the end.'],
      after: 'What rolls through a machine comes out as something dearer.',
      list: [...row('boards', 13, 1, 2), ['tank', 13, 1], ...row('gutter', 15, 1, 4), ...row('wheat', 15, 1, 4), ...row('gutter', 14, 0, 5), ['gutter', 20, 0]],
      won: q => q.got.flour >= 4 && !q.got.wheat && q.lost === 0,
    },
    {
      id: 'both', n: 'Two kitchens', level: 2, x: 11, give: { pot: 2, chain: 2, crate: 2 },
      goal: 'One pull: soup on one side, chowder on the other.',
      steps: ['Radish and kelp become soup, potato and clam become chowder. Which way does each roll?', 'A pot at each end, a chain beside each pair of ropes, and a crate behind each pot.'],
      after: 'That is the whole art: a source, a way, and somewhere to land. From here on it is your raft.',
      list: [...row('boards', 11, 1, 3), ['tank', 16, 1], ...row('gutter', 12, 1, 4), ...row('potato', 12, 1, 4), ...row('gutter', 18, 1, 3), ...row('radish', 18, 1, 3), ...row('gutter', 12, 0, 9), ...row('clam', 12, 0, 2), ...row('kelp', 18, 0, 2)],
      won: q => q.got.soup >= 1 && q.got.chowder >= 1 && q.lost === 0,
    },
  ];
  function lesson(W, id) {
    const r = LESSONS.find(q => q.id === id);
    W.load({ ...make().save(), dishes: W.dishes, day: 110, raft: 'whole', coins: 0 });
    W.level = r.level;
    W.free = true;
    const no = r.list.map(([k, c, s]) => W.place(k, c, s).no).filter(Boolean);
    W.things.forEach(t => (t.fixed = true));
    W.free = false;
    W.gift = { ...r.give };
    W.stage = id;
    W.water();
    return no;
  }
  /* what would happen with everything ripe: a rehearsal on a copy. Returns { got: { kind: n }, lost, thirsty, to: the copy, ready for its lever } */
  function rehearse(W) {
    const fresh = () => {
      const w = make();
      w.load(JSON.parse(JSON.stringify(W.save())));
      w.stage = null;
      w.order = null;
      w.piles = {};
      w.pantry = { n: 0, v: 0, mix: {} };
      w.finds = [];
      w.egg = null;
      for (const t of w.things) {
        if (KINDS[t.k].nights) Object.assign(t, { age: KINDS[t.k].nights, bare: false });
        if (t.inside) Object.assign(t, { n: 0, v: 0, has: {}, inside: [], mix: {}, came: [] });
        if (KINDS[t.k].bed) t.wet = false;
        t.rich = false;
        if (t.k === 'net') t.inside = ['bream', 'bream', 'eel'].slice(0, w.room(t)).map(k => ({ k, v: VALUE[k] }));
      }
      return w;
    };
    const w = fresh(),
      got = {},
      add = (k, n = 1) => (got[k] = (got[k] || 0) + n);
    w.water();
    const thirsty = w.things.filter(t => KINDS[t.k].bed && !t.wet).length;
    w.lever();
    for (w.figs = w.count('tree') ? FRUIT : 0; w.figs; ) w.fruit();
    for (const t of w.things) {
      for (const g of t.inside || []) add(g.k);
      for (const [k, q] of Object.entries(t.mix || {})) add(k, q.n);
    }
    for (const [k, q] of Object.entries(w.pantry.mix)) add(k, q.n);
    const lost = Object.values(w.piles).reduce((a, p) => a + p.n, 0);
    return { got, lost, thirsty, to: fresh() };
  }

  /* build one of them on an empty raft, without paying */
  function example(W, id) {
    const r = RAFTS.find(q => q.id === id),
      { coins, free, open, mats, bag, chest, dishes } = W;
    W.load({ ...make().save(), coins, free, open, mats, bag, chest, dishes, guest: true, day: r.day, raft: 'whole' });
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
    if (W.level) W.stats.grown = 1;
    W.tide = 1; // it is noon
    for (const t of W.things) if (t.k === 'net') t.inside = ['eel', 'bream'].map(k => ({ k, v: VALUE[k] })); // one from last night, one from this morning
    const h = W.coop();
    if (h) {
      W.hearts = 12;
      W.egg = h.c + 6 < COLS ? h.c + 6 : h.c - 1;
      for (let l = 2; l <= Math.min(4, W.house); l++) W.finds.push({ k: HOUSE[l].gives, c: h.c + l });
    }
    const stall = W.things.find(t => t.k === 'stall');
    for (const k of r.stall || []) stall.inside.push({ k, v: k === 'jam' ? VALUE.radish + JAM : Object.values(MADE).find(m => m[0] === k)[1] });
    W.want = W.wanted();
    /* the raft is known now, and so is what it can bring */
    for (const t of W.things)
      if (t.k === 'boom') {
        W.offers(t);
        W.pickOrder(t, 0);
      }
    W.water();
    W.figs = W.count('tree') ? FRUIT : 0;
    W.free = free || !!r.free;
    W.open = open || !!r.free;
    return no;
  }
  /* what such a raft earns in a day, once it runs: somebody waters, pets, picks, and sells everything, and four people come to the stall */
  function income(id, days = 8) {
    const W = make();
    example(W, id);
    let from = 0;
    /* where there is a boom, what he picks waits in his chest for an order */
    const box = {},
      pick = t => {
        const { got, n } = W.tend(t);
        if (!W.count('boom')) return;
        W.coins -= got;
        W.stats.earned -= got;
        const q = (box[t.k] ??= { n: 0, v: 0 });
        q.n += n;
        q.v += got;
      };
    for (let d = -3; d < days; d++) {
      if (!d) from = W.stats.earned || 0;
      if (W.level > 1) W.lever();
      if (W.count('net') || W.count('table')) (W.pass(2), W.lever(), W.light(), W.pass(3)); // he comes by at noon and after dark
      while (W.figs) W.fruit();
      W.findEgg();
      while (W.finds.length) W.collect(0);
      for (let l = 1; l <= Math.min(4, W.house); l++) W.pet(l);
      /* sacks that did not roll into a bed he carries to the dearest one that has none */
      for (const t of W.things)
        for (let b; t.sacks && (b = W.things.filter(q => KINDS[q.k].bed && !q.rich).sort((p, q) => VALUE[q.k] / KINDS[q.k].nights - VALUE[p.k] / KINDS[p.k].nights)[0]); t.sacks--) b.rich = true;
      for (const t of W.things) {
        if (KINDS[t.k].bed && t.s === 0) (W.ripe(t) && pick(t), W.tend(t));
        if (t.n && !(t.n < 4 && KINDS[t.k].of && [t.c - 1, t.c + 1].some(c => W.at('floor', c, 0)?.k === 'table'))) W.gather(t); // a few dishes stay for tomorrow's guests
      }
      /* he sails whenever a boom is full, picks the order his bag comes nearest to, loads that at once, and sells the rest */
      if (W.count('boom')) {
        W.bag = box;
        const booms = W.things.filter(t => t.k === 'boom');
        for (const t of booms) W.give(t);
        if (W.depart().trip) W.voyage(1);
        for (const t of booms)
          if (!t.order) {
            const left = o => Object.entries(o.want).reduce((a, [k, n]) => a + Math.max(0, n - (W.bag[k]?.n || 0)), 0),
              o = t.offers.filter(W.doable).sort((p, q) => left(p) - left(q) || q.pay - p.pay)[0];
            if (o) W.pickOrder(t, t.offers.indexOf(o));
            W.give(t);
          }
        for (const c of Object.keys(W.piles)) W.take(c);
        /* six of a kind stay in his chest for the next order, and the rest is sold */
        for (const [k, q] of Object.entries(W.bag)) {
          const n = Math.max(0, q.n - 6),
            v = Math.round((q.v / q.n) * n);
          q.n -= n;
          q.v -= v;
          W.coins += v;
          W.stats.earned = (W.stats.earned || 0) + v;
        }
        W.bag = null;
      }
      for (let i = 0; i < 4; i++) W.customer();
      for (const c of Object.keys(W.piles)) W.take(c);
      W.unshelve();
      W.dawn();
    }
    return Math.round(((W.stats.earned || 0) - from) / days / 10) * 10;
  }
  return { DISHES, ENERGY, EAT, COLS, HOLD, SHELF, HOLD_IS_OPEN, WHEEL_AT, KINDS, FISH, FEED, MEALS, MENU, CRAFT, CARRIES, SCOOPS, PORTS, ORDERED, MATS, FOUND, VALUE, WHEEL, STALL, HUT, PARTS, BONUS, ORIGIN, FRUIT, HOUSE, WRECK, make, RAFTS, example, LESSONS, lesson, rehearse, income };
})();
if (typeof module !== 'undefined') module.exports = FLOW;
