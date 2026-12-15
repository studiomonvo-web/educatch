#!/usr/bin/env python3
"""
prop_buah.py  -  Prop keranjang buah, digambar per layer lewat kode (gaya tangan, kontur tebal).

Pakai:
    pip install cairosvg pillow numpy
    python prop_buah.py                 # hasil di ./hasil_buah
    python prop_buah.py --out folder --skala 2
    python prop_buah.py --tanpa-anggur --tanpa-lemon

Hasil: Prop_Buah.psd (grup bersarang), Prop_Buah.png (transparan), PNG per layer,
       varian (keranjang kosong, buah saja, tiap buah lepas), posisi_layer.json.

Mau ubah posisi / ukuran / warna: edit blok KONFIG di bawah, jalankan ulang.
Setiap buah = fungsi sendiri (apel, pir, jeruk, lemon, anggur) -> bisa dipanggil di
skrip lain: tambahkan layer ke LAYERS lewat add(...), lalu panggil bangun().
"""
import math, os, sys, json, random, argparse, shutil, io
import numpy as np
from PIL import Image

W = H = 1200
INK = "#24110b"

# ------------------------------------------------------------------ KONFIG
KONFIG = dict(
    # (x tengah, y tengah, ukuran)
    apel=(410, 640, 92),
    pir=(598, 585, 1.0),
    jeruk=(778, 648, 86),
    lemon=(600, 684, 1.0, -9),        # x, y, skala, sudut miring
    anggur=(902, 520),                # titik gantung tangkai
    keranjang=dict(cx=600, y_atas=640, y_bawah=845, rx_atas=380, rx_bawah=265,
                   ry_atas=72, ry_bawah=42),
)
WARNA = dict(
    apel="#b3382e", pir="#c9c655", jeruk="#e98c2e", lemon="#efd23f", anggur="#6a3f86",
    daun="#4a8a52", batang="#6b4423",
    keranjang="#9b6a3e", anyam_terang="#b98652", anyam_gelap="#8a5b34",
    bibir="#b27b45", dalam="#43291a", dinding="#7a4e2a",
)

# ------------------------------------------------------------------ pencatat layer
LAYERS = []     # urut cat: bawah -> atas.  dict(path=(grup,...), name, svg, opacity)
_id = [0]

def add(path, name, *els, opacity=1.0):
    flat = []
    def rata(e):
        if isinstance(e, (list, tuple)):
            for x in e: rata(x)
        elif e: flat.append(e)
    rata(els)
    n, i = name, 2
    pakai = {l["name"] for l in LAYERS if l["path"] == tuple(path)}
    while n in pakai: n = f"{name} {i}"; i += 1
    LAYERS.append(dict(path=tuple(path), name=n, svg="".join(flat), opacity=opacity))

def uid():
    _id[0] += 1; return f"c{_id[0]}"

# ------------------------------------------------------------------ warna & bentuk
def shade(h, k):
    r, g, b = (int(h[i:i+2], 16) for i in (1, 3, 5))
    if k < 1: r, g, b = r*k, g*k, b*k
    else: r, g, b = (v+(255-v)*(k-1) for v in (r, g, b))
    return f"#{int(r):02x}{int(g):02x}{int(b):02x}"

def mix(a, b, t):
    A = [int(a[i:i+2], 16) for i in (1, 3, 5)]; B = [int(b[i:i+2], 16) for i in (1, 3, 5)]
    return "#%02x%02x%02x" % tuple(int(x+(y-x)*t) for x, y in zip(A, B))

def f(v): return f"{v:.1f}"

def dense(p, closed=True, k=10):
    """Catmull-Rom -> titik rapat (kurva mulus)."""
    n = len(p)
    g = (lambda i: p[i % n]) if closed else (lambda i: p[max(0, min(n-1, i))])
    out = []
    for i in range(n if closed else n-1):
        a, b, c, e = g(i-1), g(i), g(i+1), g(i+2)
        for j in range(k):
            t = j/k
            out.append(tuple(.5*(2*b[m]+(c[m]-a[m])*t+(2*a[m]-5*b[m]+4*c[m]-e[m])*t*t
                                 +(3*b[m]-a[m]-3*c[m]+e[m])*t**3) for m in (0, 1)))
    if not closed: out.append(p[-1])
    return out

def d_poly(p, close=True):
    return "M" + " L".join(f"{f(x)} {f(y)}" for x, y in p) + ("Z" if close else "")

def ell_pts(cx, cy, rx, ry, a0=0, a1=2*math.pi, n=48, rot=0):
    out = []
    cr, sr = math.cos(rot), math.sin(rot)
    for i in range(n+1 if a1-a0 < 2*math.pi-1e-6 else n):
        a = a0+(a1-a0)*i/n
        x, y = rx*math.cos(a), ry*math.sin(a)
        out.append((cx+x*cr-y*sr, cy+x*sr+y*cr))
    return out

def isi(pts, fill, op=1.0, extra=""):
    o = f' fill-opacity="{op}"' if op < 1 else ""
    return f'<path d="{d_poly(pts)}" fill="{fill}"{o}{extra}/>'

# ------------------------------------------------------------------ kuas: garis tinta bertekanan
def goyang(pts, seed, amp=1.0, closed=True):
    """Simpangan landai (bukan getar): panjang gelombang besar."""
    r = random.Random(seed); ph = [r.uniform(0, 6.28) for _ in range(3)]
    s = 0; out = []; n = len(pts)
    for i, (x, y) in enumerate(pts):
        if i: s += math.hypot(x-pts[i-1][0], y-pts[i-1][1])
        d = amp*(math.sin(s/110+ph[0])+.55*math.sin(s/41+ph[1]))
        a = pts[(i-1) % n] if closed or i else pts[0]
        b = pts[(i+1) % n] if closed or i < n-1 else pts[-1]
        dx, dy = b[0]-a[0], b[1]-a[1]; l = math.hypot(dx, dy) or 1
        out.append((x-dy/l*d, y+dx/l*d))
    return out

