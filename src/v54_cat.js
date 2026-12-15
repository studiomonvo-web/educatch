// ===== v54: KUCING PENDAMPING — karakter nyata yang ikut main di SEMUA level & eksperimen =====
// Satu aktor di koordinat stage. Bekerja lewat sentuhan pemain + event game (puff/fail/win), jadi berlaku untuk semua modul.
//  - masuk berlari di awal level, melambai, lalu mengucapkan tips lewat gelembung yang menempel padanya
//  - saat jari menyentuh/menyeret: berlari mendampingi jari & menunjuk ke benda yang disentuh
//  - saat ada kemajuan (puff): lari ke lokasinya lalu loncat senang
//  - saat salah: geleng + keringat, memberi petunjuk; saat menang: loncat tinggi + "tada" di dekat panel
//  - diam terlalu lama: menunjuk ke area main dan membacakan instruksi level
(()=>{
 const NAMES={stand:'cat2/stand',wave:'v37/cat_07',runR:'v37/cat_05',runL:'v37/cat_06',pointR:'v37/cat_02',pointL:'v37/cat_03',up:'v37/cat_04',
  cheer:'v37/cat_08',tada:'v37/cat_10',hold:'cat2/hold',jump:'cat2/jump',walk:'v37/cat_09'};
 const IM={};for(const k in NAMES){const i=new Image();i.src='assets/'+NAMES[k]+'.webp';IM[k]=i}
 const C={x:-80,y:0,vx:0,vy:0,tx:0,ty:0,pose:'stand',face:1,hop:0,jumpT:-9,mood:'idle',moodT:0,say:'',sayT:0,sayDur:0,
  down:false,px:0,py:0,lastTouch:0,start:0,idleSaid:0,cheerT:-9,failT:-9,run:0};
 window.CAT54=C;
 const now=()=>performance.now()/1000;
 const home=()=>{const m=typeof L!=='undefined'&&L&&M[L.m];if(m&&m.catHome){const h=m.catHome();if(h)return h}return{x:(C.px>W*.55?64:W-64),y:H-8}};
 const clampX=x=>Math.max(34,Math.min(W-34,x)),clampY=y=>Math.max(120,Math.min(H-4,y));
 const hAt=()=>{const m=typeof L!=='undefined'&&L&&M[L.m];return m&&m.catH?m.catH:Math.max(78,Math.min(120,H*.24))};

 function sayIt(t,dur){C.say=String(t||'');C.sayT=now();C.sayDur=dur||5}
 window.catSay=sayIt;

 // pointer: konversi ke koordinat stage (tanpa menahan event game)
 const P=e=>({x:(e.clientX*dpr-ox)/S,y:(e.clientY*dpr-oy)/S});
 cv.addEventListener('pointerdown',e=>{if(cur!=='play')return;const p=P(e);C.down=true;C.px=p.x;C.py=p.y;C.lastTouch=now();C.idleSaid=0},{capture:true,passive:true});
 cv.addEventListener('pointermove',e=>{if(cur!=='play'||!C.down)return;const p=P(e);C.px=p.x;C.py=p.y;C.lastTouch=now()},{capture:true,passive:true});
 const upH=()=>{C.down=false;C.lastTouch=now()};
 cv.addEventListener('pointerup',upH,{capture:true,passive:true});cv.addEventListener('pointercancel',upH,{capture:true,passive:true});

 // kucing-kucing lama (maskot v17/v24/v37/v45 dst.) disembunyikan saat bermain: hanya ada SATU kucing
 {const d0=CanvasRenderingContext2D.prototype.drawImage;CanvasRenderingContext2D.prototype.drawImage=function(im,...a){
   if(cur==='play'&&!window.__C54&&im&&((im.src&&/\/(v37\/cat_|cat2\/)/.test(im.src))||(im.tagName==='CANVAS'&&im.width===192&&im.height===314)))return;return d0.call(this,im,...a)}}
 // ---- event game ----
 {const p0=puff,tl=now;let lastP=-9;
  puff=function(x,y){p0.apply(this,arguments);if(cur!=='play'||done)return;const n=now();if(n-lastP<.9)return;lastP=n;
   C.tx=clampX(x+(x>W/2?-70:70));C.ty=clampY(y+60);C.mood='cheerGo';C.moodT=n}}
 {const f0=fail;fail=function(){f0.apply(this,arguments);if(cur!=='play'||done)return;const n=now();if(n-C.start<2.3)return;C.failT=n;C.mood='fail';C.moodT=n;
   const H3=['Ups! Coba lagi ya!','Hampir! Aku bantu lihat…','Tenang, kita coba bareng!'];sayIt(H3[(Math.random()*3)|0],3.6)}}
 {const w0=win;win=function(){w0.apply(this,arguments);if(cur!=='play')return;C.mood='win';C.moodT=now();C.cheerT=now();
   C.tx=clampX(W*.16);C.ty=H-6;sayIt('Yeay! Kamu hebat!'+((L.insight&&!/^Pelan-pelan/i.test(L.insight))?' '+String(L.insight).trim():''),4)}}
 {const sd=startLevel;startLevel=function(){sd.apply(this,arguments);if(!L)return;
   C.start=now();C.mood='enter';C.moodT=C.start;C.x=-60;C.y=H-8;C.down=false;C.px=W*.8;C.py=H*.5;C.idleSaid=0;C.lastTouch=C.start;
   const h=home();C.tx=h.x;C.ty=h.y;C.vx=C.vy=0;
   let tip=(window.CAT54_TIP&&window.CAT54_TIP())||'';
   if(!tip)tip=String(L.insight||'').trim();
   C.pendingTip=tip&&!/^Pelan-pelan/.test(tip)?tip:String(L.p||'Ayo coba!');C.tipAt=C.start+2.6}}
 try{catPeek=function(){}}catch(e){}
 try{const dc=drawCat;drawCat=function(){if(cur==='play')return;return dc.apply(this,arguments)}}catch(e){console.warn('drawCat',e)}

 // ---- logika gerak ----
 function think(dt){
  const n=now(),age=n-C.moodT;
  if(C.tipAt&&n>=C.tipAt&&typeof fails!=='undefined'&&fails>=2){const t=C.pendingTip;C.tipAt=0;if(t)sayIt(t,3.5)}
  let gx=C.tx,gy=C.ty,speed=5.2;
  if(C.mood==='enter'){const h=home();gx=h.x;gy=h.y;speed=3.4;if(Math.abs(C.x-gx)<8&&n-C.start>.9){C.mood='idle';C.moodT=n;C.pose='wave';C.jumpT=n}}
  else if(C.mood==='win'){gx=clampX(W*.14);gy=H-6;speed=6}
  else if(C.mood==='cheerGo'){speed=7;if(Math.hypot(C.x-gx,C.y-gy)<26||age>1.3){C.mood='idle';C.moodT=n;C.jumpT=n;C.cheerT=n}}
  else if(C.mood==='fail'){gx=C.x;gy=C.y;if(age>1.6){C.mood='idle';C.moodT=n}}
  else if(C.down){ // dampingi jari: berdiri di sisi jari yang ada ruang, menunjuk ke jari
   const side=C.px>W/2?-1:1;gx=clampX(C.px+side*78);gy=clampY(C.py+54);const mm=M[L.m];if(mm&&mm.catHome){gx=Math.min(gx,540);gy=Math.max(gy,H-40)}speed=8;C.face=-side;C.mood='assist'}
  else{
   if(C.mood==='assist'&&n-C.lastTouch>1.4){C.mood='idle';C.moodT=n}
   if(C.mood==='idle'||C.mood==='assist'){const h=home();gx=h.x;gy=h.y;speed=3.2}
   // diam lama -> menunjuk & membacakan instruksi
   if(!done&&n-C.lastTouch>7&&n-C.idleSaid>9&&n-C.start>4){C.idleSaid=n;sayIt(String(L&&L.p||'Ayo sentuh layarnya!').replace(/!*$/,'!'),5);C.jumpT=n}
  }
  const k=Math.min(1,dt*speed),ox0=C.x,oy0=C.y;
  C.x+=(gx-C.x)*k;C.y+=(gy-C.y)*k;C.vx=(C.x-ox0)/Math.max(dt,.001);C.vy=(C.y-oy0)/Math.max(dt,.001);
  C.run=Math.min(1,Math.hypot(C.vx,C.vy)/160);
  if(C.mood!=='assist'&&Math.abs(C.vx)>20)C.face=C.vx>0?1:-1;
  else if(C.mood==='idle'&&C.run<.1){C.face=(C.px>C.x)?1:-1}
  // pilih pose
  let pose='stand';const jt=n-C.jumpT,ct=n-C.cheerT;
  if(C.mood==='win')pose=C.run>.4?'jump':(Math.floor(n*3)%2?'cheer':'tada');
  else if(ct<1.1)pose=Math.floor(ct*6)%2?'cheer':'jump';
  else if(C.mood==='fail')pose='stand';
  else if(C.mood==='assist'||(C.mood==='idle'&&n-C.lastTouch<.9&&C.px))pose=C.face>0?'pointR':'pointL';
  else if(C.run>.35)pose=C.face>0?'runR':'runL';
  else if(jt<1.4)pose='wave';
  else if(C.sayT&&n-C.sayT<C.sayDur&&Math.floor(n*1.2)%4===0)pose='up';
  C.pose=pose}

 function draw54(){
  const n=now(),h=hAt(),im=IM[C.pose]&&IM[C.pose].naturalWidth?IM[C.pose]:IM.stand;if(!im.naturalWidth)return;
  const w=h*im.naturalWidth/im.naturalHeight;
  const hop=Math.abs(Math.sin(n*13))*10*C.run+(()=>{const j=n-C.jumpT;return j>0&&j<.7?Math.sin(j/.7*Math.PI)*34:0})()+(C.mood==='win'?Math.abs(Math.sin(n*7))*22:0);
  const breathe=1+Math.sin(n*2.4)*.012,tilt=(C.mood==='fail'?Math.sin((n-C.failT)*26)*.12*Math.max(0,1-(n-C.failT)/1.5):0)+C.vx*.00035;
  g.save();g.setTransform(S,0,0,S,ox,oy);
  // bayangan
  g.fillStyle='rgba(60,40,20,.16)';g.beginPath();g.ellipse(C.x,C.y+2,w*.36*(1-hop/160),6,0,0,7);g.fill();
  g.translate(C.x,C.y-hop);g.rotate(tilt);
  const flip=(C.pose==='stand'||C.pose==='wave'||C.pose==='cheer'||C.pose==='tada'||C.pose==='jump'||C.pose==='up')?C.face:1; // pose lari/tunjuk sudah berarah
  g.scale(flip*breathe,breathe*(1+(C.run>.35?Math.sin(n*13)*.03:0)));
  window.__C54=true;g.drawImage(im,-w/2,-h,w,h);window.__C54=false;
  g.restore();
  // keringat saat salah
  if(C.mood==='fail'){g.save();g.setTransform(S,0,0,S,ox,oy);const t=n-C.failT;g.globalAlpha=Math.max(0,1-t/1.5);g.fillStyle='#6ec6ff';g.strokeStyle='#2b6a9a';g.lineWidth=1.5;
   g.beginPath();g.moveTo(C.x+w*.3,C.y-h*.92+t*10);g.quadraticCurveTo(C.x+w*.4,C.y-h*.82+t*10,C.x+w*.3,C.y-h*.76+t*10);g.quadraticCurveTo(C.x+w*.2,C.y-h*.82+t*10,C.x+w*.3,C.y-h*.92+t*10);g.fill();g.stroke();g.restore()}
  // gelembung menempel pada kucing
  const sa=n-C.sayT;
  if(C.say&&sa<C.sayDur&&!done||(C.say&&C.mood==='win'&&sa<C.sayDur)){
   const vis=Math.min(1,sa/.25)*Math.min(1,(C.sayDur-sa)/.35),k=Math.min(S,cv.width/820)||1;
   g.save();g.setTransform(1,0,0,1,0,0);g.globalAlpha=vis;
   const fs=15*k;g.font='700 '+fs+'px x';
   const lines=(s=>{const o=[];let l='';for(const t of s.split(/\s+/)){const m=l?l+' '+t:t;if(g.measureText(m).width>Math.min(cv.width*.42,210*k)&&l){o.push(l);l=t}else l=m}if(l)o.push(l);return o})(C.say).slice(0,3);
   let bw=0;lines.forEach(l=>bw=Math.max(bw,g.measureText(l).width));bw+=28*k;const bh=lines.length*fs*1.3+16*k;
   const hx=ox+C.x*S,hy=oy+(C.y-hop-h*.98)*S;let bx=hx-bw/2+(C.face>0?bw*.18:-bw*.18),by=hy-bh-14*k-(1-vis)*10*k;
   bx=Math.max(8*k,Math.min(cv.width-bw-8*k,bx));by=Math.max(8*k,by);
    g.fillStyle='rgba(0,0,0,.14)';g.beginPath();g.roundRect(bx+1*k,by+4*k,bw,bh,Math.min(33*k,bh/2));g.fill();
    g.fillStyle='#fff';g.beginPath();g.roundRect(bx,by,bw,bh,Math.min(33*k,bh/2));g.fill();
   const tx0=Math.max(bx+16*k,Math.min(bx+bw-16*k,hx));g.beginPath();g.moveTo(tx0-9*k,by+bh-1);g.lineTo(tx0+2*k,by+bh+13*k);g.lineTo(tx0+10*k,by+bh-1);g.closePath();g.fill();
   g.fillStyle='#fff';g.fillRect(tx0-8*k,by+bh-4*k,17*k,5*k);
    g.fillStyle='#2B2D42';g.textAlign='center';g.textBaseline='middle';g.font='700 '+fs+'px x';
   lines.forEach((l,i)=>g.fillText(l,bx+bw/2,by+8*k+fs*.65+i*fs*1.3));
   g.restore()}
 }

 // matikan gelembung & kucing pojok lama dari v53 (kucing kini bicara sendiri)
 {const f0=frame;let last=now();
  frame=function(t){f0(t);if(cur!=='play'||!L)return;if(M[L.m]&&M[L.m].noCat){last=now();return}try{const n=now(),dt=Math.min(.05,n-last);last=n;think(dt);draw54()}catch(e){console.error('v54 cat',e)}}}
 // v53 tip lama dipindah ke kucing
 if(window.__P53){window.__P53.mute=true}
})();
