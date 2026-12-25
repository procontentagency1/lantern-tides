# Ladang terapung: audit, upgrade, dan kustomisasi

24 Desember 2026, atas permintaan Ardy: ladang kita dibuat sebaik Stardew, lalu melewatinya. **Rencana. Belum ada yang dibangun, dan harga di game belum berubah.**

✅ sudah ada · 🔨 rencana · ❓ menunggu Ardy. Aturan dasarnya: [DESIGN.md](DESIGN.md), 1b. Harga dan ternak: [FARM.md](FARM.md). Cara hidup: [VARIETY.md](VARIETY.md). Hitungannya: `node docs/calc/field.js`.

**Diganti oleh [BUILD.md](BUILD.md):** jenis tempat, pasangan, dan tiga tingkat di berkas ini tidak dibangun. Tanaman yang akur ditahan, karena sejenis dengan yang ditolak Ardy. Yang masih berlaku: audit, kompos, dan bermalam (menunggu jawaban).

## 1. Idenya dalam satu kalimat

**Ladang Stardew luas dan diam. Ladang kita kecil, bertingkat, dan ikut berlayar.**

Kita kalah kalau berlomba soal luas. Karena itu tiap keterbatasan dijadikan kekuatan:

| Keterbatasan | Dijadikan |
|---|---|
| Tempatnya sedikit | Tiap tempat dipilih, dan **tetangganya berarti** |
| Memanjang ke samping saja | **Ada lapisan**: teralis di atas, laut di bawah |
| Tidak menempel di tanah | **Bisa bermalam di mana saja**, dan tiap tempat memberi sesuatu |

## 2. Audit: apa adanya

| | Stardew | Kita sekarang | Nilai kita |
|---|---|---|---|
| Menanam dan menyiram | Per petak, dengan alat | ✅ Per bak, corong lebar menyiram tiga | 7 |
| Memilih letak tanaman | Penyiram, orang-orangan sawah, bunga di dekat lebah | ❌ Letak hampir tidak berarti. Hanya raksasa, tiga sejenis berdampingan | **2** |
| Pupuk | Kualitas, kecepatan, penahan air. Satu tiap petak | ❌ Direncanakan, belum ada | 1 |
| Kualitas panen | Empat bintang | ❌ Belum ada | 1 |
| Bertambah besar | Bangunan dan peningkatannya | ✅ Rakit dari rongsokan jadi ladang, lalu kandang. **Sesudah itu berhenti** | 4 |
| Meningkatkan yang sudah ada | Kandang tiga tingkat, rumah tiga kali | ❌ Ladang tidak bisa ditingkatkan | **1** |
| Memindahkan | Gratis di Robin | ❌ Ladang selalu di tempat pertama, kandang di kedua | **1** |
| Menghias | Cat, jalan, pagar | ✅ Perabot dan lampu bisa ditaruh di rakit; pagar dan bak belum bisa diganti | 5 |
| Tempat berladang memengaruhi hasil | Peta dipilih sekali di awal | ❌ Berlabuh di mana pun sama saja | 0 |
| Kerja yang membosankan | Penyiram otomatis | 🔨 Direncanakan | 3 |

**Kesimpulannya: awalnya bagus, lalu berhenti.** Membersihkan rakit rongsokan adalah pembukaan yang kuat. Sesudah kandang berdiri, tempat ketiga kosong dan tidak ada yang bisa ditingkatkan.

**Dan hitungannya membenarkan itu.** Tanpa bantuan tetangga, jawaban terbaik adalah delapan kembang kol. Tiap ladang akan tampak sama.

## 3. Lima keputusan di ladang

Dari yang paling kecil sampai yang paling besar. Masing-masing baru dikenalkan setelah yang sebelumnya terasa biasa.

