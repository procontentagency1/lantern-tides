'use strict';
// Audit kasar kebun dan ternak. Angka tanaman, hewan, dan mesin dari Halcyon; ukuran rakit dari rancangan kita.
// Jalankan: node docs/calc/garden.js [folder repo Halcyon Drift, bawaannya di sebelah repo ini]
const fs = require('fs'), vm = require('vm'), H = process.argv[2] || require('path').join(__dirname, '..', '..', '..', 'halcyon-drift');
const src = fs.readFileSync(H + '/js/03-legacy-data.js', 'utf8'), a = src.indexOf('const CROPS = {'), b = src.indexOf('\n};', a);
const CROPS = vm.runInNewContext(src.slice(a, b + 3) + ';CROPS');
const SEASON = ['semi', 'panas', 'gugur'], TARGET = [600, 1400, 2600];
const perDay = (c, days = 21, q = 1) => {                       // untung per bak per hari, ditanam ulang sepanjang musim
  const y = 1 + (c.dbl || 0); let n;
  if (c.regrow) { n = days >= c.days ? 1 + Math.floor((days - c.days) / c.regrow) : 0; return (n * c.sell * y * q - c.seed) / days; }
  n = Math.floor(days / c.days); return n * (c.sell * y * q - c.seed) / days;
};
console.log('1. Tanaman: untung per bak per hari');
const best = [];
for (const s of [0, 1, 2]) {
  const l = Object.values(CROPS).filter(c => c.seasons.includes(s)).map(c => [c.name, perDay(c)]).sort((x, y) => y[1] - x[1]);
  best[s] = l[0][1]; console.log(' ' + SEASON[s] + ':', l.map(([n, v]) => n + ' ' + v.toFixed(1)).join(', '));
}
console.log('\n2. Pemasukan kebun sehari, semua bak tanaman terbaik, kualitas emas (x1,5)');
const q = s => Math.max(...Object.values(CROPS).filter(c => c.seasons.includes(s)).map(c => perDay(c, 21, 1.5)));
for (const [nm, beds] of [['Rumah kaca 6', 6], ['+ 4 ladang isi 4 (sketsa)', 22], ['+ 9 ladang isi 4 (tanpa hewan)', 42], ['+ 4 ladang isi 8', 38], ['+ 9 ladang isi 8 (tanpa hewan)', 78]])
  console.log(' ' + nm.padEnd(32), [0, 1, 2].map(s => SEASON[s] + ' ' + Math.round(beds * q(s)) + ' (' + Math.round(beds * q(s) / TARGET[s] * 100) + '% target total)').join(' | '));
console.log(' Porsi kebun+ternak yang diinginkan Halcyon di musim gugur: sekitar 60% x 2600 =', Math.round(.6 * 2600));
console.log('\n3. Kandang: berapa hari balik modal (2 hewan)');
const feed = 12;
for (const [n, house, animal, raw, art] of [['Puffhen, telur mentah', 2400, 450, 28, 1], ['Puffhen, custard 3x', 2400, 450, 28, 3], ['Kambing, susu mentah', 3600, 900, 70, 1], ['Kambing, keju 1,9x', 3600, 900, 70, 1.9]]) {
  const net = 2 * (raw * art), c = house + 2 * animal;
  console.log(' ' + n.padEnd(24), 'modal', c, '| pakan gratis:', net.toFixed(0) + '/hari,', Math.ceil(c / net), 'hari | pakan dibeli:', (net - 2 * feed).toFixed(0) + '/hari,', Math.ceil(c / (net - 2 * feed)), 'hari');
}
console.log('\n4. Mesin: tambahan nilai per mesin per hari, satu barang sekali proses');
for (const [n, f, d] of [['Stoples selai, Moon pumpkin', v => 2 * v + 30 - v, 2.5], ['Pemeras jus sayur 2,25x, Moon pumpkin', v => 1.25 * v, 4]]) console.log(' ' + n.padEnd(40), Math.round(f(158) / d) + '/hari');
const slots = 13; console.log(' Rancangan: maksimal 2 mesin per ruangan. Kalau 6 mesin stoples:', Math.round(6 * (158 + 30) / 2.5) + '/hari');
console.log('\n5. Uji usulan: rumah kaca 6 + 4 ladang, 2 kandang Puffhen, 2 kandang kambing, 6 stoples, tanpa bintang');
for (const [nm, per, batch] of [['Rancangan v5: 4 tanaman per ladang, mesin 1 barang', 4, 1], ['Usulan: 8 tanaman per ladang, mesin 5 barang', 8, 5]]) {
  const beds = 6 + 4 * per, cap = 6 * batch / 2.5, out = [0, 1, 2].map(s => {
    let top = 0; for (const c of Object.values(CROPS).filter(c => c.seasons.includes(s) && !c.rare)) {
      const n = c.regrow ? (1 + Math.floor((21 - c.days) / c.regrow)) / 21 : Math.floor(21 / c.days) * (1 + (c.dbl || 0)) / 21, seeds = (c.regrow ? 1 : Math.floor(21 / c.days)) / 21 * c.seed;
      const made = beds * n, jar = Math.min(cap, made); top = Math.max(top, made * c.sell + jar * (c.sell + 30) - beds * seeds);
    } return top;
  }), farm = 2 * 2 * 28 * 3 + 2 * 2 * 70 * 1.9;
  console.log(' ' + nm, '| kebun', out.map(Math.round).join('/'), '| ternak', Math.round(farm), '| total gugur', Math.round(out[2] + farm), 'dari sasaran 1560');
}
for (const [n, c, v] of [['Puffhen 1.200 + 2 x 450, custard', 2100, 168], ['Kambing 2.400 + 2 x 900, keju', 4200, 266]]) console.log(' Balik modal', n + ':', Math.ceil(c / v), 'hari');
