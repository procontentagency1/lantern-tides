# Satu rumah: kapal, rakit, upgrade, dan cara menatanya

24 Desember 2026, atas permintaan Ardy: lebih luas, dalam, dan seru daripada Stardew, tetap mudah dipahami, dan sistem lama boleh dirombak. **DITOLAK. Jangan dibangun. Gantinya: [BUILD.md](BUILD.md).** Ardy, 24 Desember 2026: bonus antartetangga terasa seperti template dan tidak fleksibel. Yang ia minta: **leluasa mengotak-atik kebun, kapal, dan rumah utama sendiri**, seperti keseruan utama Stardew. Yang mungkin masih berguna: auditnya (bagian 2), satu layar menata (5), dan kartu upgrade (6).

✅ sudah ada · 🔨 rencana · ❓ menunggu Ardy. Aturan dasarnya: [DESIGN.md](DESIGN.md), 1b. Hitungannya: `node docs/calc/house.js`.

## 1. Jawaban singkat

**Lebih dalam: bisa. Lebih mudah dipahami: bisa. Lebih banyak isinya: tidak dalam waktu dekat.** Dan seru atau tidaknya baru terbukti kalau dimainkan.

Peluangnya nyata. Di Stardew, letak bangunan hampir tidak berarti, kecuali beberapa seperti rumah lebah di dekat bunga. Bagi kita, **rumah adalah permainannya**.

## 2. Audit yang jujur

### Yang sekarang berjalan di game

| | Keadaannya | Nilai |
|---|---|---|
| Memindahkan ruangan | ✅ Seret, tukar, batalkan, gratis. Rapi | 8 |
| Rupanya | ✅ Atap dan jendela mengikuti susunan. Kekuatan terbesar kita | 9 |
| **Alasan memindahkan** | ❌ **Tidak ada.** Letak hanya soal selera | **1** |
| Rakit | ❌ Tidak ikut di layar Arrange | 1 |
| Memanjangkan kapal | ❌ Gratis, tinggal tekan. Bengkel dan gudang juga gratis. Tidak ada yang diperjuangkan | 2 |
| Upgrade | Dapur dan rakit ada ✅. Hanya bisa dilihat di toko Tobi, bukan di rumahnya | 3 |
| Kontrol | Arrange, Decorate, dan pekerjaan Tobi ada di tiga tempat berbeda | 4 |
| Peringatan | "Needs full support underneath" muncul setelah pemain salah | 4 |

### Yang ada di rancangan

**Masalahnya terbalik: terlalu banyak aturan.** Pemain harus belajar semua ini:

| Aturan | Jumlahnya |
|---|---|
| Pasangan ruangan | 5, harus dihafal |
| Pasangan tempat rakit | 10, harus dihafal |
| Level 3 ruangan | Satu dari dua |
| Refit | Satu dari dua lagi, dan dua di antaranya sama dengan level 3 |
| Palka, garis air, bawah air | Masing-masing dengan isinya |
| Bentuk kapal | Rupa saja |

Lima belas pasangan yang dihafal bukan kedalaman. **Itu daftar.** Setiap ruangan baru membuatnya lebih panjang, dan pemain akan mencarinya di internet. Rancangan [FIELD.md](FIELD.md) yang saya tulis hari ini punya kelemahan yang sama.

Satu lagi: "Penyiram otomatis" di level 3 rumah kaca bukan pilihan sungguhan. Semua orang akan mengambilnya.

## 3. Rombakannya: satu aturan untuk semuanya

> **Setiap tempat memberi satu hal dan menyukai dua hal. Taruh yang disukainya di sebelahnya, dan ia senang.**

Pemain sudah mengenalnya: **persis seperti warga yang punya kesukaan.** Rumah pun begitu.

### Enam hal

| | Diberikan oleh | Masuk akal karena |
|---|---|---|
| 🔥 **Warmth** | Kitchen, Table | Kompor dan lampu meja |
| 💧 **Water** | Fish deck | Air laut yang dipompa |
| 🌿 **Green** | Greenhouse, Field, Orchard | Daun, bumbu, teduh |
| 💬 **Company** | Bedroom, Library, Coop | Teman, cerita, hewan |
| 📦 **Goods** | Storeroom, Cargo | Bahan yang siap diambil |
| 🔨 **Hands** | Workshop, Mending | Alat dan orang yang bisa memperbaiki |

### Tiga belas tempat pertama

