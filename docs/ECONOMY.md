# Ekonomi: uang, harga, dan bahan

**Rumah topik ini: semua tentang uang dan keseimbangannya.** Permintaan Ardy, 24 Desember 2026: *"audit ekonomi ... Stardew tetap sebagai panduan, tapi kita buat lebih bagus lagi."* Hitungan rinci tetap di dokumen asalnya (bagian 2). Aturannya di [RULES.md](RULES.md) F.

## 1. Tiga game dibandingkan

| | Stardew | Halcyon Drift | Lantern Tides, rencana sekarang |
|---|---|---|---|
| **Pendapatan utama** | Kebun dan olahan (tong, stoples) | Kebun dan ikan | Kebun 41%, hewan 18%, olahan 19%, laut 17%, kedai 5% |
| **Ke mana uangnya** | Alat, rumah, bangunan Robin | Papan kerja Tobi, alat, rakit | Sepuluh bangunan, alat Bram, Refit |
| **Harga alat** | 2.000 · 5.000 · 10.000 · 25.000 | 1.200 · 3.000 · 6.000 · 15.000 | Jauh lebih ringan: kapak tembaga 250 dan 2 tembaga ([BACKBONE.md](BACKBONE.md) 3), alat besi 700 sampai 900, perak 1.600 ([CAVE.md](CAVE.md) 5) |
| **Diuji dengan** | Dimainkan bertahun-tahun | Simulator ekonomi tiap rilis, 36 pelayaran | `docs/calc/economy.js`, `docs/calc/seasons.js`, `docs/calc/cave.js`, `docs/calc/dive.js`, `docs/calc/energy.js`, `docs/calc/food.js`, dan `tests/play.js` |
| **Kekuatan** | Selalu ada yang ingin dibeli di tiap ukuran. Pilihan "jual sekarang atau olah dulu". Musim memaksa memilih tanaman | Semuanya dihitung sebelum dibangun. Gerbang lewat kegiatan, bukan uang saja | Batas yang terlihat, seperti ikan. Pengali kecil dengan tempat terbatas. Bahan ikut menahan |
| **Kelemahan** | **Satu jawaban terbaik:** buah kuno dan anggur di tong. **Uang tak berguna** sesudah tahun kedua | **Terlalu rumit:** gerbang dua belas petikan, banyak pengecualian | Lihat bagian 3 |

## 2. Di mana angka-angkanya

| Topik | Dokumen |
|---|---|
| Harga sepuluh bangunan, uang setahun, pengali, bahan | [BUILDINGS.md](BUILDINGS.md) 6 dan 6b |
| Cara main dan pendapatannya, aturan harga menurut hari kerja, impian | [FARM.md](FARM.md) 7 dan 8 |
| Kapan barang pertama terbeli, dan dua harga yang diusulkan turun | [BACKBONE.md](BACKBONE.md) 9 |
| Dua tahun dengan musim dingin | [SEASONS.md](SEASONS.md) 6 |
| Gua dan bahannya | [CAVE.md](CAVE.md) |
| Laut dan menyelam | [SEA.md](SEA.md) |
| Proyek kota | Bagian 5 di bawah |

## 3. Audit, 24 Desember 2026

Dibahas satu per satu bersama Ardy. ❓ = belum diputuskan.

### 3.1 Uang menumpuk di tahun kedua ✔ disetujui, dihitung di bagian 5

**Yang terjadi:** semua bangunan selesai sekitar hari 113. Di akhir tahun kedua pemain biasa memegang **sekitar 115 ribu koin tanpa tujuan** (`node docs/calc/seasons.js`). Ini kelemahan Stardew yang sama.

**Usul:** **proyek kota** dirancang rinci dan dihitung, sebagai tujuan besar tahun kedua:
- **Enam proyek, masing-masing dua tahap**, jadi tetap dua belas pembayaran dan sekitar 120 ribu semuanya, satu tahap terbuka tiap minggu di tahun kedua. Daftarnya di bagian 5.
- **Tiap proyek milik satu orang dan mengubah kotanya**, misalnya penggilingan Farro berputar lagi dan tepung masuk toko. Jadi uang juga menghidupkan orang ([PEOPLE.md](PEOPLE.md) 8, P4).
- Sesudahnya: koleksi, hiasan, dan gaya kapal, yang terus bertambah lewat data.

### 3.2 Ekonomi tercecer di tujuh dokumen ✔ diputuskan

Ada angka lama yang masih tertulis, misalnya tabel impian di [FARM.md](FARM.md) 8 (lambung pertama hari 11 seharga 500) yang sudah diganti oleh Lambung hari 20 seharga 800 di [BUILDINGS.md](BUILDINGS.md). **Puffhen** juga punya dua harga: 500 sebagai rumah hewan tingkat 1, dan usulan 350 di [BACKBONE.md](BACKBONE.md) 9.

