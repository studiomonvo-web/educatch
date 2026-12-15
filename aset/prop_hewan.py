#!/usr/bin/env python3
"""prop_hewan.py - organ & tubuh hewan digambar lewat kode, per layer (shading, kontur tinta), keluar PNG + PSD.
Jalankan: python3 aset/prop_hewan.py   -> assets/organ/*.png, assets/hewan/*.png, aset/Hewan_Organ.psd
Ubah warna/bentuk di fungsi tiap organ lalu jalankan ulang."""
import math, os, sys, random
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageChops
sys.path.insert(0, os.path.dirname(__file__))
from psdwrite import write_psd

S = 4            # supersample; sprite akhir = 2x ukuran game
ROOT = os.path.join(os.path.dirname(__file__), "..")
INK = (52, 24, 20)

def hexc(h):
    h = h.lstrip('#'); h = ''.join(c*2 for c in h) if len(h) == 3 else h
    return tuple(int(h[i:i+2], 16) for i in (0, 2, 4))
def mix(a, b, t): return tuple(a[i]*(1-t)+b[i]*t for i in range(3))

class Cv:
    def __init__(s, w, h): s.w, s.h = w, h; s.im = Image.new("RGBA", (w*S, h*S), (0, 0, 0, 0))
    def mask(s, fn):
        m = Image.new("L", s.im.size, 0); fn(ImageDraw.Draw(m)); return m
    def part(s, m, base, dark=None, light=None, ink=True, lw=2.0, detail=None, rim=14):
        bb = m.getbbox()
        if not bb: return
        pad = int((rim+lw)*S*2+12); box = (max(0, bb[0]-pad), max(0, bb[1]-pad), min(m.width, bb[2]+pad), min(m.height, bb[3]+pad))
        full = m; m = m.crop(box)
        base = hexc(base); dark = hexc(dark) if dark else mix(base, (0, 0, 0), .35)
        light = hexc(light) if light else mix(base, (255, 255, 255), .45)
        a = np.asarray(m, dtype=np.float32)/255
        inner = np.asarray(m.filter(ImageFilter.GaussianBlur(rim*S/4)), dtype=np.float32)/255
        sh = np.clip(inner**1.5, 0, 1)[..., None]
        col = np.array(dark)*(1-sh) + np.array(base)*sh
        core = m.filter(ImageFilter.GaussianBlur(rim*S/2)).point(lambda v: 255 if v > 200 else 0)
        hm = ImageChops.offset(core, -int(rim*S/4), -int(rim*S/3)).filter(ImageFilter.GaussianBlur(rim*S/3))
        hl = (np.asarray(hm, dtype=np.float32)/255*a)[..., None]*.75
        col = col*(1-hl) + np.array(light)*hl
        im = Image.fromarray(np.dstack([col, a*255]).astype(np.uint8), "RGBA")
        if detail:
            dl = Image.new("RGBA", full.size, (0, 0, 0, 0)); detail(ImageDraw.Draw(dl)); dl = dl.crop(box)
            dl.putalpha(ImageChops.multiply(dl.getchannel("A"), m)); im = Image.alpha_composite(im, dl)
        if ink:
            dil = m.filter(ImageFilter.GaussianBlur(lw*S/1.75)).point(lambda v: 255 if v > 10 else 0)
            r = Image.new("RGBA", im.size, INK+(255,)); r.putalpha(ImageChops.subtract(dil, m)); im = Image.alpha_composite(im, r)
        lay = Image.new("RGBA", s.im.size, (0, 0, 0, 0)); lay.paste(im, box[:2]); s.im = Image.alpha_composite(s.im, lay)
    def out(s): return s.im.resize((s.w*2, s.h*2), Image.LANCZOS)

def blob(d, cx, cy, rx, ry, rot=0, wob=.05, seed=0, n=120):
    r = random.Random(seed); ph = [r.random()*6.28 for _ in range(3)]
    pts = []
    for i in range(n):
        t = i/n*6.2832; k = 1+wob*(math.sin(2*t+ph[0])+.6*math.sin(3*t+ph[1])+.4*math.sin(5*t+ph[2]))
        x, y = math.cos(t)*rx*k, math.sin(t)*ry*k
        pts.append(((cx+x*math.cos(rot)-y*math.sin(rot))*S, (cy+x*math.sin(rot)+y*math.cos(rot))*S))
    d.polygon(pts, fill=255)
