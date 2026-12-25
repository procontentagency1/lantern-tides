# Jalan ke versi 1

**Rumah topik ini: urutan membangun dari game sekarang sampai versi pertama yang selesai.** Permintaan Ardy, 24 Desember 2026: *"pastikan setelah diskusi dan audit ini semua kita sudah punya plan bertahap yang lengkap dan detail untuk AI sampai game selesai versi pertama."*

Ditulis untuk AI yang membangun, dan bisa dibaca Ardy. Isi tiap sistem ada di dokumen rumahnya; di sini hanya **urutan, ukuran, dan kapan boleh lanjut**. Urutan lama di dokumen lain (bagian 9) sekarang menjadi langkah rinci di dalam tahap di bawah.

**Tahap A dimulai 25 Desember 2026.** **Tiap tahap naik ke game live, lalu berhenti sampai Ardy mencobanya dan bilang "mulai" untuk tahap berikutnya** (Ardy, 25 Desember 2026). Di dalam satu tahap semuanya dikerjakan penuh tanpa bertanya. Tahap B dibangun sekali jalan di cabang `tahap-b` dan diperiksa sebelum `main`.

## 1. Apa itu versi 1

Versi 1 selesai kalau semua ini benar, dimainkan di HP Ardy:

1. **Satu tahun penuh, 84 hari, empat musim**, dengan cuaca, air surut, dan delapan festival ([SEASONS.md](SEASONS.md)).
2. **Lima wilayah dan lima suar**, cerita anak paus sampai Moonwell, lalu permainan berlanjut tanpa batas ([REGIONS.md](REGIONS.md), [DESIGN.md](DESIGN.md) 8).
3. **Sepuluh bangunan, tingkat 1 sampai 5**, ruangan custom, Kincir dan talang ([BUILDINGS.md](BUILDINGS.md), [BUILD.md](BUILD.md)).
4. **Gua Dalam 20 lantai dan The Deep** ([CAVE.md](CAVE.md)), **titik selam dangkal dan dalam dengan Teacup** ([SEA.md](SEA.md)).
5. **27 orang** dengan watak, jadwal, dan hati; **dua belas di antaranya ditulis sampai dalam**, yang lain lebih ringan; dua calon pasangan sampai menikah ([PEOPLE.md](PEOPLE.md)).
6. **Ekonomi dua tahun** yang lolos hitungan: tangga cuan, lima proyek kota sesudah suar, enam impian rumah, uang menganggur paling lama sekitar lima hari bagi pemain biasa ([ECONOMY.md](ECONOMY.md)).
7. **Menghias**: cat, motif, lukisan, gaya kapal ([CUSTOMIZE.md](CUSTOMIZE.md)).
8. **Pemain baru paham tanpa membaca apa pun** ([CLARITY.md](CLARITY.md) 5, [RULES.md](RULES.md) C).
9. **Simpanan lama tetap terbuka**, dan game lancar di HP.

**Tidak termasuk versi 1** (bagian 8): main bersama, menjual di toko aplikasi, tahun ketiga yang dirancang penuh.

## 2. Cara kerja tiap rilis

Sama untuk semua tahap. Ini memperjelas [PLAN.md](PLAN.md), "Cara kerja".

1. **Baca dulu:** [AGENTS.md](../AGENTS.md), [RULES.md](RULES.md), [LESSONS.md](LESSONS.md) 4, dan dokumen rumah sistemnya.
2. **Tulis lembar rilis di [PLAN.md](PLAN.md)**: isi, yang tidak termasuk, kalimat game, tes, **cermin Stardew** ([LESSONS.md](LESSONS.md) 4b), dan "lulus kalau". **Ditulis model yang lebih kuat sebelum tahapnya dimulai** ([AGENTS.md](../AGENTS.md), "Who builds, who checks"). Rilis-rilisnya tidak ditanyakan satu per satu.
3. **Sandbox dulu** (`?sandbox`) untuk yang baru dan besar.
4. **Paling banyak satu hal besar baru per rilis.** Rilis kecil lebih baik daripada rilis besar.
5. **Tes:** `node tests/run.js changed`, lalu `node tests/run.js` sebelum naik. Tes baru untuk yang baru. Simpanan lama dibuka di tiap rilis.
6. **Dokumen ikut diperbarui** di rilis yang sama: rumah sistemnya, [OVERVIEW.md](OVERVIEW.md) kalau besar, dan status di bagian 4 di bawah.
7. **Tiap rilis yang lulus tes langsung naik ke `main`** (Ardy, 25 Desember 2026: "semua wajib langsung dipush ke main"). Dibangun di cabang, dites sesuai ukurannya ([AGENTS.md](../AGENTS.md), "Tests"), **diperiksa model yang lebih kuat** (tahap kecil seperti A sekali di akhir, tahap besar tiap rilis), termasuk **cermin Stardew** ([LESSONS.md](LESSONS.md) 4b), lalu dinaikkan. Pernikahan dan hal yang menyentuh agama tetap menunggu Ardy.
8. **Selesai artinya Ardy sudah memainkannya di HP** dan menjawab "lulus kalau".
9. **Harga dan keseimbangan diputuskan model yang lebih kuat, dengan hitungannya,** dicatat di [DECISIONS.md](DECISIONS.md), dan dilaporkan ke Ardy di akhir tahap. Ardy boleh mengubahnya kapan saja.
10. **Kalimat warga dan pendalaman tokoh** dipercayakan ke kita: ditulis model yang lebih kuat, diperiksa skrip, dan sepuluh contoh per orang ditunjukkan ke Ardy tanpa menunggu. Kalimat yang menyentuh agama selalu dinilai Ardy.

