#!/usr/bin/env python3
"""Math Class Kit - karakter guru (Hoot the Owl), background kelas, tombol & UI (Bahasa Inggris).
Semua orisinal, digambar lewat kode (SVG -> PNG). python kit.py  -> folder MathClass_Kit/"""
import os, io, math, random, shutil, sys
import numpy as np
from PIL import Image
import cairosvg
import cv2

OUT = "#33264f"          # warna garis
FONT = "Poppins"
_u = [0]
def uid():
    _u[0] += 1; return f"i{_u[0]}"
def f(v): return f"{v:.1f}"

def render(svg, w, h, skala=2, art=None):
    doc = f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}">{svg}</svg>'
    png = cairosvg.svg2png(bytestring=doc.encode(), output_width=w*skala, output_height=h*skala)
    a = np.asarray(Image.open(io.BytesIO(png)).convert("RGBA")).astype(np.float32)/255
    if skala > 1:
        p = a.copy(); p[..., :3] *= p[..., 3:4]
        p = p.reshape(h, skala, w, skala, 4).mean((1, 3))
        al = p[..., 3:4]; rgb = np.where(al > 1e-5, p[..., :3]/np.maximum(al, 1e-5), 0)
        a = np.concatenate([rgb, al], -1)
    im = Image.fromarray((np.clip(a, 0, 1)*255+.5).astype(np.uint8), "RGBA")
    return post(im, **art) if art else im

