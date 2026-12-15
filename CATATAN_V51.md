# v51 — TOMBOL KOTAK GAYA HAND-DRAWN (storybook)

Aset tombol digambar ulang memakai pipeline Ekspresi_Script
(`C:\Users\rahmi\Downloads\Ekspresi_Script\Script`): primitif SVG `lib.py`
→ rasterisasi `render.py`+`batch.js` (sharp) dengan stylise (goyang tangan,
cel shading, mottle, tinta) → ekspor PSD berlapis `psdwrite.py`.

## Generator
```
python tools/gen_buttons.py     # jalankan dengan cwd = folder Script tsb
                                # butuh: numpy, PIL, cv2, sharp (NODE_PATH)
```
Output: `assets/btn/*.png` (12 tile warna PAL, 3 pill dock, 4 lingkaran,
1 badge krem) + sumber edit `assets/btn/src/buttons_sheet.psd` (108 layer).
Cache raster ada di `tools/.btncache` — ubah satu bentuk, sisanya ke-reuse.

## Yang digambar (mengikuti referensi buku/kertas)
- Kotak tile: outline cokelat tua wobbly, isian warna bertekstur serat
  vertikal, highlight atas, bayangan bawah, dan kartu kertas krem di dalamnya
  (ikon game digambar di atas kartu itu).
- Pill dock: kapsul full-round, digambar 9-slice (`draw9_46`) supaya
  ujungnya tidak gepeng saat melebar.
- Tombol bulat (back/home) & node level: lingkaran lilin/stempel
  (merah/oranye/hijau/biru) digambar dengan `circ46`.
- Badge bintang di sudut tile: pill krem sprite.

Integrasi di `src/v46_menu.js` dengan fallback vektor lama bila PNG belum
termut (`ok46`). Script ini dimuat sebelum v50; tidak ada perubahan stage.