11. **Garis besar dulu, detail saat dikerjakan** (Ardy, 25 Desember 2026). Harga, kalimat, resep, dan isi kecil ditulis AI tepat saat tahapnya dimulai, bukan sekarang.

## 3. Titik awal: yang sudah ada di game

Game di `main` sama dengan cabang kerja untuk kodenya. Ringkasnya ada di [OVERVIEW.md](OVERVIEW.md) (tanda ✅), rinciannya di [PLAN.md](PLAN.md), "Status".

- Kapal rumah dengan enam ruangan, dapur tingkat 2, rakit pertama dan ladang, Puffhen, kucing Kakek dan Pip.
- Lantern Harbor, Gullrest, Shell Islet, Breakwater; berlayar, memancing, lomba memancing, Moon Market.
- Warga dengan jadwal dan obrolan, hati dan hadiah, adegan hati ke-2 untuk empat tokoh inti.
- Halaman suar pertama, kartu jalan, papan permintaan, halaman pembuka, sandbox.

## 4. Tahap demi tahap

Ukuran: **S** satu rilis kecil, **M** dua sampai tiga rilis, **L** empat rilis atau lebih.

### Tahap 0. Tiga percobaan kecil · dilewati

**Dilewati atas permintaan Ardy, 25 Desember 2026:** "Gausah kebun saya mau dengan segera langsung fokus eksekusi sampe game final". Pertanyaannya tetap dijawab di tahapnya sendiri: 0a di B1, 0b di D1, 0c di akhir tahap C. Tabel di bawah untuk diingat.

*(keputusan saya, atas izin Ardy, 25 Desember 2026)* **Sebelum membangun dua belas tahap, buktikan dulu tiga hal yang menopang semuanya.** Semuanya di sandbox, boleh jelek gambarnya, dan boleh dibuang.

| | Dicoba | Pertanyaannya | Kalau tidak |
|---|---|---|---|
| **0a** | **Kebun bebas dengan satu Kincir** (isi B1) | Apakah kamu merombaknya lagi tanpa disuruh? | Tahap B dirancang ulang |
| **0b** | **Satu lantai gua** dengan satu godaan (isi D1) | Apakah kamu turun lagi? | Gua dikecilkan menjadi tempat mengambil bahan saja |
| **0c** | **Tiga malam berturut-turut** dengan sesuatu yang hampir selesai: tanaman, pekerjaan Tobi, dan satu upgrade yang kurang sedikit | Di malam ketiga, apakah kamu menekan "satu hari lagi"? | Ini yang terpenting. Berhenti dan perbaiki sebelum apa pun |

Yang lulus dipakai lagi di tahapnya, jadi bukan kerja dua kali. Urutannya: 0a, 0c, 0b. Alat kerja A0 di bawah boleh dikerjakan bersamaan. **0c dicoba juga oleh satu penyuka Stardew selain Ardy.**

### Tahap A. Terlihat dan jelas · M

Semua yang sudah ada menjadi mudah dipahami, sebelum ada yang baru.