def line(d, pts, w):
    P = [(x*S, y*S) for x, y in pts]; d.line(P, fill=255, width=int(w*S), joint="curve")
    for x, y in P: d.ellipse((x-w*S/2, y-w*S/2, x+w*S/2, y+w*S/2), fill=255)
def bez(p0, p1, p2, p3, n=30):
    return [tuple((1-t)**3*p0[i]+3*(1-t)**2*t*p1[i]+3*(1-t)*t*t*p2[i]+t**3*p3[i] for i in (0, 1)) for t in [j/n for j in range(n+1)]]
def veins(d, c, n, spread, col, w=1.4, seed=1):
    r = random.Random(seed)
    for i in range(n):
        a = r.random()*6.28; pts = [(c[0], c[1])]
        for k in range(1, 5):
            a += r.uniform(-.5, .5); pts.append((c[0]+math.cos(a)*spread*k/4*r.uniform(.7, 1.1), c[1]+math.sin(a)*spread*k/4*r.uniform(.7, 1.1)))
        d.line([(x*S, y*S) for x, y in pts], fill=hexc(col)+(150,), width=int(w*S))

SPR = {}   # nama -> (grup, Image RGBA 2x)

def organ(name, w, h, fn):
    c = Cv(w, h); fn(c, w/2, h/2); SPR[name] = ("Organ", c.out())

def jantung(c, x, y):
    pts = bez((x, y+22), (x-34, y+2), (x-24, y-22), (x, y-8), 20)+bez((x, y-8), (x+24, y-22), (x+34, y+2), (x, y+22), 20)
    m = c.mask(lambda d: d.polygon([(a*S, b*S) for a, b in pts], fill=255))
    c.part(m, '#c8303c', '#7e1621', '#ff7b80', detail=lambda d: [d.line([(x*S, (y-8)*S), ((x+8*i)*S, (y-22)*S)], fill=hexc('#7e1621')+(255,), width=5*S) for i in (-1, 1)])
    c.part(c.mask(lambda d: line(d, [(x-4, y-6), (x-12, y-22)], 7)), '#d94a52', '#8d1b26')
    c.part(c.mask(lambda d: line(d, [(x+4, y-6), (x+13, y-21)], 6)), '#a8323f', '#6c1019')
def paru(c, x, y): c.part(c.mask(lambda d: blob(d, x, y, 12, 21, seed=3)), '#f0a6ab', '#c7727c', '#ffd3d4', detail=lambda d: veins(d, (x, y-14), 7, 24, '#c7727c', 1.2))
def hati(c, x, y):
    def f(d): [blob(d, x+a, y+b, rx, ry, rot, .04, i) for i, (a, b, rx, ry, rot) in enumerate([(-34, 6, 32, 24, .3), (8, -3, 28, 24, 0), (40, 10, 22, 19, -.35)])]
    c.part(c.mask(f), '#8a3a2e', '#4e1a14', '#c26a52', rim=18, detail=lambda d: veins(d, (x, y), 9, 56, '#4e1a14', 1.6))
def empedu(c, x, y): c.part(c.mask(lambda d: blob(d, x, y, 7, 11, .2, .03)), '#3f9a52', '#1e5a2c', '#9fe3aa', rim=6)
def lambung(c, x, y): c.part(c.mask(lambda d: blob(d, x, y, 16, 30, -.35, .04, 5)), '#e5978a', '#b25a4c', '#ffd0c4', rim=12, detail=lambda d: veins(d, (x, y), 6, 40, '#b25a4c', 1.4))
def limpa(c, x, y): c.part(c.mask(lambda d: blob(d, x, y, 8, 7, .5, .05, 2)), '#8a2433', '#4a0f19', '#d2677a', rim=5)
def usushalus(c, x, y):
    pts = []
    for i, yy in enumerate([-21, -7, 7, 21]):
        s_ = -1 if i % 2 == 0 else 1
        seg = bez((x-34*s_, y+yy), (x-12*s_, y+yy-9), (x+12*s_, y+yy+9), (x+34*s_, y+yy), 20)
        if pts: pts += bez(pts[-1], (pts[-1][0]+s_*-10, pts[-1][1]+3), (seg[0][0]+s_*-10, seg[0][1]-3), seg[0], 6)
        pts += seg
    c.part(c.mask(lambda d: line(d, pts, 9)), '#efbc86', '#b9783f', '#fff0d4', rim=3, lw=1.6)
