// ===== v24: eksperimen per mapel — mengurangi kabel/seret/tangkap huruf berulang =====
// Dipasang setelah v23. Memakai dispatcher M.lab yang sama: menu, Grid, kucing
// Ubi, latar laut, dan alur level tidak berubah. Modul lama tetap berfungsi.
//
// story    : Bahasa -> susun kalimat kontekstual + balasan dialog
// civic    : Pancasila/Agama -> pilih sikap, lihat dampaknya
// healthlab: PJOK -> atur usaha, amati denyut & zona latihan
// binary   : Informatika -> nyalkan bit 8-bit, baca nilai desimal
// timeline : Sejarah -> telusuri rantai sebab-akibat
// atlas    : Geografi -> ubah ketinggian, amati suhu & zona
// compose  : Seni/Musik -> susun pola nada, putar hasilnya
// molecule : Kimia -> rakit molekul sesuai valensi
// ramp     : Fisika -> bidang miring, gravitasi, gesekan, waktu
// geom     : Matematika -> ubah sisi, amati sudut & diagonal
// =========================================================================

Object.assign(window.BGX=window.BGX||{}, {
  story:'#46699c', civic:'#a05880', healthlab:'#ad5054', binary:'#3d5a8a',
  timeline:'#7b6946', atlas:'#3f7a86', compose:'#754d9c', molecule:'#4c8a6c',
  ramp:'#8a6a3f', geom:'#4a7aa5'
});
const hit24=(p,x,y,w,h)=>p.x>=x&&p.x<=x+w&&p.y>=y&&p.y<=y+h;
const hdr24=(main,sub)=>{
  // v57: soal = teks judul gaya game (outline + bibir 3D); instruksi = pil putih kecil, bukan teks abu-abu ala web
  const L2=wrap(String(main||''),26).slice(0,2),z=L2.length>1?24:(L2[0]&&L2[0].length<=12?40:30);
  L2.forEach((s,i)=>OTX(s,W/2,(L2.length>1?82:88)+i*(z+5),z));
  if(sub){const t=String(sub);let fz=14;g.save();g.font='800 14px x';const w0=g.measureText(t).width;if(w0>W-70)fz=Math.max(10.5,14*(W-70)/w0);g.font='800 '+fz+'px x';const w=Math.min(W-30,g.measureText(t).width+32);g.restore();
    g.save();g.fillStyle='#fff';g.strokeStyle='#4a3420';g.lineWidth=2.5;g.beginPath();g.roundRect(W/2-w/2,122,w,27,13.5);g.fill();g.stroke();g.restore();tx(t,W/2,135.5,fz,'#4a3420')}
};
const tap24=()=>{tone(520,.06,'triangle',.12);buzz(6)};

// ─────────────────────────────── STORY ─────────────────────────────────────
const SEN24={
  en:[
    ['At the library: ask to borrow a book.',['May','I','borrow','this','book','please','?'],'Librarian: Of course, here you are.','"May I ... please?" is a polite request.'],
    ['At school: ask a friend for help.',['Can','you','help','me','please','?'],'Friend: Sure, I can help.','"Can you ... please?" asks politely.'],
    ['Morning: greet your teacher.',['Good','morning','Teacher',',','how','are','you','?'],'Teacher: Good morning! I am fine.','A greeting is followed by a question.']
  ],
  id:[
    ['Di toko: minta membeli buku.',['Boleh','saya','membeli','buku','itu','?'],'Penjaga: Tentu, ini bukunya.','"Boleh saya ...?" sopan untuk meminta.'],
    ['Di rumah: tawarkan bantuan.',['Saya','boleh','membantu','Ibu','?'],'Ibu: Terima kasih, nak.','Menawarkan bantuan dengan kata "boleh".'],
    ['Pagi hari: sapa teman.',['Selamat','pagi',',','apa','kabar','?'],'Teman: Selamat pagi, kabarku baik.','Sapaan pagi diikuti pertanyaan kabar.']
  ]
};
let ST24={};
const CHIPC24=['#ff8fa3','#ffd166','#6ec6a1','#74b9ff','#b794f6'];
const flyStart24=(i,fx,fy)=>{const w=ST24.s[1],aw=Math.min(82,730/w.length),k=ST24.picked.length-1;ST24.fly.push({k,i,t:0,fx,fy,tx:W/2-w.length*aw/2+k*aw+aw/2,ty:204,thrown:0})};
const flying24=k=>ST24.fly.some(f=>f.k===k&&f.t<1);
// kucing memegang kata lalu melemparnya ke kotak jawaban
const CAT2={};
const cat2=k=>{if(!CAT2[k]){const i=new Image();i.src=(window.CAT2_DATA&&window.CAT2_DATA[k])||('assets/cat2/'+k+'.webp');CAT2[k]=i}return CAT2[k]};
// kucing naik dari bawah memegang kata (hold), melempar (jump), lalu sorak (cheer)
const flyDraw24=dt=>{const w=ST24.s[1],aw=Math.min(82,730/w.length),CH=150;
 ST24.fly.forEach(f=>{f.t+=dt/1.0;if(f.t>=1.1)return;const t=f.t,hold=.36,rise=Math.min(1,t/.2);
  const hold_=t<hold;
  const im=cat2('hold');
  const cw=im.naturalWidth?CH*im.naturalWidth/im.naturalHeight:CH*.7;
  const top=hold_?(H_BOTTOM24-CH*.1)-rise*CH*.92:(H_BOTTOM24-CH*.92);
  const alpha=t>1?1-(t-1)/.1:1;
  if(im.naturalWidth){g.save();g.globalAlpha=Math.max(0,alpha);g.drawImage(im,f.fx-cw/2,top,cw,CH);g.restore()}
  let cx=f.fx,cy=top+CH*.56,rot=0,sc=1;
  if(hold_){ wob24=Math.sin(t*30)*.04; rot=wob24 }
  else{
   if(!f.thrown){f.thrown=1;tone(330,.1,'triangle',.12);tone(660,.12,'sine',.08,.05)}
   const u=(t-hold)/(1-hold),e=u*u*(3-2*u),sx=f.fx,sy=top+CH*.56;
   cx=sx+(f.tx-sx)*e;cy=sy+(f.ty-sy)*e-Math.sin(u*Math.PI)*170;rot=u*Math.PI*2*(f.tx>sx?1:-1);sc=1+Math.sin(u*Math.PI)*.18}
  const cw2=Math.min(138,aw*1.6)-6;g.save();g.globalAlpha=Math.max(0,alpha);g.translate(cx,cy);g.rotate(rot);g.scale(sc,sc);rr(-cw2/2,-22,cw2,44,9,CHIPC24[f.i%5],null);tx(w[f.i],0,0,15,'#20233a');g.restore();
  if(!hold_&&t>=1&&!f.landed){f.landed=1;tone(520+f.k*60,.12,'triangle',.12);buzz(8)}});
 ST24.fly=ST24.fly.filter(f=>f.t<1.1)};
