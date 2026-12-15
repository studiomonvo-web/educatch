# v48 — BERSIH, RINGAN, FONT SATIS & MATERI BERJENJANG

## Font & tampilan
- Font canvas: **Trebuchet MS 800** (sama seperti `satis_game`).
- Latar/textur kertas, arsiran, sprite goyangan dibuang; UI flat & tajam.
- Sprite UI 2,7 MB + font tertanam dibuang → `index.html` 4,4 MB → ~1,8 MB.

## Materi (baru)
- Dulu: `materi` kalimat generik yang sama untuk semua jenjang/mapel.
- Sekarang: `tools/enrich_materi.cjs` mengisi ulang **1.400 level** di `data/levels/`:
  - `conceptTag` berbeda per jenjang & mapel (TK, SD 1-3, SD 4-6, SMP, SMA).
  - `materi.rumus` → rumus/aturan nyata (mis. `x=(-b±√(b²-4ac))/2a`,
    `n=m/Mr`, `ΣF=m·a`, `pH=-log[H+]`, `v=λ·f`, dll.).
  - `materi.insight` → catatan konsep yang menalar, bukan hafalan.
  - `materi.pembelajaran`, `contoh`, `aktivitas`, `kriteria`, `catatanGuru`.
  - `hints` & `explainOnFail` ikut memakai rumus/insight.
- Contoh perbedaan jenjang Matematika:
  `membilang 1–10` → `pecahan-desimal-persen` → `persamaan kuadrat` → `turunan & integral`.
- Fisika / Kimia / Biologi SMA sekarang punya topik dan rumus masing-masing
  (dulu ketiganya persis sama).
- Data ringkas tertanam di `src/materi_data.js` (150 KB) dan ditampilkan sebagai
  pita **RUMUS • insight** saat level berjalan.

## Mekanik interaktif baru (v49)
- `src/v49_interactive.js` menggantikan module **Neraca persamaan** (`M.v25alg`).
- Token `−x`, `+x`, `−1`, `+1` bisa **ditarik dengan jari** ke tengah timbangan;
  operasi berlaku di kedua ruas sekaligus (bukan sekadar tombol tap).
- Beam timbangan memakai spring + pantulan, nampan bergoyang, tile melenting,
  ada sparkle, nada naik, dan getar saat operasi berhasil.
- Tetap bisa diketuk kalau tidak mau drag.

## Build & jalankan
```
node tools/enrich_materi.cjs   # hanya perlu kalau mengubah bank materi
node build.cjs
node serve.cjs                 -> http://localhost:8123/
```
