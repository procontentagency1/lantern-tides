# Mengubah dan menghias: konsep lengkap

22 Desember 2026. Pemilik topik ini: cat, motif, model, lukisan, dan gaya kapal. **Semuanya masih rancangan**, kecuali yang bertanda ✅ di bagian 9. Keputusan Ardy ada di bagian 12.

## 1. Tujuannya

Kapal dan isinya terasa **milik pemain**, dan selalu ada satu hiasan lagi yang hampir didapat. Seperti di Stardew, menata adalah kegiatan sendiri, bukan pelengkap.

Berhasil kalau: pemain memotret kapalnya untuk dipamerkan, dan dua pemain tidak punya kapal yang sama.

## 2. Tujuh aturan

Ringkasan semua aturan game: [RULES.md](RULES.md).

1. **Membuka butuh usaha, memakai gratis.** Sekali didapat, dipakai dan diganti sepuasnya.
2. **Rupa dan kekuatan dipisah.** Cat, motif, bagian, dan bentuk kapal **tidak memberi bonus**. Kalau rupa punya bonus, orang memilih yang kuat, bukan yang disukai. Kekuatan datang dari model barang, alat, dan Refit.
3. **Tidak ada pilihan yang jelek.** Hanya contoh warna yang sudah diuji di semua benda. Tidak ada pemilih warna bebas.
4. **Satu cara untuk semuanya:** sentuh bendanya, pilih, langsung terlihat, bisa diurungkan.
5. **Semua datang dari dunia:** bahan, teman, tempat, atau kejadian. Tidak ada toko uang sungguhan, dan tidak ada undian.
6. **Tidak ada yang hilang.** Barang yang disimpan tetap ingat cat, model, dan lukisannya. Festival yang terlewat kembali tahun depan.
7. **Tetap terbaca.** Pintu, tangga, kemudi, dan papan toko selalu jelas, apa pun catnya.

## 3. Satu model: enam lapis

Setiap benda dijelaskan dengan enam lapis yang sama. Pemain cukup belajar sekali, dan kodenya cukup satu.

| Lapis | Pertanyaannya | Mengubah |
|---|---|---|
| **Letak** ✅ | Di mana? | Tempat, arah |
| **Gaya** | Bentuknya bagaimana? | Rupa: kursi kapten, kursi pondok |
| **Cat** | Warna apa? | Rupa |
| **Motif** | Bergambar apa? | Rupa |
| **Isi** | Memuat apa? | Cerita: lukisan, foto, koleksi di rak |
| **Model** | Bisa apa? | **Kegunaan** |

| Yang diubah | Letak | Gaya | Cat | Motif | Isi | Model |
|---|---|---|---|---|---|---|
| Perabot kayu, 22 benda | ✅ | Ya | 1–2 bagian | – | Rak: koleksi | Sebagian |
| Perabot kain, 6 benda | ✅ | Ya | Kayu dan kain | Kain | – | Sebagian |
| Lampu dan logam, 8 benda | ✅ | Lampu | 1 bagian | – | – | Lampu |
| Pot dan tanaman, 5 benda | ✅ | Pot | Pot | Pot | Jenis tanaman | Penyangga |
| Karpet, 2 benda | ✅ | Ya | 2 warna | Ya | – | – |
| Lukisan | ✅ | Bingkai | Bingkai | – | **Gambarnya** | – |
| Dinding dan lantai | – | Papan bawah | Ya | Ya | – | – |
| Kapal | – | Ujung kapal, bagian | 5 bagian | Bendera | Papan nama | Refit |

Hitungan ini dari 50 benda yang ada: **43 bisa dicat**. Tujuh tidak: roti, buah, tumpukan buku, logbook Kakek, panci tembaga, denah, dan pelampung. Warnanya bagian dari jati dirinya.

## 4. Cat

**22 warna, lima asal.** Tiap warna punya nama dan cerita asalnya.

| Asal | Warna | Cara membuka |
|---|---|---|
| Awal · 2 | Kayu alami, linen putih | Sudah ada |
| Temuan · 5 | Hijau rumput laut | 5 Kelp |
| | Merah lobak | 3 Bubble radish |
| | Merah muda kerang | 3 Clam |
| | Walnut | 6 Driftwood, 1 Scrap metal |
| | Biru kaca laut | 2 Sea glass |
| Teman · 2 | Kuning teh | Nell |
| | Ungu muda, racikan sendiri | Cleo si pelukis |
| Suar · 5 | Biru malam, lalu satu warna khas tiap wilayah | Tiap suar menyala |
| Logam · 4 | Tembaga, besi, perak, emas | Refit logam itu |
| Musim · 4 | Bunga semi, matahari, daun gugur, salju | Festival musim itu |

