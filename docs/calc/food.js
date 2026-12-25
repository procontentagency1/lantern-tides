'use strict';
// Bahan liar dan masakan: apakah tiap bahan liar punya guna, tiap musim punya masakannya, dan memungut tidak mengalahkan kegiatan lain? Untuk docs/FOOD.md. Jalankan: node docs/calc/food.js
// Yang bertanda 1 di kolom terakhir sudah ada di game (js/items.js). Harga yang lain usulan.
const SEASONS = ['semi', 'panas', 'gugur', 'dingin'];
/* nama: [musim, harga, guna selain masakan, sudah ada] */
const WILD = {
  'Wild leek': ['semi', 14, 'hadiah Salma'],
  'Wild mint': ['semi', 10, 'teh, sabun, hadiah Ivy'],
  Dandelion: ['semi', 8, 'warna kuning, pakan kelinci'],
  'Fern tip': ['semi', 16, 'pakan kambing'],
  Samphire: ['panas', 14, 'pakan kambing'],
  Elderflower: ['panas', 16, 'teh, sabun'],
  Raspberry: ['panas', 14, 'selai, warna merah'],
  'Sea grape': ['panas', 18, 'pakan penyu'],
  Blackberry: ['gugur', 14, 'selai, warna ungu'],
  'Beech nut': ['gugur', 8, 'menanam pohon', 1],
  Chanterelle: ['gugur', 24, 'hadiah Marisol'],
  Rosehip: ['gugur', 14, 'teh, selai'],
  Sunchoke: ['dingin', 20, 'pakan Puffhen'],
  Crowberry: ['dingin', 18, 'selai, warna biru'],
  'Pine tip': ['dingin', 10, 'teh, sabun'],
  'Frost kelp': ['dingin', 16, 'kompos, pakan'],
  Mushroom: ['semua', 18, 'bibit di sudut gelap', 1],
  Clam: ['semua', 20, 'hadiah Mira', 1],
  Kelp: ['semua', 5, 'pakan, kompos, tali', 1],
  Mussel: ['semua', 16, 'umpan'],
  Moondew: ['kabut', 45, 'barter, hadiah', 1],
  'Glow cap': ['gua', 30, 'bibit di sudut gelap'],
};
/* nama: [keluarga, musim, bahan, sudah ada]. Bahan huruf kecil datang dari kebun, laut, hewan, atau toko */
const FOOD = {
  'Kelp broth': ['hangat', 'semi', 'Kelp', 1],
  'Radish soup': ['hangat', 'semi', 'radish Kelp', 1],
  'Sea pea soup': ['hangat', 'semi', 'pea Kelp', 1],
  'Mushroom stew': ['hangat', 'semi', 'Mushroom radish', 1],
  'Clam chowder': ['hangat', 'semi', 'Clam potato', 1],
  'Harbor salad': ['segar', 'semi', 'lettuce radish', 1],
  'Grilled glassfin': ['ikan', 'semi', 'glassfin Kelp', 1],
  'Harbor fish pie': ['ikan', 'semi', 'puffcod lettuce', 1],
  'Fisher’s gratin': ['ikan', 'semi', 'fish potato', 1],
  'Forest omelette': ['bekal', 'semi', 'egg Mushroom', 1],
  'Cauliflower bake': ['bekal', 'semi', 'cauliflower egg', 1],
  'Harbor bread': ['bekal', 'semi', 'flour', 1],
  'Nut buns': ['manis', 'gugur', 'flour Beech_nut', 1],
  'Pearlberry tart': ['manis', 'semi', 'flour berry', 1],
  'Leek and potato soup': ['hangat', 'semi', 'Wild_leek potato'],
  'Leek omelette': ['bekal', 'semi', 'Wild_leek egg'],
  'Meadow salad': ['segar', 'semi', 'Dandelion Fern_tip'],
  'Fern tips on toast': ['bekal', 'semi', 'Fern_tip loaf'],
  'Minted peas': ['segar', 'semi', 'Wild_mint pea'],
  'Mint tea': ['teh', 'semi', 'Wild_mint'],
  'Dandelion tea': ['teh', 'semi', 'Dandelion'],
  'Samphire and snapper': ['ikan', 'panas', 'Samphire sunsnapper'],
  'Tomato and samphire salad': ['segar', 'panas', 'Samphire tomato'],
  'Elderflower cooler': ['teh', 'panas', 'Elderflower melon'],
  'Elderflower fritters': ['manis', 'panas', 'Elderflower egg flour'],
  'Raspberry fool': ['manis', 'panas', 'Raspberry milk'],
  'Raspberry tea': ['teh', 'panas', 'Raspberry'],
  'Sea grape bowl': ['segar', 'panas', 'Sea_grape corn'],
  'Sea grape wrap': ['bekal', 'panas', 'Sea_grape lettuce flour'],
  'Corn chowder': ['hangat', 'panas', 'corn Mussel'],
  'Pepper mussels': ['ikan', 'panas', 'Mussel pepper'],
  'Blackberry crumble': ['manis', 'gugur', 'Blackberry flour'],
  'Blackberry and beet salad': ['segar', 'gugur', 'Blackberry beet'],
  'Chanterelle toast': ['bekal', 'gugur', 'Chanterelle loaf'],
  'Chanterelle and pumpkin soup': ['hangat', 'gugur', 'Chanterelle pumpkin'],
  'Nut-crusted wrasse': ['ikan', 'gugur', 'Beech_nut wrasse'],
  'Clam and shallot pan': ['ikan', 'gugur', 'Clam shallot'],
  'Rosehip tea': ['teh', 'gugur', 'Rosehip'],
  'Rosehip rolls': ['manis', 'gugur', 'Rosehip flour'],
  'Baked sweet potato': ['bekal', 'gugur', 'sweet_potato'],
  'Sunchoke soup': ['hangat', 'dingin', 'Sunchoke milk'],
  'Sunchoke hash': ['bekal', 'dingin', 'Sunchoke egg'],
  'Crowberry pancakes': ['manis', 'dingin', 'Crowberry egg flour'],
  'Crowberry eel': ['ikan', 'dingin', 'Crowberry eel'],
  'Pine tea': ['teh', 'dingin', 'Pine_tip'],
  'Pine-smoked fish': ['ikan', 'dingin', 'Pine_tip fish'],
  'Frost kelp noodles': ['hangat', 'dingin', 'Frost_kelp flour'],
  'Winter garden salad': ['segar', 'dingin', 'Frost_kelp beet'],
  'Glow cap risotto': ['hangat', 'kapan saja', 'Glow_cap wheat'],
  'Glow cap skewers': ['bekal', 'kapan saja', 'Glow_cap pepper'],
  'Moondew cakes': ['manis', 'kapan saja', 'Moondew flour'],
  'Moondew tea': ['teh', 'kapan saja', 'Moondew'],
};
const wild = Object.entries(WILD),
  food = Object.entries(FOOD),
  parts = f => f[2].split(' ').map(x => x.replace(/_/g, ' '));
