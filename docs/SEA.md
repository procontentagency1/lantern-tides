# Laut: apa saja yang didapat, dan keseimbangannya

**Rumah topik ini: semua yang didapat dari laut, termasuk menyelam.** Permintaan Ardy, 24 Desember 2026: *"rapikan dan dibuat balanced aspek resource bawah laut biar dapat apa aja. Jangan sampai gamenya jadi tidak balance lagi."* **Disetujui Ardy, 24 Desember 2026.** Belum ada yang dibangun; angkanya dinilai lagi saat dimainkan. Hitungannya: `node docs/calc/dive.js`.

## 1. Pembagian besar

**Tiap tempat punya keluarganya sendiri, supaya tidak saling menggeser:**

| Dari mana | Keluarganya |
|---|---|
| **Gua** ([CAVE.md](CAVE.md)) | Batu, batu bara, bijih logam, dan permata |
| **Laut** | Ikan, kerang, tiram, mutiara, karang, kaca laut, kayu hanyut, dan besi tua dari bangkai |
| **Rakit dan kapal** | Tanaman, hewan, dan olahan |

- **Laut tidak pernah memberi bijih logam atau permata.** Itu tugas gua.
- **Ikan hanya dari pancing**, termasuk dari Teacup. Aturan lima ikan segar sehari tetap berlaku ([FARM.md](FARM.md) 3).

## 2. Semua sumber di laut

| Sumber | Yang didapat | Yang hanya ada di sini | Batasnya |
|---|---|---|---|
| **Memancing** ✅ | Ikan | Ikan | Tenaga, lima segar per jenis |
| **Mengait barang hanyut** ✅ | Kayu hanyut, kelp, besi tua, kaca laut | Kayu hanyut | Barang baru tiap malam |
| **Pantai dan bangkai, Shell Islet** ✅ | Kaca laut, besi tua, kerang | Kolam batu saat air surut | Air surut ([SEASONS.md](SEASONS.md) 3) |
| **Bawah rakit** | Kelp, kerang, tiram yang ditanam di tali | Panen laut tiap hari tanpa menyelam | Jumlah tali |
| **Titik selam dangkal** | Lihat bagian 3 | Potongan karang, tiram liar | Sekitar 10 ambilan per titik per hari |
| **Titik selam dalam**, dengan Teacup | Lihat bagian 3, dan ikan laut dalam lewat pancing | Barang rusak untuk diperbaiki, ikan laut dalam | Sekitar 8 ambilan per titik per hari |
| **Ruang laut** | Telur ikan, mutiara dari kebun karang | Ikan yang beranak | Tingkat bangunannya ([BUILDINGS.md](BUILDINGS.md) 5) |
| **The Deep** | Perak, dan temuan langka ([CAVE.md](CAVE.md) 7b) | Perak | Lampu Teacup |

## 3. Isi titik selam

**Tiap ambilan memakai 3 tenaga.** Tidak ada meteran napas ([DESIGN.md](DESIGN.md) 4).

**Dangkal**, mulai musim panas:

| Temuan | Seberapa sering | Harga | Gunanya selain dijual |
|---|---|---|---|
| Kelp ✅ | 30% | 5 | Pakan, kompos, tali |
| Clam ✅ | 25% | 20 | Chowder ✅, hadiah |
| Coral cutting | 15% | 15 | Kebun karang di ruang laut, taman bawah rakit |
| Crab | 12% | 25 | Masakan, hadiah. Juga dari perangkap kepiting ([SYSTEMS.md](SYSTEMS.md) 4) |
| **Oyster** (baru) | 13% | 30 | **Kadang berisi mutiara** (1 dari 8). Bibit tiram untuk tali bawah rakit |
| Sea glass ✅ | 5% | 30 | Rumah kaca, ruang laut, lampu |

**Dalam**, dengan Teacup, sekitar hari 65 (hari kedua musim dingin; yang rajin mendapatnya di musim gugur):

