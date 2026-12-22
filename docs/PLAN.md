# Rencana berikutnya

22 Desember 2026. Rancangan lengkapnya di [DESIGN.md](DESIGN.md). Berkas ini ditulis dalam bahasa Indonesia karena Ardy yang membaca dan menyetujuinya.

> **Usulan urutan baru menunggu Ardy:** disusun per waktu bermain, bukan per teknik. Lihat bagian 10 di [SYSTEMS.md](SYSTEMS.md). Kalau disetujui, tabel "Urutan rilis" di bawah diganti. Sampai itu diputuskan, jangan mulai rilis baru.

## Status

| Bagian | Status |
|---|---|
| Kode dirapikan, dipecah per topik, satu bahasa | ✅ Selesai. Perilaku dan gambarnya sama dengan versi sebelumnya |
| Dokumentasi, tes, dan alat gambar masuk repo | ✅ Selesai |
| Kit lukis: aturan gaya, kuas, pemeriksa, resep tanaman | ✅ Selesai |
| **Rilis 1. Satu gaya:** enam ruangan, semua perabot, ikon, sayur, warung, terpal, dapur rusak | ✅ **Di game.** Satu perintah melukis, memeriksa, dan membungkus (15 detik) |
| Enam barang baru: ceret, rempah gantung, lilin, vas, keranjang, teropong | ✅ Di game, semuanya berfungsi |
| Jendela yang menjadi malam, tanpa bintang di dalam ruangan | ✅ Di game |
| Penyimpanan mengingat bendanya utuh | ✅ Di game, simpanan lama tetap terbuka |
| Uji cat di HP | ✅ Halamannya siap: `/lab/paint.html` di alamat game. Menunggu dicoba Ardy |
| Lukisan kartun, dan satu gambar untuk semua warna | ✅ Terbukti di kit, belum di game |
| Pose membelakangi digambar ulang mengikuti contoh Ardy, tangan mengenai bendanya, pintu terbuka, siraman tepat, dan gerakan kecil saat diam | ✅ Selesai, menunggu penilaian Ardy di HP |
| UI dirombak: layar tenang, ikon lukisan, satu bentuk halaman, peta laut ([UI.md](UI.md)) | ✅ Selesai, menunggu penilaian Ardy di HP |
| Setelan baju kedua, lalu template orang dan bangunan | 🔨 **Berikutnya.** Rencananya di bawah, "Sistem aset yang saling terhubung" |
| Cat, lukisan, model barang, gaya kapal | Konsep lengkap di [CUSTOMIZE.md](CUSTOMIZE.md), cara mewarnainya terbukti. Belum dibangun |
| Naik ke GitHub | ✅ Sebagai Lantern Tides |

## Urutan rilis

Tiap rilis kecil, bisa langsung dimainkan, dan membuat satu tempat jadi berbeda.

| Rilis | Isi | Tempat yang jadi hidup | Lulus kalau |
|---|---|---|---|
| **1. Satu gaya** ✅ | Semua ruangan, perabot, ikon, dan tanaman dilukis ulang dengan kit, lalu masuk game sekaligus | – | Karakter dan ruangan terlihat dari satu film |
| **1B. Badan dan baju** | Pose membelakangi diperbaiki, gerakan kecil saat diam, lalu satu setelan baju kedua sebagai bukti template | – | Dilihat dari belakang pun tetap terasa manusia |
| **2. Suara dan rasa kena** | Suara langkah, pintu, air, kayu, koin. Jeda, goyang, dan serpihan di semua kegiatan yang sudah ada | **Shell Islet** jadi pantai: kolam pasang surut | Memungut kerang saja sudah enak |
| **3. Tas dan sabuk** | Tas 16 slot, sabuk 8 slot, barang terlihat di tangan, tombol simpan cepat ke peti | **Lantern Harbor**: Bas dan Kiki menukar barang temuan | Kamu tahu isi tas tanpa berpikir |
| **4. Kapak dan hutan** | Pohon retak lalu tumbang, tunggul, tumbuh lagi, cangkul | **Gullrest** jadi hutan sungguhan, sekitar empat kali lebih lebar | Kamu menebang walau tidak butuh kayunya |
| **5. Coba apa saja** | Barang apa pun ke benda atau orang apa pun, sekitar 96 tanggapan dan 15 penemuan khusus. Perpustakaan dan gudang diperdalam | **The Breakwater**: tebing angin | Kamu iseng mencoba, lalu kaget |
| **6. Menata** | Barang dipasang di dermaga rumah, dan kemah kecil di pulau. Meja cat, wallpaper, dan lantai | **Fernwick**: teras teh dan hutan bambu | Dermagamu berbeda dari dermaga orang lain |
| **6B. Lukisan** | Lukisan kartun yang disusun sendiri, lukisan pemandangan, pernak-pernik, model barang pertama | Semua tempat, karena bisa dilukis | Dindingmu penuh, dan kamu mencari dinding lagi |
| **7. Memancing** | Membuka tahap 4, lalu cerita suar pertama | Ikan berbeda di tiap tempat | Kamu bilang "satu lemparan lagi" |

