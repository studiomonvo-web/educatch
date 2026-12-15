// ===== v39: simulasi listrik (kabel asli + kucing) & bedah katak (posisi organ sesuai anatomi) =====
Object.assign(window.BGX=window.BGX||{},{circ:'#3f6f8f',dis:'#5b7a6a'});
const CAT39={};const cat39=k=>{if(!CAT39[k]){const i=new Image();i.src='assets/v37/'+k+'.webp';CAT39[k]=i}return CAT39[k]};
const drawCat39=(k,cx,bot,h,flip)=>{const im=cat39(k);if(!im.naturalWidth)return;const w=h*im.naturalWidth/im.naturalHeight;g.save();g.translate(cx,0);if(flip)g.scale(-1,1);g.drawImage(im,-w/2,bot-h,w,h);g.restore()};
const near39=(p,x,y,r)=>Math.hypot(p.x-x,p.y-y)<r;
const clamp39=(v,a,b)=>Math.max(a,Math.min(b,v));
const panel39=()=>{};
const hud39=(a,b)=>{tx(a,26,88,11,'#6a735f','left');wrap(b,34).slice(0,2).forEach((l,i)=>tx(l,26,105+i*15,11,'#4c6258','left'))};
const anatomySidebar39=d=>{panel39(18,146,204,184);tx('CATATAN PRAKTIKUM',32,164,11,'#604f37','left');const names=['Ikuti garis sayatan','Buka dengan dua pin','Kembalikan sistem organ','Praktikum selesai'];names.forEach((n,i)=>{const y=190+i*34,complete=d.ph>i,active=d.ph===i;g.save();g.setLineDash([3,3]);g.strokeStyle='#b39a6d';g.lineWidth=1.2;g.beginPath();g.moveTo(44,y+9);g.lineTo(44,y+25);g.stroke();g.restore();ci(44,y,10,complete?'#6e9a6d':active?'#e3b44f':'#dfd2b5');g.strokeStyle='#796344';g.lineWidth=1.3;g.beginPath();g.arc(44,y,10,0,Math.PI*2);g.stroke();tx(complete?'✓':String(i+1),44,y,10,'#fff');tx(n,61,y,10,active?'#3c503f':'#6f6653','left');if(i===2&&d.ph>=2)tx(d.it.filter(t=>t.placed).length+'/'+d.it.length,198,y,10,'#617652','right')});panel39(18,342,204,88);tx(d.fact?'TEMUAN ANATOMI':'PETUNJUK LAPORAN',32,359,10,'#604f37','left');const text=d.fact||'Pasang dua pin untuk membuka ruang anatomi.';wrap(text,29).slice(0,4).forEach((l,i)=>tx(l,32,378+i*13,10,'#6f6653','left'))};

// ───────────── LISTRIK: kabel dihubungkan sendiri, kucing menekan saklar / jadi pemutar dinamo ─────────────
const T39=[{x:178,y:215},{x:178,y:265},{x:330,y:352},{x:440,y:352},{x:610,y:250},{x:670,y:250}];
const dsu39=(ws,sw,lamp)=>{const p=[0,1,2,3,4,5],f=x=>p[x]===x?x:(p[x]=f(p[x])),u=(a,b)=>{p[f(a)]=f(b)};ws.forEach(w=>u(w[0],w[1]));if(sw)u(2,3);if(lamp)u(4,5);return f};
const sagWire39=(a,b,col,w,t)=>{const mx=(a.x+b.x)/2,my=(a.y+b.y)/2+26+Math.sin(t*5)*2,cx=2*mx-(a.x+b.x)/2,cy=2*my-(a.y+b.y)/2;
  [['#1c1c1c',w+4],[col,w]].forEach(([c,lw])=>{g.strokeStyle=c;g.lineWidth=lw;g.lineCap='round';g.beginPath();g.moveTo(a.x,a.y);g.quadraticCurveTo(cx,cy,b.x,b.y);g.stroke()});return{x:mx,y:my}};
