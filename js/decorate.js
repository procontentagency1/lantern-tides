/* Decorate: drag things about in a room or on the deck. */
'use strict';

/* ================= DECORATE: drag things about in a room or on the deck =================
   A picked-up thing takes along whatever stands on it. It drops onto the nearest surface below the finger. */
let decorZone = null,
  selectedThing = null,
  thingDrag = null,
  decorUndo = [],
  decorAt = null, // the middle of the view on deck, when the raft makes it too long for one picture
  decorPan = null;
const decorMessage = (s, bad) => {
  $('dMsg').textContent = s;
  $('dMsg').classList.toggle('bad', !!bad);
};
const thingName = o => DECOR.THINGS[o.i].n;
function setDecorate(r) {
  if (r === decorZone) return;
  fingers.clear();
  hold = null;
  stopTrip();
  HERO.cancel();
  selectedThing = thingDrag = null;
  decorUndo = [];
  decorZone = r;
  document.body.classList.toggle('building', !!r);
  $('deco').hidden = !r;
  $('deco').classList.remove('folded', 'moving');
  decorPan = null;
  decorAt = r === 'deck' && RAFT.whole() ? player.x : null;
  if (r) {
    DECOR.list(r);
    toastTime = 0.01;
    ship.thr = 0;
    decorMessage('Drag anything. Take more out of the drawer below.');
    fillShelf();
  } else {
    shipDirty = true;
    saveGame();
    canvas.focus();
  }
}
const rememberDecor = () => {
  decorUndo.push(JSON.stringify(DECOR.pack()));
  if (decorUndo.length > 30) decorUndo.shift();
};
function fillShelf() {
  const L = [...new Set(DECOR.stash.map(o => o.i))];
  $('dlist').innerHTML = L.length ? '' : '<p>Nothing in store. Make more at a toolbox or workbench.</p>';
  for (const i of L) {
    const b = document.createElement('button');
    b.className = 'card';
    b.innerHTML = `${DECOR.thumb(i, innerHeight < 520 ? 36 : 54)}<small>${DECOR.THINGS[i].n}${DECOR.stock(i) > 1 ? ` ×${DECOR.stock(i)}` : ''}</small>`;
    $('dlist').append(b);
    b.onclick = () => takeOut(i);
  }
  $('dTurn').disabled = $('dStore').disabled = !selectedThing;
  $('dUndo').disabled = !decorUndo.length;
  $('deco').style.setProperty('--shelf', $('dlist').offsetHeight + 'px');
}
/* out of store: into the free spot nearest the middle of the view. If the same kind of thing is picked, the new one takes its place */
function takeOut(i) {
  const old = selectedThing;
  if (old && old.i !== i && DECOR.kin(old.i) === DECOR.kin(i)) {
    rememberDecor();
    selectedThing = DECOR.swap(DECOR.zone(decorZone), old, i);
    shipDirty = true;
    decorMessage(
      `${thingName(selectedThing)} takes its place. The ${DECOR.THINGS[old.i].n.toLowerCase()} is in store.`,
    );
    fillShelf();
    return saveGame();
  }
  const Z = DECOR.zone(decorZone),
    L = DECOR.list(decorZone),
    w = DECOR.w({ i }),
    mid = camera.x - ship.x - Z.x0 - w / 2;
  let best = null;
  rememberDecor();
  for (const y0 of [150, 104, 40]) {
    for (let d = 0; d < 1200 && !best; d += 6)
      for (const s of [1, -1]) {
        const o = { i, x: Math.round((mid + d * s) / 2) * 2, y: y0 };
        o.y = DECOR.rest(Z, o);
        if (!DECOR.blocked(Z, o)) {
          best = o;
          break;
        }
      }
    if (best) break;
  }
  if (!best) {
    decorUndo.pop();
    return decorMessage(
      decorZone === 'deck' && 'wall ceil'.includes(DECOR.THINGS[i].t)
        ? 'That needs a wall. Try it in a room.'
        : DECOR.THINGS[i].t === 'string'
          ? 'It hangs between two lantern posts on deck. Put up two of them first.'
          : DECOR.list(decorZone).some(o => DECOR.kin(o.i) === DECOR.kin(i))
            ? 'No free spot. Pick the old one first, and this takes its place.'
            : 'No free spot. Move something aside first.',
      true,
    );
  }
  best = { ...DECOR.take(i), ...best };
  L.push(best);
  if (decorZone === 'deck') DECOR.restring();
  selectedThing = best;
  shipDirty = true;
  decorMessage(`${thingName(best)} is out. Drag it where you like.`);
  fillShelf();
  saveGame();
}
function moveThing(cx, cy) {
  /* at the edge of the screen the picture comes along */
  if (decorAt != null && Math.abs(cx - innerWidth / 2) > innerWidth / 2 - 80)
    decorAt = clamp(decorAt + 9 * Math.sign(cx - innerWidth / 2), tail() + 260, bowX() - 260);
  const [x, y] = toShip(cx, cy),
    Z = DECOR.zone(decorZone),
    o = thingDrag.o;
  o.x = Math.round(clamp(x - Z.x0 - thingDrag.gx, Z.a, Z.b - DECOR.w(o)) / 2) * 2;
  o.y = Z.y0 - y - thingDrag.gy;
  o.y = DECOR.rest(Z, o, [o, ...thingDrag.up.map(u => u[0])]);
  for (const [q, dx, dy] of thingDrag.up) {
    q.x = o.x + dx;
    q.y = o.y + dy;
  }
  thingDrag.err = DECOR.blocked(Z, o, [o, ...thingDrag.up.map(u => u[0])]);
  thingDrag.moved = true;
  $('deco').classList.add('moving');
  decorMessage(thingDrag.err || thingName(o), !!thingDrag.err);
  if (decorZone === 'deck') shipDirty = true;
}
function drawMarks() {
  const Z = DECOR.zone(decorZone),
    box = (o, c, w) => {
      ctx.strokeStyle = c;
      ctx.lineWidth = w;
      ctx.beginPath();
      ctx.roundRect(Z.x0 + o.x - 3, Z.y0 - o.y - DECOR.h(o) - 3, DECOR.w(o) + 6, DECOR.h(o) + 6, 5);
      ctx.stroke();
    };
  ctx.globalAlpha = 0.5;
  for (const o of DECOR.list(decorZone)) if (o !== selectedThing) box(o, '#fff', 1);
  ctx.globalAlpha = 1;
  if (selectedThing) box(selectedThing, thingDrag?.err ? '#ff5a48' : '#ffd84a', 3);
}
canvas.addEventListener('pointerdown', e => {
  if (!decorZone || !e.isPrimary) return;
  const [x, y] = toShip(e.clientX, e.clientY),
    Z = DECOR.zone(decorZone),
    o = DECOR.find(decorZone, x, y, clamp((12 * screenW) / innerWidth / scale, 6, 20));
  selectedThing = o || null;
  fillShelf();
  if (!o) {
    if (decorAt != null) {
      canvas.setPointerCapture(e.pointerId);
      decorPan = { sx: e.clientX, at: decorAt };
    }
    return decorMessage(
      decorAt == null ? 'Drag anything to move it.' : 'Drag a thing to move it, or the picture to look along the boat.',
    );
  }
  canvas.setPointerCapture(e.pointerId);
  rememberDecor();
  decorMessage(`${thingName(o)} selected.`);
  thingDrag = {
    o,
    gx: x - Z.x0 - o.x,
    gy: Z.y0 - y - o.y,
    from: [o.x, o.y],
    up: DECOR.riders(Z, o).map(q => [q, q.x - o.x, q.y - o.y]),
    sx: e.clientX,
    sy: e.clientY,
  };
});
canvas.addEventListener('pointermove', e => {
  if (decorPan && e.isPrimary)
    decorAt = clamp(
      decorPan.at - ((e.clientX - decorPan.sx) * screenW) / innerWidth / scale,
      tail() + 260,
      bowX() - 260,
    );
  if (
    thingDrag &&
    e.isPrimary &&
    (thingDrag.moved || Math.hypot(e.clientX - thingDrag.sx, e.clientY - thingDrag.sy) > 5)
  )
    moveThing(e.clientX, e.clientY);
});
const dropThing = e => {
  decorPan = null;
  if (!thingDrag || !e.isPrimary) return;
  const d = thingDrag;
  thingDrag = null;
  $('deco').classList.remove('moving');
  if (!d.moved) {
    decorUndo.pop();
    return fillShelf();
  }
  if (d.err) {
    [d.o.x, d.o.y] = d.from;
    for (const [q, dx, dy] of d.up) {
      q.x = d.o.x + dx;
      q.y = d.o.y + dy;
    }
    decorUndo.pop();
    decorMessage(`${d.err} Back where it was.`, true);
  } else decorMessage(`${thingName(d.o)} is in place.`);
  if (decorZone === 'deck') {
    DECOR.restring();
    shipDirty = true;
  }
  fillShelf();
  saveGame();
};
canvas.addEventListener('pointerup', dropThing);
canvas.addEventListener('pointercancel', dropThing);
$('dTurn').onclick = () => {
  if (!selectedThing) return;
  rememberDecor();
  selectedThing.f ? delete selectedThing.f : (selectedThing.f = 1);
  shipDirty = true;
  fillShelf();
  saveGame();
};
$('dStore').onclick = () => {
  if (!selectedThing) return;
  if (DECOR.needed(decorZone, selectedThing))
    return decorMessage(`The ${thingName(selectedThing).toLowerCase()} can move, but this room needs it.`, true);
  rememberDecor();
  DECOR.store(DECOR.zone(decorZone), selectedThing);
  if (decorZone === 'deck') DECOR.restring();
  decorMessage(`${thingName(selectedThing)} is in store.`);
  selectedThing = null;
  shipDirty = true;
  fillShelf();
  saveGame();
};
$('dUndo').onclick = () => {
  const h = decorUndo.pop();
  if (!h) return;
  DECOR.load(JSON.parse(h));
  selectedThing = null;
  shipDirty = true;
  fillShelf();
  decorMessage('Undone.');
  saveGame();
};
$('dDone').onclick = () => setDecorate(null);
