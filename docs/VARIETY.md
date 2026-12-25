# Satu musim penuh, banyak cara hidup

24 Desember 2026, atas permintaan Ardy: lebih mendekati Stardew, dan tiap pemain punya skenario serta tujuan pribadinya sendiri. **Rencana. Belum ada yang dibangun, dan harga di game belum berubah.**

✅ sudah ada · 🔨 rencana · ❓ menunggu Ardy. Tulang punggungnya di [BACKBONE.md](BACKBONE.md), rincian isi lama di [SYSTEMS.md](SYSTEMS.md). Hitungannya: `node docs/calc/styles.js`.

## 1. Kenapa Stardew tidak habis-habis

Bukan karena jumlah bendanya saja. Tiga hal bekerja bersama:

1. **Satu benda punya banyak nasib.** Kol bisa dijual, dimasak, jadi acar, dihadiahkan, atau disimpan untuk bundle.
2. **Tidak bisa mengambil semuanya sekaligus.** Waktu, uang, dan cabang keahlian memaksa memilih. Dari memilih lahir "gayaku".
3. **Pilihannya terlihat dan diingat.** Ladangmu berbeda dari ladang temanmu, dan pasanganmu juga.

| Stardew | Jumlahnya | Kita |
|---|---|---|
| Peta ladang, dipilih di awal | 8 | Empat kapal warisan, mulai pelayaran kedua 🔨 |
| Keahlian, masing-masing dua cabang lalu empat | 5 | Lima, sepuluh tingkat, tanpa cabang; kartu jalan satu-satunya profesi 🔨 |
| Calon pasangan | 12 | Dua dulu, lalu enam ❓ |
| Memperbaiki kota | Community Center atau Joja | Tiga dari empat halaman suar ✅ |
| Bundle yang diacak | Pilihan di awal | Isi halaman suar dari kumpulan yang lebih besar 🔨 |
| Tujuan akhir | Perfection, 11 ukuran yang sama untuk semua | **Impian yang dipilih pemain** 🔨 |

**Kita tidak bisa menang dengan jumlah. Kita bisa menang dengan tempat yang terbatas.** Ladang Stardew punya ribuan petak, jadi pemain lama akhirnya memiliki semuanya. Rakit kita hanya punya beberapa tempat. Karena itu tiap rumah perahu harus memilih, dan pilihannya langsung terlihat dari jauh.

## 2. Empat cara hidup 🔨

**Dulu enam. Dilebur menjadi empat oleh Ardy, 25 Desember 2026** ("Menurut saya aga terlalu banyak", lalu "Iya digabung aja bro"). Stardew menunjukkan dua pilihan sekali muncul; kita menyodorkan enam sekaligus, dan tiap pilihan membawa mesin, rupa kapal, dan orangnya sendiri. Empat yang tersisa persis kartu yang sudah ada di game, jadi simpanan lama tidak berubah.

**Cara membangunnya ([BUILD.md](BUILD.md)):** tidak ada kotak tempat. Pemain menaruh bak, kandang, meja, dan mesin satu per satu, dan cara hidupnya muncul dari situ. **Tidak ada yang dikunci; semuanya boleh dicampur.**

| Cara hidup | Yang dibangun di rakit | Harinya terasa seperti | Mesin khasnya | Orangnya |
|---|---|---|---|---|
| **Grower** ✅ kartunya | Kebun, kandang, atau keduanya | Pagi yang panjang: memanen, mencari telur, mengelus | **Palung:** hasil kebun jadi pakan, hewan memberi kompos | Marisol dan Mira |
| **Angler** ✅ kartunya | Tali laut dan jaring | Mengejar jam, tempat, dan cahaya bulan | **Jaring:** isinya menurut jam | Pell |
| **Cook** ✅ kartunya | Panci dan meja makan di luar | Belanja pagi, memasak, orang datang makan | **Meja panjang:** masakan yang berbeda dibayar lebih | Salma |
| **Trader** ✅ kartunya | Gudang dan bendera dagang | Membaca siapa butuh apa, lalu berlayar | **Derek muatan:** hanya mengambil yang dipesan | Otto |