def ususbesar(c, x, y): c.part(c.mask(lambda d: line(d, [(x, y-20), (x+1, y), (x, y+20)], 17)), '#cf966f', '#8f5a3a', '#f1caa6', rim=6)
def ginjal(c, x, y): c.part(c.mask(lambda d: (blob(d, x, y, 9, 23, 0, .03, 4), d.ellipse(((x+3)*S, (y-3)*S, (x+9)*S, (y+3)*S), fill=0))), '#954034', '#5a2118', '#d8826f', rim=6)
def kemih(c, x, y): c.part(c.mask(lambda d: (blob(d, x-11, y, 13, 12, 0, .03, 6), blob(d, x+11, y, 13, 12, 0, .03, 7))), '#d6ebf3', '#8fb7c8', '#ffffff', rim=6)
def insang(c, x, y):
    for i in range(4): c.part(c.mask(lambda d, i=i: blob(d, x-9+i*6, y, 3.6, 18, .0, .03, i)), '#e8453f', '#8f1a18', '#ff9a8c', rim=2, lw=1.2)
def gelembung(c, x, y): c.part(c.mask(lambda d: blob(d, x, y, 16, 54, 0, .03, 8)), '#dce4e8', '#8fa4ae', '#ffffff', rim=12)
def gonad(c, x, y): c.part(c.mask(lambda d: blob(d, x, y, 10, 31, 0, .04, 9)), '#ffbe5a', '#c77a12', '#fff0b0', rim=8, detail=lambda d: [d.ellipse(((x-8+(i%2)*12)*S, (y-27+i*6.5)*S, (x-4+(i%2)*12)*S, (y-23+i*6.5)*S), fill=hexc('#e58a1a')+(255,)) for i in range(8)])
def tembolok(c, x, y): c.part(c.mask(lambda d: blob(d, x, y, 17, 14, 0, .04, 10)), '#ecd29a', '#b49656', '#fff4d0', rim=8, detail=lambda d: veins(d, (x, y), 5, 22, '#b49656', 1.2))
def empedal(c, x, y): c.part(c.mask(lambda d: blob(d, x, y, 17, 15, .3, .04, 11)), '#9a3030', '#5a1616', '#d77070', rim=9, detail=lambda d: [d.arc(((x-12+i*3)*S, (y-12)*S, (x+12-i*3)*S, (y+12)*S), 200, 340, fill=hexc('#5a1616')+(200,), width=2*S) for i in range(3)])
def kloaka(c, x, y): c.part(c.mask(lambda d: blob(d, x, y, 10, 8, 0, .05, 12)), '#c4946f', '#85583a', '#ecc7a6', rim=4)
for nm, w, h, fn in [('jantung', 64, 56, jantung), ('paru', 44, 58, paru), ('hati', 150, 80, hati), ('empedu', 30, 34, empedu), ('lambung', 64, 84, lambung), ('limpa', 30, 30, limpa),
                     ('usushalus', 100, 90, usushalus), ('ususbesar', 40, 70, ususbesar), ('ginjal', 40, 70, ginjal), ('kemih', 70, 50, kemih), ('insang', 40, 60, insang),
                     ('gelembung', 56, 128, gelembung), ('gonad', 44, 84, gonad), ('tembolok', 64, 56, tembolok), ('empedal', 60, 56, empedal), ('kloaka', 40, 34, kloaka)]:
    organ(nm, w, h, fn)

# ---- tubuh: kanvas 400x450 game px, titik asal (130,0); tiap hewan: tubuh, rongga, kulit, lipatan kanan
OX = 130
HEW = {'katak': dict(tw=66, col='#5c9f3f', dk='#2f6a22', sk='#e3efb0', sk2='#a7c264'),
       'ikan': dict(tw=50, col='#5b9bc4', dk='#2b5f85', sk='#d6e8f2', sk2='#8fb4cc'),
       'burung': dict(tw=62, col='#9a7b6a', dk='#5e4638', sk='#efe0cc', sk2='#bfa68b')}
