"""Ikon flat digambar pakai kode (PIL) — SATU gaya untuk semua: kanvas 1024 disupersample
ke 256, palet flat yang sama, outline tinta #2b2d42 ketebalan sama, highlight putih lembut.
Pengganti emoji sistem (yang tampil beda-beda antar perangkat / terasa generik AI) untuk
roket, buah, hewan, dan objek yang dipakai game. Output: assets/icons_flat/<nama>.png
Jalankan: python tools/gen_icons_flat.py
"""
import math, os
from PIL import Image, ImageDraw

S = 1024
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'assets', 'icons_flat')
INK = (43, 45, 66, 255)
W = 15  # lebar outline (skala 1024)

def C(h): return tuple(int(h[i:i+2], 16) for i in (1, 3, 5)) + (255,)
RED=C('#ef6461'); ORG=C('#ff9f68'); YEL=C('#ffd166'); GRN=C('#6ec6a1'); DGR=C('#3d9970')
BLU=C('#74b9ff'); DBL=C('#4a90d9'); PUR=C('#b794f6'); PNK=C('#ff8fa3'); BRN=C('#a9744f')
DBR=C('#7c5326'); WHT=C('#ffffff'); CRM=C('#fff3d9'); GRY=C('#b8c0cc'); DGY=C('#8a94a6')
BLK=C('#2b2d42'); TAN=C('#e8b98a')

def new(): return Image.new('RGBA', (S, S), (0, 0, 0, 0))
def ell(d, cx, cy, rx, ry, fill, out=True):
    d.ellipse([cx-rx, cy-ry, cx+rx, cy+ry], fill=fill, outline=INK if out else None, width=W if out else 1)
def circ(d, cx, cy, r, fill, out=True): ell(d, cx, cy, r, r, fill, out)
def rrect(d, x, y, w, h, r, fill, out=True):
    d.rounded_rectangle([x, y, x+w, y+h], radius=r, fill=fill, outline=INK if out else None, width=W if out else 1)
def poly(d, pts, fill, out=True):
    d.polygon(pts, fill=fill)
    if out: d.line(pts+[pts[0]], fill=INK, width=W, joint='curve')
def ln(d, pts, color=INK, w=13): d.line(pts, fill=color, width=w, joint='curve')
def hl(d, cx, cy, rx, ry): d.ellipse([cx-rx, cy-ry, cx+rx, cy+ry], fill=(255, 255, 255, 115))
def eye(d, cx, cy, r=17):
    circ(d, cx, cy, r, BLK, out=False); circ(d, cx+r*0.35, cy-r*0.35, r*0.38, WHT, out=False)
def rot_pts(cx, cy, pts, deg):
    a = math.radians(deg); ca, sa = math.cos(a), math.sin(a)
    return [(cx + x*ca - y*sa, cy + x*sa + y*ca) for x, y in pts]
def rrect_pts(cx, cy, w, h, deg):
    hw, hh = w/2, h/2
    return rot_pts(cx, cy, [(-hw,-hh),(hw,-hh),(hw,hh),(-hw,hh)], deg)
def save(im, name):
    os.makedirs(OUT, exist_ok=True)
    im.resize((256, 256), Image.LANCZOS).save(os.path.join(OUT, name + '.png'))
    print(' ', name)

# ---------------- roket ----------------
def rocket():
    im = new(); d = ImageDraw.Draw(im)
    # api
    poly(d, [(512, 880), (440, 720), (512, 790), (584, 720)], ORG)
    poly(d, [(512, 830), (470, 735), (512, 780), (554, 735)], YEL, out=False)
    # sirip
    poly(d, [(330, 620), (250, 800), (360, 760)], RED)
    poly(d, [(694, 620), (774, 800), (664, 760)], RED)
    # badan
    ell(d, 512, 480, 150, 330, WHT)
    # hidung merah (chord atas)
    d.pieslice([512-150, 480-330, 512+150, 480-330+360], start=180, end=360, fill=RED)
    d.arc([512-150, 480-330, 512+150, 480+30], start=180, end=360, fill=INK, width=W)
    # jendela
    circ(d, 512, 430, 78, BLU); circ(d, 512, 430, 52, C('#bfe6ff'), out=False)
    hl(d, 485, 400, 26, 18)
    # garis badan bawah
    d.arc([512-150, 480-330, 512+150, 480+330], start=20, end=160, fill=INK, width=W)
    return im

