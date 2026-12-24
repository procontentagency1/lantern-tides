'use strict';
// Bintang mutu: berapa harganya boleh naik supaya uang tidak menumpuk? Untuk docs/ECONOMY.md 6. Jalankan: node docs/calc/stars.js
// Seberapa sering tiap bintang muncul adalah tebakan sampai dimainkan. Yang diuji hanya pengalinya.
const { run } = require('./year2.js');
/* bagian barang yang berbintang [perak, emas, ungu] sampai hari itu */
const SHARE = {
  biasa: [[21, 0.2, 0.03, 0], [42, 0.3, 0.1, 0], [63, 0.35, 0.18, 0], [84, 0.38, 0.27, 0], [126, 0.35, 0.35, 0.05], [168, 0.3, 0.4, 0.1]],
  santai: [[21, 0.1, 0, 0], [42, 0.2, 0.04, 0], [63, 0.27, 0.08, 0], [84, 0.3, 0.13, 0], [126, 0.33, 0.2, 0], [168, 0.35, 0.27, 0.03]],
  rajin: [[21, 0.3, 0.05, 0], [42, 0.38, 0.2, 0], [63, 0.35, 0.35, 0], [84, 0.3, 0.48, 0], [126, 0.22, 0.5, 0.15], [168, 0.15, 0.5, 0.28]],
};
const SEA = 0.7; // bagian hasil laut dan pulau yang bisa berbintang; kayu, besi tua, dan kaca tidak
const PLAYERS = { biasa: [0.29, 0.8, 0.6, 1.15, 1], santai: [0.15, 0.5, 0.4, 1.1, 0.6], rajin: [0.4, 0.9, 0.7, 1.25, 1] };
/* [perak, emas, ungu, bagian emas dan ungu yang dipakai dan bukan dijual mulai musim dingin, hari 64: hadiah, festival, bangunan, proyek kota] */
const PRICES = { 'tanpa bintang': [0, 0, 0, 0], 'seperti Stardew': [0.25, 0.5, 1, 0], 'harga usulan, tetapi semua dijual': [0.1, 0.2, 0.4, 0], 'usulan': [0.1, 0.2, 0.4, 0.3] };
const lift = (who, P) => d => {
  const [, ...share] = SHARE[who].find(q => d <= q[0]),
    up = share.reduce((a, s, i) => a + s * P[i], 0);
  const f = (1 + up) * (d > 63 ? 1 - P[3] * (share[1] + share[2]) : 1);
  return { land: f, sea: 1 + (f - 1) * SEA, make: f };
};
let bad = 0;
const check = (ok, s) => (console.log(`  ${ok ? 'lolos' : 'GAGAL'}  ${s}`), ok || bad++);
for (const [name, P] of Object.entries(PRICES)) {
  console.log(`\n${name}: perak +${P[0] * 100}%, emas +${P[1] * 100}%, ungu +${P[2] * 100}%, dipakai ${P[3] * 100}%`);
  for (const [who, a] of Object.entries(PLAYERS)) {
    const q = run(who, ...a, lift(who, P), true),
      sum = (from, to) => { let t = 0; for (let d = from; d <= to; d++) t += q.Y.log[d][0]; return t; },
      top = Object.entries(q.Y.at).filter(([k]) => /5$/.test(k)).map(([, d]) => d);
    q.y1 = sum(1, 84);
    q.first = Math.min(...top);
    console.log(`  ${who.padEnd(7)} tahun 1 ${Math.round(q.y1 / 1000)} ribu | tahun 2 ${Math.round(sum(85, 168) / 1000)} ribu | tingkat 5 pertama hari ${q.first} | proyek kota ${q.town}/12, terakhir hari ${q.townAt.at(-1)} | menganggur ${q.idle.toFixed(1)} hari (hari ${q.idleDay}) | sisa h168 ${Math.round(q.end)}`);
    if (name === 'usulan' && who === 'biasa') {
      check(q.first > 84, 'tingkat 5 tetap milik tahun kedua');
      check(q.idle <= 5, 'uang tidak menganggur lebih dari lima hari');
    }
  }
  /* yang mengejar bintang di satu kegiatan, dibanding yang tidak peduli */
  const care = 0.3 * P[0] + 0.48 * P[1];
  console.log(`  yang sangat teliti mendapat ${Math.round(care * 100)}% lebih banyak daripada yang tidak pernah mengejar bintang (akhir tahun 1)`);
  if (name === 'usulan') check(care <= 0.2, 'selisihnya paling banyak 20%, aturan B');
}
console.log(bad ? `\n${bad} syarat gagal` : '\nSemua syarat lolos');
