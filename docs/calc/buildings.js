'use strict';
// Sepuluh bangunan dan tingkatnya: terbeli kapan, ada yang baru tiap berapa hari, siapa membutuhkan siapa. Untuk docs/BUILD.md, 6. Jalankan: node docs/calc/buildings.js
// Harga usulan. Pendapatan dari FARM.md bagian 7, disambung datar sesudah hari 63.
const INCOME = [[1, 60], [7, 235], [21, 595], [42, 1416], [63, 2179], [112, 2400]]; // prettier-ignore
const SHARE = 0.55; // sisanya kapal, alat, bak, bibit, hadiah
// nama: [[hari paling awal, harga], ...]; harga 0 = sudah ada atau dari cerita
const B = {
  Kitchen: [[3, 0], [9, 450], [24, 1100], [44, 2500], [80, 5500]],
  Workshop: [[1, 0], [11, 500], [27, 1300], [50, 3000], [84, 5000]],
  Greenhouse: [[1, 0], [18, 800], [40, 2200], [76, 4500]],
  Library: [[1, 0], [15, 550], [36, 1500], [70, 3500]],
  Bedroom: [[1, 0], [22, 900], [60, 3000]],
  AnimalHouse: [[9, 500], [28, 1100], [33, 1200], [48, 1600]],
  Wheel: [[8, 300], [20, 700], [32, 1400], [64, 3500]],
  Hold: [[16, 900], [26, 1200], [46, 2500], [72, 4000]],
  Stall: [[13, 350], [30, 1100], [52, 2700], [78, 4500]],
  SeaRoom: [[38, 2400], [54, 2900], [68, 3700], [90, 5000]],
}; // prettier-ignore
// siapa mengambil dari siapa (yang di kiri membutuhkan yang di kanan)
const NEEDS = {
  Kitchen: ['Garden', 'AnimalHouse', 'Wheel', 'Hold'],
  Workshop: ['Library', 'Garden'],
  Greenhouse: ['Workshop', 'Library'],
  Library: ['Stall', 'SeaRoom'],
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
console.log('dibutuhkan oleh berapa yang lain:', Object.keys(NEEDS).map(n => `${n} ${used[n] || 0}`).join(', ')); // prettier-ignore
