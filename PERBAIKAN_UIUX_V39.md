# EDUCATCHGAMES v39 — catatan perbaikan

Perubahan dilakukan pada aplikasi yang sudah ada; struktur permainan, materi belajar, ilustrasi, aset, aturan skor, progres, navigasi, hit-test, dan kondisi penyelesaian tetap dipertahankan.

## Perubahan antarmuka

- Latar biru dan pola dekoratif diperhalus.
- Layar permainan listrik/anatomi mendapat header ringkas dengan tombol kembali, nama aktivitas, progres level, dan nomor level.
- Sirkuit menampilkan status saklar/lampu dan indikator kecepatan dinamo.
- Bedah katak, ikan, dan burung menampilkan langkah anatomi, tahap aktif/selesai, fakta/petunjuk, serta jumlah sistem organ yang telah terpasang.
- Petunjuk orientasi pada layar portrait menyesuaikan ukuran teks; permainan tetap menggunakan stage landscape 800 × 450 agar interaksi sentuh dan tata letak yang ada tidak berubah.

## Validasi

- `node build.cjs` berhasil; berkas `index.html` dibuat dari sumber proyek.
- Pemeriksaan sintaks JavaScript berhasil.
- Uji browser Chromium: rangkaian tertutup dan saklar kucing menyalakan lampu; hubungan pendek terdeteksi; dinamo merespons ketukan.
- Alur sayatan → dua pin → seret dan pasang semua organ → penyelesaian diuji untuk katak (4 sistem), ikan (5 sistem), dan burung (4 sistem).
- Tombol kembali ke navigasi diuji.
- Semua 13 gambar sistem organ dan 12 ilustrasi tahap anatomi tersedia; tidak ditemukan respons HTTP gagal atau error JavaScript selama uji.
- Tampilan diperiksa pada laptop/desktop, tablet, ponsel portrait, dan ponsel landscape. Untuk bermain pada ponsel, ikuti petunjuk layar dan gunakan orientasi landscape.

## Menjalankan lokal

Dari folder proyek:

```sh
node build.cjs
node serve.cjs
```

Buka `http://localhost:8123/` di browser. Server preview memakai port 8123.
