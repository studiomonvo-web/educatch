# Changelog — audit-fix

## audit-fix (15 Des 2026)
- Audit runtime semua 1.502 level (tools/audit/runtime_audit.cjs → audit_output/levels_runtime.csv): modul final, topik, prompt, config, opsi, jawaban sesudah semua router.
- Pengukuran: measure.md (38 modul final, 531 prompt unik, A/B/C = 570/224/708, fit 1484 / weak 18 / mismatch 0 setelah aturan berbasis topik, MATERI template terdeteksi).
- Background pack 10 tema (bg_pack/) sebagai layer terbawah per subject, berganti tiap 5 level, di-cache (src/v60_bg.js).
- Dokumen: interaction_rules.md, topic_to_mechanic.json, REPORT.md, KNOWN_ISSUES.md (jujur soal yang belum tuntas: bot oracle/random, konversi PG massal, MATERI per-topik, bedah hewan rebuild, tema token UI).

## Sebelumnya (release-prep, branch release-prep)
- Census gate 1.502 level 0 error; narrator v58; layar progres orang tua v59; metadata Cambridge di sync; zip EDUCATCHGAMES_release.zip.
