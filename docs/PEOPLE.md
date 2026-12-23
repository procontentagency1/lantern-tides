# Orang: kepribadian, obrolan, dan persahabatan

**Disetujui Ardy, 23 Desember 2026.** Sudah dibangun di 1b1c: nama, rumah, jadwal, obrolan, dan kalimat pertama (`js/town-life.js`, `js/town-talk.js`). Hati, hadiah, dan kartu orang menyusul di 1b2. Permintaannya: warga yang dalam, dengan sistem mirip Stardew.

Disusun dari Halcyon Drift (panduan menulis, daftar tokoh, kode persahabatan) dan cerita di [SYSTEMS.md](SYSTEMS.md). Daftar 27 tokoh ada di [DESIGN.md](DESIGN.md) bagian 6. Kalimat contoh berbahasa Inggris, seperti di game. Semuanya kalimat kita sendiri: jangan menyalin atau meniru dekat kalimat game lain.

## 1. Apa yang diambil, apa yang diperbaiki

| Dari Halcyon | Di Lantern Tides |
|---|---|
| Lembar watak tiap orang sebelum satu kalimat pun ditulis | Tetap. Bagian 4 |
| Jenis kalimat dan jumlah targetnya, sekitar 190 untuk tokoh inti | Tetap sebagai target akhir. Dimulai dari 40 per orang, lalu bertambah tiap rilis |
| Cara memilih kalimat: yang paling cocok dengan keadaan menang, tidak diulang dalam 7 hari | Tetap. Di Halcyon ini baru rancangan, belum kode |
| Lima adegan per tokoh inti: kebiasaan, kegembiraan, kekhawatiran, rahasia, perubahan | Tetap. Di Halcyon baru sebagian yang ditulis |
| Reaksi hadiah satu kalimat yang sama untuk semua orang | **Diganti:** tiap orang bereaksi dengan caranya sendiri |
| Kedekatan turun sedikit kalau tiga hari tidak mengobrol, tetapi hati tidak pernah berkurang | **Sama dengan Stardew:** −2 tiap hari tanpa mengobrol, dan hati bisa turun. Bagian 2 |
| Hadiah yang tidak disukai mengurangi 10 | Angka Stardew, dengan kalimat yang lucu |
| Warga hanya bicara kepadamu | **Ditambah:** mereka mengobrol satu sama lain, dan kabar tentangmu menyebar |

## 2. Persahabatan

