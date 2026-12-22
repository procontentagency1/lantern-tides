/* Only the door lets you in. A tap on a wall is a walk. */
'use strict';
const { test, REPAIRED } = require('./helpers');
test(
  'doors-1',
  async t => {
    const { ok, eval: E, tap, idle } = t;
    for (const name of ['kitchen', 'greenhouse']) {
      const r = await t.room(name),
        wall = r.door > r.w / 2 ? 60 : r.w - 60;
      for (const [what, x, y, want] of [
        ['wall', wall, 60, null],
        ['above the door', r.door, 146, null],
        ['door', r.door, 55, name],
        ['edge of the door', r.door - 24, 30, name],
      ]) {
        await t.put({ x: r.x + (r.door > r.w / 2 ? 90 : r.w - 90), y: r.y, ground: true });
        await t.wait(500);
        await tap(r.x + x, r.y - y);
        await idle();
        await t.wait(300);
        const s = await E(() => ({ room: game.player.room?.t || null, x: game.player.x, y: game.player.y }));
        ok(
          s.room === want && (want || Math.abs(s.x - r.x - x) < 8) && Math.abs(s.y - r.y) < 3,
          `${name}, ${what}: ${JSON.stringify(s)}`,
        );
      }
    }
  },
  { save: REPAIRED },
);