| Rilis | Isinya | Dokumen | Lulus kalau |
|---|---|---|---|
| A1 | Baris alat, kartu barang dengan "Found at", "Good for", "Show me" | [BACKBONE.md](BACKBONE.md) 12a | Penyuka Stardew yang baru membuka game ini tahu apa yang bisa dibuka kapaknya |
| A2 | Satu kalimat tugas dari tiap orang, tas pindah ke Marisol, kartu barang menyebut tempat membeli | [RULES.md](RULES.md), siapa mengurus apa | Pemain tahu ke mana membeli apa tanpa bertanya |
| A3 | Pasar kenyang terlihat untuk semua hasil kebun, seperti ikan | [ECONOMY.md](ECONOMY.md) 4 | "Apa yang paling laku hari ini?" terjawab dari label harga |
| A4 | **Kapal yang terbaca:** kotak surat dengan bendera, kotak jual yang jelas, bunga lebih sedikit, dan kota di belakang lebih pucat saat kamu di kapal. Naik terpisah, supaya A1 sampai A3 tidak menunggu | [PLAN.md](PLAN.md), "A4" | Orang baru menunjuk kotak jual dan kotak surat dalam lima detik |
| A5 | **Turun ke darat yang gampang:** titian lebih besar, dan tidak berebut tempat dengan kemudi | [PLAN.md](PLAN.md), "A5" | Sekali ketuk langsung turun, dan memegang kemudi tidak pernah membuat turun |
| A6 | **Upgrade tanpa menunggu hari:** kandang, penyiram lebar, dan kartu jalan terbuka karena yang kamu lakukan. Siap dibangun | [PLAN.md](PLAN.md), "A6" | Pemain yang uangnya cukup tidak pernah disuruh menunggu nomor hari |
| A7 | **Kotak surat yang berguna:** surat lama bisa dibaca lagi dan disaring per pengirim, dan daftar yang bisa dikerjakan hari ini. Permintaan Ardy sesudah tahap A live | [PLAN.md](PLAN.md), "A7" | Surat lama Kakek ditemukan dalam tiga ketukan |
| A8 | **Memancing tanpa menunggu bayangan:** berdiri di dekat air, dan pilihannya muncul. Permintaan Ardy, sesudah A6 | [PLAN.md](PLAN.md), "A8" | Orang baru menangkap ikan pertamanya tanpa membaca apa pun |

**Sudah diputuskan untuk A3** ([ECONOMY.md](ECONOMY.md) 3.2, 3.4, 3.6): Puffhen dan kandang 350, harga sea pea tetap dengan pasar kenyang untuk hasil kebun, Cook dan Grower digeser ke tengah. Diperiksa dengan `node tests/play.js` sebelum naik.

**A0, alat kerja, sebelum A1:** bangku animasi dengan pemeriksa badan, dan **pemain manusiawi** untuk simulasi: orang yang pernah main Stardew tetapi baru membuka game ini. Lembarnya di [PLAN.md](PLAN.md), "A0". Isinya disetujui Ardy, 24 Desember 2026; belum dibangun, dan tidak mengubah apa pun di game. Pemain manusiawi harus selesai sebelum A3, bangku animasi sebelum B.

### Tahap B. Rumah yang ditata sendiri · L

**Lembar kerjanya sudah ditulis:** [PLAN.md](PLAN.md), "Tahap B". Di sana dipecah menjadi delapan rilis kecil. Dibangun sekali jalan oleh Opus di cabang `tahap-b`, tanpa jeda sesudah B1, lalu diperiksa sebelum `main`.

| Rilis | Isinya | Dokumen | Lulus kalau |
|---|---|---|---|
| B1 | Kebun bebas, lantai atas, tombol Build, di sandbox. Mainannya sudah ada: `lab/flow.html` | [BUILDINGS.md](BUILDINGS.md) 8, langkah 1 | Ardy merombaknya lagi tanpa disuruh |
| B2 | **Kincir** 1 dan 2, tong, talang, panen jatuh ke talang. Empat tahap jatuh, mengapung, naik | [BUILD.md](BUILD.md) 3b | Satu orang lain paham tanpa dijelaskan |
| B3 | Ruangan custom di rakit, dengan lubang talang | [BUILDINGS.md](BUILDINGS.md) 2 | Ia memberinya nama |
| B2c | **Bawah rakit:** tali kelp dan tali kerang, dan rantai naik yang mengangkatnya | [BUILD.md](BUILD.md) 6d | Ia membuka bawah rakit lagi besoknya |
| B4 | Naik ke game sungguhan, simpanan lama pindah dengan aman | [BUILDINGS.md](BUILDINGS.md) 6b | Tidak ada simpanan yang rusak |

### Tahap C. Musim semi yang utuh · L

Mengikuti kalender di [BACKBONE.md](BACKBONE.md) 2, hari demi hari.