**Usul:** dokumen ini menjadi rumahnya. Angka lama ditandai, dan satu harga Puffhen dipilih.

**Diputuskan 24 Desember 2026** (Ardy menyerahkan keputusannya kepada saya): **Puffhen dan kandangnya 350 koin**, yaitu kandang 250 dan 6 kayu dari Tobi, dan Puffhen 100 dari Mira. Di game sekarang 600 (500 dan 100). Alasannya dari [BACKBONE.md](BACKBONE.md) 9: dengan 600 ia berebut uang dengan kapak dan mundur ke hari 13 sampai 19; dengan 350 ia datang di hari 8 sampai 10, sesuai kalender musim semi (hari 10). Tabel impian lama di [FARM.md](FARM.md) 8 tidak berlaku lagi; yang berlaku [BUILDINGS.md](BUILDINGS.md) 6.

### 3.3 Tiga aturan "adil" yang berbeda ❓

- Satu kegiatan paling banyak **1,5 kali** kegiatan lain dengan waktu yang sama ([FARM.md](FARM.md) 8).
- Kartu jalan berbeda paling banyak **seperlima** pendapatan ([DESIGN.md](DESIGN.md) 8).
- **Koin per tenaga sama** antara memancing, menyelam, dan gua ([RULES.md](RULES.md) F5).

**Usul:** satu aturan dengan dua ukuran: kegiatan paling banyak 1,5 kali per tenaga, dan kartu jalan paling banyak seperlima per hari.

### 3.4 Satu tanaman terlalu kuat ✔ diputuskan

Di game sekarang **sea pea** memberi seperlima sampai setengah pendapatan ([FARM.md](FARM.md) 7). Di Stardew masalahnya buah kuno. Rencana sudah punya pasar yang kenyang, tetapi belum ada pemeriksaan per tanaman.

**Usul:** aturan baru: **tidak ada satu tanaman yang lebih dari seperempat pendapatan kebun semusim.** Diperiksa dengan hitungan. Harga sea pea di game menunggu kata Ardy.

**Diputuskan 24 Desember 2026: harga sea pea tidak diubah.** Dihitung per bak per malam, sea pea (sekitar 17 koin) setara kembang kol (17) dan kentang (16). Ia menang karena sekali tanam dan panennya banyak, bukan karena harganya. Jadi obatnya **pasar kenyang untuk hasil kebun** (bagian 4), seperti ikan: sekitar 12 per jenis sehari dibayar penuh, lalu setengah. Satu jenis saja tidak lagi paling untung, dan mencampur jadi pilihan terbaik. Angka 12 diperiksa dengan `node tests/play.js` di rilis A3 ([ROADMAP.md](ROADMAP.md)) sebelum naik.

### 3.5 Tenaga ✔ dihitung

Hitungan uang memakai waktu, dan tenaga 100 sehari dulu belum dihitung. Sekarang ada `node docs/calc/energy.js`, untuk enam contoh hari dengan sekali makan:

| Hari | Tenaga terpakai dari 138 | Waktu terpakai |
|---|---|---|
| Sebelum Kincir, sampai gua biasa, sampai menyelam | 57 sampai 110 | 89 sampai 100% |
| Gua **dan** memancing penuh | Cukup | 109%, tidak muat |
| Gua **dan** menyelam | Cukup | 106%, tidak muat |

- **Yang habis lebih dulu selalu waktu, bukan tenaga.** Itu sehat: pemain berhenti karena harus memilih, bukan karena capek.
- **Gua dan laut di hari yang sama tidak muat.** Itu pilihan yang kita inginkan ([RULES.md](RULES.md) A9).
- **Menyelam dan memancing hampir setara per tenaga** pada alat terbaik masing-masing: dangkal 1,13 kali joran lama, dalam 1,01 kali joran Pell.
- **Detiknya perkiraan saya,** belum diukur dari pemain. Diukur di rilis A3 dan D1.

### 3.6 Cook lebih kaya dari Grower ✔ diputuskan

Di game sekarang Cook sekitar setengah kali lebih banyak dari Grower, lewat batas seperlima ([FARM.md](FARM.md) 7). Rencana bangunan belum memeriksa keempat kartu jalan.

**Usul:** keempat kartu dihitung ulang dengan rencana sekarang sebelum harga game diubah.

