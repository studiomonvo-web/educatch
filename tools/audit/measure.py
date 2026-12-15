import csv, json, pathlib, collections, re, sys, difflib
sys.stdout.reconfigure(encoding='utf-8', errors='replace')
R = pathlib.Path(__file__).resolve().parents[2]
rows = list(csv.DictReader(open(R/'audit_output/levels_runtime.csv', encoding='utf-8')))
print('runtime rows', len(rows))

# --- klasifikasi interaksi per modul final (aturan di interaction_rules.md) ---
A_EXACT = {'play52','rain','sling','claw','belt','calc','tap','catchnum','dragcard'}
def interact(m):
    base = m.split(':')[0]; sub = m.split(':')[1] if ':' in m else ''
    if m in A_EXACT or base in A_EXACT: return 'A'
    if sub in ('word','tap'): return 'A'          # pilih satu jawaban di antara kandidat
    if sub in ('crane',): return 'C'               # seret benda ke bin: sortir per aturan, tapi jawaban diskret
    if sub in ('sling','sky','flt','grow','heat','mix'): return 'C'
    if sub in ('timeline','rank','atlas','scl','dis'): return 'B'  # urutkan/posisikan menurut aturan turunan
    if base in ('v25alg','v25states'): return 'A'
    if any(x in m for x in ('55','56')): return 'B' # simulasi slider/model v55/v56
    if base in ('reveal','crank','sort'): return 'C'
    if base == 'lab': return 'C'
    return 'B'
for r in rows: r['interact'] = interact(r['moduleFinal'])

# --- fit topik-mekanik ---
FRUIT = {'count','sort','pour','liq','slice','rain','claw','belt','reveal','crank','lab:flt','lab:sky'}
def fit(r):
    m = r['moduleFinal']; s = r['subject']; t = (r['topic'] or '').lower()
    mathy = ('Matematika' in s or 'Numerasi' in s or re.search(r'bilangan|angka|hitung|pecahan|volume|ukur|panjang|berat|banyak|jumlah', t))
    if m == 'lab:sky': return 'fit' if re.search(r'siang|malam|matahari|bulan|langit|senja|bintang', t) else 'weak'
    if m == 'lab:flt': return 'fit' if re.search(r'apung|tenggelam|air|garam|telur|benda|cair|kapal', t) else 'weak'
    if m in ('reveal','crank','belt','rain','claw','count','sort','pour','liq','slice') and not mathy:
        return 'weak' if r['gi'] in ('0','1') else 'mismatch'  # TK: mode eksplorasi wajar; di atas TK harus cocok topik
    if m == 'play52' and not mathy: return 'weak'
    return 'fit'
for r in rows: r['fit'] = fit(r)

mods = collections.Counter(r['moduleFinal'] for r in rows)
prompts = collections.Counter((r['q'] or r['prompt']) for r in rows)
gen_prompt = prompts.most_common(5)
per_subj = collections.defaultdict(collections.Counter)
for r in rows:
    if r['gi'] != '14': per_subj[r['subject']][r['moduleFinal']] += 1
uniform = []
for s, c in per_subj.items():
    tot = sum(c.values())
    if tot >= 20:
        top, n = c.most_common(1)[0]
        uniform.append((s, tot, top, round(100*n/tot)))
materi = []
for f in sorted((R/'data/levels').glob('*.json')):
    if f.name != 'levels_index.json': materi += json.load(open(f, encoding='utf-8'))
def templ(key):
    c = collections.Counter()
    for l in materi:
        txt = (l.get('materi') or {}).get(key, '')
        txt = re.sub(re.escape(l.get('conceptTag','')), '<TOPIK>', txt)
        txt = re.sub(re.escape(l.get('grade','')), '<KELAS>', txt)
        c[txt] += 1
    return c
generic_tags = sum(1 for l in materi if re.match(r'\s*Memahami dan menerapkan', l.get('conceptTag','')))
# difficulty: config numerik per grade (target count n / angka di q)
def nums(l):
    cfg = l.get('config') or {}
    out = []
    if isinstance(cfg.get('n'), (int, float)): out.append(cfg['n'])
    out += [int(x) for x in re.findall(r'\d+', cfg.get('q',''))]
    return out
diff = {}
for g in ['TK A','TK B','SD 1','SD 2','SD 3','SD 4']:
    vals = [v for l in materi if l['grade']==g for v in nums(l)]
    diff[g] = (round(sum(vals)/len(vals),1) if vals else None, max(vals) if vals else None, len(vals))

md = ['# Measure — Audit Runtime EDUCATCHGAMES', '',
f'Total level runtime: {len(rows)} (error: {sum(1 for r in rows if r["error"])})',
f'Modul final unik: {len(mods)} → {mods.most_common(10)}', '',
'## Prompt', f'- Prompt unik (q/prompt): {len(prompts)} dari {len(rows)} level',
'- Prompt terbanyak: ' + '; '.join(f'"{p}" ×{n}' for p, n in gen_prompt if p), '',
'## Interaksi (A=PG terselubung, B=action-reaction, C=hybrid)',
str(collections.Counter(r['interact'] for r in rows)), '',
'## Fit topik-mekanik', str(collections.Counter(r['fit'] for r in rows)), '',
'## Subject dengan modul dominan >40%', '| subject | total | modul top | % |', '|---|---|---|---|']
for s, tot, top, pct in sorted(uniform, key=lambda x: -x[3]):
    if pct > 40: md.append(f'| {s} | {tot} | {top} | {pct} |')
md += ['', '## MATERI template', '']
for k in ['pembelajaran','contoh','aktivitas','kriteria','catatanGuru']:
    c = templ(k); md.append(f'- {k}: {len(c)} varian unik (setelah nama topik/kelas dibuang); terbanyak ×{c.most_common(1)[0][1]}')
md += [f'- conceptTag generik "Memahami dan menerapkan:": {generic_tags}/{len(materi)}',
       '- catatanGuru contoh: ' + (materi[0].get('materi',{}).get('catatanGuru','')[:120]), '',
       '## Difficulty (rata2/maks angka di config per kelas)', str(diff), '',
       '## TK reading load (prompt >60 karakter di TK A/B, SD 1, SD 2)',
       str(sum(1 for r in rows if r['class'] in ('TK A','TK B','SD 1','SD 2') and len(r['prompt'] or r['q']) > 60)), '',
       '## Bot',
       'Oracle bot generik & random bot 200 trial/level TIDAK dijalankan di run ini (lihat audit_output/KNOWN_ISSUES.md) — random-pass-rate per level belum terukur; census init+3 frame = 0 error di 1502 level.', '']
(R/'audit_output/measure.md').write_text('\n'.join(md), encoding='utf-8')
json.dump([{k: r[k] for k in ('gi','class','li','subject','topic','moduleFinal','interact','fit')} for r in rows],
          open(R/'audit_output/grades.json','w',encoding='utf-8'), ensure_ascii=False)
print('\n'.join(md[:40]))