- **Mesin khas dicoba di mainan dulu** ([PLAN.md](PLAN.md), "Empat mesin khas"). Rakit menahan paling banyak dua, jadi ada empat rakit murni dan enam campuran.
- **Pencinta hewan (dulu Keeper) hidup penuh di dalam Grower.** Tidak harus menanam. Tujuannya sendiri: impian **Everybody Has a Name**. **Kartu Grower juga berlaku untuk hewan:** pagi sesudah malam bulan, dua kali seminggu seperti untuk kebunnya, tiap hewan yang dielus meninggalkan dua hadiah. Dibangun bersama rumah hewan (C4); kalimat kartunya diperbarui saat itu, bukan sebelumnya.
- **Memperbaiki barang rusak (dulu Mender) menjadi kegiatan untuk semua orang,** bukan kartu. Jam rusak dari bangkai perahu, diperbaiki dua hari di meja bengkel, lalu dijual, dipajang, disumbangkan, atau **dikembalikan ke pemiliknya**. Tobi dan Edda yang mengajarkannya, impiannya tetap *Nothing Is Scrap*. Stardew tidak punya ini, jadi sayang kalau hanya untuk satu profesi.
- **Meja makan bukan warung.** Tidak ada pegawai atau gaji. Tiap sore satu sampai tiga warga duduk, dan masakannya dibayar.
- **Kartu di Beacon Guild** ✅ berisi empat pilihan, diganti tiap musim. Tidak ada kartu baru.

**Isi, tingkat, dan pasangan tiap tempat ada di [FIELD.md](FIELD.md).**

### Sudah dihitung: tidak ada satu jawaban

90.240 kombinasi tempat, mesin, dan cabang dicoba.

| | Rancangan lama | Usulan ini |
|---|---|---|
| Selisih cara hidup terbaik dan terburuk | **81%** | **13%**, dengan empat cara |
| Susunan terbaik | Semua ladang kembang kol, masuk pemeras | Lima ladang cepat, sebagian masuk stoples. Hanya 7% di atas cara murni terbaik |
| Kombinasi yang mencapai 80% dari yang terbaik | **1%** | **32%** |
| Keuntungan campuran terbaik di atas cara murni terbaik | 6% | 7% |

**Yang diubah supaya begitu:**
1. **Pemeras** tidak lagi mengalikan harga tanpa batas. Tambahannya 60% dari harga, paling banyak **50 koin sebuah**. Tanpa batas, satu kembang kol 260 koin bertambah 234.
2. **Stoples** menambah 26 koin, bukan 20. Yang pertama datang hari 13 dan berisi tiga ([SYSTEMS.md](SYSTEMS.md) 7).
3. **Yang ketiga terlalu banyak dihargai separuh.** Ikan sudah begitu ✅; berlaku juga untuk masakan, barang perbaikan, dan dagangan.
*Dulu ada nomor 4, bonus 6% untuk tetangga yang berbeda. Ditolak Ardy, dan dihitung ulang tanpanya, 25 Desember 2026: hasilnya malah lebih seimbang (12%, dulu 18%).*

**Kelemahannya:** ini pemain sempurna di atas kertas. Koinnya sekitar 1.500 sampai 1.800 sehari, jauh di atas pemain otomatis kita sekarang (306 sampai 640), jadi **hanya perbandingannya yang dipakai, bukan angkanya**. Memancing juga masih menjadi sampingan terbaik untuk hampir semua orang. Semuanya diuji lagi dengan `node tests/play.js` saat dibangun.

## 3. Pilihan yang membentuk satu permainan

| Pilihan | Berapa | Kapan | Bisa diganti? | Yang berubah |
|---|---|---|---|---|
| **Isi rakit** | Bebas | Mulai hari 5 | Kapan saja, gratis | Kerja harian dan rupa rumah |
| **Kartu** | Empat | Sekitar hari 16 | Tiap musim | Satu keunggulan |
| **Bangunan yang dinaikkan dulu** | Sepuluh | Setelah kapal panjang | Urutannya bebas | Yang bisa dibuat tiap hari |
| **Siapa yang didekati** | Sekitar sepuluh | Sejak hari 1 | Bebas | Resep, cerita, bantuan |
| **Pasangan** | Dua, lalu enam | Musim panas | Tidak | Hidup di rumah |
| **Impian** | Dua belas | Ditawarkan hari 23; boleh diisi sendiri lebih awal | Kapan saja | Yang kamu kejar |