## Sistem aset: murah, konsisten, mudah diubah

**Pertanyaan Ardy:** bisakah hampir semua aset dibuat dengan murah, konsisten, bagus, dan tetap mudah diubah? **Ya, kira-kira 80%.** Sisanya, yang membuat tempat diingat, tetap dilukis khusus dengan kuas yang sama.

![Satu gambar dasar, banyak hasil](img/room-variants.webp)

### Tiga lapis

| Lapis | Isinya | Kalau diubah |
|---|---|---|
| **1. Aturan** (`style.py`) | 43 bahan, arah cahaya, tebal garis, bayangan | Semua aset ikut berubah |
| **2. Keluarga** (satu fungsi) | Cara menggambar satu jenis: tanaman, dinding, rak | Semua anggota keluarga ikut berubah |
| **3. Baris** (angka) | Satu aset: ukuran, jumlah, motif, bahan | Hanya aset itu |

### Keluarga resep

| Keluarga | Yang bisa diatur | Contoh hasil | Status |
|---|---|---|---|
| **Tanaman** | Batang, daun, bentuk helai, lebar, bunga, warna | Semak, tanaman berbunga, rumput tinggi | ✅ Game |
| **Dinding dan lantai** | Motif, jarak, ukuran, garis, warna, papan bawah, lantai | Ranting, jangkar, bintang, belah ketupat, lengkung | ✅ Game |
| **Ganti bahan** | Tukar bahan apa pun di benda apa pun | Ranjang merah, hijau, biru. Kayu muda atau tua | ✅ Kit |
| **Perabot kotak** | Ukuran, laci, pintu, rak, kaki, isi | Lemari, meja, rak buku, peti, laci | ✅ Game |
| **Barang dan makanan** | Wadah, isi, potongan, uap | Semua sup, benih, botol, sayur | ✅ Game |
| **Lukisan** | Tokoh, latar, bingkai, cat | Kucing, paus, mercusuar, gadis bertopi | ✅ Kit |
| **Pernak-pernik** | Bingkai dan isinya, tali dan gantungannya | Foto, peta, kartu pos, untaian bendera, bunga kering, jam | 🔨 Sebagian di game, sisanya rilis 6B |
| **Kain** | Motif yang sama dengan dinding, lipatan | Karpet, tirai, selimut, taplak | Karpet ✅ · motif bersama dinding 🔨 rilis 6 |
| **Sayur kebun** | Empat tahap tumbuh dari satu baris | Semua tanaman tiap musim | ✅ Game |
| **Pohon** | Batang bercabang, tajuk, retak, tunggul | Hutan Gullrest | 🔨 Rilis 4 |
| **Bangunan dan dermaga** | Dinding, atap, jendela, papan nama | Rumah dan warung di tiap pelabuhan | 🔨 Rilis 6 |
| **Baju** | Potongan, bahan, motif, depan dan belakang | Topi, kemeja, celana, sepatu, jas hujan | 🔨 Rilis 1B |
| **Orang** | Ukuran badan, warna kulit, rambut, setelan baju | 27 tokoh | ✅ Kerangka · 🔨 orang baru |

**Tetap dilukis khusus:** wajah tokoh, makhluk, benda pusaka cerita, dan satu benda andalan di tiap tempat.

### Aturan keluarga baru