def apple():
    im = new(); d = ImageDraw.Draw(im)
    ln(d, [(512, 300), (530, 190)], DBR, 22)
    poly(d, [(535, 215), (590, 140), (670, 150), (685, 210), (600, 265), (555, 245)], GRN)
    circ(d, 415, 480, 185, RED); circ(d, 609, 480, 185, RED)
    ell(d, 512, 560, 270, 240, RED)
    hl(d, 380, 470, 62, 95)
    return im

def pear():
    im = new(); d = ImageDraw.Draw(im)
    ln(d, [(512, 280), (545, 165)], DBR, 22)
    poly(d, [(550, 190), (600, 120), (675, 135), (690, 195), (605, 245), (565, 225)], GRN)
    circ(d, 512, 300, 130, GRN, out=False); circ(d, 512, 640, 260, GRN)
    ell(d, 512, 375, 125, 105, GRN)
    hl(d, 420, 600, 70, 110)
    return im

def orange():
    im = new(); d = ImageDraw.Draw(im)
    ln(d, [(512, 280), (540, 180)], DBR, 22)
    poly(d, [(545, 205), (600, 135), (680, 145), (695, 205), (610, 255), (565, 235)], DGR)
    circ(d, 512, 560, 275, ORG); hl(d, 400, 470, 80, 115)
    return im

def lemon():
    im = new(); d = ImageDraw.Draw(im)
    circ(d, 230, 520, 55, YEL, out=False); circ(d, 794, 520, 55, YEL, out=False)
    ell(d, 512, 520, 270, 180, YEL)
    hl(d, 400, 450, 90, 45)
    return im

def grapes():
    im = new(); d = ImageDraw.Draw(im)
    ln(d, [(512, 300), (545, 185)], DBR, 22)
    poly(d, [(550, 210), (605, 140), (680, 155), (695, 215), (610, 265), (570, 245)], GRN)
    rows = [(3, 380), (4, 510), (3, 640), (2, 760)]
    for n, y in rows:
        for i in range(n):
            x = 512 + (i - (n-1)/2) * 158
            circ(d, x, y, 82, PUR)
    hl(d, 445, 490, 42, 60)
    return im

def banana():
    im = new(); d = ImageDraw.Draw(im)
    pts = []
    for a in range(195, 345):
        r = math.radians(a); pts.append((512 + 330*math.cos(r), 430 + 330*math.sin(r)))
    for a in range(345, 195, -1):
        r = math.radians(a); pts.append((512 + 210*math.cos(r), 430 + 210*math.sin(r)))
    poly(d, pts, YEL)
    ln(d, [(512+330*math.cos(math.radians(215)), 430+330*math.sin(math.radians(215)))], DBR, 20)
    return im

def star():
    im = new(); d = ImageDraw.Draw(im)
    pts = []
    for i in range(10):
        r = 330 if i % 2 == 0 else 145
        a = math.radians(-90 + i*36)
        pts.append((512 + r*math.cos(a), 512 + r*math.sin(a)))
    poly(d, pts, YEL); hl(d, 440, 380, 55, 70)
    return im

def heart():
    im = new(); d = ImageDraw.Draw(im)
    pts = []
    for i in range(120):
        t = i/120 * 2*math.pi
        x = 16*math.sin(t)**3; y = 13*math.cos(t) - 5*math.cos(2*t) - 2*math.cos(3*t) - math.cos(4*t)
        pts.append((512 + x*24, 512 - y*24))
    poly(d, pts, PNK); hl(d, 360, 420, 70, 95)
    return im

def sun():
    im = new(); d = ImageDraw.Draw(im)
    for k in range(8):
        a = math.radians(k*45)
        x1, y1 = 512+235*math.cos(a), 512+235*math.sin(a)
        x2, y2 = 512+330*math.cos(a), 512+330*math.sin(a)
        ln(d, [(x1, y1), (x2, y2)], ORG, 42)
    circ(d, 512, 512, 200, YEL); hl(d, 440, 430, 65, 50)
    return im

def moon():
    im = new(); d = ImageDraw.Draw(im)
    circ(d, 512, 512, 300, YEL)
    # bulan sabit: hapus lingkaran offset (scribble transparan menimpa piksel RGBA)
    d.ellipse([512-300+230, 512-300-60, 512+300+230, 512+300-60], fill=(0, 0, 0, 0))
    d.arc([512-300+230, 512-300-60, 512+300+230, 512+300-60], start=90, end=270, fill=INK, width=W)
    return im

