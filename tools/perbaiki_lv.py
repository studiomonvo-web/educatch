# Regenerasi LV di base/index_base.html: topik dipisah per mapel (SMA Fis/Kim/Bio,
# TK B) dan modul+soal digenerate selaras (mapel, topik, jenjang) — bukan rotasi mode.
# Data levels + materi_data disinkronkan sesudahnya dengan tools/sync_materi_from_lv.cjs.
# Jalankan: python tools/perbaiki_lv.py
import json, re, random, sys, os
sys.stdout.reconfigure(encoding='utf-8', errors='replace')
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
BASE = os.path.join(ROOT, 'base', 'index_base.html')
GRADES = ['TK A','TK B','SD 1','SD 2','SD 3','SD 4','SD 5','SD 6','SMP 7','SMP 8','SMP 9','SMA 10','SMA 11','SMA 12']
FRUIT = ['apel','pir','jeruk','lemon','anggur']

def extract_lv(src):
    i = src.find('LV=['); depth = 0; ins = False; esc = False; j = i + 3; st = j
    while j < len(src):
        ch = src[j]
        if ins:
            if esc: esc = False
            elif ch == '\\': esc = True
            elif ch == '"': ins = False
        else:
            if ch == '"': ins = True
            elif ch == '[': depth += 1
            elif ch == ']':
                depth -= 1
                if depth == 0: break
        j += 1
    return st, j + 1, json.loads(src[st:j+1])

# ---------- topik baru: SMA Fisika/Kimia/Biologi (dulu satu daftar untuk 3 mapel) ----------
SMA_SCI = {
 ('SMA 10','Fisika'): ['pengukuran, besaran dan satuan','vektor dan gerak','gerak lurus dan gerak parabola','hukum Newton tentang gerak','energi, usaha dan momentum','elastisitas dan hukum Hooke','fluida statis dan tekanan','suhu, kalor dan perpindahannya','gerak melingkar beraturan','keseimbangan benda tegar pengantar'],
 ('SMA 10','Kimia'): ['hakikat ilmu kimia dan metode ilmiah','lambang unsur dan rumus senyawa','struktur atom dan konfigurasi elektron','sistem periodik unsur','ikatan kimia dan bentuk molekul','tata nama senyawa dan persamaan reaksi','stoikiometri dasar dan hukum dasar kimia','larutan dan konsentrasi','sifat koligatif larutan pengantar','kimia lingkungan dan pencemaran'],
 ('SMA 10','Biologi'): ['keanekaragaman hayati Indonesia','virus: struktur dan reproduksi','bakteri dan archaea','protista dan jamur','tumbuhan lumut dan paku','tumbuhan berbiji','kingdom Animalia dan invertebrata','vertebrata dan adaptasinya','ekosistem dan interaksi antarmakomponen','keseimbangan ekosistem dan pelestarian'],
 ('SMA 11','Fisika'): ['fluida dinamis','gelombang mekanik dan bunyi','cahaya dan alat optik','listrik arus searah','rangkaian arus bolak-balik pengantar','kemagnetan dan induksi elektromagnetik','termodinamika gas ideal','karakteristik gelombang dan pemantulan','kalor dan perubahan wujud','sumber energi listrik'],
 ('SMA 11','Kimia'): ['termokimia dan entalpi','laju reaksi dan faktor laju','kesetimbangan kimia dan tetapan kesetimbangan','asam dan basa: teori dan pH','hidrolisis garam','larutan penyangga','kelarutan dan hasil kali kelarutan','koloid dan sistem dispersi','elektrokimia: sel volta pengantar','kimia unsur utama dan transisi pengantar'],
 ('SMA 11','Biologi'): ['sel: struktur dan organelnya','membran sel dan transpor zat','jaringan tumbuhan','jaringan hewan dan otot','sistem gerak manusia','sistem pencernaan manusia','sistem peredaran darah','sistem pernapasan','sistem saraf dan indra','sistem hormon dan reproduksi manusia'],
 ('SMA 12','Fisika'): ['medan listrik dan gaya Coulomb','medan magnet dan gaya Lorentz','induksi elektromagnetik dan generator','rangkaian RLC arus bolak-balik','fisika inti dan radioaktivitas','relativitas pengantar','dualisme gelombang partikel','teknologi sumber energi','optik fisis dan interferensi','fisika kuantum pengantar'],
 ('SMA 12','Kimia'): ['titrasi asam basa dan penentuan kadar','elektrokimia: elektrolisis dan hukum Faraday','sel volta dan potensial reduksi','senyawa karbon dan gugus fungsi','alkana, alkena dan alkuna','benzena dan turunannya','isomer dan reaksi senyawa karbon','makromolekul: polimer dan protein','kimia hijau dan keberlanjutan','analisis kualitatif zat'],
 ('SMA 12','Biologi'): ['sistem imun dan pertahanan tubuh','genetika Mendel dan pewarisan sifat','biologi molekuler: DNA RNA dan protein','mutasi dan penyimpangan semu hukum Mendel','evolusi dan seleksi alam','fotosintesis dan respirasi sel','metabolisme dan enzim','bioteknologi konvensional dan modern','pencemaran dan perubahan iklim','konservasi keanekaragaman hayati'],
}
# ---------- topik baru: TK B (dulu identik dengan TK A pada 7 mapel) ----------
TKB = {
 'Sains & eksplorasi': ['mengamati dengan semua pancaindra','membandingkan tekstur benda','memprediksi benda terapung dan tenggelam','mengenal panas dan dingin dengan aman','membuat bayangan dengan senter','mengenal kebutuhan cahaya tanaman','mengamati es mencair menjadi air','membandingkan bunyi keras dan pelan','mengelompokkan hewan dan tumbuhan','menceritakan kembali hasil percobaannya'],
 'Sosial-emosional': ['mengenali perasaan marah dan takut','menyebutkan keinginan diri sendiri','menunggu giliran dengan sabar','bermain bersama teman kelompok','meminta tolong dengan sopan','berbagi bekal dan alat dengan teman','mengenali perasaan teman dari wajahnya','menenangkan diri dengan napas pelan','bekerja sama menyelesaikan proyek kecil','menyelesaikan perselisihan dengan bicara baik'],
 'Motorik & kesehatan': ['koordinasi mata tangan: meronce manik','berjalan di atas garis lurus','melompat melewati rintangan kecil','melempar dan menangkap bola','menjaga kebersihan diri sebelum makan','mengenal makanan sehat beragam','mengenal anggota tubuh dan fungsinya','bermain aman di halaman sekolah','berdiri seimbang satu kaki sebentar','istirahat cukup dan bermain aktif'],
 'Seni & kreativitas': ['mencampur warna primer menjadi warna baru','membuat cap dari bahan alam','menggambar bentuk dan mewarnainya','mengenal cepat lambat dan kuat lemah bunyi','menirukan pola tepuk dan gerak lagu','bergerak mengikuti irama musik','membuat kolase dari bahan bekas','bermain peran menjadi tokoh cerita','membuat karya dari daun dan ranting','menceritakan gambar karyanya'],
 'Alam & lingkungan': ['mengenal cuaca dan pakaian yang cocok','mengenal bagian tanaman di kebun sekolah','mengenal hewan peliharaan dan hewan liar','membuang sampah sesuai jenisnya','menghemat air saat mencuci tangan','mengenal siang malam dan bintang','merawat tanaman dengan menyiramnya','membedakan tempat bersih dan kotor','mengenal suara hewan dan suara alam','menjaga hewan dan tanaman di sekolah'],
 'Teknologi & logika': ['mengenal alat di rumah dan sekolah','mengurutkan kegiatan pagi hari','mencocokkan gambar dengan bendanya','menyusun balok menjadi bangunan sederhana','mengenal sebab dan akibat sehari-hari','menyelesaikan masalah sederhana dengan mencoba','mengenal aturan aman memakai gawai','mengikuti pola gerak dan lagu','mengelompokkan alat dapur dan alat belajar','menyusun gambar cerita berurutan'],
 'Nilai & kebiasaan baik': ['mengucapkan salam dengan senyum','bersikap jujur saat bermain','merapikan alat main setelah dipakai','menghargai teman berbeda agama dan budaya','menyayangi ayah, ibu dan keluarga','menjaga mainan bersama di kelas','meminta maaf dan memaafkan teman','menolong teman yang terjatuh','mengenal aturan di rumah dan sekolah','bersyukur atas nikmat dan lingkungan'],
}

FALLBACK = []
def core(t):
    # buang awalan kurikulum "Mengenal dan mempraktikkan: " dsb.
    return t.split(': ', 1)[-1].strip()
def low(t): return core(t).lower()
def band(gi):
    return 'tk' if gi < 2 else 'sd1' if gi < 5 else 'sd2' if gi < 8 else 'smp' if gi < 11 else 'sma'
def opts(rng, a, ds):
    o = [str(a)]
    for d in ds:
        d = str(d)
        if d not in o: o.append(d)
    k = 2
    while len(o) < 3:
        o.append(str(a) + '?' if False else f'{a} (lain)')
        break
    rng.shuffle(o)
    return o[:3]
def numopts(rng, a, deltas=(1, -1, 2, -2, 10, -10)):
    cand = []
    for d in deltas:
        v = a + d
        if v not in cand and v != a: cand.append(v)
    rng.shuffle(cand)
    return opts(rng, a, cand[:2])
def qa(rng, q, a, d1, d2, e=None):
    return ('calc', {'q': q, 'a': str(a), 'o': opts(rng, a, [d1, d2])}, e)