let wob24=0;const H_BOTTOM24=450;
const story24={
  init(){
    const en=/inggris|english/i.test(L.s||'');
    const set=SEN24[en?'en':'id'];
    ST24={set,s:set[(li+gi)%set.length],picked:[],tries:0,fly:[]};
    L.p='Susun kalimat sesuai situasi';
    L.h=['Baca situasinya: '+ST24.s[0],'Awali dengan kata "'+ST24.s[1][0]+'".','Susun kata berurutan dari kiri.'];
  },
  draw(dt){
    const s=ST24.s,w=s[1];
    hdr24(s[0],L.t||'');
    tx('KETUK KATA BERURUTAN',W/2,164,12,'#ffffffaa');
    const aw=Math.min(82,730/w.length),ax=W/2-w.length*aw/2;
    w.forEach((word,i)=>{
      const x=ax+i*aw;
      rr(x+2,182,aw-4,44,9,'#ffffff22',null);
      if(i<ST24.picked.length&&!flying24(i)){rr(x+2,182,aw-4,44,9,'#7dff9a55',null);tx(w[ST24.picked[i]],x+aw/2,204,aw<70?13:16,'#fff')}
    });
    const cols=5,bw=138,bx=W/2-cols*bw/2;
    w.forEach((word,i)=>{
      const r=Math.floor(i/cols),c=i%cols,x=bx+c*bw,y=248+r*54;
      const used=ST24.picked.includes(i);
      rr(x+3,y,bw-6,44,9,used?'#ffffff22':['#ff8fa3','#ffd166','#6ec6a1','#74b9ff','#b794f6'][i%5],null);
      tx(word,x+bw/2,y+22,15,used?'#ffffff77':'#20233a');
    });
    flyDraw24(dt);
    rr(W/2+96,368,96,34,10,'#ffffff33',null);tx('HAPUS',W/2+144,385,13,'#fff');
    rr(W/2+204,368,96,34,10,'#3ecf7255',null);tx('CEK',W/2+252,385,13,'#fff');
    if(ST24.tries>=2)tx('Petunjuk: awali dengan "'+w[0]+'"',W/2,356,12,'#ffe27a');
    if(done){tx(s[2],W/2,414,15,'#7dff9a');tx(s[3],W/2,434,12,'#ffffffbb')}
  },
  down(p){
    if(done)return;
    const w=ST24.s[1],cols=5,bw=138,bx=W/2-cols*bw/2;
    w.forEach((word,i)=>{
      const r=Math.floor(i/cols),c=i%cols;
      if(hit24(p,bx+c*bw+3,248+r*54,bw-6,44)&&!ST24.picked.includes(i)){ST24.picked.push(i);tap24();flyStart24(i,bx+c*bw+bw/2,248+r*54+22)}
    });
    const aw=Math.min(82,730/w.length),ax=W/2-w.length*aw/2;
    for(let k=0;k<ST24.picked.length;k++){
      if(hit24(p,ax+k*aw+2,182,aw-4,44)){ST24.picked.splice(k,1);ST24.fly=[];tone(280,.07,'triangle',.1);return}
    }
    if(hit24(p,W/2+96,368,96,34)){ST24.picked=[];ST24.fly=[];tone(280,.07,'triangle',.1);return}
    if(hit24(p,W/2+204,368,96,34)){
      const built=ST24.picked.map(i=>w[i]).join(' ');
      if(built===w.join(' ')){say(ST24.s[2]+'  '+ST24.s[3],5);win()}
      else{ST24.tries++;fail('Kalimatnya belum pas. Perhatikan situasinya.');tone(180,.16,'sawtooth',.1)}
    }
  },
  move(){},up(){}
};

