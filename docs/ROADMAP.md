# Jalan ke versi 1

**Rumah topik ini: urutan membangun dari game sekarang sampai versi pertama yang selesai.** Permintaan Ardy, 24 Desember 2026: *"pastikan setelah diskusi dan audit ini semua kita sudah punya plan bertahap yang lengkap dan detail untuk AI sampai game selesai versi pertama."*

Ditulis untuk AI yang membangun, dan bisa dibaca Ardy. Isi tiap sistem ada di dokumen rumahnya; di sini hanya **urutan, ukuran, dan kapan boleh lanjut**. Urutan lama di dokumen lain (bagian 9) sekarang menjadi langkah rinci di dalam tahap di bawah.

**Tidak ada yang dibangun sampai Ardy berkata "mulai"** untuk tahap itu.

## 1. Apa itu versi 1

Versi 1 selesai kalau semua ini benar, dimainkan di HP Ardy:

1. **Satu tahun penuh, 84 hari, empat musim**, dengan cuaca, air surut, dan delapan festival ([SEASONS.md](SEASONS.md)).
2. **Lima wilayah dan lima suar**, cerita anak paus sampai Moonwell, lalu permainan berlanjut tanpa batas ([REGIONS.md](REGIONS.md), [DESIGN.md](DESIGN.md) 8).
3. **Sepuluh bangunan, tingkat 1 sampai 5**, ruangan custom, Kincir dan talang ([BUILDINGS.md](BUILDINGS.md), [BUILD.md](BUILD.md)).
4. **Gua Dalam 20 lantai dan The Deep** ([CAVE.md](CAVE.md)), **titik selam dangkal dan dalam dengan Teacup** ([SEA.md](SEA.md)).
5. **27 orang** dengan watak, jadwal, hati, adegan, dan kalimat bersyarat; dua calon pasangan sampai menikah ([PEOPLE.md](PEOPLE.md)).
6. **Ekonomi dua tahun** yang lolos hitungan: tangga cuan, proyek kota, uang menganggur paling lama sekitar lima hari ([ECONOMY.md](ECONOMY.md)).
7. **Menghias**: cat, motif, lukisan, gaya kapal ([CUSTOMIZE.md](CUSTOMIZE.md)).
8. **Pemain baru paham tanpa membaca apa pun** ([CLARITY.md](CLARITY.md) 5, [RULES.md](RULES.md) C).
9. **Simpanan lama tetap terbuka**, dan game lancar di HP.

**Tidak termasuk versi 1** (bagian 8): main bersama, menjual di toko aplikasi, tahun ketiga yang dirancang penuh.

## 2. Cara kerja tiap rilis

Sama untuk semua tahap. Ini memperjelas [PLAN.md](PLAN.md), "Cara kerja".

1. **Baca dulu:** [AGENTS.md](../AGENTS.md), [RULES.md](RULES.md), [LESSONS.md](LESSONS.md) 4, dan dokumen rumah sistemnya.
2. **Tulis lembar rilis di [PLAN.md](PLAN.md)**: isi, yang tidak termasuk, kalimat game, tes, dan "lulus kalau". Ceritakan ke Ardy dengan bahasa biasa. **Ardy setuju, baru dibangun.**
3. **Sandbox dulu** (`?sandbox`) untuk yang baru dan besar.
4. **Paling banyak satu hal besar baru per rilis.** Rilis kecil lebih baik daripada rilis besar.
5. **Tes:** `node tests/run.js changed`, lalu `node tests/run.js` sebelum naik. Tes baru untuk yang baru. Simpanan lama dibuka di tiap rilis.
6. **Dokumen ikut diperbarui** di rilis yang sama: rumah sistemnya, [OVERVIEW.md](OVERVIEW.md) kalau besar, dan status di bagian 4 di bawah.
7. **Kerja di cabang.** Naik ke `main` (langsung live) **hanya kalau Ardy bilang**.
8. **Selesai artinya Ardy sudah memainkannya di HP** dan menjawab "lulus kalau".
9. **Harga dan keseimbangan di game tidak diubah tanpa kata Ardy.** Angka baru diusulkan bersama hitungannya.
10. **Kalimat warga:** sepuluh contoh per orang dinilai Ardy dulu, lalu sisanya ditulis dan diperiksa skrip. Kalimat yang menyentuh agama selalu dinilai Ardy.

