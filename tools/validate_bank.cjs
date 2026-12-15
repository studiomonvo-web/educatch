// Validator bank soal EduCatch (PDF: "Validator bank soal dan uji otomatis").
// Memakai startLevel ASLI semua level (sesudah semua router v48/v52/v53/...), lalu memeriksa:
//  subjek/topik/prompt/modul kosong, opsi kosong/duplikat, kunci tidak ada di opsi,
//  hint/feedback bocor jawaban ("Jawabannya:", "diawali ..."), insight generik, mojibake,
//  karakter kontrol, pola bagi-nol pada teks, prompt duplikat se-jenjang, aset hilang.
// + uji regresi progres (win -> reload -> tetap tersimpan), ulang level, ganti jenjang,
//   toggle speaker narrator, resize canvas. Output: LAPORAN_VALIDASI.md + ringkasan console.
// Pakai: node tools/validate_bank.cjs
const fs = require('fs'), path = require('path');
const puppeteer = require(path.join(__dirname, 'release', 'node_modules', 'puppeteer-core'));
const ROOT = path.join(__dirname, '..');
const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const mojibake = /â€|â€™|â€œ|Ã©|Ã¨|Ã­|Ã³|Ãº|ðŸ|Â·|â€¦/;
const ctrl = /[\u0000-\u0008\u000B\u000C\u000E-\u001F]/;

