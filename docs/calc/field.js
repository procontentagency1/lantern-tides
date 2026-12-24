'use strict';
// Tanaman yang membantu tetangganya: semua susunan satu ladang delapan bak. Untuk docs/FIELD.md. Jalankan: node docs/calc/field.js
// Benih, hari, harga, dan isi bak dari js/items.js. Bantuannya usulan.
const DAYS = 21,
  BEDS = 8;
/* gives: yang diberikan ke bak di kiri dan kanannya. takes: yang bisa menerimanya */
const CROPS = [
  { n: 'radish', seed: 15, d: 4, re: 0, one: 32, y: 2, gives: 'speed' },
  { n: 'lettuce', seed: 30, d: 5, re: 0, one: 55, y: 2, gives: 'wet' },
  { n: 'potato', seed: 40, d: 6, re: 0, one: 68, y: 2 },
  { n: 'pea', seed: 36, d: 6, re: 3, one: 22, y: 3 },
  { n: 'tulip', seed: 24, d: 5, re: 0, one: 48, y: 2, gives: 'star' },
  { n: 'moonbean', seed: 50, d: 9, re: 3, one: 24, y: 3, gives: 'speed' },
  { n: 'cauliflower', seed: 70, d: 11, re: 0, one: 260, y: 1 },
];
const base = (c, days, price) => (c.re ? ((1 + Math.floor((DAYS - days) / c.re)) * c.one * c.y * price - c.seed) / DAYS : (c.one * c.y * price - c.seed) / days);
/* nilai satu bak sehari menurut bantuan yang sampai kepadanya: bit 1 cepat, 2 basah, 4 bintang; bit 8: tiga kembang kol berdampingan */
const table = R =>
  CROPS.map(c =>
    Array.from({ length: 16 }, (_, b) => {
      const v = base(c, Math.max(2, c.d - (b & 1 ? Math.max(1, Math.round(c.d * R.speed)) : 0)), 1 + (b & 4 ? R.star : 0));
      return v * (b & 8 ? 1 + R.giant : 1) + (b & 2 ? R.wet : 0);
    }),
  );
const BIT = { speed: 1, wet: 2, star: 4 },
  G = CROPS.map(c => BIT[c.gives] || 0),
  BIG = CROPS.findIndex(c => c.n === 'cauliflower');
function run(name, R) {
  const V = table(R),
    N = CROPS.length,
    a = Array(BEDS).fill(0),
    all = [];
  let best = 0,
    top = null;
  const total = N ** BEDS;
  const worth = a => {
    let s = 0;
    for (let i = 0; i < BEDS; i++) {
      const c = a[i],
        l = i ? a[i - 1] : -1,
        r = i < BEDS - 1 ? a[i + 1] : -1;
      let b = 0;
      if (l >= 0 && l !== c) b |= G[l];
      if (r >= 0 && r !== c) b |= G[r];
      if (c === BIG && ((l === c && r === c) || (l === c && i > 1 && a[i - 2] === c) || (r === c && i < BEDS - 2 && a[i + 2] === c))) b |= 8;
      s += V[c][b];
    }
    return s;
  };
  const score = new Float32Array(total);
  for (let k = 0; k < total; k++) {
    for (let i = 0, q = k; i < BEDS; i++, q = (q / N) | 0) a[i] = q % N;
    const v = (score[k] = worth(a));
    if (v > best) ((best = v), (top = [...a]));
  }
  let near = 0;
  const kinds = new Set(),
    star = Array(N).fill(0);
  for (let k = 0; k < total; k++)
    if (score[k] >= best * 0.9) {
      near++;
      const n = Array(N).fill(0);
      for (let i = 0, q = k; i < BEDS; i++, q = (q / N) | 0) n[q % N]++;
      kinds.add(n.join(''));
      n.forEach((x, i) => (star[i] += x > 0));
    }
  console.log('\n' + name);
  const mean = score.reduce((s, v) => s + v, 0) / total;
  console.log(`  ditanam sembarangan, rata-rata: ${Math.round((mean / best) * 100)}% dari yang terbaik; paling buruk ${Math.round((score.reduce((m, v) => Math.min(m, v), 1e9) / best) * 100)}%`);
  const alone = CROPS.map((c, i) => [c.n, worth(Array(BEDS).fill(i))]).sort((x, y) => y[1] - x[1]);
  console.log('  satu jenis saja:', alone.map(([n, v]) => `${n} ${v.toFixed(0)}`).join(', '));
  console.log(`  terbaik ${best.toFixed(0)} sehari: ${top.map(i => CROPS[i].n).join(' ')} | ${Math.round((best / alone[0][1] - 1) * 100)}% di atas satu jenis terbaik`);
  console.log(`  susunan yang mencapai 90%: ${near} dari ${total}, dengan ${kinds.size} campuran benih berbeda | muncul di antaranya: ${CROPS.map((c, i) => `${c.n} ${Math.round((star[i] / near) * 100)}%`).join(', ')}`);
}
run('Sekarang: tanpa bantuan tetangga', { speed: 0, star: 0, wet: 0, giant: 0.15 });
run('Usulan', { speed: 0.18, star: 0.15, wet: 3, giant: 0.15, ...(process.argv[2] ? JSON.parse(process.argv[2]) : {}) });

/* Tempat di rakit yang bersebelahan: berapa susunan enam tempat yang membuat semuanya saling membantu */
const KIND = ['Field', 'Orchard', 'Coop', 'Fish deck', 'Table', 'Mending', 'Cargo'],
  PAIR = ['Field Coop', 'Field Table', 'Field Cargo', 'Orchard Coop', 'Orchard Cargo', 'Coop Fish deck', 'Fish deck Table', 'Fish deck Mending', 'Table Mending', 'Mending Cargo'];
const pairs = KIND.map(a => KIND.map(b => PAIR.includes(a + ' ' + b) || PAIR.includes(b + ' ' + a)));
const SIX = 6,
  count = Array(SIX + 1).fill(0),
  full = {};
for (let k = 0; k < KIND.length ** SIX; k++) {
  const a = [];
  for (let i = 0, q = k; i < SIX; i++, q = (q / KIND.length) | 0) a.push(q % KIND.length);
  const h = a.filter((c, i) => (i && pairs[c][a[i - 1]]) || (i < SIX - 1 && pairs[c][a[i + 1]])).length;
  count[h]++;
  if (h === SIX) for (const c of new Set(a)) full[KIND[c]] = (full[KIND[c]] || 0) + 1;
}
const total = KIND.length ** SIX;
console.log('\nEnam tempat di rakit, sepuluh pasangan');
console.log('  tempat yang terbantu:', count.map((n, i) => `${i}: ${((n / total) * 100).toFixed(1)}%`).join(', '));
console.log(`  semuanya terbantu: ${count[SIX]} susunan | jenis yang muncul di dalamnya: ${KIND.map(k => `${k} ${Math.round((full[k] / count[SIX]) * 100)}%`).join(', ')}`);
