# Generator banner pita hand-drawn (v52). Pipeline sama dgn gen_buttons.py:
# lib.py -> render.py (sharp+stylise) -> psdwrite.py. Output assets/btn/banner_*.png.
import math, os, random, sys
sys.path.insert(0, r"C:\Users\rahmi\Downloads\Ekspresi_Script\Script")
import lib
lib.W, lib.H = 1200, 800
import render
from psdwrite import write_psd
from PIL import Image

INK = lib.INK
OUT = os.path.join(os.path.dirname(__file__), "..", "assets", "btn")
os.makedirs(OUT, exist_ok=True)
CELLS = {}
CELL_W, CELL_H = 1160, 190
BODY = (150, 22, 860, 146)   # x,y,w,h badan pita di dalam cell

def wob_rect(x, y, w, h, r, seed, jit=2.6):
    R = random.Random(seed); p = []
    arcs = [((x+r, y+r), 180, 270), ((x+w-r, y+r), 270, 360), ((x+w-r, y+h-r), 0, 90), ((x+r, y+h-r), 90, 180)]
    for (cx, cy), a0, a1 in arcs:
        for i in range(5):
            a = math.radians(a0 + (a1-a0)*i/4)
            p.append((cx+math.cos(a)*r + R.uniform(-jit, jit), cy+math.sin(a)*r + R.uniform(-jit, jit)))
    TL, TR, BR, BL = p[0:5], p[5:10], p[10:15], p[15:20]
    return TL[1:] + [(x+w/2, y+R.uniform(-jit, jit))] + TR[1:] + [(x+w+R.uniform(-jit, jit), y+h/2)] + BR[1:] + [(x+w/2, y+h+R.uniform(-jit, jit))] + BL[1:] + [(x+R.uniform(-jit, jit), y+h/2)]

def grain_v(x0, y0, x1, y1, n, color, w=2.0, op=.5):
    return lib.grain_lines([(x0, y0), (x0, y1), (x1, y1), (x1, y0)], n, color, w, op)

def banner(ox, oy, color, name, seed):
    g = name
    bx, by, bw, bh = ox+BODY[0], oy+BODY[1], BODY[2], BODY[3]
    R = random.Random(seed+9)
    # bayangan lembut di bawah pita
    lib.add(g, name+"_shadow", lib.sh(wob_rect(bx, by+8, bw, bh, 26, seed+1), "#2b1d12", 0, None, .2))
    # ekor pita kiri & kanan (lebih gelap, ada lekukan V)
    tailL = [(bx+16, oy+34), (ox+42, oy+52), (ox+64, oy+95), (ox+42, oy+138), (bx+16, oy+156), (bx+52, oy+95)]
    tailR = [(bx+bw-16, oy+34), (ox+CELL_W-42, oy+52), (ox+CELL_W-64, oy+95), (ox+CELL_W-42, oy+138), (bx+bw-16, oy+156), (bx+bw-52, oy+95)]
    lib.add(g, name+"_tails", lib.sh(tailL, lib.shade(color, .6), 6, INK), lib.sh(tailR, lib.shade(color, .6), 6, INK))
    lib.add(g, name+"_tail_grain", grain_v(bx-72, oy+46, bx-8, oy+144, 26, lib.shade(color, .78), 1.8, .5),
            grain_v(bx+bw+8, oy+46, bx+bw+72, oy+144, 26, lib.shade(color, .78), 1.8, .5))
    # badan pita
    lib.add(g, name+"_body", lib.sh(wob_rect(bx, by, bw, bh, 26, seed), color, 8, INK))
    lib.add(g, name+"_grain", grain_v(bx+16, by+14, bx+bw-16, by+bh-14, 300, lib.shade(color, 1.16), 2.0, .4),
            grain_v(bx+16, by+14, bx+bw-16, by+bh-14, 150, lib.shade(color, .82), 1.8, .35))
    lib.add(g, name+"_highlight", lib.ku([(bx+bw*.14, by+16), (bx+bw*.5, by+10), (bx+bw*.86, by+16)], lib.shade(color, 1.32), 6, .45),
            lib.ku([(bx+bw*.18, by+bh-14), (bx+bw*.5, by+bh-9), (bx+bw*.82, by+bh-14)], lib.shade(color, .78), 5, .4))
    # lipatan tempat ekor menyentuh badan
    lib.add(g, name+"_folds", lib.pg([(bx+2, by+3), (bx+20, by+3), (bx+10, by+bh-3), (bx+2, by+bh-3)], lib.shade(color, .68), 0, None, .55),
            lib.pg([(bx+bw-2, by+3), (bx+bw-20, by+3), (bx+bw-10, by+bh-3), (bx+bw-2, by+bh-3)], lib.shade(color, .68), 0, None, .55))
    CELLS[name] = (ox, oy, CELL_W, CELL_H)

banner(10, 10, "#ff6b4a", "banner_red", 500)
banner(10, 210, "#7b5cff", "banner_purple", 520)
banner(10, 410, "#2fb5e8", "banner_blue", 540)
banner(10, 610, "#ffb020", "banner_amber", 560)

print("layers:", len(lib.LAYERS))
cache = os.path.join(os.path.dirname(__file__), "..", "tools", ".btncache")
result = render.render(lib.LAYERS, cache)
OW, OH = render.OW, render.OH
sheet = Image.new("RGBA", (OW, OH), (0, 0, 0, 0))
for L, pim, X, Y in result:
    sheet.alpha_composite(pim, (X, Y))
os.makedirs(os.path.join(OUT, "src"), exist_ok=True)
sheet.save(os.path.join(OUT, "src", "banner_sheet.png"))
SC = render.SC
for name, (x, y, w, h) in CELLS.items():
    crop = sheet.crop((int(x*SC), int(y*SC), int((x+w)*SC), int((y+h)*SC)))
    crop.thumbnail((760, 760), Image.LANCZOS)
    crop.save(os.path.join(OUT, name+".png"))
    print("saved", name, crop.size)
items = [dict(type="raster", name=L["name"], visible=True, image=pim, left=int(X), top=int(Y), blend=L["blend"]) for L, pim, X, Y in result]
write_psd(os.path.join(os.path.dirname(__file__), "..", "sumber_psd", "banner_sheet.psd"), (OW, OH), items, render.composite(result))
print("PSD done", os.path.getsize(os.path.join(os.path.dirname(__file__), "..", "sumber_psd", "banner_sheet.psd")))
