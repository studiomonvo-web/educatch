# v45 — latar kertas + kucing interaktif

## Latar benar-benar kertas (src/v45.js, bagian 1–2)
- Meja kardus berserat → lembar bbawah miring → lembar utama bertepi sobek (deckle) dengan bayangan, serat, bintik, noda cat air.
- Pola lembar mengikuti mapel: bergaris (bahasa), kotak (matematika/fisika/atlas), titik (biologi/umum), heksagon (kimia).
- Lipatan kertas, lubang binder, selotip washi di sudut, dan tiga lapis bukit kertas potong sebagai "tanah".
- Latar bergeser tipis mengikuti jari (parallax) → terasa berlapis.
- Panel UI lama (putih transparan) diubah jadi kartu kertas bertepi tinta; teks putih otomatis jadi tinta supaya terbaca di atas kertas.

## Kucing interaktif (bagian 3)
- Kucing berupa stiker kertas (tepi putih die-cut + bayangan).
- Ketuk: lompat + nada naik (kombo), kombo 5+ = salto + konfeti kertas.
- Tahan: mengelus (purr, hati kertas).
- Seret: diangkat menggantung dari kakinya (pendulum), lepas = jatuh/lempar dengan pantulan & squash.
- Bola kertas: seret & lempar; kucing mengejar, menerkam, memukulnya; kadang mendorong bola sendiri saat diam.
- Idle: melambai, makan ubi, mengintip dari tepi bawah, menunjuk.
- Reaksi game: level mulai = jatuh dari atas; benar (puff) = lompat; salah = menunduk malu; menang = selebrasi.
- Ikut jari saat bermain, menjaga jarak agar tidak menghalangi.

## Build
`node build.cjs` lalu `node serve.cjs` → http://localhost:8123/
(build.cjs sekarang menyertakan src/v45.js; src/v37.js hanya dipatch agar kucing lama tidak digambar.)