const wirePt39=(a,b,t)=>{const cx=(a.x+b.x)/2,cy=(a.y+b.y)/2+52,u=1-t;return{x:u*u*a.x+2*u*t*cx+t*t*b.x,y:u*u*a.y+2*u*t*cy+t*t*b.y}};
let C39={};
const circ39={
  init(){C39={v:(li+gi)%2,w:[],drag:-1,sw:0,sp:0,ang:0,t:0,lit:0,hold:0,cat:{x:215,st:'idle',t:0,did:0},msg:0,short:0};L.p=C39.v?'Putar roda supaya dinamo menyala':'Hubungkan kabel lalu minta kucing menekan saklar'},
  draw(dt){
    const c=C39;c.t+=dt;hud39(c.v?'Dinamo kucing':'Rangkaian listrik',c.v?'Ketuk kucing cepat-cepat, hubungkan kabel ke lampu':'Hubungkan + ke saklar ke lampu ke −');
    const f1=dsu39(c.w,c.sw,0),f2=dsu39(c.w,c.sw,1);
    c.short=f1(0)===f1(1)?1:0;const loop=!c.short&&f2(0)===f2(1);
    c.sp=Math.max(0,c.sp*Math.pow(.35,dt));c.ang+=c.sp*dt*3;
    const volt=c.v?clamp39(c.sp/4,0,1):1;c.lit=loop?volt:0;
    // sumber
    if(c.v){rr(70,190,112,100,14,'#78909c');ci(126,240,30,'#eceff1');tx('G',126,242,28,'#455a64');tx('dinamo',126,276,11,'#fff');
      const cx=105,cy=372;g.strokeStyle='#37474f';g.lineWidth=5;g.beginPath();g.arc(cx,cy,52,0,6.3);g.stroke();
      for(let i=0;i<6;i++){const a=c.ang+i*Math.PI/3;g.lineWidth=3;g.beginPath();g.moveTo(cx,cy);g.lineTo(cx+Math.cos(a)*52,cy+Math.sin(a)*52);g.stroke()}
      const gs=clamp39(c.sp/4,0,1);
      if(gs>.05){g.save();g.globalAlpha=.1+.26*gs;const gr2=g.createRadialGradient(cx,cy,6,cx,cy,92);gr2.addColorStop(0,'#e8f5e9');gr2.addColorStop(1,'rgba(200,230,201,0)');g.fillStyle=gr2;g.beginPath();g.arc(cx,cy,92,0,6.3);g.fill();g.restore()}
      if(gs>.45){g.save();g.globalAlpha=.25+.35*gs;g.strokeStyle='#b2dfdb';g.lineWidth=2;g.lineCap='round';for(let i=0;i<4;i++){const a=c.ang*1.6+i*1.7,r0=62,r1=78+Math.sin(c.t*7+i)*6;g.beginPath();g.moveTo(cx+Math.cos(a)*r0,cy+Math.sin(a)*r0);g.lineTo(cx+Math.cos(a)*r1,cy+Math.sin(a)*r1);g.stroke()}g.restore();
        if(Math.random()<.3)puff(cx+52+Math.random()*14-7,cy+Math.random()*30-15,'#fff59d',3)}
      g.strokeStyle='#263238';g.lineWidth=3;g.beginPath();g.moveTo(126,290);g.lineTo(126,322);g.stroke();
      drawCat39(c.sp>.25?(Math.floor(c.ang*2)%2?'cat_05':'cat_06'):'cat_09',cx,cy+44,96);}
    else{rr(70,190,112,100,12,'#455a64');rr(80,200,60,80,8,'#ffb300');tx('+',160,215,22,'#ff8a80');tx('−',160,265,26,'#90caf9');tx('baterai',110,240,12,'#3e2723')}
    // saklar
    rr(318,360,134,16,6,'#546e7a');ci(330,352,9,'#b0bec5');ci(440,352,9,'#b0bec5');
    const ang=c.sw?0:-.6;g.save();g.translate(330,352);g.rotate(ang);rr(0,-5,118,10,5,c.sw?'#ffd54f':'#eceff1');g.restore();
    // lampu
    const lv=c.lit,pu=1+Math.sin(c.t*8)*(lv>.6?.05:0);
    if(lv>0){g.save();g.globalAlpha=.25+.45*lv;const gr=g.createRadialGradient(640,170,10,640,170,150*pu);gr.addColorStop(0,'#fff59d');gr.addColorStop(1,'rgba(255,241,118,0)');g.fillStyle=gr;g.fillRect(480,20,320,300);g.restore();
      g.save();g.globalAlpha=.16+.3*lv;g.strokeStyle='#fff9c4';g.lineWidth=2;g.lineCap='round';for(let i=0;i<8;i++){const a=i*Math.PI/4+c.t*.4,r0=46*pu,r1=(58+8*lv)*pu;g.beginPath();g.moveTo(640+Math.cos(a)*r0,170+Math.sin(a)*r0);g.lineTo(640+Math.cos(a)*r1,170+Math.sin(a)*r1);g.stroke()}g.restore()}
    rr(612,215,56,44,6,'#78909c');ci(640,170,40*pu,lv>0?'#fff59d':'#cfd8dc');
    g.strokeStyle=lv>0?'#ff8f00':'#78909c';g.lineWidth=3;g.beginPath();g.moveTo(622,214);g.lineTo(630,178);g.lineTo(640,196);g.lineTo(650,178);g.lineTo(658,214);g.stroke();
    // kabel
    c.w.forEach((w,i)=>{const a=T39[w[0]],b=T39[w[1]];sagWire39(a,b,c.short?'#ff5252':(loop&&lv>0?'#76ff03':'#ffab40'),7,c.t)});
    if(c.drag>=0&&c.dp)sagWire39(T39[c.drag],c.dp,'#ffab40',7,c.t);
    if(loop&&lv>.05){const flow=(c.t*150)%52;c.w.forEach((w,i)=>{if(f2(w[0])!==f2(0)||f2(w[1])!==f2(0))return;const a=T39[w[0]],b=T39[w[1]];for(let k=0;k<2;k++){const p=wirePt39(a,b,((flow/52)+k*.5+i*.17)%1);g.save();g.globalAlpha=.18+.28*lv;g.fillStyle='#fff9c4';g.beginPath();g.arc(p.x,p.y,8,0,6.3);g.fill();g.globalAlpha=.45+.5*lv;g.beginPath();g.arc(p.x,p.y,3,0,6.3);g.fill();g.restore()}})}
    if(c.drag>=0&&c.dp){let bt=-1,bd=1e9;T39.forEach((t,i)=>{if(i===c.drag)return;const dd=Math.hypot(c.dp.x-t.x,c.dp.y-t.y);if(dd<bd){bd=dd;bt=i}});if(bt>=0&&bd<52){g.save();g.globalAlpha=.45+.35*Math.sin(c.t*9);g.strokeStyle='#76ff03';g.lineWidth=3;g.beginPath();g.arc(T39[bt].x,T39[bt].y,22,0,6.3);g.stroke();g.restore()}}
    T39.forEach((t,i)=>{const on=c.w.some(w=>w[0]===i||w[1]===i);g.save();g.strokeStyle=on?'#52d98c':'#8ca6b8';g.lineWidth=2.5;g.beginPath();g.arc(t.x,t.y,15,0,Math.PI*2);g.stroke();ci(t.x,t.y,11,on?'#76ff03':'#fafafa');ci(t.x,t.y,5,'#455a64');g.restore()});
    tx(c.sw?'SAKLAR TERTUTUP':'SAKLAR TERBUKA',385,318,10,'#53645b');
    tx(lv>.1?'LAMPU MENYALA':'LAMPU MATI',736,158,10,'#53645b');
    if(c.v){const sp=clamp39(c.sp/4,0,1),bx=Math.max(150,Math.min(W,800)-204),bw=132,by=64;
      tx('putaran dinamo',bx,by-11,10,'#7d8c81','left');tx('terang '+Math.round(lv*100)+'%',bx+bw,by-11,10,'#5f7c6d','right');
      rr(bx,by-2,bw,6,3,'rgba(120,140,128,.2)');if(sp>.01)rr(bx,by-2,Math.max(7,bw*sp),6,3,'#82b79c')}
    // kucing penekan saklar
    if(!c.v){const k=c.cat;k.t+=dt;
      if(k.st==='go'){k.x+=(268-k.x)*Math.min(1,dt*7);if(k.t>.55){k.st='press';k.t=0;k.did=0}}
      else if(k.st==='press'){if(k.t>.25&&!k.did){k.did=1;c.sw=c.sw?0:1;tone(c.sw?660:330,.1,'square',.12);buzz(10);puff(400,352,'#ffe082',10)}if(k.t>.6){k.st='back';k.t=0}}
      else if(k.st==='back'){k.x+=(215-k.x)*Math.min(1,dt*6);if(k.t>.5){k.st='idle';k.t=0}}
      drawCat39(k.st==='press'||k.st==='go'?'cat_02':'cat_09',k.x,444,118)}
    // percikan korsleting
    if(c.short&&(!c.v||c.sp>.4)){if(Math.random()<.4)puff(178,240,'#ff5252',4);if(!c.msg){c.msg=1;say('Korsleting! Arus lewat kabel tanpa hambatan lampu.',3)}}else if(!c.short)c.msg=0;
    if(!done){if(lv>.55)c.hold+=dt;else c.hold=Math.max(0,c.hold-dt);
      if(c.hold>1.6){say(c.v?'Gerak kucing → energi gerak jadi listrik di dinamo, lalu jadi cahaya lampu.':'Lampu menyala karena rangkaian tertutup: + → saklar → lampu → −.',4);win()}}
  },
  down(p){const c=C39;if(done)return;
    for(let i=0;i<T39.length;i++)if(near39(p,T39[i].x,T39[i].y,26)){c.drag=i;c.dp={x:p.x,y:p.y};tone(500,.05,'triangle',.1);return}
    for(let i=c.w.length-1;i>=0;i--){const a=T39[c.w[i][0]],b=T39[c.w[i][1]];if(near39(p,(a.x+b.x)/2,(a.y+b.y)/2+26,20)){c.w.splice(i,1);tone(260,.08,'sawtooth',.1);buzz(6);return}}
    if(c.v){if(near39(p,105,372,70)){c.sp+=1.15;tone(300+c.sp*60,.04,'triangle',.1);buzz(4)}else if(near39(p,385,352,60)){c.sw=c.sw?0:1;tone(c.sw?660:330,.08,'square',.1)}}
    else if(c.cat.st==='idle'&&(near39(p,c.cat.x,390,70)||near39(p,385,352,60))){c.cat.st='go';c.cat.t=0}},
  move(p){if(C39.drag>=0)C39.dp={x:p.x,y:p.y}},
  up(p){const c=C39;if(c.drag<0)return;const a=c.drag;c.drag=-1;
    for(let i=0;i<T39.length;i++)if(i!==a&&near39(p,T39[i].x,T39[i].y,30)&&!c.w.some(w=>(w[0]===a&&w[1]===i)||(w[0]===i&&w[1]===a))){c.w.push([a,i]);tone(740,.07,'triangle',.14);buzz(8);puff(T39[i].x,T39[i].y,'#76ff03',8);return}}
};

