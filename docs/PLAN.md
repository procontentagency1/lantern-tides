# Rencana berikutnya

22 Desember 2026. Rancangan lengkapnya di [DESIGN.md](DESIGN.md). Berkas ini ditulis dalam bahasa Indonesia karena Ardy yang membaca dan menyetujuinya.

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
| **Rilis 1a.** Suara, rasa kena, dan Pip | ✅ Selesai dibangun, menunggu penilaian Ardy di HP |
| **Rilis 1a2.** Langit dan laut hidup | ✅ Selesai dibangun dan live, menunggu penilaian Ardy di HP |
| **Rilis 1a3.** Kapal dilukis ulang | ✅ Live sejak 22 Desember 2026. Kata Ardy: jauh lebih indah |
| **Optimalisasi besar.** Gambar jadi tumpukan lembar, tampilan tetap sama | ✅ Live sejak 22 Desember 2026. Ardy: masih patah-patah di HP dan laptop. Lihat bagian kedua |
| **Optimalisasi besar, bagian kedua.** Kartu grafis melukis semuanya sendiri, dan penghitung kecepatan di layar | ✅ Live dan **dinilai Ardy 22 Desember 2026: sangat lancar di laptop dan HP**. Angka penghitungnya belum dicatat |
| Mode sandbox (`?sandbox`): lompat ke momen, tempat, dan jam mana pun | ✅ Selesai |
| Setelan baju kedua, lalu template orang dan bangunan | Pindah ke babak 3. Rencananya di bawah, "Sistem aset yang saling terhubung" |
| Cat, lukisan, model barang, gaya kapal | Konsep lengkap di [CUSTOMIZE.md](CUSTOMIZE.md), cara mewarnainya terbukti. Belum dibangun |
| **Rilis 1b: turun ke darat** | 🔨 1b1 **live sejak 22 Desember 2026**, menunggu penilaian Ardy di HP |
| **Rilis 1b2: Gullrest, kapak, tas, hadiah, hati** ✅ | Selesai dibangun 23 Des 2026, di cabang `claude/living-town`, belum di situs |
| **Rilis 1b3: kota untuk bersantai** ✅ | Selesai dibangun 23 Des 2026, di cabang `claude/living-town`, belum di situs |
| **Rilis 1c: cerita hari 1–7** | ✅ 1c1 dan 1c2 selesai dibangun 23 Des 2026, di cabang, menunggu dinilai Ardy. Lembarnya di bawah |
| **Rilis 1b1b: gerakan dan Sail here** | ✅ **Live sejak 22 Desember 2026**, menunggu penilaian Ardy di HP |
| **Rilis 1b1c: kota hidup** | 🔨 Selesai dibangun 23 Desember 2026. Menunggu Ardy menilai gambar dan kalimatnya, belum live |
| **Rilis 1b1d: masuk ke bangunan** | 🔨 Selesai dibangun 23 Desember 2026: toko Marisol dan bengkel Tobi, berbelanja di dalam. Belum live |
| **Rilis 1b1e: ragam** ✅ | Selesai dibangun 23 Des 2026, belum di-push. 25 permukaan, 21 wallpaper, 8 kayu berserat sendiri, tiga gaya perabot, dinding-atap-pintu baru. Indah dulu, baru beragam |
| Naik ke GitHub | ✅ Sebagai Lantern Tides |

## Urutan babak

**Diganti 24 Desember 2026 oleh [ROADMAP.md](ROADMAP.md)**, jalan bertahap sampai versi 1. Tabel di bawah tetap sebagai sejarah; lembar rilis tetap ditulis di dokumen ini.

Disetujui Ardy, 22 Desember 2026. Disusun per **waktu bermain**: tiap babak bisa dimainkan dari awal sampai akhir. Isi tiap sistem ada di [SYSTEMS.md](SYSTEMS.md).

| Babak | Rilis | Lulus kalau |
|---|---|---|
| **1. Tujuh hari** | **1a** suara, rasa kena, dan Pip · **1a2** langit dan laut hidup *(dibangun)* · **1a3** kapal dilukis ulang *(dibangun)* · **1b** turun ke darat sebagai layar sendiri, lalu tas, sabuk, kapak, Gullrest · **1c** cerita hari 1–7, papan permintaan, enam kejutan, kolam Shell Islet, pasar purnama | Setelah hari 7, Ardy membuka hari 8 tanpa disuruh |
| **2. Suar pertama** | **2a** memancing, Pell, lomba *(2a1 dibangun)* · **2a+** pesan yang tidak menutupi, bisa dipasang, muat bertahap, pelajaran memancing *(dibangun)* · **2a+c** rakit, ladang *(c1 dibangun)*, Puffhen, pengaduk *(c2 dibangun)* · **2a+i** barang kecil dipoles · **2a+f** percobaan memancing di bawah air · **2a+p** teman jalan dan kemampuannya · **2a+e** berlayar karena enak · **2a+d** lemari sederhana · **2a+b** lompat yang ada gunanya · **2a++** dapur level 2 · **beres-beres** · **2b** hati, dua belas kisah, keahlian, bensin dan Turbo · **2d** adopsi, Flower Festival, suar dan jalurnya yang gratis bensin, anak paus | Satu musim utuh. Orang lain bisa menamatkannya |
| **3. Rumahku** | **Tiga level tiap ruangan** (DESIGN 7.5) · Cat, motif, lukisan · Tinker dan mesin · kambing · ruangan tambahan dan palka · baju · **warung terapung**, lalu kru | Kapalmu berbeda dari kapal orang lain |
| **4. Di bawah tebing** | Gua 10 lantai, dua senjata, pandai besi, alat Tembaga, Refit pertama | "Satu lantai lagi" |
| **5. Musim panas dan Fernwick** | Cabang warung, proyek kota pertama · Musim berganti, delapan tanaman, suar kedua, dua festival, penumpang Nell | Pergantian musim ditunggu |
| **6–8** | Satu wilayah dan satu musim tiap babak: Saltmarrow, Kelp Cathedral, lalu akhir cerita | Tamat, lalu tetap bisa main |

**Titik tinjau terbesar: akhir babak 2.** Kalau satu musim belum nagih, babak 3 sampai 8 berhenti dulu.

**Dari urutan lama:** rilis 2 → 1a dan 1c · rilis 3 dan 4 → 1b · rilis 5 → 1c dan babak 3 · rilis 6 dan 6B → babak 3 · rilis 7 → 2a · setelan baju kedua → babak 3.

### Cara kerja

1. **Lembar rilis dulu,** seperti 1a di bawah. Ardy setuju, baru dibangun.
2. Satu rilis pada satu waktu. Isinya dikunci setelah disetujui.
3. Ide baru masuk "Kotak ide" di [SYSTEMS.md](SYSTEMS.md), dipilih saat rilis berikutnya disusun. Pengecualian: bug, dan yang membuat game tidak enak dimainkan.
4. Rinci hanya untuk babak yang dekat.
5. Selesai artinya: tes lolos, dokumen diperbarui, live, dan **Ardy sudah memainkannya di HP**.
6. Poles gambar paling banyak seperlima dari satu rilis.

## Optimalisasi besar

**Permintaan Ardy, 22 Desember 2026:** sepuluh kali lebih ringan dan cepat, tanpa membuang efek atau keindahan. **Status: live 22 Desember 2026. Di HP dan laptop Ardy masih patah-patah; sebabnya di bagian kedua, di bawah.**

**Masalahnya:** dulu seluruh gambar dilukis ulang enam puluh kali sedetik, lima sampai enam layar penuh tiap kali, padahal hampir semuanya diam.

**Akalnya:** gambar dipecah jadi sekitar 50 lembar bertumpuk, seperti kaca film animasi lama. Tiap lembar dilukis sekali, sedikit lebih lebar dari layar, lalu hanya digeser oleh kartu grafis. Yang bergerak punya lembar kecil sendiri. Tidak ada efek yang dihapus atau dikecilkan.

Komputer kerja tanpa kartu grafis, 720 x 290, versi live → versi baru:

| Adegan | Dilukis tiap gambar | Perintah lukis | Kerja prosesor halaman | Kerja kartu grafis (di sini ditiru prosesor) | Gambar per detik |
|---|---|---|---|---|---|
| Geladak, siang | 5,1 → 0,6 layar | 598 → 162 | 25 → 9 ms | 2,5 → 7 ms | 43 → 60 |
| Geladak, malam | 6,4 → 0,5 | 808 → 173 | 35 → 10 | 2,6 → 14 | 31 → 60 |
| Berjalan, siang | 7,0 → 0,7 | 663 → 419 | 27 → 14 | 2,7 → 7 | 40 → 60 |
| Berlayar, siang | 5,3 → 0,7 | 750 → 237 | 23 → 12 | 2,7 → 6 | 49 → 60 |
| Berlayar, senja | 6,5 → 0,6 | 1013 → 281 | 30 → 12 | 2,8 → 12 | 36 → 60 |
| Berlayar, malam | 6,5 → 0,6 | 1010 → 288 | 31 → 12 | 2,8 → 11 | 35 → 60 |
| Di ruangan, malam | 6,3 → 1,4 | 420 → 105 | 23 → 11 | 2,5 → 9 | 47 → 60 |

Layar tegak (360 x 670): 26 sampai 45 gambar per detik menjadi 60; yang dilukis turun 3 sampai 12 kali. 60 adalah batas atasnya. Mengukur ulang: `node tests/speed.js <folder versi lama>`.

**Yang harus jujur dikatakan:** yang dilukis turun 5 sampai 13 kali (layar menyamping), tapi kerja prosesor turun sekitar 2 sampai 3,5 kali, bukan sepuluh, dan sebagian pindah ke kartu grafis. Di malam hari, kalau kerja kartu ikut dihitung di komputer ini, jumlahnya turun sekitar 1,5 kali. Komputer kerja tidak punya kartu grafis, jadi bagian "kartu" di sini dikerjakan prosesor dan terlihat berat. Di HP bagian itu dikerjakan kartu grafisnya. **Belum diukur di HP sungguhan.** Memori tambahan untuk lembar-lembarnya 22 sampai 47 MB.

**Lulus kalau** di HP Ardy terasa lebih halus, HP tidak cepat panas, dan tidak ada yang terlihat berbeda.

### Bagian kedua: kartu grafis yang melukis

**Kata Ardy, setelah mencoba bagian pertama:** kadang masih patah-patah, belum signifikan, di laptop pun agak lambat. Boleh memakai akal apa pun, asal tidak mengorbankan gambar dan efek. Juga minta penghitung kecepatan kecil di layar.

**Yang salah di bagian pertama:** angka 60 itu diukur di komputer **tanpa** kartu grafis. Di perangkat **dengan** kartu grafis, menyerahkan satu lembar dari prosesor ke kartu membuat game menunggu 2 sampai 3 milidetik, beberapa kali tiap gambar. Yang lebih terasa: tiap langkah senja dan fajar, dan tiap kali keluar masuk ruangan, seluruh kapal dilukis ulang, dan game berhenti sekejap. Itulah patahannya.

**Akalnya:** tidak ada lagi yang diserahkan. Semua gambar asli masuk ke kartu grafis sekali, di belakang layar muat. Setelah itu kartu menyusun seluruh pemandangan sendiri di tiap gambar: langit, laut, pantulan, kapal, cahaya, juga tubuh hero dengan semua garis dan lipatannya. Lembar cara lama tetap dipakai kalau tidak ada kartu grafis.

Ditiru dengan `node tests/card.js`, 720 x 290, versi live → versi baru:

| Adegan | Kerja halaman per gambar | Jeda terlama |
|---|---|---|
| Geladak, siang | 7,9 → 3,2 ms | 18 → 6 ms |
| Berjalan, malam | 11,3 → 5,0 | 31 → 8 |
| Berlayar, malam | 11,8 → 4,9 | 23 → 7 |
| Di ruangan, malam | 16,3 → 5,4 | 46 → 6 |
| Masuk ruangan | 15,5 → 5,1 | 66 → 7 |
| Keluar ruangan | 11,3 → 3,6 | 37 → 5 |
| Senja | 14,7 → 3,4 | 61 → 6 |
| Fajar | 21,5 → 3,5 | 61 → 6 |

Jatah satu gambar pada 60 per detik adalah 16,7 ms. "Jeda terlama" adalah satu kali melukis yang paling lama.

**Temuan dari pertanyaan Ardy:** *"laptop saya yang cukup kuat sama ngelagnya dengan di HP, jangan-jangan gamenya belum mengambil tenaga perangkatnya?"* Betul. Di versi live banyak lembar punya batas sendiri, sekuat apa pun perangkatnya:

| Berapa kali bergerak per detik | Live | Baru |
|---|---|---|
| Laut | 6–8 | 60 |
| Pantulan kapal | 6–8 | 60 |
| Riak | 6–9 | 60 |
| Buih | 14–18 | 60 |
| Hero saat diam | 18 | 60 |

Diukur di komputer kerja, saat tes lain juga berjalan; tanpa itu angka live sedikit lebih tinggi, tapi batasnya (8 sampai 20 per detik) tertulis di kode. Sekarang batas itu hanya berlaku tanpa kartu grafis, dan untuk dunia yang gelap di luar ruangan yang terbuka (15 per detik). Di layar 120 atau 144 Hz game mengikuti layarnya. Game juga meminta kartu grafis yang kuat kalau ada dua; browser boleh menolak. Settings menyebut nama kartu yang dipakai.

**Yang harus jujur dikatakan:**

- **Belum diukur di HP atau laptop sungguhan.** Kartu grafisnya ditiru. Di sini versi baru tidak dihitung bagian kartunya, sedangkan versi live tetap menunggu kartu tiruan, yang lebih lambat dari kartu asli. Jadi selisih di perangkat asli bisa lebih kecil. Penghitung di layar yang akan menjawabnya.
- **Kerja kartu grafisnya sendiri kira-kira sama:** 4 sampai 6 layar penuh tiap gambar, sama seperti versi live. Kalau yang lambat ternyata kartunya, langkah berikutnya ada di situ. Tandanya di penghitung: `wait` besar, `work` kecil.
- Kartu grafis tiruan dikenali dari namanya. Di sana dipakai cara lama, karena cara baru jauh lebih lambat.
- Dibandingkan berdampingan di 26 suasana, dan hero di 276 momen gerak: sama. Tepinya di beberapa tempat sedikit lebih tajam.

**Kata Ardy setelah mencoba:** sudah sangat lancar, di laptop maupun di HP. Angka fps-nya belum dikirim.

**Lulus kalau** penghitung di HP dan laptop Ardy menunjukkan sekitar 60 dengan `wait` di bawah 34, dan tidak ada yang terlihat berbeda.

## Lembar rilis babak 2

Lembar yang lebih lama, 1a sampai 1c, ada di [ARCHIVE.md](ARCHIVE.md).

### 2a. Memancing, Pell, dan lomba

Lembar ini ditulis agen pada 23 Desember 2026 dengan izin Ardy untuk memutuskan sendiri. Dibangun dalam tiga bagian; tiap bagian disimpan sendiri dan bisa dinilai sendiri.

**Yang dikejar:** "satu lemparan lagi". Ikan kecil hampir selalu dapat, ikan besar membuat jantung berdebar, dan tidak ada yang hilang kalau lepas.

#### 2a1. Memancing (`js/fish.js`)

| Hal | Isinya |
|---|---|
| **Di mana** | Dari geladak saat kapal diam atau pelan, dan dari tepi dermaga serta pantai. Bayangan ikan terlihat di air: sentuh bayangannya, dan dia melempar ke sana |
| **Menunggu** | Pelampung digigit satu sampai tiga kali kecil, lalu tenggelam. Sentuh saat tenggelam. Terlalu cepat hanya membuat ikannya kembali sebentar lagi |
| **Menarik** | Tahan untuk menggulung. Saat ikan melawan, talinya memerah: lepas dulu. Ikan biasa tidak pernah memutus tali |
| **Sembilan ikan** | Menurut tempat dan jam. Nama dan sifatnya dari Halcyon, milik Ardy sendiri |
| **Buku ikan** | Halaman di Logbook: bayangan sampai tertangkap, petunjuk tempat dan jam, ukuran terbesar |
| **Dua masakan** | Ikan bakar dan pai ikan |
| **Tenaga** | 2 per lemparan yang mendapat ikan. Lepas tidak memakan tenaga |

#### 2a2. Breakwater dan Pell ✅ dibangun

`js/breakwater.js`. **Dibangun 23 Desember 2026**, belum dinilai Ardy. Di sandbox: "Pell and the Breakwater". Umpan menjadi satu pelampung gabus yang dipakai terus, supaya tidak ada barang habis pakai yang harus diingat. Tambahan: lonceng kabut.

| Hal | Isinya |
|---|---|
| **Breakwater dilukis ulang** | Pemecah gelombang dari granit, mercusuar putih yang padam, pondok Pell beratap rumput, bukit angin. Gambar lama dihapus |
| **Pell** | Penjaga suar. Menjual umpan dan joran yang lebih baik. Joran lama Kakek sudah ditemukan sendiri di geladak sejak hari ke-2 (2a1), supaya memancing tidak menunggu Pell |
| **Layang-layang** | Di bukit: sentuh kiri atau kanan supaya dia menukik dan berputar |
| **Teropong** | Satu pandangan sehari: paus, perahu Salma, cahaya di laut |

#### 2a3. Lomba ✅ dibangun

**Dibangun 23 Desember 2026**, belum dinilai Ardy.

Hari ke-12, lalu tiap 28 hari, jam 10 sampai 16, di dermaga Lantern Harbor (`js/contest.js`). Yang diukur ikan terpanjang. Semua yang ikut mendapat sesuatu; juara mendapat pita untuk dipajang. Tanpa uang pendaftaran dan tanpa taruhan.

**Tidak termasuk:** ikan legenda (babak cuaca), perangkap dan umpan aroma (2b), hati dan kisah Pell (2b), menyalakan suar (2d).

**Dites:** tiap ikan bisa didapat di tempat dan jam yang ditulis bukunya · tarik-ulur menang dengan jari yang sabar, dan ikan biasa tidak pernah lepas karena tali putus · papan ketik dan sentuhan · simpanan lama terbuka tanpa joran · peserta lomba menurut benih hari, jadi tidak bisa diulang dengan memuat simpanan.

### 2a+. Pesan, pemasangan, dan pemuatan

Disetujui Ardy, 23 Desember 2026. **Dibangun dan live 23 Desember 2026**, belum dinilai Ardy di HP.

| Yang ternyata berbeda | Sebabnya |
|---|---|
| Pesan mencoba beberapa tempat: di atas tanda, di kanan, di kiri, di bawah | Hanya "naik" tidak cukup di layar kecil, karena sudutnya penuh tombol |
| Sea pea berbuah enam kali, lalu baknya kosong | Musim belum ada, jadi tanpa batas ia mengalahkan semua tanaman lain |
| Sea pea soup ditambahkan | Tiap barang harus punya lebih dari satu guna |
| Selama pelajaran, gigitan menunggu 9 detik | Pemula butuh waktu membaca kalimatnya |
| Yang ditunggu di awal berkurang sekitar seperlima saja, bukan separuh | Kapal dan Lantern Harbor memang sebagian besar gambarnya. Kunjungan kedua hampir tidak mengunduh apa pun, itu untung terbesarnya |
| Versi baru dibuka saat main berikutnya, atau dari Settings | Mengganti versi di tengah permainan bisa mencampur kode lama dan gambar baru |
| Joran Pell (yang mengembalikan peluang ikan besar) belum ada | Datang bersama Pell di 2a2 |

**1. Pesan tidak menutupi tombol.** Ardy menemukannya di HP: "Look into the pool" tertutup ucapan di atasnya. Sebabnya: tanda aksi (`drawLabel`) dan ucapan (`drawSpeech`) muncul di ketinggian yang hampir sama, dan ucapan digambar belakangan.

| Aturan | Isinya |
|---|---|
| **Tombol menang** | Tanda aksi tetap di tempatnya dan selalu bisa disentuh. Tidak pernah disembunyikan karena ada pesan |
| **Pesan mengalah** | Hanya kalau keduanya bertabrakan, pesan naik ke atas tombol |
| **Satu pesan** | Aksi berikutnya langsung mengganti pesan yang lama |
| **Selalu di dalam layar** | Tidak cukup ruang di atas: pesan bergeser ke samping |

Obrolan cerita tetap di panel berwajah. Dites: di semua tempat dan ukuran layar, tombol dan pesan tidak pernah bertumpuk, dan tombolnya menjawab selama pesan tampil.

**2. Bisa dipasang seperti aplikasi.** Manifest, ikon, layar penuh tanpa bilah alamat, dan bisa dimainkan tanpa internet. Versi baru harus terambil sendiri saat ada internet: pemain tidak boleh tertahan di versi lama. Simpanan tidak disentuh.

**3. Gambar dimuat sesuai tempat.** Sekarang 5,9 MB harus selesai sebelum main. Nanti kapal dan Lantern Harbor dulu, tempat lain menyusul di latar. Tidak boleh ada gambar kosong saat tiba: kalau belum siap, ditunggu di layar gelap yang sudah ada. Diukur sebelum dan sesudah.

**4. Ikan dan kebun diseimbangkan** ([FARM.md](FARM.md) bagian 3, 4, 8, dan 9). Memancing sekarang menghasilkan sekitar 20 kali lipat kebun.

| Yang berubah | Isinya |
|---|---|
| **Ikan** | 5 tenaga per ikan · lima ekor pertama tiap jenis sehari berharga penuh, sisanya setengah · joran lama jarang memikat ikan besar |
| **Kebun** | Satu bak berisi dua, sea pea tiga dan berbuah lagi · tanaman baru sea pea dan mist tulip · benih menunjukkan hari matangnya |

**5. Pelajaran memancing.** Ardy tidak tahu caranya, padahal jorannya sudah ada: hanya satu pesan tujuh detik yang mengenalkannya. Tahap pertama dari "Pelajaran dari Kakek" ([SYSTEMS.md](SYSTEMS.md) bagian 2).

- Joran terlihat di belakang peti dan **diambil sendiri**, bukan tiba-tiba dimiliki.
- Empat langkah, satu kalimat tiap langkah, dan tinggal di layar sampai dilakukan: *Touch a shadow* · *Wait for the float to go under, then touch* · *Hold to reel* · *Let go while the line is red*.
- Satu bayangan pertama datang mendekat dan ditandai. Ikan pertama tidak bisa lepas.
- Buku ikan mendapat halaman **How to**. Yang sudah punya joran tetapi belum pernah menangkap ikan juga mendapat pelajarannya.

Dites: simpanan lama terbuka, bak yang sedang tumbuh tetap tumbuh, harga di warung dan peti kirim sama, dan harga setengah tertulis sebelum menjual.

### 2a+c. Rakit, ladang, Puffhen, dan kucing Kakek

Urutannya disetujui Ardy, 23 Desember 2026: langsung setelah 2a+. Isi dan angkanya di [FARM.md](FARM.md), kucingnya di [SYSTEMS.md](SYSTEMS.md) bagian 8. **Ditambahkan:** rakit terbengkalai sejak hari pertama (FARM bagian 6), jadwal minggu pertama dan tiga ukuran tujuan (SYSTEMS bagian 2), dan misi sampingan yang dilipat ([UI.md](UI.md)). Lembar lengkapnya ditulis sebelum dibangun.

Ardy: "mulai rakit dulu", 23 Desember 2026.

**Tujuan:** tangan selalu punya kerjaan di minggu pertama, dan di hari kelima pemain punya ladang sendiri yang ia bangun dari rongsokan.

Isinya besar, jadi dibangun dalam tiga langkah. Tiap langkah bisa dimainkan dan dinilai sendiri.

| Langkah | Isinya | Dinilai |
|---|---|---|
| **c1. Rakit dan ladang** *(dibangun)* | Rakit rusak di belakang buritan sejak hari pertama, 24 gumpalan, perbaikan oleh Tobi, ladang 8 bak, corong lebar, panen sambil berjalan, zoom out lebih jauh | Apakah kapal yang menariknya tetap indah? Apakah membersihkannya enak? |
| **c2. Puffhen dan kebun yang lebih kaya** | Kandang, ayam pertama dari Mira, pengaduk dan custard, tiga tanaman semi terakhir, raksasa, moonlit, halaman panen | Apakah pemain menunda tidur untuk melihat besok pagi? |
| **c3. Kucing dan minggu pertama** | Kucing Kakek dengan nama dan warna pilihan, Pip ditemukan hari ke-6, misi sampingan yang dilipat, tiga ukuran tujuan | Apakah hari pertama masih mudah dipahami? |

#### 2a+c1. Rakit dan ladang

| Bagian | Isi dan angkanya |
|---|---|
| **Tempatnya** | Tersambung di belakang buritan, setinggi geladak. Jadi berjalan, titian, dan jalan otomatis tetap satu cara. Titian bisa keluar dari ujung rakit |
| **Rakit rusak** | Setengah tenggelam, terangkat sedikit tiap gumpalan yang hilang. Ikut ditarik saat berlayar |
| **24 gumpalan** | 9 rumput laut (kelp), 7 papan lapuk (kayu), 4 teritip (kerang), 3 jaring (logam), 1 peti. Satu tenaga. Tiap malam air pasang melonggarkan enam lagi; yang belum longgar mengatakannya |
| **Peti** | Kaca laut, tiga benih sea pea, dan catatan Kakek di tutupnya |
| **Perbaikan** | Tobi, setelah dapur selesai: 4 good log dan 6 driftwood, tanpa koin. Selesai besok pagi. Sisa gumpalan dibereskan dan bahannya diberikan. Kacang liarnya memberi tiga benih |
| **Ladang** | 8 bak di tempat pertama. Dua tempat lain kosong dan ditandai tali: untuk c2 dan ladang kedua |
| **Corong lebar** | Tobi, 150 koin, mulai hari ke-6. Tiga bak dengan satu tenaga, di ladang dan di rumah kaca |
| **Panen sambil berjalan** | Tahan jari dan lewat: yang matang melompat ke tas. Ketukan tetap memanen satu baris |
| **Dari jauh** | Cubit sampai kapal dan rakit terlihat. Yang matang diberi tanda, dan mengetuk ladang mendekatkan kamera |

**Simpanan lama:** rakitnya datang, masih rusak, di pagi berikutnya. **Tidak ada:** rakit kedua, ladang kedua, hewan, memindahkan isi rakit. **Tes:** `tests/raft.test.js`.

#### 2a+c2. Puffhen dan kebun yang lebih kaya

Ardy: "mulai Puffhen sekarang", 23 Desember 2026. **Dibangun hari itu juga**, di situs sejak 23 Desember 2026.

**Tujuan:** sebelum tidur, pemain sudah menebak-nebak apa yang menunggu besok pagi.

| Bagian | Isi dan angkanya |
|---|---|
| **Kandang** | Tobi, mulai hari ke-8, setelah rakit jadi: 500 koin dan 6 driftwood. Besok paginya berdiri di tempat tengah, dengan pengaduk di sebelahnya |
| **Puffhen** | Dari Mira, 100 koin. Pilih satu dari tiga, masing-masing dengan warna dan sifatnya, lalu beri nama |
| **Tingkahnya** | Berjalan di rakit, mematuk, mengembang bulat saat dielus, masuk kandang jam 20. Mulai dua hati ia lari menyambutmu |
| **Telur** | Satu tiap pagi kalau kemarin dielus, disembunyikan di satu dari sepuluh tempat di rakit dan kapal. Setelah dielus ia membocorkan tempatnya. Yang tidak ketemu menunggu di kandang besok paginya, tidak hilang |
| **Hati** | Lima. Tiap hari dielus satu titik, empat titik satu hati. Di hati penuh kadang dua telur |
| **Pengaduk** | Paling banyak tiga telur, tiga jam di game, jadi custard. Telur 28, custard 80 |
| **Tiga tanaman** | Moonbean (9 malam, lalu tiap 3; bak bekasnya memberi tanaman berikutnya satu malam gratis), coral cauliflower (11 malam, satu besar, 260), pearlberry (7 malam, lalu tiap 4, 55; benihnya tidak dijual) |
| **Raksasa** | Tiga cauliflower matang berdampingan di rakit: satu dari empat tiap malam. Isinya lima |
| **Embun bulan** | Pagi setelah malam pasar purnama, yang matang bisa berkilau: panennya ditambah satu moondew (45), hadiah yang disukai semua orang |
| **Halaman panen** | Di logbook: jenis, jumlah, raksasa. Tujuh jenis lengkap membuka bungkus benih pearlberry dari Kakek |
| **Dua hidangan** | Omelet (telur, jamur) dan panggang cauliflower (cauliflower, telur) |

