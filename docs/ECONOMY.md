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
| Bintang mutu | Bagian 6 di bawah |

## 3. Audit, 24 Desember 2026

Dibahas satu per satu bersama Ardy. ❓ = belum diputuskan.

### 3.1 Uang menumpuk di tahun kedua ✔ disetujui, dihitung di bagian 5

**Yang terjadi:** semua bangunan selesai sekitar hari 113. Di akhir tahun kedua pemain biasa memegang **sekitar 115 ribu koin tanpa tujuan** (`node docs/calc/seasons.js`). Ini kelemahan Stardew yang sama.

**Sekarang** *(diganti dengan persetujuan Ardy, 25 Desember 2026; dulu dua belas proyek kota seharga 120 ribu)*: **uang tahun kedua untuk rumahmu sendiri**, lewat enam impian rumah yang dicicil. **Kota berubah karena suar**, lewat lima proyek kecil yang kebanyakan dibayar bahan dan hasil sendiri. Daftar dan hitungannya di bagian 5.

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
| **4. Pesanan besar** | Tahun kedua | Pesanan kota lain lewat Trader, barter Tidefolk, cabang kedai, tanaman bintang | Naik pelan, tidak meledak |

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
| **Impian** | Enam impian rumah (5) | Tahun kedua |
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

## 5. Lima proyek kota dan enam impian rumah, dihitung

### Lima proyek kota, satu sesudah tiap suar

*(disetujui Ardy, 25 Desember 2026: "ini rencana lebih baik bro"; idenya menyambungkannya ke suar berasal dari Ardy.)* **Suar menyala, kapal berani datang lagi, dan satu warga berani memimpikan sesuatu.** Kartunya menjawab satu hal: *besok apa yang berubah untukku?* Isi dan harganya usulan.

| Suar | Proyek | Besok, yang berubah untukmu | Koin |
|---|---|---|---|
| **1** · hari 18 | **Panggung dermaga** Kiki dan Bas | Malam musik di luar saat cerah ([FOOD.md](FOOD.md) 4) | 0, hanya bahan |
| **2** · Fernwick | **Oven Farro**, di samping penggilingannya yang berputar lagi | Roti hangat dikirim ke dermagamu tiap pagi | 400 |
| **3** · Saltmarrow | **Derek besar Gil** | Satu barang besar terangkat dari laut tiap minggu, kamu yang memilih | 800 |
| **4** · Kelp Cathedral | **Tiang radio Dot** | Ramalan tiga hari ke depan | 1.500 |
| **5** · akhir cerita | **Festival kecil dermaga** | Acaranya kamu pilih tiap musim | 4.000 |

- **Bahan dan bantuan dulu, koin sedikit.** Dicicil, tanpa batas hari, satu pada satu waktu.
- **Urutannya mengikuti wilayah:** Farro tinggal di Fernwick, jadi ovennya baru di suar kedua.
- **Tidak ada yang memberi koin langsung.** Yang diberi waktu, tempat, dan kabar.
- **Cerita tidak menunggu proyek.** Suar berikutnya boleh menyala walau proyeknya belum selesai.
- Tujuh proyek lama disimpan untuk sesudah versi 1 ([ROADMAP.md](ROADMAP.md) 8).

### Enam impian rumah, tahun kedua

*(keputusan saya, sesudah Ardy menyerahkan hitungannya, 25 Desember 2026; harganya usulan)* Pemain memilih satu, menabung di stoples yang terlihat, dan boleh menggantinya kapan saja.

| Impian | Koin |
|---|---|
| Cabang kedai | 15.000 |
| Refit Perak | 18.000 |
| Ruangan custom besar, lalu yang kedua | 20.000 dan 25.000 |
| Rakit keempat | 22.000 |
| Kapal kecil kedua | 25.000 |

### Hitungannya

`node docs/calc/year2.js`, bersama katalog musim, barang langka Moon Market, Auntie Ondo, dan jamuan. Pendapatan tahun kedua naik pelan karena anak tangga 4.

| Pemain | Proyek kota selesai | Impian rumah | Uang menganggur paling lama, tahun kedua | Sisa di hari 168 |
|---|---|---|---|---|
| **Biasa** | 5, hari 19 sampai 108 | 5 dari 6 | **3,8 hari pendapatan** | 7 ribu |
| **Santai** | **5, hari 19 sampai 135** (dulu 1 dari 12) | 0, masih menyelesaikan bangunan | 3,0 hari | 6 ribu |
| **Rajin** | 5, hari 19 sampai 106 | 6 dari 6, selesai hari 154 | **15,6 hari, di atas batas lima hari** | 34 ribu |

- **Pemain santai sekarang ikut melihat kotanya berubah,** dan itu tujuan perubahan ini.
- **Pemain rajin kehabisan tujuan dua minggu sebelum akhir tahun kedua.** Ditutup di hitungan oleh Kincir Raya (5b). Diperiksa lagi di tahap K.
- **Hitungannya memakai pembelian bangunan yang sudah jadi,** lalu mengurangi proyek kota. Uangnya sempat kurang sampai sekitar 1.600 koin, artinya sebagian bangunan tertunda beberapa hari. Tanggal suar juga tebakan.
- **Belum dihitung:** bahan untuk proyek kota dan impian, dan aturan seperempat per tanaman (3.4).

## 5b. Dihitung: everfig dan Kincir Raya

*(idenya dari Ardy, disetujui 25 Desember 2026; angkanya dari kita. Rancangannya di [BUILD.md](BUILD.md) 3c)* `node docs/calc/super.js`

**Angkanya:** sebuah everfig 5 koin, dua puluh empat buah kecil tiap pohon sehari, paling banyak dua pohon. Botol menambah 4 koin tiap buah, paling banyak 48 sehari. Buahnya kecil dan banyak supaya selalu ada yang bergerak. Mesin lengkap 72.000 koin.

