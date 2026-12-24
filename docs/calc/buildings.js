'use strict';
// Sepuluh bangunan, tingkatnya, dan ruangan custom: terbeli kapan, ada yang baru tiap berapa hari, siapa membutuhkan siapa. Untuk docs/BUILDINGS.md. Jalankan: node docs/calc/buildings.js
// Harga usulan. Pendapatan dari FARM.md bagian 7, disambung datar sesudah hari 63.
const INCOME = [[1, 60], [7, 235], [21, 595], [42, 1416], [63, 2179], [112, 2400]]; // prettier-ignore
const SHARE = 0.55; // sisanya kapal, alat, bak, bibit, hadiah
// nama: [[hari paling awal, harga], ...]; harga 0 = sudah ada atau dari cerita
const B = {
  Kitchen: [[3, 0], [9, 450], [24, 1100], [44, 2400], [80, 4800]],
  Workshop: [[1, 0], [11, 500], [27, 1200], [50, 2600], [84, 4600]],
  Greenhouse: [[1, 0], [18, 700], [34, 1400], [54, 2800], [82, 4600]],
  MapRoom: [[1, 0], [15, 500], [31, 1200], [52, 2500], [79, 4400]],
  Bedroom: [[1, 0], [22, 700], [37, 1400], [58, 2600], [86, 4000]],
  AnimalHouse: [[11, 500], [28, 1000], [35, 1200], [48, 1700], [74, 3400]],
  Wheel: [[8, 300], [20, 600], [32, 1300], [57, 2600], [77, 4200]],
  Hold: [[16, 800], [26, 1000], [42, 1900], [61, 2900], [83, 4600]],
  Stall: [[21, 350], [34, 900], [45, 1800], [63, 3000], [81, 4600]],
  SeaRoom: [[36, 1800], [47, 2100], [60, 2900], [73, 3700], [90, 5000]],
  Custom: [[26, 500], [33, 900], [56, 1300], [71, 1700]],
}; // prettier-ignore
// siapa mengambil dari siapa (yang di kiri membutuhkan yang di kanan)
const NEEDS = {
  Kitchen: ['Garden', 'AnimalHouse', 'Wheel', 'Hold'],
  Workshop: ['MapRoom', 'Garden'],
  Greenhouse: ['Workshop', 'MapRoom'],
  MapRoom: ['Stall', 'SeaRoom'],
  Bedroom: ['Workshop'],
  AnimalHouse: ['Garden', 'Wheel'],
  Wheel: ['Workshop'],
  Hold: ['AnimalHouse', 'Garden', 'Workshop'],
  Stall: ['Kitchen', 'Hold', 'Greenhouse', 'SeaRoom'],
  SeaRoom: ['Garden', 'Workshop'],
  Garden: ['Wheel', 'Workshop', 'AnimalHouse'],
};
const income = d => {
  for (let i = 1; i < INCOME.length; i++) {
    const [a, x] = INCOME[i - 1],
      [b, y] = INCOME[i];
    if (d <= b) return x + ((y - x) * (d - a)) / (b - a);
  }
  return 2400;
};
const list = Object.entries(B).flatMap(([n, l]) => l.map(([d, p], i) => ({ n, l: i + 1, d, p })));
let purse = 0,
  all = 0;
const left = list.filter(q => q.p).sort((a, b) => a.d - b.d),
  got = [];
const rank = {};
for (const q of list) if (!q.p) rank[q.n] = q.l;
for (let d = 1; d <= 160 && left.length; d++) {
  purse += income(d) * SHARE;
  for (let i = 0; i < left.length; i++) {
    const q = left[i];
    if (q.d <= d && q.p <= purse && (rank[q.n] || 0) === q.l - 1) {
      purse -= q.p;
      all += q.p;
      rank[q.n] = q.l;
      got.push({ ...q, on: d });
      left.splice(i--, 1);
    }
  }
}
const late = got.map(q => q.on - q.d);
console.log(`${list.length} tingkat di ${Object.keys(B).length} bangunan, ${got.length} dibeli, jumlah ${all} koin`);
console.log(`yang terakhir hari ${got.at(-1).on}; paling lama tertunda uang ${Math.max(...late)} hari; sisa ${Math.round(purse)}`);
const days = [...new Set(got.map(q => q.on))].sort((a, b) => a - b);
console.log(`jarak antara dua yang baru: paling lama ${Math.max(...days.map((d, i) => (i ? d - days[i - 1] : 0)))} hari`);
for (let w = 0; w < 18; w++) {
  const q = got.filter(q => Math.ceil(q.on / 7) === w + 1);
  if (q.length) console.log(`  minggu ${String(w + 1).padStart(2)}: ${q.map(q => `${q.n} ${q.l} (hari ${q.on})`).join(', ')}`);
}
const used = {};
for (const l of Object.values(NEEDS)) for (const n of l) used[n] = (used[n] || 0) + 1;
/* muat berapa: ruangan biasa 5 petak, tangga 1, ruangan kecil 3 */
for (const ext of [0, 1, 2]) {
  const n = 11 + 3 * ext - 1,
    big = Math.floor(n / 5),
    small = Math.floor((n - big * 5) / 3);
  console.log(`lambung ${n + 1} petak: tiap lantai ${big} ruangan biasa${small ? ` dan ${small} kecil` : ''}; tiga lantai ${big * 3}${small ? ` dan ${small * 3}` : ''}`);
}
console.log('dibutuhkan oleh berapa yang lain:', Object.keys(NEEDS).map(n => `${n} ${used[n] || 0}`).join(', ')); // prettier-ignore
