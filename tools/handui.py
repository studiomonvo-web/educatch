#!/usr/bin/env python3
"""v47 - UI gambar tangan. Memakai helper dari kit.py (render, post, dense, shade) lalu menggambar
bentuk dengan garis tinta goyang, isian spidol meleset, arsiran pensil, tanpa gradasi/kilap.
Output: ../src/_arsip_tidak_dipakai/v47_sprites.js (sprite base64 per jenis: card, pill, round, panel, star)."""
import os, io, math, base64, json, sys
import numpy as np
from PIL import Image
sys.path.insert(0, os.path.dirname(__file__))
import kit

INK = "#2b1d12"
HERE = os.path.dirname(os.path.abspath(__file__))

def smooth_noise(rng, n, k=5):
    """derau halus periodik, panjang n"""
    base = rng.normal(0, 1, k)
    xs = np.linspace(0, k, n, endpoint=False)
    out = np.zeros(n)
    for i, x in enumerate(xs):
        i0 = int(x) % k; i1 = (i0+1) % k; t = x-int(x); t = t*t*(3-2*t)
        out[i] = base[i0]*(1-t)+base[i1]*t
    return out

def rrect_pts(x, y, w, h, r, n=240, rng=None, jit=2.0, corner_jit=3.0):
    """titik keliling rounded-rect, sudut digeser acak, tepi melengkung landai"""
    rng = rng or np.random.default_rng(1)
    cj = lambda: rng.normal(0, corner_jit, 2)
    # empat sudut digeser sedikit -> bentuk tidak 100% persegi
    c = [np.array([x, y])+cj(), np.array([x+w, y])+cj(), np.array([x+w, y+h])+cj(), np.array([x, y+h])+cj()]
    rr_ = [r*rng.uniform(.85, 1.15) for _ in range(4)]
    pts = []
    for i in range(4):
        p0, p1, p2 = c[i-1], c[i], c[(i+1) % 4]
        d1 = (p0-p1); d1 /= np.linalg.norm(d1)+1e-9; d2 = (p2-p1); d2 /= np.linalg.norm(d2)+1e-9
        a = p1+d1*rr_[i]; b = p1+d2*rr_[i]
        for t in np.linspace(0, 1, 14):
            q = (1-t)**2*a+2*t*(1-t)*p1+t*t*b; pts.append(q)
    pts = np.array(pts)
    # resample rata
    seg = np.r_[0, np.cumsum(np.linalg.norm(np.diff(np.vstack([pts, pts[:1]]), axis=0), axis=1))]
    s = np.linspace(0, seg[-1], n, endpoint=False)
    P = np.vstack([pts, pts[:1]])
    px = np.interp(s, seg, P[:, 0]); py = np.interp(s, seg, P[:, 1])
    pts = np.stack([px, py], 1)
    # offset normal dengan derau halus
    t = np.roll(pts, -1, 0)-np.roll(pts, 1, 0); nrm = np.stack([t[:, 1], -t[:, 0]], 1); nrm /= (np.linalg.norm(nrm, axis=1, keepdims=True)+1e-9)
    nz = smooth_noise(rng, n, 7)*jit+smooth_noise(rng, n, 19)*jit*.35
    return pts+nrm*nz[:, None]

def ellipse_pts(cx, cy, rx, ry, n=200, rng=None, jit=0.7):
    rng = rng or np.random.default_rng(1)
    a = np.linspace(0, 2*math.pi, n, endpoint=False)
    nz = smooth_noise(rng, n, 6)*jit+smooth_noise(rng, n, 17)*jit*.4
    sk = 0.0
    return np.stack([cx+(rx+nz)*np.cos(a)+ry*sk*np.sin(a), cy+(ry+nz)*np.sin(a)], 1)

