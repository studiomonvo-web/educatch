// ===== v27: EDUCATCHGAMES — laut hand-drawn (animasi "boil"), kucing nyambung, juice ala satisfying, ringan & mobile-fit =====
(()=>{
const INK='#17365e';
const rng=s=>{s>>>=0;return()=>((s=(s*1664525+1013904223)>>>0)/4294967296)};

// ---------- 1. PERFORMA: matikan shadowBlur (paling berat di mobile), kualitas adaptif ----------
try{Object.defineProperty(g,'shadowBlur',{set(){},get(){return 0},configurable:true})}catch(e){}
rr=function(x,y,w,h,r,f){g.beginPath();g.roundRect(x,y,w,h,r);if(f){if(w>=28&&h>=20){g.save();g.translate(0,4);g.fillStyle='rgba(8,28,60,.22)';g.fill();g.restore()}g.fillStyle=f;g.fill()}};
let Q=1,qT=0,qN=0;
rs=function(){dpr=Math.min(devicePixelRatio||1,2)*Q;cv.width=Math.round(innerWidth*dpr);cv.height=Math.round(innerHeight*dpr);S=Math.min(cv.width/W,cv.height/H);ox=(cv.width-W*S)/2;oy=(cv.height-H*S)/2;SEA.dirty=1};
addEventListener('resize',()=>setTimeout(rs,60));addEventListener('orientationchange',()=>setTimeout(rs,250));
{const st=document.createElement('style');st.textContent='html,body{height:100dvh;background:#163f78}canvas{width:100vw;height:100dvh;touch-action:none}';document.head.appendChild(st);
 const rotateStyle=document.createElement('style');rotateStyle.textContent='#mobile-rotate-notice{display:flex;position:fixed;z-index:9999;top:12px;left:2%;width:96%;height:64px;box-sizing:border-box;padding:10px;border-radius:18px;background:#17365e;color:#fff;text-align:center;font:800 clamp(12px,4vw,18px)/1.2 "Trebuchet MS",sans-serif;box-shadow:0 7px 18px rgba(8,28,60,.28);pointer-events:none;align-items:center;justify-content:center}@media (orientation:landscape){#mobile-rotate-notice{display:none}}';document.head.appendChild(rotateStyle);
 const rotateNotice=document.createElement('div');rotateNotice.id='mobile-rotate-notice';rotateNotice.textContent='↻ Putar HP ke mode mendatar (landscape)';document.body.appendChild(rotateNotice);
 document.title='EDUCATCHGAMES';
 const lk=document.createElement('link');lk.rel='icon';lk.href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🐱</text></svg>";document.head.appendChild(lk);
 const m=document.createElement('meta');m.name='theme-color';m.content='#1b5a9c';document.head.appendChild(m)}
// layar penuh + kunci landscape di HP saat sentuhan pertama
addEventListener('pointerdown',e=>{if(e.pointerType==='touch'&&!document.fullscreenElement){try{const r=document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen({navigationUI:'hide'});r&&r.then&&r.then(()=>screen.orientation&&screen.orientation.lock&&screen.orientation.lock('landscape').catch(()=>{})).catch(()=>{})}catch(_){}}},{once:true});

// ---------- 2. LAUT HAND-DRAWN ----------
const SEA={L:[null,null],dirty:1,w:0,h:0,fish:[],weeds:[],bub:[]};
function jl(x,pts,J,j,close){x.beginPath();const n=pts.length;x.moveTo(pts[0][0]+(J()-.5)*j,pts[0][1]+(J()-.5)*j);for(let i=1;i<n;i++){const a=pts[i-1],b=pts[i];x.quadraticCurveTo((a[0]+b[0])/2+(J()-.5)*j,(a[1]+b[1])/2+(J()-.5)*j,b[0]+(J()-.5)*j*.6,b[1]+(J()-.5)*j*.6)}if(close)x.closePath()}
function inked(x,pts,fill,J,u,close=true,lw=2.6){if(fill){jl(x,pts,J,2.2*u,close);x.fillStyle=fill;x.fill()}x.strokeStyle=INK;x.lineWidth=lw*u;x.lineCap=x.lineJoin='round';for(let k=0;k<2;k++){jl(x,pts,J,2.6*u,close);x.globalAlpha=k?.5:.85;x.stroke()}x.globalAlpha=1}
function buildLayer(seed){
 const w=cv.width,h=cv.height,c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d'),P=rng(77),J=rng(seed*131+7),u=Math.max(.6,h/450);
 let gr=x.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#8fe6ea');gr.addColorStop(.1,'#4cc6de');gr.addColorStop(.45,'#2b92cb');gr.addColorStop(.8,'#1c5fa0');gr.addColorStop(1,'#163f78');x.fillStyle=gr;x.fillRect(0,0,w,h);
 // sinar matahari
 x.fillStyle='rgba(255,255,255,.07)';for(let i=0;i<5;i++){const bx=w*(.1+i*.2)+(P()-.5)*40*u,ww=(30+P()*40)*u;x.beginPath();x.moveTo(bx,0);x.lineTo(bx+ww,0);x.lineTo(bx+ww*2.4-80*u,h*.85);x.lineTo(bx-ww*.6-80*u,h*.85);x.fill()}
 // tekstur krayon / kertas
 for(let i=0;i<Math.min(420,w*h/2600|0);i++){const px=J()*w,py=J()*h,l=(6+J()*16)*u;x.strokeStyle=J()<.5?'rgba(255,255,255,.07)':'rgba(10,40,95,.06)';x.lineWidth=(1+J()*1.6)*u;x.beginPath();x.moveTo(px,py);x.lineTo(px+l,py-l*.5);x.stroke()}
 // bukit karang jauh
 for(let k=0;k<2;k++){const base=h*(.7+k*.04),pts=[[-20,h]];for(let i=0;i<=8;i++)pts.push([w*i/8,base-(Math.sin(i*1.7+k*2)*.5+.5)*h*.1-P()*h*.03]);pts.push([w+20,h]);x.globalAlpha=.55;inked(x,pts,k?'#2a6fae':'#3a86c0',J,u,true,2);x.globalAlpha=1}
 // pasir
 const sy=h*.9,sp=[[-20,h+10],[-20,sy+6]];for(let i=0;i<=10;i++)sp.push([w*i/10,sy+Math.sin(i*1.3)*h*.012+(P()-.5)*h*.016]);sp.push([w+20,sy+4],[w+20,h+10]);
 let sg=x.createLinearGradient(0,sy,0,h);sg.addColorStop(0,'#f7dc9c');sg.addColorStop(1,'#e2b46a');inked(x,sp,sg,J,u,true,3);
 for(let i=0;i<70;i++){x.fillStyle='rgba(120,80,30,.22)';x.beginPath();x.arc(J()*w,sy+h*.02+J()*(h-sy-h*.03),(.8+J()*1.4)*u,0,7);x.fill()}
 // batu, kerang, bintang laut, karang
 for(let i=0;i<7;i++){const px=w*(.04+.92*P()),py=sy+h*.03+P()*(h-sy)*.55,r=(5+P()*9)*u;inked(x,[[px-r,py],[px-r*.7,py-r*.8],[px+r*.5,py-r*.9],[px+r,py],[px+r*.3,py+r*.35]],'#b9b3a8',J,u,true,2)}
 for(let i=0;i<3;i++){const px=w*(.15+.7*P()),py=sy+h*.045+P()*h*.03,r=(9+P()*5)*u;x.save();x.translate(px,py);const pts=[];for(let a=0;a<10;a++){const R=a%2?r*.45:r;pts.push([Math.cos(a*Math.PI/5-Math.PI/2)*R,Math.sin(a*Math.PI/5-Math.PI/2)*R])}inked(x,pts,'#ff8f6b',J,u,true,2);x.restore()}
 for(const side of[0,1]){for(let i=0;i<3;i++){const bx=side?w*(.9-i*.045):w*(.08+i*.045),by=sy+h*.02,col=['#ff6f91','#ff9a5c','#c77dff'][(i+side)%3],hh=(34+P()*34)*u;const pts=[[bx,by],[bx+(P()-.5)*12*u,by-hh*.5],[bx+(P()-.5)*18*u,by-hh]];x.strokeStyle=INK;x.lineWidth=11*u;x.lineCap='round';x.beginPath();x.moveTo(...pts[0]);x.quadraticCurveTo(pts[1][0],pts[1][1],pts[2][0],pts[2][1]);x.stroke();x.strokeStyle=col;x.lineWidth=7*u;x.beginPath();x.moveTo(...pts[0]);x.quadraticCurveTo(pts[1][0],pts[1][1],pts[2][0],pts[2][1]);x.stroke();x.strokeStyle='rgba(255,255,255,.45)';x.lineWidth=1.6*u;x.beginPath();x.moveTo(pts[0][0]-1.5*u,pts[0][1]);x.quadraticCurveTo(pts[1][0]-1.5*u,pts[1][1],pts[2][0]-1.5*u,pts[2][1]);x.stroke()}}
 // garis permukaan air
 const wl=[];for(let i=0;i<=14;i++)wl.push([w*i/14,h*.035+Math.sin(i*1.1+seed)*h*.008]);x.strokeStyle='rgba(255,255,255,.75)';x.lineWidth=3*u;x.lineCap='round';jl(x,wl,J,3*u,false);x.stroke();
 return c}
function fishSprite(col,fin,u,variant){const w=Math.round(78*u),h=Math.round(44*u),c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d'),J=rng(variant*91+3);x.translate(w*.5,h*.5);const s=u;
 inked(x,[[-30*s,0],[-18*s,-15*s],[5*s,-17*s],[24*s,-5*s],[28*s,3*s],[10*s,15*s],[-16*s,13*s]],col,J,u*.6,true,2.4);
 inked(x,[[-26*s,0],[-38*s,-15*s],[-38*s,15*s]],fin,J,u*.6,true,2.2);inked(x,[[-4*s,-16*s],[4*s,-27*s],[14*s,-14*s]],fin,J,u*.6,true,2);
 x.fillStyle='#fff';x.beginPath();x.arc(14*s,-3*s,5*s,0,7);x.fill();x.stroke();x.fillStyle=INK;x.beginPath();x.arc(15.5*s,-3*s,2.4*s,0,7);x.fill();
 x.strokeStyle='rgba(255,255,255,.55)';x.lineWidth=2*s;x.beginPath();x.moveTo(-6*s,-6*s);x.quadraticCurveTo(0,-9*s,6*s,-7*s);x.stroke();return c}
function ensureSea(){const w=cv.width,h=cv.height;if(!SEA.dirty&&SEA.w===w&&SEA.h===h)return;SEA.w=w;SEA.h=h;SEA.dirty=0;const u=Math.max(.6,h/450);SEA.u=u;SEA.L=[buildLayer(1),null];SEA.lazy=2;
 const cols=[['#ffb347','#ff7a3d'],['#ff7b9c','#ffd1dc'],['#a0e060','#3aa76d'],['#ffe066','#ff9f1c']];SEA.spr=cols.map((c,i)=>fishSprite(c[0],c[1],u,i));
 SEA.fish=Array.from({length:6},(_,i)=>({s:i%4,x:Math.random(),y:.18+Math.random()*.55,v:(.05+Math.random()*.07)*(i%2?1:-1),p:Math.random()*7,z:.6+Math.random()*.6}));
 SEA.weeds=Array.from({length:7},(_,i)=>({x:.03+i*.155+Math.random()*.05,hh:.1+Math.random()*.1,p:Math.random()*7,c:i%2?'#3fbf7f':'#2da86e'}));
 SEA.bub=Array.from({length:16},()=>({x:Math.random(),y:Math.random(),r:2+Math.random()*5,v:.08+Math.random()*.12,p:Math.random()*7}))}
function drawSea(){
 g.save();g.setTransform(1,0,0,1,0,0);ensureSea();const w=cv.width,h=cv.height,u=SEA.u,t=T;
 if(SEA.lazy&&--SEA.lazy===0)SEA.L[1]=buildLayer(2);
 g.drawImage(SEA.L[(t*4|0)%2&&SEA.L[1]?1:0],0,0);
 // sinar bergoyang
 g.fillStyle='#fff';for(let i=0;i<4;i++){g.globalAlpha=.035+.03*Math.sin(t*.7+i*1.9);const bx=w*(.12+i*.26)+Math.sin(t*.3+i)*30*u;g.beginPath();g.moveTo(bx,0);g.lineTo(bx+50*u,0);g.lineTo(bx+170*u,h*.88);g.lineTo(bx+20*u,h*.88);g.fill()}g.globalAlpha=1;
 // rumput laut
 const sy=h*.9;g.lineCap='round';SEA.weeds.forEach(k=>{const bx=k.x*w,hh=k.hh*h,sw=Math.sin(t*1.6+k.p)*hh*.22;for(const[lw,col]of[[9*u,INK],[5.5*u,k.c]]){g.strokeStyle=col;g.lineWidth=lw;g.beginPath();g.moveTo(bx,sy+h*.02);g.bezierCurveTo(bx-sw,sy-hh*.4,bx+sw,sy-hh*.7,bx+sw*1.3,sy-hh);g.stroke()}});
 // ikan
 SEA.fish.forEach(f=>{f.x+=f.v*.0166;if(f.v>0&&f.x>1.15)f.x=-.15;if(f.v<0&&f.x<-.15)f.x=1.15;const sp=SEA.spr[f.s],sz=f.z,fx=f.x*w,fy=f.y*h+Math.sin(t*1.4+f.p)*h*.02;g.save();g.translate(fx,fy);if(f.v>0)g.scale(-1,1);g.rotate(Math.sin(t*3+f.p)*.05);g.globalAlpha=.55+.4*sz;g.drawImage(sp,-sp.width*sz/2,-sp.height*sz/2,sp.width*sz,sp.height*sz);g.restore()});g.globalAlpha=1;
 // gelembung
 g.lineWidth=1.8*u;SEA.bub.forEach(b=>{b.y-=b.v*.0166;if(b.y<-.05){b.y=1;b.x=Math.random()}const bx=b.x*w+Math.sin(t*2+b.p)*6*u,by=b.y*h,r=b.r*u;g.strokeStyle='rgba(255,255,255,.8)';g.fillStyle='rgba(255,255,255,.14)';g.beginPath();g.arc(bx,by,r,0,7);g.fill();g.stroke();g.fillStyle='rgba(255,255,255,.9)';g.beginPath();g.arc(bx-r*.35,by-r*.35,r*.22,0,7);g.fill()});
 // kucing nyambung ke laut (hanya menu): duduk di gundukan pasir, bergoyang, keluarkan gelembung
 if(cur==='nav'){const im=CI.h_wave;if(im&&im.complete&&im.naturalWidth){const ch=Math.min(h*.16,w*.09),cw=ch*im.naturalWidth/im.naturalHeight,cx=Math.max(cw*.55,w*.05),by=h;g.save();g.translate(cx,by);g.rotate(Math.sin(t*1.2)*.035);g.drawImage(im,-cw/2,-ch*.96+Math.sin(t*1.8)*ch*.012,cw,ch);g.restore();
   g.beginPath();g.ellipse(cx,by+h*.008,cw*.62,h*.05,0,0,7);let sg=g.createLinearGradient(0,by-h*.04,0,by+h*.06);sg.addColorStop(0,'#f7dc9c');sg.addColorStop(1,'#e2b46a');g.fillStyle=sg;g.fill();g.strokeStyle=INK;g.lineWidth=3*u;g.stroke();
   if(Math.random()<.06)bubble(cx+cw*.2,by-ch*.75,(3+Math.random()*3)*u/1.4,(Math.random()-.5)*20,-60)}}
 g.restore()}
npBack=drawSea;


// ---------- 4. IKON HAND-DRAWN (pengganti ikon NookPlay yang tidak ada di zip) ----------
const ICO=[];
function mkIcon(k){const c=document.createElement('canvas'),N=112;c.width=c.height=N;const x=c.getContext('2d'),J=rng(k*53+9);x.translate(N/2,N/2);
 if(k===0){const p=[];for(let a=0;a<10;a++){const R=a%2?15:40;p.push([Math.cos(a*Math.PI/5-Math.PI/2)*R,Math.sin(a*Math.PI/5-Math.PI/2)*R+2])}inked(x,p,'#ff8f6b',J,1.3,true,3);x.fillStyle='rgba(255,255,255,.6)';for(let i=0;i<5;i++){x.beginPath();x.arc(Math.cos(i*1.256-1.57)*20,Math.sin(i*1.256-1.57)*20+2,2.4,0,7);x.fill()}}
 else if(k===1){inked(x,[[-38,26],[-34,-6],[-18,-30],[0,-36],[18,-30],[34,-6],[38,26],[0,34]],'#ffb3c7',J,1.3,true,3);x.strokeStyle=INK;x.lineWidth=2.5;for(let i=-2;i<=2;i++){x.beginPath();x.moveTo(0,32);x.lineTo(i*14,-28+Math.abs(i)*6);x.stroke()}}
 else if(k===2||k===3){const f=fishSprite(k===2?'#ffd23f':'#ff7b9c',k===2?'#ff9f1c':'#ffd1dc',1.3,k);x.drawImage(f,-f.width/2,-f.height/2)}
 else if(k===4){x.beginPath();x.arc(0,2,30,0,7);const gr=x.createRadialGradient(-10,-10,4,0,2,34);gr.addColorStop(0,'#fff');gr.addColorStop(1,'#bfe6ff');x.fillStyle=gr;x.fill();x.strokeStyle=INK;x.lineWidth=3;x.stroke();x.fillStyle='rgba(255,255,255,.9)';x.beginPath();x.ellipse(-11,-10,7,4,-.6,0,7);x.fill()}
 else{x.strokeStyle=INK;x.lineWidth=12;x.lineCap='round';x.beginPath();x.moveTo(0,36);x.bezierCurveTo(-2,10,4,-10,0,-34);x.moveTo(0,6);x.lineTo(-22,-14);x.moveTo(0,-6);x.lineTo(22,-26);x.stroke();x.strokeStyle='#ff6f91';x.lineWidth=7;x.beginPath();x.moveTo(0,36);x.bezierCurveTo(-2,10,4,-10,0,-34);x.moveTo(0,6);x.lineTo(-22,-14);x.moveTo(0,-6);x.lineTo(22,-26);x.stroke()}
 return c}
const npImg0=npImg;
npImg=function(src){if(typeof src==='string'&&src.indexOf('/np/assets/')===0)return{complete:true,naturalWidth:0,np:src};return npImg0(src)};
npIcon=function(src,x,y,w,h){const im=npImg(src);if(im.np){const sz=Math.min(w,h);let c;if(im.np.indexOf('nookplay-icon')>=0){const ci=CI.h_wave;if(ci&&ci.naturalWidth){const s=Math.min(w/ci.naturalWidth,h/ci.naturalHeight);g.drawImage(ci,x+(w-ci.naturalWidth*s)/2,y,ci.naturalWidth*s,ci.naturalHeight*s)}return}
  let hh=0;for(let i=0;i<im.np.length;i++)hh=(hh*31+im.np.charCodeAt(i))>>>0;const k=hh%6;c=ICO[k]||(ICO[k]=mkIcon(k));const bob=Math.sin(T*2+k)*1.5;g.drawImage(c,x+(w-sz)/2,y+(h-sz)/2+bob,sz,sz);return}
 if(!im.complete||!im.naturalWidth)return;const s=Math.min(w/im.naturalWidth,h/im.naturalHeight),dw=im.naturalWidth*s,dh=im.naturalHeight*s;g.drawImage(im,x+(w-dw)/2,y+(h-dh)/2,dw,dh)};

// ---------- 3. JUICE: gelembung tap/drag, combo nada, hujan gelembung saat menang ----------
const JB=[];const PENT=[523,587,659,784,880,1047,1175,1319];let combo=0,comboT=0,lastDrag=0;
function bubble(x,y,r,vx,vy,pop){if(JB.length>70)JB.shift();JB.push({x,y,r:r||4,vx:vx||(Math.random()-.5)*60,vy:vy||-(40+Math.random()*80),l:0,m:.9+Math.random()*.8,p:Math.random()*7})}
function bloop(f){tone(f,.16,'sine',.13);tone(f*1.5,.09,'sine',.05,.03)}
addEventListener('pointerdown',e=>{const k=cv.width/innerWidth,x=e.clientX*k,y=e.clientY*k;for(let i=0;i<7;i++)bubble(x,y,(3+Math.random()*5)*SEA.u/1.4,(Math.random()-.5)*160,-(30+Math.random()*130));comboT>0?combo=Math.min(7,combo+1):combo=0;comboT=1.1;bloop(PENT[combo])},true);
addEventListener('pointermove',e=>{if(e.pressure>0||e.buttons){const n=performance.now();if(n-lastDrag>55){lastDrag=n;const k=cv.width/innerWidth;bubble(e.clientX*k,e.clientY*k,(2+Math.random()*3)*SEA.u/1.4,(Math.random()-.5)*30,-(20+Math.random()*40))}}},true);
function juiceDraw(dt){comboT-=dt;g.save();g.setTransform(1,0,0,1,0,0);g.lineWidth=2*(SEA.u||1);for(let i=JB.length-1;i>=0;i--){const b=JB[i];b.l+=dt;if(b.l>b.m){JB.splice(i,1);continue}b.x+=b.vx*dt*(SEA.u||1)+Math.sin(T*9+b.p)*.5;b.y+=b.vy*dt*(SEA.u||1);b.vx*=.97;b.vy*=.985;const a=1-Math.pow(b.l/b.m,3),r=b.r*(b.l/b.m>.85?1+(b.l/b.m-.85)*8:1);g.globalAlpha=a;g.strokeStyle='#fff';g.fillStyle='rgba(180,235,255,.28)';g.beginPath();g.arc(b.x,b.y,r,0,7);g.fill();g.stroke();g.fillStyle='#fff';g.beginPath();g.arc(b.x-r*.35,b.y-r*.35,r*.22,0,7);g.fill()}g.globalAlpha=1;
 if(innerHeight>innerWidth*1.1){const cw=cv.width,u=SEA.u||1,msg='↻ Putar HP ke mode mendatar (landscape)',boxW=Math.min(cw*.96,560*u),fontSize=15*u;g.fillStyle='rgba(23,54,94,.98)';g.beginPath();g.roundRect((cw-boxW)/2,14*u,boxW,34*u,17*u);g.fill();g.textAlign='center';g.textBaseline='middle';g.fillStyle='#fff';g.font='800 '+fontSize+'px "Trebuchet MS",sans-serif';const tw=g.measureText(msg).width,fit=fontSize*Math.min(1,(boxW-28*u)/tw);g.font='800 '+fit+'px "Trebuchet MS",sans-serif';g.fillText(msg,cw/2,31*u)}g.restore()}
{const f0=frame;frame=function(t){f0(t);try{const dt=Math.min(.05,(t-(frame.l||t))/1000);frame.l=t;juiceDraw(dt);
  // kualitas adaptif: turunkan resolusi kalau berat
  qT+=dt;qN++;if(qT>2){const avg=qT/qN*1000;if(avg>24&&Q>.6){Q-=.15;rs()}qT=0;qN=0}}catch(e){}}}
{const w0=win,f0=fail;win=function(){w0.apply(this,arguments);try{const w=cv.width,h=cv.height;for(let i=0;i<34;i++)setTimeout(()=>bubble(Math.random()*w,h*(.75+Math.random()*.25),(4+Math.random()*9)*SEA.u/1.4,(Math.random()-.5)*50,-(120+Math.random()*220)),i*28);[0,1,2,3,4].forEach(i=>tone(PENT[i+2],.3,'triangle',.12,i*.07))}catch(e){}};
 fail=function(){f0.apply(this,arguments);try{tone(220,.25,'sine',.14);tone(165,.3,'sine',.12,.1)}catch(e){}}}
console.log('EDUCATCHGAMES v27 siap');
})();
