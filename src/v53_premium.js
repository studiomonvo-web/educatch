// ===== v53: PREMIUM KIDS GAME — kertas putih, font Fredoka, teks gaya game anak, splash MISI, tips kucing =====
// Dimuat paling akhir (setelah v52_play). Tidak mengubah logika level, hanya lapisan tampilan + teks + modul "cocokkan".
(()=>{
 const FB='"NunitoK","Trebuchet MS",system-ui,sans-serif,monospace',FD='"FredokaK","Trebuchet MS",system-ui,sans-serif,monospace'; // "monospace" = penanda agar setter v48 tidak menimpa font ini
 try{document.fonts.load('600 24px FredokaK');document.fonts.load('800 16px NunitoK')}catch(e){}

 // ---------- 1) FONT: dua font — FredokaK (judul/angka/tombol) + NunitoK (isi) ----------
 {const D=Object.getOwnPropertyDescriptor(CanvasRenderingContext2D.prototype,'font');
  Object.defineProperty(CanvasRenderingContext2D.prototype,'font',{get:D.get,set(v){
   v=String(v);
   if(!/Emoji|monospace/i.test(v)){const m=/(\d*\.?\d+)px/i.exec(v);if(m){const z=+m[1];v=z>=25?'600 '+z.toFixed(1)+'px '+FD:'800 '+Math.max(12,z*1.02).toFixed(1)+'px '+FB}}
   D.set.call(this,v)},configurable:true})}


 // ---------- 1b) OTX: teks tombol gaya game anak — putih tebal + outline cokelat + bayangan ----------
 const hx=c=>{c=String(c||'');let m=/^#([0-9a-f]{6}|[0-9a-f]{3})/i.exec(c);if(!m)return null;let h=m[1];if(h.length===3)h=h.split('').map(q=>q+q).join('');return[parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16)]};
 const mixc=(a,b,t)=>'rgb('+a.map((v,i)=>Math.round(v+(b[i]-v)*t)).join(',')+')';
 // teks judul/tombol gaya game: outline cokelat tebal + bibir 3D di bawah + gradasi isi + kilau tipis
 window.OTX=function(s,x,y,z,fill,al){
  s=String(s);z=Math.max(12,z);g.save();g.font='600 '+(z*1.02).toFixed(1)+'px '+FD;g.textAlign=al||'center';g.textBaseline='middle';g.lineJoin='round';g.miterLimit=2;
  // v57 tips: gaya mobile kids — Fredoka bulat, isi flat, outline tipis + bayangan lembut (bukan stiker 3D/gradasi)
  const dp=Math.max(1.5,z*.06);
  g.fillStyle='rgba(58,36,18,.25)';g.fillText(s,x,y+dp);
  g.strokeStyle='#5b3a1e';g.lineWidth=Math.max(2,z*.1);g.strokeText(s,x,y);
  g.fillStyle=fill||'#ffffff';g.fillText(s,x,y);
  g.restore()};
 HW.text=function(s,x,y,z,fill,al){OTX(s,x,y,z,fill,al)};

 // ---------- 2) KAMUS TEKS: bahasa game anak ----------
 const DICT={
  'PILIH KELAS':'AYO MAIN!','BELAJAR':'MAIN!','EKSPERIMEN':'LAB SERU',
  'MISI':'MISI SERU','PETUNJUK':'TIPS KUCING','LANJUT':'LANJUT!','CEK':'PERIKSA!','HAPUS':'ULANG',
  'SERET KATA BERURUTAN':'Seret kata ke tempatnya!','Seret kata berurutan':'Seret kata ke tempatnya!',
  'CATATAN PRAKTIKUM':'MISI DOKTER KUCING','PETUNJUK LAPORAN':'TIPS DOKTER','TEMUAN ANATOMI':'WOW, TERNYATA!',
  'Ikuti garis sayatan':'Sayat garis putus-putus!','Buka dengan dua pin':'Pasang pin biar terbuka!',
  'Kembalikan sistem organ':'Pasang organ ke tempatnya!','Praktikum selesai':'Dokter hebat! \u{1F389}',
  'Belum cocok! Coba pasangan lain.':'Ups! Bukan pasangannya. Coba lagi!',
  'Ketuk kotak untuk mengisi / mengosongkan':'Ketuk kotak untuk mengisi!',
  'Pasang dua pin untuk membuka':'Pasang dua pin supaya perutnya terbuka!'
 };
 const WIN=['HEBAT!','KEREN BANGET!','WOW, JAGO!','MANTAP!','SUPER!'];
 const K=s=>{
  if(typeof s!=='string'||s.length>70)return s;
  if(s==='\u2039')return '';                       // panah ‹ lama (HUD v46 sudah punya tombol kembali)
  if(s.length<2)return s;
  if(typeof L!=='undefined'&&L&&L.s&&s===String(L.s).toUpperCase())return '';  // label mapel mungil lama
  const d=DICT[s];if(d!==undefined)return d;
  if(s==='Bagus!')return WIN[(typeof li==='number'?li:0)%WIN.length];
  const c=s.charCodeAt(0);
  if(c===66&&/^Belum /.test(s))return 'Ups! '+s.replace(/^Belum /,'Belum ').replace(/\.$/,'!');
  return s};
 {const P=CanvasRenderingContext2D.prototype,f0=P.fillText,s0=P.strokeText,m0=P.measureText;
  P.fillText=function(s,...a){return f0.call(this,K(s),...a)};
  P.strokeText=function(s,...a){return s0.call(this,K(s),...a)};
  P.measureText=function(s){return m0.call(this,K(s))}}

 const WORLD={'Numerasi awal':'Dunia Angka','Bahasa & literasi':'Negeri Kata','Sains & eksplorasi':'Lab Ajaib',
  'Matematika':'Petualangan Angka','Bahasa Indonesia':'Negeri Kata','Bahasa Inggris':'English Land','IPAS':'Misi Alam',
  'Biologi · Bedah & Anatomi':'Dokter Kucing','Kimia':'Lab Kimia Seru','Fisika':'Lab Fisika Seru','Biologi':'Kebun Ajaib',
  'IPAS · Bumi & Antariksa':'Misi Antariksa','IPAS · Benda & Air':'Kolam Ajaib','Seni · Campur Warna':'Studio Warna',
  'Matematika · Neraca':'Timbangan Ajaib','Sejarah':'Mesin Waktu','IPA · Fisika':'Lab Fisika Seru','Pancasila':'Negeri Pancasila'};
 const world=s=>WORLD[s]||s||'Petualangan';
 const IMP=/^(Susun|Buat|Isi|Seimbangkan|Cocokkan|Sobek|Gosok|Tangkap|Seret|Ketuk|Takar|Nyalakan|Uji|Campur|Pilih|Hitung|Urutkan|Pasang|Bedah|Cari|Temukan|Jadikan|Kumpulkan|Tarik|Putar|Panaskan|Larutkan)\b/;
 const mission=t=>{t=String(t||'Misi seru').trim();
  if(/^[a-z]/.test(t))return 'Ayo '+t+'!';
  if(/[?!]$/.test(t))return t;
  if(IMP.test(t))return t+'!';
  return 'Misi: '+t};

 // sidePanels (MISI / PETUNJUK di layar lebar) ikut bahasa anak
 if(typeof sidePanels==='function'){const sp0=sidePanels;
  sidePanels=function(){if(typeof L==='undefined'||!L)return sp0();const o=[L.s,L.t,L.p];
   try{L.s=world(L.s);L.t=mission(L.t);if(L.p)L.p=String(L.p).replace(/!*$/,'')+'!';sp0()}finally{[L.s,L.t,L.p]=o}}}

 // ---------- 3) LATAR KERTAS PUTIH (prosedural: serat, grid titik, vinyet hangat) ----------
 let paper=null,pk='';
 function makePaper(w,h){
  const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');
  x.fillStyle='#fffefb';x.fillRect(0,0,w,h);
  const u=Math.max(1,Math.min(w,h)/390);
  // grid titik halus (buku sketsa)
  x.fillStyle='rgba(120,110,95,.10)';const step=26*u;
  for(let py=step;py<h;py+=step)for(let px=step;px<w;px+=step){x.beginPath();x.arc(px,py,1.15*u,0,7);x.fill()}
  // serat kertas
  let seed=7;const R=()=>(seed=(seed*16807)%2147483647)/2147483647;
  x.lineCap='round';
  for(let i=0;i<Math.min(520,w*h/2400|0);i++){const px=R()*w,py=R()*h,l=(5+R()*16)*u,a=R()*6.28;
   x.strokeStyle=R()<.5?'rgba(170,155,125,.075)':'rgba(255,255,255,.9)';x.lineWidth=(.6+R()*.9)*u;
   x.beginPath();x.moveTo(px,py);x.quadraticCurveTo(px+Math.cos(a)*l*.5+R()*4,py+Math.sin(a)*l*.5+R()*4,px+Math.cos(a)*l,py+Math.sin(a)*l);x.stroke()}
  // grain
  const id=x.getImageData(0,0,w,h),d=id.data;
  for(let i=0;i<d.length;i+=4){const n=(R()-.5)*7;d[i]+=n;d[i+1]+=n;d[i+2]+=n*1.2}
  x.putImageData(id,0,0);
  // vinyet kertas hangat
  const gr=x.createRadialGradient(w/2,h*.48,Math.min(w,h)*.38,w/2,h/2,Math.hypot(w,h)*.62);
  gr.addColorStop(0,'rgba(255,248,230,0)');gr.addColorStop(1,'rgba(214,196,160,.30)');
  x.fillStyle=gr;x.fillRect(0,0,w,h);
  return c}
 npBack=function(){
  const cw=cv.width,ch=cv.height,key=cw+'x'+ch;
  if(key!==pk){pk=key;paper=makePaper(cw,ch)}
  g.save();g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.drawImage(paper,0,0);g.restore()};

 // ---------- 4) SPLASH "MISI BARU!" + gelembung tips kucing ----------
 const IMGC=new Image();IMGC.src='assets/cat2/cheer.webp';
 const IMGH=new Image();IMGH.src='assets/cat2/hold.webp';
 const P53={t0:0,tip:'',title:'',world:'',hint:0,hintT:-99};
 const ease=u=>{u=Math.max(0,Math.min(1,u));const c1=1.9,c3=c1+1;return 1+c3*Math.pow(u-1,3)+c1*Math.pow(u-1,2)};
 const wrapT=(s,mw)=>{const w=String(s).split(/\s+/),o=[];let l='';for(const t of w){const n=l?l+' '+t:t;if(g.measureText(n).width>mw&&l){o.push(l);l=t}else l=n}if(l)o.push(l);return o};
 const TIPS_GEN=['Pelan-pelan, kamu pasti bisa!','Coba lagi, jangan menyerah!','Ayo mainkan sampai bintang penuh!'];
 const sd53=startLevel;
 startLevel=function(){
  sd53.apply(this,arguments);
  if(!L)return;
  P53.t0=performance.now();{const pp=String(L.p||'').replace(/\p{Extended_Pictographic}/gu,'').replace(/\s+/g,' ').trim();P53.title=pp.length>3?pp.replace(/[.!]*$/,'!'):mission(L.t)}P53.world=world(L.s);
  P53.tip=String(L.insight||'').trim();
  if(!P53.tip||/^Pelan-pelan/.test(P53.tip))P53.tip=TIPS_GEN[(li||0)%TIPS_GEN.length];
  P53.hintT=-99;
  L.rumus='';        // strip RUMUS lama dimatikan — diganti tips kucing yang ramah anak
 };
 {const fl0=fail;fail=function(){fl0.apply(this,arguments);const n=performance.now();if(n-P53.t0>2200){P53.hintT=n;P53.hint=(P53.hint+1)%3}}}
 const HINTS=['Ups! Coba lagi ya, kamu pasti bisa!','Hampir! Sekali lagi!','Tenang, kucing percaya sama kamu!'];

 function drawSplash(now){
  const t=(now-P53.t0)/1000;if(t<0||t>1.8)return; // v57-logicfix2: splash diperpendek 2.6s→1.8s (fade mulai 1.2s)
  const inT=ease(t/.55),out=t>1.2?Math.min(1,(t-1.2)/.6):0,a=1-out,cw=cv.width,ch=cv.height;
  g.save();g.setTransform(1,0,0,1,0,0);
  g.globalAlpha=a; // splash di atas bgpack langsung — tanpa tirai krem
  const cx=cw/2,cy=ch*.24,k=Math.min(S,cw/900); // v57-logicfix2: dari tengah layar (.46) ke atas (.24) agar tidak menimpa kotak/kartu gameplay
  // sinar berputar
  g.save();g.translate(cx,cy);g.rotate(now/1900);g.globalAlpha=.30*a;const R=Math.hypot(cw,ch);
  for(let i=0;i<14;i++){g.rotate(Math.PI/7);g.beginPath();g.moveTo(0,0);g.lineTo(-R*.05,-R);g.lineTo(R*.05,-R);g.closePath();g.fillStyle=i%2?'#ffe08a':'#ffd0a0';g.fill()}g.restore();
  g.translate(cx,cy);const sc=Math.max(.001,inT*(1-out*.25))*k;g.scale(sc,sc);g.rotate(Math.sin(t*5)*.015*(1-out));
   const maxw=Math.min(720,cw/k*.92);
   // teks misi besar ala slam (TEMBAK!): TANPA pill/kotak apa pun — langsung huruf chunky di atas bg
   const ls53=wrapT(P53.title,maxw).slice(0,2);
   let ts=32;g.font='700 32px x';const lw0=Math.max.apply(null,ls53.map(l=>g.measureText(l).width));if(lw0>maxw)ts=Math.max(16,32*maxw/lw0); // v57-logicfix2: cap 54→32px
   g.font='700 '+ts+'px x';g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';
   const lh53=ts*1.12,y53=-(ls53.length-1)*lh53/2;
   ls53.forEach((l,i)=>{const y=y53+i*lh53;
    g.fillStyle='#2B2D42';g.fillText(l,ts*.07,y+ts*.1);
    g.strokeStyle='#2B2D42';g.lineWidth=Math.max(3,ts*.16);g.strokeText(l,0,y);
    g.fillStyle='#fff';g.fillText(l,0,y)});
  g.restore();
  g.save();g.setTransform(1,0,0,1,0,0);g.globalAlpha=a;
  if(t>.25)for(let i=0;i<22;i++){const ph=i*2.399,r=(60+((t*140+i*37)%260))*k,an=ph+t*.6,px=cx+Math.cos(an)*r*1.7,py=cy+Math.sin(an)*r*.85;
   g.fillStyle=['#ffc928','#ff6b4a','#36c46a','#4aa8ff','#b36bff'][i%5];g.save();g.translate(px,py);g.rotate(t*3+i);g.fillRect(-5*k,-5*k,10*k,10*k);g.restore()}
  g.restore()}

 window.__P53=P53;
 function drawTip(now){
  if(P53.mute)return;
  let txt='',vis=0;
  const t=(now-P53.t0)/1000;
  if(now-P53.hintT<3800){txt=HINTS[P53.hint];vis=Math.min(1,(now-P53.hintT)/260)*Math.min(1,(3800-(now-P53.hintT))/300)}
  else if(t>2.1&&t<9&&P53.tip){txt=(/^(Hitung|Coba|Pelan|Amati|Ketuk|Seret|Baca|Ingat|Jangan|Lihat|Cek|Dengar|Perhatikan|Gunakan)/i.test(P53.tip)?'Tips: ':'Tahukah kamu? ')+P53.tip;vis=Math.min(1,(t-2.1)/.4)*Math.min(1,(9-t)/.5)}
  if(vis<=.01||!txt||done)return;
  const cw=cv.width,ch=cv.height,k=Math.min(S,cw/820)||1;
  g.save();g.setTransform(1,0,0,1,0,0);g.globalAlpha=vis;
  const fs=15*k;g.font='700 '+fs+'px x';const mw=Math.min(cw*.62,340*k),ls=wrapT(txt,mw-30*k).slice(0,3),bh=ls.length*fs*1.3+22*k,bw=mw;
  const sf=window.SAFE||{},kk=innerWidth?cw/innerWidth:1,im=IMGC.naturalWidth?IMGC:IMGH,cH=100*k,cW=im.naturalWidth?cH*im.naturalWidth/im.naturalHeight:cH;
  const cx0=(sf.l||0)*kk+8*k,by=ch-bh-16*k-(1-vis)*30*k,bx=cx0+cW*.82;
  if(im.naturalWidth)g.drawImage(im,cx0,ch-cH+4*k+(1-vis)*30*k,cW,cH);
  g.fillStyle='rgba(60,40,20,.14)';g.beginPath();g.roundRect(bx+2*k,by+4*k,bw,bh,16*k);g.fill();
  g.fillStyle='#fff';g.strokeStyle='#4a3420';g.lineWidth=3*k;g.beginPath();g.roundRect(bx,by,bw,bh,16*k);g.fill();g.stroke();
  g.beginPath();g.moveTo(bx+2*k,by+bh-26*k);g.lineTo(bx-14*k,by+bh-14*k);g.lineTo(bx+2*k,by+bh-12*k);g.closePath();g.fill();g.stroke();
  g.fillStyle='#4a3420';g.textAlign='left';g.textBaseline='middle';g.font='700 '+fs+'px x';
  ls.forEach((l,i)=>g.fillText(l,bx+15*k,by+11*k+fs*.65+i*fs*1.3));
  g.restore()}

 {const f0=frame;frame=function(t){f0(t);if(cur!=='play'||!L)return;try{const n=performance.now();drawSplash(n);drawTip(n)}catch(e){console.error('v53',e)}}}

 // ---------- 5) "COCOKKAN" -> SERET BALON KE KARTU (bukan tap pilihan) ----------
 M.match={
  init(){setWH(800,450);const b=L.b,n=Math.min(b.length,gi<2?3:gi<5?4:5),pr=shuffle([...b]).slice(0,n);
   const cw=n>4?132:150,gap=n>4?16:22,x0=W/2-(n*cw+(n-1)*gap)/2;
   const cards=pr.map((p,i)=>({t:p[0],i,d:0,x:0,y:158,w:cw,h:96,pop:0}));
   const order=shuffle(pr.map((p,i)=>i));
   const balls=order.map((i,k)=>({t:pr[i][1],i,d:0,hx:0,hy:0,x:0,y:0,bob:k*1.3,rt:0,col:['#ff6b6b','#ffb020','#36c46a','#4aa8ff','#b36bff'][k%5]}));
   cards.forEach((c,k)=>{c.x=x0+k*(cw+gap)});
   const bgap=Math.min(150,700/Math.max(1,n));balls.forEach((b2,k)=>{b2.hx=b2.x=W/2-((n-1)*bgap)/2+k*bgap;b2.hy=b2.y=352});
   Mt={cards,balls,drag:null,n:0,tot:n}},
  draw(dt){const m=Mt;
   wrap(String(L.p||'').replace(/!*$/,'!'),32).forEach((s,i)=>tx(s,W/2,88+i*22,19,'#4a3420'));
   tx('Seret balon ke kartu yang cocok!',W/2,128,16,'#8a6d3b');
   m.cards.forEach(c=>{const hot=m.drag&&c.d===0&&m.drag.x>c.x&&m.drag.x<c.x+c.w&&m.drag.y>c.y-30&&m.drag.y<c.y+c.h+30;
    const sc=1+(hot?.06:0)+Math.max(0,c.pop)*.18;c.pop=Math.max(0,c.pop-dt*3);
    g.save();g.translate(c.x+c.w/2,c.y+c.h/2);g.scale(sc,sc);g.translate(-c.w/2,-c.h/2);
    B3(0,0,c.w,c.h,20,c.d?'#36c46a':hot?'#ffe27a':'#ffffff',false,4);
    const em=/\p{Extended_Pictographic}/u.test(c.t)&&c.t.length<=12,ls=wrap(c.t,13);
    if(em)tx(c.t,c.w/2,c.h/2,c.t.length>8?18:c.t.length>4?26:36,'#4a3420');
    else ls.forEach((s,j)=>tx(s,c.w/2,c.h/2+(j-(ls.length-1)/2)*20,ls.length>1?16:21,c.d?'#fff':'#4a3420'));
    if(c.d)tx('\u2713',c.w-16,16,24,'#fff');
    g.restore()});
   m.balls.forEach(b=>{if(b.d)return;const dr=m.drag===b;
    if(!dr){b.rt=Math.max(0,b.rt-dt*2.2);const k=Math.min(1,dt*9);b.x+=(b.hx-b.x)*k;b.y+=(b.hy+Math.sin(T*2+b.bob)*6-b.y)*k}
    g.save();g.strokeStyle='#9a8a6a';g.lineWidth=2;g.beginPath();g.moveTo(b.x,b.y+34);g.quadraticCurveTo(b.x+Math.sin(T*2+b.bob)*8,b.y+62,b.hx,b.hy+70);g.stroke();
    g.translate(b.x,b.y);if(dr)g.scale(1.15,1.15);
    g.fillStyle='rgba(60,40,20,.12)';g.beginPath();g.ellipse(4,38,30,8,0,0,7);g.fill();
    g.beginPath();g.ellipse(0,0,36,42,0,0,7);g.fillStyle=b.col;g.fill();g.lineWidth=3;g.strokeStyle='#4a3420';g.stroke();
    g.beginPath();g.ellipse(-12,-16,8,12,-.5,0,7);g.fillStyle='rgba(255,255,255,.55)';g.fill();
    g.restore();
    const em=/\p{Extended_Pictographic}/u.test(b.t)&&b.t.length<=12;
    if(em)tx(b.t,b.x,b.y,b.t.length>4?16:26,'#fff');else{const ls=wrap(b.t,9);ls.forEach((s,j)=>tx(s,b.x,b.y+(j-(ls.length-1)/2)*17,ls.length>1?13:22,'#fff'))}});
   tx(m.n+' / '+m.tot+' cocok',W/2,418,15,'#8a6d3b')},
  down(p){if(done)return;const m=Mt;let best=null,bd=60;
   m.balls.forEach(b=>{if(b.d)return;const d=Math.hypot(p.x-b.x,p.y-b.y);if(d<bd){bd=d;best=b}});
   if(best){m.drag=best;best.ox=best.x-p.x;best.oy=best.y-p.y;tone(520,.08,'triangle',.14)}},
  move(p){const d=Mt.drag;if(d){d.x=p.x+d.ox;d.y=p.y+d.oy}},
  up(p){const m=Mt,b=m.drag;if(!b)return;m.drag=null;
   const c=m.cards.find(c=>!c.d&&b.x>c.x-8&&b.x<c.x+c.w+8&&b.y>c.y-40&&b.y<c.y+c.h+40);
   if(!c)return;
   if(c.i===b.i){c.d=1;b.d=1;c.pop=1;m.n++;puff(c.x+c.w/2,c.y+c.h/2,'#ffc928',14);puff(c.x+c.w/2,c.y+c.h/2,'#36c46a',8);tone(500+m.n*90,.25,'sine',.24);if(m.n>=m.tot)win()}
   else{b.rt=1;fail('Belum cocok! Coba pasangan lain.')}}};
})();
