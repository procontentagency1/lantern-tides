/* The tables of the day: every item, crop, and dish, what things cost, and what grows back where. Numbers only; what happens with them is in js/day.js.
   The order of ICONS is the order of the pictures in img/items.webp (art/kit/items.py): new ones go last. */
'use strict';
const TABLES = (() => {
  const ITEMS = {
    wood: { n: 'Driftwood', sell: 6, buy: 14 },
    kelp: { n: 'Kelp', sell: 5, eat: 4 },
    scrap: { n: 'Scrap metal', sell: 12, buy: 28 },
    glass: { n: 'Sea glass', sell: 30 },
    log: { n: 'Good log', sell: 16 },
    nut: { n: 'Beech nut', sell: 8 },
    feather: { n: 'Feather', sell: 26 },
    goldleaf: { n: 'Golden leaf', sell: 34 },
    posy: { n: 'Posy', sell: 22 },
    glassfin: { n: 'Glassfin', sell: 14, fish: 1 },
    ribbon: { n: 'Ribbon minnow', sell: 24, fish: 1 },
    puffcod: { n: 'Puffcod', sell: 28, fish: 1 },
    mossback: { n: 'Mossback', sell: 36, fish: 1 },
    wrasse: { n: 'Coral wrasse', sell: 46, fish: 1 },
    eel: { n: 'Lantern eel', sell: 62, fish: 1 },
    sunsnapper: { n: 'Sunsnapper', sell: 88, fish: 1 },
    ray: { n: 'Velvet ray', sell: 125, fish: 1 },
    bream: { n: 'Moonscale bream', sell: 140, fish: 1 },
    mushroom: { n: 'Mushroom', sell: 18, eat: 6 },
    clam: { n: 'Clam', sell: 20 },
    radish: { n: 'Bubble radish', sell: 32, eat: 8 },
    lettuce: { n: 'Kelp lettuce', sell: 55, eat: 10 },
    potato: { n: 'Tide potato', sell: 68 },
    pea: { n: 'Sea peas', sell: 22, eat: 5 },
    tulip: { n: 'Mist tulip', sell: 48 },
    moonbean: { n: 'Moonbeans', sell: 24, eat: 6 },
    cauliflower: { n: 'Coral cauliflower', sell: 260 },
    berry: { n: 'Pearlberries', sell: 55, eat: 9 },
    egg: { n: 'Puffhen egg', sell: 28, eat: 8 },
    custard: { n: 'Custard', sell: 80, eat: 26 },
    dew: { n: 'Moondew', sell: 45 },
    s_radish: { n: 'Bubble radish seeds', buy: 15, seed: 'radish' },
    s_lettuce: { n: 'Kelp lettuce seeds', buy: 30, seed: 'lettuce' },
    s_potato: { n: 'Tide potato seeds', buy: 40, seed: 'potato' },
    s_pea: { n: 'Sea pea seeds', buy: 36, seed: 'pea' },
    s_tulip: { n: 'Mist tulip bulbs', buy: 24, seed: 'tulip' },
    s_moonbean: { n: 'Moonbean seeds', buy: 50, seed: 'moonbean' },
    s_cauliflower: { n: 'Coral cauliflower seeds', buy: 70, seed: 'cauliflower' },
    s_berry: { n: 'Pearlberry seeds', seed: 'berry' }, // nobody sells them
    s_mystery: { n: 'Mystery seed', seed: '?' }, // comes on the wind: js/leap.js
    flour: { n: 'Flour', buy: 10 },
    loaf: { n: 'Harbor bread', sell: 20, eat: 16, dish: 1, bread: 1 },
    nutbun: { n: 'Nut buns', sell: 40, eat: 24, dish: 1, bread: 1 },
    tart: { n: 'Pearlberry tart', sell: 82, eat: 34, dish: 1, bread: 1 },
    gratin: { n: 'Fisher’s gratin', sell: 70, eat: 40, dish: 1, bread: 1 },
    broth: { n: 'Kelp broth', sell: 24, eat: 22, dish: 1 },
    soup: { n: 'Radish soup', sell: 92, eat: 34, dish: 1 },
    peasoup: { n: 'Sea pea soup', sell: 94, eat: 36, dish: 1 },
    stew: { n: 'Mushroom stew', sell: 96, eat: 40, dish: 1 },
    salad: { n: 'Harbor salad', sell: 120, eat: 38, dish: 1 },
    chowder: { n: 'Clam chowder', sell: 140, eat: 48, dish: 1 },
    grill: { n: 'Grilled glassfin', sell: 44, eat: 24, dish: 1 },
    pie: { n: 'Harbor fish pie', sell: 165, eat: 52, dish: 1 },
    omelette: { n: 'Forest omelette', sell: 72, eat: 42, dish: 1 },
    bake: { n: 'Cauliflower bake', sell: 370, eat: 60, dish: 1 },
  };
  const ICONS =
    'wood kelp scrap glass mushroom clam radish lettuce potato s_radish s_lettuce s_potato broth soup stew salad chowder coin star pip claw heart hollow axe log nut feather posy bottle map glassfin puffcod ribbon mossback eel wrasse sunsnapper ray bream grill pie rod pea tulip s_pea s_tulip peasoup moonbean cauliflower berry s_moonbean s_cauliflower s_berry egg custard dew omelette bake s_mystery goldleaf float flour loaf nutbun tart gratin can hook'.split(
      ' ',
    );
  const CROPS = { radish: 4, lettuce: 5, potato: 6, pea: 6, tulip: 5, moonbean: 9, cauliflower: 11, berry: 7 }, // watered nights until ripe
    YIELD = { radish: 2, lettuce: 2, potato: 2, pea: 3, tulip: 2, moonbean: 3, cauliflower: 1, berry: 3 }, // what one bed gives
    AGAIN = { pea: { nights: 3, times: 6 }, moonbean: { nights: 3, times: 4 }, berry: { nights: 4, times: 4 } }; // these stay in the bed and give again, so many times in all
  /* what a garden does at night, besides growing (docs/FARM.md, 5) */
  const GIANT = { of: 'cauliflower', beds: 3, holds: 5, odds: 0.25 }, // three ripe ones side by side on the raft
    MOONLIT = 0.34, // after the night of the full moon: how many of the ripe ones shine
    RICH = 'moonbean', // where the last of these stood, the next plant is a night ahead
    COMMON = Object.keys(CROPS).filter(c => c !== 'berry'); // all of them in the harvest book: Wren's pearlberry seeds
  /* the market likes it fresh: so many of each fish a day at the full price, the rest at half (docs/FARM.md, 3) */
  const FRESH = 5,
    FRESHER = 8, // once the sea's page is full (js/beacon.js)
    PLENTY = 12; // and so many of each thing from the garden (docs/ECONOMY.md, 4)
  const DISHES = {
    broth: { kelp: 2 },
    soup: { radish: 2, kelp: 1 },
    peasoup: { pea: 3, kelp: 1 },
    stew: { mushroom: 2, radish: 1 },
    salad: { lettuce: 1, radish: 1 },
    chowder: { clam: 2, potato: 1 },
    grill: { glassfin: 1, kelp: 2 },
    pie: { puffcod: 2, lettuce: 1 },
    omelette: { egg: 1, mushroom: 1 },
    bake: { cauliflower: 1, egg: 1 },
  };
  const REPAIR = { coins: 40, wood: 4, scrap: 2 };
  const COST = { hook: 3, pick: 3, water: 1, sow: 1 };
  const ENERGY = 60,
    DAWN = 6,
    LATE = 26,
    HOUR = 36,
    FAVOURITE = 'stew',
    STALL = { x: 1840, from: 17, to: 22 };
  const NODES = [
    // things that grow back on the islands
    ...[-15180, -14960, -14620, -14520].map(x => [x, 'mushroom']),
    ...[15600, 15800, 16010, 16230].map(x => [x, 'clam']),
    [-7798, 'wood'],
    [-7340, 'mushroom'],
    [-7930, 'wood'],
    [7480, 'glass'],
    [7985, 'clam'],
    [8232, 'scrap'],
    [-7056, 'mushroom'], // new ones go last: a voyage remembers them by their number
  ].map(([x, k], id) => ({ id, x, k }));
  return {
    ITEMS,
    ICONS,
    CROPS,
    YIELD,
    AGAIN,
    GIANT,
    MOONLIT,
    RICH,
    COMMON,
    FRESH,
    FRESHER,
    PLENTY,
    DISHES,
    REPAIR,
    COST,
    ENERGY,
    DAWN,
    LATE,
    HOUR,
    FAVOURITE,
    STALL,
    NODES,
  };
})();
