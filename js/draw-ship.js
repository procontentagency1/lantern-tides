/* The boat: rooms from outside, hull, rails, flag. */
'use strict';

const SHIP_PIC_X = 320,
  SHIP_PIC_Y = -40,
  shipCanvas = document.createElement('canvas'),
  shipCtx = shipCanvas.getContext('2d');
let shipDirty = true;
const nightStep = () => Math.round(nightNow() * 3);
const fineness = () => clamp(Math.ceil(((screenH / VIEW_H) * (innerHeight < 520 ? 1.6 : 1.28)) / 0.2) * 0.2, 1, 2.4);
const frontName = r =>
  r.t === 'ladder' || r.t === 'nook'
    ? r.t
    : r.t === 'kitchen' && DAY.state.kitchen < 2
      ? 'front_kitchen_broken'
      : 'front_' + r.t;
/* a picture of the boat (BOAT_ART) with its corner at x, y */
function drawPart(c, n, x = 0, y = 0) {
  const [a, b, w, h] = BOAT_ART.at[n];
  c.drawImage(images[n], x + a, y + b, w - a, h - b);
}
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
    img = images[frontName(r)],
    [ox, oy] = BOAT_ART.at[frontName(r)],
    K = BOAT_ART.k,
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
      (Math.min(s0, s1) - ox) * K,
      (FLOOR - top - oy) * K,
      Math.abs(s1 - s0) * K,
      (top - step) * K,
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
/* What is seen through the windows is the real room, with its furniture, kept small and painted again when the boat is */
const views = new Map(),
  VIEW_FINE = 1.6;
function viewOf(r, c) {
  /* only the broken kitchen needs more than the card's brush can do */
  if (c.glass && !(r.t === 'kitchen' && DAY.state.kitchen < 3)) {
    const w = ROOMS[r.t].w * CELL * VIEW_FINE,
      h = (FLOOR - 32) * VIEW_FINE;
    return kept('view-' + r.k, w, h, q => {
      const f = DECOR.frame(r);
      q.scale(w / f.w, h / f.h);
      q.translate(-f.x, -f.y);
      DECOR.inside(q, r, 1);
    });
  }
  let v = views.get(r.k);
  if (!v) views.set(r.k, (v = document.createElement('canvas')));
  if (v.fresh) return v;
  const w = ROOMS[r.t].w * CELL,
    h = FLOOR - 32,
    k = VIEW_FINE,
    q = DECOR.frame(r),
    g = v.getContext('2d');
  v.width = w * k;
  v.height = h * k;
  g.scale((w * k) / q.w, (h * k) / q.h);
  g.translate(-q.x, -q.y);
  DECOR.inside(g, r, 1);
  v.fresh = true;
  v.v = (v.v || 0) + 1; // the card has an old copy
  return v;
}
/* the wall of a room; r without a name (in the drawer of Arrange) shows the empty room */
function drawFront(c, r, x, y) {
  const m = ROOMS[r.t];
  if (m.panes) {
    const v = r.k ? viewOf(r, c) : images['inside_' + r.t],
      sx = v.width / (m.w * CELL),
      sy = v.height / (FLOOR - 32);
    for (const [a, b, w, h] of m.panes) {
      const t = Math.max(b, 32);
      c.drawImage(v, a * sx, (t - 32) * sy, w * sx, (h - t + b) * sy, x + a, y + t, w, h - t + b);
    }
  }
  drawPart(c, frontName(r), x, y);
}
function drawRoom(c, r) {
  const x = roomX(r),
    y = roomY(r) - (r.t === 'nook' ? 98 : FLOOR);
  drawFront(c, r, x, y);
  if (r.t === 'kitchen' && DAY.state.kitchen < 3) DAY.drawKitchen(c, x, roomY(r), 1);
  if (hasRoof(r) && images['roof_' + r.t]) drawPart(c, 'roof_' + r.t, x, y);
}
const roomOn = (c, s) => ship.rooms.find(r => r.s === s && c >= r.c && c < r.c + ROOMS[r.t].w);
/* flat tops get a railing and pots, free ends a corner of shingles */
function drawEdges(c) {
  for (const r of ship.rooms) {
    if (ROOMS[r.t].low || hasRoof(r)) continue;
    const w = ROOMS[r.t].w,
      y = roomY(r) - FLOOR,
      free = i => !roomOn(i, r.s + 1);
    if (!roomOn(r.c - 1, r.s)) drawPart(c, 'eave_l', roomX(r), y);
    if (!roomOn(r.c + w, r.s)) drawPart(c, 'eave_r', roomX(r) + w * CELL, y);
    if (r.t === 'ladder') continue;
    for (let i = r.c; i < r.c + w; i++) {
      if (!free(i)) continue;
      const x = GRID_X + i * CELL,
        n = roomOn(i + 1, r.s);
      drawPart(c, 'terrace', x, y);
      if (i === r.c + w - 1 || !free(i + 1))
        c.drawImage(images.terrace, 0, 0, 18, images.terrace.height, x + CELL - (n ? 6 : 3), y - 36, 6, 39);
      if (i % 5 === 2) drawPart(c, 'terrace_pots', x, y);
    }
  }
}
function drawHull(c) {
  const img = images.hull,
    [a, b, w, h] = BOAT_ART.at.hull,
    K = BOAT_ART.k,
    cut = 841 - a;
  if (!ship.ext) return drawPart(c, 'hull');
  c.drawImage(img, 0, 0, cut * K, img.height, a, b, cut, h - b);
  c.drawImage(img, cut * K, 0, img.width - cut * K, img.height, 841 + extW(), b, w - 841, h - b);
  for (let i = 0; i < ship.ext; i++) c.drawImage(images.hull_more, 841 + i * HULL_ADD - 0.3, b, HULL_ADD + 0.6, h - b);
}
const roomsBackToFront = () =>
  [...ship.rooms].sort((a, b) => a.s - b.s || (a.t === 'ladder') - (b.t === 'ladder') || a.c - b.c);