def tinta(pts, w=8, seed=1, closed=True, color=INK, taper=False, amp=.9):
    """Garis kontur: tebalnya naik-turun pelan seperti tekanan kuas, ujung bulat."""
    pts = goyang(pts, seed, amp, closed)
    r = random.Random(seed*7+3); p1, p2 = r.uniform(0, 6.28), r.uniform(0, 6.28)
    P = pts+[pts[0]] if closed else list(pts)
    ws, s = [], 0
    for i in range(len(P)):
        if i: s += math.hypot(P[i][0]-P[i-1][0], P[i][1]-P[i-1][1])
        k = 1+.2*math.sin(s/85+p1)+.11*math.sin(s/27+p2)
        if taper and not closed:
            t = i/(len(P)-1); k *= .25+.75*math.sin(math.pi*t)**.5
        ws.append(max(.8, w*k))
    out, cur, cw = [], [P[0]], None
    for i in range(1, len(P)):
        q = round(ws[i]*2)/2
        if cw is None: cw = q
        if q != cw:
            out.append((cw, cur)); cur = [cur[-1]]; cw = q
        cur.append(P[i])
    out.append((cw, cur))
    seg = "".join(f'<path d="{d_poly(c, False)}" stroke-width="{wd}"/>' for wd, c in out if len(c) > 1)
    return f'<g fill="none" stroke="{color}" stroke-linecap="round" stroke-linejoin="round">{seg}</g>'

def ku(p, color=INK, w=3.0, op=1.0):
    """Satu sapuan kuas meruncing (kilau, urat, goresan)."""
    q = dense(p, False, 6) if len(p) > 2 else [p[0], ((p[0][0]+p[1][0])/2, (p[0][1]+p[1][1])/2), p[1]]
    m = len(q)-1; L, Rr = [], []
    for i, (x, y) in enumerate(q):
        a, b = q[max(0, i-1)], q[min(m, i+1)]
        dx, dy = b[0]-a[0], b[1]-a[1]; l = math.hypot(dx, dy) or 1
        hw = w*.5*(.15+.95*math.sin(math.pi*(i/max(m, 1)*.88+.06))**1.2)
        L.append((x-dy/l*hw, y+dx/l*hw)); Rr.append((x+dy/l*hw, y-dx/l*hw))
    o = f' fill-opacity="{op}"' if op < 1 else ""
    return f'<path d="{d_poly(L+Rr[::-1])}" fill="{color}"{o}/>'

def tali(p, w, fill, ink_w=3.5, op=1.0):
    """Batang/tangkai: garis tebal berisi, kontur tinta di bawahnya."""
    q = dense(p, False, 8); d = d_poly(q, False)
    return (f'<path d="{d}" fill="none" stroke="{INK}" stroke-width="{w+ink_w*2}" stroke-linecap="round" stroke-linejoin="round"/>'
            f'<path d="{d}" fill="none" stroke="{fill}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round"/>')

def klip(pts):
    i = uid()
    return i, f'<clipPath id="{i}"><path d="{d_poly(pts)}"/></clipPath>'

def sabit(pts, dx, dy, warna, op):
    """Sabit bayangan: badan dikurangi badan yang digeser ke arah cahaya, dipotong ke badan."""
    i, c = klip(pts)
    geser = [(x-dx, y-dy) for x, y in pts]
    return (c+f'<g clip-path="url(#{i})"><path d="M-50 -50H{W+50}V{H+50}H-50Z {d_poly(geser)}" '
            f'fill="{warna}" fill-opacity="{op}" fill-rule="evenodd"/></g>')

def dalam(pts, el, op=1.0):
    i, c = klip(pts)
    return c+f'<g clip-path="url(#{i})" opacity="{op}">{el}</g>'

def elp(cx, cy, rx, ry, fill, op=1.0, rot=0):
    t = f' transform="rotate({rot} {f(cx)} {f(cy)})"' if rot else ""
    o = f' fill-opacity="{op}"' if op < 1 else ""
    return f'<ellipse cx="{f(cx)}" cy="{f(cy)}" rx="{f(rx)}" ry="{f(ry)}" fill="{fill}"{o}{t}/>'

def rad(cx, cy, rx, ry, fill, op=1.0, rot=0):
    """Elips dengan tepi memudar (tanpa garis tepi kasar)."""
    i = uid(); t = f' transform="rotate({rot} {f(cx)} {f(cy)})"' if rot else ""
    return (f'<radialGradient id="{i}"><stop offset="0" stop-color="{fill}" stop-opacity="{op}"/>'
            f'<stop offset=".6" stop-color="{fill}" stop-opacity="{op*.7:.2f}"/><stop offset="1" stop-color="{fill}" stop-opacity="0"/></radialGradient>'
            f'<ellipse cx="{f(cx)}" cy="{f(cy)}" rx="{f(rx)}" ry="{f(ry)}" fill="url(#{i})"{t}/>')