**Aturannya sama dengan Stardew** (keputusan Ardy, 22 Desember 2026). Angka dari [wiki Stardew](https://stardewvalleywiki.com/Friendship). Hati 0 sampai 10, satu hati 250 poin. Dulu hanya persahabatan. **Sejak 23 Desember 2026 pacar dan menikah direncanakan**, di bawah.

| Yang kamu lakukan | Poin |
|---|---|
| Obrolan pertama hari itu, juga saat festival | +20 |
| Hadiah: sangat disukai · disukai · biasa · tidak disukai · dibenci | +80 · +45 · +20 · −20 · −40 |
| Barang berbintang yang disukai: perak · emas · ungu | × 1,1 · 1,25 · 1,5 |
| Hadiah di hari ulang tahun | × 8, tidak dihitung ke jatah mingguan |
| Hadiah kedua dalam seminggu | +10 tambahan |
| Permintaan di papan | +150 |
| Berkenalan dengan semua orang pelabuhan | +100 untuk tiap orang |
| **Tidak mengobrol sehari** | **−2**, berhenti kalau hatinya sudah penuh |

- Hadiah satu sehari dan **dua seminggu** per orang.
- **Hati bisa turun.** Tidak ada masa tenang, tetapi pelan: satu obrolan menutup sepuluh hari absen. Hati yang baru saja didapat bisa hilang besoknya. Satu hati penuh habis dalam 125 hari. Yang dihitung hari di dalam game, bukan waktu nyata.
- **Yang sudah didapat tidak diambil:** resep, adegan, rumah yang terbuka, bantuan, benda kenangan.
- **Tambahan kita, tidak ada di wiki:** kisah orang yang selesai +250, dan orang yang lama tidak kamu temui menyebutnya sekali saat bertemu lagi.
- **Tidak dipakai:** menggeledah sampah, ketapel.
- **Hitungan di atas kertas,** belum diuji. Paling rajin (mengobrol tiap hari, dua hadiah kesukaan seminggu): 310 poin seminggu, hati ke-10 dalam sekitar 56 hari. Santai (empat obrolan dan satu hadiah yang disukai seminggu, satu permintaan tiap dua minggu): sekitar 90 hari, sedikit lebih dari setahun game.
- **Akibatnya untuk 1c:** dari obrolan dan hadiah saja, hati ke-2 baru tercapai sekitar hari ke-12. Supaya adegan pertama muncul di minggu pertama, langkah cerita bersama Tobi dan Marisol ikut memberi +250.

**Yang dibuka hati,** supaya berteman mengubah cara bermain:

| Hati | Untuk semua tokoh inti |
|---|---|
| 2 | Adegan pertama. Kalimat baru yang lebih akrab. Rumahnya terbuka untukmu |
| 3 | Bantuan kecil sesuai orangnya. Marisol: ikan dihargai 10% lebih. Tobi: perbaikan 20% lebih murah |
| 4 | Adegan kedua, dan resep lewat surat Penny |
| 6 | Adegan ketiga. Ia sesekali mampir ke kapalmu |
| 8 | Adegan keempat: rahasianya |
| 10 | Adegan terakhir, dan satu benda kenangan yang dipajang di kapal |

**Tahu kesukaan orang tanpa menebak buta.** Mereka menyebutnya sendiri, orang lain membocorkannya, dan rumahnya memperlihatkannya. Sekali tahu, tercatat di kartunya.

**Kartu orang** di Jurnal: wajah, hati, kesukaan yang sudah diketahui, ulang tahun, dan di mana ia sekarang.

### Pacar sampai menikah

**Permintaan Ardy, 23 Desember 2026:** *"rencana bisa punya pacar lalu sampai menikah ... yang bikin bersemangat dan seru saat main Stardew adalah itu."* Ini mengganti aturan lama "hanya persahabatan". **Belum dibangun.** Urutannya setelah antrean yang sekarang selesai (PLAN, 2c). Rancangan di bawah dari saya, menunggu dinilai.

**Kenapa seru:** hati jadi punya tujuan besar. Hari ini kamu bertanya "suka apa dia?", sebulan lagi "rumahku siap belum untuk berdua?"

| Tahap | Syarat | Yang terjadi |
|---|---|---|
| **Teman** | Hati 0 sampai 8, seperti sekarang | Semua orang |
| **Saling suka** | Hati ke-8, dan adegan keempatnya | Ia mulai salah tingkah: menunggu di dermaga, menyimpan kursi untukmu |
| **Pacar** | Kamu memberi **posy yang diikat pita** (posy dari taman, pita dari Marisol) | Hati terbuka sampai 10. Jalan berdua sekali seminggu: pasar purnama, Gullrest, memancing. Boleh ditolak tanpa rugi, boleh dicoba lagi |
| **Lamaran** | Hati ke-10, kamar berdua, dan **lentera dua sumbu** yang dibuat Tobi (mahal: tujuan uang besar) | Kamu menggantungnya di haluan. Ia menjawab dengan caranya sendiri |
| **Menikah** | Tiga hari sesudahnya | Seisi pelabuhan datang ke dermaga, semua lampu menyala, Salma memasak. Tamu yang sudah jadi sahabat berdiri paling depan |
| **Sesudahnya** | – | Ia tinggal di kapal, tetap bekerja di kota, punya sudutnya sendiri di kamar, dan membawa kebiasaannya |

**Hidup serumah tidak boleh membosankan,** karena di banyak game semuanya berhenti di sini:
- Tiap pagi satu hal kecil dari wataknya, bukan hadiah acak: satu memperbaiki, satu menanam di tempat yang salah, satu meninggalkan catatan.
- Ia punya keinginan, satu tiap musim: ingin melihat Fernwick, ingin rak buku, ingin belajar memancing.
- Hatinya bisa turun pelan kalau diabaikan, dan naik lagi dengan duduk bersama. Tidak ada cerai, dan tidak ada yang pergi.

**Aturannya:**
1. **Semua calon orang dewasa, pemain juga.** Kiki, Bas, dan anak lain tidak pernah ikut.
2. Hangat dan sopan: berpegangan tangan, bersandar, berpelukan. Tidak lebih.
3. Satu pacar sekaligus. Yang lain tetap sahabat, tanpa cemburu yang menghukum.
4. Tidak wajib. Tamat dan semua hadiah persahabatan bisa didapat tanpa menikah.
5. **Upacaranya tanpa simbol agama, dan Ardy memeriksa tiap kalimatnya.** Kalau Ardy ingin akadnya disebut, itu keputusan Ardy.
6. Wren dan surat-suratnya tidak dipakai untuk menjodohkan.

**Calon, usulan:** mulai dari **dua yang dikerjakan sampai tuntas**, bukan enam yang setengah: **Tobi** (pendiam, tangannya selalu bekerja) dan **Mira** (pelan, lebih mudah bicara dengan hewan). Badan, rumah, jadwal, dan watak keduanya sudah ada. Berikutnya Ivy, Percy, Pell, dan Linnet.

**Yang paling mahal:** tulisan. Tiap calon butuh empat adegan hati lagi, sekitar 80 kalimat pacar dan 80 kalimat serumah, dua gerakan baru (berpegangan tangan, bersandar), dan satu sudut kamar.

**Menunggu Ardy:** siapa calonnya; apakah tiap calon bisa dengan pemain laki-laki maupun perempuan, atau hanya pasangan laki-laki dan perempuan; bagaimana bentuk upacaranya; dan apakah nanti ada anak.

## 3. Obrolan

**Satu ketukan, satu kalimat pendek.** Paling panjang sekitar 90 huruf, supaya muat di layar HP. Obrolan kedua di hari yang sama memberi kalimat lain. Yang ketiga cukup anggukan.

**Tiap kalimat boleh punya syarat:** musim, cuaca, jam, tempat, hati, bulan, orang di dekatnya, dan kejadian. Yang syaratnya paling banyak terpenuhi menang. Kalimat yang sama tidak keluar lagi dalam 7 hari.

**Tiga hal yang membuat kota terasa mengenalmu:**
1. **Kabar menyebar.** Yang kamu lakukan jadi bahan obrolan tiga hari. Hari pertama hanya yang melihatnya, besoknya temannya, lusa semua orang. Dapur menyala, tanaman pertama, suar pertama.
2. **Mereka punya pendapat tentang satu sama lain.** Tiap orang menyebut sedikitnya tiga orang lain.
3. **Mereka mengobrol berdua,** dan kamu boleh mendengar. Dua sampai empat kalimat, tanpa perlu diketuk.

**Pilihan jawaban** hanya di adegan. Jawabanmu mengubah satu kalimat nanti dan diingat, tidak pernah mengurangi kedekatan. Yang mengurangi hanya lama tidak bertemu dan hadiah yang tidak disukai.

## 4. Lembar watak

Yang menunggu persetujuan: watak, beban, dan rahasianya. Nama dan perannya sudah disetujui.

### Tokoh inti pelabuhan

| | Marisol | Tobi | Salma | Mira |
|---|---|---|---|---|
| **Suara** | Cekatan, keibuan, menggoda dengan muka datar | Pendek-pendek. "Hm." Memuji seperti mengeluh | Kering dan jeli. Bertanya, lalu diam menunggu | Pelan, berhenti di tengah kalimat kalau ada hewan lewat |
| **Selalu kembali ke** | Kopi, bangku, siapa yang belum makan | Kayu, bunyi, Rusty | Kaldu, mangkuk, siapa yang duduk sendirian | Kaki, telinga, kesabaran |
| **Ingin** | Pelabuhan ramai lagi | Dibiarkan bekerja | Warungnya penuh di musim dingin | Tiap hewan punya rumah |
| **Butuh** | Membiarkan orang lain membantu | Naik kapal lagi | Membiarkan tetangga membantunya | Percaya orang seperti ia percaya hewan |
| **Beban** | Takut pelabuhan ini habis bersamanya | Tiga hari hanyut di malam suar padam, lalu ditarik pulang Kakek. Tidak pernah berlayar lagi | Berhenti memasak di musim dingin suar padam | Lebih mudah bicara dengan hewan daripada dengan orang |
| **Rahasia, hati ke-8** | Hampir menjual toko di tahun Kakek pergi | Menyimpan tagihan Kakek yang belum lunas, karena menagihnya berarti mengakui Kakek pergi | Tiket pergi dari kota masih terlipat di saku celemeknya | Hewan pertama yang ia rawat tidak kembali, dan ia masih menyiapkan mangkuknya |
| **Perubahan, hati ke-10** | "I can manage" menjadi "Can you hold this?" | Berdiri di geladakmu, dan kapalnya jalan | Meminta seseorang menjaga pancinya semalam | Mengundang semua orang ke rumahnya |
| **Sangat suka** | Sup, ikan matahari | Kaca laut, kopi Marisol | Radish segar, teh | Selada, kerang |
| **Tidak suka** | Besi tua di mejanya | Teh | Kayu basah di dekat makanan | Apa pun yang berbunyi keras |

### Yang lain di pelabuhan

| Orang | Suara | Beban | Yang lucu |
|---|---|---|---|
| **Kiki** | Cepat, semuanya lomba | Takut Bas suatu hari tidak ikut lagi | Selalu menang di lomba yang aturannya ia buat sendiri |
| **Bas** | Pelan dan yakin, logikanya aneh | Tahu Kiki membiarkannya menang, dan tidak pernah bilang | Menempel stiker, lalu menyangkal |
| **Edda** | Sopan, tajam, ingat semua orang | Satu buku pinjaman Kakek tidak pernah kembali | Mendenda dirinya sendiri kalau terlambat |
| **Vale** | Halus, hati-hati, terlalu melindungi | Dialah penyebab suar padam. Baru diketahui di akhir cerita | Mengingatkan semua orang soal anak tangga |

### Orang yang sudah berdiri di dermaga

Delapan orang di kota sekarang sudah punya badan dan baju. Usulannya:

| Di game sekarang | Jadi |
|---|---|
| Marisol, Tobi | Tetap |
| Nenek yang bungkuk dan melihat segalanya | **Edda** |
| Anak kecil | **Bas**. Kiki dibuat dari satu baris baru |
| Kuli, penjual bunga, juru tulis, tamu warung teh | **Tetangga**: Otto, Ivy, Percy, Rosa. Punya nama, jadwal, dan sekitar 15 kalimat. Tanpa hati dulu |

Salma dan Mira punya badan, rumah, dan jadwal sejak 1c1. Adegan hati ke-2 keempatnya ada di `HEARTS` (`js/story.js`).

## 5. Contoh kalimat untuk dinilai

Ujinya: tutup namanya, dan kamu tetap tahu siapa yang bicara.

| Saat | Marisol | Tobi | Salma | Mira |
|---|---|---|---|---|
| **Pertama bertemu** | "You stand like Wren. As if the floor might move. Coffee?" | "Hm. Wren's boat. She was quieter with him." | "First bowl is free. The second one costs a story." | "Stand very still. No, stiller. There. Now she likes you." |
| **Hari biasa** | "Seeds before noon, gossip after. I run a strict shop." | "Measure twice. Ask Rusty. Then cut." | "Soup is ready when it stops arguing." | "The grey one is not hiding. He is just early for bed." |
| **Hujan, hati ke-6** | "Sit till it passes. That stool is yours anyway." | "Rain finds every mistake I made. Saves me looking." | "Nobody came tonight. I cooked for nine. Take two." | "Listen. When it rains they all breathe slower. So do I." |
| **Tentang orang lain** | "Tobi says he hates my coffee. He is on his third cup." | "Salma fed me a whole winter. I never said thank you. Hm." | "Bas gave my good ladle to a crab. He says they shook on it." | "Marisol talks to the cat when she thinks I have left." |
| **Dapurmu menyala** | "I smelled soup from your boat. I just stood there like a fool." | "Heard you pull that tarp. Good. That is what it is for." | "So. Somebody lit a stove. I may have to dust off mine." | "The gulls sit on your chimney now. They only pick warm ones." |
| **Hadiah yang tidak disukai** | "Oh. It is... heavy. I shall put it somewhere. Else." | "Tea. Hm. Rusty might drink it." | "I will not ask where this has been." | "It squeaks. We do not do squeaks here." |

**Mengobrol berdua:**

> **Tobi:** "Your shelf is crooked."
> **Marisol:** "You built it."
> **Tobi:** "Hm. The floor is crooked."

**Adegan pertama Tobi, hati ke-2.** Malam, di galangan. Ia mengamplas papan yang sudah halus.

> **Tobi:** "You want to know why I don't come aboard."
> **Tobi:** "The night the lamps went out I was halfway up the coast. Three days, no light."
> **Tobi:** "Then that rattling engine. Wren threw me a rope and talked about soup all the way home."
> *Jawaban:* "I'm glad he found you." · "What kind of soup?"
> **Tobi:** "...Hm. Radish." *(ia memberimu papan yang diamplas tadi)*

## 6. Kapan dibangun

Di urutan lama, hati baru datang di 2b. Usulannya dimajukan sedikit demi sedikit, ikut rilis yang memang membutuhkannya.

| Rilis | Yang ditambah |
|---|---|
| **1b1c · kota hidup** | Jadwal, pintu, kalimat bersyarat, obrolan berdua. Nama untuk semua orang. 40 kalimat untuk Marisol dan Tobi, 15 untuk yang lain |
| **1b1d · dalam bangunan** | Toko Marisol dan bengkel Tobi. Rumahnya ikut bercerita |
| **1b2 · tas dan barang di tangan** | Hati, hadiah, kesukaan, kartu orang. Memberi barang butuh tas, jadi paling pas di sini |
| **1c · cerita hari 1–7** | Salma dan Mira. Adegan hati ke-2 untuk empat tokoh inti. Kabar yang menyebar |
| **2b** | Adegan ke-4 dan seterusnya, dua belas kisah orang, ulang tahun |

**Banyaknya tulisan jujur saja besar.** Target akhirnya ribuan kalimat untuk 27 orang. Karena itu bertahap, dan sepuluh contoh per orang dinilai Ardy sebelum sisanya ditulis.

## 7. Sebelum satu kumpulan kalimat dianggap selesai

- Nama ditutup, tetap ketahuan siapa yang bicara.
- Tidak ada kalimat lebih dari 90 huruf. Satu fakta per kalimat, perasaan tidak dijelaskan.
- Sedikitnya tiga orang lain disebut, dan satu kalimat memperhatikan sesuatu yang dilakukan pemain.
- Romansa hanya di kalimat pacar dan pasangan, hangat dan sopan. Tidak ada umpatan, alkohol, judi, atau ejekan tentang badan, iman, atau asal seseorang.
- Kalimat yang menyentuh agama diperiksa Ardy dulu.