function drawRooms(c) {
  const L = roomsBackToFront();
  for (const r of L) if (r.t !== 'ladder') drawRoom(c, r);
  drawEdges(c);
  for (const r of L) if (r.t === 'ladder') drawRoom(c, r);
}
/* everything of the boat that stands still behind the hero */
function drawShipBody(c) {
  drawRooms(c);
  FISH.drawRod(c);
  drawPart(c, 'pole', extW());
  drawPart(c, 'helm', helmX() - 6, DECK);
  drawHull(c);
  OPENING.drawName(c);
}
const drawOnDeck = c => DECOR.draw(c, 'deck');
/* plants on the house: at the stern corner, up the free side of upper rooms, and over the free end of a flat roof */
function vines() {
  const L = [];
  for (const r of ship.rooms) {
    const w = ROOMS[r.t].w;
    if (w < 3 || ROOMS[r.t].glass) continue;
    const y = roomY(r) - FLOOR,
      left = !roomOn(r.c - 1, r.s),
      right = !roomOn(r.c + w, r.s);
    if (left && !r.s) L.push(['vine', roomX(r), y]);
    if (left && r.s) L.push(['vine_side', roomX(r), y]);
    if (right && !hasRoof(r)) L.push(['vine_drape', roomX(r) + w * CELL, y]);
  }
  return L;
}
/* what stands before the hero: [picture, x, y, does the wind move it]. Each is a sheet of its own, so nothing has to be painted for it */
function frontParts() {
  const L = [];
  for (const r of ship.rooms) if (r.t === 'greenhouse') L.push([r.c || r.s ? 'rail_greenhouse' : 'rail_greenhouse_stern', roomX(r), roomY(r) - FLOOR]); // prettier-ignore
  L.push(['porch', 0, 0]);
  for (const q of vines()) L.push([...q, 1]);
  L.push(['rail_bow', extW(), 0]);
  return L;
}
const swayOf = ([, x, y, wind]) =>
  wind && !calm && effects ? Math.sin(time * 1.1 + x * 0.02) * 0.009 + Math.sin(time * 2.7 + y) * 0.004 : 0;
/* The boat as one sheet (js/draw.js). It is painted again only when something on it changed: never because the camera moved */
let shipTurn = 0;
function shipKey() {
  if (shipDirty) shipTurn++;
  shipDirty = false;
  return [shipTurn, nightStep(), DAY.state.n, fineness(), ship.ext].join();
}
/* Where the card paints, the boat is laid together from its pictures in every frame, two hundred of them, and there is nothing to paint again.
   Only two things are kept: the rooms seen through the windows, and the small boat for the mirror. They are layers of the card, made anew with shipKey */
