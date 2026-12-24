'use strict';
// Gua Dalam: satu lantai, satu kali turun, lalu setahun bersama seluruh ekonomi. Untuk docs/CAVE.md. Jalankan: node docs/calc/cave.js
// Detik, tenaga, dan hasil adalah usulan. Tenaga sehari dihitung 100.
const { year, MAT } = require('./economy.js');
let q = 7;
const r = () => (q = (q * 16807) % 2147483647) / 2147483647;

/* satu lantai: 14 batu, satu menutup jalan airnya. sharp: seberapa sering ia membaca tandanya */
const HIT = { t: 1.6, e: 1.5 }, // detik dan tenaga tiap batu
  VEIN = [3, 4, 5], // urat bijih tiap lantai, menurut lapisan
  WALK = 16;
function floor(sharp, greed, band) {
  let rocks = 14,
    damp = 3,
    n = 0,
    found = false;
  while (!found) {
    n++;
    if (damp && r() < sharp) ((found = r() < 1 / damp), damp--);
    else found = r() < 1 / rocks || r() < 0.03; // batu biasa kadang jebol juga
    rocks = Math.max(1, rocks - 1);
  }
  const vein = Math.round(VEIN[band] * greed),
    foes = r() < 0.75 ? 1 + Math.floor(r() * (2 + band)) : 0;
  return { n, vein, foes, t: WALK + (n + vein * 1.5) * HIT.t + foes * 5, e: (n + vein * 1.5) * HIT.e + foes * 1 };
}
const one = () => {
console.log('Satu lantai (rata-rata 20.000 kali)');
for (const [name, sharp, greed] of [
  ['membaca tanda', 0.85, 1],
  ['setengah membaca', 0.45, 1],
  ['asal pukul', 0, 1],
  ['terburu-buru', 0.85, 0],
]) {
  const F = Array.from({ length: 20000 }, () => floor(sharp, greed, 0)),
    avg = k => F.reduce((a, f) => a + f[k], 0) / F.length,
    n = F.map(f => f.n).sort((a, b) => a - b);
  console.log(`  ${name.padEnd(17)} batu sampai jalan ${avg('n').toFixed(1)} (nasib buruk ${n[18000]}) | ${avg('t').toFixed(0)} detik | tenaga ${avg('e').toFixed(0)} | lima lantai: ${((avg('t') * 5) / 7.2).toFixed(0)}% hari, tenaga ${(avg('e') * 5).toFixed(0)}`);
}

};
/* bahan bangunan sesudah gua: t batu, o arang, c tembaga, i besi, v perak, m permata */
const mat = { ...MAT };
const set = (n, l3, l4, l5) => (mat[n] = [MAT[n][0], MAT[n][1], l3, l4, l5]);
set('Kitchen', 'w8 c2 t16', 'l4 i3 o4 t20', 'l10 v3 g6');
set('Workshop', 'w12 c3 t14', 'l6 i4 o4', 'l12 v4 i4 t20');
set('Greenhouse', 'w8 g8 c1', 'l4 g8 i2', 'g12 v2 m2');
set('MapRoom', 'w6 g4 c2', 'l5 g4 i2', 'l8 v3 m3');
set('Bedroom', 'w10 t24', 'l8 i2 g4', 'l10 m2 g4 t24');
set('AnimalHouse', 'w10 k14 t14', 'l8 i3', 'l10 v2 g6');
set('Wheel', 'l4 c3 t24', 'l6 i4 k14', 'l8 i4 v4');
set('Hold', 'l6 c3 t20', 'l6 i3 o6', 'l12 v3 t30');
set('Stall', 'l5 g4 c1', 'l6 i2 k10', 'l10 m4 v1');
set('SeaRoom', 'l6 i3 g8', 'l6 i3 m2 g8', 'l8 v6 g18');
const other = [
  ['Beliung', 16, 200, 'c2'],
  ['Kapak besi', 40, 900, 'i3'],
  ['Beliung besi', 32, 700, 'c4 o4'],
  ['Teacup', 54, 2500, 'l6 i8'],
  ['Kait besi', 48, 900, 'i3'],
  ['Beliung perak', 74, 1600, 'v4 o6'],
];

