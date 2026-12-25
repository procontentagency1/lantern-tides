# Sepuluh bangunan dan ruangan custom

24 Desember 2026. **Ardy menyetujui kesepuluh bangunannya** dan meminta semuanya dirinci, sama seru dan sama dalam. Rincian di bawah usulan, dan belum ada yang dibangun kecuali yang bertanda ✅. Alasan memilih sepuluh ini dan perbandingan dengan Stardew: [BUILD.md](BUILD.md), 6a. Angka: `node docs/calc/buildings.js`.

**Semua bangunan punya lima tingkat.** Tiap tingkat menjawab: *apa yang bisa kulakukan besok, yang kemarin tidak bisa?* **Tiap tingkat mulai dari 2 juga membuka satu slot untuk mengubah bagian luarnya:** warna, atap dan cerobong, jendela dan pintu, lalu hiasan khas ([CUSTOMIZE.md](CUSTOMIZE.md) 8b).

## 1. Seberapa besar rumahnya

| Tempat | Sekarang | Paling besar (usulan) |
|---|---|---|
| **Panjang kapal** | 11 petak ✅, bisa sampai 17 dan masih gratis ✅ | 17 petak, diperoleh dua kali |
| **Tinggi di atas air** | Tiga lantai ✅ | Tetap tiga |
| **Di bawah air** | Belum bisa dimasuki | Dua lantai: lambung, lalu ruang laut |
| **Rakit** | Satu ✅ | Tiga |
| **Tinggi rakit** | Satu lantai ✅ | Lantai atas, dan bagian bawahnya di dalam air |

Satu ruangan biasa selebar 5 petak, dan tiap lantai butuh 1 petak untuk tangga. Jadi muatnya:

| Panjang kapal | Ruangan di atas air | Ditambah di bawah air |
|---|---|---|
| 11 petak (awal) | 6 | – |
| 14 petak | 6, dan 3 yang kecil | 3 |
| 17 petak | 9 | 5 |

**Paling banyak 14 ruangan di dalam kapal.** Tujuh dipakai bangunan yang punya keahlian (dapur, bengkel, rumah kaca, ruang peta, kamar tidur, lambung, ruang laut). **Tujuh sisanya milik kamu.** Rumah hewan, kedai, dan kincir ada di rakit.

**Kenapa dibatasi:**
- **Tempat yang sempit membuat pilihan terasa.** Ini aturan pertama kita ([DESIGN.md](DESIGN.md), 1b).
- **Tiga lantai** supaya kapal tetap terlihat seperti kapal, dan pelabuhan di belakangnya tidak tertutup.
- **Layar HP.** Kapal terpanjang dengan tiga rakit sekitar dua kali lebar layar. Lebih dari itu, berjalan pulang ke dapur terasa jauh.
- Lantai kedua di bawah air berbeda dari rancangan lama yang hanya satu. Sebabnya: lambung gelap dan sejuk, sedangkan ruang laut terang dan berjendela.

**Belum diuji:** apakah lima lantai enak dilihat di HP. Kameranya mengikuti orangnya, dan tombol Build menampilkan semuanya.

## 2. Ruangan custom

Permintaan Ardy: kotak kosong yang isinya terserah pemain, di samping bangunan jadi.

**Boleh ditaruh di tiga tempat,** dan tempatnya memberi rasa yang berbeda:

| | Di kapal: **kabin** | Di rakit: **gubuk** | Di bawah air: **bilik** |
|---|---|---|---|
| Rasanya | Hangat | Terang, dekat kebun | Sejuk, atau berjendela laut |
| Paling enak untuk | Tempat tinggal, ruang tamu, kamar kucing | Pabrik kecil yang disambung talang | Rak keju, kamar tidur di samping ikan |

**Ditingkatkan sesukamu.** Semuanya gerakan yang dikenal dari dunia nyata, jadi tetap ada, tetapi **dibuka satu per satu** (Ardy, 24 Desember 2026): melebarkan dulu, lalu menyatukan, lantai setengah, dinding kaca, dan terakhir lubang talang, saat talang sudah dikenal.

| Tambahan | Yang jadi bisa |
|---|---|
| **Dilebarkan** | Kecil (3 petak), biasa (5), besar (8) |
| **Disatukan** | Buka dinding ke ruangan sebelah, atau lantai ke ruangan di atasnya |
| **Lantai setengah** | Dua lapis di satu ruangan: mesin di bawah, ranjang di atas |
| **Dinding kaca** | Terang seperti rumah kaca kecil, atau memandang laut |
| **Lubang talang** | Barang masuk dari luar dan keluar lagi. **Ruangannya menjadi bagian dari rangkaian** |

