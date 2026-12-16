// ===== v46: MENU GAYA MOBILE GAME =====
// tombol 3D tebal (sisi bawah + kilap), banner judul, pill bintang/piala, dock bawah, node level bulat.
// Disisipkan ke dalam closure v28 oleh build.cjs (memakai NV, NAV, geo, rects, tileAt, art, npImg, spr, PAL).
const F46='"Trebuchet MS",system-ui,Arial,sans-serif',OUT46='#2b1d12';
// v51: sprite tombol hand-drawn dari tools/gen_buttons.py (pipeline Ekspresi_Script: lib->render->psdwrite)
window.BTN46={};
['tile_0','tile_1','tile_2','tile_3','tile_4','tile_5','tile_6','tile_7','tile_8','tile_9','tile_10','tile_11','pill_green','pill_orange','pill_gray','circle_red','circle_green','circle_orange','circle_blue','badge_cream','banner_red','banner_purple','banner_blue','banner_amber'].forEach(n=>{const im=new Image();im.src='assets/btn/'+n+'.png';BTN46[n]=im});
const PAL1246=['#ff3d7f','#ff9f1c','#2fcf6e','#7b3fe4','#27b5ee','#ffc933','#ff6b6b','#1fb6a6','#e84fb0','#9b5de5','#2d8cff','#f77f00'];
const ok46=im=>im&&im.complete&&im.naturalWidth;
function draw9_46(im,x,y,w,h){const iw=im.naturalWidth,ih=im.naturalHeight,cs=ih*.5,cd=h*.5; // pill full-round: sudut = setengah tinggi, tengah vertikal menyatu
 if(w<cd*2||iw<cs*2){g.drawImage(im,x,y,w,h);return}
 const X=[0,cs,iw-cs,iw],DX=[x,x+cd,x+w-cd,x+w];
 for(let i=0;i<3;i++){const sw=X[i+1]-X[i],dw=DX[i+1]-DX[i];if(sw<=0||dw<=0)continue;
  g.drawImage(im,X[i],0,sw,ih*.5,DX[i],y,dw,cd);
  g.drawImage(im,X[i],ih*.5,sw,ih*.5,DX[i],y+cd,dw,h-cd)}}
function circ46(im,x,y,d,fw,fh,fc){const W=d/fw,H=d*.96/fh;g.drawImage(im,x-W/2,y-H*fc,W,H)}
const dk46=(c,a)=>mixc(c,0,a),lt46=(c,a)=>mixc(c,255,a);
window.B3=function(x,y,w,h,r,col,pr,lw){return HW.box(x,y,w,h,r,col,pr)};
window.OTX=function(s,x,y,z,fill,al,wt){HW.text(s,x,y,z,fill,al,wt)};
const fitZ=(s,z,maxW,wt)=>{const f=q=>'700 '+Math.round(q*1.04)+'px '+F46;g.font=f(z);while(z>8&&g.measureText(s).width>maxW){z--;g.font=f(z)}return z};
function star46(x,y,r,on){HW.star(x,y,r,on)}
const EMO=[[/numerasi|hitung|matemat|math|aritm|bilangan|statist/i,'🔢'],[/sains|ipa|eksplor|fisika|kimia|biolog|science/i,'🔬'],[/motorik|kesehat|olahraga|pjok|jasmani/i,'⚽'],[/alam|lingkung|geograf|bumi/i,'🌳'],[/nilai|kebiasa|budi|karakter|pancasila|civic|pkn/i,'💖'],[/sosial|emosi|ips|sosiolog/i,'🤝'],[/seni|kreatif|musik|budaya/i,'🎨'],[/teknolog|logika|informat|koding|komputer/i,'💡'],[/mandiri|hidup|keterampil/i,'🧺'],[/inggris|english|asing|jepang|arab|mandarin/i,'🔤'],[/bahasa|literasi|membaca|baca|indonesia/i,'📖'],[/sejarah/i,'🏛️'],[/ekonom|bisnis/i,'💰'],[/agama|religi/i,'🕊️'],[/psikolog/i,'🧠']];
function icon46(it,x,y,w,h,bob){const ic=it.icon;
 if(typeof ic==='string'&&(ic.startsWith('k:')||ic.startsWith('n:')||ic==='cup'||ic==='cat')){art(ic,x,y,w,h,bob);return}
 let ok=false;try{const im=npImg(ic);ok=!!(im&&!im.np&&im.complete&&im.naturalWidth)}catch(_){}
 if(ok){art(ic,x,y,w,h,bob);return}
 const lab=String(it.label||'');let em='⭐';for(const[re,e]of EMO)if(re.test(lab)){em=e;break}
 g.save();g.font=Math.min(w,h)*.72+'px "Noto Color Emoji","Apple Color Emoji","Segoe UI Emoji",sans-serif';g.textAlign='center';g.textBaseline='middle';g.globalAlpha=1;g.fillStyle='#000';g.fillText(em,x+w/2,y+h/2+(bob||0)+Math.min(w,h)*.04);g.restore()}