**Aturan pilihan yang bagus:** tidak ada jawaban salah · bedanya terasa di kegiatan besok, bukan hanya di angka · terlihat di rumah · bisa dicoba tanpa mengulang dari awal. Hanya pasangan yang menetap, karena janji memang begitu.

### Keahlian, tiga dulu

**Disetujui Ardy, 24 Desember 2026: tidak ada cabang di tingkat 5.** Kartu jalan di Beacon Guild sudah menjadi "profesi" kita, dan bisa diganti tiap musim. Dua pilihan yang mirip di dua tempat membingungkan ([CLARITY.md](CLARITY.md) 3.3).

- **Satu halaman Logbook, "You":** kartu jalan di atas, keahlian di bawah, seperti halaman keahlian Stardew.
- **Impian tetap di halamannya sendiri.** Saat memilih kartu, Guild menyarankan satu impian yang cocok, misalnya Cook dengan *A Table for Nine*.

**Isi tiap tingkat hanya ditulis di satu tempat: [SYSTEMS.md](SYSTEMS.md) 4.** Sepuluh tingkat, tanpa pilihan. Farming, Fishing, dan Voyaging mulai musim semi, Crafting musim panas, Exploring musim gugur.

## 4. Impian: tujuan yang dipilih sendiri 🔨

Di Stardew pemain membuat tujuannya sendiri, dan permainannya tidak pernah tahu. **Punya kita ikut mendukung:** pemain menulis satu impian di halaman pertama logbook, ditawarkan mulai **hari 23**, sesudah ia mengenal hidupnya sendiri selama satu musim ([SYSTEMS.md](SYSTEMS.md) 3), dan dunia mengingatnya. Warga bertanya kabarnya, dan yang tercapai meninggalkan sesuatu di rumah.

| Impian | Untuk yang suka | Tiga langkahnya | Yang tertinggal |
|---|---|---|---|
| **The Green Boat** | Menanam | Satu, tiga, lalu semua tempat berbunga di pagi yang sama | Sulur bunga di sepanjang atap |
| **A Giant for the Festival** | Menanam | Menumbuhkan, merawat, membawanya | Pita di pintu rumah kaca |
| **Everybody Has a Name** | Hewan | Tiga hewan dengan hati penuh | Papan nama lukisan tangan |
| **The Long Wall** | Memancing | Tiap ikan musim ini, dengan ukurannya | Dinding siluet ikan |
| **A Table for Nine** | Memasak | Makanan kesukaan sembilan orang | Meja panjang, dan mereka datang bersama |
| **Nothing Is Scrap** | Memperbaiki | Lima, lima belas, tiga puluh benda | Lemari kaca |
| **Every Quay Knows Me** | Berdagang | Mengantar ke setiap tempat | Bendera dari tiap pelabuhan |
| **A House Worth Painting** | Menghias | Tiga ruangan, tiap orang memberi pendapat | Lukisan kapalmu tergantung di rumah teh |
| **Everybody Waves** | Orang | Empat hati dengan semua warga | Mereka melambai saat kapal datang |
| **Two Cups** | Cinta | Pacar, lamaran, pernikahan | Cangkir kedua |
| **The Whole Chart** | Menjelajah | Setiap sudut dan rahasia satu wilayah | Peta besar di kamar |
| **Slow Mornings** | Bersantai | Matahari terbit dari enam tempat, tanpa buru-buru | Kursi di haluan |

- **Satu yang utama, sisanya boleh berjalan diam-diam.** Mengganti tidak menghapus kemajuan.
- **Tidak ada batas waktu, dan tidak ada daftar persen** yang membuat pemain merasa kurang.
- **Boleh menulis kalimat sendiri** sebagai impian. Permainan tidak menilainya; pemain yang mencentangnya.
- **Hadiahnya bukan uang**, supaya memilih menurut hati.

## 5. Pasangan yang berbeda, hidup yang berbeda

Rancangannya di [PEOPLE.md](PEOPLE.md), "Pacar sampai menikah". Siapa calonnya **masih menunggu jawaban Ardy**. Yang ditambah di sini: tiap pasangan mengubah lima hal, dan tidak ada yang lebih menguntungkan.