// ─────────────────────────────── CIVIC ─────────────────────────────────────
const SIT24=[
  ['Teman lupa membawa pensil sebelum ujian.',['Pinjamkan pensilmu','Biarkan saja','Tertawakan dia'],['Kamu menunjukkan empati dan gotong royong.','Temanmu tetap kebingungan.','Temanmu merasa malu.'],[1,0,-1]],
  ['Kamu menemukan dompet berisi uang.',['Serahkan ke guru','Ambil uangnya','Simpan di laci'],['Kamu bersikap jujur dan amanah.','Ini merugikan pemiliknya.','Pemilik tetap kehilangan dompet.'],[1,-1,0]],
  ['Teman baru belum punya teman bermain.',['Ajak bergabung','Abaikan saja','Suruh pulang'],['Kamu menyambut dan menghargai perbedaan.','Dia merasa sendiri.','Dia merasa tidak diterima.'],[1,0,-1]]
];
let CV24={};
const civic24={
  init(){CV24={i:0,c:-1,impact:0};L.p='Pilih sikap, lalu lihat dampaknya';},
  draw(dt){
    const s=SIT24[Math.min(CV24.i,2)];
    hdr24(s[0],'SITUASI '+Math.min(CV24.i+1,3)+'/3 · '+(L.s||''));
    s[1].forEach((c,i)=>{
      const y=182+i*64,on=CV24.c===i;
      rr(140,y,520,54,12,on?(s[3][i]>0?'#3ecf7255':s[3][i]<0?'#ff575755':'#ffd16655'):'#ffffff22',null);
      tx(c,W/2,y+27,16,'#fff');
    });
    if(CV24.c>=0){
      tx(s[2][CV24.c],W/2,388,14,s[3][CV24.c]>0?'#7dff9a':'#ffb0b0');
      rr(W/2+136,406,152,34,10,'#3ecf7255',null);tx(CV24.i>=2?'SELESAI':'LANJUT',W/2+212,423,13,'#fff');
    }else tx('Ketuk salah satu sikap',W/2,388,13,'#ffffffaa');
  },
  down(p){
    if(done)return;
    const s=SIT24[CV24.i];
    if(CV24.c<0){
      s[1].forEach((c,i)=>{if(hit24(p,140,182+i*64,520,54)){CV24.c=i;CV24.impact+=s[3][i];tap24();puff(W/2,210+i*64,'#ffe27a',8)}});
    }else if(hit24(p,W/2+136,406,152,34)){
      CV24.i++;CV24.c=-1;
      if(CV24.i>=SIT24.length){say(CV24.impact>=2?'Empati, kejujuran, dan gotong royong membuatmu memilih sikap terbaik.':'Setiap pilihan punya dampak. Pilih yang membantu orang lain.',5);win()}
    }
  },
  move(){},up(){}
};

