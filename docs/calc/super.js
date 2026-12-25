'use strict';
// Akhir game: Kincir Raya yang benar-benar membuat kaya. Untuk docs/ECONOMY.md 5b. Jalankan: node docs/calc/super.js
// Arah Ardy, 25 Desember 2026: "Kaya rayanya tidak secepat stardew tapi jangan terlalu pelit".
const { run, DREAM } = require('./year2.js');
const FRUIT = 24, // everfig kecil tiap pohon tiap malam
  RAW = 8, // koin sebuah
  TREE = [106, 126]; // hari pohon pertama dan kedua mulai berbuah, sesudah suar kelima
/* bagian Kincir Raya: harga, dan peti berangkat paling banyak sehari sesudah bagian itu berdiri */
const PART = [
  ['poros besar', 107, 6000, 4],
  ['pemeras', 108, 10000, 6],
  ['pembotol', 109, 14000, 8],
  ['menara peti', 110, 20000, 10],
];
/* koin yang ditambahkan sebuah peti di atas harga isinya, menurut berapa asal yang bertemu di dalamnya: kebun, kandang, laut, dapur */
const CRATE = [0, 90, 135, 180, 230];
const LUX = [
  ['suar emas di atap', 130, 150000],
  ['kapal termegah', 130, 120000],
  ['rumah singgah di tiap pelabuhan', 130, 90000],
  ['pesta seluruh pelabuhan', 130, 40000],
];
const trees = d => TREE.filter(t => d >= t).length * FRUIT * RAW;
const parts = done => PART.filter(q => done.has(q[0])).length;
/* pemain: [yang diberikan ke year2, asal yang disambungkan, bagian peti yang terisi] */
const WHO = {
  santai: [[0.15, 0.5, 0.4, 1.1, 0.6], 2, 0.8],
  biasa: [[0.29, 0.8, 0.6, 1.15, 1], 3, 0.9],
  rajin: [[0.4, 0.9, 0.7, 1.25, 1], 4, 1],
};
const machine = (n, src, fill) => (n ? PART[n - 1][3] * CRATE[Math.min(src, n)] * fill : 0); // tiap bagian juga membuka satu asal lagi
let bad = 0;
const check = (ok, s) => (console.log(`    ${ok ? 'lolos' : 'GAGAL'}  ${s}`), ok || bad++);
const avg = (Y, a, b) => Array.from({ length: b - a + 1 }, (_, i) => Y.log[a + i][0]).reduce((x, y) => x + y, 0) / (b - a + 1);
const cost = PART.reduce((s, q) => s + q[2], 0);

console.log('Tiap bagian, kalau asalnya disambungkan semua:');
PART.forEach((q, i) => {
  const up = machine(i + 1, 4, 1) - machine(i, 4, 1);
  console.log(`  ${q[0].padEnd(12)} ${q[2]} koin, + ${Math.round(up)} sehari, balik modal ${Math.round(q[2] / up)} hari`);
  check(q[2] / up <= 32, 'paling lama satu setengah musim');
});
console.log(`  lengkap ${cost} koin: ${[1, 2, 3, 4].map(s => `${s} asal + ${machine(4, s, 1)}`).join(', ')} sehari`);

const res = {};
for (const [who, [a, src, fill]] of Object.entries(WHO)) {
  const gain = (d, done) => trees(d) + machine(parts(done), src, fill),
    q = run(who, ...a, undefined, true, { dreams: [...PART.map(p => p.slice(0, 3)), ...DREAM, ...LUX], gain }),
    base = avg(q.Y, 148, 168),
    full = base + trees(168) + machine(4, src, fill),
    got = q.done.filter(n => PART.some(p => p[0] === n)).length;
  res[who] = { base, full };
  const at = q.dreamAt[got - 1] ?? '-';
  console.log(`\n${who}: sebelum mesin ${Math.round(base)} sehari, sesudah lengkap ${Math.round(full)} (${(full / base).toFixed(2)} kali)`);
  console.log(`  sampai hari 168: mesin ${got}/4 (hari ${q.dreamAt.slice(0, got).join(', ') || at}), impian lain ${q.done.length - got}, tambahan total ${Math.round(q.won)}, menganggur ${q.idle.toFixed(1)} hari`);
  console.log(`  balik modal mesin lengkap ${Math.round(cost / machine(4, src, fill))} hari`);
  check(full / base <= 2.3, 'tidak lebih dari sekitar dua kali lipat');
  /* tahun ketiga: berapa lama membeli semua kemewahan kalau empat perlima pendapatan disisihkan */
  const lux = LUX.reduce((s, x) => s + x[2], 0),
    rest = DREAM.reduce((s, x) => s + x[2], 0) * (1 - Math.min(1, Math.max(0, q.done.length - got) / DREAM.length));
  console.log(`  sesudah itu: impian sisa ${Math.round(rest)} dan kemewahan ${lux}, sekitar ${Math.round((rest + lux) / (full * a[1]))} hari lagi`);
}
/* apakah cara hidup masih sepadan? tambahan mesin sama untuk siapa pun yang menyambungkan jumlah asal yang sama, jadi selisihnya mengecil */
const gap = (res.biasa.base * 1.2 + machine(4, 3, 0.9)) / (res.biasa.base + machine(4, 3, 0.9)) - 1;
console.log(`\nDua cara hidup yang berbeda 20% sebelum mesin, berbeda ${(gap * 100).toFixed(0)}% sesudahnya`);
check(gap <= 0.2, 'selisih cara hidup tidak membesar');
console.log(`Everfig saja, dua pohon: ${2 * FRUIT * RAW} sehari, ${((2 * FRUIT * RAW * 100) / res.biasa.base).toFixed(0)}% pendapatan`);
console.log(bad ? `\n${bad} syarat gagal` : '\nSemua syarat lolos');
