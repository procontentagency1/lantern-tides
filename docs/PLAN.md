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
| **d. Putaran 2** | Rakit kedua, kapal lebih panjang, ruangan kosong, enam cara hidup | Dua penguji membangun rakit yang berbeda |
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

### Beres-beres ✅

**Selesai 23 Desember 2026.** Tabel barang pindah ke `js/items.js`; `js/hero.js` sengaja tetap satu berkas ([DECISIONS.md](DECISIONS.md)). Tes melukis satu dari empat gambar, dan yang gagal diulang sendirian di akhir.

Setelah 2a++, sebelum 2b. Pemain hampir tidak melihat bedanya.

| Hal | Isinya |
|---|---|
| **Kode** | `js/hero.js` (3.852 baris) dan `js/day.js` (1.220) dipecah per urusan. Baris yang terlalu padat dibuka |
| **Tes** | Sekarang sekitar 23 menit, dan sebagian gagal hanya karena mesin penuh. Jadi menunggu keadaan, bukan waktu, dan lebih cepat. Tidak ada tes yang dihapus |
| **Dokumen** | Lembar rilis yang selesai dipindah ke arsip, PLAN hanya berisi yang aktif |
| **Hemat baterai** | Pilihan di Settings, misalnya 30 gambar per detik. Hanya pemain yang memilih, tidak pernah turun sendiri |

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