# ------------------------------------------------------------------ daun
def daun_pts(bx, by, ang, L, Wd, lengkung=0.0):
    prof = [(0, 0), (.16, .50), (.42, .92), (.72, .66), (1, 0), (.74, -.60), (.44, -.90), (.17, -.48)]
    ca, sa = math.cos(ang), math.sin(ang); out = []
    for u, v in prof:
        v2 = v*Wd/2; yb = lengkung*L*math.sin(math.pi*u)*(.5)
        out.append((bx+ca*u*L-sa*(v2+yb), by+sa*u*L+ca*(v2+yb)))
    return out

def gambar_daun(path, nama, bx, by, ang, L, Wd, seed, warna=None, lengkung=.0):
    warna = warna or WARNA["daun"]
    p = dense(daun_pts(bx, by, ang, L, Wd, lengkung), True, 8)
    ca, sa = math.cos(ang), math.sin(ang)
    sisi = [(bx+ca*u*L-sa*Wd*.5*v, by+sa*u*L+ca*Wd*.5*v) for u, v in
            [(0, 0), (.3, 0), (.7, 0), (1, 0), (.74, .62), (.42, .9), (.16, .5)]]
    add(path, f"{nama} - daun", isi(p, warna), tinta(p, 5.5, seed))
    add(path, f"{nama} - sisi gelap", dalam(p, isi(sisi, shade(warna, .62), .55)))
    vein = [(bx+ca*L*.08, by+sa*L*.08), (bx+ca*L*.45, by+sa*L*.45+lengkung*2), (bx+ca*L*.86, by+sa*L*.86)]
    add(path, f"{nama} - urat daun", ku(vein, shade(warna, .45), 3.2, .9))
    add(path, f"{nama} - kilau daun", dalam(p, ku([(bx+ca*L*.2-sa*Wd*.22, by+sa*L*.2+ca*Wd*.22),
                                                    (bx+ca*L*.55-sa*Wd*.28, by+sa*L*.55+ca*Wd*.28)],
                                                   shade(warna, 1.5), 4, .6)))

# ------------------------------------------------------------------ buah
def pts_apel(cx, cy, R):
    out = []
    for i in range(40):
        t = 2*math.pi*i/40-math.pi/2
        wf = 1+.07*(-math.sin(t))
        x = cx+R*wf*math.cos(t); y = cy+R*.94*math.sin(t)
        if math.sin(t) < 0: y += .17*R*math.exp(-(math.cos(t)/.30)**2)*(-math.sin(t))
        else: y -= .05*R*math.exp(-(math.cos(t)/.4)**2)*math.sin(t)
        out.append((x, y))
    return dense(out, True, 5)

def bintik(path, nama, pts, n, warna, seed, rmin, rmax, op=.55, nogo=None):
    r = random.Random(seed); xs = [p[0] for p in pts]; ys = [p[1] for p in pts]
    cx, cy = (min(xs)+max(xs))/2, (min(ys)+max(ys))/2
    k = 0
    while k < n:
        x = r.uniform(min(xs), max(xs)); y = r.uniform(min(ys), max(ys))
        if not _di_dalam(pts, x, y, 14): continue
        rr = r.uniform(rmin, rmax)
        add(path, f"{nama} {k+1:02d}", elp(x, y, rr*1.25, rr, warna, op, r.uniform(-40, 40))); k += 1

def _di_dalam(pts, x, y, margin=0):
    ok = False; n = len(pts)
    for i in range(n):
        x1, y1 = pts[i]; x2, y2 = pts[(i+1) % n]
        if (y1 > y) != (y2 > y) and x < (x2-x1)*(y-y1)/(y2-y1)+x1: ok = not ok
    if not ok: return False
    for (px, py) in pts[::4]:
        if math.hypot(px-x, py-y) < margin: return False
    return True

def apel(cx, cy, R, seed=11, warna=None, nama="Apel", belakang=None):
    warna = warna or WARNA["apel"]; P = (nama,); body = pts_apel(cx, cy, R)
    if belakang:                    # bayangan jatuh ke buah di belakangnya
        for nm, pts_b in belakang:
            add(P, f"bayangan di {nm}", dalam(pts_b, isi([(x+R*.10, y+R*.08) for x, y in body], "#2b1006", .42)))
    add(P, "badan", isi(body, warna), tinta(body, 8.5, seed))
    add(P, "warna dasar belang", dalam(body, rad(cx+R*.18, cy+R*.15, R*.62, R*.78, shade(warna, 1.12), .55, 12)))
    add(P, "bayangan sisi", sabit := sabit_(body, R, shade(warna, .45), .55))
    add(P, "bayangan lekuk atas", dalam(body, elp(cx, cy-R*.72, R*.22, R*.07, shade(warna, .35), .6)))
    add(P, "cahaya pantul tepi", dalam(body, rad(cx+R*.55, cy+R*.5, R*.42, R*.2, shade(warna, 1.35), .45, -40)))
    add(P, "cahaya utama", dalam(body, rad(cx-R*.38, cy-R*.32, R*.24, R*.14, shade(warna, 1.6), .6, -38)))
    add(P, "kilau kecil", ku([(cx-R*.52, cy-R*.12), (cx-R*.5, cy-R*.3), (cx-R*.36, cy-R*.5)], "#fff4e6", R*.09, .95))
    bintik(P+("Bintik",), "bintik", body, 8, shade(warna, 1.55), seed+1, 1.8, 3.2, .55)
    top = (cx, cy-R*.70)
    add(P, "tangkai", tali([top, (cx-R*.02, cy-R*.95), (cx+R*.03, cy-R*1.2), (cx+R*.1, cy-R*1.33)], R*.065, WARNA["batang"]))
    add(P, "tangkai cahaya", ku([(cx-R*.015, cy-R*.92), (cx, cy-R*1.12)], shade(WARNA["batang"], 1.5), 3, .7))
    gambar_daun(P+("Daun",), "daun", cx+R*.05, cy-R*1.16, -.25, R*.78, R*.36, seed+2, lengkung=.1)