**Kenapa harganya begitu.** Saya hitung barang hanyut selama 60 hari di game sekarang. Rata-rata per hari dekat rumah: 5 kayu, 3 kelp, 2,5 logam, dan hanya **0,1 kaca laut**. Di seluruh laut: 1,8 kaca laut. Jadi hijau didapat dalam dua hari di rumah, sedangkan biru mengajak pemain berlayar ke Shell Islet. Itu disengaja: satu warna mudah, satu warna jadi tujuan.

**Meja cat** dibuat setelah dapur diperbaiki: 3 kayu, 1 logam. Itulah yang membuka semua cat.

## 5. Kedalaman variasi

Bisa diubah saja tidak cukup. Pilihannya harus banyak **dan terasa berbeda**.

### Pelajaran dari percobaan

![Enam motif kali enam pasang warna](img/custom-wallpaper.webp)

Enam motif dan enam pasang warna menghasilkan 36 wallpaper dalam 3 detik. Setelah dilihat berdampingan:

- **Warna mengubah suasana.** Tiap kolom terasa seperti ruangan lain.
- **Motifnya terasa mirip,** karena semuanya gambar kecil yang disebar. Menambah 30 gambar kecil tidak akan menolong. **Yang menolong adalah susunan yang berbeda.**
- **Hijau di atas hijau hampir hilang.** Beda terangnya hanya 9, sedangkan pasangan lain 35 ke atas. Aturannya: **minimal 30**. Pemeriksa otomatisnya dibuat di babak 3.

### Enam susunan wallpaper

**Sudah dibuat di 1b1e** (`art/kit/papers.py`): keenam susunan, 21 motif, 21 wallpaper jadi. Yang dipakai di kapal baru lima; memilih sendiri tetap babak 3.

| Susunan | Rasanya | Contoh |
|---|---|---|
| **Tersebar** ✅ kit | Ringan | Ranting, bintang, jangkar |
| **Garis** | Rapi, membuat ruangan terasa tinggi | Garis tenda, garis tipis berbunga |
| **Sulur** | Tumbuh, hidup | Tanaman merambat dari bawah ke atas |
| **Ubin** | Padat, cocok untuk dapur | Ubin biru, sisik ikan, anyaman |
| **Pita** | Tenang, hiasan hanya di satu garis | Ombak, deretan burung camar |
| **Pemandangan penuh** | Istimewa, satu gambar besar | Hutan bambu, bawah laut, langit malam |

### Target jumlahnya

"Terasa beda" adalah perkiraan saya, bukan hasil perkalian. Perkalian selalu terdengar besar, padahal banyak hasilnya mirip.

| Keluarga | Bahan penyusun | Perkalian | Terasa beda |
|---|---|---|---|
| **Wallpaper** | 40 motif dalam 6 susunan · 12 pasang warna · 4 papan bawah | 1.920 | sekitar 150 |
| **Lantai** | 10 jenis: papan, tulang ikan, kotak catur, batu, ubin, anyaman, bata, mozaik, papan cat, geladak · 8 warna | 80 | sekitar 40 |
| **Karpet** | 5 bentuk · 12 motif · 12 pasang warna | 720 | sekitar 60 |
| **Perabot** | 14 benda dasar · **6 gaya** · 22 warna | 1.848 | sekitar 84 bentuk |
| **Tirai, selimut, bantal** | 4 potongan · motif dinding · warna | ratusan | sekitar 40 |
| **Lampu** | 8 bentuk · 6 kap · 4 warna cahaya | 192 | sekitar 30 |
| **Tanaman** | 20 jenis · 5 pot · warna pot | ratusan | sekitar 50 |
| **Lukisan** | 40 tokoh · 12 latar · 4 suasana · 8 bingkai | ribuan | sekitar 200 |
| **Pernak-pernik** | 60 benda kecil dalam 6 tema | 60 | 60 |
| **Kapal** | 5 bentuk · 18 bagian · 5 tempat cat · bendera bermotif | sangat banyak | tiap kapal berbeda |

### Enam gaya perabot

