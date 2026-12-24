'use strict';
// Tenaga: apakah hari yang penuh tetap muat dalam 100 tenaga dan 12 menit, dan apa yang menghabiskannya dulu? Untuk docs/ECONOMY.md 3.5. Jalankan: node docs/calc/energy.js
// Tenaga dari dokumen: ikan 5 (FARM.md 3), kait dan memetik 3 dan siram 1 (js/items.js), ambilan selam 3 (dive.js), lantai gua (cave.js). Detik adalah perkiraan, belum diukur dari pemain.
const DAY = 720, // 12 menit, jam 6 sampai 2 malam
  FULL = 100,
  WALK = 230; // berjalan, mengobrol, menu, dan memandang laut
const DO = {
  siram: { e: 1, t: 2.5 }, // satu bak dengan corong lama; corong lebar tiga bak sekaligus
  corong: { e: 1 / 3, t: 0.9 },
  tanam: { e: 1, t: 2.5 },
  telur: { e: 1, t: 14 },
  ikan: { e: 5, t: 24 },
  kait: { e: 3, t: 18 },
  petik: { e: 3, t: 10 },
  selam: { e: 3, t: 12 },
  lantai: { e: 57 / 5, t: (0.23 * DAY) / 5 }, // membaca tandanya, mengambil bijih: CAVE.md 3
  masak: { e: 3, t: 30 },
  layar: { e: 0, t: 60 },
};
const FOOD = 38; // sepiring masakan rumah, rata-rata dari DISHES di js/items.js
/* [nama hari, apa yang dikerjakan, piring yang dimakan] */
const DAYS = [
  ['hari 5, sebelum Kincir', { siram: 14, tanam: 4, kait: 4, petik: 4, ikan: 5, layar: 2, masak: 1 }, 1],
  ['hari 10, Kincir 1 mengurus 3 bak', { corong: 11, telur: 1, kait: 3, ikan: 8, layar: 2, masak: 1 }, 1],
  ['hari 18, gua', { corong: 13, telur: 1, lantai: 5, ikan: 3, layar: 2, masak: 1 }, 1],
  ['hari 18, gua dan mancing penuh', { corong: 13, telur: 1, lantai: 5, ikan: 9, layar: 2, masak: 1 }, 1],
  ['musim panas, menyelam', { corong: 8, telur: 2, selam: 10, ikan: 6, layar: 2, masak: 2 }, 1],
  ['musim panas, gua dan menyelam', { corong: 8, telur: 2, selam: 10, lantai: 5, layar: 3, masak: 1 }, 1],
];
console.log('Satu hari: tenaga ' + FULL + ' dan ' + DAY + ' detik, ' + WALK + ' detik di antaranya untuk berjalan dan mengobrol');
for (const [name, plan, plates] of DAYS) {
  let e = 0,
    t = WALK;
  for (const k in plan) ((e += DO[k].e * plan[k]), (t += DO[k].t * plan[k]));
  const has = FULL + plates * FOOD,
    first = e / has > t / DAY ? 'tenaga' : 'waktu';
  console.log(`  ${name.padEnd(33)} tenaga ${e.toFixed(0).padStart(3)} dari ${has} | waktu ${((t / DAY) * 100).toFixed(0).padStart(3)}% | ${e <= has && t <= DAY ? 'muat' : 'tidak muat'}, yang lebih dulu habis: ${first}`);
}
console.log('\nKoin per tenaga (dive.js, FARM.md 3)');
const RATE = { 'joran lama': [3.8, 6.3], 'titik dangkal': [7.1, 7.1], 'joran Pell': [6.3, 12], 'titik dalam': [12.1, 12.1] };
for (const k in RATE) console.log(`  ${k.padEnd(14)} ${RATE[k][0]} sampai ${RATE[k][1]}`);
console.log(`  dangkal dibanding joran lama terbaik: ${(7.1 / 6.3).toFixed(2)} kali | dalam dibanding joran Pell terbaik: ${(12.1 / 12).toFixed(2)} kali`);