**Isinya bebas:** mesin, peti, bak, perabot, ranjang tamu, hewan peliharaan. **Batasnya satu:** keahlian khusus tetap milik bangunannya, jadi memasak tetap di dapur.

- Diberi nama dan papan sendiri.
- Susunannya bisa disimpan dan dipasang lagi.
- **Contoh yang bisa lahir:** pabrik selai tiga lapis; kamar musik penuh lonceng; asrama untuk teman yang menginap; ruang pamer ikan; ruangan kosong dengan satu kursi menghadap laut.
- Yang pertama 500 koin, berikutnya makin mahal (900, 1.300, 1.700).
- Gudang di simpanan lama otomatis menjadi ruangan custom kecil, dengan semua isinya.

## 3. Di kapal

### Dapur: memasak

**Tiap hari:** panen dan ikan masuk, makanan keluar. Makanan memberi tenaga, hati, dan koin.

| | Yang terasa merepotkan | Yang terbuka |
|---|---|---|
| **1** ✅ | – | Satu panci: sup dan salad |
| **2** ✅ | Tepung menganggur | Oven: roti dan pai |
| **3** | Bolak-balik ke peti, menunggu satu panci | Dua panci, dan bahan diambil dari semua peti. Sebelumnya hanya dari tas dan kulkas ([SYSTEMS.md](SYSTEMS.md) 7a) |
| **4** | Orang terus meminta sup yang sama | Satu resep jalan sendiri tiap pagi, diisi talang |
| **5** | Masakanmu dikenal, tetapi hanya dimakan sendiri-sendiri | **Makan malam pelabuhan:** kamu memilih menunya, warga datang ke geladak |

**Yang membuatnya dalam:** resep didapat dari orang. Tiap warga punya satu resep keluarga, dan memberikannya saat sudah dekat. Kamu juga boleh **mencampur tanpa resep**; yang cocok menjadi hidangan baru di bukumu.
**Tangan atau mesin:** masakan tangan lebih enak dan lebih disukai sebagai hadiah. Panci otomatis menang jumlah.

### Bengkel: membuat alat dan mesin

**Tiap hari:** barang lama dari laut dibongkar, dan kamu melihat isinya.

| | Yang terasa merepotkan | Yang terbuka |
|---|---|---|
| **1** ✅ | – | Perabot kayu ✅, talang bambu |
| **2** | Talang bambu tidak bisa bercabang | Pipa tembaga, stoples berikutnya dan isinya lima ([SYSTEMS.md](SYSTEMS.md) 7) |
| **3** | Wol dan panen mahal dijual mentah | Alat tenun, pemeras, pengering |
| **4** | Rangkaianmu mencampur semua barang | Mesin pintar: penyaring, jungkat-jungkit, pemetik |
| **5** | Ada tempat dangkal yang tidak bisa dimasuki kapal | **Perahu kecil** yang kamu susun sendiri: badan, layar, warna |

**Yang membuatnya dalam:** tiap barang lama bisa dibongkar jadi bahan, **diperbaiki** jadi barang utuh, atau disimpan untuk ruang peta. Tiga jawaban, dan semuanya benar.

### Rumah kaca: menanam di musim apa pun

**Tiap hari:** enam bak ✅ yang tidak peduli musim, di lantai paling atas.

| | Yang terasa merepotkan | Yang terbuka |
|---|---|---|
| **1** ✅ | – | Enam bak, musim apa pun |
| **2** | Selalu membeli benih | Pembuat benih: satu panen menjadi benihnya |
| **3** | Benih dari pulau jauh mati di sini | Sudut hangat dan sudut sejuk: tanaman langka bisa hidup |
| **4** | Bungamu sama dengan bunga semua orang | Menyilangkan dua bunga: warna dan bentuk anaknya ditebak dari induknya |
| **5** | Bungamu hanya kamu yang melihat | **Bunga baru dengan nama pilihanmu**, ditanam di alun-alun, dan warga menyebut namanya |

**Yang membuatnya dalam:** kebun di rakit menang jumlah, rumah kaca menang **kelangkaan**. Sekitar tiga puluh bunga bisa lahir dari enam bunga awal, dan sebagian hanya diketahui kalau dicoba.

### Ruang peta: membuka tempat baru

Dulu perpustakaan. Buku-bukunya ✅ tetap ada.