// ───────────── BEDAH (tampak perut): sayat → pin kulit → pasang SISTEM ORGAN utuh (tersambung) di posisi aslinya ─────────────
// Sisi KANAN hewan ada di KIRI layar. Tiap keping = organ yang saling tersambung (pipa pencernaan, pembuluh, saluran) → ikut semua saat di-drag.
const IM39={};const im39=u=>{if(!IM39[u]){const i=new Image();i.src='assets/'+u+'.png';IM39[u]=i}return IM39[u]};
const ANS39=[{n:'katak',tw:66,z:[3,0,1,2]},{n:'ikan',tw:50,z:[2,4,3,1,0]},{n:'burung',tw:62,z:[3,0,1,2]}];
ANS39.forEach(a=>{['tubuh','rongga','kulit','lipatan'].forEach(t=>im39('hewan/'+t+'_'+a.n));SYS39[a.n].forEach(o=>im39('sistem/'+o.id))});
let AN39=ANS39[0],D39={};
const SC39=.94,OX39=71,OY39=68,mp39=p=>({x:(p.x-OX39)/SC39,y:54+(p.y-OY39)/SC39});
const spr39=k=>{const i=im39('hewan/'+k+'_'+AN39.n);if(i.naturalWidth)g.drawImage(i,130,0,i.naturalWidth/2,i.naturalHeight/2)};
const tsc39=o=>Math.min(.6,84/Math.max(o.w,o.h));
const trayXY39=i=>({x:640+(i%2)*100,y:155+((i/2)|0)*92});
const dsp39=(t,sc,al,rot)=>{const i=im39('sistem/'+t.o.id);if(!i.naturalWidth)return;g.save();g.globalAlpha=al;g.translate(t.x,t.y);g.rotate(rot||0);g.drawImage(i,-t.o.w*sc/2,-t.o.h*sc/2,t.o.w*sc,t.o.h*sc);g.restore()};
const dis39={
  init(){const q=((L.s||'')+' '+(L.t||'')+' '+(L.p||'')+' '+(L.q||'')).toLowerCase();
    AN39=ANS39[/ikan/.test(q)?1:/burung|ayam|merpati|unggas/.test(q)?2:/katak|amfibi/.test(q)?0:li%3];
    const o=shuffle([...SYS39[AN39.n].keys()]);
    D39={ph:0,cut:0,pins:[0,0],open:0,held:null,gx:0,gy:0,knife:null,wr:0,fact:'',
      it:SYS39[AN39.n].map((s,i)=>{const tp=trayXY39(o.indexOf(i));return{o:s,i,hx:s.x0+s.w/2,hy:s.y0+s.h/2,tx:tp.x,ty:tp.y,x:tp.x,y:tp.y,sc:tsc39(s),rot:0,placed:false,pop:null,bad:0}})};
    L.p='Sayat tengah perut, pasang pin, lalu pasang sistem organ di tempat aslinya'},
  draw(dt){
    const d=D39,tw=AN39.tw;d.t=(d.t||0)+dt;hud39('Bedah '+AN39.n+' · tampak perut',['Sayat dari bawah ke atas mengikuti garis','Tusukkan pin di tepi kulit kiri & kanan','Seret tiap sistem organ ke posisi aslinya (organ yang tersambung ikut bergerak)','Selesai'][d.ph]);
    if(d.ph>=2)d.open=Math.min(1,d.open+dt*2);
    d.it.forEach(t=>{if(t.placed){if(t.pop!==null)t.pop=Math.min(1,t.pop+dt*4);return}if(t.bad>0)t.bad=Math.max(0,t.bad-dt);const h=t===d.held,tx=h?d.gx:t.tx,ty=h?d.gy:t.ty,k=Math.min(1,dt*(h?16:10)),ox=t.x;t.x+=(tx-t.x)*k;t.y+=(ty-t.y)*k+(t.bad?Math.sin(t.bad*52)*2:0);t.sc+=((h?1:tsc39(t.o))-t.sc)*Math.min(1,dt*12);t.rot+=((h?clamp39((t.x-ox)*.06,-.35,.35):0)-t.rot)*Math.min(1,dt*10)});
    g.save();g.translate(OX39,OY39);g.scale(SC39,SC39);g.translate(0,-54);
    spr39('tubuh');
    const cv=Math.min(1,d.cut);
    if(d.ph>=2){spr39('rongga');d.it.forEach(t=>{if(!t.placed){g.save();const i=im39('sistem/'+t.o.id);if(i.naturalWidth){g.globalAlpha=.2;g.drawImage(i,t.o.x0,t.o.y0,t.o.w,t.o.h)}g.restore()}})}
    if(d.ph<2)spr39('kulit');
    else{const li=im39('hewan/lipatan_'+AN39.n);[-1,1].forEach(s=>{if(li.naturalWidth){g.save();g.translate(330+s*(tw-8),140);g.scale(s*(.6+.4*d.open),1);g.drawImage(li,-8,0,li.naturalWidth/2,li.naturalHeight/2);g.restore()}})}
    if(d.ph===0){g.setLineDash([8,7]);g.strokeStyle='#37474f';g.lineWidth=3;g.beginPath();g.moveTo(330,388);g.lineTo(330,128);g.stroke();g.setLineDash([])}
    if(d.cut>0){g.strokeStyle='#b71c1c';g.lineWidth=4;g.beginPath();g.moveTo(330,388);g.lineTo(330,388-260*cv);g.stroke()}
    if(d.ph===1)[-1,1].forEach((s,i)=>{const X=330+s*(d.pins[i]?tw+34:tw-6),Y=230;ci(X,Y,12,d.pins[i]?'#b0bec5':'#ff5252');ci(X,Y,5,'#37474f');if(!d.pins[i])tx('pin',X,Y+26,12,'#fff')});
    if(d.held){const h=d.held,okd=Math.hypot(h.x-h.hx,h.y-h.hy)<Math.max(36,h.o.h*.14);g.save();g.globalAlpha=.3+.25*Math.sin(d.t*8);g.setLineDash([6,5]);g.strokeStyle=okd?'#7cb342':'#b39a6d';g.lineWidth=2;g.beginPath();g.arc(h.hx,h.hy,Math.max(26,h.o.w*.32),0,6.3);g.stroke();g.restore()}
    const placed39=d.it.filter(t=>t.placed).sort((a,b)=>AN39.z.indexOf(a.i)-AN39.z.indexOf(b.i));
    placed39.forEach(t=>dsp39(t,1+(t.pop===null?0:Math.sin(t.pop*Math.PI)*.11)+Math.sin(d.t*2.2+t.i)*.012,1,0));
    const lastp39=placed39[placed39.length-1];if(lastp39&&d.ph>=2)tx(lastp39.o.n,lastp39.x,lastp39.y-lastp39.o.h*.5-12,10,'#4b6350');
    tx('KEPALA ▲',330,46,11,'#665942');tx('KANAN HEWAN',262,440,10,'#665942');tx('KIRI HEWAN',398,440,10,'#665942');
    if(d.ph>=2){panel39(570,64,230,320);g.save();g.strokeStyle='rgba(112,83,48,.38)';g.lineWidth=1;g.setLineDash([5,4]);g.beginPath();g.roundRect(579,112,212,261,10);g.stroke();g.restore();tx('BAKI SPESIMEN',685,82,12,'#604f37');tx('Sistem terpasang  '+d.it.filter(t=>t.placed).length+' / '+d.it.length,685,102,10,'#76664b');d.it.forEach(t=>{if(!t.placed&&t!==d.held)dsp39(t,t.sc,1,t.rot)});
      const h=d.held;if(h){dsp39(h,h.sc,1,h.rot);panel39(h.x-78,h.y-h.o.h*h.sc/2-29,156,24);tx(h.o.n,h.x,h.y-h.o.h*h.sc/2-17,11,'#244c67')}}
    if(d.knife){g.save();g.translate(d.knife.x,d.knife.y);g.rotate(-.7);rr(-4,-34,8,34,3,'#eceff1');rr(-5,0,10,24,3,'#5d4037');g.restore()}
    g.restore();
    anatomySidebar39(d);
    if(!done&&d.ph===2&&d.it.every(t=>t.placed)){d.ph=3;say('Semua sistem organ kembali ke tempat aslinya.',4);win()}
  },
  down(p){p=mp39(p);const d=D39;if(done)return;
    if(d.ph===0&&near39(p,330,380,40))d.knife={x:p.x,y:p.y};
    else if(d.ph===1)[-1,1].forEach((s,i)=>{if(!d.pins[i]&&near39(p,330+s*(AN39.tw-6),230,30)){d.pins[i]=1;tone(520+i*120,.1,'square',.14);buzz(10);puff(330+s*80,230,'#fff',8);if(d.pins[0]&&d.pins[1])d.ph=2}});
    else if(d.ph===2){for(let i=d.it.length-1;i>=0;i--){const t=d.it[i];if(!t.placed&&Math.abs(p.x-t.x)<t.o.w*t.sc/2+6&&Math.abs(p.y-t.y)<t.o.h*t.sc/2+6){d.held=t;d.gx=p.x;d.gy=p.y;tone(420,.05,'triangle',.1);break}}}},
  move(p){p=mp39(p);const d=D39;
    if(d.knife){d.knife.x=p.x;d.knife.y=p.y;if(Math.abs(p.x-330)<34&&p.y<392){const pr=(388-p.y)/260;if(pr>d.cut&&pr<d.cut+.25){d.cut=Math.min(1,pr);if(Math.random()<.5)puff(330,p.y,'#e53935',2)}}
      if(d.cut>=.97){d.cut=1;d.ph=1;d.knife=null;tone(600,.12,'square',.14);buzz(14)}}
    else if(d.held){d.gx=p.x;d.gy=p.y}},
  up(p){const d=D39;d.knife=null;const t=d.held;if(!t)return;d.held=null;
    if(Math.hypot(t.x-t.hx,t.y-t.hy)<Math.max(36,t.o.h*.14)){t.placed=true;t.x=t.hx;t.y=t.hy;t.sc=1;t.rot=0;t.pop=0;d.fact=t.o.f;tone(700,.1,'triangle',.16);buzz(12);puff(t.hx,t.hy,'#fff59d',10)}
    else{t.bad=.28;d.wr++;tone(180,.18,'sawtooth',.14);buzz(20);if(d.wr%3===0)say('Petunjuk: '+t.o.f,3)}}
};

