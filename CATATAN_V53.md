# v53 — PREMIUM KIDS GAME
`src/v53_premium.js` (dimuat paling akhir) + patch font di `build.cjs`.
- Latar kertas putih prosedural (serat, titik, vinyet) di menu & semua level.
- Font Fredoka tertanam (data-URI), teks tombol putih + outline cokelat (OTX).
- Kamus teks gaya game anak (menu, MISI SERU / TIPS KUCING, bedah hewan, pesan menang/gagal), nama dunia & judul misi ramah anak.
- Splash "MISI BARU!" tiap level; strip RUMUS diganti gelembung tips kucing (+ petunjuk saat salah).
- Modul "cocokkan" -> seret balon ke kartu (bukan ketuk pasangan).
- Dibuang: teks LEVEL/label mapel/panah lama di v39.
Build: `node build.cjs` lalu `node serve.cjs`.

## v54 — Kucing pendamping + menu lama dihapus
- `src/v54_cat.js`: satu kucing aktor di semua level (lari masuk, melambai, bicara lewat gelembung, mendampingi & menunjuk jari saat menyentuh/menyeret, loncat saat ada kemajuan, geleng+keringat saat salah, tada saat menang, membacakan instruksi saat diam lama). Kucing-kucing lama disembunyikan saat bermain.
- Latar biru/laut lama & aset (bgbiru.jpg, ocean_bg.webp, zip ikon) dihapus; path gambar jadi relatif (jalan juga via file://).

## v55 — LAB SERU: 8 eksperimen baru + layout game
`src/v55_lab.js` — 24 level baru di depan kelas LAB SERU (8 eksperimen x 3 tingkat), semua landscape 800x450 & dimainkan dengan seret/tahan/lepas:
Pelangi dari Prisma, Daur Air, Roket Balon, Pancing Magnet, Ayunan Lonceng, Es Mencair, Main Bayangan, Kebun Ajaib.
Mode TK `frame` (isi kotak), `pattern` (seret bentuk), `crank` (putar engkol), `reveal` (gosok kartu) ditulis ulang landscape penuh (sebelumnya panggung potret + kartu samping ala web).
Judul kecil & garis progres bergaya web di atas stage dihapus (v39). Semua 24 level baru lolos uji menang otomatis.

## v56 — SIMULASI SAINS ala PhET (ditulis ulang)
`src/v56_sim.js` — 5 simulasi x 3 misi = 15 level di depan kelas LAB SERU. Semua grafis vektor (tanpa emoji).
Toolkit UI bersama: slider bertanda skala, centang, tombol planet bergambar, kontrol waktu (jeda / langkah / gerak lambat / ulang), pita data, bar energi, grafik, alat ukur.
1. Meriam Parabola — sudut, kecepatan, 4 planet, hambatan udara, garis bantu, vektor kecepatan, busur derajat, skala otomatis, jejak pembanding.
2. Lab Ayunan — panjang tali, massa, gesekan, planet; penggaris, busur derajat, grafik sudut-waktu, bar energi KE/PE/panas, periode & frekuensi terukur.
3. Gas & Tekanan — suhu, jumlah partikel (pompa), volume (seret tutup), manometer, termometer, histogram kecepatan; tekanan = kinetik (P ~ N T / V); tutup bisa terlepas.
4. Skate Park Energi — 3 lintasan, massa, gesekan, planet, grid tinggi, speedometer, bar energi PE/KE/panas/total. Kucing = skater.
5. Massa Jenis & Apung — 4 balok bertekstur, 4 cairan, ukuran, rongga (kapal), gaya berat/apung, tabung berskala liter.
Semua 15 level lolos uji menang otomatis (input sentuh nyata); 1.502 level di semua kelas lolos uji mulai+gambar tanpa error.
Perbaikan lain: kucing lama (sprite, bayangan, bola mainan) tidak digambar saat main; kucing v54 bisa menentukan posisi/ukuran per simulasi (catHome/catH).

## v57 — Tipografi (bukan lagi "satu font untuk semua")
- Dua font tertanam (SIL OFL, lisensi di folder fonts/): **Lilita One** (judul, tombol, angka besar, pita data, banner misi) dan **Nunito ExtraBold** (label & isi).
- Teks judul/tombol (OTX) digambar berlapis: outline cokelat tebal, bibir 3D di bawah, gradasi isi, sedikit letter-spacing.
- Soal & instruksi level (hdr24) jadi judul bergaya game + pil putih; banner misi di simulasi memakai font judul.
- Splash "MISI BARU!" kini menampilkan tujuan level, bukan nama modul. Kata pujian di layar menang berwarna emas bergaya game.
- Kucing di simulasi tidak lagi berdiri di atas panel kontrol.

## Variasi level LAB SERU
- Tiga tingkat dari 13 eksperimen kini diselang-seling, jadi tiap tingkat menampilkan semua mekanisme sebelum mengulang topik.
- Urutan dan isi 56 level eksperimen lama tetap dipertahankan setelah level-level baru.

## v57 (lanjutan) — Materi disinkronkan kembali ke LV
- Audit folder `EDUCATCHGAMES_v57_TIPOGRAFI`: `src/materi_data.js` + `data/levels/*.json` hasil
  `tools/enrich_materi.cjs` lama hanya memakai 5 band (`tk, sd1, sd2, smp, sma`) — SD 1=2=3,
  SD 4=5=6, SMP 7=8=9, SMA 10=11=12 identik, dan 1382/1400 topiknya berbeda dari `LV` di
  `base/index_base.html` (rumus/tips level jadi tidak nyambung dengan judul level).
- `tools/sync_materi_from_lv.cjs` (baru): `LV` dijadikan satu-satunya sumber topik (`s/t`)
  + hint (`h`) + penjelasan (`e`). `materi_data.js` ditulis ulang darinya (r/i = hint LV,
  kecuali 18 baris lama yang topiknya sudah sama persis). Setelah sync: mismatch MATERI vs LV = 0,
  tidak ada lagi kelas bertopik identik. `index.html` dibangun ulang (`node build.cjs`).
- `tools/enrich_materi.cjs` sekarang diguard: hanya jalan dengan `--force`.
- Belum diperbaiki (perlu regenerasi soal per topik, bukan sekadar label): modul `calc/pour/cut/wipe`
  yang berotasi untuk semua mapel (576/640 soal `calc` di LV mentah adalah angka untuk mapel
  non-Matematika), dan daftar topik Fisika/Kimia/Biologi SMA yang sama untuk 3 mapel di LV.
  Di `src/` ada 31 file lama (v3–v23, `v47_sprites.js`, dll.) yang tidak ikut `build.cjs`.

## v57 (lanjutan 2) — Soal diregenerasi per topik & remap paritas dimatikan
- `tools/perbaiki_lv.py`: LV ditulis ulang — modul+soal per level mengikuti (mapel, topik, jenjang),
  bukan rotasi mode. Matematika numerik per topik (pecahan/persen/peluang/persamaan/turunan/…),
  mapel lain soal kata sesuai topik (bank per kata kunci), TK mainan motorik (count/sort/wipe).
  Hasil: soal hitung di mapel non-Matematika 576 → 0; fallback soal generik 0/1400.
- Topik SMA Fisika/Kimia/Biologi kini beda per mapel (10+10+10 per kelas, tumpang-tindih 0);
  topik TK B pada 7 mapel yang dulu sama persis dengan TK A kini beda semua (tumpang-tindih 0).
- Remap paritas di base dimatikan: cabang SCI→eksperimen generik pada loop pertama, dan loop
  pemetaan per-subject-paritas v6/v7/v8 (yang menimpa modul & topik berdasar nomor urut).
  Remap yang selaras-konfigurasi dipertahankan (count→rain/claw, sort→belt, pour→liq, cut→slice,
  body per kata kunci organ). Router v24 dimatikan; router v25 kini hanya kata-kunci
  (paritas story/dia/compose/mix/tim dan default civic/healthlab/robot/anggaran dibuang);
  v35 tidak lagi menimpa judul jadi "Bengkel angka".
- `tools/sync_materi_from_lv.cjs` kini juga menyalin modul/konfigurasi/prompt LV ke data/levels.
- Beres-beres: 31 src yatim → `src/_arsip_tidak_dipakai/` (+README), font fredoka/comicneue yang
  tidak diembed build + PNG cat_pack yang tidak direferensikan + sketch arduino + screenshot preview
  → `_arsip/`, PSD sumber → `sumber_psd/` (path generator gen_banner/gen_buttons/handui diperbarui),
  link Google Fonts Chewy dihapus dari base (yang dipakai tetap LilitaK+NunitoK tertanam).
- Ikon mapel (`src/v26.js`): rule TK untuk sains/alam/sosial/teknologi/kemandirian ditambah,
  urutan SD/SMP diperbaiki (Informatika tidak lagi kena ikon Bahasa, Agama tidak lagi kena ikon
  Pancasila, Bahasa Inggris tidak lagi kena ikon Bahasa Indonesia); fallback berakhir ke file
  ikon jenjang yang ada (bukan `np/badges/token.png` yang tidak ada filenya). Semua 41 subjek
  terverifikasi menunjuk file yang ada.

## v57 (lanjutan 3) — Tipografi diganti ke gaya mobile kids
- Font judul/angka/tombol diganti Lilita One menjadi Fredoka (600+700 tertanam sebagai FredokaK di build.cjs; file Lilita diarsipkan ke _arsip/font_tidak_dipakai/). Fredoka bulat lunak khas game anak; Lilita yang tinggi-padat + outline cokelat tebal + bibir 3D + gradasi di OTX (v53) itulah yang memberi kesan poster AI.
- OTX kini flat: isi warna apa adanya dari pemanggil, outline tipis #5b3a1e (0,1x ukuran), bayangan lembut RGBA, tanpa letter-spacing, tanpa gradasi, tanpa lapisan 3D. Setter font v53 memakai weight 600 untuk teks >=25px.

