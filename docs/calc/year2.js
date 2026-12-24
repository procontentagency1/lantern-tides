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
/* tujuan uang baru. Proyek kota: dua belas, satu terbuka tiap minggu di tahun kedua, dibayar sedikit-sedikit */
const TOWN = [6000, 7000, 8000, 8000, 9000, 9000, 10000, 10000, 11000, 12000, 14000, 16000]; // 120 ribu
const DREAM = [[112, 15000], [140, 25000]]; // cabang warung, kapal kecil kedua: impian lain, sesudah proyek kota yang terbuka terbayar
const SMALL = [
  // [nama, tiap berapa hari, harga, peluang dibeli]
  ['katalog musim (perabot, cat, baju)', 21, 2500, 0.8],
  ['barang langka Moon Market, dua per kunjungan', 7, 900, 0.7],
  ['jamuan untuk warga', 7, 400, 0.5],
  ['Auntie Ondo', 10, 600, 0.6],
];
function run(name, go, spend, share, lift, wants, star, quiet) {
  const Y = year({ ...LAST, share, star }, spend, cave(go));
  let out = 0,
    idle = 0,
    idleDay = 0,
    low = 1e9,
    town = 0,
    townAt = [],
    pay = 0;
  const spent = { town: 0, small: 0, dream: 0 };
  for (const q of DREAM) delete q.done;
  for (const d of ALL) {
    const [inc, , coin] = Y.log[d],
      extra = d > 84 ? (lift - 1) * inc * (d - 84) * 0.5 : 0, // anak tangga 4: pendapatan naik pelan di tahun kedua
      E = coin + extra - out,
      reserve = 3 * inc;
    low = Math.min(low, E);
    if (d >= 1)
      for (const [, every, price, p] of SMALL)
        if (d % every === 0 && coin + extra - out - price > reserve && Math.sin(d * 7 + price) * 0.5 + 0.5 < p * wants) ((out += price), (spent.small += price));
    /* proyek kota: terbuka satu tiap tujuh hari mulai hari 85; dicicil dengan uang di atas cadangan */
    const open = d >= 85 ? Math.min(12, 1 + Math.floor((d - 85) / 7)) : 0;
    if (town < open) {
      const room = coin + extra - out - reserve;
      if (room > 0) {
        const put = Math.min(room, TOWN[town] - pay);
        ((out += put), (pay += put), (spent.town += put));
        if (pay >= TOWN[town]) (townAt.push(d), town++, (pay = 0));
      }
    }
    if (town >= open)
      for (const q of DREAM)
        if (d >= q[0] && !q.done && coin + extra - out - q[1] > reserve) ((out += q[1]), (spent.dream += q[1]), (q.done = d));
    const left = coin + extra - out;
    if (d > 84 && inc > 0 && left / inc > idle) ((idle = left / inc), (idleDay = d));
  }
  const end = Y.log[168][2] + (lift - 1) * Y.log[168][0] * 84 * 0.5 - out;
  if (quiet) return { Y, town, townAt, idle, idleDay, end };
  console.log(`  ${name.padEnd(13)} proyek kota selesai ${town}/12 (hari ${townAt.join(', ')})`);
  console.log(`  ${''.padEnd(13)} uang menganggur di tahun kedua paling banyak ${idle.toFixed(1)} hari pendapatan (hari ${idleDay}) | sisa h168 ${Math.round(end)} | dulu ${Y.log[168][2]} | terendah ${Math.round(low)}`);
  console.log(`  ${''.padEnd(13)} dipakai: proyek kota ${Math.round(spent.town)}, barang kecil dan jamuan ${Math.round(spent.small)}, impian lain ${Math.round(spent.dream)} (${DREAM.map(q => q.done || '-').join(', ')})`);
}
module.exports = { run };
if (require.main === module) {
console.log('Tahun kedua dengan tujuan uang baru (ECONOMY.md 4)');
run('biasa', 0.29, 0.8, 0.6, 1.15, 1);
run('santai', 0.15, 0.5, 0.4, 1.1, 0.6);
run('rajin', 0.4, 0.9, 0.7, 1.25, 1);
}
