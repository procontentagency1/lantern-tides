/* The boat: rooms from outside, hull, rails, flag. */
'use strict';

const SHIP_PIC_X = 320,
  SHIP_PIC_Y = -40,
  shipCanvas = document.createElement('canvas'),
  shipCtx = shipCanvas.getContext('2d');
let shipDirty = true;
const reflectionCanvas = document.createElement('canvas'),
  reflectionCtx = reflectionCanvas.getContext('2d');
function drawRoom(c, r, live) {
  const m = ROOMS[r.t],
    x = roomX(r),
    y = roomY(r),
    up = topsOf(r).length;
  if (r.t === 'ladder') return c.drawImage(images.ladder, x, y - 193);
  if (r.t === 'nook') return c.drawImage(images.nook, x, y - 98);
  if (r.t === 'greenhouse') c.drawImage(images.front_greenhouse, x - 33, y - 215);
  else
    c.drawImage(
      images[r.t === 'kitchen' && DAY.state.kitchen < 2 ? 'front_kitchen_broken' : 'front_' + r.t],
      x,
      y - FLOOR,
      m.w * CELL,
      FLOOR,
    );
  if (r.t === 'kitchen') DAY.drawKitchen(c, x, y, 1);
  if (r.t === 'bedroom' && !up) c.drawImage(images.roof_bedroom, x - 54, y - 273);
}
function drawHull(c) {
  const e = extW();
  c.drawImage(images.hull_l, 330, 575);
  for (let i = 0; i <= ship.ext; i++) c.drawImage(images.hull_m, 676 + i * HULL_ADD, 575);
  c.drawImage(images.hull_r, 841 + e, 575);
}
const roomsBackToFront = () =>
  [...ship.rooms].sort((a, b) => a.s - b.s || (a.t === 'ladder') - (b.t === 'ladder') || a.c - b.c);
const hasVine = () => ship.rooms.some(r => r.s === 0 && r.c === 0 && ROOMS[r.t].w >= 3);
function drawShipBody(c, live) {
  const L = roomsBackToFront();
  for (const r of L) if (r.t !== 'ladder') drawRoom(c, r, live);
  for (const r of L) if (r.t === 'ladder') drawRoom(c, r, live);
  c.drawImage(images.crate, DAY.CRATE - 26, DECK - 39, 52, 40);
  DECOR.draw(c, 'deck');
  c.drawImage(images.pole, 1030 + extW(), 160);
  c.drawImage(images.helm, helmX() - 6, DECK - 65);
  drawHull(c);
}
function drawShipFront(c, live) {
  for (const r of ship.rooms)
    if (r.t === 'greenhouse') c.drawImage(images.rail_greenhouse, roomX(r) - 33, roomY(r) - 215);
  if (hasVine()) c.drawImage(images.vine, 430, 415);
  c.drawImage(images.porch, 340, 415);
  c.drawImage(images.rail_bow, 1018 + extW(), 540);
}
function cacheShip() {
  shipCanvas.width = 880 + extW() + 20;
  shipCanvas.height = KEEL - SHIP_PIC_Y;
  shipCtx.setTransform(1, 0, 0, 1, -SHIP_PIC_X, -SHIP_PIC_Y);
  drawShipBody(shipCtx, false);
  drawShipFront(shipCtx);
  shipDirty = false;
}
function drawFlag(c) {
  const x0 = 922 + extW(),
    wind = calm ? 0 : time * 4.2;
  for (let i = 0; i < 115; i += 3) {
    const k = 1 - i / 115;
    c.drawImage(images.flag, i, 0, 3, 53, x0 + i, 182 + Math.round(Math.sin(wind + i * 0.07) * 5 * k), 3.05, 53);
  }
}
