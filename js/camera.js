/* Where the camera looks and how far it zooms. */
'use strict';

let screenW = 1,
  screenH = 1,
  scale = 1,
  viewW = 1,
  viewH = 1;
function resizeCanvas() {
  const d = Math.min(devicePixelRatio || 1, 2),
    k = Math.min(1, (touch ? 1700 : 2000) / (Math.max(innerWidth, innerHeight) * d)) * sharpness;
  screenW = canvas.width = Math.round(innerWidth * d * k);
  screenH = canvas.height = Math.round(innerHeight * d * k);
}
addEventListener('resize', resizeCanvas);
resizeCanvas();
const drawerHeight = (editor, drawer) => ($(editor).classList.contains('folded') ? 0 : $(drawer).offsetHeight);
function moveCamera(dt, snap) {
  const s0 = screenH / VIEW_H,
    wide = 1600 * s0 <= screenW * 1.02;
  let tx, ty, z;
  const px = player.x + (player.on === 'ship' ? ship.x : 0),
    mid = ship.x + (sternX + bowX()) / 2;
  const px0 = screenW / innerWidth,
    small = innerHeight < 520,
    fit = w => screenW / (w * s0); // fit(w): zoom that shows w units across
  if (DEEP.st) {
    ({ x: tx, y: ty, z } = DEEP.view(s0));
  } else if (arranging) {
    // ship sits in the space above the panel
    const top = $('bBar').offsetHeight + 14,
      low = drawerHeight('build', 'palette') + 10,
      room = (innerHeight - top - low) * px0;
    z = Math.min(1, fit(910 + extW()), room / (680 * s0));
    tx = mid;
    ty = 30 + VIEW_H / z / 2 - (top * px0) / (s0 * z);
  } else if (decorZone === 'deck') {
    const top = 60,
      low = drawerHeight('deco', 'dlist') + 14;
    /* boat and raft together are too long to work on: the picture follows him, and then the finger */
    z = Math.min(1.5, fit(bowX() - sternX + 70));
    tx = decorAt == null ? mid : ship.x + clamp(decorAt, tail() + 260, bowX() - 260);
    ty = DECK + 40 - ((innerHeight / 2 - low) * px0) / (s0 * z);
    if (innerHeight - low - top < 200) ty += 14;
  } else if (decorZone || player.room) {
    // the open room fills what the signs leave free; on a narrow screen it follows the hero
    const q = DECOR.frame(decorZone || player.room),
      top = decorZone ? $('dBar').offsetHeight + 14 : small ? 8 : $('hud').offsetHeight + 18, // on its side the signs stand beside the room
      down = decorZone ? drawerHeight('deco', 'dlist') + 8 : 8;
    const css = Math.min(
      (innerHeight - top - down) / (q.h + 8),
      Math.max(innerWidth / (q.w + 24), decorZone ? 0 : innerWidth / 300),
      3,
    );
    z = (css * px0) / s0;
    const half = innerWidth / css / 2;
    tx =
      ship.x +
      (half * 2 >= q.w ? q.x + q.w / 2 : clamp(player.x + player.dir * 20, q.x + half - 10, q.x + q.w - half + 10));
    ty = q.y + q.h / 2 - (top - down) / 2 / css;
  } else if (atHelm()) {
    z = Math.min(1, fit(860)) * (RAFT.here() ? 0.86 : 1); // what she tows belongs to the picture
    tx = mid + ship.v * 0.5;
    if (!wide) tx = mid + ship.v * 0.3 + (screenW / (s0 * z) < 1000 ? 60 : 0);
    if (RAFT.here()) tx -= 110;
    ty = 449;
  } else if (!hasMoved && wide && !ship.thr && player.on === 'ship') {
    z = 1;
    tx = ship.x + 800;
    ty = 449;
  } // opening shot = the picture
  else if (INDOORS.now()) {
    // a room in town, like a room on the boat
    const q = INDOORS.frame(INDOORS.now()),
      top = small ? 8 : $('hud').offsetHeight + 18,
      css = Math.min((innerHeight - top - 8) / (q.h + 8), Math.max(innerWidth / (q.w + 24), innerWidth / 300), 3),
      half = innerWidth / css / 2;
    z = (css * px0) / s0;
    tx = half * 2 >= q.w ? q.x + q.w / 2 : clamp(player.x + player.dir * 20, q.x + half - 10, q.x + q.w - half + 10);
    ty = q.y + q.h / 2 - (top - 8) / 2 / css;
  } else if (player.on === 'land') {
    // the place fills the screen, and one strip of water lies below
    z = Math.min(1.55, fit(520)) * userZoom;
    z = Math.max(z, fit(2600));
    const h = VIEW_H / z,
      w = screenW / (s0 * z),
      [a, b] = (quayAt(player.x) || PORTS[0]).quay;
    tx = b - a > w - 240 ? clamp(px + player.dir * 30, a + w / 2 - 120, b - w / 2 + 120) : (a + b) / 2;
    ty = Math.max(h / 2, SHORE + (FISH.st ? 96 : FISH.rod() ? 62 : 44) - h / 2);
  } else {
    z = Math.min(small ? 1.6 : 1.28, fit(520));
    tx = px + player.dir * 30 + ship.v * 0.22;
    ty = player.y - (small ? 60 : 100);
  }
  const free = !arranging && !player.room && !decorZone && !DEEP.st && player.on === 'ship';
  if (free) z = Math.max(z * userZoom * (1 - 0.42 * SAIL.away()), fit(2600));
  const h = VIEW_H / z;
  if (free) ty = h >= VIEW_H ? h / 2 : clamp(ty, h / 2 - 0, VIEW_H - h / 2); // tall phones get extra water, where the thumbs are
  if (atHelm()) {
    const px = (s0 * z * innerWidth) / screenW,
      low = ty + h / 2 - ($('helm').offsetHeight + 26) / px;
    if (low < 796) ty += 796 - low;
  } // keep the drifting things above the helm panel
  const k = snap ? 1 : 1 - Math.exp(-dt * 3.2),
    kx = snap ? 1 : 1 - Math.exp(-dt * 4.5);
  camera.x += ship.v * dt * (player.on === 'ship' && !snap ? 1 : 0);
  camera.x = lerp(camera.x, tx, kx);
  camera.y = lerp(camera.y, ty, k);
  camera.z = lerp(camera.z, z, k);
  scale = s0 * camera.z;
  viewW = screenW / scale;
  viewH = screenH / scale;
}
