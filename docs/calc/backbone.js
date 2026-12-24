'use strict';
// Tiga putaran tulang punggung: hari berapa tiap tonggak tercapai, dan di mana pemain macet. Untuk docs/BACKBONE.md. Jalankan: node docs/calc/backbone.js
// Pendapatan kotor tiap hari, dari node tests/play.js 28, 24 Desember 2026. Setelah hari 28 nilainya dianggap tetap.
const EARN = {
  grower: [14, 24, 185, 0, 158, 202, 0, 270, 72, 761, 0, 281, 791, 178, 276, 1514, 497, 216, 1005, 346, 132, 1241, 370, 470, 935, 237, 369, 747],
  trader: [14, 136, 140, 0, 199, 310, 0, 320, 304, 629, 306, 116, 932, 259, 504, 1559, 427, 502, 1130, 455, 157, 1465, 454, 665, 987, 318, 597, 520],
  cook: [14, 246, 130, 0, 0, 102, 0, 250, 236, 569, 492, 7, 941, 654, 271, 572, 725, 448, 557, 469, 1246, 1115, 624, 1135, 616, 953, 998, 350],
  angler: [14, 202, 84, 0, 111, 190, 4, 324, 176, 670, 622, 485, 856, 270, 428, 1530, 917, 269, 1280, 385, 607, 1516, 323, 487, 1175, 424, 409, 472],
  easy: [20, 18, 72, 0, 171, 195, 0, 39, 0, 615, 13, 51, 778, 154, 288, 735, 197, 171, 963, 313, 0, 1331, 0, 370, 869, 57, 231, 415],
};
const mix = i => ['grower', 'cook', 'angler', 'trader'].reduce((a, k) => a + EARN[k][i], 0) / 4;
const smooth = (f, d) => {
  let sum = 0,
    n = 0;
  for (let i = Math.max(0, d - 3); i <= Math.min(27, d + 1); i++) ((sum += f(i)), n++);
  return sum / n;
};
/* go: peluang sehari ia berangkat mencari bahan; spare: bagian uang untuk benih, hadiah, perabot; hands: gumpalan sehari; f: seberapa ia memakai ladang dan kambing */
const WHO = {
  santai: { inc: d => smooth(i => EARN.easy[i], d), go: 0.35, spare: 0.2, hands: 4, f: 0.6 },
  biasa: { inc: d => 0.65 * smooth(mix, d), go: 0.6, spare: 0.2, hands: 6, f: 0.65 },
  rajin: { inc: d => smooth(mix, d), go: 0.9, spare: 0.1, hands: 9, f: 1 },
};
/* c: koin, cop: tembaga, scrap: besi tua, log: kayu bagus, clear: gumpalan, place: harus didatangi, side: pilihan di samping jalan utama */
const goals = (o = {}) => [
  { n: 'Dapur', c: 40, scrap: 2 },
  { n: 'Penyiram lebar', c: 150, from: 6, side: 1 },
  { n: 'Puffhen', c: o.hen ?? 350, from: 7, side: o.axeFirst },
  { n: 'Oven', c: 320, scrap: 6, from: 10, side: 1 },
  { n: 'Pancing Pell', c: 420, from: 11, side: 1 },
  { n: 'Kapak tembaga', c: 250, cop: 2, from: 7 },
  { n: 'Batang terbuka', place: 1, gives: 14, after: ['Kapak tembaga'] },
  { n: 'Kapal panjang', c: 500, log: 12, after: ['Batang terbuka'] },
  { n: 'Ruangan baru', c: 600, after: ['Kapal panjang'], side: 1 },
  { n: 'Kait tembaga', c: 350, cop: 3, after: ['Batang terbuka'] },
  { n: 'Rakit 2 ditarik', place: 1, after: ['Kait tembaga'] },
  { n: 'Rakit 2 bersih', clear: 24, after: ['Rakit 2 ditarik'] },
  { n: 'Rakit 2', c: 1200, cop: 2, log: 9, after: ['Rakit 2 bersih'] },
  { n: 'Ladang 2', c: 700, after: ['Rakit 2'], side: 1 },
  { n: 'Penyiram tembaga', c: 900, cop: 2, after: ['Ladang 2'], side: 1 },
  { n: 'Kambing', c: 1600, after: ['Rakit 2'], side: 1 },
  { n: 'Ruangan level 2', c: 1000, log: 6, after: ['Ruangan baru'], side: 1 },
  { n: 'Mesin baru', c: 1500, cop: 2, after: ['Kapal panjang', 'Rakit 2'] },
  { n: 'Ruangan kedua level 2', c: 900, log: 6, after: ['Rakit 2'], side: 1 },
  { n: 'Rombak kapal', c: 2400, cop: 2, log: 9, after: ['Mesin baru'] },
];
const RULE = { per: 4, wreck: 6, shop: 2, helpDays: 6, found: 2, rich: 1 }; // besi per tembaga, besi per kunjungan, jatah Tobi sehari, hari Tobi ikut membersihkan, tembaga di rakit 2
function play(who, P, seed) {
  const W = WHO[who],
    at = {},
    have = new Set();
  let q = seed * 7919 + 1,
    coin = 40,
    scrap = 2,
    cop = 0,
    log = 0,
    lump = 0,
    days = 0,
    bought = 0,
    last = 3,
    gap = 0,
    stuck = 0,
    worst = 0,
    idle = 0;
  const r = () => (q = (q * 16807) % 2147483647) / 2147483647;
  r();
  const L = P.goals || goals(P),
    END = L.at(-1).n;
  const got = (g, d) => {
    at[g.n] = d;
    have.add(g.n);
    gap = Math.max(gap, d - last);
    last = Math.max(last, d);
  };
  for (let d = 1; d <= 80 && !have.has(END); d++) {
    const inc = P.rich * (W.inc(Math.min(d - 1, 27)) + (have.has('Ladang 2') ? 90 * W.f : 0) + (have.has('Kambing') ? 110 * W.f : 0));
    coin += inc * (1 - W.spare);
    const open = L.filter(g => !have.has(g.n) && d >= (g.from || 0) && (g.after || []).every(a => have.has(a) && at[a] <= d)),
      main = open.find(g => !g.side),
      metal = g => Math.max(0, (g?.cop || 0) - cop) * P.per + (g?.scrap || 0),
      raft = open.find(g => g.clear);
    if (raft) {
      lump += W.hands;
      log++;
      scrap++;
      if (lump >= raft.clear || ++days >= P.helpDays) ((cop += P.found), got(raft, d + 1));
    }
    const want = open.find(g => !g.clear && !g.place && (metal(g) > scrap || (g.log || 0) > log));
    if (d >= 4 && r() < W.go) {
      const place = open.find(g => g.place);
      if (place) (got(place, d), (log += place.gives || 0), scrap++);
      else if (want && metal(want) > scrap) scrap += P.wreck * (have.has('Kait tembaga') ? 1.5 : 1) + (r() < 0.7) + (r() < 0.5);
      else if (want) ((log += 9), (scrap += 2));
    } else scrap += r() < 0.5;
    if (main?.cop && metal(main) > scrap) {
      const n = Math.max(0, Math.min(P.shop, Math.ceil(metal(main) - scrap), Math.floor(coin / 28)));
      coin -= 28 * n;
      scrap += n;
      bought += n;
    }
    while (open.some(g => g.cop > cop) && scrap >= P.per) ((scrap -= P.per), cop++);
    const can = g => !g.place && !g.clear && coin >= (g.c || 0) && cop >= (g.cop || 0) && log >= (g.log || 0) && scrap >= (g.scrap || 0);
    stuck = main && (main.cop || main.log) && !can(main) && coin >= main.c ? stuck + 1 : 0;
    worst = Math.max(worst, stuck);
    const g = main && can(main) ? main : open.find(g => g.side && can(g));
    if (g) {
      coin -= g.c || 0;
      cop -= g.cop || 0;
      log -= g.log || 0;
      scrap -= g.scrap || 0;
      got(g, d + 1); // semalam di Tobi
    }
    const cheap = Math.min(...open.filter(g => g.c && !have.has(g.n)).map(g => g.c));
    if (d > 6) idle = Math.max(idle, (cheap === Infinity ? coin : Math.max(0, coin - cheap)) / inc);
  }
  return { at, gap, worst, idle, bought };
}
function show(name, o = {}) {
  const P = { ...RULE, ...o },
    L = P.goals || goals(P);
  console.log('\n' + name);
  for (const who in WHO) {
    const R = Array.from({ length: 300 }, (_, s) => play(who, P, s + 1)),
      pick = (f, p = 0.5) => R.map(f).sort((a, b) => a - b)[Math.floor(300 * p)];
    console.log(
      '  ' + who.padEnd(7) + L.map(g => `${g.n} ${pick(x => x.at[g.n] ?? 99)}`).join(' · '),
      `\n          jeda terlama ${pick(x => x.gap)} hari, nasib buruk ${pick(x => x.gap, 0.9)} | macet bahan ${pick(x => x.worst)}, nasib buruk ${pick(x => x.worst, 0.9)} | uang tanpa tujuan ${pick(x => x.idle).toFixed(1)} hari kerja | besi dibeli ${pick(x => x.bought)}`,
    );
  }
}
show('Usulan: Puffhen 350, didahulukan sebelum kapak');
show('Harga Puffhen sekarang, 600', { hen: 600, axeFirst: 1 });
show('Puffhen 350, kapak didahulukan', { axeFirst: 1 });
show('Pendapatan 30% lebih kecil', { rich: 0.7 });
show('Pendapatan 30% lebih besar', { rich: 1.3 });
show('Besi hanya dari yang hanyut, seperti rencana sebelumnya', { wreck: 0, shop: 0, per: 5 });
show('Besi dibeli tanpa batas', { wreck: 0, shop: 99, per: 5 });