**Audit gaya (permintaan Ardy, hari yang sama):** semua gambar baru dijejerkan dengan yang lama, pada ukuran game. Dilukis ulang: polong moonbean (biru pucat jadi ungu wisteria), pearlberry (putih dingin jadi merah muda hangat), daun cauliflower raksasa (pucat jadi hijau berurat), jerami telur. Diperbaiki: atap kandang yang terpotong, dan kilau bulan yang berkabut.

**Tidak ada:** ayam kedua (setelah yang pertama dinilai), pakan yang harus dibeli, bulu, Puffhen emas. **Tes:** `tests/hen.test.js`.

#### 2a+c3. Kucing Kakek dan minggu pertama

Bagian dari rencana malam 23 Desember 2026. Dibangun di cabang, dinilai Ardy sebelum naik ke situs.

**Tujuan:** hari pertama punya seseorang yang menunggu di rumah, dan sebuah pertanyaan yang baru terjawab di hari keenam.

| Bagian | Isi dan angkanya |
|---|---|
| **Pertemuan** | Setelah panen pertama, dua mata menyala di balik tanaman rumah kaca. Kakek meninggalkan satu kaleng sarden. Setelah makan ia keluar ke cahaya; pemain memilih satu dari empat warna bulu dan memberi nama |
| **Tingkahnya** | Berjalan, duduk, menjilat kaki, meringkuk tidur. Di rumah ia berkeliling sendiri, dan malamnya tidur di ranjang |
| **Ikut** | "Follow me" dan "Stay here". **Satu teman sekaligus:** mengajak yang satu membuat yang lain pulang |
| **Ikan** | Satu ikan sehari kalau mau. Esok paginya, saat dielus, 40% ia menjatuhkan sesuatu di kakimu; yang pertama pasti |
| **Setengah peta** | Sekarang dibawa kucing, bukan Pip |
| **Pot tua** | Kosong sejak hari pertama, dengan tulisan Kakek "Pip's. Knock first." Pertanyaannya: *Who is Pip?* |
| **Pip** | Di kolam Shell Islet, di sebelah setengah peta yang kedua, lenteranya padam. Kelp ada di kolam itu juga |
| **Misi sampingan** | Panah kecil di bawah ★ dengan jumlahnya. Paling banyak dua baris: satu minggu ini, satu musim ini. Pilihannya diingat di perangkat |

**Simpanan lama:** Pip yang sudah menjadi teman tetap teman, dan kucingnya datang sebagai tambahan. Pip yang belum berteman menunggu di Shell Islet.

**Tidak ada:** kemampuan khusus (2a+p), syal (2a+d), lapar yang menghukum. **Tes:** `tests/cat.test.js`, `tests/pip.test.js`.

#### 2a+s. Bentuk yang tidak serba bulat

Permintaan Ardy, 23 Desember 2026: *"bentuk hewan, objek, dan item banyak yang terlalu membulat, padahal karakter kita tidak serounded itu dan ada banyak lekukan."* Disisipkan setelah c3 dan sebelum lampu; urutan lain tetap.

1. **Audit:** semua hewan, item, dan benda dijejerkan dengan karakter utama. Yang garis luarnya hanya oval ditandai.
2. **Aturan bentuk** di [ART.md](ART.md), dipakai semua lukisan berikutnya.
3. **Dilukis ulang hanya yang terlalu bulat.** Yang memang bulat (telur, buah, mutiara) tetap bulat, tetapi mendapat satu lekuk khasnya.
4. **Dinilai** berdampingan dengan karakter utama, pada ukuran game.

**Hasil audit (dibangun 23 Desember 2026):**

| Dilukis ulang garis luarnya | Tetap, karena sudah bersudut atau memang bulat |
|---|---|
| Kucing (enam bagian), Puffhen (lima bagian), Pip; camar, merpati, penyu, ikan yang melompat, daun di air | Lumba-lumba, perahu layar, pelampung |
| Enam mangkuk, kini lima bentuk; piring, pai, telur dadar, puding, selada, kentang, jamur, polong bulan, beri mutiara, kerang, enam ikan | Telur, koin, hati, embun, akar radish, bibit, kayu, alat, peta, botol, belut, pari, ikan pita |
| Bantal di keempat gaya tempat tidur | Semua perabot lain: sudutnya sudah jelas |

#### 2a+l. Lampu di sepanjang luar *(dibangun 23 Desember 2026, di cabang)*

Pertanyaan Ardy, 23 Desember 2026: *"bisa ga sih kita naruh lampu di sepanjang outdoor seperti Stardew?"*

**Tujuan:** malam di kapal jadi waktu yang ingin dilihat, dan deretan lampunya buatan sendiri.

| Bagian | Isi |
|---|---|
| Rakit ikut ditata | Decorate di geladak sekarang menjangkau rakit yang sudah utuh. Gambarnya digeser dengan jari. Ladang, kandang, tong, dan lampu bawaan tidak bisa ditutupi |
| Tali lampion | Benda baru, 3 kelp dan 2 sea glass. Tergantung di antara dua tiang lentera yang bersebelahan, paling jauh 340 satuan. Tiangnya digeser, talinya ikut. Tiangnya disimpan, talinya masuk gudang |
| Sakelar | Satu sentuhan pada tali untuk tali itu saja. Sentuhan pada tiang membawa semua tali yang terikat padanya |
| Gunanya | Puffhen begadang dua jam lebih lama di dekat cahaya. Malam hari, ikan datang lebih sering dan lebih banyak ke dekat lampu |

**Tidak dikerjakan:** lampu kota (masuk rencana membangun kota), warna lampion pilihan sendiri (bersama cat perabot, tahap 3).

**Dinilai:** apakah pemain memasang tiang kedua sesudah yang pertama? Apakah malamnya indah dan tidak silau?

### 2a+o. Halaman pembuka: siapa kamu, kapalmu, dan temanmu

Ide Ardy, 23 Desember 2026: *"di cerita awal mending usernya bisa milih aja pet bawaannya mau pake apa. Jadi crab tidak perlu digantikan oleh kucing. Siapkan juga rencana saat user awal main perlu mengisi apa aja, misal nama, pakaian, peliharaan awal dsb."* **Dibangun 23 Desember 2026** (disetujui Ardy: "langsung bangun halaman pembukanya"). Menunggu dinilai Ardy di HP.

**Tujuan:** sebelum langkah pertama, pemain sudah merasa ini *kapalku* dan *temanku*. Selesai di bawah satu menit.

**Bentuknya:** surat Kakek Wren yang bagian kosongnya diisi pemain. Tiga halaman, karakternya terlihat di samping dan langsung berubah saat disentuh.

| Halaman | Yang diisi | Isian awal |
|---|---|---|
| **1. Kamu** | **Nama** (12 huruf) · warna kemeja · warna celana · topi atau tanpa topi · warna rambut dan kulit | Penampilan karakter sekarang |
| **2. Kapalmu** | **Nama kapal** (16 huruf) · warna bendera | Satu nama usulan, warna sekarang |
| **3. Temanmu** | **Kucing kapal Kakek** (empat warna) atau **Pip si kepiting lentera** · namanya (Pip boleh diganti) | Tidak ada yang dipilihkan: ini satu-satunya yang wajib disentuh |

- **Semua sudah terisi** kecuali teman. Yang ingin cepat cukup menyentuh Next, Next, lalu temannya.
- **Tombol dadu** mengacak penampilan. Tidak ada angka atau bonus: semua pilihan hanya gaya.
- **Tidak ada penyesalan:** pakaian diganti di lemari kamar (2a+d), nama di buku catatan, dan ini tertulis di halamannya.
- **Tidak ditanyakan:** tingkat kesulitan, hari lahir, kesukaan. Masing-masing menambah waktu sebelum bermain dan belum ada gunanya. Hari lahir ditambahkan kalau ulang tahun warga dibangun.

#### Teman yang tidak dipilih tidak hilang

| | Memilih kucing | Memilih Pip |
|---|---|---|
| **Hari 1, di rumah kaca** | Dua mata di balik tanaman, sekaleng sarden | Ada yang bergerak di bawah pot tua, sepotong kelp |
| **Hari 3, setengah peta** | Dibawa kucing | Dibawa Pip |
| **Hari ke-6, Shell Islet** | Pip di kolam pasang | Kucing Kakek duduk di tepi kolam yang sama, menatap ikan. Warna dan namanya dipilih saat itu |
| **Sesudahnya** | Dua-duanya teman, satu yang ikut jalan (2a+p) | Sama |

Mengganti keputusan "kucing bawaan, Pip ditemukan": sekarang pemain yang menentukan. Nuri laut menjadi pilihan ketiga setelah hewannya dibangun (2a+p).

#### Di mana isiannya terasa

- **Nama pemain:** di surat Kakek dan sesekali di sapaan warga, paling banyak satu dari lima kalimat.
- **Nama kapal:** di lambungnya, di peta laut, dan di judul buku catatan.
- **Warna bendera:** berkibar di tiang.

#### Yang dibangun bersama

Bagian pertama **2a+d** (warna kemeja, celana, topi) maju ke sini, karena halaman 1 dan lemari kamar memakai layar yang sama. Sisa 2a+d: syal untuk teman.

**Harus dicek dulu:** apakah warna rambut dan kulit bisa diganti tanpa merusak lukisan wajahnya, dari semua sisi. Kalau hasilnya jelek, dua pilihan itu ditunda, bukan dipaksakan. **Tidak termasuk:** potongan rambut dan baju baru (babak 3).

**Yang bertambah saat dibangun:** Ardy bertanya *"ada karakter cewek juga apakah bisa bro?"* Bisa: laki-laki atau perempuan, empat potongan rambut (pendek, bob, kepang, sanggul), celana atau rok dengan stoking. Semuanya sudah ada di lemari warga kota, jadi tidak ada potongan baru yang digambar. Laki-laki atau perempuan hanya titik awal: rambut dan pakaian bebas untuk keduanya. Warna kulit dan rambut diperiksa dari lima sisi dan bagus, jadi tidak ditunda.

**Yang berbeda dari rencana:** pakaian diganti di gantungan baju kamar tidur, bukan lemari. Gambar kucing di tepi kolam gelap melawan cahaya sampai warnanya dipilih. Kalau permainan dibuka dengan klik dua kali (tanpa server), warna kain tidak bisa diganti karena browser melarang membaca gambar.

**Simpanan lama:** tidak mengulang dari awal dan tidak kehilangan teman. Nama dan nama kapal bisa diisi kapan saja di buku catatan; sebelum diisi, kalimatnya tetap seperti sekarang.

**Dites:** kedua jalan (kucing dulu, Pip dulu) dimainkan dari hari 1 sampai 6; papan ketik HP tidak menutupi isian; nama kosong, sangat panjang, dan berhuruf aneh; tiap warna dilihat dari semua sisi; simpanan lama. **Sandbox:** "The first page", dan hari ke-6 untuk kedua jalan.

**Dinilai:** apakah pemain sampai ke geladak dalam satu menit? Apakah ia ingat nama temannya besok?

### Menjual di Steam dan iOS

Pertanyaan Ardy, 23 Desember 2026: apakah mungkin secara kode? **Mungkin, tanpa menulis ulang.** Permainannya halaman web tanpa server, jadi cukup dibungkus. Urutan yang disarankan: isi permainan dulu, lalu satu tahap percobaan bungkus, baru bayar pendaftaran.

| | Steam | iOS |
|---|---|---|
| Bungkus | Electron atau sejenisnya: jendela sendiri berisi permainan ini | Capacitor: aplikasi yang memuat permainan ini dari dalam |
| Biaya | 100 dolar per permainan, kembali setelah pendapatan 1.000 dolar (dokumen Steamworks, dicek 23 Desember 2026) | Keanggotaan pengembang Apple, sekitar 99 dolar per tahun (dari ingatan, belum dicek) |
| Harus dikerjakan | Simpanan ke berkas sungguhan (Steam Cloud), stik kendali dan Steam Deck, layar penuh, pencapaian kalau mau | Diuji di iPhone sungguhan (**Safari belum pernah dicoba**), tepi layar berponi, simpanan yang tidak dihapus sistem, Mac atau layanan pembuat aplikasi |
| Risiko terbesar | Kontrol dengan stik belum ada sama sekali | Apple bisa menolak aplikasi yang terasa seperti situs biasa (pedoman 4.2). Harus penuh tanpa internet dan terasa seperti aplikasi |

**Harus beres sebelum menjual, di mana pun:**

1. **Hak gambar acuan.** Tokoh utama, Fernwick, dan Breakwater masih dipotong dari gambar di `art/sources/`. Kalau haknya tidak jelas, ketiganya dilukis ulang.
2. **Repo publik.** Siapa pun bisa menyalin kode dan gambarnya, dan belum ada lisensi. Sebelum dijual: jadikan privat, atau putuskan lisensinya. GitHub Pages gratis hanya untuk repo publik, jadi situsnya ikut dipikirkan.
3. **Nama.** Cek apakah "Lantern Tides" sudah dipakai di Steam, App Store, dan sebagai merek.
4. **Huruf** dibawa di dalam aplikasi (sekarang diambil dari Google Fonts), dengan lisensinya.
5. **Versi web gratis:** tetap ada, jadi demo, atau ditutup? Keputusan Ardy.
6. Isian usia, privasi, dan pajak di kedua toko.

### 2a+i. Barang kecil dipoles *(dibangun)*

Masukan Ardy, 23 Desember 2026: botol, benda bulat, makanan, minuman, dan ikan perlu diperiksa dan diperindah. **Batasnya, kata Ardy: "gausah dirombak ulang semuanya, cukup dipoles dan diperbaiki yang jelek. Kalau jeleknya kebangetan baru diubah."** Alat lukis dan gambar yang sudah baik tidak disentuh.

| Dilukis ulang, karena paling lemah | Dipoles saja | Dibiarkan |
|---|---|---|
| Ribbon (ekornya lepas), belut, pari, peta, bulu, mata kapak | Botol (kaca tembus cahaya), radish, kentang, koin, tujuh ikan lain (punggung, perut, kilau basah), kuah dan mangkuk, ikan bakar, joran, jamur | Bibit, kayu, selada, kacang, tulip, hati, bintang, buket, kerang, pai, cakar (memang cap tinta), Pip |

**Dinilai:** apakah di tas 40 piksel tetap langsung dikenali, dan apakah sekarang sejalan dengan kapal dan hutannya?

### 2a+f. Percobaan: memancing di atas dan di bawah air

Ide Ardy, 23 Desember 2026, dari Halcyon Drift: "jangan ditiru semuanya karena ini masih jelek". Dicatat dan dirancang. **Percobaannya dibangun 23 Desember 2026**, hanya di sandbox: "Trial: under the water". Menunggu dinilai Ardy; cara lama di permainan sebenarnya tidak berubah. Yang berbeda dari rancangan ada di bawah tabel percobaan. Urutannya sebelum joran Pell (2a2) dan lomba (2a3), karena keduanya bergantung padanya.

**Masalah memancing sekarang:** sentuh, tunggu, tahan. Tidak ada yang dipilih, dan sembilan ikan yang sudah dilukis hanya terlihat setelah tertangkap.

**Yang dikejar:** *aku melihatnya, aku menginginkannya, dan aku tahu cara membujuknya.* Pengetahuan pemain yang bertambah, bukan angkanya.

#### Gabungan, bukan tiruan

**Koreksi Ardy, 23 Desember 2026:** jangan meniru Halcyon, cukup sedikit inspirasinya, dan gabungkan dengan cara memancing yang sudah ada. Rancangan pertama saya berpindah penuh ke layar bawah laut. Diganti:

**Satu gambar, dua dunia.** Saat kail dilempar, kamera hanya turun sedikit. Sepertiga atas tetap memperlihatkan pemain dengan jorannya, geladak, dan kota di belakangnya. Di bawah garis air, lautnya menjadi bening dan ikannya terlihat. Tidak ada layar baru dan tidak ada perpindahan: memancing tetap terjadi di rumahnya sendiri.

| Dari mana | Yang dipakai |
|---|---|
| **Cara kita sekarang** (dasarnya) | Sentuh air untuk melempar, tahan dan lepas, pose memancing, pelajaran, buku ikan, tenaga, dan harga |
| **Halcyon** (hanya satu hal) | Ikannya terlihat di dalam air |
| **Baru, milik kita** | Atas dan bawah air dalam satu gambar, watak tiap ikan, membujuk dengan satu gerakan, buku yang mencatat pengetahuan |

Tidak diambil dari Halcyon: layar penuh bawah laut, tuas kedalaman, tombol besar, meteran tali, angka kedalaman, garis batas, umpan yang dihitung, tampilan, dan gambarnya.

#### Satu gerakan untuk semuanya

**Disetujui Ardy, 23 Desember 2026:** *tahan = tarik ke atas, lepas = kendurkan.* Di mana saja di layar, tanpa tombol. Papan ketik: Spasi.

| Jari | Kail di air | Ikan sudah terkait |
|---|---|---|
| **Tahan** | Naik | Menarik ikan mendekat |
| **Lepas** | Turun **pelan**, sampai menyentuh dasar atau talinya habis | Tali mengendur |
| **Ketuk** | Naik sedikit dan berkilau | – |

- **Kenapa bukan kontrol di pinggir:** mata harus bolak-balik antara ikan dan kontrol, dan menarik ikan menjadi cara kedua. Kalau di HP cara tahan terasa susah, kontrol di pinggir dicoba.
- **Lebih adil:** kail tidak bisa diparkir di depan ikan, iramanya harus dijaga. Tetap santai, karena turunnya pelan.
- **Akibatnya:** kail tidak bisa diam di tengah air. Tidak ada ikan yang boleh menuntutnya; diam hanya mungkin di dasar.

**Saat umpan digigit:**

| Yang terjadi | Jarinya |
|---|---|
| Tali tersentak, tanda **!**, bunyi, dan getar kalau HP mendukung | **Tahan** untuk mengait. Sekitar 2 detik untuk ikan biasa, 1,3 detik untuk yang langka. Kalau sedang menahan, langsung terkait |
| Ikan ditarik | **Terus tahan** |
| Ikan melawan, tali memerah | **Lepas**, lalu tahan lagi setelah tenang |

**Kalau gagal:** telat mengait, ikannya melepas umpan dan pergi, dan kailnya tetap di air. Tali terlalu tegang: ikan biasa hanya menjauh sedikit, ikan langka bisa lepas. Tenaga hanya terpakai kalau ikannya didapat. Ikan pertama menunggu 9 detik dan tidak bisa lepas.

#### Satu lemparan, 15 sampai 30 detik

1. **Sentuh air.** Kail terbang, kamera turun sedikit, dan airnya menjadi bening.
2. **Turun.** Ikan berenang di sekitarnya, masing-masing dengan urusannya. Tiga lapisan: terang, biru, gelap.
3. **Bujuk** ikan yang diinginkan dengan cara yang ia suka.
4. **Ia menggigit:** tahan. Sekaligus mulai menarik, tanpa ketukan terpisah.
5. **Tarik:** tahan, dan lepas saat ia melawan. Ketegangan terlihat dari tali yang menegang dan memerah serta suaranya, bukan dari meteran.
6. **Ikan melompat keluar dari air** ke tangannya, dan kamera naik kembali.

Menahan sampai kail tiba di atas berarti selesai. Tidak perlu tombol keluar. Ikan pertama tetap tidak bisa lepas, dan ikan biasa tidak pernah memutus tali.

#### Tiap ikan punya watak

Ini intinya. Pemandangan yang indah cepat biasa kalau semua ikan bertingkah sama.

| Ikan | Wataknya | Cara membujuknya |
|---|---|---|
| **Glassfin** | Berkawan, penasaran | Mendekati apa pun. Ikan pertama semua orang |
| **Puffcod** | Rakus dan canggung | Mengejar kail mana pun, sering mendahului ikan yang sebenarnya diincar. Angkat kail untuk menghindarinya |
| **Ribbon** | Suka menari | Mengikuti kail yang sedang naik |
| **Mossback** | Bersembunyi di rumput laut | Letakkan kail di dasar, dekat rumputnya |
| **Wrasse** | Menjaga karangnya | Berkedut dua kali di depan pintunya |
| **Eel** | Hanya matanya terlihat di lubang | Letakkan kail di dasar, angkat saat ia keluar |
| **Sunsnapper** | Pemburu cepat | Angkat tinggi, lalu jatuhkan |
| **Ray** | Meluncur di dasar | Letakkan kail di jalannya. Kedutan mengejutkannya |
| **Bream** | Pemalu, hanya di cahaya bulan | Jaga kail di dalam berkas cahayanya dengan ketukan kecil. Tantangan khusus ikan langka |

**Buku ikan mencatat yang ditemukan:** mulanya satu petunjuk ("It seems to like things that rise"), lalu caranya setelah berhasil. Salah cara tidak menghukum: ikannya hanya melirik dan pergi, lalu kembali.

#### Yang membuat ingin sekali lagi

- **Terlihat tetapi belum bisa:** joran Kakek hanya mencapai dua lapisan. Di bawahnya tampak bayangan besar bergerak. **Joran Pell mencapai lapisan gelap.** Ini lebih menarik daripada angka peluang 0,3, dan menggantikannya. Senja dan malam, ikan besar kadang naik ke lapisan biru.
- **Sesuatu yang berkilau di dasar:** paling banyak satu sehari di tiap tempat, dengan isi kecil atau catatan.
- **Bayangan dari hari pertama** sekali-sekali lewat jauh di belakang. Tidak bisa dipancing, dan tidak dijelaskan.
- **Tiap tempat punya dasar sendiri:** pelabuhan dengan kaki dermaga, guci, dan cahaya lampu; Gullrest dengan akar dan rumput laut; Shell Islet dengan karang; Breakwater dengan bangkai kapal; laut lepas yang hampir kosong dan biru.

#### Layarnya

Semua tanda disembunyikan, kecuali tenaga. **Tidak ada** meteran tali, tombol besar, angka kedalaman, atau garis batas: tali yang habis cukup terasa berhenti. Air dilukis berlapis, dengan berkas matahari dan plankton. Lambung kapal menyambung ke bawah garis air, dan warga tetap berjalan di dermaga di atasnya.

#### Yang tidak berubah

5 tenaga per ikan, lima ekor segar sehari, harga, tempat, dan jam ([FARM.md](FARM.md) bagian 3). Jadi penghasilannya tetap. Aturan "semua ikan dari pancing, menyelam untuk kerang" juga tetap.

#### Dicoba dulu, kecil

| Isi percobaan | Sengaja tidak ada |
|---|---|
| Satu tempat: dasar laut Lantern Harbor | Empat tempat lain |
| Tiga ikan: **glassfin, puffcod, ribbon** (penasaran, pengganggu, penari) | Enam lainnya, joran Pell, benda di dasar |
| Siang dan senja | Malam |
| **Hanya di sandbox**, di samping cara lama | Mengganti cara lama di permainan sebenarnya |

**Yang ternyata berbeda saat dibangun:** bagian bawah kapal ikut dilukis, lengkap dengan baling-baling dan teritipnya, karena tanpa itu kapalnya terlihat terpotong. Dasarnya 284 satuan di bawah permukaan, lebih dangkal dari rencana, supaya ikan cukup besar di HP. Puffcod hanya siang (sebelum 17.00) dan ribbon hanya senja (17.00–21.00), jadi ketiganya tidak pernah muncul bersamaan. Ikan yang tidak suka sesuatu tidak dihukum, hanya diam saja. Belum diukur kecepatannya dengan kartu grafis tiruan, dan belum dicoba di HP sungguhan.

**Lulus kalau** Ardy menangkap sepuluh ikan berturut-turut dan masih ingin yang kesebelas, dan memilihnya dibanding cara lama. **Kalau tidak lulus**, cara lama tetap dipakai, dan lukisan dasarnya dipakai untuk menyelam nanti. Dites: sentuhan dan papan ketik, satu lemparan di bawah 30 detik, tenaga dan harga sama, waktu menggambar paling banyak sedikit di atas pelabuhan biasa, karena atas dan bawah air terlihat bersamaan.

**Risikonya:** layar HP pendek, jadi bagian atas dan bawah harus sama-sama cukup besar; ini dilihat dulu sebagai gambar sebelum dibangun. Dan kalau turunnya terasa lama, memancing jadi pekerjaan. Karena itu glassfin selalu ada di dekat permukaan, dan ikan biasa bisa didapat dalam sekitar sepuluh detik.

### 2a+p. Teman jalan

**Dibagi dua, 23 Desember 2026,** supaya yang mahal tidak menahan yang siap: **p1** kucing dan Pip (dibangun, `js/errand.js`), **p2** nuri dan Ondo (sesudahnya, karena sayap dan terbang belum punya rangka).

**p2 dibangun, 23 Desember 2026** (`js/bird.js`). Yang ternyata berbeda: *Fetch* mengambil benih dari Marisol, bukan barang dari peti kapal, karena kapal belum punya peti. Tidak ada daftar kecil dua ketukan; sentuh burungnya, dan halamannya terbuka. Ondo datang tiap hari kesembilan, menginap di rumah Salma, dan gerobaknya memakai penukaran pasar bulan. Mengambil yang terlihat tetapi tidak terjangkau menunggu rute atap (2b).

**Lembar p1:**

| Bagian | Isi |
|---|---|
| Tanda di dunia | Jejak tapak samar di celah dan tempat tinggi, goresan samar di dinding, batu, dan kulit pohon. Tanpa teman yang tepat, disentuh, ia bercerita kenapa kamu tidak bisa |
| Menyuruh | Dengan temannya di samping, tapaknya menyala. Sentuh tapaknya, ia berangkat sendiri. Atau elus dulu, lalu *Go and look*. Lebih singkat dari rancangan dua ketukan, dan dua-duanya bisa |
| Kucing | Masuk celah dan keluar dari sisi lain, atau memanjat, lalu pulang membawa sesuatu. **Sembilan barang Kakek yang hilang** |
| Pip | Lenteranya membesar, dan goresannya menyala menjadi gambar. **Sembilan gambar, satu kata di bawah tiap gambar**, bersama-sama menjadi satu kalimat Kakek |
| Di mana | Tiga tempat untuk masing-masing di Lantern Harbor, Gullrest, dan Shell Islet |
| Batas | Dua suruhan sehari untuk keduanya. Tiap tempat sekali. Tidak ada barang jual tanpa batas |
| Lengkap | Rak barang hilang (kucing) dan lampu bergambar potong (Pip), dua perabot yang tidak dijual |
| Buku catatan | Halaman *Finds*, muncul setelah temuan pertama |

**Tidak ada:** nuri, sifat hewan, tingkat ikatan. **Dinilai:** apakah pemain berganti teman karena ingin tahu isi tempat yang satunya?

Ide Ardy, 23 Desember 2026. Rancangannya di [SYSTEMS.md](SYSTEMS.md) bagian 8, "Satu teman jalan, satu kemampuan". Usulan urutan: setelah 2a+f, karena kucing dan geraknya sudah ada sejak 2a+c.

| Isi | Sengaja tidak ada |
|---|---|
| Satu teman jalan sekaligus, perintah dua ketukan | Tombol baru di layar |
| **Kucing Kakek:** celah dan rak tinggi | Hewan lain; kemampuannya datang bersama hewannya |
| **Pip:** tulisan yang tampak dalam cahayanya | Gua |
| **Nuri:** Bring dan Fetch, datang bersama Ondo | Toko lengkap Ondo |
| Tiga tempat per pulau untuk kucing dan Pip | Tempat untuk hewan yang belum ada |

**Yang paling mahal:** nuri, karena sayap dan terbang belum punya rangka. **Lulus kalau** Ardy memilih temannya setiap pagi dengan alasan, bukan asal. Dites: simpanan lama, hewan tidak tersangkut di pintu, tangga, dan titian, barang yang dibawa nuri tidak hilang saat permainan ditutup, dan batas hadiah tetap berlaku.

### 2a+q. Yang dikeluhkan Ardy setelah bermain ✅ dibangun

Laporan Ardy, 23 Desember 2026, didahulukan sebelum syal.