def sabit_(body, R, warna, op):
    return sabit(body, R*.26, R*.20, warna, op)

def pts_pir(cx, cy, s):
    rel = [(0, -134), (24, -126), (34, -98), (46, -58), (78, -6), (98, 44), (92, 86), (60, 113),
           (0, 123), (-60, 113), (-92, 86), (-98, 44), (-78, -6), (-46, -58), (-34, -98), (-24, -126)]
    return dense([(cx+x*s, cy+y*s) for x, y in rel], True, 7)

def pir(cx, cy, s=1.0, seed=21, warna=None, nama="Pir", belakang=None):
    warna = warna or WARNA["pir"]; P = (nama,); body = pts_pir(cx, cy, s)
    add(P, "badan", isi(body, warna), tinta(body, 8.5, seed))
    add(P, "warna dasar hijau", dalam(body, rad(cx-30*s, cy-60*s, 52*s, 60*s, shade(warna, .86), .55, 8)))
    add(P, "bayangan sisi", sabit(body, 28*s, 20*s, shade(warna, .45), .55))
    add(P, "bayangan leher", dalam(body, elp(cx, cy-114*s, 34*s, 10*s, shade(warna, .4), .55)))
    add(P, "cahaya utama", dalam(body, rad(cx-46*s, cy+8*s, 20*s, 44*s, shade(warna, 1.5), .55, 12)))
    add(P, "kilau kecil", ku([(cx-62*s, cy+34*s), (cx-64*s, cy+8*s), (cx-52*s, cy-22*s)], "#fffbe0", 8*s, .9))
    bintik(P+("Bintik",), "bintik", body, 12, shade(warna, .58), seed+1, 1.6, 3.0, .6)
    add(P, "tangkai", tali([(cx, cy-126*s), (cx+4*s, cy-146*s), (cx+10*s, cy-168*s), (cx+8*s, cy-182*s)], 7*s, WARNA["batang"]))
    gambar_daun(P+("Daun",), "daun", cx+8*s, cy-158*s, -.3, 68*s, 28*s, seed+2, lengkung=.1)

def jeruk(cx, cy, R, seed=31, warna=None, nama="Jeruk", belakang=None):
    warna = warna or WARNA["jeruk"]; P = (nama,); r = random.Random(seed)
    base = []
    for i in range(36):
        t = 2*math.pi*i/36
        base.append((cx+R*math.cos(t)*(1+.012*math.sin(3*t+1)), cy+R*.97*math.sin(t)*(1+.012*math.cos(2*t))))
    body = dense(base, True, 5)
    if belakang:
        for nm, pts_b in belakang:
            add(P, f"bayangan di {nm}", dalam(pts_b, isi([(x+R*.10, y+R*.08) for x, y in body], "#2b1606", .42)))
    add(P, "badan", isi(body, warna), tinta(body, 8.5, seed))
    add(P, "warna dasar kuning", dalam(body, rad(cx+R*.12, cy+R*.1, R*.7, R*.78, shade(warna, 1.12), .5)))
    add(P, "bayangan sisi", sabit(body, R*.26, R*.2, shade(warna, .5), .55))
    add(P, "cahaya pantul tepi", dalam(body, rad(cx+R*.52, cy+R*.5, R*.42, R*.2, shade(warna, 1.3), .45, -40)))
    add(P, "cahaya utama", dalam(body, rad(cx-R*.36, cy-R*.32, R*.26, R*.15, shade(warna, 1.6), .6, -38)))
    add(P, "kilau kecil", ku([(cx-R*.52, cy-R*.1), (cx-R*.5, cy-R*.28), (cx-R*.36, cy-R*.5)], "#fff6e0", R*.09, .95))
    bintik(P+("Pori kulit",), "pori", body, 26, shade(warna, .66), seed+1, 1.3, 2.4, .6)
    add(P, "dudukan tangkai", elp(cx+R*.05, cy-R*.93, R*.17, R*.07, shade(WARNA["daun"], .8), 1), elp(cx+R*.05, cy-R*.93, R*.17, R*.07, "none", 1))
    add(P, "dudukan tangkai garis", f'<ellipse cx="{f(cx+R*.05)}" cy="{f(cy-R*.93)}" rx="{f(R*.17)}" ry="{f(R*.07)}" fill="none" stroke="{INK}" stroke-width="3.5"/>')
    add(P, "tangkai pendek", tali([(cx+R*.05, cy-R*.94), (cx+R*.07, cy-R*1.06)], R*.07, WARNA["batang"]))
    gambar_daun(P+("Daun",), "daun", cx+R*.07, cy-R*1.04, -.55, R*.85, R*.38, seed+2, lengkung=.1)

def pts_lemon(cx, cy, s, rot):
    rel = [(-110, -10), (-96, -22), (-80, -40), (-44, -60), (6, -66), (52, -58), (88, -36),
           (104, -14), (114, -12), (102, 8), (86, 34), (50, 58), (4, 66), (-44, 60), (-82, 40), (-98, 18)]
    c, s_ = math.cos(math.radians(rot)), math.sin(math.radians(rot))
    return dense([(cx+(x*c-y*s_)*s, cy+(x*s_+y*c)*s) for x, y in rel], True, 7)

