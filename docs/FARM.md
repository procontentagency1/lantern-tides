# Kebun, ternak, dan rakit

> **Sudah berubah:** Puffhen dan kandangnya 350 koin (250 dan 100), diputuskan di [ECONOMY.md](ECONOMY.md) 3.2; angka 600 di bawah angka lama. **Masih usulan** ([BACKBONE.md](BACKBONE.md)): rakit kedua 1.200 koin ditambah tembaga dan kayu, Refit Tembaga dibagi jadi mesin 1.500 dan merombak kapal 2.400.

23 Desember 2026, atas permintaan Ardy: lebih logis, lebih seimbang, dan tetap seru, karena bagian inilah yang paling membuat Stardew nagih. **Rancangan. Yang sudah ada di game hanya enam bak dan tiga tanaman.** Kalau angkanya berbeda dengan berkas lain, berkas ini yang berlaku. Hitungannya: `node docs/calc/farm.js`.

## 1. Yang tidak beres sekarang

| Masalah | Angkanya |
|---|---|
| Memancing jauh mengalahkan kebun, **di game yang sekarang** | Tenaga sehari jadi 30 ikan: sekitar 600 koin di pelabuhan, sampai 1.900 di laut lepas malam hari. Enam bak: 26–30 koin sehari |
| Satu bak besar hanya berisi satu radish | Panen terasa pelit |
| Tanaman lama kalah dari yang cepat | Coral cauliflower 11 hari menghasilkan lebih sedikit per hari daripada potato |
| Jeda ternak panjang | 22 hari antara Puffhen dan kambing |
| Alat penyiram menunggu pandai besi (babak 4), padahal ladang datang di babak 2 | Ladang kedua jadi beban |

## 2. Tugas tiap kegiatan

Tidak ada yang selalu paling untung. Masing-masing unggul di satu hal:

| | Unggulnya | Bayarannya |
|---|---|---|
| **Memancing** | Uang **hari ini**, tanpa modal | Paling banyak memakan tenaga dan waktu, tidak bertambah sendiri |
| **Kebun** | Paling banyak hasil **per tenaga**, dan membesar terus | Menunggu, dan mengikuti musim |
| **Ternak** | Datang **tiap pagi**, juga di musim dingin | Modal besar, balik setelah 9–18 hari |
| **Pohon buah** | Hampir tanpa kerja | Hasilnya kecil |

## 3. Memancing diseimbangkan

- **5 tenaga per ikan**, bukan 2. Sehari penuh menjadi sekitar 12 ikan, dan tiap ikan lebih berarti.
- **Pasar suka yang segar:** lima ekor pertama dari tiap jenis dalam sehari berharga penuh, sisanya setengah. Berlaku di warung dan di peti kirim. Marisol mengatakannya sebelum pemain menjual, jadi tidak pernah mengejutkan.
- **Joran lama Kakek jarang memikat tiga ikan besar** (0,3 kali). Joran Pell, 400 koin, mengembalikan peluang penuhnya. Ini memberi alasan kuat membeli joran. Kalau percobaan di bawah air lulus ([PLAN.md](PLAN.md), 2a+f), peluang ini diganti kedalaman: joran Pell mencapai lapisan gelap.
- Hasilnya: 230–380 koin sehari penuh dengan joran lama, sampai sekitar 740 dengan joran Pell di laut malam.
- Sayur tidak terkena aturan pasar *(diganti: 12 sejenis sehari dibayar penuh, [ECONOMY.md](ECONOMY.md) 4)*, karena benihnya sudah dibayar. Buku ikan dan koin pemain lama tidak berubah.

## 4. Kebun

**Isi satu bak:** sayur dan bunga **2**, kacang dan beri **3** tiap petik, tanaman besar **1** tetapi mahal.

| Musim | Untung bersih satu bak sehari | Yang langka |
|---|---|---|
| Semi | 12–17 | Pearlberry 27 |
| Panas | 15–19 | – |
| Gugur | 16–23 | Pearl artichoke 30 |

Karena bedanya kecil, memilih benih kembali soal **alasan khususnya** ([SYSTEMS.md](SYSTEMS.md) bagian 6): untuk siapa, jadi apa, dan kapan matang. Yang cepat sedikit lebih murah, yang lama sedikit lebih untung.

**Tenaga:** menyiram dan menanam tetap 1. **Corong lebar** dari Tobi (150 koin, mulai hari ke-6, sehari setelah ladang pertama) menyiram tiga bak dengan satu tenaga. Tidak perlu menunggu pandai besi. Hujan menyiram semuanya.