def tubuh(nm, a):
    c = Cv(400, 450); X = lambda v: v-OX; tw = a['tw']; col, dk = a['col'], a['dk']
    hl = {'katak': '#9ad35f', 'ikan': '#9ad0ee', 'burung': '#c9a995'}[nm]
    if nm == 'katak':
        for s in (-1, 1):
            Xc = 330+s*66
            c.part(c.mask(lambda d: line(d, [(X(Xc), 150), (X(Xc+s*52), 190), (X(Xc+s*40), 236)], 24)), col, dk, hl, lw=2.4)
            for k in (-1, 0, 1): c.part(c.mask(lambda d: line(d, [(X(Xc+s*40), 236), (X(Xc+s*(48+k*9)), 252)], 7)), col, dk, hl, lw=1.8)
            c.part(c.mask(lambda d: line(d, [(X(Xc-s*8), 330), (X(Xc+s*62), 376), (X(Xc+s*20), 425)], 30)), col, dk, hl, lw=2.4, detail=lambda d: [d.ellipse((X(Xc+s*(30+i*8)-4)*S, (360+i*9)*S, X(Xc+s*(30+i*8)+4)*S, (368+i*9)*S), fill=hexc(dk)+(255,)) for i in range(3)])
            for k in (-1, 0, 1): c.part(c.mask(lambda d: line(d, [(X(Xc+s*20), 425), (X(Xc+s*(20+k*16)), 442)], 8)), col, dk, hl, lw=1.8)
    if nm == 'ikan':
        c.part(c.mask(lambda d: d.polygon([(X(330)*S, 380*S), (X(282)*S, 448*S), (X(378)*S, 448*S), (X(330)*S, 430*S)], fill=255)), col, dk, hl, lw=2.4)
        for s in (-1, 1):
            c.part(c.mask(lambda d: blob(d, X(330+s*70), 170, 12, 30, s*.6)), col, dk, hl, lw=2.2)
            c.part(c.mask(lambda d: blob(d, X(330+s*62), 330, 10, 24, s*.5)), col, dk, hl, lw=2.2)
    if nm == 'burung':
        for s in (-1, 1):
            c.part(c.mask(lambda d: blob(d, X(330+s*92), 210, 26, 110, s*-.25)), '#7a5a4a', '#42302a', '#b99682', lw=2.4, detail=lambda d: [d.arc((min(X(330+s*(70+i*12)), X(330+s*(110+i*12)))*S, (120+i*30)*S, max(X(330+s*(70+i*12)), X(330+s*(110+i*12)))*S, (200+i*30)*S), 60, 120, fill=INK+(160,), width=2*S) for i in range(4)])
            c.part(c.mask(lambda d: line(d, [(X(330+s*30), 395), (X(330+s*40), 428)], 9)), '#ffb74d', '#c97a0e', '#ffe0a0', lw=1.8)
            for k in (-1, 0, 1): c.part(c.mask(lambda d: line(d, [(X(330+s*40), 428), (X(330+s*(40+k*9)), 442)], 5)), '#ffb74d', '#c97a0e', '#ffe0a0', lw=1.4, rim=2)
    c.part(c.mask(lambda d: blob(d, X(330), 240, tw+4, 154, 0, .012)), col, dk, hl, lw=2.4, rim=26)
    # kepala (digambar SETELAH badan supaya utuh)
    if nm == 'katak':
        c.part(c.mask(lambda d: blob(d, X(330), 88, 56, 36, 0, .015)), '#6cb046', dk, '#a6df70', lw=2.4, rim=16)
        c.part(c.mask(lambda d: blob(d, X(330), 100, 34, 18, 0, .02)), '#cfe8a0', '#8fb860', '#f4ffd8', ink=False, rim=8)
        for s in (-1, 1):
            c.part(c.mask(lambda d: blob(d, X(330+s*30), 60, 17, 16)), '#6cb046', dk, '#a6df70', lw=2.2, rim=8)
            c.part(c.mask(lambda d: blob(d, X(330+s*30), 60, 11, 11)), '#ffd54f', '#b87800', '#fff6a8', rim=4, lw=1.4)
            c.part(c.mask(lambda d: blob(d, X(330+s*30), 60, 3.2, 8.5)), '#101010', '#000000', '#333', ink=False, rim=2)
            c.part(c.mask(lambda d: blob(d, X(330+s*50), 86, 8, 8)), '#8cc85c', '#4d8f35', '#bff08a', lw=1.2, rim=3)
            c.part(c.mask(lambda d: blob(d, X(330+s*7), 72, 1.8, 1.8)), '#222', '#000', '#222', ink=False, rim=1)
        c.part(c.mask(lambda d: d.arc((X(300)*S, 84*S, X(360)*S, 114*S), 20, 160, fill=255, width=int(2.4*S))), '#2f6a22', '#1d4414', ink=False, rim=1)
    elif nm == 'ikan':
        c.part(c.mask(lambda d: (blob(d, X(330), 92, 44, 40, 0, .012), d.polygon([(X(312)*S, 70*S), (X(348)*S, 70*S), (X(330)*S, 44*S)], fill=255))), col, dk, hl, lw=2.4, rim=16)
        c.part(c.mask(lambda d: d.arc((X(314)*S, 46*S, X(346)*S, 66*S), 200, 340, fill=255, width=int(2.4*S))), '#2b5f85', '#1b3f5c', ink=False, rim=1)
        for s in (-1, 1):
            c.part(c.mask(lambda d: line(d, bez((X(330+s*34), 100), (X(330+s*42), 112), (X(330+s*40), 130), (X(330+s*30), 142), 12), 3)), '#2b5f85', '#1b3f5c', ink=False, rim=1)
            c.part(c.mask(lambda d: blob(d, X(330+s*26), 78, 10, 10)), '#ffffff', '#cfd8dc', '#ffffff', rim=3, lw=1.4)
            c.part(c.mask(lambda d: blob(d, X(330+s*26), 78, 5, 5)), '#111', '#000', '#444', ink=False, rim=2)
    else:
        c.part(c.mask(lambda d: blob(d, X(330), 104, 24, 24)), col, dk, hl, lw=2.4, rim=12)
        c.part(c.mask(lambda d: blob(d, X(330), 76, 30, 28, 0, .015)), '#a98976', dk, '#d6bba8', lw=2.4, rim=14)
        c.part(c.mask(lambda d: d.polygon([(X(319)*S, 56*S), (X(341)*S, 56*S), (X(330)*S, 30*S)], fill=255)), '#ffb74d', '#c97a0e', '#ffe0a0', lw=1.9, rim=6)
        for s in (-1, 1):
            c.part(c.mask(lambda d: blob(d, X(330+s*19), 74, 7, 7)), '#ffffff', '#d9d0c8', '#ffffff', rim=3, lw=1.3)
            c.part(c.mask(lambda d: blob(d, X(330+s*19), 74, 3.6, 3.6)), '#111', '#000', '#444', ink=False, rim=2)
    SPR['tubuh_'+nm] = ("Hewan", c.out())
    c = Cv(400, 450)
    c.part(c.mask(lambda d: blob(d, X(330), 240, tw-6, 146, 0, .01)), '#e8a89a', '#b86b5d', '#ffd1c4', rim=22, detail=lambda d: [d.arc((X(330-tw+10)*S, (110+i*26)*S, X(330+tw-10)*S, (150+i*26)*S), 20, 160, fill=hexc('#b86b5d')+(110,), width=2*S) for i in range(10)])
    c.part(c.mask(lambda d: blob(d, X(330), 240, tw-14, 138, 0, .01)), '#d98f81', '#a8574a', '#f2b3a6', ink=False, rim=20)
    SPR['rongga_'+nm] = ("Hewan", c.out())
    c = Cv(400, 450)
    c.part(c.mask(lambda d: blob(d, X(330), 240, tw, 150, 0, .01)), a['sk'], a['sk2'], '#ffffff', lw=2.4, rim=24)
    SPR['kulit_'+nm] = ("Hewan", c.out())
    c = Cv(130, 240); w = 100
    pts = bez((8, 10), (8+w*.6, 20), (8+w, 40), (8+w, 90), 14)+bez((8+w, 90), (8+w, 180), (8+w*.6, 205), (8, 222), 14)
    c.part(c.mask(lambda d: d.polygon([(x*S, y*S) for x, y in pts], fill=255)), a['sk'], a['sk2'], '#ffffff', lw=2.4, rim=22)
    SPR['lipatan_'+nm] = ("Hewan", c.out())
