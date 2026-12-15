# Generator aset tombol kotak gaya hand-drawn (referensi: buku/kertas storybook).
# Memakai pipeline Ekspresi_Script: lib.py (SVG primitives) -> render.py (sharp + stylise)
# -> psdwrite.py (PSD berlapis). Output: assets/btn/*.png + buttons_sheet.psd + preview.
import math, os, random, sys
sys.path.insert(0, r"C:\Users\rahmi\Downloads\Ekspresi_Script\Script")
import lib
lib.W, lib.H = 1600, 900          # kanvas desain sprite sheet (render diskalakan SC=2)
import render
from psdwrite import write_psd
from PIL import Image

INK = lib.INK
OUT = os.path.join(os.path.dirname(__file__), "..", "assets", "btn")
os.makedirs(OUT, exist_ok=True)
CELLS = {}   # name -> (x, y, w, h) design px, untuk slicing dari sheet

def wob_rect(x, y, w, h, r, seed, jit=2.4, edge=3):
    R = random.Random(seed); p = []
    corners = [(x+w-r, y+r, -90), (x+w-r, y+h-r, 0), (x+r, y+h-r, 90), (x+r, y+r, 180)]
    # titik sekeliling rounded-rect searah jarum jam dari tengah atas
    arcs = [((x+r, y+r), 180, 270), ((x+w-r, y+r), 270, 360), ((x+w-r, y+h-r), 0, 90), ((x+r, y+h-r), 90, 180)]
    for (cx, cy), a0, a1 in arcs:
        for i in range(4):
            a = math.radians(a0 + (a1-a0)*i/3)
            p.append((cx+math.cos(a)*r + R.uniform(-jit, jit), cy+math.sin(a)*r + R.uniform(-jit, jit)))
        # titik tengah sisi berikutnya
    # sisipkan titik tengah sisi lurus
    mids = [(x+w/2, y), (x+w, y+h/2), (x+w/2, y+h), (x, y+h/2)]
    out = []
    seq = [p[0], p[1], p[2], mids[0], p[4], p[5], p[6], mids[1], p[8], p[9], p[10], mids[2], p[12], p[13], p[14], mids[3]]
    # p berisi 16 titik (4 arc x 4); rakit ulang dengan urutan yang benar:
    out = []
    idx = 0
    # urutan: mulai dari arc kiri-atas akhir -> atas -> arc kanan-atas -> kanan -> ...
    order = [3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 0, 1, 2]
    pts = p
    res = []
    # bangun manual: TL arc (180..270), TR (270..360), BR (0..90), BL (90..180)
    TL, TR, BR, BL = pts[0:4], pts[4:8], pts[8:12], pts[12:16]
    res = TL[1:] + [mids[0]] + TR[1:] + [mids[1]] + BR[1:] + [mids[2]] + BL[1:] + [mids[3]]
    return [(a, b) for a, b in res]

def wob_ellipse(cx, cy, rx, ry, seed, jit=2.2, n=22):
    R = random.Random(seed)
    return [(cx+math.cos(i/n*2*math.pi)*(rx+R.uniform(-jit, jit)),
             cy+math.sin(i/n*2*math.pi)*(ry+R.uniform(-jit, jit))) for i in range(n)]

def grain_v(x0, y0, x1, y1, n, color, w=2.0, op=.5):
    # quad diputar -> goresan vertikal pendek (serat kayu di referensi)
    return lib.grain_lines([(x0, y0), (x0, y1), (x1, y1), (x1, y0)], n, color, w, op)

def tile(x, y, s, color, name, seed):
    g = name
    sh_pts = wob_rect(x, y+9, s, s*.92, s*.16, seed+1)
    lib.add(g, name+"_shadow", lib.sh(sh_pts, "#2b1d12", 0, None, .3))
    body = wob_rect(x, y, s, s*.92, s*.16, seed)
    lib.add(g, name+"_body", lib.sh(body, color, 7, INK))
    ins = 10
    lib.add(g, name+"_grain", grain_v(x+ins, y+ins, x+s-ins, y+s*.92-ins, int(s*.55), lib.shade(color, 1.17), 2.0, .45),
            grain_v(x+ins, y+ins, x+s-ins, y+s*.92-ins, int(s*.3), lib.shade(color, .8), 1.8, .4))
    lib.add(g, name+"_highlight", lib.ku([(x+s*.12, y+s*.07), (x+s*.4, y+s*.045), (x+s*.68, y+s*.07)], lib.shade(color, 1.32), 5, .4))
    px, py, pw, ph = x+s*.1, y+s*.09, s*.8, s*.5
    lib.add(g, name+"_paper", lib.sh(wob_rect(px, py, pw, ph, 13, seed+2, 1.7), "#fff6e2", 5, INK))
    lib.add(g, name+"_paper_grain", grain_v(px+8, py+8, px+pw-8, py+ph-8, int(s*.3), "#ecd9ae", 1.7, .55),
            lib.ku([(px+10, py+7), (px+pw*.5, py+5), (px+pw-10, py+7)], lib.shade("#fff6e2", .86), 3.5, .8))
    CELLS[name] = (x-12, y-6, s+24, s*.92+24)