**Yang membuat besok ditunggu:**

| Hal | Caranya |
|---|---|
| **Selalu ada yang matang** | Hanya potato: 3 pagi panen dari 21. Tiga tanaman sekarang: 10. Delapan tanaman: 15. Papan Marisol memberi tiap benih tanda "ripe on day 18" |
| **Panen satu baris** | Tahan dan berjalan: tiap petikan melompat ke tas dengan nada yang naik |
| **Raksasa** | Tiga bak sejenis berdampingan (cauliflower, sunmelon, pumpkin): peluang satu dari empat tiap malam saat matang. Isinya lima, dan bisa dipotret untuk Logbook |
| **Moonlit** | Yang matang saat purnama kadang berkilau: harga dua kali, dan hadiah yang disukai semua orang |
| **Benih misteri** ✅ | Terbawa angin, ditangkap dengan melompat (`js/leap.js`). Baru ketahuan isinya setelah bertunas; satu dari delapan adalah mutiara beri, yang tidak dijual siapa pun |
| **Rekor** | Halaman panen di Logbook, seperti buku ikan: jenis, jumlah, yang terbesar |
| **Kompos, tiga pilihan** | Bintang lebih tinggi, tumbuh lebih cepat, atau tetap basah dua hari. Satu per bak |
| **Pergantian musim** ([SEASONS.md](SEASONS.md)) | Hari ke-21 ladang berganti. Benih yang tidak sempat matang diberi tahu sebelum dibeli |

**Tidak ada hukuman:** yang lupa disiram hanya menunggu. Camar tidak pernah mencuri panen.

## 5. Ternak

| Hari | Hewan | Rumah + seekor | Hasil bersih seekor sehari | Tentangnya |
|---|---|---|---|---|
| **10** | **Puffhen** | Kandang 250 dan 6 kayu, ayam pertama 100 (harga kenalan dari Mira). Berikutnya 250 | 78, custard | Menyembunyikan telurnya, tiap pagi di tempat lain |
| **18** | **Siput laut** | 800, siputnya datang saat hujan | 51, sabun | Wangi sabun mengikuti bunga yang kamu tanam |
| **28** | **Kambing** | 1.500 + 600 | 90, keju | Memanjat, diperah mengikuti irama |
| **38** | **Berang-berang** | Kolam 1.800, setelah ditolong dari jaring | 85, kerang dan kadang mutiara | Bermain lempar-tangkap |
| **48** | **Kelinci** | 1.600 + 600 | 97, kain | Warna kain dari sayurmu |
| **62** | **Manatee** | Padang lamun 2.400, lalu datang sendiri | 90, pakan dan kompos | Bagian di sebelahnya lebih subur |

- **Puffhen sudah dibangun (2a+c2)**, dari hari ke-8; angka dan bedanya di [PLAN.md](PLAN.md). Kandangnya datang bersama pengaduk.
- **Tidak pernah lebih dari 14 hari tanpa hewan baru.** Puffhen emas tetap kejutan yang sangat jarang.
- **Urutannya selalu sama, seperti di Stardew:** bangun rumahnya di Tobi (koin dan kayu, jadi besok pagi), beli hewannya dari Mira, beri nama, rawat, olah hasilnya.
- **Saat membeli, pilih satu dari tiga** dengan warna berbeda. Ayam pertama didiskon dari 250 jadi 100, sekali saja: *"First one's always special. Pay me what you can."*
- **Siput, berang-berang, dan manatee tidak dibeli.** Bangun tempatnya, lalu mereka datang lewat kejadian.
- **Seekor dulu, lalu dua:** memperbesar rumah 500 koin, ditambah hewan keduanya.
- **Mesin pertamanya datang bersama rumahnya**, jadi tidak ada telur yang menunggu pengaduk. Keahlian membuka mesin kedua dan resep lain.
- **Hati lima tingkat:** dielus tiap pagi. Hati menaikkan bintang hasilnya, membuka satu tingkah baru, dan di hati penuh memberi hasil besar.
- **Sifat:** manja, pemalu, usil, atau rakus. Yang terlihat hanya tingkahnya, hasilnya sama.
- Yang tidak diurus hanya tidak menghasilkan besok. Tidak ada yang sakit, mati, atau kabur.

## 6. Rakit: pilihan, bukan daftar belanja