**Tiap hari:** satu potongan, satu petunjuk, satu alasan untuk berlayar.

| | Yang terasa merepotkan | Yang terbuka |
|---|---|---|
| **1** ✅ | – | Peta laut dan buku |
| **2** | Botol berisi peta sobek menumpuk | Menyatukan potongan: pulau kecil tersembunyi |
| **3** | Tidak tahu besok sebaiknya ke mana | Teropong: cuaca besok, dan apa yang lewat malam ini |
| **4** | Tiap perjalanan hanya satu tujuan | **Rute buatanmu:** beberapa tujuan sekali jalan, mengikuti arus |
| **5** | Masih ada bagian peta yang putih | Peta utuh: perairan rahasia, dan jalan pintas antarkota |

**Yang membuatnya dalam:** petunjuk tidak pernah menyebut tempatnya. Ia menggambar bentuk batu atau arah bayangan, dan kamu yang mengenalinya. Potongannya datang dari pembeli di kedai, botol, dan bongkaran bengkel.

### Kamar tidur: menentukan besok

**Tiap hari:** hari ditutup di sini, dan besok dimulai dari sini.

| | Yang terasa merepotkan | Yang terbuka |
|---|---|---|
| **1** ✅ | – | Ranjang, laci, baju |
| **2** | Tenaga habis sebelum sore | Bak mandi: sekali sehari, segar lagi |
| **3** | Hujan, batu licin, dan air dingin memperlambatmu | **Baju kerja:** jas hujan, sepatu karang, baju selam. Pilih malam ini untuk besok |
| **4** | Teman selalu pulang sebelum malam | Kamar untuk berdua: teman menginap, dan nanti pasangan (2c) |
| **5** | Terlalu banyak pekerjaan kecil di pagi hari | **Pagi bersama:** sarapan semeja, lalu tiap penghuni memilih satu pekerjaan untuk membantumu |

**Yang membuatnya dalam:** satu-satunya bangunan yang mengubah **kamu**, bukan barangmu. Tiap malam ada satu pertanyaan kecil: besok mau jadi hari apa?

## 4. Di rakit

### Rumah hewan: memelihara hewan darat

**Tiap hari:** satu sentuhan untuk tiap hewan ✅, sekitar sepuluh detik, dan telur yang disembunyikan ✅.

| | Yang terasa merepotkan | Yang terbuka |
|---|---|---|
| **1** ✅ | – | Puffhen, telur, custard |
| **2** | Resep meminta susu | Lantai dua: kambing, dengan tanjakan kayu di luar |
| **3** | Siput laut lewat saat hujan, tetapi tidak pernah tinggal | Taman lumut: siput datang sendiri. Sabun |
| **4** | Kainmu selalu beli | Loteng: kelinci. Wol, lalu kain |
| **5** | Semua Puffhen berwarna sama | **Ruang anak:** warna baru, yang kamu beri nama. Boleh dititipkan ke keluarga di kota, dan kamu melihatnya di sana |

**Yang membuatnya dalam:** tiap hewan punya sifat dan **permintaan**. Kambing penakut minta tempat yang tidak menghadap laut. Sesudah dipenuhi, ia memberi sesuatu yang belum pernah ia berikan.
**Bentuknya:** tumbuh ke atas, jadi terlihat dari jauh.

### Kedai: menjual langsung kepada orang

**Sesekali, kalau kamu mau:** buka saat berlabuh, paling lama dua menit. Peti kirim ✅ tetap ada untuk yang tidak suka berjualan.

| | Yang terasa merepotkan | Yang terbuka |
|---|---|---|
| **1** | Harga di peti selalu sama | Meja lipat: tiga barang, harga lebih baik, dan kamu melihat siapa yang membeli |
| **2** | Orang bertanya barang yang tidak kamu bawa | Atap dan rak enam barang. **Pesanan untuk besok** |
| **3** | Barang yang laku di satu kota tidak laku di kota lain | Selera tiap pelabuhan terbaca: **satu papan di tiap dermaga** menulis satu barang yang dicari. Berlayar membawa barang yang tepat |
| **4** | Kalau berjualan, kamu tidak bisa memancing | **Pegawai** menjaga kedai selagi kamu pergi, dan Nell menyimpan kabar untukmu ([SYSTEMS.md](SYSTEMS.md) 7b) |
| **5** | Pasar bulan purnama hanya sekali seminggu | **Pasar malam di geladakmu:** pedagang lain menyewa tempat, dan kamu yang menata lapaknya |

