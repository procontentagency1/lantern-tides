'use strict';
// Setahun dengan sepuluh bangunan: uang, bahan, dan waktu pagi sekaligus. Untuk docs/BUILDINGS.md, 6. Jalankan: node docs/calc/economy.js
// Semua angka hasil bangunan usulan. Yang diuji: apakah uang meledak, bahan mana yang seret, dan apakah pagi menjadi terlalu penuh.
const fs = require('fs'),
  path = require('path');
const DAYS = 112, // tahun kita 84 hari; 112 berarti sampai awal tahun kedua. seasons.js memakai R.days
  DAY = 720;
/* harga koin tiap tingkat, sama dengan buildings.js */
const src = fs.readFileSync(path.join(__dirname, 'buildings.js'), 'utf8');
const B = new Function(src.slice(src.indexOf('const B = {'), src.indexOf('// siapa mengambil')) + 'return B;')();
/* bahan tiap tingkat 2 sampai 5 (atau 1 sampai 5 bila tingkat 1 dibeli): w driftwood, l good log, c tembaga, g sea glass, k kelp */
const MAT = {
  Kitchen: ['', 'w6 c1', 'w8 c2 g2', 'w8 l4 c4', 'l12 g8'],
  Workshop: ['', 'w10 c2', 'w12 c3', 'l6 c5', 'l16 c6 k10'],
  Greenhouse: ['', 'w8 g4', 'w8 g8 c1', 'l4 g10', 'l6 g14'],
  MapRoom: ['', 'w8 k4', 'w6 g4 c2', 'l5 g4', 'l8 g8 c3'],
  Bedroom: ['', 'w10 c1', 'w10 k8', 'l8 g4', 'l10 g6'],
  AnimalHouse: ['w12 k6', 'w16 l3', 'w10 k14', 'l8 k10', 'l10 g6'],
  Wheel: ['w8 k4', 'w8 c2 k8', 'l4 c3', 'l6 c4 k14', 'l8 c8 g10'],
  Hold: ['w12 c2', 'w16', 'l6 c3', 'l6 c4 g4', 'l12 c4'],
  Stall: ['w8 k4', 'w12 k6', 'l5 g4', 'l6 k10', 'l10 g14'],
  SeaRoom: ['l4 c2 g8', 'c2 g12', 'l6 c4 g8', 'l6 g12', 'l8 c6 g24'],
  Custom: ['w12', 'w14 l3', 'l8', 'l10'],
};
/* yang bukan bangunan: BACKBONE.md bab 3, FARM.md bab 8; dua yang terakhir usulan */
const OTHER = [
  ['Penyiram lebar', 6, 150, ''],
  ['Kapak tembaga', 8, 250, 'c2'],
  ['Pancing Pell', 11, 420, ''],
  ['Kapal panjang', 14, 500, 'l12'],
  ['Kait tembaga', 17, 350, 'c3'],
  ['Rakit kedua', 26, 1200, 'l9 c2'],
  ['Mesin baru', 33, 1500, 'c2'],
  ['Rombak kapal', 41, 2400, 'l9 c2'],
  ['Kapal terpanjang', 58, 4000, 'l16 c4'],
  ['Rakit ketiga', 72, 5000, 'l14 c4'],
];
const parse = s => Object.fromEntries(s.split(' ').filter(Boolean).map(x => [x[0], +x.slice(1)])); // prettier-ignore
const GET = { w: 7, l: 3.4, s: 5.5, g: 1.7, k: 4 }; // sehari rata-rata, sudah dengan hari tanpa mencari; s besi tua, empat menjadi satu tembaga

