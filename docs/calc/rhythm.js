'use strict';
// Hitungan ritme untuk docs/SYSTEMS.md: seberapa sering ada kejutan, dan kapan keahlian naik.
// Jalankan: node docs/calc/rhythm.js     Angka di sini usulan awal, bukan hasil main.
const YEAR = 84,
  SEASON = 21,
  RUNS = 4000;
let seed = 7;
const r = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const pc = v => Math.round(v * 100) + '%';

/* 1. Kejutan. Paling banyak satu pagi dan satu siang. Setelah dua hari sepi, hari ketiga pasti ada. */
const MORNING = 0.25,
  DAY = 0.4,
  RARE = 0.05,
  RARE_FROM = 8,
  QUIET = 2;
const pool = d => (d <= 7 ? 6 : d <= 21 ? 14 : d <= 42 ? 22 : d <= 63 ? 26 : 30), // kejadian biasa yang sudah terbuka
  rares = 10;
const calendar = d => {
  const s = ((d - 1) % SEASON) + 1;
  return s === 14 || s === (d > 63 ? 21 : 19) ? 'festival' : s % 7 === 0 ? 'pasar' : s === 11 ? 'lomba' : '';
};
const sum = { any: 0, two: 0, gap: [], seen: [], d7: [], d21: [], rare: [], again: [], plain: 0 };
for (let k = 0; k < RUNS; k++) {
  let quiet = 0,
    gap = 0;
  const last = new Map(),
    rare = new Set();
  let again = 99;
  const meet = d => {
    const free = [...Array(pool(d)).keys()].filter(i => !last.has(i) || d - last.get(i) > 5),
      fresh = free.filter(i => !last.has(i)),
      from = fresh.length && r() < 0.6 ? fresh : free,
      i = from[Math.floor(r() * from.length)];
    if (last.has(i)) again = Math.min(again, d - last.get(i));
    last.set(i, d);
  };
  for (let d = 1; d <= YEAR; d++) {
    const force = quiet >= QUIET,
      m = r() < MORNING,
      x = d >= RARE_FROM && rare.size < rares && r() < RARE,
      n = x || r() < DAY || (force && !m);
    if (m) meet(d);
    if (x) rare.add(rare.size);
    else if (n) meet(d);
    if (m || n) {
      sum.any++;
      quiet = 0;
      if (m && n) sum.two++;
    } else {
      quiet++;
      gap = Math.max(gap, quiet);
      if (!calendar(d)) sum.plain++;
    }
    if (d === 7) sum.d7.push(last.size);
    if (d === 21) sum.d21.push(last.size + rare.size);
  }
  sum.gap.push(gap);
  sum.seen.push(last.size);
  sum.rare.push(rare.size);
  sum.again.push(again);
}
const avg = a => (a.reduce((x, y) => x + y, 0) / a.length).toFixed(1),
  N = RUNS * YEAR;
console.log('1. Kejutan,', RUNS, 'tahun dimainkan');
console.log('   hari dengan kejutan', pc(sum.any / N), '| dua sekaligus', pc(sum.two / N), '| tanpa kejutan dan tanpa acara', pc(sum.plain / N));
console.log('   jeda sepi terpanjang', Math.max(...sum.gap), 'hari | berbeda di hari 7:', avg(sum.d7), ' hari 21:', avg(sum.d21), ' setahun:', avg(sum.seen), 'dari 30, langka', avg(sum.rare), 'dari', rares);
console.log('   acara kalender setahun:', [...Array(YEAR)].map((_, i) => calendar(i + 1)).filter(Boolean).length, 'hari dari', YEAR);

/* 2. Keahlian. XP sehari mengikuti energi: sekitar 45 di awal, 110 mulai musim gugur. */
const NEED = [60, 150, 290, 490, 770, 1150, 1650, 2300, 3100, 4100],
  xp = d => Math.min(110, 45 + d);
console.log('\n2. Hari saat tingkat 1 sampai 10 tercapai, menurut porsi waktu untuk satu keahlian');
for (const [who, part] of [
  ['fokus (50%)', 0.5],
  ['seimbang (20%)', 0.2],
  ['sambilan (10%)', 0.1],
]) {
  let t = 0;
  const at = [];
  for (let d = 1; d <= 2 * YEAR; d++) {
    t += xp(d) * part;
    while (at.length < 10 && t >= NEED[at.length]) at.push(d);
  }
  console.log('   ' + who.padEnd(16), at.join(', '), at.length < 10 ? '(berhenti di ' + at.length + ' setelah dua tahun)' : '');
}
let ups = 0;
for (const part of [0.35, 0.25, 0.2, 0.12, 0.08]) {
  let t = 0;
  for (let d = 1; d <= YEAR; d++) t += xp(d) * part;
  ups += NEED.filter(n => n <= t).length;
}
console.log('   pemain campuran naik', ups, 'tingkat dalam setahun, satu tiap', (YEAR / ups).toFixed(1), 'hari');

/* 3. Sehari 720 detik. Berapa yang tersisa setelah pekerjaan rutin? Perkiraan, belum diukur dari permainan. */
console.log('\n3. Pekerjaan rutin dalam sehari 720 detik (perkiraan)');
for (const [when, list] of [
  ['minggu 1', { 'siram dan panen 6': 25, 'peti dan jual': 40, 'tidur dan surat': 20 }],
  ['musim panas, tanpa alat', { 'siram 38': 110, 'panen dan tanam': 60, '4 hewan': 60, 'mesin': 40, 'pet dan surat': 35, 'jual': 40 }],
  ['musim panas, alat dan penyiram', { 'siram 38': 25, 'panen dan tanam': 45, '4 hewan': 60, 'mesin': 30, 'pet dan surat': 35, 'jual': 30 }],
]) {
  const t = Object.values(list).reduce((a, b) => a + b, 0);
  console.log('   ' + when.padEnd(32), t + ' detik,', pc(t / 720), 'dari sehari');
}