1. Kalau benda yang mirip muncul **ketiga kalinya**, jadikan keluarga. Sebelum itu cukup satu fungsi biasa.
2. Yang kemungkinan ingin diubah ditulis sebagai angka di baris, bukan di dalam fungsi.
3. Benih acak ditulis di baris. Hasil yang sama harus keluar lagi kapan pun, dan mengganti nama tidak boleh mengubah gambar.
4. Dinding tenang, benda jelas, karakter paling jelas. Kekuatan motif sekitar 0,4–0,75.
5. Lolos pemeriksa gaya, **lalu dilihat di samping karakter**. Pemeriksa tidak tahu gambar yang jelek.
6. Banyak pilihan bukan banyak kejutan: tiap barang baru tetap punya fungsi dan cara mendapatkannya sendiri.

### Sistem aset yang saling terhubung

**Permintaan Ardy, 22 Desember 2026:** interior, eksterior, dan baju juga pakai template, bisa diganti-ganti. Produksi orang dan bangunan baru harus makin murah, cepat, dan konsisten. Template saling meminjam.

**Intinya: satu rak bahan, dipakai semua keluarga.** Yang dibuat untuk satu keluarga langsung tersedia untuk yang lain.

| Rak bersama | Dipakai ruangan | Dipakai bangunan dan kapal | Dipakai orang |
|---|---|---|---|
| **Bahan** (`style.py`) | Kain selimut, kayu meja | Tenda warung, papan dinding | Kemeja, celana, topi jerami |
| **Motif** (`rooms.py`) | Wallpaper, tirai, karpet | Tenda, bendera | Kemeja bunga, syal, rok |
| **Bagian** (`shapes.py`) | Pintu, jendela, laci, papan | Pintu dan jendela yang sama, dari luar | Kancing, gesper, saku |
| **Tanaman** (`plants.py`) | Pot | Kotak bunga, rambatan dinding | Bunga di topi |
| **Pewarna** (`repaint.py`) | Perabot | Lambung, dinding, atap | Semua baju |
| **Pemeriksa** (`check.py`) | ✅ | 🔨 | 🔨 |

**Keadaan sekarang, jujur:** ruangan sudah penuh di sistem ini. Karakter dan bagian luar kapal **belum**: keduanya masih potongan dari gambar asli, jadi belum bisa diganti bahan atau bentuknya. Warna polos baju sudah bisa diganti (`ART.look`).

**Orang = satu baris.** Kerangka dan semua gerakan sudah dipakai bersama. Yang ditambahkan:

```python
'tobi': dict(size=1.12, skin='tan', hair=('short', 'walnut'), hat=None, top=('shirt', 'blue', None), over=('apron', 'canvas'), legs=('trousers', 'ink'), feet=('boots', 'walnut'))
```

- **Delapan tempat:** topi, rambut, atasan, lapisan luar, celana atau rok, sepatu, leher, dan yang dibawa.
- **Pola jahit:** satu baju dilukis datar sekali untuk badan standar, depan dan belakang, dengan titik sendi yang sama. Karena sendinya sama, semua gerakan langsung jalan, dan semua orang bisa memakainya.
- **Wajah tetap dilukis khusus** untuk tokoh penting.

**Bangunan = satu baris.** Dinding, atap, lantai, jendela, pintu, teras, papan nama, tanaman. Ruangan kapal, rumah pelabuhan, dan warung memakai fungsi yang sama. Pintu di dalam dan di luar berasal dari baris yang sama, jadi tidak mungkin berbeda.

**Urutannya, dari yang paling murah untuk dibuktikan:**

| Langkah | Kapan | Lulus kalau |
|---|---|---|
| 1. Bagian belakang badan digambar dari angka: rambut, leher, lengan, tali | ✅ 1B | Ardy menilai belakangnya setara dengan depannya |
| 2. Satu setelan kedua untuk karakter utama | 1B | Semua gerakan jalan tanpa kode gerak baru |
| 3. Satu orang baru dari satu baris, Tobi | Rilis 2 atau 3 | Di bawah satu jam, dan lolos pemeriksa |
| 4. Satu bangunan baru dari satu baris, warung Shell Islet | Rilis 2 | Bersebelahan dengan Marisol's tanpa terlihat beda gaya |
| 5. Ruangan kapal dari luar dilukis ulang dengan kit | Rilis 6 | Dinding dan atap bisa dicat, dan Ardy menganggapnya setara yang sekarang |
| 6. Baju untuk pemain: didapat, dijahit, dicat | Rilis 6 | Punya lemari, dan ingin mengisi satu setelan lagi |

