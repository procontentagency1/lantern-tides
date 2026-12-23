'use strict';
// Keseimbangan kebun, ternak, rakit, dan ikan untuk docs/FARM.md. Jalankan: node docs/calc/farm.js
// Harga ikan dan sayur ✅ dari game. Sisanya usulan. Detik dan porsi waktu adalah perkiraan, belum diukur dari pemain.
const pad = (s, n) => String(s).padEnd(n),
  R = Math.round;

/* 1. Tanaman: [nama, benih, hari, panen lagi tiap, harga satu, isi satu bak] */
const CROPS = {
  semi: [['Bubble radish ✅', 15, 4, 0, 32, 2], ['Kelp lettuce ✅', 30, 5, 0, 55, 2], ['Tide potato ✅', 40, 6, 0, 68, 2], ['Mist tulip', 24, 5, 0, 48, 2], ['Sea pea', 36, 6, 3, 22, 3], ['Moonbean', 50, 9, 3, 24, 3], ['Coral cauliflower', 70, 11, 0, 260, 1], ['Pearlberry *', 90, 7, 4, 55, 3]],
  panas: [['Sea wheat', 20, 4, 0, 39, 2], ['Starflower', 30, 6, 0, 60, 2], ['Glass tomato', 42, 6, 3, 25, 3], ['Bramble berry', 48, 7, 3, 28, 3], ['Ember pepper', 46, 7, 3, 29, 3], ['Sea corn', 55, 8, 3, 30, 3], ['Lantern gourd', 58, 8, 0, 210, 1], ['Sunmelon', 65, 9, 0, 230, 1]],
  gugur: [['Autumn shallot', 25, 4, 0, 44, 2], ['Red beet', 28, 5, 0, 55, 2], ['Sweet potato', 39, 6, 0, 75, 2], ['Kelp berry', 50, 7, 3, 28, 3], ['Ink eggplant', 48, 7, 4, 36, 3], ['Dusk grape', 55, 8, 3, 31, 3], ['Moon pumpkin', 75, 10, 0, 300, 1], ['Pearl artichoke *', 90, 10, 0, 390, 1]],
};
const net = ([, seed, d, re, sell, y], one) => {
  const v = sell * (one ? 1 : y);
  return re ? ((1 + Math.floor((21 - d) / re)) * v - seed) / 21 : (v - seed) / d;
};
console.log('1. Untung bersih satu bak sehari (* langka, sengaja di atas)');
const rate = {};
for (const s in CROPS) {
  const L = CROPS[s].filter(c => !c[0].includes('*')).map(c => net(c));
  rate[s] = L.reduce((a, b) => a + b) / L.length;
  console.log(' ', pad(s, 6), CROPS[s].map(c => c[0] + ' ' + net(c).toFixed(0)).join(', '), '| rentang', Math.min(...L).toFixed(0) + '-' + Math.max(...L).toFixed(0));
}
rate.dingin = 14;
const now = CROPS.semi.slice(0, 3).map(c => net(c, true));
console.log('  sekarang, 6 bak:', R(6 * Math.min(...now)) + '-' + R(6 * Math.max(...now)), 'koin sehari | usulan, 6 bak:', R(6 * net(CROPS.semi[0])) + '-' + R(6 * net(CROPS.semi[2])));

/* 2. Ikan: bobot dan harga dari js/fish.js dan js/items.js */
const F = { glassfin: [10, 14], puffcod: [8, 28], ribbon: [9, 24], eel: [6, 62], sunsnapper: [4, 88, 1], ray: [3, 125, 1], bream: [4, 140, 1] };
const WATER = { 'pelabuhan siang': 'glassfin puffcod', 'pelabuhan malam': 'glassfin eel', 'laut lepas siang': 'glassfin ray', 'laut lepas sore': 'glassfin ray sunsnapper', 'laut lepas malam': 'glassfin ray bream' };
const fish = (where, n, { old, fresh }) => {
  const L = WATER[where].split(' ').map(k => [F[k][0] * (old && F[k][2] ? 0.3 : 1), F[k][1]]),
    all = L.reduce((a, [w]) => a + w, 0);
  return L.reduce((s, [w, p]) => {
    const m = (n * w) / all;
    return s + p * (fresh ? Math.min(m, 5) + 0.5 * Math.max(0, m - 5) : m);
  }, 0);
};
console.log('\n2. Sehari penuh memancing, 60 tenaga, tanpa makan');
for (const w in WATER) console.log(' ', pad(w, 18), 'sekarang (30 ikan):', pad(R(fish(w, 30, {})), 5), '| usulan (12 ikan), joran lama:', pad(R(fish(w, 12, { old: 1, fresh: 1 })), 4), 'joran Pell:', R(fish(w, 12, { fresh: 1 })));

