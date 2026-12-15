# v46 — UI & tombol gaya mobile game

## Dihapus
- Latar body biru (#155b91) yang muncul sebelum canvas → diganti warna meja kardus.
- Preview lama bermenu biru (preview_v38_*, preview_v40_menu, menu-check, play-check, mp4 lama di recording/).

## Menu (src/v46_menu.js, disisipkan ke closure v28 oleh build.cjs)
- Kartu kelas/mapel = tombol 3D tebal: sisi bawah gelap, kilap, outline tinta, tenggelam saat ditekan, badge ★ progres.
- Banner pita judul + label sub, pill piala & bintang gaya mata uang game, tombol kembali bulat merah.
- Dock bawah: BELAJAR / PIALA.
- Pilih level: node bulat 3D bernomor, 3 bintang, jalur putus-putus, level berikutnya berdenyut + tanda "MAIN!".
- Ikon mapel yang kosong diisi ikon pengganti.

## Saat bermain (src/v46.js)
- Tombol kembali bulat yang terlihat, badge LEVEL, pill ★ progres mapel.
- Panel samping (teks putih tak terbaca) → kartu MISI & PETUNJUK.
- Layar menang: panel, pita "LEVEL SELESAI!", 3 bintang meletup, sinar berputar, tombol LANJUT 3D.
- Tombol PERIKSA dan helper btn() di modul game jadi tombol 3D (patch di build.cjs).

## Lain-lain
- Font Fredoka ditanam di HTML (fonts/ → base64) supaya tetap tampil offline.
- Mekanik, materi, skor, dan progres tidak diubah.

## Build & preview
node build.cjs  →  node serve.cjs  →  http://localhost:8123/
Rekaman: recording/EDUCATCHGAMES_v46_full_gameplay.mp4 (skrip: tools/rekam_gameplay.py)