| | Contoh: Mira | Contoh: Tobi |
|---|---|---|
| **Pagi** | Kadang ada hewan tamu di geladak | Kadang satu perabot diperbaiki, kadang salah |
| **Sudutnya di kamar** | Keranjang, selimut, mangkuk kecil | Meja kerja, serutan kayu |
| **Kerja bersama** | Hati hewan naik sedikit lebih cepat | Satu pekerjaan kecil Tobi gratis tiap minggu |
| **Impiannya sendiri** | Tempat untuk hewan yang tidak punya rumah | Membuat perahu pertamanya sejak malam itu |
| **Perubahannya** | Belajar mengundang orang | Belajar berlayar lagi |

- **Bantuan pasangan paling banyak sekitar 5% pendapatan.** Orang dipilih karena orangnya.
- **Di sinilah kita bisa melebihi Stardew:** setelah menikah, ceritanya berlanjut. Pasangan punya impiannya sendiri, dengan tiga langkah, dan kamu yang membantu.
- **Dua yang selesai lebih baik daripada enam yang setengah.** Semua calon orang dewasa.

## 6. Permainan kedua yang benar-benar berbeda 🔨

Sekarang hanya ada satu simpanan. Itu menghalangi orang mencoba hidup yang lain.

1. **Tiga tempat simpan.** Pelayaran lama tetap menjadi yang pertama, tanpa kehilangan apa pun.
2. **Empat kapal warisan**, ditawarkan mulai pelayaran kedua. Pelayaran pertama selalu kapal Kakek, supaya hari pertama tetap sederhana.

| Kapal | Mulainya | Cocok untuk |
|---|---|---|
| **Wren's boat** | Seperti sekarang | Semua |
| **The Netmaker** | Satu geladak jaring, rumah kaca lebih kecil | Angler |
| **The Old Ferry** | Lebih panjang, tetapi dapurnya belum ada | Trader, Cook |
| **The Ark** | Kandang dan seekor Puffhen, tanpa oven sampai musim panas | Grower yang suka hewan |

3. **Isi yang teracak dengan sopan:** halaman suar mengambil permintaannya dari kumpulan yang lebih besar, bangkai perahu dan museum dibuka dengan urutan lain, dan penumpang serta tamunya berbeda.
4. **Janji pribadi, kalau mau:** "tanpa membeli benih", "hanya dari laut", "tidak menjual ikan". Dicatat di sampul logbook, bisa dibatalkan, tanpa hukuman.

## 7. Musim semi yang penuh

| | Stardew, seluruhnya | Kita sekarang ✅ | Target musim semi 🔨 |
|---|---|---|---|
| Tanaman | 12 di musim semi pertama | 8 | **8**. Pilihannya ditambah, bukan sayurnya |
| Ikan | 72 di daftar koleksinya | 9 | 12 |
| Masakan | 81 | 14 | 21, lalu 52 setahun ([FOOD.md](FOOD.md)) |
| Bahan liar | Beberapa tiap musim | 5 | 9, lalu 22 setahun ([FOOD.md](FOOD.md)) |
| Benda museum | 95 | 0 | 30 |
| Tingkat keahlian | 5 × 10 | 0 | 3 × 5 |
| Mesin, dengan oven | 10 alat olahan | 2 | 6: oven, pengaduk, stoples, pemeras, pengasap, pengering |
| Kejutan | – | 6 | 18 |
| Kisah warga | – | 4 adegan | 12 kisah |
| Festival | 12, tiga di musim semi | 0; ada pasar bulan dan lomba mancing | Flower Festival |
| Impian | – | 0 | 0; dua belas mulai musim panas |
| Cara hidup yang lengkap | – | 4 kartu | 4, dengan mesin khasnya |

### Yang sudah ada, dibuat saling menyapa

*(keputusan saya, atas izin Ardy, 25 Desember 2026)* Isi terasa banyak kalau dua hal yang sudah dikenal bertemu dan menghasilkan sesuatu yang tidak diduga. **Aturannya: tabel ini tidak pernah menambah barang baru.**