| Keluhannya | Sebabnya | Jawabannya |
|---|---|---|
| Kucing berjalan dan berlari tidak alami | Empat kaki kaku satu potong yang mengayun mengikuti waktu | Kaki bersendi, tiga gaya jalan, langkah mengikuti jarak |
| Ikut atau tinggal tidak jelas | Tandanya hanya muncul 6 detik setelah mengelus | Tanda menyebut namanya dan bertahan 12 detik, dan ada halaman *Pets* di logbook |
| Kotoran di rakit tidak bisa dibersihkan | Hanya 6 yang longgar per hari, dan sentuhan cepat saling membatalkan | Yang macet ditarik tiga kali, dan sentuhan dikerjakan berurutan |
| Tidak tahu di mana memancing | Harus menyentuh bayangan ikan tepat | Sentuh air di mana saja, dan permainan menjelaskan kalau tidak bisa |
| Sandbox kurang luwes | Hanya adegan jadi | Tab *Set up* dan pilihan hari |
| Tes terlalu lama | Semua perubahan memakai tes penuh | Aturan menurut risiko di `AGENTS.md` |

### 2b1. Halaman suar dan jalur sendiri ✅ bagian pertama dibangun

**Dibangun 23 Desember 2026**, belum dinilai Ardy. `js/beacon.js`. **Belum ada:** adegan pendek untuk tiap halaman (sekarang satu halaman dengan kata Kakek), dan barang gabungan dari dua keahlian.

Permintaan Ardy, 23 Desember 2026: sistem ala Community Center masih lemah, dan tiap pemain harus punya tujuan pribadi sehingga permainan kedua terasa lain. Rancangan: [DESIGN.md](DESIGN.md), "Jalur sendiri". Setelah 2a++.

| Isi | Sengaja tidak ada |
|---|---|
| **Papan suar di Beacon Guild** dan di logbook: empat halaman, gambar tiap barang yang diminta, lubangnya terisi satu per satu | Batas waktu, hukuman |
| Halaman **The Garden**, **The Sea**, **The Harbor**, di samping The Galley. Tiga dari empat cukup | Halaman suar 2 sampai 5 |
| Tiap halaman punya **5 tempat, cukup isi 4** | Barang yang hanya bisa didapat dari satu cara |
| Tiap halaman menghidupkan satu bagian pelabuhan, dengan adegan pendek | |
| **Satu keahlian per musim** dari guild: Grower, Angler, Cook, Trader | Pohon keahlian bercabang banyak |
| **Dua susunan permintaan** untuk tiap halaman, dipilih saat permainan baru dimulai | Mengubah halaman yang sudah dimulai |

**Lulus kalau** dua orang yang bermain sampai hari 15 menceritakan minggu yang berbeda. Dites: tiap halaman bisa selesai dengan tiap keahlian, simpanan lama tetap menghitung The Galley, dan tidak ada barang yang mustahil di musimnya.

### 2b2. Tulang punggung dan alat 🔨

**Rancangan utuh ditulis 24 Desember 2026: [BACKBONE.md](BACKBONE.md). Belum dibangun sampai Ardy bilang mulai.**

**Tujuan:** pemain tahu apa yang ia incar, ke mana mencarinya, dan melihat rumahnya berubah karenanya, tanpa membaca bantuan.

| Langkah | Isinya | Yang dinilai |
|---|---|---|
| **a. Terlihat** | Baris alat, kartu alat dan barang. Tidak ada harga yang berubah | Orang yang belum pernah main tahu guna kapaknya |
| **b. Putaran 1** | Batang raksasa, bangkai perahu, tembaga, kapal lebih panjang, 12 benda museum. Di sandbox dulu | Ardy ingin kembali ke Shell Islet tanpa disuruh |
| **Kebun bebas** | Di sandbox: (mainan percobaannya sudah ada: `lab/flow.html`) bak satuan, lantai atas dengan tangga, tong dan talang, kandang yang bisa digeser, tombol Build, kincir 1 dan 2. Sesudahnya bangunan satu per satu ([BUILDINGS.md](BUILDINGS.md), 8) | Ardy betah menggeser-geser tanpa disuruh |
| **c. Tumbuh** | Tiga keahlian, stoples dan pemeras, panen berbintang, kompos, rak dan mesin yang ditaruh bebas | Pemain ragu sejenak sebelum menjual panennya |
| **d. Putaran 2** | Rakit kedua, kapal lebih panjang, ruangan kosong, empat cara hidup | Dua penguji membangun rakit yang berbeda |
| **e. Impian** | Dua belas impian, masakan dan ikan baru, sisa museum | Pemain bisa menyebut impiannya |
| **f. Orang** | Dua belas kisah, Flower Festival | Ada kalimat yang diingat |
| **g. Cinta** | 2c, dua calon | Menunggu jawaban Ardy |
| **h. Hidup kedua** | Tiga tempat simpan, kapal warisan, isi teracak | Ada yang memulai lagi atas kemauannya |
| **i. Musim panas** | Pergantian musim, putaran 3, wilayah kedua. Gua kecil punya lembarnya sendiri | – |

Alasan dan isinya: [BACKBONE.md](BACKBONE.md) dan [VARIETY.md](VARIETY.md). **Lembar rinci dan teks tiap langkah ditulis di sini sebelum dibangun.**

### 2c. Pacar sampai menikah

Permintaan Ardy, 23 Desember 2026, dikerjakan setelah antrean sekarang. Rancangan: [PEOPLE.md](PEOPLE.md), "Pacar sampai menikah". Dibagi tiga: **2c1** adegan hati ke-4 sampai ke-8 untuk dua calon, **2c2** pacar dan jalan berdua, **2c3** lamaran, hari pernikahan, dan hidup serumah. Lembarnya ditulis setelah Ardy menjawab empat pertanyaan di sana.

### 2a+e. Berlayar karena enak ✅ dibangun

Disetujui Ardy, 23 Desember 2026. Setelah rakit, tidak menunggu 2b. Lembar lengkapnya, dengan teks dan angkanya, ditulis sebelum dibangun.

**Masalahnya:** lautnya sudah hidup, tetapi tangan pemain menganggur sampai tiba. **Yang dikejar:** gerakannya enak, ada yang ditemukan, dan kapalnya terasa rumah.

| Bagian | Isinya | Kapan |
|---|---|---|
| **Angin dan rantainya** | Garis angin terlihat. Buka layar saat lewat, kapal melesat gratis. Berturut-turut menambah nada musik satu per satu. Putus tidak ada ruginya | Rilis ini, paling penting |
| **Ombak besar** | Ketuk di puncaknya untuk meluncur | Rilis ini |
| **Peluit kapal** | Perahu lain membalas, lumba-lumba datang | Rilis ini |
| **Album laut** | Memotret paus, pelangi, atau bulan di air. Fotonya dipajang di dinding | Rilis ini |
| **Duduk di haluan** | Kaki menjuntai, minum teh, kucing ikut duduk, kamera menjauh pelan | Rilis ini |
| **Merapat mulus** | Pujian kecil | Rilis ini |
| **Sesuatu di cakrawala** | Siluet pulau kecil, perahu mogok, rakit kosong. Mampir atau lewat | 2b |
| **Laut yang berbeda tiap hari** | Jalur berpendar, kawanan ubur-ubur, hamparan bunga, hanya hari itu | 2b |
| **Lagu laut Kakek** | Potongannya di dalam botol, dinyanyikan di kemudi | 2b |

**Aturan:** "Sail here" selalu cukup, kemudi sendiri lebih cepat dan lebih kaya · tidak ada hukuman · paling banyak dua hal menarik terlihat bersamaan, dan laut kosong sesekali tetap boleh.

**Kontrolnya tetap satu tombol** (Ardy: harus tetap intuitif). Di kemudi hanya ada tuas dan **satu tombol yang berganti menurut keadaan**; tidak ada tombol baru yang menetap.

| Yang terjadi | Tombolnya menjadi | Kalau dibiarkan |
|---|---|---|
| Garis angin mendekat | Buka layar | Anginnya lewat |
| Ombak besar | Meluncur | Kapal naik turun biasa |
| Ada yang indah terlihat | Foto: satu ketukan, bingkainya diatur sendiri, langsung masuk album | Tidak ada yang hilang, lain kali muncul lagi |
| Tidak ada apa-apa | Peluit | – |

- Kalau dua hal datang bersamaan, yang lebih cepat lewat didahulukan: ombak, angin, lalu foto. Tombolnya tidak pernah berganti tepat saat jari turun.
- Mengetuk hewannya sendiri tetap seperti sekarang (lumba-lumba melompat, camar terbang), jadi tidak tertukar dengan memotret.
- Tiap hal dikenalkan satu per satu, pada pelayaran yang berbeda, dengan satu kalimat pendek.
- Saat "Sail here" berjalan dan pemain berada di geladak, tombol foto tetap muncul.

**Dites:** tangkapan angin dengan sentuhan dan papan ketik · foto tersimpan di simpanan lama dan baru · kapal dengan rakit tetap enak dikemudikan · waktu menggambar sebelum dan sesudah. **Lulus kalau** Ardy berlayar memutar hanya karena enak.

#### Lembar 2a+e

**Cukup:** bagian "Rilis ini" di tabel atas. **Ditinggal:** cakrawala, laut yang berbeda, lagu Kakek (2b).

| Bagian | Angka dan aturan |
|---|---|
| **Layar** | Segitiga krem bergaris merah di tiang haluan, dari kit. Terbuka selama anginnya terasa, lalu menggulung sendiri |
| **Garis angin** | Tujuh garis dalam satu rangkaian, sekitar 1,3 detik satu sama lain. Datang di laut terbuka, saat kapal melaju lebih dari sepertiga. Tertangkap: 45% lebih cepat selama tiga detik, dan satu nada lebih tinggi dari sebelumnya |
| **Rantai** | Dihitung selama tidak putus lebih dari satu rangkaian. Rekor disimpan. Tujuh berturut-turut: lumba-lumba datang |
| **Ombak besar** | Sesekali, satu gundukan. Kapal terangkat. Ketuk di puncaknya: meluncur empat detik, percikan besar |
| **Peluit** | Yang mendengar membalas: perahu jauh, lumba-lumba, camar, atau orang di dermaga. Tidak ada yang mendengar: gemanya |
| **Album** | Dua belas pemandangan. Satu ketukan, gambarnya sungguhan dari layar, dipotong rapi di sekitar yang indah. Satu foto per pemandangan, bisa diganti. Halaman "Album" di Jurnal |
| **Bingkai foto** | Benda dinding, dari foto ketiga. Menampilkan foto yang kamu pilih, diketuk untuk ganti |
| **Duduk di haluan** | "Sit at the bow". Kakinya menjuntai, kucing atau Pip mendekat, kamera menjauh pelan. Tenaga pulih seperti duduk biasa |
| **Merapat mulus** | Lampu pelampung menyala dan kapal berhenti sendiri di dermaga tanpa dibetulkan: satu kalimat, sekali sehari per tempat |

**Kenapa tidak ada uang di sini:** berlayar tidak boleh menjadi pekerjaan. Hadiahnya kecepatan, musik, foto, dan teman seperjalanan.

**Dua belas foto:** dolphins, a turtle, a leaping fish, gulls, birds far away, a boat with a lantern, a rainbow, sunrise, sunset, the full moon, a harbour from the sea, seven gusts in a row.

**Dites:** `tests/sail.test.js`.

### 2a+d. Lemari sederhana ✅ dibangun

**Yang ternyata berbeda:** pakaian pemain sudah datang bersama halaman pembuka (2a+o). Syalnya untuk kucing dan Pip, delapan warna yang sama dengan kain kemeja pemain, dipilih di halaman *Pets*, gratis.

Disetujui Ardy, 23 Desember 2026. Setelah rakit. Dimajukan dari babak 3, karena ganti gaya membuat pemain cepat sayang dengan karakternya.

| Hal | Isinya |
|---|---|
| **Lemari di kamar tidur** | Beberapa warna kemeja dan celana, dan 3–4 topi. Dipakai dari potongan yang sudah ada (`ART.look`, `js/wardrobe.js`) |
| **Syal untuk kucing Kakek** | Aksesori hewan yang pertama. Bisa sewarna dengan milik pemain |
| **Tetap di babak 3** | Potongan baju baru, rambut, motif, menjahit, mewarnai sendiri |

Hanya gaya, tidak memberi bonus. Dites: tiap topi dan warna dilihat di semua gerakan, juga dari belakang.

### 2a+b. Lompat yang ada gunanya ✅ dibangun

**Yang ternyata berbeda:** loncengnya tiga lonceng angin dari kaca di pohon platan; kalau ketiganya berbunyi dalam 7 detik, angin membawa sesuatu, jadi ada gunanya. Genangan belum ada, karena gimnya belum punya hujan. Lima benda melayang sehari paling banyak, mulai hari ke-2. Bagian 4–6 tetap menunggu 2b.

Disetujui Ardy, 23 Desember 2026. `js/leap.js`. Sebelum ini lompat ganda sudah ada, tetapi tidak ada yang membutuhkannya sampai gua di babak 4.

**Yang dikejar:** "itu bisa kuraih nggak ya?" Gagal tidak ada ruginya.

| Bagian | Isinya | Kapan |
|---|---|---|
| **1. Meraih yang melayang** | Benih misteri ([FARM.md](FARM.md)), bulu camar, dan daun langka terbawa angin. Ditangkap sebelum hanyut | Rilis ini |
| **2. Yang memantul dan berbunyi** | Tenda warung memantulkan lebih tinggi, lonceng berdentang, dahan digoyang menjatuhkan buah | Rilis ini |
| **3. Dunia bereaksi** | Pip ikut melompat, anak-anak menirukan, camar kaget, genangan menciprat | Rilis ini |
| **4. Rute atap** | Peti, tenda, lalu atap: sarang camar, barang kecil, tempat duduk berpemandangan | Bersama 2b |
| **5. Lampion malam** | Nyalakan satu per satu, nadanya naik. Kalau semua menyala, kota lebih terang malam itu | Bersama 2b |
| **6. Terjun ke laut** | Dari atap kapal, lalu naik lewat tangga | Bersama menyelam |

**Ketuk atau manual: keduanya, dan hadiahnya sama.**

| Situasi | Yang terjadi saat diketuk |
|---|---|
| Benda diam di atas | Berjalan ke sana, ancang-ancang, melompat sendiri |
| Benda melayang | Langsung melompat ke arahnya. Waktunya ditentukan pemain, tidak dikejar otomatis |
| Tempat satu lompatan | Melompat naik ke sana |
| Rute yang panjang | Tiap lompatan dilakukan sendiri. Mencari jalannya adalah permainannya |
| Terlalu tinggi | Mendongak dan memberi petunjuk: "Too high from here. Maybe from that crate?" |
| Langit, dinding, latar | Seperti sekarang, tidak pernah melompat |

**Aturan:** usap ke atas dan Space tetap berfungsi kapan saja · melompat tidak memakan tenaga, dan jatuh tidak menyakitkan · jarak raih longgar untuk jari · barang penting untuk cerita tidak pernah hanya bisa didapat dengan melompat.

**Dites:** tiap benda di atas bisa diraih dengan ketukan dan dengan usapan · mengetuk latar tidak membuatnya melompat · yang terlalu tinggi memberi petunjuk · tidak ada tempat yang membuat pemain terjebak.

### 2a++. Dapur level 2 ✅ dibangun

**Dibangun 23 Desember 2026**, belum dinilai Ardy. `js/oven.js`. Di sandbox: "A corner with an oven". **Belum ada:** cerobong kedua di atap (dari luar, kapalnya belum menunjukkan dapur yang membesar).

Percobaan pertama untuk tiga level ruangan (DESIGN 7.5). Lima ruangan lain menunggu Ardy menilai yang ini seru. Lembar ini ditulis 23 Desember 2026, sebelum dibangun.

| Hal | Isinya |
|---|---|
| **Kapan** | Halaman pertama selesai, dan tiga hidangan berbeda pernah dimasak. Tobi menawarkannya sendiri |
| **Harga** | 320 koin, 10 kayu, 6 besi tua, 2 kaca laut. Dikerjakan semalam. Paginya ada kain di sudut baru, dan pemain menariknya sendiri |
| **Ruangannya** | 440 → 530, memanjang ke kiri, jauh dari pintu. Rancangan awalnya 490, tetapi oven selebar 84 tidak muat tanpa menggeser perabot. Semua hiasan tetap di tempatnya |
| **Oven** | Tidak seperti kompor: diisi, ditinggal, dan matang sendiri sesudah satu jam permainan. Satu loyang menghasilkan dua porsi. Diangkat saat warnanya pas (satu sampai tiga jam) menghasilkan tiga. Terlambat tetap dua, tidak pernah gosong |
| **Bahan baru** | Tepung, dibeli dari Marisol |
| **Hidangan** | Roti (tepung) · roti kacang (tepung, telur, kacang) · tart beri (tepung, beri bulan) · panggang ikan kentang (mossback, kentang) |
| **Terlihat** | Oven menyala dan berasap saat bekerja; cerobong kedua di atap |

**Sengaja tidak ada:** permainan kecil memasak (menunggu keputusan Ardy, DESIGN "Kotak ide") · level 3 · ruangan lain.

**Dites:** hiasan pemain tidak bergeser dari dinding kanan · simpanan lama terbuka · loyang selamat melewati tidur dan simpan-muat · tas penuh tidak menghilangkan roti · penghasilan sehari tidak lewat dari hidangan kompor terbaik lebih dari seperlima.

### Cara kerja yang lebih cepat 🔨

Disetujui Ardy 24 Desember 2026, dengan pesan: tidak sembrono, dan mutunya tidak boleh turun sama sekali.

| Langkah | Status |
|---|---|
| **Tes maju cepat** (`tests/clock.js`) | ✅ Tes lengkap dari sekitar 33 menit menjadi 10 sampai 13 |
| **Tes pilih sendiri** (`tests/pick.js`, `node tests/run.js changed`) | ✅ Biasanya setengah sampai tiga menit |
| **Simulasi** (`tests/play.js`) | ✅ Lima gaya main, 28 hari, sekitar tiga menit. Hasilnya di [FARM.md](FARM.md), 7 |
| **Bangku animasi:** satu perintah, satu lembar gerakan dari awal sampai akhir, tiga sisi, lama di samping baru | ✅ `node tests/bench.js` |
| **Pemeriksa badan:** bahu mengecil, siku terbalik, kaki meluncur, sendi melompat, dengan detiknya | ✅ di bangku yang sama |
| Membungkus satu keluarga gambar saja | Sesudahnya |
| Fitur yang mendaftarkan dirinya sendiri, satu berkas per fitur | Terakhir, dipindah satu per satu |

Gerakan yang mengubah cara bermain tetap lewat jalan panjang: rancangan disetujui Ardy, sandbox, tes lengkap dan simulasi, lalu dinilai di HP.

### A0. Bangku animasi dan pemain manusiawi ✅ dibangun

Lembar rilis pertama di [ROADMAP.md](ROADMAP.md). Alat kerja saja: **tidak ada yang berubah di game.** Dibangun 25 Desember 2026: `node tests/bench.js` (tes `tests/bench.test.js`) dan pemain `saver`, `spender`, `friend` di `tests/play.js` (`--runs 3 --seed 1`; nomor yang sama terbukti memberi permainan yang sama sampai baris terakhir). Isinya disetujui Ardy, 24 Desember 2026; menunggu kata "mulai".

**1. Bangku animasi dan pemeriksa badan.** Isinya di tabel di atas. Lulus kalau ia menemukan sendiri kesalahan badan yang sengaja dipasang, dan semua gerakan yang sekarang sudah diperiksa.

**2. Pemain manusiawi**, di `tests/play.js`. Orangnya: **pernah main Stardew, baru pertama kali membuka game ini.**

| | |
|---|---|
| **Sudah ia kira sejak awal** | Menyiram pagi hari, menjual hasil, menabung untuk alat, memberi hadiah, tidur sebelum kemalaman, musim berganti |
| **Belum ia tahu, sampai melihat atau diberi tahu** | Air surut, ikan segar lima ekor, halaman suar, siapa mengurus apa, tempat bahan. Ia hanya memakai yang pernah muncul di layarnya |
| **Dugaan yang salah** | Membawa kebiasaan Stardew, misalnya mengira satu tanaman terbaik cukup ditanam terus. Dicatat berapa hari sampai ia sadar |
| **Kebiasaan** | Penabung, pemboros yang membeli hiasan, atau yang setiap hari menemui orang kesukaannya |
| **Salah dan lupa** | Lupa menyiram, salah beli benih, kemalaman di pulau |
| **Bosan** | Beberapa hari sama tanpa hal baru: ia pindah kegiatan, dan harinya dicatat |
| **Tidak teratur** | Bermain sebentar, berhenti, lalu lupa tadi sedang apa |

- **Aturan biasa di dalam skrip, tanpa AI yang dipanggil saat berjalan**, jadi tidak ada biaya tiap kali. AI yang bermain dengan melihat layar ditolak Ardy: terlalu boros.
- **Kebetulannya memakai nomor**, supaya permainan yang sama bisa diulang. Tiap gaya dimainkan beberapa kali, dan yang dilaporkan nilai tengah serta jangkauannya.
- **Gaya lama yang serba untung tetap ada**, sebagai batas atas: seberapa kaya orang kalau bermain sempurna.
- **Laporannya:** koin tiap hari, hari yang membosankan, yang tidak pernah ditemukan, dan yang lama disalahpahami.
- **Batasnya:** seberapa sering orang lupa atau bosan hanyalah perkiraan, sampai dicocokkan dengan permainan Ardy. Ia tidak bisa menilai apakah game ini seru, dan tidak menggantikan uji pemain baru ([CLARITY.md](CLARITY.md) 5).

Lulus kalau dua orang dengan kebiasaan berbeda menceritakan minggu yang berbeda, nomor yang sama memberi permainan yang sama, dan lupa atau bosannya terlihat di laporan. **Selesai sebelum rilis A3**, karena harga diuji di sana.

**Temuan pertama pemeriksa badan (dicatat, belum diperbaiki karena rilis ini tidak mengubah game):** siku sekejap terbalik saat mendarat dari lompat, sendi melompat satu gambar saat mendarat sambil berlari dan saat mulai melempar kait, dan kaki yang sedikit meluncur di awal berhenti. Pukulan cepat (menebang, palu, memperbaiki) juga ditandai, dan itu wajar.

### A1. Baris alat dan kartu barang ✅ dibangun

Isinya dari [BACKBONE.md](BACKBONE.md) 4, 8, dan 12a.

- **Dilihat dan disentuh:** ketuk tas, muncul baris alat di atas sabuk (siram, kait, lalu pancing dan kapak begitu punya). Ketuk alat: kartunya berisi gunanya, tingkat berikutnya, dan "Show me". Ketuk barang di halaman tas: "Found at" dan "Good for". Ketuk nama tempat: peta laut terbuka di tempat itu.
- **Kalimat di layar:** di `js/guide.js`.
- **Tidak boleh berubah:** 16 kotak tas, harga, resep, simpanan pemain.
- **Tes:** `tests/guide.test.js` (alat terlihat dan dijelaskan, "Show me" menunjuk yang benar, kartu tidak pernah menyebut tempat yang salah, semua barang punya asal).
- **Dibanding Stardew:** di Stardew tempat menemukan barang dan gunanya sering harus dicari di wiki. Di sini ada di kartunya, dan tempatnya bisa langsung dituju. Ini yang lebih baik. Yang belum setara: tidak ada daftar barang yang belum pernah ditemukan.
- **Ditunda:** barang yang bisa dikerjakan bergerak sedikit saat didekati, dan halaman "?" untuk barang yang belum ditemukan.

### A2. Satu kalimat tugas ✅ dibangun

- **Dilihat:** sapaan pertama Marisol, Tobi, Salma, Mira, Pell, Rosa, dan Auntie Ondo memuat satu kalimat tentang urusannya. Kartu barang menyebut tempat membeli (A1).
- **Tas di Marisol:** belum ada tas yang dijual di game ini, jadi belum ada yang dipindah. Saat tas yang lebih besar dibuat, Marisol yang menjualnya ([RULES.md](RULES.md)).
- **Tidak boleh berubah:** harga, jam buka, dan simpanan pemain. Yang sudah pernah bertemu tidak mendengar sapaan pertama lagi; ia tetap bisa membaca kartu barang.
- **Dibanding Stardew:** di Stardew urusan tiap orang baru ketahuan setelah masuk tokonya. Di sini diucapkan sejak bertemu.

### A3. Pasar kenyang untuk hasil kebun ✅ dibangun

Isinya dari [ECONOMY.md](ECONOMY.md) 3 dan 4.

- **Dilihat:** di kartu jual Marisol dan peti kirim, di bawah harga: "full price for N more today, then half". Sesudah habis: "enough of these today, so half price until tomorrow". Sama seperti ikan.
- **Angka:** 12 per jenis hasil kebun sehari; ikan tetap 5 (8 sesudah halaman laut). Telur, custard, masakan, dan barang hanyut tidak dibatasi.
- **Juga:** kandang Puffhen 250 koin dan 6 kayu; Cook satu porsi tambahan sehari; Grower mendapat malam berkilau kedua tiap tujuh hari, dan tiap bak yang berkilau memberi dua moondew.
- **Tidak boleh berubah:** harga jual, benih, ikan, dan simpanan lama.
- **Tes:** `tests/garden.test.js`, `tests/hen.test.js`, dan `node tests/play.js 28` sebelum dan sesudah.
- **Hasil simulasi 28 hari (koin per hari, rata-rata tiga permainan):** Grower 433, Cook 519, Angler 545 (sebelumnya 428, 592, 565). Cook sudah di tengah. Grower masih sekitar seperlima di bawah Angler: di simulasi ia tidak memancing sejak hari pertama, jadi selisihnya bukan hanya dari kartunya.
- **Dibanding Stardew:** di Stardew harga tidak pernah turun, jadi satu tanaman terbaik ditanam terus. Di sini mencampur selalu lebih untung, dan batasnya tertulis di label harga sehingga tidak perlu ditebak.

### A4. Kapal yang terbaca ✅

*(disetujui Ardy, 25 Desember 2026: "game kita kapalnya aga terlalu rame sampe kadang kebungungan sendiri". Contoh pertama dinilai Ardy, lalu diperbaiki menurut kata-katanya: "Pastikan tetap indah ... lebih keliatan dan besar untuk kotak jualan dan kotak inboxnya. Bunga2nya juga tetap ada gapapa yang penting ga berlebihan dan engga sampe menutupi bagian yang penting". Sesudah contoh kedua: "Itu udah bagus yang kamu buat". Lalu: "bunganya aga dikurangi aja bro kalau bagian kiri ternyata nutupin", dan kedua kotak "diperindah dan tetap stands out". **Contoh keempat adalah acuannya:** tanaman di sudut kiri tinggal satu rumpun di atap dan sulur pendek di atas; kotak jual berupa peti pasar kuning dengan tutup bergaris, bunga lukisan, koin utuh, dan panen kebun yang terlihat; kotak surat berupa rumah kecil merah beratap genteng rumah, dengan amplop di depan dan bendera di sisi buritan, supaya tidak tertutup tiang.)* Naik sendiri sesudah A1 sampai A3, dan diperiksa sendiri.

**Yang salah sekarang, dilihat di layar 863 x 360:** kotak jual cokelat berdiri di balik pagar cokelat, di depan tangga kota yang cokelat, dan namanya baru muncul saat didekati. Kotak surat di kapal tidak ada; surat datang sebagai halaman yang terbuka sendiri. Rambatan bunga, pot, dan kota di belakang sama kuatnya dengan benda yang bisa dipakai.

**Cermin Stardew:** di sana kotak surat dan kotak jual berdiri di halaman depan, di tanah kosong, dan tandanya muncul di atas kotak surat. Kita sekarang di bawahnya pada "mudah dipahami". Sesudah A4 paling sedikit setara. Yang bisa melebihi: isi kotak jual terlihat dari luar, dan benderanya terlihat dari seberang dermaga.

**Yang dilihat dan disentuh, berurutan:**
1. Pagi. Kalau ada surat, bendera kuning kotak surat merah **naik** dan bergoyang sekali. Tanpa surat, turun dan diam.
2. Ketuk kotak surat dari mana saja di kapal: ia berjalan ke sana, membukanya, surat terbuka, bendera turun. Kosong: "Nothing today. Penny waves from the quay."
3. Di sebelahnya kotak jual kuning dengan lambang koin, lebih besar daripada sekarang. Tutupnya terbuka saat ia mendekat. **Kosong terlihat kosong; berisi, barangnya terlihat.**
4. Mengetuknya membuka halaman "Shipping crate" yang sama seperti sekarang ✅.
5. Turun ke darat: kota kembali berwarna penuh dalam sekitar setengah detik. Naik lagi: memucat lagi.

