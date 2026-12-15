# v47 — UI & tombol GAMBAR TANGAN (untuk anak-anak)

Dibuat dengan script A4_Scripts (kit.py: render SVG -> post() grain kertas + gigitan kuas kering).

## Dibuang
- Tombol 3D mengkilap (gradasi, highlight oval, sisi tebal), font bulat Fredoka, font tulisan tangan yang sulit dibaca.

## Gantinya (tools/handui.py -> src/v47_sprites.js)
- Garis tinta tegas dan MULUS (tanpa lekukan), lebar garis hampir rata.
- Isian spidol sedikit meleset dari garis, tekstur kertas/spidol, arsiran abu di sudut.
- Bayangan = arsiran pensil diagonal.
- Jenis sprite: card, pill, round, panel, mini, star (3 variasi tiap jenis).
- Warna game otomatis jadi warna spidol pastel (src/v47_hand.js -> marker()).
- Font: Comic Neue Bold (jelas dibaca anak, lisensi OFL), tertanam offline, dipakai untuk semua teks kanvas (src/v47_hook.js).

## Yang ikut berubah
Menu kelas/mapel/level, pita judul, pill piala/bintang, dock, HUD bermain, kartu MISI/PETUNJUK, layar LEVEL SELESAI, serta semua kotak/tombol di dalam level yang memakai rr().

## Tidak diubah
Mekanik, materi, skor, progres, ikon mapel (PNG), ilustrasi isi level.

## Build
python3 tools/handui.py /tmp/hw  (butuh cairosvg, opencv-python-headless, pillow, numpy)
node build.cjs && node serve.cjs  ->  http://localhost:8123/
