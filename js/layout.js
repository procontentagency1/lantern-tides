/* The rules of building: one function judges a whole layout of rooms. */
'use strict';

function checkLayout(L, ext = ship.ext) {
  const n = BASE_CELLS + ext * 3,
    grid = {};
  for (const r of L) {
    const w = ROOMS[r.t].w;
    if (r.s < 0 || r.c < 0 || r.c + w > n) return 'That is off the edge of the deck.';
    if (r.s >= MAX_FLOORS) return `${MAX_FLOORS} floors at most, so the boat stays balanced.`;
    for (let i = r.c; i < r.c + w; i++) {
      const k = i + ',' + r.s;
      if (grid[k]) return 'That spot is taken.';
      grid[k] = r;
    }
  }
  for (const r of L)
    if (r.s)
      for (let i = r.c; i < r.c + ROOMS[r.t].w; i++) {
        const u = grid[i + ',' + (r.s - 1)];
        if (!u) return `${ROOMS[r.t].name} needs full support underneath.`;
        if (ROOMS[u.t].glass) return 'A glass roof cannot hold a room.';
        if (ROOMS[u.t].low) return 'A window nook cannot hold a room.';
      }
  for (const k in ROOMS)
    if (L.filter(r => r.t === k).length > ROOMS[k].stock) return `No more of this left: ${ROOMS[k].name}.`;
  return '';
}