// ────────────────────────────── HEALTHLAB ──────────────────────────────────
let HL24={};
const HL_ZONES=[
  {name:'Istirahat',    min:50,  max:69,  col:'#90caf9',bg:'#1a3a5c'},
  {name:'Ringan',       min:70,  max:99,  col:'#a5d6a7',bg:'#1a3d2a'},
  {name:'Sedang',       min:100, max:124, col:'#fff59d',bg:'#3d3800'},
  {name:'Target 60-70%',min:125, max:146, col:'#69f0ae',bg:'#004d2a'},
  {name:'Keras',        min:147, max:179, col:'#ffb74d',bg:'#3d2000'},
  {name:'Maks!',        min:180, max:200, col:'#ef9a9a',bg:'#4d0000'}
];
const HL_ACTS=[
  {label:'Istirahat',   cat:'cat_09',speed:0,  sweat:0},
  {label:'Jalan santai',cat:'cat_09',speed:0.5,sweat:0},
  {label:'Joging',      cat:'cat_05',speed:1,  sweat:1},
  {label:'Lari',        cat:'cat_05',speed:2,  sweat:2},
  {label:'Sprint',      cat:'cat_06',speed:3.5,sweat:3}
];
const HL_catImg2=pose=>{if(!HL24._ci)HL24._ci={};if(!HL24._ci[pose]){const im=new Image();im.src='assets/v37/'+pose+'.webp';HL24._ci[pose]=im}return HL24._ci[pose]};
const healthlab24={
  init(){HL24={e:2,ok:0,bpm:112,dispBpm:112,ekgPhase:0,catX:200,catBob:0,sweatParts:[],shake:0,holdT:0,btnPressL:0,btnPressR:0,_ci:{}};L.p='Atur intensitas latihan sampai denyut masuk zona target (hijau)';},
  draw(dt){
    if(!HL24._ci)HL24._ci={};
    const e=HL24.e,act=HL_ACTS[e];
    const targetBpm=70+e*30;
    HL24.bpm+=(targetBpm-HL24.bpm)*Math.min(1,dt*3);
    HL24.dispBpm+=(HL24.bpm-HL24.dispBpm)*Math.min(1,dt*8);
    const bpm=Math.round(HL24.dispBpm);
    const zone=HL_ZONES.find(z=>bpm>=z.min&&bpm<=z.max)||HL_ZONES[0];
    const isTarget=bpm>=125&&bpm<=146;
    HL24.ekgPhase+=dt*(bpm/60)*1.8;
    HL24.catBob+=dt*5*(1+act.speed*.6);
    const catSpeed=act.speed*160+30;
    HL24.catX+=catSpeed*dt;
    if(HL24.catX>W+60)HL24.catX=-60;
    if(act.sweat>0&&Math.random()<act.sweat*dt*4)HL24.sweatParts.push({x:HL24.catX+rnd(-18,18),y:380+rnd(-20,0),vx:rnd(-25,25),vy:rnd(-60,-20),t:0,m:rnd(.5,.9)});
    HL24.sweatParts.forEach(p=>{p.t+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=120*dt});
    HL24.sweatParts=HL24.sweatParts.filter(p=>p.t<p.m);
    if(HL24.shake>0)HL24.shake=Math.max(0,HL24.shake-dt*4);
    if(HL24.btnPressL>0)HL24.btnPressL=Math.max(0,HL24.btnPressL-dt*5);
    if(HL24.btnPressR>0)HL24.btnPressR=Math.max(0,HL24.btnPressR-dt*5);
    hdr24(act.label,bpm+' denyut/menit');
    // zona bar
    const zx=60,zy=140,zw=680,zh=22;
    const zbpm=[50,70,100,125,147,180,200],znames=['Istirahat','Ringan','Sedang','Target','Keras','Maks'];
    for(let i=0;i<6;i++){
      const x1=zx+(zbpm[i]-50)/(200-50)*zw,x2=zx+(zbpm[i+1]-50)/(200-50)*zw,zon=HL_ZONES[i];
      g.fillStyle=zon.col;g.globalAlpha=.22+(i===3?.2:0);
      g.beginPath();g.roundRect(x1,zy,x2-x1,zh,i===0?[zh/2,0,0,zh/2]:i===5?[0,zh/2,zh/2,0]:0);g.fill();g.globalAlpha=1;
      if(i===3){g.strokeStyle='#69f0ae';g.lineWidth=2;g.setLineDash([4,3]);g.beginPath();g.roundRect(x1,zy-2,x2-x1,zh+4,2);g.stroke();g.setLineDash([])}
      if(x2-x1>38)tx(znames[i],x1+(x2-x1)/2,zy+zh/2+1,9,zon.col+'dd')
    }
    const needX=zx+(bpm-50)/(200-50)*zw;
    g.save();if(HL24.shake>.1)g.translate(Math.sin(T*40)*HL24.shake*3,0);
    g.fillStyle=isTarget?'#69f0ae':'#fff';g.strokeStyle='rgba(0,0,0,.4)';g.lineWidth=2;
    g.beginPath();g.moveTo(needX,zy-6);g.lineTo(needX-6,zy-16);g.lineTo(needX+6,zy-16);g.closePath();g.fill();g.stroke();g.restore();
    // monitor EKG
    const mx=60,my=176,mw=680,mh=120;
    rr(mx,my,mw,mh,14,zone.bg+'cc',null);
    g.save();g.globalAlpha=.12;g.strokeStyle=zone.col;g.lineWidth=.8;
    for(let gx=mx+34;gx<mx+mw;gx+=34){g.beginPath();g.moveTo(gx,my+4);g.lineTo(gx,my+mh-4);g.stroke()}
    for(let gy=my+24;gy<my+mh;gy+=24){g.beginPath();g.moveTo(mx+4,gy);g.lineTo(mx+mw-4,gy);g.stroke()}
    g.restore();
    g.save();g.beginPath();g.rect(mx+2,my+2,mw-4,mh-4);g.clip();
    const cy2=my+mh/2;
    if(isTarget){g.save();g.globalAlpha=.18+.12*Math.sin(T*4);const gr2=g.createLinearGradient(mx,cy2-30,mx,cy2+30);gr2.addColorStop(0,'transparent');gr2.addColorStop(.5,'#69f0ae');gr2.addColorStop(1,'transparent');g.fillStyle=gr2;g.fillRect(mx,cy2-30,mw,60);g.restore()}
    g.strokeStyle=zone.col;g.lineWidth=3;g.lineCap='round';g.lineJoin='round';g.shadowColor=zone.col;g.shadowBlur=isTarget?8:4;
    g.beginPath();
    for(let i=0;i<mw-4;i++){
      const ph=HL24.ekgPhase-(i/(mw-4))*4.5,ph1=((ph%1)+1)%1;
      let amp=0;
      if(ph1<.07)amp=ph1/.07*4*(bpm/80);
      else if(ph1<.12)amp=(1-(ph1-.07)/.05)*24*(bpm/80);
      else if(ph1<.14)amp=-(1-(ph1-.12)/.02)*12*(bpm/80);
      else if(ph1<.18)amp=(1-(ph1-.14)/.04)*7*(bpm/80);
      else if(ph1<.22)amp=(1-(ph1-.18)/.04)*3*(bpm/80);
      else amp=Math.sin(ph1*Math.PI*2)*.8*(bpm/80);
      if(i===0)g.moveTo(mx+2+i,cy2-amp);else g.lineTo(mx+2+i,cy2-amp)
    }
    g.stroke();g.shadowBlur=0;g.restore();
    g.save();g.globalAlpha=.7;tx(bpm+'',mx+mw-24,my+mh-10,11,zone.col,'right');g.restore();
    // kucing berlari
    const catIm=HL_catImg2(act.cat),catH=86;
    const catW=catIm&&catIm.naturalWidth?catH*catIm.naturalWidth/catIm.naturalHeight:70;
    const catY=315-Math.abs(Math.sin(HL24.catBob*1.4))*8*act.speed;
    g.save();g.globalAlpha=0;g.fillStyle='#000';g.beginPath();g.ellipse(HL24.catX,catY+catH/2+3,catW*.38,6,0,0,Math.PI*2);g.fill();g.restore();
    HL24.sweatParts.forEach(p=>{const a=Math.max(0,1-p.t/p.m);g.save();g.globalAlpha=a*.7;g.fillStyle='#7ec8e3';g.beginPath();g.arc(p.x,p.y,3*(1-p.t/p.m)+1,0,Math.PI*2);g.fill();g.restore()});
    if(catIm&&catIm.naturalWidth){g.save();const flip=act.cat==='cat_06';g.translate(HL24.catX+(flip?-catW/2:catW/2),catY);if(flip)g.scale(-1,1);g.drawImage(catIm,-catW/2,-catH/2,catW,catH);g.restore()}
    // status zona
    const statusY=320;
    rr(W/2-200,statusY,400,36,10,zone.bg+'cc',null);g.strokeStyle=zone.col;g.lineWidth=1.5;g.beginPath();g.roundRect(W/2-200,statusY,400,36,10);g.stroke();
    tx('Zona: '+zone.name,W/2,statusY+18,15,zone.col);
    if(isTarget){
      HL24.holdT+=dt;const pct=Math.min(1,HL24.holdT/0.9);
      g.save();g.globalAlpha=.6+.4*Math.sin(T*6);rr(W/2-220,362,440,34,12,'#004d2a',null);g.strokeStyle='#69f0ae';g.lineWidth=2;g.beginPath();g.roundRect(W/2-220,362,440,34,12);g.stroke();g.globalAlpha=1;
      tx('60-70% HR Maks - Zona Latihan Optimal!',W/2,379,13,'#69f0ae');
      rr(W/2-100,398,200,8,4,'rgba(255,255,255,.18)',null);rr(W/2-100,398,200*pct,8,4,'#69f0ae',null);g.restore()
    }else{HL24.holdT=0;g.save();g.globalAlpha=.65;tx(bpm<125?'Tambah intensitas':'Kurangi intensitas',W/2,375,13,'#ffffffaa');g.restore()}
    // tombol
    const bSize=72,bY=406,bL=W/2-220,bR=W/2+148;
    rr(bL,bY,bSize,bSize,18,'rgba(255,255,255,'+(0.18+HL24.btnPressL*.12)+')',null);g.strokeStyle='rgba(255,255,255,.4)';g.lineWidth=2;g.beginPath();g.roundRect(bL,bY,bSize,bSize,18);g.stroke();
    g.save();g.translate(bL+bSize/2,bY+bSize/2);g.scale(1-HL24.btnPressL*.08,1-HL24.btnPressL*.08);tx('-',0,2,32,'#fff');g.restore();
    rr(bR,bY,bSize,bSize,18,'rgba(255,255,255,'+(0.18+HL24.btnPressR*.12)+')',null);g.strokeStyle='rgba(255,255,255,.4)';g.lineWidth=2;g.beginPath();g.roundRect(bR,bY,bSize,bSize,18);g.stroke();
    g.save();g.translate(bR+bSize/2,bY+bSize/2);g.scale(1-HL24.btnPressR*.08,1-HL24.btnPressR*.08);tx('+',0,2,32,'#fff');g.restore();
    for(let i=0;i<5;i++){const ix=W/2-72+i*36,iy=bY+bSize/2;ci(ix,iy,i<=e?10:6,i<=e?zone.col:'rgba(255,255,255,.25)');if(i===e){g.save();g.globalAlpha=.3+.2*Math.sin(T*5);ci(ix,iy,14,zone.col);g.restore()}}
    if(!done&&isTarget&&HL24.holdT>0.9){say(bpm+' denyut/menit = 60-70% dari HR maks. Zona terbaik untuk kesehatan jantung!',5);win()}
  },
  down(p){
    if(done)return;
    const bSize=72,bY=406,bL=W/2-220,bR=W/2+148;
    if(hit24(p,bL,bY,bSize,bSize)){HL24.e=cl(HL24.e-1,0,4);HL24.btnPressL=1;HL24.shake=.4;tap24();tone(280,.08,'triangle',.12);buzz(8);puff(bL+bSize/2,bY+bSize/2,'#90caf9',6)}
    if(hit24(p,bR,bY,bSize,bSize)){HL24.e=cl(HL24.e+1,0,4);HL24.btnPressR=1;HL24.shake=.4;tap24();tone(440,.08,'triangle',.12);buzz(8);puff(bR+bSize/2,bY+bSize/2,'#ef9a9a',6)}
  },
  move(){},up(){}
};
let BN24={};
const binary24={
  init(){BN24={b:[0,0,0,0,0,0,0,0],tg:1+(li*7+gi)%63};L.p='Nyalkan bit sesuai nilai desimal';},
  draw(dt){
    const val=BN24.b.reduce((s,v,i)=>s+v*Math.pow(2,7-i),0);
    hdr24('Biner 8 bit → '+val+' desimal','Target: '+BN24.tg+' · nilai tempat 128 64 32 16 8 4 2 1');
    BN24.b.forEach((v,i)=>{
      const x=46+i*91;
      rr(x,190,80,88,12,v?'#7dff9a':'#ffffff33',null);
      tx(String(v),x+40,218,34,'#fff');
      tx(String(Math.pow(2,7-i)),x+40,258,13,'#ffffffaa');
    });
    tx('1 = nyala (dihitung)   0 = mati (abaikan)',W/2,312,14,'#ffffffcc');
    if(!done&&val===BN24.tg){say(val+' = '+BN24.b.join('')+'₂. Tiap bit bernilai 2 pangkat posisinya.',4);win()}
  },
  down(p){
    if(done)return;
    BN24.b.forEach((v,i)=>{
      const x=46+i*91;
      if(hit24(p,x,190,80,88)){BN24.b[i]=v?0:1;tap24();puff(x+40,230,BN24.b[i]?'#7dff9a':'#ffffff88',6)}
    });
  },
  move(){},up(){}
};