| Tempat | Memberi | Menyukai | Satu hati | Dua hati, tambahannya |
|---|---|---|---|---|
| **Kitchen** | Warmth | Green, Goods | Satu porsi lagi tiap hari | Bahan diambil sendiri dari peti |
| **Bedroom** | Company | Warmth, Water | Tenaga pagi bertambah | Mimpi yang memberi petunjuk |
| **Greenhouse** | Green | Warmth, Water | Satu bak lebih cepat tiap hari | Satu bak tersiram sendiri |
| **Library** | Company | Warmth, Goods | Petunjuk harian lebih jelas | Teman datang membaca |
| **Workshop** | Hands | Goods, Company | Satu bahan lebih hemat | Barang buatan jadi berbintang |
| **Storeroom** | Goods | Hands, Water | Panen dan ikan tetap segar | Kiriman kecil tiap minggu |
| **Field** | Green | Water, Company | Satu bak dapat kompos | Bintang lebih sering |
| **Orchard** | Green | Water, Company | Buah lebih cepat | Lebah datang |
| **Coop** | Company | Green, Warmth | Hati naik lebih cepat | Kadang dua hasil |
| **Fish deck** | Water | Hands, Goods | Satu perangkap lagi | Ikan yang lebih besar |
| **Table** | Warmth | Green, Company | Satu tamu lagi | Tamu membawa hadiah |
| **Mending** | Hands | Goods, Water | Selesai lebih cepat | Kisah barangnya terungkap |
| **Cargo** | Goods | Hands, Green | Pesanan dibayar lebih | Pesanan langka |

- **Tetangga** berarti kiri, kanan, atas, dan bawah. Tangga tidak memutus. Tempat pertama di rakit bertetangga dengan ruangan paling belakang di lantai bawah.
- **Tidak ada yang sedih.** Nol hati berarti bekerja seperti biasa.
- **Semua bantuan digabung paling banyak sekitar seperenam pendapatan**, supaya yang menata menurut selera tidak merasa rugi. Angka pastinya diuji dengan `node tests/play.js`.
- Tempat baru nanti cukup menambah satu baris. **Pemain tidak perlu belajar apa pun lagi.**

### Potongan kecil: perekatnya

Ceruk jendela selebar satu petak sudah ada ✅. Sekarang ia punya guna: **enam potongan kecil, masing-masing memberi satu hal ke kiri dan kanannya.**

**Little stove** · **Rain barrel** · **Flower wall** · **Bench** · **Shelf** · **Tool rack**

Murah, dibuat sendiri di bengkel, dan cukup satu untuk menyelesaikan satu masalah. **Jadi susunan yang kamu suka hampir selalu bisa dibuat bekerja.** Selera tidak dikalahkan oleh angka.

### Watak rumah

Kalau lima pemberi atau lebih memberi hal yang sama, rumahnya mendapat watak. Orang di dermaga menyebutnya begitu, dan rupanya berubah.

| Watak | Yang terjadi |
|---|---|
| **The Warm House** | Jendelanya paling terang. Tetangga mampir tiap sore |
| **The Water House** | Lumba-lumba dan ikan besar mendekat |
| **The Green House** | Kupu-kupu, burung, dan benih yang terbawa angin |
| **The Merry House** | Tamu menginap dan membawa cerita |
| **The Full House** | Pedagang datang kepadamu |
| **The Busy House** | Orang membawa barang untuk diperbaiki |

**Inilah tujuan besarnya:** "aku mau rumah hangat" adalah kalimat yang bisa diucapkan pemain. Memilih watak berarti melepas sebagian hal lain.

## 4. Sudah dihitung

Papan akhir musim semi: enam ruangan, tiga potongan kecil, enam tempat rakit. Paling banyak 24 hati.

| Yang diperiksa | Hasil | Artinya |
|---|---|---|
| Ditaruh sembarangan | Rata-rata 9,5 hati | Pemain santai tetap mendapat sesuatu |
| Setelah 20 percobaan tanpa petunjuk | 14 hati | Mencoba memang dihargai |
| Terbaik yang ditemukan | 21 dari 24 | Tidak ada rumah yang bisa punya semuanya |
| 400 penata otomatis yang sangat tekun | Semuanya sampai 19 atau lebih, dengan **347 rumah berbeda** dan 58 campuran rakit | **Tidak ada satu jawaban** |
| Tiga tempat sejenis, untuk tiap cara hidup | 19 sampai 20 | Nelayan dan petani sama-sama bisa |
| Keenam watak | 19 sampai 20 | Semuanya layak |
| Jenis rakit di rumah yang bagus | Masing-masing 52 sampai 76% | Tidak ada yang tertinggal |

Percobaan pertama gagal, dan itu gunanya menghitung: watak hangat mustahil, dan geladak ikan hanya dipakai 12% rumah. Kesukaannya diubah sampai seimbang.

**Yang tidak dibuktikan hitungan:** apakah ini seru, dan apakah tiap hati bernilai sama.

## 5. Cara menatanya

![Tiga contoh layar menata, dari gambar game yang asli](img/sketch-home.webp)

*Contoh, bukan layar jadi. Gambar rumahnya dari game; tombol dan kartunya digambar di atasnya.*