(async () => {
  const browser = await puppeteer.launch({ executablePath: CHROME, headless: 'new', args: ['--no-sandbox', '--mute-audio'] });
  const page = await browser.newPage();
  await page.setViewport({ width: 900, height: 520 });
  const pageErrs = [];
  page.on('pageerror', e => pageErrs.push(String(e.message || e)));
  await page.goto('file:///' + path.join(ROOT, 'index.html').replace(/\\/g, '/'), { waitUntil: 'load', timeout: 60000 });
  await new Promise(r => setTimeout(r, 2500));

  // ---- 1) audit semua level di dalam halaman (cepat, satu sesi) ----
  const data = await page.evaluate(async () => {
    const out = { GN: GN.slice(), rows: [] };
    window.requestAnimationFrame = () => 0;
    for (let gi = 0; gi < LV.length; gi++) for (let li = 0; li < LV[gi].length; li++) {
      let rec = { gi, li };
      try {
        (0, eval)(`gi=${gi};li=${li};cur='play'`);
        startLevel();
        for (let k = 0; k < 3; k++) frame(performance.now() + k * 16);
        const c = L.c || {};
        rec.m = L.m + (L.X && L.X.k ? ':' + L.X.k : '');
        rec.modOK = typeof M[L.m] === 'object';
        rec.s = L.s || ''; rec.t = L.t || ''; rec.topic = L.topic || '';
        rec.p = L.p || ''; rec.q = c.q || ''; rec.a = c.a != null ? String(c.a) : null;
        rec.o = Array.isArray(c.o) ? c.o.map(String) : null;
        rec.h = Array.isArray(L.h) ? L.h.map(String) : [];
        rec.e = L.e || ''; rec.ins = L.insight || ''; rec.rum = L.rumus || '';
      } catch (e) { rec.error = String(e.message || e); }
      out.rows.push(rec);
    }
    return out;
  });

  // ---- 2) uji regresi progres & state ----
  const reg = {};
  reg.persist = await page.evaluate(async () => {
    window.requestAnimationFrame = () => 0;
    (0, eval)("gi=0;li=0;cur='play'"); startLevel();
    win();
    const key = '0-0';
    const saved = (JSON.parse(localStorage.se2 || '{}').d || {})[key] === 1;
    return { beforeReload: saved };
  });
  await page.reload({ waitUntil: 'load' });
  await new Promise(r => setTimeout(r, 2200));
  reg.persist.afterReload = await page.evaluate(() => (JSON.parse(localStorage.se2 || '{}').d || {})['0-0'] === 1);
  reg.retry = await page.evaluate(() => {
    window.requestAnimationFrame = () => 0;
    (0, eval)("gi=0;li=0;cur='play'"); startLevel();
    const d1 = done; startLevel(); // ulang level yang sama
    return { afterWinDoneWas: d1, afterRetryDone: done };
  });
  reg.switchBand = await page.evaluate(() => {
    window.requestAnimationFrame = () => 0;
    const res = [];
    for (const g of [0, 5, 9, 13, 14]) {
      try { (0, eval)(`gi=${g};li=0;cur='play'`); startLevel(); res.push(g + ':' + (L && L.m ? 'ok' : 'nomod')); }
      catch (e) { res.push(g + ':ERR ' + e.message); }
    }
    return res;
  });
  // toggle speaker: klik di tengah tombol (geometri v58 disalin agar tes independen dari closure)
  reg.speaker = await page.evaluate(async () => {
    window.requestAnimationFrame = () => 0;
    (0, eval)("gi=0;li=0;cur='play'"); startLevel();
    const cw = cv.width, k = cw / innerWidth, sf = window.SAFE || {}, u = Math.min(cv.height, cw * .6);
    const d = Math.min(u * .22, Math.max(u * .115, 58 * k)), m = u * .025, by = (sf.t || 0) * k + m + d / 2 + u * .005;
    const pw = d * 1.55, px = cw - pw - d * .35, ss = Math.max(38, d * .66), x = px - d * .18 - ss;
    const cx = (x + ss / 2) / k, cy = (by - ss * .08) / k;
    const b4 = localStorage.getItem('ecg_narr_on');
    cv.dispatchEvent(new PointerEvent('pointerdown', { clientX: cx, clientY: cy, bubbles: true }));
    await new Promise(r => setTimeout(r, 150));
    return { b4, after: localStorage.getItem('ecg_narr_on'), cx: Math.round(cx), cy: Math.round(cy) };
  });
  await page.setViewport({ width: 700, height: 400 });
  await new Promise(r => setTimeout(r, 500));
  reg.resize = await page.evaluate(() => ({ cw: cv.width, ch: cv.height, S: Math.round(S * 100) / 100, ok: cv.width > 0 && S > 0 }));
  await browser.close();

  // ---- 3) hitung temuan ----
  const rows = data.rows;
  const klass = gi => data.GN[gi];
  const cnt = { total: rows.length, error: 0, noMod: 0, noSubj: 0, noTopic: 0, noPrompt: 0, optEmpty: 0, optDup: 0, ansNotInOpt: 0, optFew: 0, hintNone: 0, hintLeak: 0, eLeak: 0, eEmpty: 0, insEmpty: 0, insGeneric: 0, mojibake: 0, ctrlChar: 0, divZero: 0 };
  const examples = { hintLeak: [], eLeak: [], optDup: [], ansNotInOpt: [], mojibake: [], noMod: [] };
  const promptGroups = new Map();
  const insCount = new Map();
  for (const r of rows) {
    if (r.error) { cnt.error++; continue; }
    if (!r.modOK) { cnt.noMod++; if (examples.noMod.length < 5) examples.noMod.push(`${klass(r.gi)} #${r.li + 1} mod=${r.m}`); }
    if (!String(r.s).trim()) cnt.noSubj++;
    if (!String(r.t).trim() && !String(r.topic).trim()) cnt.noTopic++;
    if (!String(r.p).trim() && !String(r.q).trim()) cnt.noPrompt++;
    if (Array.isArray(r.o)) {
      if (r.o.length < 2) cnt.optFew++;
      if (r.o.some(o => !String(o).trim())) cnt.optEmpty++;
      const norm = r.o.map(o => String(o).trim().toLowerCase());
      if (new Set(norm).size !== norm.length) { cnt.optDup++; if (examples.optDup.length < 5) examples.optDup.push(`${klass(r.gi)} #${r.li + 1} "${r.q}" -> [${r.o.join(' | ')}]`); }
      if (r.a != null && !r.o.includes(r.a)) { cnt.ansNotInOpt++; if (examples.ansNotInOpt.length < 5) examples.ansNotInOpt.push(`${klass(r.gi)} #${r.li + 1} a="${r.a}" o=[${r.o.join(' | ')}]`); }
    }
    if (!r.h || r.h.length === 0) cnt.hintNone++;
    const leakH = (r.h || []).some(h => /diawali/i.test(h) || (/jawab/i.test(h) && r.a && h.includes(String(r.a))));
    if (leakH) { cnt.hintLeak++; if (examples.hintLeak.length < 5) examples.hintLeak.push(`${klass(r.gi)} #${r.li + 1} h=[${r.h.join(' / ')}]`); }
    if (/Jawabannya\s*:/i.test(r.e || '')) { cnt.eLeak++; if (examples.eLeak.length < 5) examples.eLeak.push(`${klass(r.gi)} #${r.li + 1} e="${r.e}"`); }
    if (!String(r.e || '').trim()) cnt.eEmpty++;
    const ins = String(r.ins || '').trim();
    if (!ins) cnt.insEmpty++;
    else if (/^Pelan-pelan/i.test(ins) || ins.length < 12) cnt.insGeneric++;
    if (ins) insCount.set(ins, (insCount.get(ins) || 0) + 1);
    const allTxt = [r.p, r.q, r.e, r.t, ins, ...(r.h || []), ...(r.o || [])].join(' ');
    if (mojibake.test(allTxt)) { cnt.mojibake++; if (examples.mojibake.length < 5) examples.mojibake.push(`${klass(r.gi)} #${r.li + 1} "${allTxt.slice(0, 90)}…"`); }
    if (ctrl.test(allTxt)) cnt.ctrlChar++;
    if (/(÷|\/|bagi)\s*0(?![0-9])/.test([r.q, r.p, ...(r.o || [])].join(' '))) cnt.divZero++;
    const pk = r.gi + '|' + String(r.q || r.p).trim().toLowerCase();
    if (pk.length > 3) promptGroups.set(pk, (promptGroups.get(pk) || 0) + 1);
  }
  let dupGroups = 0, dupLevels = 0;
  for (const n of promptGroups.values()) if (n > 1) { dupGroups++; dupLevels += n; }
  const topIns = [...insCount.entries()].sort((a, b) => b[1] - a[1]).slice(0, 5);

  // ---- 4) aset hilang ----
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const refs = new Set();
  for (const m of html.matchAll(/(?:assets|bg_pack|public|np)\/[A-Za-z0-9_\-\.\/]+(?:\.png|\.jpg|\.webp|\.woff2)/gi)) { if (!m[0].includes('..')) refs.add(m[0]); } // abaikan tulisan rentang seperti cat_01..20.webp
  const missingAssets = [...refs].filter(f => !fs.existsSync(path.join(ROOT, f)));
  // file di bg_pack yang tidak masuk daftar tema tidak dihitung hilang
  const perKlass = data.GN.map((g, gi) => ({ g, n: rows.filter(r => r.gi === gi).length, err: rows.filter(r => r.gi === gi && r.error).length }));

  // ---- 5) laporan ----
  const L = [];
  L.push('# Laporan Validasi Bank Soal & Sistem EduCatch\n');
  L.push(`Dihasilkan otomatis oleh \`tools/validate_bank.cjs\` (startLevel asli sesudah semua router). Klaim kurikulum: **belum diverifikasi** — tidak ada acuan kurikulum di repo.\n`);
  L.push('## Ringkasan hitungan\n');
  L.push('| Pemeriksaan | Jumlah |'); L.push('|---|---:|');
  for (const [k, v] of Object.entries(cnt)) L.push(`| ${k} | ${v} |`);
  L.push(`| promptDuplikat (grup se-jenjang) | ${dupGroups} grup / ${dupLevels} level |`);
  L.push(`| referensi aset unik diperiksa | ${refs.size} |`);
  L.push(`| aset hilang | ${missingAssets.length} |`);
  L.push(`| pageerror selama audit | ${pageErrs.length} |\n`);
  L.push('## Level per jenjang\n'); L.push('| Kelas | Level | Error |'); L.push('|---|---:|---:|');
  for (const p of perKlass) L.push(`| ${p.g} | ${p.n} | ${p.err} |`);
  L.push('\n## Insight paling sering berulang (indikasi template)\n');
  for (const [t, n] of topIns) L.push(`- ${n}x: "${t}"`);
  const ex = (title, arr) => { if (!arr.length) return; L.push(`\n## Contoh: ${title}\n`); for (const e of arr) L.push(`- ${e}`); };
  ex('hint bocor jawaban', examples.hintLeak);
  ex('feedback e bocor jawaban', examples.eLeak);
  ex('opsi duplikat', examples.optDup);
  ex('kunci tidak ada di opsi', examples.ansNotInOpt);
  ex('mojibake', examples.mojibake);
  ex('modul tidak ditemukan', examples.noMod);
  if (missingAssets.length) { L.push('\n## Aset hilang\n'); for (const f of missingAssets.slice(0, 30)) L.push(`- ${f}`); }
  if (cnt.error) { L.push('\n## Level error saat startLevel\n'); for (const r of rows.filter(r => r.error).slice(0, 20)) L.push(`- ${klass(r.gi)} #${r.li + 1}: ${r.error}`); }
  L.push('\n## Uji regresi\n');
  L.push(`- Progres tersimpan (win -> localStorage): ${reg.persist.beforeReload}`);
  L.push(`- Progres bertahan sesudah reload: ${reg.persist.afterReload}`);
  L.push(`- Ulang level mereset done: ${reg.retry.afterRetryDone === false} (done sesudah win=true: ${reg.retry.afterWinDoneWas})`);
  L.push(`- Ganti jenjang 0/5/9/13/14: ${reg.switchBand.join(', ')}`);
  L.push(`- Toggle speaker berdampak ke storage: ${reg.speaker.b4} -> ${reg.speaker.after}`);
  L.push(`- Resize viewport: ${JSON.stringify(reg.resize)}`);
  if (pageErrs.length) { L.push('\n## Page error\n'); for (const e of pageErrs.slice(0, 10)) L.push(`- ${e}`); }
  fs.writeFileSync(path.join(ROOT, 'LAPORAN_VALIDASI.md'), L.join('\n') + '\n');
  console.log(JSON.stringify({ cnt, dupGroups, dupLevels, missingAssets: missingAssets.length, refs: refs.size, pageErrs: pageErrs.length, reg }, null, 1));
})().catch(e => { console.error(e); process.exit(1); });