| Rilis | Isinya | Dokumen | Lulus kalau |
|---|---|---|---|
| C0 | **Bintang mutu:** perak dan emas untuk panen, ikan, bahan liar, telur, dan custard. Tas, toko, kartu barang, hadiah, dan simpanan lama ikut. **Kulkas** di dapur pertama, dan tombol **Simpan yang sejenis** | [SYSTEMS.md](SYSTEMS.md) 5b dan 7a, [ECONOMY.md](ECONOMY.md) 6 | Ia ragu: dijual, dimasak, atau disimpan? |
| C1 | **Putaran 1:** batang raksasa, bangkai perahu, tembaga, kapak tembaga (hari 12), kapal lebih panjang (hari 15). Museum pindah ke E5 | [BACKBONE.md](BACKBONE.md) 3 | Ardy kembali ke Shell Islet tanpa disuruh |
| C2 | **Hujan** (hari 9): kebun tersiram, tong penuh, ikan hujan, payung warga | [SEASONS.md](SEASONS.md) 9.1 | Ardy tetap di geladak hanya untuk mendengarnya |
| C3 | **Angin**, radio Dot, air surut dan tinggi, **hari dengan dua hal bagus** | [SEASONS.md](SEASONS.md) 3 dan 9.2 | Ia mengubah rencananya karena langit |
| C4 | Rumah hewan tingkat 1 dengan Puffhen di hari 10, **stoples pertama** dari Rosa di hari 13, **Lambung** di hari 20 | [BUILDINGS.md](BUILDINGS.md) 4–5, [SYSTEMS.md](SYSTEMS.md) 7 | Ia ragu: jual sekarang atau tunggu? |
| C5 | Flower Festival (hari 14) dan Kite Day (hari 19). Lomba mancing pindah ke hari 11; di game sekarang masih hari 12 (`js/contest.js`) | [SEASONS.md](SEASONS.md) | Ardy menunggu festivalnya |
| C6 | **Suar pertama dan anak paus** (hari 18), dengan momen kecil mingguannya. **Babak 1 cerita:** kartu dari Ibu, kursi kedua, tangki Pell, rencana pensil biru. Dipecah menjadi rilis kecil saat lembarnya ditulis | [STORY.md](STORY.md), [DESIGN.md](DESIGN.md) 8 | Ardy mencarinya lagi keesokan harinya, dan penasaran dengan Ibu |
| C6b | **Panggung dermaga**, proyek kota pertama: warga memintanya sesudah suar menyala, dibayar bahan, dan besoknya ada malam musik | [ECONOMY.md](ECONOMY.md) 5 | Ardy berkata kotanya berubah, tanpa diberi tahu |
| C6c | **Halaman kelima suar terlihat di Logbook** dan boleh diisi lebih awal. Logbook selalu menawarkan **tiga yang bisa dikejar**: rumah, suar, dan warga atau petualangan | [DESIGN.md](DESIGN.md) 8, "Logbook Wren" | Ardy menyimpan sesuatu untuk halaman yang jauh |
| C6d | **Cerita yang tidak hilang:** halaman Questions dengan tiga baris (house, sea, family), jejak basah di Hush, dan kenangan Kakek di halaman The Galley. Surat bersambung di papan, dua rangkaian | [SYSTEMS.md](SYSTEMS.md) 3, [STORY.md](STORY.md) 5b dan 5c | Sesudah dua hari tidak bermain, Ardy tahu ceritanya sampai mana dengan satu ketukan |
| C6e | **Dua kisah orang pertama:** Rusty Knows (Tobi) dan A Taste From Home (Salma), dengan benangnya ke cerita utama. Maju dari F4, disetujui Ardy 25 Desember 2026 | [SYSTEMS.md](SYSTEMS.md) 3 | Ardy bertanya sendiri siapa pemilik resep sup itu |
| C7 | **Rumah teh Rosa** bisa dimasuki, malam teh, empat bahan liar, tujuh masakan | [FOOD.md](FOOD.md) | Ia duduk lebih dari satu menit tanpa disuruh |
| C8 | **Contoh dapur, hanya di sandbox:** kelima tingkatnya dari luar, dari pudar tetapi indah sampai istimewa, dengan tiga pilihan di tiap slot. Belum masuk game biasa, supaya satu ruangan tidak pudar sendirian di antara yang lain | [CUSTOMIZE.md](CUSTOMIZE.md) 8b | Gambarnya bisa diurutkan tanpa label, dan Ardy tetap menyebut tingkat 1 indah |
| C9 | **Musik pertama:** beberapa contoh pendek dulu, Ardy yang memilih, lalu lagu untuk siang, malam, dan berlayar. Lagu Wayfin untuk cerita menyusul dari tema yang sama | [LESSONS.md](LESSONS.md) 1 | Ardy tidak mematikan suaranya |

