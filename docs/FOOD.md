# Bahan liar, masakan, dan rumah teh

**Rumah topik ini: apa yang dipungut di alam, apa yang dimasak darinya, dan di mana orang duduk bersantai.** Permintaan Ardy, 25 Desember 2026: isi ditingkatkan lewat bahan liar dan jenis makanan seperti Stardew, dan ada kafe atau tempat khusus untuk bersantai. **Rancangan, belum dibangun.** Nama dan angkanya usulan. Hitungannya: `node docs/calc/food.js`.

✅ = sudah ada di game.

## 1. Kenapa ini menambah isi tanpa menambah beban

| Di Stardew | Kenapa bekerja | Kita |
|---|---|---|
| Tiap musim punya bahan liarnya sendiri, tersebar di jalan | Berjalan ke mana pun ada hadiah kecilnya | Diambil |
| Satu bahan bisa dimasak, dihadiahkan, atau dijual | Satu benda, banyak nasib ([LESSONS.md](LESSONS.md) S5) | Diambil, dan diperiksa skrip |
| Sekitar delapan puluh masakan, resepnya tercecer dari surat, TV, toko, dan keahlian | Selalu ada yang belum dicoba | Resep datang **dari orang** dan dari mencoba sendiri |
| Banyak masakan akhirnya hanya dijual atau dibiarkan | – | **Tiap keluarga masakan punya satu guna yang mudah diingat** |
| [Stardrop Saloon](https://stardewvalleywiki.com/The_Stardrop_Saloon): buka 12.00 sampai 00.00, hidangan berganti tiap hari, jukebox, mesin permainan | Satu tempat untuk bertemu semua orang | **Rumah teh Rosa** (bagian 4), tanpa alkohol |

**Aturannya:**
1. **Tiap bahan liar dipakai sedikitnya dua masakan dan punya satu guna lain.** Yang tidak, tidak masuk.
2. **Tidak ada pelajaran baru.** Memungut, memasak, dan makan sudah dikenal ✅. Jadi bahan dan resep adalah hal kecil, bukan hal besar di kalender ([BACKBONE.md](BACKBONE.md) 2).
3. **Datang bersama musimnya:** empat bahan dan sekitar delapan masakan tiap musim, tidak semuanya sekaligus.
4. **Tidak ada yang wajib.** Makan memberi tenaga dan satu bantuan kecil. Tidak makan tidak merugikan.
5. **Jumlah hanya bertambah lewat hubungan** ([RULES.md](RULES.md) B9): bahan liar menyambung dapur, hadiah, hewan, pewarna, dan sabun yang sudah direncanakan.

## 2. Bahan liar: 22, lima sudah ada

| Kapan | Bahan | Tempat | Guna selain masakan |
|---|---|---|---|
| **Semi** | Wild leek | Gullrest, tepi hutan | Hadiah Salma |
| | Wild mint | Taman pelabuhan, dekat pompa | Teh, sabun, hadiah Ivy |
| | Dandelion | Taman pelabuhan | Warna kuning, pakan kelinci |
| | Fern tip | Gullrest, tempat teduh | Pakan kambing |
| **Panas** | Samphire | Shell Islet, batas air | Pakan kambing |
| | Elderflower | Fernwick, dan satu semak di Gullrest | Teh, sabun |
| | Raspberry | Pagar Fernwick | Selai, warna merah |
| | Sea grape | Shell Islet saat surut | Pakan penyu |
| **Gugur** | Blackberry | Gullrest, Saltmarrow | Selai, warna ungu |
| | Beech nut ✅ | Pohon Gullrest | Menanam pohon |
| | Chanterelle | Gullrest, sesudah hujan | Hadiah Marisol |
| | Rosehip | Tebing Breakwater | Teh, selai |
| **Dingin** | Sunchoke | Di bawah salju, terlihat dari batangnya | Pakan Puffhen |
| | Crowberry | Tebing Breakwater | Selai, warna biru |
| | Pine tip | Gullrest | Teh, sabun |
| | Frost kelp | Es yang hanyut, dengan kait | Kompos, pakan |
| **Sepanjang tahun** | Mushroom ✅, Clam ✅, Kelp ✅ | Seperti sekarang | Seperti sekarang |
| | Mussel | Tiang dermaga dan karang, saat surut | Umpan |
| **Khusus** | Moondew ✅ | Pulau kabut | Barter, hadiah |
| | Glow cap | Gua | Bibit untuk sudut gelap |

- **Beech nut tetap jatuh dari pohon sepanjang tahun** ✅; di musim gugur ia berserakan tanpa menebang.
- **Tempatnya bisa ditebak dari dunia nyata,** dan sesudah ditemukan kartunya menulis *Found at*.
- **Tumbuhnya terlihat:** daunnya bergoyang kalau siap dipetik. Yang tidak dipetik tetap ada sampai musimnya habis, tidak menghilang dalam semalam.
- **Cuaca dan air memindahkannya:** sesudah hujan ada jamur di tempat teduh, saat surut ada kerang di karang. Jadi langit pagi ikut menentukan ke mana kamu berjalan.
- **Nyata dan aman ditiru:** semuanya tanaman yang memang dimakan orang. Game tidak menyuruh anak mencicipi yang tidak dikenal: pertama kali memungut sesuatu, warga yang menyebut namanya.
- **Uangnya:** dua belas petikan sehari sekitar 175 sampai 200 koin, atau 5 sampai 6 koin per tenaga. Memancing 4 sampai 12. Jadi memungut layak, dan tidak pernah menjadi jawaban terbaik. Aturan pasar kenyang tetap berlaku ([ECONOMY.md](ECONOMY.md) 4).

## 3. Masakan: 52, empat belas sudah ada

Sasaran lama 50 masakan ([DESIGN.md](DESIGN.md) 7.11) hampir sama. Daftar lengkap dengan bahannya ada di `docs/calc/food.js`.

**Enam keluarga, masing-masing satu guna.** Pemain mengingat keluarganya, bukan lima puluh angka:

| Keluarga | Jumlah | Bantuannya, sampai tidur | Contoh |
|---|---|---|---|
| **Hangat** | 11 | Di gua, hujan, dan salju, tenaga terpakai lebih sedikit | Clam chowder ✅, Sunchoke soup |
| **Segar** | 7 | Menyelam lebih lama sebelum naik | Harbor salad ✅, Sea grape bowl |
| **Ikan** | 9 | Tali pancing lebih tenang | Harbor fish pie ✅, Pepper mussels |
| **Bekal** | 10 | Memberi tenaga paling banyak, bisa dimakan di mana saja | Harbor bread ✅, Chanterelle toast |
| **Manis** | 8 | Disukai banyak orang sebagai hadiah. Tidak menambah jatah hadiah | Pearlberry tart ✅, Raspberry fool |
| **Teh** | 7 | Berjalan sedikit lebih cepat | Mint tea, Pine tea |

- **Satu bantuan pada satu waktu.** Yang terakhir dimakan yang berlaku, dan gambarnya terlihat di mangkuk kecil di samping tenaga. Tidak bertumpuk, jadi tidak ada susunan terbaik.
- **Tiap musim punya masakan dari keenam keluarga,** diperiksa skrip. Jadi tidak ada bantuan yang hilang karena musim berganti.
- **Angka bantuannya belum ditentukan.** Dicoba dulu dengan dua keluarga saja.

### Dari mana 38 resep barunya

| Sumber | Kira-kira | Caranya |
|---|---|---|
| **Orang** | 14 | Tiap warga punya satu resep keluarga dan memberikannya saat sudah dekat ([BUILDINGS.md](BUILDINGS.md) 3, Dapur) |
| **Mencoba sendiri** | 12 | Taruh dua atau tiga bahan. Kalau cocok, tercatat di bukumu. Kalau tidak, jadi *Odd stew* yang tetap bisa dimakan |
| **Rumah teh** | 7 | Papan hidangan Rosa: cicipi, dan ia bercerita isinya |
| **Radio Dot** | 5 | Satu resep tiap dua minggu sesudah Breakwater |

Resep yang belum dikenal tampak sebagai bayangan bentuknya di buku masak, dengan satu petunjuk: *"Something green, and the potatoes you keep forgetting."*

## 4. Rumah teh Rosa: tempat bersantai

**Jawabannya sudah berdiri di dermaga.** Rumah teh ada di Lantern Harbor ✅, Rosa menjaganya ✅, dan kalimatnya sudah ditulis ✅: *"Salma has the evenings, I have the mornings. The quay never goes cold."* Yang belum ada: pintunya belum bisa dimasuki. **Jadi kita membuka yang sudah ada, bukan menambah bangunan.**

**Janjinya: tempat untuk tidak melakukan apa-apa bersama orang lain.**

| | Rosa, rumah teh | Salma, warung malam ✅ |
|---|---|---|
| **Jam** | 08.00 sampai 17.00. Sampai 22.00 di malam teh dan saat hujan atau badai | 17.00 sampai 22.00 ✅ |
| **Rasanya** | Di dalam, hangat, duduk lama | Di luar, ramai, makan malam |
| **Menunya** | Teh, roti, dan hidangan hari ini | Sup dan makan malam ✅ |

### Yang bisa dilakukan di dalam

1. **Duduk.** Uapnya naik, warga keluar masuk, tenaga kembali pelan-pelan, paling banyak seperlima sehari. Berdiri kapan saja.
2. **Hidangan hari ini** di papan tulis, berganti tiap hari. Mencicipinya bisa memberi resep.
3. **Bawa masakanmu.** Rosa menulis namamu di papan, dan besoknya orang mengomentarinya. Sekali seminggu.
4. **Mendengar.** Obrolan berdua ✅ paling sering terjadi di sini, dan di sinilah kabar kota terdengar lebih dulu.
5. **Main dam dengan Percy.** Papannya sudah ada di taman ✅. Tanpa taruhan.
6. **Kotak musik:** memutar lagu yang sudah kamu dengar di perjalanan, seperti jukebox.
7. **Cangkirmu sendiri,** yang bergaris biru ✅ di kalimat Rosa. Lukisan kapalmu juga tergantung di sini nanti ([VARIETY.md](VARIETY.md) 4).

### Malam teh, sekali seminggu

Hari ke-6, 13, dan 20 tiap musim: rumah teh buka sampai malam, sekitar delapan warga datang, dan yang jarang bertemu duduk semeja. Ini padanan malam Jumat di Saloon. Mulai hari 13, dan tidak ada yang harus dilakukan di sana. Di malam pertama Rosa memberimu stoples selai ([SYSTEMS.md](SYSTEMS.md) 7).

### Hujan dan badai

**Rumah teh adalah tempat berteduh.** Warung Salma di luar, jadi saat badai ia memindahkan pancinya ke dalam rumah teh, dan semua orang ikut. Itu malam badai yang sudah direncanakan ([SEASONS.md](SEASONS.md) 3), sekarang dengan tempat yang masuk akal.

### Satu tempat duduk di tiap wilayah

| Tempat | Untuk bersantai |
|---|---|
| **Rumah** | Kursi di haluan ✅ |
| **Lantern Harbor** | Rumah teh. Di luar: ayunan, air mancur, dan papan dam di taman ✅ |
| **Gullrest** | Api unggun ✅ dan ayunan ✅ |
| **Breakwater** | Bangku di kaki suar, dengan termos Pell |
| **Fernwick** | **Teras teh** di antara kebunnya, dibuka oleh halaman suar *The Table* |
| **Saltmarrow** | Geladak kapal tua Captain Brandt |
| **Kelp Cathedral** | Panggung lagu, untuk mendengarkan |

**Satu nama satu tempat:** *rumah teh* selalu milik Rosa di Lantern Harbor. Yang di Fernwick *teras teh*.

### Batasnya

- Tanpa alkohol, tanpa taruhan ([RULES.md](RULES.md) I3).
- Bukan toko baru yang harus dipelajari: tidak menjual barang penting.
- Bukan pesaing kedaimu: kedai adalah usahamu, rumah teh adalah tempat istirahatmu.
- Tenaga dari duduk kecil dan ada batasnya, supaya tidur dan makan tetap berarti.

## 5. Kapan datang

| Kapan | Yang datang | Rilis |
|---|---|---|
| Musim semi | Empat bahan, mussel, tujuh masakan, rumah teh | C7 |
| Musim panas | Empat bahan, sepuluh masakan, teras teh Fernwick | G1 dan G3 |
| Musim gugur | Empat bahan, sembilan masakan | I1 |
| Musim dingin | Empat bahan, delapan masakan | J1 |
| Kapan saja | Glow cap dan Moondew, empat masakan | D3 dan G4 |

**Lulus kalau** Ardy duduk di rumah teh lebih dari satu menit tanpa disuruh, dan berhenti di jalan untuk memungut sesuatu karena tahu mau dimasak apa.

## 6. Yang belum pasti

- Angka bantuan tiap keluarga, dan berapa tenaga yang kembali dari duduk.
- Apakah duduk benar-benar menyenangkan di HP, atau cepat dilewati. Harus dicoba.
- Biayanya: 17 gambar bahan, 38 gambar masakan, satu ruangan.