/* 3. Satu tempat di geladak rakit: hasil bersih sehari, detik sehari, modal */
const PLACE = [
  // nama, koin sehari, detik sehari, modal, catatan
  ['Ladang 8 bak', 8 * rate.panas, 22, 900, 'corong lebar'],
  ['Puffhen, 2 ekor, custard', 2 * 28 * 3 - 12, 28, 500 + 100 + 250 + 500, ''],
  ['Siput, 2 ekor, sabun', 2 * 55 - 8, 18, 800 + 500, 'datang sendiri'],
  ['Kambing, 2 ekor, keju', 2 * 70 * 1.9 * 0.75 - 20, 30, 1500 + 2 * 600 + 500, 'susu tiga dari empat hari'],
  ['Kelinci, 2 ekor, kain', 2 * 105 - 16, 26, 1600 + 2 * 600 + 500, ''],
  ['Pohon buah', 60, 5, 900, 'tanpa disiram'],
];
console.log('\n3. Satu tempat di rakit');
for (const [n, v, t, c, x] of PLACE) console.log(' ', pad(n, 26), pad(R(v) + ' koin/hari', 15), pad(t + ' dtk', 8), pad((v / t).toFixed(1) + ' koin/dtk', 14), 'modal', pad(c, 5), 'kembali', Math.ceil(c / v), 'hari', x);

