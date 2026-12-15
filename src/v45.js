// ===== v45: latar BENAR-BENAR kertas (meja kardus, lembar sobek, selotip, lipatan, bukit kertas potong)
//            + kucing stiker kertas yang interaktif: ketuk, elus, angkat & lempar, bola kertas, reaksi ke game =====
(()=>{
 const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
 const ease=u=>1-Math.pow(1-clamp(u,0,1),3);
 const easeIn=u=>{u=clamp(u,0,1);return u*u};
 const backOut=u=>{u=clamp(u,0,1);const c1=1.9,c3=c1+1;return 1+c3*Math.pow(u-1,3)+c1*Math.pow(u-1,2)};
 const INK=[74,58,36];
 window.CAT45=true;
 let warned=0;
 const warn=(w,e)=>{if(!warned){warned=1;console.error('v45 '+w,e)}};

 // ───────────────────────── 1. LATAR KERTAS ─────────────────────────
 const TH={
  atlas:    {desk:'#b99468',sheet:'#f8f1de',line:'#a9c3c9',pat:'grid', acc:['#d98b6b','#8fae9a','#e5c26d']},
  biology:  {desk:'#8d9b6c',sheet:'#f7f2df',line:'#b4c7a3',pat:'dots', acc:['#7da07a','#d98b7a','#e6c872']},
  chemistry:{desk:'#9a8fa8',sheet:'#f6f0e2',line:'#c3b4cf',pat:'hex',  acc:['#a98bb6','#e0a27c','#8fbcb0']},
  physics:  {desk:'#7f9c98',sheet:'#f6f1df',line:'#a6c6c2',pat:'grid', acc:['#d3a05a','#7ea8a3','#d98b6b']},
  math:     {desk:'#c59b66',sheet:'#f9f1dc',line:'#9fc0cf',pat:'grid', acc:['#d98655','#8fae9a','#e8c365']},
  language: {desk:'#b7866c',sheet:'#f8f0dd',line:'#9cbad2',pat:'ruled',acc:['#c9736a','#e6c06b','#86a995']},
  general:  {desk:'#a3ad8d',sheet:'#f7f1df',line:'#b9c8b0',pat:'dots', acc:['#d99a62','#86a995','#d9857a']}
 };
 const hashS=s=>{let h=2166136261;for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);return h>>>0};
 const mkRand=seed=>{let z=seed||1;return()=>{z=(Math.imul(z,1664525)+1013904223)>>>0;return z/4294967296}};
 const shade=(hex,f)=>{const n=parseInt(hex.slice(1),16);let r=n>>16,gg=n>>8&255,b=n&255;if(f<0){r*=1+f;gg*=1+f;b*=1+f}else{r+=(255-r)*f;gg+=(255-gg)*f;b+=(255-b)*f}return 'rgb('+(r|0)+','+(gg|0)+','+(b|0)+')'};

 function noiseTile(light){
  const s=192,c=document.createElement('canvas');c.width=c.height=s;const x=c.getContext('2d'),d=x.createImageData(s,s);
  for(let i=0;i<d.data.length;i+=4){const r=Math.random();d.data[i]=light?255:78;d.data[i+1]=light?252:58;d.data[i+2]=light?240:34;d.data[i+3]=r<.5?0:Math.pow(Math.random(),2.2)*(light?60:46)}
  x.putImageData(d,0,0);return c}
 let NT=null;

 function deckle(c,x,y,w,h,j,rand){
  const st=Math.max(6,j*4.5),pts=[];
  for(let t=0;t<=w;t+=st)pts.push([x+t,y+(rand()-.5)*j]);
  for(let t=0;t<=h;t+=st)pts.push([x+w+(rand()-.5)*j,y+t]);
  for(let t=w;t>=0;t-=st)pts.push([x+t,y+h+(rand()-.5)*j]);
  for(let t=h;t>=0;t-=st)pts.push([x+(rand()-.5)*j,y+t]);
  c.beginPath();c.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length;i++)c.lineTo(pts[i][0],pts[i][1]);c.closePath()}

 function tape(c,x,y,len,wid,ang,col,u,rand){
  c.save();c.translate(x,y);c.rotate(ang);
  const z=wid/5;c.beginPath();c.moveTo(-len/2,-wid/2);
  for(let i=0;i<=5;i++)c.lineTo(-len/2+(i%2?z*.7:0),-wid/2+i*z);
  c.lineTo(len/2,wid/2);
  for(let i=5;i>=0;i--)c.lineTo(len/2-(i%2?0:z*.7),-wid/2+i*z);
  c.closePath();
  c.shadowColor='rgba(50,32,12,.35)';c.shadowBlur=5*u;c.shadowOffsetY=2*u;
  c.globalAlpha=.82;c.fillStyle=col;c.fill();c.shadowColor='transparent';
  c.clip();c.globalAlpha=.34;c.strokeStyle='#fff';c.lineWidth=3*u;
  for(let k=-len;k<len;k+=11*u){c.beginPath();c.moveTo(k,-wid);c.lineTo(k+wid,wid);c.stroke()}
  c.globalAlpha=.16;c.fillStyle='#fff';c.fillRect(-len/2,-wid/2,len,wid*.32);
  c.restore()}

 function makeBG(theme,w,h){
  const T=TH[theme]||TH.general,rand=mkRand(hashS(theme)+7);
  if(!NT)NT={d:noiseTile(0),l:noiseTile(1)};
  const M=Math.round(Math.min(w,h)*.022),W2=w+2*M,H2=h+2*M,u=h/720;
  const cvs=document.createElement('canvas');cvs.width=W2;cvs.height=H2;const x=cvs.getContext('2d');
  // meja kardus
  let gr=x.createLinearGradient(0,0,W2,H2);gr.addColorStop(0,shade(T.desk,.12));gr.addColorStop(.6,T.desk);gr.addColorStop(1,shade(T.desk,-.2));
  x.fillStyle=gr;x.fillRect(0,0,W2,H2);
  for(let i=0;i<520;i++){x.globalAlpha=.05+rand()*.07;x.strokeStyle=rand()<.5?'#fff':'#3a2812';x.lineWidth=(.5+rand()*1.2)*u;const px=rand()*W2,py=rand()*H2,l=(6+rand()*26)*u,a=rand()*6.28;x.beginPath();x.moveTo(px,py);x.lineTo(px+Math.cos(a)*l,py+Math.sin(a)*l);x.stroke()}
  x.globalAlpha=1;
  // lembar bawah (warna aksen) sedikit miring
  const sx=M+w*.017,sy=M+h*.026,sw=w*.966,sh=h*.948;
  x.save();x.translate(W2/2,H2/2);x.rotate(.011);x.translate(-W2/2,-H2/2);
  deckle(x,sx+w*.004,sy+h*.012,sw,sh,5*u,rand);
  x.shadowColor='rgba(45,28,10,.4)';x.shadowBlur=14*u;x.shadowOffsetY=5*u;x.fillStyle=shade(T.acc[0],.35);x.fill();x.restore();
  // lembar utama
  x.save();deckle(x,sx,sy,sw,sh,4.2*u,rand);
  x.shadowColor='rgba(45,28,10,.55)';x.shadowBlur=26*u;x.shadowOffsetY=9*u;x.fillStyle=T.sheet;x.fill();x.restore();
  x.save();deckle(x,sx,sy,sw,sh,4.2*u,mkRand(hashS(theme)+7+99));x.clip();
  // (path baru dengan seed sama harus identik) → pakai clip dari rect longgar agar tak bocor
  x.restore();
  x.save();x.beginPath();x.rect(sx+1,sy+1,sw-2,sh-2);x.clip();
  gr=x.createRadialGradient(W2*.5,H2*.42,0,W2*.5,H2*.45,Math.max(W2,H2)*.7);gr.addColorStop(0,'rgba(255,253,240,.55)');gr.addColorStop(.6,'rgba(255,250,232,0)');gr.addColorStop(1,'rgba(150,115,60,.2)');
  x.fillStyle=gr;x.fillRect(sx,sy,sw,sh);
  // noda cat air
  for(let i=0;i<3;i++){const cx=sx+rand()*sw,cy=sy+rand()*sh,r=(60+rand()*120)*u;const rg=x.createRadialGradient(cx,cy,0,cx,cy,r);const col=T.acc[i%3];rg.addColorStop(0,col);rg.addColorStop(1,'rgba(255,255,255,0)');x.globalAlpha=.07;x.fillStyle=rg;x.beginPath();x.arc(cx,cy,r,0,7);x.fill()}
  x.globalAlpha=1;
  // pola kertas
  x.strokeStyle=T.line;x.fillStyle=T.line;
  if(T.pat==='ruled'){x.globalAlpha=.55;x.lineWidth=1.3*u;const st=34*u;for(let yy=sy+st*2.2;yy<sy+sh;yy+=st){x.beginPath();x.moveTo(sx,yy);x.lineTo(sx+sw,yy);x.stroke()}
   x.strokeStyle='#d98a86';x.globalAlpha=.6;x.lineWidth=1.6*u;const mx=sx+sw*.12;x.beginPath();x.moveTo(mx,sy);x.lineTo(mx,sy+sh);x.moveTo(mx+5*u,sy);x.lineTo(mx+5*u,sy+sh);x.stroke()}
  else if(T.pat==='grid'){const st=30*u;for(let i=0,yy=sy;yy<sy+sh;yy+=st,i++){x.globalAlpha=i%5?.2:.42;x.lineWidth=(i%5?1:1.4)*u;x.beginPath();x.moveTo(sx,yy);x.lineTo(sx+sw,yy);x.stroke()}
   for(let i=0,xx=sx;xx<sx+sw;xx+=st,i++){x.globalAlpha=i%5?.2:.42;x.lineWidth=(i%5?1:1.4)*u;x.beginPath();x.moveTo(xx,sy);x.lineTo(xx,sy+sh);x.stroke()}}
  else if(T.pat==='dots'){x.globalAlpha=.5;const st=30*u;for(let yy=sy+st;yy<sy+sh;yy+=st)for(let xx=sx+st;xx<sx+sw;xx+=st){x.beginPath();x.arc(xx,yy,1.5*u,0,7);x.fill()}}
  else{x.globalAlpha=.34;x.lineWidth=1.2*u;const r=24*u,hh2=r*Math.sqrt(3);for(let row=0,yy=sy;yy<sy+sh+hh2;yy+=hh2/2,row++)for(let xx=sx+(row%2?r*1.5:0);xx<sx+sw+r;xx+=r*3){x.beginPath();for(let k=0;k<6;k++){const a=k*Math.PI/3;x[k?'lineTo':'moveTo'](xx+Math.cos(a)*r,yy+Math.sin(a)*r)}x.closePath();x.stroke()}}
  x.globalAlpha=1;
  // serat & bintik kertas
  x.fillStyle=x.createPattern(NT.d,'repeat');x.fillRect(sx,sy,sw,sh);
  x.fillStyle=x.createPattern(NT.l,'repeat');x.fillRect(sx,sy,sw,sh);
  for(let i=0,n=Math.min(1400,w*h/700|0);i<n;i++){x.globalAlpha=.05+rand()*.06;x.strokeStyle=rand()<.5?'#fff':'#6b5538';x.lineWidth=.8*u;const px=sx+rand()*sw,py=sy+rand()*sh,l=(3+rand()*12)*u,a=rand()*6.28;x.beginPath();x.moveTo(px,py);x.quadraticCurveTo(px+Math.cos(a)*l*.5,py+Math.sin(a)*l*.5+2*u,px+Math.cos(a)*l,py+Math.sin(a)*l);x.stroke()}
  x.globalAlpha=1;
  // lipatan kertas (tiga bagian) — gelap-terang berdampingan
  [[.333,.5],[.667,.5]].forEach(([f])=>{const fy=sy+sh*f;let lg=x.createLinearGradient(0,fy-9*u,0,fy+9*u);lg.addColorStop(0,'rgba(255,255,250,0)');lg.addColorStop(.42,'rgba(120,92,52,.1)');lg.addColorStop(.5,'rgba(90,66,34,.17)');lg.addColorStop(.58,'rgba(255,255,248,.35)');lg.addColorStop(1,'rgba(255,255,250,0)');x.fillStyle=lg;x.fillRect(sx,fy-9*u,sw,18*u)});
  {const fx=sx+sw*.5;const lg=x.createLinearGradient(fx-8*u,0,fx+8*u,0);lg.addColorStop(0,'rgba(255,255,250,0)');lg.addColorStop(.45,'rgba(120,92,52,.07)');lg.addColorStop(.5,'rgba(90,66,34,.11)');lg.addColorStop(.56,'rgba(255,255,248,.22)');lg.addColorStop(1,'rgba(255,255,250,0)');x.fillStyle=lg;x.fillRect(fx-8*u,sy,16*u,sh)}
  // lubang binder
  if(T.pat!=='dots'){for(let i=0;i<3;i++){const hy=sy+sh*(.2+i*.3),hx=sx+sw*.028;x.fillStyle='rgba(60,42,20,.28)';x.beginPath();x.arc(hx,hy+1.5*u,8*u,0,7);x.fill();x.fillStyle=shade(T.desk,-.05);x.beginPath();x.arc(hx,hy,7*u,0,7);x.fill();x.fillStyle='rgba(255,255,255,.18)';x.beginPath();x.arc(hx-1.5*u,hy-1.5*u,5*u,0,7);x.fill()}}
  // bukit kertas potong di bawah (tanah tempat kucing berdiri)
  const base=sy+sh;[[.07,T.acc[1],.0,.9,.7],[.05,T.acc[0],2.1,1.3,.6],[.028,T.acc[2],4.2,1.9,.55]].forEach(([hf,col,ph,fq,al],li)=>{
   const top=base-sh*hf;x.save();x.beginPath();x.moveTo(sx-4,base+4);for(let xx=sx-4;xx<=sx+sw+4;xx+=6*u)x.lineTo(xx,top+Math.sin(xx/(w*.09)*fq+ph)*sh*.011+Math.sin(xx/(w*.031)+ph*2)*sh*.004);x.lineTo(sx+sw+4,base+4);x.closePath();
   x.shadowColor='rgba(45,28,10,.38)';x.shadowBlur=9*u;x.shadowOffsetY=-2.5*u;x.fillStyle=shade(col,.1-li*.06);x.fill();x.shadowColor='transparent';
   x.globalAlpha=.6;x.fillStyle=x.createPattern(NT.d,'repeat');x.fill();x.globalAlpha=1;x.strokeStyle='rgba(255,255,255,.28)';x.lineWidth=1.4*u;x.stroke();x.restore()});
  x.restore();
  // tepi lembar: ketebalan kertas
  deckle(x,sx,sy,sw,sh,4.2*u,mkRand(hashS(theme)+7+99));x.strokeStyle='rgba(110,84,48,.3)';x.lineWidth=1.3*u;x.stroke();
  // selotip
  const aa=T.acc;
  tape(x,sx+sw*.045,sy+h*.012,96*u,26*u,-.62,aa[2],u,rand);
  tape(x,sx+sw*.955,sy+h*.012,96*u,26*u,.62,aa[0],u,rand);
  tape(x,sx+sw*.962,sy+sh*.985,88*u,24*u,-.7,aa[1],u,rand);
  tape(x,sx+sw*.038,sy+sh*.985,88*u,24*u,.7,aa[2],u,rand);
  return{cv:cvs,M};
 }

 let bgCache=[],lastTheme='atlas';
 const themeNow=()=>{try{return window.EDUCATCHGAMES_ART.theme||'general'}catch(_){return 'general'}};
 function getBG(){
  const th=themeNow(),cw=cv.width,ch=cv.height,k=Math.min(1,1280/cw),w=Math.round(cw*k),h=Math.round(ch*k),key=th+':'+w+'x'+h;
  let e=bgCache.find(b=>b.key===key);
  if(!e){const m=makeBG(th,w,h);e={key,cv:m.cv,M:m.M,k};bgCache.unshift(e);if(bgCache.length>2)bgCache.pop()}
  return e}
 let px=0,py=0,ptx=.5,pty=.5;
 addEventListener('pointermove',e=>{ptx=e.clientX/innerWidth;pty=e.clientY/innerHeight},{passive:true});
 let rects=[];
 npBack=function(){
  rects.length=0;
  px+=((.5-ptx)-px)*.05;py+=((.5-pty)-py)*.05;
  const b=getBG(),cw=cv.width,ch=cv.height,M=b.M,s=1/b.k;
  g.save();g.setTransform(1,0,0,1,0,0);
  g.fillStyle='#b99468';g.fillRect(0,0,cw,ch);
  g.drawImage(b.cv,(-M+px*M*1.2)*s,(-M+py*M*1.2)*s,b.cv.width*s,b.cv.height*s);
  g.restore()};

 // ───────────────────────── 2. UI JADI KERTAS ─────────────────────────
 const pc=new Map();
 function parse(c){
  if(typeof c!=='string')return null;let v=pc.get(c);if(v!==undefined)return v;v=null;
  if(c[0]==='#'){let h=c.slice(1);if(h.length===3||h.length===4)h=h.split('').map(q=>q+q).join('');if(h.length===6)h+='ff';if(h.length===8)v=[parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16),parseInt(h.slice(6,8),16)/255]}
  else{const m=c.match(/rgba?\(([^)]+)\)/);if(m){const a=m[1].split(',').map(Number);v=[a[0],a[1],a[2],a.length>3?a[3]:1]}else if(c==='white')v=[255,255,255,1]}
  if(pc.size>400)pc.clear();pc.set(c,v);return v}
 const lum=p=>(.299*p[0]+.587*p[1]+.114*p[2])/255;
 function toInk(p){
  const mx=Math.max(p[0],p[1],p[2]),mn=Math.min(p[0],p[1],p[2]);
  if(mx-mn>70){const f=.52;return 'rgba('+(p[0]*f|0)+','+(p[1]*f|0)+','+(p[2]*f|0)+','+Math.max(.9,p[3])+')'}
  return 'rgba('+INK[0]+','+INK[1]+','+INK[2]+','+Math.max(.88,p[3])+')'}
 const onDark=(x,y)=>{for(let i=rects.length-1;i>=0;i--){const r=rects[i];if(x>=r[0]&&x<=r[0]+r[2]&&y>=r[1]&&y<=r[1]+r[3])return r[4]<.58}return false};
 const rr0=rr;
 rr=function(x,y,w,h,r,f){
  if(cur!=='play'||!f||typeof f!=='string')return rr0.apply(this,arguments);
  const p=parse(f);if(!p)return rr0.apply(this,arguments);
  const paperCard=p[3]<.62&&lum(p)>.78;
  g.beginPath();g.roundRect(x,y,w,h,r);
  const big=w>=28&&h>=20;
  if(big&&(p[3]>.3)){g.save();g.translate(1.5,3.2);g.fillStyle='rgba(70,48,22,.24)';g.fill();g.restore()}
  g.fillStyle=paperCard?'rgba(252,247,232,.93)':f;g.fill();
  if(big&&(paperCard||p[3]>.8)){g.strokeStyle=paperCard?'rgba(88,68,40,.32)':'rgba(60,44,22,.45)';g.lineWidth=1.4;g.stroke()}
  if(p[3]>.8||paperCard)rects.push([x,y,w,h,paperCard?.97:lum(p)]);
 };
 const tx0=tx;
 tx=function(s,x,y,z,c,al){
  if(cur==='play'&&typeof c==='string'){const p=parse(c);if(p&&lum(p)>.66&&!onDark(x,y))c=toInk(p)}
  return tx0(s,x,y,z,c,al)};

 // ───────────────────────── 3. KUCING STIKER KERTAS ─────────────────────────
 const A='assets/v37/',IM={};
 const KEYS=[];for(let i=1;i<=20;i++){const k='cat_'+String(i).padStart(2,'0');KEYS.push(k);const im=new Image();im.src=A+k+'.webp';IM[k]=im}
 const okI=i=>i&&i.complete&&i.naturalWidth>0;
 const ST={};
 function sticker(k){
  if(ST[k])return ST[k];const im=IM[k];if(!okI(im))return null;
  const w=im.naturalWidth,h=im.naturalHeight,pad=7,cw=w+pad*2,ch=h+pad*2;
  const tint=(col)=>{const t=document.createElement('canvas');t.width=w;t.height=h;const q=t.getContext('2d');q.drawImage(im,0,0);q.globalCompositeOperation='source-in';q.fillStyle=col;q.fillRect(0,0,w,h);return t};
  const white=tint('#fffdf6'),c=document.createElement('canvas');c.width=cw;c.height=ch;const x=c.getContext('2d');
  for(let a=0;a<18;a++){const an=a/18*6.2832;x.drawImage(white,pad+Math.cos(an)*pad,pad+Math.sin(an)*pad)}
  for(let a=0;a<12;a++){const an=a/12*6.2832;x.drawImage(white,pad+Math.cos(an)*pad*.5,pad+Math.sin(an)*pad*.5)}
  x.drawImage(im,pad,pad);
  const s=document.createElement('canvas');s.width=cw;s.height=ch;const y=s.getContext('2d');y.drawImage(c,0,0);y.globalCompositeOperation='source-in';y.fillStyle='rgb(70,48,22)';y.fillRect(0,0,cw,ch);
  return ST[k]={cv:c,sh:s,w:cw,h:ch,pad,nw:w,nh:h}}

 // suara
 const ensureAC=()=>{try{tone(1,.001,'sine',.0001)}catch(_){}};
 function meow(p=1,len=.4,v=.06){try{ensureAC();const a=ac,o=a.createOscillator(),gn=a.createGain(),f=a.createBiquadFilter(),s=a.currentTime;
  o.type='sawtooth';o.frequency.setValueAtTime(430*p,s);o.frequency.linearRampToValueAtTime(800*p,s+len*.35);o.frequency.linearRampToValueAtTime(520*p,s+len);
  f.type='bandpass';f.Q.value=2.2;f.frequency.setValueAtTime(1000,s);f.frequency.linearRampToValueAtTime(1900,s+len*.4);
  gn.gain.setValueAtTime(.0001,s);gn.gain.exponentialRampToValueAtTime(v,s+.05);gn.gain.exponentialRampToValueAtTime(.0001,s+len);
  o.connect(f);f.connect(gn);gn.connect(a.destination);o.start(s);o.stop(s+len+.03)}catch(_){}}
 let purr=null;
 function purrOn(){if(purr)return;try{ensureAC();const a=ac,o=a.createOscillator(),lp=a.createBiquadFilter(),gn=a.createGain(),lf=a.createOscillator(),lg=a.createGain();
  o.type='sawtooth';o.frequency.value=48;lp.type='lowpass';lp.frequency.value=210;gn.gain.value=.0001;lf.frequency.value=23;lg.gain.value=.03;
  lf.connect(lg);lg.connect(gn.gain);o.connect(lp);lp.connect(gn);gn.connect(a.destination);gn.gain.linearRampToValueAtTime(.045,a.currentTime+.25);o.start();lf.start();purr={o,lf,gn}}catch(_){}}
 function purrOff(){if(!purr)return;try{const a=ac,p=purr;p.gn.gain.cancelScheduledValues(a.currentTime);p.gn.gain.linearRampToValueAtTime(.0001,a.currentTime+.18);p.o.stop(a.currentTime+.22);p.lf.stop(a.currentTime+.22)}catch(_){}purr=null}
 const PENTA=[523,587,659,784,880,1047,1175,1319];
 const pok=(f=300,v=.09)=>{try{tone(f,.07,'triangle',v);tone(f*.6,.09,'sine',v*.7,.02)}catch(_){}};
 const thud=(v=.12)=>{try{tone(90,.12,'sine',v);tone(60,.16,'sine',v*.8,.02)}catch(_){}};

 // keadaan
 let T45=0,last=0,hh=104,FL=449,HOME=700;
 const C={x:700,y:449,vx:0,vy:0,sy:1,svy:0,rot:0,vr:0,face:1,mode:'stand',mt:0,idleT:0,nextIdle:7,combo:0,lastTap:-9,over:null,overUntil:0,pk:null,hangT:0,petT:0,heartT:0,batT:0,pounceT:-9,chaseT:-9,hungFall:0,act:null,actT:0,pointer:null,justLanded:0,wasDone:false,sweatT:0};
 const B={x:150,y:440,vx:0,vy:0,r:11,rot:0,vr:0,held:false,seed:[],restT:0,chase:0,react:0};
 let parts=[];
 let ptr={x:400,y:225,down:false,lastMove:0,lx:0,ly:0};
 let grab=null; // {type:'cat'|'ball', id, x0,y0, t0, moved, vx,vy, lx,ly,lt}
 const IDLE_MIN=7,IDLE_MAX=13;

 function layout(){hh=clamp(Math.min(W,H)*.2,70,92);FL=Math.round(H*.962);HOME=W-hh*.62;B.r=clamp(hh*.105,9,13)}
 function genBall(){B.seed=[];for(let i=0;i<11;i++)B.seed.push(.82+Math.random()*.26)}
 genBall();
 const squash=a=>{C.svy=-a};
 const stretch=a=>{C.svy=a};
 function over(pose,d){C.over=pose;C.overUntil=T45+d}
 function spawn(n,x,y,fn){for(let i=0;i<n;i++){const p=fn(i);p.x=p.x!==undefined?p.x:x;p.y=p.y!==undefined?p.y:y;p.t=0;parts.push(p)}}
 const PAPER=['#f2a6a0','#f3cf7a','#9fc6a8','#a9c4dc','#d8b08a','#e7c3d6'];
 function hearts(x,y,n=1){spawn(n,x,y,()=>({k:'heart',vx:rnd(-24,24),vy:rnd(-80,-45),m:1.1+Math.random()*.4,s:rnd(7,11),col:pick(['#ee8f93','#f4a9a4','#e97d8a']),rot:rnd(-.4,.4)}))}
 function confetti45(x,y,n=22){spawn(n,x,y,()=>({k:'conf',vx:rnd(-260,260),vy:rnd(-460,-160),m:1.5+Math.random(),s:rnd(3.5,7),col:pick(PAPER),rot:rnd(0,6),vr:rnd(-9,9),g:620}))}
 function dust(x,y,n=7){spawn(n,x,y,i=>({k:'dust',vx:(i%2?1:-1)*rnd(25,95),vy:rnd(-45,-10),m:.5,s:rnd(3,6)}))}
 function stars(x,y,n=6){spawn(n,x,y,()=>({k:'star',vx:rnd(-130,130),vy:rnd(-190,-50),m:.7,s:rnd(5,9),col:pick(['#f6d77b','#fff5d2','#f3b6a2']),rot:rnd(0,6),vr:rnd(-5,5),g:300}))}

 function enter(){
  layout();C.mode='hang';C.hangT=0;C.x=Math.random()<.5?HOME:hh*.7;C.face=C.x>W/2?-1:1;C.vx=C.vy=0;C.rot=0;C.vr=0;C.pk=null;C.act=null;C.over=null;C.idleT=0;C.nextIdle=rnd(IDLE_MIN,IDLE_MAX);C.combo=0;C.hungFall=1;
  B.x=C.x>W/2?W*.2:W*.8;B.y=FL-B.r;B.vx=B.vy=0;B.held=false;B.restT=0;B.vr=0}

 // ----- fisika & perilaku -----
 const hitCat=(x,y)=>{
  if(C.mode==='hang')return false;
  if(C.mode==='peek'&&C.pk){const ph=C.pkVis||0;if(ph<.25)return false;const bx=C.x,by=FL-hh*.5;return Math.abs(x-bx)<hh*.5&&Math.abs(y-by)<hh*.6}
  if(C.mode==='carried')return true;
  const cy=C.y-hh*.5;const dx=(x-C.x)/(hh*.46),dy=(y-cy)/(hh*.58);return dx*dx+dy*dy<=1};
 const hitBall=(x,y)=>Math.hypot(x-B.x,y-B.y)<B.r+11;

 function tap(){
  const now=T45;C.combo=(now-C.lastTap<.95)?C.combo+1:1;C.lastTap=now;
  const n=C.combo;ensureAC();
  tone(PENTA[Math.min(n-1,PENTA.length-1)],.16,'triangle',.1);tone(PENTA[Math.min(n-1,PENTA.length-1)]*2,.1,'sine',.04,.03);
  squash(.9);hearts(C.x,C.y-hh*.95,1+(n>2?1:0));
  if(C.mode==='peek'){C.pk=null;C.mode='stand';C.y=FL;over('cat_08',.9);C.vy=-460;C.mode='jump';stars(C.x,C.y-hh,6);meow(1.15,.3);return}
  if(n===1){over('cat_08',.55);if(C.mode==='stand'){C.mode='jump';C.vy=-300;C.vx=rnd(-30,30)}}
  else if(n===2){over('cat_10',.6);if(C.mode==='stand'){C.mode='jump';C.vy=-360}}
  else if(n<5){over('cat_08',.7);if(C.mode==='stand'){C.mode='jump';C.vy=-430}stars(C.x,C.y-hh*.8,4)}
  else{ // kombo besar: salto + konfeti kertas
   C.mode='jump';C.vy=-560;C.vr=C.face*13;over('cat_10',1.1);confetti45(C.x,C.y-hh*.6,26);meow(1.25+Math.min(.3,n*.03),.45,.07);C.combo=0;}
  if(n===3)meow(1.1,.3,.05);
  C.idleT=0;
 }

 function startAct(kind){
  C.act=kind;C.actT=0;
  if(kind==='peek'){C.mode='peek';C.pk={t:0,k:pick(['cat_13','cat_13','cat_14']),hold:rnd(1.6,2.4)};C.vx=0}
 }
 function pickIdle(){
  const r=Math.random();
  if(r<.24)startAct('wave');else if(r<.46)startAct('eat');else if(r<.66)startAct('peek');
  else if(r<.78&&cur==='play')startAct('point');else{C.act='nudge';C.actT=0;C.chaseT=T45}
  C.nextIdle=rnd(IDLE_MIN,IDLE_MAX);C.idleT=0}

 function batCheck(){
  if(B.held||T45-C.batT<.32||C.mode==='carried'||C.mode==='hang'||C.mode==='peek')return;
  const cx=C.x,cy=C.y-hh*.5,dx=B.x-cx,dy=B.y-cy;
  if(Math.abs(dx)<hh*.4+B.r&&Math.abs(dy)<hh*.5+B.r){
   const dir=dx>=0?1:-1;B.vx=dir*rnd(240,400)+C.vx*.4;B.vy=-rnd(380,560);B.vr=dir*rnd(6,13);C.batT=T45;B.chase=T45+4;
   squash(.4);pok(260+rnd(0,120));spawn(5,B.x,B.y,()=>({k:'dust',vx:rnd(-70,70),vy:rnd(-80,-10),m:.35,s:rnd(2,4)}));
   if(Math.random()<.3)over('cat_08',.5);C.idleT=0}}

 function stepCat(dt){
  const m=C.mode;
  // pegas squash
  C.svy+=(1-C.sy)*190*dt-C.svy*11*dt;C.sy+=C.svy*dt;C.sy=clamp(C.sy,.45,1.5);
  if(C.over&&T45>C.overUntil)C.over=null;
  if(m==='hang'){
   C.hangT+=dt;const t=C.hangT;
   C.rot=Math.sin(t*5)*.14*Math.max(0,1-t/1.7);
   if(t>1.35){C.mode='jump';C.y=-hh*.1+hh;C.vy=40;C.vx=0;C.rot=0;over('cat_08',.7);}
   return}
  if(m==='carried'){
   const g0=grab;if(g0&&g0.type==='cat'){
    const tx_=ptr.x,ty_=ptr.y;C.vx=(tx_-C.x)/Math.max(dt,.001);C.x+=(tx_-C.x)*Math.min(1,dt*26);C.y+=(ty_+hh-C.y)*Math.min(1,dt*26);
    const want=clamp(-C.vx*.0011,-.75,.75);C.vr+=(want-C.rot)*160*dt-C.vr*9*dt;C.rot+=C.vr*dt;
    if(Math.random()<dt*3)ptr.x+=0;
   }return}
  if(m==='peek'){
   const p=C.pk;p.t+=dt;const t=p.t,s1=.28,s2=.36,s3=p.hold,s4=.26,s5=.36,tot=s1+s2+s3+s4+s5;
   let vis=0;if(t>s1+s2&&t<s1+s2+s3)vis=1;else if(t>s1&&t<=s1+s2)vis=(t-s1)/s2;else if(t>=s1+s2+s3&&t<s1+s2+s3+s4)vis=1-(t-s1-s2-s3)/s4;
   C.pkVis=vis;
   if(t>=tot){C.pk=null;C.mode='stand';C.y=FL;squash(.3);C.act=null;over(C.pkAfter||null,.6);C.idleT=0}
   return}
  if(m==='jump'){
   C.vy+=1500*dt;C.y+=C.vy*dt;C.x+=C.vx*dt;C.rot+=C.vr*dt;
   const hw=hh*.38;if(C.x<hw){C.x=hw;C.vx=Math.abs(C.vx)*.5;squash(.2)}if(C.x>W-hw){C.x=W-hw;C.vx=-Math.abs(C.vx)*.5;squash(.2)}
   if(C.y<hh*.5&&C.vy<0){C.y=hh*.5;C.vy=Math.abs(C.vy)*.3}
   if(C.y>=FL&&C.vy>0){
    const imp=C.vy;C.y=FL;
    C.rot=((C.rot+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI;C.vr=0;
    squash(clamp(imp/900,.15,.95));dust(C.x,FL-2,Math.min(9,3+imp/150|0));thud(clamp(imp/5200,.04,.16));
    if(imp>420){C.vy=-imp*.3;C.vx*=.5}else{C.mode='stand';C.vy=0;C.vx=0;C.justLanded=T45;if(C.hungFall){C.hungFall=0;over('cat_07',1.3);meow(1.05,.35,.05)}}
   }
   if(Math.abs(C.rot)>.01&&C.y<FL){/* berputar saat di udara */}
   else{C.rot+=(0-C.rot)*Math.min(1,dt*14)}
   return}
  // ====== stand ======
  C.rot+=(0-C.rot)*Math.min(1,dt*10);
  const hw=hh*.38;
  let tgt=null,speed=235;
  // 1) bola yang sedang bergerak
  const bmoving=!B.held&&(Math.hypot(B.vx,B.vy)>55||T45<B.chase);
  if(bmoving&&C.act!=='peek'){tgt=B.x;C.idleT=0;
   // terkam bila bola rendah & dekat
   if(Math.abs(B.x-C.x)<hh*.95&&Math.abs(B.x-C.x)>hh*.38&&B.y>FL-hh*.7&&T45-C.batT>.5&&T45-C.pounceT>.7||0){C.pounceT=T45;C.mode='jump';C.vy=-480;C.vx=clamp((B.x-C.x)*2.6,-240,240);over('cat_08',.6);stretch(.5);C.face=B.x>C.x?1:-1;return}}
  // 2) mengikuti jari saat menahan di area game
  else if(ptr.down&&!grab&&cur==='play'){const side=ptr.x>C.x?-1:1;tgt=clamp(ptr.x+side*hh*1.05,hw,W-hw);if(Math.abs(ptr.x-C.x)<hh*1.0)tgt=C.x;C.idleT=0;speed=200}
  // 3) aksi idle
  else if(C.act==='nudge'){tgt=B.x-(B.x>C.x?1:-1)*hh*.28;C.idleT=0;if(T45-C.chaseT>5){C.act=null}}
  if(tgt!==null&&Math.abs(tgt-C.x)>7){const dir=tgt>C.x?1:-1,sp=Math.min(speed,Math.abs(tgt-C.x)*6+40);C.x+=dir*sp*dt;C.face=dir;C.running=true;C.vx=dir*sp}else{C.running=false;C.vx=0}
  C.x=clamp(C.x,hw,W-hw);C.y=FL;
  // aksi
  if(C.act==='wave'||C.act==='eat'||C.act==='point'){
   C.actT+=dt;const d=C.act==='eat'?3.2:C.act==='wave'?1.8:2.2;if(C.actT>d){C.act=null;C.idleT=0}
   if(C.act==='eat'&&Math.sin(C.actT*16)>.95)squash(.12);
   if(ptr.down&&!grab)C.act=null}
  if(!C.act&&!C.running&&!bmoving){C.idleT+=dt;if(C.idleT>C.nextIdle)pickIdle()}
  if(C.act==='nudge'&&!C.running){/* sudah dekat bola: batCheck akan memukul */C.actT+=dt;if(C.actT>1.2)C.act=null}
  batCheck();
 }

 function stepBall(dt){
  if(!B.held){
   B.vy+=1500*dt;B.x+=B.vx*dt;B.y+=B.vy*dt;B.rot+=B.vr*dt;
   if(B.x<B.r){B.x=B.r;B.vx=Math.abs(B.vx)*.6;B.vr*=.8}if(B.x>W-B.r){B.x=W-B.r;B.vx=-Math.abs(B.vx)*.6;B.vr*=.8}
   if(B.y<B.r){B.y=B.r;B.vy=Math.abs(B.vy)*.5}
   if(B.y>FL-B.r){B.y=FL-B.r;if(B.vy>160){pok(190+rnd(0,40),.05)}B.vy=-B.vy*.5;if(Math.abs(B.vy)<90)B.vy=0;B.vx*=.985;B.vr=B.vx/B.r*.9;if(Math.abs(B.vx)<8)B.vx=0}
   if(B.vy===0&&B.vx===0)B.restT+=dt;else B.restT=0}
  else{B.restT=0}
  if(!B.held&&!B.vx&&!B.vy)B.vr*=.9}

 // ----- partikel -----
 function stepParts(dt){
  for(const p of parts){p.t+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.g)p.vy+=p.g*dt;if(p.vr)p.rot+=p.vr*dt;if(p.k==='heart')p.vx*=.99;if(p.k==='dust'){p.vx*=.93;p.vy*=.93}}
  parts=parts.filter(p=>p.t<p.m&&p.y<H+30)}
 function drawParts(){
  for(const p of parts){
   const a=clamp(1-p.t/p.m,0,1),al=Math.min(1,a*2.2);g.save();g.translate(p.x,p.y);g.globalAlpha=al;
   if(p.k==='heart'){const s=p.s*(.7+.3*Math.min(1,p.t*6));g.rotate(p.rot+Math.sin(p.t*5)*.15);
    g.beginPath();g.moveTo(0,s*.9);g.bezierCurveTo(-s*1.5,-s*.1,-s*.8,-s*1.2,0,-s*.45);g.bezierCurveTo(s*.8,-s*1.2,s*1.5,-s*.1,0,s*.9);g.closePath();
    g.fillStyle='rgba(70,48,22,.2)';g.save();g.translate(1,1.8);g.fill();g.restore();g.fillStyle=p.col;g.fill();g.strokeStyle='#fffaf0';g.lineWidth=1.6;g.stroke()}
   else if(p.k==='conf'){g.rotate(p.rot);g.fillStyle='rgba(70,48,22,.18)';g.fillRect(-p.s+1,-p.s*.5+2,p.s*2,p.s);g.fillStyle=p.col;g.fillRect(-p.s,-p.s*.5,p.s*2,p.s)}
   else if(p.k==='star'){g.rotate(p.rot);g.beginPath();for(let i=0;i<8;i++){const r=i%2?p.s*.38:p.s;g[i?'lineTo':'moveTo'](Math.cos(i*Math.PI/4)*r,Math.sin(i*Math.PI/4)*r)}g.closePath();g.fillStyle=p.col;g.fill();g.strokeStyle='#fffaf0';g.lineWidth=1;g.stroke()}
   else{g.fillStyle='rgba(255,250,236,'+(.85*a)+')';g.strokeStyle='rgba(120,95,60,.25)';g.beginPath();g.arc(0,0,p.s*(1+p.t*2),0,7);g.fill();g.stroke()}
   g.restore()}}

 // ----- gambar kucing -----
 function poseNow(){
  const m=C.mode;
  if(m==='hang')return C.hangT>.8?'cat_17':'cat_16';
  if(m==='carried')return Math.abs(C.rot)>.35?'cat_19':'cat_17';
  if(C.over)return C.over;
  if(m==='jump')return 'cat_08';
  if(grab&&grab.type==='cat'&&grab.pet)return 'cat_10';
  if(C.act==='wave')return 'cat_07';
  if(C.act==='eat')return 'cat_01';
  if(C.act==='point'){return ptr.y<H*.4?'cat_04':(ptr.x>C.x?'cat_02':'cat_03')}
  if(C.running)return C.face>0?'cat_05':'cat_06';
  return 'cat_09'}
 function drawSprite(k,cx,by,h,o){
  const st=sticker(k);if(!st)return;const sc=h/st.nh,w=st.w*sc,hgt=st.h*sc,pad=st.pad*sc;
  const flip=o.flip?-1:1;
  g.save();
  if(o.top){g.translate(cx,by);g.rotate(o.rot||0);g.scale(flip*(o.sx||1),o.sy||1);
   g.globalAlpha=.26;g.drawImage(st.sh,-w/2+3,-pad+4,w,hgt);g.globalAlpha=1;g.drawImage(st.cv,-w/2,-pad,w,hgt)}
  else{g.translate(cx,by);g.scale(flip*(o.sx||1),o.sy||1);g.translate(0,-h/2);g.rotate(o.rot||0);
   g.globalAlpha=.26;g.drawImage(st.sh,-w/2+3,-h/2-pad+4,w,hgt);g.globalAlpha=1;g.drawImage(st.cv,-w/2,-h/2-pad,w,hgt)}
  g.restore()}
 function floorShadow(cx,rx,air){
  g.save();g.globalAlpha=.2*(1-air*.7);g.fillStyle='rgb(70,48,22)';g.beginPath();g.ellipse(cx,FL-1,rx*(1-air*.4),4.5,0,0,7);g.fill();g.restore()}
 function drawCat(){if(cur==='play')return; /* v56: saat main hanya ada satu kucing (v54) */
  const m=C.mode,sx=1+(1-C.sy)*.85,sy=C.sy;
  const breathe=(m==='stand'&&!C.running&&!C.over)?1+Math.sin(T45*2.6)*.012:1;
  if(m==='hang'){
   const k=poseNow(),t=C.hangT,topY=-hh+ease(t/.5)*(hh*.98);
   drawSprite(k,C.x,topY,hh,{top:1,rot:C.rot,sx:1,sy:1,flip:C.face<0});return}
  if(m==='carried'){drawSprite(poseNow(),C.x,C.y-hh,hh,{top:1,rot:C.rot,sx:1,sy:1,flip:C.face<0});return}
  if(m==='peek'&&C.pk){
   const p=C.pk,t=p.t,s1=.28,s2=.36,s3=p.hold,s4=.26,s5=.36;g.save();g.beginPath();g.rect(0,0,W,H);g.clip();
   const full=(off)=>{drawSprite('cat_09',C.x,FL+off,hh,{sx:1,sy:1,flip:C.face<0})};
   const half=(off,k)=>{const hHalf=hh*1.22;drawSprite(k,C.x,FL+off,hHalf,{sx:1,sy:1,flip:false})};
   const k=p.k;
   if(t<s1)full(hh*1.2*easeIn(t/s1));
   else if(t<s1+s2)half(hh*1.25*(1-backOut((t-s1)/s2)),k);
   else if(t<s1+s2+s3){const sw=Math.sin((t-s1-s2)*7)*3;half(0,k);void sw}
   else if(t<s1+s2+s3+s4)half(hh*1.25*easeIn((t-s1-s2-s3)/s4),k);
   else full(hh*1.2*(1-backOut((t-s1-s2-s3-s4)/s5)));
   g.restore();return}
  const air=clamp((FL-C.y)/(H*.5),0,1);
  floorShadow(C.x,hh*.36,air);
  drawSprite(poseNow(),C.x,C.y+(C.running?-Math.abs(Math.sin(T45*17))*5:0),hh*breathe,{rot:C.rot,sx,sy,flip:C.face<0});
  if(C.sweatT>T45){const q=(C.sweatT-T45);g.save();g.globalAlpha=Math.min(1,q*2);g.fillStyle='#bcd6e6';g.strokeStyle='#fffaf0';g.lineWidth=1.4;const sxp=C.x+hh*.3,syp=C.y-hh*.95+(1-q)*8;g.beginPath();g.moveTo(sxp,syp-6);g.quadraticCurveTo(sxp+5,syp+1,sxp,syp+5);g.quadraticCurveTo(sxp-5,syp+1,sxp,syp-6);g.fill();g.stroke();g.restore()}
 }
 function drawBall(){if(typeof cur!=='undefined'&&cur==='play')return;
  if(C.mode==='hang'&&C.hangT<1)return;
  const r=B.r;g.save();
  g.fillStyle='rgba(70,48,22,.2)';g.beginPath();g.ellipse(B.x,FL-1,r*.95*(1-clamp((FL-B.y)/H,0,.5)*.6),3.4,0,0,7);g.fill();
  g.translate(B.x,B.y);g.rotate(B.rot);
  const n=B.seed.length;g.beginPath();for(let i=0;i<n;i++){const a=i/n*6.2832,rad=r*B.seed[i];g[i?'lineTo':'moveTo'](Math.cos(a)*rad,Math.sin(a)*rad)}g.closePath();
  g.save();g.translate(1.5,2.5);g.fillStyle='rgba(70,48,22,.28)';g.fill();g.restore();
  const gr=g.createRadialGradient(-r*.3,-r*.35,r*.1,0,0,r*1.1);gr.addColorStop(0,'#fffdf4');gr.addColorStop(1,'#ddd3bd');g.fillStyle=gr;g.fill();
  g.strokeStyle='rgba(110,90,58,.55)';g.lineWidth=1.1;g.stroke();
  g.strokeStyle='rgba(120,98,64,.4)';g.lineWidth=.9;g.beginPath();
  g.moveTo(-r*.7,-r*.1);g.lineTo(-r*.1,-r*.45);g.lineTo(r*.5,-r*.3);g.moveTo(-r*.3,r*.5);g.lineTo(r*.05,r*.05);g.lineTo(r*.6,r*.25);g.moveTo(-r*.1,-r*.45);g.lineTo(-r*.05,r*.05);g.stroke();
  g.restore()}

 // ----- input -----
 const inGame=()=>cur==='play'||cur==='nav';
 addEventListener('pointerdown',e=>{
  if(!inGame()||grab)return;
  const p=pos(e);ptr.x=p.x;ptr.y=p.y;ptr.down=true;ptr.lx=p.x;ptr.ly=p.y;
  if(hitBall(p.x,p.y)&&!(hitCat(p.x,p.y)&&C.mode==='carried')){
   grab={type:'ball',id:e.pointerId,x0:p.x,y0:p.y,t0:T45,vx:0,vy:0,lx:p.x,ly:p.y,lt:T45};B.held=true;B.vx=B.vy=0;B.chase=0;pok(420,.06);
   e.stopImmediatePropagation();e.preventDefault();return}
  if(hitCat(p.x,p.y)){
   grab={type:'cat',id:e.pointerId,x0:p.x,y0:p.y,t0:T45,moved:false,pet:false,vx:0,vy:0,lx:p.x,ly:p.y,lt:T45};
   C.idleT=0;C.act=null;
   e.stopImmediatePropagation();e.preventDefault();return}
 },true);
 addEventListener('pointermove',e=>{
  const p=pos(e);ptr.x=p.x;ptr.y=p.y;ptr.lastMove=T45;
  if(!grab||e.pointerId!==grab.id)return;
  const dt=Math.max(.001,T45-grab.lt);grab.vx=grab.vx*.6+((p.x-grab.lx)/dt)*.4;grab.vy=grab.vy*.6+((p.y-grab.ly)/dt)*.4;grab.lx=p.x;grab.ly=p.y;grab.lt=T45;
  if(grab.type==='ball'){B.x=clamp(p.x,B.r,W-B.r);B.y=clamp(p.y,B.r,FL-B.r)}
  else if(grab.type==='cat'){
   const d=Math.hypot(p.x-grab.x0,p.y-grab.y0);
   if(!grab.moved&&d>(grab.pet?26:11)){
    if(grab.pet){/* gosok = tetap mengelus */}
    else{grab.moved=true;stopPet();C.mode='carried';C.pk=null;C.vr=0;C.rot=0;C.face=p.x>C.x?1:-1;meow(1.2,.28,.05);C.svy=0;C.sy=1}}
   if(!grab.moved&&grab.pet)grab.petMoves=(grab.petMoves||0)+1;
  }
  e.stopImmediatePropagation();e.preventDefault()
 },true);
 function stopPet(){purrOff();if(grab&&grab.pet)grab.pet=false}
 const upH=e=>{
  ptr.down=false;
  if(!grab||(e&&e.pointerId!==undefined&&e.pointerId!==grab.id))return;
  const gb=grab;grab=null;purrOff();
  if(gb.type==='ball'){B.held=false;B.vx=clamp(gb.vx,-1100,1100);B.vy=clamp(gb.vy,-1100,1100);B.vr=B.vx/B.r*.6;B.chase=T45+3.5;C.idleT=0;if(Math.hypot(B.vx,B.vy)>200)pok(520,.07);}
  else if(gb.type==='cat'){
   if(C.mode==='carried'){
    C.mode='jump';C.vx=clamp(gb.vx,-900,900);C.vy=clamp(gb.vy,-900,900);C.vr=clamp(C.vx*.012,-14,14)*(Math.abs(C.vx)>380?1:0);C.hungFall=0;
    over('cat_08',2);C.y=Math.min(C.y,FL);C.rot=0;
    if(Math.abs(C.vx)>380){meow(1.3,.4,.06)}else stretch(.3)}
   else if(!gb.pet&&T45-gb.t0<.4)tap();
   else if(gb.pet){C.over=null;over('cat_08',.5);squash(.25)}
  }
  if(e&&e.stopImmediatePropagation){e.stopImmediatePropagation()}
 };
 addEventListener('pointerup',upH,true);addEventListener('pointercancel',upH,true);

 // menahan = mengelus (diperiksa tiap frame)
 function petCheck(dt){
  if(!grab||grab.type!=='cat'||grab.moved||C.mode==='carried')return;
  if(!grab.pet&&T45-grab.t0>.32&&C.mode!=='peek'){grab.pet=true;purrOn();meow(.95,.28,.04);C.mode=C.mode==='jump'?'jump':'stand'}
  if(grab.pet){C.petT+=dt;C.heartT-=dt;C.over='cat_10';C.overUntil=T45+.15;C.sy=1+Math.sin(T45*20)*.035;if(C.heartT<=0){hearts(C.x+rnd(-hh*.25,hh*.25),C.y-hh*.95,1);C.heartT=.42}}
  else C.petT=0}

 // ----- reaksi terhadap game -----
 const sl0=startLevel;startLevel=function(){const r=sl0.apply(this,arguments);try{if(cur==='play'){enter();C.hungFall=1}}catch(e){warn('sl',e)}return r};
 if(typeof win==='function'){const w0=win;win=function(){const r=w0.apply(this,arguments);try{C.act=null;C.over='cat_10';C.overUntil=T45+3;if(C.mode==='stand'){C.mode='jump';C.vy=-520}confetti45(C.x,C.y-hh*.8,30);meow(1.25,.45,.07);C.celeb=T45+3}catch(e){warn('win',e)}return r}}
 if(typeof fail==='function'){const f0=fail;fail=function(){const r=f0.apply(this,arguments);try{if(C.mode==='stand'&&!grab){C.act=null;C.pk={t:0,k:'cat_15',hold:1.1};C.mode='peek';C.pkAfter=null;C.sweatT=T45+1.4;meow(.8,.3,.04)}}catch(e){warn('fail',e)}return r}}
 let lastPuff=0;
 {const p0=puff;puff=function(){const r=p0.apply(this,arguments);try{if(cur==='play'&&T45-lastPuff>1.1&&C.mode==='stand'&&!grab&&!C.act){lastPuff=T45;over('cat_08',.6);C.mode='jump';C.vy=-380;stars(C.x,C.y-hh,4);if(Math.random()<.35)meow(1.15,.3,.04)}}catch(e){warn('puff',e)}return r}}

 // ----- loop -----
 let booted=false,lastW=0,lastH=0,lastCur='';
 function step(dt){
  if(W!==lastW||H!==lastH){lastW=W;lastH=H;const wasFL=FL;layout();if(C.mode==='stand'||C.mode==='jump'){C.y=Math.min(C.y,FL);C.x=clamp(C.x,hh*.4,W-hh*.4)}B.x=clamp(B.x,B.r,W-B.r);B.y=Math.min(B.y,FL-B.r);void wasFL}
  if(!booted){booted=true;enter()}
  if(cur!==lastCur){if(cur==='nav'&&lastCur==='play'){enter()}lastCur=cur}
  T45+=dt;
  if(done&&!C.wasDone){C.wasDone=true}if(!done)C.wasDone=false;
  if(done&&C.celeb&&T45<C.celeb&&C.mode==='stand'){C.mode='jump';C.vy=-480;C.vx=rnd(-60,60);C.over=Math.random()<.5?'cat_08':'cat_10';C.overUntil=T45+.8;if(Math.random()<.4)confetti45(C.x,C.y-hh*.7,10)}
  petCheck(dt);stepCat(dt);stepBall(dt);stepParts(dt)}
 const fr=frame;
 frame=function(t){
  fr(t);
  if(!inGame())return;
  try{const now=performance.now()/1000,dt=Math.min(.05,last?now-last:0);last=now;
   g.save();g.setTransform(S,0,0,S,ox,oy);
   step(dt);drawBall();drawCat();drawParts();
   g.restore()}catch(e){try{g.restore()}catch(_){}warn('frame',e)}};

 window.CAT45_API={C,B,tap,enter,get ptr(){return ptr},get parts(){return parts.length}};
 console.log('EDUCATCHGAMES v45 kertas + kucing interaktif siap');
})();
