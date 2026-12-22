/* Arrange: move, swap, store, and add rooms on the grid. */
'use strict';

let selectedRoom = null,
  roomDrag = null,
  buildUndo = [];
const layoutSnapshot = () => ({ r: ship.rooms.map(({ t, c, s, k }) => ({ t, c, s, k })), e: ship.ext });
function setArrange(on) {
  if (on === arranging) return;
  fingers.clear();
  hold = null;
  arranging = on;
  document.body.classList.toggle('building', on);
  $('build').hidden = !on;
  selectedRoom = roomDrag = null;
  buildUndo = [];
  $('build').classList.remove('folded', 'moving');
  $('bTray').hidden = true;
  if (on) {
    toastTime = 0.01;
    ship.thr = 0;
    player.st = 'walk';
    player.room = null;
    if (player.on === 'ship') {
      player.x = 1077 + extW();
      player.y = DECK;
      landOn(DECK);
    }
    arrangeMessage('Drag a room. Same width: they swap places.');
    fillPalette();
  } else {
    PIP.settle();
    if (player.on === 'ship') {
      player.x = 1077 + extW();
      landOn(DECK);
    }
    hasMoved = false;
    const n = DECOR.clearDeck();
    if (n) {
      shipDirty = true;
      toast(`${n} thing${n > 1 ? 's' : ''} from the deck went into your Decorate list to keep the way clear.`, 4.5);
    }
    saveGame();
    canvas.focus();
  }
}