/* 4. Setahun, empat cara main. b: bak, w: harga, a: hewan (koin, detik) */
const BUY = [
  ['Corong lebar', 6, 150, { can: 3 }], ['Rakit dan ladang 1', 5, 0, { beds: 8, deck: 1 }], 
  ['Puffhen', 9, 600, { v: 78, t: 14, deck: 1 }], ['Joran Pell', 10, 400, { rod: 1 }], ['Ladang 2', 16, 900, { beds: 8, deck: 1 }, 'f'], ['Rumah siput', 18, 800, { v: 51, t: 9, deck: 1 }, 'r'],
  ['Pohon buah', 26, 900, { v: 60, t: 5, deck: 1 }], ['Rakit 2', 24, 2800, { room: 3 }], ['Kambing', 28, 2100, { v: 90, t: 15, deck: 1 }, 'r'], ['Puffhen kedua', 21, 750, { v: 78, t: 14 }, 'r'],
  ['Penyiram ladang', 34, 1200, { auto: 8 }, 'f'], ['Kolam berang-berang', 38, 1800, { v: 85, t: 12 }], ['Ladang 3', 42, 1400, { beds: 8, deck: 1 }, 'f'], ['Kelinci', 48, 2200, { v: 97, t: 13, deck: 1 }, 'r'],
  ['Kambing kedua', 46, 1100, { v: 90, t: 15 }, 'r'], ['Rakit 3', 55, 6500, { room: 3 }], ['Penyiram ladang 2', 52, 1500, { auto: 8 }, 'f'], ['Padang lamun, manatee', 62, 2400, { v: 90, t: 10 }], ['Ladang 4', 58, 1800, { beds: 8, deck: 1 }, 'f'],
];
const STYLE = { 'petani': [0.25, 'f'], 'peternak': [0.25, 'r'], 'nelayan': [0.6, '-'], 'campuran': [0.45, 'fr'] };
const S = d => ['semi', 'panas', 'gugur', 'dingin'][Math.min(3, Math.floor((d - 1) / 21))];
console.log('\n4. Setahun. Separuh koin untuk kebun dan ternak, separuh untuk kapal, alat, dan rumah');
for (const who in STYLE) {
  const [sea, like] = STYLE[who];
  let purse = 30, beds = 6, can = 1, auto = 0, room = 3, deck = 0, animals = 0, care = 0, rod = 0;
  const grown = []; // ladang baru baru menghasilkan lima hari kemudian
  const have = new Set(), log = [], inc = [], farm = [], busy = [];
  for (let d = 1; d <= 84; d++) {
    const order = BUY.filter(b => !have.has(b[0]) && d >= b[1] && purse >= b[2] && (!b[3].deck || deck < room) && (!b[4] || !like || like.includes(b[4]) || (like !== '-' && d > b[1] + 14))); // yang bukan kesukaannya menyusul dua minggu kemudian; nelayan tidak membelinya
    if (order.length) {
      const [n, , c, g] = order[0];
      have.add(n); purse -= c; log.push([d, n]);
      beds += g.beds || 0; can = Math.max(can, g.can || 0); auto += g.auto || 0; room += g.room || 0; deck += g.deck || 0;
      animals += g.v || 0; care += g.t || 0; rod ||= g.rod || 0;
    }
    grown.push(beds);
    const s = S(d), open = s === 'dingin' ? 6 : beds, bears = Math.min(open, d > 5 ? grown[d - 6] : 0), wet = Math.max(0, open - auto),
      time = wet * (can > 1 ? 1 : 2) + open * 1.1 + care + 40,
      energy = 60 + (d > 5 ? 30 : 0) - wet / can - open / 5,
      n = Math.max(0, Math.min(energy * sea / 5, ((720 - time) * sea) / 20)),
      better = { semi: 1, panas: 1.4, gugur: 1.8, dingin: 2 }[s], // ikan musim berikutnya lebih mahal: perkiraan
      f = better * (d < 7 ? fish('pelabuhan siang', n, { old: 1, fresh: 1 }) : (fish('laut lepas sore', n / 2, { old: !rod, fresh: 1 }) + fish('pelabuhan malam', n / 2, { old: !rod, fresh: 1 }))),
      star = 1 + Math.min(0.35, d * 0.005), // bintang naik bersama keahlian dan hati
      jam = d < 25 ? 0 : { petani: 0.4, campuran: 0.2 }[who] || 0, // selai dan jalan Tiller +10%
      g = bears * rate[s] * star * (1 + jam) + animals * star * (who === 'peternak' && d > 27 ? 1.2 : 1), rest = 20 + d * 2.2; // memungut, papan permintaan, masakan
    inc.push(g + f + rest); farm.push(g); busy.push(time / 720);
    purse += (g + f + rest) * 0.5;
  }
  const at = (L, a, b) => L.slice(a - 1, b).reduce((x, y) => x + y) / (b - a + 1),
    days = log.map(l => l[0]).sort((a, b) => a - b), gap = Math.max(...days.slice(1).map((x, i) => x - days[i]));
  console.log(' ', pad(who, 9), [[6, 7], [12, 14], [19, 21], [38, 42], [58, 63], [78, 84]].map(([a, b]) => 'h' + b + ' ' + R(at(inc, a, b)) + ' (kebun+ternak ' + R((at(farm, a, b) / at(inc, a, b)) * 100) + '%)').join(' | '), '| setahun', R(inc.reduce((a, b) => a + b)), '| rutinitas paling lama', R(Math.max(...busy) * 100) + '%', '| jeda', gap, 'hari');
  console.log('            ', log.map(l => l[0] + ' ' + l[1]).join(', '));
}

/* 5. Berapa pagi ada yang matang, 21 hari musim semi, ditanam lagi begitu dipanen */
const ripe = L => {
  const D = new Set();
  for (const i of L) { const [, , d, re] = CROPS.semi[i]; for (let t = d; t <= 21; t += re || d) D.add(t); }
  return D.size;
};
console.log('\n5. Pagi yang ada panennya dari 21: hanya potato', ripe([2]), '| tiga tanaman sekarang', ripe([0, 1, 2]), '| ditambah sea pea dan tulip', ripe([0, 1, 2, 3, 4]), '| delapan tanaman', ripe([0, 1, 2, 3, 4, 5, 6, 7]));