def flower():
    im = new(); d = ImageDraw.Draw(im)
    ln(d, [(512, 560), (512, 900)], DGR, 26)
    ell(d, 410, 740, 95, 48, GRN); ell(d, 615, 800, 95, 48, GRN)
    for k in range(6):
        a = math.radians(k*60 - 90)
        ell(d, 512+150*math.cos(a), 430+150*math.sin(a), 105, 105, PNK)
    circ(d, 512, 430, 95, YEL); hl(d, 470, 390, 40, 28)
    return im

def sprout():
    im = new(); d = ImageDraw.Draw(im)
    ln(d, [(512, 900), (512, 520)], DGR, 26)
    ell(d, 360, 420, 150, 95, GRN); ell(d, 665, 420, 150, 95, GRN)
    circ(d, 512, 520, 55, GRN)
    return im

def tree():
    im = new(); d = ImageDraw.Draw(im)
    rrect(d, 462, 620, 100, 280, 30, BRN)
    circ(d, 340, 460, 185, GRN); circ(d, 684, 460, 185, GRN); circ(d, 512, 330, 210, DGR)
    hl(d, 440, 300, 80, 55)
    return im

def soccer():
    im = new(); d = ImageDraw.Draw(im)
    circ(d, 512, 512, 310, WHT)
    pent = []
    for i in range(5):
        a = math.radians(-90 + i*72); pent.append((512+128*math.cos(a), 512+128*math.sin(a)))
    poly(d, pent, BLK)
    for i in range(5):
        a = math.radians(-90 + i*72 + 36)
        x, y = 512+285*math.cos(a), 512+285*math.sin(a)
        circ(d, x, y, 62, BLK, out=False)
    return im

def book():
    im = new(); d = ImageDraw.Draw(im)
    rrect(d, 180, 250, 664, 540, 24, RED)
    rrect(d, 230, 300, 564, 440, 16, CRM)
    for yy in (380, 460, 540, 620):
        ln(d, [(300, yy), (724, yy)], DGY, 16)
    return im

def car():
    im = new(); d = ImageDraw.Draw(im)
    poly(d, [(300, 560), (360, 380), (660, 380), (730, 560)], BLU)
    rrect(d, 200, 540, 624, 180, 50, RED)
    rrect(d, 380, 420, 110, 110, 18, C('#bfe6ff'), out=False); rrect(d, 530, 420, 110, 110, 18, C('#bfe6ff'), out=False)
    for wx in (320, 704):
        circ(d, wx, 720, 82, BLK); circ(d, wx, 720, 38, GRY, out=False)
    hl(d, 280, 600, 70, 30)
    return im

def plane():
    im = new(); d = ImageDraw.Draw(im)
    poly(d, [(600, 430), (790, 250), (830, 290), (700, 500)], DBL)
    ell(d, 512, 540, 330, 105, WHT)
    poly(d, [(250, 520), (180, 360), (260, 350), (330, 480)], RED)
    poly(d, [(430, 600), (360, 760), (470, 750), (540, 610)], RED)
    for wx in (470, 560, 650):
        circ(d, wx, 520, 26, BLU, out=False)
    circ(d, 790, 540, 42, RED, out=False)
    return im

def ship():
    im = new(); d = ImageDraw.Draw(im)
    poly(d, [(250, 640), (774, 640), (690, 800), (335, 800)], BRN)
    ln(d, [(512, 640), (512, 220)], DBR, 20)
    poly(d, [(512, 230), (512, 560), (680, 560)], WHT)
    poly(d, [(512, 300), (512, 560), (360, 560)], PNK)
    poly(d, [(512, 220), (600, 250), (512, 285)], RED)
    for wx in (300, 440, 580, 720):
        circ(d, wx, 720, 26, YEL, out=False)
    ln(d, [(180, 850), (330, 850)], DBL, 20); ln(d, [(430, 850), (580, 850)], DBL, 20); ln(d, [(680, 850), (844, 850)], DBL, 20)
    return im

def house():
    im = new(); d = ImageDraw.Draw(im)
    poly(d, [(512, 180), (830, 480), (194, 480)], RED)
    rrect(d, 290, 470, 444, 380, 18, CRM)
    rrect(d, 452, 640, 120, 210, 16, BRN)
    circ(d, 660, 580, 52, YEL); circ(d, 365, 580, 52, YEL)
    circ(d, 545, 690, 14, YEL, out=False)
    return im