| Bertemu | Yang terjadi |
|---|---|
| Hujan dan ikan | Ikan naik ke permukaan; bayangannya besar, dan yang malam berani keluar siang |
| Hujan dan Puffhen | Ia menyembunyikan telurnya di tempat kering, jadi mencarinya lebih mudah |
| Angin dan Kincir | Berputar dua kali: talang meluap sedikit, dan bak di bawahnya ikut basah |
| Angin dan jemuran | Pengering selesai lebih cepat, kadang selembar terbang ke dermaga dan ada yang mengantarkannya |
| Surut dan kucing Kakek | Ia turun ke karang sendiri dan pulang membawa kerang |
| Kabut dan Pip | Lenteranya menyala lebih terang ke arah pulau yang tersembunyi |
| Bulan purnama dan kebun | Tanaman *moonlit* matang malam itu, dan bisa langsung dijual di pasar |
| Bunga dan kedai | Yang datang membeli berbeda: bunga memanggil Marisol |
| Masakan dan jendela dapur | Baunya mengundang satu warga yang kebetulan lewat |
| Anak paus dan peluit | Ia menjawab, dan ikan di sekitarnya berkumpul |

**Dibangun satu dua sekaligus,** bersama rilis yang memiliki salah satu bagiannya. Yang ditemukan pemain tercatat di Logbook, tanpa hitungan persen.

### Museum Edda
- Sekitar 30 benda: barang dari bangkai perahu, isi botol, benda di tunggul pohon, di perut ikan, dan di bawah papan rakit. **Tiap kegiatan bisa menemukan sesuatu**, jadi tiap ayunan punya harapan kecil.
- Tiap lima benda ada hadiah: benih langka, resep, perabot, lalu kunci ruang belakang museum.
- Sepuluh benda pernah dimiliki seseorang di kota. Menyumbang, menyimpan, atau mengembalikan: tiga pilihan, tiga akhir kecil.
- **Ini yang membuat bangkai perahu di Shell Islet tidak membosankan.**

### Panen berbintang
Panen, ikan, bahan liar, dan hasil hewan bisa berbintang, dan bintangnya ikut ke olahan dan masakan. Aturannya di [SYSTEMS.md](SYSTEMS.md) 5b, harganya di [ECONOMY.md](ECONOMY.md) 6. *Diganti 25 Desember 2026; dulu di sini tertulis mesin tidak melihat bintang.*

### Dua belas kisah dan festival
Kisahnya sudah dirancang di [SYSTEMS.md](SYSTEMS.md), 3. Flower Festival di hari 14 ([SYSTEMS.md](SYSTEMS.md), 9). **Yang paling mahal di seluruh rencana ini adalah tulisan dan adegannya**, bukan gambarnya.

## 8. Empat pemain, empat minggu kedua yang berbeda

| | Rani, The Green Boat | Dimas, The Long Wall | Sari, Nothing Is Scrap | Bayu, Two Cups |
|---|---|---|---|---|
| **Rakitnya** | Empat ladang, satu kandang | Tiga geladak jaring, satu ladang | Tiga meja bengkel, satu ladang | Dua kandang, meja makan |
| **Pagi** | Memilih yang matang | Tidur lebih siang, mancing malam | Air surut di Shell Islet | Mencari telur, lalu ke Mira |
| **Tembaga pertamanya** | Penyiram | Kait | Kait | Kapak, untuk kamar yang lebih besar |
| **Yang ia ceritakan** | "Kembang kolku jadi raksasa" | "Ada ikan yang memutus senarku" | "Jam itu ternyata milik Otto" | "Dia bilang iya mau ikut ke pasar" |

**Ukuran berhasilnya:** dua orang yang bermain sampai hari 15 menceritakan minggu yang berbeda, dan masing-masing penasaran dengan cara yang lain.

## 9. Nilainya, jujur

Nilai 0 sampai 10, pendapat kami, bukan pengukuran. Baru terbukti kalau dimainkan.

| | Stardew | Sekarang | Setelah BACKBONE | Setelah berkas ini |
|---|---|---|---|---|
| Lingkaran bahan ke alat ke tempat | 10 | 5 | 8 | 8 |
| Mudah dipahami | 7 | 4 | 9 | 9 |
| Banyaknya isi, musim pertama | 10 | 4 | 5 | 8 |
| Banyaknya isi, setahun | 10 | 2 | 3 | 4 |
| Cara hidup yang berbeda | 9 | 3 | 4 | 9 |
| Tujuan pribadi | 8 | 3 | 4 | 9 |
| Pasangan dan warga | 9 | 4 | 4 | 7 |
| Alasan mengulang dari awal | 9 | 1 | 2 | 7 |
| Rumah yang bercerita tentangmu | 8 | 7 | 8 | 10 |
| **Musim pertama, keseluruhan** | **9** | **4** | **6** | **8,5** |
| **Setahun penuh, keseluruhan** | **9,5** | **2,5** | **4** | **5,5** |

