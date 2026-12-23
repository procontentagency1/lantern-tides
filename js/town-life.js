/* THE LIFE OF LANTERN HARBOR: who lives there, in which house, and what each of them does at every hour. Only data; js/people.js makes them walk it,
   js/town-talk.js holds what they say. tests/life.test.js lives through a whole day and finds rows that cannot be walked. */
'use strict';

/* look: a row of PEOPLE in art/kit/people.py. house: where he sleeps. lane: how far in front he walks, so that people can pass each other.
   pace: units a second. up: until when his window is lit */
const TOWNSFOLK = {
  marisol: { name: 'Marisol', house: 'marisol', lane: 585, pace: 58, up: 22.5 },
  tobi: { name: 'Tobi', house: 'netloft', lane: 584, pace: 54, up: 22 },
  edda: { name: 'Edda', house: 'tall', lane: 587, pace: 44, up: 22 },
  otto: { name: 'Otto', house: 'post', lane: 583, pace: 60, up: 22.5 },
  ivy: { name: 'Ivy', house: 'marisol', lane: 586, pace: 62, up: 22 },
  percy: { name: 'Percy', house: 'tall', lane: 584.5, pace: 68, up: 24 },
  rosa: { name: 'Rosa', house: 'tall', lane: 585.5, pace: 58, up: 21.5 },
  salma: { name: 'Salma', house: 'fisher', lane: 584.2, pace: 60, up: 23.5 },
  mira: { name: 'Mira', house: 'mira', lane: 587.5, pace: 50, up: 21.5 },
  bas: { name: 'Bas', house: 'fisher', lane: 588.5, pace: 74, up: 21 },
  kiki: { name: 'Kiki', house: 'fisher', lane: 589, pace: 80, up: 21 },
  pell: { name: 'Pell', house: 'pell', lane: 585, pace: 46, up: 24 }, // on the Breakwater: js/breakwater.js
  ondo: { name: 'Auntie Ondo', house: 'fisher', lane: 586.5, pace: 50, up: 0 }, // every ninth day: js/bird.js. She sleeps on Salma’s floor
};

/* What is behind a door when one knocks (those one can enter: js/indoors.js). The first line that fits: [who must be home, or '' for nobody, what one hears] */
const BEHIND = {
  tall: [
    ['percy', 'A piano stops, listens, and goes on.'],
    ['edda', '“Wipe your shoes, whoever you are.”'],
    ['rosa', '“The tea house is that way!”'],
    ['', 'Nobody home. Three names at the bell: Edda, Rosa, Percy.'],
  ],
  post: [
    ['otto', '“Post is closed! I only live here!”'],
    ['', '“Back when the mail boat is. The post office.”'],
  ],
  fisher: [
    ['bas', 'Giggling. Then a small voice: “We are asleep.”'],
    ['salma', '“If it is not burning, come back at noon.”'],
    ['', 'Boots by the door, still wet. Nobody in.'],
  ],
};
const SHOP_HOURS = [7, 19]; // Marisol's

/* ---------- a day ---------- */
/* { at: from which hour, hold: what is in his hands, do: the spots, one after the other, round and round, page: only once Salma cooks again }
   What is in his hands changes only behind a door, for nothing appears out of thin air: a row with something new begins with a door */
