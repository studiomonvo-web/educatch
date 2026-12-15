# v52 — SEMUA MATERI JADI MAIN, BUKAN PILIHAN GANDA

Audit runtime 1.463 level: hanya 8 yang benar-benar `calc` (pilihan ganda),
tapi yang terasa kuis ada di varian lab: `story` (203, ketuk kata berurutan)
dan `catch` (48, tangkap huruf jatuh yang benar). Keduanya kini diubah jadi
permainan fisik di `src/v52_play.js` (dimuat terakhir, membungkus startLevel):

## Konversi
- **story → seret kata**: kartu kata di arena bawah diseret dengan jari ke
  rangka kalimat di atas (bisa disisipkan di tengah, ketuk slot untuk
  mengembalikan kata, tombol CEK tetap ada). Konten & data sama persis.
- **calc → M.play52** (modul baru):
  - Soal `a + b`, `a − b`, `a × b` kecil: kelompok buah sesuai operand tampil
    di panggung; anak menyeret/ketuk buah ke keranjang (subtraksi: pakai
    tombol PERIKSA dan bisa mengembalikan buah).
  - Angka lain: tangkap balon berangka benar dengan keranjang (3×).
  - Jawaban kata (bila muncul): seret kartu jawaban ke "Kotak Ajaib", 3 ronde.
- **catch huruf → lab.word**: huruf diseret satu-satu ke slot kata.

## Yang sengaja tidak diubah (memang sudah permainan)
Simulasi & manipulasi langsung: mix warna, timbangan/circuit/float lab,
civicDrag (seret kartu aksi, v33), timeline & rank (seret urutan), binary
(bit), compose nada, atlas (slider ketinggian), healthlab, tap gelas ukur,
dll.

## Teks atas harus nyambung (fixText52)
Strip RUMUS lama mengambil `L.rumus` dari data materi per nomor level
(+ entri hardcoded v48), padahal routing mengganti modul/topik level —
akibatnya teks atas sering tidak relevan dengan isi layar (mis. strip
Inggris "Where is the book?" di level Bahasa Indonesia).

Sekarang di akhir `startLevel` (v52), teks diturunkan dari modul/topik
FINAL: story memakai kalimatnya sendiri + insight dari data kalimatnya,
susun kata memakai kata aslinya, topik lain memakai peta topik→rumus
(RM52), lalu data materi hanya bila topiknya persis sama, terakhir
fallback generik per mapel. Audit: 1463/1463 level punya teks, 0 error.

## Verifikasi
- Audit ulang: calc 0, catch 0, word 102, play52 8, error routing 0/1463.
- Main langsung: TK "1 + 4" dikumpulkan ke keranjang sampai menang;
  SD1 story "Selamat pagi, apa kabar?" diseret kata per kata lalu CEK → menang.
