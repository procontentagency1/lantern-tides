/* The tables of the world: sizes, rooms, ports, and the people on the quays. Add a room or a port by adding a row and its pictures. */
'use strict';

const VIEW_H = 898,
  DECK = 591,
  CELL = 55,
  FLOOR = 158,
  GRID_X = 430,
  MAX_FLOORS = 3,
  SHORE = 650,
  KEEL = 686;
const SEA_RANGE = [-14750, 14330]; // how far the ship may sail
const HULL_ADD = 165,
  BASE_CELLS = 11; // one extra hull section = 3 cells

/* ---------- modules: add a room by adding a row and two pictures ---------- */
/* lamps: the lanterns on the wall. panes: the glass, through which the real room is seen: x, y, width, height.
   leaf: the door in the front picture: left, right, height, where its knob is (across, up), and the step below it */
const ROOMS = {
  kitchen: {
    name: 'Kitchen',
    w: 5,
    stock: 1,
    door: 232,
    leaf: [207, 258, 111, 211, 48],
    lamps: [[187, 64]],
    panes: [[40, 52, 126, 64]],
  },
  library: {
    name: 'Library',
    w: 5,
    stock: 1,
    door: 66,
    leaf: [37, 97, 110, 91, 46],
    lamps: [[18, 66]],
    panes: [[128, 52, 114, 62]],
  },
  bedroom: {
    name: 'Bedroom',
    w: 5,
    stock: 2,
    door: 223,
    leaf: [201, 247, 116, 205, 56, 5],
    lamps: [[262, 68]],
    panes: [[42, 52, 122, 62]],
  },
  greenhouse: {
    name: 'Greenhouse',
    w: 5,
    stock: 1,
    door: 90,
    leaf: [70, 111, 109, 71, 52],
    lamps: [],
    panes: [[8, 24, 259, 110]],
    glass: true,
  },
  workshop: {
    name: 'Workshop',
    w: 5,
    stock: 1,
    door: 232,
    leaf: [202, 263, 110, 208, 46],
    lamps: [[180, 66]],
    panes: [[36, 52, 118, 62]],
  },
  storeroom: {
    name: 'Storeroom',
    w: 3,
    stock: 2,
    door: 119,
    leaf: [95, 145, 110, 99, 48],
    lamps: [[76, 64]],
    panes: [[27, 61, 30, 30]],
  },
  ladder: { name: 'Ladder', w: 1, stock: 4 },
  nook: { name: 'Window nook', w: 1, stock: 3, low: true },
};
/* The roofs of top rooms, from the upper left corner of the wall. top: its outline, for feet and gulls; pane: the little window that glows at night; smoke: the chimney */
const ROOFS = {
  kitchen: {
    top: [
      [-13, 28],
      [34, -60],
      [241, -60],
      [288, 28],
    ],
    pane: [86, -8],
    smoke: [203, -114],
  },
  library: {
    top: [
      [-13, 28],
      [44, -66],
      [231, -66],
      [288, 28],
    ],
    pane: [139, -12],
  },
  bedroom: {
    top: [
      [-22, 8],
      [137, -96],
      [297, 8],
    ],
    pane: [137, -40],
    smoke: [184, -108],
  },
  workshop: {
    top: [
      [-13, 28],
      [26, -52],
      [60, -72],
      [84, -102],
      [192, -102],
      [216, -72],
      [249, -52],
      [288, 28],
    ],
    pane: [138, -61],
  },
  storeroom: {
    top: [
      [-22, 8],
      [-9, -43],
      [32, -96],
      [82, -107],
      [133, -96],
      [174, -43],
      [187, 8],
    ],
  },
  greenhouse: {
    top: [
      [-15, 0],
      [8, -52],
      [267, -52],
      [290, 0],
    ],
  },
  nook: {
    top: [
      [-6, 68],
      [10, 46],
      [27, 42],
      [45, 46],
      [61, 68],
    ],
  },
};
const firstLayout = () => [
  { t: 'kitchen', c: 0, s: 0 },
  { t: 'ladder', c: 5, s: 0 },
  { t: 'library', c: 6, s: 0 },
  { t: 'bedroom', c: 0, s: 1 },
  { t: 'nook', c: 5, s: 1 },
  { t: 'greenhouse', c: 6, s: 1 },
];
/* ground: how his steps sound there; stone if nothing is said */
const PORTS = [
  {
    name: 'Fernwick',
    short: 'Fernwick',
    img: 'isle_a',
    x: -15300,
    y: 60,
    quay: [-15250, -14050],
    dock: -14750,
    ground: 'sand',
  },
  {
    name: 'Gullrest Islet',
    short: '',
    img: 'islet_a',
    x: -7700,
    y: 60,
    quay: [-7690, -7050],
    dock: -8740,
    ground: 'sand',
  },
  { name: 'Lantern Harbor', short: 'Lantern Harbor', img: 'harbour', x: -760, y: 60, quay: [-640, 2110] },
  { name: 'Shell Islet', short: '', img: 'islet_b', x: 7400, y: 60, quay: [7410, 7890], dock: 6330, ground: 'sand' },
  { name: 'The Breakwater', short: 'Breakwater', img: 'isle_b', x: 15100, y: 60, quay: [15150, 16350], dock: 14330 },
];
/* x, what they say in passing, who they are if they have more to say, their name, and how they look (a row of PEOPLE in art/kit/people.py; without a look they are part of an older picture) */
const FOLK = [
  [20, 'Welcome to the quay!', '', '', 'porter'],
  [122, '', 'marisol', 'Marisol', 'marisol'],
  [301, 'Fine weather for sailing.', '', '', 'gran'],
  [1262, 'What a pretty garden you have aboard.', '', '', 'florist'],
  [1326, 'I want to ride the boat too!', '', '', 'kid'],
  [1396, 'The Guild is busy today.', '', '', 'clerk'],
  [1461, '', 'tobi', 'Tobi', 'tobi'],
  [1612, 'Stop by for tea sometime.', '', '', 'teaguest'],
  [-14718, 'You sailed a long way.'],
  [-14450, 'Best tea on the water, right here.'],
].map(([x, say, who, name, look]) => ({ x, say, who, name, look }));