/* R: press pengali pemeras, age pengali rak, stall tambahan kedai, share bagian panen yang boleh lewat semuanya */
/* after: tanpa kunci hari. { nama + tingkat: nama lain yang harus sudah ada, atau nomor hari untuk yang memang menunggu tempat atau cerita }. Yang termurah dibeli lebih dulu; first: yang ini didahulukan */
/* C: gua dari cave.js: { mat, other, day(d, bag, at), } atau kosong */
function year(R, spend = 0.8, C = null) {
  const lv = { Kitchen: 1, Workshop: 1, Greenhouse: 1, MapRoom: 1, Bedroom: 1 },
    bag = { w: 0, l: 0, c: 0, g: 0, k: 0, t: 0, o: 0, i: 0, v: 0, m: 0 },
    used = { w: 0, l: 0, c: 0, g: 0, k: 0, t: 0, o: 0, i: 0, v: 0, m: 0 },
    wait = { w: 0, l: 0, c: 0, g: 0, k: 0, t: 0, o: 0, i: 0, v: 0, m: 0 },
    at = {},
    log = {};
  let coin = 150,
    scrap = 0,
    beds = 8,
    idle = 0,
    bedCoins = 0,
    paid = 0;
  const todo = [...Object.entries(B).flatMap(([n, l]) => l.map(([d, p], i) => ({ n, l: i + 1, d, p, m: parse((C ? C.mat : MAT)[n][i] || '') }))), ...[...OTHER, ...(C ? C.other : [])].map(([n, d, p, m]) => ({ n, l: 1, d, p, m: parse(m) }))]
    .filter(q => q.p)
    .sort((a, b) => (R.after ? (R.first ? R.first.test(b.n) - R.first.test(a.n) : 0) || a.p - b.p : a.d - b.d));
  const total = { crop: 0, water: 0, animal: 0, make: 0, stall: 0, cave: 0 };
  for (let d = 1; d <= (R.days || DAYS); d++) {
    const L = n => lv[n] || 0;
    /* waktu mengurus rumah */
    const auto = Math.min(beds, [0, 8, 14, 20, 40, 60][L('Wheel')]),
      care = auto * R.pick + (beds - auto) * 2.75 + 6 * 2 + Math.min(L('AnimalHouse'), 4) * R.touch + L('SeaRoom') * 9 + (L('Hold') ? 18 : 0) + Math.min(4, L('Workshop')) * 7 + (L('Kitchen') < 4 ? 28 : 18);
    const shop = L('Stall') ? (L('Stall') >= 4 ? 25 : 60) : 0, // kedai dibuka sehari dalam dua, atau dijaga teman
      dive = C ? C.day(d, bag, at, coin) : { t: 0, coin: 0, pay: 0 },
      free = Math.max(0, 1 - (care * (R.season ? R.season(d).care : 1) + shop) / DAY - dive.t),
      SE = R.season ? R.season(d) : { crop: 1, sea: 1, green: 1 };
    /* hasil mentah */
    const good = Math.min(beds, 20) + 0.5 * Math.max(0, beds - 20), // pasar kenyang
      green = [0, 100, 110, 170, 200, 250][L('Greenhouse')],
      crop = good * (15 + Math.min(d, 112) * 0.06) * SE.crop + green * SE.green,
      water = free * (190 + 3.4 * Math.min(d, 112)) * SE.sea, // memancing, mengait, dan pulau, makin jauh makin baik
      animal = [0, 45, 125, 190, 270, 310][L('AnimalHouse')] + [0, 50, 95, 170, 230, 290][L('SeaRoom')];
    /* bintang (stars.js): harga rata-rata naik sekian; tempat di mesin dan rak dihitung per barang, jadi nilainya ikut naik */
    const star = R.star ? R.star(d) : { land: 1, sea: 1, make: 1 };
    /* mengolah */
    const raw = (crop + animal) * star.land,
      slots = [0, 0, 90, 190, 260, 300][L('Workshop')] * star.make, // senilai berapa koin yang muat di mesin sehari
      through = Math.min(raw * R.share, slots * (R.free ? 9 : 1)),
      pressed = through * (R.press - 1) * (L('Workshop') > 1),
      aged = L('Hold') > 1 ? Math.min(through + pressed, R.free ? 1e9 : [0, 0, 150, 190, 230, 270][L('Hold')] * star.make) * (R.age - 1) : 0,
      cook = [0, 40, 70, 105, 150, 170][L('Kitchen')] * star.make,
      make = pressed + aged + cook + (R.jar ? R.jar(d) * star.make : 0), // stoples pertama (jar.js)
      sold = raw + water * star.sea + make,
      stall = L('Stall') ? Math.min(sold, R.free ? 1e9 : [0, 260, 420, 700, 900, 1200][L('Stall')]) * R.stall : 0;
    const inc = dive.coin + (sold + stall) * Math.min(1, 0.4 + 0.035 * d); // minggu pertama semuanya masih belajar
    total.crop += crop * star.land;
    total.water += water * star.sea;
    total.animal += animal * star.land;
    total.make += make;
    total.stall += stall;
    total.cave += dive.coin;
    coin += inc * spend;
    for (const k of ['w', 'l', 'g', 'k']) bag[k] += GET[k] * (0.5 + 0.5 * free) * (k === 'l' && d < 5 ? 0 : 1) + (R.extra && d >= R.extra.from ? R.extra[k] || 0 : 0) + (k === 'g' && R.extra && d >= R.extra.deep ? R.extra.gd || 0 : 0);
    scrap += GET.s * (0.5 + 0.5 * free) + (R.extra && d >= R.extra.deep ? R.extra.s || 0 : 0);
    while (scrap >= 4) ((scrap -= 4), bag.c++);
    let short = false;
    for (let i = 0; i < todo.length; i++) {
      const q = todo[i];
      if (R.after) {
        const w = R.after[q.n + q.l];
        if (typeof w === 'number' ? w > d : w && !at[w]) continue;
      } else if (q.d > d) break;
      if (B[q.n] && (lv[q.n] || 0) !== q.l - 1) continue;
      const lack = Object.keys(q.m).filter(k => bag[k] < q.m[k]);
      if (coin < q.p) {
        short = true;
        break; // menabung untuk yang ini
      }
      if (lack.length && C && C.shop) for (const k of lack) if (C.shop[k] && !(R.after?.Bram?.[k] > d) && coin > q.p + C.shop[k] * 2) ((bag[k] += 2), (coin -= C.shop[k] * 2), (paid += C.shop[k] * 2)); // Bram, dua sehari
      if (lack.length) {
        for (const k of lack) wait[k]++;
        continue;
      }
      coin -= q.p;
      for (const k in q.m) ((bag[k] -= q.m[k]), (used[k] += q.m[k]));
      if (B[q.n]) lv[q.n] = q.l;
      at[q.n + q.l] = d;
      todo.splice(i--, 1);
      break; // Tobi mengerjakan satu semalam
    }
    const cap = d < (at['Rakit kedua1'] || 999) ? 24 : 44,
      price = 80 + 10 * (beds - 8);
    if (!short && beds < cap && coin > price + 200 && bag.w >= R.plank) ((coin -= price), (bag.w -= R.plank), (used.w += R.plank), (bedCoins += price), beds++);
    idle = Math.max(idle, coin / inc);
    if ((R.log || [7, 14, 21, 42, 63, 84, 112]).includes(d)) log[d] = [Math.round(inc), Math.round(((care + shop) / DAY) * 100), Math.round(coin), beds];
  }
  return { log, at, left: todo, used, bag, wait, idle, total, bedCoins, paid };
}
module.exports = { year, MAT };
if (require.main === module) {
const tell = (name, R, spend) => {
  const Y = year(R, spend);
  console.log('\n' + name);
  for (const d in Y.log) console.log(`  hari ${d.padStart(3)}: ${String(Y.log[d][0]).padStart(5)} koin sehari | rumah ${Y.log[d][1]}% hari | sisa ${Y.log[d][2]} | ${Y.log[d][3]} bak`);
  const T = Object.values(Y.total).reduce((a, b) => a + b, 0);
  console.log(`  setahun ${Math.round(T)}: ` + Object.entries(Y.total).map(([k, v]) => `${k} ${Math.round((v / T) * 100)}%`).join(', ')); // prettier-ignore
  console.log(`  belum terbeli ${Y.left.length}: ${Y.left.map(q => q.n + q.l).join(', ')}`);
  console.log(`  uang menganggur paling banyak ${Y.idle.toFixed(1)} hari pendapatan`);
  console.log('  bahan terpakai/sisa/menunggu (hari): ' + ['w', 'l', 'c', 'g', 'k'].map(k => `${k} ${Y.used[k]}/${Math.round(Y.bag[k])}/${Y.wait[k]}`).join('  ')); // prettier-ignore
};
tell('A. Semua pengali ditumpuk, tanpa batas tempat', { press: 1.9, age: 2, stall: 0.3, share: 0.9, free: 1, pick: 1, touch: 18, plank: 4 });
tell('B. Tiap langkah punya tempat terbatas', { press: 1.6, age: 1.4, stall: 0.15, share: 0.6, pick: 1, touch: 18, plank: 4 });
const LAST = { press: 1.6, age: 1.4, stall: 0.15, share: 0.6, pick: 0.35, touch: 12, plank: 2 };
tell('C. Usulan akhir: panen ikut jatuh ke talang, sentuhan hewan lebih singkat, bak dua kayu', LAST);
tell('D. Usulan akhir, orang yang santai (separuh uang untuk hiasan dan hadiah)', { ...LAST, share: 0.4 }, 0.5);
}