def school():
    im = new(); d = ImageDraw.Draw(im)
    ln(d, [(512, 300), (512, 140)], DBR, 18)
    poly(d, [(512, 140), (630, 175), (512, 215)], RED)
    poly(d, [(512, 300), (840, 480), (184, 480)], DBL)
    rrect(d, 290, 470, 444, 380, 18, C('#ffe3b3'))
    rrect(d, 452, 630, 120, 220, 16, BRN)
    for wx in (345, 680):
        for wy in (540, 650):
            circ(d, wx, wy, 40, BLU, out=False)
    return im

def medical():
    im = new(); d = ImageDraw.Draw(im)
    circ(d, 512, 512, 320, WHT)
    rrect(d, 432, 290, 160, 444, 30, RED, out=False)
    rrect(d, 290, 432, 444, 160, 30, RED, out=False)
    hl(d, 400, 380, 80, 55)
    return im

def drop():
    im = new(); d = ImageDraw.Draw(im)
    pts = []
    for i in range(80):
        t = i/79 * 2*math.pi
        x = 512 + 210*math.sin(t)*(0.45 + 0.55*math.sin(t/2)**2*0 + (1 - math.cos(t))/2*0)  # dasar bundar, diperuncing di bawah
        y = 512 + 240*math.cos(t)
        pts.append((x, y))
    # teardrop: lingkaran bawah + titik atas
    poly(d, [(512, 160), (640, 560), (660, 700), (560, 830), (464, 830), (364, 700), (384, 560)], DBL)
    ell(d, 512, 690, 190, 160, DBL); hl(d, 440, 650, 55, 85)
    return im

def snow():
    im = new(); d = ImageDraw.Draw(im)
    for k in range(6):
        a = math.radians(k*60)
        x2, y2 = 512+300*math.cos(a), 512+300*math.sin(a)
        ln(d, [(512, 512), (x2, y2)], DBL, 30)
        for sgn in (-1, 1):
            b = a + sgn*math.radians(55)
            ln(d, [(512+205*math.cos(a), 512+205*math.sin(a)), (512+205*math.cos(a)+95*math.cos(b), 512+205*math.sin(a)+95*math.sin(b))], DBL, 22)
    circ(d, 512, 512, 42, BLU)
    return im

def trophy():
    im = new(); d = ImageDraw.Draw(im)
    d.arc([215, 300, 420, 520], start=270, end=90, fill=ORG, width=42)
    d.arc([604, 300, 809, 520], start=270, end=90, fill=ORG, width=42)
    poly(d, [(330, 250), (694, 250), (650, 560), (374, 560)], YEL)
    rrect(d, 462, 560, 100, 110, 18, ORG)
    rrect(d, 330, 660, 364, 70, 24, BRN)
    poly(d, [(512, 330), (545, 420), (640, 425), (565, 480), (590, 570), (512, 520), (434, 570), (459, 480), (384, 425), (479, 420)], ORG, out=False)
    return im

def backpack():
    im = new(); d = ImageDraw.Draw(im)
    d.arc([400, 170, 624, 380], start=180, end=360, fill=DBR, width=34)
    rrect(d, 280, 330, 464, 520, 90, BLU)
    rrect(d, 330, 330, 364, 150, 70, DBL)
    rrect(d, 390, 620, 244, 190, 60, PNK)
    circ(d, 512, 715, 34, YEL, out=False)
    ln(d, [(330, 480), (330, 780)], DBL, 20); ln(d, [(694, 480), (694, 780)], DBL, 20)
    return im

def microscope():
    im = new(); d = ImageDraw.Draw(im)
    rrect(d, 280, 820, 464, 80, 30, BLK)
    poly(d, [(512, 830), (512, 420), (610, 420), (610, 560), (560, 560), (560, 830)], DBL)
    poly(d, rrect_pts(430, 320, 380, 95, 38), GRY)
    poly(d, rrect_pts(300, 230, 150, 70, 38), BLK)
    rrect(d, 300, 640, 340, 46, 16, DGY)
    circ(d, 470, 740, 55, BLU); circ(d, 470, 740, 28, C('#bfe6ff'), out=False)
    return im