**Yang membuatnya dalam:** barang yang kamu pajang di depan mengundang orang yang berbeda. Bunga memanggil Marisol, ikan asap memanggil nelayan. Pembeli membawa kabar dan potongan peta.
**Batasnya:** pembeli tidak pernah marah, dan barang yang tidak laku kembali ke peti.

## 5. Di dalam air

### Kincir: menggerakkan mesin

Tempatnya di bawah rakit.

**Tiap hari:** ia berputar sendiri. Kamu yang memutuskan tenaganya untuk apa.

| | Yang terasa merepotkan | Yang terbuka |
|---|---|---|
| **1** | Menyiram satu-satu | Memompa air ke satu tong: **tiga bak tersiram sendiri**, sisanya masih dengan tangan |
| **2** | Kebun lebih besar daripada airnya, dan hasil bawah rakit diangkat dengan tangan | Tong dan talang boleh ditambah sampai seluruh kebun tersiram. Rantai naik |
| **3** | Tepung selalu beli | Batu giling: tepung dan minyak |
| **4** | Pelan saat berlabuh | Layar angin: tetap kuat walau kapal diam |
| **5** | Semua mesin berjalan bersamaan | **Jam besar:** kamu mengatur apa yang bergerak kapan. Malam hari ia menyalakan semua lampu rumahmu, satu per satu |

**Yang membuatnya dalam:** tenaganya terbatas. Pompa, rantai, dan batu giling berbagi putaran yang sama. Tidak pernah berhenti, hanya lebih pelan.

- **Pembagiannya harus terlihat:** dari poros ada tali ke tiap mesin, dan tali yang berbagi berputar lebih pelan. Tanpa itu pemain hanya melihat semuanya melambat dan tidak tahu kenapa.
- **Tanpa angka** (disetujui Ardy, 25 Desember 2026): kincirnya sendiri berputar lebih berat dan pelan begitu mesin ketiga menyala, dan ringan lagi begitu satu dilepas. Pemain melihat sebab dan akibatnya dalam satu detik, karena perubahannya langsung, bukan besok. Saat mesin baru diseret di Build, putarannya sudah ikut melambat sebagai bayangan.
- **Garis bayangan** menunjukkan ke mana air dan panen akan pergi selama sesuatu diseret, sebelum dilepas ([PLAN.md](PLAN.md), B2a).
- **Tingkat 1 dan 2 tenaganya selalu cukup.** Teka-teki membagi baru datang di tingkat 3, saat memang ada tiga mesin.
- **Kincirnya hanya satu.** Nama kincir angin dan kincir air di dokumen lama berarti bangunan ini (Ardy, 24 Desember 2026).

### Lambung: mematangkan dan mengirim

**Tiap hari:** turun, melihat raknya, mengirim satu peti.

| | Yang terasa merepotkan | Yang terbuka |
|---|---|---|
| **1** | Peti tersebar, lupa apa ada di mana | Dipompa kering, dan semua peti di kapal tersambung |
| **2** | Selai dan keju dijual murah | Rak sejuk: makin lama makin tinggi bintangnya ([SYSTEMS.md](SYSTEMS.md) 5b), warnanya berubah tiap minggu |
| **3** | Mengantar pesanan memakan waktu | Pintu muat: pesanan berangkat sendiri dengan perahu pos |
| **4** | Ikan harus dijual hari itu juga | Ruang es: tetap segar sampai kota lain |
| **5** | Barangmu terkenal, tetapi tanpa nama | **Rumah dagang:** cap buatanmu di tiap peti, dan pelanggan tetap di tiap pelabuhan. Kamu melihat barangmu dipakai di sana |

**Yang membuatnya dalam:** jual sekarang, atau tunggu sampai matang? Raknya terbatas, jadi keju yang ditunggu menghalangi selai berikutnya.

### Ruang laut: memelihara penghuni laut

**Tiap hari:** memberi makan, melihat siapa yang datang, memungut yang mereka tinggalkan.

| | Yang terasa merepotkan | Yang terbuka |
|---|---|---|
| **1** | Ikan cantik selalu berakhir di panci | Kolam kaca: satu jenis ikan tangkapanmu tinggal dan beranak |
| **2** | Laut gelap di malam hari | Lampu dengan warna pilihanmu: tiap warna memanggil makhluk yang berbeda. Telur ikan |
| **3** | Kebun karang hanya terlihat dari balik kaca | Pintu selam: menanam karang sendiri, dan memungut mutiara |
| **4** | Berang-berang yang kamu tolong tidak punya tempat | Celah untuk berenang masuk: berang-berang tinggal, dan membawa hadiah pagi |
| **5** | Yang besar tidak pernah mendekat | **Jendela besar:** manatee, dan yang lewat dari laut dalam. Tiap pelabuhan berbeda |

