'use strict';
// Tahun kedua: apakah tujuan uang baru menghabiskan uang yang menumpuk? Untuk docs/ECONOMY.md 5. Jalankan: node docs/calc/year2.js
const { year } = require('./economy.js');
const { cave } = require('./cave.js');
const SEASON = ['semi', 'panas', 'gugur', 'dingin'];
const BASE = { semi: [1, 1], panas: [1.05, 1], gugur: [1.15, 1.05], dingin: [0.12, 1.2] };
const at = d => {
  const s = SEASON[Math.floor(((d - 1) % 84) / 21)],
    [crop, sea] = BASE[s],
    w = s === 'dingin';
  return { crop: w ? crop : crop, sea, green: w ? 1.5 : 1, care: w ? 0.65 : 0.93 };
};
const ALL = Array.from({ length: 168 }, (_, i) => i + 1);
const LAST = { press: 1.6, age: 1.4, stall: 0.15, pick: 0.35, touch: 12, plank: 2, days: 168, log: ALL, season: at };
/* proyek kota: lima, satu sesudah tiap suar. [hari paling cepat, koin]; sebagian besar harganya bahan dan hasil sendiri, yang tidak dihitung di sini */
const TOWN = [[19, 0], [42, 400], [63, 800], [84, 1500], [106, 4000]];
/* impian rumah di tahun kedua, dicicil, satu yang dipilih pemain pada satu waktu. Harganya usulan */
const DREAM = [
  ['Refit Perak', 88, 18000],
  ['cabang kedai', 95, 15000],
  ['rakit keempat', 102, 22000],
  ['kapal kecil kedua', 112, 25000],
  ['ruangan custom besar', 126, 20000],
  ['ruangan custom besar kedua', 140, 25000],
];
const SMALL = [
  // [nama, tiap berapa hari, harga, peluang dibeli]
  ['katalog musim (perabot, cat, baju)', 21, 2500, 0.8],
  ['barang langka Moon Market, dua per kunjungan', 7, 900, 0.7],
  ['jamuan untuk warga', 7, 400, 0.5],
  ['Auntie Ondo', 10, 600, 0.6],
];
/* more: untuk super.js. { dreams: daftar impian lain, gain: (hari, nama yang sudah jadi) => koin tambahan hari itu } */
function run(name, go, spend, share, lift, wants, star, quiet, more = {}) {
  const DREAMS = more.dreams || DREAM,
    done = new Set();
  let won = 0;
  const Y = year({ ...LAST, share, star, after: more.after, first: more.first }, spend, cave(go));
  let out = 0,
    idle = 0,
    idleDay = 0,
    low = 1e9,
    town = 0,
    townAt = [],
    pay = 0,
    dream = 0,
    saved = 0;
  const spent = { town: 0, small: 0, dream: 0 },
    dreamAt = [];
  const gains = {};
  for (const d of ALL) {
    won += gains[d] = more.gain ? more.gain(d, done) : 0;
    const [inc, , coin] = Y.log[d],
      extra = won + (d > 84 ? (lift - 1) * inc * (d - 84) * 0.5 : 0), // anak tangga 4: pendapatan naik pelan di tahun kedua
      E = coin + extra - out,
      reserve = 3 * inc;
    low = Math.min(low, E);
    for (const [, every, price, p] of SMALL)
      if (d % every === 0 && coin + extra - out - price > reserve && Math.sin(d * 7 + price) * 0.5 + 0.5 < p * wants) ((out += price), (spent.small += price));
    /* proyek kota: kecil, dicicil, didahulukan; cukup menyisakan sehari pendapatan */
    if (town < TOWN.length && d >= TOWN[town][0]) {
      const put = Math.min(Math.max(0, coin + extra - out - inc), TOWN[town][1] - pay);
      ((out += put), (pay += put), (spent.town += put));
      if (pay >= TOWN[town][1]) (townAt.push(d), town++, (pay = 0));
    }
    /* impian rumah: dicicil dengan uang di atas cadangan */
    if (dream < DREAMS.length && d >= DREAMS[dream][1]) {
      const put = Math.min(Math.max(0, coin + extra - out - reserve), DREAMS[dream][2] - saved);
      ((out += put), (saved += put), (spent.dream += put));
      if (saved >= DREAMS[dream][2]) (dreamAt.push(d), done.add(DREAMS[dream][0]), dream++, (saved = 0));
    }
    const left = coin + extra - out;
    if (d > 84 && inc > 0 && left / inc > idle) ((idle = left / inc), (idleDay = d));
  }
  const end = Y.log[168][2] + (lift - 1) * Y.log[168][0] * 84 * 0.5 + won - out;
  if (quiet) return { Y, town, townAt, idle, idleDay, end, won, gains, dreamAt, done: [...done] };
  console.log(`  ${name.padEnd(13)} proyek kota selesai ${town}/${TOWN.length} (hari ${townAt.join(', ')}) | impian rumah ${dream}/${DREAMS.length} (hari ${dreamAt.join(', ')})`);
  console.log(`  ${''.padEnd(13)} uang menganggur di tahun kedua paling banyak ${idle.toFixed(1)} hari pendapatan (hari ${idleDay}) | sisa h168 ${Math.round(end)} | dulu ${Y.log[168][2]} | terendah ${Math.round(low)}`);
  console.log(`  ${''.padEnd(13)} dipakai: proyek kota ${Math.round(spent.town)}, barang kecil dan jamuan ${Math.round(spent.small)}, impian rumah ${Math.round(spent.dream)}`);
}
module.exports = { run, DREAM };
if (require.main === module) {
console.log('Tahun kedua dengan tujuan uang baru (ECONOMY.md 4)');
run('biasa', 0.29, 0.8, 0.6, 1.15, 1);
run('santai', 0.15, 0.5, 0.4, 1.1, 0.6);
run('rajin', 0.4, 0.9, 0.7, 1.25, 1);
}
