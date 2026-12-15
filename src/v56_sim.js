// ===== v56: SIMULASI SAINS (gaya PhET) — fisika nyata, alat ukur, kontrol waktu, misi game =====
// 5 simulasi x 3 misi. Semua grafis digambar vektor (tanpa emoji). Kontrol: slider, centang, seret objek, jeda/langkah/gerak lambat.
(()=>{
 const PI=Math.PI,cl=(v,a,b)=>Math.max(a,Math.min(b,v)),R=(a,b)=>a+Math.random()*(b-a);
 const C={ink:'#2b2118',blue:'#2f7fd6',orange:'#e8702a',green:'#2e9e5b',purple:'#7a4fd0',gold:'#e9a826',red:'#d6453d',grey:'#8a7f72',cream:'#FFD94A',line:'#d9ccb4',soft:'#7A5510'};
 const nf=(v,d)=>(+v).toFixed(d==null?1:d).replace('.',',');
 const say=t=>{try{catSay(t,3.8)}catch(e){}};
 const rr=(x,y,w,h,r)=>{g.beginPath();g.roundRect(x,y,w,h,r)};
 const FDK='"FredokaK","Trebuchet MS",sans-serif,monospace';
 const wtx=(t,x,y,sz)=>{g.save();g.font='400 '+(sz*1.06)+'px '+FDK;g.textAlign='center';g.textBaseline='middle';g.fillStyle='#fff';g.fillText(t,x,y);g.restore()};
 const dtx=(t,x,y,sz,col,al)=>{g.save();g.font='400 '+sz+'px '+FDK;g.textAlign=al||'center';g.textBaseline='middle';g.fillStyle=col||C.ink;g.fillText(t,x,y);g.restore()};
 const PLN=[['Bumi',9.8],['Bulan',1.6],['Mars',3.7],['Jupiter',24.8]];

 // ---------- gambar dasar ----------
 function panel(x,y,w,h,title){g.save();g.fillStyle='rgba(43,45,66,.28)';rr(x+5,y+6,w,h,16);g.fill();g.fillStyle=C.cream;rr(x,y,w,h,16);g.fill();g.restore();g.strokeStyle=C.ink;g.lineWidth=3;rr(x,y,w,h,16);g.stroke();
  /* tab judul panel dihapus — berebut tempat dengan HUD (speaker/pill bintang) di layar pendek */}
 function arrow(x1,y1,x2,y2,col,w){const a=Math.atan2(y2-y1,x2-x1),l=Math.hypot(x2-x1,y2-y1);if(l<3)return;g.save();g.strokeStyle=col;g.fillStyle=col;g.lineWidth=w||3;g.lineCap='round';g.beginPath();g.moveTo(x1,y1);g.lineTo(x2-Math.cos(a)*6,y2-Math.sin(a)*6);g.stroke();g.translate(x2,y2);g.rotate(a);g.beginPath();g.moveTo(0,0);g.lineTo(-11,-5.5);g.lineTo(-11,5.5);g.closePath();g.fill();g.restore()}
 function sphere(x,y,r,c1,c2){const gr=g.createRadialGradient(x-r*.35,y-r*.35,r*.1,x,y,r);gr.addColorStop(0,c1);gr.addColorStop(1,c2);g.fillStyle=gr;g.strokeStyle=C.ink;g.lineWidth=2.5;g.beginPath();g.arc(x,y,r,0,7);g.fill();g.stroke()}
 function planetIcon(i,x,y,r){g.save();g.beginPath();g.arc(x,y,r,0,7);g.clip();
  if(i===0){g.fillStyle='#3d8ee0';g.fillRect(x-r,y-r,2*r,2*r);g.fillStyle='#4caf68';g.beginPath();g.ellipse(x-r*.3,y-r*.2,r*.45,r*.3,.5,0,7);g.ellipse(x+r*.4,y+r*.35,r*.35,r*.22,-.4,0,7);g.fill();g.fillStyle='rgba(255,255,255,.6)';g.beginPath();g.ellipse(x+r*.2,y-r*.6,r*.4,r*.1,0,0,7);g.fill()}
  else if(i===1){g.fillStyle='#cfcdd6';g.fillRect(x-r,y-r,2*r,2*r);g.fillStyle='#aaa8b4';[[-.3,-.3,.22],[.35,.1,.28],[-.1,.5,.16]].forEach(c=>{g.beginPath();g.arc(x+c[0]*r,y+c[1]*r,c[2]*r,0,7);g.fill()})}
  else if(i===2){g.fillStyle='#d9633a';g.fillRect(x-r,y-r,2*r,2*r);g.fillStyle='#a8452a';g.beginPath();g.ellipse(x-r*.2,y+r*.1,r*.5,r*.25,.3,0,7);g.fill();g.fillStyle='#f3d6c4';g.beginPath();g.ellipse(x,y-r*.9,r*.5,r*.2,0,0,7);g.fill()}
  else{['#e8b878','#c98a52','#f0cfa0','#b9763f','#e8b878'].forEach((c,k)=>{g.fillStyle=c;g.fillRect(x-r,y-r+k*r*.4,2*r,r*.42)});g.fillStyle='#c4512f';g.beginPath();g.ellipse(x+r*.3,y+r*.25,r*.28,r*.16,0,0,7);g.fill()}
  g.restore();g.strokeStyle=C.ink;g.lineWidth=2.5;g.beginPath();g.arc(x,y,r,0,7);g.stroke()}
 function fish(x,y,s,col){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle=col||'#3f8fd8';g.strokeStyle=C.ink;g.lineWidth=2.2;g.beginPath();g.ellipse(0,0,17,9,0,0,7);g.fill();g.stroke();g.beginPath();g.moveTo(14,0);g.lineTo(26,-9);g.lineTo(26,9);g.closePath();g.fill();g.stroke();g.fillStyle='#bfe0ff';g.beginPath();g.ellipse(-1,3,11,4,0,0,PI);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(-9,-2,3,0,7);g.fill();g.fillStyle=C.ink;g.beginPath();g.arc(-9.5,-2,1.4,0,7);g.fill();g.restore()}
 function flag(x,y,h,col){g.save();g.strokeStyle=C.ink;g.lineWidth=3;g.beginPath();g.moveTo(x,y);g.lineTo(x,y-h);g.stroke();g.fillStyle=col||C.red;g.beginPath();g.moveTo(x,y-h);g.lineTo(x+22,y-h+7);g.lineTo(x,y-h+14);g.closePath();g.fill();g.stroke();g.restore()}
 const gridPaper=(x,y,w,h,s)=>{g.save();g.strokeStyle='rgba(43,45,66,.16)';g.lineWidth=1.2;g.beginPath();for(let i=x;i<=x+w;i+=s){g.moveTo(i,y);g.lineTo(i,y+h)}for(let j=y;j<=y+h;j+=s){g.moveTo(x,j);g.lineTo(x+w,j)}g.stroke();g.restore()};
 const ribbon=(x,y0,w,items)=>{const y=(typeof y0==='number'?y0:60);g.save();g.fillStyle='rgba(255,251,242,.95)';rr(x,y,w,26,13);g.fill();g.strokeStyle=C.ink;g.lineWidth=2;rr(x,y,w,26,13);g.stroke();g.restore();let cx=x+14;items.forEach(([lab,val,col])=>{tx(lab,cx,y+13,11,C.soft,'left');g.font='700 11px x';const lw=g.measureText(lab).width;dtx(val,cx+lw+6,y+13,15.5,col||C.ink,'left');g.font='400 15.5px '+FDK;cx+=lw+g.measureText(val).width+26})};
 const goal=x=>{const t=String(x||L.p||'').replace(/!*$/,'!');let fs=26;g.font='400 26px '+FDK;const w0=g.measureText(t).width;const hb=window.__ecgHudBounds?window.__ecgHudBounds():{l:170,r:630};let cx=W/2,maxW=400;const av=hb.r-hb.l;if(av<400&&av>140){maxW=av;cx=(hb.l+hb.r)/2}if(w0>maxW)fs=Math.max(12,26*maxW/w0);g.font='400 '+fs+'px '+FDK;g.save();g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.fillStyle='rgba(43,45,66,.9)';g.fillText(t,cx+fs*.14,31+fs*.18);g.fillStyle='#fff';g.fillText(t,cx,31);g.restore()};

 // ---------- TOOLKIT UI ----------
 const K={hit:[],act:null,st:{},q:[],pause:0,slow:0,step:0};
 const gv=(id,d)=>(K.st[id]===undefined?(K.st[id]=d):K.st[id]);
 const sdt=dt=>{let d=K.pause?0:(isFinite(dt)?dt:0)*(K.slow?.25:1);if(K.step){d=1/30;K.step=0}return isFinite(d)?d:0};
 function sld(id,x,y,w,mn,mx,label,fmt,col){const v=gv(id,(mn+mx)/2),t=(v-mn)/(mx-mn);col=col||C.orange;
  tx(label,x,y-18,12,C.ink,'left');g.save();g.fillStyle=col;rr(x+w-62,y-27,62,19,9.5);g.fill();g.restore();wtx(fmt(v),x+w-31,y-17.5,11.5);
  g.save();g.fillStyle='rgba(43,33,24,.30)';rr(x,y-4,w,8,4);g.fill();g.fillStyle=col;rr(x,y-4,Math.max(8,w*t),8,4);g.fill();
  for(let i=0;i<=4;i++){g.fillStyle='rgba(60,40,20,.35)';g.fillRect(x+w*i/4-1,y+7,2,4)}
  g.shadowColor='rgba(0,0,0,.3)';g.shadowBlur=6;g.shadowOffsetY=2;g.fillStyle='#fff';g.strokeStyle=C.ink;g.lineWidth=2.5;g.beginPath();g.arc(x+w*t,y,11,0,7);g.fill();g.restore();g.strokeStyle=C.ink;g.lineWidth=2.5;g.beginPath();g.arc(x+w*t,y,11,0,7);g.stroke();
  g.fillStyle=col;g.beginPath();g.arc(x+w*t,y,4,0,7);g.fill();K.hit.push({id,k:'s',x,y,w,mn,mx})}
 function chk(id,x,y,w,label,col){const on=!!K.st[id];g.save();g.fillStyle=on?(col||C.green):'#fff';g.strokeStyle=C.ink;g.lineWidth=2.5;rr(x,y-9,18,18,5);g.fill();g.stroke();if(on){g.strokeStyle='#fff';g.lineWidth=3;g.lineCap='round';g.lineJoin='round';g.beginPath();g.moveTo(x+4,y);g.lineTo(x+8,y+4);g.lineTo(x+14,y-5);g.stroke()}g.restore();tx(label,x+26,y,12,C.ink,'left');K.hit.push({id,k:'c',x,y:y-12,w,h:24})}
 function chip(id,x,y,w,h,label,on,col,sz){g.save();g.fillStyle=on?(col||C.green):'#fff';g.strokeStyle=C.ink;g.lineWidth=2.5;rr(x,y,w,h,Math.min(h/2,14));g.fill();g.stroke();g.restore();(on?wtx(label,x+w/2,y+h/2,sz||12):tx(label,x+w/2,y+h/2,sz||12,C.ink));K.hit.push({id,k:'b',x,y,w,h})}
 const ksv=p=>{const h=K.act;K.st[h.id]=cl(h.mn+(p.x-h.x)/h.w*(h.mx-h.mn),h.mn,h.mx)};
 const kd=p=>{for(let i=K.hit.length-1;i>=0;i--){const h=K.hit[i];
   if(h.k==='s'&&p.x>=h.x-16&&p.x<=h.x+h.w+16&&Math.abs(p.y-h.y)<22){K.act=h;ksv(p);return 1}
   if(h.k==='b'&&p.x>=h.x&&p.x<=h.x+h.w&&p.y>=h.y&&p.y<=h.y+h.h){K.q.push(h.id);tone(520,.06,'triangle',.12);return 1}
   if(h.k==='c'&&p.x>=h.x&&p.x<=h.x+h.w&&p.y>=h.y&&p.y<=h.y+h.h){K.st[h.id]=K.st[h.id]?0:1;tone(560,.05,'triangle',.1);return 1}}return 0};
 const km=p=>{if(K.act){ksv(p);return 1}return 0},ku=()=>{const a=K.act;K.act=null;return !!a};
 const bq=id=>{const i=K.q.indexOf(id);if(i>=0){K.q.splice(i,1);return 1}return 0};
 function planets(x,y,w){const cur=gv('pg',0),st=(w-32)/3;PLN.forEach((p,i)=>{const cx=x+16+i*st;if(cur===i){g.save();g.fillStyle='rgba(47,127,214,.25)';g.beginPath();g.arc(cx,y,21,0,7);g.fill();g.restore()}planetIcon(i,cx,y,15);K.hit.push({id:'pg'+i,k:'b',x:cx-18,y:y-18,w:36,h:36})});
  for(let i=0;i<4;i++)if(bq('pg'+i))K.st.pg=i;tx(PLN[cur][0]+'  \u00B7  g = '+nf(PLN[cur][1],1)+' m/s\u00B2',x+w/2,y+28,11.5,C.ink);return PLN[cur][1]}
 function timebar(x,y){const pa=K.pause;
  const bt=(id,bx,draw)=>{g.save();g.fillStyle='#fff';g.strokeStyle=C.ink;g.lineWidth=2.5;g.beginPath();g.arc(bx,y+17,16,0,7);g.fill();g.stroke();g.fillStyle=C.ink;g.strokeStyle=C.ink;draw(bx,y+17);g.restore();K.hit.push({id,k:'b',x:bx-17,y:y,w:34,h:34})};
  bt('t_pp',x,(a,b)=>{if(pa){g.beginPath();g.moveTo(a-4,b-7);g.lineTo(a+7,b);g.lineTo(a-4,b+7);g.closePath();g.fill()}else{g.fillRect(a-6,b-7,4.5,14);g.fillRect(a+1.5,b-7,4.5,14)}});
  bt('t_st',x+42,(a,b)=>{g.beginPath();g.moveTo(a-7,b-7);g.lineTo(a+2,b);g.lineTo(a-7,b+7);g.closePath();g.fill();g.fillRect(a+4,b-7,3.5,14)});
  g.save();g.fillStyle=K.slow?C.orange:'#fff';g.strokeStyle=C.ink;g.lineWidth=2.5;rr(x+66,y+3,58,28,14);g.fill();g.stroke();g.restore();(K.slow?wtx('Lambat',x+95,y+17,11.5):tx('Normal',x+95,y+17,11.5,C.ink));K.hit.push({id:'t_sl',k:'b',x:x+66,y:y+3,w:58,h:28});
  bt('t_rs',x+148,(a,b)=>{g.lineWidth=3;g.lineCap='round';g.beginPath();g.arc(a,b,7,-.6,4.4);g.stroke();g.beginPath();g.moveTo(a+9,b-9);g.lineTo(a+9,b-1);g.lineTo(a+1,b-3);g.closePath();g.fill()});
  if(bq('t_pp'))K.pause=K.pause?0:1;if(bq('t_st')){K.pause=1;K.step=1}if(bq('t_sl'))K.slow=K.slow?0:1;
  return bq('t_rs')}
 const LS=[];const add=(m,k,t,p,ins)=>LS.push({m,k,s:'Lab Sains',t,p,rumus:'',insight:ins,c:{},X:undefined});
 const clipSim=()=>{g.beginPath();g.rect(8,90,580,316);g.clip()};
 const begin=()=>{K.hit.length=0;g.save();g.fillStyle='rgba(255,255,255,.42)';rr(8,90,580,316,18);g.fill();g.restore()}; // kaca transparan di atas bgpack — BUKAN latar putih pekat
 const initK=st=>{K.st=st;K.pause=0;K.slow=0;K.step=0;K.act=null;K.q.length=0};
 const nice=(sc,min)=>[1,2,5,10,20,25,50,100,200,500].find(s=>s*sc>=min)||500;

 // ============ 1) MERIAM PARABOLA ============
 let CN;
 function cpath(ang,v,gr,dr){let x=0,y=0,a=ang*PI/180,vx=v*Math.cos(a),vy=v*Math.sin(a),t=0,pts=[[0,0,0]],ap=0,apx=0;const dt=.01;
  while(t<90){const sp=Math.hypot(vx,vy),k=dr?.004:0;vx+=-k*sp*vx*dt;vy+=(-gr-k*sp*vy)*dt;const px=x,py=y;x+=vx*dt;y+=vy*dt;t+=dt;if(y>ap){ap=y;apx=x}
   if(y<0){const f=py/(py-y),lx=px+(x-px)*f;pts.push([lx,0,t]);return{pts,range:lx,apex:ap,apx,T:t,ang,v}}pts.push([x,y,t])}return{pts,range:x,apex:ap,apx,T:t,ang,v}}
 const GY=352,OX=52;
 M.cannon56={land:1,
  catH:70,catHome(){const s=CN;if(!s)return null;const x=OX+s.tgt*s.sc;return{x:x<470?x+54:x-54,y:GY+22}},
  init(){const k=L.k||0,tgt=[70,125,88][k];initK({ang:45,v:22,pg:k===1?1:0,dr:k===2?1:0,as:k===0?1:0,vec:0});CN={sh:null,old:[],tgt,sc:(470-OX)/tgt,last:null,tm:0}},
  draw(dt0){const s=CN,dt=sdt(dt0);s.tm+=dt0;begin();gridPaper(8,90,580,316,24);goal();
   panel(594,56,198,384,'LANCARKAN');
   sld('ang',610,104,166,5,85,'Sudut',v=>Math.round(v)+'\u00B0',C.orange);sld('v',610,152,166,5,40,'Kecepatan',v=>nf(v,0)+' m/s',C.blue);const ang=K.st.ang,vel=K.st.v;
   planets(610,190,166);const GG=PLN[K.st.pg][1];
   chk('dr',612,246,170,'Hambatan udara',C.purple);chk('as',612,270,170,'Garis bantu',C.green);chk('vec',612,294,170,'Vektor kecepatan',C.red);
   chip('fire',610,314,166,58,'TEMBAK!',!s.sh,C.orange,22);chip('clr',610,380,166,28,'Hapus jejak',0,C.grey,12);
   if(bq('clr'))s.old=[];
   if(bq('fire')&&!s.sh&&!done){s.sh={path:cpath(ang,vel,GG,K.st.dr),t:0};tone(150,.25,'sawtooth',.22)}
   const rs=timebar(110,408);if(rs){s.sh=null;s.old=[];s.last=null;K.st.ang=45;K.st.v=22}
   g.save();clipSim();
   const sc=s.sc,X=m=>OX+m*sc,Y=h=>GY-h*sc;
   g.fillStyle='#9ad37a';g.fillRect(8,GY,580,H-GY);g.strokeStyle=C.ink;g.lineWidth=3;g.beginPath();g.moveTo(8,GY);g.lineTo(588,GY);g.stroke();
   const st=nice(sc,46);for(let m=0;m*sc+OX<580;m+=st){const x=X(m);g.strokeStyle='rgba(120,100,70,.22)';g.lineWidth=1;g.beginPath();g.moveTo(x,80);g.lineTo(x,GY);g.stroke();g.strokeStyle=C.ink;g.lineWidth=2;g.beginPath();g.moveTo(x,GY);g.lineTo(x,GY+8);g.stroke();tx(m+'',x,GY+19,11,C.ink)}
   for(let h=st;GY-h*sc>84;h+=st){g.strokeStyle='rgba(120,100,70,.22)';g.lineWidth=1;g.beginPath();g.moveTo(8,Y(h));g.lineTo(588,Y(h));g.stroke();tx(h+' m',582,Y(h)-8,10,C.soft,'right')}tx('jarak (m)',560,GY+36,10.5,C.soft,'right');
   g.fillStyle='rgba(233,168,38,.38)';g.fillRect(X(s.tgt-3.5),GY-6,7*sc,6);g.strokeStyle=C.gold;g.lineWidth=2.5;g.strokeRect(X(s.tgt-3.5),GY-6,7*sc,6);
   g.fillStyle='#fff';g.strokeStyle=C.ink;g.lineWidth=2.5;g.beginPath();g.ellipse(X(s.tgt),GY-11,22,8,0,0,7);g.fill();g.stroke();fish(X(s.tgt),GY-22+Math.sin(s.tm*3)*1.5,.85);
   g.fillStyle=C.gold;g.beginPath();g.moveTo(X(s.tgt),GY-44);g.lineTo(X(s.tgt)-7,GY-56);g.lineTo(X(s.tgt)+7,GY-56);g.closePath();g.fill();g.strokeStyle=C.ink;g.lineWidth=2;g.stroke();tx(nf(s.tgt,0)+' m',X(s.tgt),GY-68,12.5,'#b9770e');
   s.old.forEach((o,i)=>{const a=i===0?.75:.28;g.save();g.globalAlpha=a;g.fillStyle=C.soft;for(let j=0;j<o.pts.length;j+=Math.max(8,Math.round(o.pts.length/120))){const p=o.pts[j];g.beginPath();g.arc(X(p[0]),Y(p[1]),2.6,0,7);g.fill()}
    if(i===0){g.strokeStyle=C.blue;g.lineWidth=1.8;g.setLineDash([4,4]);g.beginPath();g.moveTo(X(o.apx),Y(o.apex));g.lineTo(X(o.apx),GY);g.stroke();g.setLineDash([]);g.fillStyle=C.blue;g.beginPath();g.arc(X(o.apx),Y(o.apex),4.5,0,7);g.fill();g.globalAlpha=1;tx(nf(o.apex,1)+' m',X(o.apx)+8,Y(o.apex)-9,11,C.blue,'left');tx(nf(o.range,1)+' m',X(o.range),GY-12,11.5,C.red)}g.restore()});
   if(K.st.as&&!s.sh){const pr=cpath(ang,vel,GG,K.st.dr);g.fillStyle='rgba(47,127,214,.6)';for(let i=0;i<pr.pts.length;i+=Math.max(6,Math.round(pr.pts.length/70))){const p=pr.pts[i];g.beginPath();g.arc(X(p[0]),Y(p[1]),3,0,7);g.fill()}}
   g.save();g.translate(OX,GY-16);g.strokeStyle='rgba(60,40,20,.5)';g.lineWidth=1.5;for(let a=0;a<=90;a+=15){const r=a%45===0?10:6;g.beginPath();g.moveTo(Math.cos(a*PI/180)*46,-Math.sin(a*PI/180)*46);g.lineTo(Math.cos(a*PI/180)*(46+r),-Math.sin(a*PI/180)*(46+r));g.stroke()}
   g.beginPath();g.arc(0,0,46,-PI/2,0);g.stroke();g.fillStyle='rgba(232,112,42,.2)';g.beginPath();g.moveTo(0,0);g.arc(0,0,46,-ang*PI/180,0);g.closePath();g.fill();g.restore();
   g.save();g.translate(OX,GY-16);g.rotate(-ang*PI/180);const bg=g.createLinearGradient(0,-10,0,10);bg.addColorStop(0,'#8a8f98');bg.addColorStop(.5,'#c9cdd4');bg.addColorStop(1,'#5d6168');g.fillStyle=bg;g.strokeStyle=C.ink;g.lineWidth=2.5;g.beginPath();g.moveTo(-8,-10);g.lineTo(50,-8);g.lineTo(50,8);g.lineTo(-8,10);g.closePath();g.fill();g.stroke();g.fillStyle='#4d5157';g.fillRect(44,-10,8,20);g.strokeRect(44,-10,8,20);g.restore();
   g.fillStyle='#7a5a3a';g.strokeStyle=C.ink;g.lineWidth=2.5;g.beginPath();g.moveTo(OX-26,GY);g.lineTo(OX-14,GY-22);g.lineTo(OX+14,GY-22);g.lineTo(OX+26,GY);g.closePath();g.fill();g.stroke();
   g.fillStyle='#caa273';g.beginPath();g.arc(OX,GY-12,14,0,7);g.fill();g.stroke();for(let i=0;i<6;i++){g.beginPath();g.moveTo(OX,GY-12);g.lineTo(OX+Math.cos(i*PI/3)*14,GY-12+Math.sin(i*PI/3)*14);g.stroke()}
   tx(Math.round(ang)+'\u00B0',OX+Math.cos(ang*PI/180/2)*66,GY-16-Math.sin(ang*PI/180/2)*66,12,C.orange);
   let live=null;
   if(s.sh){const sh=s.sh;sh.t+=dt;const P=sh.path.pts;let i=0;while(i<P.length-1&&P[i][2]<sh.t)i++;const p=P[i],q=P[Math.max(0,i-1)];
    g.fillStyle=C.red;for(let tt=.5;tt<sh.t&&tt<sh.path.T;tt+=.5){const j=Math.min(P.length-1,Math.round(tt/.01));g.beginPath();g.arc(X(P[j][0]),Y(P[j][1]),3.6,0,7);g.fill()}
    const dtp=Math.max(.001,p[2]-q[2]),vx=(p[0]-q[0])/dtp,vy=(p[1]-q[1])/dtp;live={x:p[0],y:p[1],t:p[2],vx,vy};const bx=X(p[0]),by=Y(p[1])-5;
    if(K.st.vec){const k=2.4;arrow(bx,by,bx+vx*k,by,C.green,3);arrow(bx,by,bx,by-vy*k,C.blue,3);arrow(bx,by,bx+vx*k,by-vy*k,C.red,3.5)}
    sphere(bx,by,7,'#7b8088','#2b2e33');
    if(sh.t>=sh.path.T){const d=sh.path.range-s.tgt;s.last=sh.path;s.old.unshift(sh.path);s.old=s.old.slice(0,3);s.sh=null;
     if(Math.abs(d)<=3.5){puff(X(s.tgt),GY-20,'#ffc928',18);tone(880,.3,'sine',.3);win()}else{tone(180,.2,'sawtooth',.18);say(d<0?'Kurang '+nf(-d,0)+' meter lagi!':'Kelewatan '+nf(d,0)+' meter!')}}}
   g.restore();
   const r=live||(s.last&&{x:s.last.range,y:s.last.apex,t:s.last.T});
   ribbon(104,94,484,[['Jarak',r?nf(r.x,1)+' m':'\u2013'],['Tinggi',r?nf(r.y,1)+' m':'\u2013'],['Waktu',r?nf(r.t,2)+' s':'\u2013'],['Kecepatan',live?nf(Math.hypot(live.vx,live.vy),1)+' m/s':nf(vel,0)+' m/s',C.blue]])},
  down(p){if(kd(p))return},move(p){km(p)},up(){ku()}};
 for(let k=0;k<3;k++)add('cannon56',k,['Meriam Parabola','Meriam di Bulan','Meriam & Udara'][k],['Tembak ikan di jarak 70 m!','Di Bulan, tembak ikan di jarak 125 m!','Udara menghambat! Kena ikan di 88 m!'][k],'Gerak ke depan tetap, gerak ke atas melambat karena gravitasi');

 // ============ 2) LAB AYUNAN ============
 let PD;
 const PX=330,PY=118,PS=148;
 M.pend56={land:1,catH:64,catHome:()=>({x:548,y:448}),
  init(){const k=L.k||0;initK({len:.9,mass:1.5,fr:.05,pg:0});PD={th:.8,w:0,held:0,run:0,tm:0,st:0,E0:0,lc:-1,Ts:[],tgt:[2.0,4.0,1.5][k],tol:.09,buf:[],marks:[]}},
  draw(dt0){const s=PD,dt=sdt(dt0);s.tm+=dt0;begin();gridPaper(8,90,580,316,24);goal();
   panel(594,56,198,384,'PARAMETER');
   sld('len',610,104,166,.3,1.4,'Panjang tali',v=>nf(v,2)+' m',C.orange);sld('mass',610,150,166,.5,3,'Massa',v=>nf(v,1)+' kg',C.blue);sld('fr',610,196,166,0,1,'Gesekan',v=>Math.round(v*100)+'%',C.purple);
   const Lm=K.st.len,m=K.st.mass,fr=K.st.fr;const G=planets(610,236,166);
   if(timebar(110,408)){s.run=0;s.th=.8;s.w=0;s.Ts=[];s.lc=-1;s.buf=[];s.marks=[]}
   if(s.run&&!s.held){const c=fr*1.2,n=10;for(let i=0;i<n;i++){const d=dt/n,a=-(G/Lm)*Math.sin(s.th)-c*s.w,pt=s.th;s.w+=a*d;s.th+=s.w*d;s.st+=d;
     if(pt<0&&s.th>=0){s.marks.push(s.tm);if(s.lc>=0){const T=s.st-s.lc;s.Ts.push(T);tone(660,.06,'square',.08);if(s.Ts.length>=2&&s.Ts.slice(-2).every(t=>Math.abs(t-s.tgt)<=s.tol)&&!done){puff(PX+Math.sin(s.th)*Lm*PS,PY+Math.cos(s.th)*Lm*PS,'#ffc928',16);tone(880,.3,'sine',.3);win()}}s.lc=s.st}}
    if(dt>0)s.buf.push([s.tm,s.th]);while(s.buf.length&&s.buf[0][0]<s.tm-8)s.buf.shift();while(s.marks.length&&s.marks[0]<s.tm-8)s.marks.shift()}
   g.save();clipSim();
   const bx=PX+Math.sin(s.th)*Lm*PS,by=PY+Math.cos(s.th)*Lm*PS,rad=11+m*4.4;
   g.save();g.translate(PX,PY);g.strokeStyle='rgba(60,40,20,.4)';g.lineWidth=1.5;const pr=Lm*PS;
   for(let a=-70;a<=70;a+=10){const an=PI/2+a*PI/180,r2=a%30===0?12:7;g.beginPath();g.moveTo(Math.cos(an)*(pr+rad+8),Math.sin(an)*(pr+rad+8));g.lineTo(Math.cos(an)*(pr+rad+8+r2),Math.sin(an)*(pr+rad+8+r2));g.stroke();if(a%30===0&&a!==0)tx(Math.abs(a)+'\u00B0',Math.cos(an)*(pr+rad+30),Math.sin(an)*(pr+rad+30),10,C.soft)}
   g.beginPath();g.arc(0,0,pr+rad+8,PI/2-1.25,PI/2+1.25);g.stroke();g.setLineDash([4,5]);g.beginPath();g.moveTo(0,0);g.lineTo(0,pr+rad+8);g.stroke();g.restore();
   const rx=34;g.fillStyle='#f3d98a';g.strokeStyle=C.ink;g.lineWidth=2.5;rr(rx,PY,26,1.4*PS+6,4);g.fill();g.stroke();g.lineWidth=1.5;for(let cm=0;cm<=140;cm+=5){const y=PY+cm/100*PS,l=cm%10===0?14:8;g.beginPath();g.moveTo(rx+26,y);g.lineTo(rx+26-l,y);g.stroke();if(cm%20===0&&cm>0)tx(cm+'',rx+8,y,9.5,C.ink)}
   g.setLineDash([3,4]);g.strokeStyle=C.orange;g.lineWidth=1.8;g.beginPath();g.moveTo(rx+26,PY+Lm*PS);g.lineTo(PX,PY+Lm*PS);g.stroke();g.setLineDash([]);g.fillStyle=C.orange;g.beginPath();g.moveTo(rx+27,PY+Lm*PS);g.lineTo(rx+37,PY+Lm*PS-5);g.lineTo(rx+37,PY+Lm*PS+5);g.closePath();g.fill();
   g.fillStyle='#8a6d3b';g.strokeStyle=C.ink;g.lineWidth=2.5;rr(PX-72,PY-26,144,16,5);g.fill();g.stroke();g.strokeStyle='rgba(43,33,24,.45)';g.lineWidth=1.5;for(let x=PX-66;x<PX+68;x+=10){g.beginPath();g.moveTo(x,PY-26);g.lineTo(x-6,PY-36);g.stroke()}
   g.strokeStyle=C.ink;g.lineWidth=3;g.beginPath();g.moveTo(PX,PY-10);g.lineTo(bx,by);g.stroke();sphere(PX,PY-10,5,'#ddd','#777');
   sphere(bx,by,rad,'#ff9a8a','#c9382b');wtx(nf(m,1),bx,by,11);
   if(!s.run&&!s.held&&!done)tx('Tarik bola, lalu lepas',PX,PY+Lm*PS+rad+30,13,C.soft);
   g.restore();
   panel(12,350,572,54,null);g.save();g.beginPath();g.rect(16,352,564,50);g.clip();const gx=18,gw=560,t0=s.tm-8;g.strokeStyle='rgba(120,100,70,.35)';g.lineWidth=1;g.beginPath();g.moveTo(gx,377);g.lineTo(gx+gw,377);g.stroke();
   s.marks.forEach(t=>{const x=gx+(t-t0)/8*gw;g.setLineDash([3,3]);g.strokeStyle=C.orange;g.beginPath();g.moveTo(x,354);g.lineTo(x,400);g.stroke()});g.setLineDash([]);
   g.strokeStyle=C.blue;g.lineWidth=2.6;g.lineJoin='round';g.beginPath();let f=1;s.buf.forEach(([t,v])=>{const x=gx+(t-t0)/8*gw,y=377-v/1.3*22;if(f){g.moveTo(x,y);f=0}else g.lineTo(x,y)});g.stroke();g.restore();tx('sudut \u03B8 terhadap waktu (8 detik)',22,358,10,C.soft,'left');
   const PE=m*G*Lm*(1-Math.cos(s.th)),KE=.5*m*Math.pow(Lm*s.w,2),Em=m*G*Lm*(1-Math.cos(1.25)),TH=s.run?Math.max(0,s.E0-PE-KE):0;
   g.save();g.fillStyle='#FFF8E6';g.strokeStyle=C.ink;g.lineWidth=2.5;rr(604,300,178,130,10);g.fill();g.stroke();g.restore();tx('Energi (J)',693,314,11.5,C.ink);
   [['KE',KE,C.blue],['PE',PE,C.orange],['Panas',TH,C.purple]].forEach(([n,v,c],i)=>{const x=622+i*54,hh=70*cl(v/Em,0,1);g.fillStyle='#eadfc8';rr(x,330,34,70,5);g.fill();g.fillStyle=c;rr(x,330+70-hh,34,Math.max(2,hh),5);g.fill();g.strokeStyle=C.ink;g.lineWidth=2;rr(x,330,34,70,5);g.stroke();tx(n,x+17,410,10.5,C.ink);tx(nf(v,1),x+17,422,10,C.soft)});
   const lastT=s.Ts.length?s.Ts[s.Ts.length-1]:null;
   ribbon(104,94,484,[['Periode',lastT?nf(lastT,2)+' s':'\u2013',C.blue],['Target',nf(s.tgt,1)+' s \u00B1'+nf(s.tol,2),'#b9770e'],['Terukur',s.Ts.length+'\u00D7'],['Frekuensi',lastT?nf(1/lastT,2)+' Hz':'\u2013']])},
  down(p){const s=PD;if(kd(p))return;const bx=PX+Math.sin(s.th)*K.st.len*PS,by=PY+Math.cos(s.th)*K.st.len*PS;if(Math.hypot(p.x-bx,p.y-by)<56){s.held=1;s.run=0;s.lc=-1;s.Ts=[];s.w=0}},
  move(p){const s=PD;if(km(p))return;if(s.held)s.th=cl(Math.atan2(p.x-PX,p.y-PY),-1.25,1.25)},
  up(){const s=PD;ku();if(s.held){s.held=0;s.run=1;s.w=0;s.st=0;s.lc=-1;s.E0=K.st.mass*PLN[K.st.pg][1]*K.st.len*(1-Math.cos(s.th))}}};
 for(let k=0;k<3;k++)add('pend56',k,['Lab Ayunan','Ayunan di Bulan','Ayunan Cepat'][k],['Atur ayunan supaya periodenya 2,0 detik!','Atur ayunan supaya periodenya 4,0 detik!','Buat ayunan berperiode 1,5 detik!'][k],'Periode ayunan bergantung pada panjang tali dan gravitasi, bukan massa');

 // ============ 3) GAS & TEKANAN ============
 let GS,GK=1;
 const KCG=30/(30*4900*1.0675/(2*420*208));
 const gP=s=>{let e=0;s.p.forEach(q=>e+=q.vx*q.vx+q.vy*q.vy);return e/(2*s.vw*(300-92))*KCG};
 const GX0=66,GY0=92,GY1=300;
 const gmake=(n,T,vw)=>{const p=[];for(let i=0;i<n;i++){const a=R(0,7);p.push({x:R(GX0+10,GX0+vw-10),y:R(GY0+10,GY1-10),vx:Math.cos(a)*70,vy:Math.sin(a)*70,u:R(.55,1.45)})}return{p,T,vw,pr:0,pop:0,hold:0}};
 function gstep(s,dt){let imp=0;const x1=GX0+s.vw,vT=70*Math.sqrt(s.T/300);
  s.p.forEach(q=>{const sp=Math.hypot(q.vx,q.vy)||1,tg=vT*q.u;q.vx*=tg/sp;q.vy*=tg/sp;q.x+=q.vx*dt;q.y+=q.vy*dt;
   if(q.x<GX0+5){q.x=GX0+5;imp+=2*Math.abs(q.vx);q.vx=Math.abs(q.vx)}if(q.x>x1-5){q.x=x1-5;imp+=2*Math.abs(q.vx);q.vx=-Math.abs(q.vx)}
   if(q.y<GY0+5){q.y=GY0+5;imp+=2*Math.abs(q.vy);q.vy=Math.abs(q.vy)}if(q.y>GY1-5){q.y=GY1-5;imp+=2*Math.abs(q.vy);q.vy=-Math.abs(q.vy)}});
  const per=2*(s.vw+(GY1-GY0));s.pr+=(imp/Math.max(dt,1e-4)/per-s.pr)*(1-Math.exp(-dt/.5))}
 M.gas56={land:1,catH:64,catHome:()=>({x:40,y:448}),
  init(){const k=L.k||0;if(GK===1){const s=gmake(30,300,420);for(let i=0;i<360;i++)gstep(s,1/60);GK=30/Math.max(.001,s.pr)}initK({T:300});GS=gmake([18,24,14][k],300,420);GS.pr=GS.p.length/30/GK;GS.k=k;GS.zone=[[40,60],[60,80],[50,70]][k];K.st.vw=420},
  draw(dt0){const s=GS,dt=sdt(dt0);begin();gridPaper(8,90,580,316,24);goal();const k=s.k;
   panel(594,56,198,384,'GAS');
   const P=gP(s);
   const cx=693,cy=140,r=54,an=v=>PI*.85+cl(v,0,120)/120*PI*1.3;g.save();g.fillStyle='#FFF8E6';g.strokeStyle=C.ink;g.lineWidth=3;g.beginPath();g.arc(cx,cy,r+10,0,7);g.fill();g.stroke();
   g.lineWidth=9;g.strokeStyle='rgba(46,158,91,.85)';g.beginPath();g.arc(cx,cy,r-6,an(s.zone[0]),an(s.zone[1]));g.stroke();g.strokeStyle='rgba(214,69,61,.85)';g.beginPath();g.arc(cx,cy,r-6,an(108),an(120));g.stroke();
   for(let v=0;v<=120;v+=10){const a=an(v),l=v%20===0?9:5;g.strokeStyle=C.ink;g.lineWidth=v%20===0?2.2:1.4;g.beginPath();g.moveTo(cx+Math.cos(a)*(r+2),cy+Math.sin(a)*(r+2));g.lineTo(cx+Math.cos(a)*(r+2-l),cy+Math.sin(a)*(r+2-l));g.stroke();if(v%40===0)tx(v+'',cx+Math.cos(a)*(r-18),cy+Math.sin(a)*(r-18),10,C.ink)}
   g.strokeStyle=C.red;g.lineWidth=3.5;g.lineCap='round';g.beginPath();g.moveTo(cx,cy);g.lineTo(cx+Math.cos(an(P))*(r-8),cy+Math.sin(an(P))*(r-8));g.stroke();g.fillStyle=C.ink;g.beginPath();g.arc(cx,cy,5,0,7);g.fill();g.restore();
   dtx(nf(P,0)+' kPa',cx,cy+34,21,C.ink);tx('zona '+s.zone[0]+'\u2013'+s.zone[1],cx,cy+56,11,'#2e7d4f');
   sld('T',610,236,166,100,600,'Suhu',v=>Math.round(v)+' K',C.red);const T=K.st.T;s.T=T;
   chip('pump',610,262,80,32,'+ Pompa',0,C.green,12.5);chip('rel',696,262,80,32,'\u2212 Buang',0,C.orange,12.5);
   if(bq('pump')&&s.p.length<70&&!s.pop){for(let i=0;i<6;i++){const a=R(0,7);s.p.push({x:GX0+12,y:R(GY0+12,GY1-12),vx:Math.cos(a)*70,vy:Math.sin(a)*70,u:R(.55,1.45)})}tone(420,.1,'square',.1)}
   if(bq('rel')&&s.p.length>4&&!s.pop){s.p.splice(0,6);tone(300,.1,'square',.1)}
   g.save();g.fillStyle='#FFF8E6';g.strokeStyle=C.ink;g.lineWidth=2.5;rr(604,306,178,126,10);g.fill();g.stroke();g.restore();
   [['Partikel (N)',s.p.length+''],['Suhu (T)',Math.round(T)+' K'],['Volume (V)',Math.round(s.vw/4.2)+'%'],['Tekanan (P)',nf(P,0)+' kPa']].forEach(([a,b],i)=>{tx(a,614,322+i*26,12,C.soft,'left');dtx(b,772,322+i*26,15.5,C.ink,'right')});
   if(timebar(110,408)){const n=[18,24,14][k],z=s.zone;Object.assign(s,gmake(n,300,420));s.pr=s.p.length/30/GK;s.zone=z;s.k=k;K.st.T=300;s.vw=420}
   if(!s.pop){const n=4;for(let i=0;i<n;i++)gstep(s,dt/n);if(P>110){s.pop=1;s.popT=0;tone(100,.5,'sawtooth',.3);say('Tutupnya terlepas! Tekanan terlalu tinggi.')}}
   else{s.popT+=dt0;if(s.popT>2.6){const n=[18,24,14][k],z=s.zone,T0=s.T,vw=s.vw;Object.assign(s,gmake(n,T0,vw));s.zone=z;s.k=k}}
   const heat=cl((T-100)/500,0,1);g.save();g.fillStyle='#fff';g.strokeStyle=C.ink;g.lineWidth=2.5;rr(22,GY0,18,GY1-GY0-18,9);g.fill();g.stroke();g.fillStyle=C.red;const th=(GY1-GY0-40)*heat+10;rr(26,GY1-18-th-4,10,th+4,5);g.fill();g.beginPath();g.arc(31,GY1-6,14,0,7);g.fill();g.strokeStyle=C.ink;g.lineWidth=2.5;g.stroke();g.restore();tx('T',31,GY0-12,11,C.ink);
   const x1=GX0+s.vw;g.save();g.fillStyle='rgba(255,'+Math.round(248-heat*110)+','+Math.round(238-heat*150)+',.75)';g.fillRect(GX0,GY0,s.vw,GY1-GY0);g.restore();
   s.p.forEach(q=>{sphere(q.x,q.y,5.4,heat>.6?'#ffb199':heat>.3?'#ffd98a':'#a8d4ff',heat>.6?'#d6453d':heat>.3?'#e9a826':'#2f7fd6')});
   g.save();g.strokeStyle=C.ink;g.lineWidth=5;g.beginPath();g.moveTo(x1,GY0);g.lineTo(GX0,GY0);g.lineTo(GX0,GY1);g.lineTo(x1,GY1);g.stroke();
   const pg=g.createLinearGradient(x1,0,x1+14,0);pg.addColorStop(0,'#c9cdd4');pg.addColorStop(1,'#7d8189');g.fillStyle=pg;rr(x1,GY0-8,14,GY1-GY0+16,4);g.fill();g.stroke();g.fillStyle='#7d8189';g.fillRect(x1+14,(GY0+GY1)/2-5,36,10);g.strokeRect(x1+14,(GY0+GY1)/2-5,36,10);rr(x1+46,(GY0+GY1)/2-17,14,34,6);g.fillStyle=C.orange;g.fill();g.stroke();g.restore();
   g.save();g.strokeStyle=C.ink;g.lineWidth=2;g.beginPath();g.moveTo(GX0,GY1+14);g.lineTo(x1,GY1+14);g.stroke();arrow(GX0+20,GY1+14,GX0,GY1+14,C.ink,2);arrow(x1-20,GY1+14,x1,GY1+14,C.ink,2);g.restore();tx('lebar '+nf(s.vw/42,1)+' nm',(GX0+x1)/2,GY1+26,11,C.soft);
   if(s.pop)tx('TUTUP TERLEPAS!',(GX0+x1)/2,(GY0+GY1)/2,26,C.red);
   g.save();g.fillStyle='#FFF8E6';g.strokeStyle=C.ink;g.lineWidth=2.5;rr(GX0,336,340,64,8);g.fill();g.stroke();const bins=new Array(12).fill(0);s.p.forEach(q=>{const sp=Math.hypot(q.vx,q.vy),b=Math.min(11,Math.floor(sp/(200/12)));bins[b]++});const mxb=Math.max(8,...bins);
   bins.forEach((c,i)=>{const bh=36*c/mxb;g.fillStyle=i<4?C.blue:i<8?C.gold:C.red;g.fillRect(GX0+10+i*26,392-bh,22,bh)});g.restore();tx('sebaran kecepatan partikel',GX0+170,348,10,C.soft);
   const inz=!s.pop&&P>=s.zone[0]&&P<=s.zone[1]&&(k===1?T<=250:k===2?T>=450:true);s.hold=inz?s.hold+dt0:Math.max(0,s.hold-dt0*2);
   g.fillStyle='rgba(60,40,20,.15)';rr(360,414,220,12,6);g.fill();g.fillStyle=inz?C.green:C.gold;rr(360,414,Math.max(0,220*cl(s.hold/2,0,1)),12,6);g.fill();tx(k===1?'Gas harus dingin (\u2264 250 K) \u00B7 tahan 2 dtk':k===2?'Gas harus panas (\u2265 450 K) \u00B7 tahan 2 dtk':'Masuk zona hijau \u00B7 tahan 2 dtk',470,434,10.5,C.soft);
   if(s.hold>=2&&!done){puff(GX0+s.vw/2,(GY0+GY1)/2,'#2fcf6e',20);tone(880,.3,'sine',.3);win()}},
  down(p){const s=GS;if(kd(p))return;const x1=GX0+s.vw;if(Math.abs(p.x-(x1+50))<40&&Math.abs(p.y-(GY0+GY1)/2)<44)s.dragW=1},
  move(p){const s=GS;if(km(p))return;if(s.dragW&&!s.pop)s.vw=cl(p.x-50-GX0,150,440)},
  up(){ku();if(GS)GS.dragW=0}};
 for(let k=0;k<3;k++)add('gas56',k,['Gas & Tekanan','Gas Dingin','Gas Panas'][k],['Naikkan tekanan ke zona hijau (geser tutup / pompa)!','Tekanan 60\u201380 kPa saat gas dingin!','Tekanan 50\u201370 kPa saat gas panas!'][k],'Makin banyak, panas, atau sempit, makin sering partikel menumbuk dinding: tekanan naik');

 // ============ 4) SKATE PARK ENERGI ============
 let SK;
 const TR=[x=>.12*(x-7)*(x-7),x=>2.4*(1+Math.cos(2*PI*x/7))+.12*(7-x)+.5,x=>.2*Math.pow(x-7,2)];
 const TD=[[0,14],[0,14],[2,12]],SC=37,sX=x=>26+x*SC,sY=h=>392-h*SC;
 const hd=(f,x)=>(f(x+.02)-f(x-.02))/.04,hdd=(f,x)=>(f(x+.05)-2*f(x)+f(x-.05))/.0025;
 const IMS=new Image();IMS.src='assets/cat2/stand.webp';const IMS2=new Image();IMS2.src='assets/v37/cat_09.webp';
 M.skate56={land:1,noCat:1,
  init(){const k=L.k||0;initK({tr:k===1?1:0,mass:1.5,fr:k===1?.5:.15,pg:0,grid:1});SK={x:TD[K.st.tr][0]+1,xd:0,run:0,held:0,E0:0,k,tm:0,pass:0,msg:'',trail:[]}},
  draw(dt0){const s=SK,dt=sdt(dt0);s.tm+=dt0;begin();gridPaper(8,90,580,316,24);goal();
   panel(594,56,198,384,'TRACK & ENERGI');
   ['Parabola','Bukit','Curam'].forEach((n,i)=>chip('tr'+i,606+i*62,64,58,26,n,K.st.tr===i,C.orange,11));for(let i=0;i<3;i++)if(bq('tr'+i)){K.st.tr=i;s.x=TD[i][0]+1;s.xd=0;s.run=0;s.trail=[]}
   sld('mass',610,126,166,.5,3,'Massa',v=>nf(v,1)+' kg',C.blue);sld('fr',610,172,166,0,1,'Gesekan',v=>Math.round(v*100)+'%',C.purple);const m=K.st.mass,fr=K.st.fr;
   const G=planets(610,212,166);chk('grid',612,254,170,'Tampilkan grid tinggi',C.green);
   if(timebar(110,408)){s.x=TD[K.st.tr][0]+1;s.xd=0;s.run=0;s.pass=0;s.trail=[]}
   const f=TR[K.st.tr],[x0,x1]=TD[K.st.tr];
   if(s.run&&!s.held&&!done){const c=fr*1.5,n=12;for(let i=0;i<n;i++){const d=dt/n,m1=hd(f,s.x),m2=hdd(f,s.x),xdd=-(G*m1+m1*m2*s.xd*s.xd)/(1+m1*m1)-c*s.xd,px=s.x;s.xd+=xdd*d;s.x+=s.xd*d;
     if(s.x<x0){s.x=x0;s.xd=Math.abs(s.xd)*.3}if(s.x>x1){s.x=x1;s.xd=-Math.abs(s.xd)*.3}
     if(s.k===2&&!s.pass&&((px<7&&s.x>=7)||(px>7&&s.x<=7))){s.pass=1;const v=Math.abs(s.xd);s.msg=nf(v,1);if(Math.abs(v-9)<=.6){puff(sX(7),sY(0),'#ffc928',16);tone(880,.3,'sine',.3);win()}else say(v<9?'Kurang cepat ('+nf(v,1)+' m/s). Lepas dari lebih tinggi!':'Terlalu cepat ('+nf(v,1)+' m/s). Lepas dari lebih rendah!')}}
    if(dt>0&&(!s.trail.length||Math.abs(s.x-s.trail[s.trail.length-1])>.18))s.trail.push(s.x);if(s.trail.length>40)s.trail.shift();
    if(s.k===0&&s.x>=11.99&&!done){puff(sX(12),sY(f(12)),'#ffc928',16);tone(880,.3,'sine',.3);win()}
    if(s.k===1&&s.x>=13.2&&!done){puff(sX(13.2),sY(f(13.2)),'#ffc928',16);tone(880,.3,'sine',.3);win()}}
   g.save();clipSim();
   if(K.st.grid){for(let h=1;h<=7;h++){g.strokeStyle='rgba(47,127,214,.28)';g.lineWidth=1.3;g.setLineDash([5,5]);g.beginPath();g.moveTo(8,sY(h));g.lineTo(588,sY(h));g.stroke();g.setLineDash([]);tx(h+' m',582,sY(h)-7,10,C.blue,'right')}}
   const wg=g.createLinearGradient(0,sY(6),0,sY(0));wg.addColorStop(0,'#e6c48e');wg.addColorStop(1,'#c9a06a');g.fillStyle=wg;g.strokeStyle=C.ink;g.lineWidth=4;g.lineJoin='round';g.beginPath();g.moveTo(sX(x0),404);for(let x=x0;x<=x1+.001;x+=.1)g.lineTo(sX(x),sY(f(x)));g.lineTo(sX(x1),404);g.closePath();g.fill();
   g.beginPath();for(let x=x0;x<=x1+.001;x+=.1){x===x0?g.moveTo(sX(x),sY(f(x))):g.lineTo(sX(x),sY(f(x)))}g.stroke();
   g.strokeStyle='rgba(43,33,24,.18)';g.lineWidth=1.5;for(let x=x0;x<=x1;x+=1){g.beginPath();g.moveTo(sX(x),sY(f(x))+3);g.lineTo(sX(x),404);g.stroke()}
   s.trail.forEach((x,i)=>{g.fillStyle='rgba(232,112,42,'+(i/40*.5)+')';g.beginPath();g.arc(sX(x),sY(f(x))-3,3,0,7);g.fill()});
   if(s.k<2){const fx=s.k===0?12:13.2;flag(sX(fx),sY(f(fx)),46,C.red)}else{g.save();g.setLineDash([5,4]);g.strokeStyle=C.green;g.lineWidth=2.5;g.beginPath();g.moveTo(sX(7),sY(0)-80);g.lineTo(sX(7),sY(0)+2);g.stroke();g.restore();tx('titik ukur',sX(7),sY(0)-90,11.5,'#2e7d4f')}
   const m1=hd(f,s.x),ang=Math.atan(-m1),Xs=sX(s.x),Ys=sY(f(s.x)),im=(Math.abs(s.xd)>1.2&&IMS2.naturalWidth)?IMS2:IMS;
   g.save();g.translate(Xs,Ys);g.rotate(ang);g.fillStyle='rgba(60,40,20,.25)';g.beginPath();g.ellipse(0,2,22,3.5,0,0,7);g.fill();g.fillStyle=C.orange;g.strokeStyle=C.ink;g.lineWidth=2.2;rr(-20,-7,40,7,3.5);g.fill();g.stroke();g.fillStyle=C.ink;g.beginPath();g.arc(-12,2,3.6,0,7);g.arc(12,2,3.6,0,7);g.fill();
   if(im.naturalWidth){const hh=40+m*7,ww=hh*im.naturalWidth/im.naturalHeight;window.__C54=true;g.scale(s.xd<-.5?-1:1,1);g.drawImage(im,-ww/2,-hh-5,ww,hh);window.__C54=false}g.restore();
   if(!s.run&&!s.held&&!done)tx('Seret kucing, lalu lepas',Xs+140,Ys-70,12.5,C.soft);
   g.restore();
   const PE=m*G*f(s.x),sp=Math.abs(s.xd)*Math.sqrt(1+m1*m1),KE=.5*m*sp*sp,TH=s.run?Math.max(0,s.E0-PE-KE):0,Em=Math.max(m*G*6.5,1);
   const cx=52,cy=112,r=30;g.save();g.fillStyle='#FFF8E6';g.strokeStyle=C.ink;g.lineWidth=2.5;g.beginPath();g.arc(cx,cy,r+6,0,7);g.fill();g.stroke();const an=v=>PI*.8+cl(v,0,16)/16*PI*1.4;for(let v=0;v<=16;v+=2){const a=an(v);g.strokeStyle=C.ink;g.lineWidth=v%4===0?2:1.2;g.beginPath();g.moveTo(cx+Math.cos(a)*r,cy+Math.sin(a)*r);g.lineTo(cx+Math.cos(a)*(r-(v%4===0?7:4)),cy+Math.sin(a)*(r-(v%4===0?7:4)));g.stroke()}
   g.strokeStyle=C.red;g.lineWidth=3;g.lineCap='round';g.beginPath();g.moveTo(cx,cy);g.lineTo(cx+Math.cos(an(sp))*(r-5),cy+Math.sin(an(sp))*(r-5));g.stroke();g.fillStyle=C.ink;g.beginPath();g.arc(cx,cy,3.5,0,7);g.fill();g.restore();dtx(nf(sp,1)+' m/s',cx,cy+r+18,15,C.ink);
   g.save();g.fillStyle='#FFF8E6';g.strokeStyle=C.ink;g.lineWidth=2.5;rr(604,286,178,146,10);g.fill();g.stroke();g.restore();tx('Energi (J)',693,300,11.5,C.ink);
   [['PE',PE,C.orange],['KE',KE,C.blue],['Panas',TH,C.purple],['Total',PE+KE+TH,C.green]].forEach(([n,v,c],i)=>{const x=614+i*42,hh=84*cl(v/Em,0,1);g.fillStyle='#eadfc8';rr(x,318,30,84,5);g.fill();g.fillStyle=c;rr(x,318+84-hh,30,Math.max(2,hh),5);g.fill();g.strokeStyle=C.ink;g.lineWidth=2;rr(x,318,30,84,5);g.stroke();tx(n,x+15,411,10,C.ink);tx(nf(v,0),x+15,423,9.5,C.soft)});
   ribbon(104,94,484,[['Tinggi',nf(f(s.x),2)+' m',C.orange],['Target',s.k===2?'9,0 m/s di dasar':s.k===0?'capai bendera':'lewati bukit','#b9770e'],s.k===2&&s.msg?['Terukur',s.msg+' m/s',C.green]:['Gerak',s.run?'meluncur':'siap']])},
  down(p){const s=SK;if(kd(p))return;const f=TR[K.st.tr];if(Math.hypot(p.x-sX(s.x),p.y-(sY(f(s.x))-28))<62){s.held=1;s.run=0;s.xd=0;s.pass=0;s.trail=[]}},
  move(p){const s=SK;if(km(p))return;if(s.held){const [a,b]=TD[K.st.tr];s.x=cl((p.x-26)/SC,a+.1,b-.1)}},
  up(){const s=SK;ku();if(s.held){s.held=0;s.run=1;s.xd=0;const f=TR[K.st.tr];s.E0=K.st.mass*PLN[K.st.pg][1]*f(s.x)}}};
 for(let k=0;k<3;k++)add('skate56',k,['Skate Park Energi','Skate Park Bukit','Skate Park Kecepatan'][k],['Antar kucing sampai bendera!','Lewati bukit! Kurangi gesekan!','Buat kecepatan di dasar tepat 9 m/s!'][k],'Energi tidak hilang: tinggi (PE) berubah jadi gerak (KE) dan sedikit panas');

 // ============ 5) MASSA JENIS & APUNG ============
 let BY;
 const LQ=[['Air',1000,'#7ec8f0'],['Minyak',800,'#f5d36a'],['Madu',1400,'#e9a23a'],['Air garam',1200,'#a6e3ea']],BL=[['Kayu',600],['Es',920],['Aluminium',2700],['Emas',19300]];
 const TX0=104,TX1=404,TY0=150,TYB=402,SURF0=262,SH=198;
 function blockArt(i,a,hol){g.save();rr(-a/2,-a/2,a,a,5);g.clip();
  if(i===0){g.fillStyle='#c99a62';g.fillRect(-a/2,-a/2,a,a);g.strokeStyle='rgba(120,78,38,.55)';g.lineWidth=1.6;for(let y=-a/2+7;y<a/2;y+=9){g.beginPath();g.moveTo(-a/2,y);g.bezierCurveTo(-a/4,y-4,a/4,y+4,a/2,y);g.stroke()}}
  else if(i===1){const gr=g.createLinearGradient(-a/2,-a/2,a/2,a/2);gr.addColorStop(0,'#eaf8ff');gr.addColorStop(1,'#a8d8f0');g.fillStyle=gr;g.fillRect(-a/2,-a/2,a,a);g.fillStyle='rgba(255,255,255,.7)';g.beginPath();g.moveTo(-a/2,-a/2+10);g.lineTo(-a/2+22,-a/2);g.lineTo(-a/2+34,-a/2);g.lineTo(-a/2,-a/2+30);g.fill()}
  else if(i===2){const gr=g.createLinearGradient(-a/2,0,a/2,0);gr.addColorStop(0,'#aeb6c2');gr.addColorStop(.5,'#e6eaf0');gr.addColorStop(1,'#9aa3b0');g.fillStyle=gr;g.fillRect(-a/2,-a/2,a,a);g.strokeStyle='rgba(255,255,255,.45)';g.lineWidth=1;for(let y=-a/2+4;y<a/2;y+=4){g.beginPath();g.moveTo(-a/2,y);g.lineTo(a/2,y);g.stroke()}}
  else{const gr=g.createLinearGradient(-a/2,-a/2,a/2,a/2);gr.addColorStop(0,'#fff0a0');gr.addColorStop(.5,'#e9b21c');gr.addColorStop(1,'#b8860b');g.fillStyle=gr;g.fillRect(-a/2,-a/2,a,a);g.fillStyle='rgba(255,255,255,.5)';g.beginPath();g.moveTo(-a/2+6,-a/2+6);g.lineTo(-a/2+22,-a/2+6);g.lineTo(-a/2+6,-a/2+22);g.fill()}
  if(hol>0.01){g.fillStyle='rgba(255,255,255,.35)';g.strokeStyle='rgba(43,33,24,.35)';g.lineWidth=1.5;const hh=a*hol*.78;rr(-a/2+9,-a/2+9,a-18,hh,6);g.fill();g.stroke()}
  g.restore();g.strokeStyle=C.ink;g.lineWidth=3;rr(-a/2,-a/2,a,a,5);g.stroke()}
 M.buoy56={land:1,catH:64,catHome:()=>({x:44,y:448}),
  init(){const k=L.k||0;initK({bl:k===1?3:k===2?2:0,lq:k===2?1:0,sz:80,hol:0,fv:1});BY={x:500,y:SH-40,vy:0,held:0,f:0,calm:0,k,tm:0}},
  draw(dt0){const s=BY,dt=sdt(dt0);s.tm+=dt0;begin();gridPaper(8,90,580,316,24);goal();
   panel(594,56,198,384,'BALOK & CAIRAN');
   BL.forEach((b,i)=>chip('bl'+i,604+(i%2)*90,66+((i/2)|0)*30,86,26,b[0],K.st.bl===i,C.orange,11.5));tx('Cairan',693,134,11.5,C.soft);
   LQ.forEach((b,i)=>chip('lq'+i,604+(i%2)*90,144+((i/2)|0)*30,86,26,b[0],K.st.lq===i,C.blue,11.5));
   for(let i=0;i<4;i++){if(bq('bl'+i)){K.st.bl=i;s.vy=0}if(bq('lq'+i))K.st.lq=i}
   sld('sz',610,236,166,50,100,'Ukuran',v=>Math.round(v)+' cm',C.blue);sld('hol',610,284,166,0,.98,'Rongga (kapal)',v=>Math.round(v*100)+'%',C.purple);const a=K.st.sz,hol=K.st.hol;chk('fv',612,316,170,'Tampilkan gaya',C.red);
   if(timebar(110,408)){s.x=500;s.y=SH-a/2;s.vy=0;s.held=0}
   const rb=BL[K.st.bl][1]*(1-hol),rl=LQ[K.st.lq][1],half=a/2,V=a*a/5e6;
   const inTank=()=>s.x>TX0+half-8&&s.x<TX1-half+8;
   const surf=yb=>{let ys=SURF0;if(inTank()){for(let i=0;i<3;i++){const f=cl((yb-ys)/a,0,1);ys=SURF0-a*a*f/(TX1-TX0)}}return ys};
   if(dt>0&&!s.held){if(inTank()){const ys=surf(s.y+half);s.f=cl((s.y+half-ys)/a,0,1);const acc=900*(1-(rl/Math.max(50,rb))*s.f)-(s.f>0?5:.05)*s.vy;s.vy+=acc*dt;s.y+=s.vy*dt;if(s.y+half>TYB){s.y=TYB-half;s.vy=0}}
    else{if(s.x<=TX1+14&&s.x>=TX0-14){s.x=s.x<(TX0+TX1)/2?TX0+half:TX1-half}s.vy+=900*dt;s.y+=s.vy*dt;const fl=s.x>TX1?SH:TYB;if(s.y+half>fl){s.y=fl-half;s.vy=0}}}
   const ys=surf(s.y+half);s.f=inTank()?cl((s.y+half-ys)/a,0,1):0;
   g.save();g.fillStyle=LQ[K.st.lq][2];g.globalAlpha=.55;g.fillRect(TX0,ys,TX1-TX0,TYB-ys);g.globalAlpha=1;g.strokeStyle='rgba(255,255,255,.8)';g.lineWidth=3;g.beginPath();for(let x=TX0;x<=TX1;x+=8)g.lineTo(x,ys+Math.sin(x*.07+s.tm*3)*1.8);g.stroke();
   g.strokeStyle='rgba(43,33,24,.5)';g.lineWidth=1.5;for(let i=1;i<=14;i++){const y=TYB-i*5000/300;g.beginPath();g.moveTo(TX1,y);g.lineTo(TX1-(i%2?10:18),y);g.stroke();if(i%2===0)tx(i+' L',TX1+16,y,10,C.soft)}
   g.strokeStyle=C.ink;g.lineWidth=5;g.lineJoin='round';g.beginPath();g.moveTo(TX0,TY0);g.lineTo(TX0,TYB);g.lineTo(TX1,TYB);g.lineTo(TX1,TY0);g.stroke();g.restore();
   g.fillStyle='#d6b98c';g.strokeStyle=C.ink;g.lineWidth=3;rr(TX1+36,SH,150,14,4);g.fill();g.stroke();g.fillStyle='#FFF8E6';g.strokeStyle=C.ink;g.lineWidth=2.5;rr(TX1+50,SH+14,122,22,5);g.fill();g.stroke();
   g.save();g.translate(s.x,s.y);blockArt(K.st.bl,a,hol);g.restore();
   const Wn=rb*V*9.8,Fb=rl*V*s.f*9.8,scl=Math.min(1.8,70/Math.max(Wn,.001,Fb));
   if(K.st.fv&&!s.held){arrow(s.x-half*.4,s.y,s.x-half*.4,s.y+Wn*scl+2,C.red,4);arrow(s.x+half*.4,s.y,s.x+half*.4,s.y-Fb*scl-2,C.blue,4)}
   g.save();g.fillStyle='#FFF8E6';g.strokeStyle=C.ink;g.lineWidth=2.5;rr(TX1+36,214,150,184,10);g.fill();g.stroke();g.restore();
   [['\u03C1 balok',Math.round(rb)+' kg/m\u00B3'],['\u03C1 cairan',rl+' kg/m\u00B3'],['Massa',nf(rb*V,2)+' kg'],['Volume',nf(V*1000,2)+' L'],['Tenggelam',Math.round(s.f*100)+'%'],['Berat',nf(Wn,1)+' N'],['Gaya apung',nf(Fb,1)+' N']].forEach(([l,v],i)=>{tx(l,TX1+46,230+i*23,11.5,i===5?C.red:i===6?C.blue:C.soft,'left');dtx(v,TX1+176,230+i*23,14,C.ink,'right')});
   tx('Volume cairan '+nf((TYB-ys)*(TX1-TX0)/5000,1)+' L',TX0+86,TY0+22,12,C.soft);
   const calm=!s.held&&inTank()&&Math.abs(s.vy)<6;s.calm=calm?s.calm+dt0:0;const floating=s.f>.02&&s.f<.98&&s.y+half<TYB-3;let ok=false;
   if(s.k===0)ok=floating&&s.f>=.44&&s.f<=.56;else if(s.k===1)ok=K.st.bl===3&&floating;else ok=K.st.bl===2&&K.st.lq===1&&floating;
   if(!s.held&&inTank())tx(ok?'Pas! Tahan sebentar...':(s.k===0?'Targetkan tenggelam 44\u201356%':s.k===1?'Emas harus mengapung':'Aluminium harus mengapung di minyak'),(TX0+TX1)/2,126,12.5,ok?'#2e7d4f':'#b9770e');
   if(ok&&s.calm>1.2&&!done){puff(s.x,s.y,'#ffc928',18);tone(880,.3,'sine',.3);win()}
   ribbon(104,94,484,[['Massa jenis balok',Math.round(rb)+' kg/m\u00B3',C.orange],['Massa jenis cairan',rl+' kg/m\u00B3',C.blue],[rb<rl?'MENGAPUNG':'TENGGELAM','',rb<rl?C.blue:C.red]])},
  down(p){const s=BY;if(kd(p))return;const h=K.st.sz/2;if(Math.abs(p.x-s.x)<h+12&&Math.abs(p.y-s.y)<h+12){s.held=1;s.vy=0}},
  move(p){const s=BY;if(km(p))return;if(s.held){s.x=cl(p.x,TX0+K.st.sz/2,580-K.st.sz/2);s.y=cl(p.y,96,TYB-K.st.sz/2)}},
  up(){ku();if(BY)BY.held=0}};
 for(let k=0;k<3;k++)add('buoy56',k,['Massa Jenis & Apung','Emas Mengapung?','Aluminium di Minyak'][k],['Buat balok mengapung setengah badan!','Buat balok emas mengapung (pakai rongga)!','Buat aluminium mengapung di minyak!'][k],'Benda mengapung jika massa jenisnya lebih kecil dari cairan; kapal berongga bisa mengapung');

 M.cannon56._K=()=>K;M.cannon56._s=()=>CN;M.pend56._s=()=>PD;M.gas56._s=()=>GS;M.skate56._s=()=>SK;M.buoy56._s=()=>BY;M.cannon56._f=cpath;M.gas56._gk=()=>GK;M.gas56._P=()=>gP(GS);
 const TIPS={cannon56:'Coba sudut 45\u00B0: jaraknya paling jauh. Di Bulan, peluru melayang lebih lama!',pend56:'Panjang tali menentukan periode. Massa tidak berpengaruh, coba ubah!',gas56:'Panaskan atau sempitkan ruang, partikel makin sering menumbuk dinding!',skate56:'Makin tinggi dilepas, makin besar energi geraknya di dasar.',buoy56:'Bandingkan massa jenis balok dan cairan: yang lebih kecil mengapung.'};
 {const t0=window.CAT54_TIP;window.CAT54_TIP=()=>(L&&TIPS[L.m])||(t0?t0():'')}
 const lab55=LV[14].slice(0,24),older=LV[14].slice(24),fresh=[];
 const missionOrder=[['cannon56',LS],['prism55',lab55],['pend56',LS],['cycle55',lab55],['gas56',LS],['rocket55',lab55],['skate56',LS],['magnet55',lab55],['buoy56',LS],['pendulum55',lab55],['ice55',lab55],['shadow55',lab55],['plant55',lab55]];
 const findMission=(items,m,k)=>items.find(l=>l.m===m&&l.k===k);
 for(let k=0;k<3;k++)for(const [m,items] of missionOrder)fresh.push(findMission(items,m,k));
 LV[14].splice(0,LV[14].length,...fresh,...older);
})();