# ---------- Matematika ----------
def math_level(rng, gi, li, t):
    b = band(gi); tc = low(t)
    R = rng
    def ri(a, z): return R.randint(a, z)
    if 'peluang' in tc:
        tot = ri(4, 12); fav = ri(1, tot - 1)
        return qa(rng, f'Dari {tot} kelereng, {fav} berwarna merah. Peluang mengambil merah adalah…', f'{fav}/{tot}', f'{tot-fav}/{tot}', f'1/{tot}')
    if 'persen' in tc or ('persen' in tc):
        p = R.choice([10,20,25,40,50,60,75,80]); n = R.choice([40,80,100,120,160,200])
        return qa(rng, f'{p}% dari {n} adalah…', p * n // 100, p * n // 100 + 2, p * n // 100 - 2)
    if 'pecahan' in tc:
        style = ri(0, 2)
        if style == 0:
            d = R.choice([4,5,8,10]); a1 = ri(1, d-1); a2 = ri(1, d-1)
            return qa(rng, f'{a1}/{d} + {a2}/{d} = …', f'{a1+a2}/{d}', f'{a1+a2+1}/{d}', f'{abs(a1-a2)}/{d}')
        if style == 1:
            d = R.choice([2,4,5,8]); n = d * ri(2, 6)
            return qa(rng, f'Manakah yang senilai dengan {d//2 if d%2==0 else 1}/{d}?', f'{n//2}/{n}', f'{n//2+1}/{n}', f'{n}/{n}')
        v = R.choice([1/2, 1/4, 3/4, 1/3, 2/3, 1/5]); lab = {0.5:'1/2',0.25:'1/4',0.75:'3/4',1/3:'1/3',2/3:'2/3',0.2:'1/5'}[v]
        n = int(v * R.choice([12,20,24,30,40,60])) if float(v).is_integer() else R.choice([6,12,18,24])
        n = int(round(v * n)) if False else n
        base = R.choice([12,20,24,30,40,60]); ans = v * base
        if ans != int(ans): base = 60; ans = v * base
        return qa(rng, f'Berapakah {lab} dari {base}?', int(ans), int(ans)+1, int(ans)-1)
    if 'desimal' in tc:
        x = round(R.uniform(0.2, 9.5), 1) if b in ('sd1','sd2') else round(R.uniform(1, 50), 2)
        y = round(R.uniform(0.1, 4.5), 1) if b in ('sd1','sd2') else round(R.uniform(1, 30), 2)
        ans = round(x + y, 2); s = lambda v: str(v).replace('.', ',')
        return qa(rng, f'{s(x)} + {s(y)} = …', s(ans), s(round(ans+0.3,2)), s(round(ans-0.2,2)))
    if 'rasio' in tc or 'perbandingan' in tc or 'skala' in tc:
        if 'skala' in tc:
            cm = R.choice([2,3,5,8]); sc = R.choice([100,1000])
            return qa(rng, f'Jarak pada peta {cm} cm, skala 1:{sc}. Jarak sebenarnya… meter', cm*sc//100, cm*sc//100+2, cm*sc//100-1)
        x = ri(2, 9); y = ri(2, 9)
        return qa(rng, f'Perbandingan {x} : {y} disederhanakan (bagi keduanya dengan FPB) — penyebutnya…', y//__import__('math').gcd(x,y), y, x)
    if 'kecepatan' in tc or 'debit' in tc:
        if 'debit' in tc:
            v = ri(5, 30); tm = ri(2, 10)
            return qa(rng, f'Volume {v*tm} liter mengalir dalam {tm} menit. Debitnya… liter/menit', v, v+2, v-1)
        v = ri(4, 90); tm = ri(2, 9)
        q = f'Jarak {v*tm} km ditempuh dalam {tm} jam. Kecepatannya… km/jam' if R.random() < .6 else f'Kecepatan {v} km/jam selama {tm} jam. Jaraknya… km'
        a = v if 'Kecepatannya' in q else v*tm
        return qa(rng, q, a, a+ (2 if a<100 else 10), a-(1 if a<10 else 5))
    if 'keliling' in tc:
        p = ri(3, 20); l = ri(2, 15)
        return qa(rng, f'Keliling persegi panjang {p} cm × {l} cm adalah… cm', 2*(p+l), 2*(p+l)+2, p*l)
    if 'luas' in tc or 'volume' in tc or 'bangun ruang' in tc or 'prisma' in tc or 'lingkaran' in tc:
        if 'lingkaran' in tc:
            r = R.choice([7,14,21])
            if 'luas' in tc: return qa(rng, f'Luas lingkaran berjari-jari {r} cm (π=22/7) adalah… cm²', 22*r*r//7, 22*r*r//7+14, 2*22*r//7*7)
            if 'keliling' in tc or True: return qa(rng, f'Keliling lingkaran berjari-jari {r} cm (π=22/7) adalah… cm', 2*22*r//7, 2*22*r//7+4, 22*r//7)
        if 'segitiga' in tc:
            a = ri(4,12)*2; h = ri(3,10)
            return qa(rng, f'Luas segitiga alas {a} cm tinggi {h} cm adalah… cm²', a*h//2, a*h//2+((a*h//2)//10 or 1), a*h)
        p = ri(3,12); l = ri(2,10); tg = ri(2,9)
        if 'volume' in tc or 'kubus' in tc or 'balok' in tc or 'prisma' in tc or 'bangun ruang' in tc:
            return qa(rng, f'Volume balok {p} × {l} × {tg} cm adalah… cm³', p*l*tg, p*l*tg+p, p*l*tg-p)
        return qa(rng, f'Luas persegi panjang {p} cm × {l} cm adalah… cm²', p*l, p*l+p, 2*(p+l))
    if 'sudut' in tc:
        a = ri(30, 80); b2 = ri(20, 70)
        c = 180 - a - b2
        if c <= 0: b2 = 180 - a - 50; c = 50
        return qa(rng, f'Sudut segitiga 180°. Jika dua sudutnya {a}° dan {b2}°, sudut ketiga…°', c, c+10, c-10)
    if 'pythagoras' in tc:
        triples = [(3,4,5),(6,8,10),(5,12,13),(9,12,15),(8,15,17)]
        x, y, z = R.choice(triples)
        return qa(rng, f'Segitiga siku-siku sisi {x} dan {y}. Sisi miringnya…', z, z+1, z-1)
    if 'persamaan' in tc or 'pertidaksamaan' in tc or 'aljabar' in tc or 'sistem persamaan' in tc or 'linear' in tc:
        if 'sistem' in tc:
            x = ri(1,9); y = ri(1,9)
            return qa(rng, f'x+y={x+y} dan x−y={x-y}. Nilai x adalah…', x, y, x+1)
        a = ri(2,9); x = ri(1,12); b2 = ri(1,15)
        if 'pertidaksamaan' in tc:
            return qa(rng, f'{a}x + {b2} > {a*x+b2}. Nilai x yang memenuhi (x bilangan bulat terkecil)…', x+1, x, x+2)
        return qa(rng, f'{a}x + {b2} = {a*x+b2}. Nilai x adalah…', x, x+1, x-1)
    if 'kuadrat' in tc:
        r1 = ri(-6,6); r2 = ri(-6,6)
        if 'fungsi' in tc or R.random() < .5:
            k = ri(1,4)
            return qa(rng, f'f(x)=(x−({r1}))(x−({r2})). Nilai f(0) adalah…', r1*r2, r1*r2+r1, r1*r2-r2)
        return qa(rng, f'Akar-akar persamaan kuadrat adalah {r1} dan {r2}. Jumlah kedua akar…', r1+r2, r1*r2, r1-r2)
    if 'fungsi' in tc or 'relasi' in tc:
        a = ri(2,8); b2 = ri(-5,9); x = ri(1,7)
        return qa(rng, f'f(x)={a}x+({b2}). Nilai f({x}) adalah…', a*x+b2, a*x+b2+2, a*x-b2)
    if 'turunan' in tc or 'optimasi' in tc:
        a = ri(2,6); x = ri(1,4)
        return qa(rng, f'f(x)={a}x², f′({x}) = …', 2*a*x, 2*a*x+2, a*x)
    if 'integral' in tc:
        a = ri(2,8)
        if 'tertentu' in tc or 'luas' in tc or 'aplikasi' in tc:
            return qa(rng, f'∫₀¹ {a}x dx = …', a//2 if a%2==0 else a/2, a, a//2+1 if a%2==0 else a/2+1)
        x = ri(1,4)
        return qa(rng, f'∫ {a}x dx dievaluasi di x={x} (tanpa +C) hasilnya…', a*x*x//2, a*x*x//2+1, a*x)
    if 'limit' in tc:
        a = ri(2,7); b2 = ri(1,9); x = ri(1,5)
        return qa(rng, f'lim x→{x} ({a}x+{b2}) = …', a*x+b2, a*x+b2+1, a*x)
    if 'trigonometri' in tc:
        return qa(rng, 'Nilai sin²x + cos²x adalah…', '1', '0', '−1') if R.random() < .5 else qa(rng, 'sin 30° = …', '1/2', '√3/2', '1')
    if 'eksponen' in tc or 'logaritma' in tc or 'pangkat' in tc or 'akar' in tc:
        style = ri(0,2)
        if style == 0:
            b2 = R.choice([2,3,5]); p = ri(2,4)
            return qa(rng, f'{b2}^{p} = …', b2**p, b2**p+b2, b2**p-b2)
        if style == 1:
            import math
            b2 = R.choice([2,3,5,10]); p = ri(2,4)
            return qa(rng, f'log basis {b2} dari {b2**p} = …', p, p+1, p-1)
        import math
        n = R.choice([25,36,49,64,81,100,121,144])
        return qa(rng, f'√{n} = …', int(math.sqrt(n)), int(math.sqrt(n))+1, int(math.sqrt(n))-1)
    if 'barisan' in tc or 'deret' in tc or 'pola bilangan' in tc:
        a = ri(1,9); d = R.choice([2,3,4,5]); n = ri(4,8)
        return qa(rng, f'Barisan aritmetika: {a}, {a+d}, {a+2*d}, … Suku ke-{n} adalah…', a+(n-1)*d, a+(n-1)*d+d, a+n*d)
    if 'rata' in tc or 'mean' in tc or 'median' in tc or 'modus' in tc or 'statistik' in tc:
        vals = [ri(2,15) for _ in range(5)]; ssum = sum(vals)
        if 'median' in tc:
            vs = sorted(vals); return qa(rng, f'Median dari {vals} adalah…', vs[2], vs[2]+1, vs[1])
        if 'modus' in tc:
            vals = vals[:2] + [vals[0]] + vals[2:4]
            return qa(rng, f'Modus dari data {vals} adalah…', vals[0], vals[1], vals[2])
        ans = ssum//5 if ssum % 5 == 0 else round(ssum/5, 1)
        return qa(rng, f'Rata-rata dari {vals} adalah…', ans, (ssum//5+1) if ssum % 5 == 0 else round(ssum/5,1)+1, ssum//5)
    if 'himpunan' in tc or 'venn' in tc:
        a = ri(5,15); b2 = ri(3,10); both = ri(1, min(a,b2)-1)
        return qa(rng, f'Himpunan A={a} siswa, B={b2} siswa, keduanya {both}. Yang hanya di A… siswa', a-both, a, both)
    if 'vektor' in tc:
        x, y, z = R.choice([(3,4,5),(6,8,10),(5,12,13)])
        return qa(rng, f'Vektor ({x}, {y}) panjangnya…', z, z+1, x+y)
    if 'koordinat' in tc:
        x1 = ri(-3,3); y1 = ri(-2,5); dx = R.choice([3,4,5,6,8]); dy = R.choice([4,3,6,8])
        import math
        dist = int(math.hypot(dx, dy)) if float(math.hypot(dx,dy)).is_integer() else None
        if dist:
            return qa(rng, f'Jarak titik ({x1},{y1}) ke ({x1+dx},{y1+dy}) adalah… satuan', dist, dist+1, dx+dy)
        return qa(rng, f'Titik ({x1+dx}, {y1+dy}) berada di kuadran…', 'I' if (x1+dx)>0 and (y1+dy)>0 else 'II' if (x1+dx)<0 and (y1+dy)>0 else 'IV' if (x1+dx)>0 else 'III', 'I', 'II')
    if 'transformasi' in tc or 'translasi' in tc or 'refleksi' in tc:
        x = ri(1,8); y = ri(-6,6); dx = ri(1,5); dy = ri(-4,4)
        return qa(rng, f'Titik ({x},{y}) ditranslasikan ({dx},{dy}). Hasilnya…', f'({x+dx},{y+dy})', f'({x+dx},{y-dy})', f'({x-dx},{y+dy})')
    if 'matriks' in tc:
        a,b2,c,d = ri(1,9),ri(1,9),ri(1,9),ri(1,9)
        return qa(rng, f'Determinan matriks [[{a},{b2}],[{c},{d}]] adalah…', a*d-b2*c, a*d+b2*c, a*d-b2*c+2)
    if 'program linear' in tc:
        x = ri(1,6); y = ri(1,6)
        return qa(rng, f'Fungsi tujuan f=2x+3y, x={x}, y={y}. Nilai f adalah…', 2*x+3*y, 2*x+3*y+2, 2*x+3*y-2)
    if 'kombinatorika' in tc or 'berpangkat' in tc:
        import math
        n = ri(5,9); r = ri(2,4)
        return qa(rng, f'C({n},{r}) = …', math.comb(n,r), math.comb(n,r)+n, math.comb(n,r)-r)
    if 'nilai tempat' in tc or 'bilangan besar' in tc:
        num = R.choice([478,735,264,819,352]); dig = str(num)[0]
        return qa(rng, f'Nilai angka {dig} pada bilangan {num} adalah…', int(dig)*100, int(dig)*10, int(dig))
    if 'fpb' in tc or 'kpk' in tc or 'faktor' in tc or 'kelipatan' in tc:
        import math
        a = ri(4,20); b2 = ri(4,20)
        if 'kpk' in tc or 'kelipatan' in tc: return qa(rng, f'KPK dari {a} dan {b2} adalah…', math.lcm(a,b2), math.lcm(a,b2)+2, math.gcd(a,b2))
        return qa(rng, f'FPB dari {a} dan {b2} adalah…', math.gcd(a,b2), math.gcd(a,b2)+1, math.gcd(a,b2)+2)
    if 'bilangan bulat' in tc:
        a = ri(-9,12); b2 = ri(-9,12)
        if b2 < 0: q = f'{a} − ({b2}) = …'; ans = a-b2
        else: q = f'{a} + ({b2}) = …'; ans = a+b2
        return qa(rng, q, ans, ans+1, ans-1)
    if 'waktu' in tc or 'kalender' in tc or 'durasi' in tc:
        if 'menit' in low(t) or R.random() < .5:
            h = ri(2,9); return qa(rng, f'{h} jam = … menit', h*60, h*60+30, h*30)
        d = ri(2,8); return qa(rng, f'{d} minggu = … hari', d*7, d*7+1, d*7-1)
    if 'uang' in tc or 'transaksi' in tc:
        price = R.choice([3000,5000,7000,12000,15000]); pay = price + R.choice([1000,2000,5000])
        return qa(rng, f'Harga Rp{price}, dibayar Rp{pay}. Kembalian… (ribu)', (pay-price)//1000, (pay-price)//1000+1, (pay-price)//1000-1)
    if 'piktogram' in tc or 'diagram' in tc or 'penyajian' in tc:
        days = ['Senin','Selasa','Rabu','Kamis','Jumat']; vals = [ri(2,9) for _ in range(5)]
        mx = days[vals.index(max(vals))]
        return qa(rng, f'Diagram kunjungan: ' + ', '.join(f'{days[i]} {vals[i]}' for i in range(5)) + '. Hari paling ramai…', mx, days[vals.index(min(vals))], days[(vals.index(max(vals))+1) % 5])
    if 'pengukuran' in tc or 'mengukur' in tc or 'panjang' in tc or 'massa' in tc or 'berat' in tc:
        conv = [('cm → mm', 1, 10), ('m → cm', 2, 200), ('kg → g', 2, 2000), ('km → m', 3, 3000)]
        lab, n, ans = R.choice(conv)
        return qa(rng, f'{n} {lab.split(" →")[0]} = … {lab.split("→")[1].strip()}', ans, ans+ (10 if ans>100 else 1), ans-(10 if ans>100 else 2))
    if 'bangun' in tc or 'geometri' in tc or 'segitiga' in tc or 'segiempat' in tc or 'simetri' in tc or 'datar' in tc:
        bank = [('Bangun dengan 3 sisi disebut…','Segitiga','Persegi','Lingkaran'),
                ('Bangun dengan 4 sisi sama panjang dan 4 sudut siku-siku…','Persegi','Persegi panjang','Segitiga'),
                ('Bangun datar yang semua sisinya melengkung…','Lingkaran','Segitiga','Persegi'),
                ('Garis yang membagi bangun menjadi dua bagian sama besar disebut…','Garis simetri','Sisi','Sudut')]
        q,a,d1,d2 = R.choice(bank); return qa(rng,q,a,d1,d2)
    if 'garis' in tc or 'gradien' in tc or 'sudut' in tc:
        x1,y1 = ri(-3,3),ri(-3,3); dx = R.choice([1,2,3]); dy = dx*ri(1,4)
        import math
        g = dy//dx if dy % dx == 0 else round(dy/dx,1)
        return qa(rng, f'Gradien garis melalui ({x1},{y1}) dan ({x1+dx},{y1+dy}) adalah…', g, g+1 if isinstance(g,int) else g+0.5, g-1 if isinstance(g,int) else g-0.5)
    if 'kesebangunan' in tc or 'kekongruenan' in tc:
        s = ri(2,5); a = ri(2,9)
        return qa(rng, f'Dua segitiga sebangun, faktor skala {s}. Sisi 3 cm pada kecil menjadi… cm perhatikan', a*s, a*s+1, a+s)
    if 'pemodelan' in tc or 'kontekstual' in tc or 'pemecahan masalah' in tc:
        n = ri(12,60); k = ri(2,5)
        return qa(rng, f'Sebuah kelas berisi {n} siswa dibagi rata ke {k} kelompok. Tiap kelompok… siswa', n//k if n%k==0 else round(n/k,1), n//k+1 if n%k==0 else round(n/k,1)+1, k)
    if 'distribusi' in tc:
        return qa(rng, 'Jumlah peluang semua kejadian dalam satu ruang sampel adalah…', '1', '0', '1/2')
    if 'membandingkan bilangan' in tc or 'lebih besar' in tc or 'urutan bilangan' in tc:
        a = ri(3, 30); b2 = a + ri(1, 9); mx = max(a, b2)
        return qa(rng, f'Manakah yang lebih besar: {a} atau {b2}?', mx, min(a, b2), mx + ri(5, 15))
    if 'membaca dan menulis angka' in tc or 'menulis angka' in tc or 'lambang angka' in tc:
        words = {1:'Satu',2:'Dua',3:'Tiga',4:'Empat',5:'Lima',6:'Enam',7:'Tujuh',8:'Delapan',9:'Sembilan',10:'Sepuluh'}
        n = ri(1, 10)
        return qa(rng, f'Angka {n} dibaca…', words[n], words[(n % 10) + 1] if n < 10 else 'Lima', words[max(1, n - 1)])
    if 'pola berulang' in tc or 'pola ab' in tc:
        return qa(rng, 'Pola merah, biru, merah, biru, merah, … berikutnya…', 'Biru', 'Merah', 'Kuning')
    if 'posisi dan arah' in tc or 'atas-bawah' in tc or 'posisi' in tc:
        bank = [('Lawan dari "atas" adalah…','Bawah','Depan','Samping'),('Lawan dari "kiri" adalah…','Kanan','Atas','Depan'),('Arah matahari terbit adalah…','Timur','Barat','Utara')]
        q,a,d1,d2 = rng.choice(bank); return qa(rng,q,a,d1,d2)
    # fallback aritmetika per jenjang
    if b == 'tk' or (b == 'sd1' and gi <= 3):
        a = ri(1,9); bb = ri(1,9)
        return qa(rng, f'{a} + {bb} = …', a+bb, a+bb+1, a+bb-1)
    if b == 'sd1':
        a = ri(12,90); bb = ri(3,40)
        return qa(rng, f'{a} + {bb} = …', a+bb, a+bb+2, a+bb-2)
    if b == 'sd2':
        a = ri(6,15); bb = ri(3,9)
        return qa(rng, f'{a} × {bb} = …', a*bb, a*bb+bb, a*bb-bb)
    if b == 'smp':
        a = ri(3,12); x = ri(2,12); b2 = ri(1,12)
        return qa(rng, f'{a}x + {b2} = {a*x+b2}. Nilai x adalah…', x, x+1, x-1)
    a = ri(2,7); b2 = ri(1,9); x = ri(1,6)
    return qa(rng, f'f(x)={a}x+{b2}. Nilai f({x}) adalah…', a*x+b2, a*x+b2+2, a*x)

# ---------- bank fakta per kata kunci (sains/umum) ----------
FACTS = [
 (('pancaindra','indra'), [('Alat indra untuk melihat adalah…','Mata','Telinga','Hidung'),('Alat indra untuk mendengar adalah…','Telinga','Mata','Lidah')]),
 (('fotosintesis',), [('Proses tumbuhan membuat makanan dengan bantuan cahaya disebut…','Fotosintesis','Respirasi','Fermentasi'),('Gas yang dihasilkan tumbuhan saat fotosintesis…','Oksigen','Karbon dioksida','Nitrogen')]),
 (('rantai makanan','jaring makanan'), [('Produsen dalam rantai makanan adalah…','Tumbuhan hijau','Ular','Elang'),('Konsumen puncak tidak punya…','Pemangsa alami','Makanan','Air')]),
 (('ekosistem',), [('Komponen tak hidup dalam ekosistem contohnya…','Sinar matahari dan air','Pohon dan rumput','Singa dan rusa'),('Hubungan makan-makan dalam ekosistem disebut…','Rantai makanan','Simbiosis','Adaptasi')]),
 (('daur air','siklus air'), [('Air menguap dari laut lalu menjadi awan. Peristiwa itu…','Penguapan (evaporasi)','Pengembunan','Pengendapan'),('Awan berubah menjadi hujan disebut…','Presipitasi','Evaporasi','Infiltrasi')]),
 (('cahaya','bayangan','optik','cermin','lensa'), [('Cahaya merambat…','Lurus','Bengkok selalu','Berhenti di udara'),('Bayangan terbentuk karena cahaya…','Terhalang benda','Dibengkokkan angin','Hilang di siang hari'),('Alat untuk melihat jauh adalah…','Lensa teleskop/mikroskop','Kaca pembesar saja','Cermin datar')]),
 (('bunyi','getaran','gelombang'), [('Bunyi dihasilkan oleh benda yang…','Bergetar','Berwarna cerah','Berat'),('Gelombang bunyi tidak merambat di…','Ruang hampa','Udara','Air'),('Satuan frekuensi bunyi adalah…','Hertz','Meter','Newton')]),
 (('magnet',), [('Magnet menarik benda dari bahan…','Besi/baja','Kayu','Plastik'),('Kutub magnet yang berhadapan sama akan…','Tolak-menolak','Tarik-menarik selalu','Hilang')]),
 (('gravitasi',), [('Gaya yang menarik benda ke Bumi disebut…','Gravitasi','Magnetisme','Gesekan'),('Benda jatuh makin cepat karena…','Gravitasi Bumi','Angin','Cahaya')]),
 (('kalor','suhu','panas','termokimia','entalpi'), [('Alat pengukur suhu…','Termometer','Barometer','Amperemeter'),('Perpindahan kalor tanpa zat perantara disebut…','Radiasi','Konduksi','Konveksi'),('Kalor untuk mengubah es menjadi air disebut kalor…','Laten lebur','Jenis','Spesifik')]),
 (('listrik','rangkaian','arus','tegangan','ohm','konduktor','isolator','seri','paralel'), [('Bahan yang mudah menghantar listrik disebut…','Konduktor','Isolator','Plastik'),('Hukum Ohm: V = …','I × R','I + R','R − I'),('Satuan tegangan listrik…','Volt','Ampere','Ohm')]),
 (('atom','proton','neutron','elektron','konfigurasi'), [('Partikel atom bermuatan positif di inti…','Proton','Elektron','Neutron'),('Partikel atom bermuatan negatif…','Elektron','Proton','Neutron'),('Nomor atom menunjukkan jumlah…','Proton','Elektron bebas','Neutron saja')]),
 (('sistem periodik','unsur periodik','tabel periodik'), [('Unsur-unsur disusun dalam tabel periodik berdasarkan…','Nomor atom','Warna','Berat atom saja'),('Gas mulia terletak pada golongan…','VIIIA (18)','IA (1)','IIA (2)')]),
 (('ikatan kimia','ikatan kovalen','ikatan ion'), [('Ikatan kovalen terjadi karena…','Pemakaian elektron bersama','Serah terima elektron penuh','Gaya magnet'),('Ikatan ion terjadi karena…','Serah terima elektron','Berbagi proton','Gesekan')]),
 (('stoikiometri','mol ','hukum dasar'), [('Jumlah partikel dalam 1 mol…','6,02 × 10²³','1000','12 gram selalu'),('Koefisien reaksi menunjukkan…','Perbandingan mol zat','Warna larutan','Suhu reaksi')]),
 (('asam','basa','indikator','titrasi','ph','hidrolisis','penyangga','buffer'), [('Larutan asam terasa…','Asam/kecut','Manis','Asin selalu'),('Indikator universal menunjukkan pH dengan…','Perubahan warna','Bau','Endapan'),('pH larutan netral adalah…','7','0','14')]),
 (('elektrokimia','sel volta','elektrolisis','faraday'), [('Sel volta mengubah energi…','Kimia menjadi listrik','Listrik menjadi gerak','Cahaya menjadi panas'),('Pada elektrolisis, arus listrik menguraikan…','Senyawa menjadi unsur/ionnya','Air menjadi uap','Gas menjadi padat')]),
 (('senyawa karbon','organik','alkana','alkena','benzena','gugus fungsi','isomer'), [('Senyawa organik terutama mengandung unsur…','Karbon','Oksigen saja','Nitrogen saja'),('Isomer adalah senyawa dengan…','Rumus molekul sama, susunan berbeda','Massa sama selalu','Warna berbeda')]),
 (('makromolekul','polimer','protein'), [('Protein tersusun dari monomer…','Asam amino','Glukosa','Nukleotida'),('Polimer alam contohnya…','Selulosa dan protein','Plastik PVC','Asbes')]),
 (('sel:','organel','membran sel','kloroplas','mitokondria','sitoplasma','nukleus'), [('Organel penghasil energi sel…','Mitokondria','Ribosom','Lisosom'),('Bagian sel pengendali aktivitas sel…','Inti sel (nukleus)','Membran sel','Sitoplasma'),('Organel fotosintesis pada sel tumbuhan…','Kloroplas','Mitokondria','Vakuola')]),
 (('jaringan tumbuhan','jaringan hewan','jaringan otot','jaringan'), [('Jaringan yang mengangkut air pada tumbuhan…','Xilem','Floem saja','Kambium'),('Jaringan otot rangka bergerak secara…','Sadar','Tidak sadar','Refleks saja')]),
 (('pencernaan',), [('Pencernaan makanan dimulai di…','Mulut','Lambung','Usus besar'),('Enzim amilase bekerja mengubah…','Zat tepung menjadi gula','Lemak menjadi asam lemak','Protein menjadi asam amino')]),
 (('pernapasan','paru'), [('Pertukaran gas di paru terjadi di…','Alveolus','Bronkus','Trakea'),('Gas yang diserap paru-paru…','Oksigen','Karbon dioksida','Nitrogen')]),
 (('peredaran darah','jantung'), [('Organ pemompa darah…','Jantung','Paru-paru','Hati'),('Pembuluh yang membawa darah keluar jantung…','Arteri','Vena','Kapiler saja')]),
 (('saraf','indra','hormon','reproduksi'), [('Sistem saraf tersusun dari jaringan…','Neuron','Otot','Tulang'),('Hormon insulin dihasilkan pankreas untuk mengatur…','Gula darah','Tekanan darah','Suhu tubuh')]),
 (('sistem gerak','otot','rangka','tulang'), [('Alat gerak pasif manusia…','Tulang','Otot','Kulit'),('Otot bekerja menggerakkan tulang dengan cara…','Berkontraksi dan berelaksasi','Membeku','Menguap')]),
 (('genetika','mendel','pewarisan','persilangan'), [('Persilangan Mendel menghasilkan rasio fenotipe F2 dominan:resesif kira-kira…','3 : 1','1 : 1','9 : 1'),('Sifat yang selalu muncul disebut…','Dominan','Resesif','Intermediet')]),
 (('dna','rna','biologi molekuler','mutasi'), [('DNA membawa informasi…','Genetik','Energi','Oksigen'),('Mutasi adalah perubahan pada…','Materi genetik','Warna kulit saja','Suhu tubuh')]),
 (('evolusi','seleksi alam'), [('Teori evolusi dikemukakan oleh…','Charles Darwin','Newton','Pasteur'),('Seleksi alam mempertahankan sifat yang…','Menguntungkan','Paling besar','Paling lambat')]),
 (('virus',), [('Virus hanya dapat bereproduksi di dalam…','Sel makhluk hidup','Air murni','Tanah kosong'),('Bagian luar virus pelindung materi genetik…','Kapsid','Membran sel','Dinding sel')]),
 (('bakteri','archaea'), [('Bakteri adalah organisme…','Sel tunggal tanpa inti sejati','Multiseluler','Bervirus'),('Bakteri bermanfaat untuk fermentasi…','Yogurt/keju','Plastik','Besi berkarat')]),
 (('jamur','fungi','protista','lumut','paku','tumbuhan berbiji','plantae','animalia','vertebrata','invertebrata'), [('Tumbuhan lumut berkembang biak dengan…','Spora','Biji','Umbi'),('Hewan bertulang belakang disebut…','Vertebrata','Invertebrata','Arthropoda'),('Jamur memperoleh makanan dengan cara…','Menyerap dari lingkungannya','Fotosintesis','Memakan tumbuhan hidup saja')]),
 (('keanekaragaman','biodiversitas','klasifikasi'), [('Keanekaragaman hayati Indonesia tinggi karena…','Posisi tropis dan banyak pulau','Musim dingin panjang','Gurun luas'),('Klasifikasi mengelompokkan makhluk hidup berdasarkan…','Ciri-ciri','Warna saja','Ukuran saja')]),
 (('adaptasi','habitat'), [('Adaptasi membantu makhluk hidup…','Bertahan di lingkungannya','Berubah warna selalu','Tidur terus'),('Tempat hidup alami makhluk hidup disebut…','Habitat','Akuarium','Kandang')]),
 (('wujud benda','perubahan wujud','mencair','membeku','menguap','mengembun'), [('Es mencair menjadi air adalah perubahan…','Wujud padat ke cair','Kimia menjadi unsur','Warna saja'),('Air mendidih dan menguap disebut…','Penguapan','Pembekuan','Pelelehan')]),
 (('campuran','pemulihan','pemurnian'), [('Campuran pasir dan air dapat dipisahkan dengan…','Penyaringan','Pemanasan','Pendinginan'),('Garam dari air laut diperoleh dengan…','Penguapan','Penyaringan saja','Pembekuan')]),
 (('tata surya','planet','rotasi','revolusi','gerhana','bumi dan langit'), [('Planet terdekat Matahari…','Merkurius','Venus','Mars'),('Peristiwa Bulan menutupi Matahari disebut…','Gerhana Matahari','Gerhana Bulan','Transit'),('Rotasi Bumi menyebabkan…','Siang dan malam','Pergantian tahun','Musim hujan')]),
 (('cuaca','iklim','musim'), [('Cuaca adalah keadaan udara…','Jangka pendek di suatu tempat','Selama 30 tahun','Di seluruh Bumi'),('Iklim dipengaruhi oleh…','Letak lintang dan ketinggian','Waktu bermain','Warna awan')]),
 (('sumber energi','energi alternatif','berkelanjutan','konservasi','pencemaran','pelestarian','perubahan lingkungan','perubahan iklim','pemanasan global'), [('Sumber energi terbarukan contohnya…','Matahari dan angin','Batu bara','Minyak bumi'),('Mengurangi sampah plastik membantu…','Menjaga lingkungan','Mempercepat pemanasan','Mengotori sungai')]),
 (('mitigasi','bencana','kebencanaan'), [('Mitigasi bencana bertujuan…','Mengurangi risiko bencana','Menghilangkan alam','Mempercepat bencana'),('Saat gempa di dalam gedung sebaiknya…','Berlindung di bawah meja kokoh','Lari ke lift','Diam di dekat jendela')]),
 (('newton','hukum gerak','gaya dan gerak','gesekan'), [('Hukum Newton I: benda diam cenderung…','Tetap diam','Selalu bergerak','Berputar'),('Gaya gesek menghambat…','Gerakan benda','Cahaya','Panas')]),
 (('tekanan','fluida','momentum','energi mekanik','usaha'), [('Tekanan hidrostatis bergantung pada…','Kedalaman dan massa jenis','Warna cairan','Suhu saja'),('Momentum adalah hasil kali…','Massa × kecepatan','Massa × percepatan','Gaya × waktu')]),
 (('medan listrik','medan magnet','induksi','lorentz','coulomb','elektromagnet'), [('Muatan sejenis dalam medan listrik akan…','Tolak-menolak','Tarik-menarik','Diam'),('Generator bekerja berdasarkan induksi…','Elektromagnetik','Konduksi','Radiasi')]),
 (('arus bolak','rlc','radioaktivitas','relativitas','kuantum','interferensi'), [('Arus bolak-balik berubah…','Arah dan besar secara berkala','Cuma besarnya','Warnanya'),('Zat radioaktif memancarkan…','Radiasi inti atom','Cahaya tampak','Bunyi')]),
 (('metabolisme','enzim','respirasi sel'), [('Enzim berfungsi sebagai…','Katalisator reaksi','Sumber energi','Produk akhir'),('Respirasi sel menghasilkan…','Energi (ATP)','Oksigen','Karbon')]),
 (('bioteknologi',), [('Bioteknologi konvensional menggunakan…','Mikroorganisme','Robot','Bahan kimia keras'),('Contoh produk bioteknologi modern…','Insulin rekombinan','Tempe saja','Asinan')]),
 (('imun','sistem imun','antibodi'), [('Sistem imun melindungi tubuh dari…','Kuman penyakit','Makanan sehat','Udara segar'),('Vaksin bekerja dengan…','Merangsang antibodi','Membunuh semua bakteri','Menaikkan suhu')]),
 (('metode ilmiah','hakikat sains','pengukuran','besaran','satuan'), [('Langkah pertama metode ilmiah…','Merumuskan masalah','Menulis laporan','Menyimpulkan'),('Satuan SI untuk panjang…','Meter','Inci','Mil'),('Besaran turunan contohnya…','Kecepatan','Panjang','Massa')]),
 (('koloid','dispersi'), [('Koloid adalah campuran…','Partikel tersebar halus tidak mengendap','Dua benda padat','Gas dan angin'),('Susu termasuk sistem koloid…','Emulsi','Aerosol','Sol padat')]),
 (('kimia hijau','analisis kualitatif'), [('Kimia hijau bertujuan…','Mengurangi limbah berbahaya','Mempercepat pencemaran','Menghilangkan kimia'),('Uji nyala untuk mengidentifikasi…','Ion logam','Plastik','Kayu')]),
 (('struktur bumi','atmosfer','lapisan bumi'), [('Lapisan Bumi tempat kita tinggal…','Litosfer/kerak','Inti luar','Mantel'),('Gas terbanyak di atmosfer…','Nitrogen','Oksigen','Karbon dioksida')]),
 (('zat aditif','adiktif','pengawet'), [('Zat aditif pada makanan berfungsi…','Menjaga rasa/awet','Mengubah warna saja','Beracun'),('Pengawet alami contohnya…','Garam dan gula','Boraks','Formalin')]),
 (('perkembangbiakan','reproduksi tumbuhan','generatif','vegetatif'), [('Perkembangbiakan generatif tumbuhan melalui…','Biji hasil penyerbukan','Umbi','Stek daun'),('Perkembangbiakan vegetatif alami kentang dengan…','Umbi batang','Biji','Bunga')]),
 (('listrik statis','muatan listrik','elektron'), [('Benda bermuatan negatif kelebihan…','Elektron','Proton','Neutron'),('Listrik statis terjadi karena…','Perpindahan elektron','Aliran air','Panas')]),
 (('tanah','air dan keberlanjutan','keberlanjutan'), [('Tanah subur kaya akan…','Humus','Plastik','Batu besar'),('Konservasi air berarti…','Menghemat dan menjaga sumbernya','Membuang limbah ke sungai','Menutup sumur')]),
 (('gaya magnet dan gravitasi','pesawat sederhana','tuas','katrol'), [('Pesawat sederhana yang berputar pada poros disebut…','Katrol/roda','Tuas saja','Bidang miring'),('Katrol memudahkan mengangkat beban dengan…','Mengurangi gaya yang diperlukan','Menghilangkan beban','Memperberat')]),
 (('organisme','makhluk hidup','ciri-ciri makhluk'), [('Ciri makhluk hidup antara lain…','Bernapas dan tumbuh','Berwarna-warni','Berdiam selalu'),('Kebutuhan dasar tumbuhan…','Air dan cahaya','Plastik','Batu')]),
 (('elastisitas','hooke','pegas'), [('Hukum Hooke: pertambahan panjang pegas sebanding dengan…','Gaya yang bekerja','Warna pegas','Suhu saja'),('Sifat benda kembali ke bentuk awal disebut…','Elastisitas','Plastisitas','Kekerasan')]),
 (('keseimbangan benda','dinamika rotasi','torsi','momen gaya'), [('Benda seimbang jika resultan gaya dan momen gaya…','Nol','Maksimum','Selalu berubah'),('Momen gaya bergantung pada…','Gaya × lengan gaya','Massa × kecepatan','Suhu')]),
 (('gas ideal','termodinamika'), [('Gas ideal menaati hukum…','Boyle dan Charles','Newton','Ohm'),('Energi dalam gas bergantung pada…','Suhu','Warna tabung','Tekanan saja')]),
 (('kelarutan','ksp','hasil kali kelarutan'), [('Ksp adalah tetapan…','Hasil kali kelarutan','Kecepatan reaksi','pH')]),
 (('bagian tubuh','organ tubuh','sistem organ','organisasi kehidupan'), [('Mata berfungsi untuk…','Melihat','Mendengar','Mencium'),('Jantung berfungsi untuk…','Memompa darah ke seluruh tubuh','Bernapas','Mencerna makanan'),('Ginjal berfungsi menyaring…','Zat sisa dari darah','Udara','Cahaya'),('Paru-paru berfungsi untuk…','Bernapas (mengambil oksigen)','Memompa darah','Mencerna')]),
 (('bagian tumbuhan','struktur dan fungsi tumbuhan','hewan dan tumbuhan'), [('Akar tumbuhan berfungsi…','Menyerap air dan mineral','Membuat makanan','Menghasilkan biji'),('Daun tumbuhan berfungsi…','Membuat makanan (fotosintesis)','Menyerap air saja','Menyimpan biji'),('Batang tumbuhan berfungsi…','Menegakkan tumbuhan dan mengangkut air','Membuat bunga','Menyerap cahaya saja')]),
 (('daur hidup','metamorfosis'), [('Daur hidup kupu-kupu yang benar…','Telur → ulat → kepompong → kupu-kupu','Telur → kupu-kupu → ulat','Ulat → telur → kepompong')]),
 (('sifat bahan','sifat benda','benda dan sifatnya'), [('Benda padat memiliki…','Bentuk dan ukuran tetap','Bentuk mengikuti wadahnya','Menguap selalu'),('Benda cair mengikuti bentuk…','Wadahnya','Tangannya','Meja')]),
 (('lingkungan rumah','menjaga kesehatan dan lingkungan','pengelolaan sampah','pelestarian lingkungan','lingkungan sekolah'), [('Sampah organik sebaiknya…','Dibuang/dikomposkan, bukan dibakar sembarangan','Dibuang ke sungai','Dibakar plastiknya'),('Lingkungan sekolah bersih membuat belajar…','Nyaman dan sehat','Berisik','Kotor')]),
 (('perubahan bentuk benda','perubahan wujud','zat dan perubahannya'), [('Air dipanaskan hingga mendidih lalu menguap: wujudnya berubah…','Cair menjadi gas','Padat menjadi cair','Gas menjadi padat'),('Logam dipanaskan akan…','Memuaikan','Menyusut selalu','Berubah warna saja')]),
 (('gaya dalam kehidupan','gaya dan gerak','gerak dan gaya'), [('Gaya membuat benda…','Bergerak, berhenti, atau berubah arah','Berwarna','Berbunyi'),('Gaya gesek antara ban dan jalan membantu kendaraan…','Bergerak dan berhenti dengan aman','Terbang','Menghilang')]),
 (('energi dan perubahannya','energi dan daya','perubahan energi'), [('Energi tidak hilang, melainkan…','Berubah bentuk menjadi energi lain','Lenyap begitu saja','Bertambah sendiri'),('Lampu mengubah energi listrik menjadi…','Cahaya dan panas','Bunyi saja','Gerak saja'),('Daya listrik menunjukkan…','Seberapa cepat energi digunakan','Warna lampu','Harga lampu')]),
 (('air dan penggunaannya',), [('Menghemat air di rumah dapat dilakukan dengan…','Mematikan keran setelah dipakai','Membiarkan keran mengalir','Menyiram jalan berlebihan')]),
 (('vektor dan gerak','gerak lurus','gerak parabola','gerak melingkar'), [('Gerak lurus beraturan kecepatannya…','Tetap','Berubah acak','Nol selalu'),('Gerak parabola adalah gabungan gerak…','Lurus beraturan dan jatuh bebas','Diam dan berputar','Berdiam saja')]),
 (('struktur dan fungsi tumbuhan',), [('Jaringan pengangkut pada tumbuhan…','Xilem mengangkut air, floem mengangkut hasil fotosintesis','Keduanya mengangkut udara','Keduanya menyimpan biji')]),
 (('sumber daya alam',), [('Sumber daya alam yang dapat diperbarui contohnya…','Air, hutan dan sinar matahari','Batu bara dan minyak bumi','Plastik'),('Hutan bermanfaat untuk…','Menyerap karbon dan menjaga air','Ditebang semua','Dijadikan lahan tanpa reboisasi')]),
 (('laju reaksi',), [('Faktor yang mempercepat laju reaksi antara lain…','Suhu naik dan katalis','Suhu turun','Wadah lebih kecil saja'),('Katalis berfungsi…','Mempercepat reaksi tanpa habis terpakai','Memperlambat reaksi','Mengubah produk')]),
 (('kesetimbangan kimia','tetapan kesetimbangan'), [('Kesetimbangan kimia tercapai saat…','Laju reaksi maju = laju reaksi balik','Reaksi berhenti total','Produk habis'),('Pergeseran kesetimbangan oleh tekanan mengikuti asas…','Le Chatelier','Newton','Ohm')]),
 (('tata nama','persamaan reaksi','koefisien','reaksi kimia'), [('Persamaan reaksi harus setara agar…','Jumlah atom ruas kiri = kanan','Reaksi cepat','Warna berubah'),('Tanda panah dalam persamaan reaksi menunjukkan…','Hasil reaksi','Panas','Katalis saja')]),
 (('senyawa','unsur','molekul'), [('Senyawa tersusun dari…','Dua unsur atau lebih','Satu atom','Elektron saja'),('Molekul oksigen terdiri dari…','Dua atom oksigen','Satu atom','Besi')]),
 (('larutan','konsentrasi','molaritas'), [('Konsentrasi larutan menyatakan…','Jumlah zat terlarut per volume','Warna larutan','Baunya'),('Molaritas diukur dalam satuan…','mol/L','gram saja','mL saja')]),
 (('sifat koligatif','titik beku','titik didih'), [('Penurunan titik beku larutan terjadi karena zat terlarut…','Mengganggu pembentukan kristal pelarut','Menaikkan suhu','Mengubah warna')]),
 (('warga','penduduk','migrasi','urbanisasi'), [('Perpindahan penduduk dari desa ke kota disebut…','Urbanisasi','Imigrasi','Emigrasi'),('Jumlah penduduk dihitung dengan…','Sensus','Perkiraan saja','Ramalan')]),
]
def fact_qa(rng, t, subj):
    tc = low(t)
    for keys, bank in FACTS:
        if any(k in tc for k in keys):
            q, a, d1, d2 = rng.choice(bank)
            # variasi angka sederhana untuk bank fisika tertentu dihindari: teks tetap
            return qa(rng, q, a, d1, d2)
    return None

def science_level(rng, gi, li, s, t):
    tc = low(t)
    # numerik fisika/kimia terpilih
    if 'stoikiometri' in tc:
        mol = rng.randint(1, 4); massa = mol * rng.choice([18, 32, 44])
        return qa(rng, f'Berapa mol dalam {massa} gram zat jika massa molarnya {massa//mol} g/mol?', mol, mol+1, mol-1)
    if 'hukum newton' in tc or ('newton' in tc):
        m = rng.randint(2, 12); a = rng.randint(2, 9)
        return qa(rng, f'Benda bermassa {m} kg dipercepat {a} m/s². Gaya Newton hasilnya… N', m*a, m*a+m, m*a-a)
    if 'ohm' in tc or 'arus searah' in tc or 'listrik arus' in tc:
        i = rng.randint(1, 8); r = rng.randint(2, 12)
        return qa(rng, f'Arus {i} A melalui hambatan {r} ohm. Tegangan V=I×R adalah… volt', i*r, i*r+i, i*r-r)
    if 'tekanan' in tc and ('fluida' in tc or 'zat' in tc):
        h = rng.randint(2, 10)
        return qa(rng, f'Tekanan hidrostatis sebanding dengan kedalaman. Jika kedalaman {h} m (air), tekanan terbesar di…', 'Dasar bejana (paling dalam)', 'Permukaan', 'Tengah saja')
    if 'momentum' in tc:
        m = rng.randint(2, 10); v = rng.randint(2, 12)
        return qa(rng, f'Momentum benda massa {m} kg kecepatan {v} m/s adalah… kg·m/s', m*v, m*v+m, m*v-v)
    if 'mendel' in tc or 'pewarisan' in tc:
        return qa(rng, 'Persilangan monohibrid Aa × Aa. Peluang keturunan bergenotipe aa adalah…', '1/4', '1/2', '3/4')
    f = fact_qa(rng, t, s)
    if f: return f
    FALLBACK.append((GRADES[gi], s, t))
    core_t = core(t)
    pools = {
      'fisika': ('Memahami konsep secara benar', 'Menghafal tanpa memahami', 'Menebak tanpa membaca'),
      'kimia': ('Memahami struktur dan perubahannya', 'Mengingat warna saja', 'Menebak bebas'),
      'biologi': ('Mengamati ciri dan fungsi makhluk hidup', 'Mengingat nama saja', 'Menebak bebas'),
    }
    key = 'fisika' if 'fisika' in s.lower() else 'kimia' if 'kimia' in s.lower() else 'biologi'
    a, d1, d2 = pools[key]
    return qa(rng, f'Untuk mempelajari "{core_t}", langkah yang paling tepat…', a, d1, d2)

# ---------- Bahasa Inggris ----------
ENG_BANK = {
 'classroom': [('Bahasa Inggris "Buka bukumu!" adalah…','Open your book!','Close your book!','Write your name!'),('"Good morning" artinya…','Selamat pagi','Selamat malam','Sampai jumpa'),('Bahasa Inggris "Duduklah!"…','Sit down!','Stand up!','Come here!')],
 'vocabulary': [('Bahasa Inggris "guru" adalah…','Teacher','Doctor','Student'),('Bahasa Inggris "perpustakaan" adalah…','Library','Bookshop','Classroom'),('Bahasa Inggris "siswa" adalah…','Student','Teacher','Friend'),('Bahasa Inggris "buku" adalah…','Book','Pencil','Bag')],
 'listening': [('Saat menyimak, kata kunci berguna untuk…','Menangkap informasi penting','Mengingat semua kata','Menebak isi tanpa mendengar')],
 'functional': [('Tulisan "EXIT" pada gedung artinya…','Keluar','Masuk','Berhenti'),('Tulisan "No littering" artinya…','Dilarang buang sampah','Dilarang berlari','Jangan berisik')],
 'describing': [('Bahasa Inggris "tinggi" (orang)…','Tall','Short','Big'),('Bahasa Inggris "besar"…','Big','Small','Long'),('Lawan kata "happy" adalah…','Sad','Angry','Tired')],
 'asking': [('Kata tanya untuk menanyakan tempat…','Where','Who','When'),('Kata tanya untuk menanyakan orang…','Who','Where','Why'),('Kata tanya untuk menanyakan waktu…','When','What','How')],
 'sentence': [('I ___ to school every day.','go','goes','going'),('She ___ a student.','is','are','am'),('We ___ playing football now.','are','is','am')],
 'events': [('Yesterday I ___ football with my friends.','played','play','plays'),('Last night we ___ a movie.','watched','watch','watching')],
 'writing': [('Kartu ucapan "Happy Birthday" berisi…','Ucapan selamat ulang tahun','Daftar belanja','Jadwal pelajaran'),('Bagian surat yang berisi nama pengirim di…','Kepala surat','Tanda tangan saja','Lampiran')],
 'speaking': [('"How are you?" dibalas…','I am fine, thank you','Good morning','See you tomorrow'),('"Thank you" dibalas…','You are welcome','Good luck','Sorry')],
}
def english_level(rng, gi, li, t):
    tc = low(t); b = band(gi)
    if 'classroom' in tc: bank = ENG_BANK['classroom']
    elif 'vocabulary' in tc: bank = ENG_BANK['vocabulary']
    elif 'listening' in tc: bank = ENG_BANK['listening']
    elif 'functional' in tc: bank = ENG_BANK['functional']
    elif 'describing' in tc: bank = ENG_BANK['describing']
    elif 'asking' in tc: bank = ENG_BANK['asking']
    elif 'sentence' in tc: bank = ENG_BANK['sentence']
    elif 'telling events' in tc or 'events' in tc: bank = ENG_BANK['events']
    elif 'writing' in tc: bank = ENG_BANK['writing']
    elif 'speaking' in tc: bank = ENG_BANK['speaking']
    else: bank = ENG_BANK['vocabulary']
    q, a, d1, d2 = rng.choice(bank)
    return qa(rng, q, a, d1, d2)

# ---------- Bahasa Indonesia ----------
def bind_level(rng, gi, li, t):
    tc = low(t); b = band(gi)
    if 'kosakata' in tc or 'makna kata' in tc:
        if b == 'sd1':
            bank = [('Kata untuk benda yang dipakai untuk menulis…','Pensil','Jendela','Kursi'),('Kata "meja" termasuk golongan kata…','Benda','Kerja','Sifat')]
        elif b == 'sd2':
            bank = [('Sinonim sederhana dari "besar" adalah…','Besar sekali','Kecil','Luas'),('Antonim dari "panas" adalah…','Dingin','Hangat','Terik')]
            bank[0] = ('Sinonim dari "bahagia" adalah…','Gembira','Sedih','Marah')
        elif b == 'sma':
            bank = [('Makna konotatif "buah tangan" adalah…','Oleh-oleh','Buah di tangan','Tangan yang kotor'),('Denotasi "kaki gunung" berarti…','Bagian bawah gunung','Kaki manusia di gunung','Puncak gunung')]
        else:
            bank = [('Makna kata "rajin" adalah…','Gi sa ng tekun bekerja','Malas','Cepat marah'),('Kata "melakukan" berarti…','Mengerjakan sesuatu','Berhenti bekerja','Melihat saja')]
            bank[0] = ('Makna kata "rajin" adalah…','Tekun bekerja','Malas','Cepat marah')
        q,a,d1,d2 = rng.choice(bank); return qa(rng,q,a,d1,d2)
    if 'menyimak' in tc:
        return qa(rng, 'Saat menyimak, informasi penting ditangkap dengan…', 'Mendengarkan kata kunci siapa-apa-di mana', 'Menghafal semua kata', 'Menebak tanpa mendengar')
    if 'narasi' in tc:
        return qa(rng, 'Unsur utama teks narasi antara lain…', 'Tokoh, latar dan alur cerita', 'Data dan grafik', 'Daftar harga')
    if 'informasi' in tc and 'teks' in tc:
        return qa(rng, 'Teks informasi terutama berisi…', 'Fakta dan data yang jelas', 'Khayalan tokoh', 'Pantun lucu')
    if 'gagasan utama' in tc or 'ide pokok' in tc:
        return qa(rng, 'Gagasan utama paragraf terdapat pada…', 'Kalimat utama', 'Kata terakhir saja', 'Judul selalu')
    if 'kalimat efektif' in tc:
        bank = [('Kalimat efektif yang benar…','Adik membaca buku di teras.','Adik-adik membaca buku-bukunya yang banyak sekali itu.','Buku dibaca oleh adik di teras rumahnya setiap hari-hari.'),
                ('Kalimat efektif harus…','Jelas, hemat kata dan bersubjek-predikat lengkap','Panjang dan bertele-tele','Menggunakan kata asing semua')]
        q,a,d1,d2 = rng.choice(bank); return qa(rng,q,a,d1,d2)
    if 'menulis paragraf' in tc or 'menulis' in tc:
        return qa(rng, 'Paragraf yang baik tersusun dari…', 'Beberapa kalimat dengan satu ide pokok', 'Kata-kata acak', 'Satu kata saja')
    if 'berbicara' in tc or 'presentasi' in tc:
        return qa(rng, 'Saat presentasi, penyaji sebaiknya…', 'Berbicara jelas menghadap pendengar', 'Membaca membelakangi pendengar', 'Berbisik pelan')
    if 'fakta dan opini' in tc or 'fakta' in tc:
        return qa(rng, 'Kalimat fakta adalah…','Jakarta adalah ibu kota Indonesia','Jakarta kota paling indah','Aku suka Jakarta')
    if 'menanggapi' in tc or 'kritis' in tc:
        return qa(rng, 'Tanggapan kritis terhadap teks sebaiknya disertai…', 'Alasan dan bukti', 'Emosi saja', 'Tuduhan tanpa dasar')
    return qa(rng, 'Membaca yang baik dilakukan dengan…', 'Memahami isi dan menemukan informasi penting', 'Membaca secepat mungkin tanpa paham', 'Menebak isi bacaan')

# ---------- Pancasila / Agama / karakter (skenario) ----------
SCEN = [
 (('kejujuran','jujur'), ('Berkata benar walau mengaku salah itu…','Jujur','Berbohong','Menyembunyikan kesalahan')),
 (('toleransi','perbedaan','keberagaman','menghargai'), ('Menghormati teman berbeda keyakinan adalah sikap…','Toleransi','Acuh tak acuh','Egois')),
 (('gotong royong','kepedulian','berbagi','menolong'), ('Sikap tepat saat teman kesulitan adalah…','Membantu dengan tulus','Menertawakan','Meninggalkan')),
 (('tanggung jawab','disiplin','disiplin'), ('Menyelesaikan tugas tepat waktu menunjukkan…','Tanggung jawab','Kemalasan','Pemborosan')),
 (('hak dan kewajiban','hak asasi','ham'), ('Hak dan kewajiban harus…','Dilakukan seimbang','Hanya mengambil hak','Mengabaikan kewajiban')),
 (('aturan','norma','tata tertib','konstitusi'), ('Norma berfungsi untuk…','Mengatur perilaku agar tertib','Membatasi kebebasan tanpa alasan','Menghukum tanpa sebab')),
 (('musyawarah','demokrasi','keputusan bersama','partisipasi'), ('Keputusan bersama diambil dengan…','Musyawarah mufakat','Paksa seenaknya','Undi tanpa diskusi')),
 (('syukur',), ('Ungkapan syukur yang tepat…','Berterima kasih dan menjaga nikmat','Boros merayakan nikmat','Mengeluh terus')),
 (('kasih sayang','kebaikan','menyayangi','keluarga'), ('Menyayangi keluarga ditunjukkan dengan…','Mendengarkan dan membantu orang tua','Melawan orang tua','Mengabaikan adik')),
 (('ibadah','doa','keyakinan','agama','berdoa'), ('Berdoa sebelum belajar menunjukkan…','Bersyukur dan memohon petunjuk','Malas belajar','Sombong')),
 (('simbol','lambang','garuda','kebangsaan'), ('Lambang negara Indonesia…','Garuda Pancasila','Bunga melati','Pohon beringin'),),
 (('identitas diri',), ('Mengenal identitas diri berarti tahu…','Nama, keluarga dan asal usulku','Warna favorit saja','Makanan kesukaan saja')),
 (('etika','perilaku','sikap'), ('Etika dalam pergaulan menuntut kita…','Sopan dan menghormati orang lain','Berbicara kasar','Memotong pembicaraan')),
 (('proyek kebaikan','kebaikan di lingkungan'), ('Proyek kebaikan dapat dimulai dengan…','Membersihkan lingkungan bersama','Menunggu orang lain','Mengotori taman')),
 (('refleksi',), ('Refleksi diri berguna untuk…','Mengevaluasi diri dan memperbaiki sikap','Mengingat kesalahan orang lain','Mengabaikan pengalaman')),
]
def scen_level(rng, t):
    tc = low(t)
    for keys, item in SCEN:
        if any(k in tc for k in keys):
            q,a,d1,d2 = item
            return qa(rng, q, a, d1, d2)
    return qa(rng, f'Sikap yang paling tepat terkait "{core(t)}" adalah…', 'Bersikap baik, bertanggung jawab dan menghormati orang lain', 'Mementingkan diri sendiri', 'Mengabaikan orang lain')

# ---------- IPS / Geografi / Sejarah / Ekonomi / Sosiologi ----------
IPS_FACT = [
 (('peta','ruang','skala','arah mata'), [('Arah mata angin: matahari terbit di…','Timur','Barat','Utara'),('Skala peta 1:100.000 artinya 1 cm di peta = … km asli','1 km','10 km','100 km')]),
 (('kebutuhan','kelangkaan','pilihan'), [('Kebutuhan manusia yang tidak terbatas menuntut…','Pengelolaan yang bijak karena sumber terbatas','Pemborosan','Mengambil semua yang ada')]),
 (('pasar','permintaan','penawaran','harga keseimbangan'), [('Harga terbentuk oleh pertemuan…','Permintaan dan penawaran','Keinginan penjual saja','Pemerintah selalu'),('Pasar adalah tempat…','Terjadinya transaksi jual beli','Rumah saja','Sekolah')]),
 (('uang','bank','literasi keuangan','tabungan','bunga'), [('Fungsi uang sebagai…','Alat tukar dan penyimpan nilai','Hiasan','Mainan'),('Menabung di bank membuat uang…','Aman dan bertambah (bunga)','Hilang','Beruban')]),
 (('konsumen','produsen'), [('Konsumen adalah pihak yang…','Membeli/menggunakan barang dan jasa','Memproduksi barang','Mengatur pasar'),('Produsen adalah pihak yang…','Menghasilkan barang/jasa','Membeli saja','Menabung saja')]),
 (('budaya','keragaman budaya','konflik'), [('Keragaman budaya Indonesia terlihat pada…','Bahasa, adat dan rumah adat tiap daerah','Satu bahasa saja','Satu pakaian saja')]),
 (('sejarah lokal','tokoh','kronologi','sumber sejarah','peradaban','kemerdekaan','proklamasi','peristiwa','sejarah indonesia','sejarah dunia'), [('Sumber sejarah primer adalah…','Saksi mata/dokumen asli zaman itu','Cerita turun-temurun saja','Ramalan'),('Kronologi membantu kita memahami…','Urutan peristiwa secara runtut','Warna bendera','Nama kota')]),
 (('interaksi sosial','lembaga sosial','stratifikasi','mobilitas'), [('Interaksi sosial terjadi ketika…','Individu/kelompok saling berhubungan','Seseorang menyendiri','Tidak ada komunikasi'),('Mobilitas sosial adalah…','Perpindahan kedudukan sosial','Perpindahan rumah saja','Perjalanan wisata')]),
 (('sumber daya','pembangunan','ketimpangan','kemiskinan','ketenagakerjaan'), [('Pemanfaatan sumber daya harus…','Bijak agar berkelanjutan','Boros','Dihabiskan sekaligus'),('Mengurangi kemiskinan dapat melalui…','Pendidikan dan lapangan kerja','Membatasi sekolah','Menutup bantuan')]),
 (('globalisasi','perubahan sosial','perubahan sosial dan teknologi'), [('Globalisasi membawa…','Kemudahan berkomunikasi antarnegara','Segala hal buruk saja','Kehidupan tanpa teknologi'),('Perubahan sosial terjadi karena…','Masyarakat beradaptasi dengan hal baru','Tidak ada sebab','Alam saja')]),
 (('iklim','cuaca','bencana','gunung','ketinggian','tambang','hujan','sumber daya alam','lingkungan fisik'), [('Wilayah pegunungan suhunya…','Lebih dingin','Lebih panas dari pantai','Sama selalu'),('Mitigasi banjir dapat dilakukan dengan…','Menjaga daerah resapan dan sungai bersih','Menimbun sungai','Membuang sampah ke sungai')]),
 (('penduduk','migrasi','urbanisasi','demografi'), [('Migrasi adalah…','Perpindahan penduduk antarwilayah','Perjalanan wisata','Perdagangan')]),
 (('masalah sosial','solusi','isu lokal','isu'), [('Masalah sosial diselesaikan dengan…','Kerja sama dan kebijakan yang tepat','Mengabaikan','Menyalahkan satu pihak')]),
 (('konektivitas','transportasi','jaringan'), [('Konektivitas antarruang ditunjang oleh…','Transportasi dan komunikasi','Jarak jauh saja','Tradisi saja')]),
 (('literasi data','data sosial'), [('Data sosial disajikan agar…','Mudah dibaca dan dibandingkan','Sulit dipahami','Dirahasiakan')]),
 (('geografi penduduk','lingkungan manusia'), [('Geografi mempelajari hubungan…','Manusia dengan lingkungannya','Bintang dengan planet','Tubuh dengan penyakit')]),
 (('analisis masalah',), [('Menganalisis masalah ekonomi-sosial dimulai dengan…','Mengidentifikasi sebab dan dampaknya','Menyalahkan satu pihak','Mengabaikan data')]),
 (('keluarga','lingkungan sekitar'), [('Keluarga adalah lingkungan…','Pertama tempat anak tumbuh dan belajar','Sekolah','Pasar')]),
 (('wilayah indonesia','wilayah dan dunia'), [('Indonesia terdiri dari…','Ribuan pulau dari Sabang sampai Merauke','Satu pulau besar','Dua kota saja')]),
]
def ips_level(rng, gi, li, s, t):
    tc = low(t)
    for keys, bank in IPS_FACT:
        if any(k in tc for k in keys):
            q,a,d1,d2 = rng.choice(bank); return qa(rng,q,a,d1,d2)
    FALLBACK.append((GRADES[gi], s, t))
    return qa(rng, f'Hal yang paling tepat tentang "{core(t)}" adalah…', 'Mempelajarinya untuk memahami kehidupan masyarakat', 'Mengabaikannya', 'Menghafal tanpa memahami')

# ---------- PJOK / Seni / Informatika ----------
def pjok_level(rng, t):
    tc = low(t)
    bank = [
     (('lokomotor','nonlokomotor'), ('Gerak lokomotor adalah gerak yang…','Berpindah tempat','Di tempat saja','Berputar saja')),
     (('kebugaran','denyut','kardiovaskular'), ('Latihan kebugaran membuat tubuh…','Lebih kuat dan bugar','Lebih lemas','Cepat sakit')),
     (('koordinasi','keseimbangan'), ('Keseimbangan dilatih dengan…','Berdiri satu kaki','Duduk diam','Berbaring')),
     (('gizi','hidrasi','makanan','pola hidup bersih'), ('Makanan bergizi seimbang mengandung…','Karbohidrat, protein, vitamin dan mineral','Lemak saja','Gula saja')),
     (('keselamatan',), ('Keselamatan saat olahraga berarti…','Pemanasan dan memakai pelindung seperlunya','Bermain tanpa aturan','Memaksakan diri saat cedera')),
     (('permainan','kerja sama','olahraga dan aturan'), ('Dalam permainan beregu, kerja sama membuat…','Tim bermain lebih baik','Satu orang mendominasi','Aturan diabaikan')),
     (('kesehatan mental','emosi','relaksasi'), ('Menjaga kesehatan mental dapat dengan…','Istirahat cukup dan bercerita pada orang tepercaya','Memendam masalah','Marah-marah')),
     (('evaluasi kebiasaan',), ('Mengevaluasi kebiasaan sehat…','Melihat mana yang sudah baik dan diperbaiki','Mengabaikan kebiasaan','Menyalahkan orang lain')),
    ]
    for keys, item in bank:
        if any(k in tc for k in keys):
            q,a,d1,d2 = item; return qa(rng,q,a,d1,d2)
    return qa(rng, 'Berolahraga teratur bermanfaat untuk…', 'Menjaga kebugaran dan kesehatan tubuh', 'Membuat tubuh lemas', 'Mengurangi energi')

def seni_level(rng, t):
    tc = low(t)
    bank = [
     (('warna primer',), ('Warna primer adalah…','Merah, kuning dan biru','Merah dan ungu','Hijau dan oranye')),
     (('garis','bentuk dan warna'), ('Garis lengkung memberi kesan…','Lembut dan mengalir','Kaku dan tegas','Marah')),
     (('ritme','melodi','musik'), ('Ritme adalah…','Pola keteraturan bunyi/ketukan','Warna lagu','Alat musik saja')),
     (('gerak tari','ekspresi','gerak dan ekspresi'), ('Gerak tari mengekspresikan…','Perasaan dan cerita','Hitungan matematika','Tulisan saja')),
     (('kerajinan','bahan lokal'), ('Kerajinan dari bahan lokal contohnya anyaman bambu…','Benar dan ramah lingkungan','Menggunakan plastik sekali pakai','Membuang limbah')),
     (('apresiasi','kritik karya'), ('Apresiasi karya berarti…','Menghargai dan memahami karya','Mencela tanpa alasan','Meniru persis')),
     (('unsur rupa','prinsip desain','komposisi','tekstur'), ('Prinsip desain keseimbangan membuat karya…','Terlihat seimbang dan nyaman','Tidak beraturan','Selalu simetris')),
     (('teater','peran'), ('Teater adalah…','Pertunjukan peran di panggung','Lukisan di dinding','Lagu saja')),
     (('tradisi','kontemporer'), ('Seni tradisi berkembang dari…','Budaya masyarakat setempat','Negara lain saja','Mesin saja')),
     (('kolaborasi artistik',), ('Kolaborasi seni berarti…','Bekerja sama membuat karya','Bekerja sendiri selalu','Meniru karya orang')),
     (('portofolio','presentasi','pameran'), ('Portofolio karya berisi…','Kumpulan karya dan proses pembuatannya','Satu foto saja','Nilai ulangan saja')),
     (('media dan teknik','perancangan karya','tiga dimensi','menggambar'), ('Menggambar dari pengamatan dimulai dengan…','Mengamati bentuk objek dengan saksama','Mewarnai dulu','Menebak bentuk')),
    ]
    for keys, item in bank:
        if any(k in tc for k in keys):
            q,a,d1,d2 = item; return qa(rng,q,a,d1,d2)
    return qa(rng, 'Berkarya seni melatih…', 'Kreativitas dan kepekaan rasa', 'Kecepatan lari', 'Hafalan rumus')

def info_level(rng, gi, t):
    tc = low(t)
    if 'representasi' in tc or 'biner' in tc:
        n = rng.choice([5,6,9,10,12,13]); b = bin(n)[2:]
        return qa(rng, f'Bilangan biner {b} dalam desimal adalah…', n, n+1, n-1)
    if 'analisis data' in tc or 'statistika untuk data' in tc:
        vals = [rng.randint(2,15) for _ in range(4)]
        return qa(rng, f'Data {vals}. Nilai terbesarnya…', max(vals), min(vals), vals[1])
    bank = [
     (('perangkat','sistem komputer','hardware','perangkat keras'), ('Perangkat keras adalah bagian komputer yang…','Dapat disentuh/dilihat bentuknya','Tidak terlihat','Hanya suara')),
     (('aman','privasi','keamanan','etika','jejak digital','siber'), ('Menjaga privasi digital berarti…','Tidak membagikan data pribadi sembarangan','Membagikan kata sandi','Mengunggah semua foto')),
     (('algoritma','flowchart','instruksi berurutan','pemrograman','program robot','blok'), ('Algoritma adalah…','Langkah-langkah sistematis menyelesaikan masalah','Urutan acak','Hasil akhir saja')),
     (('berpikir komputasional','dekomposisi','pola','abstraksi'), ('Berpikir komputasional dimulai dengan…','Memecah masalah menjadi bagian kecil','Menebak jawaban','Menghafal kode rumit')),
     (('internet','pencarian','jaringan'), ('Internet adalah…','Jaringan komputer global yang terhubung','Satu komputer besar','Radio saja')),
     (('data dan representasi','data sederhana','basis data','visualisasi'), ('Data dapat disajikan dalam bentuk…','Tabel, grafik dan gambar','Hanya warna','Bunyi saja')),
     (('produk digital','solusi digital','desain solusi'), ('Produk digital contohnya…','Aplikasi dan dokumen digital','Meja kayu','Buku cetak saja')),
     (('dampak sosial','kolaborasi','proyek'), ('Kolaborasi proyek digital berarti…','Bekerja sama dalam tim secara daring','Mengerjakan sendiri semua','Meniru proyek orang')),
     (('evaluasi solusi',), ('Mengevaluasi solusi komputasi berarti…','Memeriksa apakah solusi tepat dan efisien','Mengabaikan hasil','Menghapus program')),
     (('kecerdasan buatan','ai','etika ai'), ('Kecerdasan buatan belajar dari…','Data dan pola','Ramalan','Keajaiban')),
     (('metode riset','pertanyaan penelitian','hipotesis','variabel'), ('Hipotesis adalah…','Dugaan sementara yang diuji','Jawaban pasti','Judul laporan')),
     (('sumber tepercaya','literasi data'), ('Sumber tepercaya dapat dicek dari…','Penulis, tanggal dan bukti yang jelas','Komentar netizen','Popularitas saja')),
     (('presentasi temuan',), ('Presentasi temuan yang baik…','Jelas, sistematis dan didukung data','Bertele-tele tanpa bukti','Hanya membaca catatan')),
    ]
    for keys, item in bank:
        if any(k in tc for k in keys):
            q,a,d1,d2 = item; return qa(rng,q,a,d1,d2)
    return qa(rng, 'Teknologi digital digunakan dengan bijak untuk…', 'Belajar dan berkomunikasi dengan aman', 'Membuang-buang waktu', 'Mengabaikan etika')

# ---------- TK ----------
def tk_level(rng, gi, li, s, t):
    tc = low(t); c = core(t)
    fruit_i = rng.randint(0,4)
    if any(k in tc for k in ('mengelompokkan berdasarkan warna','mengelompokkan bentuk','mencocokkan benda','mencari pasangan','mengelompokkan alat','mengelompokkan makhluk','membedakan')) or ('mengelompokkan' in tc and gi < 2):
        ty = rng.sample(range(5), 2)
        return ('sort', {'ty': ty}, f'Pilah sesuai kelompoknya: cari buah yang sama dengan gambar di keranjang!')
    if any(k in tc for k in ('menghitung','membilang','mengenal angka','lambang angka','membandingkan jumlah','mengenal banyak')):
        mx = 5 if gi == 0 else 10
        n = rng.randint(1, mx)
        if '1–20' in t or '1-20' in t:
            return qa(rng, f'Hitung: ada 7 pensil, ditambah 3 pensil. Semuanya…', 10, 9, 11)
        return ('count', {'n': n, 'f': fruit_i, 'x': rng.randint(2,4)}, f'Masukkan {n} {FRUIT[fruit_i]} ke keranjang!')
    if any(k in tc for k in ('huruf','suku kata','bunyi awal','vokal')):
        bank = [('Huruf pertama kata "apel" adalah…','A','E','M'),('Huruf pertama kata "buku" adalah…','B','D','P'),('Gabungan "ma"+"ta" menjadi kata…','Mata','Matahari','Meja'),('Huruf vokal adalah…','A, I, U, E, O','B, C, D','Semua huruf')]
        q,a,d1,d2 = rng.choice(bank); return qa(rng,q,a,d1,d2)
    if 'mengenal warna' in tc and 'primer' in tc:
        return qa(rng, 'Warna primer adalah…', 'Merah, kuning, biru', 'Hijau dan ungu', 'Hitam dan putih')
    if 'pola ab' in tc:
        return qa(rng, 'Pola ABAB: apel, jeruk, apel, jeruk, berikutnya…', 'Apel', 'Jeruk', 'Pisang')
    # default TK: geser/kartu gambar (wipe)
    return ('wipe', {'art': rng.randint(0,2)}, f'Geser kertasnya: kita cari tahu tentang {c}!')

def module_hints(mod, a=None):
    if mod == 'count':
        return ['Hitung satu-satu sambil menunjuk.', 'Cari buah yang jenisnya sama dengan gambar.', 'Berhenti setelah jumlahnya tepat.']
    if mod == 'sort':
        return ['Lihat gambar di tiap keranjang.', 'Warna dan bentuk buah harus sama dengan gambar.', 'Seret buah ke keranjang bergambar sama.']
    if mod in ('pour','cut'):
        return ['Lihat garis targetnya.', 'Berhenti tepat di garis, bukan mirip-mirip.', 'Hampir tepat, sesuaikan lagi.']
    if mod == 'wipe':
        return ['Geser pelan-pelan ke bawah.', 'Lihat gambar yang terbuka.', 'Kamu sudah bisa menemukannya!']
    aa = str(a)
    return ['Baca soalnya pelan-pelan.', 'Ingat-ingat materi pada judul level.', (f'Jawabannya diawali "{aa[:1]}".' if aa else 'Coba lagi ya.')]

def main():
    src = open(BASE, encoding='utf-8').read()
    st, en, LV = extract_lv(src)
    assert len(LV) == 14 and all(len(g) == 100 for g in LV), [len(g) for g in LV]
    stats = {}
    for gi, grade in enumerate(GRADES):
        # relabel SMA sains
        for subj, lst in [(k[1], v) for k, v in SMA_SCI.items() if k[0] == grade]:
            idxs = [i for i, x in enumerate(LV[gi]) if x['s'] == subj]
            assert len(idxs) == 10, (grade, subj, len(idxs))
            for j, li in enumerate(idxs): LV[gi][li]['t'] = lst[j]
        # relabel TK B
        if grade == 'TK B':
            for subj, lst in TKB.items():
                idxs = [i for i, x in enumerate(LV[gi]) if x['s'] == subj]
                assert len(idxs) == 10, (grade, subj, len(idxs))
                for j, li in enumerate(idxs): LV[gi][li]['t'] = lst[j]
        for li, lv in enumerate(LV[gi]):
            rng = random.Random(gi * 100000 + li * 131 + 7)
            s, t = lv['s'], lv['t']; tc = low(t)
            sl = s.lower()
            if gi < 2:
                mod, cfg, prompt = tk_level(rng, gi, li, s, t)
                if prompt is None: prompt = 'Jawab soalnya dengan benar!'
                # numerasi TK: hanya topik tambah/kurang yang jadi calc kecil; sisanya tetap mainan TK
                if 'Numerasi' in s and mod == 'wipe' and any(k in low(t) for k in ('menambah','mengurangi','menggabungkan')):
                    a = rng.randint(1,6); b = rng.randint(1,4)
                    mod, cfg, prompt = 'calc', {'q': f'{a} + {b} = …', 'a': str(a+b), 'o': numopts(rng, a+b)}, 'Jawab soal hitungnya!'
            elif 'matematika' in sl or 'numerasi' in sl:
                # visual ukur/pecahan sebagian jadi pour/cut (selain yang akan diambil v25frac/geom)
                if any(k in tc for k in ('mengukur panjang nonbaku','pengukuran panjang')) and li % 2 == 0:
                    v, lab = rng.choice([(0.5,'1/2'),(0.25,'1/4'),(0.75,'3/4')])
                    mod, cfg, prompt = 'pour', {'v': v, 'l': lab, 't': 4, 'tol': 0.04}, f'Isi gelas sampai {lab}'
                elif 'membilang' in tc and band(gi) == 'sd1':
                    n = rng.randint(1,10); f = rng.randint(0,4)
                    mod, cfg, prompt = 'count', {'n': n, 'f': f, 'x': 3}, f'Masukkan {n} {FRUIT[f]} ke keranjang!'
                else:
                    mod, cfg, prompt = math_level(rng, gi, li, t)
                    if mod == 'calc': prompt = 'Jawab soalnya dengan benar!'
            elif 'inggris' in sl:
                mod, cfg, prompt = english_level(rng, gi, li, t); prompt = 'Choose the correct answer!'
            elif 'indonesia' in sl:
                mod, cfg, prompt = bind_level(rng, gi, li, t); prompt = 'Jawab soalnya dengan benar!'
            elif any(k in sl for k in ('ipa','sains','fisika','kimia','biologi')):
                if ('pengukuran' in tc or 'besaran dan satuan' in tc) and li % 2 == 0 and gi >= 2:
                    v, lab = rng.choice([(0.35,'0,35'),(0.5,'1/2'),(0.65,'0,65'),(0.25,'1/4')])
                    mod, cfg, prompt = 'pour', {'v': v, 'l': lab, 't': 10, 'tol': 0.04}, f'Isi gelas sampai {lab}'
                else:
                    mod, cfg, prompt = science_level(rng, gi, li, s, t); prompt = 'Jawab soalnya dengan benar!'
            elif 'seni & kebugaran' in sl:
                if any(k in tc for k in ('seni','karya','apresiasi','kreasi','desain')):
                    mod, cfg, prompt = seni_level(rng, t)
                elif any(k in tc for k in ('kebugaran','olahraga','sportivitas','kesehatan')):
                    mod, cfg, prompt = pjok_level(rng, t)
                elif any(k in tc for k in ('etika digital','masyarakat','data')):
                    mod, cfg, prompt = info_level(rng, gi, t)
                else:
                    mod, cfg, prompt = scen_level(rng, t)
                prompt = 'Jawab soalnya dengan benar!'
            elif any(k in sl for k in ('pancasila','agama','karakter','nilai')):
                mod, cfg, prompt = scen_level(rng, t); prompt = 'Pilih sikap yang paling tepat!'
            elif 'pjok' in sl or 'kebugaran' in sl and 'pancasila' not in sl:
                mod, cfg, prompt = pjok_level(rng, t); prompt = 'Jawab soalnya dengan benar!'
            elif 'seni' in sl or 'prakarya' in sl:
                mod, cfg, prompt = seni_level(rng, t); prompt = 'Jawab soalnya dengan benar!'
            elif 'informatika' in sl or 'riset' in sl:
                mod, cfg, prompt = info_level(rng, gi, t); prompt = 'Jawab dengan benar!'
            elif any(k in sl for k in ('ips','sejarah','geografi','ekonomi','sosiologi')):
                mod, cfg, prompt = ips_level(rng, gi, li, s, t); prompt = 'Jawab soalnya dengan benar!'
            else:
                # mapel gabungan SMA (Pancasila, seni & kebugaran): putuskan dari isi topik
                if any(k in tc for k in ('seni','karya','apresiasi','kreasi','desain')):
                    mod, cfg, prompt = seni_level(rng, t)
                elif any(k in tc for k in ('kebugaran','olahraga','sportivitas','kesehatan')):
                    mod, cfg, prompt = pjok_level(rng, t)
                elif any(k in tc for k in ('etika digital','masyarakat','data')):
                    mod, cfg, prompt = info_level(rng, gi, t)
                else:
                    mod, cfg, prompt = scen_level(rng, t)
                prompt = 'Jawab soalnya dengan benar!'
            lv['m'] = mod; lv['c'] = cfg; lv['p'] = prompt
            if mod == 'calc':
                a = cfg.get('a','')
                lv['e'] = f'{cfg.get("q","")} Jawabannya: {a}. Baca lagi pelan-pelan ya.'
                lv['h'] = module_hints('calc', a)
            elif mod == 'count':
                lv['e'] = f'Hitung satu-satu sampai {cfg["n"]} {FRUIT[cfg["f"]]}. Buah lain jangan dimasukkan.'
                lv['h'] = module_hints('count')
            elif mod == 'sort':
                lv['e'] = 'Cocokkan jenis buahnya dengan keranjang yang bergambar sama.'
                lv['h'] = module_hints('sort')
            elif mod == 'pour':
                lv['e'] = f'{cfg["l"]} harus pas dengan garis, bukan cuma mirip.'
                lv['h'] = module_hints('pour')
            elif mod == 'cut':
                lv['e'] = f'{cfg["l"]} harus pas dengan garis, bukan cuma mirip.'
                lv['h'] = module_hints('cut')
            else:
                lv['e'] = 'Coba lagi pelan-pelan ya.'
                lv['h'] = module_hints('wipe')
            stats[mod] = stats.get(mod, 0) + 1
    new_lv = json.dumps(LV, ensure_ascii=False, separators=(',', ':'))
    out = src[:st] + new_lv + src[en:]
    open(BASE, 'w', encoding='utf-8').write(out)
    print('LV ditulis ulang. Modul:', stats)
    print('fallback sains/umum:', len(FALLBACK))
    for f in FALLBACK[:25]: print('  FB:', f)
    # cek cepat: SMA sains unik per kelas
    for gi in (11,12,13):
        for subj in ('Fisika','Kimia','Biologi'):
            ts = [x['t'] for x in LV[gi] if x['s'] == subj]
            print(GRADES[gi], subj, ts[:3], '... unik:', len(set(ts)))

if __name__ == '__main__':
    main()
