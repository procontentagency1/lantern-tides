# Rencana berikutnya

22 Desember 2026. Rancangan lengkapnya di [DESIGN.md](DESIGN.md). Berkas ini ditulis dalam bahasa Indonesia karena Ardy yang membaca dan menyetujuinya.

## Status

| Bagian | Status |
|---|---|
| Kode dirapikan, dipecah per topik, satu bahasa | ✅ Selesai. Perilaku dan gambarnya sama dengan versi sebelumnya |
| Dokumentasi, tes, dan alat gambar masuk repo | ✅ Selesai |
| Kit lukis: aturan gaya, kuas, pemeriksa, resep tanaman | ✅ Selesai |
| Resep angka: tanaman, wallpaper dan lantai, ganti bahan | ✅ Jalan di kit, belum di game |
| Lukisan kartun, dan satu gambar untuk semua warna | ✅ Terbukti di kit, belum di game |
| Kamar tidur dengan gaya baru | Baru contoh, di [img/style-bedroom.webp](img/style-bedroom.webp). **Belum masuk game** |
| Lima ruangan lain, sisa dari 50 perabot, 14 ikon lain, tanaman kebun | Belum |
| Cat, lukisan, model barang, gaya kapal | Konsep lengkap di [CUSTOMIZE.md](CUSTOMIZE.md), cara mewarnainya terbukti. Belum dibangun |
| Naik ke GitHub | ✅ Sebagai Lantern Tides |

## Urutan rilis

Tiap rilis kecil, bisa langsung dimainkan, dan membuat satu tempat jadi berbeda.

| Rilis | Isi | Tempat yang jadi hidup | Lulus kalau |
|---|---|---|---|
| **1. Satu gaya** | Semua ruangan, perabot, ikon, dan tanaman dilukis ulang dengan kit, lalu masuk game sekaligus | – | Karakter dan ruangan terlihat dari satu film |
| **2. Suara dan rasa kena** | Suara langkah, pintu, air, kayu, koin. Jeda, goyang, dan serpihan di semua kegiatan yang sudah ada | **Shell Islet** jadi pantai: kolam pasang surut | Memungut kerang saja sudah enak |
| **3. Tas dan sabuk** | Tas 16 slot, sabuk 8 slot, barang terlihat di tangan, tombol simpan cepat ke peti | **Lantern Harbor**: Bas dan Kiki menukar barang temuan | Kamu tahu isi tas tanpa berpikir |
| **4. Kapak dan hutan** | Pohon retak lalu tumbang, tunggul, tumbuh lagi, cangkul | **Gullrest** jadi hutan sungguhan, sekitar empat kali lebih lebar | Kamu menebang walau tidak butuh kayunya |
| **5. Coba apa saja** | Barang apa pun ke benda atau orang apa pun, sekitar 96 tanggapan dan 15 penemuan khusus. Perpustakaan dan gudang diperdalam | **The Breakwater**: tebing angin | Kamu iseng mencoba, lalu kaget |
| **6. Menata** | Barang dipasang di dermaga rumah, dan kemah kecil di pulau. Meja cat, wallpaper, dan lantai | **Fernwick**: teras teh dan hutan bambu | Dermagamu berbeda dari dermaga orang lain |
| **6B. Lukisan** | Lukisan kartun yang disusun sendiri, lukisan pemandangan, pernak-pernik, model barang pertama | Semua tempat, karena bisa dilukis | Dindingmu penuh, dan kamu mencari dinding lagi |
| **7. Memancing** | Membuka tahap 4, lalu cerita suar pertama | Ikan berbeda di tiap tempat | Kamu bilang "satu lemparan lagi" |

## Isi rilis 1, berurutan

1. **Cat di HP dulu:** satu ranjang diwarnai oleh game (cara di `art/kit/repaint.py`), dicoba di HP Ardy. Lalu pembungkus: hasil kit masuk ke `img/decor.webp`, `img/items.webp`, `img/plants.webp`, dan `img/inside_*.webp`. Satu perintah melukis, memeriksa gaya, dan membungkus.
2. Keluarga resep perabot, barang, dan pernak-pernik (bagian berikut).
3. Kamar, lalu dapur, perpustakaan, rumah kaca, bengkel, gudang. Tiap ruangan diperiksa di samping karakter, siang dan malam.
4. Ikon barang dibuat lebih pekat, dan ruangan diisi lebih banyak benda kecil. Tiap benda tetap punya fungsi.
5. Penyimpanan barang mengingat bendanya utuh, bukan hanya jumlahnya. Tepi awan yang terpotong lurus di pelabuhan diperbaiki.
6. Semua masuk game bersamaan, supaya tidak ada dua gaya bercampur. Artifact diperbarui saat itu.

