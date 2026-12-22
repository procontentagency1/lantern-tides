/* Saving, in this browser only. */
'use strict';

/* Saves made before 22 December 2026 name the rooms in Indonesian. They are read with the new names. */
const OLD_ROOMS = {
  dapur: 'kitchen',
  perpus: 'library',
  kamar: 'bedroom',
  kaca: 'greenhouse',
  bengkel: 'workshop',
  gudang: 'storeroom',
  tangga: 'ladder',
};
const englishRooms = text =>
  text &&
  text.replace(/"(dapur|perpus|kamar|kaca|bengkel|gudang|tangga)(\d*)"/g, (_, room, n) => `"${OLD_ROOMS[room]}${n}"`);
const REAL_SAVE_KEY = 'rumah-perahu-1',
  SAVE_KEY = SANDBOX ? 'lantern-tides-sandbox' : REAL_SAVE_KEY;
let saving = true;
const packSave = () =>
  JSON.stringify({
    rooms: ship.rooms.map(({ t, c, s, k }) => ({ t, c, s, k })),
    ext: ship.ext,
    x: Math.round(ship.x),
    ...world,
    life: DAY.pack(),
    decor: DECOR.pack(),
  });
function saveGame() {
  if (!saving) return;
  try {
    localStorage.setItem(SAVE_KEY, packSave());
  } catch {}
}
function loadGame() {
  try {
    const d = JSON.parse(englishRooms(localStorage.getItem(SAVE_KEY)));
    DECOR.load(d && d.decor);
    if (!d) return;
    const day = DAY.load(d);
    const L = d.rooms.filter(r => ROOMS[r.t]);
    if (checkLayout(L, d.ext)) return;
    ship.rooms = nameRooms(L.map(addRoomId));
    ship.ext = d.ext;
    if (day) {
      ship.x = clamp(d.x, ...SEA_RANGE);
      if (Number.isFinite(d.hour)) world.hour = clamp(d.hour, 6, 26);
    } // an older save keeps its rooms and starts at the harbour
    player.x += extW();
  } catch {}
}