Kursi, meja, ranjang, lemari, dan lainnya punya bentuk berbeda di tiap gaya. Boleh dicampur sesukanya.

| Gaya | Bentuk khasnya | Asalnya |
|---|---|---|
| **Kettle** | Kayu hangat, tiang bulat. Yang sekarang | Awal |
| **Driftwood** | Kayu laut pucat, tidak lurus, tali | Dibuat sendiri |
| **Cottage** | Lengkung, dicat pucat, ukiran bunga | Fernwick |
| **Captain** | Kayu gelap, sudut kuningan, laci banyak | The Breakwater |
| **Garden** | Rotan, teralis, bantal daun | Teman baik Nell |
| **Tidefolk** | Lengkung kerang dan kaca laut | Desa Tidefolk |

**Sudah bisa didapat sejak 1b1e:** Driftwood (bengkel), Captain (Tobi), dan Cottage (Marisol), masing-masing sepuluh benda. Asal di tabel di atas berlaku lagi saat Fernwick dan Breakwater punya toko.

Kaki, sandaran, pegangan, dan sudut dibuat sebagai potongan yang bisa ditukar. Jadi 84 bentuk lahir dari sekitar 14 resep dan 6 set potongan, bukan 84 gambar satu per satu.

### Pernak-pernik

Enam tema, masing-masing sepuluh: **laut, kebun, dapur, perjalanan, musim, kenangan.** Tiap benda tetap punya fungsi, memakai kegiatan yang sudah ada: dibaca, diputar, ditiup, diisi, dinyalakan, atau dilihat. Contohnya kotak musik, botol berisi kapal, teko, lonceng angin, stoples kerang, kartu pos.

### Dari mana didapat

| Cara | Untuk |
|---|---|
| **Membeli** dari Cleo, tiga pilihan yang berganti tiap minggu | Motif dan lantai. Sekaligus tempat menghabiskan koin |
| **Menemukan** di tempat asalnya | Motif khas tempat |
| **Membuat** di bengkel | Gaya Driftwood, karpet, sebagian pernak-pernik |
| **Diberi** teman dan festival | Gaya perabot, motif musim |
| **Buku pola Cleo**, hadiah persahabatan penuh | Semua yang pernah terlihat jadi bisa dipesan kapan saja |

### Supaya banyak pilihan tidak membingungkan

1. Pilihan terbuka sedikit demi sedikit. Di minggu kedua yang terlihat sekitar 20, bukan 2.000.
2. Dikelompokkan menurut tema, dengan baris **Recent** dan **Favourites** di atas.
3. **Matching set:** satu sentuhan memasang dinding, lantai, dan kain yang serasi. Sesudah itu bebas diubah.
4. **Surprise me:** pasangan acak dari yang sudah lolos pemeriksaan.
5. **Save this look:** tiga simpanan tampilan per ruangan.

### Aturan menambah variasi

0. **Indah saat digabung.** Dilihat di ruangan berisi perabot dan di kota utuh sebelum diterima (`docs/ART.md`, "Beauty first"). Satu permukaan yang ramai ditemani yang tenang.
1. **Susunan dulu, gambar kemudian.** Tambah susunan baru sebelum menambah motif di susunan lama.
2. **Harus terbedakan di HP** pada ukuran asli, tanpa membaca namanya. Kalau dua terlihat sama, satu dibuang.
3. **Lolos kontras** (minimal 30) dan tetap tenang di belakang karakter.
4. **Punya asal dan nama.** Tidak ada isi yang muncul begitu saja.
5. **Per gelombang.** Satu keluarga dibuat sampai bagus dulu, baru diperbanyak.

## 6. Lukisan

**Lukisannya sederhana, lucu, dan enak dilihat.** Orang, hewan, benda, atau pemandangan bergaya kartun. Tidak perlu rinci. Yang penting langsung terbaca dari seberang ruangan.

![Contoh pertama, dilukis dengan kit](img/custom-pictures.webp)

Delapan contoh ini tersusun dari 5 latar dan 7 tokoh (`art/kit/pictures.py`). Kucing yang sama bisa tidur di kamar atau di padang rumput.

### Susun sendiri di kuda-kuda

| Pilihan | Isi | Target |
|---|---|---|
| **Tokoh** | Orang, hewan, benda | 40 |
| **Latar** | Laut, senja, malam, padang, hutan, salju, kamar, polos | 12 |
| **Suasana** | Cerah, hangat, malam, sketsa pensil | 4 |
| **Bingkai** | Bentuk, lalu cat | 8 |
| **Judul** | Terisi sendiri, boleh diganti | – |