def lemon(cx, cy, s=1.0, rot=-9, seed=41, warna=None, nama="Lemon", belakang=None):
    warna = warna or WARNA["lemon"]; P = (nama,); body = pts_lemon(cx, cy, s, rot)
    if belakang:
        for nm, pts_b in belakang:
            add(P, f"bayangan di {nm}", dalam(pts_b, isi([(x+8, y+7) for x, y in body], "#2b2406", .42)))
    add(P, "badan", isi(body, warna), tinta(body, 8.5, seed))
    add(P, "bayangan sisi", sabit(body, 20*s, 17*s, shade(warna, .5), .55))
    add(P, "cahaya utama", dalam(body, rad(cx-34*s, cy-30*s, 36*s, 11*s, shade(warna, 1.55), .6, rot-8)))
    add(P, "kilau kecil", ku([(cx-70*s, cy-18*s), (cx-52*s, cy-36*s), (cx-30*s, cy-44*s)], "#fffbe0", 7*s, .9))
    bintik(P+("Pori kulit",), "pori", body, 16, shade(warna, .7), seed+1, 1.2, 2.2, .6)
    c, s_ = math.cos(math.radians(rot)), math.sin(math.radians(rot))
    tx, ty = cx+(-112*c+10*s_)*s, cy+(-112*s_-10*c)*s
    add(P, "ujung kiri", dalam(body, elp(tx+8, ty+4, 14*s, 9*s, shade(warna, .62), .7, rot)))
    tx2, ty2 = cx+(112*c+12*s_)*s, cy+(112*s_-12*c)*s
    add(P, "ujung kanan", dalam(body, elp(tx2-8, ty2-4, 14*s, 9*s, shade(warna, .7), .7, rot)))
    gambar_daun(P+("Daun",), "daun", cx+(40*c-52*s_)*s, cy+(40*s_-52*c)*s, -1.35, 70*s, 30*s, seed+2, lengkung=-.1)

def anggur(ax, ay, seed=51, nama="Anggur", warna=None, belakang=None):
    warna = warna or WARNA["anggur"]; P = (nama,); r = random.Random(seed)
    pos = []
    for row, xs in enumerate([[-63, -21, 21, 63], [-42, 0, 42], [-21, 21], [0]]):
        for x in xs:
            pos.append((ax+x+r.uniform(-2, 2), ay+60+row*37+r.uniform(-2, 2), row))
    add(P, "tangkai utama", tali([(ax+4, ay-6), (ax+10, ay-22), (ax+18, ay-38), (ax+16, ay-48)], 9, WARNA["batang"]))
    add(P, "cabang kiri", tali([(ax+4, ay-4), (ax-30, ay+34), (ax-60, ay+56)], 6, WARNA["batang"]))
    add(P, "cabang kanan", tali([(ax+4, ay-4), (ax+34, ay+34), (ax+62, ay+56)], 6, WARNA["batang"]))
    add(P, "cabang tengah", tali([(ax+4, ay-4), (ax+2, ay+40), (ax, ay+60)], 6, WARNA["batang"]))
    Rg = 24
    for i, (x, y, row) in enumerate(pos, 1):
        g = P+(f"Butir {i:02d}",)
        body = dense(ell_pts(x, y, Rg, Rg*1.03, n=18), True, 3)
        add(g, "badan", isi(body, warna), tinta(body, 6.5, seed+i))
        add(g, "bayangan sisi", sabit(body, 7, 6, shade(warna, .45), .6))
        add(g, "cahaya pantul", dalam(body, rad(x+9, y+10, 10, 5, shade(warna, 1.7), .35, -40)))
        add(g, "kilau", ku([(x-14, y-2), (x-12, y-11), (x-5, y-16)], "#f3e6ff", 4.2, .9))
        add(g, "pusat bawah", dalam(body, elp(x+2, y+Rg*.9, 4, 2, shade(warna, .4), .7)))
    gambar_daun(P+("Daun",), "daun", ax+16, ay-42, -1.0, 70, 32, seed+90, lengkung=.1)
    return [(x, y, Rg) for x, y, row in pos]

# ------------------------------------------------------------------ keranjang
class Kerj:
    def __init__(s, c):
        s.cx = c["cx"]; s.ya = c["y_atas"]; s.yb = c["y_bawah"]
        s.rxa = c["rx_atas"]; s.rxb = c["rx_bawah"]; s.rya = c["ry_atas"]; s.ryb = c["ry_bawah"]
    def S(s, u, v):
        rx = s.rxa+(s.rxb-s.rxa)*v; ry = s.rya+(s.ryb-s.rya)*v; cy = s.ya+(s.yb-s.ya)*v
        a = math.pi*u
        return (s.cx-rx*math.cos(a), cy+ry*math.sin(a))
    def badan(s, n=24):
        top = [s.S(i/n, 0) for i in range(n+1)]
        bot = [s.S(1-i/n, 1) for i in range(n+1)]
        return top+bot

E1 = dict(rx=395, ry=82, cy=640)     # tepi luar bibir
E2 = dict(rx=360, ry=56, cy=632)     # lubang