**Diputuskan 24 Desember 2026:** masalahnya dua arah. Cook paling tinggi (640 sehari), tetapi Grower juga paling rendah (422), sedangkan Angler dan Trader di tengah (568 dan 548). Jadi dua-duanya digeser ke tengah, bukan satu dihukum:
- **Cook:** porsi tambahan hanya dari **masakan pertama** tiap hari, bukan dua.
- **Grower:** panen berkilau **dua kali lebih sering**.
- Sasarannya keempat kartu berjarak paling banyak seperlima. Diperiksa dengan `node tests/play.js` di rilis A3; kalau belum masuk, angkanya disetel lagi di sana.

## 4. Arah dari Ardy: cari uang makin seru, tetapi uang tidak menumpuk

**Permintaan Ardy, 24 Desember 2026:** *"tetap seru bisnis dan cari uang makin mudah, tapi uang tidak menumpuk terlalu cepat karena ada banyak yang bisa dibeli ... barang yang cuan tidak apa-apa, asal tidak cuma satu, ada level atau tier."* **Disetujui Ardy, 24 Desember 2026**, bersama bentuk adegan hati ([PEOPLE.md](PEOPLE.md) 8). Hitungannya di bagian 5.

### Tangga cuan: empat anak tangga

Pendapatan naik bertahap. **Tiap anak tangga punya tiga atau empat jalan yang sama bagus**, bukan satu jawaban terbaik.

| Anak tangga | Kapan | Jalan cuannya | Kira-kira pendapatan sehari |
|---|---|---|---|
| **1. Tangan sendiri** | Musim semi | Ikan segar, lobak dan kacang, barang hanyut | Ratusan |
| **2. Olahan** | Musim panas | Keju dan selai di lambung, ikan asap, roti Farro, kedai | Sekitar dua kali lipat |
| **3. Langka** | Musim gugur | Mutiara, tanaman langka dari Nell, kaca berwarna, ikan badai, barang rusak yang diperbaiki | Dua kali lagi |
| **4. Pesanan besar** | Tahun kedua | Pesanan kota lain lewat Trader, barter Tidefolk, kedai kedua, tanaman bintang | Naik pelan, tidak meledak |

**Kenapa tidak ada satu jawaban terbaik:** **pasar kenyang per jenis**, seperti ikan sekarang ✅. **Satu aturan untuk semua dokumen:**

| Barang | Dibayar penuh sehari, tiap jenis | Sesudahnya |
|---|---|---|
| **Ikan** ✅, bahan liar | 5 | Setengah |
| **Hasil kebun** | 12, diperiksa di rilis A3 | Setengah |
| **Olahan, masakan, barang langka** | 5 | Setengah |

Menjual satu barang terbaik saja malah rugi, dan **cara paling cuan adalah mencampur tiga atau empat barang bagus**. Stardew tidak punya ini, makanya buah kuno menang sendirian.

### Banyak tujuan uang, di tiap ukuran

| Ukuran | Tujuan uang | Kapan |
|---|---|---|
| **Kecil** | Benih, umpan, perabot, cat, baju, hiasan musiman | Selalu. **Katalog berganti tiap musim** |
| **Sedang** | Alat Bram, tingkat bangunan, hewan, mesin | Tahun pertama |
| **Besar** | Bangunan baru, Refit, ruangan custom | Tahun pertama |
| **Impian** | Proyek kota (3.1), kedai kedua di pelabuhan lain yang dijaga sahabat, kapal kecil kedua | Tahun kedua |
| **Tanpa akhir** | Koleksi barang langka di Moon Market dan Auntie Ondo, **jumlahnya terbatas tiap kunjungan**; hiasan kota; jamuan makan untuk warga | Selalu |

- **Jamuan:** kamu membiayai makan malam di dermaga untuk warga. Semua yang datang senang, sekali seminggu paling banyak, dan **tidak menambah kecepatan berteman** ([RULES.md](RULES.md) I9). Uang menjadi kenangan, bukan angka.
- **Barang terbatas tiap kunjungan** membuat uang terpakai pelan-pelan dan selalu ada yang ditunggu, tanpa undian atau judi.

### Supaya tidak parah

1. **Uang menganggur paling banyak sekitar lima hari pendapatan**, diperiksa dengan hitungan sampai akhir tahun kedua.
2. **Tiap anak tangga baru paling banyak dua kali anak tangga sebelumnya.**
3. **Tidak ada satu barang yang lebih dari seperempat pendapatan semusim** (3.4).
4. **Uang dan barang pemain tidak pernah dikurangi diam-diam**, dan harga tidak naik karena pemain kaya ([FARM.md](FARM.md) 8).

### Supaya tetap mudah dipahami

Permintaan Ardy, 24 Desember 2026: *"wajib selalu pastikan intuitif dan mudah dipahami."* Pemain tidak pernah melihat kata "anak tangga" atau tabel apa pun.