def star_pts(cx, cy, R, r, rng, n=5, rot=-90):
    pts = []
    for i in range(n*2):
        a = math.radians(rot+i*180/n+rng.normal(0, .5)); rad = (R if i % 2 == 0 else r)*rng.uniform(.99, 1.01)
        pts.append((cx+rad*math.cos(a), cy+rad*math.sin(a)))
    return np.array(kit.dense([tuple(p) for p in pts], True, 10))

def path_closed(p): return "M"+" L".join(f"{x:.1f} {y:.1f}" for x, y in p)+"Z"

def ink_stroke(p, sw, rng, overshoot=.035, start=None, closed_gap=True):
    """garis tinta satu tarikan: lebar berubah-ubah, ujung menimpa sedikit (seperti digambar tangan)."""
    n = len(p); st = rng.integers(0, n) if start is None else start
    idx = [(st+i) % n for i in range(int(n*(1+overshoot)))]
    q = p[idx]; m = len(q)
    wv = sw*(1+.10*smooth_noise(rng, m, 5))
    taper = np.minimum(1, np.minimum(np.arange(m)/(m*.025), (m-1-np.arange(m))/(m*.03)))*.55+.45
    wv = wv*taper
    out = []
    step = 3
    for i in range(0, m-step, step):
        a = q[i]; b = q[i+step]
        out.append(f'<path d="M{a[0]:.1f} {a[1]:.1f} L{b[0]:.1f} {b[1]:.1f}" stroke="{INK}" stroke-width="{wv[i]:.2f}" stroke-linecap="round" fill="none"/>')
    return "".join(out)

def sketch_pass(p, sw, rng, frac=.55, off=2.4):
    """garis kedua tipis (coretan ulang) di sebagian keliling, agak bergeser"""
    n = len(p); st = rng.integers(0, n); L = int(n*frac)
    idx = [(st+i) % n for i in range(L)]
    q = p[idx]+rng.normal(0, off, 2)+np.stack([smooth_noise(rng, L, 4), smooth_noise(rng, L, 4)], 1)*off
    wv = sw*(.5+.25*smooth_noise(rng, L, 6))
    taper = np.minimum(1, np.minimum(np.arange(L)/(L*.15), (L-1-np.arange(L))/(L*.2)))
    out = []
    for i in range(0, L-3, 3):
        out.append(f'<path d="M{q[i][0]:.1f} {q[i][1]:.1f} L{q[i+3][0]:.1f} {q[i+3][1]:.1f}" stroke="{INK}" stroke-opacity=".55" stroke-width="{max(.8, wv[i]*taper[i]):.2f}" stroke-linecap="round" fill="none"/>')
    return "".join(out)

def hatch(poly, rng, spacing=9, angle=48, sw=2.6, color=INK, op=.8, region=None, bbox=None, wob=1.6):
    """arsiran pensil diagonal yang dipotong clipPath poly. region(x,y)->bool membatasi di mana garis dipakai."""
    cid = kit.uid()
    x0, y0, x1, y1 = bbox
    out = f'<clipPath id="{cid}"><path d="{path_closed(poly)}"/></clipPath><g clip-path="url(#{cid})">'
    ca, sa = math.cos(math.radians(angle)), math.sin(math.radians(angle))
    diag = math.hypot(x1-x0, y1-y0); cx, cy = (x0+x1)/2, (y0+y1)/2
    k = -diag/2
    while k < diag/2:
        k += spacing*rng.uniform(.8, 1.2)
        # garis tegak lurus arah angle, ditarik sepanjang arah (ca,sa)
        ox, oy = cx-sa*k, cy+ca*k
        a = (ox-ca*diag/2, oy-sa*diag/2); b = (ox+ca*diag/2, oy+sa*diag/2)
        # pecah jadi potongan agar region bisa memotong
        segs = 28; pts = [(a[0]+(b[0]-a[0])*i/segs, a[1]+(b[1]-a[1])*i/segs) for i in range(segs+1)]
        cur = []
        for (px, py) in pts:
            if region is None or region(px, py): cur.append((px+rng.normal(0, wob*.3), py+rng.normal(0, wob*.3)))
            else:
                if len(cur) > 2: out += _ln(cur, color, sw*rng.uniform(.7, 1.15), op, rng)
                cur = []
        if len(cur) > 2: out += _ln(cur, color, sw*rng.uniform(.7, 1.15), op, rng)
    return out+'</g>'

