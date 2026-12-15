// ===== v49/v53: NERACA PERSAMAAN sebagai PERMAINAN timbangan fisik =====
// Anak menyeret BALOK OPERASI dari peti mainan ke lingkaran ajaib di tengah
// timbangan (atau mengetuk baloknya) → karung/batu di KEDUA sisi berubah bersamaan,
// balok terbang, timbangan bergoyang dengan spring, kucing bereaksi.
// Logika & syarat menang sama seperti v49; yang diganti total adalah penyajiannya:
// soal tampil sebagai benda fisik (karung "?" = x, batu = angka), bukan teks aljabar.
(() => {
 const K='#3f3f3f', WOOD='#b07a3f', WOODD='#7c5326', PUN='#8e6cc8', STONE='#9aa3ad';
 let IA=null;
 const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
 const inR=(p,x,y,w,h)=>p.x>=x&&p.x<=x+w&&p.y>=y&&p.y<=y+h;
 const TOK=[{t:'−x',k:'mx',icon:'🎒'},{t:'+x',k:'px',icon:'🎒'},{t:'−1',k:'mn',icon:'🪨'},{t:'+1',k:'pn',icon:'🪨'}];

 // karung misteri berisi x (flat, tanpa outline)
 function sack(x,y,s,ph){
  g.save();g.translate(x,y+Math.sin((IA?IA.t:0)*2.4+ph)*2);
  g.beginPath();g.ellipse(0,4,s*.42,s*.46,0,0,7);g.fillStyle='#8e6cc8';g.fill();
  g.beginPath();g.moveTo(-s*.16,-s*.4);g.lineTo(0,-s*.62);g.lineTo(s*.16,-s*.4);g.closePath();g.fillStyle='#6f4fb0';g.fill();
  g.font='800 '+Math.round(s*.5)+'px "Trebuchet MS",sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillStyle='#fff';g.fillText('?',0,s*.06);
  g.restore();
 }
 // batu kiloan berlabel angka (flat)
 function stone(x,y,label,ph,col){
  g.save();g.translate(x,y+Math.sin((IA?IA.t:2)+ph)*1.6);
  g.beginPath();g.ellipse(0,3,26,22,0,0,7);g.fillStyle=col||STONE;g.fill();
  tx(label,0,4,17,'#20293a');g.restore();
 }
 // tombol operasi: lingkaran putih flat (ala referensi), isi tanda + huruf, tanpa kayu/outline/emoji
 function block(x,y,w,h,tok,hi,scale){
  g.save();g.translate(x+w/2,y+h/2);if(scale)g.scale(scale,scale);
  const R=Math.min(w,h)*.47;
  g.fillStyle='rgba(0,0,0,.14)';g.beginPath();g.arc(0,4,R,0,7);g.fill();
  g.fillStyle=hi?'#DFF5E4':'#ffffff';g.beginPath();g.arc(0,0,R,0,7);g.fill();
  // mini benda: karung ungu utk x, batu abu utk angka (digambar, bukan emoji)
  if(tok.k==='mx'||tok.k==='px'){g.fillStyle='#8e6cc8';g.beginPath();g.ellipse(9,-3,11,12,0,0,7);g.fill();
   g.fillStyle='#fff';g.font='800 13px "Trebuchet MS",sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('?',9,-2)}
  else{g.fillStyle=STONE;g.beginPath();g.ellipse(10,-2,12,10,0,0,7);g.fill()}
  g.fillStyle=tok.t[0]==='+'?'#2a9d5c':'#e05252';g.font='800 '+Math.round(R*.95)+'px "FredokaK","Trebuchet MS",sans-serif';g.textAlign='center';g.textBaseline='middle';
  g.fillText(tok.t[0],-R*.42,1);
  g.fillStyle='#2B2D42';g.font='800 '+Math.round(R*.62)+'px "FredokaK","Trebuchet MS",sans-serif';
  g.fillText(tok.t.slice(1),-R*.05,2);
  g.restore();
 }
 function awning(){
  const cols=['#ff6b6b','#fff3d6'];
  for(let i=0;i<10;i++){const x=i*80;g.save();g.beginPath();g.arc(x+40,0,42,0,Math.PI);g.fillStyle=cols[i%2];g.fill();g.lineWidth=2;g.strokeStyle='rgba(60,40,20,.5)';g.stroke();g.restore()}
  rr(0,30,W,7,3,'#8a5a33');
 }
 function catTalk(txt){
  const x=724,y=166;
  if(txt){const w2=150,bx=x-190;
   g.save();g.fillStyle='rgba(0,0,0,.14)';g.beginPath();g.roundRect(bx+1,y-46,w2,38,19);g.fill();
   g.fillStyle='#ffffff';g.beginPath();g.roundRect(bx,y-50,w2,38,19);g.fill();
   g.beginPath();g.moveTo(bx+w2-14,y-14);g.lineTo(bx+w2+2,y-2);g.lineTo(bx+w2-14,y-4);g.closePath();g.fill();
   g.restore();
   wrap(txt,16).slice(0,2).forEach((s,i)=>tx(s,bx+w2/2,y-38+i*17,11,'#2B2D42'))}
 }

 M.v25alg={
  land:1,
  init(){
   const x=Math.round(rnd(2,8)),a=Math.round(rnd(1,3)),b=Math.round(rnd(1,5));
   IA={x,lx:a,ln:b,rx:a-1,rn:x+b,ang:0,av:0,t:0,sq:0,drag:-1,dp:null,fly:null,
       hover:false,spark:[],flyers:[],winT:0,done:0,toks:TOK.map((q,i)=>({x:52+i*186,y:332,w:148,h:72}))};
   L.S=IA;L.p='Seret balok operasi ke lingkaran ajaib — kedua sisi berubah bersama!';
  },
  applyOp(i){
   const S=IA,k=TOK[i].k;
   const before={lx:S.lx,rx:S.rx,ln:S.ln,rn:S.rn};
   if(k==='mx'){S.lx=Math.max(0,S.lx-1);S.rx=Math.max(0,S.rx-1)}
   if(k==='px'){S.lx=Math.min(6,S.lx+1);S.rx=Math.min(6,S.rx+1)}
   if(k==='mn'){S.ln=Math.max(0,S.ln-1);S.rn=Math.max(0,S.rn-1)}
   if(k==='pn'){S.ln=Math.min(40,S.ln+1);S.rn=Math.min(60,S.rn+1)}
   S.av+=(i%2?1:-1)*.6;S.sq=.35;
   // benda yang berkurang terbang ke peti
   const fly=(px,kind)=>{for(let j=0;j<3;j++)S.flyers.push({x:px,y:258,vx:(400-px)*.004+rnd(-30,30),vy:rnd(-260,-160),kind,t:0,cx:px})};
   if(S.lx<before.lx)fly(162,'sack'); if(S.rx<before.rx)fly(638,'sack');
   if(S.ln<before.ln||S.rn<before.rn){if(S.ln<before.ln)fly(215,'stone');if(S.rn<before.rn)fly(585,'stone')}
   for(const px of [162,638])for(let j=0;j<8;j++)S.spark.push({x:px,y:262,vx:rnd(-120,120),vy:rnd(-170,30),r:rnd(2,4),c:pick(['#ffd166','#7b5cff','#36c46a']),l:rnd(.3,.7)});
   tone(420+i*90,.1,'triangle',.14);buzz(9);puff(400,150,'#36c46a',8);
  },
  draw(dt){
   const S=IA;S.t+=dt;S.sq*=Math.max(0,1-dt*8);
   const lv=S.lx*S.x+S.ln,rv=S.rx*S.x+S.rn,balanced=lv===rv;
   const target=cl((rv-lv)*.045,-.3,.3);
   S.av+=(target-S.ang)*Math.min(1,dt*14);S.av*=Math.max(0,1-dt*5.5);S.ang+=S.av*dt;

   // (meja kayu dihapus: background pack yang terlihat)

   // judul: pill putih flat tanpa outline
   g.save();g.translate(W/2,124);
   g.fillStyle='rgba(0,0,0,.14)';g.beginPath();g.roundRect(-97,-11,194,28,14);g.fill();
   g.fillStyle='#ffffff';g.beginPath();g.roundRect(-96,-14,192,28,14);g.fill();
   tx('Timbangan Ajaib',0,1,15,'#2B2D42');g.restore();

   // --- timbangan flat besar (tanpa outline) ---
   g.save();g.translate(400,192);g.rotate(S.ang);
   rr(-16,-52,32,96,10,WOOD);
   rr(-52,40,104,16,7,WOODD);
   // beam
   rr(-252,-10,504,20,10,WOOD);
   ci(0,0,13,'#ffd166');
   ci(-252,0,7,'#ffd166');ci(252,0,7,'#ffd166');
   [-238,238].forEach((px,si)=>{
    const cnt=si?S.rx:S.lx,un=si?S.rn:S.ln;
    g.strokeStyle='#7c5326';g.lineWidth=3;g.beginPath();g.moveTo(px,4);g.lineTo(px-66,72);g.moveTo(px,4);g.lineTo(px+66,72);g.stroke();
    const py=76,shake=Math.sin(S.t*7+si*2)*Math.abs(S.av)*110;
    g.save();g.translate(px+shake,py);g.rotate(shake*.002+(si?S.ang*.4:-S.ang*.4));
    // nampan flat (tanpa outline)
    g.beginPath();g.moveTo(-84,18);g.lineTo(84,18);g.lineTo(58,58);g.lineTo(-58,58);g.closePath();g.fillStyle='#c98a4b';g.fill();
    g.beginPath();g.moveTo(-84,18);g.lineTo(84,18);g.lineTo(74,34);g.lineTo(-74,34);g.closePath();g.fillStyle='#a9743f';g.fill();
    // karung x (maks 6, dua baris)
    const spots=[[-52,2],[-18,2],[16,2],[-36,-38],[-2,-38],[32,-38]];
    for(let k2=0;k2<Math.min(cnt,6);k2++)sack(spots[k2][0],spots[k2][1],36,k2*1.7+si*3);
    if(cnt>6)tx('+'+(cnt-6),0,-16,13,'#2B2D42');
    // batu angka total
    if(un>0)stone(50,2,String(un),si*2+1,'#9aa3ad');
    g.restore();
   });
   g.restore();

   // status ditaruh di bubble kucing, bukan di tengah timbangan

   // kucing maskot bicara
   const solved=S.lx===1&&S.ln===0&&S.rx===0;
   catTalk(solved?'Seimbang! Kerja bagus!':balanced?'Pas! Sekarang samakan karungnya 🎒':(S.lx>1?'Karung kiri masih berlebih!':'Seret balok ke lingkaran!'));

   // --- lingkaran ajaib (zona drop) ---
   const hot=S.hover,pulse=1+Math.sin(S.t*4)*.06+(hot?.12:0);
   g.save();g.translate(400,262);g.scale(pulse,pulse);
   ci(0,0,44,hot?'rgba(54,196,106,.3)':'rgba(255,209,102,.22)');
   g.lineWidth=hot?5:3;g.strokeStyle=hot?'#36c46a':'#e8a91c';g.setLineDash([10,7]);g.beginPath();g.arc(0,0,44,0,7);g.stroke();g.setLineDash([]);
   tx(hot?'LEPAS!':'★',0,2,hot?16:26,hot?'#2a9d5c':'#e8a91c');
   g.restore();

   // --- tombol operasi: lingkaran putih langsung di background (peti kayu dihapus) ---
   S.toks.forEach((q,i)=>{
    if(S.drag===i){g.globalAlpha=.25;block(q.x,q.y,q.w,q.h,TOK[i],false,1);g.globalAlpha=1}
    else if(S.fly&&S.fly.i===i){/* digambar saat terbang */}
    else block(q.x,q.y,q.w,q.h,TOK[i],false,1);
   });
   // balok diseret mengikuti jari
   if(S.drag>=0){
    const q=S.toks[S.drag],dx=(S.dp.x-(q.x+q.w/2))*.1;
    g.save();g.translate(S.dp.x,S.dp.y-16);g.rotate(cl(dx,-.18,.18));
    block(-q.w/2,-q.h/2,q.w,q.h,TOK[S.drag],hot,1.15);g.restore();
   }
   // balok terbang (tap)
   if(S.fly){
    const f=S.fly;f.t+=dt*2.6;
    const q=S.toks[f.i],u=Math.min(1,f.t),e=u*u*(3-2*u);
    const x=f.x0+(400-f.x0)*e,y=f.y0+(252-f.y0)*e-Math.sin(u*Math.PI)*70;
    g.save();g.translate(x,y);g.rotate(Math.sin(u*Math.PI)*.3*(f.i%2?1:-1));
    block(-q.w/2,-q.h/2,q.w,q.h,TOK[f.i],u>.7,1.1-.2*u);g.restore();
    if(f.t>=1){const i=f.i;S.fly=null;this.applyOp(i)}
   }
   // benda beterbangan ke peti
   S.flyers.forEach(p=>{p.t+=dt;p.vy+=620*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;
    if(p.t<.7&&p.y<318){if(p.kind==='sack')sack(p.x,p.y,34,p.x);else stone(p.x,p.y,'1',p.x,'#9aa3ad')}});
   S.flyers=S.flyers.filter(p=>p.t<.7);
   // sparkle partikel
   S.spark.forEach(p=>{p.l-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=180*dt;
    if(p.l>0){g.globalAlpha=Math.min(1,p.l*3);ci(p.x,p.y,p.r,p.c);g.globalAlpha=1}});
   S.spark=S.spark.filter(p=>p.l>0);

   // tujuan sebagai gambar: karung ×1 di kiri = batu di kanan
   if(S.lx===1&&S.ln===0&&S.rx===0&&S.rn===S.x){
    const pop=1+Math.sin(Math.min(1,S.winT*4)*Math.PI)*.25;
    g.save();g.translate(W/2,392);g.scale(pop,pop);
    tx('x = '+S.rn,0,-6,26,'#1e7a3c');g.restore();
    if(!S.done){S.done=1;say('x = '+S.rn+'! Kedua sisi dikurangi sama banyak, timbangan tetap pas.',5);
     for(let k=0;k<28;k++)S.spark.push({x:400,y:250,vx:rnd(-180,180),vy:rnd(-260,40),r:rnd(2,5),c:pick(['#ffd166','#7b5cff','#36c46a']),l:rnd(.5,1)});
     chime();win()}
   }else if(S.lx===0)tx('Karung di kiri habis! Tambah karung dulu ya',W/2,444,13,'#ffffff');
   else tx('Target: 1 karung di kiri, batu kanan = jawabanmu',W/2,444,13,'#ffffff');
   if(S.done)S.winT+=dt;
  },
  down(p){
   const S=IA;if(!S||done)return;
   for(let i=0;i<S.toks.length;i++){const q=S.toks[i];
    if(inR(p,q.x,q.y,q.w,q.h)){S.drag=i;S.dp={x:p.x,y:p.y};S.sx=p.x;S.sy=p.y;S.sq=.14;tone(520,.06,'triangle',.12);buzz(6);return}}
  },
  move(p){const S=IA;if(!S||S.drag<0)return;S.dp={x:p.x,y:p.y};
   S.hover=p.y>212&&p.y<312&&p.x>290&&p.x<510},
  up(p){
   const S=IA;if(!S||S.drag<0)return;
   const i=S.drag;S.drag=-1;
   const wasHover=S.hover;S.hover=false;
   const tapped=S.sx!==undefined&&Math.hypot(p.x-S.sx,p.y-S.sy)<18;
   if(wasHover){this.applyOp(i);return}
   if(tapped){const q=S.toks[i];S.fly={i,t:0,x0:q.x+q.w/2,y0:q.y+q.h/2};return}
   S.sq=.1;
  }
 };
})();
