'use strict';
// Rumah yang saling menyukai: tiap ruangan memberi satu hal dan menyukai dua. Untuk docs/HOUSE.md. Jalankan: node docs/calc/house.js
// Papan akhir musim semi: tiga lantai kali dua ruangan, satu potongan kecil di tiap lantai, enam tempat di rakit. Undian berbenih tetap, jadi hasilnya selalu sama.
const ROOMS = {
  Kitchen: ['warmth', 'green', 'goods'],
  Bedroom: ['company', 'warmth', 'water'],
  Greenhouse: ['green', 'warmth', 'water'],
  Library: ['company', 'warmth', 'goods'],
  Workshop: ['hands', 'goods', 'company'],
  Storeroom: ['goods', 'hands', 'water'],
};
const RAFT = {
  Field: ['green', 'water', 'company'],
  Orchard: ['green', 'water', 'company'],
  Coop: ['company', 'green', 'warmth'],
  'Fish deck': ['water', 'hands', 'goods'],
  Table: ['warmth', 'green', 'company'],
  Mending: ['hands', 'goods', 'water'],
  Cargo: ['goods', 'hands', 'green'],
};
const GIFTS = ['warmth', 'water', 'green', 'hands', 'goods', 'company'],
  ALL = { ...ROOMS, ...RAFT },
  KINDS = Object.keys(RAFT),
  SAME = 5; // sebanyak ini pemberi yang sama membuat watak rumah
let seed = 7;
const rnd = n => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return Math.floor((((t ^ (t >>> 14)) >>> 0) / 4294967296) * n);
};
const pick = a => a[rnd(a.length)];
/* b: { house: enam ruangan, bawah ke atas, kiri lalu kanan; small: satu hadiah tiap lantai; raft: enam jenis, dari kapal ke belakang } */
const legal = b => b.house.indexOf('Greenhouse') > 3; // atap kaca tidak menahan apa pun, jadi selalu di lantai atas
const fresh = () => {
  const b = { house: [], small: [0, 1, 2].map(() => pick(GIFTS)), raft: KINDS.slice(0, 6).map(() => pick(KINDS)) };
  do {
    const left = Object.keys(ROOMS);
    b.house = [];
    while (left.length) b.house.push(left.splice(rnd(left.length), 1)[0]);
  } while (!legal(b));
  return b;
};
function hearts(b) {
  const out = [];
  b.house.forEach((r, i) => {
    const floor = i >> 1,
      near = [b.house[i ^ 1], b.house[i - 2], b.house[i + 2], i === 0 ? b.raft[0] : null].filter(Boolean).map(k => ALL[k][0]);
    near.push(b.small[floor]);
    out.push(ALL[r].slice(1).filter(g => near.includes(g)).length);
  });
  b.raft.forEach((r, i) => {
    const near = [i ? b.raft[i - 1] : b.house[0], b.raft[i + 1]].filter(Boolean).map(k => ALL[k][0]);
    out.push(ALL[r].slice(1).filter(g => near.includes(g)).length);
  });
  return out;
}
const sum = a => a.reduce((x, y) => x + y, 0);
const character = b => {
  const n = {};
  for (const g of [...b.house, ...b.raft].map(k => ALL[k][0]).concat(b.small)) n[g] = (n[g] || 0) + 1;
  return GIFTS.filter(g => (n[g] || 0) >= SAME);
};
const change = (b, want) => {
  const c = { house: [...b.house], small: [...b.small], raft: [...b.raft] },
    k = rnd(3);
  if (k === 0) {
    const i = rnd(6),
      j = rnd(6);
    [c.house[i], c.house[j]] = [c.house[j], c.house[i]];
  } else if (k === 1) c.small[rnd(3)] = pick(GIFTS);
  else c.raft[rnd(6)] = pick(KINDS);
  return legal(c) && (!want || character(c).includes(want)) ? c : null;
};
const MOST = 24, // dua belas tempat, dua hati
  N = 60000;
const spread = Array(MOST + 1).fill(0);
let mean = 0,
  none = 0;
for (let i = 0; i < N; i++) {
  const h = hearts(fresh()),
    s = sum(h);
  spread[s]++;
  mean += s / N;
  none += h.filter(x => !x).length / N;
}
const above = p => Math.round((spread.reduce((s, n, i) => s + (i >= p ? n : 0), 0) / N) * 1000) / 10;
console.log(`Ditaruh sembarangan: rata-rata ${mean.toFixed(1)} dari ${MOST} hati, ${none.toFixed(1)} dari 12 tempat belum terbantu`);
console.log(`  mencapai setengahnya: ${above(12)}% | tiga perempatnya: ${above(18)}%`);
/* pemain yang mencoba: satu perubahan, disimpan kalau tidak lebih buruk */
function play(steps, want) {
  let b = fresh();
  if (want) {
    const giver = KINDS.filter(k => RAFT[k][0] === want);
    b.small = [want, want, want];
    if (giver.length) b.raft = b.raft.map((k, i) => (i < 3 ? pick(giver) : k));
  }
  let s = sum(hearts(b));
  const at = [];
  for (let i = 0; i < steps; i++) {
    const c = change(b, want);
    if (c && sum(hearts(c)) >= s) ((b = c), (s = sum(hearts(c))));
    at.push(s);
  }
  return { b, s, at };
}
const runs = Array.from({ length: 400 }, () => play(3000));
const avg = i => (sum(runs.map(r => r.at[i])) / runs.length).toFixed(1);
console.log(`Orang yang mencoba-coba, rata-rata hatinya setelah 5 percobaan ${avg(4)}, 20 percobaan ${avg(19)}, 60 percobaan ${avg(59)}`);
const best = Math.max(...runs.map(r => r.s)),
  great = runs.filter(r => r.s >= best - 2),
  key = b => [...b.raft].sort().join();
console.log(`Terbaik yang ditemukan: ${best} | rumah hampir sebaik itu (selisih dua hati): ${great.length} dari 400 orang, ${new Set(great.map(r => JSON.stringify(r.b))).size} rumah berbeda, ${new Set(great.map(r => key(r.b))).size} campuran rakit berbeda`);
console.log('  isi rakitnya: ' + KINDS.map(k => `${k} ${Math.round((great.filter(r => r.b.raft.includes(k)).length / great.length) * 100)}%`).join(', '));
/* tiap cara hidup: tiga tempat sejenis dipertahankan, sisanya bebas */
for (const k of KINDS) {
  const keep = b => b.raft.filter(x => x === k).length >= 3;
  let top = 0;
  for (let i = 0; i < 60; i++) {
    let b = fresh();
    b.raft = b.raft.map((x, j) => (j % 2 ? x : k));
    let s = sum(hearts(b));
    for (let n = 0; n < 3000; n++) {
      const c = change(b);
      if (c && keep(c) && sum(hearts(c)) >= s) ((b = c), (s = sum(hearts(c))));
    }
    if (s > top) top = s;
  }
  console.log(`  tiga ${k.padEnd(9)} terbaik ${top}`);
}
for (const g of GIFTS) {
  const r = Array.from({ length: 60 }, () => play(3000, g)).sort((x, y) => y.s - x.s)[0];
  console.log(`  watak ${g.padEnd(8)} terbaik ${r.s} | lantai ${[0, 2, 4].map(i => `${r.b.house[i]}-(${r.b.small[i / 2]})-${r.b.house[i + 1]}`).join(' / ')} | rakit ${r.b.raft.join(', ')}`);
}