**Yang bisa melebihi:** rumah yang bercerita, impian yang didukung permainannya, barang rusak yang kembali ke pemiliknya, hidup setelah menikah, dan mudah dipahami.
**Yang tidak akan terkejar dalam waktu dekat:** isi setahun penuh. Tiga musim lain, gua, dan wilayah kedua belum ada. Stardew sudah dikerjakan bertahun-tahun.

## 10. Supaya tetap terawat

- **Satu hal baru tiap satu atau dua hari.** Yang belum waktunya tidak ditampilkan.
- **Paling banyak dua cara hidup diperkenalkan dalam seminggu**, masing-masing oleh orangnya.
- **Tiap isi baru punya guna di dua kegiatan.** Yang tidak, masuk kotak ide.
- **Selisih keempat cara paling banyak 20%.** `docs/calc/styles.js` dan `tests/play.js` memeriksanya tiap kali harga berubah. Pemain otomatis Grower dipecah dua saat rumah hewan ada: yang berkebun dan yang beternak.
- **Ditunda di musim semi:** keahlian Crafting dan Exploring, pet tambahan.

## 11. Urutan membangun

| Langkah | Isinya | Lanjut kalau |
|---|---|---|
| **a. Terlihat** | Alat dan kartu barang ([BACKBONE.md](BACKBONE.md), 12) | Pemain baru tahu guna kapaknya |
| **b. Putaran 1** | Batang raksasa, bangkai perahu, tembaga, **museum dengan 12 benda pertama** | Ardy ingin kembali ke Shell Islet tanpa disuruh |
| **c. Tumbuh** | Tiga keahlian, stoples berikutnya dan pemeras, panen berbintang | Pemain ragu sejenak sebelum menjual panennya |
| **d. Putaran 2** | Rakit kedua, **geladak kerja, empat cara hidup** | Dua penguji membangun rakit yang berbeda |
| **e. Impian** | Dua belas impian, masakan dan ikan baru, sisa museum | Pemain bisa menyebut impiannya |
| **f. Orang** | Dua belas kisah, Flower Festival | Ada kalimat yang diingat sesudah permainan ditutup |
| **g. Cinta** | Dua calon sampai menikah (2c) | Jawaban Ardy sudah ada |
| **h. Hidup kedua** | Tiga tempat simpan, kapal warisan, isi teracak | Ada yang memulai lagi atas kemauannya |
| **i. Musim panas** | Pergantian musim, delapan tanaman, putaran 3, wilayah kedua | – |

**Tiap langkah: lembarnya dulu di [PLAN.md](PLAN.md), sandbox, Ardy menilai, baru naik.** Kalau langkah b atau d tidak seru, berhenti dan perbaiki di sana.

## 12. Menunggu keputusan Ardy ❓

1. ~~Enam cara hidup ini sudah pas, atau ada yang mau diganti?~~ Dijawab 25 Desember 2026: menjadi empat.
2. Calon pasangan: jawaban 2c di [PEOPLE.md](PEOPLE.md).
3. Tiga harga di [BACKBONE.md](BACKBONE.md), 13.

## Sumber tentang Stardew

[Farm Maps](https://stardewvalleywiki.com/Farm_Maps) · [Skills](https://stardewvalleywiki.com/Skills) · [Marriage](https://stardewvalleywiki.com/Marriage) · [Perfection](https://stardewvalleywiki.com/Perfection) · [Options](https://stardewvalleywiki.com/Options) · [Artisan Goods](https://stardewvalleywiki.com/Artisan_Goods) · [Museum](https://stardewvalleywiki.com/Museum) · [Festivals](https://stardewvalleywiki.com/Festivals) · [Collections](https://stardewvalleywiki.com/Collections). Dibaca 24 Desember 2026.