## 3. Titik awal: yang sudah ada di game

Game di `main` sama dengan cabang kerja untuk kodenya. Ringkasnya ada di [OVERVIEW.md](OVERVIEW.md) (tanda ✅), rinciannya di [PLAN.md](PLAN.md), "Status".

- Kapal rumah dengan enam ruangan, dapur tingkat 2, rakit pertama dan ladang, Puffhen, kucing Kakek dan Pip.
- Lantern Harbor, Gullrest, Shell Islet, Breakwater; berlayar, memancing, lomba memancing, Moon Market.
- Warga dengan jadwal dan obrolan, hati dan hadiah, adegan hati ke-2 untuk empat tokoh inti.
- Halaman suar pertama, kartu jalan, papan permintaan, halaman pembuka, sandbox.

## 4. Tahap demi tahap

Ukuran: **S** satu rilis kecil, **M** dua sampai tiga rilis, **L** empat rilis atau lebih.

### Tahap A. Terlihat dan jelas · M

Semua yang sudah ada menjadi mudah dipahami, sebelum ada yang baru.

| Rilis | Isinya | Dokumen | Lulus kalau |
|---|---|---|---|
| A1 | Baris alat, kartu barang dengan "Found at", "Good for", "Show me" | [BACKBONE.md](BACKBONE.md) 12a | Orang yang belum pernah main tahu guna kapaknya |
| A2 | Satu kalimat tugas dari tiap orang, tas pindah ke Marisol, kartu barang menyebut tempat membeli | [RULES.md](RULES.md), siapa mengurus apa | Pemain tahu ke mana membeli apa tanpa bertanya |
| A3 | Pasar kenyang terlihat untuk semua hasil kebun, seperti ikan | [ECONOMY.md](ECONOMY.md) 4 | "Apa yang paling laku hari ini?" terjawab dari label harga |

**Sudah diputuskan untuk A3** ([ECONOMY.md](ECONOMY.md) 3.2, 3.4, 3.6): Puffhen dan kandang 350, harga sea pea tetap dengan pasar kenyang untuk hasil kebun, Cook dan Grower digeser ke tengah. Diperiksa dengan `node tests/play.js` sebelum naik.

**Alat kerja, disarankan sebelum A1 (A0):** bangku animasi dan pemeriksa badan ([PLAN.md](PLAN.md), "Cara kerja yang lebih cepat"). Disetujui Ardy 24 Desember 2026, belum dibangun, dan tadinya terlewat di dokumen ini. Tidak mengubah apa pun di game. Paling lambat selesai sebelum B, karena sejak itu hampir tiap rilis membawa gerakan baru. **Lulus kalau** ia menemukan sendiri kesalahan badan yang sengaja dipasang, dan gerakan yang sekarang sudah diperiksa semuanya.

### Tahap B. Rumah yang ditata sendiri · L

| Rilis | Isinya | Dokumen | Lulus kalau |
|---|---|---|---|
| B1 | Kebun bebas, lantai atas, tombol Build, di sandbox. Mainannya sudah ada: `lab/flow.html` | [BUILDINGS.md](BUILDINGS.md) 8, langkah 1 | Ardy merombaknya lagi tanpa disuruh |
| B2 | **Kincir** 1 dan 2, tong, talang, panen jatuh ke talang. Empat tahap jatuh, mengapung, naik | [BUILD.md](BUILD.md) 3b | Satu orang lain paham tanpa dijelaskan |
| B3 | Ruangan custom di rakit, dengan lubang talang | [BUILDINGS.md](BUILDINGS.md) 2 | Ia memberinya nama |
| B4 | Naik ke game sungguhan, simpanan lama pindah dengan aman | [BUILDINGS.md](BUILDINGS.md) 6b | Tidak ada simpanan yang rusak |

