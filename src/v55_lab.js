// ===== v55: LAB SERU — 8 eksperimen baru (24 level) + 4 mode TK dibuat landscape penuh (bukan layout web) =====
// Semua panggung 800x450, dimainkan dengan seret/tahan/lepas. Kucing (v54) otomatis ikut mendampingi jari & bereaksi.
(()=>{
 const R=(a,b)=>a+Math.random()*(b-a),RI=(a,b)=>Math.floor(R(a,b+1)),cl=(v,a,b)=>Math.max(a,Math.min(b,v)),INK='#4a3420';
 const say=t=>{try{catSay(t,3.4)}catch(e){}};
 // judul chunky ala referensi (SAMAKAN!): teks putih besar + outline + bayangan keras, TANPA pill putih; awan/bintang melayang di latar
 const skyDecor=()=>{const th=window.__ecgBgTheme?window.__ecgBgTheme():'';const dark=['kota_malam','angkasa','gua_kristal'].includes(th);
  g.save();
  if(dark){g.fillStyle='rgba(255,255,255,.75)';for(let i=0;i<26;i++){const x=(i*173+((T*4+i*40)%30))%W,y=56+(i*61)%120;g.beginPath();g.arc(x,y,i%3?1.6:2.6,0,7);g.fill()}}
  else{g.fillStyle='rgba(255,255,255,.88)';for(let i=0;i<3;i++){const cx=((T*7+i*340)%980)-90,cy=64+(i%2)*26;g.save();g.globalAlpha=.55+.3*Math.sin(T*.7+i);cloudPath(cx,cy,.75);g.fill();g.restore()}}
  g.restore()};
 const goal=x=>{skyDecor();const t=String(x||L.p||'Ayo main!').replace(/!*$/,'!');const FD='"FredokaK","Trebuchet MS",sans-serif,monospace';let fs=27;g.font='400 27px '+FD;const w0=g.measureText(t).width;const hb=window.__ecgHudBounds?window.__ecgHudBounds():{l:170,r:630};let cx=W/2,maxW=400;const av=hb.r-hb.l;if(av<400&&av>140){maxW=av;cx=(hb.l+hb.r)/2}if(w0>maxW)fs=Math.max(12,27*maxW/w0);g.font='400 '+fs+'px '+FD;g.save();g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';
  g.fillStyle='rgba(43,45,66,.9)';g.fillText(t,cx+fs*.14,32+fs*.18);g.fillStyle='#fff';g.fillText(t,cx,32);g.restore()};
 // bukit hijau jenuh ala referensi + bunga taburan di rumput (digambar LANGSUNG di atas bg, bukan di atas latar putih)
 const hills=(c1,c2)=>{g.save();g.fillStyle='#7ED957';g.beginPath();g.moveTo(0,H);g.lineTo(0,H-52);g.quadraticCurveTo(200,H-98,420,H-48);g.quadraticCurveTo(620,H-14,W,H-64);g.lineTo(W,H);g.fill();
  g.fillStyle='#4CAF50';g.beginPath();g.moveTo(0,H);g.lineTo(0,H-26);g.quadraticCurveTo(260,H-62,520,H-24);g.quadraticCurveTo(680,H-6,W,H-32);g.lineTo(W,H);g.fill();
  const FC=['#ff8fb2','#ffd23f','#ffffff','#ff9a3d','#ff6b81'];for(let i=0;i<16;i++){const x=18+(i*173)%764,y=H-12-(i*37)%22;g.fillStyle=FC[i%5];for(let p=0;p<5;p++){const a=p*1.2566+i;g.beginPath();g.arc(x+Math.cos(a)*4,y+Math.sin(a)*4,3.2,0,7);g.fill()}g.fillStyle='#ff9a1f';g.beginPath();g.arc(x,y,2.2,0,7);g.fill()}
  g.restore()};
 const emo=(e,x,y,s)=>{if(window.__drawEmojiIcon&&window.__drawEmojiIcon(e,x,y,s*1.6))return;g.save();g.font=Math.round(s)+'px "Apple Color Emoji","Noto Color Emoji",sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(e,x,y);g.restore()};
 const RB=['#ff3b3b','#ff9a1f','#ffd21f','#3fc455','#3aa6ff','#4a5bd8','#9a4bd8'];
 const cloudPath=(x,y,s)=>{g.beginPath();g.moveTo(x-34*s,y+24*s);g.arc(x-26*s,y+6*s,18*s,2.2,4.6);g.arc(x,y-8*s,26*s,3.4,6.1);g.arc(x+28*s,y+4*s,20*s,4.9,7.7);g.lineTo(x+34*s,y+24*s);g.closePath()};
 const sunDraw=(x,y,r,t)=>{g.save();g.translate(x,y);g.rotate(t*.5);g.strokeStyle='#ffb020';g.lineWidth=5;g.lineCap='round';for(let i=0;i<10;i++){g.rotate(Math.PI/5);g.beginPath();g.moveTo(r+6,0);g.lineTo(r+16,0);g.stroke()}g.restore();
  g.fillStyle='#ffd23f';g.strokeStyle=INK;g.lineWidth=3;g.beginPath();g.arc(x,y,r,0,7);g.fill();g.stroke();g.fillStyle=INK;g.beginPath();g.arc(x-r*.3,y-r*.1,3,0,7);g.arc(x+r*.3,y-r*.1,3,0,7);g.fill();g.beginPath();g.arc(x,y+r*.1,r*.35,.2,Math.PI-.2);g.lineWidth=2.5;g.stroke()};
 const LS=[];const add=(m,k,t,p,ins)=>LS.push({m,k,s:'Lab Ajaib',t,p,rumus:'',insight:ins,c:{},X:undefined});

 // ============ 1) PELANGI AJAIB ============
 let PR;
 M.prism55={land:1,
  init(){const k=L.k||0,ids=[0,2,4,6].sort(()=>Math.random()-.5).slice(0,2+k).sort((a,b)=>a-b),fy0=R(175,275);
   const ang=(fy,c)=>(fy-225)*.0035+(c-3)*.07;
   PR={fy:fy0>225?100:350,fy0,ids,ang,fl:ids.map(c=>({c,y:225+Math.tan(ang(fy0,c))*350,lit:0})),drag:false,all:0,mv:0,tol:k===2?10:14}},
  draw(dt){const s=PR;hills('#d7f0cf','#eaf8df');goal();
   const a=Math.atan2(225-s.fy,260),sx=70+Math.cos(a)*52,sy=s.fy+Math.sin(a)*52;
   // sinar masuk
   g.save();g.lineCap='round';g.strokeStyle='rgba(255,235,120,.55)';g.lineWidth=16;g.beginPath();g.moveTo(sx,sy);g.lineTo(320,225);g.stroke();
   g.strokeStyle='#fff6b0';g.lineWidth=7;g.beginPath();g.moveTo(sx,sy);g.lineTo(320,225);g.stroke();
   // pelangi keluar
   for(let c=0;c<7;c++){const an=s.ang(s.fy,c),ex=745,ey=225+Math.tan(an)*(ex-350);g.strokeStyle=RB[c];g.globalAlpha=.9;g.lineWidth=7;g.beginPath();g.moveTo(350,225);g.lineTo(ex,ey);g.stroke()}
   g.restore();
   // prisma
   g.save();g.fillStyle='rgba(200,230,255,.85)';g.strokeStyle=INK;g.lineWidth=4;g.lineJoin='round';g.beginPath();g.moveTo(335,170);g.lineTo(290,262);g.lineTo(380,262);g.closePath();g.fill();g.stroke();
   g.fillStyle='rgba(255,255,255,.6)';g.beginPath();g.moveTo(333,188);g.lineTo(312,236);g.lineTo(324,236);g.closePath();g.fill();g.restore();
   // senter
   g.save();g.translate(70,s.fy);g.rotate(a);B3(-44,-20,88,40,14,'#ffb020',false,3);B3(28,-26,26,52,10,'#ff7a45',false,2);g.restore();
   if(!s.drag&&!done)tx('\u2195',70,s.fy-46,26,'#ff7a45');
   // bunga target
   let all=1;
   s.fl.forEach(f=>{const ry=225+Math.tan(s.ang(s.fy,f.c))*350,ok=Math.abs(ry-f.y)<s.tol;f.lit=cl(f.lit+(ok?dt*4:-dt*4),0,1);if(f.lit<.99)all=0;else if(!f.fired){f.fired=1;puff(700,f.y,RB[f.c],10);tone(520+f.c*70,.2,'sine',.2)}if(f.lit<.5)f.fired=0;
    g.save();g.translate(700,f.y);g.strokeStyle='#3fa34d';g.lineWidth=5;g.beginPath();g.moveTo(0,16);g.lineTo(0,60);g.stroke();
    g.setLineDash([5,4]);g.strokeStyle=RB[f.c];g.lineWidth=3;g.beginPath();g.arc(0,0,28,0,7);g.stroke();g.setLineDash([]);
    for(let i=0;i<6;i++){g.rotate(Math.PI/3);g.fillStyle=f.lit>.5?RB[f.c]:'#e4e0d6';g.strokeStyle=INK;g.lineWidth=2;g.beginPath();g.arc(15,0,11*(1+f.lit*.15),0,7);g.fill();g.stroke()}
    g.fillStyle=f.lit>.5?'#fff3a0':'#cfc8b8';g.beginPath();g.arc(0,0,9,0,7);g.fill();g.stroke();g.restore()});
   s.all=all?s.all+dt:0;if(s.all>.7&&s.mv&&!done)win() /*mv: menang hanya setelah pemain menyeret senter*/},
  down(p){const s=PR;if(Math.abs(p.x-70)<90&&Math.abs(p.y-s.fy)<60){s.drag=true;s.mv=1;s.fy=cl(p.y,90,380)}},
  move(p){if(PR.drag)PR.fy=cl(p.y,90,380)},
  up(){if(PR.drag&&!done)say('Geser pelan-pelan sampai warnanya pas!');PR.drag=false}};
 for(let k=0;k<3;k++)add('prism55',k,['Pelangi dari Prisma','Pelangi dari Prisma 2','Pelangi Ahli'][k],'Geser senter sampai warna sinar kena bunga yang sama','Prisma memecah cahaya putih menjadi warna pelangi');
 M.prism55._s=()=>PR;

 // ============ 2) DAUR AIR ============
 let CY;
 M.cycle55={land:1,
  init(){const k=L.k||0;CY={sun:{x:120,y:100,d:0},cl:{x:430,y:120,d:0,fill:0,ready:0},vap:[],drops:[],jar:0,f:[1,.6,.4][k],heat:0,sp:0,tm:0}},
  draw(dt){const s=CY;s.tm+=dt;hills('#d7f0cf','#eaf8df');goal();
   // laut & daratan
   g.save();const wy=330;g.fillStyle='#7ec8f0';g.fillRect(0,wy,470,H-wy);g.strokeStyle='#bfe6fa';g.lineWidth=4;for(let i=0;i<5;i++){g.beginPath();for(let x=0;x<=470;x+=10)g.lineTo(x,wy+10+i*20+Math.sin(x*.05+s.tm*2+i)*4);g.stroke()}
   g.fillStyle='#7ccf6a';g.beginPath();g.moveTo(470,H);g.lineTo(470,380);g.quadraticCurveTo(560,300,680,340);g.quadraticCurveTo(760,360,W,330);g.lineTo(W,H);g.fill();g.strokeStyle=INK;g.lineWidth=3;g.stroke();g.restore();
   // pemanasan
   const over=s.sun.x<440&&s.sun.y>140;if(over&&!done){s.sp+=dt*9;while(s.sp>1){s.sp--;s.vap.push({x:R(40,420),y:340,w:R(0,6)})}}
   s.vap=s.vap.filter(v=>{v.y-=75*dt;v.x+=Math.sin(s.tm*3+v.w)*10*dt+(s.cl.x-v.x)*.5*dt;if(v.y<s.cl.y+38){if(Math.abs(v.x-s.cl.x)<105&&s.cl.fill<1){s.cl.fill=Math.min(1,s.cl.fill+.028);if(s.cl.fill>=1&&!s.cl.ready){s.cl.ready=1;puff(s.cl.x,s.cl.y,'#9ad0f5',10);tone(700,.25,'sine',.2);say('Awannya penuh! Geser ke daratan!')}}return false}return v.y>40});
   g.save();g.fillStyle='rgba(150,205,240,.7)';s.vap.forEach(v=>{g.beginPath();g.arc(v.x,v.y,4,0,7);g.fill()});g.restore();
   // hujan
   const rain=s.cl.ready&&s.cl.x>500&&s.cl.fill>0;
   if(rain&&!done){s.cl.fill=Math.max(0,s.cl.fill-dt*.3);s.jar=Math.min(1,s.jar+dt*.3*s.f);for(let i=0;i<2;i++)s.drops.push({x:s.cl.x+R(-40,40),y:s.cl.y+30});if(s.cl.fill<=0)s.cl.ready=0}
   s.drops=s.drops.filter(d=>{d.y+=300*dt;return d.y<395});g.fillStyle='#4aa8ff';s.drops.forEach(d=>{g.beginPath();g.ellipse(d.x,d.y,2.5,6,0,0,7);g.fill()});
   // toples air + bunga
   const jx=640,jy=395;g.save();g.fillStyle='rgba(255,255,255,.7)';g.strokeStyle=INK;g.lineWidth=3;g.beginPath();g.roundRect(jx-34,jy-92,68,92,12);g.fill();g.fillStyle='#4aa8ff';g.beginPath();g.roundRect(jx-31,jy-3-86*s.jar,62,86*s.jar,8);g.fill();g.beginPath();g.roundRect(jx-34,jy-92,68,92,12);g.stroke();g.restore();
   emo('\u{1F33B}',jx,jy-100-s.jar*22,30+s.jar*34);
   // awan
   g.save();const gr=Math.round(255-s.cl.fill*70);g.fillStyle='rgb('+gr+','+gr+','+Math.min(255,gr+10)+')';g.strokeStyle=INK;g.lineWidth=3.5;g.lineJoin='round';cloudPath(s.cl.x,s.cl.y,1.4);g.fill();g.stroke();g.restore();
   g.fillStyle='rgba(60,40,20,.2)';g.beginPath();g.roundRect(s.cl.x-34,s.cl.y+34,68,7,3);g.fill();g.fillStyle=s.cl.ready?'#2fcf6e':'#4aa8ff';g.beginPath();g.roundRect(s.cl.x-34,s.cl.y+34,68*s.cl.fill,7,3);g.fill();
   sunDraw(s.sun.x,s.sun.y,32,s.tm);
   if(s.jar>=1&&!done)win()},
  down(p){const s=CY;if(Math.hypot(p.x-s.cl.x,p.y-s.cl.y)<70){s.cl.d=1;s.sun.d=0}else if(Math.hypot(p.x-s.sun.x,p.y-s.sun.y)<60){s.sun.d=1}},
  move(p){const s=CY;if(s.cl.d){s.cl.x=cl(p.x,70,740);s.cl.y=cl(p.y,80,210)}if(s.sun.d){s.sun.x=cl(p.x,40,760);s.sun.y=cl(p.y,70,300)}},
  up(){CY.cl.d=0;CY.sun.d=0}};
 for(let k=0;k<3;k++)add('cycle55',k,['Daur Air','Daur Air 2','Daur Air Ahli'][k],'Panaskan laut, kumpulkan awan, lalu hujani bunga','Air laut menguap, jadi awan, lalu turun sebagai hujan');
 M.cycle55._s=()=>CY;

 // ============ 3) ROKET BALON ============
 let RK;
 M.rocket55={land:1,
  init(){const k=L.k||0;RK={x:110,v:0,air:0,hold:0,st:'ready',tx:[500,610,420][k],tw:[44,36,28][k],t:0,msg:''}},
  draw(dt){const s=RK;hills('#d7f0cf','#eaf8df');goal();
   const y=250;g.save();g.strokeStyle='#9a8a6a';g.lineWidth=3;g.beginPath();g.moveTo(80,y);g.lineTo(740,y);g.stroke();
   g.fillStyle='rgba(255,205,60,.35)';g.fillRect(s.tx-s.tw,y-70,s.tw*2,140);g.strokeStyle='#ffb020';g.setLineDash([6,5]);g.lineWidth=3;g.strokeRect(s.tx-s.tw,y-70,s.tw*2,140);g.setLineDash([]);g.restore();
   emo('\u2B50',s.tx,y-92,34+Math.sin(T*4)*3);
   g.fillStyle='#d94b3a';g.fillRect(740,y-30,8,60);
   if(s.st==='ready'&&s.hold){s.air+=dt*.55;if(s.air>1.3){s.st='pop';s.t=0;puff(s.x+40,y-30,'#ff6b6b',14);tone(120,.3,'sawtooth',.25);say('Duar! Kebanyakan angin, pelan-pelan!');s.air=0;s.hold=0}else if(Math.floor(s.air*14)!==Math.floor((s.air-dt*.55)*14))tone(300+s.air*300,.05,'triangle',.1)}
   if(s.st==='fly'){s.x+=s.v*dt;s.v-=(s.v*1.0+14)*dt;s.air=Math.max(0,s.air-dt*.5);if(s.x>712){s.x=712;s.v=0}if(s.v<6){s.st='stop';s.t=0;const ok=Math.abs(s.x+20-s.tx)<=s.tw;if(ok){puff(s.x,y,'#ffc928',16);tone(880,.3,'sine',.3);win()}else say(s.x+20<s.tx?'Kurang jauh! Tiup lebih banyak.':'Kejauhan! Tiup lebih sedikit.')}}
   if(s.st==='stop'||s.st==='pop'){s.t+=dt;if(s.t>1.4&&!done){s.st='ready';s.x=110;s.v=0;s.air=0}}
   // roket (sedotan + balon)
   g.save();g.translate(s.x,y);const r=14+Math.min(1.3,s.air)*42,wob=s.hold?Math.sin(T*30)*2:0;
   g.fillStyle='#4aa8ff';g.strokeStyle=INK;g.lineWidth=3;g.beginPath();g.roundRect(-8,-8,66,16,6);g.fill();g.stroke();
   if(s.st!=='pop'){g.fillStyle=s.air>1.1?'#ff6b6b':'#ff9a3d';g.beginPath();g.ellipse(-2-r*.3+wob,-r*.5-8,r*.9,r,0,0,7);g.fill();g.stroke();g.fillStyle='rgba(255,255,255,.5)';g.beginPath();g.ellipse(-12-r*.3,-r*.9-8,r*.2,r*.35,-.4,0,7);g.fill()}
   g.restore();
   if(s.st==='ready'&&!s.hold)tx('Tahan layar untuk meniup \u{1F388}',W/2,H-44,17,'#fff');
   if(s.st==='ready'&&s.hold)tx('Lepas untuk meluncur!',W/2,H-44,17,'#d94b3a')},
  down(){if(RK.st==='ready'&&!done)RK.hold=1},
  move(){},
  up(){const s=RK;if(s.hold&&s.st==='ready'&&s.air>.08){s.hold=0;s.st='fly';s.v=s.air*560;tone(200,.4,'sawtooth',.12)}else s.hold=0}};
 for(let k=0;k<3;k++)add('rocket55',k,['Roket Balon','Roket Balon 2','Roket Balon Ahli'][k],'Tiup balon, lepaskan, dan mendaratlah di bintang','Udara yang keluar mendorong balon ke arah sebaliknya');
 M.rocket55._s=()=>RK;

 // ============ 4) PANCING MAGNET ============
 let MG;
 M.magnet55={land:1,
  init(){const k=L.k||0,IR=['\u{1F529}','\u{1F527}','\u{1F4CE}','\u2699\uFE0F','\u{1F5DD}\uFE0F'],NO=['\u{1FAB5}','\u{1F9F8}','\u{1F34E}','\u{1F986}'];const n=3+k,items=[];
   for(let i=0;i<n;i++)items.push({e:IR[i%IR.length],iron:1,x:R(110,560),y:R(250,400),ph:R(0,6),att:0,st:0});
   for(let i=0;i<2+k;i++)items.push({e:NO[i%NO.length],iron:0,x:R(110,560),y:R(250,400),ph:R(0,6),att:0,st:0});
   MG={items,n,got:0,mx:400,my:150,d:0,wr:0,tm:0}},
  draw(dt){const s=MG;s.tm+=dt;goal();
   g.save();g.fillStyle='#bfe8fa';g.beginPath();g.roundRect(40,200,600,230,26);g.fill();g.strokeStyle='#7ec8f0';g.lineWidth=5;g.stroke();g.lineWidth=3;for(let i=0;i<4;i++){g.beginPath();for(let x=60;x<=620;x+=10)g.lineTo(x,226+i*48+Math.sin(x*.05+s.tm*2+i)*4);g.stroke()}g.restore();
   // ember
   g.save();B3(668,110,104,100,16,'#ff7a45',false,4);g.restore();tx('EMBER',720,226,15,INK);emo('\u{1FAA3}',720,150,44);tx(s.got+'/'+s.n,720,190,22,'#fff');
   s.wr=Math.max(0,s.wr-dt);
   s.items.forEach(it=>{if(it.st===2)return;if(it.att){it.x+=(s.mx+it.ax-it.x)*Math.min(1,dt*12);it.y+=(s.my+34+it.ay-it.y)*Math.min(1,dt*12)}else{it.y+=Math.sin(s.tm*2+it.ph)*.25;
     if(s.d&&Math.hypot(it.x-s.mx,it.y-(s.my+22))<48){if(it.iron){it.att=1;it.ax=R(-14,14);it.ay=R(0,22);tone(600,.1,'square',.12)}else if(s.wr<=0){s.wr=1.8;say(it.e+' tidak menempel di magnet!');tone(150,.15,'sawtooth',.15)}}}
    emo(it.e,it.x,it.y,40)});
   // tali + magnet
   g.save();g.strokeStyle='#8a6d3b';g.lineWidth=3;g.beginPath();g.moveTo(400,0);g.lineTo(s.mx,s.my);g.stroke();
   g.translate(s.mx,s.my+8);g.fillStyle='#e03a3a';g.strokeStyle=INK;g.lineWidth=3;g.beginPath();g.arc(0,12,26,Math.PI,0);g.lineTo(26,34);g.lineTo(11,34);g.lineTo(11,12);g.arc(0,12,11,0,Math.PI,true);g.lineTo(-11,34);g.lineTo(-26,34);g.closePath();g.fill();g.stroke();g.fillStyle='#eee';g.fillRect(-26,28,15,6);g.fillRect(11,28,15,6);g.restore();
   if(!s.d&&!done)tx('Seret magnetnya!',s.mx,s.my-46,16,'#fff')},
  down(p){const s=MG;if(Math.hypot(p.x-s.mx,p.y-s.my)<80||true){s.d=1;s.mx=cl(p.x,40,760);s.my=cl(p.y,80,420)}},
  move(p){const s=MG;if(s.d){s.mx=cl(p.x,40,760);s.my=cl(p.y,80,420)}},
  up(){const s=MG;s.d=0;const inB=s.mx>650&&s.my<240;let k=0;s.items.forEach(it=>{if(it.att){it.att=0;if(inB){it.st=2;s.got++;k++;puff(720,150,'#ffc928',8)}else{it.y=R(260,400);it.x=cl(it.x,100,580)}}});if(k){tone(700+s.got*80,.2,'sine',.25);if(s.got>=s.n)win()}}};
 for(let k=0;k<3;k++)add('magnet55',k,['Pancing Magnet','Pancing Magnet 2','Pancing Magnet Ahli'][k],'Pancing benda besi, masukkan ke ember','Magnet hanya menarik benda dari besi');
 M.magnet55._s=()=>MG;

 // ============ 5) AYUNAN BANDUL ============
 let PD;
 M.pendulum55={land:1,
  init(){const k=L.k||0;PD={th:0,w:0,L:[230,200,250][k],dmp:[0,0,.22][k],drag:0,go:0,bells:[[{a:.9}],[{a:.6},{a:-.95}],[{a:1.0}]][k].map(b=>({a:b.a,ring:0,t:0})),tm:0}},
  draw(dt){const s=PD;s.tm+=dt;hills('#d7f0cf','#eaf8df');goal();const px=400,py=70;
   if(s.go&&!s.drag){const sub=4;for(let i=0;i<sub;i++){const d=dt/sub;s.w+=(-(900/s.L)*Math.sin(s.th)-s.dmp*s.w)*d;s.th+=s.w*d}
    s.bells.forEach(b=>{if(!b.ring&&Math.abs(s.th)>=Math.abs(b.a)&&Math.sign(s.th)===Math.sign(b.a)){b.ring=1;b.t=0;puff(px+Math.sin(b.a)*s.L,py+Math.cos(b.a)*s.L,'#ffc928',12);tone(880+Math.abs(b.a)*200,.5,'sine',.3)}});
    if(s.bells.every(b=>b.ring)&&!done)win()}
   g.save();g.strokeStyle='rgba(120,100,70,.25)';g.setLineDash([5,6]);g.lineWidth=3;g.beginPath();g.arc(px,py,s.L,Math.PI/2-1.45,Math.PI/2+1.45);g.stroke();g.setLineDash([]);g.restore();
   s.bells.forEach(b=>{b.t+=dt;const bx=px+Math.sin(b.a)*s.L,by=py+Math.cos(b.a)*s.L;g.save();g.translate(bx,by);g.rotate(b.ring?Math.sin(b.t*20)*.3*Math.max(0,1-b.t):0);emo('\u2B50',0,0,46);g.restore();if(b.ring)emo('\u2B50',bx+(b.a>0?30:-30),by-20,22)});
   const bx=px+Math.sin(s.th)*s.L,by=py+Math.cos(s.th)*s.L;
   g.save();B3(px-60,py-30,120,20,10,'#8a6d3b',false,3);g.strokeStyle=INK;g.lineWidth=4;g.beginPath();g.moveTo(px,py-10);g.lineTo(bx,by);g.stroke();
   g.fillStyle='#ff6b6b';g.beginPath();g.arc(bx,by,26,0,7);g.fill();g.stroke();g.fillStyle='rgba(255,255,255,.5)';g.beginPath();g.arc(bx-8,by-8,7,0,7);g.fill();g.restore();
   if(!s.go&&!s.drag&&!done)tx('Tarik bola lalu lepas!',W/2,H-40,17,'#fff')},
  down(p){const s=PD,bx=400+Math.sin(s.th)*s.L,by=70+Math.cos(s.th)*s.L;if(Math.hypot(p.x-bx,p.y-by)<60){s.drag=1;s.go=0;s.w=0}},
  move(p){const s=PD;if(s.drag)s.th=cl(Math.atan2(p.x-400,p.y-70),-1.45,1.45)},
  up(){const s=PD;if(s.drag){s.drag=0;s.go=1;s.w=0;if(Math.abs(s.th)<.1)say('Tarik lebih jauh ya!')}}};
 for(let k=0;k<3;k++)add('pendulum55',k,['Ayunan Lonceng','Ayunan Dua Lonceng','Ayunan Melambat'][k],'Tarik bola lalu lepas sampai lonceng berbunyi','Makin tinggi bola ditarik, makin jauh ayunannya');
 M.pendulum55._s=()=>PD;

 // ============ 6) ES MENCAIR ============
 let IC;
 M.ice55={land:1,
  init(){const k=L.k||0,n=1+k,E=['\u{1F41F}','\u2B50','\u{1F33B}'];IC={lamp:{x:130,y:150,d:0},b:[...Array(n)].map((_,i)=>({x:n===1?400:200+i*200,y:300,m:0,e:E[i],done:0})),tm:0}},
  draw(dt){const s=IC;s.tm+=dt;hills('#d7f0cf','#eaf8df');goal();
   g.fillStyle='#e9d9b8';g.fillRect(0,330,W,H-330);g.strokeStyle='#c9b48a';g.lineWidth=3;g.beginPath();g.moveTo(0,330);g.lineTo(W,330);g.stroke();
   let all=1;s.b.forEach(b=>{const d=Math.hypot(s.lamp.x-b.x,s.lamp.y-(b.y-60));if(!b.done){b.m=Math.min(1,b.m+(s.lamp.d?dt:0)*.2*Math.max(0,1-d/260)) /*es mencair hanya saat lampu dipegang*/;if(b.m>=1){b.done=1;puff(b.x,b.y-40,'#7ec8f0',14);tone(660,.3,'sine',.25)}}if(!b.done)all=0;
    const bw=190,bh=150*(1-b.m*.9),w2=bw*(1-b.m*.2);g.save();g.fillStyle='rgba(120,200,250,.45)';g.beginPath();g.ellipse(b.x,331,60+b.m*90,10+b.m*10,0,0,7);g.fill();
    const fy=b.done?331-30-Math.abs(Math.sin(s.tm*6))*24:331-bh*.45;emo(b.e,b.x,fy,54);
    if(!b.done){g.fillStyle='rgba(175,225,255,'+(.75-b.m*.3)+')';g.strokeStyle='#5aa8d8';g.lineWidth=4;g.beginPath();g.roundRect(b.x-w2/2,331-bh,w2,bh,18);g.fill();g.stroke();g.fillStyle='rgba(255,255,255,.55)';g.beginPath();g.roundRect(b.x-w2/2+12,331-bh+10,14,bh*.5,7);g.fill();
     g.fillStyle='rgba(60,40,20,.15)';g.beginPath();g.roundRect(b.x-50,345,100,8,4);g.fill();g.fillStyle='#ff7a45';g.beginPath();g.roundRect(b.x-50,345,100*b.m,8,4);g.fill()}g.restore()});
   // lampu panas
   const l=s.lamp;g.save();g.globalAlpha=.25;g.fillStyle='#ff9a3d';g.beginPath();g.arc(l.x,l.y,70+Math.sin(s.tm*8)*5,0,7);g.fill();g.restore();sunDraw(l.x,l.y,30,s.tm*2);
   if(!l.d&&!done)tx('Seret lampu panas!',l.x,l.y-62,16,'#fff');
   if(all&&!done)win()},
  down(p){const l=IC.lamp;if(Math.hypot(p.x-l.x,p.y-l.y)<70)l.d=1},
  move(p){const l=IC.lamp;if(l.d){l.x=cl(p.x,40,760);l.y=cl(p.y,80,300)}},
  up(){IC.lamp.d=0}};
 for(let k=0;k<3;k++)add('ice55',k,['Es Mencair','Es Mencair 2','Es Mencair 3'][k],'Hangatkan es sampai isinya bebas','Panas membuat es mencair jadi air');
 M.ice55._s=()=>IC;

 // ============ 7) BAYANGAN ============
 let SH;
 M.shadow55={land:1,
  init(){const k=L.k||0,lx0=R(50,210),ly0=R(120,330),ox=330,wall=720,h0=80,yo=225;
   const pr=(lx,ly,y)=>ly+(y-ly)*(wall-lx)/(ox-lx);
   SH={lx:lx0>130?60:230,ly:lx0>130?340:100,lx0,ly0,ox,wall,h0,yo,pr,tt:pr(lx0,ly0,yo-h0/2),tb:pr(lx0,ly0,yo+h0/2),d:0,hold:0,mv:0,tol:k===2?9:13}},
  draw(dt){const s=SH;hills('#d7f0cf','#eaf8df');goal();
   g.fillStyle='#e9d9b8';g.fillRect(s.wall,0,14,H);g.strokeStyle=INK;g.lineWidth=3;g.strokeRect(s.wall,-3,14,H+6);
   const top=s.pr(s.lx,s.ly,s.yo-s.h0/2),bot=s.pr(s.lx,s.ly,s.yo+s.h0/2),okT=Math.abs(top-s.tt)<s.tol,okB=Math.abs(bot-s.tt-(s.tb-s.tt))<s.tol;
   // target bayangan
   g.save();g.setLineDash([6,5]);g.strokeStyle='#2fcf6e';g.lineWidth=4;g.beginPath();g.roundRect(s.wall-30,s.tt,28,s.tb-s.tt,8);g.stroke();g.setLineDash([]);emo('\u2B50',s.wall-52,s.tt-12,26);g.restore();
   // sinar
   g.save();g.strokeStyle='rgba(255,215,60,.55)';g.lineWidth=2.5;[[s.yo-s.h0/2,top],[s.yo+s.h0/2,bot]].forEach(([yy,y2])=>{g.beginPath();g.moveTo(s.lx,s.ly);g.lineTo(s.wall,y2);g.stroke()});
   g.fillStyle='rgba(255,230,90,.12)';g.beginPath();g.moveTo(s.lx,s.ly);g.lineTo(s.wall,top);g.lineTo(s.wall,bot);g.closePath();g.fill();
   // bayangan di dinding
   g.fillStyle=(okT&&okB)?'#2fcf6e':'rgba(60,45,30,.8)';g.beginPath();g.roundRect(s.wall-12,top,24,bot-top,8);g.fill();g.restore();
   // benda
   emo('\u{1F333}',s.ox,s.yo,s.h0*1.05);
   sunDraw(s.lx,s.ly,22,T*1.5);
   if(!s.d&&!done)tx('Seret lampunya!',s.lx,s.ly-48,16,'#fff');
   if(okT&&okB&&s.mv){s.hold+=dt;if(s.hold>.8&&!done){puff(s.wall-20,(top+bot)/2,'#2fcf6e',14);tone(880,.3,'sine',.3);win()}}else s.hold=0},
  down(p){const s=SH;if(Math.hypot(p.x-s.lx,p.y-s.ly)<70){s.d=1;s.mv=1}},
  move(p){const s=SH;if(s.d){s.lx=cl(p.x,40,285);s.ly=cl(p.y,70,400)}},
  up(){const s=SH;if(s.d&&!done)say('Dekat lampu = bayangan besar. Jauh = kecil!');s.d=0}};
 for(let k=0;k<3;k++)add('shadow55',k,['Main Bayangan','Main Bayangan 2','Main Bayangan Ahli'][k],'Geser lampu sampai bayangan pas di kotak hijau','Makin dekat lampu ke benda, makin besar bayangannya');
 M.shadow55._s=()=>SH;

 // ============ 8) KEBUN AJAIB ============
 let PL;
 M.plant55={land:1,
  init(){const k=L.k||0,K=[{e:'\u{1F331}',w:[.12,.4],s:[.6,.95]},{e:'\u{1F333}',w:[.6,.9],s:[.12,.4]},{e:'\u{1F33B}',w:[.4,.7],s:[.4,.7]}],n=k===0?2:3,sh=k===2?.1:0;
   const xs=n===2?[250,550]:[170,400,630];PL={pots:[...Array(n)].map((_,i)=>{const t=K[i];return{x:xs[i],e:t.e,w:0,s:0,gr:0,ok:0,rw:[t.w[0]+sh/2,t.w[1]-sh/2],rs:[t.s[0]+sh/2,t.s[1]-sh/2]}}),can:{x:80,y:110,d:0},sun:{x:720,y:110,d:0},tm:0}},
  draw(dt){const s=PL;s.tm+=dt;hills('#d7f0cf','#eaf8df');goal();
   let all=1;
   s.pots.forEach(p=>{const py=370;
    if(!p.ok){if(s.can.d&&Math.abs(s.can.x-p.x)<70&&s.can.y<py-70&&s.can.y>py-230)p.w=Math.min(1.2,p.w+dt*.3);if(s.sun.d&&Math.abs(s.sun.x-p.x)<80&&s.sun.y<py-90)p.s=Math.min(1.2,p.s+dt*.25);
     p.w=Math.max(0,p.w-dt*.02);p.s=Math.max(0,p.s-dt*.025);
     const inr=p.w>=p.rw[0]&&p.w<=p.rw[1]&&p.s>=p.rs[0]&&p.s<=p.rs[1];p.gr=cl(p.gr+(inr?dt/2:-dt*.4),0,1);if(p.gr>=1){p.ok=1;puff(p.x,py-70,'#ffc928',14);tone(760,.3,'sine',.25)}}
    if(!p.ok)all=0;
    // tanaman
    g.save();B3(p.x-44,py-34,88,64,10,'#c9743a',false,3);g.restore();
     const sz=30+p.gr*58,wilt=(p.w>p.rw[1]+.25||p.s>p.rs[1]+.25);emo(wilt&&!p.ok?'\u{1F940}':p.e,p.x,py-62-p.gr*30,sz);
    // meter air & matahari
    [['w','#4aa8ff','\u{1F4A7}',-76,p.rw],['s','#ffb020','\u2600\uFE0F',76,p.rs]].forEach(([k,c,ic,dx,rg])=>{const mx=p.x+dx,my=py+30,mh=120;g.save();g.fillStyle='rgba(60,40,20,.15)';g.beginPath();g.roundRect(mx-9,my-mh,18,mh,8);g.fill();
     g.fillStyle='rgba(60,200,100,.45)';g.fillRect(mx-9,my-mh*rg[1],18,mh*(rg[1]-rg[0]));g.fillStyle=c;g.beginPath();g.roundRect(mx-9,my-mh*Math.min(1,p[k]),18,mh*Math.min(1,p[k]),8);g.fill();g.strokeStyle=INK;g.lineWidth=2.5;g.beginPath();g.roundRect(mx-9,my-mh,18,mh,8);g.stroke();g.restore();emo(ic,mx,my+16,18)})});
   // alat
   const c=s.can;g.save();g.translate(c.x,c.y);g.rotate(c.d?-.5:0);B3(-34,-22,60,44,10,'#4aa8ff',false,3);g.fillStyle='#4aa8ff';g.strokeStyle=INK;g.lineWidth=3;g.beginPath();g.moveTo(26,-6);g.lineTo(52,-22);g.lineTo(52,-12);g.lineTo(26,10);g.closePath();g.fill();g.stroke();g.restore();
   if(c.d&&!done){g.fillStyle='#4aa8ff';for(let i=0;i<4;i++){g.beginPath();g.ellipse(c.x+48+R(-4,4),c.y+((s.tm*220+i*30)%90),2.5,6,0,0,7);g.fill()}}
   if(!c.d&&!done)tx('Seret ke tanaman!',c.x,c.y-48,15,'#fff');
   sunDraw(s.sun.x,s.sun.y,28,s.tm);
   if(all&&!done)win()},
  down(p){const s=PL;if(Math.hypot(p.x-s.can.x,p.y-s.can.y)<70)s.can.d=1;else if(Math.hypot(p.x-s.sun.x,p.y-s.sun.y)<60)s.sun.d=1},
  move(p){const s=PL;if(s.can.d){s.can.x=cl(p.x-30,40,760);s.can.y=cl(p.y,80,330)}if(s.sun.d){s.sun.x=cl(p.x,40,760);s.sun.y=cl(p.y,80,270)}},
  up(){PL.can.d=0;PL.sun.d=0}};
 for(let k=0;k<3;k++)add('plant55',k,['Kebun Ajaib','Kebun Ajaib 2','Kebun Ajaib Ahli'][k],'Beri air dan sinar matahari sampai hijau di meter','Tiap tanaman butuh air dan cahaya yang berbeda');
 M.plant55._s=()=>PL;

 // ====================================================================
 // 4 mode TK yang tadinya portret (400x700, layout "web" + kartu samping) -> LANDSCAPE penuh
 // ====================================================================
 // ---- Isi kotak ----
 let FR;
 M.frame={land:1,
  init(){const mx=gi<1?5:gi<2?10:20,tg=RI(2,mx);FR={tg,cap:mx>10?20:10,on:[],tm:0}},
  draw(dt){const s=FR;s.tm+=dt;hills('#d7f0cf','#eaf8df');goal('Isi '+s.tg+' bintang ke kotak!');
   const cols=s.cap>10?10:5,cs=s.cap>10?66:90,gw=cols*cs,x0=W/2-gw/2,y0=130;
   tx(String(s.tg),W/2,98,44,'#ff7a45');
   for(let i=0;i<s.cap;i++){const c=i%cols,r=(i/cols)|0,x=x0+c*cs,y=y0+r*cs,on=s.on[i];g.save();g.fillStyle=on?'#fff3a8':'#ffffff';g.strokeStyle=INK;g.lineWidth=3;g.beginPath();g.roundRect(x+4,y+4,cs-8,cs-8,14);g.fill();g.stroke();g.restore();
    if(on)emo('\u2B50',x+cs/2,y+cs/2,cs*.55*(1+Math.max(0,.25-(s.tm-on))*1.6))}
   const n=s.on.filter(Boolean).length;tx('Sekarang: '+n,W/2,y0+2*cs+22,22,n>s.tg?'#d94b3a':INK);
   if(n>s.tg)tx('Kebanyakan! Ketuk bintang untuk mengambilnya',W/2,y0+2*cs+50,15,'#d94b3a')},
  down(p){const s=FR;if(done)return;const cols=s.cap>10?10:5,cs=s.cap>10?66:90,x0=W/2-cols*cs/2,y0=130,c=Math.floor((p.x-x0)/cs),r=Math.floor((p.y-y0)/cs);
   if(c<0||c>=cols||r<0||r>1)return;const i=r*cols+c;s.on[i]=s.on[i]?0:s.tm;tone(s.on[i]?620:380,.08,'triangle',.15);
   if(s.on[i])puff(x0+c*cs+cs/2,y0+r*cs+cs/2,'#ffc928',6);
   const n=s.on.filter(Boolean).length;if(n===s.tg){setTimeout(()=>{if(!done&&FR===s&&s.on.filter(Boolean).length===s.tg)win()},250)}},
  move(){},up(){}};

 // ---- Lanjutkan pola (seret ke kotak kosong) ----
 let PT;
 const SHP=['circle','square','star','tri'],SC=['#ff6b6b','#ffb020','#36c46a','#4aa8ff'];
 const shape=(id,x,y,r)=>{if(typeof id==='number'){B3(x-r,y-r,r*2,r*2,14,'#ffffff',false,3);tx(String(id),x,y,r*.95,INK);return}
  const [sp,ci]=id.split(':'),col=SC[+ci];g.save();g.translate(x,y);g.fillStyle=col;g.strokeStyle=INK;g.lineWidth=3.5;g.lineJoin='round';g.beginPath();
  if(sp==='circle')g.arc(0,0,r*.85,0,7);else if(sp==='square')g.roundRect(-r*.8,-r*.8,r*1.6,r*1.6,10);else if(sp==='tri'){g.moveTo(0,-r*.9);g.lineTo(r*.9,r*.7);g.lineTo(-r*.9,r*.7);g.closePath()}else{for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.42:r*.95;g.lineTo(Math.cos(a)*rr,Math.sin(a)*rr)}g.closePath()}
  g.fill();g.stroke();g.restore()};
 M.pattern={land:1,
  init(){const num=gi>=5&&Math.random()<.6;let seq,ans,opts;
   if(num){const s0=RI(1,9),d=RI(2,5);seq=[0,1,2,3,4].map(i=>s0+d*i);ans=s0+d*5;opts=shuffle([ans,ans+d,ans-1].filter((v,i,a)=>a.indexOf(v)===i))}
   else{const A=SHP[RI(0,3)]+':'+RI(0,3);let B;do{B=SHP[RI(0,3)]+':'+RI(0,3)}while(B===A);let C;do{C=SHP[RI(0,3)]+':'+RI(0,3)}while(C===A||C===B);
    const pat=gi>=2?pick([[A,B,C],[A,A,B],[A,B,B]]):[A,B];seq=[0,1,2,3,4].map(i=>pat[i%pat.length]);ans=pat[5%pat.length];opts=shuffle([ans,A,B,C].filter((v,i,a)=>a.indexOf(v)===i)).slice(0,3);if(!opts.includes(ans))opts[0]=ans;opts=shuffle(opts)}
   PT={seq,ans,opts:opts.map((v,i)=>({v,x:W/2-(opts.length-1)*95+i*190,y:372,hx:0,hy:372,d:0})),done:0,tm:0};PT.opts.forEach(o=>o.hx=o.x)},
  draw(dt){const s=PT;s.tm+=dt;hills('#d7f0cf','#eaf8df');goal('Lanjutkan polanya!');
   const n=s.seq.length+1,gap=104,x0=W/2-(n-1)*gap/2,y=190;
   s.seq.forEach((v,i)=>{shape(v,x0+i*gap,y+Math.sin(s.tm*2+i)*3,36)});
   const sx=x0+(n-1)*gap;g.save();g.setLineDash([7,6]);g.strokeStyle=s.done?'#2fcf6e':'#ff7a45';g.lineWidth=4;g.beginPath();g.roundRect(sx-42,y-42,84,84,16);g.stroke();g.restore();
   if(s.done)shape(s.ans,sx,y,36);else tx('?',sx,y,44,'#ff7a45');
   s.opts.forEach(o=>{if(o.gone)return;if(!o.d){o.x+=(o.hx-o.x)*Math.min(1,dt*10);o.y+=(o.hy-o.y)*Math.min(1,dt*10)}g.save();g.fillStyle='rgba(60,40,20,.12)';g.beginPath();g.ellipse(o.x+3,o.y+36,32,7,0,0,7);g.fill();g.restore();shape(o.v,o.x,o.y,o.d?42:36)});
   if(!s.done)tx('Seret bentuk yang pas ke kotak!',W/2,H-30,16,'#fff')},
  down(p){const s=PT;if(done)return;s.opts.forEach(o=>{if(!o.gone&&Math.hypot(p.x-o.x,p.y-o.y)<52&&!s.cur){s.cur=o;o.d=1;tone(520,.06,'triangle',.12)}})},
  move(p){const o=PT.cur;if(o){o.x=p.x;o.y=p.y}},
  up(){const s=PT,o=s.cur;if(!o)return;s.cur=null;o.d=0;const n=s.seq.length+1,x0=W/2-(n-1)*52,sx=x0+(n-1)*104;
   if(Math.hypot(o.x-sx,o.y-190)<70){if(o.v===s.ans){s.done=1;o.gone=1;puff(sx,190,'#ffc928',14);tone(700,.25,'sine',.25);win()}else{say('Belum pas, lihat polanya lagi ya!');tone(150,.15,'sawtooth',.15)}}}};

 // ---- Putar engkol ----
 let CK;
 M.crank={land:1,
  init(){CK={a:-1.2,tot:0,need:[2,3,4][li%3]*6.2832,drag:0,tm:0}},
  draw(dt){const s=CK;s.tm+=dt;hills('#d7f0cf','#eaf8df');goal('Putar engkolnya sampai penuh!');
   const cx=590,cy=240,pr=Math.min(1,s.tot/s.need);
   // kertas yang tergulung / robek
   g.save();g.translate(190,235);g.fillStyle='#e9d9b8';g.strokeStyle=INK;g.lineWidth=3.5;g.beginPath();g.roundRect(-70,-30,140,60,30);g.fill();g.stroke();
   g.fillStyle='#ff7a9a';const w=270*pr;g.beginPath();g.roundRect(-20,-70,Math.max(30,w),140,10);g.fill();g.stroke();g.strokeStyle='rgba(255,255,255,.7)';g.lineWidth=3;for(let i=0;i<8;i++){g.beginPath();g.moveTo(-10+i*Math.max(30,w)/8,-60);g.lineTo(-10+i*Math.max(30,w)/8,60);g.stroke()}g.restore();
   // roda gigi
   g.save();g.translate(cx,cy);g.rotate(s.a);g.fillStyle='#ffb020';g.strokeStyle=INK;g.lineWidth=4;g.beginPath();for(let i=0;i<16;i++){const a=i*Math.PI/8;g.lineTo(Math.cos(a)*128,Math.sin(a)*128);g.lineTo(Math.cos(a+.2)*118,Math.sin(a+.2)*118)}g.closePath();g.fill();g.stroke();
   g.fillStyle='#fff3a8';g.beginPath();g.arc(0,0,86,0,7);g.fill();g.stroke();g.beginPath();g.moveTo(0,0);g.lineTo(98,0);g.stroke();g.fillStyle='#ff6b6b';g.beginPath();g.arc(98,0,24,0,7);g.fill();g.stroke();g.restore();
   g.fillStyle=INK;g.beginPath();g.arc(cx,cy,10,0,7);g.fill();
   const kx=cx+Math.cos(s.a)*98,ky=cy+Math.sin(s.a)*98;if(!s.drag&&!done)tx('Putar!',kx,ky-40,17,'#fff');
   tx(Math.floor(pr*100)+'%',W/2,H-34,22,'#ff7a45');if(pr>=1&&!done){puff(cx,cy,'#ffc928',18);win()}},
  down(p){const s=CK,cx=590,cy=240;if(Math.hypot(p.x-(cx+Math.cos(s.a)*98),p.y-(cy+Math.sin(s.a)*98))<80)s.drag=1;s.pa=Math.atan2(p.y-cy,p.x-cx)},
  move(p){const s=CK;if(!s.drag)return;const a=Math.atan2(p.y-240,p.x-590);let d=a-s.pa;if(d>Math.PI)d-=6.2832;if(d<-Math.PI)d+=6.2832;s.a+=d;s.tot+=Math.abs(d);s.pa=a;if(Math.floor(s.tot*2)!==s.tk){s.tk=Math.floor(s.tot*2);tone(300+(s.tk%8)*40,.04,'square',.06)}},
  up(){CK.drag=0}};

 // ---- Gosok kartu ----
 let RV;
 M.reveal={land:1,
  init(){const w=480,h=270,c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');
   const gr=x.createLinearGradient(0,0,w,h);gr.addColorStop(0,'#cfd6e0');gr.addColorStop(.5,'#f4f6fa');gr.addColorStop(1,'#b8c0cc');x.fillStyle=gr;x.fillRect(0,0,w,h);
   x.fillStyle='rgba(120,130,150,.35)';for(let i=0;i<260;i++)x.fillRect(Math.random()*w,Math.random()*h,2,2);x.font='700 36px sans-serif';x.fillStyle='#8a94a6';x.textAlign='center';x.textBaseline='middle';x.fillText('GOSOK AKU!',w/2,h/2);
   const E=[['\u{1F418}','Gajah'],['\u{1F42C}','Lumba-lumba'],['\u{1F405}','Harimau'],['\u{1F98B}','Kupu-kupu'],['\u{1F680}','Roket'],['\u{1F431}','Kucing'],['\u{1F422}','Kura-kura']],e=pick(E);
   RV={c,x,e,pct:0,d:0,lx:0,ly:0,tm:0,chk:0,px:W/2-w/2,py:150,w,h}},
  draw(dt){const s=RV;s.tm+=dt;hills('#d7f0cf','#eaf8df');goal('Gosok kartunya, ada apa ya?');
   g.save();g.fillStyle='rgba(60,40,20,.15)';g.beginPath();g.roundRect(s.px+4,s.py+8,s.w,s.h,24);g.fill();g.fillStyle='#fff';g.beginPath();g.roundRect(s.px,s.py,s.w,s.h,24);g.fill();
   g.save();g.beginPath();g.roundRect(s.px,s.py,s.w,s.h,24);g.clip();emo(s.e[0],s.px+s.w/2,s.py+s.h/2-14,130);tx(s.e[1],s.px+s.w/2,s.py+s.h-34,26,INK);g.drawImage(s.c,s.px,s.py);g.restore();
   g.strokeStyle=INK;g.lineWidth=4;g.beginPath();g.roundRect(s.px,s.py,s.w,s.h,24);g.stroke();g.restore();
   s.chk+=dt;if(s.chk>.35){s.chk=0;const d=s.x.getImageData(0,0,s.w,s.h).data;let n=0,t=0;for(let i=3;i<d.length;i+=4*37){t++;if(d[i]<40)n++}s.pct=n/t;if(s.pct>.55&&!done){puff(W/2,H/2,'#ffc928',20);win()}}
   tx(Math.min(100,Math.floor(s.pct/.55*100))+'%',W/2,H-30,20,'#ff7a45')},
  down(p){const s=RV;s.d=1;s.lx=p.x-s.px;s.ly=p.y-s.py;this.move(p)},
  move(p){const s=RV;if(!s.d)return;const x=p.x-s.px,y=p.y-s.py;s.x.save();s.x.globalCompositeOperation='destination-out';s.x.lineCap='round';s.x.lineWidth=46;s.x.beginPath();s.x.moveTo(s.lx,s.ly);s.x.lineTo(x,y);s.x.stroke();s.x.restore();s.lx=x;s.ly=y;if(Math.random()<.2)tone(700+Math.random()*300,.03,'triangle',.04)},
  up(){RV.d=0}};

 M.frame._s=()=>FR;M.pattern._s=()=>PT;M.crank._s=()=>CK;M.reveal._s=()=>RV;
 window.CAT54_TIP=()=>({frame:'Ketuk kotak satu per satu, hitung bareng aku!',pattern:'Lihat urutannya: bentuk apa yang berikutnya?',crank:'Putar engkolnya pelan-pelan, makin cepat makin seru!',reveal:'Gosok pakai jari sampai gambarnya kelihatan!'})[L&&L.m]||'';
 // ====== daftarkan level baru di depan kelas LAB SERU (gi=14) ======
 // urut selang-seling: tiap eksperimen muncul bergantian supaya variasinya terasa
 const ord=[];for(let k=0;k<3;k++)for(let e=0;e<8;e++)ord.push(LS[e*3+k]);
 LV[14].unshift(...ord);
})();