for k, v in HEW.items(): tubuh(k, v)


# ---- SISTEM ORGAN TERSAMBUNG (satu keping, ikut semua saat di-drag). koordinat = kanvas tubuh (asal 130,0)
SYS = {}
def build_sys(animal, name, fact, fn):
    c = Cv(400, 450)
    P = lambda f, x, y: f(c, x-OX, y)
    def T(pts, w, base='#e9a090', dark='#a45a4a'):
        c.part(c.mask(lambda d: line(d, [(x-OX, y) for x, y in pts], w)), base, dark, None, rim=2, lw=1.5)
    fn(P, T)
    im = c.out(); bb = im.getbbox(); m = 8
    bb = (max(0, bb[0]-m), max(0, bb[1]-m), min(im.width, bb[2]+m), min(im.height, bb[3]+m))
    fid = animal+'_'+str(len(SYS.setdefault(animal, [])))
    d = os.path.join(ROOT, "assets", "sistem"); os.makedirs(d, exist_ok=True); cr = im.crop(bb); cr.save(os.path.join(d, fid+".png"), optimize=True)
    SPR['sistem_'+fid] = ("Sistem", cr)
    SYS[animal].append(dict(n=name, f=fact, id=fid, x0=bb[0]/2+OX, y0=bb[1]/2, w=cr.width/2, h=cr.height/2))