// ---- geometri baru (v50: grid muat-semua, target sentuh anak >=56px, safe-area) ----
const geo41=geo;
const SK46=()=>innerWidth?cv.width/innerWidth:1;
const SF46=()=>{const s=window.SAFE||{},k=SK46();return{t:(s.t||0)*k,r:(s.r||0)*k,b:(s.b||0)*k,l:(s.l||0)*k,k}};
geo=function(){const G=geo41(),cw=cv.width,ch=cv.height,sf=SF46();
 if(G.levelMode){const n=G.items.length,cols=Math.max(3,Math.min(5,Math.ceil(n/2))),pad=cw*.06+(sf.l+sf.r)/2,cellW=(cw-pad*2)/cols,cellH=ch*.285,levelY0=ch*.215+sf.t,bottom=ch*.835-sf.b,rows=Math.ceil(n/cols),maxY=Math.max(0,levelY0+rows*cellH-bottom);
  return{...G,levelMode:true,levelCols:cols,cellW,cellH,levelY0,bottom,rows,maxY,levelPad:pad}}
 const items=G.items,n=Math.max(1,items.length);
 const top=ch*.20+sf.t,bottom=ch*.835-sf.b,availH=Math.max(ch*.3,bottom-top),availW=cw-sf.l-sf.r-cw*.05;
 const gap=Math.max(10*sf.k,Math.min(ch*.035,cw*.02));
 let best=null;
 for(let cols=1;cols<=Math.min(8,n);cols++){const rows=Math.ceil(n/cols),s=Math.min((availW-(cols-1)*gap)/cols,(availH-(rows-1)*gap)/rows);if(!best||s>best.s)best={cols,rows,s}}
 const cols=best.cols,rows=best.rows;let s=Math.min(best.s,ch*.32);
 const cwid=cols*s+(cols-1)*gap,pad=sf.l+cw*.025+(availW-cwid)/2;
 const y0=top+Math.max(0,(availH-(rows*s+(rows-1)*gap))/2);
 return{...G,s,cg:gap,rg:gap,y0,cols,rows,cwid,pad,max:0,fit:true,availBottom:bottom}};
// v52: urutan mapel DIKUNCI ke urutan kurikulum yang sama di semua kelas
// (sebelumnya ikut urutan muncul di data level -> posisi mapel lompat-lompat per kelas).
if(NAV.subj){const subj0=NAV.subj;NAV.subj=function(){subj0.call(this);
 const PRI=[/numerasi|matematik|hitung/i,/bahasa & literasi|bahasa indonesia|membaca|literasi/i,/inggris|english/i,/sains|ipa|eksplor/i,/alam|lingkung/i,/sosial|emosional|ips|sosiolog/i,/nilai|pancasila|kewarganegaraan|karakter/i,/motorik|pjok|kesehat|olahraga/i,/seni|musik|prakarya/i,/teknologi|informatika|komputer|koding/i,/mandiri|kehidupan/i,/agama|budi pekerti/i,/sejarah/i,/ekonom/i];
 const rank=s=>{const i=PRI.findIndex(r=>r.test(s));return i<0?99:i};
 this.sj.sort((a,b)=>rank(a[0])-rank(b[0])||a[0].localeCompare(b[0]))}}