def bulb():
    im = new(); d = ImageDraw.Draw(im)
    for k in range(5):
        a = math.radians(-120 + k*60)
        ln(d, [(512+250*math.cos(a), 430+250*math.sin(a)), (512+320*math.cos(a), 430+320*math.sin(a))], YEL, 26)
    circ(d, 512, 430, 215, YEL)
    ln(d, [(470, 430), (512, 360), (554, 430)], ORG, 20)
    rrect(d, 442, 620, 140, 60, 18, GRY); rrect(d, 457, 690, 110, 55, 18, DGY); rrect(d, 487, 755, 50, 55, 18, DGY)
    hl(d, 435, 350, 62, 85)
    return im

def balloon():
    im = new(); d = ImageDraw.Draw(im)
    ell(d, 512, 400, 230, 280, RED)
    poly(d, [(485, 665), (539, 665), (512, 720)], RED)
    pts = [(512 + 26*math.sin(t*0.9), 720 + t*16) for t in range(14)]
    ln(d, pts, DBR, 12)
    hl(d, 420, 300, 65, 110)
    return im

def chick():
    im = new(); d = ImageDraw.Draw(im)
    circ(d, 512, 560, 230, YEL); circ(d, 512, 330, 170, YEL)
    ell(d, 420, 620, 95, 130, ORG, out=False)
    poly(d, [(440, 430), (585, 430), (512, 500)], ORG)
    ln(d, [(470, 190), (440, 120)], ORG, 18); ln(d, [(512, 180), (512, 105)], ORG, 18); ln(d, [(555, 190), (585, 120)], ORG, 18)
    eye(d, 445, 320, 20); eye(d, 580, 320, 20)
    ln(d, [(420, 775), (400, 835)], ORG, 16); ln(d, [(605, 775), (625, 835)], ORG, 16)
    return im

def cat():
    im = new(); d = ImageDraw.Draw(im)
    poly(d, [(300, 360), (340, 150), (480, 300)], ORG); poly(d, [(724, 360), (684, 150), (544, 300)], ORG)
    poly(d, [(335, 320), (355, 215), (440, 295)], PNK, out=False); poly(d, [(689, 320), (669, 215), (584, 295)], PNK, out=False)
    circ(d, 512, 540, 300, ORG)
    ell(d, 512, 640, 170, 130, CRM, out=False)
    eye(d, 405, 500, 27); eye(d, 619, 500, 27)
    poly(d, [(485, 600), (539, 600), (512, 640)], PNK, out=False)
    for sx in (-1, 1):
        ln(d, [(512+sx*90, 625), (512+sx*260, 600)], INK, 9); ln(d, [(512+sx*90, 660), (512+sx*255, 685)], INK, 9)
    for tx_ in (450, 512, 574): ln(d, [(tx_, 270), (tx_, 330)], DBR, 16)
    return im

def dog():
    im = new(); d = ImageDraw.Draw(im)
    ell(d, 275, 540, 85, 200, DBR); ell(d, 749, 540, 85, 200, DBR)
    circ(d, 512, 540, 300, TAN)
    ell(d, 512, 660, 165, 125, CRM, out=False)
    ell(d, 512, 610, 52, 38, BLK)
    rrect(d, 472, 700, 80, 110, 35, PNK, out=False)
    eye(d, 405, 500, 27); eye(d, 619, 500, 27)
    return im

def bird():
    im = new(); d = ImageDraw.Draw(im)
    poly(d, [(300, 560), (150, 480), (300, 430)], DBL)
    ell(d, 512, 580, 250, 180, BLU)
    ell(d, 470, 600, 150, 110, C('#bfe6ff'), out=False)
    circ(d, 660, 400, 135, BLU)
    poly(d, [(770, 390), (870, 430), (770, 470)], ORG)
    ell(d, 500, 560, 130, 85, DBL)
    eye(d, 680, 380, 22)
    ln(d, [(460, 745), (460, 815)], ORG, 15); ln(d, [(560, 745), (560, 815)], ORG, 15)
    ln(d, [(415, 815), (505, 815)], ORG, 13); ln(d, [(515, 815), (605, 815)], ORG, 13)
    return im

def fish():
    im = new(); d = ImageDraw.Draw(im)
    poly(d, [(680, 512), (870, 330), (870, 695)], ORG)
    ell(d, 450, 512, 270, 175, ORG)
    poly(d, [(420, 350), (540, 260), (600, 360)], YEL)
    d.arc([330, 380, 480, 640], start=270, end=90, fill=INK, width=12)
    eye(d, 300, 470, 26); hl(d, 380, 430, 70, 40)
    return im