### Tahap C. Musim semi yang utuh · L

Mengikuti kalender di [BACKBONE.md](BACKBONE.md) 2, hari demi hari.

| Rilis | Isinya | Dokumen | Lulus kalau |
|---|---|---|---|
| C1 | **Putaran 1:** batang raksasa, bangkai perahu, tembaga, kapak tembaga (hari 12), kapal lebih panjang (hari 15), museum 12 benda | [BACKBONE.md](BACKBONE.md) 3, [VARIETY.md](VARIETY.md) 11b | Ardy kembali ke Shell Islet tanpa disuruh |
| C2 | **Hujan** (hari 9): kebun tersiram, tong penuh, ikan hujan, payung warga | [SEASONS.md](SEASONS.md) 9.1 | Ardy tetap di geladak hanya untuk mendengarnya |
| C3 | **Angin dan kabut**, radio Dot, air surut dan tinggi | [SEASONS.md](SEASONS.md) 9.2 | Ia mengubah rencananya karena langit |
| C4 | Rumah hewan tingkat 1 dengan Puffhen di hari 10, **Lambung** di hari 20 | [BUILDINGS.md](BUILDINGS.md) 4–5 | Ia ragu: jual sekarang atau tunggu? |
| C5 | Flower Festival (hari 14) dan Kite Day (hari 19) | [SEASONS.md](SEASONS.md) | Ardy menunggu festivalnya |

**⚑ Titik tinjau terbesar: akhir tahap C.** Ardy dan satu pemain baru memainkan musim semi pertama, 21 hari. **Kalau belum nagih, berhenti dan perbaiki di sini.** Tahap berikutnya memakai pola yang sama, jadi kesalahannya akan terulang ([LESSONS.md](LESSONS.md), K10 dan K11).

### Tahap D. Gua Dalam · M

| Rilis | Isinya | Dokumen | Lulus kalau |
|---|---|---|---|
| D1 | Satu lantai di sandbox: 14 batu, satu tanda air menetes, air yang surut | [CAVE.md](CAVE.md) 10.1 | Ia turun lagi tanpa disuruh |
| D2 | Lima lantai: tembaga, batu, arang, tungku, lift, dua makhluk, harpun. Bram dan lampu | [CAVE.md](CAVE.md) 10.2 | "Satu lantai lagi" |
| D3 | Sepuluh lantai: Old Barnacle, permata, Knockstone | [CAVE.md](CAVE.md) 10.3 | Sebuah bangunan membuatnya ingin turun |

Gua dibuka hari 17. **Butuh keputusan Ardy:** nama makhluk.

### Tahap E. Rumah tumbuh dan uang naik tangga · L

| Rilis | Isinya | Dokumen | Lulus kalau |
|---|---|---|---|
| E1 | Dapur 3 dan 4, Lambung 2, stoples dan pemeras. **Anak tangga 2: olahan** | [BUILDINGS.md](BUILDINGS.md) 8.3, [ECONOMY.md](ECONOMY.md) 4 | Ia ragu sebelum menjual panennya |
| E2 | Kedai 1 dan 2, ruang peta 2 | [BUILDINGS.md](BUILDINGS.md) 8.4 | Ia berlayar karena sebuah potongan peta |
| E3 | Rakit kedua, geladak kerja, panen berbintang, kompos | [VARIETY.md](VARIETY.md) 11c–d | Dua penguji membangun rakit yang berbeda |
| E4 | Menghias, bagian pertama: meja cat, warna, motif | [CUSTOMIZE.md](CUSTOMIZE.md) 11 | Ia mengecat ulang kamar tanpa disuruh |
| E5 | **Hitung ulang** dengan `tests/play.js` dan `docs/calc/`: empat kartu jalan, uang menganggur, aturan seperempat per tanaman | [ECONOMY.md](ECONOMY.md) 3 | Semua batas lolos |