def keranjang_belakang(K, fruits):
    G = ("Keranjang Belakang",)
    w = WARNA
    # pegangan kiri & kanan (lingkar anyaman)
    for nm, x in (("kiri", 214), ("kanan", 986)):
        el_ = ell_pts(x, 718, 36, 60, n=32)
        d = d_poly(el_)
        gg = G+(f"Pegangan {nm}",)
        add(gg, "lingkar", f'<path d="{d}" fill="none" stroke="{INK}" stroke-width="30"/>'
                           f'<path d="{d}" fill="none" stroke="{w["bibir"]}" stroke-width="19"/>')
        add(gg, "bayangan lingkar", f'<path d="{d}" fill="none" stroke="{shade(w["bibir"], .6)}" stroke-width="7" stroke-opacity=".6" '
                                    f'transform="translate({4 if nm=="kiri" else -4} 4)"/>')
        add(gg, "cahaya lingkar", ku(ell_pts(x, 718, 36, 60, 3.4, 4.5, 8), shade(w["bibir"], 1.4), 5, .8))
        for k in range(5):
            a = -1.1+k*.55; px, py = x+36*math.cos(a+math.pi*(0 if nm == "kiri" else 1)), 718+60*math.sin(a)
            add(gg, f"lilitan {k+1}", ku([(px-6, py-6), (px+6, py+6)], shade(w["bibir"], .55), 3.5, .9))
    # cincin bibir belakang
    outer = ell_pts(600, E1["cy"], E1["rx"], E1["ry"], n=96)
    inner = ell_pts(600, E2["cy"], E2["rx"], E2["ry"], n=96)
    G2 = G+("Bibir Belakang",)
    add(G2, "cincin", f'<path d="{d_poly(outer)} {d_poly(inner)}" fill="{w["bibir"]}" fill-rule="evenodd"/>',
        tinta(outer, 9.5, 71), tinta(inner, 6, 72))
    add(G2, "bayangan cincin", dalam(outer, f'<path d="{d_poly(outer)} {d_poly(inner)}" fill="{shade(w["bibir"], .55)}" fill-opacity=".55" fill-rule="evenodd" transform="translate(0 7)"/>'))
    for k in range(18):
        a = math.pi*(1.08+.84*k/17)
        mx = 600+(E1["rx"]+E2["rx"])/2*math.cos(a); my = (E1["cy"]+E2["cy"])/2+(E1["ry"]+E2["ry"])/2*math.sin(a)
        add(G2, f"lilitan {k+1:02d}", ku([(mx-8, my+6), (mx+8, my-6)], shade(w["bibir"], .55), 3.4, .85))
    # isi dalam
    inn = ell_pts(600, E2["cy"], E2["rx"]-3, E2["ry"]-3, n=96)
    GD = G+("Bagian Dalam",)
    add(GD, "dasar gelap", isi(inn, w["dalam"]))
    wall = ell_pts(600, E2["cy"], E2["rx"]-3, E2["ry"]-3, math.pi, 2*math.pi, 48)
    floor = ell_pts(600, 664, E2["rx"]-34, 34, 2*math.pi, math.pi, 48)
    add(GD, "dinding belakang", dalam(inn, isi(wall+floor, w["dinding"])))
    for k in range(15):
        a = math.pi*(1.06+.88*k/14); x = 600+(E2["rx"]-26)*math.cos(a)
        y0 = E2["cy"]+(E2["ry"]-8)*math.sin(a); y1 = 664+30*math.sin(a)
        add(GD, f"tiang anyam {k+1:02d}", dalam(inn, ku([(x, y0+3), (x-1, (y0+y1)/2), (x, y1)], shade(w["dinding"], .62), 4.2, .85)))
    add(GD, "bayangan atas dinding", dalam(inn, elp(600, E2["cy"]-E2["ry"]+4, E2["rx"]-20, 12, "#1c0f06", .45)))
    # bayangan buah di lantai dalam
    sh = []
    for (x, y, rx_, ry_) in fruits:
        sh.append(elp(x+6, y, rx_, ry_, "#150a03", .5))
    add(GD, "bayangan buah di dalam", dalam(inn, "".join(sh)))