- Tiap tokoh mencatat latar yang cocok, jadi tidak ada kucing tidur di atas laut.
- **Tokoh terbuka saat ditemui.** Memberi makan kucing pelabuhan membuka lukisan kucing. Melihat paus membuka paus. Berteman dengan Tobi membuka potret Tobi. Buku sketsa jadi catatan hal-hal yang pernah kamu lihat.
- Biayanya 1 kayu, 1 kelp, dan satu jam. Tidak ada hasil yang gagal.

| Kelompok tokoh | Contoh | Jumlah |
|---|---|---|
| Hewan | Kucing, camar, paus, Puffhen, berang-berang, kepiting | 14 |
| Orang | Gadis bertopi jerami, Tobi dengan palunya, si kembar, Kakek dari belakang | 12 |
| Benda | Bunga dalam vas, teko, lobak, buku dan kacamata | 8 |
| Kapal dan bangunan | Perahu layar, mercusuar, warung malam | 6 |

### Cara kedua: melukis pemandangan yang terlihat

![Pemandangan dari game, berbingkai](img/custom-paintings.webp)

Kuda-kuda di luar ruangan juga bisa memotret pemandangan saat itu: tempat, jam, dan **kapalmu sendiri**. Isi gambar di atas benar-benar pemandangan game sekarang. Cara ini tidak butuh aset baru, dan cocok untuk kenangan: kapal lama terlihat kecil dibanding sekarang.

### Gunanya

| Kegunaan | Contoh |
|---|---|
| **Dilihat** | Satu kalimat kecil, berbeda menurut tokohnya |
| **Hadiah** | Orang menyukai lukisan dirinya, hewannya, atau tempat asalnya |
| **Permintaan** | Cleo ingin "sesuatu yang tidur" atau "The Breakwater saat senja" |
| **Pameran** | Menggantung lukisan di museum Edda, lalu warga berkomentar |
| **Sketsa Kakek** | Di bawah |

**Sketsa Kakek Wren.** Kakek memang melukis: di kamar ada lukisannya, dan Salma pernah menertawakan yang pertama. Karena itu ada **lima sketsa yang belum selesai, satu tiap wilayah.** Tiap sketsa menunjukkan tempat dan jam. Berdiri di titik yang sama, pada jam yang sama, lalu selesaikan. Di baliknya ada tulisan asli Kakek semasa hidup.

**Sengaja tidak dibuat:** menggambar bebas dengan jari. Di layar HP hasilnya sering mengecewakan dan tidak menyatu dengan gaya game.

## 7. Model: barang yang makin berguna

Satu-satunya lapis yang mengubah kegunaan. Dibuat di meja bengkel, paling banyak dua model per barang.

| Barang | Model | Yang berubah |
|---|---|---|
| Kursi | + bantal | Duduk memulihkan tenaga lebih cepat |
| Meja | + taplak | Dua hidangan untuk sarapan |
| Rak buku | + kaca | Memajang koleksi, membuka cerita |
| Peti | + label | Isinya terbaca dari dapur dan bengkel |
| Pot | + penyangga | Tanaman merambat yang bisa dipanen |
| Lampu | + kap | Kamar lebih hangat: tenaga pagi naik sedikit |
| Ranjang | + selimut tebal | Tidur larut tidak mengurangi tenaga pagi |

## 8. Kapal

![Garis lambung dicat dari gambar yang sekarang](img/custom-hull.webp)

| Lapis | Isi | Dibuka oleh |
|---|---|---|
| **Cat**, 5 bagian | Lambung, garis, bendera. Dinding dan atap lewat slot tiap bangunan (8b) | Minggu kedua, saat Tobi memanjangkan lambung. Dinding dan atap: bangunan tingkat 2 |
| **Bagian**, sekitar 18 | Pagar, hiasan haluan, lentera kapal. Jendela, pintu, dan cerobong lewat slot (8b) | Refit, teman, festival, Logbook |
| **Kenangan suar**, 5 | Satu benda tergantung di kapal | Tiap suar |
| **Bentuk**, 5 | Haluan, buritan, dan garis lambung | Tabel berikut |