// ─────────────────────────────── TIMELINE ──────────────────────────────────
const EV24=[
  ['400','Kerajaan Kutai'],['671','Sriwijaya'],['1293','Majapahit'],['1945','Proklamasi']
];
let TL24={};
const timeline24={
  init(){TL24={next:0,shown:[]};L.p='Telusuri peristiwa dari yang paling awal';},
  draw(dt){
    hdr24('Linimasa sebab-akibat','Ketuk peristiwa ke-'+(Math.min(TL24.next+1,4)));
    g.strokeStyle='#ffffff88';g.lineWidth=5;g.beginPath();g.moveTo(100,258);g.lineTo(700,258);g.stroke();
    for(let k=0;k<TL24.shown.length-1;k++){
      const x1=112+TL24.shown[k]*192,x2=112+TL24.shown[k+1]*192;
      g.strokeStyle='#7dff9a';g.lineWidth=4;g.beginPath();g.moveTo(x1+28,238);g.lineTo(x2-28,238);g.stroke();
      g.fillStyle='#7dff9a';g.beginPath();g.moveTo(x2-28,238);g.lineTo(x2-38,232);g.lineTo(x2-38,244);g.fill();
    }
    EV24.forEach((e,i)=>{
      const x=112+i*192,on=TL24.shown.includes(i);
      ci(x,258,on?26:21,on?'#7dff9a':'#ffffff77');g.strokeStyle=INK;g.lineWidth=3;g.stroke();
      tx(e[0],x,308,18,'#fff');tx(e[1],x,336,13,'#ffffffcc');
    });
    tx('Hubungan: perdagangan → kota → kerajaan → kemerdekaan',W/2,400,13,'#ffe27a');
  },
  down(p){
    if(done)return;
    EV24.forEach((e,i)=>{
      if(Math.hypot(p.x-(112+i*192),p.y-258)<34){
        if(i===TL24.next){
          TL24.shown.push(i);TL24.next++;puff(112+i*192,258,'#7dff9a',10);tone(440+TL24.next*90,.2,'sine',.18);
          if(TL24.next>=4){say('Rantai sebab-akibat terbaca dari masa ke masa.',5);win()}
        }else fail('Peristiwa ini terjadi setelah yang belum terungkap.');
      }
    });
  },
  move(){},up(){}
};

