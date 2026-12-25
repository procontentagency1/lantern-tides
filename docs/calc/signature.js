'use strict';
// Empat mesin khas dan enam campurannya di mainan (docs/PLAN.md, "Empat mesin khas"). Jalankan: node docs/calc/signature.js
// Yang dihitung hanya tambahan sehari dari mesinnya, di atas rakit yang sama. Pemainnya santai: menarik tuas sekali atau dua kali sehari.
const FLOW = require('../../lab/flow.js');
const V = { ...FLOW.VALUE, golden: 185, pancakes: 125, stew: 170, bream: 40, eel: 60, ribbon: 55 };
// satu mesin sampai tingkat 3, dan yang kedua dari jenis yang sama, langsung setingkat. Paling banyak dua berdiri sekaligus
const FULL = 300 + 500 + 700,
  SECOND = 900;
const DISHES = ['golden', 'chowder', 'pancakes', 'soup', 'custard'];
V.custard = 70;
/* n: berapa yang berdiri; also: mesin khas lain di rakit yang sama; keen: pemain yang memperhatikan */
const GAIN = {
  /* tiga karung tiap palung; satu karung memberi satu panen lagi. Pakan termurah gandum. Yang santai memberi radish dan memupuk campuran */
  Grower: (n, also, keen) => 3 * n * (keen ? V.potato - V.wheat : (V.potato + V.radish) / 2 + 12 - V.wheat / 2),
  /* satu ikan tiap seperempat hari, muat tiga: yang menarik sekali mendapat tiga. Jaring memakai tempat satu tali */
  Angler: (n, also, keen) => n * ((keen ? 2 * V.bream + 2 * V.eel : 2 * V.bream + V.eel) + (also.includes('Trader') ? 8 : 0) - V.clam / 2),
  /* tamu membayar setengah lagi untuk masakan yang belum ada di meja sore itu, sepersepuluh untuk yang sama. Jaring memberi masakan kelima */
  Cook: (n, also, keen) => {
    const menu = (also.includes('Angler') ? ['stew', ...DISHES] : DISHES).map(k => V[k]).sort((a, b) => b - a),
      kinds = Math.min(3 * n, keen ? 4 : 1 + n);
    let sum = 0;
    for (let i = 0; i < 3 * n; i++) sum += i < kinds ? menu[(keen ? i : i + 1) % menu.length] * 0.5 : V.chowder * 0.1;
    return sum;
  },
  /* enam barang sehari, tiga perlima lebih mahal; yang santai mengisi satu pesanan dalam satu setengah hari */
  Trader: (n, also, keen) => n * 6 * ((V.radish + V.potato + V.flour + V.jam0) / 4) * 0.6 * (keen ? 1 : 0.85),
};
V.jam0 = 56;
let bad = 0;
const check = (ok, what) => (console.log((ok ? 'ok    ' : 'SALAH ') + what), ok || bad++);
const W = Object.keys(GAIN),
  base = FLOW.income('farmyard');
for (const keen of [false, true]) {
  const all = [];
  for (let i = 0; i < W.length; i++)
    for (let j = i; j < W.length; j++) {
      const a = W[i],
        b = W[j],
        v = a === b ? GAIN[a](2, [], keen) : GAIN[a](1, [b], keen) + GAIN[b](1, [a], keen);
      all.push({ n: a === b ? `${a}, dua` : `${a} + ${b}`, v, pure: a === b });
    }
  console.log(`\n${keen ? 'Pemain yang teliti' : 'Pemain santai'}: tambahan sehari di atas rakit ${base} koin`);
  for (const x of all.sort((p, q) => q.v - p.v)) console.log('  ' + x.n.padEnd(18), Math.round(x.v), ' sehari', Math.round(base + x.v), ' balik modal', Math.ceil((FULL + (x.pure ? SECOND : FULL)) / x.v), 'hari');
  const day = L => L.map(x => base + x.v),
    pure = day(all.filter(x => x.pure)),
    mix = day(all.filter(x => !x.pure));
  check(Math.max(...pure) / Math.min(...pure) <= 1.2, `cara murni berselisih ${Math.round((Math.max(...pure) / Math.min(...pure) - 1) * 100)}%, paling banyak 20`);
  check(Math.max(...mix) / Math.max(...pure) <= 1.1, `campuran terbaik ${Math.round((Math.max(...mix) / Math.max(...pure) - 1) * 100)}% di atas murni terbaik, paling banyak 10`);
  check(Math.min(...mix) >= Math.min(...pure) * 0.95, 'tidak ada campuran yang rugi dibanding cara murni terendah');
}
const four = W.reduce((a, k) => a + GAIN[k](1, W, false), 0),
  two = Math.max(...W.map(k => GAIN[k](2, [], false)));
console.log(`\nTanpa batas dua: keempatnya memberi ${Math.round(four)}, dua mesin sejenis paling banyak ${Math.round(two)}. Jadi "pasang semua" akan selalu menang.`);
process.exitCode = bad ? 1 : 0;