**Siapa mengerjakan apa** *(25 Desember 2026)*: semua gambar dan animasinya oleh Opus, logika dan tesnya oleh Sonnet. Sudah jadi dari contoh keempat: kotak surat dan kotak jual dalam satu keadaan, serambi, bunga, dan atap. **Sudah dilukis dan dipasang sesudahnya** (`js/porch.js`, `tests/porch.test.js`): bendera terpisah (naik, turun, bergoyang), pintu kecil kotak surat dengan surat di dalamnya, kotak jual kosong, berisi, dan tutupnya terbuka, dan pohon yang memucat bersama kota. **Yang tinggal dipasang pembangun:** `STORY.mail()` yang benar kalau ada surat (benderanya membaca itu), membuka kotak surat menyalakan lalu mematikan `PORCH.open`, daerah sentuh (K8), dan tempat berdiri Tobi.

**Aturan gambar:** warna paling kuat hanya untuk yang bisa dipakai. **Kedua kotak setinggi dada tokohnya atau lebih** (kotak jual sekitar 68 x 71, kotak surat 40 x 92 termasuk tiang dan bendera, dalam ukuran dunia). **Bunga tetap ada** di atap dan sepanjang genteng, dalam rumpun merah dan kuning. Rambatan tidak menutupi pintu, jendela, lampu, atau kotak. Kota memucat sekitar seperlima ke biru langit; **orangnya tidak**, karena mereka bisa disapa. Lampu buritan menerangi kedua kotak di malam hari.

**Tidak boleh berubah:** harga, isi kotak jual, simpanan lama, jam Penny, dan surat pertama Kakek di kemudi (itu pembuka cerita). Surat yang menunggu saat simpanan lama dibuka masuk ke kotak surat. Tidak ada surat yang bisa terlewat, dan ★ menunjuk kotak surat kalau suratnya memulai cerita.

**Audit contohnya, 25 Desember 2026:** dilihat dengan kebun rakit, di HP kecil, di PC, siang, sore, malam, dan dengan ruang peta di sudut buritan.

| Temuan | Yang harus dilakukan |
|---|---|
| **Di HP, saat seluruh kapal terlihat, kedua kotak hanya sekitar 27 piksel terpisah.** Jari mudah salah | Daerah sentuh tiap kotak paling sedikit 44 piksel dan melebar ke luar: kotak surat ke kiri, kotak jual ke kanan. Batasnya tepat di tengah. Tes K8 |
| Kotak jual menyentuh pintu ruang peta kalau ruang itu di sudut buritan | Sudah dirampingkan di contoh ketiga. Periksa **semua** ruangan di sudut itu: rumah kaca, gudang, dan bengkel belum dilihat |
| Batang pohon dan tajuknya memucat berbeda, karena dilukis di lembar yang berbeda | Pohon, kios Salma, dan kota memucat bersama. Tajuk pohon di contoh belum |
| Tobi berdiri tepat di belakang kotak surat, dan bajunya juga merah | Tempat berdirinya digeser supaya tidak tertutup |
| Lambang koin kita jangkar, jadi kotak jual bisa disangka barang kapal | Lambangnya sama persis dengan koin di layar. Ditanyakan ke orang baru; kalau salah paham, pakai tumpukan koin |
| Tokoh di depan kotak menutupinya | Tidak apa-apa: tandanya sudah muncul di atasnya |

**Yang perlu diperiksa pembangun:** joran Kakek bersandar di kotak lama (`ROD` di `js/fish.js`), dua tempat sembunyi telur Puffhen ada di dekatnya (`js/hen.js`), jalan ke rakit lewat buritan, dan cermin di air. Kota yang pucat diukur dengan `node tests/card.js`: tidak dilukis ulang di tiap gambar.

| | Kasus tes | Hasilnya |
|---|---|---|
| K1 | Hari 2, surat Penny datang | Bendera naik, halaman tidak terbuka sendiri |
| K2 | Ketuk kotak surat dari kamar atas | Ia berjalan ke sana, surat terbuka, bendera turun, dan bab ceritanya tercatat |
| K3 | Tidur tanpa membuka surat | Besok suratnya masih ada |
| K4 | Memasukkan 3 radish | Kotak terlihat berisi; paginya dibayar sama seperti dulu, lalu kosong |
| K5 | Joran belum diambil | Joran tetap bisa diambil, dan kedua kotak tetap bisa dibuka |
| K6 | Simpanan lama dengan barang di kotak jual | Isinya masih ada |
| K7 | Turun lalu naik | Warna kota berganti halus; dengan gerak dikurangi, langsung |
| K9 | Bendera kotak surat naik, siang dan malam, HP kecil | Bendera terlihat utuh, tidak tertutup tiang serambi atau orang |
| K8 | Seluruh kapal terlihat, HP kecil: ketuk tengah tiap kotak, lalu 15 piksel ke luar | Selalu kotak yang dimaksud |

**Lulus kalau:** gambar di HP, HP kecil, dan PC, siang dan malam, memperlihatkan kedua kotak tanpa diperbesar; kapal tetap indah menurut Ardy; dan orang yang belum pernah melihat game ini menunjuk keduanya dalam lima detik.

### Tahap B. Rumah yang ditata sendiri: lembar kerja 🔨

**Ditulis 25 Desember 2026. Belum dibangun; dimulai sesudah Tahap A live dan Ardy memulainya.** Arah: [BUILD.md](BUILD.md) 3 dan 8, [BUILDINGS.md](BUILDINGS.md) 2 dan 4. Kalau lembar ini dan dokumen itu berbeda soal *apa yang dibangun di tahap B*, lembar ini yang berlaku. Nama berkas dan fungsi baru di bawah adalah saran; perilakunya tidak.

**Tujuan satu kalimat:** pemain menggeser satu bak karena ingin, lalu tidak sadar setengah jam lewat, dan besoknya bangun untuk melihat airnya mengalir.

#### Cara tahap ini dikerjakan: sekali jalan, di cabang `tahap-b`

*(Ardy, 25 Desember 2026: memilih seluruh tahap sekaligus, "yang full dan relatif aman juga", dikerjakan Opus effort low di percakapan Claude Code sendiri. Ini menggantikan jeda sesudah B1 dan Sonnet, **hanya untuk tahap B**.)*

**Sebelum mulai:** A0 sampai A5 sudah ada di `main` ([ROADMAP.md](ROADMAP.md) 4), dan bagian "Menaruh, menata, dan meningkatkan" di bawah tidak lagi bertanda 🟡. Kalau belum, berhenti dan katakan itu. Buat cabang `tahap-b` dari `main` terbaru. Baca [AGENTS.md](../AGENTS.md), [HANDOFF.md](../HANDOFF.md), lembar ini sampai habis, lalu [CODE.md](CODE.md) bagian rakit, simpanan, dan panggung, serta [ART.md](ART.md) sebelum melukis.

1. **Urutan tetap, satu per satu:** B1a, B1b, B2a, B2b, B2c, B3, B4a, B4b. Tiap rilis satu commit atau lebih, dan commit penutupnya berjudul kode rilisnya, misalnya `B1a: single beds that can be moved`. Push ke `tahap-b` tiap rilis selesai, supaya tidak ada yang hilang kalau percakapannya terputus.
2. **Rilis berikutnya baru dimulai kalau yang sekarang utuh:** tabel kasusnya lulus, `node tests/run.js changed` lulus, dan gambarnya dilihat sendiri di HP, HP kecil, dan PC, siang dan malam. Sesudah B1b, B2c, dan B4b: seluruh tes. Tabel W, H, dan C ditulis sebagai tes **sebelum** kodenya, begitu juga contoh simpanan di B4a.
3. **Tidak pernah push ke `main`**, juga kalau semuanya lulus. `main` adalah game yang dimainkan orang.
4. **Yang tidak jelas diputuskan sendiri,** dengan pilihan yang paling mudah dibatalkan, lalu ditulis di `docs/CHECK-B.md`. Tidak boleh diputuskan sendiri: pernikahan, agama, menghapus sesuatu yang sudah disetujui, dan mengubah simpanan di luar tabel B4a.
5. **Kalau satu syarat tidak tercapai sesudah tiga cara yang berbeda:** catat apa adanya di `docs/CHECK-B.md` dan lanjutkan rilis yang tidak bergantung padanya. **Berhenti sepenuhnya** kalau yang gagal itu simpanan lama, hasil air dan panen, atau tes yang tadinya lulus. Tes tidak pernah dilemahkan supaya lulus.
6. **Melanjutkan di percakapan baru:** baca `docs/CHECK-B.md` dan `git log`, lalu teruskan dari rilis pertama yang belum ditutup.

**`docs/CHECK-B.md` sudah ada, masih kosong,** dan diisi tiap rilis menurut daftar "Yang diserahkan ke pemeriksa" di akhir lembar ini. Gambarnya disimpan di `docs/img/check-b/`, kecil saja, dan dihapus lagi sesudah lulus.

**Sesudah B4b:** push, lalu katakan ke Ardy bahwa cabangnya siap diperiksa. Pemeriksa (bukan pembangunnya) membaca seluruh perubahan per rilis, melihat gambarnya, menjalankan tesnya, dan membuka sendiri simpanan lama. Lulus: digabung ke `main`. Belum: daftar perbaikannya dikerjakan di cabang yang sama.

**Risiko yang diterima:** rasa menggeser bak (B1) baru dicoba Ardy di akhir. Karena itu ukuran jarinya di "Empat hal yang belum terbukti" nomor 1 **diukur dengan tes sentuh**, sepuluh seretan di dua ukuran HP, dan bagian yang bisa disetel (jarak pegang, waktu tahan, lebar pandangan) dikumpulkan sebagai angka di satu tempat supaya mudah diperbaiki tanpa membongkar B2 sampai B4.

#### Urutannya: delapan rilis kecil

| Rilis | Isinya | Terlihat di |
|---|---|---|
| **B1a** | Bak satuan yang bisa digeser, laci Garden | Sandbox |
| **B1b** | Lantai atas dan tangga | Sandbox |
| **B2a** | Kincir 1: satu tong, tiga talang | Sandbox |
| **B2b** | Kincir 2: tong dan talang ditambah, panen jatuh ke talang saat tuas ditarik | Sandbox |
| **B2c** | Bawah rakit: tali kelp, tali kerang, dan rantai naik | Sandbox |
| **B3** | Gubuk kecil di rakit dengan nama dan lubang talang | Sandbox |
| **B4a** | Kandang dan pengaduk bisa digeser; simpanan lama pindah | Sandbox, lalu tes simpanan |
| **B4b** | Semuanya masuk game biasa dengan harga dan hari | **Game biasa** |

- Semuanya naik ke `main` bersama, sesudah diperiksa. Selama belum B4b, game biasa di cabang itu tidak boleh berubah apa pun: kebun bebas hanya hidup kalau simpanan punya `spots` (di bawah), dan hanya sandbox yang membuatnya.
- **B2a sampai B2c (aliran) dan B4a (simpanan) paling mahal kalau salah,** jadi dikerjakan dengan paling hati-hati. Tabel kasusnya ditulis sebagai tes **lebih dulu**, sebelum kodenya.

#### Kisi: satu ukuran untuk semuanya

- Rakit punya **28 kolom selebar 27** (`STEP` di `js/raft.js`). Tengah kolom `c` ada di **x = 27c − 428,5** dalam angka kapal, `c` dari 0 (ujung jauh) sampai 27 (dekat kapal).
- **Diperiksa dengan kode sekarang:** delapan bak lama tepat di kolom **20 sampai 27** (111,5 sampai 300,5). Kandang selebar 6 kolom ada di 11 sampai 16. Lampu ujung menutup kolom 0 dan 1. Jadi simpanan lama tidak bergeser satu piksel pun.
- **Dua lantai:** `s` 0 di papan rakit, `s` 1 setinggi `FLOOR` (158) di atasnya. Sengaja sama dengan lantai kapal, supaya `floorY`, tangga, dan pencari jalan di `js/route.js` berlaku tanpa aturan kedua.
- **Tiap lantai punya satu jalur talang** di atas pucuk tanaman. Talang bukan benda di lantai, jadi bak dan talang boleh sekolom.

| Benda | Kolom | Boleh di |
|---|---|---|
| Bak | 1 | Lantai 0, atau lantai 1 yang berpapan |
| Tong air | 2 | Sama |
| Peti panen | 1 | Sama |
| Tangga | 1 | Lantai 0, tembus ke lantai 1 |
| Papan lantai atas | 4 sekali pasang | Lantai 1. Tiang di kedua ujungnya **tidak memakan tempat** dan digambar di belakang orang |
| Talang | 1 | Jalur lantai 0 (berdiri di tiang kecil) atau jalur lantai 1 (harus ada papan di kolom itu) |
| Gubuk | 6 | Lantai 0. Lantai 1 di atasnya tertutup atap |

#### Data dan simpanan

**Isi bak tetap di `state.raft.field`, urutan yang sama.** Yang baru hanya tempatnya: `state.raft.spots[i] = { c, s }` untuk `field[i]`. Ini pilihan yang disengaja: `DAY.work`, tanah subur (`state.rich` berisi `field` dan nomor), dan tanaman raksasa (`b.g` berisi nomor) sudah memakai nomor itu dan tidak perlu diubah maknanya.

- **Nomor bak tidak pernah bergeser.** Bak yang masuk laci menjadi `{ in: 1 }` dan **membawa tanamannya**; ia tidak tumbuh, tidak minta disiram, dan tidak dihitung "still dry". Bak baru memakai nomor berikutnya.
- Benda lain di `state.raft.things = [{ k: 'tank' | 'gutter' | 'boards' | 'ladder' | 'crate' | 'hut', c, s, … }]`, dengan `in: 1` kalau di laci. Kincir: `state.raft.wheel` 0, 1, atau 2.
- **Tidak ada `spots` berarti ladang lama:** semua kode harus tetap jalan seperti sekarang.
- **Satu baris kerja = satu lantai.** `DAY.work` hari ini mengurutkan menurut nomor. Sekarang urutannya menurut kolom, dan hanya bak di lantai yang disentuh. Corong lebar menyiram tiga bak yang **kolomnya bersebelahan**, bukan yang nomornya bersebelahan.
- **Raksasa** tumbuh dari tiga cauliflower yang kolomnya bersebelahan di lantai yang sama. Selama raksasanya ada, ketiga baknya digeser sebagai satu benda.

#### Empat hal yang belum terbukti, dan jawabannya

**1. Jari dan bak kecil.** Hitungan untuk HP 800 × 360: kalau seluruh rakit terlihat, satu kolom hanya sekitar 27 piksel, padahal jari butuh sekitar 44. Memperbesar sampai 44 membuat lantai atas keluar dari layar. Jadi bukan gambarnya yang dibesarkan, melainkan **cara memegangnya yang memaafkan:**
- Kamera Build memperlihatkan sekitar 20 kolom (satu kolom kira-kira 35 piksel), dan bergeser sendiri kalau jari mendekati tepi. Geser **di mana saja**, juga di atas bak, menggerakkan pandangan.
- Yang terpegang adalah bak **terdekat** dalam 30 piksel, setinggi tanaman dan baknya, bukan yang tepat di bawah jari.
- Begitu disentuh, bak itu menyala tepinya **sebelum** terangkat. Salah pegang: ketuk bak yang benar, dan pilihannya pindah. Bak baru terangkat sesudah **diketuk lebih dulu** atau **ditahan sekitar 0,35 detik**, tidak pernah karena jari bergeser (lihat P5).
- Bak yang terangkat melayang **di atas** jari, dan garis tipis turun ke kolom tujuannya, jadi jari tidak menutupi apa pun.
- Laci turun selama ada yang diseret, supaya kedua lantai terlihat.
- Ukurannya: dalam sepuluh percobaan di HP, paling banyak satu bak salah kolom.

**2. Berjalan di lantai atas.** Ketuk apa pun di atas: orangnya berjalan ke tangga terdekat, memanjat, lalu bekerja, persis seperti di kapal. Satu ketukan, tidak pernah dua. Turun boleh lewat tangga atau melompat. Kalau tangganya sudah dilepas, muncul `A ladder gets you up there.` Di PC tombol naik dan turun bekerja seperti di tangga kapal.

**3. Rakit penuh, siang dan malam.** Yang dibaca mata, dari depan ke belakang: orangnya, yang matang, yang lain, papan, latar. Caranya:
- Tiang tipis dan lebih pucat daripada bak. Bak dan papan memakai dua kayu yang berbeda terang.
- Lantai atas menjatuhkan bayangan lembut, tetapi tidak menggelapkan tanaman di bawah lebih dari sepersepuluh.
- Malam: satu lampu kecil di bawah tiap papan, bukan di tiap bak. Yang matang mendapat kilau tipis; yang lain tenang.
- Diuji dengan gambar **28 bak, kandang, pengaduk, tangga, dan kedua lantai terisi**, siang dan malam, di HP kecil. Orang yang baru melihatnya menunjuk tokoh, telur, dan tanaman matang dalam tiga detik.
- Kalau sesak: kurangi dulu hiasan bawaan rakit dan tiangnya, lalu tinggi daun. **Jumlah bak tidak dipotong tanpa Ardy.**

**4. Belajar talang.** Tidak ada pelajaran. **Talang pertama sudah terpasang: Otto yang memasang, Tobi yang mengarahkan dari dermaga** ([STORY.md](STORY.md) 5b), dari tong ke satu bak, dan airnya langsung mengalir. Dua talang sisanya ada di laci yang terbuka. Pemain meniru yang sudah terlihat. Kalau ia menaruhnya terpisah, talang itu tampak kering dan ujung yang basah berdenyut sekali di tempat sambungannya. Baru kalau dua pagi berlalu dan talangnya masih kering, satu kalimat muncul saat ia menyentuhnya.

#### Menaruh, menata, dan meningkatkan: harus terlihat tanpa dijelaskan 🟡

*(Dari Ardy sesudah mencoba mainan rakit, 25 Desember 2026: "jujur aga bingung bro cara naruh nata dsb waktu main". **Sementara:** cara barunya dicoba dulu di `lab/flow.html`. Kalau Ardy menyukainya, bagian ini diganti dengan cara itu persis. **Selama tanda 🟡 masih ada, tahap B belum boleh dimulai.**)*

**Lembar ini diperiksa untuk masalah yang sama:**

| | Yang kurang di lembar | Usul sementara |
|---|---|---|
| P1 | Tertulis cara menggeser bak yang sudah berdiri, tetapi tidak cara mengeluarkan benda dari laci. Di Decorate sekarang kartunya diketuk, lalu bendanya muncul sendiri | **Seret dari kartunya langsung ke rakit.** Ketuk kartu, lalu ketuk tempatnya, juga berlaku. Untuk jari yang ragu, kartunya terangkat sedikit saat disentuh |
| P2 | Yang ditunjukkan hanya tempat yang **salah** (bayangan merah), dan baru sesudah dicoba | Begitu benda dipegang, **semua tempat yang boleh menyala hijau**, dengan tanda isi, bukan warnanya saja. Talang, bak, papan, dan tali punya tempat berbeda, dan itu langsung terlihat |
| P3 | Kincir 1, Kincir 2, dan gubuk hanya dibeli lewat Tobi. Di rakit tidak ada yang memberi tahu bahwa kincir bisa ditingkatkan | Tombol **Upgrade** selalu terlihat di laci Build: gambar sekarang dan sesudahnya, satu kalimat apa yang didapat, harga, dan yang masih kurang. Tobi tetap yang mengerjakannya dan tetap boleh didatangi |
| P4 | Memasang sebaris dengan menahan lalu menggeser "di kartu bak" tidak jelas dan tidak akan ditemukan sendiri | Sesudah satu benda ditaruh, benda yang sama tetap terpegang selama persediaan ada, dan tempat hijaunya tetap menyala. **Done** atau ketuk kartunya lagi untuk melepas |
| P5 | Bak terangkat sesudah 0,15 detik atau kalau jari bergerak ke atas. Ardy menemukan akibatnya di mainan (25 Desember 2026): menggeser pandangan ikut menggeser barang | **Menggeser atau mencubit tidak pernah mengubah apa pun.** Barang hanya pindah sesudah diketuk (terpilih, bertepi terang) atau ditahan sekitar 0,35 detik. Jari kedua membatalkan yang baru terangkat |
| P6 | Tidak disebut bahwa tanda di layar bisa menutupi tempat menaruh. Di mainan, satu tempat hijau tertutup daerah sentuh kotak petunjuk | **Tiap tempat hijau yang terlihat harus bisa diketuk.** Selama ada benda di tangan, tanda di atas rakit tidak menangkap ketukan |

**Cermin Stardew:** di sana benda yang dipegang langsung memperlihatkan kotak hijau atau merah di tanah, dan bangunan ditingkatkan dari satu menu tukang kayu. Di P1 dan P2 kita harus setara dulu. Yang bisa melebihi: semua tempat yang boleh terlihat sekaligus, dan ke mana air akan mengalir terlihat sebelum dilepas.

**Tes wajib untuk P5 dan P6:** geser dan cubit yang dimulai tepat di atas tiap benda tidak mengubah rakit; ketukan di tengah tiap tempat hijau yang terlihat memasang benda. Di 800 × 360 dan 640 × 320.

**Syarat lulus tambahan untuk B1a, B2a, dan B4b:** orang yang belum pernah melihatnya menaruh satu benda, memindahkannya, dan menemukan cara meningkatkan kincir, tanpa satu kata pun dari kita.

#### Yang tidak boleh berubah

1. Main tanpa pernah menekan Build: ladang, Puffhen, telur, penyiraman, dan panen sambil berjalan terasa persis sama.
2. Pagi, tidur, harga, tenaga (`COST`), dan hasil panen.
3. Rupa delapan bak lama yang berjajar: tetap terbaca sebagai satu ladang, bukan delapan kotak lepas.
4. Kapal, jangkar, papan titian, dan hiasan di geladak.
5. Empat tanda bundar di layar. Tidak ada tombol tetap yang baru.

---

#### B1a. Bak satuan

**Yang dilihat pemain, urut ketukan:**
1. Ia berdiri di rakit. Tanda bundar yang mengikuti tempat berbunyi **Build** (di geladak dan di dalam ruangan tetap **Decorate**).
2. Ketuk. Kamera Build membuka pandangan sekitar 20 kolom di dekat orangnya; di bawah muncul laci yang sudah dikenal dengan dua tab: **Garden** dan **Decor**. Garden terbuka lebih dulu.
3. Kolom samar terlihat di papan, hanya selama Build terbuka.
4. **Seret bak:** ia terangkat sedikit bersama tanamannya, bayangannya jatuh di kolom terdekat. Lepas: *tok*, sedikit debu, selesai. Tidak ada jendela konfirmasi.
5. Tempat terisi oleh bak lain: **bertukar tempat.** Terisi benda lain: bayangan merah dan satu kalimat, dan bak kembali ke tempat asal.
6. **Tahan di bak pertama lalu geser menyamping** di kartu bak memasang sebaris, satu per kolom, sampai berhenti atau persediaan habis.
7. **Undo** membatalkan sampai 30 langkah. **Done** menutup.

**Caranya:** perluas `js/decorate.js`, jangan membuat layar kedua. Gerakan jari, Undo, tepi layar yang ikut bergeser, dan panel sudah ada. Isi laci dan aturan tempatnya di berkas baru (saran: garden di folder js), sehingga `js/raft.js` hanya bertanya "di mana bak nomor i?" lewat `bedX(i)` dan lantainya.

**Tempat yang harus dicek, karena sekarang menganggap ladang itu satu kotak tetap** (semua di `js/raft.js` dan `js/hen.js` kecuali disebut): `bedAt`, `onField`, `gather`, `plants`, `lanes`, `empty` dan "A free place", `box`, `key`, `HIDES`; `trios` dan hitungan "still dry" di `js/day.js`; `js/draw.js` (lembar rakit dan cermin); `tests/play.js`.

- **Hiasan** yang sudah berdiri di rakit menghalangi seperti benda lain. Hiasan tidak pernah dipindah diam-diam.
- **Telur** hanya disembunyikan di tempat yang bisa dicapai. Kalau tempatnya kini tertutup, pilih yang lain.
- Selalu sisakan jalan: orang berjalan **di depan** bak seperti sekarang, jadi bak tidak pernah mengurung siapa pun.

**Gambar** (`art/kit/raft.py`): satu bak selebar 27 dengan tiga rupa, yaitu ujung kiri, tengah, dan ujung kanan, supaya bak bersebelahan menyatu menjadi satu kotak panjang, dan satu rupa untuk yang sendirian. Bahan dan cahayanya sama dengan `raft_field`. **Patokannya:** delapan bak berjajar disandingkan dengan `raft_field` lama; selisihnya hanya boleh terlihat kalau dicari.

**Kalimat:** tab "Garden" dan "Decor" · petunjuk awal `Drag a bed anywhere. What grows in it comes along.` · halangan `Something stands there.` · di luar rakit `That is off the edge of the raft.` · laci kosong `Nothing in store.` · Undo `Undone.` ✅

**Sandbox:** adegan "A garden of your own": rakit utuh, delapan bak dengan empat jenis tanaman pada umur berbeda, enam bak di laci, tenaga penuh.

**Tes** (berkas baru, HP dan PC): delapan bak lama tergambar di x yang sama sampai 0,5 · seret bak matang ke kolom 5, lalu panen, hasilnya sama · tukar tempat · halangan mengembalikan ke asal · simpan ke laci lalu keluarkan, umur tanaman tidak berubah · Undo tiga kali · sentuh satu bak menyiram seluruh lantai menurut kolom · corong lebar tidak melompati celah · simpanan tanpa `spots` berjalan seperti kemarin · tanah subur tetap mengikuti baknya sesudah digeser.

**Lulus kalau** Ardy menggeser bak lebih dari sekali tanpa disuruh, dan paling banyak satu dari sepuluh seretan jatuh di kolom yang salah.

---

#### B1b. Lantai atas

**Yang dilihat pemain:**
1. Di laci Garden ada **Upper boards** dan **Ladder**. Papan diseret ke atas rakit; ia menempel sendiri setinggi lantai atas, tiangnya turun ke papan bawah. Bunyi kayu dua kali, satu tiap tiang.
2. Papan pertama tanpa tangga: tangga di laci berdenyut sekali, dan tertulis `A ladder gets you up there.`
3. Tangga ditaruh. Ia mengetuk lantai atas: orangnya berjalan, memanjat, dan berdiri di sana. **Gerakan memanjatnya yang sekarang**, tidak ada yang baru.
4. Bak, tong, dan peti bisa diseret ke lantai atas. Menyiram dan memanen di sana sama seperti di bawah.

**Aturan:**
- Papan hanya bisa dilepas kalau di atasnya kosong: `Clear what stands on it first.` Tidak ada yang jatuh atau hilang.
- Tangga terakhir boleh dilepas; orang yang masih di atas turun dengan melompat (`drop` ✅ di `js/route.js`).
- Rakit cukup untuk tujuh papan (28 kolom). Kandang setinggi 146 dari 158, jadi muat di bawahnya: **periksa ikan di atapnya tidak menembus papan.**
- Hanya satu lantai atas.

**Caranya:** tangga rakit menjadi benda dengan bentuk yang sama seperti tangga kapal, sehingga `ladderAt`, `findRoute`, dan bagian memanjat di `js/update.js` menerima keduanya dari satu daftar. `roomX(r)` perlu menerima x langsung untuk benda di rakit. `platforms()` dan `hasFloor(1, x)` ikut mengenal papan. Jangan menulis pencari jalan kedua.

**Gambar:** papan selebar 108 dengan tiang dan penyangga miring, tangga dari kit tangga kapal, tempat menyambung antar papan. **Suasananya:** serambi kayu yang ringan dengan tali dan sedikit tanaman rambat, bukan perancah bangunan. Patokan susunan: [sketsa](img/sketch-raft-floors.webp). Di sketsa itu gambarnya masih kasar; susunan dan jaraknya yang diikuti.

**Yang mudah terlewat:** cermin di air dan lembar rakit lebih tinggi (`TOP`, `box` di `js/raft.js`) · bayangan lantai atas jatuh lembut ke bawah, tetapi tanaman di bawah tetap terbaca · lampu malam di bawah papan · kucing, Pip, dan Puffhen tetap di lantai bawah · kamera di HP tidak memotong tanaman di atas.

**Kalimat:** `Upper boards` · `Ladder` · dua kalimat di atas · bak ke udara `It needs boards to stand on.`

**Sandbox:** adegan "A garden with an upstairs": empat papan, satu tangga, 14 bak di dua lantai, kandang di bawahnya.