tileAt=function(G,px,py){
 if(G.levelMode){const rn=Math.min(G.cellW*.3,G.cellH*.29);for(let i=0;i<G.items.length;i++){const c=i%G.levelCols,r=(i/G.levelCols)|0,x=G.levelPad+c*G.cellW+G.cellW/2,y=G.levelY0+r*G.cellH-NV.sy+G.cellH*.4;if(Math.hypot(px-x,py-y)<rn*1.18)return i}return -1}
 for(let i=0;i<G.items.length;i++){const c=i%G.cols,r=(i/G.cols)|0,x=G.pad+c*(G.s+G.cg)-NV.sx,y=G.y0+r*(G.s+G.rg);if(px>x&&px<x+G.s&&py>y&&py<y+G.s)return i}return -1};
rects=function(G){const ch=G.ch,cw=G.cw,sf=SF46(),k=sf.k;
 const bh=Math.min(ch*.165,Math.max(ch*.115,60*k)),bw=Math.min(cw*.44,Math.max(bh*2.7,cw*.24)),gap=Math.max(12*k,ch*.03);
 const by=ch-bh-Math.max(ch*.03,sf.b+10*k),x0=cw/2-bw-gap/2,d=Math.min(ch*.17,Math.max(ch*.125,56*k));
 return{tabs:[{x:x0,y:by,w:bw,h:bh},{x:x0+bw+gap,y:by,w:bw,h:bh}],home:{x:sf.l+d/2+10*k,y:sf.t+Math.max(ch*.095,d*.62),d}}};

const SHORT46=s=>{const t=String(s||'');
 const M=[[/matematika|numerasi/i,'Matematika'],[/bahasa indonesia|bahasa & literasi/i,'B. Indonesia'],[/bahasa inggris/i,'B. Inggris'],
  [/informatika/i,'Informatika'],[/^IPAS/i,'IPAS'],[/ips/i,'IPS'],[/agama/i,'Agama'],[/pancasila/i,'Pancasila'],
  [/pjok|motorik/i,'PJOK'],[/seni/i,'Seni'],[/fisika/i,'Fisika'],[/kimia/i,'Kimia'],[/biologi/i,'Biologi'],
  [/sejarah/i,'Sejarah'],[/ekonom/i,'Ekonomi'],[/sains|alam/i,'Sains'],[/teknologi|logika/i,'Teknologi'],
  [/sosial/i,'Sosial'],[/mandiri|kehidupan/i,'Mandiri'],[/kesiapan/i,'Siap Sekolah'],[/nilai|karakter/i,'Karakter']];
 for(const [re,n] of M) if(re.test(t)) return n;
 return t.length>14?t.slice(0,14):t;};