def wob_capsule(x, y, w, h, seed, jit=2.2):
    R = random.Random(seed); r = h/2; p = []
    for cx, a0 in [(x+w-r, -90), (x+r, 90)]:
        for i in range(9):
            a = math.radians(a0 + 180*i/8)
            p.append((cx+math.cos(a)*r + R.uniform(-jit, jit), y+r+math.sin(a)*r + R.uniform(-jit, jit)))
        p.append((x+w/2 + (0 if a0 < 0 else 0), y+h if a0 < 0 else y))
    return p

def pill(x, y, w, h, color, name, seed):
    g = name
    lib.add(g, name+"_shadow", lib.sh(wob_capsule(x, y+7, w, h, seed+1), "#2b1d12", 0, None, .3))
    lib.add(g, name+"_body", lib.sh(wob_capsule(x, y, w, h, seed), color, 7, INK))
    lib.add(g, name+"_grain", grain_v(x+12, y+9, x+w-12, y+h-9, int(w*.45), lib.shade(color, 1.16), 2.0, .4),
            grain_v(x+12, y+9, x+w-12, y+h-9, int(w*.22), lib.shade(color, .82), 1.8, .35))
    lib.add(g, name+"_highlight", lib.ku([(x+w*.16, y+h*.2), (x+w*.5, y+h*.14), (x+w*.84, y+h*.2)], lib.shade(color, 1.3), 5, .45))
    CELLS[name] = (x-10, y-8, w+20, h+26)

def circle(x, y, d, color, name, seed):
    g = name; cx, cy, r = x+d/2, y+d/2, d/2
    lib.add(g, name+"_shadow", lib.sh(wob_ellipse(cx, cy+7, r, r*.96, seed+1), "#2b1d12", 0, None, .3))
    lib.add(g, name+"_body", lib.sh(wob_ellipse(cx, cy, r, r*.96, seed), color, 7, INK))
    lib.add(g, name+"_grain", grain_v(cx-r+10, cy-r+10, cx+r-10, cy+r-10, int(d*.5), lib.shade(color, 1.16), 2.0, .4),
            grain_v(cx-r+10, cy-r+10, cx+r-10, cy+r-10, int(d*.25), lib.shade(color, .82), 1.8, .35))
    lib.add(g, name+"_ring", lib.el(cx, cy, r*.8, r*.77, "none", 3.5, lib.shade(color, .78), .8))
    lib.add(g, name+"_highlight", lib.ku([(cx-r*.55, cy-r*.62), (cx-r*.2, cy-r*.78), (cx+r*.08, cy-r*.8)], lib.shade(color, 1.34), 5, .5))
    CELLS[name] = (x-10, y-8, d+20, d+26)

PAL12 = ['#ff3d7f','#ff9f1c','#2fcf6e','#7b3fe4','#27b5ee','#ffc933','#ff6b6b','#1fb6a6','#e84fb0','#9b5de5','#2d8cff','#f77f00']
# --- tile kotak 12 warna: grid 6x2, cell 252, tile 228 ---
for i, c in enumerate(PAL12):
    col, row = i % 6, i // 6
    tile(6+col*252+12, 6+row*252+12, 228, c, f"tile_{i}", 100+i*7)
# --- tombol pill panjang (dock) ---
pill(6, 522, 400, 104, "#36c46a", "pill_green", 300)
pill(422, 522, 400, 104, "#ffb020", "pill_orange", 310)
pill(838, 522, 400, 104, "#bdb19a", "pill_gray", 320)
# --- tombol bulat ---
circle(1262, 522, 150, "#ff6b4a", "circle_red", 400)
circle(1428, 522, 150, "#36c46a", "circle_green", 410)
# --- pill kecil krem (badge bintang) + lingkaran node level ---
pill(6, 656, 250, 64, "#fff4d6", "badge_cream", 420)
circle(280, 656, 112, "#ff8a2a", "circle_orange", 430)
circle(408, 656, 112, "#3d9cf0", "circle_blue", 440)

print("layers:", len(lib.LAYERS), "cells:", len(CELLS))
cache = os.path.join(os.path.dirname(__file__), "..", "tools", ".btncache")
result = render.render(lib.LAYERS, cache)
OW, OH = render.OW, render.OH
sheet = Image.new("RGBA", (OW, OH), (0, 0, 0, 0))
for L, pim, X, Y in result:
    sheet.alpha_composite(pim, (X, Y))
sheet.save(os.path.join(OUT, "buttons_sheet.png"))
SC = render.SC
for name, (x, y, w, h) in CELLS.items():
    crop = sheet.crop((int(x*SC), int(y*SC), int((x+w)*SC), int((y+h)*SC)))
    target = 384 if name.startswith("tile") else (640 if name.startswith("pill") else 288)
    crop.thumbnail((target, target*2), Image.LANCZOS)
    crop.save(os.path.join(OUT, name+".png"))
    print("saved", name, crop.size)
items = []
for L, pim, X, Y in result:
    items.append(dict(type="raster", name=L["name"], visible=True, image=pim, left=int(X), top=int(Y), blend=L["blend"]))
comp = render.composite(result)
write_psd(os.path.join(os.path.dirname(__file__), "..", "sumber_psd", "buttons_sheet.psd"), (OW, OH), items, comp)
print("PSD done", os.path.getsize(os.path.join(os.path.dirname(__file__), "..", "sumber_psd", "buttons_sheet.psd")))