def _unit(x): return (x-x.mean())/(x.std()+1e-6)
def post(im, warp_seed=1, grain_seed=1, amp=2.4, wl=150, grain=.05, streak=True, bite=.30):
    """Rasa gambar tangan: lengkung organik landai (bukan getar) + grain kertas/kuas + gigitan kuas kering pada garis."""
    a = np.asarray(im).astype(np.float32)/255; h, w = a.shape[:2]
    p = a.copy(); p[..., :3] *= p[..., 3:4]
    if amp:
        r = np.random.default_rng(warp_seed)
        def fld(wl_):
            n = r.normal(0, 1, (h//wl_+4, w//wl_+4)).astype(np.float32); return cv2.resize(n, (w, h), interpolation=cv2.INTER_CUBIC)
        dx = fld(wl)*amp+fld(wl//3)*amp*.35; dy = fld(wl)*amp+fld(wl//3)*amp*.35
        xx, yy = np.meshgrid(np.arange(w, dtype=np.float32), np.arange(h, dtype=np.float32))
        p = cv2.remap(p, xx+dx, yy+dy, cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)
    al = p[..., 3:4]; rgb = np.where(al > 1e-4, p[..., :3]/np.maximum(al, 1e-4), 0)
    if grain:
        g = np.random.default_rng(grain_seed)
        n1 = _unit(g.normal(0, 1, (h, w)).astype(np.float32))
        n2 = _unit(cv2.GaussianBlur(g.normal(0, 1, (h, w)).astype(np.float32), (0, 0), 1.3))
        n3 = _unit(cv2.GaussianBlur(g.normal(0, 1, (h, w)).astype(np.float32), (0, 0), 7))
        t = n1*.45+n2*1.0+n3*.9
        if streak:
            s = g.normal(0, 1, (h, w)).astype(np.float32); s = cv2.GaussianBlur(s, (0, 0), sigmaX=9, sigmaY=.8)
            M = cv2.getRotationMatrix2D((w/2, h/2), 32, 1.0); s = _unit(cv2.warpAffine(s, M, (w, h), borderMode=cv2.BORDER_REFLECT)); t = t+s*.9
        rgb = np.clip(rgb*(1+grain*t[..., None]), 0, 1)
        if bite:   # garis gelap sedikit "digigit" kuas kering
            lum = rgb.mean(-1, keepdims=True); dark = (lum < .32).astype(np.float32)
            hole = (cv2.GaussianBlur(g.normal(0, 1, (h, w)).astype(np.float32), (0, 0), 1.0) > 1.55).astype(np.float32)[..., None]
            al = al*(1-bite*dark*hole)
    out = np.concatenate([rgb, al], -1)
    return Image.fromarray((np.clip(out, 0, 1)*255+.5).astype(np.uint8), "RGBA")

def save(path, im, crop=False, pad=6):
    if crop:
        bb = im.getbbox()
        if bb:
            bb = (max(0, bb[0]-pad), max(0, bb[1]-pad), min(im.width, bb[2]+pad), min(im.height, bb[3]+pad)); im = im.crop(bb)
    os.makedirs(os.path.dirname(path), exist_ok=True); im.save(path, compress_level=9); return im

def shade(h, k):
    r, g, b = (int(h[i:i+2], 16) for i in (1, 3, 5))
    if k < 1: r, g, b = r*k, g*k, b*k
    else: r, g, b = (v+(255-v)*(k-1) for v in (r, g, b))
    return f"#{int(r):02x}{int(g):02x}{int(b):02x}"

def dense(p, closed=True, k=8):
    n = len(p); g = (lambda i: p[i % n]) if closed else (lambda i: p[max(0, min(n-1, i))]); out = []
    for i in range(n if closed else n-1):
        a, b, c, e = g(i-1), g(i), g(i+1), g(i+2)
        for j in range(k):
            t = j/k
            out.append(tuple(.5*(2*b[m]+(c[m]-a[m])*t+(2*a[m]-5*b[m]+4*c[m]-e[m])*t*t+(3*b[m]-a[m]-3*c[m]+e[m])*t**3) for m in (0, 1)))
    if not closed: out.append(p[-1])
    return out

def dp(p, close=True): return "M" + " L".join(f"{f(x)} {f(y)}" for x, y in p) + ("Z" if close else "")

# ---------------- bentuk dasar
def _auto(fill, stroke):
    if stroke == OUT:
        if isinstance(fill, str) and fill.startswith("#") and len(fill) == 7: return shade(fill, .45)
        return "#3d2b5e"
    return stroke
def rr(x, y, w, h, r, fill, sw=4, stroke=OUT, op=1.0, extra=""):
    stroke = _auto(fill, stroke)
    s = f' stroke="{stroke}" stroke-width="{sw}" stroke-linejoin="round"' if sw else ""
    o = f' fill-opacity="{op}"' if op < 1 else ""
    return f'<rect x="{f(x)}" y="{f(y)}" width="{f(w)}" height="{f(h)}" rx="{f(r)}" fill="{fill}"{s}{o}{extra}/>'
def ci(x, y, r, fill, sw=4, stroke=OUT, op=1.0): return el(x, y, r, r, fill, sw, stroke, op)
def el(x, y, rx, ry, fill, sw=4, stroke=OUT, op=1.0, rot=0):
    stroke = _auto(fill, stroke)
    s = f' stroke="{stroke}" stroke-width="{sw}"' if sw else ""
    t = f' transform="rotate({rot} {f(x)} {f(y)})"' if rot else ""
    o = f' fill-opacity="{op}"' if op < 1 else ""
    return f'<ellipse cx="{f(x)}" cy="{f(y)}" rx="{f(rx)}" ry="{f(ry)}" fill="{fill}"{s}{o}{t}/>'
def pl(p, fill, sw=4, stroke=OUT, smooth=False, op=1.0):
    stroke = _auto(fill, stroke)
    q = dense(p, True, 8) if smooth else p
    s = f' stroke="{stroke}" stroke-width="{sw}" stroke-linejoin="round" stroke-linecap="round"' if sw else ""
    o = f' fill-opacity="{op}"' if op < 1 else ""
    return f'<path d="{dp(q)}" fill="{fill}"{s}{o}/>'
def ln(p, color=OUT, sw=4, smooth=False, op=1.0):
    q = dense(p, False, 8) if smooth else p
    o = f' stroke-opacity="{op}"' if op < 1 else ""
    return f'<path d="{dp(q, False)}" fill="none" stroke="{color}" stroke-width="{sw}" stroke-linecap="round" stroke-linejoin="round"{o}/>'
def lgrad(c1, c2, x1=0, y1=0, x2=0, y2=1):
    i = uid(); return i, f'<linearGradient id="{i}" x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}"><stop offset="0" stop-color="{c1}"/><stop offset="1" stop-color="{c2}"/></linearGradient>'
def txt(x, y, s, size, fill="#fff", stroke=OUT, sw=0, anchor="middle", weight=700, op=1.0, rot=0):
    t = f' transform="rotate({rot} {f(x)} {f(y)})"' if rot else ""
    base = f'x="{f(x)}" y="{f(y)}" font-family="{FONT}" font-weight="{weight}" font-size="{size}" letter-spacing="{size*.03:.1f}" text-anchor="{anchor}"{t}'
    s = s.replace("&", "&amp;")
    back = f'<text {base} fill="{stroke}" stroke="{stroke}" stroke-width="{sw*1.5}" stroke-linejoin="round">{s}</text>' if sw else ""
    return back+f'<text {base} fill="{fill}" fill-opacity="{op}">{s}</text>'
def star(cx, cy, R, r=None, rot=-90, n=5):
    r = r or R*.5; pts = []
    for i in range(n*2):
        a = math.radians(rot+i*180/n); rad = R if i % 2 == 0 else r
        pts.append((cx+rad*math.cos(a), cy+rad*math.sin(a)))
    return pts

# =====================================================================  KARAKTER: HOOT
BODY = "#5aa9e6"; BELLY = "#fff1d0"; BEAK = "#ffa629"; CAPC = "#3a3a6e"

def wing(sx, sy, ang, L, Wd, fill=BODY):
    prof = [(0, -.5), (.35, -.62), (.75, -.4), (1.0, -.05), (1.04, .22), (.8, .5), (.4, .58), (0, .5)]
    ca, sa = math.cos(math.radians(ang)), math.sin(math.radians(ang))
    pts = [(sx+ca*u*L-sa*v*Wd, sy+sa*u*L+ca*v*Wd) for u, v in prof]
    d = dense(pts, True, 8)
    s = pl(d, fill, 5, OUT)
    cid = uid(); fe = f'<clipPath id="{cid}"><path d="{dp(d)}"/></clipPath>'
    fe0 = ""
    for u in (.62, .78, .92):
        a = (sx+ca*u*L-sa*(-.42)*Wd, sy+sa*u*L+ca*(-.42)*Wd); b = (sx+ca*u*L-sa*(.4)*Wd, sy+sa*u*L+ca*(.4)*Wd)
        fe0 += ln([a, ((a[0]+b[0])/2+ca*8, (a[1]+b[1])/2+sa*8), b], shade(fill, .72), 4, True)
    fe += f'<g clip-path="url(#{cid})">{fe0}</g>'
    hl = ln([(sx+ca*L*.2-sa*(-.35)*Wd, sy+sa*L*.2+ca*(-.35)*Wd), (sx+ca*L*.5-sa*(-.4)*Wd, sy+sa*L*.5+ca*(-.4)*Wd)], shade(fill, 1.4), 6, True, .7)
    return s+fe+hl, (sx+ca*L*1.0, sy+sa*L*1.0)

def eye(cx, cy, mode="open", look=(0, 0), flip=1):
    if mode == "happy":
        return ci(cx, cy, 74, "#fff", 5)+ln([(cx-42, cy+16), (cx, cy-30), (cx+42, cy+16)], OUT, 12, True)
    s = ci(cx, cy, 74, "#fff", 5)
    ix, iy = cx+look[0], cy+look[1]
    s += ci(ix, iy, 42, "#6b3b1e", 0)+ci(ix, iy, 42, "none", 4, "#3a1f0f")+ci(ix, iy, 22, "#1c0f08", 0)
    s += ci(ix-14, iy-16, 11, "#fff", 0)+ci(ix+12, iy+14, 5, "#fff", 0, op=.9)
    if mode == "sad": s += pl([(cx-76, cy-70), (cx+76, cy-70), (cx+76, cy-26), (cx-76, cy-26)], "none", 0)
    return s

def hoot(pose="idle"):
    cx = 350; S = []
    # kaki
    for fx in (285, 415):
        S.append(pl([(fx-52, 842), (fx-30, 806), (fx+30, 806), (fx+52, 842), (fx+30, 858), (fx-30, 858)], "#ff9a1f", 5, OUT, True))
        for tx in (-26, 0, 26): S.append(ln([(fx+tx, 826), (fx+tx, 850)], "#c76a00", 4))
    # sayap belakang (turun) digambar setelah badan; ekor
    # badan + kepala: garis dulu, isi kemudian (satu siluet)
    body = el(cx, 585, 215, 250, BODY, 6); head = el(cx, 340, 235, 190, BODY, 6)
    tuftL = pl([(150, 250), (160, 120), (290, 190)], BODY, 6, OUT, True); tuftR = pl([(550, 250), (540, 120), (410, 190)], BODY, 6, OUT, True)
    S.append(tuftL+tuftR+body+head)
    S.append(el(cx, 585, 215, 250, BODY, 0)+el(cx, 340, 235, 190, BODY, 0)+pl([(150, 250), (160, 120), (290, 190)], BODY, 0, OUT, True)+pl([(550, 250), (540, 120), (410, 190)], BODY, 0, OUT, True))
    g, gd = lgrad("#ffffff", "#3b84c4"); S.append(f'<defs>{gd}</defs>'+el(cx, 585, 215, 250, "url(#"+g+")", 0, op=.18)+el(cx+80, 640, 135, 200, "#2f78b8", 0, op=.25))
    S.append(ln([(168, 140), (172, 190), (210, 175)], shade(BODY, .7), 4, True)+ln([(532, 140), (528, 190), (490, 175)], shade(BODY, .7), 4, True))
    S.append(el(cx, 160, 0, 0, "none", 0))
    # perut
    S.append(el(cx, 625, 148, 185, BELLY, 5)+el(cx, 640, 140, 170, shade(BELLY, .97), 0))
    for row, yy in enumerate((520, 575, 630, 685, 740)):
        for k in range(-2+(row % 2), 3, 1):
            x = cx+k*52-(26 if row % 2 else 0)+(26 if row % 2 else 0)
            if abs(x-cx) < 120-row*4: S.append(ln([(x-20, yy), (x, yy+16), (x+20, yy)], "#e3c996", 4, True))
    # wajah: pipi, mata
    S.append(el(215, 408, 34, 20, "#ff8fa3", 0, op=.5)+el(485, 408, 34, 20, "#ff8fa3", 0, op=.5))
    look = {"idle": (-8, -2), "wave": (0, 0), "cheer": (0, 0), "think": (-22, -26), "oops": (0, 18)}[pose]
    mode = "happy" if pose == "cheer" else "open"
    S.append(eye(262, 330, mode, look)+eye(438, 330, mode, look))
    # alis
    if pose == "oops":
        S.append(ln([(200, 238), (270, 262)], OUT, 11)+ln([(500, 238), (430, 262)], OUT, 11))
    elif pose == "think":
        S.append(ln([(196, 250), (262, 244)], OUT, 11)+ln([(436, 226), (500, 236)], OUT, 11))
    else:
        S.append(ln([(198, 246), (262, 236)], OUT, 11)+ln([(438, 236), (502, 246)], OUT, 11))
    # paruh
    if pose == "cheer":
        S.append(pl([(318, 380), (382, 380), (350, 410)], BEAK, 5, OUT, True)+pl([(322, 414), (378, 414), (350, 446)], "#ff8a00", 5, OUT, True)+el(350, 408, 22, 10, "#ff5a6e", 0))
    elif pose == "oops":
        S.append(pl([(326, 392), (374, 392), (350, 424)], BEAK, 5, OUT, True)+ln([(326, 440), (350, 430), (374, 440)], OUT, 5, True))
    else:
        S.append(pl([(322, 376), (378, 376), (350, 430)], BEAK, 5, OUT, True)+ln([(332, 388), (350, 396)], "#ffd38a", 4, True, .9))
    # topi wisuda
    S.append(pl([(236, 190), (464, 190), (452, 238), (248, 238)], CAPC, 5, OUT, True))
    S.append(pl([(170, 165), (350, 98), (530, 165), (350, 232)], "#4a4a8a", 6, OUT))
    S.append(pl([(350, 98), (530, 165), (350, 232)], "#3a3a70", 0, OUT, op=.6))
    S.append(ci(350, 165, 10, "#ffd447", 4))
    S.append(ln([(350, 165), (470, 190), (498, 250)], "#ffd447", 7, True)+pl([(486, 246), (512, 246), (518, 290), (480, 290)], "#ffc41a", 4, OUT, True))
    # dasi kupu-kupu
    S.append(pl([(350, 478), (292, 448), (292, 508)], "#ff5a5f", 5, OUT, True)+pl([(350, 478), (408, 448), (408, 508)], "#ff5a5f", 5, OUT, True)+rr(334, 462, 32, 32, 12, "#e83f4a", 5))
    # sayap menurut pose
    pointer = ""; extra = ""
    LS, RS = (170, 520), (530, 520)
    def put(sx, sy, ang, L=185, Wd=96):
        s, tip = wing(sx, sy, ang, L, Wd); return s, tip
    if pose == "idle":
        sR, tR = put(*RS, 78); sL, tL = put(*LS, 238, 205)
        dx, dy = math.cos(math.radians(250)), math.sin(math.radians(250))
        tip = tL
        stick = ln([(tip[0]-dx*30, tip[1]-dy*30), (tip[0]+dx*120, tip[1]+dy*120)], "#8a5a2b", 11)+ln([(tip[0]-dx*30, tip[1]-dy*30), (tip[0]+dx*120, tip[1]+dy*120)], "#c98a4b", 5)
        stick += ci(tip[0]+dx*126, tip[1]+dy*126, 12, "#ff5a5f", 4)
        S.append(sR); S.append(sL); S.append(stick)
    elif pose == "wave":
        sL, _ = put(*LS, 102); sR, tp = put(*RS, -58, 200)
        S.append(sL); S.append(sR)
        S.append(ln([(600, 190), (650, 215)], "#ffd447", 7)+ln([(618, 150), (676, 160)], "#ffd447", 7)+ln([(584, 120), (612, 70)], "#ffd447", 7))
    elif pose == "cheer":
        sL, _ = put(*LS, 232, 205); sR, _ = put(*RS, -52, 205)
        S.append(sL); S.append(sR)
        for (x, y, R, c) in ((70, 120, 30, "#ffd447"), (640, 100, 26, "#ff8fa3"), (110, 300, 20, "#7be0a2"), (620, 300, 22, "#ffd447")):
            S.append(pl(star(x, y, R), c, 5, OUT))
        for (x, y, c) in ((40, 220, "#ff5a5f"), (660, 210, "#5aa9e6"), (120, 60, "#7be0a2"), (580, 40, "#ffa629")):
            S.append(rr(x, y, 20, 10, 3, c, 3, OUT, rot if False else 1.0, ' transform="rotate(30 %s %s)"' % (x, y)))
    elif pose == "think":
        sL, _ = put(*LS, 100); sR, tp = put(*RS, 212, 170, 92)
        S.append(sL); S.append(sR)
        S.append(pl([(560, 70), (690, 70), (690, 170), (600, 170), (572, 196), (580, 170), (560, 170)], "#fff", 5, OUT, True))
        S.append(txt(625, 150, "?", 80, "#ff8a00", OUT, 3))
    elif pose == "oops":
        sL, _ = put(*LS, 104); sR, _ = put(*RS, 76)
        S.append(sL); S.append(sR)
        S.append(pl([(545, 300), (565, 340), (545, 360), (525, 340)], "#7fd8ff", 4, OUT, True))
        S.append(ln([(542, 318), (546, 332)], "#fff", 4))
    return "".join(S)

POSES = ["idle", "wave", "cheer", "think", "oops"]
def personagem(out):
    for p in POSES:
        im = render(hoot(p), 720, 900)
        save(f"{out}/Character/Hoot_{p.capitalize()}.png", im, crop=True)
        if p == "idle": Image.alpha_composite(Image.new("RGBA", im.size, (255, 255, 255, 0)), im)
    return {p: Image.open(f"{out}/Character/Hoot_{p.capitalize()}.png") for p in POSES}

# =====================================================================  BACKGROUND
BGW, BGH = 1920, 1080
def bg_parts():
    P = []   # (nama, svg, furnitur?)
    def add(n, s, furn=False): P.append((n, s, furn))
    g, d = lgrad("#fff3cf", "#f8dca0"); add("01_Wall", f'<defs>{d}</defs><rect width="{BGW}" height="800" fill="url(#{g})"/>'+"".join(f'<rect x="{x}" y="0" width="60" height="800" fill="#fff" fill-opacity=".18"/>' for x in range(0, BGW, 120)))
    g, d = lgrad("#47c7b5", "#2fa391"); add("02_Wainscot", f'<defs>{d}</defs><rect y="556" width="{BGW}" height="240" fill="url(#{g})"/>'+"".join(f'<rect x="{x+14}" y="604" width="132" height="150" rx="10" fill="none" stroke="#2a8c7d" stroke-width="5"/>' for x in range(0, BGW, 160))+f'<rect y="540" width="{BGW}" height="26" fill="#fff8e6" stroke="{OUT}" stroke-width="4"/><rect y="780" width="{BGW}" height="26" fill="#d9a066" stroke="{OUT}" stroke-width="4"/>')
    g, d = lgrad("#efbb7c", "#d99a5b")
    boards = f'<defs>{d}</defs><rect y="806" width="{BGW}" height="{BGH-806}" fill="url(#{g})"/>'
    for i, y in enumerate(range(806, BGH, 54)):
        boards += f'<line x1="0" y1="{y}" x2="{BGW}" y2="{y}" stroke="#b9783d" stroke-width="3" stroke-opacity=".7"/>'
        off = 140 if i % 2 else 0
        for x in range(off, BGW, 280): boards += f'<line x1="{x}" y1="{y}" x2="{x}" y2="{y+54}" stroke="#b9783d" stroke-width="3" stroke-opacity=".6"/>'
    add("03_Floor", boards)
    add("04_Window_Light", '<polygon points="170,520 470,520 760,1060 330,1060" fill="#fff" fill-opacity=".14"/>')
    add("05_Rug", el(1120, 960, 640, 96, "#ff8a80", 5)+el(1120, 960, 560, 74, "#ffc2b8", 0)+el(1120, 960, 470, 54, "#ff8a80", 0, op=.55)+"".join(el(1120+x, 960, 24, 12, "#fff", 0, op=.6) for x in range(-400, 401, 100)))
    # jendela
    wx, wy, ww, wh = 150, 170, 330, 330
    g, d = lgrad("#7fd3ff", "#d9f3ff")
    add("06_Window_Sky", f'<defs>{d}</defs>'+rr(wx+14, wy+14, ww-28, wh-28, 8, f"url(#{g})", 0)+ci(wx+250, wy+90, 36, "#ffe066", 4)+"".join(ci(wx+250+36*math.cos(a), wy+90+36*math.sin(a), 0, "none", 0) for a in (0,)))
    add("07_Window_Clouds", "".join(ci(x, y, r, "#fff", 0) for x, y, r in ((wx+90, wy+210, 30), (wx+130, wy+200, 38), (wx+175, wy+212, 28), (wx+110, wy+232, 28), (wx+150, wy+232, 30)))
        +"".join(ci(x, y, r, "#fff", 0) for x, y, r in ((wx+230, wy+260, 20), (wx+255, wy+254, 26), (wx+282, wy+262, 18))))
    add("08_Window_Hills", f'<clipPath id="wc"><rect x="{wx+14}" y="{wy+14}" width="{ww-28}" height="{wh-28}"/></clipPath><g clip-path="url(#wc)">'+el(wx+80, wy+wh, 160, 80, "#8ee08a", 0)+el(wx+250, wy+wh, 180, 60, "#5fcf7a", 0)+'</g>')
    add("09_Window_Frame", rr(wx, wy, ww, wh, 16, "none", 14, "#fff")+rr(wx-3, wy-3, ww+6, wh+6, 18, "none", 4)+rr(wx+11, wy+11, ww-22, wh-22, 10, "none", 3)
        +rr(wx+ww/2-7, wy+10, 14, wh-20, 3, "#fff", 4)+rr(wx+10, wy+wh/2-7, ww-20, 14, 3, "#fff", 4), True)
    add("10_Window_Sill", rr(wx-26, wy+wh-2, ww+52, 28, 8, "#d9a066", 5)+ln([(wx-14, wy+wh+6), (wx+ww+14, wy+wh+6)], "#f3c58d", 5), True)
    for side, x0, sgn in (("Left", wx-60, 1), ("Right", wx+ww+10, -1)):
        pts = [(x0, wy-16), (x0+60, wy-16), (x0+60+sgn*-8, wy+wh*.5), (x0+60, wy+wh+10), (x0, wy+wh+10), (x0+sgn*-8, wy+wh*.5)]
        add(f"11_Curtain_{side}", pl(pts, "#ff9fb5", 5, OUT, True)+"".join(ln([(x0+12+i*14, wy-4), (x0+12+i*14+sgn*-4, wy+wh)], "#e8809a", 4, True) for i in range(3))+rr(x0-8, wy-34, 76, 18, 9, "#b97a3d", 4), True)
    # papan tulis
    bx, by, bw, bh = 540, 140, 840, 420
    add("12_Chalkboard_Frame", rr(bx, by, bw, bh, 22, "#c0803f", 6)+rr(bx+10, by+10, bw-20, bh-20, 14, "none", 3, "#e5a965"), True)
    g, d = lgrad("#34936b", "#26694c")
    add("13_Chalkboard_Surface", f'<defs>{d}</defs>'+rr(bx+28, by+28, bw-56, bh-56, 10, f"url(#{g})", 5)+el(bx+200, by+290, 110, 22, "#fff", 0, op=.07)+el(bx+560, by+150, 140, 26, "#fff", 0, op=.06, rot=-8), True)
    add("14_Chalk_Tray", rr(bx+20, by+bh-4, bw-40, 26, 8, "#a5662f", 5)+ln([(bx+34, by+bh+4), (bx+bw-34, by+bh+4)], "#c98a4b", 4), True)
    add("15_Chalk_Sticks", rr(bx+100, by+bh-18, 56, 16, 6, "#fff", 4)+rr(bx+170, by+bh-16, 44, 14, 6, "#ffd1e0", 4)+rr(bx+226, by+bh-16, 38, 14, 6, "#bfe9ff", 4), True)
    add("16_Eraser", rr(bx+bw-190, by+bh-26, 92, 28, 7, "#5a3a22", 5)+rr(bx+bw-186, by+bh-14, 84, 12, 4, "#f1d27a", 3), True)
    # deretan angka
    cols = ["#ff5a5f", "#ff9a3d", "#ffcc33", "#6bd36b", "#3ec5b5", "#3aa0ff", "#7c6cff", "#c866ff", "#ff6fb0", "#ff7a59"]
    s = ""
    for i in range(10):
        x = bx+20+i*80
        s += rr(x, 54, 72, 76, 12, "#fff", 4)+txt(x+36, 112, str((i+1) % 10), 56, cols[i], OUT, 2)
    add("17_Number_Strip", s)
    add("18_Garland", ln([(0, 10), (960, 14), (1920, 10)], OUT, 4)+"".join(pl([(x-24, 10), (x+24, 10), (x, 46)], c, 4, OUT) for x, c in zip(range(40, 1920, 90), cycle(["#ff5a5f", "#ffcc33", "#3ec5b5", "#3aa0ff", "#c866ff"]))))
    # jam
    cx_, cy_ = 1590, 100
    add("19_Clock", ci(cx_, cy_, 58, "#ffb84d", 5)+ci(cx_, cy_, 46, "#fff", 4)+"".join(ln([(cx_+38*math.cos(a), cy_+38*math.sin(a)), (cx_+44*math.cos(a), cy_+44*math.sin(a))], OUT, 4) for a in [i*math.pi/6 for i in range(12)])+ln([(cx_, cy_), (cx_+4, cy_-26)], OUT, 6)+ln([(cx_, cy_), (cx_+26, cy_+10)], "#ff5a5f", 5)+ci(cx_, cy_, 5, OUT, 0), False)
    # papan pengumuman
    ux, uy = 1450, 190
    add("20_Bulletin_Board", rr(ux, uy, 200, 210, 10, "#b97a3d", 6)+rr(ux+14, uy+14, 172, 182, 6, "#e1aa6c", 4)+"".join(ci(ux+30+(i*37) % 150, uy+40+(i*53) % 150, 2, "#c98a4b", 0) for i in range(24)))
    notes = [(ux+30, uy+30, "#fff59a", -5), (ux+104, uy+40, "#ffb3c7", 6), (ux+40, uy+110, "#b8f0c4", 4), (ux+112, uy+118, "#bfe0ff", -6)]
    for i, (x, y, c, r) in enumerate(notes, 1):
        add(f"21_Note_{i}", f'<g transform="rotate({r} {x+30} {y+30})">'+rr(x, y, 62, 62, 4, c, 4)+ci(x+31, y+8, 6, "#ff5a5f", 3)+ln([(x+10, y+28), (x+52, y+28)], OUT, 3, op=.5)+ln([(x+10, y+40), (x+44, y+40)], OUT, 3, op=.5)+'</g>')
    # poster ABC
    px, py = 1490, 420
    add("22_ABC_Poster", rr(px, py, 120, 104, 8, "#fff", 5)+txt(px+60, py+62, "ABC", 44, "#ff5a5f", OUT, 2)+"".join(ci(px+25+i*35, py+84, 8, c, 3) for i, c in enumerate(("#3aa0ff", "#ffcc33", "#6bd36b"))))
    # rak buku
    rx, ry, rw, rh = 1690, 250, 200, 550
    add("23_Bookshelf", rr(rx, ry, rw, rh, 10, "#c98a4b", 6)+rr(rx+14, ry+14, rw-28, rh-28, 4, "#9a5f2d", 4)+"".join(rr(rx+10, ry+14+i*134, rw-20, 14, 3, "#e5a965", 4) for i in range(1, 4))+rr(rx+10, ry+rh-24, rw-20, 14, 3, "#e5a965", 4), True)
    book_cols = ["#ff5a5f", "#3aa0ff", "#ffcc33", "#6bd36b", "#c866ff", "#ff9a3d", "#3ec5b5"]
    rnd = random.Random(4); books = "";
    for i in range(4):
        y_base = ry+14+(i+1)*134-(14 if i < 3 else 0) if i < 3 else ry+rh-24
        x = rx+22
        while x < rx+rw-40:
            w_ = rnd.randint(18, 30); h_ = rnd.randint(70, 104); c = rnd.choice(book_cols)
            books += rr(x, y_base-h_, w_, h_, 3, c, 3)+ln([(x+4, y_base-h_+14), (x+w_-4, y_base-h_+14)], "#fff", 3, op=.7); x += w_+3
    add("24_Books", books, True)
    # tanaman
    add("25_Plant_Leaves", "".join(pl(dense([(100+dx*1.0, 690), (100+dx+14, 640+dy), (100+dx*1.6, 600+dy)], False, 4)+[(100+dx*1.6, 600+dy)], "#52c46a", 4, OUT, True) for dx, dy in ()) +
        "".join(pl([(130, 715), (130+a*70-14, 640-abs(a)*30), (130+a*95, 585-abs(a)*50), (130+a*70+14, 645-abs(a)*30)], c, 4, OUT, True) for a, c in ((-1.5, "#3fb25a"), (-.8, "#52c46a"), (0, "#3fb25a"), (.8, "#52c46a"), (1.5, "#3fb25a"))), True)
    add("26_Plant_Pot", pl([(66, 712), (194, 712), (180, 800), (80, 800)], "#e0734a", 5, OUT, True)+rr(58, 700, 144, 26, 8, "#f08a5d", 5)+ln([(90, 750), (170, 750)], "#c25a36", 4), True)
    # meja & kursi
    def meja(x, y, w, top="#f5b96e", leg="#d98f45"):
        return (rr(x+22, y+30, 26, 150, 6, leg, 5)+rr(x+w-48, y+30, 26, 150, 6, leg, 5)+rr(x+30, y+60, w-60, 14, 4, shade(leg, .9), 4)
                +rr(x, y, w, 40, 10, top, 5)+ln([(x+14, y+10), (x+w-14, y+10)], shade(top, 1.25), 5, op=.8))
    def kursi(x, y, c):
        d = shade(c, .78)
        return (rr(x+14, y+100, 14, 70, 4, d, 4)+rr(x+116, y+100, 14, 70, 4, d, 4)+rr(x+4, y+86, 136, 26, 8, d, 5)
                +rr(x, y, 144, 100, 22, c, 5)+"".join(rr(x+16+i*40, y+14, 24, 70, 8, shade(c, 1.15), 0) for i in range(3))+ln([(x+18, y+12), (x+126, y+12)], shade(c, 1.4), 5, op=.8))
    add("27_Desk_Left", meja(790, 690, 360), True)
    add("28_Desk_Right", meja(1260, 690, 360, "#ffd37a", "#e0a24a"), True)
    gx, gy = 900, 690
    add("29_Globe", rr(gx-34, gy-14, 68, 14, 5, "#c98a4b", 4)+rr(gx-6, gy-40, 12, 28, 3, "#8a5a2b", 4)+f'<clipPath id="gc"><circle cx="{gx}" cy="{gy-98}" r="58"/></clipPath>'+ci(gx, gy-98, 58, "#4aa8ff", 5)
        +'<g clip-path="url(#gc)">'+pl([(gx-40, gy-120), (gx-10, gy-136), (gx+6, gy-110), (gx-18, gy-86), (gx-38, gy-96)], "#6bd36b", 3, OUT, True)+pl([(gx+14, gy-90), (gx+42, gy-100), (gx+44, gy-66), (gx+22, gy-60)], "#6bd36b", 3, OUT, True)+'</g>'
        +f'<path d="M{gx-58} {gy-98}A58 58 0 0 0 {gx+58} {gy-98}" fill="none" stroke="#ffd447" stroke-width="5" transform="rotate(-24 {gx} {gy-98})"/>'+ci(gx-20, gy-124, 10, "#fff", 0, op=.5), True)
    bkx, bky = 1400, 690
    add("30_Book_Stack", rr(bkx, bky-30, 130, 30, 4, "#ff5a5f", 4)+rr(bkx+10, bky-58, 110, 28, 4, "#3aa0ff", 4)+rr(bkx+4, bky-84, 118, 26, 4, "#ffcc33", 4)+"".join(ln([(bkx+x0, y0), (bkx+x1, y0)], "#fff", 3, op=.8) for x0, x1, y0 in ((12, 118, bky-15), (22, 108, bky-44), (14, 108, bky-70))), True)
    add("31_Pencil_Cup", rr(1555, bky-62, 44, 62, 8, "#c866ff", 4)+"".join(pl([(1562+i*13, bky-62), (1568+i*13, bky-62), (1565+i*13, bky-92-i*3)], c, 3, OUT) for i, c in enumerate(("#ff5a5f", "#ffcc33", "#3ec5b5"))), True)
    add("32_Chair_Left", kursi(880, 790, "#3aa0ff"), True)
    add("33_Chair_Right", kursi(1370, 790, "#ffcc33"), True)
    g, d = lgrad("#ffffff", "#000000")
    add("34_Floor_Shadow_Soft", el(960, 1040, 1100, 60, "#6a3a14", 0, op=.18))
    return P

def cycle(l):
    while True:
        for x in l: yield x

def bg_build(out, hoot_imgs):
    parts = bg_parts(); full = Image.new("RGBA", (BGW, BGH), (0, 0, 0, 0)); nofurn = Image.new("RGBA", (BGW, BGH), (0, 0, 0, 0))
    for n, s, furn in parts:
        im = render(s, BGW, BGH, 1 if n.startswith("34") else 2)
        full = Image.alpha_composite(full, im)
        if not furn: nofurn = Image.alpha_composite(nofurn, im)
        save(f"{out}/Background/Parts/{n}.png", im, crop=True)
    save(f"{out}/Background/BG_Classroom.png", full); save(f"{out}/Background/BG_Classroom_No_Furniture.png", nofurn)
    return full

# =====================================================================  UI
PAL = {
    "green": ("#6bdc6b", "#2fa84a"), "blue": ("#4db3ff", "#2477d6"), "orange": ("#ffb347", "#e07a14"),
    "red": ("#ff7a8a", "#d63a54"), "purple": ("#b88cff", "#7a4fd6"), "yellow": ("#ffe066", "#e0a912"),
    "pink": ("#ff9ad0", "#d6509a"), "gray": ("#cfd3dc", "#8d93a3"), "teal": ("#4fe0cc", "#1fa898"),
}
def button(w, h, color, label=None, icon=None, pressed=False, r=None, fs=None):
    top, low = PAL[color]; r = r or min(h*.32, 40); P = 14; lip = 14 if not pressed else 5; dy = 0 if not pressed else 9
    W_, H_ = w+P*2, h+lip+P*2
    g, d = lgrad(shade(top, 1.18), top)
    s = f'<defs>{d}</defs>'
    s += rr(P, P+dy+lip-2, w, h, r, low, 5)                                # bibir bawah
    s += rr(P, P+dy, w, h, r, f"url(#{g})", 5)                              # muka
    s += rr(P+10, P+dy+8, w-20, h*.38, r*.7, "#fff", 0, op=.28)           # kilau
    s += ln([(P+r, P+dy+h-8), (P+w-r, P+dy+h-8)], low, 4, op=.35)
    cx, cy = P+w/2, P+dy+h/2
    if icon: s += icon(cx, cy-(h*.0 if not label else h*.12), min(w, h)*(.34 if not label else .26))
    if label:
        fsz = fs or int(h*(.42 if not icon else .2));
        s += txt(cx, cy+fsz*.36+(h*.26 if icon else 0), label, fsz, "#fff", OUT, max(3, fsz//11))
    return s, W_, H_

# ikon (putih berkontur), pusat (x,y), ukuran s
def I(shape_fn):
    return shape_fn
def ic_plus(x, y, s): return pl([(x-s*.22, y-s), (x+s*.22, y-s), (x+s*.22, y-s*.22), (x+s, y-s*.22), (x+s, y+s*.22), (x+s*.22, y+s*.22), (x+s*.22, y+s), (x-s*.22, y+s), (x-s*.22, y+s*.22), (x-s, y+s*.22), (x-s, y-s*.22), (x-s*.22, y-s*.22)], "#fff", 5, OUT)
def ic_minus(x, y, s): return rr(x-s, y-s*.24, s*2, s*.48, s*.2, "#fff", 5)
def ic_times(x, y, s): return pl([(x-s*.8, y-s*.45), (x-s*.45, y-s*.8), (x, y-s*.35), (x+s*.45, y-s*.8), (x+s*.8, y-s*.45), (x+s*.35, y), (x+s*.8, y+s*.45), (x+s*.45, y+s*.8), (x, y+s*.35), (x-s*.45, y+s*.8), (x-s*.8, y+s*.45), (x-s*.35, y)], "#fff", 5, OUT)
def ic_div(x, y, s): return rr(x-s, y-s*.2, s*2, s*.4, s*.18, "#fff", 5)+ci(x, y-s*.68, s*.24, "#fff", 5)+ci(x, y+s*.68, s*.24, "#fff", 5)
def ic_play(x, y, s): return pl([(x-s*.7, y-s), (x+s*.95, y), (x-s*.7, y+s)], "#fff", 6, OUT, True)
def ic_back(x, y, s): return pl([(x+s*.9, y-s*.4), (x-s*.1, y-s*.4), (x-s*.1, y-s*.95), (x-s, y), (x-s*.1, y+s*.95), (x-s*.1, y+s*.4), (x+s*.9, y+s*.4)], "#fff", 5, OUT)
def ic_next(x, y, s): return pl([(x-s*.9, y-s*.4), (x+s*.1, y-s*.4), (x+s*.1, y-s*.95), (x+s, y), (x+s*.1, y+s*.95), (x+s*.1, y+s*.4), (x-s*.9, y+s*.4)], "#fff", 5, OUT)
def ic_home(x, y, s): return pl([(x, y-s), (x+s*1.05, y-s*.05), (x+s*.72, y-s*.05), (x+s*.72, y+s*.9), (x+s*.2, y+s*.9), (x+s*.2, y+s*.3), (x-s*.2, y+s*.3), (x-s*.2, y+s*.9), (x-s*.72, y+s*.9), (x-s*.72, y-s*.05), (x-s*1.05, y-s*.05)], "#fff", 5, OUT)
def ic_gear(x, y, s):
    out = ""
    pts = []
    for i in range(16):
        a = math.pi*2*i/16; r = s if (i//1) % 2 == 0 else s*.78
        pts.append((x+r*math.cos(a-.12), y+r*math.sin(a-.12))); pts.append((x+r*math.cos(a+.12), y+r*math.sin(a+.12)))
    return pl(pts, "#fff", 5, OUT)+ci(x, y, s*.34, "#c9ced9", 5)
def ic_sound(x, y, s, on=True):
    o = pl([(x-s, y-s*.35), (x-s*.45, y-s*.35), (x+s*.1, y-s*.85), (x+s*.1, y+s*.85), (x-s*.45, y+s*.35), (x-s, y+s*.35)], "#fff", 5, OUT)
    if on: o += f'<path d="M{x+s*.4} {y-s*.4}Q{x+s*.75} {y} {x+s*.4} {y+s*.4}" fill="none" stroke="{OUT}" stroke-width="{s*.22+6}" stroke-linecap="round"/><path d="M{x+s*.4} {y-s*.4}Q{x+s*.75} {y} {x+s*.4} {y+s*.4}" fill="none" stroke="#fff" stroke-width="{s*.22}" stroke-linecap="round"/>'
    else: o += ln([(x+s*.35, y-s*.4), (x+s*1.0, y+s*.4)], OUT, s*.22+6)+ln([(x+s*.35, y-s*.4), (x+s*1.0, y+s*.4)], "#ff5a5f", s*.22)+ln([(x+s*1.0, y-s*.4), (x+s*.35, y+s*.4)], OUT, s*.22+6)+ln([(x+s*1.0, y-s*.4), (x+s*.35, y+s*.4)], "#ff5a5f", s*.22)
    return o
def ic_snd_off(x, y, s): return ic_sound(x, y, s, False)
def ic_music(x, y, s): return ln([(x+s*.35, y-s*.8), (x+s*.35, y+s*.5)], OUT, s*.2+6)+ln([(x+s*.35, y-s*.8), (x+s*.35, y+s*.5)], "#fff", s*.2)+pl([(x+s*.35, y-s*.85), (x+s*.95, y-s*.5), (x+s*.95, y-s*.15), (x+s*.35, y-s*.45)], "#fff", 4, OUT)+ci(x-s*.1, y+s*.55, s*.38, "#fff", 5)
def ic_pause(x, y, s): return rr(x-s*.75, y-s*.85, s*.55, s*1.7, s*.15, "#fff", 5)+rr(x+s*.2, y-s*.85, s*.55, s*1.7, s*.15, "#fff", 5)
def ic_close(x, y, s): return ic_times(x, y, s)
def ic_check(x, y, s): return pl([(x-s, y), (x-s*.6, y-s*.4), (x-s*.2, y), (x+s*.7, y-s*.85), (x+s*1.05, y-s*.5), (x-s*.2, y+s*.8)], "#fff", 5, OUT)
def ic_retry(x, y, s):
    a = f'<path d="M{x+s*.7} {y-s*.4}A{s*.8} {s*.8} 0 1 0 {x+s*.6} {y+s*.5}" fill="none" stroke="{OUT}" stroke-width="{s*.36+8}" stroke-linecap="round"/><path d="M{x+s*.7} {y-s*.4}A{s*.8} {s*.8} 0 1 0 {x+s*.6} {y+s*.5}" fill="none" stroke="#fff" stroke-width="{s*.36}" stroke-linecap="round"/>'
    return a+pl([(x+s*.2, y-s*.9), (x+s*1.1, y-s*.5), (x+s*.45, y+s*.1)], "#fff", 5, OUT, False)
def ic_bulb(x, y, s): return ci(x, y-s*.2, s*.72, "#ffe066", 5)+rr(x-s*.32, y+s*.45, s*.64, s*.4, s*.12, "#fff", 5)+ln([(x-s*.2, y-s*.2), (x, y+s*.1), (x+s*.2, y-s*.2)], OUT, 4)
def ic_star(x, y, s): return pl(star(x, y, s*1.05), "#ffe066", 5, OUT)
def ic_heart(x, y, s): return f'<path d="M{x} {y+s*.9}C{x-s*1.6} {y-s*.1} {x-s*.6} {y-s*1.2} {x} {y-s*.35}C{x+s*.6} {y-s*1.2} {x+s*1.6} {y-s*.1} {x} {y+s*.9}Z" fill="#ff5a6e" stroke="{OUT}" stroke-width="5" stroke-linejoin="round"/>'
def ic_lock(x, y, s): return f'<path d="M{x-s*.5} {y-s*.1}V{y-s*.5}A{s*.5} {s*.5} 0 0 1 {x+s*.5} {y-s*.5}V{y-s*.1}" fill="none" stroke="{OUT}" stroke-width="{s*.22+8}"/><path d="M{x-s*.5} {y-s*.1}V{y-s*.5}A{s*.5} {s*.5} 0 0 1 {x+s*.5} {y-s*.5}V{y-s*.1}" fill="none" stroke="#e8ecf3" stroke-width="{s*.22}"/>'+rr(x-s*.85, y-s*.1, s*1.7, s*1.1, s*.2, "#fff", 5)
def ic_text(t, size):
    return lambda x, y, s: txt(x, y+size*.36, t, size, "#fff", OUT, max(3, size//10))

def ui(out):
    base = f"{out}/UI"; made = []
    def put(path, s, w, h, crop=True):
        im = render(s, w, h, 2, art=dict(warp_seed=3, grain_seed=len(path), amp=0, grain=0, streak=False, bite=0)); save(f"{base}/{path}.png", im, crop=False); made.append(f"{path}.png")
    # tombol lebar
    wide = [("Play", "PLAY", "green", ic_play), ("Continue", "CONTINUE", "blue", None), ("Next_Level", "NEXT LEVEL", "orange", None),
            ("Try_Again", "TRY AGAIN", "red", None), ("Main_Menu", "MAIN MENU", "purple", None), ("Start", "START", "teal", None), ("Check_Answer", "CHECK", "green", None), ("Quit", "QUIT", "gray", None)]
    for nm, lab, c, _ic in wide:
        for st in ("Normal", "Pressed"):
            s, w, h = button(520, 150, c, lab, None, st == "Pressed"); put(f"Buttons_Wide/Btn_{nm}_{st}", s, w, h)
    # operasi
    ops = [("Addition", "ADD", "green", ic_plus), ("Subtraction", "SUBTRACT", "blue", ic_minus), ("Multiplication", "MULTIPLY", "orange", ic_times), ("Division", "DIVIDE", "pink", ic_div)]
    for nm, lab, c, ic in ops:
        for st in ("Normal", "Pressed"):
            top, low = PAL[c]
            w_, h_ = 300, 300
            g, d = lgrad(shade(top, 1.18), top)
            dy = 0 if st == "Normal" else 9; lip = 16 if st == "Normal" else 6; P = 14
            s = f'<defs>{d}</defs>'+rr(P, P+dy+lip-2, w_, h_, 44, low, 5)+rr(P, P+dy, w_, h_, 44, f"url(#{g})", 5)+rr(P+14, P+dy+10, w_-28, 96, 32, "#fff", 0, op=.26)
            s += ic(P+w_/2, P+dy+112, 72)+txt(P+w_/2, P+dy+h_-40, lab, 46, "#fff", OUT, 5)
            put(f"Buttons_Operations/Op_{nm}_{st}", s, w_+P*2, h_+lip+P*2)
    # bulat
    rounds = [("Back", "blue", ic_back), ("Home", "orange", ic_home), ("Settings", "purple", ic_gear), ("Sound_On", "green", ic_sound), ("Sound_Off", "gray", ic_snd_off),
              ("Music_On", "teal", ic_music), ("Pause", "yellow", ic_pause), ("Close", "red", ic_close), ("Hint", "yellow", ic_bulb), ("Retry", "blue", ic_retry), ("Next", "green", ic_next), ("OK", "green", ic_check), ("Locked", "gray", ic_lock)]
    for nm, c, ic in rounds:
        for st in ("Normal", "Pressed"):
            s, w, h = button(160, 160, c, None, ic, st == "Pressed", r=80); put(f"Buttons_Round/Btn_{nm}_{st}", s, w, h)
    # keypad
    keys = [str(i) for i in range(10)]+["DEL", "ENTER"]
    cols = ["blue", "orange", "green", "pink", "purple", "teal", "yellow", "red", "blue", "orange", "gray", "green"]
    for k, c in zip(keys, cols):
        for st in ("Normal", "Pressed"):
            if k == "DEL": s, w, h = button(160, 150, c, "DEL", None, st == "Pressed", fs=50)
            elif k == "ENTER": s, w, h = button(250, 150, c, "ENTER", None, st == "Pressed", fs=50)
            else: s, w, h = button(150, 150, c, k, None, st == "Pressed", fs=88)
            put(f"Keypad/Key_{k}_{st}", s, w, h)
    # kartu jawaban
    for nm, c in (("Blue", "blue"), ("Yellow", "yellow"), ("Pink", "pink"), ("Purple", "purple")):
        s, w, h = button(360, 170, c, None, None, False, r=44); put(f"Answer_Cards/Answer_{nm}", s, w, h)
    for nm, c, ic in (("Correct", "green", ic_check), ("Wrong", "red", ic_close)):
        s, w, h = button(360, 170, c, None, ic, False, r=44); put(f"Answer_Cards/Answer_{nm}", s, w, h)
    # bintang & hati
    for nm, fill in (("Full", "#ffe066"), ("Empty", "#c9cfdd")):
        put(f"Stars_Hearts/Star_{nm}", pl(star(100, 106, 84, 40), fill, 7, OUT)+(pl(star(100, 106, 60, 28), "#fff", 0, OUT, op=.35) if nm == "Full" else ""), 200, 200)
    put("Stars_Hearts/Heart_Full", ic_heart(100, 100, 64).replace('stroke-width="5"', 'stroke-width="7"'), 200, 200)
    put("Stars_Hearts/Heart_Empty", ic_heart(100, 100, 64).replace("#ff5a6e", "#c9cfdd").replace('stroke-width="5"', 'stroke-width="7"'), 200, 200)
    for n_ in range(4):
        s = ""
        for i in range(3):
            fill = "#ffe066" if i < n_ else "#c9cfdd"; yy = 120 if i == 1 else 150
            s += pl(star(150+i*150, yy-20 if i == 1 else yy, 86 if i == 1 else 70, 41 if i == 1 else 34), fill, 7, OUT)
        put(f"Stars_Hearts/Stars_{n_}_of_3", s, 600, 260)
    # pita judul
    def pita(text, c, w=900, h=210, fs=84):
        top, low = PAL[c]; g, d = lgrad(shade(top, 1.15), top)
        s = f'<defs>{d}</defs>'
        s += pl([(40, 70), (180, 70), (180, 170), (40, 170), (88, 120)], shade(top, .8), 5, OUT)+pl([(w-40, 70), (w-180, 70), (w-180, 170), (w-40, 170), (w-88, 120)], shade(top, .8), 5, OUT)
        s += rr(110, 30, w-220, 140, 26, f"url(#{g})", 6)+rr(126, 40, w-252, 50, 18, "#fff", 0, op=.28)
        s += txt(w/2, 128, text, fs, "#fff", OUT, 8)
        return s, w, h
    for nm, t, c, fs in (("Great_Job", "GREAT JOB!", "green", 80), ("Oops", "OOPS!", "red", 90), ("Level_Complete", "LEVEL COMPLETE", "orange", 62), ("Game_Paused", "PAUSED", "blue", 84), ("Settings", "SETTINGS", "purple", 80), ("Choose_Operation", "CHOOSE A GAME", "teal", 66)):
        s, w, h = pita(t, c, 900, 210, fs); put(f"Panels/Ribbon_{nm}", s, w, h)
    # panel pop-up
    g, d = lgrad("#fffdf2", "#ffeec2")
    put("Panels/Popup_Panel", f'<defs>{d}</defs>'+rr(20, 20, 860, 680, 60, "#b97a3d", 8)+rr(44, 44, 812, 632, 46, f"url(#{g})", 6)+rr(64, 62, 772, 110, 36, "#fff", 0, op=.5), 900, 720)
    # logo
    s = pl([(60, 80), (940, 80), (910, 200), (940, 320), (60, 320), (90, 200)], "#7a4fd6", 8, OUT)+rr(110, 100, 780, 200, 34, "#a57dff", 0)+rr(130, 110, 740, 60, 24, "#fff", 0, op=.25)
    s += txt(500, 195, "FUN", 84, "#ffe066", OUT, 7)+txt(500, 285, "MATH CLASS", 84, "#fff", OUT, 7)
    s += pl(star(130, 90, 40), "#ffe066", 5, OUT)+pl(star(880, 300, 34), "#ffe066", 5, OUT)
    put("Panels/Logo_Fun_Math_Class", s, 1000, 380)
    # bar progres
    put("HUD/Progress_Bar_Frame", rr(10, 10, 600, 56, 28, "#fff", 6)+rr(22, 22, 576, 32, 16, "#dfe3ee", 0), 620, 76)
    g, d = lgrad("#9af58a", "#3fcf5a"); put("HUD/Progress_Bar_Fill", f'<defs>{d}</defs>'+rr(10, 10, 576, 32, 16, f"url(#{g})", 4)+rr(24, 16, 540, 9, 5, "#fff", 0, op=.5), 600, 52)
    for nm, lab, c in (("Score", "SCORE", "yellow"), ("Level", "LEVEL", "blue"), ("Time", "TIME", "red")):
        top, low = PAL[c]
        put(f"HUD/Badge_{nm}", rr(10, 20, 300, 100, 30, low, 5)+rr(10, 10, 300, 100, 30, top, 5)+txt(160, 52, lab, 30, "#fff", OUT, 4)+rr(34, 62, 252, 40, 14, "#fff", 4)+txt(160, 94, "0", 36, OUT, OUT, 0), 320, 130)
    return made

# =====================================================================  PREVIEW
def preview(out, full, hoots):
    scene = full.copy()
    h = hoots["idle"]; hh = 640; h2 = h.resize((int(h.width*hh/h.height), hh), Image.LANCZOS)
    sh = Image.new("RGBA", scene.size, (0, 0, 0, 0));
    from PIL import ImageDraw, ImageFilter
    d = ImageDraw.Draw(sh); d.ellipse((90, 905, 560, 960), fill=(60, 30, 10, 70)); sh = sh.filter(ImageFilter.GaussianBlur(8))
    scene = Image.alpha_composite(scene, sh)
    scene.alpha_composite(h2, (150, 960-hh+8))
    # chalk equation
    ch = render(txt(420, 140, "4 + 3 = 7", 150, "#fdfdf5", "#fdfdf5", 0, weight=600, op=.95), 840, 220); scene.alpha_composite(ch, (540, 235))
    def ld(p): return Image.open(f"{out}/UI/{p}.png")
    def put(p, x, y, sc=1.0):
        im = ld(p); im = im.resize((int(im.width*sc), int(im.height*sc)), Image.LANCZOS); scene.alpha_composite(im, (x, y))
    put("Buttons_Round/Btn_Back_Normal", 24, 130, .55); put("Buttons_Round/Btn_Settings_Normal", 24, 240, .55)
    put("Buttons_Round/Btn_Sound_On_Normal", 24, 350, .55)
    for i in range(3): put("Stars_Hearts/Heart_Full" if i < 2 else "Stars_Hearts/Heart_Empty", 1690+i*72, 30, .36)
    for i, a in enumerate(("Blue", "Yellow", "Pink")):
        im = ld(f"Answer_Cards/Answer_{a}"); sc = .5; im = im.resize((int(im.width*sc), int(im.height*sc)), Image.LANCZOS)
        x = 1010+(i-1)*250-im.width//2+0; scene.alpha_composite(im, (x, 950))
        t = render(txt(im.width/2, 62, str([6, 7, 8][i]), 52, "#fff", OUT, 5), im.width, im.height, 2); scene.alpha_composite(t, (x, 950))
    scene.convert("RGB").save(f"{out}/Preview_Game_Scene.png")
    return scene

def sheet(out):
    from PIL import ImageDraw, ImageFont
    files = []
    for root, _, fs in os.walk(out):
        for fn in sorted(fs):
            if fn.endswith(".png") and "Preview" not in fn: files.append(os.path.join(root, fn))
    return files

if __name__ == "__main__":
    out = sys.argv[1] if len(sys.argv) > 1 else "MathClass_Kit"
    shutil.rmtree(out, ignore_errors=True); os.makedirs(out)
    hoots = personagem(out); full = bg_build(out, hoots); made = ui(out)
    preview(out, full, hoots); print("selesai", len(sheet(out)), "png")