**Berhenti dan tinjau** kalau langkah 1 atau 2 terlihat lebih jelek daripada gambar aslinya. Gambar asli tetap dipakai sampai penggantinya setara.

**Supaya sistemnya terus membaik,** tiap rilis: satu hal yang dibuat dua kali dijadikan bagian bersama, satu kesalahan yang ditemukan mata dijadikan pemeriksaan otomatis kalau bisa, dan waktu bungkus dicatat di sini.

### Biaya yang terukur

Diukur di komputer kerja, 22 Desember 2026: **seluruh 115 lukisan 15 detik**, satu ruangan kosong sekitar 2 detik dan 50 KB, satu tanaman seperempat detik dan 22 KB. Varian baru hanya satu baris. Yang tetap memakan waktu adalah melukis **bentuk pertama** tiap keluarga dan memeriksanya dengan mata.

### Supaya tetap ringan di HP

- **Wallpaper disimpan sebagai potongan motif kecil yang diulang,** bukan satu gambar penuh. Kalau penuh, 40 wallpaper memakan sekitar 2 MB. Seluruh `img/` sekarang 3 MB.
- **Satu gambar untuk semua warna.** ✅ Terbukti di kit dan di browser, belum di HP. Berkasnya 4–5 kali gambar biasa, jadi hanya dipakai untuk benda yang memang bisa dicat.
- Batas: `img/` paling banyak 6 MB sampai rilis 7. Diperiksa tes.

### Untuk pemain

Cat, motif, lukisan, model, dan gaya kapal punya konsep sendiri di [CUSTOMIZE.md](CUSTOMIZE.md), termasuk urutan membangunnya.

## Catatan Ardy yang harus diikuti saat melukis

- **Tidak ada yang mengambang.** Daun tumbuh dari tangkai, tangkai dari batang, batang dari tanah. Berlaku juga untuk benda lain: tiap bagian harus terlihat menempel ke sesuatu. Pot semak polos, tanpa daun di dindingnya.
- **Mudah diubah di tengah jalan.** Bentuk dan banyaknya bagian ditulis sebagai angka di satu baris, bukan di dalam kode gambar. Tanaman (`plants.py`) dan ruangan (`rooms.py`) sudah begitu.
- **Banyak pernak-pernik,** seperti di Stardew: motif wallpaper dan barang kecil yang beragam.
- **Rencana dan keputusan penting ditulis di sini,** bukan hanya di obrolan.

## Pertanyaan Ardy, dan di mana jawabannya

| Yang ditanyakan | Rencananya | Rilis |
|---|---|---|
| Interior belum setara karakter | Kit lukis dan pemeriksa gaya | 1 |
| Menebang, menyangkul, yang terasa memuaskan | Rasa kena, lalu kapak dan cangkul | 2, 4 |
| Tas, barang, dan alat belum seseru Stardew | Tas, sabuk, enam alat | 3, 4 |
| Bereksperimen dengan barang | Coba apa saja | 5 |
| Fungsi tiap bangunan kurang dalam | Koleksi di perpustakaan, gudang yang tersambung ke dapur dan bengkel | 5 |
| Menaruh barang di luar ruangan | Geladak ✅, dermaga dan pulau | 6 |
| Tempat kurang bervariasi | Satu tempat hidup tiap rilis, masing-masing dengan kegiatan sendiri | 2–6 |
| Mengecat, melukis, dan mengubah barang serta bentuk kapal | [CUSTOMIZE.md](CUSTOMIZE.md) | 6, 6B, tahap 4 dan 5 |
| Tujuan game membingungkan | Satu ★ ✅, lalu 20 halaman Logbook | 7 dan seterusnya |

## Angka awal untuk rasa kena

Ancang-ancang 0,18 detik · jeda saat kena 0,06 detik · getar layar 2 piksel, mati kalau "kurangi gerakan" aktif · satu ayunan 0,55 detik · pohon tumbang setelah 4 ayunan · tahan jari untuk terus mengayun · tidak ada gagal.

Satu pohon: 6 energi, 5 kayu, tumbuh lagi sekitar 5 hari. Angka ini dari hitungan, belum dicoba.