const LAB39={circ:circ39,dis:dis39};
const prevLab39=M.lab;
const act39=()=>LAB39[L.X&&L.X.k];
M.lab={land:1,
  init(){const a=act39();a?a.init():prevLab39.init()},
  draw(dt){const a=act39();a?a.draw(dt):prevLab39.draw(dt)},
  down(p){const a=act39();a?a.down(p):prevLab39.down(p)},
  move(p){const a=act39();a?a.move(p):prevLab39.move(p)},
  up(p){const a=act39();a?a.up(p):prevLab39.up(p)}};
const frameBaseUIPolish39=frame;
frame=function(t){
 frameBaseUIPolish39(t);if(cur!=='play'||!L||!L.X)return;
 try{g.save();g.setTransform(S,0,0,S,ox,oy);tx('‹',28,34,27,'#53645b');tx(String(L.s||'').toUpperCase(),178,17,9,'#75664b','left');
 const progress=(li%10+1)/10,x0=W/2-65,x1=W/2+65,y=-99;g.lineCap='round';g.strokeStyle='rgba(121,103,73,.22)';g.lineWidth=2;g.beginPath();g.moveTo(x0,y);g.lineTo(x1,y);g.stroke();g.strokeStyle='#bd8b4c';g.lineWidth=3;g.beginPath();g.moveTo(x0,y);g.lineTo(x0+(x1-x0)*progress,y);g.stroke();g.fillStyle='#bd8b4c';g.beginPath();g.arc(x0+(x1-x0)*progress,y,3,0,Math.PI*2);g.fill();g.restore()
 }catch(e){try{g.restore()}catch(_){}}};
{const sd39=startLevel;
  startLevel=function(){sd39();if(!L)return;
    const s=(L.s||'').toLowerCase(),q=(s+' '+(L.t||'')+' '+(L.p||'')+' '+(L.q||'')+' '+((L.X&&L.X.n)||'')).toLowerCase();
    let k=null,n='';
    if(/bedah|katak|amfibi|anatomi hewan/.test(q)){k='dis';n='Bedah hewan'}
    else if(/listrik|rangkaian|arus|lampu|baterai|saklar|tegangan|ohm|kabel/.test(q)&&/fisika|ipa|listrik|teknologi|elektro/.test(q)){k='circ';n='Rangkaian listrik'}
    if(!k)return;L.X={k,n};L.m='lab';L.t=n;M.lab.init()};
}