| Temuan | Seberapa sering | Harga | Gunanya selain dijual |
|---|---|---|---|
| Oyster | 25% | 30 | Sama dengan di atas |
| Scrap metal ✅ | 25% | 12 | Empat menjadi satu tembaga di Tobi |
| Old thing to mend | 20% | 60 | Diperbaiki di bengkel, lalu dijual, dipajang, atau dikembalikan ke pemiliknya ([VARIETY.md](VARIETY.md) 2, Mender) |
| Coral cutting | 20% | 15 | Sama dengan di atas |
| Sea glass ✅ | 10% | 30 | Sama dengan di atas |

**Juga, tidak dihitung sebagai barang:** satu cerita kecil di tiap titik (botol, catatan Kakek, bangkai dengan nama) dan makhluk yang hanya dilihat lalu dicatat di Logbook.

- **Barang baru hanya satu: tiram.** Kepiting, mutiara, karang, dan barang rusak sudah direncanakan di dokumen lain. Semuanya nama yang dikenal.
- **Kuda laut, penyu, dan gurita bukan barang.** Mereka teman laut yang ikut Teacup ([DESIGN.md](DESIGN.md) 4), jadi di titik selam mereka ditemui, bukan ditangkap.

### Dicocokkan dengan rencana sebelumnya

Diperiksa 24 Desember 2026 atas pertanyaan Ardy: apakah ini membatalkan rencana lama? **Tidak; ia mengisi yang dulu masih kosong.** Yang tetap: ikan hanya dari pancing, Teacup dengan senjata dan teman laut, The Deep, kebun bawah rakit, kebun karang dan berang-berang yang membawa mutiara, dan bangkai yang tidak boleh menjadi keran besi ([BACKBONE.md](BACKBONE.md) 8). Tiga perbedaan kecil, sudah diselaraskan:
1. Rencana lama: menyelam memberi mutiara langsung. Sekarang mutiara ditemukan **di dalam tiram**, seperti di dunia nyata.
2. Usul pertama saya mengganti kepiting dengan udang. **Ditarik:** kepiting sudah ada di rencana (perangkap kepiting, celah penuh kepiting di Breakwater).
3. Kuda laut di daftar menyelam lama sekarang menjadi teman laut, bukan barang.
- **Tiap barang punya sedikitnya dua guna selain dijual** ([BUILDINGS.md](BUILDINGS.md) 6b).

## 4. Supaya seimbang

**Aturan dasarnya: koin per tenaga dari menyelam sama dengan memancing.** Keduanya memakai tenaga yang sama, jadi pendapatan setahun tidak berubah. Yang berbeda hanya apa yang kamu bawa pulang.

| | Koin per kunjungan | Tenaga | Koin per tenaga |
|---|---|---|---|
| Titik dangkal | 212 | 30 | 7,1 |
| Titik dalam | 291 | 24 | 12,1 |
| Memancing, joran lama ([FARM.md](FARM.md) 3) | – | – | 3,8 sampai 6,3 |
| Memancing, joran Pell di laut malam | – | – | sampai sekitar 12 |

- **Dangkal setara memancing biasa, dalam setara memancing terbaik.** Yang dalam datang jauh lebih lambat dan butuh Teacup.
- **Mutiara:** sekitar satu tiap enam kunjungan dangkal, dan satu tiap empat kunjungan dalam. Cukup jarang untuk tetap menggembirakan.
- **Kaca laut, bahan yang paling ketat:** penyelam setiap hari tidak pernah menunggu kaca, dan semua bangunannya selesai sekitar hari 106, bukan 118. Hadiahnya sama dengan penambang yang rajin. Yang tidak menyelam tetap menyelesaikan semuanya.
- **Besi tua dari bangkai dalam:** sekitar dua per kunjungan, jadi setengah tembaga. Tembaga tetap terutama dari gua.
- **Titik yang sama paling banyak sekitar 10 ambilan sehari.** Mau lebih, berlayar ke titik lain. Jadi menyelam ikut membuat berlayar berarti.
- **Bawah rakit tetap berguna:** menyelam memberi sedikit kelp dan kerang, tetapi panen tiap hari dari tali tanpa memakai tenaga tetap lebih mudah.

## 5. Yang belum pasti

- Angkanya dari hitungan, bukan permainan. Seru atau tidaknya menyelam baru terbukti di HP.
- Hari pertama menyelam ditentukan saat kalender musim panas ditulis.
