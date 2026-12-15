// Audit runtime: jalankan startLevel asli semua level, rekam modul FINAL + topik/prompt/config setelah semua router.
// Pakai: node tools/audit/runtime_audit.cjs  -> audit_output/levels_runtime.csv + audit_runtime.json
const fs = require('fs'), path = require('path');
const puppeteer = require(path.join(__dirname, '..', 'release', 'node_modules', 'puppeteer-core'));
const ROOT = path.join(__dirname, '..', '..');
const OUTD = path.join(ROOT, 'audit_output'); fs.mkdirSync(OUTD, { recursive: true });
const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const csv = s => '"' + String(s == null ? '' : s).replace(/"/g, '""').replace(/\n/g, ' ') + '"';
(async () => {
  const browser = await puppeteer.launch({ executablePath: CHROME, headless: 'new', args: ['--no-sandbox', '--mute-audio'] });
  const page = await browser.newPage();
  await page.setViewport({ width: 900, height: 520 });
  const errors = [];
  page.on('pageerror', e => errors.push(String(e && e.message || e)));
  await page.goto('file:///' + path.join(ROOT, 'index.html').replace(/\\/g, '/'), { waitUntil: 'load', timeout: 60000 });
  await new Promise(r => setTimeout(r, 2500));
  const meta = await page.evaluate(() => ({ GN, counts: LV.map(a => a.length) }));
  const rows = []; let n = 0;
  for (let gi = 0; gi < meta.counts.length; gi++) for (let li = 0; li < meta.counts[gi]; li++) {
    const before = errors.length; let rec = { gi, li, error: '' };
    try {
      const out = await page.evaluate(({ gi, li }) => {
        (0, eval)(`gi=${gi};li=${li};cur='play'`);
        window.requestAnimationFrame = () => 0;
        const t0 = performance.now();
        startLevel();
        const fin = L ? (L.m + (L.X && L.X.k ? ':' + L.X.k : '')) : '';
        for (let k = 0; k < 3; k++) frame(performance.now() + k * 16);
        return {
          moduleFinal: fin, rawModule: L && L.m, subject: (L && L.s) || '', topic: (L && L.t) || '',
          prompt: (L && (L.p || '')), q: (L && L.c && L.c.q) || '', answer: (L && L.c && L.c.a) != null ? String(L.c.a) : '',
          options: (L && L.c && Array.isArray(L.c.o)) ? L.c.o.join(' | ') : '',
          configKeys: (L && L.c) ? Object.keys(L.c).join(',') : '',
          hints: (L && Array.isArray(L.h)) ? L.h.join(' | ') : '',
          ms: Math.round(performance.now() - t0),
        };
      }, { gi, li });
      Object.assign(rec, out);
    } catch (e) { rec.error = String(e && e.message || e); }
    rec.pageErrors = errors.slice(before);
    rec.className = meta.GN[gi];
    rows.push(rec);
    if (++n % 200 === 0) console.log('...' + n);
  }
  const head = ['gi', 'class', 'li', 'level', 'subject', 'topic', 'moduleFinal', 'prompt', 'q', 'answer', 'options', 'configKeys', 'hints', 'ms', 'error'];
  fs.writeFileSync(path.join(OUTD, 'levels_runtime.csv'),
    head.join(',') + '\n' + rows.map(r => [r.gi, r.className, r.li, r.li + 1, r.subject, r.topic, r.moduleFinal, r.prompt, r.q, r.answer, r.options, r.configKeys, r.hints, r.ms, r.error].map(csv).join(',')).join('\n'));
  fs.writeFileSync(path.join(OUTD, 'audit_runtime.json'), JSON.stringify({ rows: rows.length, errors: rows.filter(r => r.error || r.pageErrors.length).length }, null, 1));
  console.log('rows', rows.length, 'errors', rows.filter(r => r.error || r.pageErrors.length).length);
  await browser.close();
})().catch(e => { console.error(e); process.exit(1); });