**⚑ Titik tinjau terbesar: akhir tahap C bersama D1 dan D2,** karena gua dibuka hari 17 dan musim semi tanpanya belum utuh. Ardy dan satu pemain baru memainkan musim semi pertama, 21 hari. **Kalau belum nagih, berhenti dan perbaiki di sini.** Tahap berikutnya memakai pola yang sama, jadi kesalahannya akan terulang ([LESSONS.md](LESSONS.md), K10 dan K11).

**C0 dikerjakan paling dulu di tahap ini.** **Ditunjukkan ke Ardy sebelum E4:** contoh dapur di C8. Harga bagian yang dibeli di Tobi kita putuskan lalu laporkan.

**Dihitung lagi di tahap ini:** gaya Petani tertinggal sekitar 23% dari yang tertinggi (`node tests/play.js 28` sesudah Tahap A, 25 Desember 2026: masak 551, dagang 528, mancing 549, tani 420 koin sehari). Batas kita 20%. Diperiksa sesudah bintang mutu (C0) dan stoples pertama (C4) ada, karena keduanya menambah hasil kebun; harga baru diubah kalau masih di atas 20%.

### Tahap D. Gua Dalam · M

| Rilis | Isinya | Dokumen | Lulus kalau |
|---|---|---|---|
| D1 | Satu lantai dari percobaan 0b, dirapikan: 14 batu, satu tanda air menetes, air yang surut, satu godaan | [CAVE.md](CAVE.md) 10.1 | Ia turun lagi tanpa disuruh |
| D2 | Lima lantai: tembaga, batu, arang, tungku, lift, dua makhluk, harpun. Bram dan lampu | [CAVE.md](CAVE.md) 10.2 | "Satu lantai lagi" |
| D3 | Sepuluh lantai: Old Barnacle, permata, Knockstone | [CAVE.md](CAVE.md) 10.3 | Sebuah bangunan membuatnya ingin turun |

Gua dibuka hari 17. Nama makhluk kita putuskan lalu laporkan.

### Tahap E. Rumah tumbuh dan uang naik tangga · L

| Rilis | Isinya | Dokumen | Lulus kalau |
|---|---|---|---|
| E1 | Dapur 3 dan 4, Lambung 2, stoples berikutnya dan pemeras (yang pertama sudah di C4). **Anak tangga 2: olahan** | [BUILDINGS.md](BUILDINGS.md) 8.3, [ECONOMY.md](ECONOMY.md) 4 | Ia ragu sebelum menjual panennya |
| E2 | Kedai 1 dan 2, ruang peta 2 | [BUILDINGS.md](BUILDINGS.md) 8.4 | Ia berlayar karena sebuah potongan peta |
| E3 | Rakit kedua, benda kerja yang ditaruh bebas (jaring, meja makan, meja bengkel, gudang), kompos yang menaikkan bintang | [VARIETY.md](VARIETY.md) 11c–d | Dua penguji membangun rakit yang berbeda |
| E4 | Menghias, bagian pertama: meja cat, warna, motif. **Slot luar untuk bangunan lain**, sesudah contoh dapur dinilai Ardy | [CUSTOMIZE.md](CUSTOMIZE.md) 8b dan 11 | Ia mengecat ulang kamar tanpa disuruh |
| E5 | **Museum**, 12 benda pertama. Keahlian Crafting | [VARIETY.md](VARIETY.md) 7 | Ia membuka laci Edda sebelum menjual temuannya |
| E6 | **Hitung ulang** dengan `tests/play.js` dan `docs/calc/`: empat kartu jalan, uang menganggur, aturan seperempat per tanaman | [ECONOMY.md](ECONOMY.md) 3 | Semua batas lolos |

Perubahan harga dari E6 kita putuskan dengan hitungannya, lalu laporkan.

### Tahap F. Orang pelabuhan dan Breakwater lebih dalam · L

| Rilis | Isinya | Dokumen | Lulus kalau |
|---|---|---|---|
| F1 | Kartu orang dengan keinginan musim ini, kegiatan bersama sekali seminggu | [PEOPLE.md](PEOPLE.md) 8, P3 dan P6 | Ia mengajak seseorang memancing tanpa disuruh |
| F2 | Kalimat bersyarat gelombang pertama untuk delapan orang pelabuhan dan empat orang Breakwater: sepuluh contoh dinilai Ardy dulu | [PEOPLE.md](PEOPLE.md) 3 dan 8 | Nama ditutup, tetap ketahuan siapa yang bicara |
| F3 | Adegan hati ke-4 dan ke-6, kabar yang menyebar, ulang tahun | [PEOPLE.md](PEOPLE.md) 2 | Ada kalimat yang diingat sesudah game ditutup |
| F4 | Dua belas impian (ditawarkan mulai hari 23), sepuluh kisah orang berikutnya (dua yang pertama di C6e) | [VARIETY.md](VARIETY.md) 11e–f | Pemain bisa menyebut impiannya |

