'use strict';
// Cuaca semusim, siapa yang diuntungkan, dan ekonomi dua tahun dengan musim dingin. Untuk docs/SEASONS.md. Jalankan: node docs/calc/seasons.js
const { year } = require('./economy.js');
const { cave } = require('./cave.js');
let q = 11;
const r = () => (q = (q * 16807) % 2147483647) / 2147483647;
const SEASON = ['semi', 'panas', 'gugur', 'dingin'];
/* setumpuk kartu tiap musim, dikocok: jumlahnya pasti, urutannya tidak. Tidak ada musim yang sial */
const DECK = {
  semi: { cerah: 9, hujan: 5, angin: 4, kabut: 3 },
  panas: { cerah: 10, hujan: 4, angin: 3, kabut: 2, badai: 2 },
  gugur: { cerah: 6, hujan: 4, angin: 6, kabut: 3, badai: 2 },
  dingin: { cerah: 7, salju: 8, angin: 3, kabut: 3 },
};
const FEAST = { semi: [14], panas: [14, 19], gugur: [14, 19], dingin: [14, 21] }; // cerah. Kite Day, semi hari 19, selalu berangin
function season(s, first) {
  for (;;) {
    const fix = Object.fromEntries(FEAST[s].map(d => [d, 'cerah']));
    if (s === 'semi') fix[19] = 'angin';
    if (first) Object.assign(fix, { 1: 'cerah', 2: 'cerah', 3: 'cerah', 4: 'cerah', 5: 'cerah', 6: 'cerah', 7: 'cerah', 8: 'cerah', 9: 'hujan', 12: 'angin', 16: 'kabut' });
    const left = first ? { cerah: 12, hujan: 4, angin: 3, kabut: 2 } : { ...DECK[s] }; // musim pertama lebih cerah
    for (const w of Object.values(fix)) left[w]--;
    const pile = Object.entries(left).flatMap(([w, n]) => Array(Math.max(0, n)).fill(w));
    const W = [];
    for (let d = 1; d <= 21; d++) W.push(fix[d] || pile.splice(Math.floor(r() * pile.length), 1)[0] || 'cerah');
    /* tidak pernah tiga hari sama, kecuali minggu pertama; badai berjarak enam hari dan tidak di awal */
    const st = W.flatMap((w, i) => (w === 'badai' ? [i] : [])),
      from = first ? 9 : 0;
    if (W.some((w, i) => i >= from + 2 && w === W[i - 1] && w === W[i - 2])) continue;
    if (st.length && (st[0] < 4 || st[1] - st[0] < 6)) continue;
    return W;
  }
}
/* siapa mendapat hari terbaiknya: 1 penuh, 0,5 sebagian */
const GOOD = {
  cerah: { dagang: 1, bawahAir: 1, kebun: 0.5 },
  hujan: { kebun: 1, mancing: 1, gua: 1, orang: 1 },
  angin: { laut: 1, mesin: 1, kebun: 0.5, orang: 0.5 },
  kabut: { mancing: 1, laut: 1, dagang: 0.5 },
  badai: { mesin: 1, orang: 1, gua: 1, laut: 1 },
  salju: { orang: 1, gua: 1, mesin: 0.5, mancing: 0.5 },
};
const WHO = ['kebun', 'mancing', 'laut', 'gua', 'bawahAir', 'mesin', 'dagang', 'orang'];
console.log('1. Rata-rata hari tiap cuaca, 5.000 musim');
for (const s of ['semi pertama', ...SEASON]) {
  const n = {},
    good = {};
  let run = 0;
  for (let i = 0; i < 5000; i++) {
    const W = season(s.split(' ')[0], s.includes('pertama'));
    let k = 0;
    W.forEach((w, d) => {
      n[w] = (n[w] || 0) + 1;
      for (const a in GOOD[w]) good[a] = (good[a] || 0) + GOOD[w][a];
      k = w === W[d - 1] ? k + 1 : 1;
      run = Math.max(run, k);
    });
  }
  console.log(`  ${s.padEnd(13)}` + Object.entries(n).map(([k, v]) => `${k} ${(v / 5000).toFixed(1)}`).join(', ') + ` | sama berturut-turut paling lama ${run}`); // prettier-ignore
  console.log(`  ${''.padEnd(13)}hari bagus: ` + WHO.map(a => `${a} ${((good[a] || 0) / 5000).toFixed(1)}`).join(', '));
}
/* musim: hasil kebun luar, laut, rumah kaca, dan waktu mengurus */
const BASE = { semi: [1, 1], panas: [1.05, 1], gugur: [1.15, 1.05], dingin: [0.12, 1.2] };
const at = (d, winter = 1) => {
  const s = SEASON[Math.floor(((d - 1) % 84) / 21)],
    [crop, sea] = BASE[s],
    w = s === 'dingin' && winter;
  return { crop: w ? crop : s === 'dingin' ? 1 : crop, sea, green: w ? 1.5 : 1, care: w ? 0.65 : 0.93 }; // hujan menghapus siraman kira-kira sehari dari empat
};
const LAST = { press: 1.6, age: 1.4, stall: 0.15, share: 0.6, pick: 0.35, touch: 12, plank: 2, days: 168, log: [21, 42, 63, 70, 77, 84, 105, 126, 147, 168] };
console.log('\n2. Dua tahun, 168 hari');
for (const [name, go, spend, share] of [
  ['biasa', 0.29, 0.8, 0.6],
  ['santai', 0.15, 0.5, 0.4],
  ['tidak ke gua', 0, 0.8, 0.6],
]) {
  const Y = year({ ...LAST, share, season: at }, spend, cave(go)),
    done = d => Object.entries(Y.at).filter(([k, x]) => x <= d && /^(Kitchen|Workshop|Greenhouse|MapRoom|Bedroom|AnimalHouse|Wheel|Hold|Stall|SeaRoom)/.test(k)),
    five = d => done(d).filter(([k]) => k.endsWith('5')).length;
  console.log(`  ${name.padEnd(13)}` + Object.entries(Y.log).map(([d, l]) => `h${d} ${l[0]}`).join(' · ')); // prettier-ignore
  console.log(`  ${''.padEnd(13)}tingkat bangunan terbeli akhir tahun pertama ${done(84).length}, tingkat 5: ${five(84)}; akhir tahun kedua ${done(168).length}, tingkat 5: ${five(168)} | sisa koin h84 ${Y.log[84][2]}, h168 ${Y.log[168][2]} | belum: ${Y.left.map(x => x.n + x.l).join(', ') || 'tidak ada'} | terakhir hari ${Math.max(...Object.values(Y.at))}`);
}