**Butuh keputusan Ardy:** tingkat 10 keahlian (empat jalan akhir), dan setiap perubahan harga dari E5.

### Tahap F. Orang pelabuhan dan Breakwater lebih dalam · L

| Rilis | Isinya | Dokumen | Lulus kalau |
|---|---|---|---|
| F1 | Kartu orang dengan keinginan musim ini, kegiatan bersama sekali seminggu | [PEOPLE.md](PEOPLE.md) 8, P3 dan P6 | Ia mengajak seseorang memancing tanpa disuruh |
| F2 | Kalimat bersyarat gelombang pertama untuk delapan orang pelabuhan dan empat orang Breakwater: sepuluh contoh dinilai Ardy dulu | [PEOPLE.md](PEOPLE.md) 3 dan 8 | Nama ditutup, tetap ketahuan siapa yang bicara |
| F3 | Adegan hati ke-4 dan ke-6, kabar yang menyebar, ulang tahun | [PEOPLE.md](PEOPLE.md) 2 | Ada kalimat yang diingat sesudah game ditutup |
| F4 | Dua belas impian, kisah orang pertama | [VARIETY.md](VARIETY.md) 11e–f | Pemain bisa menyebut impiannya |

### Tahap G. Musim panas: Fernwick dan menyelam · L

| Rilis | Isinya | Dokumen | Lulus kalau |
|---|---|---|---|
| G0 | **Kalender musim panas ditulis dulu**, seperti kalender musim semi, dan disetujui Ardy | [BACKBONE.md](BACKBONE.md) 2 | – |
| G1 | Pergantian musim, delapan tanaman, badai, festival musim panas | [SEASONS.md](SEASONS.md) 9.4 | Pagi pertamanya terasa seperti hadiah |
| G2 | **Titik selam dangkal**: karang di mulut pelabuhan, lalu celah kepiting di Breakwater. Tiram dan mutiara | [SEA.md](SEA.md) 3 | Ia menyelam lagi besoknya |
| G3 | **Fernwick**: enam orang, studio kaca, teras teh, padang lamun, suar kedua | [REGIONS.md](REGIONS.md) 3 | Ia ingin kembali ke Fernwick |
| G4 | Ruang laut 1 dan 2, pulau kabut Coral Mesas | [BUILDINGS.md](BUILDINGS.md) 5, [REGIONS.md](REGIONS.md) 4 | Ia turun hanya untuk melihat |
| G5 | Menghias, bagian kedua: lukisan | [CUSTOMIZE.md](CUSTOMIZE.md) 11 | Ia mencari dinding lagi |

### Tahap H. Cinta · M

Dikerjakan sesudah tahap F, kapan saja sebelum tahap K. **Tidak dimulai sebelum Ardy menjawab empat pertanyaan** di [PEOPLE.md](PEOPLE.md) 8: calon, pasangan untuk pemain laki-laki dan perempuan, bentuk upacara, dan anak.

| Rilis | Isinya | Dokumen |
|---|---|---|
| H1 | Adegan hati ke-4 sampai ke-8 untuk dua calon | [PLAN.md](PLAN.md), 2c1 |
| H2 | Pacar dan jalan berdua | 2c2 |
| H3 | Lamaran, hari pernikahan, hidup serumah | 2c3 |

### Tahap I. Musim gugur: Saltmarrow dan Teacup · L

| Rilis | Isinya | Dokumen | Lulus kalau |
|---|---|---|---|
| I0 | Kalender musim gugur | [BACKBONE.md](BACKBONE.md) 2 | – |
| I1 | **Saltmarrow**: lima orang, kuburan kapal saat surut, barang rusak dan Mender | [REGIONS.md](REGIONS.md) 3 | Ia menunggu air surut |
| I2 | **Teacup** dan titik selam dalam | [SEA.md](SEA.md) 3 | Ia turun lebih dalam lagi |
| I3 | Gua lantai 11–20, The Singing Stone, besi | [CAVE.md](CAVE.md) 10.4 | – |
| I4 | **The Deep** dengan Teacup, perak | [CAVE.md](CAVE.md) 10.5 | "Sekali lagi, tadi hampir sampai" |
| I5 | Bangunan tingkat 3 untuk semuanya, suar ketiga, anak tangga 3: barang langka | [BUILDINGS.md](BUILDINGS.md) 8.8 | – |