| Keputusan | Seberapa sering | Mulai |
|---|---|---|
| **1. Menanam apa di sebelah apa** | Tiap menanam | Hari 6 |
| **2. Kompos yang mana** | Tiap menanam, kalau mau | Hari 8 |
| **3. Bermalam di mana** | Tiap malam, kalau mau | Hari 10 |
| **4. Tempat ini jadi apa, di sebelah apa** | Tiap beberapa hari | Hari 9 |
| **5. Ditingkatkan ke arah mana** | Tiap satu sampai dua minggu | Hari 16 |

### Keputusan 1: tanaman yang akur 🔨

Seperti kebun sungguhan, beberapa tanaman membantu yang **tepat di kiri dan kanannya**, asal jenisnya berbeda.

| Tanaman | Untuk tetangganya | Kenapa masuk akal |
|---|---|---|
| **Radish** dan **moonbean** | Sekitar seperlima lebih cepat matang, paling sedikit sehari | Lobak menggemburkan tanah, kacang menyuburkannya |
| **Lettuce** | Tanahnya tetap basah sampai besok | Daunnya lebar dan meneduhkan |
| **Tulip** | Peluang bintangnya naik | Bunganya memanggil lebah |
| **Cauliflower** | Tiga berdampingan bisa menjadi raksasa ✅ | Seperti sekarang |
| **Potato**, **sea pea** | Tidak memberi, hanya menerima | Pengisi yang aman |

**Cara melihatnya:** saat memegang benih, bak yang akan terbantu bergetar pelan, dan garis kecil menghubungkan keduanya. Tidak ada tabel yang harus dihafal. Marisol mengatakannya satu per satu.

**Sudah dihitung, seluruh 5.764.801 susunan delapan bak:**

| | Sekarang | Usulan |
|---|---|---|
| Susunan terbaik | Delapan kembang kol | Moonbean, lettuce, tulip berselang-seling |
| Untungnya di atas satu jenis saja | 0% | 6% |
| Susunan yang mencapai 90% dari yang terbaik | 28 ribu | **291 ribu** |
| Campuran benih berbeda di antaranya | 327 | **974** |

Jadi **menanam sembarangan rata-rata sudah mendapat 84% dari yang terbaik, dan berpikir memberi sisanya**. Yang paling buruk, delapan radish, tetap mendapat 58%. Tidak ada tanaman yang tidak berguna: masing-masing muncul di 45 sampai 97% susunan yang bagus. Yang belum masuk hitungan: pearlberry, mesin, tenaga, dan pasar yang jenuh.

### Keputusan 2: kompos 🔨

Sudah dirancang di [FARM.md](FARM.md), 4: **bintang, cepat, atau basah dua hari**, satu tiap bak. Dibuat dari kelp, sisa ikan, dan daun. **Jadi rumput laut akhirnya selalu berguna.**

### Keputusan 3: bermalam di mana 🔨

**Ini yang tidak bisa dilakukan ladang Stardew.** Tiap tempat memberi satu hal kecil keesokan paginya, kepada rakitmu.

| Bermalam di | Paginya | Untuk siapa |
|---|---|---|
| **Lantern Harbor** | Tamu datang lebih awal ke mejamu | Cook, Trader |
| **Fernwick** | Embun hutan: dua bak kering tersiram sendiri | Grower |
| **Gullrest** | Burung meninggalkan satu benih, kadang benih misteri | Grower |
| **Breakwater** | Arus dalam: jaring dan perangkap terisi lebih baik | Angler |
| **Shell Islet** | Sesuatu tersangkut di bawah rakit | Yang suka memperbaiki |
| **Laut terbuka** | Tenang, dan sesekali cahaya di air | Slow Mornings |

- Nilainya kecil, sekitar 5% dari sehari. **Tidak pernah wajib**, dan tidur di pelabuhan tidak pernah salah.
- Tidak ada tempat yang merugikan tanaman. Tidak ada air asin yang merusak.
- **Peta laut menunjukkannya** dengan satu gambar kecil di tiap tempat yang sudah pernah dicoba.
- Yang harus dicek saat dibangun: kapal yang ditinggal tidur di jalan sekarang meneruskan perjalanannya.