**Dilanjutkan di [FIELD.md](FIELD.md)** (24 Desember 2026): tujuh jenis tempat, sepuluh pasangan, tiga tingkat, tanaman yang akur, dan bermalam. Kalau berbeda dengan di bawah, berkas itu yang benar. Harga di sini tetap berlaku.

**Tiga bagian**, disambung seperti gerbong di belakang kapal: hari ke-5 (rakit Kakek, gratis), 24 (2.800), dan 55 (6.500). Rakit keempat hanya untuk akhir permainan, dan dirancang nanti setelah yang ini jadi.

**Dikenalkan secepatnya**, karena mulai bertani dan beternak adalah bagian yang paling disukai Ardy di Stardew:

| Hari | Yang terjadi |
|---|---|
| **1** | Rumah kaca, enam bak: menanam pertama, seperti sekarang. **Rakit Kakek sudah terikat di samping kapal**, setengah tenggelam dan berantakan, dan boleh mulai dibersihkan. Di atasnya masih tumbuh kacang liar |
| **4** | Kapak dari Gullrest: kayu pertamanya untuk rakit |
| **5** | Tobi menyambungnya semalam. Sisa kotorannya dibereskan Tobi, dan kacang liarnya memberi tiga benih sea pea |
| **6** | Corong lebar dijual |
| **9** | Kandang pertama dari Tobi, lalu Puffhen pertama dibeli dari Mira dengan diskon |

Harinya paling cepat, bukan batas. Pemain yang lambat mendapatkannya dengan urutan yang sama, dan simpanan lama menemukan rakitnya, masih berantakan, di pagi berikutnya.

### Rakit terbengkalai: tangan selalu punya kerjaan

Disetujui Ardy, 23 Desember 2026. Hal baru di minggu pertama sudah cukup; yang kurang adalah kesibukan kecil di sela-selanya.

| Yang dibersihkan | Jadi apa |
|---|---|
| **Rumput laut liar** | Kelp, kadang benih |
| **Papan lapuk** | Kayu |
| **Teritip dan kerang** | Kerang, kadang mutiara kecil |
| **Jaring kusut** | Tali, logam, kadang barang Kakek |
| **Peti tertutup lumut** | Satu kejutan |

- Usulan: sekitar 24 gumpalan, satu tenaga tiap gumpalan, sekitar enam sehari. Satu ketukan satu hasil, dengan suara dan serpihannya sendiri.
- **Perubahannya terlihat:** tiap gumpalan yang hilang menampakkan papan bersih, dan rakitnya makin terangkat. Hari ke-1 rongsokan, hari ke-5 ladang sendiri.
- Tidak diajarkan dan tidak wajib. Yang tersisa di hari ke-5 dibereskan Tobi, dan bahannya tetap diberikan.
- Kayunya dihitung bersama dapur dan perbaikan rakit, supaya kapak di hari ke-4 tetap perlu.
- **Yang harus dilukis:** rakit rusak, setengah bersih, dan jadi, ditambah lima jenis gumpalan.

Tiap bagian punya tiga tempat di geladak, satu di garis air, satu di bawah air.

| Satu tempat di geladak | Koin sehari | Detik sehari | Modal | Kembali |
|---|---|---|---|---|
| Ladang, 8 bak | 141 | 22 | 900 | 7 hari |
| Puffhen, 2 ekor | 156 | 28 | 1.350 | 9 hari |
| Siput, 2 ekor | 102 | 18 | 1.300 | 13 hari |
| Kambing, 2 ekor | 180 | 30 | 3.200 | 18 hari |
| Kelinci, 2 ekor | 194 | 26 | 3.300 | 18 hari |
| Pohon buah | 60 | 5 | 900 | 15 hari |

Ladang cepat kembali tetapi **tidur di musim dingin**. Ternak mahal tetapi menghasilkan sepanjang tahun. Pohon untuk yang malas mengurus. Itulah pilihannya.

- **Ladang bertambah pelan:** hari 5, 16 (900), 42 (1.400), 58 (1.800). Penyiram ladang menyusul di hari 34 dan 52, supaya pekerjaan pagi tidak ikut membengkak.
- ~~**Bertetangga saling membantu**~~ *(ditolak Ardy, [RULES.md](RULES.md) D7)*, paling banyak satu bonus tiap tempat dan selalu terlihat: ladang di sebelah siput (bunga jadi wangi), pohon di sebelah kandang (teduh, hati naik lebih cepat), rumput laut di bawah kambing (pakan terisi sendiri).
- **Di HP:** cubit untuk melihat kapal dan semua rakit sekaligus; batas zoom out dilonggarkan. Saat jauh, yang siap dipanen diberi tanda. Mengetuk satu ladang membuatnya berlari ke sana dan kameranya mendekat.
- **Alat selalu datang sebelum pekerjaannya membengkak.** Itulah yang membuat ladang luas di Stardew tetap menyenangkan.
- Menukar dan memindahkan selalu gratis. Hewannya ikut pindah.

