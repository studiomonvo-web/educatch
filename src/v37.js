// v37 — Kucing pendamping cat-first di SEMUA permainan, tanpa mengganti materi.
// v36 (9 tugas acak: lap kaca, palu, tirai, dsb.) dicabut dari build; semua modul
// materi asli (susun kata, campur warna, linimasa, neraca persamaan, biner, dll.) kembali.
// Kucing memakai 20 pose (assets/v37/cat_01..20.webp) dan bereaksi ke aksi pemain:
// mulai = melambai, menyeret = lari/pegang mengikuti jari, diam = menunjuk,
// salah = malu + bergoyang, benar = lompat/tada + kucing gantung bersorak.
(()=>{
 const A='assets/v37/';
 const P={};for(let i=1;i<=20;i++){const k='cat_'+String(i).padStart(2,'0');const im=new Image();im.src=A+k+'.webp';P[k]=im}
 const F={hold:'cat_01',pointR:'cat_02',pointL:'cat_03',pointUp:'cat_04',runR:'cat_05',runL:'cat_06',wave:'cat_07',jump:'cat_08',stand:'cat_09',tada:'cat_10'};
 const ok=i=>i&&i.complete&&i.naturalWidth>0;
 const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
 const c={x:764,tx:764,pose:'wave',until:1.4,t:0,last:0,down:false,px:400,py:225,vx:0,lp:0,shake:0,wasDone:false,nextIdle:12};
 const say=(p,d)=>{c.pose=p;c.until=c.t+d};
 const peek=(e,k,d,pri)=>{try{catPeek(e,k,d,pri)}catch(_){}};
 const toStage=e=>{try{const p=pos(e);return{x:p.x,y:p.y}}catch(_){return null}};
 addEventListener('pointerdown',e=>{if(typeof cur==='undefined'||cur!=='play')return;const p=toStage(e);if(!p)return;c.down=true;c.px=p.x;c.py=p.y;c.vx=0;c.lp=c.t},true);
 addEventListener('pointermove',e=>{if(typeof cur==='undefined'||cur!=='play'||!c.down)return;const p=toStage(e);if(!p)return;c.vx=c.vx*.6+(p.x-c.px)*.4;c.px=p.x;c.py=p.y;c.lp=c.t},true);
 const upH=()=>{c.down=false;c.vx=0};addEventListener('pointerup',upH,true);addEventListener('pointercancel',upH,true);

 function draw(){
   const now=performance.now()/1000,dt=Math.min(.05,c.last?now-c.last:0);c.last=now;c.t+=dt;
   try{cidle=Math.max(cidle,5)}catch(_){} // kucing acak bawaan dimatikan; kucing tampil saat ada alasan
   if(done&&!c.wasDone){c.wasDone=true;say('tada',1)}
   if(!done)c.wasDone=false;
   if(c.shake>0)c.shake-=dt;
   // posisi: berdiri di pojok kanan bawah (area pasir); pindah ke pojok kiri kalau jari main di pojok itu
   const H0=450;let pose=c.pose;const R=764,Lx=40;
   if(c.px>660&&c.py>320)c.tx=Lx;else if(c.px<140&&c.py>320)c.tx=R;else if(c.tx!==Lx&&c.tx!==R)c.tx=R;
   const step=(c.tx-c.x)*Math.min(1,dt*5);c.x+=step;
   if(c.t>c.until){
     if(done)pose=(Math.floor(c.t*1.6)%2)?'tada':'jump';
     else if(Math.abs(step)>.8)pose=step>0?'runR':'runL';
     else if(c.down&&Math.abs(c.vx)>2)pose=c.vx>0?'runR':'runL';
     else if(c.down)pose='hold';
     else if(c.t-c.lp>4)pose=c.py<220?'pointUp':(c.x>400?'pointL':'pointR');
     else pose='stand';
   }
   if(!done&&!c.down&&c.t-c.lp>c.nextIdle){peek('t',['g_peek','g_wave','g_eat'][Math.floor(c.t)%3],3,2);c.nextIdle+=14}
   const im=P[F[pose]]||P.cat_09;if(window.CAT45){storyThrow(dt);return}if(!ok(im))return;
   const h=pose==='jump'||pose==='tada'?112:104,w=h*im.naturalWidth/im.naturalHeight;
   const bob=Math.sin(c.t*3)*2+(pose==='jump'?-Math.abs(Math.sin(c.t*9))*10:0);
   const sh=c.shake>0?Math.sin(c.t*60)*5*c.shake:0;
   g.save();g.globalAlpha=0;g.fillStyle='#061d3d';g.beginPath();g.ellipse(c.x+sh,H0-2,w*.42,7,0,0,7);g.fill();g.globalAlpha=1;g.drawImage(im,c.x-w/2+sh,H0+6-h+bob,w,h);g.restore();storyThrow(dt);
 }

	// ---------- latar baru (pola alat lab biru) untuk menu & semua game ----------
	const BG=new Image();BG.src='assets/bg_lab.jpg';
	try{npBack=function(){g.save();g.setTransform(1,0,0,1,0,0);const cw=cv.width,ch=cv.height;g.fillStyle='#0d4d93';g.fillRect(0,0,cw,ch);
	  if(ok(BG)){const k=Math.max(cw/BG.naturalWidth,ch/BG.naturalHeight),dw=BG.naturalWidth*k,dh=BG.naturalHeight*k;g.globalAlpha=.68;g.drawImage(BG,(cw-dw)/2,(ch-dh)/2,dw,dh);g.globalAlpha=1}g.restore()}}catch(_){}

 // ---------- percakapan: kucing menangkap kartu lalu melemparnya satu per satu ----------
 const SQ={q:[],cur:null,res:new Set()};
 const isStory=()=>typeof story24!=='undefined'&&typeof cur!=='undefined'&&cur==='play'&&L&&L.m==='lab'&&L.X&&L.X.k==='story';
 const CC=['#ff8fa3','#ffd166','#6ec6a1','#74b9ff','#b794f6'];
 const lay=()=>{const w=ST24.s[1],aw=Math.min(82,730/w.length);return{w,aw,ax:W/2-w.length*aw/2,cols:5,bw:138,bx:W/2-5*138/2}};
 const busy=()=>SQ.q.length>0||!!SQ.cur;
 if(typeof story24!=='undefined'){
  const i0=story24.init;story24.init=function(){i0.apply(this,arguments);SQ.q=[];SQ.cur=null;SQ.res=new Set()};
  story24.draw=function(){
    const s=ST24.s,{w,aw,ax,cols,bw,bx}=lay();
    hdr24(s[0],L.t||'');tx('KETUK KARTU, KUCING YANG MELEMPAR',W/2,164,12,'#ffffffaa');
    w.forEach((_,i)=>{const x=ax+i*aw;rr(x+2,182,aw-4,44,9,'#ffffff22',null);
      if(i<ST24.picked.length){rr(x+2,182,aw-4,44,9,'#7dff9a55',null);tx(w[ST24.picked[i]],x+aw/2,204,aw<70?13:16,'#fff')}});
    w.forEach((word,i)=>{const r=Math.floor(i/cols),cc=i%cols,x=bx+cc*bw,y=248+r*54,used=ST24.picked.includes(i)||SQ.res.has(i);
      rr(x+3,y,bw-6,44,9,used?'#ffffff22':CC[i%5],null);tx(word,x+bw/2,y+22,15,used?'#ffffff77':'#20233a')});
    rr(W/2+96,368,96,34,10,'#ffffff33',null);tx('HAPUS',W/2+144,385,13,'#fff');
    rr(W/2+204,368,96,34,10,busy()?'#3ecf7222':'#3ecf7255',null);tx('CEK',W/2+252,385,13,'#fff');
    if(ST24.tries>=2)tx('Petunjuk: awali dengan "'+w[0]+'"',W/2,356,12,'#ffe27a');
    if(done){tx(s[2],W/2,414,15,'#7dff9a');tx(s[3],W/2,434,12,'#ffffffbb')}
  };
  story24.down=function(p){
    if(done)return;const {w,aw,ax,cols,bw,bx}=lay();
    for(let i=0;i<w.length;i++){const r=Math.floor(i/cols),cc=i%cols,x=bx+cc*bw,y=248+r*54;
      if(hit24(p,x+3,y,bw-6,44)&&!ST24.picked.includes(i)&&!SQ.res.has(i)){SQ.res.add(i);SQ.q.push({i,fx:x+bw/2,fy:y+22});tap24();return}}
    if(!busy())for(let k=0;k<ST24.picked.length;k++)if(hit24(p,ax+k*aw+2,182,aw-4,44)){ST24.picked.splice(k,1);tone(280,.07,'triangle',.1);return}
    if(hit24(p,W/2+96,368,96,34)){ST24.picked=[];SQ.q=[];SQ.cur=null;SQ.res=new Set();tone(280,.07,'triangle',.1);return}
    if(hit24(p,W/2+204,368,96,34)&&!busy()){
      if(ST24.picked.map(i=>w[i]).join(' ')===w.join(' ')){try{say0(ST24.s[2]+'  '+ST24.s[3],5)}catch(_){}win()}
      else{ST24.tries++;fail('Kalimatnya belum pas. Perhatikan situasinya.');tone(180,.16,'sawtooth',.1)}}
  };
 }
 const say0=(typeof window.say==='function')?window.say:null;
 function storyThrow(dt){
   if(!isStory())return;
   if(!SQ.cur&&SQ.q.length)SQ.cur=Object.assign(SQ.q.shift(),{t:0,k:ST24.picked.length});
   const f=SQ.cur;if(!f)return;f.t+=dt;
   const {w,aw,ax}=lay();const hx=c.x+(c.x>400?-14:14),hy=450-104*.52;
   const tx2=ax+f.k*aw+aw/2,ty2=204;let x,y,rot=0,sc=.8;
   if(f.t<.28){const u=ease(f.t/.28);x=f.fx+(hx-f.fx)*u;y=f.fy+(hy-f.fy)*u-Math.sin(u*Math.PI)*60;sc=1-.2*u;sayC('hold',.2)}
   else if(f.t<.42){x=hx;y=hy+Math.sin(f.t*40)*2;rot=Math.sin(f.t*30)*.08;sayC('hold',.2)}
   else{const u=clamp((f.t-.42)/.5,0,1),e=u*u*(3-2*u);x=hx+(tx2-hx)*e;y=hy+(ty2-hy)*e-Math.sin(u*Math.PI)*170;rot=u*Math.PI*2*(tx2>hx?1:-1);sc=.8+.2*u+Math.sin(u*Math.PI)*.15;
     sayC(tx2<c.x?'pointL':'pointR',.25);if(!f.thrown){f.thrown=1;tone(330,.1,'triangle',.12);tone(660,.12,'sine',.08,.05)}
     if(u>=1){ST24.picked.push(f.i);SQ.res.delete(f.i);SQ.cur=null;tone(520+f.k*60,.12,'triangle',.12);try{buzz(8)}catch(_){}if(!SQ.q.length)sayC('jump',.5);return}}
   const cw2=Math.min(138,aw*1.6)-6;g.save();g.translate(x,y);g.rotate(rot);g.scale(sc,sc);rr(-cw2/2,-22,cw2,44,9,CC[f.i%5],null);tx(w[f.i],0,0,15,'#20233a');g.restore();
 }
 const ease=t=>1-Math.pow(1-clamp(t,0,1),3);
 const sayC=(p,d)=>say(p,d);
 const s0=startLevel;startLevel=function(){s0.apply(this,arguments);c.x=c.tx=764;c.lp=c.t;c.nextIdle=12;c.wasDone=false;say('wave',1.4)};
 const w0=win;win=function(){w0.apply(this,arguments);say('tada',1);peek('t','g_cheer',3,10)};
 const f0=fail;fail=function(){f0.apply(this,arguments);c.shake=.45;say('stand',1)};
 const fr=frame;frame=function(t){fr(t);if(typeof cur==='undefined'||cur!=='play'||!L)return;try{g.save();g.setTransform(S,0,0,S,ox,oy);draw();g.restore()}catch(e){try{g.restore()}catch(_){}}};
 console.log('EDUCATCHGAMES v37 kucing pendamping 20 pose');
})();