**Satu pintu masuk.** Tanda kursi yang sekarang menjadi **Home**. Arrange, Decorate, dan upgrade tidak lagi terpisah. Kapal dan rakit terlihat sekaligus. Dengan satu bagian rakit semuanya pas di satu layar HP (gambar di atas); dengan dua atau tiga, layarnya digeser atau dicubit.

**Tiga gerakan, sama di HP dan laptop:**

| Gerakan | Hasilnya |
|---|---|
| **Ketuk** satu tempat | Kartunya terbuka |
| **Seret** satu tempat | Pindah, atau bertukar |
| **Cubit** atau roda tetikus | Dekat dan jauh |

**Kalau jari terlalu besar:** ketuk barang di laci, lalu ketuk tujuannya. Sudah ada ✅ dan dipertahankan.

### Yang terjadi saat sesuatu diangkat

1. **Tempat yang menyukainya langsung menjawab:** hatinya terisi sebelum dilepas. Tidak perlu menebak.
2. **Garis cahaya kecil** menghubungkan pemberi dan yang menyukainya.
3. **Yang lain bergeser sendiri** untuk menunjukkan pertukaran.
4. **Hanya tempat yang mungkin yang menyala.** Tidak ada kotak merah dan tidak ada omelan. Dilepas di luar berarti kembali ke tempatnya.
5. **Getar halus dan nada** saat hati bertambah. Dua hati punya nada yang lebih penuh.

**Selalu ada:** Undo, Done, dan dua susunan tersimpan. **Tidak pernah ada:** biaya memindahkan, tanda tanya "are you sure", dan angka persen.

**Simbolnya berbeda bentuk dan warna**, jadi tetap terbaca oleh yang buta warna.

### Mencoba sebelum punya

Tempat yang belum dibangun ada di laci sebagai gambar tembus pandang. **Seret ke rumahmu, lihat rupanya dan hatinya, lalu sematkan sebagai ★.** Pemain jatuh cinta dulu, lalu mengumpulkan bahannya. Sejauh yang kami baca, Stardew hanya memperlihatkan bangunannya saat hendak membeli.

## 6. Cara upgradenya

**Satu kartu untuk semua:** ruangan, tempat rakit, dan kapal.

| Baris di kartu | Contoh |
|---|---|
| Nama dan tingkat | Bedroom · Level 1 |
| Memberi dan menyukai | 💬 · 🔥 yes · 💧 not yet |
| **Berikutnya, satu kalimat** | *Next: a bath. You wake with ten more energy.* |
| Bahan, dan **di mana mencarinya** | Good log 2/3 · *Gullrest: large stumps* |
| **Keinginan ruangannya** | *Sleep in three places 2/3* |
| Satu tombol besar | **Pin this**, atau **Ask Tobi** kalau semuanya ada |

**Alurnya, selalu lima langkah:** lihat, sematkan, kumpulkan, tunggu semalam, tarik terpalnya sendiri. Sudah menjadi aturan kita ([DESIGN.md](DESIGN.md), 7.1).

**Yang baru:**
- **Keinginan ruangan.** Tiap upgrade meminta satu hal yang kamu lakukan, bukan hanya bahan. Dapur: *cook six different dishes*. Kandang: *pet her five days*. Bengkel: *mend three old things*. Jadi **ruangan tumbuh karena dipakai**, dan mendorong pemain mencoba. Ide kolam ikan Stardew, diterapkan ke seluruh rumah.
- **Pesan dari rumah.** Burung beo laut mengantar pesanannya ke Tobi. Sebelum punya burung, ★ menunjukkan jalan ke Tobi.
- **Tingkat 3 menunjukkan dua gambar berdampingan.** Pilih satu, dan menukarnya nanti gratis.
- **Sebelum dan sesudah selalu terlihat** di kartu, bukan hanya dijelaskan.

### Yang tumbuh, dan kapan

| Sekitar hari | Rumahnya |
|---|---|
| 1 | Empat ruangan. Tidak ada hati yang ditampilkan |
| 3 | Dapur jadi. **Hubungan pertama menyala:** kamar di atasnya ikut hangat |
| 5 | Ladang, menyentuh dapur: hubungan kedua |
| 9 | Kandang, dan potongan kecil pertama |
| 16 | **Kapal lebih panjang**, bengkel dan gudang dibangun |
| 28 | Rakit kedua, enam tempat |
| 35 | Tingkat 3 pertama, watak rumah pertama |
| Musim panas | Palka: tiga tempat di bawah air. Refit pertama |
| 55 | Rakit ketiga |

**Paling besar:** sembilan ruangan di kapal, tiga di palka, sembilan di geladak rakit, tiga di garis air, tiga di bawah air: **27 tempat.** Itu batasnya.

## 7. Yang dihapus dan yang tetap

