'use strict';
// Dua rakit contoh di lab/flow.html (mainan percobaan): apa yang dihasilkannya dalam dua puluh hari, kalau tuas ditarik dan semua disiram tiap pagi.
// Angka mainan, bukan angka game. Untuk docs/BUILD.md, 3b. Jalankan: node docs/calc/flow.js. Aturannya diuji dengan node lab/flow.test.js
const F = require('../../lab/flow.js');
for (const big of [false, true]) {
  const w = F.make();
  F.example(w, big);
  w.coins = 0;
  const hand = () => w.things.forEach(t => (F.KINDS[t.k].bed && w.tend(t), (t.k === 'crate' || F.KINDS[t.k].holds) && w.gather(t)));
  for (let d = 0; d < 20; d++) {
    w.lever();
    for (let i = 0; i < F.FRUIT; i++) w.fruit();
    for (let i = 0; i < 8; i++) w.customer();
    hand();
    w.pet(1);
    w.findEgg();
    w.dawn();
  }
  console.log(big ? 'besar' : 'kecil', 'koin sehari', Math.round(w.coins / 20), JSON.stringify(w.stats));
}
