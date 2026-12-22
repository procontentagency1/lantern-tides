/* Not a test: pictures to judge by eye. Every room with the hero in it, by day and by night, on one sheet each.
   node tests/look.js            on a phone, all rooms
   node tests/look.js pc bedroom kitchen
   The sheets are tests/out/look_<device>_day.png and look_<device>_night.png */
'use strict';
const { test } = require('./helpers'),
  fs = require('fs'),
  path = require('path');
const device = ['small', 'portrait', 'pc'].includes(process.argv[2]) ? process.argv[2] : 'phone',
  asked = process.argv.slice(2).filter(w => !['phone', 'small', 'portrait', 'pc'].includes(w)),
  rooms = asked.length ? asked : ['kitchen', 'library', 'bedroom', 'greenhouse', 'workshop', 'storeroom'],
  OUT = path.join(__dirname, 'out');
const bed = (c, d, w) => ({ c, d, w });
const VOYAGE = {
  rooms: [
    ['kitchen', 0, 0],
    ['ladder', 5, 0],
    ['library', 6, 0],
    ['bedroom', 0, 1],
    ['nook', 5, 1],
    ['greenhouse', 6, 1],
    ['workshop', 11, 0],
    ['storeroom', 0, 2],
  ].map(([t, c, s]) => ({ t, c, s })),
  ext: 3,
  x: 0,
  hour: 11,
  life: {
    v: 1,
    kitchen: 3,
    seen: { letter: 1, harvest: 1, water: 1 },
    beds: [
      bed('radish', 9, 1),
      bed('lettuce', 9, 0),
      bed('potato', 9, 1),
      bed('radish', 2, 1),
      bed('lettuce', 2, 1),
      bed('potato', 0, 0),
    ],
  },
};
test(
  'look',
  async t => {
    for (const [when, hour] of [
      ['day', 11],
      ['night', 22],
    ]) {
      const shots = [];
      for (const n of rooms) {
        await t.eval(
          ([n, hour]) => {
            const r = game.ship.rooms.find(r => r.t === n),
              p = game.player,
              z = game.DECOR.zone(r);
            game.world.hour = hour;
            Object.assign(p, { room: r, on: 'ship', st: 'walk', x: z.x0 + z.b * 0.45, y: 591 - r.s * 158 });
          },
          [n, hour],
        );
        await t.settle();
        await t.wait(900);
        shots.push((await t.page.screenshot()).toString('base64'));
      }
      const sheet = await t.page.context().newPage();
      await sheet.setViewportSize({ width: 1720, height: 600 });
      await sheet.setContent(
        `<body style="margin:0;display:grid;grid-template-columns:1fr 1fr">${shots.map(s => `<img style="width:100%" src="data:image/png;base64,${s}">`).join('')}`,
      );
      await sheet.waitForTimeout(300);
      const file = path.join(OUT, `look_${device}_${when}.png`);
      fs.writeFileSync(file, await sheet.screenshot({ fullPage: true }));
      await sheet.close();
      console.log(file);
    }
  },
  { save: VOYAGE, device },
);
