'use strict';
// Seluruh belanja setahun jadi satu: kapal, alat, ruangan, kebun, ternak. Untuk docs/FARM.md bagian 8. Jalankan: node docs/calc/economy.js
// Pendapatan: pemain campuran dari farm.js. Harga level ruangan baru usulan.
const INCOME = [[1, 60], [7, 319], [14, 670], [21, 753], [42, 1621], [63, 2302], [84, 1968]];
const inc = d => {
  for (let i = 1; i < INCOME.length; i++) {
    const [a, b] = [INCOME[i - 1], INCOME[i]];
    if (d <= b[0]) return a[1] + ((b[1] - a[1]) * (d - a[0])) / (b[0] - a[0]);
  }
};
// [nama, harga, hari terbuka, jenis]
const L = [
  ['Dapur', 60, 2, 'ruang'], ['Meja bengkel', 0, 4, 'ruang'], ['Rakit 1 dan ladang', 0, 5, 'rakit'], ['Corong lebar', 150, 6, 'alat'], ['Kandang dan Puffhen', 600, 9, 'rakit'], ['Joran Pell', 400, 10, 'alat'], ['Tas 2', 600, 12, 'alat'], ['Lambung 1', 500, 11, 'kapal'], ['Dapur 2', 700, 14, 'ruang'], ['Ladang 2', 900, 16, 'rakit'], ['Rumah siput', 800, 18, 'rakit'], ['Kamar tamu', 700, 19, 'ruang'], ['Puffhen kedua', 750, 21, 'rakit'], ['Rumah kaca 2', 900, 22, 'ruang'], ['Rakit 2', 2800, 24, 'rakit'], ['Mesin', 900, 25, 'kapal'], ['Pohon buah', 900, 26, 'rakit'], ['Kambing', 2100, 28, 'rakit'], ['Kamar 2', 1200, 30, 'ruang'], ['Lampu 2', 700, 30, 'alat'], ['Penyiram Tembaga', 1200, 31, 'alat'], ['Kapak Tembaga', 1200, 32, 'alat'], ['Palka', 1500, 33, 'kapal'], ['Penyiram ladang', 1200, 34, 'rakit'], ['Bengkel 2', 1400, 35, 'ruang'], ['Refit Tembaga', 4500, 36, 'kapal'], ['Senjata Tembaga', 1200, 36, 'alat'], ['Kait Tembaga', 1200, 38, 'alat'], ['Kolam berang-berang', 1800, 38, 'rakit'], ['Perpustakaan 2', 1600, 40, 'ruang'], ['Tas 3', 2000, 41, 'alat'], ['Ladang 3', 1400, 42, 'rakit'], ['Lambung 2', 5000, 44, 'kapal'], ['Gudang 2', 1500, 45, 'ruang'], ['Kambing kedua', 1100, 46, 'rakit'], ['Kelinci', 2200, 48, 'rakit'], ['Dapur 3', 3000, 49, 'ruang'], ['Sonar 1', 1500, 50, 'alat'], ['Senjata Besi', 3000, 51, 'alat'], ['Penyiram Besi', 3000, 52, 'alat'], ['Penyiram ladang 2', 1500, 52, 'rakit'], ['Kapak Besi', 3000, 54, 'alat'], ['Rakit 3', 6500, 55, 'rakit'], ['Rumah kaca 3', 3200, 56, 'ruang'], ['Refit Besi', 7000, 57, 'kapal'], ['Ladang 4', 1800, 58, 'rakit'], ['Kait Besi', 3000, 60, 'alat'], ['Manatee', 2400, 62, 'rakit'], ['Kamar 3', 3400, 63, 'ruang'], ['Joran 3', 2400, 64, 'alat'], ['Lampu 3', 2200, 65, 'alat'], ['Bengkel 3', 3600, 66, 'ruang'], ['Senjata Perak', 6000, 68, 'alat'], ['Perpustakaan 3', 3600, 70, 'ruang'], ['Penyiram Perak', 6000, 72, 'alat'], ['Gudang 3', 3400, 74, 'ruang'], ['Refit Perak', 11000, 76, 'kapal'], ['Kapak Perak', 6000, 78, 'alat'],
];
const sum = a => a.reduce((x, y) => x + y, 0),
  days = L.map(([n, c, d]) => [n, c / inc(d)]).sort((a, b) => b[1] - a[1]);
console.log('barang', L.length, '| belanja', sum(L.map(x => x[1])), '| pendapatan setahun', Math.round(sum([...Array(84)].map((_, i) => inc(i + 1)))));
console.log('harga dalam hari kerja, tertinggi:', days.slice(0, 6).map(([n, v]) => n + ' ' + v.toFixed(1)).join(', '), '| median', days[days.length >> 1][1].toFixed(1));
for (const [who, part] of [['santai', 0.55], ['campuran', 0.85], ['rajin', 1.05]]) {
  let coin = 40;
  const have = new Set(), at = [], hold = [], open = [];
  for (let d = 1; d <= 84; d++) {
    coin += inc(d) * part * 0.92; // sisanya untuk benih, makan, hadiah, dan perabot
    const O = L.filter(x => x[2] <= d && !have.has(x[0]));
    open.push(O.length);
    const x = O.filter(x => x[1] <= coin).sort((a, b) => a[2] - b[2])[0];
    if (x) (have.add(x[0]), (coin -= x[1]), at.push(d));
    hold.push(coin / inc(d));
  }
  const gap = Math.max(...at.slice(1).map((x, i) => x - at[i]));
  console.log(who.padEnd(9), 'terbeli', at.length, 'dari', L.length, '| tiap', (84 / at.length).toFixed(1), 'hari | jeda', gap, '| pilihan terbuka paling banyak', Math.max(...open), 'di hari', open.indexOf(Math.max(...open)) + 1, '| uang menganggur paling banyak', Math.max(...hold).toFixed(1), 'hari kerja');
}
const wk = [];
for (let w = 0; w < 12; w++) wk.push(L.filter(x => x[2] > w * 7 && x[2] <= w * 7 + 7).length);
console.log('terbuka tiap minggu:', wk.join(' '));