const PASTEL46=['#FFE9A8','#FFD9E2','#DDF0FF','#DDF5E4','#FFE0CC','#DCEBFF','#E6E0FF','#CDE7FF','#FFE3EE','#DFF5E4','#FFEDD6'];
drawTile=function(x,y,s,it,k,press,bob){
 g.save();g.translate(x+s/2,y+s/2);g.scale(k,k);g.translate(-s/2,-s/2);
 const dy=press?s*.035:0, cx=s/2, cy=s*.40+dy+bob*.4, R=s*.335;
 const plate=it.gray?'#d8d5cc':PASTEL46[(it.i||0)%PASTEL46.length];
 // hard offset shadow (tanpa outline)
 g.fillStyle='rgba(0,0,0,.14)';g.beginPath();g.arc(cx,cy+R*.05+4,R,0,7);g.fill();
 // plate
 g.fillStyle=plate;g.beginPath();g.arc(cx,cy,R,0,7);g.fill();
 // ikon di dalam plate (clip lingkaran)
 g.save();g.beginPath();g.arc(cx,cy,R-3,0,7);g.clip();
 if(it.gray)g.globalAlpha=.5;
 icon46(it,cx-R*.72,cy-R*.72,R*1.44,R*1.44,0);
 g.restore();
 // progress ring (dari it.sub "★ N/M" atau "★ N")
 let frac=0;const sm=String(it.sub||'').match(/(\d+)(?:\/(\d+))?/);
 if(sm){const done=+sm[1],tot=sm[2]?+sm[2]:100;frac=tot?Math.max(0,Math.min(1,done/tot)):0}
 g.lineWidth=Math.max(5,s*.035);g.lineCap='round';
 g.strokeStyle='rgba(255,255,255,.45)';g.beginPath();g.arc(cx,cy,R+g.lineWidth*.4,0,7);g.stroke();
 if(frac>0){g.strokeStyle='#FFD54A';g.beginPath();g.arc(cx,cy,R+g.lineWidth*.4,-Math.PI/2,-Math.PI/2+frac*Math.PI*2);g.stroke()}
 // label pendek langsung di background: putih + offset shadow gelap, >=22px
 let nm=SHORT46(it.label||'');
 let z=Math.max(22,Math.min(40,s*.15));
 g.font='700 '+z+'px "FredokaK","Trebuchet MS",sans-serif';
 const tw=g.measureText(nm).width;
 if(tw>s*.94){z=Math.max(22,Math.floor(z*(s*.94)/tw));g.font='700 '+z+'px "FredokaK","Trebuchet MS",sans-serif'}
 g.textAlign='center';g.textBaseline='middle';
 g.fillStyle='rgba(43,45,66,.35)';g.fillText(nm,cx+2,s*.845+dy+2);
 g.fillStyle='#ffffff';g.fillText(nm,cx,s*.845+dy);
 g.restore()};

function pillHUD(x,y,w,h,kind,text){ // pill flat ala referensi: kuning utk bintang, putih utk piala; TANPA kotak cream/outline
 g.fillStyle='rgba(0,0,0,.14)';g.beginPath();g.roundRect(x,y+3,w,h,h/2);g.fill();
 g.fillStyle=kind==='star'?'#FFD54A':'#ffffff';g.beginPath();g.roundRect(x,y,w,h,h/2);g.fill();
 g.fillStyle='#2B2D42';g.textAlign='center';g.textBaseline='middle';
 let fz=Math.round(h*.52);g.font='700 '+fz+'px "FredokaK","Trebuchet MS",sans-serif';
 const tw=g.measureText(String(text)).width,avail=w-h*1.15;
 if(tw>avail&&avail>10){fz=Math.max(10,Math.floor(fz*avail/tw));g.font='700 '+fz+'px "FredokaK","Trebuchet MS",sans-serif'}
 g.fillText(String(text),x+h*.62+(w-h*1.15)/2,y+h/2+1);
  if(kind==='star')star46(x+h*.5,y+h/2,h*.34,true);else{g.save();g.translate(x+h*.52,y+h/2);const isz=h*.62;g.drawImage(spr(12),-isz/2,-isz/2,isz,isz);g.restore()}} // v57-logicfix2: HW.star menggambar di luar radius nominalnya — bintang diperkecil kuat agar tidak keluar pill / nabrak tombol speaker