// ──────────────────────────────── ATLAS ────────────────────────────────────
let AT24={};
const atlas24={
  init(){AT24={alt:250,tg:[1500,2500,3500,4500][li%4],ok:0};L.p='Ubah ketinggian, amati suhu & tumbuhan';},
  draw(dt){
    const a=AT24.alt,yOf=v=>330-cl(v/5000,0,1)*240;
    hdr24('Ketinggian '+a+' m · suhu ≈ '+(25-a*.0065).toFixed(1)+'°C','Target '+AT24.tg+' m · '+(a>=3500?'salju':a>=2500?'hutan pegunungan':a>=1000?'hutan sedang':'tropis'));
    [[0,1000,'#2f8f5b'],[1000,2500,'#6aa060'],[2500,3500,'#9b8f6a'],[3500,5000,'#e8f2ff']].forEach(b=>{
      g.fillStyle=b[2];g.fillRect(110,yOf(b[1]),580,yOf(b[0])-yOf(b[1]));
    });
    g.strokeStyle='#fff';g.lineWidth=4;g.beginPath();g.moveTo(110,330);g.lineTo(400,yOf(a));g.lineTo(690,330);g.stroke();
    const ty=yOf(AT24.tg);
    g.strokeStyle=Math.abs(a-AT24.tg)<=125?'#7dff9a':'#ffe27a';g.lineWidth=4;g.setLineDash([8,6]);
    g.beginPath();g.moveTo(100,ty);g.lineTo(700,ty);g.stroke();g.setLineDash([]);
    rr(W/2-190,368,70,44,10,'#ffffff33',null);tx('−',W/2-155,390,26,'#fff');
    rr(W/2+120,368,70,44,10,'#ffffff33',null);tx('+',W/2+155,390,26,'#fff');
    tx('Suhu turun ≈ 6,5°C per 1.000 m',W/2,424,13,'#ffffffaa');
    if(!done&&Math.abs(a-AT24.tg)<=125){AT24.ok+=dt;if(AT24.ok>0.9){say('Pada '+a+' m suhu ≈ '+(25-a*.0065).toFixed(1)+'°C.',4);win()}}else AT24.ok=0;
  },
  down(p){
    if(done)return;
    if(hit24(p,W/2-190,368,70,44)){AT24.alt=cl(AT24.alt-250,0,5000);tap24()}
    if(hit24(p,W/2+120,368,70,44)){AT24.alt=cl(AT24.alt+250,0,5000);tap24()}
  },
  move(){},up(){}
};

// ─────────────────────────────── COMPOSE ───────────────────────────────────
const NOTE24=['Do','Re','Mi','Sol'],FREQ24=[262,294,330,392];
let CP24={};
const compose24={
  init(){
    CP24={p:[0,0,0,0],tg:[(li+gi)%4,(li+gi+1)%4,(li*2+gi)%4,(li+gi+3)%4],played:0};
    L.p='Susun pola nada, lalu putar';
  },
  draw(dt){
    hdr24('POLA TARGET',CP24.tg.map(n=>NOTE24[n]).join('  ·  '));
    CP24.p.forEach((n,i)=>{
      const x=120+i*150;
      rr(x,184,124,146,14,['#ff8fa3','#ffd166','#6ec6a1','#74b9ff'][n],null);
      tx(NOTE24[n],x+62,230,22,'#20233a');
      for(let k=0;k<5;k++)ci(x+22+k*20,294,5+k*1.5,'#ffffff77');
    });
    rr(W/2-140,354,110,40,10,'#b794f655',null);tx('PUTAR',W/2-85,374,14,'#fff');
    rr(W/2+30,354,110,40,10,'#ffffff33',null);tx('ULANG',W/2+85,374,14,'#fff');
    if(!done&&CP24.played>0&&CP24.p.every((v,i)=>v===CP24.tg[i])){say('Pola nadamu tepat! Nada naik-turun membentuk melodi.',4);win()}
  },
  down(p){
    if(done)return;
    CP24.p.forEach((n,i)=>{
      const x=120+i*150;
      if(hit24(p,x,184,124,146)){CP24.p[i]=(n+1)%4;CP24.played=0;tone(FREQ24[CP24.p[i]],.28,'sine',.2);puff(x+62,258,'#ffe27a',6)}
    });
    if(hit24(p,W/2-140,354,110,40)){CP24.played=1;CP24.p.forEach((n,i)=>tone(FREQ24[n],.3,'sine',.18,i*.28))}
    if(hit24(p,W/2+30,354,110,40)){CP24.p=[0,0,0,0];CP24.played=0;tone(220,.1,'triangle',.12)}
  },
  move(){},up(){}
};

