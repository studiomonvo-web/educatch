// Sinkronkan MATERI + data/levels/*.json ke LV asli di base/index_base.html.
// Latar: tools/enrich_materi.cjs lama menimpa conceptTag dengan bank generik per-band
// (SD1=SD2=SD3, dst.) tanpa memperbarui LV di base, sehingga 1382/1400 level
// topik di game (L.t) tidak sama dengan topik di materi_data.js.
// Di sini LV adalah satu-satunya sumber kebenaran topik (s/t) + petunjuk (h) + penjelasan (e).
// r/i MATERI diambil dari hint LV (h[0]/h[1]); kecuali baris lama yang topiknya memang
// sudah sama persis dengan LV, r/i lamanya dipertahankan.
// Jalankan: node tools/sync_materi_from_lv.cjs
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');

// --- ekstrak LV + GN dari base (bracket-matching, menghormati string) ---
function extractArray(src, marker) {
  const i = src.indexOf(marker);
  if (i < 0) throw new Error('marker tidak ketemu: ' + marker);
  let depth = 0, inStr = false, esc = false;
  const start = src.indexOf('[', i);
  for (let j = start; j < src.length; j++) {
    const ch = src[j];
    if (inStr) {
      if (esc) esc = false;
      else if (ch === '\\') esc = true;
      else if (ch === '"') inStr = false;
    } else {
      if (ch === '"') inStr = true;
      else if (ch === '[') depth++;
      else if (ch === ']') { depth--; if (depth === 0) return src.slice(start, j + 1); }
    }
  }
  throw new Error('bracket tidak seimbang untuk ' + marker);
}

const base = fs.readFileSync(path.join(ROOT, 'base', 'index_base.html'), 'utf8');
const LV = JSON.parse(extractArray(base, 'LV=['));
const GN = JSON.parse(extractArray(base, 'GN='));
const index = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'levels_index.json'), 'utf8'));
const fileOf = {};
for (const e of index) fileOf[e.grade] = e.file;

let oldMateri = {};
try {
  const old = fs.readFileSync(path.join(ROOT, 'src', 'materi_data.js'), 'utf8');
  oldMateri = JSON.parse(old.slice(old.indexOf('{'), old.lastIndexOf('}') + 1));
} catch (e) { /* materi lama tidak valid: lanjut dari nol */ }

// Cambridge (Phase 3): pemetaan HANYA di level subject+stage yang pasti. Tanpa kode tujuan.
// null untuk konten lokal (Pancasila, Agama, PJOK, Bahasa Indonesia, TK pra-Primary, Seni).
function cambridgeOf(grade, subject) {
  const SUBJ = {
    'Matematika': 'Mathematics', 'Bahasa Inggris': 'English',
    'Fisika': 'Science', 'Kimia': 'Science', 'Biologi': 'Science',
    'IPA terpadu': 'Science', 'IPAS': 'Science', 'Sains & eksplorasi': 'Science',
    'Alam & lingkungan': 'Science',
    'IPS & budaya': 'Humanities', 'IPS terpadu': 'Humanities', 'Sejarah & geografi': 'Humanities',
    'Ekonomi & sosiologi': 'Humanities',
  };
  const cs = SUBJ[subject];
  if (!cs) return null;
  const m = grade.match(/^(SD|SMP|SMA) (\d+)$/);
  if (!m) return null; // TK: belum masuk Cambridge Primary (Stage 1 mulai Year 1)
  const n = +m[2];
  const stage = m[1] === 'SD' ? `Primary Stage ${n}` : m[1] === 'SMP' ? `Lower Secondary Stage ${n}` : `Upper Secondary Stage ${n}`;
  return { subject: cs, stage, strand: null, note: 'Pemetaan strand/subject saja, bukan kode tujuan Cambridge resmi.' };
}