## 7. Hasil hitungan setahun

| Cara main | Hari 7 | Hari 21 | Hari 42 | Hari 63 | Setahun |
|---|---|---|---|---|---|
| **Petani** | 235 | 595 | 1.416 | 2.179 | 107 ribu |
| **Peternak** | 235 | 643 | 1.438 | 2.060 | 107 ribu |
| **Nelayan** | 381 | 798 | 1.248 | 1.558 | 100 ribu |
| **Campuran** | 319 | 753 | 1.621 | 2.302 | 124 ribu |
| *Sasaran Halcyon* | *150* | *600* | *1.400* | *2.600* | |

- Nelayan unggul di awal, petani dan peternak menyusul, dan yang mencoba semuanya sedikit lebih kaya. Itu disengaja.
- Pekerjaan rutin paling lama 29% dari sehari. Batasnya 35%.
- Pemain campuran mendapat hal baru di kebun atau rakit paling lama tiap 8 hari, belum termasuk upgrade kapal dan alat.

**Yang belum pasti:** detik per pekerjaan, porsi waktu, dan harga ikan musim berikutnya adalah perkiraan. Isi garis air dan tiram, rumput laut, serta kolam ikan belum dihitung. Sesudah hari ke-7 pun baru di atas kertas: angkanya disetel lagi setelah Ardy bermain.

### Dimainkan sungguhan, 24 Desember 2026

`node tests/play.js` memainkan game aslinya selama 28 hari dengan lima gaya. Satu kali jalan tiap gaya; angkanya bergeser tiap kali karena game-nya memakai keberuntungan.

| Gaya | Koin hari 7 | Hari 14 | Hari 21 | Hari 28 | Pendapatan sehari |
|---|---|---|---|---|---|
| Santai (sering tidur jam 9 pagi, tidak ke mana-mana) | 57 | 616 | 3.233 | 6.107 | 306 |
| Grower | 187 | 1.093 | 4.907 | 9.086 | 422 |
| Trader | 159 | 2.697 | 7.545 | 12.606 | 548 |
| Angler | 390 | 2.881 | 8.228 | 13.224 | 568 |
| Cook | 628 | 2.304 | 8.557 | 14.065 | 640 |

- **Dua minggu pertama pas.** Koin selalu ada tujuannya, dan hampir setiap dua atau tiga hari ada yang terbeli.
- **Sesudah sekitar hari 14 uang menumpuk.** Sebab utamanya: barang besar berikutnya di tabel "Impian" (lambung, rakit kedua, Refit) belum dibangun. Yang tersisa hanya 20 perabot, 4.720 koin semuanya.
- **Sea pea terlalu kuat:** sekitar seperlima sampai setengah pendapatan semua gaya. Sekali tanam, enam kali panen.
- **Cook sekitar setengah kali lebih banyak dari Grower.** Batas di [DESIGN.md](DESIGN.md) seperlima.
- Tidak ada permainan yang macet, dan simpanan yang dibuka lagi selalu sama.
- **Batas simulasinya:** pemain otomatis tidak membeli perabot, tidak bersantai, dan memilih yang paling untung. Pemain sungguhan lebih miskin. Golden leaf dan pearlberry belum pernah ia pegang, karena ia belum memakai kucing untuk mencari dan belum ikut lomba mancing; itu bukan bukti barangnya mustahil.

Harga belum diubah. Arahnya menunggu keputusan Ardy.

## 8. Uang tidak boleh terlalu mudah, dan selalu ada gunanya

Aturan Ardy, 23 Desember 2026. Berlaku untuk semua sumber uang, termasuk warung dan kru.

**Harga diukur dengan hari kerja**, yaitu pendapatan sehari pemain campuran pada saat barangnya terbuka:

| Ukuran | Contoh | Harganya |
|---|---|---|
| **Kecil** | Benih, umpan, perabot, topi | Kurang dari sehari |
| **Sedang** | Alat, level ruangan, kandang, mesin | 1–3 hari |
| **Besar** | Rakit, lambung, Refit | 3–6 hari |
| **Impian** | Enam impian rumah ([ECONOMY.md](ECONOMY.md) 5) | 7 hari atau lebih, boleh dicicil |