## Sistem aset: murah, konsisten, mudah diubah

**Pertanyaan Ardy:** bisakah hampir semua aset dibuat dengan murah, konsisten, bagus, dan tetap mudah diubah? **Ya, kira-kira 80%.** Sisanya, yang membuat tempat diingat, tetap dilukis khusus dengan kuas yang sama.

![Satu gambar dasar, banyak hasil](img/room-variants.webp)

### Tiga lapis

| Lapis | Isinya | Kalau diubah |
|---|---|---|
| **1. Aturan** (`style.py`) | 27 bahan, arah cahaya, tebal garis, bayangan | Semua aset ikut berubah |
| **2. Keluarga** (satu fungsi) | Cara menggambar satu jenis: tanaman, dinding, rak | Semua anggota keluarga ikut berubah |
| **3. Baris** (angka) | Satu aset: ukuran, jumlah, motif, bahan | Hanya aset itu |

### Keluarga resep

| Keluarga | Yang bisa diatur | Contoh hasil | Status |
|---|---|---|---|
| **Tanaman** | Batang, daun, bentuk helai, lebar, bunga, warna | Semak, tanaman berbunga, rumput tinggi | ✅ Kit |
| **Dinding dan lantai** | Motif, jarak, ukuran, garis, warna, papan bawah, lantai | Ranting, jangkar, bintang, belah ketupat, lengkung | ✅ Kit |
| **Ganti bahan** | Tukar bahan apa pun di benda apa pun | Ranjang merah, hijau, biru. Kayu muda atau tua | ✅ Kit |
| **Perabot kotak** | Ukuran, laci, pintu, rak, kaki, isi | Lemari, meja, rak buku, peti, laci | 🔨 Rilis 1 |
| **Barang dan makanan** | Wadah, isi, potongan, uap | Semua sup, benih, botol, sayur | 🔨 Rilis 1 |
| **Lukisan** | Tokoh, latar, bingkai, cat | Kucing, paus, mercusuar, gadis bertopi | ✅ Kit |
| **Pernak-pernik** | Bingkai dan isinya, tali dan gantungannya | Foto, peta, kartu pos, untaian bendera, bunga kering, jam | 🔨 Rilis 1 |
| **Kain** | Motif yang sama dengan dinding, lipatan | Karpet, tirai, selimut, taplak | 🔨 Rilis 1 |
| **Sayur kebun** | Empat tahap tumbuh dari satu baris | Semua tanaman tiap musim | 🔨 Rilis 1 |
| **Pohon** | Batang bercabang, tajuk, retak, tunggul | Hutan Gullrest | 🔨 Rilis 4 |
| **Bangunan dan dermaga** | Dinding, atap, jendela, papan nama | Rumah dan warung di tiap pelabuhan | 🔨 Rilis 6 |
| **Orang** | Kerangka dan gerakan bersama, potongan gambar per orang | 27 tokoh | ✅ Kerangka · 🔨 orang baru |

**Tetap dilukis khusus:** wajah tokoh, makhluk, benda pusaka cerita, dan satu benda andalan di tiap tempat.

### Aturan keluarga baru

1. Kalau benda yang mirip muncul **ketiga kalinya**, jadikan keluarga. Sebelum itu cukup satu fungsi biasa.
2. Yang kemungkinan ingin diubah ditulis sebagai angka di baris, bukan di dalam fungsi.
3. Benih acak ditulis di baris. Hasil yang sama harus keluar lagi kapan pun, dan mengganti nama tidak boleh mengubah gambar.
4. Dinding tenang, benda jelas, karakter paling jelas. Kekuatan motif sekitar 0,4–0,75.
5. Lolos pemeriksa gaya, **lalu dilihat di samping karakter**. Pemeriksa tidak tahu gambar yang jelek.
6. Banyak pilihan bukan banyak kejutan: tiap barang baru tetap punya fungsi dan cara mendapatkannya sendiri.

### Biaya yang terukur

Diukur di komputer kerja, 22 Desember 2026: satu ruangan kosong sekitar 2 detik dan 50 KB, satu tanaman seperempat detik dan 22 KB. Varian baru hanya satu baris. Yang tetap memakan waktu adalah melukis **bentuk pertama** tiap keluarga dan memeriksanya dengan mata.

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