### Tahap G. Musim panas: Fernwick dan menyelam · L

| Rilis | Isinya | Dokumen | Lulus kalau |
|---|---|---|---|
| G0 | ✅ **Kalender musim panas** sudah ditulis dan disetujui Ardy, 25 Desember 2026. Diperiksa lagi sesudah titik tinjau musim semi | [BACKBONE.md](BACKBONE.md) 2 | – |
| G1 | Pergantian musim, delapan tanaman, kabut, badai, empat bahan liar dan sepuluh masakan, festival musim panas | [SEASONS.md](SEASONS.md) 9.4 | Pagi pertamanya terasa seperti hadiah |
| G2 | **Titik selam dangkal**: karang di mulut pelabuhan, lalu celah kepiting di Breakwater. Tiram dan mutiara | [SEA.md](SEA.md) 3 | Ia menyelam lagi besoknya |
| G2b | **Bawah rakit, bagian kedua:** tiram di tali (bibitnya dari menyelam), jaring, taman karang, dan lampu yang mengundang ikan malam. Dipecah menjadi rilis kecil saat lembarnya ditulis | [BUILD.md](BUILD.md) 6d, [SEA.md](SEA.md) | Ia menurunkan lampu hanya untuk melihat siapa yang datang |
| G3 | **Fernwick**: enam orang, studio kaca, teras teh, padang lamun, suar kedua, lalu **oven Farro** ([ECONOMY.md](ECONOMY.md) 5) | [REGIONS.md](REGIONS.md) 3 | Ia ingin kembali ke Fernwick |
| G4 | Ruang laut 1 dan 2 (sekitar hari 46, awal gugur), pulau kabut Coral Mesas | [BUILDINGS.md](BUILDINGS.md) 5, [REGIONS.md](REGIONS.md) 4 | Ia turun hanya untuk melihat |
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
| I1 | **Saltmarrow**: lima orang, kuburan kapal saat surut, barang rusak untuk diperbaiki dan dikembalikan | [REGIONS.md](REGIONS.md) 3 | Ia menunggu air surut |
| I2 | **Teacup** dan titik selam dalam (sekitar hari 65 bagi pemain biasa) | [SEA.md](SEA.md) 3 | Ia turun lebih dalam lagi |
| I3 | Gua lantai 11–20, The Singing Stone, besi | [CAVE.md](CAVE.md) 10.4 | – |
| I4 | **The Deep** dengan Teacup, perak, **torpedo** | [CAVE.md](CAVE.md) 10.5 | "Sekali lagi, tadi hampir sampai" |
| I5 | Bangunan tingkat 3 untuk semuanya, suar ketiga, lalu **derek besar Gil**, anak tangga 3: barang langka | [BUILDINGS.md](BUILDINGS.md) 8.8 | – |

Isi The Deep kita putuskan lalu laporkan.

### Tahap J. Musim dingin dan akhir cerita · L

| Rilis | Isinya | Dokumen | Lulus kalau |
|---|---|---|---|
| J0 | Kalender musim dingin | [BACKBONE.md](BACKBONE.md) 2 | – |
| J1 | Salju, rumah kaca musim dingin, festival musim dingin | [SEASONS.md](SEASONS.md) 9.5 | Musim dingin terasa hangat |
| J2 | **Kelp Cathedral**: anak paus menuntun menembus kabut, Tidefolk, barter, lagu Wayfin, suar keempat, lalu **tiang radio Dot** | [REGIONS.md](REGIONS.md) 3 | Ia ingin mendengar lagunya lagi |
| J3 | Moonglass Flats, pulau kabut kedua | [REGIONS.md](REGIONS.md) 4 | – |
| J4 | **Suar kelima**, malam badai **di dermaga**, Ibu datang, pengakuan Vale, Moonwell, meja panjang, lalu **festival kecil dermaga**. Tujuh adegan pendek yang terpisah; mengoper ember dicoba dulu di awal tahap ini | [STORY.md](STORY.md) 4 | Ardy terharu, lalu tetap ingin bermain |

