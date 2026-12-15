# EDUCATCHGAMES — handoff cepat

Game edukasi canvas 2D, **landscape 800×450** (semua modul memakai koordinat stage itu).
Bahasa Indonesia. Target: anak TK–SMA + lab eksperimen.

## Jalankan
```
node build.cjs     # base/index_base.html + src/*.js -> index.html
node serve.cjs     # http://localhost:8123/
```
`index.html` adalah hasil build (sudah termasuk). Jangan edit `index.html` langsung —
edit file di `src/`, lalu build ulang.

## Arsitektur singkat
- `base/index_base.html` — shell canvas, sprite buah, state global (`W,H,LV,NAV,M,frame,rr,tx`).
- `src/v28.js` — navigasi/menu + `NAV.items/geo/tileAt/NAV.up`.
- `src/v46_menu.js` — menu mobile (grid muat-semua, dock, banner, pill, node level) + sprite tombol hand-drawn (`assets/btn/`).
- `src/v46.js` — HUD gameplay + layar menang.
- `src/v48_clean.js` — font Trebuchet MS, latar flat, patch `HW`, strip RUMUS.
- `src/v49_interactive.js` — neraca persamaan (timbangan fisik: karung 🎒 = x, balok operasi).
- `src/v50_mobile.js` — overlay "Putar HP-mu!" untuk portrait, safe-area, kunci zoom.
- `src/v52_play.js` — membungkus `startLevel`:
  - story → drag kata; catch → lab.word; calc → M.play52 (kumpulin buah / tangkap angka / drag kartu);
  - `fixText52()` membuat strip RUMUS selalu cocok dengan modul final.
- `src/v53_premium.js` … `src/v56_sim.js` — dimuat **setelah** v52: premium/font FredokaK+NunitoK/OTX (teks flat gaya mobile kids),
  kucing pendamping (v54), LAB SERU (v55), simulasi sains (v56). Lihat `CATATAN_V53.md` (isi v53–v57).
- `tools/gen_buttons.py`, `tools/gen_banner.py` — generator aset via pipeline `Ekspresi_Script`
  (`lib.py` → `render.py`+sharp → `psdwrite.py`). Cache `tools/.btncache` bisa dihapus, di-regenerate otomatis.
- `CATATAN_V53.md` — catatan perubahan terbaru (v53–v57).
- **Materi:** `src/materi_data.js` + `data/levels/*.json` adalah turunan dari `LV` di
  `base/index_base.html`. Sinkronkan dengan `node tools/sync_materi_from_lv.cjs`.
  `tools/enrich_materi.cjs` (generator bank lama per-band) diguard `--force` — jangan dijalankan
  biasa, dulu ia menimpa topik tanpa memperbarui LV (1382/1400 mismatch).

## Urutan script di build.cjs
`v47_hand, v24, v25, v26, v27, v28(+v46_menu), v29, v33, v35, v37, v39_data, v39,
v40, v42, v43, v44, v45, v46, v47_hook, materi_data, v48_clean, v49_interactive,
v50_mobile, v52_play, v53_premium, v54_cat, v55_lab, v56_sim, v57_icons`

## Hal yang sudah diperbaiki (jangan diulang/dirusak)
- Portrait HP: overlay rotate penuh + blokir sentuh; landscape dipakai untuk gameplay.
- Menu: semua kelas/mapel terlihat (tanpa carousel) & urutan mapel distandardkan.
- Target sentuh ≥56–60px; safe-area notch; zoom dikunci.
- 1463 level: `calc` 0, `catch` 0, semua punya teks RUMUS yang nyambung.
- Bug lama: `HW.star` v47_hand bisa melempar di frame awal → clip canvas nyangkut; sudah di-guard.

## Verifikasi cepat
Buka http://localhost:8123/ di emulasi device 844×390 (landscape). Tests:
- menu → TK A → mapel → level 1 → kumpulkan buah → menang;
- SD1 story → seret kata → CEK → menang;
- MATEMATIKA neraca → ketuk balok `−1` sampai `🎒 + 0 = 0 + angka` → menang.

Catatan: Chrome headless `--window-size=390` punya lebar minimum 500px — gunakan
CDP `Emulation.setDeviceMetricsOverride` untuk ukuran HP asli.
