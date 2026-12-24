'use strict';
// Kebun bebas: seberapa cepat orang yang serakah memenuhi rakit, dan apa jadinya uang dan paginya. Untuk docs/BUILD.md. Jalankan: node docs/calc/build.js
// Untung satu bak dan detiknya dari farm.js dan FARM.md; harga bak, talang, dan panggung usulan.
const NET = 17.6, // untung bersih satu bak sehari
  SEC = 2.75, // detik mengurus satu bak dengan tangan, sesudah corong lebar
  DAY = 720,
  AIM = { 7: 150, 14: 380, 21: 600, 28: 840, 42: 1400 }; // sasaran pendapatan sehari, FARM.md bagian 7
/* R: price dan more: harga bak pertama dan tambahannya tiap bak; wood: kayu tiap bak; sell: bak sejenis penuh harganya, sisanya separuh; auto: hari talang mulai dijual */
function grow(R) {
  let coin = 120,
    beds = 8,
    wood = 6,
    dry = 8, // bak yang masih disiram tangan
    spent = 0;
  const out = {};
  for (let d = 5; d <= 42; d++) {
    const room = d < 28 ? R.room : R.room * 2,
      hand = beds * (SEC - 1) + dry, // memanen dan menanam tetap, menyiram bisa hilang
      other = Math.max(0, 1 - hand / 240) * (120 + 6 * d); // sisa hari untuk ikan dan berlayar
    const full = Math.min(beds, R.sell),
      crop = NET * (full + 0.5 * (beds - full)),
      day = crop + other;
    coin += day * 0.8; // sisanya makan, hadiah, perabot
    wood += 5;
    for (;;) {
      const p = R.price + R.more * (beds - 8);
      if (d >= R.auto && dry >= 8 && coin >= 260) ((coin -= 260), (dry -= 4), (spent += 260));
      else if (beds < room && coin >= p && wood >= R.wood) ((coin -= p), (wood -= R.wood), beds++, dry++, (spent += p));
      else break;
    }
    if (AIM[d]) out[d] = { beds, day: Math.round(day), hand: Math.round((hand / DAY) * 100), coin: Math.round(coin), share: Math.round((crop / day) * 100) };
  }
  return { out, spent };
}
for (const [name, R] of [
  ['Usulan lama: bak 60 koin tetap, laku tanpa batas', { price: 60, more: 0, wood: 2, sell: 99, room: 28, auto: 19 }],
  ['Dengan panggung (dua lantai), harga tetap', { price: 60, more: 0, wood: 2, sell: 99, room: 50, auto: 19 }],
  ['Pembanding: tetap delapan bak', { price: 1e9, more: 0, wood: 2, sell: 99, room: 28, auto: 99 }],
  ['Usulan baru: bak 80 koin, makin mahal, empat kayu, pasar kenyang', { price: 80, more: 10, wood: 4, sell: 16, room: 50, auto: 12 }],
]) {
  const { out, spent } = grow(R);
  console.log(`\n${name} | dibelanjakan ${spent}`);
  for (const d in out) console.log(`  hari ${d.padStart(2)}: ${String(out[d].beds).padStart(3)} bak | ${String(out[d].day).padStart(4)} koin sehari (sasaran ${AIM[d]}), ${out[d].share}% dari kebun | mengurus kebun ${out[d].hand}% hari | sisa uang ${out[d].coin}`);
}