// ────────────────────────────── MOLECULE ───────────────────────────────────
const ATO24=[['H','#f4f7ff',1,1],['O','#ff6b6b',2,16],['C','#4a4a55',4,12],['N','#6ab7ff',3,14]];
const MOL24=[['Air','H₂O',[2,1,0,0]],['Karbon dioksida','CO₂',[0,2,1,0]],['Metana','CH₄',[4,0,1,0]],['Amonia','NH₃',[3,0,0,1]]];
let MO24={};
const molecule24={
  init(){MO24={c:[0,0,0,0],g:MOL24[(li+gi)%MOL24.length]};L.p='Rakit molekul sesuai valensi';},
  draw(dt){
    const m=MO24,cx=400,cy=224,arr=[];
    hdr24('Bangun '+m.g[0]+' '+m.g[1],'Valensi H=1 O=2 C=4 N=3');
    m.c.forEach((n,i)=>{for(let k=0;k<n;k++)arr.push(i)});
    arr.forEach((a,i)=>{
      const ang=i*2*Math.PI/Math.max(1,arr.length)-Math.PI/2;
      const x=cx+(i===0?0:96*Math.cos(ang)),y=cy+(i===0?0:72*Math.sin(ang));
      if(i>0){g.strokeStyle='#ffffffaa';g.lineWidth=6;g.beginPath();g.moveTo(cx,cy);g.lineTo(x,y);g.stroke()}
      ci(x,y,30,ATO24[a][1]);tx(ATO24[a][0],x,y,22,ATO24[a][0]==='H'?'#20233a':'#fff');
    });
    if(!arr.length)tx('Ketuk unsur di bawah untuk merakit',cx,cy,15,'#fff');
    const used=m.c.reduce((s,n,i)=>s+n*ATO24[i][2],0);
    const mass=m.c.reduce((s,n,i)=>s+n*ATO24[i][3],0);
    tx('Valensi '+used+' · massa ≈ '+mass+' g/mol',W/2,320,14,'#ffffffaa');
    ATO24.forEach((a,i)=>{
      const x=100+i*150;
      rr(x,346,120,42,10,a[1],null);tx(a[0]+' ('+a[2]+')',x+60,367,16,a[0]==='H'?'#20233a':'#fff');
      if(m.c[i]){ci(x+110,352,13,'#20233a');tx(String(m.c[i]),x+110,352,12,'#fff')}
    });
    rr(W/2+290,346,96,42,10,'#ffffff33',null);tx('HAPUS',W/2+338,367,13,'#fff');
    if(!done&&m.g[2].every((n,i)=>n===m.c[i])){say(m.g[1]+' selesai! Ikatan mengikuti valensi tiap unsur.',4);win()}
  },
  down(p){
    if(done)return;
    ATO24.forEach((a,i)=>{if(hit24(p,100+i*150,346,120,42)){MO24.c[i]=cl(MO24.c[i]+1,0,6);tap24()}});
    if(hit24(p,W/2+290,346,96,42)){MO24.c=[0,0,0,0];tone(260,.1,'triangle',.12)}
  },
  move(){},up(){}
};

// ──────────────────────────────── RAMP ─────────────────────────────────────
let RP24={};
const ramp24={
  init(){RP24={g:[1.62,9.8,24.79][li%3],a:20,f:.1,sim:0,run:false,reached:false};L.p='Atur bidang miring, lepas kereta';},
  draw(dt){
    const r=RP24,rad=r.a*Math.PI/180,acc=r.g*(Math.sin(rad)-r.f*Math.cos(rad));
    const dist=Math.max(0,.5*acc*r.sim*r.sim);
    hdr24('θ '+r.a+'° · μ '+r.f.toFixed(2)+' · g '+r.g+' m/s²','a = g(sinθ − μcosθ) = '+acc.toFixed(2)+' m/s²');
    const x0=80,y0=300,len=440,rise=Math.min(170,Math.tan(rad)*len);
    g.fillStyle='#ffffff33';g.beginPath();g.moveTo(x0,y0);g.lineTo(x0+len,y0-rise);g.lineTo(x0+len,y0+20);g.lineTo(x0,y0+20);g.closePath();g.fill();
    g.strokeStyle='#fff';g.lineWidth=5;g.beginPath();g.moveTo(x0,y0);g.lineTo(x0+len,y0-rise);g.stroke();
    const along=cl(dist/6,0,1)*len,ux=Math.cos(rad),uy=-Math.sin(rad);
    const cx=x0+along*ux,cy=y0+along*uy;
    rr(cx-24,cy-34,48,32,8,'#ff6b6b',null);ci(cx-14,cy-2,7,'#20233a');ci(cx+14,cy-2,7,'#20233a');
    g.fillStyle='#3ecf72';g.fillRect(x0+len*ux-6,y0-rise-70,12,70);
    tx('s = ½at² = '+dist.toFixed(2)+' m · t = '+r.sim.toFixed(2)+' s',W/2,340,15,'#fff');
    [[100,'−'],[156,'+'],[240,'−'],[306,'+']].forEach((b)=>{
      rr(b[0],360,54,36,9,'#ffffff33',null);tx(b[1],b[0]+27,378,22,'#fff');
    });
    rr(410,360,140,36,9,'#74b9ff55',null);tx('GANTI GRAVITASI',480,378,12,'#fff');
    rr(576,360,140,36,9,'#3ecf7255',null);tx('LEPAS',646,378,14,'#fff');
    if(r.run&&!r.reached){
      r.sim+=dt;
      if(acc<=0){r.run=false;fail('Gesekan terlalu besar. Kurangi μ atau miringkan bidang.')}
      else if(dist>=6){
        r.run=false;r.reached=true;
        if(Math.abs(r.sim-2)<=0.3){say('Tiba dalam '+r.sim.toFixed(2)+' s untuk 6 m. s = ½at².',4);win()}
        else fail('Waktu '+r.sim.toFixed(2)+' s. Target ≈ 2 s. Ubah variabel.');
      }
    }
  },
  down(p){
    if(done)return;
    const r=RP24;
    if(hit24(p,100,360,54,36)){r.a=cl(r.a-5,10,45);tap24()}
    if(hit24(p,156,360,54,36)){r.a=cl(r.a+5,10,45);tap24()}
    if(hit24(p,240,360,54,36)){r.f=cl(+(r.f-.05).toFixed(2),0,.6);tap24()}
    if(hit24(p,306,360,54,36)){r.f=cl(+(r.f+.05).toFixed(2),0,.6);tap24()}
    if(hit24(p,410,360,140,36)){r.g=r.g===1.62?9.8:r.g===9.8?24.79:1.62;tap24()}
    if(hit24(p,576,360,140,36)){r.sim=0;r.run=true;r.reached=false;tone(420,.12,'triangle',.15)}
  },
  move(){},up(){}
};