### Keputusan 4: tempat dan tetangganya 🔨

**Ditahan.** Ardy menolak bonus antartetangga karena terasa seperti template (24 Desember 2026). Jangan dibangun.

Tujuh hal bisa mengisi satu tempat di geladak rakit. Sepuluh pasangan saling membantu. **Paling banyak satu bantuan tiap tempat**, jadi tidak perlu menghitung.

| Pasangan | Yang terjadi, dan terlihat |
|---|---|
| **Field + Coop** | Kompos gratis: satu bak tiap pagi |
| **Field + Table** | Tamu memetik salad sendiri: satu tamu lagi |
| **Field + Cargo** | Panen berbintang disimpan dingin dan dibayar penuh, juga saat pasar jenuh |
| **Orchard + Coop** | Hewan tidur di bawah pohon: hatinya naik lebih cepat |
| **Orchard + Cargo** | Satu peti buah siap tiap minggu |
| **Coop + Fish deck** | Sisa ikan jadi pakan |
| **Fish deck + Table** | Hidangan ikan hari ini dibayar lebih |
| **Fish deck + Mending** | Jaring diperbaiki sendiri: satu perangkap lagi |
| **Table + Mending** | Tamu membawa barang rusak dari rumahnya |
| **Mending + Cargo** | Barang perbaikan dikemas: pembeli jauh membayar lebih |

**Diperiksa:** dari 117.649 susunan enam tempat, 92,5% punya sedikitnya satu pasangan yang membantu dan 8,5% membuat semuanya terbantu. Enam dari tujuh jenis muncul sama seringnya di susunan sempurna itu (65 sampai 66%). Orchard lebih jarang (48%), dan itu wajar: pohon adalah pilihan untuk yang malas mengurus.

### Keputusan 5: tiga tingkat, dan tingkat ketiga memilih 🔨

Sama dengan aturan ruangan ([DESIGN.md](DESIGN.md), 7.5), jadi pemain tidak belajar aturan baru.

| Tempat | Tingkat 1 | Tingkat 2 | Tingkat 3, pilih satu |
|---|---|---|---|
| **Field** | Delapan bak ✅ | **Bak dalam**: tetap basah dua hari | **Teralis** (empat tanaman rambat di atas) atau **Bak pamer** (bintang dan raksasa lebih sering) |
| **Orchard** | Dua pohon kecil | Pohon dewasa, ada ayunan | **Buah tiap hari** atau **Lebah dan madu** |
| **Coop** | Seekor ✅ | Dua ekor | **Kandang hangat** (hati lebih cepat) atau **Kandang luas** (seekor lagi) |
| **Fish deck** | Dua perangkap | Rak asap | **Jaring malam** atau **Kolam simpan** (ikan tetap segar sampai harinya) |
| **Table** | Satu tamu | Dua tamu, atap kain | **Meja panjang** (tiga tamu) atau **Meja istimewa** (satu tamu, satu pesanan mahal) |
| **Mending** | Satu barang dalam dua hari | Dua barang | **Mata teliti** (kisah barangnya) atau **Tangan cepat** (sehari jadi) |
| **Cargo** | Satu pesanan jauh | Dua pesanan, bendera | **Pelanggan tetap** atau **Barang langka** |

- **Tiap tingkat terlihat dari jauh.** Teralis tinggi dan hijau; meja panjang punya lampu gantung.
- **Memilih yang lain di tingkat 3 gratis** di Tobi, jadi semalam.
- **Harga dan bahan:** tingkat 2 seharga satu sampai tiga hari kerja, tingkat 3 tiga sampai enam ([FARM.md](FARM.md), 8). Tingkat 2 memakai Good log dari kapak tembaga; tingkat 3 memakai tembaga dan kaca. Dengan begitu ladang ikut dalam putaran [BACKBONE.md](BACKBONE.md), dan tidak punya bahan khusus sendiri.
- **Penyiram otomatis bukan pilihan tingkat 3.** Semua orang akan mengambilnya. Ia dijual terpisah, seperti rancangan [FARM.md](FARM.md), 6, sebelum pekerjaan pagi terlalu lama.