def _ln(pts, color, sw, op, rng):
    # tiap garis arsir: mulai & berhenti tidak rata
    s = int(len(pts)*rng.uniform(0, .12)); e = len(pts)-int(len(pts)*rng.uniform(0, .12))
    q = pts[s:e]
    if len(q) < 2: return ""
    return f'<path d="M{q[0][0]:.1f} {q[0][1]:.1f} '+" ".join(f"L{x:.1f} {y:.1f}" for x, y in q[1:])+f'" stroke="{color}" stroke-width="{sw:.2f}" stroke-opacity="{op}" stroke-linecap="round" fill="none"/>'

def bbox_of(p, pad=0): return (p[:, 0].min()-pad, p[:, 1].min()-pad, p[:, 0].max()+pad, p[:, 1].max()+pad)

def make(kind, variant, W, H, body, r, pad, sw=6.0, shape="rr", jit=2.0, cj=3.0):
    """menghasilkan tiga layer RGBA: fill (abu terang bertekstur, dipakai sebagai alat tint), ink (garis), shadow (arsir bayangan)."""
    rng = np.random.default_rng(1000+variant*37+hash(kind) % 997)
    bx, by, bw, bh = body
    if shape == "rr": outline = rrect_pts(bx, by, bw, bh, r, rng=rng, jit=jit, corner_jit=cj)
    elif shape == "ell": outline = ellipse_pts(bx+bw/2, by+bh/2, bw/2, bh/2, rng=rng)
    else: outline = shape(rng)
    # isian spidol: sedikit lebih kecil + bergeser -> ada celah kertas & meleset
    ctr = outline.mean(0)
    fillp = (outline-ctr)*np.array([.972, .965])+ctr+np.array([2.6, 3.2])
    fillp = fillp+np.stack([smooth_noise(rng, len(fillp), 8), smooth_noise(rng, len(fillp), 8)], 1)*1.4
    # --- layer fill
    fsvg = f'<path d="{path_closed(fillp)}" fill="#ffffff"/>'
    # arsir gelap (kelabu) di bagian bawah-kanan -> jadi bayangan warna sewarna saat dikali tint
    bb = bbox_of(fillp)
    def reg(x, y):
        u = (x-bb[0])/(bb[2]-bb[0]); v = (y-bb[1])/(bb[3]-bb[1])
        return (u*.45+v*.85) > 1.02+.05*math.sin(u*9)
    fsvg += hatch(fillp, rng, spacing=8.5, angle=-52, sw=3.0, color="#8d8d8d", op=(.3 if kind == "panel" else .55), region=reg, bbox=bb)
    # beberapa guratan terang (bekas spidol) di sisi atas
    for i in range(3):
        yy = bb[1]+(bb[3]-bb[1])*rng.uniform(.12, .3); xx = bb[0]+(bb[2]-bb[0])*rng.uniform(.12, .45); ll = (bb[2]-bb[0])*rng.uniform(.12, .25)
        fsvg += f'<path d="M{xx:.1f} {yy:.1f} q{ll/2:.1f} {-rng.uniform(1,4):.1f} {ll:.1f} {rng.uniform(-2,2):.1f}" stroke="#ffffff" stroke-width="3" stroke-opacity="0" fill="none"/>'
    # --- layer ink
    isvg = ink_stroke(outline, sw, rng)
    # --- layer shadow: arsir pensil di area offset
    sh = outline+np.array([pad*.62, pad*.7])
    sh = sh+np.stack([smooth_noise(rng, len(sh), 6), smooth_noise(rng, len(sh), 6)], 1)*.5
    sb = bbox_of(sh)
    ssvg = hatch(sh, rng, spacing=7.2, angle=-48, sw=2.7, color=INK, op=.85, bbox=sb)
    ssvg += ink_stroke(sh, sw*.45, rng, overshoot=0.0)
    out = {}
    out["fill"] = kit.render(fsvg, W, H, 2, art=dict(warp_seed=11+variant, grain_seed=5+variant, amp=.5, wl=160, grain=(.018 if kind == "panel" else .045), streak=True, bite=0))
    out["ink"] = kit.render(isvg, W, H, 2, art=dict(warp_seed=3+variant*5, grain_seed=9+variant, amp=.5, wl=160, grain=.03, streak=True, bite=.34))
    out["shadow"] = kit.render(ssvg, W, H, 2, art=dict(warp_seed=7+variant*3, grain_seed=2+variant, amp=.5, wl=160, grain=.05, streak=False, bite=.25))
    return out