**Tes:** mengetuk bak di atas dari geladak kapal membuat orangnya sampai, menyiram, dan turun lagi · papan berisi tidak bisa dilepas · Pip dan kucing tidak terjebak · gambar siang dan malam, HP kecil, PC · `node tests/card.js` sebelum dan sesudah: gambar terlama tidak bertambah lebih dari 1 ms.

**Lulus kalau** rakit penuh dengan dua lantai masih enak dilihat di HP Ardy pada siang dan malam. 

**Tidak berhenti di sini** (diganti Ardy, 25 Desember 2026; lihat "Cara tahap ini dikerjakan"). Tiga hal ini dicoba Ardy di akhir tahap: geser satu bak, pasang sebaris bak dengan menahan dan menggeser, lalu bangun lantai atas dan panen di sana. Satu pertanyaan: *kamu merombaknya lagi tanpa disuruh?*

---

#### B2a. Kincir 1: air turun

**Yang dilihat pemain:**
1. Kincir berputar pelan di bawah rakit, pipa naik ke tong, dan **satu talang sudah terpasang** ke bak di sebelahnya, basah. Dua talang lagi ada di laci. Tongnya ditaruh di dua kolom kosong yang paling dekat dengan sebuah bak; kalau tidak ada tempat, semuanya menunggu di laci.
2. Ia menarik garis dari talang itu ke samping. Talang terpasang satu per kolom mengikuti jarinya. Yang tersambung langsung berkilau basah; yang tidak tersambung terlihat kering.
3. Ditutup dengan Done: **airnya langsung mengalir sekali** sebagai hadiah, tanpa menunggu pagi.
4. Besok pagi, saat ia pertama kali melihat rakit: tong berdeguk, air berjalan di talang, menetes, tanah di bawahnya menggelap satu per satu. Sekitar enam detik. Ia boleh berjalan dan bekerja selama itu.
5. Tiga bak itu tidak perlu disiram. Lima sisanya masih disiram tangan, dan itu disengaja ([BUILDINGS.md](BUILDINGS.md) 4).

**Hasil dihitung dulu, gambarnya menyusul.** Satu fungsi murni tanpa gambar, tanpa acak, dan tanpa waktu: masuk susunan rakit, keluar daftar bak yang basah dan jalur airnya. Ia dipanggil sekali tiap fajar **sesudah** tanaman tumbuh, lalu `w` bak itu menjadi true. Kalau pemain tidur di kota atau gambarnya tidak pernah terlihat, hasilnya tetap sama. `lab/flow.js` boleh dibaca untuk rasa geraknya, **tetapi jangan dipindahkan**: ia simulasi berjalan dengan kisi lain.

**Lima aturan air:**
1. Tong mengisi jalur lantainya sendiri **ke kiri dan ke kanan**, mulai dari kolom yang menempel, dan jalur **tepat di bawahnya**, mulai dari salah satu kolom tong itu.
2. Air berjalan menjauh dari tong selama talangnya bersambung.
3. Tiap talang membasahi bak di kolomnya, di lantainya.
4. Di ujung jalur, air jatuh di kolom berikutnya. Ada papan: berhenti di sana dengan percikan. Tidak ada papan: jatuh ke jalur lantai 0 di kolom itu dan terus searah, atau ke bak di bawahnya.
5. Air tidak pernah naik.
6. Kalau dua tong bertemu di satu jalur, tiap talang ikut tong yang lebih dekat; sama jauh, ikut yang kiri.

**Garis bayangan** *(disetujui Ardy, 25 Desember 2026)*. Selama bak, talang, tong, peti, papan, atau rantai diseret, terlihat **ke mana semuanya akan pergi kalau dilepas di sini**, sebelum dilepas:
- **Air:** garis biru tipis putus-putus dari tong sampai tempat terakhir, dan bak yang akan basah bertepi biru. **Panen** (sejak B2b): garis kuning dari bak yang akan ikut jatuh sampai peti atau tumpukannya. **Rantai** (sejak B2c): garis yang sama, dari talinya naik ke talang.
- Yang digambar hanya jalur yang **berubah atau tersentuh** oleh benda yang diseret, bukan seluruh rakit. Jadi layar tetap tenang.
- **Menjawab "kenapa yang bawah tidak ikut jatuh?":** bak di lantai 0 yang diseret tidak pernah punya garis kuning; bak yang sama di atas talang langsung punya. Tidak perlu kalimat. Kalau bak matang di lantai 0 diketuk di Build, kartunya menulis `Only what grows upstairs can fall.`
- Dua garis dibedakan juga oleh bentuknya, bukan warnanya saja: air putus-putus, panen titik-titik bulat.
- **Fungsinya sama persis dengan yang menghitung fajar dan tuas**, dipanggil dengan susunan percobaan. Jangan menulis hitungan kedua: bayangan yang berbeda dari kenyataan lebih buruk daripada tidak ada. Dihitung ulang hanya saat kolom tujuannya berubah.
- Hilang begitu dilepas atau Build ditutup.

| | Yang diseret | Garisnya |
|---|---|---|
| G1 | Talang ke kolom yang menyambung (W1 tanpa 12, lalu diseret ke 12) | Biru sampai 12, bak 12 bertepi biru |
| G2 | Talang ke kolom yang tidak menyambung (W3) | Tidak ada garis, talangnya tampak kering |
| G3 | Tiap susunan W, dengan benda terakhir sedang diseret | Bak bertepi biru sama dengan kolom Basah |
| G4 | Tiap susunan H1 sampai H7 dan C2 sampai C7, dengan cara yang sama | Ujung garis kuning sama dengan tempat hasilnya |
| G5 | Diseret keluar rakit atau ke tempat terisi | Garis kembali ke keadaan sebelum diangkat |

**Tabel kasus. Tulis sebagai tes sebelum kodenya.** Papan atas menutup kolom 4 sampai 19 kecuali disebut lain; `T1(8)` artinya tong di lantai 1, kolom 8 dan 9.

| | Tong | Talang | Bak | Basah |
|---|---|---|---|---|
| W1 | T1(8) | jalur 1: 10, 11, 12 | lantai 1: 10 sampai 13 | 10, 11, 12 |
| W2 | T1(8) | jalur 0: 9, 10, 11 | lantai 0: 9, 10, 11 | ketiganya |
| W3 | T1(8) | jalur 1: 11, 12 (celah di 10) | lantai 1: 11, 12 | tidak ada |
| W4 | T0(8) | jalur 1: 10, 11 | lantai 1: 10, 11 | tidak ada |
| W5 | T1(8) | jalur 1: 7, 10, 11 | lantai 1: 7, 10, 11 | ketiganya |
| W6 | T1(8), papan hanya 4–11 | jalur 1: 10, 11; jalur 0: 12, 13 | lantai 0: 12, 13 | keduanya |
| W7 | T1(8), papan sampai 19 | jalur 1: 10, 11; jalur 0: 12, 13 | lantai 0: 12, 13 | tidak ada |
| W8 | T1(8), papan hanya 4–11 | jalur 1: 10, 11 | lantai 0: 12 | 12 |
| W9 | T0(8) | jalur 0: 10, 11 | lantai 0: 10, 11 | keduanya |
| W10 | T1(8) | tidak ada | lantai 1: 10 | tidak ada |

**Gambar:** kincir kayu dan tembaga sebagian di bawah air, tong dua kolom dengan garis tinggi air, talang bambu dengan ujung kiri, tengah, kanan, dan tiang kecil. Airnya terang dan tipis, paling banyak 24 titik sekaligus; dengan reduced motion (`calm`) cukup kilau diam. Kincir berputar dua kali lebih cepat saat kapal jalan. **Hanya rupa:** hasil airnya sama. **Kecepatan putarnya nanti juga menunjukkan tenaga yang dibagi** ([BUILDINGS.md](BUILDINGS.md), "Kincir"), jadi simpan sebagai satu angka yang bisa diatur. Di tahap B tenaganya selalu cukup dan kincir tidak pernah melambat karena mesin.

**Suara:** deguk tong sekali, tetes yang nadanya sedikit berbeda tiap bak. Pelan, dan hanya kalau rakit terlihat.

**Kalimat:** kartu `Water wheel` · `Fills a barrel every morning. Water runs down, wherever you lead it.` · talang kering `The water does not reach this one.` · talang lebih tinggi dari tong `Water only runs down.` · pagi pertama `The wheel has watered three beds.`

**Sandbox:** "The first water": kincir 1, satu tong di lantai atas, tiga talang di laci, delapan bak kering. Dan "Wake up to it": sudah terpasang, tidur sekali, lalu lihat paginya.

**Lulus kalau** orang yang belum pernah melihatnya memasang ketiga talang dengan benar tanpa dijelaskan, dan Ardy berhenti untuk menonton airnya.

---

#### B2b. Kincir 2: panen ikut jatuh

**Yang baru:** tong dan talang boleh ditambah sebanyak yang dimiliki, dan **panen matang di lantai atas jatuh ke talang** yang tepat di bawahnya, lalu menggelinding ke peti. **Pertunjukannya menunggu pemain** (disetujui Ardy, 25 Desember 2026: "tapi kadang kan player ga terus menerus melihat waktu panen").

**Yang dilihat pemain:**
1. Pagi itu dua lobak di bak atas sudah matang. Mereka **bergoyang pelan** di tangkainya dan belum jatuh. Di tong ada **tuas** kayu dengan gagang merah; pada pagi pertama ia berkilau sekali.
2. Ia mengetuk tuas: orangnya berjalan ke sana dan menariknya. *Klak.* Yang matang lepas **berurutan**, dari yang paling dekat tong, *tok, tok, tok* ke talang, menggelinding, dan masuk ke peti yang terbuka.
3. Peti yang berisi sedikit bergoyang dan bisa diketuk: **Take all**.
4. Hari lain ia lupa. Besok paginya, saat ia pertama kali melihat rakit, yang tertinggal kemarin jatuh sendiri. Ia tetap menontonnya.

**Tuas:**
- Datang bersama Kincir 2, menempel di tong pertama, tidak memakai kolom. Kalau tongnya di lantai atas, talinya menjuntai ke papan bawah, jadi ia tidak perlu memanjat. **Satu tuas untuk seluruh rakit**, berapa pun tongnya.
- Boleh ditarik kapan saja dan berapa kali saja sehari. Tanpa tenaga. Tidak ada yang siap: *klak* kecil, setetes air, dan satu kalimat.
- Tidak ada tombol tetap baru: tuasnya sendiri yang diketuk, dan tandanya muncul saat dekat seperti benda lain.

**Yang lupa tidak rugi:** semua yang siap dan tidak ditarik **jatuh sendiri pada fajar berikutnya, sebelum tanaman tumbuh**. Jadi yang berbuah lagi tidak kehilangan satu malam pun; hanya bak yang harus ditanam ulang kosong sehari lebih lambat. Kalau tidak ada yang perlu dijatuhkan, tidak ada tanda atau teguran.

**Hasil dulu, gambarnya menyusul** (sama seperti air di B2a). Saat tuas ditarik atau fajar datang, isi peti dan bak **langsung** berubah dan disimpan. Yang dilihat pemain hanya tayangan dari yang sudah terjadi:
- Paling lama enam detik. Banyak yang jatuh berarti jaraknya makin rapat, bukan makin lama.
- Ia bebas berjalan dan bekerja selama itu. Bak atau peti yang disentuh sebelum tayangannya selesai langsung menunjukkan keadaan sebenarnya.
- Tayangan fajar **menunggu sampai rakit pertama kali terlihat hari itu**: air lebih dulu, lalu panen. Pergi beberapa hari: yang ditayangkan paling banyak delapan buah dari fajar terakhir, dan petinya sudah penuh sejak awal.
- Tidur, berlayar, atau menutup game di tengahnya tidak mengubah hasil apa pun. Dengan `calm`: isi peti bertambah satu per satu tanpa benda yang terbang.

**Aturan panen jatuh:**
1. Hanya bak di **lantai 1** yang kolomnya punya talang di **jalur 0**. Bak di lantai 0 tetap dipetik tangan sampai ada ruang di bawah rakit.
2. Arahnya sama dengan arah air di talang itu. Talang yang tidak tersambung ke tong tidak menerima panen.
3. Di ujung jalur: peti di kolom berikutnya menerimanya. Tanpa peti: tumpukan kecil di papan yang bisa diambil. **Tidak pernah jatuh ke laut, tidak pernah hilang, tidak pernah macet.** Kalau kolom berikutnya di luar rakit, tumpukannya di bawah talang terakhir.
4. Jumlahnya sama dengan memetik sendiri, masuk buku panen, dan tanaman yang berbuah lagi mengulang seperti `reap` ✅.
5. **Raksasa dan yang berkilau tidak jatuh.** Mereka menunggu tangan, jadi berkeliling pagi tetap ada gunanya.
6. Menanam lagi tetap dengan tangan.
7. Sesudah bintang ada (C0): yang jatuh paling tinggi perak.

**Urutan fajar:** panen yang sudah siap kemarin jatuh, kejutan kebun (`wonders`) ✅, tumbuh ✅, lalu air. Satu kali tiap malam. Tuas menjalankan langkah pertama itu saja, dengan fungsi yang sama.

**H1 sampai H7 dites dua kali:** dengan menarik tuas, dan dengan tidur satu malam tanpa menariknya. Isi petinya harus sama.

| | Susunan (tong T1(8), papan 4–19) | Hasil |
|---|---|---|
| H1 | Radish matang di lantai 1 kolom 11; jalur 0: 9–12; peti kolom 13 | Peti +2 radish, bak kosong |
| H2 | Sama tanpa peti | Tumpukan 2 radish di kolom 13 |
| H3 | Radish matang di lantai 1 kolom 15; jalur 0: 9–12 | Tetap di bak |
| H4 | Radish matang di lantai 0 kolom 11; jalur 0: 9–12 | Tetap di bak, dan basah |
| H5 | Sea pea matang di lantai 1 kolom 11; jalur 0: 9–12; peti 13 | Peti +3, bak berbuah lagi menurut `AGAIN` |
| H6 | Raksasa di lantai 1 kolom 10–12; jalur 0: 9–12 | Tetap di bak |
| H7 | Jalur 0: 9–27, radish matang di lantai 1 kolom 11 | Tumpukan di kolom 27 |
| H8 | Dua malam tanpa diambil | Peti memuat keduanya |
| H9 | H1 tepat sesudah fajar saat radish baru matang, tuas belum ditarik | Tetap di bak, bergoyang |
| H10 | Tuas ditarik dua kali berturut-turut | Sekali panen saja, yang kedua hanya *klak* |
| H11 | Tuas ditarik, lalu game ditutup setengah detik kemudian | Sesudah dibuka: peti +2, bak kosong |
| H12 | H5 ditarik siang ini, dan H5 yang jatuh fajar besok | Sea pea berbuah lagi pada malam yang sama |
| H13 | Tiga hari di kota, lalu naik kapal | Semua isi peti benar, tayangan paling lama enam detik |

**Kalimat:** `Harvest crate` · `Take all` · tas penuh memakai kalimat tas yang sudah ada ✅ · tanda tuas `Let it fall` · tidak ada yang siap `Nothing is ready to fall yet.` · pertama kali jatuh sendiri `Two radishes let themselves down.` (jumlah dan nama menyesuaikan)

**Sengaja tidak di sini:** rantai naik (B2c), batu giling, sisipan, saringan, lonceng, dan mengapung.

**Sandbox:** "It lets itself down": dua lantai, kincir 2, delapan bak matang di atas, peti di ujung, dan tuas yang siap ditarik. Lalu "While you were away": sama, tetapi baru pulang sesudah tiga hari.

**Gerakan menarik tuas** diperiksa alat gerak dari A0: tangan benar-benar sampai di gagang, badan ikut turun.

**Lulus kalau** Ardy mengubah susunannya sesudah melihat panen pertama jatuh, dan menarik tuas lagi besoknya karena ingin, bukan karena takut rugi.

---

#### B2c. Bawah rakit: tali kelp, kerang, dan rantai naik

**Jadwalnya disetujui Ardy, 25 Desember 2026:** kelp dan kerang di tahap B; tiram, jaring, taman karang, dan lampu ikan malam di tahap G. Rancangan tempatnya: [BUILD.md](BUILD.md) 6d dan [sketsa](img/sketch-raft-hold.webp) (susunannya saja yang diikuti; tali kelp di kiri, keranjang di kanan).

**Yang dilihat pemain:**
1. Di laci muncul tab ketiga, **Below**. Dibuka: air di bawah rakit menjadi bening seperti jendela, dan kolom samar terlihat di sisi bawah rakit.
2. Ia menyeret **Kelp rope** ke bawah papan. Talinya jatuh, basah, lalu bergoyang mengikuti arus.
3. Besok pagi daunnya penuh. Di tepi papan, tepat di atas tali itu, ada simpul yang ikut bergoyang; **simpul itulah yang diketuk** di luar Build. Orangnya membungkuk, menarik dua tarikan, dan kelp masuk ke tas. Tanpa tenaga.
4. **Clam rope** sama, dengan keranjang kecil. Lebih jarang, lebih mahal.
5. Dengan Kincir 2, **rantai** ikut datang. Ditaruh di sebelah sebaris tali, ia berputar pelan, dan **saat tuas ditarik** mengangkat isinya (lupa ditarik: fajar berikutnya, seperti panen): keranjang naik, terbalik di atas, *tok*, lalu menggelinding di talang ke peti yang sama dengan lobak dari atas.

**Angka awal** (diputuskan model, boleh diubah Ardy; dicatat di [ECONOMY.md](ECONOMY.md) saat dibangun):

| | Hasil | Harga | Kembali modal |
|---|---|---|---|
| Kelp rope | 2 kelp tiap malam, senilai 10 koin | 60 koin, 1 driftwood | 6 hari |
| Clam rope | 1 clam tiap dua malam, senilai 10 koin sehari | 60 koin, 2 driftwood | 6 hari |

- **Paling banyak enam tali** di tahap B: sekitar 60 koin sehari. Itu kira-kira seperdelapan pendapatan hari 14 di `docs/calc/build.js` (488), jadi membantu dan tidak mengalahkan kebun.
- Tali **tidak menumpuk hasil**: yang belum diambil menunggu, tidak rusak, dan tidak bertambah.
- Menyelam nanti memberi kerang lebih banyak sekali jalan; tali memberi sedikit tetapi tiap hari ([SEA.md](SEA.md) 6).

**Aturan:**
1. Tali dan rantai masing-masing 1 kolom, di jalur bawah. Tidak menghalangi apa pun di papan. Kincir sendiri menempati kolom 22 sampai 25 di jalur bawah.
2. Rantai mengangkat tali yang **bersambung** dengannya: sebelahnya, lalu sebelahnya lagi, tanpa celah. Sama dengan aturan talang.
3. Di atas, isinya jatuh ke talang jalur 0 yang menempel di kolom rantai. Dua sisi bertalang: ke kanan. Tanpa talang: tumpukan kecil di kaki rantai, di papan.
4. Talang yang hanya tersambung ke rantai mengalir menjauhi rantai. Kalau juga tersambung ke tong, **arah airnya yang menang**. Setelah itu berlaku aturan panen jatuh nomor 3.
5. Kelp dan kerang tidak ikut hitungan panen kebun.
6. **Urutan fajar yang lengkap:** rantai mengangkat tali yang siap sejak kemarin, panen yang siap sejak kemarin jatuh, kejutan kebun, tumbuh (tanaman dan tali), lalu air. **Satu tuas untuk rantai dan panen sekaligus:** yang dari bawah naik lebih dulu, lalu yang dari atas turun, dan keduanya bertemu di talang yang sama.

**Tabel kasus. Tulis sebagai tes sebelum kodenya.** Semua di jalur bawah dan jalur 0, tanpa tong kecuali disebut, semua tali siap.

| | Susunan | Hasil sesudah tuas, atau sesudah satu fajar tanpa tuas |
|---|---|---|
| C1 | Kelp di 5, tanpa rantai | Tali siap, tidak ada yang berpindah |
| C2 | Kelp di 5 dan 6, rantai di 7, tanpa talang | Tumpukan 4 kelp di kolom 7 |
| C3 | Kelp di 5 dan 6, rantai di 7, jalur 0: 8, 9, peti di 10 | Peti +4 kelp |
| C4 | Kelp di 4 dan 6, rantai di 7, jalur 0: 8, 9, peti di 10 | Peti +2 kelp, tali di 4 tetap penuh |
| C5 | Kerang di 8, rantai di 7, jalur 0: 6, 5, peti di 4 | Peti +1 clam |
| C6 | Kelp di 6, rantai di 7, jalur 0: 6 dan 8, peti di 5 dan 9 | Peti di 9 yang terisi |
| C7 | Kelp di 6, rantai di 7, jalur 0: 8, 9, 10, tong T0(11), peti di 6 | Air mengalir ke kiri dari tong, jadi kelp ikut turun ke kaki rantai: tumpukan di kolom 7 |
| C8 | Seperti C3, tiga fajar tanpa tuas dan tanpa mengambil | Peti +12 kelp, dan talinya penuh lagi |

**Gambar, satu contoh dulu:** jendela air bening, satu tali kelp, satu tali kerang, dan rantai, dilihat di sebelah tokoh dan rakit sebelum sisanya dilukis. Ini gaya baru, jadi gambarnya masuk `docs/CHECK-B.md` paling atas supaya Ardy bisa menilainya. Tali paling panjang 110, jadi masih terlihat tanpa menurunkan kamera. Di luar Build airnya tetap seperti sekarang, dengan bayangan tali yang samar. Percobaan 2a+f (`js/deep.js`, `js/deep-art.js`) sudah punya air dan tanaman laut yang bisa dipakai lagi. Gerakan menarik diperiksa alat gerak dari A0.

**Yang mudah terlewat:** bayangan cermin rakit tidak menutupi jendela bening · kapal yang sedang berlayar membuat tali condong ke belakang · di Shell Islet saat surut tali tetap di air · simpul harus tetap bisa diketuk di belakang bak.

**Kalimat:** tab "Below" · `Kelp rope` · `Clam rope` · `Fills by itself. Pull it up any morning.` · `Rising chain` · `Lifts what hangs beside it.` · pagi pertama `The chain has brought up four kelp.` (jumlah dan nama menyesuaikan)

**Sengaja tidak di sini:** tiram, jaring, taman karang, lampu ikan malam (tahap G) · panci yang memasak sendiri · rantai sampai lantai atas.

**Sandbox:** "What hangs below": enam tali dan rantai di laci, kincir 2, satu peti, lobak matang di atas. Tarik tuasnya.

**Lulus kalau** Ardy membuka tab Below lagi keesokan harinya untuk melihatnya, dan satu orang lain menaruh rantai di sebelah tali tanpa dijelaskan.

---

#### B3. Gubuk milikmu

**Yang dilihat pemain:** gubuk kayu kecil ditaruh di rakit. Di pintunya ia memberi nama, dan papannya menampilkan nama itu. Di dalam: kosong, terang, satu jendela ke arah kebun. Semua perabot dari Decorate boleh masuk. Di dinding luar ada lubang bundar berbingkai tembaga: talang yang berakhir di sana memasukkan panen ke peti di dalam.

- **Satu ukuran dulu:** kecil, 6 kolom. Bagian dalamnya selebar gudang ✅ (300). Melebarkan, menyatukan, lantai setengah, dan dinding kaca menyusul di E3, satu per satu.
- **Satu gubuk** di tahap B.
- **Jangan dimasukkan ke `ship.rooms`.** `checkLayout` menilai seluruh daftar itu, dan satu ruangan di luar kisi kapal membuat `loadGame` berhenti sebelum memuat susunan rumah. Gubuk disimpan bersama benda rakit, diberi nama tetap, dan daftar "semua ruangan" untuk Decorate, pintu, jendela, dan lampu menjadi kapal ditambah gubuk.
- Lubang talang: ujung jalur 0 yang menempel di dinding kiri atau kanan. Panen masuk ke peti di dalam yang paling dekat dengan lubang; tanpa peti, tumpukan di lantai dalam. Air berhenti di dinding dengan tetesan, tidak masuk.
- Menggeser gubuk membawa seluruh isinya. Menyimpannya ke laci hanya boleh kalau kosong: `Empty it first.`
- Nama paling panjang 18 huruf, dibersihkan seperti nama kapal ✅.
- Memasak tetap di dapur; tidur tetap di kamar.

**Gambar:** papan pucat, atap sirap rendah, satu jendela, satu pintu, papan nama. Ia sepupu kandang dan kapal, bukan salinan gudang. Bagian luar mengikuti aturan "pudar tetapi indah" ([CUSTOMIZE.md](CUSTOMIZE.md) 8b).

**Kalimat:** `A hut of your own` · `What is it for? Give it a name.` · nama awal `The hut` · `Empty it first.`

**Sandbox:** "A room for whatever you like": gubuk kosong, sepuluh perabot di laci, satu jalur talang yang berakhir di lubangnya.

**Tes:** masuk dan keluar, simpan dan muat ulang dengan isi, geser dengan isi, panen sampai ke peti dalam, Arrange kapal tidak menghapus gubuk, dan `checkLayout` tidak pernah melihatnya.

**Lulus kalau** ia memberinya nama sendiri, dan isinya bukan salinan gudang.

---

#### B4a. Kandang bebas dan simpanan lama

- **Kandang dan pengaduk** bisa digeser seperti bak; kandang 6 kolom, pengaduk 2. Di `js/hen.js` tempatnya sekarang angka tetap (`COOP`, `DOOR`, `CHURN`, `LANES`, `FOOT`, `HIDES`): semuanya menjadi hitungan dari tempat kandang. Puffhen yang sedang di luar berjalan ke pintu barunya, tidak meloncat. Telur dan custard yang sedang jadi ikut.
- **Telur menunggu dilihat juga** (disetujui Ardy, 25 Desember 2026). Mencari telur yang disembunyikan ✅ **tidak berubah**: itu permainannya, bukan pekerjaan. Yang baru hanya untuk telur yang **tidak ditemukan**, yang hari ini diam-diam pindah ke sarang ✅: saat pemain pertama kali lewat, ia melihatnya menggelinding masuk ke sarang. Kalau ada talang jalur 0 yang menempel di dinding kandang, telur itu menggelinding terus ke peti, dengan aturan arah dan tumpukan yang sama seperti panen. Talang yang tersambung ke tong ikut arah airnya; kalau tidak, menjauhi kandang.
  - Kasus: N1 tanpa talang, telur kemarin ada di sarang · N2 talang di sebelah kandang dan peti di ujungnya, peti +1 telur · N3 talang tanpa peti, tumpukan 1 telur · N4 telur hari ini yang masih tersembunyi tidak pernah ikut · N5 tiga hari pergi, jumlahnya sama dengan sekarang · N6 air mengalir ke arah kandang, telur tetap di sarang.
- Kandang baru yang dibeli di Tobi muncul di tempat bebas terdekat dari tempat lamanya. Kalau penuh, ia menunggu di laci, dan pagi mengatakannya.

**Memindahkan simpanan lama**, sekali, saat dimuat, di `js/save.js` atau `DAY.load`:

| Simpanan lama | Menjadi |
|---|---|
| Tanpa `state.raft`, bangkai (`st` 0), atau di tangan Tobi (`st` 1) | Tidak berubah. `spots` dibuat saat rakit utuh |
| `st` 2, `field` delapan | `spots` kolom 20–27, lantai 0, urutan sama |
| Dengan tanah subur | Tidak berubah, karena nomornya tetap |
| Dengan raksasa | Tidak berubah, ketiga kolomnya memang bersebelahan |
| Dengan kandang atau pengaduk | Di tempat yang sama persis |
| Hiasan yang bertumpuk dengan kolom | Tetap berdiri. Aturan halangan hanya dipakai saat sesuatu digeser |
| Isi aneh (`spots` kurang, kolom di luar 0–27, dua bak sekolom) | Diperbaiki ke kolom kosong terdekat; kalau tidak ada, ke laci. **Tidak pernah membuang bak atau tanaman** |

**Tes:** satu contoh tiap baris di `tests/saves.test.js`; jumlah tanaman, umur, dan isi tas sama sebelum dan sesudah; memuat dua kali hasilnya sama; simpanan sandbox dari B1a sampai B3 tetap terbuka.

**Ini naik ke `main` hanya sesudah pemeriksa membuka sendiri contoh-contoh itu.**

---

#### B4b. Masuk game biasa

**Hari diundang, bukan hari dibuka** ([BACKBONE.md](BACKBONE.md) 2; sejak rakit utuh semuanya sudah bisa dibeli, dan yang belum bisa menyebut apa yang kurang):