def tractF(P, T):
    T([(330, 126), (332, 170), (352, 214), (362, 232)], 9)
    T([(350, 335), (342, 350), (336, 376)], 15, '#cf966f', '#8f5a3a'); P(kloaka, 334, 388)
    T([(364, 282), (358, 289), (350, 293)], 8, '#efbc86', '#b9783f')
    T([(366, 283), (380, 290)], 3, '#a64050', '#5a1020'); P(limpa, 386, 296)
    P(usushalus, 316, 314); P(lambung, 368, 256)
build_sys('katak', 'Sistem pencernaan', 'Pencernaan: kerongkongan, lambung, usus halus, usus besar, kloaka. Limpa menempel di dekat lambung.', tractF)
build_sys('katak', 'Hati & empedu', 'Hati besar di bawah jantung; kantung empedu hijau menempel di bawahnya lewat saluran empedu.', lambda P, T: (P(hati, 330, 216), T([(322, 226), (318, 238)], 3, '#3f9a52', '#1e5a2c'), P(empedu, 316, 246)))
build_sys('katak', 'Jantung & paru-paru', 'Jantung 3 ruang di tengah dada, paru-paru kiri dan kanan tersambung lewat pembuluh.', lambda P, T: (P(paru, 294, 172), P(paru, 366, 172), T([(320, 158), (303, 166)], 4, '#c8303c', '#7e1621'), T([(340, 158), (357, 166)], 4, '#c8303c', '#7e1621'), P(jantung, 330, 152)))
build_sys('katak', 'Sistem ekskresi', 'Ginjal menempel di punggung, urin mengalir lewat saluran ke kandung kemih.', lambda P, T: (T([(300, 372), (318, 386)], 3, '#cfd8dc', '#78909c'), T([(360, 372), (342, 386)], 3, '#cfd8dc', '#78909c'), P(ginjal, 294, 350), P(ginjal, 366, 350), P(kemih, 330, 390)))
def tractI(P, T):
    T([(330, 140), (334, 200), (346, 232)], 9)
    T([(346, 268), (358, 270), (364, 275)], 8, '#efbc86', '#b9783f')
    T([(364, 317), (352, 345), (330, 392)], 11, '#cf966f', '#8f5a3a'); P(kloaka, 330, 396)
    P(usushalus, 330, 296); P(lambung, 346, 248)
