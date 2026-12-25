# Musim dan cuaca

Permintaan Ardy, 24 Desember 2026: *"Rencanakan musim dan cuacanya dulu, catat di dokumen aja."* **Belum ada yang dibangun.** Dua aturan pokoknya disetujui Ardy (10); rincian lainnya usulan. Yang sudah diputuskan sebelumnya tetap: empat musim, **21 hari** semusim, 84 hari setahun, delapan festival ([SYSTEMS.md](SYSTEMS.md) 9), 24 tanaman ([SYSTEMS.md](SYSTEMS.md) 6), satu wilayah baru tiap musim ([DESIGN.md](DESIGN.md) 8).

## 1. Intinya

**Cuaca mengubah rencana hari ini. Musim mengubah siapa kamu selama tiga minggu.**

Setiap pagi kamu membuka pintu, melihat langit, dan berpikir: *"Oh, hari ini enaknya..."* Itulah tugas cuaca. Bukan menghias, dan tidak pernah menghukum.

## 2. Yang dipelajari dari Stardew

[Weather](https://stardewvalleywiki.com/Weather) · [Seasons](https://stardewvalleywiki.com/Seasons) · [Winter](https://stardewvalleywiki.com/Winter)

| Di Stardew | Kenapa bekerja | Kita |
|---|---|---|
| Hujan membuat kebun tidak perlu disiram | Pagi yang tiba-tiba kosong adalah hadiah | Diambil, tetapi **tidak cukup** (di bawah) |
| Jenis ikan mengikuti cuaca; warga berubah jadwal dan ucapan | Dunia yang sama terasa baru | Diambil |
| Ramalan besok di TV | Malam ini sudah ada rencana | Dibaca dari langit sore, lalu radio Dot |
| Hari-hari pertama cuacanya ditentukan, dan hari ke-3 selalu hujan | Diperkenalkan pada saat yang tepat | Diambil, satu cuaca pada satu waktu |
| Musim berganti: tanaman yang tidak cocok mati | Tenggat membuat memilih benih berarti | Tenggatnya diambil, **matinya tidak** |
| Musim dingin hampir tanpa kebun | Memaksa mencoba kegiatan lain | Diambil, dengan lebih banyak yang bisa dilakukan |
| Badai bisa merusak tanaman | – | **Tidak ditiru** |

**Yang harus berbeda:** di Stardew hadiah hujan adalah tidak menyiram. Di kita kincir akhirnya menyiram sendiri, jadi hadiah itu hilang pelan-pelan. Karena itu **tiap cuaca harus membuka sesuatu yang tidak ada di hari lain.**

**Yang bisa lebih baik:** rumah kita perahu. Angin, hujan, dan kabut memang berarti bagi perahu, lebih daripada bagi ladang.

## 3. Enam cuaca

**Aturannya:** tidak ada cuaca buruk. Tiap cuaca punya satu yang hanya ada hari itu, satu yang jadi lebih mudah, dan satu rasa.

**Satu hadiah besar tiap cuaca, sisanya ditemukan sendiri** (disetujui Ardy, 24 Desember 2026; [CLARITY.md](CLARITY.md) 3.7):

| Cuaca | Hadiah besar, yang disebut radio dan diingat pemain |
|---|---|
| Clear | Laut jernih, hari terbaik untuk menyelam |
| Rain | Kebun tersiram dan tong penuh |
| Windy | Kapal melaju dua kali lebih cepat ke mana pun |
| Foggy | Pulau kecil yang hanya muncul hari itu |
| Storm | Berkumpul di rumah teh bersama panci Salma ([FOOD.md](FOOD.md) 4), dan besok pantai penuh barang hanyut |
| Snow | Jejak kaki yang bisa diikuti |

- **Yang lain di tabel di bawah tetap ada, tetapi tidak diumumkan.** Pemain menemukannya sendiri, lalu tercatat di Logbook dan di kartu barang (*Found at: the harbor, on rainy days*).
- **Tiap hal kecil punya satu petunjuk dari dunia,** misalnya warga bergumam *"Snails love this weather"*. Tidak ada halaman penjelasan.
- **Ramalan utama hanya radio Dot.** Tanda di langit sore adalah hadiah untuk yang jeli, bukan kewajiban. Teropong ruang peta tetap upgrade untuk merencanakan perjalanan.

| Cuaca | Hanya hari itu | Lebih mudah | Rasanya |
|---|---|---|---|
| **Clear** | Laut jernih: dasar yang jauh terlihat, tempat selam terbaik. Malamnya bintang | Kedai ramai, pengering lebih cepat | Berangkat |
| **Rain** | Ikan hujan, siput laut, jamur di geladak besok paginya | Kebun tersiram, tong penuh | Bunyi atap, teh, teman yang mampir berteduh |
| **Windy** | **Kapal melaju dua kali lebih cepat ke mana pun.** Benih misteri beterbangan | Kincir berputar dua kali | Kencang dan lapang |
| **Foggy** | Ikan kabut dan botol berpesan. Pulau kecil yang hanya tampak saat kabut | Suar yang sudah kamu nyalakan menunjukkan jalan | Sunyi, dan sedikit misteri |
| **Storm** | Berkumpul di rumah teh, Salma membawa pancinya ke dalam, cerita yang hanya keluar malam badai. Halvard mengajak memancing di teluk | Besok paginya pantai penuh kayu, sea glass, dan barang karam | Aman di dalam saat di luar ribut |
| **Snow** | Jejak kaki yang bisa diikuti: siapa lewat, dan ke mana | Warga di rumah, jadi mudah ditemui | Pelan dan hangat |

**Badai tidak pernah merusak apa pun.** Sorenya kamu mengunci pintu dan mengikat rakit, sekali ketuk. Kalau lupa, Tobi sudah mengikatnya.

**Di gua** hujan mengisi ruangan yang biasanya kering, jadi ada urat yang hanya bisa dicapai dengan mengapung hari itu ([CAVE.md](CAVE.md) 3).

### Kapan apa muncul: setumpuk kartu, bukan dadu

Tiap musim punya kartu cuaca yang **jumlahnya pasti dan urutannya dikocok**. Tidak ada musim yang kebetulan tanpa hujan, dan cuaca yang sama tidak datang tiga hari berturut-turut (`node docs/calc/seasons.js`).

| | Clear | Rain | Windy | Foggy | Storm | Snow |
|---|---|---|---|---|---|---|
| **Musim semi pertama** | 14 | 4 | 3 | – | – | – |
| **Semi** | 9 | 5 | 4 | 3 | – | – |
| **Panas** | 10 | 4 | 3 | 2 | 2 | – |
| **Gugur** | 6 | 4 | 6 | 3 | 2 | – |
| **Dingin** | 7 | – | 3 | 3 | – | 8 |

- Festival selalu cerah, dan Kite Day selalu berangin.
- Percobaan pertama memakai dadu gagal: ada yang delapan hari cerah berturut-turut, dan angin hanya dua kali semusim.
- **Musim semi pertama:** hari 1–8 cerah, supaya hari pertama tetap mudah. Hujan pertama **hari 9**, angin pertama **hari 13**. Kabut menunggu hari 33 dan badai hari 36, di musim panas. Hari-hari ini mengikuti kalender musim semi pertama ([BACKBONE.md](BACKBONE.md) 2).

### Hari dengan dua hal bagus

*(keputusan saya, atas izin Ardy, 25 Desember 2026)* Di Stardew hari yang paling diingat adalah hari yang tidak muat: hujan, jadi enak ke tambang, tetapi hari ini juga ada ikan yang hanya datang saat hujan. **Sekitar sekali seminggu, mulai minggu ketiga, game sengaja mempertemukan dua hal bagus.**

| Bertemu | Yang harus dipilih |
|---|---|
| Hujan dan surut | Ikan hujan di dermaga, atau bangkai perahu yang sedang terbuka |
| Angin dan panen besar | Berlayar cepat ke tempat jauh, atau membawa panen selagi harganya penuh |
| Kabut dan ajakan Pell | Pulau yang hanya ada hari ini, atau memancing bersama |
| Cerah dan bijih yang hampir cukup | Menyelam di laut jernih, atau satu lantai gua lagi |
| Malam teh dan ikan malam | Duduk bersama semua orang, atau ikan yang hanya naik malam ini |

1. **Tidak ada yang baru dibuat.** Keduanya sudah ada di rencana; yang diatur hanya harinya, dari kartu cuaca, pasang, dan undangan.
2. **Diberitahu malam sebelumnya** oleh radio Dot atau surat, supaya memilihnya sudah seru sebelum tidur.
3. **Keduanya kembali,** paling lama sekitar dua minggu. Yang tidak dipilih tidak pernah kecewa atau menegur.
4. **Tidak pernah di hari festival,** dan tidak di hari dengan hal besar baru.

**Ujinya:** pemain berkata "aduh, besok ke mana ya?" sambil tersenyum.

### Membaca besok

**Bonus untuk yang jeli, bukan kewajiban.** Sorenya, dari geladak:

| Tanda | Besok |
|---|---|
| Langit jingga bersih | Clear |
| Lingkaran cahaya di sekeliling bulan | Rain |
| Awan terseret panjang, lonceng angin berbunyi | Windy |
| Udara diam, embun di kaca | Foggy |
| Camar pulang ke darat, dua sore berturut-turut | Storm |

Yang tidak mau menebak mendengar **radio Dot** pagi dan malam: satu kalimat untuk cuaca dan air, misalnya *"Rain tomorrow, low water in the morning."* Ruang peta tingkat 3 melihat **tiga hari ke depan**, sehingga perjalanan bisa direncanakan.

### Air surut dan air tinggi

**Disetujui Ardy, 24 Desember 2026.** Rumah topik pasang air ada di sini.

- **Tidak ada keberuntungan tersembunyi.** Rencana lama "Pasang hari ini: tenang, murah hati, ramai" dihapus. Ia tidak terlihat, dan memakai kata *pasang* untuk dua hal berbeda ([CLARITY.md](CLARITY.md) 3.2).
- **Pasang artinya air yang naik dan turun, dan selalu terlihat:** di lambung kapal, tiang dermaga, dan karang.
- **Air surut:** karang muncul, Shell Islet bisa dijalani, ada kerang dan kolam batu.
- **Air tinggi:** lebih banyak barang hanyut masuk ke pelabuhan, dan ikan besar mendekat ke dermaga.
- Tidak ada yang lebih buruk, hanya kegiatannya berbeda, seperti cuaca.
- **Bulan purnama, malam Moon Market, adalah surut terjauh:** karang yang jarang terlihat muncul semua. Polanya ditemukan sendiri, tidak dijelaskan.
- **Belum pasti:** bedanya harus jelas di layar HP. Dicoba dulu di sandbox bersama hujan.

## 4. Empat musim

| | **Spring** | **Summer** | **Autumn** | **Winter** |
|---|---|---|---|---|
| **Pertanyaannya** | Apa yang kutanam? | Seberapa jauh aku pergi? | Berapa banyak yang bisa kusiapkan? | Apa yang kubuat selama tenang? |
| **Kegiatan utamanya** | Kebun dan rakit pertama | Menyelam dan berlayar | Panen besar, olahan, kedai | Gua, The Deep, bengkel, dan orang |
| **Wilayah barunya** | Breakwater | Fernwick | Saltmarrow | Kelp Cathedral |
| **Di laut** | Kelopak hanyut, anak burung | Malam yang airnya bercahaya, penyu menetas | Daun di atas air, burung pindah lewat | **Es hanyut**: kait, dan lihat apa yang membeku di dalamnya |
| **Yang langka** | Pearlberry | Bintang jatuh yang lebat | Pearl artichoke | Cahaya di langit utara |
| **Festival** | Flower Festival, Kite Day | Painted Boats, Lanternfish Night | Harvest Fair, Sharing Moon | Story Night, Lantern Festival |
| **Cahaya** | Lembut, hijau muda | Siang panjang, biru dalam | Rendah dan keemasan | Pucat, lampu menyala lebih awal |
| **Rumahmu** | Bunga di pagar | Tenda dan jendela terbuka | Labu dan jemuran bekal | Salju di atap, asap cerobong |

Tiap musim punya ikan legenda sendiri, dan daftar kecil **"Only this season"** di Logbook: sekitar enam hal. Yang terlewat kembali tahun depan.

### Malam pergantian musim

Hari ke-21 adalah Moon Market. Kamu tidur, dan paginya **seluruh dunia sudah berganti warna**. Kamera mundur pelan dari jendelamu: laut, rakit, lalu pelabuhan. Lalu satu foto kapalmu masuk ke album, di tempat yang sama tiap musim. Setahun kemudian empat foto itu menceritakan rumahmu.

### Tanaman yang belum matang

- Papan benih selalu berkata *"ripe on day 18"* atau *"won't make it"*.
- Tiga hari sebelumnya, Marisol mengingatkan.
- Yang tetap tidak sempat menjadi **kompos, dan benihnya kembali**. Tidak ada yang hilang selain waktu.
- **Atau selamatkan:** baknya bisa diseret ke rumah kaca, atau ke ruangan custom berdinding kaca. Tempatnya terbatas, jadi pilih yang paling kamu sayangi.

## 5. Musim dingin tidak boleh kosong

Ladang luar tidur di bawah salju. Lima hal menggantikannya:

1. **Rumah kaca jadi jantung rumah.** Hasilnya paling dicari saat tidak ada yang lain.
2. **Kebun bawah rakit:** empat tanaman laut tetap tumbuh di bawah es.
3. **Gua dan The Deep** hangat, dan tidak mengenal musim.
4. **Semua yang kamu simpan di musim gugur** dijual atau dimasak sekarang. Lambung yang penuh akhirnya terasa cerdas.
5. **Orang punya waktu.** Kisah yang panjang terjadi di musim dingin, di depan kompor.

**Hitungannya:** pendapatan turun dari 1.949 menjadi 1.618 koin sehari di awal musim dingin, sekitar seperenam, lalu naik lagi. Terasa, tetapi tidak menakutkan.

## 6. Akibatnya untuk yang sudah direncanakan

| | Akibatnya |
|---|---|
| **Kincir** | Berputar dua kali saat berangin, dan beristirahat saat hujan |
| **Dapur** | Masakan musim: yang dingin untuk menyelam, yang hangat untuk salju |
| **Bengkel** | Badai dan salju adalah hari terbaik di dalam rumah |
| **Kamar tidur 3** | Jas hujan, sepatu karang, jaket musim dingin |
| **Rumah hewan** | Kelinci menebal bulunya di musim dingin. Siput datang saat hujan |
| **Ruang laut** | Tamu di jendelanya berbeda tiap musim |
| **Lambung** | Bekal musim gugur untuk musim dingin |
| **Kedai** | Yang dicari berganti: minuman dingin, lalu sup |
| **Warga** | Payung, berteduh, jadwal hujan, dan kalimat menurut cuaca ([PEOPLE.md](PEOPLE.md)) |

### Koreksi: setahun kita 84 hari, bukan 112

Hitungan sepuluh bangunan dan gua kemarin memakai **112 hari, panjang tahun Stardew**. Itu kesalahan saya. Diulang dengan tahun yang benar dan musim dingin di dalamnya:

| | Tingkat bangunan di akhir tahun pertama, dari 45 yang dibeli | Tingkat 5 pertama |
|---|---|---|
| **Biasa** | 34 | Tahun kedua |
| **Santai** | 26 | Tahun kedua |
| **Tidak ke gua** | 34 | Tahun kedua |

**Ini justru lebih baik.** Tahun pertama ditutup dengan rumah yang hampir jadi, dan tahun kedua punya tujuan: semua puncaknya. Harga tidak perlu diubah. Hampir semuanya selesai sekitar hari 114 sampai 163, dan sesudah itu koin menumpuk lagi. Penampungnya **membangun kota** ([SYSTEMS.md](SYSTEMS.md) 7b), yang masih harus dirancang.

## 7. Supaya tetap mudah dipahami

- **Satu tanda kecil** di samping jam: matahari, tetes, garis angin, kabut. Tidak ada halaman cuaca.
- **Pintu pagi:** saat keluar, tokohnya bereaksi. Menengadah, menahan topi, atau membuka payung.
- **Kartu barang** menyebutnya: *Found at: the harbor, on rainy days.*
- **Tidak ada yang wajib menurut cuaca.** Cerita utama tidak pernah menunggu hujan, dan yang butuh hujan paling lama menunggu beberapa hari, karena jumlah kartunya pasti.
- Air surut dan tinggi disebut dalam kalimat ramalan yang sama, dan terlihat sendiri di dermaga.

## 8. Gambar dan suara: yang belum pasti

- Pemandangan kita **lukisan**. Mengganti warna daun kemungkinan bisa lewat skrip; salju di atap dan pohon perlu gambar tambahan. **Belum dicoba.** Kalau biayanya besar, ditanyakan dulu.
- Hujan, kabut, dan angin digambar oleh kode, dan kabut fajar sudah ada ✅.
- Hujan harus ringan di HP: diukur dulu, bukan dikurangi diam-diam.
- Tiap cuaca punya bunyinya sendiri di luar dan di dalam rumah. Hujan di atap mungkin bunyi terpenting di game ini.

## 9. Urutan membangun, sesudah Ardy berkata "mulai"

| | Isinya | Lanjut kalau |
|---|---|---|
| **1. Hujan, di sandbox** | Tampak, bunyi, kebun tersiram, tong penuh, ikan hujan, payung warga | Ardy ingin tetap di geladak hanya untuk mendengarnya |
| **2. Angin dan kabut** | Berlayar dua kali lebih cepat, benih, botol, pulau kabut, tanda sore, radio Dot | Ia mengubah rencananya karena langit |
| **3. Satu pemandangan, empat warna** | Percobaan gambar Lantern Harbor saja | Musim dinginnya indah, dan biayanya masuk akal |
| **4. Musim panas** | Pergantian musim, delapan tanaman, badai, Fernwick | Pagi pertamanya terasa seperti hadiah |
| **5. Gugur dan dingin** | Bersama wilayahnya masing-masing | – |

**Dites:** jumlah kartu tiap musim tepat · festival cerah · badai tidak merusak apa pun · benih yang tidak sempat memberi tahu · simpanan lama terbuka di musim semi · hujan tidak memperlambat HP.

## 10. Sudah diputuskan Ardy, 24 Desember 2026

- **Badai ada, dan tidak pernah merusak apa pun.** Mengganti "tanpa badai dulu" dari Halcyon.
- **Tanaman yang tidak sempat matang menjadi kompos, dan benihnya kembali.**
- **Tidak ada keberuntungan tersembunyi; pasang berarti air surut atau tinggi yang terlihat** (3, "Air surut dan air tinggi").

Rincian lain di dokumen ini masih usulan, dan dinilai saat dicoba di sandbox.