### Tahap K. Tahun kedua · M

| Rilis | Isinya | Dokumen | Lulus kalau |
|---|---|---|---|
| K1 | **Enam impian rumah**, dicicil, pemain memilih urutannya | [ECONOMY.md](ECONOMY.md) 5 | Ia menabung untuk impian kesukaannya |
| K2 | **Bintang ungu**, katalog musim, barang langka Moon Market dan Auntie Ondo, jamuan | [ECONOMY.md](ECONOMY.md) 4 | Uang tidak menganggur lebih dari lima hari |
| K3 | Bangunan tingkat 4 dan 5, anak tangga 4: pesanan besar, pegawai (Nell jadi tuan rumah kedai) dan cabang kedai ([SYSTEMS.md](SYSTEMS.md) 7b) | [BUILDINGS.md](BUILDINGS.md), [ECONOMY.md](ECONOMY.md) 4 | – |
| K4 | Kota yang berubah sendiri: satu kabar kota tiap musim, bantuan sahabat | [PEOPLE.md](PEOPLE.md) 8, P4 dan P5 | – |
| K5 | Kalimat tahun kedua untuk semua orang | [PEOPLE.md](PEOPLE.md) 8 | – |
| K6 | **Pohon everfig:** tiga ranting, mencangkok bersama Nell, buah yang jatuh sepanjang hari | [BUILD.md](BUILD.md) 3c | Ia berhenti sejenak untuk melihat buahnya lewat |
| K7 | **Kincir Raya**, empat bagian yang dibeli satu per satu. Diukur di HP Ardy | [BUILD.md](BUILD.md) 3c, [ECONOMY.md](ECONOMY.md) 5b | Kebun tangan tetap dipakai minggu berikutnya, dan HP tidak melambat |
| K8 | **Kemewahan:** pesta seluruh pelabuhan, rumah singgah, kapal termegah, suar emas. Satu per satu; yang belum sempat menyusul sesudah versi 1 | [ECONOMY.md](ECONOMY.md) 5b | Ia memamerkannya kepada orang lain |

### Tahap L. Poles dan versi 1 · M

| Rilis | Isinya |
|---|---|
| L1 | **Satu tahun penuh dimainkan otomatis** dengan `tests/play.js`, dua tahun dengan `docs/calc/`, dan angkanya dicocokkan |
| L2 | **Uji pemain baru**: satu penyuka Stardew yang belum pernah melihat game ini memainkan minggu pertama tanpa dibantu ([CLARITY.md](CLARITY.md) 5) |
| L3 | Kelancaran di HP, ukuran unduhan, simpanan lama dari semua versi |
| L4 | Gambar, suara, dan musik dipoles; daftar nama pembuat |
| L5 | Semua dokumen dirapikan untuk versi 1; [OVERVIEW.md](OVERVIEW.md) tanpa tanda "rencana" |

## 5. Sepanjang jalan, di tiap tahap

- **Satu pemain baru di akhir tiap tahap,** mulai dari A, **yang suka Stardew dan belum pernah melihat game ini** ([RULES.md](RULES.md) A0): tiga tugas, lima menit, tanpa dibantu ([CLARITY.md](CLARITY.md) 5). Tidak menunggu tahap L.
- **Bahan liar dan masakan:** empat bahan dan sekitar delapan masakan tiap musim ([FOOD.md](FOOD.md) 5).
- **Yang tidak punya rilis sendiri:** kejutan (dua atau tiga tiap tahap), catatan rahasia (dengan wilayahnya), pet (lima, waktunya di [SYSTEMS.md](SYSTEMS.md) 8), Turbo (G1), cincin (I3), penumpang (dengan orangnya di F, G, I, J), Exploring (I3), Refit (Tembaga di E, Besi di I, Perak di K).
- **Menulis kalimat:** tiap tahap yang membawa orang baru juga membawa kalimat mereka, mengikuti [PEOPLE.md](PEOPLE.md) 7.
- **Menghias:** satu gelombang isi tiap tahap sesudah E ([CUSTOMIZE.md](CUSTOMIZE.md) 11).
- **Cerita utama:** satu babak tiap wilayah, jadwalnya di [STORY.md](STORY.md) 9.
- **Halaman suar:** halaman suar tiap wilayah ditulis bersama wilayahnya ([DESIGN.md](DESIGN.md) 8, Logbook).
- **Ekonomi diperiksa ulang** tiap kali barang atau bangunan baru masuk.
- **Paling banyak satu hal besar baru tiap dua hari bermain**, dan paling banyak empat orang baru seminggu ([RULES.md](RULES.md) B8, I8).