build_sys('ikan', 'Insang & jantung', 'Jantung 2 ruang tepat di belakang insang, memompa darah ke insang untuk menyerap oksigen.', lambda P, T: (P(insang, 304, 128), P(insang, 356, 128), T([(324, 156), (310, 142)], 4, '#c8303c', '#7e1621'), T([(336, 156), (350, 142)], 4, '#c8303c', '#7e1621'), P(jantung, 330, 168)))
build_sys('ikan', 'Hati', 'Hati ikan besar, tepat di belakang jantung di bagian depan rongga perut.', lambda P, T: P(hati, 330, 210))
build_sys('ikan', 'Gelembung renang', 'Gelembung renang lonjong di sisi punggung rongga, mengatur melayang.', lambda P, T: P(gelembung, 330, 300))
build_sys('ikan', 'Sistem pencernaan', 'Kerongkongan, lambung, usus berkelok, lalu anus di dekat ekor.', tractI)
build_sys('ikan', 'Gonad & ginjal', 'Gonad dan ginjal di belakang rongga perut, saluran bermuara di dekat anus.', lambda P, T: (T([(312, 380), (326, 394)], 3, '#cfd8dc', '#78909c'), T([(348, 380), (334, 394)], 3, '#cfd8dc', '#78909c'), P(ginjal, 348, 360), P(gonad, 312, 350)))
def tractB(P, T):
    T([(330, 96), (330, 118)], 9); T([(330, 142), (322, 200), (320, 250)], 9)
    T([(326, 276), (338, 281)], 7, '#efbc86', '#b9783f'); T([(354, 290), (360, 291)], 7, '#efbc86', '#b9783f')
    T([(360, 335), (346, 360), (332, 378)], 12, '#cf966f', '#8f5a3a')
    P(tembolok, 330, 128); P(usushalus, 326, 312); P(lambung, 318, 264); P(empedal, 350, 278)
build_sys('burung', 'Sistem pencernaan', 'Tembolok, lambung kelenjar, empedal (menggiling), usus, berakhir di kloaka.', tractB)
build_sys('burung', 'Hati', 'Hati burung 2 gelambir, di belakang jantung.', lambda P, T: P(hati, 330, 232))
build_sys('burung', 'Jantung & paru-paru', 'Jantung 4 ruang besar di bawah tulang dada; paru-paru kecil menempel di punggung.', lambda P, T: (P(paru, 296, 196), P(paru, 364, 196), T([(320, 186), (302, 192)], 4, '#c8303c', '#7e1621'), T([(340, 186), (358, 192)], 4, '#c8303c', '#7e1621'), P(jantung, 330, 184)))
build_sys('burung', 'Sistem ekskresi', 'Ginjal di punggung panggul; hasil saringan mengalir ke kloaka.', lambda P, T: (T([(300, 364), (322, 380)], 3, '#cfd8dc', '#78909c'), T([(360, 364), (338, 380)], 3, '#cfd8dc', '#78909c'), P(ginjal, 296, 344), P(ginjal, 364, 344), P(kloaka, 330, 386)))
import json
open(os.path.join(ROOT, "src", "v39_data.js"), "w").write("const SYS39=" + json.dumps(SYS, ensure_ascii=False) + ";\n")
if __name__ == "__main__":
    for nm, (gr, im) in SPR.items():
        d = os.path.join(ROOT, "assets", "organ" if gr == "Organ" else "hewan"); os.makedirs(d, exist_ok=True)
        if gr == "Sistem": continue
        im.save(os.path.join(d, nm+".png"), optimize=True)
    items, x, y, rowh = [], 10, 10, 0
    for gr in ("Organ", "Hewan", "Sistem"):
        items.append(dict(type="group_start", name=gr, visible=True))
        for nm, (g2, im) in SPR.items():
            if g2 != gr: continue
            if x+im.width > 3400: x, y, rowh = 10, y+rowh+10, 0
            items.append(dict(type="layer", name=nm, visible=True, image=im, left=x, top=y)); x += im.width+10; rowh = max(rowh, im.height)
        items.append(dict(type="group_close", name=gr, visible=True, open=True))
        x, y, rowh = 10, y+rowh+20, 0
    H = y+rowh+20; comp = Image.new("RGBA", (3400, H), (0, 0, 0, 0))
    for it in items:
        if it["type"] == "layer": comp.alpha_composite(it["image"], (it["left"], it["top"]))
    write_psd(os.path.join(os.path.dirname(__file__), "Hewan_Organ.psd"), (3400, H), items, comp)
    print("ok", len(SPR), "sprite")