// ──────────────────────────────── GEOM ─────────────────────────────────────
let GM24={};
const geom24={
  init(){GM24={n:3,tg:4+(li%5),v:0};L.p='Ubah jumlah sisi, amati sudutnya';},
  draw(dt){
    const s=GM24,cx=360,cy=224,r=108,pts=[];
    for(let i=0;i<s.n;i++){
      const a=-Math.PI/2+i*2*Math.PI/s.n;
      pts.push({x:cx+r*Math.cos(a),y:cy+r*Math.sin(a)});
    }
    g.fillStyle='#74b9ff99';g.strokeStyle='#fff';g.lineWidth=5;g.beginPath();
    pts.forEach((p,i)=>i?g.lineTo(p.x,p.y):g.moveTo(p.x,p.y));g.closePath();g.fill();g.stroke();
    pts.forEach((p,i)=>{ci(p.x,p.y,i===s.v?13:8,i===s.v?'#ffd166':'#fff')});
    const sum=(s.n-2)*180;
    hdr24('Segi-'+s.n,'Target segi-'+s.tg+' · ketuk titik untuk sudut');
    tx('Jumlah sudut ('+s.n+'−2)×180° = '+sum+'°',140,172,15,'#fff','left');
    tx('Tiap sudut '+Math.round(sum/s.n)+'° · diagonal '+(s.n*(s.n-3)/2),140,196,14,'#ffffffcc','left');
    rr(80,300,60,44,10,'#ffffff33',null);tx('−',110,322,24,'#fff');
    rr(152,300,60,44,10,'#ffffff33',null);tx('+',182,322,24,'#fff');
    rr(230,300,150,44,10,'#b794f655',null);tx('GANTI TITIK',305,322,13,'#fff');
    if(!done&&s.n===s.tg){say(s.n+' sisi: sudut dalam '+sum+'°, tiap sudut '+Math.round(sum/s.n)+'°.',4);win()}
  },
  down(p){
    if(done)return;
    if(hit24(p,80,300,60,44)){GM24.n=cl(GM24.n-1,3,10);tap24()}
    if(hit24(p,152,300,60,44)){GM24.n=cl(GM24.n+1,3,10);tap24()}
    if(hit24(p,230,300,150,44)){GM24.v=(GM24.v+1)%GM24.n;tap24()}
  },
  move(){},up(){}
};

// ──────────────────────────── DISPATCHER & REMAP ───────────────────────────
const LAB24={story:story24,civic:civic24,healthlab:healthlab24,binary:binary24,
  timeline:timeline24,atlas:atlas24,compose:compose24,molecule:molecule24,ramp:ramp24,geom:geom24};
const _labOld24=M.lab;
const labOk24=k=>!!k&&(!!LAB24[k]||(typeof lab!=='undefined'&&!!lab[k]));
const labOf24=()=>{const k=L.X&&L.X.k;return LAB24[k]||((typeof lab!=='undefined'&&lab[k])?_labOld24:LAB24.story)};
M.lab={
  land:1,
  init(){const k=L.X&&L.X.k;if(labOk24(k))labOf24().init();else{L.X={k:'story'};story24.init()}},
  draw(dt){labOf24().draw(dt)},
  down(p){labOf24().down(p)},
  move(p){labOf24().move(p)},
  up(p){labOf24().up(p)}
};

// Hanya level yang masih memakai mekanik huruf/kabel berulang yang dialihkan.
// Modul lama (word, catch, sling, crane, calc, eksperimen v15/v23) tetap dipakai.
{
  const sd24=startLevel;
  startLevel=function(){
    sd24();
    if(!L||gi<2||gi>=14)return;
    return; // v57: router paritas v24 dimatikan (dulu li%3/li%4 mengacak modul per nomor, bukan topik). Routing kata-kunci yang selaras kini hanya di v25.
    if(L.m!=='lab'&&L.m!=='calc')return;
    const s=(L.s||'').toLowerCase();
    const q=((L.s||'')+' '+(L.t||'')+' '+(L.p||'')).toLowerCase();
    let k=null,n='';
    if(/inggris|english/.test(s)){k=li%4===0?null:'story';n='Kalimat dalam situasi'}
    else if(/indonesia|bahasa/.test(s)){k=li%4===0?null:'story';n='Kalimat dalam situasi'}
    else if(/pancasila|pkn|kewarganegaraan|agama|budi|karakter/.test(s)){k='civic';n='Sikap & dampak'}
    else if(/pjok|olahraga|kebugaran|motorik/.test(s)){k='healthlab';n='Denyut & latihan'}
    else if(/informatika|komputer|logika/.test(s)){k=li%3===0?'binary':null;n='Bilangan biner'}
    else if(/sejarah/.test(q)){k=li%3===0?'timeline':null;n='Linimasa sebab-akibat'}
    else if(/geografi|peta|gunung|iklim|cuaca|ketinggian/.test(q)){k=li%3===0?'atlas':null;n='Iklim & ketinggian'}
    else if(/seni|musik/.test(s)){k=/warna|cat|lukis/.test(q)?null:'compose';n='Pola nada'}
    else if(/kimia/.test(s)){k=/atom|molekul|unsur|ikatan|senyawa/.test(q)?'molecule':null;n='Rakit molekul'}
    else if(/fisika/.test(s)){k=/gerak|gaya|gravitasi|kecepatan|gesek|momentum/.test(q)?'ramp':null;n='Bidang miring'}
    else if(/matematika|numerasi/.test(s)&&/geometri|bangun|sudut|bentuk|bidang|sisi/.test(q)){k='geom';n='Sifat bangun'}
    if(!k)return;
    L.X={k,n};L.m='lab';L.t=n;M.lab.init();
  };
}