1. **Selalu ada satu dari tiap ukuran yang terlihat dan belum terbeli.** Kalau yang terakhir terbeli, yang berikutnya sudah terbuka.
2. **Tidak semuanya terbeli di tahun pertama.** Digabung dengan level ruangan (harganya masih usulan): 58 barang, sekitar 132 ribu, sedangkan pendapatan sekitar 122 ribu. Simulasinya (`docs/calc/economy.js`): santai membeli 44 dari 58, campuran 52, rajin 56, tidak pernah lebih dari 3 hari tanpa pembelian, dan uang menganggur paling banyak 5 hari kerja. Bahan, perabot satu per satu, dan proyek kota belum dihitung.
3. **Setelah tahun pertama** tujuannya impian rumah ([ECONOMY.md](ECONOMY.md) 5), gaya kapal, dan koleksi, yang terus ditambah lewat data.
4. **Tidak ada jalan pintas:** satu kegiatan tidak boleh menghasilkan lebih dari sekitar satu setengah kali kegiatan lain dengan waktu yang sama, dan tidak ada lingkaran beli lalu jual yang untung.
5. **Bahan ikut menahan.** Yang sedang dan besar juga butuh kayu, logam, atau hasil olahan, jadi koin saja tidak cukup.
6. **Kalau ternyata terlalu mudah,** tambah barang yang diinginkan dulu, lalu harga barang yang belum terbuka. Uang dan barang milik pemain tidak pernah dikurangi, dan harga tidak naik diam-diam karena pemain kaya.

### Impian: tujuan uang yang besar

Permintaan Ardy: walau banyak yang bisa dibeli, selalu ada yang besar untuk ditabung. Kira-kira satu tiap dua sampai tiga minggu.

| Terbuka | Impian | Harga | Yang berubah selamanya |
|---|---|---|---|
| Hari 11 | **Lambung pertama** | 500, sengaja murah | Tempat untuk ruangan baru |
| Hari 24 | **Rakit kedua** | 2.800 | Kambing dan ladang yang lebih luas |
| Hari 36 | **Refit Tembaga** | 4.500 | Kapal, mesin, dan rupanya berubah dalam satu pagi |
| Hari 44 | **Lambung kedua** | 5.000 | Tempat lebih banyak lagi |
| Hari 55 | **Rakit ketiga** | 6.500 | Manatee, kebun air |
| Hari 57 | **Refit Besi** | 7.000 | Rupa dan mesin kapal naik lagi |
| Hari 76 | **Refit Perak** | 11.000 | Kapal paling indah tahun ini |
| Tahun kedua | **Impian rumah** ([ECONOMY.md](ECONOMY.md) 5) | Dihitung di sana | Rumahnya membesar |

**Stoples tabungan** di kamar tidur: pilih satu impian, lalu masukkan koin kapan saja. Stoplesnya terlihat makin penuh, dan gambar impiannya ditempel di situ. Koinnya boleh diambil lagi.

**Diperiksa tiap rilis** dengan simulasi (`docs/calc/farm.js`), lalu dengan simpanan Ardy: pemain tidak boleh memegang lebih dari sekitar lima hari pendapatan tanpa ada yang ingin dibeli.

## 9. Kapan dibangun

| Rilis | Isinya |
|---|---|
| **2a+** | Ikan diseimbangkan, isi bak 2, dan **dua tanaman baru**: sea pea dan mist tulip. Benih menunjukkan hari matangnya. **Dibangun.** Sea pea: 6 malam, lalu tiap 3 malam, enam kali petik, benih 36, jual 22. Mist tulip: 5 malam, umbi 24, jual 48 |
| **2a+c**, langsung setelah 2a+ | Rakit pertama, ladang, corong lebar, Puffhen dan pengaduk, panen satu baris, tiga tanaman semi terakhir, raksasa, halaman panen. Yang dinilai: apakah kapal yang menariknya tetap indah saat berlayar? |
| **Babak 3** | Siput, kambing, rakit kedua, pohon buah, kompos |
| **Babak 5** | Tanaman musim panas, penyiram ladang, berang-berang, kelinci |
| **Babak 6–8** | Tanaman gugur, rakit ketiga, manatee, pameran |

**Lulus kalau:** pemain menunda tidur untuk melihat besok pagi, dan tidak ada satu kegiatan yang selalu terasa paling benar.
