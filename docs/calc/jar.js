'use strict';
// Stoples pertama maju ke musim semi: apakah uangnya masih seimbang? Untuk docs/ECONOMY.md 6b. Jalankan: node docs/calc/jar.js
// Batas atas: tambahannya dihitung di atas olahan bengkel yang sudah ada di economy.js, jadi dampak sebenarnya lebih kecil.
const { year } = require('./economy.js');
const LAST = { press: 1.6, age: 1.4, stall: 0.15, share: 0.6, pick: 0.35, touch: 12, plank: 2, days: 84, log: Array.from({ length: 84 }, (_, i) => i + 1) };
const ADD = 26, // koin tiap buah, docs/VARIETY.md 2
  FROM = 13, // malam teh pertama; hasilnya hari 14
  UNTIL = 63; // sesudah musim gugur mulai ditelan bengkel tingkat 3
const FILL = { santai: [0.35, 0.5], biasa: [0.6, 0.8], rajin: [1, 0.9] }; // malam yang diisi; bagian pendapatan yang dibelanjakan
const sum = (Y, a, b) => Array.from({ length: b - a + 1 }, (_, i) => Y.log[a + i][0]).reduce((x, y) => x + y, 0);
const first = Y => Math.min(...Object.entries(Y.at).filter(([k]) => /3$/.test(k)).map(([, d]) => d));
let bad = 0;
const check = (ok, s) => (console.log(`  ${ok ? 'lolos' : 'GAGAL'}  ${s}`), ok || bad++);
for (const n of [3, 5]) {
  console.log(`\nIsi ${n} buah semalam, +${ADD} sebuah: paling banyak ${n * ADD} koin sehari`);
  for (const [who, [fill, spend]] of Object.entries(FILL)) {
    const a = year(LAST, spend),
      b = year({ ...LAST, jar: d => (d > FROM && d <= UNTIL ? n * ADD * fill : 0) }, spend),
      up = (x, y) => (sum(b, x, y) / sum(a, x, y) - 1) * 100;
    console.log(`  ${who.padEnd(7)} hari 14-21 +${up(14, 21).toFixed(0)}% | musim semi +${up(1, 21).toFixed(1)}% | musim panas +${up(22, 42).toFixed(1)}% | setahun +${up(1, 84).toFixed(1)}% | bangunan tingkat 3 pertama hari ${first(a)} menjadi ${first(b)} | menganggur ${a.idle.toFixed(1)} menjadi ${b.idle.toFixed(1)} hari`);
    if (n === 3) {
      check(up(1, 21) <= 10, 'musim semi naik paling banyak sepersepuluh');
      check(b.idle <= 5, 'uang tidak menganggur lebih dari lima hari, batas yang sama dengan stars.js');
    }
  }
}
/* pilihan pemain di satu malam: tiga buah, dijual mentah atau masuk stoples */
console.log('\nTiga buah: mentah hari ini, atau selai besok');
for (const [k, p] of [['Bubble radish', 32], ['Kelp lettuce', 55], ['Tide potato', 68], ['Coral cauliflower', 260]]) console.log(`  ${k.padEnd(18)} ${3 * p} atau ${3 * (p + ADD)} (+${Math.round((ADD / p) * 100)}%)`);
console.log(bad ? `\n${bad} syarat gagal` : '\nSemua syarat lolos');
