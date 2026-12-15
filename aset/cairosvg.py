"""Shim: render SVG -> PNG (transparan) lewat Chromium headless (Playwright). Pengganti cairosvg di sandbox tanpa internet."""
import atexit
from playwright.sync_api import sync_playwright
_p=_b=_pg=None
def _init():
    global _p,_b,_pg
    if _pg: return
    _p=sync_playwright().start(); _b=_p.chromium.launch(); _pg=_b.new_page()
    atexit.register(lambda:(_b.close(),_p.stop()))
def svg2png(bytestring=None, output_width=None, output_height=None, **k):
    _init(); w=int(output_width); h=int(output_height)
    _pg.set_viewport_size({"width":w,"height":h})
    s=bytestring.decode()
    _pg.set_content(f'<html><body style="margin:0;background:transparent"><div style="width:{w}px;height:{h}px">{s}</div><style>svg{{width:{w}px;height:{h}px;display:block}}</style></body></html>')
    return _pg.screenshot(omit_background=True,clip={"x":0,"y":0,"width":w,"height":h})