1. **Tiap anak tangga dikenalkan satu orang, dengan satu kalimat**, saat bangunan atau barangnya datang. Contoh Marisol saat lambung jadi: *"Cheese gets better if you wait. So does Tobi."*
2. **Pasar kenyang terlihat seperti ikan sekarang** ✅: tulisan kecil di harga, "full price for 3 more today", dan satu kalimat dari pembelinya sekali saja.
3. **Kartu barang menyebut gunanya**, bukan angkanya: "sells well in Fernwick", "Nell wants this".
4. **Barang baru paling banyak dua sekaligus**, datang bersama bangunannya ([BUILDINGS.md](BUILDINGS.md) 6b).
5. **Ujinya:** pemain baru bisa menjawab "apa yang paling laku hari ini?" hanya dengan melihat label harga.

## 5. Dihitung: tahun kedua dengan tujuan uang baru

`node docs/calc/year2.js`. Dua belas tahap proyek kota seharga 120 ribu, satu terbuka tiap minggu mulai hari 85 dan boleh dicicil; katalog musim, barang langka Moon Market, Auntie Ondo, dan jamuan; dua impian lain (kedai kedua 15 ribu, kapal kecil kedua 25 ribu); pendapatan tahun kedua naik pelan karena anak tangga 4.

| Pemain | Tahap proyek selesai | Uang menganggur paling lama di tahun kedua | Sisa di hari 168 | Dulu, tanpa tujuan baru |
|---|---|---|---|---|
| **Biasa** | 11 dari 12, hari 116 sampai 163 | **3,8 hari pendapatan** | 7 ribu | 116 ribu |
| **Santai** | 1, hari 167: masih menyelesaikan bangunan | 3,5 hari | 6 ribu | 5 ribu |
| **Rajin** | 11, hari 104 sampai 161, yang ke-12 hampir lunas, dan dua impian lain | 13,2 hari, **sambil menabung untuk kapal kecil** | 7 ribu | 157 ribu |

- **Masalah utamanya tertutup:** uang tidak lagi menumpuk ratusan ribu, dan pemain biasa tidak pernah memegang uang tanpa tujuan lebih dari empat hari.
- **Pemain rajin** menabung sekitar tiga belas hari untuk impian yang terlihat di stoples tabungan ([FARM.md](FARM.md) 8). Itu sengaja: impian boleh dicicil.
- **Pemain santai** masih punya sebelas tahap untuk tahun ketiga.
- **Tahun ketiga belum dihitung.** Sesudah enam proyek selesai, pemain rajin perlu tujuan baru: lingkaran proyek kedua di wilayah lain, dan koleksi.
- **Belum bisa dihitung:** aturan seperempat per tanaman (3.4), karena hitungannya belum memisahkan tanaman. Diperiksa sesudah `docs/calc/economy.js` diberi daftar tanaman.

### Enam proyek kota yang mengubah harimu

*(keputusan saya, atas izin Ardy, 25 Desember 2026; isinya usulan)* Dulu dua belas proyek. Dua belas perubahan yang benar-benar terasa terlalu banyak untuk dibuat, dan sebagian akan menjadi hiasan mahal. **Ujian tiap tahap: apa yang kulakukan berbeda besok pagi?**

| Proyek | Tahap 1 | Tahap 2 |
|---|---|---|
| **Penggilingan Farro**, Fernwick | Roti hangat menunggu di dermaga tiap pagi | Panenmu boleh digiling di sana, dalam jumlah besar |
| **Tiang radio Dot**, Breakwater | Ramalan tiga hari ke depan | Memesan benih dan bahan lewat radio, sampai besok pagi |
| **Halaman Mira**, Lantern Harbor | Hewanmu diurus saat kamu berlayar semalam | Anak hewan bertamu, dan boleh dipilih yang tinggal |
| **Ruang baca Edda**, Lantern Harbor | Satu buku pinjaman seminggu, dengan satu petunjuk rahasia | Malam bercerita: warga menambah catatan di petamu |
| **Derek Gil**, Saltmarrow | Kuburan kapal bisa dicapai saat air tinggi juga | Satu barang besar terangkat tiap minggu, dan kamu yang memilih |
| **Panggung dermaga**, Kiki dan Bas | Malam musik di luar, di malam teh saat cerah ([FOOD.md](FOOD.md) 4) | Festival kecil yang acaranya kamu pilih tiap musim |

- Pembayarannya tetap dua belas, jadi hitungan di atas tidak berubah.
- **Tidak ada yang memberi koin langsung.** Yang diberi waktu, tempat, dan kabar.
- Isinya diperiksa dulu di rilis K1: dua tahap pertama dicoba sebelum sepuluh lainnya dibuat.
