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
/* leaf: the door in the front picture: left, right, height, where its knob is (across, up), and the step below it */
const ROOMS = {
  kitchen: {
    name: 'Kitchen',
    w: 5,
    stock: 1,
    door: 232,
    leaf: [207, 258, 111, 211, 48],
    lamps: [
      [115, 78],
      [187, 64],
    ],
  },
  library: {
    name: 'Library',
    w: 5,
    stock: 1,
    door: 66,
    leaf: [37, 97, 110, 91, 46],
    lamps: [
      [18, 66],
      [157, 58],
    ],
  },
  bedroom: { name: 'Bedroom', w: 5, stock: 2, door: 223, leaf: [201, 247, 116, 205, 56, 5], lamps: [[149, 74]] },
  greenhouse: {
    name: 'Greenhouse',
    w: 5,
    stock: 1,
    door: 90,
    leaf: [70, 111, 109, 71, 52],
    lamps: [[50, 68]],
    glass: true,
  },
  workshop: {
    name: 'Workshop',
    w: 5,
    stock: 1,
    door: 232,
    leaf: [202, 263, 110, 208, 46],
    lamps: [
      [87, 78],
      [180, 66],
    ],
  },
  storeroom: { name: 'Storeroom', w: 3, stock: 2, door: 119, leaf: [95, 145, 110, 99, 48], lamps: [] },
  ladder: { name: 'Ladder', w: 1, stock: 4 },
  nook: { name: 'Window nook', w: 1, stock: 3, low: true },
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
const FOLK = [
  [45, 'Welcome to the quay!'],
  [108, '', 'marisol', 'Marisol'],
  [301, 'Fine weather for sailing.'],
  [1251, 'What a pretty garden you have aboard.'],
  [1297, 'I want to ride the boat too!'],
  [1420, 'The Guild is busy today.'],
  [1461, '', 'tobi', 'Tobi'],
  [1549, 'Stop by for tea sometime.'],
  [-14718, 'You sailed a long way.'],
  [-14450, 'Best tea on the water, right here.'],
].map(([x, say, who, name]) => ({ x, say, who, name }));