function banner(cx,cy,text,sub,col){const ch=cv.height,bh=ch*.088;let z=fitZ(text,bh*.56,cv.width*.34,700);g.font='700 '+Math.round(z*1.04)+'px '+F46;const tw=Math.max(g.measureText(text).width+bh*1.3,ch*.42),x=cx-tw/2,y=cy-bh/2,lw=Math.max(2.5,ch*.0055);
 const _bim=BTN46[col==='#ffb020'?'banner_amber':col==='#7b5cff'?'banner_purple':col==='#2fb5e8'?'banner_blue':'banner_red'];
 if(ok46(_bim)){const TW=tw/.7414,TH=bh/.7684;g.drawImage(_bim,cx-TW/2,cy-TH/2,TW,TH)}
 else{
  [[-1,x+bh*.2],[1,x+tw-bh*.2]].forEach(([sd,ex],k)=>HW.poly([[ex,y+bh*.25],[ex+sd*bh*.8,y+bh*.25],[ex+sd*bh*.5,y+bh*.68],[ex+sd*bh*.8,y+bh*1.1],[ex,y+bh*1.1]],col,lw,11+k));
  B3(x,y,tw,bh,bh*.28,col,false)}
 OTX(text,cx,cy-bh*.02,z);
 if(sub){g.font='700 '+Math.round(bh*.3*1.04)+'px '+F46;const sw=g.measureText(sub).width+bh*.9,sy=y+bh*1.2;if(ok46(BTN46.badge_cream))g.drawImage(BTN46.badge_cream,cx-sw/2,sy,sw,bh*.44);else HW.box(cx-sw/2,sy,sw,bh*.44,bh*.22,'#fff4d6',false,{flat:1,kind:'pill'});OTX(sub,cx,sy+bh*.23,bh*.3)}}
function circBtn(x,y,d,col,pr,glyph){const lw=Math.max(2.2,d*.055);let dy=pr?d*.07:0;const im=BTN46.circle_red;
 if(ok46(im))circ46(im,x+dy*.5,y+dy,d,.882,.818,.472);else dy=B3(x-d/2,y-d/2,d,d,d/2,col,pr);
 g.save();g.translate(x+dy*.5,y-d*.02+dy);
 if(glyph==='back')HW.poly([[d*.2,-d*.2],[-d*.04,-d*.2],[-d*.04,-d*.34],[-d*.3,0],[-d*.04,d*.34],[-d*.04,d*.2],[d*.2,d*.2]],'#fff6e2',lw,21);
 else HW.poly([[0,-d*.3],[d*.3,-d*.02],[d*.18,-d*.02],[d*.18,d*.26],[-d*.18,d*.26],[-d*.18,-d*.02],[-d*.3,-d*.02]],'#fff6e2',lw,22);
 g.restore()}
window.CIRCBTN=circBtn;window.PILLHUD=pillHUD;window.STAR46=star46;
function dockBtn(t,i,on,pr){const yy=t.y-(on?t.h*.06:0)+(pr?t.h*.07:0);
 if(i){ // PIALA: lingkaran putih 64px di tengah area tab (bukan pill abu)
  const d=Math.min(t.h,t.w*.5),cx=t.x+t.w/2,cy=yy+t.h/2;
  g.fillStyle='rgba(0,0,0,.14)';g.beginPath();g.arc(cx,cy+4,d/2,0,7);g.fill();
  g.fillStyle='#ffffff';g.beginPath();g.arc(cx,cy,d/2,0,7);g.fill();
  const isz=d*.58;g.drawImage(spr(12),cx-isz/2,cy-isz/2,isz,isz);return}
 // MAIN: pill kuning primer + segitiga play, denyut lembut
 const pul=on?1+Math.sin(performance.now()/420)*.02:1,cx=t.x+t.w/2,cy=yy+t.h/2;
 g.save();g.translate(cx,cy);g.scale(pul,pul);
 g.fillStyle='rgba(0,0,0,.14)';g.beginPath();g.roundRect(-t.w/2,-t.h/2+4,t.w,t.h,t.h/2);g.fill();
 g.fillStyle='#FFD54A';g.beginPath();g.roundRect(-t.w/2,-t.h/2,t.w,t.h,t.h/2);g.fill();
 const tri=t.h*.20,tx0=-t.w/2+t.h*.62;g.fillStyle='#2B2D42';g.beginPath();
 g.moveTo(tx0,-tri);g.lineTo(tx0,tri);g.lineTo(tx0+tri*1.35,0);g.closePath();g.fill();
 g.font='700 '+Math.round(t.h*.38)+'px "FredokaK","Trebuchet MS",sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillStyle='#2B2D42';
 g.fillText('MAIN',t.h*.42,1);
 g.restore()}