| Bentuk | Siluet | Terbuka |
|---|---|---|
| **The Kettle** | Bulat dan gemuk, warisan Kakek | Awal |
| **Garden Barge** | Haluan lebar dan datar | Refit Tembaga dan 10 jenis panen |
| **Fishing Smack** | Buritan rendah dekat air | Berteman baik dengan Pell |
| **Pathfinder** | Haluan tajam dan ramping | Tiga suar |
| **Lantern Boat** | Buritan tinggi dengan lentera besar | Lima suar |

- **Bentuk hanya mengubah ujung kapal.** Petak ruangan tetap, jadi susunan selalu muat.
- Bentuk dikerjakan Tobi semalam, dan paginya pemain menarik terpalnya. Mengganti ke bentuk yang sudah dimiliki tidak bayar.
- Kapal tetap bernama The Kettle apa pun bentuknya. Papan namanya boleh ditambah nama kecil dari pemain.

## 8b. Luar bangunan: tiap tingkat membuka satu slot

**Rumah topik ini.** Idenya dari Ardy, disetujui 25 Desember 2026 ("Alhamdulillah cocok semua bro"). Sebabnya: rumah di awal game sudah terlalu indah, jadi naik tingkat kurang terasa. Baris bertanda *(usulan)* adalah rincian dari saya.

| Tingkat | Slot yang terbuka | Contoh isinya |
|---|---|---|
| **1** | Belum ada | Rumah tua yang **pudar tetapi tetap indah** |
| **2** | **Warna** dinding dan atap | Toska, merah bata, krem |
| **3** | **Atap dan cerobong** | Genting, jerami, kayu. Atap kaca dipesan di Tobi |
| **4** | **Jendela dan pintu** | Bulat, melengkung, jendela menonjol |
| **5** | **Hiasan khas** | Bunga rambat, lentera, balkon kecil |

**Tidak pernah jadi lebih jelek:**
1. **Slot baru langsung terisi bagian yang bagus.** Pemain yang tidak suka menghias tetap melihat rumahnya naik kelas.
2. **Kondisi dasarnya membaik sendiri tiap tingkat:** cat segar, kayu kokoh, lampu bertambah. Tidak perlu dipilih.
3. **Semua bagian sudah dicocokkan,** jadi campuran apa pun enak dilihat. Diganti kapan saja, gratis, dan bisa diurungkan.
4. **Hanya rupa, tanpa bonus** (aturan 2 di bagian 2). Tetapi tiap bagian menjawab sentuhan: cerobong mengepul, jendela terbuka, balkon bisa diduduki.

**Pudar tetapi indah, artinya:** warna yang lembut karena matahari, papan yang ditambal rapi, bunga liar di sudut, cahaya hangat dari jendela. Tidak ada kotoran, sampah, atau warna abu-abu.

**Dari mana bagiannya:**

| Cara | Isinya |
|---|---|
| **Gratis, begitu slot terbuka** | Tiga pilihan. Tidak menunggu kejadian apa pun |
| **Dibeli atau dibuat di Tobi, kapan saja** | Sumber utamanya, dengan koin dan kayu. **Harganya belum dibahas dengan Ardy** |
| **Bonus khas** | Beberapa dari festival, sahabat, atau pulau baru. Festival yang terlewat kembali tahun depan |

**Rincian** *(usulan)*:
- **Bagian yang sudah dimiliki berlaku untuk semua bangunan** yang slotnya terbuka. Tidak dibeli dua kali.
- **Di dalam ruangan** kondisi dasarnya ikut membaik: cat, lantai, dan perabot bawaan. **Hiasan, wallpaper, lantai, dan letak yang sudah kamu ubah tidak disentuh.**
- **Matching set** (bagian 5) memasang satu gaya ke seluruh kapal dengan sekali ketuk, supaya sepuluh bangunan tidak perlu diatur satu per satu.
- **Kincir, kedai, lambung, dan ruang laut** tidak punya atap biasa, jadi memakai padanannya, misalnya baling-baling, tenda, atau jendela kapal. Daftarnya ditulis saat bangunannya dilukis.
- **Ruangan custom** tidak punya lima tingkat. Ia boleh memakai slot tertinggi yang sudah dibuka bangunan mana pun.
- **Simpanan lama:** tampilannya tidak diturunkan. Ruangan yang sudah ada tetap seperti sekarang sampai pemain menggantinya.