def duck():
    im = new(); d = ImageDraw.Draw(im)
    ell(d, 470, 610, 260, 165, C('#a8c3cf'))
    circ(d, 650, 420, 140, DGR)
    poly(d, [(770, 400), (900, 440), (770, 490)], ORG)
    ell(d, 430, 600, 150, 100, C('#7fa6b8'), out=False)
    eye(d, 680, 400, 22)
    poly(d, [(240, 540), (130, 480), (230, 650)], C('#7fa6b8'))
    return im

def quadruped(body_c, head_c, ear_style, belly=None):
    im = new(); d = ImageDraw.Draw(im)
    # ekor
    ln(d, [(290, 520), (180, 420)], body_c, 34)
    # kaki
    for lx in (360, 470, 610, 720):
        rrect(d, lx-34, 650, 68, 170, 26, body_c)
    # badan
    ell(d, 520, 560, 270, 165, body_c)
    if belly: ell(d, 540, 610, 180, 105, belly, out=False)
    # kepala
    circ(d, 760, 440, 145, head_c)
    if ear_style == 'round':
        circ(d, 655, 320, 52, head_c); circ(d, 865, 320, 52, head_c)
        circ(d, 655, 320, 26, PNK, out=False); circ(d, 865, 320, 26, PNK, out=False)
    elif ear_style == 'floppy':
        ell(d, 640, 470, 55, 115, DBR); ell(d, 880, 470, 55, 115, DBR)
    elif ear_style == 'horn':
        poly(d, [(665, 335), (620, 240), (695, 285)], CRM); poly(d, [(855, 335), (900, 240), (825, 285)], CRM)
    ell(d, 815, 510, 85, 62, PNK if ear_style=='horn' else CRM, out=False)
    ell(d, 845, 485, 30, 20, BLK, out=False)
    eye(d, 730, 420, 21)
    return im, d

def cow():
    im, d = quadruped(WHT, WHT, 'horn')
    ell(d, 450, 520, 70, 48, BLK, out=False); ell(d, 620, 600, 55, 40, BLK, out=False); ell(d, 760, 360, 45, 32, BLK, out=False)
    ln(d, [(180, 420), (215, 390)], PNK, 18)
    return im

def tiger():
    im, d = quadruped(ORG, ORG, 'round', belly=CRM)
    for sx, sy in ((430,430),(520,470),(610,440),(480,560),(600,580)):
        ln(d, [(sx, sy), (sx+16, sy+52)], BLK, 15)
    for sx in (700, 760, 820): ln(d, [(sx, 320), (sx, 370)], BLK, 14)
    return im

def elephant():
    im = new(); d = ImageDraw.Draw(im)
    for lx in (360, 470, 620, 720):
        rrect(d, lx-40, 630, 80, 190, 26, C('#9db4c6'))
    ell(d, 520, 560, 280, 175, BLU)
    circ(d, 760, 460, 160, BLU)
    ell(d, 830, 480, 95, 120, C('#bfe6ff'))
    ln(d, [(880, 540), (905, 650), (860, 730)], BLU, 62)
    eye(d, 720, 430, 22)
    ln(d, [(250, 520), (170, 600)], BLU, 26)
    return im

def chicken():
    im = new(); d = ImageDraw.Draw(im)
    poly(d, [(320, 520), (190, 380), (350, 420)], WHT)
    ell(d, 520, 580, 230, 175, WHT)
    circ(d, 700, 400, 125, WHT)
    for cx in (645, 700, 755): circ(d, cx, 285, 42, RED)
    ell(d, 725, 505, 42, 62, RED, out=False)
    poly(d, [(800, 390), (885, 420), (800, 460)], ORG)
    eye(d, 720, 385, 20)
    ln(d, [(470, 740), (470, 815)], ORG, 15); ln(d, [(580, 740), (580, 815)], ORG, 15)
    return im

def turtle():
    im = new(); d = ImageDraw.Draw(im)
    ell(d, 430, 480, 45, 32, GRN); ell(d, 640, 480, 45, 32, GRN)
    d.pieslice([230, 300, 750, 700], start=180, end=360, fill=DGR)
    d.arc([230, 300, 750, 700], start=180, end=360, fill=INK, width=W)
    ln(d, [(230, 500), (750, 500)], DGR, 30)
    circ(d, 490, 390, 62, DGR, out=False); circ(d, 340, 430, 48, GRN, out=False); circ(d, 640, 430, 48, GRN, out=False)
    circ(d, 790, 480, 78, GRN); eye(d, 815, 460, 17)
    return im