**Yang membuatnya dalam:** ikannya yang meminta, seperti kolam Stardew. Mulai dari tiga ekor. Saat penuh, mereka meminta karang, lampu, atau teman, lalu kolamnya muat lebih banyak.
**Tetap cozy:** kacanya tidak pecah dan tidak bocor. Ikan yang dipelihara tidak pernah hilang.

## 6. Harga dan waktu (usulan)

**Hari di hitungan bangunan adalah perkiraan, bukan kunci.** Yang membuka tiap tingkat: tingkat sebelumnya, uang, dan bahannya ([BACKBONE.md](BACKBONE.md) 2).

Harga kandang lama di FARM.md dan SYSTEMS.md diganti oleh tabel ini saat dibangun. Oven yang sudah ada tetap dengan harganya sekarang.

| Koin | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| Dapur | ✅ | 450 | 1.100 | 2.400 | 4.800 |
| Bengkel | ✅ | 500 | 1.200 | 2.600 | 4.600 |
| Rumah kaca | ✅ | 700 | 1.400 | 2.800 | 4.600 |
| Ruang peta | ✅ | 500 | 1.200 | 2.500 | 4.400 |
| Kamar tidur | ✅ | 700 | 1.400 | 2.600 | 4.000 |
| Rumah hewan | 350 | 1.000 | 1.200 | 1.700 | 3.400 |
| Kincir | 300 | 600 | 1.300 | 2.600 | 4.200 |
| Lambung | 800 | 1.000 | 1.900 | 2.900 | 4.600 |
| Kedai | 350 | 900 | 1.800 | 3.000 | 4.600 |
| Ruang laut | 1.800 | 2.100 | 2.900 | 3.700 | 5.000 |

Dihitung dengan 55% pendapatan untuk bangunan, dan orang yang membeli **semuanya**:

- 49 pembelian, seluruhnya 103.000 koin, termasuk empat ruangan custom.
- **Ada yang baru paling lama tiap empat hari,** dan bangunan yang sama sekali baru sekitar tiap lima hari.
- Yang terakhir hari 116. **Tahun kita 84 hari**, jadi itu awal tahun kedua (dulu salah ditulis 112). Dihitung ulang dengan musim dingin: 34 tingkat di tahun pertama, dan semua tingkat 5 di tahun kedua ([SEASONS.md](SEASONS.md) 6).

## 6b. Akibatnya untuk barang, bahan, dan ekonomi

Permintaan Ardy, 24 Desember 2026. Dihitung 112 hari, setahun lebih empat minggu dan tanpa musim dingin; uang, bahan, dan waktu pagi sekaligus: `node docs/calc/economy.js`. Dengan musim: [SEASONS.md](SEASONS.md) 6. Semua angkanya perkiraan sebelum dimainkan.

### Uang: satu bahaya besar, sudah ditutup

Harga satu lobak bisa dinaikkan berkali-kali: diperas, lalu dimatangkan di lambung, lalu dijual di kedai. **Kalau semuanya mengalikan tanpa batas, uangnya meledak:**

| | Koin sehari, hari 63 | Hari 112 | Uang menganggur di hari 112 |
|---|---|---|---|
| Semua ditumpuk, tanpa batas | 5.854 | 7.498 | **248 ribu** |
| **Usulan akhir** | 1.824 | 2.535 | 19 ribu |
| Usulan akhir, orang santai | 1.406 | 2.097 | 1 ribu |
| *Sasaran di [FARM.md](FARM.md), petani* | *2.179* | – | |

**Tiga aturan yang menutupnya:**
1. **Pengalinya kecil:** pemeras × 1,6 (dulu 1,9), rak lambung paling banyak × 1,4, kedai + 15%. Kembang kol 260 koin paling tinggi menjadi 670, bukan 1.284.
2. **Tiap langkah punya tempat terbatas.** Mesin, rak, dan meja kedai cepat penuh. Yang tidak muat dijual biasa. Jadi pertanyaannya: *yang mana yang layak ditunggu?*
3. **Pasar tetap kenyang** ✅, seperti pada ikan.
4. **Tiap batas ditunjukkan seperti harga ikan** ([RULES.md](RULES.md) F3).

Dengan itu olahan menjadi 19% pendapatan, kebun 40%, laut 17%, hewan 18%, kedai 6%.

