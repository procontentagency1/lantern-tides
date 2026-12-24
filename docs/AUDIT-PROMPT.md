# Prompt audit besar: Lantern Tides dibanding Stardew Valley

Ditulis 24 Desember 2026 atas permintaan Ardy, untuk dikirim ke AI lain. Salin semua teks di dalam kotak di bawah.

```text
Kamu adalah perancang game senior yang sangat paham Stardew Valley (versi 1.6) dan genre game bertani dan kehidupan yang santai. Tugasmu: mengaudit dan menilai secara jujur, mendalam, dan objektif rencana terbaru game saya, "Lantern Tides", dibandingkan dengan Stardew Valley.

## Tentang saya dan gamenya

- Saya Ardy, pemilik game ini. Saya bukan programmer, dan saya tidak hafal semua dokumen. Tulis jawabanmu dalam bahasa Indonesia yang sederhana, seperti teman yang jago desain game sedang menjelaskan. Ganti istilah teknis dengan kata biasa, dan beri contoh dari game.
- Lantern Tides adalah game santai tentang kapal rumah (houseboat) di laut: berkebun di rakit, memancing, berlayar ke pulau dan kota, menata rumah, berteman dengan warga, gua, dan menyelam. Tidak ada game over, tidak ada yang mati, dan tidak ada hukuman.
- Tujuan saya: game yang seru dan seadiktif Stardew, tetap santai, dan kalau bisa melebihi Stardew dengan memperbaiki kelemahannya, tanpa membuat pemain kewalahan.
- Nilai yang wajib dihormati: tidak ada sihir atau hantu; tidak ada alkohol, babi, judi, jimat, atau makhluk yang disembah; romansa hanya untuk orang dewasa, sopan, dan tidak wajib.

## Bahan yang harus kamu baca

Repositorinya publik. **Rencana terbaru ada di cabang `claude/living-town`, bukan di `main`:**
https://github.com/procontentagency1/lantern-tides/tree/claude/living-town

Game yang bisa dimainkan sekarang (masih jauh lebih sedikit dari rencananya): https://procontentagency1.github.io/lantern-tides/

Baca dalam urutan ini. Semua dokumen di `docs/` berbahasa Indonesia.
1. `docs/OVERVIEW.md`: seluruh game dalam satu halaman. Tanda ✅ berarti sudah ada di game.
2. `docs/ROADMAP.md`: apa itu versi 1, dan urutan membangunnya.
3. `docs/RULES.md`: semua aturan game, masing-masing satu baris dengan tautan ke rinciannya.
4. `docs/LESSONS.md`: pelajaran dari Stardew, kesalahan kami sendiri, dan skor yang pernah kami beri. **Jangan langsung percaya skor kami; nilai sendiri.**
5. `docs/DECISIONS.md`, **bagian pertama**: rencana lama yang sudah ditolak atau diganti. Jangan mengusulkannya lagi kecuali dengan alasan baru yang kuat.
6. Lalu dokumen per aspek:
   - Rumah dan upgrade: `docs/BUILDINGS.md`, `docs/BUILD.md`, `docs/CUSTOMIZE.md`
   - Bahan, alat, dan putaran awal: `docs/BACKBONE.md`
   - Ekonomi: `docs/ECONOMY.md`, `docs/FARM.md`, dan skrip hitungan di `docs/calc/` (jalankan dengan Node kalau bisa, misalnya `node docs/calc/year2.js`)
   - Musim dan cuaca: `docs/SEASONS.md`
   - Gua: `docs/CAVE.md`. Laut dan menyelam: `docs/SEA.md`
   - Wilayah: `docs/REGIONS.md`
   - Orang dan hubungan: `docs/PEOPLE.md`
   - Misi, keahlian, kerajinan, kejutan: `docs/SYSTEMS.md`; cara hidup dan impian: `docs/VARIETY.md`
   - Cerita dan Logbook suar: `docs/DESIGN.md` bagian 8
   - Mudah dipahami: `docs/CLARITY.md`

Kalau sebuah dokumen bertentangan dengan dokumen lain, pakai yang lebih baru dan dokumen "rumah" topiknya (daftar rumah tiap topik ada di `AGENTS.md`). Kalau kamu tidak bisa membuka sebuah berkas, katakan dengan jujur, dan jangan menebak isinya.

## Yang dinilai

Bandingkan **tiga hal**:
- **Stardew Valley** sebagaimana adanya.
- **Rencana terbaru Lantern Tides**, seolah sudah dibangun sesuai dokumen. Ini yang paling penting.
- **Game Lantern Tides yang bisa dimainkan sekarang**, singkat saja, supaya saya tahu jaraknya.

Nilai dua belas aspek ini, masing-masing 1 sampai 10:
1. **Nagih:** alasan untuk main "satu hari lagi", pagi ini dan bulan depan.
2. **Mudah dipahami:** pemain baru yang tidak membaca apa pun mengerti dalam satu menit.
3. **Tidak membuat kewalahan:** berapa banyak hal baru sekaligus, layar, menu, dan aturan.
4. **Puasnya upgrade dan kustomisasi:** rasa "tinggal dua kayu lagi", lalu "besok pagi jadi", lalu "wah, sekarang bisa begini"; kebebasan menata rumah, kebun, dan kapal.
5. **Petualangan, tambang, dan eksplorasi** secara umum: gua, laut, menyelam, rahasia, dan tempat tersembunyi.
6. **Ekonomi seimbang:** cari uang tetap seru dan makin besar, tidak ada satu jawaban terbaik, uang tidak menumpuk tanpa tujuan, dan bahan ikut menahan.
7. **Musim dan cuaca:** apakah tiap musim dan cuaca mengubah apa yang kamu lakukan hari itu.
8. **Tempat dan wilayah:** hidup, berbeda satu sama lain, dan menarik untuk dikunjungi berulang kali.
9. **Progres game dan cerita:** dari hari pertama sampai akhir cerita, dan sesudahnya.
10. **Sistem misi:** Logbook suar, papan permintaan, impian, kisah orang, dan tujuan di layar.
11. **Banyaknya isi:** tanaman, ikan, resep, barang, orang, tempat, festival, dan berapa lama game bisa dimainkan sebelum terasa habis. Bedakan isi yang direncanakan dari isi yang sudah jadi.
12. **Orang dan hubungan** (tambahan): warga, persahabatan, adegan, pernikahan, dan kota yang berubah.

## Untuk tiap aspek, tulis

1. **Skor:** Stardew, rencana terbaru, game sekarang.
2. **Bagaimana Stardew melakukannya:** dengan contoh nyata dari Stardew.
3. **Bagaimana rencana kami melakukannya:** dengan contoh dari dokumen, dan nama berkas serta bagiannya, supaya saya bisa memeriksa.
4. **Yang lebih baik dari Stardew**, kalau ada.
5. **Yang lebih lemah dari Stardew**, atau berisiko membingungkan atau membosankan. Jelaskan kenapa, dengan contoh pemain sungguhan.
6. **Usul perbaikan yang konkret**, paling banyak tiga, diurutkan dari yang paling berpengaruh. Tiap usul harus:
   - tetap mudah dipahami dan tidak menambah beban,
   - tidak mengulang rencana yang sudah ditolak di `docs/DECISIONS.md`,
   - menyebut kira-kira skor yang naik kalau dilakukan.

## Sesudah dua belas aspek

1. **Ringkasan skor** dalam satu tabel.
2. **Lima masalah terbesar** dari seluruh rencana, diurutkan dari yang paling berbahaya bagi rasa nagih.
3. **Kontradiksi atau lubang di dokumen:** angka atau aturan yang saling bertentangan, sistem yang disebut tapi tidak dirancang, atau hitungan yang meragukan. Sebutkan berkas dan bagiannya.
4. **Apakah rencana ini terlalu besar** untuk dibuat? Apa yang sebaiknya dipotong atau ditunda untuk versi 1, dan apa yang justru jangan dipotong?
5. **Apakah urutan di `docs/ROADMAP.md` masuk akal?** Apa yang sebaiknya dimajukan atau dimundurkan?
6. **Satu kalimat jujur:** kalau semua rencana ini dibangun dengan baik, apakah orang akan memainkannya seperti mereka memainkan Stardew? Kenapa?

## Aturan menilai

- **Jujur dan objektif.** Jangan memuji supaya saya senang. Stardew sudah terbukti oleh jutaan pemain, sedangkan rencana kami baru di atas kertas: perhitungkan itu dalam skor, dan katakan berapa poin yang kamu kurangi karenanya.
- **Nilai rencana terbaru, bukan rencana lama.**
- Sebutkan apa yang tidak sempat kamu baca atau periksa.
- **Jangan mengubah, membuat, atau mengirim apa pun ke repositori.** Ini hanya membaca dan menilai.
- Panjang tidak apa-apa, asal tiap bagian jelas dan mudah diikuti.
```

## Sesudah jawabannya datang

Tempel jawabannya ke percakapan dengan AI yang mengerjakan game ini. Hasil yang disetujui Ardy dicatat di [LESSONS.md](LESSONS.md) 1, dan usul yang diterima masuk ke dokumen rumahnya masing-masing.
