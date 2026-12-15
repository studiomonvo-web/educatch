# v50 — LAYOUT STANDAR GAME MOBILE ANAK

Stage game tetap 800×450 landscape (semua modul pakai koordinat itu), jadi
perbaikannya di sekeliling stage: orientasi, menu, HUD, dan target sentuh.

## Yang diperbaiki
- **Portrait (HP tegak):** overlay "Putar HP-mu!" layar-penuh (`src/v50_mobile.js`)
  — ikon HP beranimasi, teks besar, sentuhan ke game di belakangnya terblokir.
  Notice lama v27 (bar biru 64px, teks kepotong, game tetap bisa disentuh) dibuang.
- **Menu muat-semua:** grid kelas/mapel sekarang memilih jumlah kolom yang
  memaksimalkan ukuran tile dan **semua item terlihat**, tanpa carousel
  horizontal yang menyembunyikan item terakhir (dulu tile di tepi kepotong).
  `tileAt` diselaraskan ke grid yang sama (termasuk node level).
- **Target sentuh anak:** dock bawah ≥60px, tombol kembali HUD ≥58px,
  lingkaran home ≥56px (sebelumnya di HP landscape hanya ~41px).
  Ikon dock dipindah ke kiri teks (tidak lagi menumpuk tulisan BELAJAR/PIALA).
- **Safe-area:** `env(safe-area-inset-*)` diukur v50 → `window.SAFE`, dipakai
  geo menu, dock, tombol home, dan HUD supaya tidak tertutup notch/gesture bar.
- **Kartu MISI/PETUNJUK** (v46): tinggi mengikuti isi, tidak lagi kotak kosong raksasa.
- **Strip RUMUS** (v48): pindah ke baris HUD tengah (tidak menabrak instruksi
  di atas stage), lebar dibatasi 52% layar.
- **Kucing menu** (v27): diperkecil & diturunkan agar tidak menutupi label tile.
- **Zoom dikunci** di meta viewport (`maximum-scale=1,user-scalable=no`) —
  cubit-zoom tidak lagi menggeser layout saat anak main.
- **Bug clip nyangkut:** `HW.star` v47_hand melempar error saat sprite bintang
  belum siap (frame awal), menyisakan clip canvas yang memotong banner+dock
  selamanya. Di-guard di v47_hand, plus v48 membersihkan sisa stack
  save/restore saat dimuat. Error frame awal sekarang 0.

## Build & jalankan
```
node build.cjs
node serve.cjs   -> http://localhost:8123/
```
Verifikasi: emulasi device 390×844 (portrait → overlay pas) dan 844×390
(landscape → 15 tile muat, dock besar), tap TK→mapel→level→gameplay jalan,
console 0 error.

Catatan: screenshot Chrome headless `window-size=390` bukan acuan — Chrome
desktop punya lebar minimum 500px, jadi layout-nya diskalakan. Pakai emulasi
device (CDP `Emulation.setDeviceMetricsOverride`) untuk ukuran HP asli.
