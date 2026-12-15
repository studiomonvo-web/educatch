import asyncio,subprocess,time,math,json,os,glob
from playwright.async_api import async_playwright
ROOT='/home/claude/w/EDUCATCHGAMES_v39_mobile_fixed'
srv=subprocess.Popen(['node',ROOT+'/serve.cjs'],stdout=subprocess.DEVNULL);time.sleep(0.8)
LOG=[]
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required'])
        ctx=await b.new_context(viewport={'width':1280,'height':720},record_video_dir='/home/claude/rec',record_video_size={'width':1280,'height':720})
        pg=await ctx.new_page()
        errs=[];pg.on('pageerror',lambda e: errs.append(str(e)))
        async def inject(route):
            r=await route.fetch();t=await r.text()
            t=t.replace('let Mt={};','let Mt={};window.__mt=()=>Mt;',1).replace("let Fm={};","let Fm={};window.__fm=()=>Fm;",1).replace("dpr=Math.min(devicePixelRatio||1,2)*Q;","dpr=1;",1)
            await route.fulfill(response=r,body=t)
        await pg.route('**/',inject)
        await pg.goto('http://localhost:8123/');await pg.wait_for_timeout(800);await pg.set_viewport_size({'width':1280,'height':720});await pg.evaluate('dispatchEvent(new Event("resize"))');await pg.wait_for_timeout(1700)
        W=pg.wait_for_timeout
        async def tap(x,y,w=0):
            await pg.mouse.move(x,y,steps=6);await pg.mouse.down();await W(160);await pg.mouse.up()
            if w: await W(w)
        async def drag(x0,y0,x1,y1,n=25):
            await pg.mouse.move(x0,y0);await pg.mouse.down()
            for i in range(1,n+1): await pg.mouse.move(x0+(x1-x0)*i/n,y0+(y1-y0)*i/n);await W(16)
            await pg.mouse.up()
        async def st(x,y):
            S,ox,oy,d=await pg.evaluate('[S,ox,oy,cv.width/innerWidth]');return ((ox+x*S)/d,(oy+y*S)/d)
        async def ev(s): return await pg.evaluate(s)
        async def solve():
            await W(1500);m=await ev('L.m');LOG.append(m)
            if m=='frame':
                f=await ev('__fm()');need=f['tg']-f['pre']
                for i in range(need):
                    idx=f['pre']+i;y0=190 if f['n']>10 else 250
                    x,y=await st(60+(idx%5)*56+28,y0+(idx//5)*64+30);await tap(x,y,380)
            elif m=='match':
                mt=await ev('__mt()')
                for i,c in enumerate(mt['l']):
                    j=[k for k,r in enumerate(mt['r']) if r['i']==c['i']][0]
                    x,y=await st(24+85,170+i*80+32);await tap(x,y,450)
                    x,y=await st(206+85,170+j*80+32);await tap(x,y,700)
            elif m=='crank':
                cx,cy=await st(200,640);r=55
                await pg.mouse.move(cx+r,cy);await pg.mouse.down()
                for i in range(1,160):
                    a=i*2*math.pi/40;await pg.mouse.move(cx+r*math.cos(a),cy+r*math.sin(a));await W(16)
                    if await ev('done'): break
                await pg.mouse.up()
            await W(2600);return await ev('done')
        # 1 menu
        await W(1500)

        await drag(1000,450,350,450);await W(1500);await drag(350,450,1050,450);await W(1200)
        await tap(782,659,2200);await tap(498,659,1500)
        LOG.append(await ev('JSON.stringify([cur,NAV.st,cv.width])'))
        await tap(171,247,1900);LOG.append(await ev('JSON.stringify([cur,NAV.st])'))
        await tap(190,247,2200);LOG.append(await ev('JSON.stringify([cur,NAV.st])'))
        await tap(261,237,2600);LOG.append(await ev('JSON.stringify([cur,NAV.st,!!L])'))
        await pg.screenshot(path='/home/claude/dd.png')
        for k in range(2):
            d=await solve();LOG.append([d,await ev('L.m')])
            await pg.screenshot(path=f'/home/claude/win{k}.png')
            await tap(640,560,2600)
        LOG.append(await ev('L.m'))
        await W(1500)
        if await ev('L.m')=='calc':
            x,y=await st(200,286);await drag(x,y,x,y-60,12);await W(900);await drag(x,y,x,y-60,12);await W(900)
            x,y=await st(200,700-36);await tap(x,y,2200)
        else:
            await W(2500)
        await tap(59,63,2600)   # HUD kembali -> peta level
        await tap(829,237,1000) # level 4
        d=await solve();LOG.append(['L4',d])
        if d: await tap(640,560,3000)
        await tap(59,63,2600)
        await tap(87,68,1800)   # ke mapel
        await tap(190,472,2200) # Bahasa & literasi
        await tap(261,237,3500)
        await tap(640,300,600);await tap(700,350,1500)
        await tap(59,63,2200);await tap(87,68,1500);await tap(87,68,2000)
        await tap(110,630,600);await tap(110,630,600);await tap(110,630,600);await tap(110,630,600);await tap(110,630,2500)
        LOG.append(errs[:3])
        v=pg.video;await ctx.close();LOG.append(await v.path());await b.close()
try: asyncio.run(main())
finally: srv.kill();print(json.dumps(LOG))