navDraw=function(){
 const G=geo(),now=performance.now(),dt=Math.min(.05,(now-(NV.lt||now))/1000);NV.lt=now;
 const key=NAV.st+'|'+gi+'|'+NAV.sel+'|'+NV.tab;if(key!==NV.key){NV.key=key;NV.t0=now;NV.sx=0;NV.sy=0;NV.vx=0}
 if(!G.levelMode&&!NV.dn){NV.sx+=NV.vx*dt;NV.vx*=Math.pow(.02,dt);if(NV.sx<0){NV.vx*=.8;NV.sx*=Math.pow(.001,dt)}else if(NV.sx>G.max){NV.vx*=.8;NV.sx=G.max+(NV.sx-G.max)*Math.pow(.001,dt)}}
 const R=rects(G),{cw,ch}=G,sf=SF46(),appear=t=>elastic((now-NV.t0)/1000*2.4-t);g.save();g.setTransform(1,0,0,1,0,0);
 // --- konten ---
 if(G.levelMode){
  g.save();g.beginPath();g.rect(sf.l,ch*.17+sf.t,cw-sf.l-sf.r,Math.max(10,ch*.685-sf.t-sf.b));g.clip();
  const nxt=G.items.findIndex(it=>!it.done),pos=i=>{const col=i%G.levelCols,row=Math.floor(i/G.levelCols);return[G.levelPad+col*G.cellW+G.cellW/2,G.levelY0+row*G.cellH-NV.sy+G.cellH*.4]},rn=Math.min(G.cellW*.3,G.cellH*.29);
  g.save();g.setLineDash([rn*.18,rn*.2]);g.lineCap='round';g.lineWidth=rn*.13;g.strokeStyle='rgba(120,88,50,.45)';
  for(let i=0;i<G.items.length-1;i++){const a=pos(i),b=pos(i+1);if(Math.abs(a[1]-b[1])>2)continue;g.beginPath();g.moveTo(a[0]+rn*1.15,a[1]);g.quadraticCurveTo((a[0]+b[0])/2,a[1]-rn*.35,b[0]-rn*1.15,b[1]);g.stroke()}g.restore();
  G.items.forEach((it,i)=>{const[x,y]=pos(i);if(y<-rn*2||y>ch+rn*2)return;const k=appear(i*.07);if(k<=0)return;const cur_=i===nxt,pul=cur_?1+Math.sin(now/260)*.045:1,col=it.done?'#36c46a':cur_?'#ff8a2a':'#3d9cf0',pr=NV.pr===i&&!NV.mv;
   g.save();g.translate(x,y);g.scale(k*pul,k*pul);
   if(cur_){g.save();g.globalAlpha=.35+Math.sin(now/260)*.15;g.beginPath();g.arc(0,rn*.08,rn*1.28,0,7);g.fillStyle='#ffd36a';g.fill();g.restore()}
    let dy=B3(-rn,-rn,rn*2,rn*2,rn,col,pr,0);
     g.fillStyle='#ffffff';g.textAlign='center';g.textBaseline='middle';g.font='700 '+Math.round(rn*.95)+'px "FredokaK","Trebuchet MS",sans-serif';g.fillText(String(i+1),0,dy-rn*.02);
   [-1,0,1].forEach(s=>star46(s*rn*.62,rn*1.5-(s?0:rn*.1),rn*(s?.22:.27),it.done));
   g.restore();
   if(cur_){const by=y-rn*1.45+Math.sin(now/200)*rn*.12;g.save();HW.poly([[x-rn*.2,by+rn*.2],[x,by+rn*.5],[x+rn*.2,by+rn*.2]],'#fff4d6',Math.max(2,rn*.06),31);HW.box(x-rn*.8,by-rn*.3,rn*1.6,rn*.55,rn*.27,'#ffffff',false,{flat:1,kind:'pill'});g.fillStyle='#2B2D42';g.textAlign='center';g.textBaseline='middle';g.font='700 '+Math.round(rn*.4)+'px "FredokaK","Trebuchet MS",sans-serif';g.fillText('MAIN!',x,by-rn*.02);g.restore()}
  });g.restore();
 }else{
  g.save();g.beginPath();g.rect(sf.l,ch*.17+sf.t,cw-sf.l-sf.r,Math.max(10,ch*.69-sf.t-sf.b));g.clip();
  G.items.forEach((it,i)=>{const col=i%G.cols,row=(i/G.cols)|0,x=G.pad+col*(G.s+G.cg)-NV.sx;if(x>cw||x+G.s<0)return;const y=G.y0+row*(G.s+G.rg),k=appear(i*.055),bob=Math.sin(now/520+i)*G.s*.01;if(k>0)drawTile(x,y,G.s,it,k,NV.pr===i&&!NV.mv,bob)});g.restore();
  if(!G.fit){const n=Math.max(2,Math.ceil((G.cwid+G.pad*2)/cw)+0),cur_=Math.round(Math.max(0,Math.min(1,NV.sx/G.max))*(n-1)),dd=ch*.016;for(let i=0;i<n;i++){g.beginPath();g.arc(cw/2+(i-(n-1)/2)*dd*2.6,ch*.835,i===cur_?dd*.75:dd*.5,0,7);g.fillStyle=i===cur_?'#ff8a2a':'rgba(90,64,36,.35)';g.fill()}}
 }
 // --- bar atas ---
 const title=NV.tab===1?'PIALA':NAV.st===0?'EDUCATCHGAMES':NAV.st===1?String(GN[gi]||'').toUpperCase():String((NAV.sj[NAV.sel]||[''])[0]||'').toUpperCase(),
  sub=NV.tab===1?'KUMPULKAN LEVEL':NAV.st===0?'PILIH KELAS':NAV.st===1?'PILIH MATA PELAJARAN':'PILIH LEVEL';
 { // pill putih judul (tanpa pita "PILIH ...", tanpa outline): teks nama kelas/mapel pendek
  const pt=NAV.tab===1?'PIALA':NAV.st===0?'EDUCATCHGAMES':NAV.st===1?SHORT46(GN[gi]||''):SHORT46((NAV.sj[NAV.sel]||[''])[0]||'');
  let pz=Math.min(ch*.085,Math.max(28,ch*.062));
  g.font='700 '+pz+'px "FredokaK","Trebuchet MS",sans-serif';
  let pw2=g.measureText(pt).width+pz*1.7;const maxPw=cw*.44;
  if(pw2>maxPw){pz=Math.max(22,Math.floor(pz*maxPw/pw2));g.font='700 '+pz+'px "FredokaK","Trebuchet MS",sans-serif';pw2=g.measureText(pt).width+pz*1.7}
  const px2=cw/2-pw2/2,py2=sf.t+ch*.035;
  g.fillStyle='rgba(0,0,0,.14)';g.beginPath();g.roundRect(px2,py2+4,pw2,pz*1.55,pz*.77);g.fill();
  g.fillStyle='#ffffff';g.beginPath();g.roundRect(px2,py2,pw2,pz*1.55,pz*.77);g.fill();
  g.fillStyle='#2B2D42';g.textAlign='center';g.textBaseline='middle';g.fillText(pt,cw/2,py2+pz*.8)}
 const ph=Math.min(ch*.11,Math.max(ch*.07,36*sf.k)),pw=ph*2.5,py=sf.t+Math.max(ch*.04,8*sf.k),px=cw-sf.r-ph*.4-pw-Math.max(ch*.02,cw*.012);
 pillHUD(px,py,pw,ph,'star',String(totalDone()));
 if(NAV.st===0||NV.tab===1)pillHUD(px-pw-ph*.6,py,pw,ph,'cup',[10,25,50,100,200,300,500,800,1000,1400].filter(m=>totalDone()>=m).length+'/10');
 if(NAV.st>0||NV.tab===1)circBtn(R.home.x,R.home.y,R.home.d,'#ff6b4a',NV.pr===-2&&!NV.mv,'back');
 // --- dock bawah ---
 R.tabs.forEach((t,i)=>dockBtn(t,i,NV.tab===i,false));
 g.restore()};