| Aturan yang sudah ada | Hasilnya |
|---|---|
| Tidak ada satu cara main yang jauh paling untung: selisih paling banyak seperlima | Dua pohon 240 koin sehari, 11% pendapatan. Dengan mesin lengkap 432, **19%** |
| Penghasilan yang datang sendiri paling banyak seperempat | Masih muat. **Sisa untuk pegawai dan cabang kedai sekitar 6%**, dihitung bersama di K3 |
| Panen tangan bermutu lebih tinggi | Yang jatuh paling tinggi perak. 24 petak kembang kol yang dipetik sendiri memberi sekitar 520 sehari, lebih dari dua kali kedua pohon itu |
| Tanaman tumbuh per malam | Buahnya siap di malam hari, hanya jatuhnya yang disebar sepanjang hari |

| Pemain | Yang tercapai sampai hari 168 | Uang menganggur, tahun kedua |
|---|---|---|
| **Rajin** | Enam impian lain **dan** dua bagian mesin, atau mesin lengkap dan lima impian | **Dari 15,6 menjadi sekitar 4 hari.** Masalah lama di bagian 5 tertutup di hitungan |
| **Biasa** | Lima impian lain, atau mesin lengkap dan tiga impian | 3,7 sampai 4,0 hari |
| **Santai** | Dua pohon; bagian mesin pertama kalau didahulukan | Sekitar 3 hari |

- **Ini impian, bukan investasi.** Botolnya sendiri baru balik modal sesudah sekitar 375 hari. Kalau dibuat cepat balik modal, semua orang wajib membelinya dan kebun biasa kehilangan gunanya.
- **Angka pertama yang dicoba terlalu besar:** 624 koin sehari, atau 28%, melewati batas. Karena itu diturunkan.
- **Belum dihitung:** pasar kenyang (bagian 4) harus punya batas sendiri untuk buah kecil ini, karena batas biasa sekitar 12 per jenis. Musim dingin juga belum, saat pendapatan lain turun. Di musim dingin bagiannya lebih besar dari 19%; diperiksa di K7 dengan `tests/play.js`.

## 6. Dihitung: bintang mutu

`node docs/calc/stars.js`, 25 Desember 2026. Aturannya di [SYSTEMS.md](SYSTEMS.md) 5b. **Seberapa sering tiap bintang muncul masih tebakan;** yang diuji hanya harganya.

**Harga yang berlaku: perak +10%, emas +20%, ungu +40%** *(disetujui Ardy, 25 Desember 2026: "Bismillah setuju semua"; dulu tertulis +25% dan +50%).*

| Pemain biasa | Tahun pertama | Tingkat 5 pertama | Uang menganggur paling lama, tahun kedua | Pemain rajin: sisa di hari 168 |
|---|---|---|---|---|
| Tanpa bintang | 107 ribu | hari 88 | 3,8 hari | 34 ribu |
| Harga Stardew (+25%, +50%, +100%) | 127 ribu | hari 80 | 17,9 hari | **147 ribu** |
| Harga kita, semua dijual | 115 ribu | hari 84 | 6,7 hari | 81 ribu |
| **Harga kita, sebagian dipakai** | 112 ribu | hari 86 | **3,8 hari** | 33 ribu |

- **Harga Stardew terlalu tinggi untuk kita.** Pemain rajin menumpuk sekitar 147 ribu koin tanpa tujuan di akhir tahun kedua.
- **Harga kecil saja belum cukup.** Yang menutupnya: mulai musim dingin sekitar tiga dari sepuluh barang emas dan ungu **dipakai**, bukan dijual, untuk hadiah, festival, bangunan, dan proyek kota.
- **Pemain rajin** paling lama 15,8 hari, hampir sama dengan tanpa bintang (15,6). Bintang tidak memperburuknya, dan tujuannya memang masih kurang (bagian 5). Yang sangat teliti mengejar bintang mendapat 13% lebih banyak daripada yang tidak peduli, di bawah batas 20%.
- **Belum dihitung:** harga bak dan bangunan tidak diubah, dan enam cara hidup belum dibandingkan dengan bintang. Diulang dengan `tests/play.js` di rilis C0 dan E6.

### 6b. Dihitung: stoples pertama di hari 13

`node docs/calc/jar.js`. Tiga buah semalam, tambahan 26 koin sebuah ([SYSTEMS.md](SYSTEMS.md) 7). Tanpa biaya beli. Seberapa sering ia diisi adalah tebakan.

| Pemain | Musim semi | Musim panas | Setahun | Uang menganggur paling lama, tahun pertama |
|---|---|---|---|---|
| Santai, sepertiga malam | +1,8% | +4,8% | +4,3% | 1,7 menjadi 1,3 hari |
| **Biasa**, enam dari sepuluh malam | **+3,3%** | +5,9% | +3,9% | tetap 2,1 hari |
| Rajin, tiap malam | +5,5% | +7,7% | +4,7% | 3,3 menjadi 4,1 hari |

- **Aman untuk uang:** bangunan tingkat 3 pertama tidak datang lebih cepat, dan semua di bawah batas lima hari.
- **Kenapa isi tiga, bukan lima:** dengan lima, pemain rajin mendapat 16% lebih banyak di minggu ketiga dan uangnya menganggur 5,5 hari.
- **Ini batas atas.** Tambahannya ditumpuk di atas olahan bengkel yang sudah dihitung, jadi yang sebenarnya lebih kecil.
- **Belum dihitung:** biaya kesempatan, yaitu panen yang tadinya untuk memasak atau hadiah, dan gabungannya dengan bintang.