**Sisa masalahnya:** sesudah sekitar hari 84 semua yang besar sudah terbeli, dan koin mulai menumpuk lagi. Jawabannya membangun kota ([SYSTEMS.md](SYSTEMS.md) 7b), yang belum dirancang rinci.

### Waktu pagi: tadinya terlalu penuh

Dengan semua bangunan, urusan rumah memakan **41%** hari. Batas kita 35%. Sesudah diperbaiki paling tinggi 34%, sekitar hari 63, lalu turun ke 28%:
- Kincir tidak hanya menyiram. **Panen yang matang ikut jatuh ke talang** saat tuasnya ditarik, atau sendiri keesokan paginya ([BUILD.md](BUILD.md) 3b).
- Hewan tingkat 4 ke atas makan sendiri. Yang tersisa hanya elusan.

### Bahan: lima di atas tanah

**Diperbarui oleh [CAVE.md](CAVE.md):** mulai tingkat 3 bangunan juga meminta batu, arang, besi, perak, dan permata dari gua, sehingga yang di bawah ini berkurang. Hitungan terbarunya di sana.

| Bahan | Dipakai dalam 112 hari | Keadaannya |
|---|---|---|
| **Driftwood** | sekitar 290 | Longgar. Tetapi bak yang butuh 4 kayu merebutnya dari bangunan selama berminggu-minggu, jadi **bak cukup 2 kayu** |
| **Good log** | 260 | Pas |
| **Tembaga** | 87, sama dengan 348 besi tua | Pas. Inilah alasan mengunjungi bangkai kapal |
| **Sea glass** | 150 | **Yang paling ketat**, untuk rumah kaca dan ruang laut. Shell Islet jadi penting |
| **Kelp** | 98 | Terlalu banyak sisa. Diberi guna: pakan kambing, kompos, tali |

Tiap bangunan meminta campuran yang berbeda, jadi **apa yang ingin kamu bangun menentukan ke mana kamu berlayar**. Rumah kaca: ke Shell Islet. Rumah hewan: menebang di Gullrest. Kincir: mencari bangkai.

### Barang baru, dan barang lama yang tadinya menganggur

**Aturannya: tiap barang punya sedikitnya dua kegunaan selain dijual.** Yang tidak lolos tidak dibuat.

| Barang baru | Dari | Dipakai untuk |
|---|---|---|
| Susu | Kambing | Keju, pai, custard |
| Keju, selai, acar | Lambung, stoples | Makan malam pelabuhan, pesanan, hadiah |
| Tepung ✅, minyak | Batu giling | Roti; lampu dan sabun |
| Lendir, lalu sabun | Siput laut | Bak mandi, hadiah |
| Wol, lalu kain | Kelinci | Baju kerja, layar perahu kecil, tenda kedai |
| Telur ikan | Ruang laut | Masakan, permintaan ikan lain |
| Mutiara, karang | Kebun karang | Lampu, bunga silang, hadiah besar |
| Tembaga | Tobi, 4 besi tua | Pipa, mesin, alat |

Tiga belas barang baru, sekitar seperempat dari yang ada sekarang. Mereka datang bersama bangunannya, jadi paling banyak dua sekaligus.

**Yang tadinya hanya bisa dijual atau dihadiahkan sekarang berguna:**
- **Feather:** bantal untuk kamar berdua, dan pena untuk ruang peta.
- **Golden leaf:** cap rumah dagang.
- **Moondew:** menyilangkan bunga.
- **Clam:** makanan ikan di ruang laut, dan chowder ✅.
- **Posy:** hiasan depan kedai yang memanggil pembeli.

**Tas** ✅ berisi enam belas tempat dan akan terasa sempit. Karena itu semua peti tersambung sudah di lambung tingkat 1, bukan nanti.

### Tingkat yang menunggu sistem lain

| Tingkat | Menunggu |
|---|---|
| Ruang peta 3 (cuaca besok), kamar tidur 3 (baju hujan), rumah hewan 3 (siput saat hujan) | **Cuaca**, dirancang di [SEASONS.md](SEASONS.md) |
| Kamar tidur 4 | Teman menginap, dan 2c |
| Kedai 3, lambung 5, ruang peta 5 | Pelabuhan kedua yang utuh |
| Rumah kaca 5 | Tempat menanam di alun-alun |

**Akibatnya: cuaca naik ke urutan yang lebih awal**, karena tiga bangunan bergantung padanya. Sampai saat itu, siput datang bersama kabut pagi ✅, dan teropong menunjukkan apa yang lewat malam ini saja.

