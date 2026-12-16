// ===== v52: SEMUA MATERI JADI MAIN — bukan pilihan ganda =====
// 1) story (203 level): "ketuk kata berurutan" -> SERET kartu kata ke rangka kalimat.
// 2) calc (level pilihan-ganda yang tersisa): -> M.play52
//    - soal +/−/× kecil: kumpulkan buah ke keranjang (kelompok operand terlihat)
//    - angka lain: tangkap balon angka yang benar dengan keranjang
//    - jawaban kata: seret kartu jawaban ke kotak ajaib (3 ronde)
// 3) catch huruf jatuh: -> lab.word (seret huruf ke slot)
(()=>{
 // ---------- 1) story24: drag kata ----------
 if(typeof story24!=='undefined'&&story24){
  const slotPos52=()=>{const w=ST24.s[1],aw=Math.min(82,730/w.length);return{aw,ax:W/2-w.length*aw/2,y:182}};
  const poolPos52=i=>{const cols=5,bw=138,bx=W/2-cols*bw/2,r=Math.floor(i/cols),c=i%cols;return{x:bx+c*bw,y:248+r*54,cx:bx+c*bw+bw/2,cy:248+r*54+22}};
  // v57-fix: pool kata DIACAK (dulu tampil persis urutan kalimat — kata pertama selalu di kiri atas,
  // dan posisi kata yang ditaruh ditentukan titik jatuhnya jari sehingga kata pertama bisa mendarat di akhir).
  // Kini: KETUK kata = taruh di slot berikutnya (ketuk kata pertama -> slot pertama), drag tetap bisa
  // dengan zona jatuhnya toleran. Urutan tampil pool disimpan di ST24.pool52 (display idx -> word idx).
  const si52=story24.init;
  story24.init=function(){si52.apply(this,arguments);const w=ST24.s[1];ST24.pool52=shuffle(w.map((_,i)=>i));let gd=0;while(w.length>2&&ST24.pool52.every((v,i)=>v===i)&&gd++<8)ST24.pool52=shuffle(ST24.pool52)};
  const poolOrder52=()=>ST24.pool52&&ST24.pool52.length===ST24.s[1].length?ST24.pool52:ST24.s[1].map((_,i)=>i);
  story24.draw=function(dt){
   const s=ST24.s,w=s[1];
   hdr24(s[0],L.t||'');
   tx('KETUK ATAU SERET KATA BERURUTAN',W/2,164,12,'#ffffffaa');
   const sp=slotPos52();
   w.forEach((word,i)=>{const x=sp.ax+i*sp.aw;rr(x+2,sp.y,sp.aw-4,44,9,'#ffffff22',null)});
   ST24.picked.forEach((wi,k)=>{const x=sp.ax+k*sp.aw;rr(x+2,sp.y,sp.aw-4,44,9,'#7dff9a55',null);tx(w[wi],x+sp.aw/2,sp.y+22,sp.aw<70?13:16,'#fff')});
   poolOrder52().forEach((wi,disp)=>{
    if(ST24.picked.includes(wi)||(ST24.drag&&ST24.drag.i===wi))return;
    const pp=poolPos52(disp),bob=Math.sin(T*2+disp)*2;
    rr(pp.x+3,pp.y+bob,132,44,9,CHIPC24[wi%5],null);tx(w[wi],pp.cx,pp.cy+bob,15,'#20233a')});
   if(ST24.drag){const d=ST24.drag;g.save();g.translate(d.x,d.y-26);g.scale(1.18,1.18);rr(-66,-22,132,44,10,CHIPC24[d.i%5],null);tx(w[d.i],0,0,16,'#20233a');g.restore()}
   rr(W/2+96,368,96,34,10,'#ffffff33',null);tx('HAPUS',W/2+144,385,13,'#fff');
   rr(W/2+204,368,96,34,10,'#3ecf7255',null);tx('CEK',W/2+252,385,13,'#fff');
   if(ST24.tries>=2)tx('Petunjuk: kata pertama "'+w[0]+'"',W/2,356,12,'#ffe27a');
   if(done){tx(s[2],W/2,414,15,'#7dff9a');tx(s[3],W/2,434,12,'#ffffffbb')}
  };
  story24.down=function(p){
   if(done)return;
   const hit=(x,y,w,h)=>p.x>=x&&p.x<=x+w&&p.y>=y&&p.y<=y+h;
   if(hit(W/2+96,368,96,34)){ST24.picked=[];tone(280,.07,'triangle',.1);return}
   if(hit(W/2+204,368,96,34)){
    const w=ST24.s[1],built=ST24.picked.map(i=>w[i]).join(' ');
    if(ST24.picked.length===w.length&&built===w.join(' ')){say(ST24.s[2]+'  '+ST24.s[3],5);win()}
    else{ST24.tries++;fail('Kalimatnya belum pas. Seret kata dengan urutan yang benar.');tone(180,.16,'sawtooth',.1)}
    return}
   const sp=slotPos52();
   for(let k=0;k<ST24.picked.length;k++){if(hit(sp.ax+k*sp.aw-2,sp.y-5,sp.aw+4,54)){ST24.picked.splice(k,1);tone(260,.07,'triangle',.1);return}}
   const w=ST24.s[1],ord=poolOrder52();
   for(let disp=0;disp<ord.length;disp++){const i=ord[disp];if(ST24.picked.includes(i))continue;const pp=poolPos52(disp);if(hit(pp.x-2,pp.y-6,144,56)){ST24.drag={i,x:p.x,y:p.y,sx:p.x,sy:p.y};tap24();return}}
  };
  story24.move=function(p){if(ST24.drag){ST24.drag.x=p.x;ST24.drag.y=p.y}};
  story24.up=function(p){
   const d=ST24.drag;ST24.drag=null;if(!d||done)return;
   const sp=slotPos52();
   // ketukan (jari nyaris tidak bergerak): taruh di slot BERIKUTNYA — kata pertama yang diketuk selalu
   // jadi kata pertama di kalimat, tidak lagi tergantung titik jatuhnya jari di rangka.
   const tapped=Math.hypot(p.x-(d.sx??p.x),p.y-(d.sy??p.y))<16;
   if(tapped){
    ST24.picked.push(d.i);const k=ST24.picked.length-1;
    tone(520+k*40,.12,'triangle',.12);buzz(8);puff(sp.ax+k*sp.aw+sp.aw/2,sp.y+22,'#7dff9a',8);return;
   }
   // drag sungguhan: zona jatuh lebar di sekitar rangka kalimat
   if(p.y>sp.y-70&&p.y<sp.y+110){
    let k=Math.round((p.x-sp.ax-sp.aw/2)/sp.aw);k=Math.max(0,Math.min(ST24.picked.length,k));
    ST24.picked.splice(k,0,d.i);tone(520+ST24.picked.length*40,.12,'triangle',.12);buzz(8);
    puff(sp.ax+k*sp.aw+sp.aw/2,sp.y+22,'#7dff9a',8);
   }else tone(300,.07,'triangle',.08);
  };
 }

 // ---------- 2) M.play52: ganti pilihan-ganda jadi permainan ----------
 const FR52=['🍎','🍐','🍊','🍋','🍇'];
 const EMO52=[[/apel|buah apel/i,'🍎'],[/kucing|cat/i,'🐱'],[/anjing/i,'🐶'],[/burung/i,'🐦'],[/ikan/i,'🐟'],[/pohon|tanam/i,'🌳'],[/matahari/i,'🌞'],[/bulan/i,'🌙'],[/bintang/i,'⭐'],[/bunga/i,'🌸'],[/bola/i,'⚽'],[/buku/i,'📖'],[/mobil/i,'🚗'],[/pesawat/i,'✈️'],[/kapal/i,'🚢'],[/rumah/i,'🏠'],[/sekolah/i,'🏫'],[/dokter/i,'🩺'],[/air/i,'💧'],[/api/i,'🔥'],[/hujan/i,'🌧️'],[/salju/i,'❄️'],[/gunung/i,'⛰️'],[/apel|pir|jeruk|lemon|anggur/i,'🍎'],[/apel/i,'🍎']];
 const emo52=t=>{const s=String(t);for(const[r,e]of EMO52)if(r.test(s))return e;return'⭐'};
 let P=null;
 function gridPos(cx,cy,n,dx,dy){
  const pts=[],cols=Math.max(1,Math.ceil(Math.sqrt(n*1.4)));
  for(let i=0;i<n;i++){const r=Math.floor(i/cols),c=i%cols,rows=Math.ceil(n/cols);
   pts.push([cx+(c-(cols-1)/2)*dx,cy+(r-(rows-1)/2)*dy])}
  return pts;
 }
 function parseArith(q){
  const m=/(\d+)\s*([+\-×x*÷/])\s*(\d+)/.exec(String(q||'').replace('−','-'));
  if(!m)return null;
  const a=+m[1],b=+m[3],op=m[2]==='x'?'*':m[2]==='÷'?'/':m[2];
  const res=op==='+'?a+b:op==='-'?a-b:op==='*'?a*b:a/b;
  return{a,b,op,res};
 }
 function basket52(x,y,s){
  g.save();g.translate(x,y);
  rr(-s*.55,-s*.28,s*1.1,s*.62,s*.1,'#b07a3f',null);
  g.strokeStyle='#7c5326';g.lineWidth=3;
  for(let i=-2;i<=2;i++){g.beginPath();g.moveTo(i*s*.18,-s*.26);g.lineTo(i*s*.22,s*.3);g.stroke()}
  g.beginPath();g.arc(0,-s*.26,s*.42,Math.PI,0);g.strokeStyle='#7c5326';g.lineWidth=5;g.stroke();
  rr(-s*.58,-s*.34,s*1.16,s*.14,s*.06,'#8a5a2e',null);
  g.restore();
 }
 M.play52={
  land:true,
  init(){
   const c=L.c||{},q=c.q||L.t||'Ayo bermain!',a=String(c.a??'').trim(),opts=(c.o||[]).map(String);
   P={mode:'catchnum',score:0,t:0,spawn:0,items:[],bx:W/2,tx:W/2,shake:0,round:0,fruits:[],basket:0,drag:null,cards:[],answer:a,choices:opts,q};
    const ar=parseArith(q),isNum=/^-?\d+(\.\d+)?$/.test(a);
    // v57-logicfix: game buah (collect) & balon angka (catchnum) HANYA untuk Matematika/Numerasi.
    // Mapel lain (IPS, IPA, Bahasa, Informatika, dll) selalu kartu jawaban teks — soalnya pilihan
    // kata/angka sesuai materi level, bukan gameplay hitung buah. Dulu semua calc dipaksa ke
    // play52 tanpa cek mapel, sehingga IPS terasa seperti "game tarik apel".
    const subj52=String(L.s||'').toLowerCase();
    const isMath52=/matematika|numerasi/.test(subj52);
    const resOk=isMath52&&ar&&isNum&&Math.abs(ar.res-parseFloat(a))<1e-9;
    if((!isNum||!isMath52)&&(opts.length>=2)){
    P.mode='dragcard';P.sub=L.t||'Pilih yang benar dengan menyeret';
    this.deal52();
   }else if(resOk&&ar.op==='+'&&ar.a+ar.b<=24){
    P.mode='collect';P.sub='Seret atau ketuk semua buah ke keranjang!';
    this.makeFruits52(gridPos(185,285,ar.a,48,52).concat(gridPos(415,285,ar.b,48,52)),ar.a+ar.b,'add');
   }else if(resOk&&ar.op==='-'&&ar.a<=24&&ar.b<ar.a){
    P.mode='collect';P.sub='Masukkan buah ke keranjang sampai pas, lalu tekan PERIKSA!';
    this.makeFruits52(gridPos(300,285,ar.a,48,52),ar.res,'sub');
   }else if(resOk&&ar.op==='*'&&ar.a*ar.b<=48&&ar.a<=12){
    P.mode='collect';P.sub='Kumpulkan semua buah dari setiap kelompok!';
    let pts=[];for(let r2=0;r2<ar.a;r2++)gridPos(180+r2*56,285,ar.b,40,44).forEach(p=>pts.push(p));
    this.makeFruits52(pts,ar.res,'mul');
   }else{
    P.mode='catchnum';P.sub='Geser keranjangnya, tangkap angka '+a+'!';
    if(!opts.includes(a))opts.push(a);
    P.choices=opts;
   }
   L.p=P.sub;
  },
  makeFruits52(pts,target,sub){
   const fi=(gi+li)%FR52.length;
   P.fruits=pts.map((p,i)=>({hx:p[0],hy:p[1],x:p[0],y:p[1],fi:(fi+(pts.length>6&&i%3===2?1:0))%FR52.length,drag:false,collected:false,ph:i}));
   P.target=target;P.subKind=sub;P.basket=0;
  },
  deal52(){
   const pos={3:[[180,335],[400,335],[620,335]],4:[[125,335],[315,335],[505,335],[695,335]]}[P.choices.length]||[[400,335]];
   // v57-fix: acak pilihan DULU baru bagi posisi (dulu shuffle setelah posisi ditempel per kartu,
   // jadi tampilan kartu tidak benar-benar acak — kartu pertama selalu di kiri)
   P.cards=shuffle([...P.choices]).map((t,i)=>({text:t,correct:String(t)===P.answer,x:pos[i%pos.length][0],y:pos[i%pos.length][1],hx:pos[i%pos.length][0],hy:pos[i%pos.length][1],drag:false}));
  },
  draw(dt){
   if(!P)return;
   P.t+=dt;
   const c=L.c||{};
    hdr24(P.q,P.sub); // v57-logicfix2: dulu L.t+' · '+P.sub — untuk dragcard P.sub==L.t (topik) sehingga pill menampilkan topik dobel
   if(P.mode==='collect')this.drawCollect52(dt);
   else if(P.mode==='catchnum')this.drawCatch52(dt);
   else if(P.mode==='dragcard')this.drawCards52(dt);
  },
  drawCollect52(dt){
   // keranjang
   const bx=645,by=300;
   g.save();basket52(bx,by,120);
   // buah terkumpul mini di keranjang
   const colFruits=P.fruits.filter(f=>f.collected);
   colFruits.forEach((f,i)=>{const gx=bx-44+(i%4)*29,gy=by-18+Math.floor(i/4)*24;tx(FR52[f.fi],gx,gy,24)});
   g.restore();
   tx('KERANJANG '+P.basket,645,by+78,15,'#ffe27a');
   // buah
   P.fruits.forEach((f,i)=>{
    if(f.collected)return;
    if(!f.drag){f.x+=(f.hx-f.x)*Math.min(1,dt*10);f.y+=(f.hy-f.y)*Math.min(1,dt*10)}
    const bob=f.drag?0:Math.sin(P.t*2.4+f.ph)*3;
    g.save();if(f.drag){g.translate(f.x,f.y-26);g.scale(1.25,1.25);g.translate(-f.x,-f.y)}
    tx(FR52[f.fi],f.x,f.y+bob,f.drag?52:42);
    g.restore();
   });
   if(P.subKind==='sub'){
    const y=392;rr(W/2-95,y,190,46,22,'#36c46a',null);tx('PERIKSA',W/2,y+24,20,'#fff');
    tx('Ketuk keranjang untuk mengembalikan satu buah',W/2,y+64,12,'#ffffffaa');
   }
  },
  drawCatch52(dt){
   P.spawn-=dt;
   if(P.spawn<=0&&!done){P.spawn=.85;
    const ok=Math.random()<.38,lab=ok?P.answer:pick(P.choices.filter(x=>x!==P.answer))||P.answer;
    P.items.push({x:rnd(60,740),y:-30,vy:rnd(115,180),lab,ok:String(lab)===P.answer,rot:rnd(-.15,.15)});
   }
   P.bx+=(P.tx-P.bx)*Math.min(1,dt*14);
   P.shake=Math.max(0,P.shake-dt*3);
   g.save();if(P.shake>0)g.translate(rnd(-4,4)*P.shake,0);
   P.items=P.items.filter(it=>it.y<465);
   P.items.forEach(it=>{
    it.y+=it.vy*dt;
    g.save();g.translate(it.x,it.y);g.rotate(Math.sin(P.t*3+it.x)*.08+it.rot);
    rr(-23,-30,46,56,23,it.ok?'#ff8fa3':'#74b9ff',null);
    g.beginPath();g.moveTo(-6,24);g.lineTo(6,24);g.lineTo(0,36);g.closePath();g.fillStyle='#ff8fa3';g.fill();
    tx(it.lab,0,2,20,'#20233a');g.restore();
   });
   basket52(P.bx,402,110);
   if(!done)P.items.forEach(it=>{
    if(it.y>372&&it.y<418&&Math.abs(it.x-P.bx)<56){
     it.y=999;
     if(it.ok){P.score++;tone(500+P.score*90,.15,'sine',.16);puff(P.bx,380,'#7dff9a',10);buzz(12);
      if(P.score>=3){say('Kamu menangkap angka '+P.answer+' tiga kali. Hebat!',4);win()}}
     else{P.shake=1;fail('Ups, itu angka lain. Cari angka '+P.answer+'.');tone(170,.15,'sawtooth',.1);buzz([20,20])}
    }});
   g.restore();
   tx('⭐ '+P.score+'/3',W/2,168,18,'#ffe27a');
  },
   drawCards52(dt){
    // v57-logicfix2 layout: kotak JAWABAN di y165–245 — di bawah pill soal hdr24 (y122–149)
    // dan baris ke-2 soal (~y111). Dulu kotak y118 menimpa keduanya: pill terpotong kotak,
    // baris soal ke-2 tertutup tepi atas kotak. Hitbox di up() diselaraskan (y150–260).
    const pulse=1+Math.sin(P.t*3)*.03;
    g.save();g.translate(W/2,205);g.scale(pulse,pulse);g.translate(-W/2,-205);
    rr(W/2-160,165,320,80,20,'#8a5a33',null);rr(W/2-138,178,276,54,14,'#5d3c1e',null);
    // v57-logicfix3: teks kotak digambar fillText langsung, BUKAN tx() — wrapper tx v45
    // mengonversi warna terang (lum>.66) menjadi tinta gelap bila onDark(x,y) gagal
    // mengenali rect kotak ini, sehingga teks di atas cokelat tua nyaris tak terlihat.
    g.save();g.textAlign='center';g.textBaseline='middle';
    g.font='800 16px "NunitoK","Trebuchet MS",sans-serif';g.fillStyle='#ffe27a';g.fillText('KOTAK JAWABAN',W/2,196);
    g.font='800 13px "NunitoK","Trebuchet MS",sans-serif';g.fillStyle='#ffffff';g.fillText('seret atau ketuk kartu ke sini',W/2,220);
    g.restore();
    g.restore();
    // teks kartu: bungkus maks 2 baris diukur dengan font AKTUAL yang menggambar (NunitoK via
    // setter v53). Dulu hanya mengecilkan font dgn metrik Trebuchet → teks panjang tetap luber
    // melewati tepi kartu (mis. "Pertama tempat anak tumbuh dan belajar").
    const lines52=(text,maxW)=>{
     let z=16;const fits=(zz)=>{g.save();g.font='800 '+zz+'px "NunitoK","Trebuchet MS",sans-serif';
      const words=String(text).split(' '),ls=[];let cur='';
      for(const wd of words){const t=cur?cur+' '+wd:wd;if(g.measureText(t).width<=maxW||!cur)cur=t;else{ls.push(cur);cur=wd}}
      if(cur)ls.push(cur);g.restore();return ls};
     let ls=fits(z);while(ls.length>2&&z>10){z--;ls=fits(z)}
     if(ls.length>2)ls=[ls[0],ls.slice(1).join(' ')];
     return{ls,z};
    };
    P.cards.forEach(cd=>{
     if(!cd.drag){cd.x+=(cd.hx-cd.x)*Math.min(1,dt*10);cd.y+=(cd.hy-cd.y)*Math.min(1,dt*10)}
     const w=cd.text.length>10?196:168,h=72,x=cd.x-w/2,y=cd.drag?cd.y-h/2-26:cd.y-h/2+bob0(cd);
     // bayangan + kartu kertas
     rr(x+3,y+4,w,h,14,'#33200f',null);rr(x,y,w,h,14,'#fff6e2',null);
     const iconX=gi<2;
     if(iconX)tx(emo52(cd.text),x+26,y+h/2,28,'#20233a'); // v57-logicfix: ikon emoji (sering 🍎) hanya TK; SD+ kartu teks murni
     const{ls,z}=lines52(cd.text,w-(iconX?52:28));
     const cx=iconX?x+52+(w-52)/2:x+w/2;
     ls.forEach((ln,k)=>tx(ln,cx,y+h/2+(k-(ls.length-1)/2)*19,z,'#20233a'));
    });
    tx('Ronde '+(P.round+1)+'/3',W/2,415,16,'#ffe27a');
   },
  down(p){
   if(!P||done)return;
   if(P.mode==='collect'){
    if(P.subKind==='sub'&&p.x>W/2-95&&p.x<W/2+95&&p.y>392&&p.y<438){
     if(P.basket===P.target){say('Pas! Ada '+P.target+' buah di keranjang.',4);win()}
     else fail(P.basket<P.target?'Masih kurang. Masukkan lagi sampai pas.':'Kelebihan. Ketuk keranjang untuk mengembalikan satu.');
     return}
    // ketuk keranjang (mode sub) -> kembalikan satu
    if(P.subKind==='sub'&&Math.hypot(p.x-645,p.y-300)<75){
     const f=[...P.fruits].reverse().find(x=>x.collected);
     if(f){f.collected=false;P.basket--;tone(320,.08,'triangle',.1)}return}
    for(const f of P.fruits){if(!f.collected&&Math.hypot(p.x-f.x,p.y-f.y)<36){f.drag=true;f.sx=p.x;f.sy=p.y;P.drag=f;tone(600,.06,'sine',.1);return}}
   }else if(P.mode==='catchnum'){P.tx=cl(p.x,60,740)}
   else if(P.mode==='dragcard'){
    for(const cd of P.cards){const w=cd.text.length>10?196:168;if(Math.abs(p.x-cd.x)<w/2+8&&Math.abs(p.y-cd.y)<44){cd.drag=true;cd.sx=p.x;cd.sy=p.y;P.drag=cd;tone(560,.06,'sine',.1);return}}
   }
  },
  move(p){
   if(!P||done)return;
   if(P.mode==='catchnum')P.tx=cl(p.x,60,740);
   if(P.drag){P.drag.x=p.x;P.drag.y=p.y}
  },
  up(p){
   if(!P||done)return;
   const d=P.drag;P.drag=null;if(!d)return;
   if(P.mode==='collect'){
    d.drag=false;
    const tapped=Math.hypot(p.x-(d.sx??p.x),p.y-(d.sy??p.y))<14;
    if(tapped||Math.hypot(p.x-645,p.y-300)<125){
     d.collected=true;P.basket++;puff(645,275,'#ffd166',8);tone(480+P.basket*35,.12,'sine',.13);buzz(8);
     if(P.subKind!=='sub'&&P.basket>=P.fruits.length){say('Semua buah terkumpul. Kerja bagus!',4);win()}
    }
   }else if(P.mode==='dragcard'){
    d.drag=false;
    // v57-fix: ketukan pada kartu = langsung coba jawaban (tidak wajib menyeret jauh ke atas);
    // kotak jatuhnya juga diperlebar toleransinya
    const tapped=Math.hypot(p.x-(d.sx??p.x),p.y-(d.sy??p.y))<16;
     const inBox=tapped||(p.x>W/2-190&&p.x<W/2+190&&p.y>150&&p.y<262); // selaras kotak y165–245 (v57-logicfix2)
    if(inBox&&d.correct){
      P.round++;puff(W/2,205,'#7dff9a',16);tone(620,.16,'sine',.15);buzz(16);
     if(P.round>=3){say('Tiga ronde selesai. Kamu hebat!',4);win()}
     else this.deal52();
    }else if(inBox){fail('Bukan kartu itu. Seret kartu yang lain.');tone(170,.14,'sawtooth',.09);buzz([20,20])}
   }
  }
 };
 function bob0(cd){return Math.sin(P.t*2+cd.x*.05)*2}

 // ---------- 3) teks atas harus NYAMBUNG dengan isi layar ----------
// Strip RUMUS + petunjuk diturunkan dari modul/topik FINAL setelah semua routing,
// bukan dari data materi per nomor level (yang bisa beda topik dengan modul hasil routing).
 const RM52=[
  [/neraca persamaan/i,'ax + b = cx + d  →  (a−c)x = d−b','Apa yang dilakukan di satu sisi harus dilakukan di sisi lain'],
  [/neraca|seimbang/i,'timbangan harus seimbang','Kedua sisi sama beratnya. Tambah atau kurangi sampai pas'],
  [/model pecahan/i,'a/b = (a×k)/(b×k)','Penyebut sama baru bisa dijumlah'],
  [/nilai tempat/i,'123 = 1×100 + 2×10 + 3×1','Posisi menentukan nilai, bukan bentuk angkanya'],
  [/laboratorium grafik/i,'y = ax + b; gradien m = Δy/Δx','Grafik menceritakan hubungan dua besaran'],
  [/eksplorasi data/i,'mean = Σx / n; median = nilai tengah','Rata-rata sensitif terhadap nilai ekstrem'],
  [/jelajah sel/i,'sel → jaringan → organ → sistem','Unit terkecil yang hidup adalah sel'],
  [/organ tubuh/i,'struktur mengikuti fungsi','Bentuk organ sesuai tugasnya'],
  [/fotosintesis/i,'6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂','Cahaya mengubah air dan CO₂ jadi gula'],
  [/rantai makanan/i,'produsen → konsumen → dekomposer','Energi menyusut di setiap tingkat'],
  [/persilangan|mendel/i,'Aa × Aa → 1AA : 2Aa : 1aa','Fenotipe dominan muncul 3 : 1'],
  [/setarakan reaksi/i,'jumlah atom kiri = jumlah atom kanan','Koefisien bisa diubah, indeks tidak'],
  [/wujud|kalor/i,'Q = m × c × ΔT','Panas mengalir dari panas ke dingin'],
  [/skala ph|ph\b/i,'pH = −log[H⁺]','pH < 7 asam, pH > 7 basa'],
  [/bangun atom/i,'nomor atom = jumlah proton','Elektron menentukan sifat kimia'],
  [/rangkaian listrik/i,'V = I × R; R seri = ΣR','Arus sama di rangkaian seri'],
  [/cermin/i,'1/f = 1/s + 1/s′','Cahaya memantul dengan sudut sama'],
  [/bandul/i,'T = 2π√(L/g)','Periode bergantung panjang tali, bukan massa'],
  [/bidang miring/i,'semakin landai semakin ringan','Benda meluncur lebih pelan di bidang landai'],
  [/rakit molekul|molekul/i,'atom berikatan sesuai valensi','H₂O = 2 hidrogen + 1 oksigen'],
  [/susun kalimat/i,'Subjek + Predikat + Keterangan','Kalimat runtut lebih mudah dipahami'],
  [/peta kepulauan|atlas|iklim|ketinggian/i,'suhu turun ≈ 6,5°C per 1.000 m','Makin tinggi tempatnya, makin dingin'],
  [/jarak planet|planet/i,'Mercury terdekat, Neptunus terjauh','Dari Matahari: Merkurius sampai Neptunus'],
  [/urutan peristiwa|linimasa/i,'sebab → peristiwa → akibat','Kronologi membantu logika sejarah'],
  [/program robot/i,'input → proses → output','Robot mengikuti perintah urut'],
  [/anggaran/i,'pemasukan − pengeluaran = sisa','Prioritas menentukan alokasi'],
  [/bengkel angka/i,'a + b = c ⇒ c − b = a','Cek jawaban dengan operasi balik'],
  [/aksi dan dampak/i,'tindakan → dampak → refleksi','Setiap pilihan punya konsekuensi'],
  [/kaktus/i,'air + cahaya → pertumbuhan','Kaktus menyimpan air di batang'],
  [/campur warna|buat warna/i,'warna primer + sekunder','Campurkan warna dengan berani'],
  [/terapung|garam/i,'massa jenis air garam lebih besar','Telur mengapung karena airnya lebih berat'],
  [/mendidih/i,'air mendidih pada 100°C','Gelembung muncul makin banyak saat air panas'],
  [/tanaman tumbuh|tumbuh/i,'air + cahaya → pertumbuhan','Beri tanaman air dan sinar matahari'],
  [/siang|malam/i,'matahari terbit di timur','Siang hari terang, malam hari gelap'],
  [/gelas ukur|isi gelas/i,'satuan mililiter (ml)','Tuang pelan-pelan sampai garisnya'],
  [/bilangan biner|biner/i,'biner hanya 0 dan 1','Baca bit dari kanan: 1, 2, 4, 8…'],
  [/pola nada|nada/i,'Do · Re · Mi · Sol','Pola nada naik-turun membentuk melodi'],
  [/denyut|latihan/i,'denyut naik saat bergerak','Olahraga membuat jantung berdetak lebih cepat'],
  [/geometri|sudut|diagonal/i,'jumlah sudut segitiga 180°','Ubah sisi dan amati sudutnya berubah'],
  [/percakapan situasional|kalimat dalam situasi/i,null,'Sesuaikan jawaban dengan situasinya']
 ];
 const SUB52=[
  [/matematika|numerasi/i,'a + b = c','Hitung dengan teliti, boleh pakai jari'],
  [/inggris|english/i,'Where is the book? → It is on the table','Tanya jawab memakai konteks tempat'],
  [/bahasa indonesia|bahasa & literasi|literasi/i,'kata disusun berurutan','Baca baik-baik, lalu susun dengan teliti'],
  [/ipa|fisika|kimia|biologi|sains|eksplor/i,'amati, lalu coba','Pengamatan membuat kita paham'],
  [/ips|sosiolog|sejarah|geografi|budaya/i,'sebab → akibat','Perhatikan urutan peristiwanya'],
  [/pancasila|pkn|agama|nilai|karakter|kewarganegaraan/i,'tindakan → dampak → refleksi','Pilih sikap yang baik dan bertanggung jawab'],
  [/pjok|motorik|olahraga|kesehat/i,'gerak yang sehat','Lakukan dengan aman dan gembira'],
  [/seni|musik|prakarya/i,'pola dan warna','Berani berkreasi dengan caramu'],
  [/informatika|teknologi|komputer|koding/i,'input → proses → output','Jelajahi dengan rasa ingin tahu']
 ];
 const norm52=t=>String(t||'').toLowerCase().replace(/\s+/g,' ').trim();
 function fixText52(){
  if(!L)return;
  const t=String(L.t||''),s=String(L.s||'');
  if(L.X&&L.X.k==='story'&&typeof ST24!=='undefined'&&ST24.s&&ST24.s[1]){
   L.rumus=ST24.s[1].join(' ');L.insight=ST24.s[3]||'';L.p='Seret kata berurutan jadi kalimat yang pas';return}
  if(L.X&&L.X.w&&/susun kata/i.test(t)){
   L.rumus='Kata: '+String(L.X.w).toUpperCase();L.insight='Seret hurufnya berurutan dari kiri ke kanan.';return}
  for(const[re,r,i]of RM52){
   if(re.test(t)){
    if(r){L.rumus=r;L.insight=i;
     if(/percakapan situasional/i.test(t))L.p='Seret kata berurutan jadi kalimat yang pas';
     return}
    break}
  }
  const row=(typeof GN!=='undefined'&&window.MATERI&&window.MATERI[GN[gi]]&&window.MATERI[GN[gi]][li])||null;
  if(row&&norm52(row.t)===norm52(t)&&row.r){L.rumus=row.r;L.insight=row.i;return}
  for(const[re,r,i]of SUB52){if(re.test(s)||re.test(t)){L.rumus=r;L.insight=i;return}}
  L.rumus='bermain sambil belajar';L.insight='Pelan-pelan, kamu pasti bisa';
 }

 // ---------- 4) routing terakhir ----------
 const sd52=startLevel;
 startLevel=function(){
  sd52();
  if(!L||done)return;
  if(L.m==='lab'&&L.X&&L.X.k==='catch'){L.X={...L.X,k:'word'};setWH(800,450);M.lab.init()}
  else if(L.m==='calc'){L.m='play52';setWH(800,450);M.play52.init()}
  fixText52();
 };
})();