def b64(im, name="ink"):
    """fill -> LA (abu + alpha); ink/shadow -> hanya alpha (diwarnai tinta di JS) supaya berkas kecil"""
    a = np.asarray(im)
    if name == "fill":
        out = Image.fromarray(np.stack([a[..., 0], a[..., 3]], -1), "LA")
    else:
        out = Image.fromarray(np.stack([np.zeros_like(a[..., 3]), a[..., 3]], -1), "LA")
    b = io.BytesIO(); out.save(b, "PNG", optimize=True); return "data:image/png;base64,"+base64.b64encode(b.getvalue()).decode()

def build(outdir):
    spec = {}
    NV = 3
    kinds = {
        # nama: (W, H, body(x,y,w,h), r, pad, sw)
        "card":  (400, 372, (14, 14, 350, 320), 56, 22, 6.5),
        "pill":  (440, 150, (12, 12, 400, 112), 56, 18, 5.5),
        "round": (230, 230, (12, 12, 188, 188), 94, 20, 6.0),
        "panel": (560, 440, (14, 14, 510, 390), 34, 22, 6.5),
        "mini":  (210, 190, (10, 10, 176, 158), 32, 14, 5.6),
    }
    for k, (W, H, body, r, pad, sw) in kinds.items():
        spec[k] = dict(W=W, H=H, body=body, r=r, pad=pad, v=[])
        for v in range(NV):
            shape = "ell" if k == "round" else "rr"
            L = make(k, v, W, H, body, r, pad, sw, shape, *((0.3, 0.4) if k == "mini" else (0.6, 0.9)))
            spec[k]["v"].append({n: b64(im, n) for n, im in L.items()})
            for n, im in L.items():
                os.makedirs(f"{outdir}/_png", exist_ok=True); im.save(f"{outdir}/_png/{k}_{v}_{n}.png")
            print(k, v, flush=True)
    # bintang
    spec["star"] = dict(W=200, H=200, body=(14, 14, 160, 160), r=0, pad=14, v=[])
    for v in range(NV):
        def sp(rng, v=v): return star_pts(100, 104, 84, 40, rng)
        L = make("star", v, 200, 200, (14, 14, 160, 160), 0, 14, 7.5, shape=sp)
        # bintang tanpa bayangan arsir
        spec["star"]["v"].append({n: b64(im, n) for n, im in L.items()})
        for n, im in L.items(): im.save(f"{outdir}/_png/star_{v}_{n}.png")
    open(f"{HERE}/../src/_arsip_tidak_dipakai/v47_sprites.js", "w").write("window.HW_SPR="+json.dumps(spec, separators=(",", ":"))+";\n")
    print("ok", os.path.getsize(f"{HERE}/../src/_arsip_tidak_dipakai/v47_sprites.js")//1024, "KB")

if __name__ == "__main__":
    build(sys.argv[1] if len(sys.argv) > 1 else "/home/claude/hw_out")
