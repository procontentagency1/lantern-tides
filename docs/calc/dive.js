'use strict';
// Titik selam: apa yang didapat, berapa nilainya per tenaga dibanding memancing, dan apakah bahan bangunan jadi terlalu mudah. Untuk docs/SEA.md. Jalankan: node docs/calc/dive.js
const { year } = require('./economy.js');
let q = 7;
const r = () => (q = (q * 16807) % 2147483647) / 2147483647;
/* [nama, peluang, harga jual, bahan untuk bangunan] */
const SHALLOW = [
  ['Kelp', 0.3, 5, 'k'],
  ['Clam', 0.25, 20],
  ['Coral cutting', 0.15, 15],
  ['Shrimp', 0.12, 25],
  ['Oyster', 0.13, 30],
  ['Sea glass', 0.05, 30, 'g'],
];
const DEEP = [
  ['Sea glass', 0.1, 30, 'g'],
  ['Scrap', 0.25, 12, 's'],
  ['Oyster', 0.25, 30],
  ['Old thing to mend', 0.2, 60],
  ['Coral cutting', 0.2, 15],
];
const PEARL = [1 / 8, 250], // tiap tiram
  E = 3, // tenaga per ambilan
  PICKS = { shallow: 10, deep: 8 }; // ambilan per titik per hari
function visit(T, n) {
  let coin = 0,
    mat = {},
    pearl = 0;
  for (let i = 0; i < n; i++) {
    let x = r(),
      f = T.find(t => (x -= t[1]) < 0) || T[0];
    coin += f[2];
    if (f[3]) mat[f[3]] = (mat[f[3]] || 0) + 1;
    if (f[0] === 'Oyster' && r() < PEARL[0]) ((pearl++), (coin += PEARL[1]));
  }
  return { coin, mat, pearl };
}
const N = 20000;
console.log('1. Satu kunjungan, rata-rata dari ' + N);
for (const [name, T, n] of [
  ['dangkal', SHALLOW, PICKS.shallow],
  ['dalam', DEEP, PICKS.deep],
]) {
  let c = 0,
    m = {},
    p = 0;
  for (let i = 0; i < N; i++) {
    const v = visit(T, n);
    c += v.coin;
    p += v.pearl;
    for (const k in v.mat) m[k] = (m[k] || 0) + v.mat[k];
  }
  console.log(`  ${name.padEnd(7)} ${(c / N).toFixed(0)} koin, ${n * E} tenaga, ${(c / N / (n * E)).toFixed(1)} koin per tenaga | mutiara tiap ${(N / p).toFixed(1)} kunjungan | ` + Object.entries(m).map(([k, v]) => `${k} ${(v / N).toFixed(2)}`).join(', ')); // prettier-ignore
}
console.log('  memancing (FARM.md 3): joran lama 230-380 koin dari sekitar 60 tenaga = 3,8-6,3 per tenaga; joran Pell di laut malam sampai sekitar 12');

console.log('\n2. Bahan bangunan: penyelam setiap hari, dibanding tanpa menyelam (84 hari, lalu 168)');
const LAST = { press: 1.6, age: 1.4, stall: 0.15, share: 0.6, pick: 0.35, touch: 12, plank: 2, log: [84, 168], days: 168 };
for (const [name, extra] of [
  ['tanpa menyelam', null],
  ['menyelam tiap hari', { from: 27, deep: 65, g: 0.5, gd: 0.8, k: 3, s: 2 }],
]) {
  const Y = year({ ...LAST, extra }, 0.8);
  const five = d => Object.entries(Y.at).filter(([k, x]) => x <= d && /5$/.test(k) && !/Custom/.test(k)).length,
    all = d => Object.values(Y.at).filter(x => x <= d).length;
  console.log(`  ${name.padEnd(19)} dibeli sampai h84 ${all(84)}, h168 ${all(168)} | tingkat 5 sampai h168 ${five(168)} | terakhir hari ${Math.max(...Object.values(Y.at))} | menunggu bahan (hari): ` + Object.entries(Y.wait).filter(([, v]) => v).map(([k, v]) => `${k} ${v}`).join(', ')); // prettier-ignore
}