const SHOP = { t: 8, o: 25, c: 80, i: 180, v: 340, m: 260 }; // Bram, paling banyak dua dari tiap bahan sehari
/* go: bagian hari ia turun; n: lantai sekali turun; dive: bagian hari yang terpakai */
function cave(go, n = 5) {
  if (!go) return { mat, other: [], shop: SHOP, day: () => ({ t: 0, coin: 0 }), deep: () => 0, runs: () => 0, got: {} };
  let deep = 0,
    runs = 0,
    owe = 0,
    dives = 0,
    record = 0;
  const got = { t: 0, o: 0, c: 0, i: 0, v: 0, m: 0, gold: 0 },
    ore = { c: 0, i: 0, v: 0 };
  const smelt = bag => {
    /* 4 bijih dan 1 arang; tembaga hanya kalau belum punya delapan. Arang juga dari 6 driftwood */
    while (bag.o < 6 && bag.w > 60) ((bag.w -= 6), bag.o++);
    for (const k of ['v', 'i', 'c']) while (ore[k] >= 4 && bag.o >= 1 && (k !== 'c' || bag.c < 8)) ((ore[k] -= 4), bag.o--, bag[k]++, got[k]++);
  };
  return {
    mat,
    other,
    shop: SHOP,
    got,
    deep: () => deep,
    sea: () => [dives, record],
    runs: () => runs,
    day(d, bag, at) {
      if (!at.Beliung1 || d <= at.Beliung1) return { t: 0, coin: 0 };
      owe += go;
      if (owe < 1) return { t: 0, coin: 0 };
      owe--;
      runs++;
      /* The Deep: tiap turun mulai dari atas lagi, lampu Teacup yang membatasi; seperlima lubang adalah arus turun, 3 sampai 8 lapis */
      if (at.Teacup1 && d > at.Teacup1 && runs % 3) {
        dives++;
        let x = 0,
          coin = 0;
        for (let k = 8 + Math.min(4, Math.floor(dives / 3)) + (at['Beliung perak1'] ? 2 : 0); k > 0; k--) {
          x += r() < 0.2 ? 3 + Math.floor(r() * 6) : 1;
          ore.v += 0.3 + 0.07 * Math.min(x, 30);
          ore.i += 0.4;
          bag.o += 0.6;
          const gem = 0.06 + 0.008 * Math.min(x, 30);
          bag.m += gem * 0.5;
          got.m += gem;
          got.gold += x > 25 ? 0.3 : 0;
          coin += gem * 0.5 * 140 + 6 + 0.5 * Math.min(x, 30); // permata, peti bangkai, mutiara
        }
        record = Math.max(record, x);
        smelt(bag);
        return { t: 0.42, coin };
      }
      const top = at['Beliung besi1'] ? 20 : 10,
        from = Math.max(0, Math.min(deep, top - n));
      deep = Math.max(deep, Math.min(top, from + n - (runs % 2))); // kadang pulang satu lantai lebih awal
      let coin = 0;
      for (let f = from; f < from + n; f++) {
        const b = Math.min(2, Math.floor(f / 10));
        ore.c += [3.2, 1, 0.5][b];
        ore.i += [0, 3.6, 1.5][b];
        ore.v += at['Beliung besi1'] ? [0, 0, 3.4][b] : 0;
        bag.t += 4;
        bag.o += 1.6;
        got.t += 4;
        got.o += 1.6;
        const gem = [0.15, 0.28, 0.4][b];
        bag.m += gem * 0.5; // separuh disimpan, separuh dijual
        got.m += gem;
        coin += gem * 0.5 * 140 + 0.4 * [35, 60, 95][b] + [5, 10, 16][b]; // permata, batu pecah, jatuhan makhluk
      }
      smelt(bag);
      return { t: 0.42, coin };
    },
  };
}
const LAST = { press: 1.6, age: 1.4, stall: 0.15, share: 0.6, pick: 0.35, touch: 12, plank: 2 };
const K = ['w', 'l', 'g', 'k', 't', 'o', 'c', 'i', 'v', 'm'];
const NAME = { w: 'driftwood', l: 'good log', g: 'sea glass', k: 'kelp', t: 'batu', o: 'arang', c: 'tembaga', i: 'besi', v: 'perak', m: 'permata' };
function tell(name, go, spend = 0.8, share = 0.6) {
  const C = cave(go),
    Y = year({ ...LAST, share }, spend, C),
    T = Object.values(Y.total).reduce((a, b) => a + b, 0);
  console.log(`\n${name}: turun ${C.runs()} kali, sampai lantai ${C.deep()}${C.sea ? `; dengan Teacup ${C.sea()[0]} kali, paling dalam ${C.sea()[1]}, bijih emas ${Math.round(C.got.gold)}` : ''}`);
  console.log('  koin sehari: ' + Object.entries(Y.log).map(([d, l]) => `hari ${d} ${l[0]}`).join(' · ') + ` | sisa akhir ${Y.log[112][2]}`); // prettier-ignore
  console.log(`  setahun ${Math.round(T)}, dari gua ${Math.round((Y.total.cave / T) * 100)}% | dibayar ke Bram ${Y.paid}`);
  console.log('  terpakai/sisa/menunggu: ' + K.map(k => `${NAME[k]} ${Y.used[k]}/${Math.round(Y.bag[k])}/${Y.wait[k]}`).join('  '));
  console.log('  alat: ' + Object.entries(Y.at).filter(([k]) => /Beliung|Teacup|besi/.test(k)).map(([k, d]) => `${k.slice(0, -1)} hari ${d}`).join(', ')); // prettier-ignore
  console.log(`  belum terbeli ${Y.left.length}: ${Y.left.map(x => x.n + x.l).join(', ')}`);
}
module.exports = { cave };
if (require.main === module) {
  one();
tell('Penambang, turun dua hari sekali', 0.5);
tell('Biasa, dua kali seminggu', 0.29);
tell('Santai, sekali seminggu', 0.15, 0.5, 0.4);
tell('Tidak suka gua, beli dari Bram', 0);
}