**Butuh keputusan Ardy:** isi The Deep.

### Tahap J. Musim dingin dan akhir cerita · L

| Rilis | Isinya | Dokumen | Lulus kalau |
|---|---|---|---|
| J0 | Kalender musim dingin | [BACKBONE.md](BACKBONE.md) 2 | – |
| J1 | Salju, rumah kaca musim dingin, festival musim dingin | [SEASONS.md](SEASONS.md) 9.5 | Musim dingin terasa hangat |
| J2 | **Kelp Cathedral**: anak paus menuntun menembus kabut, Tidefolk, barter, lagu Wayfin, suar keempat | [REGIONS.md](REGIONS.md) 3 | Ia ingin mendengar lagunya lagi |
| J3 | Moonglass Flats, pulau kabut kedua | [REGIONS.md](REGIONS.md) 4 | – |
| J4 | **Suar kelima**, badai besar, pengakuan Vale, Moonwell, anak paus pulang. Permainan berlanjut | [DESIGN.md](DESIGN.md) 8, "Love lets go" | Ardy terharu, lalu tetap ingin bermain |

### Tahap K. Tahun kedua · M

| Rilis | Isinya | Dokumen | Lulus kalau |
|---|---|---|---|
| K1 | **Dua belas proyek kota**, tiap proyek milik satu orang dan mengubah kotanya | [ECONOMY.md](ECONOMY.md) 3.1 dan 5 | Ia menabung untuk proyek kesukaannya |
| K2 | Katalog musim, barang langka Moon Market dan Auntie Ondo, jamuan | [ECONOMY.md](ECONOMY.md) 4 | Uang tidak menganggur lebih dari lima hari |
| K3 | Bangunan tingkat 4 dan 5, anak tangga 4: pesanan besar, cabang warung, kru | [BUILDINGS.md](BUILDINGS.md), [SYSTEMS.md](SYSTEMS.md) 7b | – |
| K4 | Kota yang berubah sendiri: satu kabar kota tiap musim, bantuan sahabat | [PEOPLE.md](PEOPLE.md) 8, P4 dan P5 | – |
| K5 | Kalimat tahun kedua untuk semua orang | [PEOPLE.md](PEOPLE.md) 8 | – |

### Tahap L. Poles dan versi 1 · M

| Rilis | Isinya |
|---|---|
| L1 | **Satu tahun penuh dimainkan otomatis** dengan `tests/play.js`, dua tahun dengan `docs/calc/`, dan angkanya dicocokkan |
| L2 | **Uji pemain baru**: satu orang yang belum pernah main memainkan minggu pertama tanpa dibantu ([CLARITY.md](CLARITY.md) 5) |
| L3 | Kelancaran di HP, ukuran unduhan, simpanan lama dari semua versi |
| L4 | Gambar, suara, dan musik dipoles; daftar nama pembuat |
| L5 | Semua dokumen dirapikan untuk versi 1; [OVERVIEW.md](OVERVIEW.md) tanpa tanda "rencana" |

## 5. Sepanjang jalan, di tiap tahap

- **Menulis kalimat:** tiap tahap yang membawa orang baru juga membawa kalimat mereka, mengikuti [PEOPLE.md](PEOPLE.md) 7.
- **Menghias:** satu gelombang isi tiap tahap sesudah E ([CUSTOMIZE.md](CUSTOMIZE.md) 11).
- **Halaman suar:** halaman suar tiap wilayah ditulis bersama wilayahnya ([DESIGN.md](DESIGN.md) 8, Logbook).
- **Ekonomi diperiksa ulang** tiap kali barang atau bangunan baru masuk.
- **Paling banyak satu hal besar baru tiap dua hari bermain**, dan paling banyak empat orang baru seminggu ([RULES.md](RULES.md) B8, I8).