def dolphin():
    im = new(); d = ImageDraw.Draw(im)
    pts = [(220,520),(330,430),(520,360),(700,380),(830,470),(790,540),(620,600),(420,620),(280,600)]
    poly(d, pts, BLU)
    poly(d, [(430, 380), (480, 270), (560, 370)], DBL)
    poly(d, [(240, 520), (130, 430), (150, 590)], DBL)
    ell(d, 760, 480, 120, 62, C('#bfe6ff'), out=False)
    eye(d, 720, 455, 20)
    ln(d, [(700, 520), (790, 500)], INK, 12)
    return im

def octopus():
    im = new(); d = ImageDraw.Draw(im)
    for bx in (330, 450, 570, 690):
        circ(d, bx, 720, 78, PUR)
    d.pieslice([250, 250, 774, 740], start=180, end=360, fill=PUR)
    d.arc([250, 250, 774, 740], start=180, end=360, fill=INK, width=W)
    ln(d, [(250, 495), (774, 495)], PUR, 40)
    eye(d, 420, 470, 30); eye(d, 604, 470, 30)
    d.arc([470, 520, 554, 590], start=20, end=160, fill=INK, width=13)
    hl(d, 400, 350, 75, 50)
    return im

def butterfly():
    im = new(); d = ImageDraw.Draw(im)
    ell(d, 350, 400, 170, 120, PNK); ell(d, 674, 400, 170, 120, PNK)
    ell(d, 380, 620, 135, 100, PUR); ell(d, 644, 620, 135, 100, PUR)
    circ(d, 512, 512, 52, BLK, out=False)
    ell(d, 512, 580, 42, 150, BLK, out=False)
    ln(d, [(495, 300), (420, 200)], BLK, 13); ln(d, [(529, 300), (604, 200)], BLK, 13)
    circ(d, 420, 195, 20, BLK, out=False); circ(d, 604, 195, 20, BLK, out=False)
    circ(d, 350, 400, 30, WHT, out=False); circ(d, 674, 400, 30, WHT, out=False)
    return im

def stone():
    im = new(); d = ImageDraw.Draw(im)
    poly(d, [(280, 720), (300, 480), (470, 330), (680, 350), (800, 520), (760, 720)], GRY)
    hl(d, 450, 460, 95, 60)
    return im

def log():
    im = new(); d = ImageDraw.Draw(im)
    rrect(d, 300, 380, 470, 260, 40, BRN)
    circ(d, 770, 510, 130, TAN); circ(d, 770, 510, 82, BRN, out=False); circ(d, 770, 510, 38, TAN, out=False)
    ln(d, [(360, 460), (700, 460)], DBR, 16); ln(d, [(360, 560), (700, 560)], DBR, 16)
    return im

def teddy():
    im = new(); d = ImageDraw.Draw(im)
    circ(d, 330, 300, 85, BRN); circ(d, 694, 300, 85, BRN)
    circ(d, 330, 300, 42, TAN, out=False); circ(d, 694, 300, 42, TAN, out=False)
    ell(d, 512, 640, 210, 230, BRN)
    ell(d, 512, 680, 120, 140, TAN, out=False)
    circ(d, 512, 420, 190, BRN)
    ell(d, 512, 490, 95, 70, TAN, out=False)
    ell(d, 512, 455, 32, 22, BLK, out=False)
    eye(d, 430, 395, 21); eye(d, 594, 395, 21)
    ell(d, 300, 650, 65, 110, BRN); ell(d, 724, 650, 65, 110, BRN)
    return im

def bucket():
    im = new(); d = ImageDraw.Draw(im)
    d.arc([300, 220, 724, 560], start=180, end=360, fill=DBR, width=26)
    poly(d, [(300, 380), (724, 380), (660, 830), (364, 830)], BLU)
    rrect(d, 275, 350, 474, 70, 30, DBL)
    hl(d, 420, 560, 55, 110)
    return im

def nut():
    im = new(); d = ImageDraw.Draw(im)
    pts = [(512 + 270*math.cos(math.radians(60*i-30)), 512 + 270*math.sin(math.radians(60*i-30))) for i in range(6)]
    poly(d, pts, GRY)
    circ(d, 512, 512, 118, (0,0,0,0), out=False)
    d.ellipse([512-118, 512-118, 512+118, 512+118], outline=INK, width=W)
    return im

