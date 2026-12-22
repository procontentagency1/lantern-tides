/* The boat: rooms from outside, hull, rails, flag. */
'use strict';

const SHIP_PIC_X = 320,
  SHIP_PIC_Y = -40,
  shipCanvas = document.createElement('canvas'),
  shipCtx = shipCanvas.getContext('2d');
let shipDirty = true;
const reflectionCanvas = document.createElement('canvas'),
  reflectionCtx = reflectionCanvas.getContext('2d');
const frontOf = r => images[r.t === 'kitchen' && DAY.state.kitchen < 2 ? 'front_kitchen_broken' : 'front_' + r.t];
/* a door that stands open: r.open goes from 0 to 1. The painted door is cut into upright strips and turned on its hinge, into the room */
const DOOR_TURN = 1.35;
const hingeOf = L => (Math.abs(L[3] - L[0]) < Math.abs(L[3] - L[1]) ? L[1] : L[0]);
const knobAt = (r, open = r.open || 0) => {
  const L = ROOMS[r.t].leaf,
    q = hingeOf(L);
  return { x: roomX(r) + q + (L[3] - q) * Math.cos(open * DOOR_TURN), y: roomY(r) - L[4] };
};
function drawDoor(c, r) {
  const L = ROOMS[r.t].leaf,
    [a, b, top, , , step = 0] = L,
    x = roomX(r),
    y = roomY(r),
    img = frontOf(r),
    ox = r.t === 'greenhouse' ? 33 : 0,
    q = hingeOf(L),
    far = q === a ? b : a,
    N = 16,
    turn = r.open * DOOR_TURN,
    eye = y - 62;
  const g = c.createLinearGradient(0, y - top, 0, y);
  g.addColorStop(0, '#1d1318');
  g.addColorStop(0.75, '#38231d');
  g.addColorStop(1, '#5b3b28');
  c.fillStyle = g;
  c.fillRect(x + a, y - top, b - a, top - step);
  const at = k => {
    const d = (far - q) * k,
      z = 1 / (1 + (Math.abs(d) * Math.sin(turn)) / 230);
    return [x + q + d * Math.cos(turn) * z, z];
  };
  for (let i = 0; i < N; i++) {
    const [x0, z] = at(i / N),
      [x1] = at((i + 1) / N),
      s0 = q + ((far - q) * i) / N,
      s1 = q + ((far - q) * (i + 1)) / N;
    c.drawImage(
      img,
      Math.min(s0, s1) + ox,
      img.height - top,
      Math.abs(s1 - s0),
      top - step,
      Math.min(x0, x1) - 0.15,
      eye - (eye - (y - top)) * z,
      Math.abs(x1 - x0) + 0.3,
      (top - step) * z,
    );
  }
  /* less light on it the further it turns */
  const [x1, z] = at(1);
  c.beginPath();
  c.moveTo(x + q, y - top);
  c.lineTo(x1, eye - (eye - (y - top)) * z);
  c.lineTo(x1, eye + (y - step - eye) * z);
  c.lineTo(x + q, y - step);
  c.closePath();
  c.fillStyle = `rgba(24,14,22,${0.42 * r.open})`;
  c.fill();
  c.strokeStyle = '#1a0f10';
  c.lineWidth = 0.8;
  c.stroke();
}
function drawRoom(c, r, live) {
  const m = ROOMS[r.t],
    x = roomX(r),
    y = roomY(r),
    up = topsOf(r).length;
  if (r.t === 'ladder') return c.drawImage(images.ladder, x, y - 193);
  if (r.t === 'nook') return c.drawImage(images.nook, x, y - 98);
  if (r.t === 'greenhouse') c.drawImage(images.front_greenhouse, x - 33, y - 215);
  else c.drawImage(frontOf(r), x, y - FLOOR, m.w * CELL, FLOOR);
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
