'use strict';
// Pohon everfig dan Kincir Raya di tahun kedua: apakah uangnya meledak, dan apakah pemain rajin masih punya tujuan? Untuk docs/ECONOMY.md 5b. Jalankan: node docs/calc/super.js
const { run, DREAM } = require('./year2.js');
const RAW = 5, // koin sebuah everfig
  FRUIT = 24, // buah tiap pohon tiap malam, jatuh satu per satu sepanjang hari
  BOTTLE = 4, // tambahan tetap tiap buah atau sayur yang lewat pemeras dan pembotol
  ROOM = 48, // paling banyak lewat mesin sehari, jadi dua pohon sudah memenuhinya
  TREE = [98, 126]; // hari pohon pertama dan kedua mulai berbuah
/* bagian Kincir Raya: [nama, hari paling cepat, koin] */
const PART = [
  ['poros besar', 91, 12000],
  ['pemeras', 98, 16000],
  ['pembotol', 105, 20000],
  ['menara peti', 112, 24000],
];
const trees = d => TREE.filter(t => d >= t).length;
const gain = (d, done) => trees(d) * FRUIT * RAW + (done.has('pembotol') ? Math.min(ROOM, trees(d) * FRUIT) * BOTTLE : 0);
const WHO = { biasa: [0.29, 0.8, 0.6, 1.15, 1], santai: [0.15, 0.5, 0.4, 1.1, 0.6], rajin: [0.4, 0.9, 0.7, 1.25, 1] };
let bad = 0;
const check = (ok, s) => (console.log(`    ${ok ? 'lolos' : 'GAGAL'}  ${s}`), ok || bad++);
const last = DREAM.length;
const PLANS = {
  'mesin sesudah impian lain': [...DREAM, ...PART],
  'mesin didahulukan': [...PART, ...DREAM],
};
const avg = (Y, a, b) => Array.from({ length: b - a + 1 }, (_, i) => Y.log[a + i][0]).reduce((x, y) => x + y, 0) / (b - a + 1);
for (const [who, a] of Object.entries(WHO)) {
  const was = run(who, ...a, undefined, true),
    inc = avg(was.Y, 148, 168);
  console.log(`\n${who}: pendapatan hari 148-168 sekitar ${Math.round(inc)} sehari | dulu impian ${was.done.length}/${last}, menganggur ${was.idle.toFixed(1)} hari, sisa ${Math.round(was.end)}`);
  for (const [plan, dreams] of Object.entries(PLANS)) {
    const q = run(who, ...a, undefined, true, { dreams, gain }),
      parts = PART.filter(([n]) => q.done.includes(n)).length,
      top = q.gains[168];
    console.log(`  ${plan}: mesin ${parts}/4, impian lain ${q.done.length - parts}/${last}, yang terakhir hari ${q.dreamAt.at(-1) ?? '-'} | tambahan ${top} sehari (${((top / inc) * 100).toFixed(0)}%), ${Math.round(q.won)} setahun | menganggur ${q.idle.toFixed(1)} hari (hari ${q.idleDay}), sisa ${Math.round(q.end)}`);
    check(top <= 0.2 * inc || who === 'santai', 'tambahan sehari paling banyak seperlima pendapatan');
    check(q.idle <= Math.max(5, was.idle), 'uang tidak lebih menganggur daripada sebelumnya, atau di bawah lima hari');
  }
}
const cost = PART.reduce((s, q) => s + q[2], 0);
console.log(`\nMesin lengkap ${cost} koin. Pembotol sendiri memberi paling banyak ${ROOM * BOTTLE} sehari: balik modal sesudah ${Math.round(cost / (ROOM * BOTTLE))} hari. Jadi ini impian, bukan investasi.`);
console.log(`Dibanding: 24 petak kembang kol dipetik tangan, 12 malam, 260 sebuah: ${Math.round((24 * 260) / 12)} sehari. Dua pohon mentah: ${2 * FRUIT * RAW}.`);
console.log(bad ? `\n${bad} syarat gagal` : '\nSemua syarat lolos');