### Yang masih belum dihitung

Tenaga pemain, malam menunggu saat dua bangunan dipesan sekaligus, dan persediaan kayu di Gullrest kalau semua pemain menebang tiap hari. Kecepatan mendapat bahan adalah perkiraan. **Ukurannya baru benar sesudah `node tests/play.js` memainkannya.**

## 7. Yang bisa salah

1. **Terlalu banyak sekaligus.** Bangunan baru dikenalkan satu per satu, oleh orangnya. Yang belum waktunya tidak terlihat.
2. **Urusan pagi menumpuk.** Kebun, hewan, ikan, dan rak bersama-sama paling lama sepertiga hari (dihitung di 6b). Otomatisasi datang sebelum terasa berat.
3. **Kedai menjadi kerja jaga toko.** Kalau Ardy mulai melewatinya, kedai dikecilkan.
4. **Pekerjaannya besar:** sekitar 40 tingkat baru dengan gambar. Dibangun satu bangunan sampai tingkat 3, dinilai, baru yang berikutnya.

## 8. Urutan membangun

Menggantikan urutan di [BUILD.md](BUILD.md), 13.

| | Isinya | Lanjut kalau |
|---|---|---|
| 0 ✅ | Mainan `lab/flow.html` | Ardy: "lumayan seru" |
| 1 | Kebun bebas, lantai atas, tombol Build, **kincir** 1 dan 2, di sandbox | Ia merombaknya sekali lagi tanpa disuruh, dan **satu orang lain paham tanpa dijelaskan** (9) |
| 2 | **Ruangan custom** di rakit, dengan lubang talang | Ia memberinya nama |
| 3 | **Dapur** 3 dan 4, **lambung** 1 dan 2 | Ia ragu sejenak: jual sekarang atau tunggu? |
| 4 | **Kedai** 1 dan 2, **ruang peta** 2 | Ia berlayar karena sebuah potongan peta |
| 5 | **Cuaca** ([SEASONS.md](SEASONS.md) 9): hujan, lalu angin dan kabut | Tiga bangunan menunggunya (6b) |
| 6 | **Ruang laut** 1 dan 2 | Ia turun hanya untuk melihat |
| 7 | **Gua Dalam**, 10 lantai pertama, menurut [CAVE.md](CAVE.md) 10. Boleh maju kalau rumahnya sudah enak | "Satu lantai lagi" |
| 8 | Tingkat 3 semua bangunan, lalu 4 dan 5 bersama bahan dari gua | – |

## 9. Nagih, intuitif, dan dalam: dibandingkan jujur dengan Stardew

Permintaan Ardy, 24 Desember 2026. **Yang dibandingkan seluruh rencana terbaru kita**, bukan game yang sekarang: bangunan di sini, dan gua, menyelam, wilayah, serta orang di [DESIGN.md](DESIGN.md). Versi pertama bab ini lupa Gua Dalam; Ardy membetulkannya hari itu juga. **Penilaian ini pendapat perancangnya**, dan baru terbukti kalau dimainkan.

| | Rencana kita dibanding Stardew | Sebabnya |
|---|---|---|
| **Nagih** | **Bisa setara** | Selalu ada yang hampir terbeli, setiap malam ada yang ditunggu, dan guanya bisa memberi "satu lantai lagi" ([CAVE.md](CAVE.md)) |
| **Intuitif** | **Belum setara** | Aturannya mudah ditebak, tetapi jenis hal yang harus dipahami lebih banyak |
| **Dalam: rumah dan kebun** | **Bisa melebihi** | Semua bangunan tumbuh, saling memberi, dan bisa dirangkai |
| **Dalam: petualangan** | **Bisa setara dalam rasa.** Lebih beragam, tetapi lebih pendek | Gua kering, gua terendam, menyelam, dan lima wilayah; gua jalan kakinya seperenam lantai mereka |
| **Banyaknya isi** | Di bawah, dan tidak dikejar | Kita kaya dari hubungan antarbarang |

### Petualangan: tambang Stardew dan rencana kita