const ROUTINE = (() => {
  /* at: he stands there, looking left (-1) or right (1). Then what he does, for how many seconds, and what his hand works on (across, up) */
  const at = (x, dir, sec = 16, act = '', aim = null) => ({ x, dir, sec, act, aim }),
    sit = (x, seat, dir, sec = 40) => ({ x, dir, sec, seat }),
    run = (x, dir, sec = 3) => ({ x, dir, sec, run: true }),
    /* through a door, and out again after some seconds, with something else in his hands ('' for nothing) */
    into = (house, sec = 8, hold) => ({ house, sec, hold }),
    stay = house => ({ house, sec: Infinity }), // until his next row
    BENCH_SEAT = 870, // the right half; the left one is free for the hero
    bench = (dir = -1) => sit(BENCH_SEAT, 21, dir),
    stool = (n, dir = 1) => sit([1640, 1686, 1732][n], 34, dir),
    /* in the little park (js/park.js): the rim of the fountain, the stumps at the draughts table, the swings, the ship on dry land */
    rim = (n, sec = 30) => sit([2188, 2244][n], 29, [-1, 1][n], sec),
    stump = (n, sec = 60) => sit([2389, 2475][n], 28, [1, -1][n], sec),
    swing = (n, sec = 26) => ({ x: [2555, 2755][n], dir: 1, sec, seat: 24, swing: n }),
    counter = (sec = 1e4) => ({ x: 1834, dir: -1, sec, counter: true }), // behind her own stall
    ship = (post, sec = 16) => ({ x: post === 'wheel' ? 2930 : 2886, dir: post === 'wheel' ? 1 : -1, sec, ship: post });

  return {
    marisol: [
      { at: 6, hold: '', do: [stay('marisol')] },
      { at: 6.6, hold: 'broom', do: [into('marisol', 2, 'broom'), at(182, -1, 15, 'sweep'), at(142, -1, 12, 'sweep')] },
      {
        at: 8,
        hold: '',
        do: [
          into('marisol', 6, ''),
          at(126, 1, 22),
          at(158, 1, 7, 'reach', [3, 34]),
          at(122, -1, 24),
          at(92, -1, 6, 'reach', [-3, 34]),
        ],
      },
      {
        at: 18.4,
        hold: 'broom',
        do: [into('marisol', 5, 'broom'), at(182, -1, 14, 'sweep'), at(138, -1, 14, 'sweep')],
      },
      { at: 19, hold: '', do: [into('marisol', 5, ''), rim(0, 24), at(2296, 1, 12)] },
      { at: 19, hold: '', page: true, do: [into('marisol', 5, ''), at(1772, 1, 40), at(1744, 1, 20)] },
      { at: 20.6, hold: '', do: [stay('marisol')] },
    ],
    tobi: [
      { at: 6, hold: '', do: [stay('netloft')] },
      { at: 6.8, hold: 'hammer', do: [into('netloft', 2, 'hammer'), at(94, 1, 30)] },
      { at: 7.8, hold: 'hammer', do: [at(336, 1, 24, 'hammer', [21, 17]), at(336, 1, 5, 'peer'), at(300, 1, 9)] },
      { at: 12, hold: 'hammer', do: [stay('netloft')] },
      {
        at: 12.8,
        hold: 'wrench',
        do: [
          into('netloft', 2, 'wrench'),
          at(1318, -1, 26),
          at(1540, -1, 14),
          at(2812, 1, 18, 'peer'),
          at(1424, 1, 12),
        ],
      },
      { at: 17, hold: '', do: [into('netloft', 3, ''), bench(), at(676, -1, 14)] },
      { at: 19.6, hold: '', page: true, do: [at(1908, -1, 60), at(1934, -1, 12)] },
      { at: 19.9, hold: '', do: [stay('netloft')] },
      { at: 21, hold: '', page: true, do: [stay('netloft')] },
    ],
    edda: [
      { at: 6, hold: 'basket', do: [stay('tall')] },
      { at: 8.4, hold: 'basket', do: [into('tall', 2), at(-176, 1, 14), at(88, 1, 26), at(302, 1, 14)] },
      { at: 10.4, hold: 'basket', do: [bench(), at(676, -1, 16)] },
      { at: 12, hold: 'basket', do: [stool(0), at(1770, -1, 14)] },
      { at: 13, hold: 'basket', do: [stay('tall')] },
      { at: 14.8, hold: 'basket', do: [into('tall', 2), stump(0)] },
      { at: 18, hold: 'basket', do: [stay('tall')] },
      { at: 18.2, hold: 'basket', page: true, do: [at(1806, 1, 60)] },
      { at: 19.6, hold: 'basket', do: [stay('tall')] },
    ],
    otto: [
      { at: 6, hold: '', do: [stay('post')] },
      { at: 7, hold: '', do: [into('post', 4, 'crate'), into('marisol', 7, ''), at(56, 1, 14, 'stretch')] },
      { at: 10, hold: '', do: [into('post', 4, 'crate'), into('guild', 7, ''), at(1560, -1, 12, 'stretch')] },
      { at: 12.2, hold: '', do: [stool(2), at(1772, -1, 10)] },
      { at: 13.6, hold: '', do: [into('post', 4, 'crate'), into('marisol', 7, ''), at(56, 1, 12), into('post', 4, 'crate'), into('guild', 7, '')] }, // prettier-ignore
      { at: 16, hold: '', do: [stump(1)] },
      { at: 18, hold: '', do: [at(940, 1, 12), stool(1)] },
      { at: 18.6, hold: '', page: true, do: [at(1876, -1, 60), at(1850, -1, 14)] },
      { at: 20.4, hold: '', do: [stay('post')] },
    ],
    ivy: [
      { at: 6, hold: 'can', do: [stay('marisol')] },
      {
        at: 7.2,
        hold: 'can',
        do: [
          into('marisol', 2, 'can'),
          at(300, -1, 7, 'water', [-24, 24]),
          at(606, 1, 7, 'water', [26, 24]),
          at(1068, 1, 7, 'water', [26, 46]),
          at(1402, 1, 7, 'water', [24, 24]),
          at(2292, 1, 9, 'water', [26, 14]),
          at(1286, 1, 10),
        ],
      },
      { at: 10, hold: 'flowers', do: [into('marisol', 5, 'flowers'), at(908, -1, 24), at(1286, 1, 30)] },
      { at: 13, hold: 'flowers', do: [stool(0), at(1770, -1, 12)] },
      { at: 14, hold: 'flowers', do: [at(2368, -1, 40), at(1284, 1, 20), at(1094, -1, 12), at(908, -1, 24)] },
      { at: 17.4, hold: 'flowers', do: [at(1284, 1, 12), at(676, -1, 12), at(302, -1, 14)] },
      { at: 18.8, hold: 'flowers', do: [stay('marisol')] },
    ],
    percy: [
      { at: 6, hold: 'book', do: [stay('tall')] },
      { at: 7.8, hold: 'book', do: [stay('guild')] },
      { at: 9.6, hold: 'book', do: [into('guild', 2), at(1540, -1, 14, 'peer'), at(1400, 1, 16), stay('guild')] },
      { at: 12, hold: 'book', do: [stool(1), at(1560, -1, 10)] },
      { at: 13.2, hold: 'book', do: [stay('guild')] },
      { at: 15.4, hold: 'book', do: [into('guild', 2), rim(1, 24), at(1540, -1, 16)] },
      { at: 16.8, hold: 'book', do: [stay('guild')] },
      { at: 17.8, hold: 'book', do: [at(1772, -1, 16), stool(1), at(676, -1, 14)] },
      { at: 19, hold: 'book', do: [stay('tall')] },
    ],
    rosa: [
      { at: 6, hold: 'cup', do: [stay('tall')] },
      { at: 6.9, hold: 'cup', do: [into('tall', 2), at(700, 1, 10), at(1608, 1, 30)] },
      { at: 8, hold: 'cup', do: [at(1608, 1, 26), at(1758, -1, 20), at(1608, -1, 22)] },
      { at: 18.4, hold: 'cup', do: [rim(1, 30), at(2118, 1, 8)] },
      { at: 19.6, hold: 'cup', do: [stay('tall')] },
    ],
    /* she cooks at night and sleeps late; until the stove of the boat burns again there is no stall, and the evenings are long */
    salma: [
      { at: 6, hold: '', do: [stay('fisher')] },
      { at: 10.6, hold: '', do: [into('fisher', 2), at(2002, -1, 20), at(1980, 1, 6, 'stretch')] },
      {
        at: 11.6,
        hold: '',
        do: [at(108, -1, 9, 'reach', [-3, 34]), at(150, 1, 16), into('marisol', 7, 'crate'), into('fisher', 6, '')],
      },
      { at: 13.8, hold: '', do: [stay('fisher')] },
      { at: 15.2, hold: '', do: [into('fisher', 2), rim(0, 26), at(2500, 1, 24), at(2120, -1, 10)] },
      { at: 16.7, hold: 'ladle', page: true, do: [into('fisher', 2, 'ladle'), counter()] },
      { at: 17.4, hold: '', do: [into('fisher', 2), at(1764, 1, 30), at(2006, -1, 24)] },
      { at: 17.4, hold: 'ladle', page: true, do: [counter()] },
      { at: 19.4, hold: '', do: [stay('fisher')] },
      { at: 19.4, hold: 'ladle', page: true, do: [counter()] },
      { at: 21.6, hold: '', do: [stay('fisher')] },
      { at: 21.6, hold: '', page: true, do: [stay('fisher')] },
    ],
    mira: [
      { at: 6, hold: 'bowl', do: [stay('mira')] },
      { at: 6.4, hold: 'bowl', do: [into('mira', 2, 'bowl'), at(1128, 1, 18), at(1158, 1, 12, 'peer')] },
      { at: 8.6, hold: '', do: [into('mira', 4, ''), at(612, 1, 16), at(938, -1, 20)] },
      {
        at: 11,
        hold: 'basket',
        do: [into('mira', 3, 'basket'), at(174, -1, 14), at(1230, 1, 18, 'peer'), at(1128, 1, 14)],
      },
      { at: 13, hold: 'basket', do: [stay('mira')] },
      { at: 14.4, hold: '', do: [into('mira', 2, ''), rim(1, 30), at(2640, 1, 22), at(2316, -1, 14)] },
      { at: 17.2, hold: 'bowl', do: [into('mira', 5, 'bowl'), at(1128, 1, 22), at(1158, 1, 14, 'peer')] },
      { at: 19.4, hold: 'bowl', do: [stay('mira')] },
    ],
    bas: [
      { at: 6, hold: 'boat', do: [stay('fisher')] },
      { at: 7.6, hold: 'boat', do: [into('fisher', 2), at(1940, -1, 9), at(1902, -1, 9)] },
      { at: 8.4, hold: 'boat', do: [run(956, -1), run(642, 1), run(812, -1, 5), run(566, 1, 4), at(780, 1, 12)] },
      { at: 12, hold: 'boat', do: [stay('fisher')] },
      { at: 13, hold: 'boat', do: [into('fisher', 2), at(2170, 1, 26), swing(0), ship('wheel')] },
      { at: 15.6, hold: 'boat', do: [run(956, -1), run(642, 1), run(812, -1, 4), at(780, 1, 14)] },
      { at: 16.8, hold: 'boat', do: [ship('bow'), swing(0), at(2170, 1, 16)] },
      { at: 18.4, hold: 'boat', do: [stay('fisher')] },
    ],
    pell: [
      { at: 6, hold: '', do: [stay('pell')] },
      { at: 7, hold: 'broom', do: [into('pell', 2, 'broom'), at(15470, 1, 16, 'sweep'), at(15540, 1, 14, 'sweep')] },
      { at: 9, hold: '', do: [into('pell', 5, ''), at(15230, -1, 40), at(15560, 1, 26), at(15900, 1, 18)] },
      { at: 12, hold: 'cup', do: [into('pell', 20, 'cup'), at(15440, 1, 60)] },
      { at: 14, hold: '', do: [into('pell', 4, ''), at(16360, -1, 34), at(16190, 1, 22), at(15900, -1, 16)] },
      { at: 18, hold: 'cup', do: [into('pell', 12, 'cup'), at(15610, 1, 60)] }, // he looks up at the light
      { at: 20.6, hold: '', do: [stay('pell')] },
    ],
    ondo: [{ at: 6, hold: '', do: [stay('fisher')] }],
    kiki: [
      { at: 6, hold: '', do: [stay('fisher')] },
      { at: 7.6, hold: '', do: [into('fisher', 3), at(1976, -1, 6), at(1864, 1, 8)] },
      { at: 8.4, hold: '', do: [run(920, 1), run(604, 1), run(776, 1, 5), run(530, 1, 4), at(816, -1, 12)] },
      { at: 12, hold: '', do: [stay('fisher')] },
      { at: 13, hold: '', do: [into('fisher', 3), swing(1), ship('bow'), run(2360, -1, 3)] },
      { at: 15.6, hold: '', do: [run(920, 1), run(604, 1), run(776, 1, 4), at(816, -1, 14)] },
      { at: 16.8, hold: '', do: [ship('wheel'), swing(1), run(2610, 1, 3)] },
      { at: 18.5, hold: '', do: [stay('fisher')] },
    ],
  };
})();