## 6. Titik berhenti

| Sesudah | Pertanyaannya | Kalau "tidak" |
|---|---|---|
| **0** | **Apakah tiga percobaan kecil itu membuatmu ingin mengulang?** | Rancangannya diubah sebelum ada yang dibangun besar |
| **B1** | **Apakah menata kebun seru?** Ardy mencobanya di HP | Rasa menggesernya diperbaiki sebelum B2 |
| **C, D1, D2** | **Apakah musim semi pertama nagih?** | **Berhenti. Perbaiki sampai iya** |
| D1 | Apakah satu lantai gua seru? | Makhluk dan hadiah tidak akan memperbaikinya |
| F2 | Apakah kalimatnya terasa hidup? | Tulis ulang wataknya dulu |
| G2 | Apakah menyelam seru? | Titik dalam dan Teacup ditinjau ulang |
| J4 | Apakah akhirnya menyentuh? | Ceritanya ditulis ulang sebelum tahun kedua |

## 7. Keputusan Ardy yang masih terbuka, dan kapan dibutuhkan

| Keputusan | Dibutuhkan sebelum |
|---|---|
| ~~Harga sea pea, Cook dibanding Grower, harga Puffhen~~ | ✔ Diputuskan 24 Desember 2026 ([ECONOMY.md](ECONOMY.md) 3.2, 3.4, 3.6) |
| Empat pertanyaan romansa | H1 |
| Setiap kalimat tentang agama | Setiap kali |

**Yang lain dipercayakan ke kita** (25 Desember 2026): nama makhluk, isi The Deep, kalender gugur dan dingin, harga, umur The Long Dark, dialog, dan pendalaman tokoh. Diputuskan saat bagiannya dirancang, dicatat, lalu dilaporkan.

## 8. Di luar versi 1

- **Main bersama.**
- **Menjual di Steam dan iOS** ([PLAN.md](PLAN.md), "Menjual di Steam dan iOS"): sesudah versi 1.
- **Tahun ketiga** yang dirancang penuh, dan koleksi ([ECONOMY.md](ECONOMY.md) 5).
- **Isi yang ekspansif, sebagai DLC atau pembaruan** (ide Ardy, 25 Desember 2026: "yang ekspansif kita rencanakan untuk DLC"). **Syaratnya: versi 1 terasa lengkap tanpa itu, dan akhir ceritanya tidak pernah dipindah ke sini.** Dijual atau gratis diputuskan Ardy nanti. Isinya sekarang:
  - tujuh proyek kota: halaman Mira, ruang baca Edda, batu giling Farro, meja pesan Dot, derek Gil saat air tinggi, kandang tamu Mira, malam bercerita Edda
  - badai versi besar, dengan warga bekerja di dalam susunan rumahmu
- **Rumah kedua di bawah air**, The Deep sebagai rumah ([SYSTEMS.md](SYSTEMS.md), Kotak ide).
- **Hidup kedua**: tiga tempat simpan dan kapal warisan ([VARIETY.md](VARIETY.md) 11h).

## 9. Urutan lama yang sekarang menjadi langkah rinci

Daftar di bawah tetap berlaku **sebagai isi langkah**, tetapi urutan besarnya mengikuti dokumen ini: [PLAN.md](PLAN.md) "Urutan babak" dan 2b2, [BACKBONE.md](BACKBONE.md) 12, [VARIETY.md](VARIETY.md) 11, [BUILDINGS.md](BUILDINGS.md) 8, [CAVE.md](CAVE.md) 10, [SEASONS.md](SEASONS.md) 9, [CUSTOMIZE.md](CUSTOMIZE.md) 11, [FARM.md](FARM.md) 9, [BUILD.md](BUILD.md) 13.

## 10. Risiko terbesar

| Risiko | Penjagaannya |
|---|---|
| **Terlalu lama merencanakan** | Mulai dari tahap 0 sesudah Ardy berkata "mulai". Titik tinjau besar di akhir C dan D2 |
| **Gambar sangat banyak**: tiga wilayah baru, Teacup, gua | Satu wilayah tiap tahap; sistem aset di [PLAN.md](PLAN.md) |
| **Tulisan sangat banyak**: ribuan kalimat | Bergelombang, contoh dinilai dulu, diperiksa skrip |
| **HP melambat** | Diukur tiap rilis; penghitung kecepatan sudah ada |
| **Simpanan lama rusak** | Dibuka di tiap rilis |
| **Game makin rumit** | Aturan "satu hal baru tiap dua hari" dan uji pemain baru |