let bad = 0;
const fault = s => (bad++, console.log('  SALAH: ' + s));
console.log(`Bahan liar ${wild.length} (${wild.filter(([, w]) => w[3]).length} sudah ada), masakan ${food.length} (${food.filter(([, f]) => f[3]).length} sudah ada)`);
for (const s of [...SEASONS, 'kapan saja'])
  console.log(`  ${s.padEnd(11)} bahan liar musim itu ${wild.filter(([, w]) => w[0] === s).length} | masakan ${food.filter(([, f]) => f[1] === s).length}, baru ${food.filter(([, f]) => f[1] === s && !f[3]).length}`);
const kin = {};
for (const [, f] of food) kin[f[0]] = (kin[f[0]] || 0) + 1;
console.log('  keluarga: ' + Object.entries(kin).map(([k, n]) => `${k} ${n}`).join(', '));
/* tiap bahan liar: dua masakan atau lebih, dan satu guna lain */
for (const [n, w] of wild) {
  const uses = food.filter(([, f]) => parts(f).includes(n)).length;
  if (uses < 2) fault(`${n} hanya dipakai ${uses} masakan`);
  if (!w[2]) fault(`${n} tidak punya guna lain`);
}
/* tiap musim punya tiap keluarga; bahannya ada di musim itu */
for (const s of SEASONS) for (const k of Object.keys(kin)) if (!food.some(([, f]) => f[0] === k && f[1] === s)) fault(`tidak ada masakan ${k} di musim ${s}`);
for (const [n, f] of food)
  for (const p of parts(f)) {
    const w = WILD[p];
    if (/^[A-Z]/.test(p) && !w) fault(`${n}: ${p} tidak dikenal`);
    if (w && SEASONS.includes(w[0]) && w[0] !== f[1]) fault(`${n}: ${p} tidak tumbuh di musim ${f[1]}`);
  }
/* memungut dibanding memancing: 10 detik dan 3 tenaga sebuah. Lima sejenis sehari harga penuh, sisanya separuh */
console.log('\nMemungut: paling banyak dua belas sehari di dua tempat');
for (const s of SEASONS) {
  const kinds = wild.filter(([, w]) => w[0] === s || ['Mushroom', 'Clam', 'Mussel'].some(k => WILD[k] === w)).map(([, w]) => w[1]),
    day = (12 * kinds.reduce((a, b) => a + b, 0)) / kinds.length;
  console.log(`  ${s.padEnd(7)} ${day.toFixed(0)} koin, ${(day / 36).toFixed(1)} koin per tenaga (memancing 3,8 sampai 12)`);
}
console.log(bad ? `\n${bad} yang salah` : '\nSemua syarat lolos');