## 6. Titik berhenti

| Sesudah | Pertanyaannya | Kalau "tidak" |
|---|---|---|
| B1 | Apakah menata kebun seru? | Perbaiki B sebelum C |
| **C** | **Apakah musim semi pertama nagih?** | **Berhenti. Perbaiki sampai iya** |
| D1 | Apakah satu lantai gua seru? | Makhluk dan hadiah tidak akan memperbaikinya |
| F2 | Apakah kalimatnya terasa hidup? | Tulis ulang wataknya dulu |
| G2 | Apakah menyelam seru? | Titik dalam dan Teacup ditinjau ulang |
| J4 | Apakah akhirnya menyentuh? | Ceritanya ditulis ulang sebelum tahun kedua |

## 7. Keputusan Ardy yang masih terbuka, dan kapan dibutuhkan

| Keputusan | Dibutuhkan sebelum |
|---|---|
| ~~Harga sea pea, Cook dibanding Grower, harga Puffhen~~ | ✔ Diputuskan 24 Desember 2026 ([ECONOMY.md](ECONOMY.md) 3.2, 3.4, 3.6) |
| Nama makhluk gua | D2 |
| Tingkat 10 keahlian | E5 |
| Kalender musim panas, gugur, dingin (AI menulis, Ardy menyetujui) | G0, I0, J0 |
| Empat pertanyaan romansa | H1 |
| Isi The Deep | I4 |
| Tobi dua besi tua sehari, hadiah dari tempat tidur, harga ranjang | Saat bagiannya dirancang |
| Setiap kalimat tentang agama | Setiap kali |

## 8. Di luar versi 1

- **Main bersama.**
- **Menjual di Steam dan iOS** ([PLAN.md](PLAN.md), "Menjual di Steam dan iOS"): sesudah versi 1.
- **Tahun ketiga** yang dirancang penuh: lingkaran proyek kedua dan koleksi ([ECONOMY.md](ECONOMY.md) 5).
- **Rumah kedua di bawah air**, The Deep sebagai rumah ([SYSTEMS.md](SYSTEMS.md), Kotak ide).
- **Hidup kedua**: tiga tempat simpan dan kapal warisan ([VARIETY.md](VARIETY.md) 11h).

## 9. Urutan lama yang sekarang menjadi langkah rinci

Daftar di bawah tetap berlaku **sebagai isi langkah**, tetapi urutan besarnya mengikuti dokumen ini: [PLAN.md](PLAN.md) "Urutan babak" dan 2b2, [BACKBONE.md](BACKBONE.md) 12, [VARIETY.md](VARIETY.md) 11, [BUILDINGS.md](BUILDINGS.md) 8, [CAVE.md](CAVE.md) 10, [SEASONS.md](SEASONS.md) 9, [CUSTOMIZE.md](CUSTOMIZE.md) 11, [FARM.md](FARM.md) 9, [BUILD.md](BUILD.md) 13.

## 10. Risiko terbesar

| Risiko | Penjagaannya |
|---|---|
| **Terlalu lama merencanakan** | Mulai dari tahap A sesudah Ardy berkata "mulai". Titik tinjau besar di akhir C |
| **Gambar sangat banyak**: tiga wilayah baru, Teacup, gua | Satu wilayah tiap tahap; sistem aset di [PLAN.md](PLAN.md) |
| **Tulisan sangat banyak**: ribuan kalimat | Bergelombang, contoh dinilai dulu, diperiksa skrip |
| **HP melambat** | Diukur tiap rilis; penghitung kecepatan sudah ada |
| **Simpanan lama rusak** | Dibuka di tiap rilis |
| **Game makin rumit** | Aturan "satu hal baru tiap dua hari" dan uji pemain baru |