function arrangeMessage(s, bad) {
  $('bMsg').textContent = s;
  $('bMsg').classList.toggle('bad', !!bad);
}
const roomsLeft = t => ROOMS[t].stock - ship.rooms.filter(r => r.t === t).length;
function fillPalette() {
  $('palette').innerHTML = '';
  for (const t of Object.keys(ROOMS).sort((a, b) => (roomsLeft(b) > 0) - (roomsLeft(a) > 0))) {
    const b = document.createElement('button');
    b.className = 'card';
    b.dataset.t = t;
    b.disabled = roomsLeft(t) < 1;
    const c = document.createElement('canvas'),
      w = ROOMS[t].w * CELL;
    c.width = w + (t === 'greenhouse' ? 40 : 0);
    c.height = 158;
    const q = c.getContext('2d');
    t === 'greenhouse'
      ? q.drawImage(images.front_greenhouse, 0, 0, 308, 215, 0, 0, 226, 158)
      : t === 'ladder'
        ? q.drawImage(images.ladder, 0, -35)
        : t === 'nook'
          ? q.drawImage(images.nook, 0, 60)
          : q.drawImage(images['front_' + t], 0, 0);
    const l = document.createElement('small');
    l.textContent = ROOMS[t].name + (roomsLeft(t) > 1 ? ` ×${roomsLeft(t)}` : '');
    b.append(c, l);
    b.addEventListener('pointerdown', e => {
      if (b.disabled) return;
      if (e.pointerType === 'mouse') e.preventDefault();
      roomDrag = {
        t,
        from: null,
        off: ROOMS[t].w / 2,
        sx: e.clientX,
        sy: e.clientY,
        live: false,
        touch: e.pointerType !== 'mouse',
      };
      selectedRoom = null;
    });
    b.onclick = e => {
      if (b.disabled || roomDrag?.live) return;
      roomDrag = { t, from: null, off: ROOMS[t].w / 2, live: true, carry: true };
      arrangeMessage(`Pick a spot for the ${ROOMS[t].name.toLowerCase()}.`);
      moveGhost(e.clientX, e.clientY);
    };
    $('palette').append(b);
  }
  $('bStore').disabled = !selectedRoom;
  $('bUndo').disabled = !buildUndo.length;
  $('bHull').lastChild.textContent = ship.ext < 2 ? 'Longer hull' : 'Shorter hull';
  $('build').style.setProperty('--shelf', $('palette').offsetHeight + 'px');
}
function toShip(cx, cy) {
  const k = screenW / innerWidth;
  return [camera.x + (cx * k - screenW / 2) / scale - ship.x, camera.y + (cy * k - screenH / 2) / scale];
}
function roomAt(cx, cy) {
  const [x, y] = toShip(cx, cy);
  return ship.rooms.find(r => {
    const m = ROOMS[r.t];
    return x >= roomX(r) && x < roomX(r) + m.w * CELL && y <= roomY(r) && y > roomY(r) - (m.low ? 98 : FLOOR);
  });
}
function moveGhost(cx, cy) {
  if (!roomDrag.carry) $('build').classList.add('moving'); // the drawer makes way for the hand
  const [x, y] = toShip(cx, cy),
    w = ROOMS[roomDrag.t].w;
  roomDrag.px = x;
  roomDrag.py = y;
  let c = Math.round((x - GRID_X) / CELL - roomDrag.off);
  if (c > -2 && c + w < cells() + 2) c = clamp(c, 0, cells() - w);
  const s = clamp(Math.floor((DECK - y) / FLOOR), 0, MAX_FLOORS);
  roomDrag.c = c;
  roomDrag.s = s;
  /* try the plain move first, then a swap with a room of the same width */
  const rest = ship.rooms.filter(r => r !== roomDrag.from),
    me = { t: roomDrag.t, c, s, k: roomDrag.from?.k };
  roomDrag.next = [...rest, me];
  roomDrag.err = checkLayout(roomDrag.next);
  roomDrag.swap = null;
  if (roomDrag.err && roomDrag.from) {
    const o = rest.find(r => r.c === c && r.s === s && ROOMS[r.t].w === w);
    if (o) {
      const L = [...rest.filter(r => r !== o), me, { t: o.t, c: roomDrag.from.c, s: roomDrag.from.s, k: o.k }],
        e = checkLayout(L);
      if (!e) {
        roomDrag.next = L;
        roomDrag.err = '';
        roomDrag.swap = o;
      } else roomDrag.err = e;
    }
  }
  const nm = ROOMS[roomDrag.t].name;
  if (roomDrag.from && c === roomDrag.from.c && s === roomDrag.from.s) arrangeMessage(`${nm} selected.`);
  else
    roomDrag.err
      ? arrangeMessage(roomDrag.err, true)
      : arrangeMessage(
          roomDrag.swap
            ? `Swap with the ${ROOMS[roomDrag.swap.t].name.toLowerCase()}.`
            : `Release to place the ${nm.toLowerCase()} here.`,
        );
}
function applyLayout(next, ext = ship.ext) {
  buildUndo.push(layoutSnapshot());
  if (buildUndo.length > 40) buildUndo.shift();
  ship.rooms = nameRooms(next.map(r => addRoomId({ t: r.t, c: r.c, s: r.s, k: r.k })));
  ship.ext = ext;
  selectedRoom = null;
  shipDirty = true;
  fillPalette();
  saveGame();
}
function dropRoom() {
  $('build').classList.remove('moving');
  const d = roomDrag;
  roomDrag = null;
  if (!d) return;
  if (d.from && d.c === d.from.c && d.s === d.from.s) {
    selectedRoom = d.from;
    arrangeMessage(`${ROOMS[d.t].name}. Drag it, or tap the crate to store it.`);
    fillPalette();
    return;
  }
  if (d.err) {
    arrangeMessage(d.err, true);
    fillPalette();
    return;
  }
  applyLayout(d.next);
  arrangeMessage(d.swap ? 'The rooms swapped places.' : `${ROOMS[d.t].name} is in place.`);
}
canvas.addEventListener('pointerdown', e => {
  canvas.focus();
  if (!arranging || !e.isPrimary) return;
  if (roomDrag?.carry) {
    moveGhost(e.clientX, e.clientY);
    dropRoom();
    return;
  }
  const r = roomAt(e.clientX, e.clientY);
  selectedRoom = null;
  if (r) {
    const [x] = toShip(e.clientX, e.clientY);
    roomDrag = { t: r.t, from: r, off: (x - roomX(r)) / CELL, live: true, sx: e.clientX, sy: e.clientY };
    moveGhost(e.clientX, e.clientY);
  } else arrangeMessage('Drag a room to move it.');
  fillPalette();
});
addEventListener('pointermove', e => {
  if (!roomDrag || !e.isPrimary) return;
  if (!roomDrag.live) {
    const dx = Math.abs(e.clientX - roomDrag.sx),
      dy = roomDrag.sy - e.clientY;
    if (dy > 14 || (!roomDrag.touch && dx > 10)) roomDrag.live = true;
    else return;
  }
  moveGhost(e.clientX, e.clientY);
});
addEventListener('pointerup', e => {
  if (!roomDrag || !e.isPrimary || roomDrag.carry) return;
  if (!roomDrag.live) {
    roomDrag = null;
    return;
  }
  /* where the finger is, not where it began: a touch always reports the card it started on */
  if (!roomDrag.from && document.elementFromPoint(e.clientX, e.clientY)?.closest('#palette, .tools, .fold')) {
    roomDrag = null;
    $('build').classList.remove('moving');
    arrangeMessage('Placement cancelled.');
    return;
  }
  if (roomDrag.next) dropRoom();
});
addEventListener('pointercancel', () => {
  if (roomDrag && !roomDrag.carry) roomDrag = null;
  $('build').classList.remove('moving');
});
$('bStore').onclick = () => {
  if (!selectedRoom) return;
  const n = ship.rooms.filter(r => r !== selectedRoom),
    e = checkLayout(n);
  if (e) return arrangeMessage('Move the room above it first. ' + e, true);
  const nm = ROOMS[selectedRoom.t].name;
  applyLayout(n);
  arrangeMessage(`${nm} is in storage. Put it back any time from the list.`);
};
$('bUndo').onclick = () => {
  const h = buildUndo.pop();
  if (!h) return;
  ship.rooms = nameRooms(h.r.map(addRoomId));
  ship.ext = h.e;
  selectedRoom = null;
  shipDirty = true;
  fillPalette();
  arrangeMessage('Undone.');
  saveGame();
};
$('bHull').onclick = () => {
  const e = ship.ext < 2 ? ship.ext + 1 : 0,
    er = checkLayout(ship.rooms, e);
  if (er) return arrangeMessage('Clear the extra deck before you shorten the hull.', true);
  applyLayout(ship.rooms, e);
  arrangeMessage(`The deck is now ${cells()} squares long.`);
};
$('bReset').onclick = () => {
  applyLayout(firstLayout(), 0);
  arrangeMessage('Back to the first layout.');
};
$('bMore').onclick = () => {
  $('bTray').hidden = !$('bTray').hidden;
  $('bMore').setAttribute('aria-expanded', !$('bTray').hidden);
};
$('bTray').addEventListener('click', () => ($('bTray').hidden = true));
canvas.addEventListener('pointerdown', () => ($('bTray').hidden = true));
for (const [b, e] of [
  ['bFold', 'build'],
  ['dFold', 'deco'],
])
  $(b).onclick = () => $(e).classList.toggle('folded');
