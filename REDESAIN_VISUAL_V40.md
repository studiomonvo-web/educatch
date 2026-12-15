# EDUCATCHGAMES — catatan redesign visual

## Arah visual

Redesign diterapkan pada proyek game HTML5 Canvas yang sudah ada; bukan game baru. Menu dan level memakai palet serta perlakuan ilustratif yang konsisten: latar bertekstur dengan nuansa berbeda per mata pelajaran, kontur tinta pada komponen UI, ripple sentuhan, dan kartu menu bergaya stiker. Panel praktikum listrik dan anatomi memakai warna kertas hangat serta tepi tinta, bukan susunan dashboard generik.

Header gameplay lama yang bertumpuk dihilangkan; header ringkas menampilkan mata pelajaran, nama aktivitas, progres, dan level. Specimen anatomi dibuat lebih besar dan panel samping/baki organ ditata sebagai lembar praktikum. Respons salah penempatan dan snap organ tetap memakai mekanik yang sudah ada.

## Batas perubahan

Perubahan berfokus pada presentasi. Struktur permainan, konten pembelajaran, aturan skor, kontrol, hit-test, drag-and-drop, navigasi, dan penyimpanan progres yang ada tetap digunakan. Tidak ada dependensi baru.

## Validasi akhir

- `node build.cjs` berhasil menghasilkan `index.html`.
- Semua `src/*.js` lolos `node --check`.
- Browser diuji pada level listrik: tema fisika dan kontrol level tampil, tanpa HUD lama yang bertumpuk.
- Rute anatomi dibuka menggunakan label sementara di memori browser saja; tampilan specimen dan baki diperiksa.
- Satu sistem organ diuji melalui handler drag-drop sebenarnya: berhasil diambil, ditempatkan/tersnap ke target, serta memperbarui fakta anatomi.
- Tidak ada error runtime browser yang tercatat selama uji tersebut.

## Menjalankan lokal

Dari folder proyek, jalankan `node build.cjs` lalu `node serve.cjs`, kemudian buka `http://localhost:8123/`.
