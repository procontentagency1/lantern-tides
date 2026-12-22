/* What is true right now: the ship, the player, the camera, the hour. */
'use strict';

const ship = { x: 0, v: 0, thr: 0, bob: 0, ext: 0, rooms: firstLayout() };
const player = {
  x: 1077,
  y: DECK,
  vx: 0,
  vy: 0,
  on: 'ship',
  ground: true,
  dir: 1,
  st: 'walk',
  room: null,
  jumps: 0,
  anim: 0,
  drop: 0,
};
const camera = { x: 800, y: 449, z: 1 };
const world = { hour: 6.5 };
let time = 0,
  started = false,
  arranging = false,
  fade = 0,
  fadeAction = null,
  fadeFast = false, // over the gangplank
  speech = null,
  hasMoved = false;
let helmRest = false,
  nextRoomId = 1;
const addRoomId = r => ((r.id = nextRoomId++), (r.a = 1), r);
/* every room keeps one name for life (bedroom1, bedroom2), so its furniture follows it when it moves or goes into storage */
const nameRooms = L => {
  for (const r of L)
    if (!r.k) {
      let n = 1;
      while (L.some(o => o.k === r.t + n)) n++;
      r.k = r.t + n;
    }
  return L;
};
ship.rooms.forEach(addRoomId);
nameRooms(ship.rooms);

const cells = () => BASE_CELLS + ship.ext * 3;
const extW = () => ship.ext * HULL_ADD;
const bowX = () => 1152 + extW(),
  sternX = 344,
  helmX = () => 1123 + extW();
const roomX = r => GRID_X + r.c * CELL,
  roomY = r => DECK - r.s * FLOOR; // room left, room floor
/* A roof goes on the highest rooms. Where a ladder leads up, or rooms stand higher elsewhere, the top stays flat: there one walks */
const hasRoof = (r, L = ship.rooms) =>
  !!ROOFS[r.t] &&
  (ROOMS[r.t].glass || ROOMS[r.t].low || !L.some(o => o.s === r.s + 1 || (o.t === 'ladder' && o.s === r.s)));
const topsOf = (r, L = ship.rooms) =>
  L.filter(o => o.s === r.s + 1 && o.c < r.c + ROOMS[r.t].w && o.c + ROOMS[o.t].w > r.c);