| | [Tambang Stardew](https://stardewvalleywiki.com/The_Mines) | Rencana kita |
|---|---|---|
| Kedalaman | 120 lantai, tiga suasana | Gua Dalam 20 lantai jalan kaki, lalu The Deep yang tanpa dasar dengan kapal selam Teacup |
| Titik lanjut | Tiap 5 lantai | Tiap 5 lantai |
| Hadiah besar | Lantai hadiah tiap 10 | Bos tiap 10 |
| Kalau kalah | Kehilangan koin, dan bisa kehilangan barang | Bangun di kapal, **semua barang tetap ada** |
| Selain gua | Skull Cavern: tanpa dasar, selalu mulai dari atas | Menyelam bebas, bangkai kapal, dan lima wilayah dengan 20 tempat |
| Turunnya | **Tangganya tersembunyi:** pecahkan batu atau kalahkan makhluk sampai muncul | **Air tahu jalannya:** batu basah, lumut, dan tetesan menunjukkan sumbatnya |
| Bahan | Tembaga, besi, emas, arang, batu, permata | Tembaga, besi, perak, arang, batu, permata |

**Dua lubang yang ditemukan di sini sudah ditutup di rencana guanya, [CAVE.md](CAVE.md):** jalan turun dicari dengan membaca air, dan bangunan tingkat 3 sampai 5 meminta bahan gua.

### Kenapa belum seintuitif Stardew

1. **Stardew hanya punya satu dataran.** Kita punya atas, bawah, dan dalam air, dengan aturan jatuh dan mengapung.
2. **Ladang sudah dikenal semua orang.** Rumah perahu dengan kincir dan talang belum.
3. **Terlalu banyak hal baru sekaligus.** Jadwal pertama menaruh kincir, oven, rumah hewan, dan kedai di minggu kedua.
4. **Tiga pintu untuk mendapatkan sesuatu:** toko, bengkel, dan Tobi. Pemain bisa bingung harus ke mana.

**Yang sudah lebih mudah daripada Stardew:** alat terpilih sendiri ✅, memindah barang gratis dan bisa diurungkan, dan jalannya air serta barang terlihat, jadi kesalahan ketahuan dengan melihat.

### Perbaikannya

| | Perbaikan |
|---|---|
| 1 | **Satu bangunan baru tiap sekitar lima hari:** kincir (8), rumah hewan dengan Puffhen (10), lambung (20), kedai (24), ruangan custom (31), ruang laut (46). Hari-hari musim semi mengikuti kalender di [BACKBONE.md](BACKBONE.md) 2 |
| 2 | **Satu kalimat untuk tiga pintu.** Toko menjual benih dan barang jadi. Bengkel membuat yang kamu **taruh**. Tobi mengerjakan yang **menempel** pada rumah |
| 3 | **Dua gerakan untuk semuanya:** seret untuk menaruh, ketuk untuk memakai. Sama di kebun, di ruangan, dan di bawah air |
| 4 | **Satu bentuk kartu** untuk semua upgrade: gambarnya nanti, butuh apa, cari di mana |
| 5 | **Aturan yang lebih rumit disembunyikan sampai dibutuhkan:** tenaga kincir yang terbagi baru terasa di tingkat 3, warna lampu di ruang laut 2, selera pelabuhan di kedai 3 |
| 6 | **Satu benda, satu pelajaran.** Kincir pertama datang bersama satu tong dan tiga talang, cukup untuk tiga bak. Tidak ada halaman petunjuk |

### Supaya lebih nagih

| | Yang ditambah |
|---|---|
| 1 | **Pandangan sebelum tidur:** saat ia berbaring, kamera menyusuri rumah selama tiga detik dan berhenti di yang siap besok: bak yang kuncup, rak yang hampir matang, terpal Tobi. Bisa dilewati. Aturan lama kita, tiga hal menunggu setiap malam ([DESIGN.md](DESIGN.md) 2), jadi **terlihat** |
| 2 | **Kejutan dari bangunannya:** telur dengan warna aneh, bunga silang yang tidak diduga, tamu tak dikenal di jendela ruang laut. Sekitar sekali tiap tiga hari, tidak pernah dijanjikan |
| 3 | **Yang berikutnya selalu terlihat:** tepat satu bayangan samar di tiap bangunan |

**Yang tidak bisa diberikan bangunan** adalah rasa bertualang. Itu tugas Gua Dalam, menyelam, dan wilayah baru.

### Cara membuktikan intuitif

Berikan HP kepada seseorang yang belum pernah melihat game ini, tanpa penjelasan. Tiga tugas, dan catat di mana ia berhenti:
1. Buat satu bak tersiram sendiri.
2. Buat hasil panennya sampai ke peti.
3. Pindahkan semuanya sedikit ke kanan.

**Lulus** kalau ketiganya selesai dalam lima menit tanpa bertanya. Mainan `lab/flow.html` sudah bisa dipakai untuk dua yang pertama.
