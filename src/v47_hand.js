// ===== v47: UI GAMBAR TANGAN =====
// Sprite digambar oleh tools/handui.py (memakai kit.py): garis tinta goyang, isian spidol meleset, arsiran pensil.
// Tidak ada gradasi / kilap. Warna tombol = tint spidol (multiply) di atas tekstur kertas-spidol.
(()=>{
 const INK='#2b1d12',HF='"Trebuchet MS",system-ui,Arial,sans-serif',BF=HF;
 const SP=window.HW_SPR||{},IMG={};
 const ld=s=>{const i=new Image();i.src=s;return i};
 for(const k in SP){IMG[k]=SP[k].v.map(v=>({fill:ld(v.fill),ink:ld(v.ink),shadow:ld(v.shadow)}))}
 const hex=c=>{c=String(c||'');let m=/^#([0-9a-f]{6})$/i.exec(c);if(m){const n=parseInt(m[1],16);return[n>>16,(n>>8)&255,n&255]}
  m=/^#([0-9a-f]{3})$/i.exec(c);if(m){const s=m[1];return[parseInt(s[0]+s[0],16),parseInt(s[1]+s[1],16),parseInt(s[2]+s[2],16)]}
  m=/rgba?\(\s*(\d+)[ ,]+(\d+)[ ,]+(\d+)/.exec(c);if(m)return[+m[1],+m[2],+m[3]];return[214,196,160]};
 const toHex=a=>'#'+a.map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('');
 // warna game (jenuh, gelap) -> warna spidol/crayon pastel hangat
 const PAPER=[250,240,218];
 function marker(c){const a=hex(c),l=(a[0]*.3+a[1]*.59+a[2]*.11),sat=.74;
  const b=a.map(v=>l+(v-l)*sat);return toHex(b.map((v,i)=>v*.66+PAPER[i]*.34))}
 const cache={};
 function layers(kind,vi,col,raw){
  const key=kind+vi+col+(raw?'r':''),hit=cache[key];if(hit)return hit;
  const S=SP[kind],I=IMG[kind][vi];if(!I||!I.fill.complete||!I.fill.naturalWidth||!I.ink.complete)return null;
  const mk=()=>{const c=document.createElement('canvas');c.width=S.W;c.height=S.H;return c};
  const body=mk(),bg=body.getContext('2d');bg.drawImage(I.fill,0,0);bg.globalCompositeOperation='multiply';bg.fillStyle=raw?col:marker(col);bg.fillRect(0,0,S.W,S.H);
  bg.globalCompositeOperation='destination-in';bg.drawImage(I.fill,0,0);bg.globalCompositeOperation='source-over';
  const ink=mk(),ig=ink.getContext('2d');ig.drawImage(I.ink,0,0);ig.globalCompositeOperation='source-in';ig.fillStyle=INK;ig.fillRect(0,0,S.W,S.H);
  bg.drawImage(ink,0,0);
  const sh=mk(),sg=sh.getContext('2d');sg.drawImage(I.shadow,0,0);sg.globalCompositeOperation='source-in';sg.fillStyle=INK;sg.fillRect(0,0,S.W,S.H);
  return cache[key]={body,sh}}
 const hs=(...a)=>{let h=2166136261;for(const v of a){const s=String(v);for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}}return h>>>0};
 function pick(w,h,r){const sc=(g.getTransform?g.getTransform().a:1)||1,m=Math.min(w,h)*sc,ch=cv.height,mm=Math.min(w,h);
  if(m>ch*.3&&r<mm*.3)return'panel';
  if(r>=mm*.44)return Math.abs(w/h-1)<.22?'round':'pill';
  if(m<ch*.14)return'mini';
  return'card'}
 // kotak gambar tangan. return dy (geser isi saat ditekan), seperti B3 lama
 function box(x,y,w,h,r,col,pr,o){o=o||{};const kind=o.kind||pick(w,h,r),S=SP[kind];if(!S)return 0;
  const vi=hs(Math.round(w/6),Math.round(h/6),col)%S.v.length,L=layers(kind,vi,col);if(!L)return 0;
  const[bx,by,bw,bh]=S.body,W=S.W,H=S.H;let cs,X0,Y0,d=0;
  g.save();g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';
  if(kind==='round'){cs=Math.min(w,h)/bw}else if(kind==='pill'){cs=h/bh}else{cs=kind==='panel'?Math.max(.5,Math.min(.95,r/S.r*.9)):Math.max(.34,Math.min(1.5,r/S.r))}
  const sb=S.r*1.3;
  if(kind!=='round'&&kind!=='pill'){cs=Math.min(cs,w/(2*sb),h/(2*sb)*1.0);}
  d=pr?S.pad*cs*.6:0;
  const nine=(src,dx,dy)=>{
   if(kind==='round'){g.drawImage(src,x-bx*cs+dx,y-by*cs+dy,W*cs,H*cs);return}
   const Lm=bx+sb,Rm=(W-bx-bw)+sb,vert=kind!=='pill',Tm=vert?by+sb:0,Bm=vert?(H-by-bh)+sb:0;
   const x0=x-bx*cs+dx,y0=y-by*cs+dy,x1=x+w+(W-bx-bw)*cs+dx,y1=y+h+(H-by-bh)*cs+dy;
   const xs=[0,Lm,W-Rm,W],ys=vert?[0,Tm,H-Bm,H]:[0,H],dxs=[x0,x0+Lm*cs,x1-Rm*cs,x1],dys=vert?[y0,y0+Tm*cs,y1-Bm*cs,y1]:[y0,y1];
   for(let j=0;j<ys.length-1;j++)for(let i=0;i<3;i++){const sw=xs[i+1]-xs[i],sh=ys[j+1]-ys[j],dw=dxs[i+1]-dxs[i],dh=dys[j+1]-dys[j];if(dw<=0||dh<=0)continue;
    g.drawImage(src,xs[i],ys[j],sw,sh,dxs[i],dys[j],dw+.6,dh+.6)}};
  if(!pr&&!o.flat)nine(L.sh,0,0);
  nine(L.body,d*.55,d);
  g.restore();return d}
 // bintang tangan
 function star(x,y,r,on){const S=SP&&SP.star;if(!S)return;const vi=hs(Math.round(x/5),Math.round(y/5))%S.v.length,L=layers('star',vi,on?'#ffc928':'#e4d8bd',1);if(!L)return;
  const k=r*1.12/84;g.save();g.imageSmoothingQuality='high';if(!on)g.globalAlpha=.9;g.drawImage(L.body,x-100*k,y-104*k,S.W*k,S.H*k);g.restore()}
 // teks bersih tebal lurus mudah dibaca anak
 function text(s,x,y,z,fill,al,wt){s=String(s);const lum=fill?(a=>a[0]*.3+a[1]*.59+a[2]*.11)(hex(fill)):255,white=!fill||fill==='white'||lum>205;
  const col=white?INK:fill;
  g.save();g.font=(wt&&wt>=900?'800 ':'700 ')+Math.round(z*1.06)+'px '+HF;
  g.textAlign=al||'center';g.textBaseline='middle';g.fillStyle=col;g.fillText(s,x,y);g.restore()}
 // polygon goyang (pita, ekor balon, panah)
 function rng(seed){let a=seed>>>0;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
 function poly(pts,col,lw,seed){const R=rng(seed||5),n=pts.length,P=[];
  for(let i=0;i<n;i++){const a=pts[i],b=pts[(i+1)%n],len=Math.hypot(b[0]-a[0],b[1]-a[1]),st=Math.max(2,Math.round(len/(lw*5)));
   for(let k=0;k<st;k++){const t=k/st,nx=-(b[1]-a[1])/(len||1),ny=(b[0]-a[0])/(len||1),j=(R()-.5)*lw*.55;P.push([a[0]+(b[0]-a[0])*t+nx*j,a[1]+(b[1]-a[1])*t+ny*j])}}
  g.save();g.lineJoin='round';g.lineCap='round';
  g.beginPath();P.forEach((p,i)=>i?g.lineTo(p[0]+lw*.3,p[1]+lw*.4):g.moveTo(p[0]+lw*.3,p[1]+lw*.4));g.closePath();g.fillStyle=marker(col);g.fill();
  g.beginPath();P.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.lineWidth=lw;g.strokeStyle=INK;g.stroke();
  g.globalAlpha=.5;g.lineWidth=lw*.45;g.beginPath();P.forEach((p,i)=>{const q=[p[0]+(R()-.5)*lw,p[1]+(R()-.5)*lw];i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1])});g.stroke();
  g.restore()}
 // garis tangan lurus/lengkung (arsir, penunjuk)
 function line(x0,y0,x1,y1,lw,col,seed){const R=rng(seed||3);g.save();g.lineCap='round';g.strokeStyle=col||INK;g.lineWidth=lw;g.beginPath();g.moveTo(x0,y0);
  const mx=(x0+x1)/2+(R()-.5)*lw*2,my=(y0+y1)/2+(R()-.5)*lw*2;g.quadraticCurveTo(mx,my,x1,y1);g.stroke();g.restore()}
 window.HW={box,star,text,poly,line,marker,INK,HF,BF,rng,hs};
})();