def keranjang_depan(K):
    G = ("Keranjang Depan",); w = WARNA
    body = K.badan(); R_, C_ = 7, 16
    GB = G+("Badan",)
    add(GB, "badan dasar", isi(body, shade(w["keranjang"], .72)))
    rnd = random.Random(5)
    for r in range(R_):
        gr = GB+(f"Anyaman baris {r+1}",)
        for c in range(C_):
            v0, v1 = r/R_, (r+1)/R_; u0, u1 = c/C_, (c+1)/C_
            du, dv = .14/C_, .10/R_
            du += rnd.uniform(-.01, .02)/C_
            ua, ub = u0+du, u1-du; va, vb = v0+dv, v1-dv
            n = 4
            pts = [K.S(ua+(ub-ua)*i/n, va) for i in range(n+1)] + [K.S(ub-(ub-ua)*i/n, vb) for i in range(n+1)]
            atas = (r+c) % 2 == 0
            col = w["anyam_terang"] if atas else w["anyam_gelap"]
            col = mix(col, "#ffffff", rnd.uniform(-.03, .05)) if rnd.random() < .5 else col
            tint = shade(col, .55)
            els = [f'<path d="{d_poly(pts)}" fill="{col}" stroke="{tint}" stroke-width="2.6" stroke-linejoin="round"/>']
            if atas:
                els.append(ku([K.S(ua+(ub-ua)*.12, va+(vb-va)*.2), K.S(ua+(ub-ua)*.78, va+(vb-va)*.2)], shade(col, 1.45), 2.6, .8))
            else:
                els.append(ku([K.S(ua+(ub-ua)*.1, vb-(vb-va)*.18), K.S(ua+(ub-ua)*.85, vb-(vb-va)*.18)], shade(col, .55), 2.6, .6))
            add(gr, f"anyaman {r+1}-{c+1:02d}", els)
    GS = G+("Bayangan dan Cahaya Badan",)
    add(GS, "bayangan sisi kanan", f'<linearGradient id="gk" x1="0" x2="1" y1="0" y2="0"><stop offset=".45" stop-color="#1d0e05" stop-opacity="0"/><stop offset="1" stop-color="#1d0e05" stop-opacity=".5"/></linearGradient>'
        + dalam(body, f'<rect x="200" y="600" width="800" height="320" fill="url(#gk)"/>'))
    add(GS, "cahaya sisi kiri", f'<linearGradient id="gl" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#ffe2b0" stop-opacity=".28"/><stop offset=".3" stop-color="#ffe2b0" stop-opacity="0"/></linearGradient>'
        + dalam(body, f'<rect x="200" y="600" width="800" height="320" fill="url(#gl)"/>'))
    bawah = [K.S(i/24, .78) for i in range(25)]+[K.S(1-i/24, 1.02) for i in range(25)]
    add(GS, "bayangan dasar", dalam(body, isi(bawah, "#1d0e05", .35)))
    atas = [K.S(i/24, 0) for i in range(25)]+[K.S(1-i/24, .16) for i in range(25)]
    add(GS, "bayangan bawah bibir", dalam(body, isi(atas, "#1d0e05", .45)))
    add(G+("Badan",), "garis luar badan", tinta(body, 9.5, 77))
    # bibir depan
    GR = G+("Bibir Depan",)
    outer = ell_pts(600, E1["cy"], E1["rx"], E1["ry"], 0, math.pi, 64)
    inner = ell_pts(600, E2["cy"], E2["rx"], E2["ry"], 0, math.pi, 64)
    # sudut 0 = kiri (cos negatif di K.S); ell_pts memakai +cos, balikkan dengan pencerminan
    outer = [(1200-x, y) for x, y in outer]; inner = [(1200-x, y) for x, y in inner]
    band = outer+inner[::-1]
    add(GR, "pita bibir", isi(band, w["bibir"]), tinta(outer, 9.5, 81, closed=False), tinta(inner, 6, 82, closed=False))
    add(GR, "cahaya bibir", dalam(band, ku([(outer[8][0]+6, outer[8][1]-6), (outer[26][0], outer[26][1]-5), (outer[44][0], outer[44][1]-5)], shade(w["bibir"], 1.45), 6, .8)))
    add(GR, "bayangan bibir", dalam(band, isi([(x, y+9) for x, y in outer], "#2a1608", .0)),
        dalam(band, f'<path d="{d_poly(outer)}" fill="none" stroke="{shade(w["bibir"], .5)}" stroke-width="12" stroke-opacity=".5" transform="translate(0 6)"/>'))
    for k in range(24):
        a = math.pi*(k+.8)/24.6
        ox, oy = 600-E1["rx"]*math.cos(a), E1["cy"]+E1["ry"]*math.sin(a)
        ix, iy = 600-E2["rx"]*math.cos(a), E2["cy"]+E2["ry"]*math.sin(a)
        mx, my = (ox+ix)/2, (oy+iy)/2
        add(GR, f"lilitan {k+1:02d}", ku([(mx-8, my+9), (mx+8, my-9)], shade(w["bibir"], .52), 3.8, .9))

def bayangan_lantai():
    G = ("Bayangan Lantai",)
    add(G, "bayangan lebar", '<filter id="b1" x="-20%" y="-60%" width="140%" height="220%"><feGaussianBlur stdDeviation="6"/></filter>'
        '<ellipse cx="600" cy="922" rx="425" ry="44" fill="#1d1208" fill-opacity=".24" filter="url(#b1)"/>')
    add(G, "bayangan dekat", '<filter id="b2" x="-20%" y="-80%" width="140%" height="260%"><feGaussianBlur stdDeviation="4"/></filter>'
        '<ellipse cx="600" cy="893" rx="290" ry="19" fill="#1d1208" fill-opacity=".34" filter="url(#b2)"/>')

# ------------------------------------------------------------------ rakit
def susun(tanpa=()):
    LAYERS.clear(); _id[0] = 0
    k = KONFIG; K = Kerj(k["keranjang"])
    ax, ay, aR = k["apel"]; px, py, ps = k["pir"]; jx, jy, jR = k["jeruk"]
    lx, ly, ls, lr = k["lemon"]; gx, gy = k["anggur"]
    pir_body = pts_pir(px, py, ps); apel_body = pts_apel(ax, ay, aR)
    fruits = [(ax, ay+aR*.85, aR*.95, aR*.26), (px, py+100*ps, 90*ps, 24*ps), (jx, jy+jR*.85, jR*.95, jR*.26), (lx, ly+36, 105*ls, 22*ls)]
    if "anggur" not in tanpa: fruits.append((gx, gy+150, 80, 20))
    bayangan_lantai()
    keranjang_belakang(K, fruits)
    if "anggur" not in tanpa: anggur(gx, gy)
    pir(px, py, ps)
    apel(ax, ay, aR, belakang=[("pir", pir_body)])
    jeruk(jx, jy, jR, belakang=[("pir", pir_body)])
    if "lemon" not in tanpa: lemon(lx, ly, ls, lr, belakang=[("pir", pir_body)])
    keranjang_depan(K)

# ------------------------------------------------------------------ render & tulis
def render_layer(svg, skala):
    import cairosvg
    doc = f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}">{svg}</svg>'
    png = cairosvg.svg2png(bytestring=doc.encode(), output_width=W*skala, output_height=H*skala)
    im = Image.open(io.BytesIO(png)).convert("RGBA")
    a = np.asarray(im).astype(np.float32)/255
    if skala > 1:   # kecilkan dengan alpha ter-premultiply supaya tepinya bersih
        p = a.copy(); p[..., :3] *= p[..., 3:4]
        p = p.reshape(H, skala, W, skala, 4).mean((1, 3))
        al = p[..., 3:4]; rgb = np.where(al > 1e-5, p[..., :3]/np.maximum(al, 1e-5), 0)
        a = np.concatenate([rgb, al], -1)
    return Image.fromarray((np.clip(a, 0, 1)*255+.5).astype(np.uint8), "RGBA")