| Hari | Yang muncul | Lewat |
|---|---|---|
| Rakit utuh | Tab Garden: menggeser bak | Tanda Build, satu kali berdenyut |
| 8 | Kincir 1 dengan satu tong dan tiga talang | Tobi |
| Sesudah Kincir 1 | Papan lantai atas dan tangga | Laci, tanpa pengumuman |
| 11 | Tali kelp dan tali kerang | Laci, tab Below |
| Sesudah Kincir 1 menyiram satu panen | Kincir 2 dengan rantai | Tobi |
| 31 | Gubuk | Tobi |

**Harga:**

| Benda | Harga | Status |
|---|---|---|
| Bak tambahan | 80 koin dan 2 driftwood, tiap berikutnya 10 lebih mahal | Di rencana ([BUILD.md](BUILD.md) 10) |
| Kincir 1 | 300 koin, 8 driftwood, 4 kelp | Di rencana ([BUILDINGS.md](BUILDINGS.md) 6, `docs/calc/economy.js`) |
| Kincir 2 | 600 koin, 8 driftwood, 8 kelp, 2 tembaga. **Sampai tembaga ada (C1): 8 scrap metal**, nilainya sama | Di rencana |
| Gubuk | 500 koin, 12 driftwood | Di rencana |
| Papan lantai atas, 4 kolom | 120 koin, 4 driftwood | **Diputuskan 25 Desember 2026** |
| Tangga | 60 koin, 2 driftwood | **Diputuskan 25 Desember 2026** |
| Talang tambahan | 60 koin, 1 driftwood | **Diputuskan 25 Desember 2026.** `docs/calc/build.js` memakai 65 |
| Tong kedua | 150 koin, 4 driftwood | **Diputuskan 25 Desember 2026** |
| Tali kelp, tali kerang | 60 koin dan 1 driftwood, 60 koin dan 2 driftwood | **Diputuskan 25 Desember 2026** |
| Peti panen | 4 driftwood | **Diputuskan 25 Desember 2026** |

- **Membeli bak langsung di laci:** kartu menunjukkan harga dan bahan, bayangannya ditaruh dulu, lalu satu tombol `Build · 80`. Undo selama Build masih terbuka mengembalikan koin dan bahannya.
- Koin atau bahan kurang: kartunya tetap terlihat, dan menyebut yang kurang serta tempat mencarinya, seperti kartu barang di A1.
- **Tanpa pelajaran.** Penyuka Stardew sudah tahu artinya bak dan penyiram. Yang ditunjukkan hanya satu: talang tersambung terlihat basah.
- **Yang bertanda "Diputuskan" ditetapkan model** atas kepercayaan Ardy, dan boleh diubah kapan saja. Laporkan daftar harganya saat tahap ini selesai.

**Sebelum naik:** seluruh tes; `node tests/play.js 28` sebelum dan sesudah, lalu bandingkan koin hari 14, 21, dan 28. Batasnya: pendapatan hari 28 paling banyak 840 koin sehari untuk gaya yang membeli semuanya ([BUILD.md](BUILD.md) 10 memakai sasaran yang sama), dan mengurus rumah paling banyak 35% hari. Di luar itu: pemeriksa menyetel harga benda baru di tabel ini, mencatatnya di [DECISIONS.md](DECISIONS.md), dan melaporkannya ke Ardy.

**Kabar pagi, sekali:** `The beds on the raft can be moved now. Touch Build.` Hanya untuk simpanan lama.

**Lulus kalau** pertanyaan tahap ini terjawab ya: *apakah menata kebun seru?* Ardy mencobanya sepuluh menit di HP, dan satu orang lain yang suka Stardew memasang talang tanpa dijelaskan.

---

#### Cermin Stardew untuk tahap B

Cara menilainya di [LESSONS.md](LESSONS.md) 4b. **Semuanya masih di atas kertas**; pemeriksa menulis ulang kolom terakhir dari hasil jadinya. Fakta penyiram dan Junimo dari wikinya, sisanya dari pengetahuan umum tentang Stardew.

| Rilis | Di Stardew | Di sini | Yang harus melebihi | Yang bisa jatuh di bawah |
|---|---|---|---|---|
| **B1a** | Tanaman yang sudah ditanam tidak bisa dipindah; mencangkulnya berarti kehilangan. Salah taruh dibongkar satu-satu | Bak digeser bersama tanamannya, dan ada Undo | **Bebas:** salah menanam tidak pernah merugikan | **Enak dipakai:** petak Stardew tepat dan pasti. Seretan jari kita harus sama pastinya |
| **B1b** | Ladangnya rata; ruang bertambah ke samping | Kebun bertingkat dengan tangga | **Indah dan bebas:** ruang bertambah ke atas | **Enak dipakai:** satu lantai lebih sederhana. Satu ketukan harus tetap cukup |
| **B2a** | Penyiram membasahi 4, 8, atau 24 petak di sekitarnya, diam-diam tiap pagi. Pemain menghafal susunan terbaik | Air terlihat berjalan dari tong ke bak | **Puas dan dalam:** jalurnya dirangkai sendiri dan ditonton | **Mudah dipahami:** penyiram cukup ditaruh. Talang harus sama jelasnya, karena itu Otto memasang yang pertama, diarahkan Tobi dari dermaga |
| **B2b** | Gubuk Junimo memanen sendiri di sekitarnya, tetapi baru sangat jauh di permainan | Panen matang menunggu di tangkainya; satu tarikan tuas menjatuhkan semuanya ke talang | **Puas:** pemain yang memulainya, dan selalu melihatnya | **Mudah dipahami:** hanya bak atas yang bertalang yang jatuh. Garis bayangan menunjukkannya sebelum dilepas; kalau orang masih bertanya kenapa, petunjuknya kurang |
| **B2c** | Perangkap kepiting diambil satu-satu, dan umumnya perlu umpan tiap kali | Tali terisi sendiri, rantai mengangkat yang bersebelahan | **Indah dan hidup:** kebun kedua di bawah kakimu | **Mudah dipahami:** tiga jalur sekaligus. Tab Below tidak boleh muncul sebelum pemain memakai talang |
| **B3** | Gudang yang bisa dihias bebas, tetapi berdiri sendiri | Gubuk dengan nama pilihanmu, dan panen masuk lewat lubangnya | **Bebas:** ruangannya tersambung dengan kebun | **Banyak perabot:** Stardew jauh lebih banyak. Diterima, menyusul di tahap E |
| **B4** | Bangunan baru dipesan lewat menu tukang kayu di rumahnya | Kartu di laci, bayangannya ditaruh dulu, lalu dibayar | **Enak dipakai:** lihat dulu, bayar kemudian, bisa dibatalkan | **Ingin besok:** di Stardew orang menunggu bangunannya jadi. Di sini bak langsung ada, tetapi Kincir dan gubuk tetap menunggu pagi |

**Akibatnya untuk bangunan besar:** Kincir dan gubuk dibeli hari ini dan berdiri **besok pagi**, lengkap dengan suara Otto pergi saat pemain bangun, dan Tobi yang berseru dari dermaga. **Tobi tidak pernah naik ke kapal atau rakit** sebelum akhir cerita ([STORY.md](STORY.md) 5b); di game live pun Otto yang membawa ✅. Undo untuk keduanya hanya berlaku sebelum tidur.

#### Yang diserahkan ke pemeriksa di tiap rilis

1. Nama cabang dan commit, serta hasil tes apa adanya, termasuk yang gagal.
2. Gambar: HP mendatar, HP kecil, dan PC; siang dan malam; **sebelum dan sesudah berdampingan** untuk yang mengubah sesuatu yang lama. Untuk gerak: delapan saat berurutan.
3. Yang berbeda dari lembar ini, dan sebabnya.
4. Yang tidak sempat diperiksa.
5. Baris cermin Stardew rilis itu, ditulis ulang dari yang benar-benar terlihat, dengan buktinya.


### Beres-beres ✅

**Selesai 23 Desember 2026.** Tabel barang pindah ke `js/items.js`; `js/hero.js` sengaja tetap satu berkas ([DECISIONS.md](DECISIONS.md)). Tes melukis satu dari empat gambar, dan yang gagal diulang sendirian di akhir.

Setelah 2a++, sebelum 2b. Pemain hampir tidak melihat bedanya.

| Hal | Isinya |
|---|---|
| **Kode** | `js/hero.js` (3.852 baris) dan `js/day.js` (1.220) dipecah per urusan. Baris yang terlalu padat dibuka |
| **Tes** | Sekarang sekitar 23 menit, dan sebagian gagal hanya karena mesin penuh. Jadi menunggu keadaan, bukan waktu, dan lebih cepat. Tidak ada tes yang dihapus |
| **Dokumen** | Lembar rilis yang selesai dipindah ke arsip, PLAN hanya berisi yang aktif |
| **Hemat baterai** | Pilihan di Settings, misalnya 30 gambar per detik. Hanya pemain yang memilih, tidak pernah turun sendiri |

### A5. Turun ke darat yang gampang ✅ dibangun

*(Ardy, 25 Desember 2026: "tangga offshore ... terlalu mepet dan kurang besar jadi kadang dipencet aga susah". Ini memperbaiki yang tidak enak dimainkan, jadi masuk tahap A. Rilis sendiri, diperiksa sendiri.)*

**Yang salah sekarang, diukur di kode dan di layar 863 x 360:** gambar titian hanya sekitar 26 piksel lebar, daerah sentuhnya 42 (di HP kecil 35). Kemudi menempel di sebelahnya, dan titian menang di setengah kanan roda kemudi: jari yang ingin memegang kemudi malah turun ke darat.

| Bagian | Menjadi |
|---|---|
| **Titian** | Hampir dua kali lebih panjang (100, dari 60), tiang putih bergaris merah dengan bola kuning, papan lebih terang. Gambar sekitar 48 piksel |
| **Daerah sentuh** | Paling sedikit 48 piksel lebar dan 44 tinggi, juga di HP kecil. Melebar ke arah kota dan ke bawah, bukan ke arah kemudi |
| **Kemudi** | Seluruh gambar rodanya milik kemudi. Daerah titian mulai sesudah roda. Kemudi sendiri juga paling sedikit 44 piksel, melebar ke arah geladak |
| **Tidak berubah** | Mengetuk kota dari geladak tetap tidak menurunkan, hanya menggoyang titian dan memberi tahu. Tombol kapal untuk pulang tetap |

**Dibanding Stardew:** di sana cukup berjalan ke tepi layar untuk pindah tempat, tidak ada yang perlu dibidik. Kita harus sama mudahnya dengan satu ketukan. Yang lebih dari Stardew: dari mana pun di kapal, satu ketukan pada titian membuat tokohnya berjalan sendiri sampai ke darat.

**Kasus tes, HP dan HP kecil, kapal lengkap terlihat:**

| Kode | Yang dilakukan | Yang harus terjadi |
|---|---|---|
| T1 | Ketuk tengah titian, ujungnya, dan 10 piksel di bawahnya | Turun ke darat |
| T2 | Ketuk tengah roda kemudi, lalu tepi kanannya | Memegang kemudi, tidak pernah turun |
| T3 | Titian keluar dari ujung rakit | Sama seperti T1 |
| T4 | Semua pelabuhan, juga dermaga pendek | Titian mendarat di atas dermaga, tokoh berdiri di darat |
| T5 | Berjalan dengan tombol sampai ujung titian | Turun, seperti sekarang |
| T6 | Simpanan lama dibuka saat kapal merapat | Tidak ada yang bergeser atau tersangkut |

**Dibangun 25 Desember 2026:** `tests/gangplank.test.js` (T1 sampai T3 dan T6) dan `tests/ashore.test.js` (T4, T5). Jarak kapal boleh merapat sengaja tidak diubah, supaya kapal di simpanan lama tidak bergeser; hanya titiannya yang menjulur lebih jauh ke dermaga. Gambarnya dari pemeriksa (`gangplank.webp`), bukan cat ulang pembangun.

**Gambar titiannya sudah jadi dan dipakai apa adanya**, tidak dilukis ulang; yang dibangun hanya ketukannya. Bahan contohnya ada di patch yang sama dengan A4. Di contoh, titian baru sudah dicoba dengan satu ketukan dan bekerja; pembagian dengan kemudi **belum** dibuat.

### A6. Upgrade tanpa menunggu hari ✅ live (lolos periksa 25 Desember 2026)

*(Ardy, 25 Desember 2026, menyetujui: hari hanya mengundang, tidak pernah mengunci upgrade. Rilis kecil, menyusul tahap A. **Seluruhnya logika dan tes, dibuat Sonnet.** Tidak ada gambar atau tombol baru.)*

**Mulai dari Stardew:** kandang di Robin dan alat di Clint terbuka sejak awal, cukup uang dan bahan. Kita harus setara. Yang bisa melebihi: tiap baris yang belum bisa dibeli menyebut persis apa yang kurang. Yang bisa di bawah: dua tawaran baru di Tobi pada pagi yang sama terasa ramai.

| Bagian | Sekarang | Menjadi |
|---|---|---|
| **Kandang Puffhen** (`js/hen.js`, `FROM`) | Rakit utuh dan hari 8 | Rakit utuh. `FROM` dihapus |
| **Penyiram lebar** (`js/raft.js`, `jobs`) | Rakit utuh dan hari 6 | Rakit utuh |
| **Kartu jalan** (`js/beacon.js`, `PATH_FROM`) | Halaman pertama dan hari 14 | Halaman pertama, **dan salah satu:** tiga tempat terisi di Garden, Sea, dan Harbor bersama-sama; atau hari 14 |

**Yang dilihat pemain:** pagi sesudah Tobi menyelesaikan rakit, di bengkelnya sudah ada kandang dan penyiram. Urutannya: penyiram, kandang, oven, seperti sekarang. Yang belum mampu dibeli tetap terlihat, tombolnya pucat, dan yang kurang ditulis di sana. Halaman Tobi sudah begitu (`js/day.js`), jadi tidak perlu diubah.

**Kalimat baru, hanya satu.** Selama halaman pertama sudah penuh tetapi kartunya belum terbuka, halaman Guild menulis: `Three places filled, and the Guild writes you a card.` dengan hitungan `1/3`. Bukan pesan melayang, dan bukan di ★.

**Yang tidak boleh berubah:**
1. Kartu yang sudah dipilih, dan kapan ia boleh diganti (tiap musim).
2. Semua harga dan bahan. Oven, yang memang tidak dikunci hari.
3. Pasar tiap tujuh hari, lomba, kunjungan Ondo, joran di hari 2, dan surat serta cerita hari 2 sampai 4.
4. ★ tetap satu ajakan pada satu waktu: kandang baru diajak kalau uang dan kayunya sudah cukup, seperti sekarang.
5. **Mainan di `lab/`.** Tidak disentuh.

**Kasus tes, dibuat gagal dulu:**

| Kode | Keadaan | Yang harus terjadi | Di mana |
|---|---|---|---|
| H1 | Rakit utuh, hari 4 | Tobi menawarkan kandang dan penyiram | `tests/hen.test.js`, `tests/raft.test.js` |
| H2 | Rakit belum utuh, hari 20 | Tidak menawarkan keduanya | sama |
| H3 | Uang 100, kayu 0, hari 4 | Kandang terlihat, tidak bisa ditekan, dan menyebut yang kurang | `tests/hen.test.js` |
| H4 | Beli kandang di hari 4, tidur | Kandang berdiri paginya, Mira menjual Puffhen, telur pertama seperti biasa | sama |
| H5 | Halaman pertama penuh, dua tempat terisi, hari 7 | Kartu belum terbuka, halaman menulis 2/3 | `tests/beacon.test.js` |
| H6 | Tempat ketiga diisi di hari 7 | Kartu terbuka saat itu juga | sama |
| H7 | Halaman pertama penuh, tidak ada tempat terisi, hari 14 | Kartu terbuka | sama |
| H8 | Simpanan lama: kartu sudah dipilih; dan hari 15 belum memilih | Kartunya tetap; yang belum tetap boleh memilih | sama |
| H9 | Hari 20, halaman pertama belum penuh | Kartu belum terbuka | sama |

Tes lama "from day 8 Tobi offers a coop", "and not before", dan "no path before the fourteenth day" diganti oleh kasus di atas, bukan dilonggarkan. Ketiganya memang memeriksa aturan yang sekarang dihapus.

**Sebelum naik:** `node tests/run.js changed`, lalu seluruh tes dan `node tests/play.js 28`, sebab ini mengubah jalannya minggu pertama. **Yang diharapkan** ([ECONOMY.md](ECONOMY.md) 7): Puffhen di hari 6 sampai 10, kartu jalan di hari 7 sampai 14, koin sehari paling banyak sekitar 15% di atas sekarang untuk gaya mana pun. Kalau lebih, kirim angkanya ke pemeriksa, jangan ubah harga.

**Dokumen di commit yang sama:** `CHANGELOG.md`, [CODE.md](CODE.md) kalau ia menyebut hari-hari itu, [HANDOFF.md](../HANDOFF.md), adegan sandbox "A house for a Puffhen" kalau kalimatnya menyebut hari, dan tanda di [ROADMAP.md](ROADMAP.md) 4.

**Untuk pemeriksa:** cabang dan commit, hasil tes apa adanya, tabel `node tests/play.js 28` sebelum dan sesudah, dan dua gambar di HP dan HP kecil: halaman Tobi di pagi pertama rakit utuh dengan uang kurang, dan halaman Guild dengan 1/3.

### A7. Kotak surat yang berguna ✅ live (lolos periksa 25 Desember 2026)

*(Ardy, 25 Desember 2026: "mailboxnya harusnya kalau diklik isonya bisa baca filter dan menu lebih useful termasuk yang udah ada dan mungkin to do list". Rilis kecil sendiri sesudah tahap A, diperiksa sendiri. Bentuknya, dua tab dengan jurnal yang tetap, dipilih oleh kita, bukan jawaban Ardy; mudah diubah.)*

**Yang salah sekarang:** kotak surat hanya berguna saat ada surat. Surat yang sudah ditutup tidak bisa dibaca lagi. Diketuk saat kosong, jawabannya hanya satu kalimat. Pesanan dari papan hanya terbaca kalau berdiri di depan papannya.