const out = {};
let total = 0, kept = 0, subjectMismatch = 0;
// Catatan: LV menyimpan 14 kelas (0..13). Kelas ke-15 "Eksperimen" dibuat
// di dalam base sendiri (LV[14]=...) dan tidak punya baris MATERI.
for (let gi = 0; gi < GN.length; gi++) {
  const grade = GN[gi];
  const f = path.join(ROOT, 'data', fileOf[grade]);
  const arr = JSON.parse(fs.readFileSync(f, 'utf8'));
  if (arr.length !== LV[gi].length) throw new Error(`${grade}: data/levels ${arr.length} != LV ${LV[gi].length}`);
  out[grade] = [];
  for (let li = 0; li < arr.length; li++) {
    const lv = LV[gi][li], row = arr[li];
    if (row.subject !== lv.s) subjectMismatch++;
    const h = Array.isArray(lv.h) ? lv.h : [];
    const oldRow = (oldMateri[grade] || [])[li];
    let r = h[0] || '', ins = h[1] || '';
    if (oldRow && oldRow.s === lv.s && oldRow.t === lv.t && oldRow.r) { r = oldRow.r; ins = oldRow.i || ins; kept++; }
    row.cambridge = cambridgeOf(grade, lv.s);
    row.conceptTag = lv.t;
    row.module = lv.m;
    row.config = lv.c;
    row.locale = Object.assign({}, row.locale, { id: { prompt: lv.p } });
    row.hints = h.slice();
    row.explainOnFail = lv.e || row.explainOnFail || '';
    const krt = (row.materi && row.materi.kriteria) || 'Selesaikan tantangan dengan minimal 80% ketepatan dan jelaskan alasan pilihanmu.';
    const cat = (row.materi && row.materi.catatanGuru) || `Topik disesuaikan dengan jenjang ${grade}. Pastikan konteks lokal dan CP sekolah menjadi acuan akhir.`;
    row.materi = {
      pembelajaran: `Pada kelas ${grade}, materi ${lv.s} difokuskan pada "${lv.t}".`,
      rumus: r,
      insight: ins,
      contoh: `Terapkan "${lv.t}" pada situasi di sekitar siswa: amati, pilih langkah yang tepat, lalu jelaskan mengapa langkah itu benar.`,
      aktivitas: `Misi permainan mengasah "${lv.t}" lewat keputusan cepat dan umpan balik langsung.`,
      kriteria: krt,
      catatanGuru: cat,
    };
    out[grade].push({ s: lv.s, t: lv.t, r, i: ins, cambridge: row.cambridge });
    total++;
  }
  fs.writeFileSync(f, JSON.stringify(arr, null, 1) + '\n');
}

const js = '// Auto-generated by tools/sync_materi_from_lv.cjs — disinkronkan dari LV di base/index_base.html\nwindow.MATERI=' + JSON.stringify(out) + ';\n';
fs.writeFileSync(path.join(ROOT, 'src', 'materi_data.js'), js);

// --- verifikasi ulang dari file yang ditulis ---
const check = JSON.parse(js.slice(js.indexOf('{'), js.lastIndexOf('}') + 1));
let mism = 0;
for (let gi = 0; gi < GN.length; gi++)
  for (let li = 0; li < LV[gi].length; li++)
    if (check[GN[gi]][li].t !== LV[gi][li].t || check[GN[gi]][li].s !== LV[gi][li].s) mism++;
const hashes = {};
GN.forEach((g, gi) => {
  const h = require('crypto').createHash('md5').update(JSON.stringify(check[g].map(x => x.t))).digest('hex').slice(0, 8);
  (hashes[h] = hashes[h] || []).push(g);
});
console.log(`synced ${total} levels dari ${GN.length} kelas; r/i lama dipertahankan: ${kept}; subjectMismatch(data vs LV): ${subjectMismatch}`);
console.log(`verifikasi MATERI vs LV mismatch: ${mism}`);
console.log('grup kelas dengan daftar topik identik:', Object.values(hashes).filter(v => v.length > 1));