**Yang tetap di luar slot:**
- **Lambung kapal, garis, dan bendera** dicat seperti di bagian 8.
- **Benda lepas** yang ditaruh di mana saja dengan Build: tangga, derek, tenda kain, kotak bunga, tempat duduk di atap ([BUILD.md](BUILD.md) 6).
- **Refit A atau B** tetap ada, karena itu soal kemampuan kapal, bukan rupa ([DESIGN.md](DESIGN.md) 7.4).

**Ruginya:** gambarnya jauh lebih banyak, dan kesan pertama harus tetap memikat. Karena itu **dapur dibuat dulu** dan dinilai Ardy (rilis C8, [ROADMAP.md](ROADMAP.md)) sebelum bangunan lain.

**Lulus kalau** kelima gambar dapur diacak, dan orang yang belum pernah melihatnya bisa mengurutkan tingkatnya, tetapi tetap menyebut tingkat 1 indah.

## 9. Yang sudah dibuktikan, dan yang belum

| Pertanyaan | Hasil |
|---|---|
| Bisakah satu gambar memakai semua warna? | ✅ **Ya.** Beda dengan lukisan aslinya rata-rata 0,3 dari 255, tidak terlihat. Dicoba di ranjang dan meja kecil, empat warna (`art/kit/repaint.py`) |
| Jalan di browser, juga saat dibuka langsung dari berkas? | ✅ Ya. Satu ranjang 3 milidetik di komputer kerja |
| Berapa besar berkasnya? | Sekitar **4–5 kali** gambar biasa. Impas mulai warna kelima. Untuk 43 benda kira-kira 1–1,4 MB |
| Bisakah lambung dicat, padahal bukan buatan kit? | ✅ Garisnya bisa. Pelampungnya ikut berubah, jadi butuh batas area yang digambar tangan |
| Bisakah lukisan kartun dibuat dari resep? | ✅ Ya. Delapan lukisan dalam 1,2 detik |
| Berapa besar lukisan susun? Tokoh 3,5 KB, latar 2,7 KB. Jadi 40 tokoh dan 12 latar sekitar **0,2 MB**. Kalau tiap pasangan disimpan utuh, sekitar 3,4 MB |
| Bisakah lukisan dibuat dari pemandangan? | ✅ Ya, kelima contoh diambil dari game |
| Lima susunan wallpaper lain, gaya perabot | Belum dicoba. Baru susunan tersebar yang ada |
| Bisakah lukisan disimpan sebagai gambar? | ❌ Tidak untuk pemandangan saat game dibuka dari berkas, karena browser melarangnya. **Jadi yang disimpan resepnya**, lalu digambar ulang |
| Dinding dan atap kapal | Belum dicoba. Bunga dan jendela menempel di sana, jadi lebih sulit |
| Kecepatan di HP sungguhan | Halaman ujinya siap (`lab/paint.html`), menunggu dibuka di HP Ardy. Di komputer kerja 2,3 milidetik per ranjang |

![Satu gambar, empat warna selimut, diwarnai di browser](img/custom-paint.webp)

## 10. Cara membangunnya

**Data.** Satu bentuk untuk semua. Yang tidak ada berarti bawaan, jadi simpanan lama tetap terbuka.

```js
// a thing in a room
{ i: 'bed', x: 208, y: 0, g: 'cottage', c: ['walnut', 'kelp'], p: 'sprig', m: 'quilt' }
// a painting: a recipe, not a picture. Either put together, or a view
art[11] = { who: 'cat', scene: 'meadow', mood: 'warm', name: '...', day: 9 }
{ i: 'canvas', x: 90, y: 100, c: ['brass'], art: 12 }
art[12] = { at: 'fernwick', x: -14650, y: 430, w: 620, hour: 9, season: 0, weather: 0, mood: 'plain', name: '...', day: 14, ship: {...} }
// what the player has unlocked, once and for ever
own = { color: [], motif: [], floor: [], style: [], subject: [], scene: [], part: [], shape: [], model: [] }
```

- ✅ **Penyimpanan sudah menyimpan bendanya utuh** (`stash`), jadi cat tidak akan hilang. Simpanan lama dikonversi.
- Lukisan menyimpan salinan kecil susunan kapal saat itu. Tanpa itu, lukisan lama ikut berubah saat kapal diubah.
- Nama buatan pemain selalu dibersihkan sebelum tampil.
- Paling banyak 40 lukisan.