**Cermin Stardew** ([wiki, Letters](https://stardewvalleywiki.com/Letters)): surat datang pagi hari ke kotak surat. Sejak versi 1.4 surat lama bisa dibaca lagi, tetapi di tab Collections di menu, bukan di kotak suratnya. Tugas ada di jurnal yang terpisah.

| Kaca | Di Stardew | Di sini | Nilai (baru di atas kertas) |
|---|---|---|---|
| Mudah dipahami | Kotak surat berarti surat baru | Sama: surat baru tetap terbuka lebih dulu, tanpa tab | Setara, belum terbukti |
| Enak dipakai | Surat lama: buka menu, cari tab, cari suratnya | Ketuk kotaknya, ketuk "Letters", ketuk surat; disaring per pengirim dengan satu ketukan | Melebihi |
| Dalam | Jurnal memuat tugas dan sisa harinya | Tiap pesanan juga memuat sudah punya berapa dan **orangnya sedang di mana**; yang barangnya sudah lengkap naik ke atas dan hijau | Melebihi |
| Indah | Tiap surat selembar kertas | Tiap pengirim punya prangko, cap hari, dan kertasnya sendiri; orang kota memakai wajahnya | Melebihi |
| Bisa jatuh di bawah | Jurnalnya bisa dibuka di mana saja | "To do" hanya di kapal. Diterima: ★ dan jurnal tetap bisa dibuka di mana saja | |

**Satu kalimat untuk pemain:** di Stardew kotak surat kosong tidak berguna; di sini ia menunjukkan apa yang bisa diantar hari ini, kepada siapa, dan di mana orangnya.

**Yang dilihat dan disentuh, berurutan:**
1. **Ada surat:** seperti sekarang. Ia berjalan ke kotak, pintu kecilnya jatuh, dan **surat itu saja** yang terbuka (`POST.read`), judul "A letter from Penny", papan "I will have a look". Bendera turun. Tidak ada tab.
2. **Tidak ada surat:** halaman "Mailbox" terbuka di tab **To do**. Kalimat "Nothing today. Penny waves from the quay." diganti halaman ini.
3. **To do:** "Now" (kalimat ★), "Aboard today" (siram, panen, tanam, terpal), "From the board" (pesanan yang sudah ia baca di papan), "Still wondering" (pertanyaan cerita yang belum terjawab). Ini daftar untuk dibaca, tidak ada yang perlu dicentang.
4. **Letters:** pengirim di atas (All, Grandpa, Penny, Bottles, lalu orang kota), amplop di kiri, suratnya di kanan. Terbaru di atas dan langsung terbuka. Tegak di HP: suratnya di bawah daftar.
5. Ketuk pengirim: hanya suratnya. Ketuk amplop: suratnya terbuka. X: kembali ke kapal. Tiap kunjungan mulai lagi dari To do dan All.

**Kalimat di layar:** Mailbox · To do · Letters · Now · Aboard today · From the board · Still wondering · For Marisol · Ready · New notes, "On the board, on the square" · "Nobody asks for anything today." · All, Grandpa, Penny, Bottles, "From the sea" · "Day 2" · "No letters yet. When the yellow flag is up, one is waiting."

**Yang disimpan sebagai surat:** surat Kakek di kemudi, catatannya di laci (`js/decor.js`) dan di peti berlumut (`js/raft.js`), surat Penny, dan surat botol. Halaman buku jurnal tetap di jurnal. Surat lain nanti, misalnya resep dari teman ([PEOPLE.md](PEOPLE.md)), cukup satu baris; prangkonya wajah pengirimnya.

**Siapa mengerjakan apa:** tampilannya sudah jadi (Opus): `js/post.js`, gayanya di `style.css`, dan contoh isinya di `tests/ui.js` (`node tests/ui.js flat small tall pc mail`). Tidak digambar ulang. **Yang tinggal dipasang pembangun:**
- `letters()` dan `todo()` dengan isi yang sebenarnya; bentuk datanya di awal `js/post.js`. Teks tiap surat ditulis **sekali**, dipakai saat dibuka pertama kali dan di sini.
- `STORY.post`: ada surat, `POST.read`; tidak ada, `POST.show`. Surat botol, laci, dan peti juga memakai `POST.read` dengan papan yang sama seperti sekarang; kalimat di luar tanda kutip (kancing, lilin, benih) tetap tampil di atas suratnya, tetapi tidak ikut disimpan.
- Harinya dicatat di `DAY.state.post = { nama surat: hari }`. **Simpanan lama:** isinya diturunkan dari yang sudah ada (`seen.letter`, `story.did.penny`, `seen.drawer`, `raft.off`, dan `sur.read`: surat botol terakhir bernomor `read % 4`, paling banyak empat). Yang harinya tidak diketahui tampil tanpa hari, di bawah yang berhari; surat di kemudi selalu hari 1.
- Pesanan papan: hanya yang sudah terbaca, `board.read >= to - 2`. Yang belum terbaca tidak dibocorkan; `BOARD.fresh()` menjadi baris "New notes". Papan belum dibuka: `notes: null`.
- "Aboard today" memakai `DAY.today()` tanpa baris papan, kios Salma, dan barang hanyut.
- Adegan sandbox "A full mailbox", `CHANGELOG.md`, dan tes di bawah.

**Tidak boleh berubah:** jurnal, layar utama (tidak ada tanda baru), surat pertama Kakek di kemudi, hadiah koin (membaca ulang tidak memberi koin lagi), bendera dan panahnya, dan simpanan lama.

| | Kasus tes | Hasilnya |
|---|---|---|
| M1 | Ada surat, ketuk kotak | Hanya surat itu terbuka; sesudah ditutup bendera turun dan babnya tercatat |
| M2 | Ketuk lagi | "Mailbox", tab To do; di Letters surat tadi paling atas dengan harinya |
| M3 | Saring "Grandpa" | Hanya surat Kakek; jumlah di tombol sama dengan jumlah amplop |
| M4 | Baca ulang surat botol | Koin tidak bertambah |
| M5 | Pesanan 2 kerang, punya 1, lalu 2 | "1/2", lalu "Ready" dan di urutan pertama; sesudah diantar hilang |
| M6 | Catatan baru yang belum dibaca di papan | Hanya baris "New notes"; isinya muncul sesudah papan dibaca |
| M7 | Pertanyaan cerita terjawab | Hilang dari "Still wondering", tetap di jurnal |
| M8 | Simpanan lama, hari 9, sudah membaca 2 botol | Surat Kakek, Penny, dan dua botol ada; tidak ada galat |
| M9 | Hari pertama, belum ada papan | "Now" dan surat Kakek; tidak ada judul yang kosong |
| M10 | 12 surat, HP 640 x 300 dan tegak 360 x 670: ketuk yang terakhir | Suratnya terlihat tanpa menggulung halaman, daftar tetap di tempatnya, dan semuanya bisa dibaca sampai tanda tangan |

**Lulus kalau:** M1 sampai M10 lolos; gambarnya di HP, HP kecil, tegak, dan PC sama dengan `tests/ui.js`; dan pemain menemukan surat lama Kakek dalam tiga ketukan. **Belum terbukti sampai orang mencobanya:** apakah pemain Stardew menduga ada daftar tugas di dalam kotak surat.

### A8. Memancing tanpa menunggu bayangan ✅ lulus pemeriksaan, live

*(Ardy, 25 Desember 2026: "Kayaknya kalau mancing gausah nunggu ada bayangan ikan. Cukup berdiri dekat air aja nanti ada opsi mancing aja bro". Rilis kecil sesudah A6. Logika, kalimat, dan tes oleh Sonnet; tandanya memakai gambar yang sudah ada. Diperiksa sebelum `main`.)*

**Yang salah sekarang:** di layar sentuh tidak pernah ada pilihan memancing. Tandanya sengaja disembunyikan di HP, dan ketukan di air hanya bekerja kalau kebetulan sudah ada bayangan. Kalau belum ada, jawabannya "Nothing moves down there yet". Ardy sendiri menyimpulkan bahwa dari kapal tidak bisa memancing.

**Cermin Stardew:** pilih joran, tekan ke air, tunggu beberapa detik. Tidak pernah harus menunggu ikan sebelum melempar.

| Kaca | Di sini sesudah A8 | Nilai (baru di atas kertas) |
|---|---|---|
| Mudah dipahami | Berhenti di dekat air, tandanya muncul di atas kepala: **Cast a line** | Melebihi: tidak perlu memilih joran dulu |
| Enak dipakai | Satu ketukan, di tanda atau langsung di air | Melebihi |
| Dalam | Bayangan tetap ada: yang melempar ke arahnya memilih ikannya dan menunggu lebih sebentar | Melebihi: di sana ikannya baru diketahui sesudah ditarik |
| Bisa jatuh di bawah | Tanda yang selalu melayang membuat layar ramai | Tandanya memudar sendiri |

**Satu kalimat untuk pemain:** berdiri di dekat air, ketuk, dan kailmu sudah di dalam.

**1. Dekat air itu di mana.** Tidak ada tempat khusus. Semua tempat yang sekarang sudah boleh (`can()` di `js/fish.js`): geladak bawah, rakit, dan tepi dermaga, saat kapal hampir diam. Dari lantai atas dan di dalam rumah tidak bisa.

**2. Tandanya.**
- Muncul di atas kepala sesudah ia berdiri diam **setengah detik**, di HP maupun PC, ada bayangan atau tidak. Tulisannya `Cast a line`.
- Sesudah **empat detik** ia memudar, supaya kapal tidak selalu berlabel. Muncul lagi saat ia berjalan lalu berhenti. Selama belum pernah menangkap ikan, ia tidak memudar.
- **Selalu mengalah.** Pintu, kotak, orang, hewan, kemudi, dan barang yang terlihat tandanya tetap menang. Yang bertanda `quiet` di layar sentuh tidak terlihat, jadi ia tidak boleh lagi menutupi tanda memancing (di rakit, dan saat ada barang hanyut). Ketukan di barangnya sendiri tetap bekerja seperti sekarang.
- Tidak muncul saat kapal berlayar, sedang ada halaman atau obrolan, menata, atau tokoh sedang bekerja.

**3. Melempar.**
- **Ketuk tanda:** ke bayangan terdekat dalam 200. Kalau tidak ada, 110 di depan tempat ia menghadap; kalau di sana daratan, ke sisi yang ada airnya.
- **Ketuk air:** pelampung jatuh **di tempat yang diketuk**, paling jauh sejauh lemparan sekarang. Kalau ada bayangan di dekat ketukan (jarak seperti sekarang), ikan itulah yang datang.
- **Tanpa bayangan:** satu ikan dipilih dengan peluang yang sama (`pick()`), muncul samar 90 sampai 130 dari pelampung, lalu berenang mendekat. Jadi pemain melihatnya datang. Sesudah itu semuanya persis seperti sekarang: mencicip, tenggelam, tarik.
- Dari lemparan sampai pelampung tenggelam **paling lama tujuh detik**. Melempar ke bayangan tetap lebih cepat; itu hadiahnya bagi yang memperhatikan.
- Lemparan yang dibatalkan meninggalkan ikannya sebagai bayangan. Jadi membatalkan berulang tidak bisa dipakai untuk mencari ikan langka, sebab ikan yang sama yang datang lagi.

**4. Belum bisa, dan sebabnya** (paling sering sekali dalam 12 detik, seperti sekarang):

| Keadaan, saat air diketuk | Kalimat |
|---|---|
| Hari 1, belum ada joran | `Something moves down there. A rod would be nice.` |
| Hari 2 dan seterusnya, joran belum diambil | Seperti sekarang: `Grandpa’s old rod leans beside the crate, at the stern. Take it, and fish from here.` |
| Kapal berlayar | `Too fast for a line. Stop the boat first.` |
| Dari lantai atas | Seperti sekarang |
| Tenaga habis | Seperti sekarang |

`Nothing moves down there yet. Wait a moment.` dihapus.

**5. Kalimat yang ikut berubah.** Pelajaran pertama: `Touch the water` (dulu "Touch a shadow in the water"). Buku ikan, "How to fish", langkah 1: `Stand on deck or at the edge of a quay, and touch the water. Touch a shadow, and that one comes.` Kalimat kosongnya: `Nothing yet. Stand by the water and cast.` Adegan sandbox "A day of fishing" ikut disesuaikan.

**Yang tidak boleh berubah:** jenis ikan, peluang, jam, harga, lima tenaga per ikan, cara menarik, lomba Pell, malam dengan lampu, dan percobaan air terlihat di sandbox. Mengetuk hewan laut, lumba-lumba, atau barang hanyut tetap menang atas melempar. Berjalan dengan mengetuk geladak tidak boleh berubah menjadi melempar.

**Kasus tes, dibuat gagal dulu** (`tests/fish.test.js`, di HP dan PC):

| Kode | Keadaan | Yang harus terjadi |
|---|---|---|
| K1 | Joran ada, tidak ada bayangan, diam di geladak | Tanda `Cast a line` terlihat di layar sentuh, dan ketukan padanya melempar |
| K2 | Sama, air diketuk | Pelampung jatuh di tempat itu, ikan datang, tergigit dalam tujuh detik, bisa ditangkap |
| K3 | Ada bayangan di dekat ketukan | Ikan itu yang datang, tidak ada ikan baru |
| K4 | Diam lima detik, sudah pernah menangkap ikan | Tandanya hilang; berjalan lalu berhenti, muncul lagi |
| K5 | Di depan pintu, kotak surat, peti, orang, dan kemudi | Tanda mereka yang terlihat |
| K6 | Di rakit, dan saat barang hanyut lewat | Tanda memancing terlihat; ketukan di barang hanyut tetap mengaitnya |
| K7 | Hari 1; hari 2 tanpa joran; berlayar; lantai atas | Kalimat dari tabel di atas, dan tidak melempar |
| K8 | Melempar tanpa bayangan lalu batal, sepuluh kali | Tidak lebih dari satu ikan baru |
| K9 | Di dermaga, tepi pulau | Sama dengan K1 dan K2, dan tidak pernah melempar ke darat |

**Sebelum naik:** `node tests/run.js changed`, lalu seluruh tes, dan `node tests/play.js 28 angler cook --runs 4` sebelum dan sesudah. Koin di hari 28 tidak boleh berubah lebih dari sekitar 10%. Kalau lebih, kirim angkanya, jangan ubah harga.

**Untuk pemeriksa:** gambar di HP kecil dan HP: tanda di geladak, di rakit, dan di dermaga, siang dan malam; pelampung tanpa bayangan; dan satu gambar sesudah tandanya memudar. **Lulus kalau** orang yang baru membuka adegan sandbox-nya menangkap ikan tanpa membaca apa pun.

**Yang berbeda dari lembar ini, disetujui pemeriksa (25 Desember 2026):** di darat air menjawab ketukan sejak garis pantai; di layar sempit kalimat pelajaran berada di kaki layar; di hari 1 dan saat berlayar kalimatnya muncul tetapi ketukannya diteruskan; adegan sandbox mulai di geladak.

### Mainan rakit, tiga rilis kecil: M1 satu panci, M2 simpan susunan, M3 rekor tarikan 🔨 siap dibangun

*(Ardy, 25 Desember 2026: "setuju dengan simpan susunan dan rekor tarikan saja", satu panci disetujui di pesan sebelumnya, lalu "Itu tolong dibangun dan nanti segera ditest". Hanya `lab/`, tidak menyentuh game. Dimulai dari 01a9c17, yang sudah lulus.)*

**Tiga rilis, tiga pemeriksaan, urutannya tetap.** Tiap rilis dikirim ke pemeriksa sebelum yang berikutnya dimulai. M1 dulu, sebab ia mengubah isi simpanan, dan susunan yang disimpan di M2 harus memakai bentuk yang baru.

**Siapa membuat apa:** gambar, gerakan, dan tampilan halaman oleh Opus. Logika di `lab/flow.js` dan tes boleh Sonnet.

**Tidak termasuk:** mesin khas dan rupa kapal tiap cara hidup (N1 sampai N6, di bawah), permintaan warga, bunyi seperti musik, sayur raksasa, mesin yang digabung, bintang, dan peringkat.

#### Cermin Stardew

| Rilis | Di Stardew | Di sini | Yang harus melebihi | Yang bisa jatuh di bawah |
|---|---|---|---|---|
| **M1** | Resep dibeli atau diberi dulu, lalu dipilih dari daftar. Tong dan stoples menerima apa saja, dan isinya menentukan hasilnya | Isi panci menentukan masakannya | Resep **ditemukan dengan mencoba**, dan panci menunjukkan apa yang masih kurang | Pilihan masakannya jauh lebih sedikit |
| **M2** | Menata ulang ladang berarti mencabut dan menaruh satu per satu | Satu ketukan, semua benda pindah | Berani mencoba, karena susunan lama selalu bisa kembali | Tiga gambar kecil harus terbedakan di HP |
| **M3** | Layar akhir hari menjumlahkan jualan | Satu baris sesudah tuas | Langsung terasa hasil **susunannya**, bukan hanya hasil harinya | Bisa menjadi pesan yang mengganggu |

#### M1. Satu panci

**Yang dilihat pemain:** di baris Build hanya ada satu panci, *Cooking pot*. Panci sup dan panci chowder hilang dari baris. Apa pun yang bisa dimasak dan jatuh ke dalamnya masuk. Begitu ada dua yang cocok, masakannya jadi dan melompat ke tempat yang sama seperti sekarang.

**Empat masakan.** Dua yang lama tetap, dua yang baru menghubungkan mesin yang sudah ada:

| Masakan | Isinya | Nilai isinya | Laku | Tambahannya |
|---|---|---|---|---|
| Radish soup | radish + kelp | 35 | 90 | 55 |
| Clam chowder | potato + clam | 90 | 150 | 60 |
| Golden potatoes | potato + oil | 130 | 185 | 55 |
| Egg pancakes | flour + egg | 68 | 125 | 57 |

Memasak selalu menambah sekitar 55 sampai 60 koin, jadi tidak ada satu masakan yang selalu terbaik. Yang membedakan adalah apa yang tumbuh di rakitmu. Dua masakan baru dan angkanya hanya untuk mainan. *Golden potatoes* dan *Egg pancakes* bisa dimakan: 40 dan 36 energi. Keduanya terhitung dapur (*kitchen*) di peti pos.

**Aturan panci:**
1. Panci menerima semua bahan di tabel, **paling banyak tiga dari tiap jenis**. Yang keempat berjalan terus ke tempat berikutnya, seperti sekarang.
2. Masakan jadi saat pasangannya datang. Kalau dua masakan bisa jadi sekaligus, yang lebih mahal dulu.
3. Karena batas itu per jenis, **bahan yang tidak punya pasangan tidak pernah menyumbat panci.** Ini yang paling mudah salah: panci yang "memilih" satu masakan dan menolak yang lain akan macet di *The long river*.
4. Mengetuk panci membuka kartunya. Isinya bisa diambil kembali ke tas dengan satu tombol, `Take it out`, tanpa kehilangan apa pun. Tombolnya hanya ada kalau ada isinya.

**Yang masih kurang, tanpa membaca:** di atas panci yang menunggu muncul satu gelembung: gambar bahan yang ada, tanda tambah, lalu gambar bahan yang kurang dengan garis putus-putus. Potato punya dua pasangan: tunjukkan clam dan oil dengan garis miring di antaranya. Kalau beberapa bahan menunggu, hanya yang datang terakhir yang ditampilkan. Panci kosong tidak punya gelembung. Gelembungnya tidak bisa disentuh dan tidak menutupi tanda tambah hijau.

**Resep yang ditemukan:** saat sebuah masakan jadi untuk pertama kali di rakit sendiri, satu catatan muncul, `New dish: Egg pancakes`, dengan bunyi `goal` yang pelan. Kartu panci berisi empat baris resep. Yang sudah ditemukan: gambar, nama, dan isinya. Yang belum: tanda tanya, dengan **satu** bahan yang terlihat. Teka-teki dan rakit jadi tidak menambah buku resep, seperti hal lain di sana.

**Kalimat:**

| Di mana | Kalimat |
|---|---|
| Nama | `Cooking pot` |
| Saat memegangnya | `Set it where a gutter ends. What falls in decides the dish.` |
| Kartu, kosong | `Two things that go together become a dish.` |
| Kartu, menunggu | `It has a radish. Now it waits for kelp.` |
| Resep yang belum | `Something with flour` |

**Harga:** 200 koin. Tetap datang sekitar hari 20 sebagai ajakan, tidak mengunci. Bekerja di rakit dan di lambung.

**Simpanan lama dan rakit jadi, jangan sampai salah:**
- `soup` dan `chowder` sekarang nama **benda** sekaligus nama **masakan**. Yang diganti hanya benda: di `things`, `gift`, daftar rakit jadi, `give` di teka-teki, dan daftar yang menyebut keduanya di `lab/flow.js` dan `lab/flow-page.js`. Masakan di tas, peti, rak, kedai, dan hitungan statistik tetap bernama `soup` dan `chowder`.
- Pengubahan terjadi di `load` **sebelum** baris yang membuang jenis tak dikenal. Kalau sesudahnya, semua panci lama lenyap diam-diam.
- Isi panci, letak, dan uang yang dibayar (`paid`) ikut. Panci chowder yang dulu dibeli 300 tetap menyimpan 300, jadi tetap kembali penuh kalau dicabut.
- Resep yang pernah dimasak (dilihat dari hitungan statistik) langsung tercatat di buku.
- Kalimat di rakit jadi dan teka-teki yang menyebut "a soup pot" atau "chowder pot" dibaca ulang.

**Gambar (Opus):** satu panci baru yang tidak condong ke salah satu masakan, uap berwarna menurut masakan yang baru jadi, dan ikon dua masakan baru. Dibandingkan bersebelahan dengan dua panci lama: kurang indah berarti belum lulus.

**Kasus tes, dibuat gagal dulu:**

| Kode | Keadaan | Yang harus terjadi |
|---|---|---|
| P1 | Tiap pasangan, dalam dua urutan | Masakan yang benar, satu buah, kedua bahan habis |
| P2 | Radish, potato, flour jatuh ke satu panci | Tidak ada yang jadi, ketiganya menunggu |
| P3 | Sesudah P2, kelp datang | Soup jadi; potato dan flour tetap ada |
| P4 | Radish keempat | Lewat, mendarat di tempat berikutnya |
| P5 | Potato menunggu, lalu clam dan oil dari tas sekaligus | Yang jadi Golden potatoes; clam menunggu |
| P6 | Simpanan lama dengan panci soup di dek dan chowder di lambung, masing-masing berisi satu bahan | Dua Cooking pot di tempat yang sama, isinya utuh, `paid` tetap |
| P7 | Simpanan lama dengan `gift` panci, dan soup di tas, rak, serta kedai | Hadiahnya menjadi panci; masakannya tidak berubah |
| P8 | `Take it out` | Semua isi masuk tas; jumlah barang di seluruh rakit sama |
| P9 | Semua rakit jadi, satu tarikan, sebelum dan sesudah | Soup dan chowder yang jadi paling sedikit sebanyak dulu; tidak ada yang jatuh ke dek yang dulu tidak jatuh |
| P10 | Ketujuh teka-teki | Tetap bisa diselesaikan |

**Lulus kalau** semua kasus di atas lulus, dan dari gambar saja di 640x320 terlihat apa yang ditunggu panci.

#### M2. Simpan susunan

**Yang dilihat pemain:** di Menu ada tombol `My layouts`. Halamannya berisi tiga kartu. Kartu kosong: `Keep the raft as it stands now`. Kartu terisi: gambar kecil rakitnya, namanya, tombol `Use this`, dan tombol kecil `Save over it`. Nama awalnya `Layout 1`, `Layout 2`, `Layout 3`, dan bisa diganti dengan cara yang sama seperti nama gubuk, paling panjang 18 huruf.

**Urutan ketukan:** Menu, `My layouts`, `Use this`. Tiga ketukan, lalu halamannya tertutup dan benda-bendanya meluncur ke tempat barunya selama sekitar satu detik. Dengan gerak dikurangi: langsung berpindah.

**Yang disimpan hanya letak:** jenis, kolom, dan lantai tiap benda. Bukan isi, umur tanaman, uang, hewan, atau tingkat. Yang berpindah adalah **benda yang memang dimiliki pemain sekarang**.

**Aturan berpindah:**
1. Tiap benda di rencana diisi oleh benda sejenis yang dimiliki, yang terdekat dulu. **Benda itu pindah utuh:** umur tanaman, basah atau kering, isi peti, panci, dan stoples ikut bersamanya.
2. **Yang berlebih masuk gudang, juga utuh.** Gudang adalah daftar benda di simpanan (`shed`), bukan hitungan seperti `gift`, sebab hitungan akan menghapus umur dan isinya. Di baris Build, benda di gudang tampil dengan `2 in the shed` dan ditaruh tanpa bayar. Tanaman di gudang berhenti tumbuh, tidak layu. Mesin yang bekerja semalam di gudang juga berhenti.
3. **Yang kurang dibiarkan kosong**, dengan garis putus-putus samar di tempatnya, sampai pemain menaruh sesuatu atau menutup Build. Satu catatan: `Everything is in place, but 2 pieces are missing: gutter, crate.` Tidak ada yang dibeli sendiri.
4. Bangunan dari Tobi (kandang, kedai, gubuk) boleh pindah tetapi tidak pernah masuk gudang. Kalau rencananya dibuat sebelum bangunan itu ada: tetap di tempatnya, atau di tempat kosong terdekat, dan benda-benda rencana yang bertabrakan dengannya yang masuk gudang.
5. Barang yang tergeletak di dek tetap di kolomnya. Kalau sesuatu sekarang berdiri di sana, barangnya masuk tas. Telur yang disembunyikan dan yang ditinggalkan hewan tetap bisa diambil.
6. **Satu Undo mengembalikan semuanya,** termasuk isi gudang. `Save over it` juga bisa di-Undo, dan catatannya mengatakannya: `Saved over “Summer”.`
7. Tidak bisa selama Tobi membangun, selama barang masih menggelinding, atau di atas puing. Tombolnya pucat dengan sebabnya: `Tobi is at work. Tomorrow.`, `First let everything land.`
8. Hanya untuk rakit sendiri. Di teka-teki dan rakit jadi, `My layouts` tidak ada.

**Yang tidak boleh terjadi:** satu ketukan mengubah susunan tanpa sengaja. Menggeser daftar kartu tidak menekan apa pun, dengan aturan sentuh yang sama seperti rakitnya (P5 dan P6 di tahap B).

**Kasus tes, dibuat gagal dulu:**

| Kode | Keadaan | Yang harus terjadi |
|---|---|---|
| S1 | Simpan A, geser lima benda, simpan B, pakai A, pakai B | Letaknya persis A, lalu persis B |
| S2 | Seperti S1, dengan tanaman berumur beda, panci dan stoples berisi | **Jumlah tiap barang, jumlah umur tanaman, dan koin sama** sebelum dan sesudah |
| S3 | A punya tiga bak lebih sedikit dari sekarang | Tiga bak di gudang dengan umurnya; ditaruh lagi, umurnya tetap, tanpa bayar |
| S4 | Sesudah menyimpan A, dua talang dijual, lalu pakai A | Dua tempat kosong, catatan menyebut talang, koin tidak berubah |
| S5 | A disimpan sebelum ada kandang | Kandang tetap ada, hewannya tetap, tidak ada dua benda di satu tempat |
| S6 | Pakai A, lalu Undo | Simpanan sama persis dengan sebelum pakai |
| S7 | Papan lantai atas berbeda di A dan B | Tidak ada benda di lantai atas tanpa papan |
| S8 | Tutup halaman, buka lagi | Tiga susunan, namanya, dan gudang tetap |
| S9 | Simpanan tanpa susunan | Terbuka biasa, tiga kartu kosong |
| S10 | Dua ratus kali berganti acak antara tiga susunan | Tidak ada barang bertambah atau hilang, tidak ada benda bertumpuk |

**Lulus kalau** S2 dan S10 bersih, dan ketiga gambar kecil bisa dibedakan di 640x320.

#### M3. Rekor tarikan

**Yang dilihat pemain:** sesudah tuas ditarik dan **barang terakhir mendarat**, satu baris kecil muncul di tempat catatan biasa, empat detik, tanpa tombol dan tanpa menutupi rakit:

| Keadaan | Kalimat |
|---|---|
| Tarikan pertama | `First pull: 9 things, worth 310 coins.` |
| Biasa | `12 things, worth 420 coins.` |
| Melewati yang terbaik | `Your best pull yet: 14 things, worth 530 coins.`, dengan satu bunyi `goal` pelan |

Kalau tidak melewati, **tidak ditulis berapa kurangnya.** Rekornya sendiri hanya ada di kartu tong, di samping tuas: `Best pull: 530 coins, on day 34.`

**Yang dihitung:** nilai tiap barang di tempat ia berakhir. Radish yang menjadi soup dihitung sebagai soup, gandum yang lewat gilingan sebagai flour. Yang masuk stoples atau mesin semalam dihitung sebagai bahannya. **Yang jatuh ke dek ikut dihitung**, sebab tidak hilang. Bahan yang sudah menunggu di panci sebelum tarikan ini tidak ditambahkan sendiri; kalau ia menjadi masakan karena tarikan ini, masakannya dihitung penuh. Jumlah barang adalah banyaknya benda di akhir, jadi radish dan kelp yang menjadi soup terhitung satu.

**Kapan tidak muncul:** `Try it`, teka-teki, tarikan yang tidak menjatuhkan apa pun, dan rakit dengan Great Wheel yang pengaitnya menyala, karena di sana tidak ada satu tarikan. Di rakit jadi dan di koin tanpa batas barisnya muncul, tetapi tidak mencatat rekor.

**Bukan ukuran bagus atau jelek.** Tidak ada bintang, peringkat, target, atau hadiah. Rakit kecil yang tenang tidak pernah diberi tahu bahwa ia kurang.

**Kasus tes, dibuat gagal dulu:**

| Kode | Keadaan | Yang harus terjadi |
|---|---|---|
| R1 | Empat radish dan dua kelp ke panci dan peti | Jumlah dan nilai sama dengan yang benar-benar mendarat |
| R2 | Tarikan kedua lebih kecil | Rekor tetap, kalimat biasa |
| R3 | Tarikan yang lebih besar | Rekor dan harinya berganti, satu kali |
| R4 | Nilai yang sama persis | Bukan rekor baru |
| R5 | `Try it` dan teka-teki | Rekor tidak berubah, tidak ada baris |
| R6 | Tutup di tengah tarikan, buka lagi | Barang dan rekornya benar, tidak dihitung dua kali |
| R7 | Berganti susunan sesudah M2 | Rekornya tetap milik rakit itu, bukan milik susunan |
| R8 | Tarik dua kali cepat | Satu baris per tarikan yang menjatuhkan sesuatu, tidak bertumpuk |

**Lulus kalau** barisnya tidak menutupi apa pun yang bisa disentuh di 640x320, dan muncul paling lambat setengah detik sesudah barang terakhir mendarat.

#### Yang tidak boleh berubah di ketiganya

1. Satu aturan: yang dilepas akan turun.
2. Geseran, cubitan, tahan, `Undo`, dan `Try it` seperti di 01a9c17.
3. Harga lain, pertumbuhan, hewan, air, dan jumlah tenaga kincir.
4. Rakit sendiri yang disimpan sebelum rilis ini terbuka utuh.
5. Tidak ada tombol di bawah 44 piksel. Tidak ada tanda baru yang menetap di layar.
6. Kecepatan: tidak lebih lambat dari 01a9c17 di ukuran yang sama.

#### Yang diserahkan ke pemeriksa di tiap rilis

Cabang dan commit, hasil `node lab/flow.test.js` apa adanya, gambar di 860x360, 640x320, dan PC (siang dan malam, sebelum dan sesudah), apa yang berbeda dari lembar ini, dan apa yang belum diperiksa. Kecil dan menyusul di rilis mana pun: di HP, tombol tuas menutupi sebagian lambung sebelum ditarik; geser kalau mudah.

### Empat mesin khas dan campurannya, di mainan: N1 sampai N6 🔨 sesudah M3

*(Ardy, 25 Desember 2026: "setiap profesi punya susunan khas dan kapal yang agak berbeda, namun juga bisa digabung hybrid", lalu "Itu tolong dibangun dan nanti segera ditest", dan "Iya digabung aja bro" untuk empat cara hidup. Hanya `lab/`. Memakai gudang dari M2, jadi tidak bisa dimulai sebelum M2 lulus.)*

**Gagasannya dalam satu kalimat:** tiap cara hidup punya satu mesin yang membuat hal baru di rakit, dan rakit hanya kuat menahan dua, jadi pasangan yang kamu pilih adalah ciri rumahmu.

**Kenapa paling banyak dua.** Dihitung di `docs/calc/signature.js`: tanpa batas, memasang keempatnya memberi hampir dua kali lipat dibanding dua mesin sejenis. Semua rakit akhirnya akan sama. Dengan dua, ada empat rakit murni (dua mesin sejenis) dan enam campuran. Selisih yang murni 7 sampai 10%, campuran terbaik paling banyak 6% di atasnya, dan balik modal 6 sampai 11 hari untuk semuanya, dihitung dari saat keduanya tersambung penuh.

**Bukan kotak tempat.** Mesinnya boleh berdiri di mana saja. Yang dibatasi hanya jumlahnya, dan alasannya terlihat: mesin ini berat, dan dengan dua, garis air di pelampung naik sedikit. Yang ketiga menunggu di gudang, gratis ditukar kapan saja.

#### Cermin Stardew

| | Di Stardew | Di sini | Yang harus melebihi | Yang bisa jatuh di bawah |
|---|---|---|---|---|
| Profesi | Pilihan di tingkat 5 dan 10, isinya persen. Mengubahnya 10.000 koin di patung | Sebuah mesin yang bergerak, ditukar gratis | Orang lain bisa **menebak cara hidupmu dari gambar rakitmu** | Stardew punya jauh lebih banyak profesi |
| Ladang yang jadi | Banyak pemain berakhir dengan susunan yang sama: gudang penuh tong | Dua mesin dari empat, tumbuh dari kerja tangan, dan empat-empatnya sepadan | Sepuluh rakit yang berbeda rupa dan hasilnya hampir sama | Terasa dibatasi, kalau alasannya tidak terlihat |

#### Empat mesin

| | **Net** (Angler) | **Trough** (Grower) | **Long table** (Cook) | **Cargo boom** (Trader) |
|---|---|---|---|---|
| Berdiri di | Bawah rakit, tiga kolom | Lantai bawah, dua kolom | Lantai mana pun, tiga kolom | Lantai bawah, dua kolom |
| Yang masuk | Yang berenang lewat | Hasil kebun, tiga | Masakan, tiga | Yang diminta pesanan, enam |
| Yang keluar | Ikan, terangkat oleh tuas | Karung kompos, pagi berikutnya | Koin, dan warga di mejamu | Koin dan satu bahan bangunan |
| Yang baru di rakit | **Waktu:** kapan tuas ditarik mengubah hasilnya | **Lingkaran:** kebun memberi makan hewan, hewan menyuburkan kebun | **Keragaman:** masakan yang berbeda dibayar lebih | **Penyaring dan pelayaran:** hanya mengambil yang dipesan, dan harus diantar |
| Kerja tangannya | Menunggu saat yang tepat | Mengelus hewan | Mengganti masakan | Memilih pesanan dan berlayar |

**Tangan dulu, mesin kemudian** *(Ardy, 25 Desember 2026: "Jangan langsung dari awal terbuka otomatisasinya")*. Tiap mesin mengerjakan sesuatu yang sudah pernah dilakukan pemain dengan tangannya. **Yang membukanya adalah melakukannya di tiga hari yang berbeda**, bukan nomor hari. Sebelum itu baris Build tidak menampilkannya; sesudah itu Tobi menawarkannya dengan satu kalimat, dan pemain tetap harus membelinya.

| | Dengan tangan, sejak awal | Terbuka sesudah | Yang diambil alih mesin |
|---|---|---|---|
| **Trough** | Pegang satu hasil kebun, ketuk hewan yang sudah dielus. Ia makan dari tanganmu, dan paginya ada satu karung kompos. Bawa karungnya ke satu bak. Satu kali sehari tiap hewan | Memberi makan di tiga hari | Memberi makan dan membagi kompos ke bak bawah. **Mengelus tetap dengan tangan** |
| **Net** | Ketuk bayangan ikan di tepi rakit: serok kecil mengambil satu ikan. Paling banyak dua sehari | Menyerok di tiga hari | Menunggu dan mengumpulkan. Memilih jamnya tetap pemain |
| **Long table** | Sore hari seorang warga mampir. Beri satu masakan dari tas, dan ia membayar setengah lagi | Menjamu di tiga sore | Mengantar masakan, dan ada tiga kursi. Memilih menunya tetap pemain |
| **Cargo boom** | Seorang warga meminta dua barang. Bawa sendiri dari tas, lalu berlayar mengantarnya | Tiga pesanan kecil diantar | Mengumpulkan dan mengangkat, enam sekaligus. Berlayar tetap pemain |

1. **Cara tangan tidak pernah hilang.** Sesudah mesinnya berdiri, hewan tetap boleh diberi makan dari tangan; jatah dua kali makan tiap hewan dihitung bersama.
2. **Tidak ada hukuman.** Hewan yang tidak diberi makan tetap sehat, tetap memberi hadiahnya kalau dielus, dan tidak sedih. Pakan hanya menambah.
3. **Tidak ada halaman baru untuk belajar.** Gelembung kecil di atas hewan yang sudah dielus menunjukkan gambar radish, sampai pemain pernah memberi makan sekali.
4. Rakit jadi dan mode tanpa batas menampilkan semua mesin. Yang sudah terbuka tersimpan; mesin yang sudah terbuka tidak pernah tertutup lagi.
5. Kalimat Tobi: `You feed them by hand every day. I could build you a trough.`, `You keep reaching over the rail. A net would do it.`, `People keep coming to eat. They could use a table.`, `Two in a bag, four trips. I could build you a boom.`

**Mesinnya sendiri juga tumbuh, dan otomatisnya datang terakhir** *(Ardy, 25 Desember 2026: "Dibuat progresnya tetap seru dan ga instan semuanya langsung terlalu mudah")*. Tiga tingkat, dan tiap tingkat menghapus satu kerepotan yang baru saja dirasakan:

| | Tingkat 1: kecil, diisi tangan | Tingkat 2: penuh, masih diisi tangan | Tingkat 3: tersambung |
|---|---|---|---|
| **Trough** | Muat satu | Muat tiga | Menerima dari talang, dan karungnya menggelinding sendiri |
| **Net** | Muat satu ikan, diangkat dengan mengetuk | Muat tiga, dan bayangannya terlihat jenisnya | Terangkat oleh tuas, ikannya jatuh ke talang |
| **Long table** | Satu kursi, masakan dari tas | Tiga kursi, dan masakan berbeda dibayar lebih | Menerima dari talang dan dari panci di sampingnya |
| **Cargo boom** | Muat dua, dari tas | Muat enam, pesanannya lebih besar | Mengambil sendiri dari aliran, hanya yang dipesan |
| **Harga** | 300 koin, 4 driftwood | 500 koin, 1 good log | 700 koin, 1 good log, 1 copper |
| **Terbuka sesudah** | Tiga hari dengan tangan | Dipakai di tiga hari | Dipakai di tiga hari, dan Kincir 2 |

Jadi satu mesin paling cepat tersambung penuh sekitar hari kesepuluh sejak pertama kali dicoba, dan sepanjang jalan itu pemain sudah memakainya. **Penjelasan tiap mesin di bawah adalah keadaannya di tingkat 3.** Tobi menawarkan paling banyak satu mesin baru pada satu waktu, dan tetap mengerjakan satu pekerjaan semalam. Tiap tingkat terlihat dari jauh.

**Mesin kedua dari jenis yang sama** boleh dibeli sejak tingkat 2, 900 koin, dan tingkatnya selalu sama dengan yang pertama. Di baris Build keempatnya satu kelompok, `Ways to live`, yang baru muncul saat mesin pertama terbuka.

**Aturan yang berlaku untuk semua:**
1. Menaruh yang ketiga bukan galat. Kalimatnya: `The raft carries two of these. Which one rests in the shed?` dengan dua gambar untuk diketuk, dan `Neither`.
2. Yang masuk gudang membawa isinya, seperti di M2.
3. Tidak ada bonus karena bersebelahan. Barang harus benar-benar sampai: lewat talang, dari panci di sampingnya, atau dari tas.
4. Satu gelembung kecil menunjukkan apa yang ditunggu, seperti panci di M1.

**N1. Net.** Ditaruh di bawah rakit; tali kelp dan jaring tidak boleh di kolom yang sama. Tiap seperempat hari satu ikan masuk, paling banyak tiga. **Ikannya menurut saat ia masuk:** *bream* (40) saat terang, *eel* (60) sesudah gelap, *ribbon* (55) selama kapal berlayar. Bayangannya terlihat di dalam jaring, jadi pemain tahu isinya sebelum menarik. Tuas mengangkat jaring bersama rantai; ikannya jatuh ke talang di atasnya dan menggelinding seperti barang lain. Tanpa talang di atasnya, ikannya diambil dengan mengetuk jaring. Sekali tarik sehari mendapat tiga; dua kali mendapat empat. Ikan yang kepenuhan lewat begitu saja, tidak ada yang mati atau busuk. **Masakan kelima di panci:** *Fish stew*, potato dan ikan apa pun, laku 170. Kartu: `Something swims in every few hours. What it is depends on the hour.`

**N2. Trough.** Ditaruh di ujung talang, seperti peti. Hasil kebun apa pun masuk, paling banyak tiga: radish, potato, wheat, sunflower, fig. Malamnya hewan yang **dielus hari itu** berjalan ke sana dan makan, paling banyak dua tiap hewan. Paginya tiap yang dimakan menjadi satu karung kompos di samping palung. **Karung itu ikut aturan yang sama:** kalau di sisi lain palung ada talang yang berair, ia menggelinding dan jatuh ke bak lantai bawah pertama yang belum dipupuk; kalau tidak, ia menunggu dan bisa dibawa tangan ke bak mana pun, juga di atas. Bak yang dipupuk tanahnya lebih gelap dengan jerami emas, dan panen berikutnya **dua**. Satu bak satu karung. Tanpa hewan, palungnya diam dan gelembungnya menunjukkan gambar Puffhen. Hadiah hewan yang biasa tidak berkurang. Karung bisa dijual 20. Kartu: `What rolls in feeds the animals you petted. In the morning they leave compost: one more harvest.`

**N3. Long table.** Muat tiga masakan: dari talang, dari panci di sampingnya, atau dari tas. Yang diterima hanya masakan: semua isi buku resep dan custard. Menjelang malam, sesudah lampu menyala, satu warga datang untuk tiap masakan, duduk, makan, dan membayar. **Masakan yang belum ada di meja sore itu dibayar setengah lagi; yang sama dibayar sepersepuluh lagi.** Dengan dua meja, sore itu dihitung bersama. Yang tidak habis tetap di sana sampai besok. Kalau tiga yang duduk makan tiga masakan berbeda, mereka tinggal sebentar dan lampion meja menyala lebih hangat; tidak ada hadiah tersembunyi. Warganya memakai yang sudah ada di mainan (`lab/flow_folk.js`); tidak ada tokoh atau kalimat baru. Hanya teh, sari buah, dan air di mejanya. Kartu: `Every dish seats one guest. A dish nobody else is having pays half as much again.`

**N4. Cargo boom.** Tiang derek dengan jaring muatan. Kartunya menawarkan tiga pesanan; pemain memilih satu, dan gambarnya berkibar di bendera kecil di tiang. Tiap pesanan: enam barang dari satu atau dua jenis, tempatnya, dan bayarannya, **tiga perlima di atas harga biasa** ditambah satu bahan bangunan (kaca, tembaga, atau batu). Paling sedikit dua dari tiga pesanan bisa dibuat rakit ini sekarang; yang ketiga boleh menggoda. Derek hanya mengambil yang dipesan; yang lain berjalan terus. **Jadi ia bisa berdiri di tengah aliran sebagai penyaring.** Kalau penuh, muncul `Sail it to Fernwick`. Kapal berlayar seperempat hari (kincir lebih cepat, seperti `Under way` sekarang), lalu bayarannya datang dan tiga pesanan baru muncul. Pesanan tidak punya batas waktu, dan boleh diganti gratis; isinya kembali ke tas. Dengan dua derek, satu pelayaran mengantar keduanya. Kartu: `Pick an order. The boom takes only what they asked for, and you sail it over.`

#### Rupa kapal

**Tiga tempat di kapal berubah mengikuti dua mesin yang berdiri:** panji di tiang, tenda di atas pintu buritan, dan satu benda di atap. Mesin yang lebih kiri memberi tenda, yang lebih kanan memberi benda di atap, dan panjinya memakai warna keduanya. Dua mesin sejenis: ketiganya dari satu cara hidup. Tanpa mesin khas: kapal seperti sekarang.

| | Panji | Tenda di atas pintu | Di atap |
|---|---|---|---|
| **Angler** | Biru laut | Jaring biru dengan pelampung kaca | Rak dayung dan pelampung |
| **Grower** | Hijau daun | Anyaman jerami | Penunjuk angin berbentuk Puffhen |
| **Cook** | Merah bata | Kotak-kotak merah dan putih | Cerobong tembaga yang berasap |
| **Trader** | Kuning rempah | Garis-garis kain layar | Lampu derek dan peti yang diikat |

**Batas dari catatan Ardy:** kapal yang sudah ramai tidak boleh bertambah ramai. Benda di atap **menggantikan** sesuatu di tempat itu, tidak ditumpuk; tidak ada bunga baru; kotak surat, kotak jual, dan pintu tetap terbaca.

#### Urutannya: enam rilis kecil

| Rilis | Isinya | Lulus kalau |
|---|---|---|
| **N1** | Serok tangan, lalu Net, tiga ikan, Fish stew, dan batas dua. Rakit jadi: *Angler* | Pemain menarik tuas dua kali sehari tanpa disuruh, sebab bayangan di jaring |
| **N2** | Rupa kapal **untuk Angler saja**, sebagai satu contoh. Ardy melihat gambarnya dulu | Dari jauh terbaca "nelayan", dan tidak lebih ramai dari sebelumnya |
| **N3** | Memberi makan dari tangan dan kompos, lalu Trough. Rakit jadi: *Grower*, *Grower and Angler* | Lingkarannya terlihat dalam satu malam, tanpa membaca |
| **N4** | Menjamu satu tamu, lalu Long table. Rakit jadi: *Cook*, *Cook and Angler*, *Cook and Grower* | Pemain mengganti tanaman supaya masakannya berbeda |
| **N5** | Pesanan kecil dari tas, lalu Cargo boom. Rakit jadi: *Trader*, dan tiga campurannya | Pemain memilih pesanan menurut rakitnya, atau mengubah rakitnya demi pesanan |
| **N6** | Rupa kapal untuk tiga lainnya dan semua campuran | Sepuluh gambar kecil, dan orang bisa mencocokkan delapan dengan namanya |

Tiap rilis diperiksa sebelum yang berikutnya. N3 boleh dimulai sambil menunggu Ardy melihat N2.

**Di Menu:** halaman `Ready-made rafts` mendapat kelompok baru di atas, `Ways to live`: empat murni dan enam campuran, tumbuh seiring rilisnya. Tiap kartu: gambar kecil, nama, satu baris. Contoh: `Grower and Cook. The garden feeds the animals and the table.` Sebanyak-banyaknya sepuluh, dan yang belum dibangun tidak ditampilkan.

**Siapa membuat apa:** semua gambar, gerakan, dan halaman oleh Opus. Aliran barang, pesanan, hitungan, dan tes boleh Sonnet. Gerakan hewan makan dan warga duduk: Opus.

#### Yang tidak boleh berubah

1. Yang dilepas akan turun. Tidak ada mesin yang melempar barang ke atas atau ke samping, selain rantai dan jaring yang diangkat tuas.
2. Rakit tanpa mesin khas tetap lengkap dan tetap menghasilkan sama seperti sekarang.
3. Tidak ada cara hidup yang mengunci yang lain, dan tidak ada halaman untuk memilih profesi di mainan. Cara hidupmu adalah apa yang berdiri di rakitmu.
4. Harga jual yang sudah ada, termasuk kedai dan peti pos.

#### Kasus tes, dibuat gagal dulu

| Kode | Keadaan | Yang harus terjadi |
|---|---|---|
| N1a | Satu hari penuh, tuas ditarik sekali sesudah gelap | Tiga ikan: dua bream, satu eel; yang keempat tidak dihitung |
| N1b | Ditarik siang dan malam | Empat ikan, jenisnya menurut saat masuknya |
| N1c | Berlayar sepanjang hari | Ribbon |
| N1d | Jaring tanpa talang di atasnya | Ikan tetap di jaring, bisa diketuk; tidak hilang |
| N1e | Mesin khas ketiga | Pertanyaan muncul; `Neither` tidak mengubah apa pun, koin tetap |
| N3a | Tiga gandum di palung, dua hewan dielus | Tiga karung paginya |
| N3b | Sama, satu hewan dielus | Dua karung, satu gandum tersisa |
| N3c | Karung dengan talang berair di sampingnya, dua bak kosong pupuk | Dua bak pertama dipupuk, karung ketiga ke tempat akhirnya |
| N3d | Panen dari bak berpupuk, dengan tangan dan dengan tuas | Dua buah, pupuknya habis |
| N3e | Rakit baru, belum pernah memberi makan | Trough tidak ada di baris; hari ke-100 pun tidak |
| N3f | Memberi makan dari tangan di tiga hari berbeda, lalu tutup dan buka lagi (tiga kali di satu hari: belum terbuka) | Trough terbuka dan tetap terbuka; koin belum berkurang |
| N3g | Hewan diberi makan sekali dari tangan, lalu ada tiga gandum di palung | Ia hanya makan satu lagi malam itu |
| N3h | Tidak pernah diberi makan, dielus tiap hari | Hadiahnya sama seperti sekarang |
| Nd | Tingkat 1 dan 2 di ujung talang | Barang lewat; tidak ada yang masuk sendiri. Dari tas: masuk |
| Ne | Naik ke tingkat 2 dan 3 dengan isi di dalamnya | Isinya tetap; ada dua mesin sejenis: keduanya naik |
| Nf | Tingkat 1 baru dipakai dua hari | Tingkat 2 terlihat dengan `Use it on 1 more day`, tidak bisa dibeli |
| Nc | N3e dan N3f untuk Net, Long table, dan Cargo boom | Sama |
| N4a | Tiga masakan berbeda | Tiga tamu, masing-masing 1,5 kali |
| N4b | Tiga yang sama | 1,5 sekali, 1,1 dua kali |
| N4c | Radish mentah menggelinding ke meja | Lewat, tidak diterima |
| N5a | Pesanan potato, yang datang radish dan potato | Hanya potato yang diambil; radish berjalan terus |
| N5b | Ganti pesanan dengan isi empat | Empat barang di tas, tidak ada yang hilang |
| N5c | Dua derek penuh, satu pelayaran | Keduanya dibayar, sekali |
| N5d | Tutup halaman di tengah pelayaran | Dibayar tepat sekali sesudah dibuka |
| Na | Sepuluh rakit jadi, delapan hari dengan cara `income` | Selisih yang murni paling banyak 20%, campuran terbaik paling banyak 10% di atas yang murni terbaik |
| Nb | Berganti susunan (M2) dengan semua mesin berisi | Tidak ada yang hilang atau bertambah |

**Na adalah yang paling penting.** `docs/calc/signature.js` baru perkiraan di atas kertas. Kalau rakit sungguhannya berbeda, pembuatnya mengirim angkanya ke pemeriksa, dan pemeriksa yang mengubah harga.

**Tidak termasuk:** rak asap, kapal lain, warga dengan nama dan pesanan pribadi, meja bengkel (kegiatan untuk semua orang, dan menunggu barang rusak ada), tingkat keempat dan seterusnya, dan apa pun di game sungguhan. **Ke game baru dibicarakan sesudah Ardy mencoba mainannya.**

## Turun ke darat: layar sendiri

**Permintaan Ardy, 22 Desember 2026:** turun ke kota atau pulau lewat langkah keluar kapal yang terpisah, supaya tempatnya memenuhi layar. Usulan awalnya di bawah ini. Yang berlaku adalah lembar 1b di atas.

**Kenapa perlu.** Kapal menutupi bagian tengah kota, separuh layar HP berisi air, dan karakter yang berdiri di dermaga di belakang kapal terlihat seperti berada di dalam kapal.

| Hal | Usulan |
|---|---|
| Turun | Saat merapat ada papan titian. Ketuk papan itu, tulisannya **Go ashore**. Mengetuk kota dari geladak tidak lagi membuatnya berjalan ke sana |
| Di darat | Kapal tidak digambar. Kota lebih besar, air tinggal satu garis di bawah. Layar tetap tenang |
| Kembali | Papan titian yang sama, dan tombol kapal di bawah tas yang hanya ada di darat |
| Perpindahan | Kamera mendekat sambil layar meredup sebentar, kurang dari satu detik |
| Berlaku untuk | Semua kota dan pulau |
| Yang hilang | Mengait barang hanyut dari dermaga. Itu jadi kegiatan kapal |
| Yang harus dibuat | Bagian tengah Lantern Harbor sekarang hanya semak, karena selalu tertutup kapal. Di situ tempat papan permintaan, rumah Mira, atau alun-alun |

**Kenapa di awal 1b, sebelum kapak dan hutan:** semua isi kota dan pulau berikutnya berdiri di atas ini. Kalau dibuat belakangan, semuanya harus ditata ulang.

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
| **Pernak-pernik** | Bingkai dan isinya, tali dan gantungannya | Foto, peta, kartu pos, untaian bendera, bunga kering, jam | 🔨 Sebagian di game, sisanya babak 3 |
| **Kain** | Motif yang sama dengan dinding, lipatan | Karpet, tirai, selimut, taplak | Karpet ✅ · motif bersama dinding 🔨 babak 3 |
| **Sayur kebun** | Empat tahap tumbuh dari satu baris | Semua tanaman tiap musim | ✅ Game |
| **Pohon** | Batang bercabang, tajuk, retak, tunggul | Hutan Gullrest | 🔨 Rilis 1b |
| **Bangunan dan dermaga** | Dinding, atap, jendela, papan nama | Rumah dan warung di tiap pelabuhan | 🔨 Babak 3 |
| **Baju** | Potongan, bahan, motif, depan dan belakang | Topi, kemeja, celana, sepatu, jas hujan | 🔨 Babak 3 |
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

**Keadaan sekarang, jujur:** ruangan dan kapal sudah penuh di sistem ini. Karakter, kota, dan pulau **belum**: ketiganya masih potongan dari gambar asli. Warna polos baju sudah bisa diganti (`ART.look`).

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
| 2. Satu setelan kedua untuk karakter utama | Babak 3 | Semua gerakan jalan tanpa kode gerak baru |
| 3. Satu orang baru dari satu baris, Tobi | Rilis 1c, dimajukan dari 2b | Di bawah satu jam, dan lolos pemeriksa |
| 4. Satu bangunan baru dari satu baris, warung Shell Islet | Rilis 1c | Bersebelahan dengan Marisol's tanpa terlihat beda gaya |
| 5. Ruangan kapal dari luar dilukis ulang dengan kit | ✅ Rilis 1a3 | Dinding dan atap bisa dicat, dan Ardy menganggapnya setara yang sekarang |
| 6. Baju untuk pemain: didapat, dijahit, dicat | Babak 3 | Punya lemari, dan ingin mengisi satu setelan lagi |

**Berhenti dan tinjau** kalau langkah 1 atau 2 terlihat lebih jelek daripada gambar aslinya. Gambar asli tetap dipakai sampai penggantinya setara.

**Supaya sistemnya terus membaik,** tiap rilis: satu hal yang dibuat dua kali dijadikan bagian bersama, satu kesalahan yang ditemukan mata dijadikan pemeriksaan otomatis kalau bisa, dan waktu bungkus dicatat di sini.

### Audit sistem aset dan gerak, 22 Desember 2026

**Pertanyaan Ardy:** sebaik apa sistemnya untuk membuat dan mengubah aset ke depan? Harus sangat bagus, konsisten, murah, cepat, tahan rusak, dan makin ditambah makin baik.

**Yang diperiksa:** semua lukisan dibuat ulang dari nol di folder kosong. 198 lukisan lolos pemeriksa, selesai dalam 30 detik, dan semua gambarnya **sama persis** dengan yang ada di game. Jadi tidak ada gambar kit yang bergantung pada keberuntungan atau berkas yang bisa hilang.

| Bagian | Nilai | Sebabnya |
|---|---|---|
| Perabot, barang, tanaman, ruangan | 9 | Satu baris angka, bahan bisa ditukar, dibuat ulang persis sama |
| Kapal dari luar | 8 | Bagian-bagian yang disusun. Belum menjadi satu baris per bangunan |
| Gerak karakter utama | 8 | Satu kerangka, jalan sampai memanjat, dan 20 gerakan tangan. Gerakan baru cukup satu entri |
| Kota, pulau, pohon | 3 | Potongan gambar asli. Tidak bisa diubah, dan sambungannya terlihat |
| Orang baru | 3 | Kerangkanya siap, tapi **belum pernah dipakai orang kedua**. Badan dan bajunya masih menyatu dengan karakter utama |
| Gerak hewan | 4 | Pip dan camar masing-masing punya kode gerak sendiri. Hewan ketiga berarti mulai dari awal lagi |
| Penjaga mutu | 6 | Cahaya, garis, warna, dan tepi diperiksa. Daun mengambang, sambungan, dan perubahan yang tidak disengaja masih ditemukan dengan mata |

Nilai 1 sampai 10 adalah penilaian yang mengerjakan, bukan ukuran.

**Empat perbaikan, menempel pada rilis yang memang membutuhkannya.** Tidak ada proyek sistem yang berdiri sendiri, karena template yang dibuat sebelum ada pemakainya biasanya salah bentuk.

| Perbaikan | Kapan | Isinya | Terbukti kalau |
|---|---|---|---|
| **1. Penjaga dan katalog** ✅ | Awal 1b1 | Membandingkan semua lukisan sebelum dan sesudah, lalu memperlihatkan hanya yang berubah. Satu halaman berisi semua bagian, bahan, dan keluarga yang sudah ada, dibuat sendiri dari kode. Pemeriksa baru: bagian yang mengambang | Mengubah satu bahan memperlihatkan tepat benda yang ikut berubah |
| **2. Bangunan dan pohon** ✅ kota pertama | 1b1 dan 1b2 | Satu bangunan = satu baris, dari bagian kapal di `house.py`. Satu pohon = satu baris, dengan tahap tumbuh, retak, dan tunggul | Bangunan kelima Lantern Harbor dibuat hanya dengan baris baru |
| **3. Orang** ✅ menunggu penilaian | 1b1, dimajukan dari 2b lalu 1c | `hero.js` dipisah: gerak di satu tempat, badan dan baju di tempat lain. Tobi jadi orang pertama dari satu baris | Tobi memakai semua gerakan tanpa kode gerak baru, dan Ardy menilai setara karakter utama |
| **4. Gerak bersama** | Kapak di 1b2, hewan di 2c | Ayunan kapak dibuat sebagai pola, supaya cangkul, sabit, dan palu tinggal angka. Satu kerangka unggas dan satu kerangka kaki empat | Cangkul tidak butuh gerakan baru. Kucing dan kambing memakai kerangka yang sama |

**Hasil perbaikan 1, 22 Desember 2026:** warna tembaga diganti sementara, dan penjaga menyebut tepat 18 lukisan yang memakai tembaga, 180 lainnya sama. Selembar daun yang sengaja ditaruh di udara langsung ketahuan. Dua belas bagian kapal (atap miring, jendela atap, pagar, tong, peti, dan lainnya) pindah ke rak bersama tanpa mengubah satu titik pun. Katalognya di `/lab/kit.html`.

**Hasil perbaikan 3, 22 Desember 2026:** delapan warga, delapan baris, satu gambar 88 KB. Tidak ada kode gerak baru selain anggukan, dan karakter utama tidak berubah satu titik pun (165 gambar dibandingkan). Baju baru yang dibuat untuk satu orang bisa dipakai semua orang.

**Template tidak boleh membuat semuanya seragam** (permintaan Ardy). Template hanya tata bahasanya, tiap tempat punya logatnya:

1. **Tiap kota satu baris gaya:** bahan dinding, bentuk atap, bentuk jendela dan pintu, warna, hiasan, tanaman, dan **satu ciri khas yang tidak ada di kota lain**. Baru sesudah itu bangunannya.
2. **Tiap bangunan berbeda di banyak sumbu:** siluet, jumlah dan tinggi lantai, atap, serambi, menara, tangga luar, warna, tanaman, dan barang di depannya yang bercerita siapa yang tinggal di sana.
3. **Bangunan penting punya satu bagian yang dilukis khusus,** tidak dipinjam dari rak mana pun.
4. **Diperiksa otomatis:** dua bangunan yang terlalu banyak persamaannya ditolak.
5. **Kota dinilai utuh, bukan per bangunan:** garis atapnya di langit, celah tempat laut atau bukit terlihat, ruang kosong, dan pusatnya.

**Supaya makin ditambah makin baik,** empat aturan:

1. Kesalahan yang ditemukan mata menjadi pemeriksaan otomatis, kalau bisa diukur. Sesudah itu tidak bisa terulang di aset mana pun.
2. Bagian baru masuk rak bersama dan muncul di katalog, supaya aset berikutnya meminjam, bukan membuat lagi.
3. Tiap keluarga harus punya **dua pemakai yang berbeda** sebelum disebut selesai.
4. Aset baru dicatat waktunya. Kalau anggota kelima sebuah keluarga tidak lebih cepat dari yang kedua, bentuk keluarganya salah dan diperbaiki.

**Risiko terbesar waktu itu: orang.** 27 tokoh bergantung pada langkah 3, dan itu belum terbukti sama sekali. *(Sejak itu dibangun, lihat hasil perbaikan 3.)* Karena itu dimajukan. Kalau hasilnya kalah dari gambar asli, orang tetap dibuat dari potret satu per satu, dan jumlah tokohnya yang ditinjau.

**Status:** disetujui Ardy 22 Desember 2026, bersama lembar 1b.

### Sistem aset sebagai alat tersendiri

**Pertanyaan Ardy, 22 Desember 2026:** bisakah ini jadi alat terpisah, untuk karakter dan dunia motion design, atau untuk game lain?

**Bisa, tapi jangan sekarang.** Yang sudah bisa dipindah: kuas, bahan, pemeriksa, penjaga, katalog, bagian rumah dan tanaman, kerangka dan lemari baju. Yang masih menghalangi:

| Penghalang | Akibatnya |
|---|---|
| Badan warga dipotong dari gambar acuan Ardy | Haknya harus jelas, atau badan dasarnya dilukis ulang dari kit, sebelum dipakai di luar game ini |
| Hanya satu gaya lukis | Gaya kedua belum pernah dicoba. Angka gayanya sudah terkumpul di `style.py`, tapi belum tentu cukup |
| Hanya satu bentuk badan, berkaki dua | Hewan dan badan dewasa yang realistis belum ada |
| Dijalankan lewat kode | Orang lain butuh layar untuk memilih, bukan baris angka |
| Belum ada keluaran video atau gambar bergerak | Untuk motion design itu yang utama |

**Jalannya:** teruskan dulu di game ini. Tiap rilis menambah pemakai yang berbeda, dan itu yang membuatnya matang. Setelah babak 2 ada dua kota, 12 orang, dan hewan. Kalau waktu itu orang ketiga belas dan rumah kesepuluh memang tinggal baris baru, kitnya layak dipisah ke repo sendiri. **Uji kecil yang murah sebelum itu:** satu adegan 10 detik dari bagian yang sudah ada, disimpan sebagai video.

### Biaya yang terukur

Diukur di komputer kerja, 22 Desember 2026: **seluruh 115 lukisan 15 detik**, satu ruangan kosong sekitar 2 detik dan 50 KB, satu tanaman seperempat detik dan 22 KB. Varian baru hanya satu baris. Yang tetap memakan waktu adalah melukis **bentuk pertama** tiap keluarga dan memeriksanya dengan mata.

### Supaya tetap ringan di HP

- **Wallpaper disimpan sebagai potongan motif kecil yang diulang,** bukan satu gambar penuh. Kalau penuh, 40 wallpaper memakan sekitar 2 MB. Seluruh `img/` sekarang 3 MB.
- **Satu gambar untuk semua warna.** ✅ Terbukti di kit dan di browser, belum di HP. Berkasnya 4–5 kali gambar biasa, jadi hanya dipakai untuk benda yang memang bisa dicat.
- **Ukuran berkas tidak boleh membatasi kualitas** (Ardy, 23 Desember 2026). Angka 7 MB di `tests/structure.test.js` hanya pengingat: kalau gambar yang bagus melewatinya, naikkan angkanya, jangan kecilkan gambarnya. Unduhan dipercepat dengan cara lain, mulai dari gambar yang dimuat sesuai tempat (2a+).
- **Naiknya bertahap** (Ardy): paling banyak 1 MB tiap rilis, hanya kalau rilis itu membutuhkannya, dan alasannya ditulis di lembarnya. Sebelum menaikkan, pastikan gambarnya sudah efisien: dari kit, dipakai bersama, tidak ada yang tersimpan dua kali, dan yang lama sudah dihapus.
- Yang tetap dijaga adalah **ringannya game saat dimainkan**: waktu menggambar dan memori gambar yang terbuka sekaligus (sekarang sekitar 132 MB). Tempat yang jauh tidak perlu ikut terbuka.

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
| Menebang, menyangkul, yang terasa memuaskan | Rasa kena, lalu kapak dan cangkul | 1a, 1b |
| Tas, barang, dan alat belum seseru Stardew | Tas, sabuk, enam alat | 1b |
| Bereksperimen dengan barang | Coba apa saja | 1c, babak 3 |
| Fungsi tiap bangunan kurang dalam | Koleksi di perpustakaan, gudang yang tersambung ke dapur dan bengkel | Babak 3 |
| Menaruh barang di luar ruangan | Geladak ✅, dermaga dan pulau | Babak 3 |
| Tempat kurang bervariasi | Satu tempat hidup demi satu, masing-masing dengan kegiatan sendiri | 1b dan seterusnya |
| Mengecat, melukis, dan mengubah barang serta bentuk kapal | [CUSTOMIZE.md](CUSTOMIZE.md) | Babak 3 |
| Tujuan game membingungkan | Satu ★ ✅, lalu 20 halaman Logbook | Babak 2 dan seterusnya |

## Angka awal untuk rasa kena

Ancang-ancang 0,18 detik · jeda saat kena 0,06 detik · getar layar 2 piksel, mati kalau "kurangi gerakan" aktif · satu ayunan 0,55 detik · pohon tumbang setelah 4 ayunan · tahan jari untuk terus mengayun · tidak ada gagal.

Satu pohon: 6 energi, 5 kayu, tumbuh lagi sekitar 5 hari. Angka ini dari hitungan, belum dicoba.
