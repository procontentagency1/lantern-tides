'use strict';
// Enam cara hidup di akhir musim semi: semua kombinasi tempat, mesin, dan cabang keahlian dicoba. Untuk docs/VARIETY.md. Jalankan: node docs/calc/styles.js
// Harga panen dan ikan dari game dan farm.js; mesin, cabang, bengkel barang lama, dan dagang usulan. Detik perkiraan, belum diukur dari pemain.
const DAY = 400, // detik sehari yang dipakai bekerja; sisanya berjalan, mengobrol, dan memandang laut
  ENERGY = 75, // 60 dan bekal
  PLOTS = 5, // tempat di dua rakit yang terisi di akhir musim
  SLOTS = 3; // mesin yang muat
/* satu ladang delapan bak: koin mentah sehari, panen sehari, harga satu */
const FIELDS = { cepat: { raw: 125, n: 3.2, p: 55 }, sabar: { raw: 138, n: 0.73, p: 260 } };
const FIELD = { t: 20, e: 4 },
  HOUSE = { raw: 95, custard: 61, t: 28, e: 2 }; // dua Puffhen: telur mentah, tambahan kalau diolah
/* yang laku penuh, lalu separuh: supaya mengulang satu hal tidak pernah jadi jawaban */
const fresh = (n, full) => Math.min(n, full) + 0.5 * Math.max(0, n - full);
function value(b, R) {
  let t = 0,
    e = 0,
    coin = 0,
    greens = 0,
    big = 0,
    jar = b.jar,
    press = b.press;
  const raw = b.quick * FIELDS.cepat.raw + b.slow * FIELDS.sabar.raw;
  t += (b.quick + b.slow) * FIELD.t + b.hens * HOUSE.t + (jar + press + b.smoke) * 6;
  e += (b.quick + b.slow) * FIELD.e + b.hens * HOUSE.e;
  greens = b.quick * FIELDS.cepat.n;
  big = b.slow * FIELDS.sabar.n;
  coin += raw * (b.farm === 'tiller' ? 1.1 : 1);
  coin += b.hens * (HOUSE.raw + HOUSE.custard) * (b.farm === 'rancher' ? 1.2 : 1);
  const inJar = Math.min(greens, jar * 5);
  coin += inJar * R.jar;
  const room = (press * 5) / 3,
    bigIn = Math.min(big, room);
  coin += bigIn * Math.min(R.cap, 260 * R.press) + Math.min(greens - inJar, room - bigIn) * Math.min(R.cap, 55 * R.press);
  /* tetangga yang berbeda saling membantu: tiap jenis kedua dan seterusnya menaikkan hasil rumah */
  const kinds = [b.quick, b.slow, b.hens, b.deck].filter(Boolean).length;
  coin *= 1 + Math.max(0, kinds - 1) * (R.mix || 0);
  t += b.deck * 14;
  // sisa waktu dan tenaga dibagi ke satu kesibukan utama dan satu sampingan
  const left = [DAY - t, ENERGY - e];
  if (left[0] < 0 || left[1] < 0) return null;
  const DO = {
    ikan: (T, E) => {
      const n = Math.min(T / 24, E / 5);
      return fresh(n, 7) * 46 * (R.fish || 1) * (b.sea === 'angler' ? 1.25 : 1) + Math.min(n, b.smoke * 5) * R.smoke;
    },
    dapur: (T, E) => {
      const own = 0.6 + 0.4 * Math.min(1, (b.quick + b.slow + b.hens) / 2); // bahan sendiri membuat masakan lebih untung
      return fresh(Math.min(T / 30, E / 3), 8) * R.dish * own + (b.path === 'cook' ? 2 * 80 : 0) * Math.min(1, T / 120);
    },
    barang: (T, E) => {
      const n = Math.min(T / 18, E / 3.5);
      return fresh(n, 14) * 14 * (b.roam === 'comber' ? 1.25 : 1) + fresh(n / 6, 2) * R.mend;
    },
    dagang: (T, E) => (T < 150 ? 0 : fresh((T - 60) / 45, 6) * R.deal + (b.path === 'trader' ? 90 : 0)),
  };
  /* geladak kerja membantu kegiatannya sendiri: jaring, meja makan, meja bengkel, atau gudang dagang */
  const deck = (a, s) => (a === b.kind ? fresh(b.deck, 3) * R.deck * Math.min(1, (left[0] * s) / 130) : 0);
  let best = 0,
    what = '';
  for (const a in DO)
    for (const c in DO)
      for (const s of a === c ? [1] : [0.6, 0.8]) {
        const v = DO[a](left[0] * s, left[1] * s) + deck(a, s) + (a === c ? 0 : DO[c](left[0] * (1 - s), left[1] * (1 - s)) + deck(c, 1 - s));
        if ((!b.main || b.main === a) && v > best) ((best = v), (what = a === c ? a : a + '+' + c));
      }
  return { coin: coin + best, what, home: coin / (coin + best) };
}
function every(f) {
  for (let quick = 0; quick <= PLOTS; quick++)
    for (let slow = 0; quick + slow <= PLOTS; slow++)
      for (let hens = 0; quick + slow + hens <= PLOTS && hens <= 3; hens++) {
        const free = PLOTS - quick - slow - hens;
        for (const [deck, kind] of free ? [[0, ''], ...['ikan', 'dapur', 'barang', 'dagang'].map(k => [Math.min(3, free), k])] : [[0, '']])
        for (let jar = 0; jar <= SLOTS; jar++)
          for (let press = 0; jar + press <= SLOTS; press++)
            for (let smoke = 0; jar + press + smoke <= SLOTS; smoke++)
              for (const farm of ['tiller', 'rancher'])
                for (const sea of ['angler', 'trapper'])
                  for (const roam of ['comber', 'wood'])
                    for (const path of ['cook', 'trader', 'none']) f({ quick, slow, hens, deck, kind, jar, press, smoke, farm, sea, roam, path });
      }
}
/* tiap cara hidup: apa yang menandainya. Yang terbaik dari tiap cara dibandingkan */
const STYLE = {
  Grower: b => b.quick + b.slow >= 4 && b.farm === 'tiller' && b.path === 'none',
  Keeper: b => b.hens >= 3 && b.farm === 'rancher' && b.path === 'none',
  Angler: b => b.quick + b.slow + b.hens <= 2 && b.sea === 'angler' && b.path === 'none' && b.kind === 'ikan' && 'ikan',
  Cook: b => b.quick + b.slow + b.hens <= 2 && b.path === 'cook' && b.kind === 'dapur' && 'dapur',
  Mender: b => b.quick + b.slow + b.hens <= 2 && b.roam === 'comber' && b.path === 'none' && b.kind === 'barang' && 'barang',
  Trader: b => b.quick + b.slow + b.hens <= 2 && b.path === 'trader' && b.kind === 'dagang' && 'dagang',
};
function show(name, R) {
  console.log('\n' + name);
  const best = {};
  let top = { coin: 0 },
    all = [];
  every(b => {
    const v = value(b, R);
    if (!v) return;
    all.push(v.coin);
    if (v.coin > top.coin) top = { ...v, b };
    for (const s in STYLE) {
      const m = STYLE[s](b);
      if (!m) continue;
      const w = m === true ? v : value({ ...b, main: m }, R);
      if (w && w.coin > (best[s]?.coin || 0)) best[s] = { ...w, b };
    }
  });
  const say = ({ coin, what, home, b }) =>
    `${Math.round(coin)} sehari | dari rumah ${Math.round(home * 100)}% | ladang cepat ${b.quick}, sabar ${b.slow}, kandang ${b.hens}, geladak ${b.kind || '-'} ${b.deck} | stoples ${b.jar}, pemeras ${b.press}, pengasap ${b.smoke} | ${what}`;
  for (const s in best) console.log('  ' + s.padEnd(7), say(best[s]));
  const L = Object.values(best).map(x => x.coin);
  console.log(`  selisih enam cara: ${Math.round((Math.max(...L) / Math.min(...L) - 1) * 100)}% | terbaik dari ${all.length} kombinasi: ${say(top)}, ${top.b.farm} ${top.b.path}`);
  console.log(`  kombinasi terbaik di atas cara terbaik: ${Math.round((top.coin / Math.max(...L) - 1) * 100)}% | kombinasi yang mencapai 80% dari yang terbaik: ${Math.round((all.filter(v => v > top.coin * 0.8).length / all.length) * 100)}%`);
}
show('Rancangan lama: pemeras mengalikan tanpa batas, tanpa geladak kerja', { jar: 20, press: 0.9, cap: 1e9, smoke: 18, dish: 33, mend: 40, deal: 28, deck: 0 });
const NEW = { jar: 26, press: 0.6, cap: 50, smoke: 18, dish: 47, mend: 100, deal: 72, deck: 125, mix: 0.06 };
show('Usulan: untung pemeras dibatasi, geladak kerja, tetangga yang berbeda saling membantu', NEW);
show('Usulan, ikan seperlima lebih murah: apakah cara lain tetap hidup?', { ...NEW, smoke: 14, fish: 0.8 });
if (process.argv[2]) show('Coba', { ...NEW, ...JSON.parse(process.argv[2]) });