const keptFor = {};
function kept(name, w, h, f, now = shipNow) {
  const q = GLASS.layers()[name];
  if (q && q === keptFor[name]?.q && keptFor[name].key === now) return q;
  keptFor[name] = { key: now, q: GLASS.layer(name, w, h, f) };
  return keptFor[name].q;
}
let shipNow = '';
function drawShip(c) {
  const key = shipKey();
  if (key !== shipNow) views.forEach(v => (v.fresh = false));
  shipNow = key;
  c.save();
  c.translate(ship.x, ship.bob);
  drawShipBody(c);
  c.restore();
}
const smallShip = () =>
  kept('small', 900 + extW(), KEEL - SHIP_PIC_Y, c => {
    c.translate(-SHIP_PIC_X, -SHIP_PIC_Y);
    drawShipBody(c);
    PORCH.drawStill(c);
    drawOnDeck(c);
    for (const q of frontParts()) stampPart(c, ...q);
  });
function cacheShip(c) {
  views.forEach(v => (v.fresh = false));
  parts.clear();
  c.save();
  c.translate(ship.x, ship.bob);
  drawShipBody(c);
  c.restore();
  /* once more, one pixel a unit: for its mirror in the water */
  shipCanvas.width = 900 + extW();
  shipCanvas.height = KEEL - SHIP_PIC_Y;
  shipCtx.imageSmoothingQuality = 'low';
  shipCtx.drawImage(c.canvas, 0, 0, c.canvas.width / fineness(), c.canvas.height / fineness());
  shipCtx.setTransform(1, 0, 0, 1, -SHIP_PIC_X, -SHIP_PIC_Y);
  shipCtx.imageSmoothingQuality = 'medium';
  PORCH.drawStill(shipCtx);
  drawOnDeck(shipCtx);
  for (const q of frontParts()) stampPart(shipCtx, ...q);
}
/* Rails, vines, and the flag come from copies in the size of the screen, not from the large pictures */
const parts = new Map();
function partOf(n) {
  let p = parts.get(n);
  if (p) return p;
  const [a, b, w, h] = BOAT_ART.at[n],
    k = fineness();
  p = document.createElement('canvas');
  p.width = Math.ceil((w - a) * k);
  p.height = Math.ceil((h - b) * k);
  const q = p.getContext('2d');
  q.imageSmoothingQuality = 'medium';
  q.drawImage(n === 'flag' ? OPENING.flag() : images[n], 0, 0, (w - a) * k, (h - b) * k);
  parts.set(n, p);
  return p;
}
function stampPart(c, n, x = 0, y = 0) {
  if (c.glass) return drawPart(c, n, x, y);
  const [a, b] = BOAT_ART.at[n],
    p = partOf(n),
    k = fineness();
  c.drawImage(p, x + a, y + b, p.width / k, p.height / k);
}
function drawFlag(c) {
  const [, , w, h] = BOAT_ART.at.flag,
    x0 = 1038 - w + extW(),
    im = c.glass ? OPENING.flag() : partOf('flag'),
    K = im.width / w,
    wind = calm ? 0 : time * 4.2;
  if (!c.glass) c.imageSmoothingQuality = 'low';
  for (let i = 0; i < w; i += 3) {
    const k = 1 - i / w,
      n = Math.min(3, w - i);
    c.drawImage(im, i * K, 0, n * K, im.height, x0 + i, 182 + Math.sin(wind + i * 0.07) * 5 * k, n + 0.15, h);
  }
  c.imageSmoothingQuality = 'medium';
}
/* a touch on the house itself: the chimney puffs, and leaves and petals shake loose from the plants that hang over an edge */
function tapHouse(x, y) {
  for (const r of ship.rooms) {
    const q = hasRoof(r) && ROOFS[r.t].smoke;
    if (!q) continue;
    const a = roomX(r) + q[0],
      b = roomY(r) - FLOOR + q[1];
    if (Math.abs(x - a) > 26 || y < b - 24 || y > b + 52) continue;
    for (let i = 0; i < 5; i++)
      addParticle({ x: a + i * 3 - 6, y: b - i * 5, vx: 6 - i * 2, vy: -20 - i * 3, life: 3, r: 7, c: '#ffffff', loc: 1, grow: 7, soft: 1 }); // prettier-ignore
    SOUND.play('puff');
    return true;
  }
  const v = vines().find(([n, a, b]) => n === 'vine_drape' && Math.abs(x - a) < 30 && y > b + 6 && y < b + 46);
  if (!v) return false;
  for (let i = 0; i < 7; i++)
    addParticle({ x: v[1] - 20 + i * 6, y: v[2] + 14 + (i % 3) * 9, vx: i * 5 - 16, vy: 6, g: 26, life: 2.2, r: 3, c: ['#9ccb52', '#e9b74a', '#5c9a4a'][i % 3], loc: 1 }); // prettier-ignore
  SOUND.play('leaf');
  return true;
}