/* the parts of the quay, for lines that belong to a place and for "where is he now?" */
const QUARTERS = [
  [-440, 'net', 'by the net loft, far west'],
  [-190, 'tall', 'in front of the tall house'],
  [20, 'tree', 'under the old tree'],
  [262, 'shop', 'in front of Marisol’s'],
  [420, 'steps', 'by the old steps'],
  [592, 'post', 'in front of the post office'],
  [958, 'square', 'on the square'],
  [1160, 'mira', 'near the upturned boat'],
  [1372, 'boat', 'by the blossom tree'],
  [1590, 'guild', 'in front of the Beacon Guild'],
  [1786, 'tea', 'at the tea house'],
  [2096, 'east', 'at the east end of the quay'],
  [9999, 'park', 'in the little park'],
  [15440, 'pell', 'by his cottage on the Breakwater'],
  [15800, 'light', 'at the lighthouse on the Breakwater'],
  [30000, 'hill', 'on the kite hill, the Breakwater'],
  [99999, 'park', 'in the little park'],
];
const HOUSE_NAMES = {
  netloft: 'the net loft, far west',
  tall: 'the tall house',
  marisol: 'the shop',
  post: 'the house with the clock',
  guild: 'the Beacon Guild',
  fisher: 'the green house, far east',
  mira: 'the upturned boat',
  pell: 'the cottage on the Breakwater',
};