| Rancangan lama | Menjadi |
|---|---|
| 5 pasangan ruangan dan 10 pasangan rakit | **Diganti** satu aturan memberi dan menyukai. Tujuh dari sepuluh pasangan rakit masih terjadi dengan sendirinya |
| Refit memilih satu dari dua keunggulan | **Dihapus.** Refit membuka ruang, wilayah, dan rupa baru. Pilihannya pindah ke tingkat 3 dan watak rumah |
| Penyiram otomatis di level 3 rumah kaca | **Dijual terpisah.** Gantinya: bibit yang bertunas lebih cepat |
| Kapal panjang, bengkel, dan gudang gratis | **Diperoleh**, untuk pelayaran baru. **Pelayaran lama tetap memiliki semuanya** |
| Arrange, Decorate, dan daftar Tobi terpisah | **Satu layar Home.** Tobi tetap bisa didatangi |
| Tiga tingkat, tingkat 3 satu dari dua | Tetap |
| Rupa tidak memberi kekuatan | Tetap. Cat dan bentuk kapal murni selera |
| Penopang dan atap kaca | Tetap, tetapi ditunjukkan sebelum dilepas, bukan dimarahi sesudahnya |
| Tanaman yang akur ([FIELD.md](FIELD.md)) | Tetap, dengan garis cahaya yang sama |

## 8. Nilainya, jujur

Pendapat, bukan pengukuran. Hanya untuk rumah, rakit, dan cara menatanya.

| | Stardew | Sekarang | Setelah ini |
|---|---|---|---|
| Letak berarti | 5 | 1 | 9 |
| Mudah dipahami | 7 | 4 | 9 |
| Mencoba tanpa rugi | 7 | 6 | 10 |
| Upgrade terasa besar | 9 | 4 | 8 |
| Rupanya berubah | 7 | 9 | 10 |
| Rumah tiap orang berbeda | 9 | 4 | 9 |
| Banyaknya benda dan bangunan | 10 | 5 | 7 |
| Kebebasan menata bebas | 10 | 6 | 7 |
| **Keseluruhan** | **8** | **4,5** | **8,5 sampai 9** |

**Kalahnya:** luas dan jumlah. Ladang Stardew bisa disusun petak demi petak, dan itu tidak akan kita kejar.

## 9. Yang bisa salah

| Risiko | Penjaganya |
|---|---|
| **Terasa seperti mengerjakan soal** | Hati hanya terlihat di layar Home. Di luar itu yang terlihat adalah akibatnya: lampu hangat, ayam di ladang |
| Rumah cantik terasa salah | Potongan kecil menutup kekurangan. Bantuannya kecil |
| Enam simbol sekaligus | Satu simbol tiap kali, oleh benda yang baru dibangun |
| Terlalu ramai di HP kecil | Hati selalu, garis hanya saat mengangkat. Diperiksa di layar 640 × 300 dulu |
| Terlalu banyak gambar | Enam potongan kecil dan enam simbol dulu. Tempat baru menyusul satu per satu |

## 10. Mencobanya semurah mungkin

**Percobaan di sandbox: "A house that likes itself".** Enam ruangan yang sudah ada, enam simbol, tiga potongan kecil, cara mengangkat yang baru, dan ladang serta kandang ikut terlihat. Tanpa tingkat baru, tanpa harga, tanpa mengubah game yang berjalan.

| Lulus kalau | Gagal kalau |
|---|---|
| Ardy memindahkan sesuatu dalam dua menit tanpa disuruh | Ia hanya mengejar hati dan tidak melihat rumahnya |
| Ia bisa menjelaskan alasannya tanpa menyebut angka | Ia harus membaca untuk mengerti |
| Ia kembali menatanya sekali lagi | Sekali selesai, tidak ada alasan kembali |

**Kalau gagal, rancangan ini dibuang** dan yang berjalan tetap seperti sekarang. Percobaannya sebaiknya sebelum langkah c di [VARIETY.md](VARIETY.md), 11, karena semua tempat baru sesudahnya bergantung padanya.

## 11. Menunggu keputusan Ardy ❓

1. Satu aturan "memberi dan menyukai", menggantikan semua pasangan dan pilihan Refit?
2. Dicoba dulu di sandbox?

## Sumber tentang Stardew

[Carpenter's Shop](https://stardewvalleywiki.com/Carpenter%27s_Shop) · [Farmhouse](https://stardewvalleywiki.com/Farmhouse) · [Shed](https://stardewvalleywiki.com/Shed) · [Fish Pond](https://stardewvalleywiki.com/Fish_Pond) · [Bee House](https://stardewvalleywiki.com/Bee_House). Dibaca 24 Desember 2026. Halaman Spiritfarer tidak bisa dibuka, jadi tidak dibandingkan di sini.