def komposit(items, bg=None):
    c = np.zeros((H, W, 4), np.float32)
    if bg is not None: c[..., :3] = np.array(bg)/255; c[..., 3] = 1
    for L, im, x, y in items:
        a = np.asarray(im).astype(np.float32)/255; al = a[..., 3:4]*L["opacity"]
        dst = c[y:y+im.height, x:x+im.width]
        oa = al+dst[..., 3:4]*(1-al)
        rgb = np.where(oa > 1e-6, (a[..., :3]*al+dst[..., :3]*dst[..., 3:4]*(1-al))/np.maximum(oa, 1e-6), 0)
        dst[..., :3] = rgb; dst[..., 3:4] = oa
    return Image.fromarray((np.clip(c, 0, 1)*255+.5).astype(np.uint8), "RGBA")

def bangun(out, skala=2, tanpa=()):
    susun(tanpa)
    shutil.rmtree(out, ignore_errors=True); os.makedirs(out+"/PNG_Per_Layer")
    hasil = []
    for L in LAYERS:
        im = render_layer(L["svg"], skala); bb = im.getbbox()
        if not bb: print("layer kosong:", L["path"], L["name"]); continue
        hasil.append((L, im.crop(bb), bb[0], bb[1]))
    full = komposit(hasil)
    full.save(out+"/Prop_Buah.png")
    Image.alpha_composite(Image.new("RGBA", (W, H), (255, 255, 255, 255)), full).convert("RGB").save(out+"/Prop_Buah_Preview_putih.png")
    # varian
    BUAH = {"Anggur", "Pir", "Apel", "Jeruk", "Lemon"}
    def varian(nama, pred):
        sub = [t for t in hasil if pred(t[0])]
        im = komposit(sub); im.save(f"{out}/{nama}.png")
        bb = im.getbbox(); return im.crop(bb) if bb else im
    kos = varian("Varian_Keranjang_Kosong", lambda L: L["path"][0] not in BUAH and L["name"] != "bayangan buah di dalam")
    varian("Varian_Buah_Saja", lambda L: L["path"][0] in BUAH)
    os.makedirs(out+"/Buah_Lepas", exist_ok=True)
    for b in sorted({L["path"][0] for L, *_ in hasil if L["path"][0] in BUAH}):
        sub = [t for t in hasil if t[0]["path"][0] == b]
        im = komposit(sub); bb = im.getbbox(); im.crop(bb).save(f"{out}/Buah_Lepas/{b}.png")
    # PSD + PNG per layer
    from psdwrite import write_psd
    items, stack, manifest, nomor = [], [], [], {}
    cnt = {}
    for gi, (L, im, x, y) in enumerate(hasil, 1):
        p = list(L["path"])
        k = 0
        while k < len(stack) and k < len(p) and stack[k][0] == p[k] and stack[k][1] == "x": k += 1
        # cocokkan awalan grup
        k = 0
        while k < len(stack) and k < len(p) and stack[k] == p[k]: k += 1
        while len(stack) > k:
            items.append(dict(type="group_close", name=nama_psd(stack, len(stack)-1, nomor), visible=True)); stack.pop()
        while len(stack) < len(p):
            stack.append(p[len(stack)])
            items.append(dict(type="group_start", name=nama_psd(stack, len(stack)-1, nomor), visible=True))
        items.append(dict(type="layer", name=L["name"], image=im, left=x, top=y, visible=True, blend="normal"))
        folder = "/".join(nama_psd(p, i, nomor) for i in range(len(p)))
        os.makedirs(f"{out}/PNG_Per_Layer/{folder}", exist_ok=True)
        fn = f"{gi:03d} {L['name']}.png".replace("/", "-")
        im.save(f"{out}/PNG_Per_Layer/{folder}/{fn}", compress_level=9)
        manifest.append(dict(urutan=gi, grup=folder, nama=L["name"], file=f"PNG_Per_Layer/{folder}/{fn}", x=x, y=y, w=im.width, h=im.height))
    while stack:
        items.append(dict(type="group_close", name=nama_psd(stack, len(stack)-1, nomor), visible=True)); stack.pop()
    json.dump(dict(kanvas=[W, H], catatan="urutan 1 = paling bawah", layer=manifest), open(out+"/posisi_layer.json", "w"), indent=1, ensure_ascii=False)
    write_psd(out+"/Prop_Buah.psd", (W, H), items, full)
    print("layer:", len(hasil), " grup tingkat atas:", len({L['path'][0] for L, *_ in hasil}))
    return hasil

_nom = {}
def nama_psd(path, i, nomor):
    """Grup tingkat atas diberi nomor urut tumpukan (01, 02, ...)."""
    if i == 0:
        if path[0] not in nomor: nomor[path[0]] = len(nomor)+1
        return f"{nomor[path[0]]:02d} {path[0]}"
    return path[i]

if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--out", default="hasil_buah")
    ap.add_argument("--skala", type=int, default=2, help="supersampling anti-alias (1-3)")
    ap.add_argument("--tanpa-anggur", action="store_true")
    ap.add_argument("--tanpa-lemon", action="store_true")
    a = ap.parse_args()
    sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
    bangun(a.out, a.skala, tuple(n for n, v in (("anggur", a.tanpa_anggur), ("lemon", a.tanpa_lemon)) if v))