$('bDone').onclick = () => setArrange(false);

function drawArrange() {
  const x0 = ship.x,
    n = cells(),
    by = ship.bob;
  ctx.save();
  ctx.translate(x0, by);
  ctx.fillStyle = 'rgba(12,58,104,.34)';
  ctx.fillRect(GRID_X, DECK - FLOOR * MAX_FLOORS, n * CELL, FLOOR * MAX_FLOORS);
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = 'rgba(255,255,255,.42)';
  ctx.beginPath();
  for (let i = 0; i <= n; i++) {
    ctx.moveTo(GRID_X + i * CELL, DECK);
    ctx.lineTo(GRID_X + i * CELL, DECK - FLOOR * MAX_FLOORS);
  }
  for (let i = 0; i <= MAX_FLOORS; i++) {
    ctx.moveTo(GRID_X, DECK - i * FLOOR);
    ctx.lineTo(GRID_X + n * CELL, DECK - i * FLOOR);
  }
  ctx.stroke();
  ctx.globalAlpha = 0.92;
  const d = roomDrag?.live ? roomDrag : null;
  for (const r of roomsBackToFront()) if (r !== d?.from) drawRoom(ctx, r, false);
  ctx.globalAlpha = 1;
  ctx.lineWidth = 3;
  for (const r of ship.rooms) {
    const on = r === selectedRoom || r === d?.swap;
    ctx.strokeStyle = on ? '#ffd84a' : 'rgba(255,255,255,.75)';
    ctx.lineWidth = on ? 6 : 2;
    const h = ROOMS[r.t].low ? 98 : FLOOR;
    ctx.strokeRect(roomX(r) + 2, roomY(r) - h + 2, ROOMS[r.t].w * CELL - 4, h - 4);
  }
  if (d && d.next) {
    const w = ROOMS[d.t].w * CELL,
      x = GRID_X + d.c * CELL,
      y = DECK - d.s * FLOOR,
      h = ROOMS[d.t].low ? 98 : FLOOR;
    ctx.fillStyle = d.err ? 'rgba(220,50,40,.5)' : 'rgba(90,220,120,.45)';
    ctx.fillRect(x, y - h, w, h);
    ctx.strokeStyle = d.err ? '#ff6a58' : '#9dffb0';
    ctx.lineWidth = 5;
    ctx.strokeRect(x, y - h, w, h);
    ctx.globalAlpha = 0.8;
    const fake = { t: d.t, c: 0, s: 0, a: 1 };
    ctx.translate(d.px - d.off * CELL - GRID_X, d.py - DECK + h / 2);
    const keep = ship.rooms;
    ship.rooms = [];
    drawRoom(ctx, fake, false);
    ship.rooms = keep;
    ctx.globalAlpha = 1;
  }
  ctx.restore();
}