**Gambar.** Tiap benda menyatakan bagian catnya di kit, misalnya kayu = `oak`, kain = `red_cloth`. Pembungkus menyimpan dasar dan tiga lapis terang-gelap. Game mewarnai sekali, menyimpan hasilnya, lalu tinggal menempel.

**Tampilan.** Tidak ada mode baru. Di **Decorate**, sentuh benda lalu tekan **Paint**. Sentuh dinding kosong untuk motif. Di **Arrange**, sentuh lambung, atau sebuah bangunan untuk membuka slotnya (8b). Panelnya di bawah layar, dan benda tetap terlihat di atasnya.
- Contoh warna minimal 44 piksel, enam per baris.
- Yang tampil: semua yang dimiliki, dan **dua terdekat** beserta cara mendapatkannya.
- **Paint all like this** mewarnai semua benda sejenis di ruangan itu.

**Tes yang wajib ada.** Tiap warna di tiap keluarga lolos `check.py` · cat bertahan setelah disimpan, dipindah, dan dimuat ulang · simpanan lama terbuka · lukisan sama setelah dimuat ulang · semua tombol bisa ditekan di HP kecil.

## 11. Urutan dan ritme

| Kapan | Yang dibangun | Lulus kalau |
|---|---|---|
| **Rilis 1** ✅ | Uji cat satu ranjang, penyimpanan baru | Satu ranjang dicat di HP Ardy tanpa tersendat |
| **Babak 3, menata** | Meja cat, 7 warna pertama, **12 motif dalam 4 susunan**, 4 lantai, 2 gaya perabot | Kamu mengecat ulang kamar tanpa disuruh |
| **Babak 3, lukisan** | Kuda-kuda, **12 tokoh, 6 latar**, 4 bingkai, lukisan pemandangan, 10 pernak-pernik, model barang | Dindingmu penuh, dan kamu mencari dinding lagi |
| **Babak 3, kapal** | Cat kapal, slot luar bangunan (8b, dapur lebih dulu di C8), kenangan suar, sketsa Kakek pertama | Kapalmu dikenali dari jauh |
| **Babak 4** | Bentuk kapal, warna Tembaga | Kamu mengincar bentuk berikutnya |
| **Babak 5–8** | Satu gelombang isi tiap rilis: warna musim, gaya perabot, motif wilayah, tokoh lukisan | Tiap gelombang lolos aturan di bagian 5 |

**Kenapa cat tidak dimajukan ke babak 1.** Hadiahnya datang dari tempat dan orang, yang baru hidup di babak 1 dan 2. Kalau terlalu cepat, menunya hanya berisi beberapa warna lalu habis.

**Ritmenya.** Kalau semuanya selesai, ada sekitar 228 hadiah: 20 warna, 38 motif, 10 lantai, 5 gaya perabot, 40 tokoh, 12 latar, 8 bingkai, 18 bagian kapal, 4 bentuk kapal, 7 model, 5 sketsa, 1 buku pola, 60 pernak-pernik. Setahun di game 84 hari, jadi rata-rata satu hadiah tiap hari selama lebih dari dua setengah tahun. Tidak semuanya harus ada di tamat pertama.

**Yang tidak dikerjakan sebelum terbukti:** kalau menata tidak membuatmu ingin mengecat lagi, lukisan dan seterusnya ditinjau ulang, bukan langsung dilanjutkan.

## 12. Risiko dan keputusan

| Risiko | Penjagaannya |
|---|---|
| Ruangan jadi ramai dan karakter tenggelam | Kekuatan motif dibatasi, tiap warna diperiksa di samping karakter |
| Terlalu banyak pilihan | Aturan "dua terdekat", dan satu lapis baru pada satu waktu |
| Bahan cat bersaing dengan perbaikan | Meja cat baru muncul setelah dapur selesai |
| Unduhan membesar | Tidak menurunkan kualitas (PLAN.md). Lapis cat dan gaya perabot hanya dimuat kalau dimiliki pemain |
| HP lambat saat masuk ruangan penuh cat | Diwarnai beberapa benda per bingkai, lalu disimpan |

**Sudah diputuskan Ardy, 22 Desember 2026:**

1. Bentuk kapal hanya rupa, tanpa bonus.
2. Selain lukisan kartun, pemain juga bisa melukis pemandangan yang terlihat.
3. Lima sketsa Kakek masuk cerita, satu tiap wilayah.
4. Contoh warna pilihan, bukan pemilih warna bebas.
