'use strict';
// Hari hanya mengundang, tidak mengunci: apa jadinya kalau semua bangunan, alat, dan kapal boleh dibeli begitu uang, bahan, dan tingkat sebelumnya ada? Untuk docs/ECONOMY.md 7. Jalankan: node docs/calc/unlocks.js
// Pendapatannya perkiraan yang sama dengan year2.js. Tiga cara membeli: menunggu harinya, yang termurah lebih dulu, dan yang mengejar uang (mesin, dapur, hewan, kedai, dan lambung didahulukan).
const { run } = require('./year2.js');
/* yang ditunggu selain uang, bahan, dan tingkat sebelumnya */
const AFTER = {
  'Mesin baru1': 'Kapal panjang1',
  'Rombak kapal1': 'Mesin baru1',
  'Kapal terpanjang1': 'Rombak kapal1',
  'Rakit kedua1': 'Kapal panjang1',
  'Rakit ketiga1': 'Rakit kedua1',
  'Kapak besi1': 'Kapak tembaga1',
  'Kait besi1': 'Kait tembaga1',
  'Beliung besi1': 'Beliung1',
  'Beliung perak1': 'Beliung besi1',
  Hold1: 'Kapal panjang1', // lambung butuh kapal yang panjang
  SeaRoom1: 'Hold1', // dan ruang laut ada di bawah lambung
  Custom1: 'Hold1',
  Bram: { i: 42, v: 63, m: 63 }, // ia menjual besi sesudah suar kedua, perak dan permata sesudah suar ketiga
  AnimalHouse1: 5, // rakit Kakek utuh paling cepat hari 4 (tests/play.js)
  Wheel1: 5,
  Stall1: 12, // halaman suar kedua penuh, hari 10 sampai 27 di tests/play.js
};
const PLAYERS = { biasa: [0.29, 0.8, 0.6, 1.15, 1], santai: [0.15, 0.5, 0.4, 1.1, 0.6], rajin: [0.4, 0.9, 0.7, 1.25, 1] };
const NAMES = { Wheel1: 'Kincir 1', Wheel2: 'Kincir 2', AnimalHouse1: 'Puffhen', Hold1: 'Lambung', Stall1: 'Meja lipat', Wheel3: 'Kincir 3', AnimalHouse2: 'Kambing', Stall3: 'Kedai 3', SeaRoom1: 'Ruang laut', Wheel5: 'Kincir 5' };
let bad = 0;
const check = (ok, s) => (console.log(`  ${ok ? 'lolos' : 'GAGAL'}  ${s}`), ok || bad++);
for (const [who, a] of Object.entries(PLAYERS)) {
  const Q = [{}, { after: AFTER }, { after: AFTER, first: /^(Kitchen|Workshop|AnimalHouse|Stall|Hold)$/ }].map(more => run(who, ...a, undefined, true, more));
  console.log(`\n${who}`);
  Q.forEach((q, i) => {
    const at = q.Y.at,
      top = Object.entries(at).filter(([k]) => /5$/.test(k)).map(([, d]) => d),
      sum = (f, t) => Array.from({ length: t - f + 1 }, (_, i) => q.Y.log[f + i][0]).reduce((x, y) => x + y, 0),
      many = n => Object.values(at).filter(d => d <= n).length,
      week = Math.max(...Array.from({ length: 78 }, (_, i) => Object.values(at).filter(d => d > i && d <= i + 7).length));
    Object.assign(q, { first: Math.min(...top), y1: sum(1, 84), y2: sum(85, 168), week });
    console.log(`  ${['menunggu    ', 'termurah    ', 'mengejar uang'][i]} ` + Object.entries(NAMES).map(([k, n]) => `${n} ${at[k] ?? '-'}`).join(' · '));
    console.log(`  ${''.padEnd(12)} terbeli sampai h14 ${many(14)}, h28 ${many(28)}, h42 ${many(42)}, h84 ${many(84)}; paling banyak ${week} dalam tujuh hari | koin sehari h14 ${q.Y.log[14][0]}, h28 ${q.Y.log[28][0]}, h42 ${q.Y.log[42][0]} | tahun 1 ${Math.round(q.y1 / 1000)} ribu, tahun 2 ${Math.round(q.y2 / 1000)} ribu | tingkat 5 pertama hari ${q.first} | impian ${q.dreamAt.length} | menganggur ${q.idle.toFixed(1)} hari | sisa h168 ${Math.round(q.end)} | belum: ${q.Y.left.map(x => x.n + x.l).join(', ') || 'tidak ada'}`);
  });
  const [L, ...R] = Q;
  R.forEach((F, i) => {
  console.log(`  ${['termurah', 'mengejar uang'][i]}`);
  check(F.y1 <= L.y1 * 1.2, `tahun pertama paling banyak 20% lebih kaya (${Math.round((F.y1 / L.y1 - 1) * 100)}%)`);
  check(F.week <= 7, `paling banyak satu pembelian besar sehari, sebab satu semalam (${F.week} seminggu)`);
  if (who !== 'rajin') check(F.first > 56, 'tingkat 5 pertama tidak sebelum akhir musim gugur');
  if (who === 'biasa') check(F.idle <= 5, 'uang tidak menganggur lebih dari lima hari');
  });
}
console.log(bad ? `\n${bad} syarat gagal` : '\nSemua syarat lolos');
