# Laporan Validasi Bank Soal & Sistem EduCatch

Dihasilkan otomatis oleh `tools/validate_bank.cjs` (startLevel asli sesudah semua router). Klaim kurikulum: **belum diverifikasi** â€” tidak ada acuan kurikulum di repo.

## Ringkasan hitungan

| Pemeriksaan | Jumlah |
|---|---:|
| total | 1502 |
| error | 0 |
| noMod | 0 |
| noSubj | 0 |
| noTopic | 0 |
| noPrompt | 0 |
| optEmpty | 0 |
| optDup | 0 |
| ansNotInOpt | 0 |
| optFew | 0 |
| hintNone | 39 |
| hintLeak | 0 |
| eLeak | 0 |
| eEmpty | 39 |
| insEmpty | 0 |
| insGeneric | 27 |
| mojibake | 0 |
| ctrlChar | 0 |
| divZero | 0 |
| promptDuplikat (grup se-jenjang) | 169 grup / 432 level |
| referensi aset unik diperiksa | 31 |
| aset hilang | 0 |
| pageerror selama audit | 0 |

## Level per jenjang

| Kelas | Level | Error |
|---|---:|---:|
| TK A | 100 | 0 |
| TK B | 100 | 0 |
| SD 1 | 100 | 0 |
| SD 2 | 100 | 0 |
| SD 3 | 100 | 0 |
| SD 4 | 100 | 0 |
| SD 5 | 100 | 0 |
| SD 6 | 100 | 0 |
| SMP 7 | 100 | 0 |
| SMP 8 | 100 | 0 |
| SMP 9 | 100 | 0 |
| SMA 10 | 100 | 0 |
| SMA 11 | 100 | 0 |
| SMA 12 | 100 | 0 |
| Eksperimen | 102 | 0 |

## Insight paling sering berulang (indikasi template)

- 730x: "Seret hurufnya berurutan dari kiri ke kanan."
- 115x: "Pengamatan membuat kita paham"
- 88x: "Apa yang dilakukan di satu sisi harus dilakukan di sisi lain"
- 81x: "Campurkan warna dengan berani"
- 64x: "Perhatikan urutan peristiwanya"

## Uji regresi

- Progres tersimpan (win -> localStorage): true
- Progres bertahan sesudah reload: true
- Ulang level mereset done: true (done sesudah win=true: false)
- Ganti jenjang 0/5/9/13/14: 0:ok, 5:ok, 9:ok, 13:ok, 14:ok
- Toggle speaker berdampak ke storage: null -> 0
- Resize viewport: {"cw":700,"ch":400,"S":0.57,"ok":true}

## Perbaikan yang diterapkan (branch perbaikan-sistem)

- src/v62_feedback.js (baru, adapter runtime): L.e berpola 'Jawabannya: ...' diganti penjelasan insight / panduan proses; L.h berpola 'diawali ...'/mengandung kunci diganti petunjuk proses bertahap (baca soal -> kata kunci -> ingat materi). Kontrak data LV tidak berubah.
- src/v54_cat.js: gelembung menang kucing kini menyertakan insight (alasan konsep) bila ada.
- public/Icons_SMA/.../SMA_Natural_Science.png: ditambahkan (sebelumnya 404; seni No_Label generik dari set SMP yang sama).
- tools/validate_bank.cjs: abaikan referensi rentang (cat_01..20.webp) pada pemeriksaan aset.
- Baseline -> sesudah: hintLeak 1205 -> 0; eLeak 1205 -> 0; aset hilang 2 -> 0. Pemeriksaan lain tidak berubah (0 error).

## Masalah terbuka (perlu sesi/kebijakan terpisah)

- promptDuplikat 169 grup/432 level: angka mentah berbasis teks prompt; sebagian adalah variasi berparameter sah (angka/gambar beda). Perlu audit per modul sebelum menulis ulang massal.
- Insight template berulang (mis. 730x 'Seret hurufnya berurutan...', 115x 'Pengamatan membuat kita paham') dan sebagian insight meleset dari topik: perlu penulisan per-topik + review guru.
- hintNone/eEmpty = 39 level Eksperimen v55/v56: feedback hidup di dalam modul (say()), bukan L.h/L.e — bukan kerusakan.
- Klaim kurikulum: belum diverifikasi (tidak ada acuan kurikulum di repo).
- Halaman jual/demo/privasi/kontak (P0 PDF audit produk): DI LUAR batas prompt revisi ini (dilarang halaman/UI baru) — keputusan produk terpisah.
- Uji perangkat fisik (iOS Safari asli, Samsung Internet, tablet) belum dilakukan; yang teruji otomatis: Chrome headless desktop 1920x1080, emulasi mobile landscape 844x390/740x360/915x412/640x320 + portrait, fullscreen & lifecycle progres.