def wrench():
    im = new(); d = ImageDraw.Draw(im)
    ln(d, [(400, 800), (620, 380)], GRY, 95)
    circ(d, 650, 320, 130, GRY)
    d.pieslice([650-130, 320-130, 650+130, 320+130], start=300, end=30, fill=(0,0,0,0))
    circ(d, 650, 320, 58, (0,0,0,0), out=False)
    d.ellipse([650-58, 320-58, 650+58, 320+58], outline=INK, width=W)
    ln(d, [(400, 800), (620, 380)], INK, 95)  # garis tepi kasar ditimpa ulang tipis di bawah
    ln(d, [(430, 770), (610, 410)], GRY, 60)
    return im

def paperclip():
    im = new(); d = ImageDraw.Draw(im)
    def rrect_path(cx, cy, w, h, r):
        pts = []
        for (x0, y0, a0) in [(cx+w/2-r, cy-h/2, -90), (cx+w/2, cy-h/2+r, 0), (cx+w/2-r, cy+h/2, 90), (cx-w/2, cy+h/2-r, 180), (cx-w/2+r, cy-h/2, 270)]:
            for a in range(a0, a0+90, 18):
                ar = math.radians(a); pts.append((x0 + r*math.cos(ar), y0 + r*math.sin(ar)))
        return pts
    ln(d, rrect_path(512, 512, 330, 560, 165), DGY, 44)
    ln(d, rrect_path(512, 560, 190, 400, 95), DGY, 40)
    return im

def gear():
    im = new(); d = ImageDraw.Draw(im)
    # gigi: persegi panjang berputar mengelilingi pusat
    for k in range(8):
        a = k*45
        # hitung manual: putar titik kotak di atas pusat sejauh a
        base = [(512-60, 130), (512+60, 130), (512+60, 320), (512-60, 320)]
        th = math.radians(a); ca, sa = math.cos(th), math.sin(th)
        rp = [(512 + (x-512)*ca - (y-512)*sa, 512 + (x-512)*sa + (y-512)*ca) for x, y in base]
        poly(d, rp, GRY)
    circ(d, 512, 512, 235, GRY)
    circ(d, 512, 512, 105, (0,0,0,0), out=False)
    d.ellipse([512-105, 512-105, 512+105, 512+105], outline=INK, width=W)
    hl(d, 420, 380, 60, 40)
    return im

def clamp():
    im = new(); d = ImageDraw.Draw(im)
    d.arc([300, 250, 760, 710], start=60, end=300, fill=DBL, width=105)
    circ(d, 300+230-230*0+0, 480, 1, DBL, out=False)
    # ujung atas & bawah sekrup
    rrect(d, 700, 300, 110, 130, 24, GRY)
    rrect(d, 640, 700, 170, 90, 24, GRY)
    ln(d, [(725, 745), (725, 830)], DGY, 30)
    circ(d, 660, 845, 26, DBR, out=False); circ(d, 790, 845, 26, DBR, out=False)
    return im

ICONS = {
 'rocket': rocket, 'apple': apple, 'pear': pear, 'orange': orange, 'lemon': lemon,
 'grapes': grapes, 'banana': banana, 'star': star, 'heart': heart, 'sun': sun,
 'moon': moon, 'flower': flower, 'sprout': sprout, 'tree': tree, 'soccer': soccer,
 'book': book, 'car': car, 'plane': plane, 'ship': ship, 'house': house,
 'school': school, 'medical': medical, 'drop': drop, 'snow': snow, 'trophy': trophy,
 'backpack': backpack, 'microscope': microscope, 'bulb': bulb, 'balloon': balloon,
 'chick': chick, 'cat': cat, 'dog': dog, 'bird': bird, 'fish': fish, 'duck': duck,
 'cow': cow, 'tiger': tiger, 'elephant': elephant, 'chicken': chicken, 'turtle': turtle,
 'dolphin': dolphin, 'octopus': octopus, 'butterfly': butterfly, 'stone': stone,
 'log': log, 'teddy': teddy, 'bucket': bucket, 'nut': nut, 'wrench': wrench,
 'paperclip': paperclip, 'gear': gear, 'clamp': clamp,
}

if __name__ == '__main__':
    os.makedirs(OUT, exist_ok=True)
    for name, fn in ICONS.items():
        save(fn(), name)
    print(f'{len(ICONS)} ikon -> {OUT}')
