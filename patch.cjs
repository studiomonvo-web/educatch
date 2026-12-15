const fs = require('fs');
const path = require('path');
const file = path.join(__dirname, 'index.html');
let h = fs.readFileSync(file, 'utf8');

// ── 1. Font Chewy ──────────────────────────────────────────────────────────
const fontTag = '<link rel="preconnect" href="https://fonts.googleapis.com">\n<link href="https://fonts.googleapis.com/css2?family=Chewy&display=swap" rel="stylesheet">';
if (!h.includes('fonts.googleapis.com/css2?family=Chewy')) {
  h = h.replace(
    '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">',
    '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n' + fontTag
  );
}

// ── 2. BGI: ganti base64 ocean → np_bg.jpg ─────────────────────────────────
h = h.replace(
  /const BGI=new Image\(\);BGI\.src='data:image\/webp;base64,[^']+';/,
  "const BGI=new Image();BGI.src='/assets/np_bg.jpg';"
);

// ── 3. frame(): inject npBack() sebelum setTransform game ─────────────────
// Ganti baris function frame yang panjang
h = h.replace(
  /function frame\(t\)\{const dt=Math\.min\(\.05,\(t-last\)\/1000\);last=t;g\.setTransform\(1,0,0,1,0,0\);T\+=dt;winT\+=dt;shake\*=\.88;if\(shake<\.1\)shake=0;g\.setTransform\(S,0,0,S,ox,oy\)/,
  "function frame(t){const dt=Math.min(.05,(t-last)/1000);last=t;g.setTransform(1,0,0,1,0,0);T+=dt;winT+=dt;shake*=.88;if(shake<.1)shake=0;if(typeof npBack==='function')npBack();g.setTransform(S,0,0,S,ox,oy)"
);

// ── 4. Hapus fillStyle solid + radial gradient + dots (ganti transparan) ──
h = h.replace(
  / g\.fillStyle=cur==='menu'\|\|cur==='nav'\?'#3a4a6b':cur==='grid'\?'#2f3d5c':\(\{calc:'#8f7ad1',count:'#f2a65a',sort:'#7fb685',wipe:'#6aa5b7',pour:'#f2a65a',cut:'#e07a8a',...window\.BGX\}\)\[L\.m\];if\(cur==='play'\)\{g\.fillStyle=\['rgba\(255,200,120,\.1\)','rgba\(120,200,255,\.12\)','rgba\(255,150,200,\.1\)','rgba\(160,255,160,\.1\)','rgba\(200,160,255,\.1\)'\]\[sk\];g\.fillRect\(-20,-20,W\+40,H\+40\)\}\{const gr=g\.createRadialGradient\(W\/2,H\*\.35,40,W\/2,H\*\.4,520\);gr\.addColorStop\(0,'rgba\(255,255,255,\.2\)'\);gr\.addColorStop\(1,'rgba\(0,0,0,\.2\)'\);g\.fillStyle=gr;g\.fillRect\(-20,-20,W\+40,H\+40\);for\(let i=0;i<8;i\+\+\)ci\(\(\(i\*97\+T\*\(6\+i%3\*4\)\)%480\)-40,90\+i\*80\+Math\.sin\(T\*\.8\+i\)\*12,18\+i%4\*9,'rgba\(255,255,255,\.07\)'\)\}/,
  " if(cur==='play'){g.fillStyle=['rgba(255,200,120,.06)','rgba(120,200,255,.06)','rgba(255,150,200,.06)','rgba(160,255,160,.06)','rgba(200,160,255,.06)'][sk];g.fillRect(-20,-20,W+40,H+40)}"
);

// ── 5. Win popup: ganti rr+tx → callout bubble Chewy ─────────────────────
h = h.replace(
  /if\(done\)\{const sc=eob\(Math\.min\(1,winT\*3\)\);g\.save\(\);g\.translate\(W\/2,H\*\.7\);g\.scale\(sc,sc\);rr\(-140,-55,280,110,24,'#fff'\);tx\(WT,0,-15,34\);tx\('TAP UNTUK LANJUT',0,27,16,'#777'\);g\.restore\(\)\}/,
  "if(done){const sc=eob(Math.min(1,winT*3));g.save();g.translate(W/2,H*.7);g.scale(sc,sc);const bw=260,bh=82,br=18;g.fillStyle='#fff';g.beginPath();g.roundRect(-bw/2,-bh/2,bw,bh,br);g.fill();g.beginPath();g.moveTo(-18,bh/2);g.lineTo(18,bh/2);g.lineTo(0,bh/2+18);g.closePath();g.fillStyle='#fff';g.fill();g.font='900 36px Chewy,Bungee,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillStyle='#1c1a3a';g.fillText(WT,0,-8);g.font='700 13px Chewy,Bungee,sans-serif';g.fillStyle='#aaa';g.fillText('TAP UNTUK LANJUT',0,26);g.restore()}"
);

// ── 6. Misi banner: ganti dark → putih Chewy ─────────────────────────────
h = h.replace(
  /Object\.keys\(M\)\.forEach\(k=>\{const d=M\[k\]\.draw;M\[k\]\.draw=function\(dt\)\{d\.call\(this,dt\);if\(MB>0&&!done\)\{MB-=dt;g\.save\(\);g\.globalAlpha=Math\.min\(1,MB\*2\);const ls=wrap\(L\.p,26\),h=54\+ls\.length\*26,y=330\+Math\.sin\(T\*6\)\*3;rr\(30,y-h\/2,340,h,22,'#2b2d42ee','#ffd166'\);tx\('MISI',W\/2,y-h\/2\+18,14,'#ffd166'\);ls\.forEach\(\(s,i\)=>tx\(s,W\/2,y-h\/2\+44\+i\*26,21,'#fff'\)\);g\.restore\(\)\}\}\}\);/,
  "Object.keys(M).forEach(k=>{const d=M[k].draw;M[k].draw=function(dt){d.call(this,dt);if(MB>0&&!done){MB-=dt;g.save();g.globalAlpha=Math.min(1,MB*2);const ls=wrap(L.p,26),bh=44+ls.length*26,bw=340,bx=30,by=330+Math.sin(T*6)*3-bh/2,br=18;g.fillStyle='#fff';g.beginPath();g.roundRect(bx,by,bw,bh,br);g.fill();g.beginPath();g.moveTo(bx+bw/2-14,by+bh);g.lineTo(bx+bw/2+14,by+bh);g.lineTo(bx+bw/2,by+bh+16);g.closePath();g.fillStyle='#fff';g.fill();g.font='900 13px Chewy,Bungee,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillStyle='#f0a500';g.fillText('MISI',bx+bw/2,by+16);ls.forEach((s,i)=>{g.font='700 '+(ls.length>1?18:21)+'px Chewy,Bungee,sans-serif';g.fillStyle='#1c1a3a';g.fillText(s,bx+bw/2,by+34+i*26)});g.restore()}}});"
);

// ── 7. Hapus ocean overlay di BGI frame wrapper ───────────────────────────
h = h.replace(
  /\{const f0=frame;frame=function\(t\)\{g\.setTransform\(1,0,0,1,0,0\);if\(BGI\.complete&&BGI\.naturalWidth\)\{g\.drawImage\(BGI,0,0,cv\.width,cv\.height\);g\.fillStyle='rgba\(22,56,98,\.32\)';g\.fillRect\(0,0,cv\.width,cv\.height\)\}f0\(t\)\}\}/,
  ''
);

// ── 8. Fix HUD mojibake: ganti unicode → ASCII ────────────────────────────
h = h.replace(/tx\('‹',35,33,32,'#fff'\)/, "tx('<',35,33,32,'#fff')");
h = h.replace(/tx\(L\.s\+' · '\+L\.t/, "tx(L.s+' - '+L.t");

// ── 9. Fix NAV.draw: hapus g.restore/g.save yang kacaukan clip state ──────
h = h.replace(
  "NAV.draw = function () {\n  // Reset clip agar background bisa full-screen\n  g.restore(); g.save();\n  g.setTransform(S, 0, 0, S, ox, oy);\n  npBack();",
  "NAV.draw = function () {\n  npBack();"
);

fs.writeFileSync(file, h, 'utf8');
console.log('patched, size', h.length);

// Cek hasil
const checks = [
  ['Chewy font link', h.includes('family=Chewy')],
  ['np_bg.jpg BGI', h.includes("BGI.src='/assets/np_bg.jpg'")],
  ['npBack in frame', h.includes("typeof npBack==='function'")],
  ['no old bg solid', !h.includes("'#8f7ad1'")],
  ['win callout', h.includes('roundRect(-bw/2,-bh/2')],
  ['misi callout', h.includes('MISI')],
  ['no ocean overlay', !h.includes('rgba(22,56,98')],
];
checks.forEach(([name, ok]) => console.log((ok ? '✓' : '✗'), name));