## 4. Dari kecil sampai besar

| Sekitar hari | Yang terjadi | Tempat |
|---|---|---|
| 1 | Rakit rongsokan Kakek, dibersihkan sedikit tiap hari ✅ | 0 |
| 5 | Ladang pertama ✅ | 1 |
| 6–8 | Tanaman yang akur, kompos | 1 |
| 9–10 | Kandang ✅, tempat ketiga diisi bebas | 3 |
| 16 | Tingkat 2 yang pertama | 3 |
| 19 | **Garis air terbuka** dengan kait tembaga: apa yang selama ini menggantung di bawah rakit? | 3 + 1 |
| 28 | Rakit kedua | 6 + 2 |
| 35–45 | Tingkat 3 yang pertama | 6 + 2 |
| Musim panas | **Kebun bawah air** | 6 + 2 + 2 |
| 55 | Rakit ketiga, yang terakhir | **9 + 3 + 3** |

- **Garis air**, satu tiap bagian rakit: tambak garam, tanaman apung, atau perangkap besar.
- **Bawah air**, satu tiap bagian rakit: tiram, rumput laut, berang-berang, atau manatee.
- **Ladangnya bertambah ke bawah, bukan hanya ke samping.** Kamera turun saat dibuka, dan airnya dilukis seperti percobaan 2a+f. Lapisan ini menunggu penilaian Ardy atas percobaan itu.
- **Kerja paginya tetap wajar.** Dengan angka di [FARM.md](FARM.md), 6, enam tempat sekitar dua setengah menit dari dua belas menit sehari.

## 5. Menyusun dan menghias

**Menyusun** 🔨, memakai layar Arrange yang sudah ada ✅:
1. Tekan Arrange, dan rakit terlihat seluruhnya bersama kapal.
2. Seret satu tempat ke tempat lain. Tanaman, hewan, dan hiasannya ikut.
3. Tetangga yang cocok tersambung oleh tali lampu kecil.
4. **Gratis, langsung jadi, dan bisa dibatalkan.** Stardew juga gratis, tetapi harus ke toko dulu.
5. **Dua susunan bisa disimpan**, misalnya "musim panen" dan "hari pasar".

**Menghias**, terpisah dari kekuatan seperti aturan di [CUSTOMIZE.md](CUSTOMIZE.md):

| Bagian | Pilihan pertama |
|---|---|
| **Bak** | Kayu ✅, papan kapal lama, batu, keramik biru |
| **Pagar** | Tali, kayu putih, anyaman, bunga |
| **Lantai** | Papan ✅, papan dicat, batu pijak, rumput |
| **Papan nama** | Nama ladangmu, ditulis tangan |
| **The Straw Sailor** | Orang-orangan yang memakai baju lamamu. Camar duduk di atasnya dan kadang meninggalkan sesuatu. Tidak mengusir siapa pun |
| **Atap** | Lampu gantung ✅, kain, sulur |

**Ladang yang mengingat:** panen raksasa pertama meninggalkan pita di papan nama, juara festival mendapat pasaknya, dan pohon pertama mencatat tinggi tiap musim. Dua ladang yang berumur sama tidak pernah sama rupanya.

## 6. Dua ladang di hari 40

| | Rani | Bayu |
|---|---|---|
| **Rakit, dari kapal** | Field, Coop, Orchard, Coop, Field, Table | Fish deck, Mending, Cargo, Field, Table, Fish deck |
| **Yang saling membantu** | Kompos dari dua kandang, pohon meneduhkan keduanya | Jaring selalu utuh, tamu membawa jam rusak, salad di meja |
| **Bermalam** | Gullrest, demi benih | Breakwater, demi arus |
| **Dari jauh** | Hijau, teralis tinggi, ayam di tangga | Jaring, bendera, asap, lampu meja |

Keduanya punya enam tempat yang sama. **Keenamnya saling membantu di dua rumah yang sangat berbeda.**

## 7. Nilainya, jujur

Pendapat, bukan pengukuran.

| | Stardew | Sekarang | Setelah ini |
|---|---|---|---|
| Letak berarti | 7 | 2 | 9 |
| Peningkatan | 9 | 2 | 8 |
| Memindahkan dan mencoba | 6 | 1 | 9 |
| Menghias | 9 | 5 | 8 |
| Terasa milik sendiri | 9 | 5 | 10 |
| Bisa dibaca di HP | 6 | 7 | 8 |
| Puas karena luas | 10 | 2 | 4 |
| Isi: tanaman, pohon, hewan | 10 | 3 | 5 |
| **Keseluruhan** | **8,5** | **3,5** | **8** |

- **Yang melewati Stardew:** letak, mencoba susunan, rasa memiliki, dan ladang yang ikut berlayar.
- **Yang tidak akan menyamai:** kepuasan melihat ratusan petak, dan jumlah tanamannya. Itu harga dari memilih rumah di atas laut.

## 8. Yang bisa salah, dan penjaganya

| Risiko | Penjaganya |
|---|---|
| Tempat yang sedikit terasa pelit | Tempat baru datang di hari 5, 9, 19, 28. Menukar selalu gratis |
| Terlalu banyak yang harus dipikirkan | Semua bantuan hanya bonus kecil. Menanam sembarangan rata-rata mendapat 84% |
| Pemain mencari jawaban di internet | Jawaban terbaiknya hanya 6% di atas ladang satu jenis yang terbaik |
| Tetangga tidak terlihat | Selalu tergambar: tali lampu, ayam di ladang, tamu memetik. Tidak ada bonus yang diam-diam |
| Rakit terlalu panjang di HP | Paling banyak tiga bagian. Arrange menunjukkan semuanya |
| Terasa pekerjaan | Pekerjaan rutin paling banyak 35% dari sehari |

**Lulus kalau** pemain memindahkan sesuatu tanpa disuruh, dan bisa menjelaskan alasannya.

## 9. Kapan dibangun

Masuk ke urutan [VARIETY.md](VARIETY.md), 11:

| Langkah | Bagian ladangnya |
|---|---|
| **c. Tumbuh** | Tanaman yang akur, kompos, bintang, tempat bisa ditukar |
| **d. Putaran 2** | Tujuh jenis tempat, sepuluh pasangan, tingkat 2, bermalam, garis air |
| **e. Impian** | Bak, pagar, papan nama, The Straw Sailor |
| **i. Musim panas** | Tingkat 3, bawah air, rakit ketiga |

**Di langkah c cukup satu ladang.** Kalau memilih tetangga di delapan bak itu tidak seru, sepuluh pasangan di rakit juga tidak akan seru.

## 10. Menunggu keputusan Ardy ❓

1. Tanaman yang akur dan bermalam di mana: dua ide baru ini cocok?
2. Rakit paling banyak tiga bagian, lalu bertambah ke bawah. Setuju?

## Sumber tentang Stardew

[Crops](https://stardewvalleywiki.com/Crops) · [Fertilizer](https://stardewvalleywiki.com/Fertilizer) · [Sprinklers](https://stardewvalleywiki.com/Crafting#Sprinklers) · [Scarecrow](https://stardewvalleywiki.com/Scarecrow) · [Bee House](https://stardewvalleywiki.com/Bee_House) · [Greenhouse](https://stardewvalleywiki.com/Greenhouse) · [Carpenter's Shop](https://stardewvalleywiki.com/Carpenter%27s_Shop) · [Farmhouse](https://stardewvalleywiki.com/Farmhouse). Dibaca 24 Desember 2026.
