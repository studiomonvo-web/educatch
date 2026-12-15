// ===== v28: menu ala game mobile (tile besar, HUD, tab, scroll horizontal) + seni "sticker" hand-drawn untuk semua bentuk =====
(()=>{
const K='#17365e',FONT='"Fredoka","Baloo 2","Trebuchet MS",system-ui,sans-serif';
const solid=f=>{if(typeof f!=='string')return true;if(f[0]==='#'){if(f.length===9)return parseInt(f.slice(7),16)>=208;return true}const m=f.match(/^rgba?\(([^)]+)\)/);if(m){const a=m[1].split(',');return a.length<4||parseFloat(a[3])>=.85}return true};

// ---------- A. SEMUA rr()/ci() jadi stiker: outline tinta, highlight, bayangan ----------
rr=function(x,y,w,h,r,f){
 if(f&&x<=0&&w>=W-1&&y>=368&&h>=40)return;
 g.beginPath();g.roundRect(x,y,w,h,r);
 if(!f)return;const sol=w>=22&&h>=14&&solid(f);
 g.fillStyle=f;g.fill();
 if(sol){const lo=Math.min(h*.2,5);g.save();g.clip();g.fillStyle='rgba(0,0,40,.14)';g.fillRect(x,y+h-lo,w,lo);g.restore()}};
ci=function(x,y,r,f){g.beginPath();g.arc(x,y,r,0,7);if(!f)return;g.fillStyle=f;g.fill();
 if(r>=7&&solid(f)){g.save();g.clip();g.fillStyle='rgba(0,0,40,.12)';g.beginPath();g.ellipse(x+r*.15,y+r*.55,r*1.1,r*.7,0,0,7);g.fill();g.restore();g.beginPath();g.arc(x,y,r,0,7)}};

// ---------- B. ART NERACA: koin bobot, peti kayu, balok, penyangga, piring ----------
const WC={1:'#2fc4c0',2:'#ffa63d',5:'#b36bff'};
const otx=(s,x,y,z,c='#fff',lw)=>{g.font='900 '+z+'px '+FONT;g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=lw||Math.max(3,z*.2);g.strokeStyle=K;g.strokeText(s,x,y);g.fillStyle=c;g.fillText(s,x,y)};
wt=function(x,y,v,r){const c=WC[v]||'#6ec6ff';g.save();g.translate(x,y);g.fillStyle='rgba(8,28,60,.3)';g.beginPath();g.ellipse(0,r*.98,r*.8,r*.22,0,0,7);g.fill();
 g.beginPath();g.arc(0,0,r,0,7);g.fillStyle='#fff';g.fill();g.lineWidth=2.8;g.strokeStyle=K;g.stroke();
 g.beginPath();g.arc(0,0,r*.8,0,7);g.fillStyle=c;g.fill();g.lineWidth=r*.16;g.strokeStyle='rgba(0,0,60,.22)';g.beginPath();g.arc(0,0,r*.72,.25,Math.PI*.95);g.stroke();
 g.fillStyle='rgba(255,255,255,.5)';g.beginPath();g.ellipse(-r*.32,-r*.44,r*.3,r*.14,-.6,0,7);g.fill();otx(v,0,r*.04,r*1.05);g.restore()};
window.scStand=()=>{g.beginPath();g.moveTo(385,160);g.lineTo(415,160);g.lineTo(456,382);g.lineTo(344,382);g.closePath();g.fillStyle='#3fc1c9';g.fill();g.save();g.clip();g.fillStyle='rgba(255,255,255,.25)';g.fillRect(340,150,48,240);g.fillStyle='rgba(0,0,60,.16)';g.fillRect(420,150,50,240);g.restore();g.lineWidth=3.5;g.strokeStyle=K;g.lineJoin='round';g.stroke();
 for(let i=0;i<3;i++)ci(400,235+i*45,6,'#fff6d9');rr(330,372,140,24,12,'#2a9aa5')};
window.scBeam=()=>{rr(-198,-10,396,20,10,'#f2b45a');g.fillStyle='rgba(120,60,10,.45)';for(let i=-6;i<=6;i++)if(i)g.fillRect(i*30-1.5,-5,3,10)};
window.scPivot=()=>{ci(400,150,17,'#ff8f3d');ci(400,150,7,'#fff6d9')};
window.scPan=(x,y)=>{g.lineCap='round';g.strokeStyle=K;g.lineWidth=5;g.beginPath();g.moveTo(x,y);g.lineTo(x-80,y+78);g.moveTo(x,y);g.lineTo(x+80,y+78);g.stroke();g.strokeStyle='#fff3c4';g.lineWidth=2;g.stroke();
 g.beginPath();g.moveTo(x-92,y+76);g.bezierCurveTo(x-84,y+118,x+84,y+118,x+92,y+76);g.closePath();g.fillStyle='#ffd23f';g.fill();g.save();g.clip();g.fillStyle='rgba(255,255,255,.3)';g.fillRect(x-100,y+76,200,12);g.fillStyle='rgba(120,60,0,.2)';g.fillRect(x-100,y+104,200,20);g.restore();g.lineWidth=3.5;g.strokeStyle=K;g.stroke();
 g.beginPath();g.ellipse(x,y+76,92,9,0,0,7);g.fillStyle='#ffe98a';g.fill();g.stroke();ci(x,y,7,'#ff8f3d')};
window.scCrate=(x,y,kg)=>{g.save();g.translate(x,y);g.lineJoin='round';
 g.beginPath();g.arc(0,-34,15,Math.PI,0);g.lineWidth=6;g.strokeStyle=K;g.stroke();g.lineWidth=2.4;g.strokeStyle='#f3d9a4';g.stroke();
 rr(-42,-34,84,70,8,'#d99a52');g.fillStyle='rgba(90,45,10,.5)';[-15,5,25].forEach(py=>g.fillRect(-40,py,80,2.6));
	 g.strokeStyle='rgba(90,45,10,.55)';g.lineWidth=5;g.beginPath();g.moveTo(-38,-30);g.lineTo(38,32);g.stroke();
	 [[-34,-26],[34,-26],[-34,28],[34,28]].forEach(p=>ci(p[0],p[1],3.4,'#fff1c9'));
	 rr(-32,-12,64,32,9,'#fff6e0');otx(kg+' kg',0,5,19,'#fff',3.2);g.restore()};
window.scTotal=(x,y,R)=>{g.save();g.font='700 21px '+FONT;g.textAlign='center';g.textBaseline='middle';g.fillStyle='#3f5146';g.fillText('Total: '+R+' kg',x,y);g.restore()}

// ---------- C. IKON STIKER (kartu menu) ----------
const SZ=140,SPR=[];
function mk(k){const c=document.createElement('canvas');c.width=c.height=SZ;const x=c.getContext('2d');x.translate(SZ/2,SZ/2+2);x.scale(1.3,1.3);x.lineJoin=x.lineCap='round';
 const P=(fn,f,lw=3.6)=>{x.beginPath();fn();if(f){x.fillStyle=f;x.fill()}x.lineWidth=lw;x.strokeStyle=K;x.stroke()};
 const E=(cx,cy,rx,ry,f,rot=0,lw=3.6)=>P(()=>x.ellipse(cx,cy,rx,ry,rot,0,7),f,lw);
 const hl=(cx,cy,rx,ry,rot=-.6)=>{x.fillStyle='rgba(255,255,255,.5)';x.beginPath();x.ellipse(cx,cy,rx,ry,rot,0,7);x.fill()};
 const eye=(cx,cy,r=5)=>{x.beginPath();x.arc(cx,cy,r,0,7);x.fillStyle='#fff';x.fill();x.lineWidth=2.2;x.strokeStyle=K;x.stroke();x.fillStyle=K;x.beginPath();x.arc(cx+r*.15,cy+r*.1,r*.55,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(cx+r*.3,cy-r*.2,r*.2,0,7);x.fill()};
 const smile=(cx,cy,w)=>{x.beginPath();x.arc(cx,cy,w,.15*Math.PI,.85*Math.PI);x.lineWidth=2.6;x.strokeStyle=K;x.stroke()};
 const blush=(cx,cy)=>{x.fillStyle='rgba(255,90,130,.45)';x.beginPath();x.ellipse(cx,cy,5,3,0,0,7);x.fill()};
 switch(k){
 case 0:{P(()=>{for(let a=0;a<10;a++){const R=a%2?20:44,t=a*Math.PI/5-Math.PI/2;a?x.lineTo(Math.cos(t)*R,Math.sin(t)*R+3):x.moveTo(Math.cos(t)*R,Math.sin(t)*R+3)}x.closePath()},'#ffd23f',4.4);hl(-12,-14,9,4);eye(-8,4,4.6);eye(8,4,4.6);smile(0,10,6);blush(-15,12);blush(15,12);break}
 case 1:{P(()=>{x.moveTo(-26,0);x.lineTo(-46,-20);x.lineTo(-46,20);x.closePath()},'#ff7a3d');E(0,0,34,24,'#ff9f43');P(()=>{x.moveTo(-6,-22);x.quadraticCurveTo(4,-40,16,-20)},'#ff7a3d');x.fillStyle='rgba(255,255,255,.75)';[[-4,-20,8],[-4,20,8]].forEach(()=>{});x.save();x.beginPath();x.ellipse(0,0,34,24,0,0,7);x.clip();x.fillStyle='rgba(255,255,255,.7)';x.fillRect(-10,-30,6,60);x.fillRect(2,-30,6,60);x.restore();E(0,0,34,24,null);hl(-14,-12,10,4);eye(18,-5,6);smile(22,6,5);break}
 case 2:{P(()=>{x.moveTo(-42,26);x.quadraticCurveTo(-52,-8,-26,-30);x.quadraticCurveTo(0,-46,26,-30);x.quadraticCurveTo(52,-8,42,26);x.closePath()},'#ff9ec1',4.2);x.strokeStyle='rgba(23,54,94,.75)';x.lineWidth=3;for(let i=-2;i<=2;i++){x.beginPath();x.moveTo(i*5,24);x.lineTo(i*17,-28+Math.abs(i)*7);x.stroke()}hl(-20,-18,10,5);P(()=>{x.rect(-18,24,36,12)},'#ff7fa8',3.6);break}
 case 3:{P(()=>{for(let a=0;a<10;a++){const R=a%2?17:42,t=a*Math.PI/5-Math.PI/2;a?x.lineTo(Math.cos(t)*R,Math.sin(t)*R+2):x.moveTo(Math.cos(t)*R,Math.sin(t)*R+2)}x.closePath()},'#ff8f6b',4.4);hl(-10,-14,8,4);eye(-7,0,4.4);eye(7,0,4.4);smile(0,7,5);blush(-13,9);blush(13,9);break}
 case 4:{[[-1],[1]].forEach(([s])=>{x.beginPath();x.moveTo(s*14,-10);x.lineTo(s*34,-30);x.lineWidth=5;x.strokeStyle=K;x.stroke();[0,1,2].forEach(i=>{x.beginPath();x.moveTo(s*24,8+i*6);x.lineTo(s*44,10+i*10);x.stroke()});E(s*38,-34,12,10,'#ff5a5f',s*.4);});E(0,6,30,22,'#ff5a5f');hl(-12,-4,10,4);E(-10,-18,5,5,'#fff',0,2.6);E(10,-18,5,5,'#fff',0,2.6);x.fillStyle=K;x.beginPath();x.arc(-10,-18,2,0,7);x.arc(10,-18,2,0,7);x.fill();smile(0,8,7);break}
 case 5:{[-30,-10,10,30].forEach((tx,i)=>{x.beginPath();x.moveTo(tx*.8,14);x.quadraticCurveTo(tx*1.2+(i%2?-8:8),34,tx+(i%2?10:-10),44);x.lineWidth=10;x.strokeStyle=K;x.stroke();x.lineWidth=5.4;x.strokeStyle='#b36bff';x.stroke()});P(()=>{x.moveTo(-34,14);x.bezierCurveTo(-40,-50,40,-50,34,14);x.closePath()},'#b36bff',4.2);hl(-14,-26,9,5);eye(-11,-4,6);eye(11,-4,6);smile(0,6,6);blush(-20,6);blush(20,6);break}
 case 6:{E(-36,-4,12,9,'#6fd16b',.5);E(36,-4,12,9,'#6fd16b',-.5);E(-20,30,11,8,'#6fd16b',-.5);E(20,30,11,8,'#6fd16b',.5);E(0,-26,15,13,'#6fd16b');eye(-5,-28,3.6);eye(6,-28,3.6);smile(0,-22,4);P(()=>{x.moveTo(-40,26);x.bezierCurveTo(-42,-24,42,-24,40,26);x.closePath()},'#2fa84f',4.2);x.strokeStyle='rgba(23,54,94,.7)';x.lineWidth=3;x.beginPath();x.moveTo(-20,0);x.lineTo(0,-8);x.lineTo(20,0);x.moveTo(0,-8);x.lineTo(0,24);x.moveTo(-28,16);x.lineTo(-10,10);x.moveTo(28,16);x.lineTo(10,10);x.stroke();hl(-18,-6,8,4);break}
 case 7:{P(()=>{x.moveTo(30,-4);x.quadraticCurveTo(52,-14,50,-32);x.quadraticCurveTo(38,-26,34,-14)},'#4aa3ff');E(-4,6,40,28,'#4aa3ff');P(()=>{x.moveTo(-30,16);x.quadraticCurveTo(0,38,32,14);x.quadraticCurveTo(0,26,-30,16)},'#d9efff',3);P(()=>{x.moveTo(-4,-22);x.quadraticCurveTo(-4,-44,-16,-48);x.moveTo(-4,-22);x.quadraticCurveTo(0,-44,12,-46)},null,3.4);hl(-18,-6,11,4);eye(-18,0,5.4);smile(-14,10,5);blush(-28,10);break}
 case 8:{[-22,-8,8,22].forEach((tx,i)=>{x.beginPath();x.moveTo(tx,10);x.bezierCurveTo(tx-8,22,tx+8,32,tx,46);x.lineWidth=8;x.strokeStyle=K;x.stroke();x.lineWidth=4;x.strokeStyle='#ff9ec1';x.stroke()});P(()=>{x.moveTo(-38,14);x.bezierCurveTo(-42,-52,42,-52,38,14);x.quadraticCurveTo(26,6,19,14);x.quadraticCurveTo(10,6,0,14);x.quadraticCurveTo(-10,6,-19,14);x.quadraticCurveTo(-26,6,-38,14)},'#ff7fb0',4.2);hl(-16,-22,10,5);eye(-10,-6,5);eye(10,-6,5);smile(0,3,5);blush(-20,2);blush(20,2);break}
 case 9:{rr0(-40,-6,80,40,8,'#b9722f');rr0(-40,-30,80,28,13,'#d98d3a');x.fillStyle='#ffd23f';[-24,24].forEach(px=>{x.fillRect(px-5,-30,10,64);x.lineWidth=2.6;x.strokeStyle=K;x.strokeRect(px-5,-30,10,64)});E(0,-2,8,9,'#ffd23f',0,3);x.fillStyle=K;x.fillRect(-1.5,-3,3,7);x.fillStyle='#fff6a3';[[-22,-44],[0,-48],[22,-44]].forEach(p=>{x.beginPath();x.arc(p[0],p[1],5,0,7);x.fill();x.lineWidth=2;x.stroke()});hl(-26,-20,10,3);break}
 case 10:{x.beginPath();x.arc(0,-34,9,0,7);x.lineWidth=11;x.strokeStyle=K;x.stroke();x.lineWidth=6;x.strokeStyle='#8fa9c9';x.stroke();[['M',0,-26,0,34],['M',-22,-12,22,-12]].forEach(l=>{x.beginPath();x.moveTo(l[1],l[2]);x.lineTo(l[3],l[4]);x.lineWidth=13;x.strokeStyle=K;x.stroke();x.lineWidth=7.4;x.strokeStyle='#8fa9c9';x.stroke()});x.beginPath();x.arc(0,10,34,.15*Math.PI,.85*Math.PI);x.lineWidth=13;x.strokeStyle=K;x.stroke();x.lineWidth=7.4;x.strokeStyle='#8fa9c9';x.stroke();[[-30,24],[30,24]].forEach(p=>{P(()=>{x.moveTo(p[0],p[1]);x.lineTo(p[0]+(p[0]<0?-8:8),p[1]-14);x.lineTo(p[0]+(p[0]<0?10:-10),p[1]-4);x.closePath()},'#8fa9c9',3.4)});break}
 case 11:{P(()=>{x.moveTo(-42,6);x.quadraticCurveTo(-46,-34,0,-38);x.quadraticCurveTo(46,-34,42,6);x.closePath()},'#ffb3c7',4.2);P(()=>{x.moveTo(-42,8);x.quadraticCurveTo(-30,42,0,42);x.quadraticCurveTo(30,42,42,8);x.closePath()},'#ff8fb0',4.2);ci0(0,4,15,'#fff');hl(-5,-1,5,3);break}
 case 12:{P(()=>{x.moveTo(-26,-34);x.lineTo(26,-34);x.bezierCurveTo(26,6,14,14,0,14);x.bezierCurveTo(-14,14,-26,6,-26,-34)},'#ffd23f',4.2);[[-1],[1]].forEach(([s])=>{x.beginPath();x.moveTo(s*26,-26);x.bezierCurveTo(s*48,-26,s*46,0,s*20,6);x.lineWidth=9;x.strokeStyle=K;x.stroke();x.lineWidth=4.4;x.strokeStyle='#ffd23f';x.stroke()});P(()=>x.rect(-4,12,8,16),'#ffb703',3.4);P(()=>x.rect(-22,28,44,12),'#ff9f1c',3.6);hl(-14,-18,5,12,0);break}
 case 13:{P(()=>{x.moveTo(-26,-38);x.lineTo(26,-38);x.lineTo(26,34);x.lineTo(-26,34);x.closePath()},'#fff6e0',4);x.strokeStyle='rgba(23,54,94,.6)';x.lineWidth=3;[-24,-12,0,12].forEach(ly=>{x.beginPath();x.moveTo(-16,ly);x.lineTo(16,ly);x.stroke()});E(14,24,10,10,'#ff5a5f',0,3);P(()=>{x.moveTo(8,30);x.lineTo(5,44);x.lineTo(14,38);x.lineTo(23,44);x.lineTo(20,30)},'#ff5a5f',3);break}
 }
 return c;
 function rr0(a,b,w,h,r,f){x.beginPath();x.roundRect(a,b,w,h,r);x.fillStyle=f;x.fill();x.lineWidth=3.6;x.strokeStyle=K;x.stroke()}
 function ci0(a,b,r,f){x.beginPath();x.arc(a,b,r,0,7);x.fillStyle=f;x.fill();x.lineWidth=3;x.strokeStyle=K;x.stroke()}}
const spr=k=>SPR[k]||(SPR[k]=mk(k));
function flat(k,cx,cy,z){g.save();g.translate(cx,cy);const r=z/2;g.lineJoin='round';
 if(k==='star'){for(const[dy,c]of[[r*.06,'#e6a100'],[0,'#ffc933']]){g.fillStyle=c;g.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.45:r;g.lineTo(Math.cos(a)*q,Math.sin(a)*q+dy)}g.closePath();g.fill()}}
 else{g.fillStyle='#e6a100';g.fillRect(-r*.14,r*.2,r*.28,r*.4);g.fillRect(-r*.5,r*.58,r,r*.2);g.fillStyle='#ffc933';g.beginPath();g.moveTo(-r*.6,-r*.7);g.lineTo(r*.6,-r*.7);g.quadraticCurveTo(r*.55,r*.35,0,r*.4);g.quadraticCurveTo(-r*.55,r*.35,-r*.6,-r*.7);g.fill();g.strokeStyle='#ffc933';g.lineWidth=r*.14;g.beginPath();g.arc(-r*.6,-r*.35,r*.28,Math.PI*.5,Math.PI*1.5);g.moveTo(r*.6,-r*.07);g.arc(r*.6,-r*.35,r*.28,Math.PI*.5,-Math.PI*.5,true);g.stroke()}g.restore()}
function art(icon,x,y,w,h,bob){if(typeof icon==='string'&&icon.startsWith('k:')){const k=+icon.slice(2),c=spr(k),s=Math.min(w,h);g.drawImage(c,x+(w-s)/2,y+(h-s)/2+(bob||0),s,s);return}
 if(typeof icon==='string'&&icon.startsWith('n:')){g.save();g.textAlign='center';g.textBaseline='middle';g.font='700 '+Math.min(w,h)*.62+'px '+FONT;g.fillStyle='rgba(0,0,40,.22)';g.fillText(icon.slice(2),x+w/2,y+h*.5+Math.min(w,h)*.04);g.fillStyle='#fff';g.fillText(icon.slice(2),x+w/2,y+h*.5);g.restore();return}
 if(icon==='cup'){flat('cup',x+w/2,y+h/2,Math.min(w,h)*.8);return}
 if(typeof icon==='string'&&icon==='cat'){const im=CI.h_wave;if(im&&im.naturalWidth){const s=Math.min(w/im.naturalWidth,h/im.naturalHeight);g.drawImage(im,x+(w-im.naturalWidth*s)/2,y+(h-im.naturalHeight*s)/2+(bob||0),im.naturalWidth*s,im.naturalHeight*s)}return}
 const im=npImg(icon);if(im.np)return;
 if(!im.complete||!im.naturalWidth)return;const s=Math.min(w/im.naturalWidth,h/im.naturalHeight),dw=im.naturalWidth*s,dh=im.naturalHeight*s;g.drawImage(im,x+(w-dw)/2,y+(h-dh)/2+(bob||0),dw,dh)}

// ---------- D. MENU BARU (pixel-space, scroll horizontal, 2 baris, HUD, tab) ----------
const PAL=['#ff3d7f','#ff9f1c','#2fcf6e','#7b3fe4','#27b5ee','#ffc933','#ff6b6b','#1fb6a6','#e84fb0','#9b5de5','#2d8cff','#f77f00'];
const NV={sx:0,vx:0,dn:null,mv:0,pr:-1,tab:0,key:'',t0:0,lt:performance.now()};
const P=(j,n)=>'/Icons_'+j+'/Subject_Icons/'+j+'/No_Label/'+j+'_'+n+'.png';
const GI=[P('TK','ABC'),P('TK','Counting'),P('SD','Math'),P('SD','Reading'),P('SD','Science'),P('SD','English'),P('SD','Geography'),P('SD','History'),P('SMP','Math'),P('SMP','Natural_Science'),P('SMP','English'),P('SMA','Physics'),P('SMA','Chemistry'),P('SMA','Biology')];
NAV.items=function(){
 if(NV.tab===1){const tot=totalDone();return [10,25,50,100,200,300,500,800,1000,1400].map((m,i)=>({label:m+' LEVEL',icon:'cup',sub:tot>=m?'DAPAT!':tot+'/'+m,color:tot>=m?PAL[i%12]:'#6b7a99',kind:'medal',gray:tot<m}))}
 if(this.st===0)return GN.map((n,i)=>({label:n,icon:GI[i%GI.length],sub:'★ '+doneCount(i),color:PAL[i%PAL.length],kind:'grade',i}));
 if(this.st===1)return this.sj.map(([s,ix],i)=>({label:s,icon:subjIcon(s),sub:'★ '+ix.filter(n=>save.d[gi+'-'+n]).length+'/'+ix.length,color:PAL[(i*5+gi)%PAL.length],kind:'subj',i}));
 return this.ix.map((n,k)=>{const d=!!save.d[gi+'-'+n];return{label:'LEVEL '+(k+1),icon:'n:'+(k+1),sub:d?'SELESAI ✓':'',color:d?'#2fcf6e':PAL[(k*7+gi)%PAL.length],kind:'level',i:k,n,done:d}})};
function totalDone(){let t=0;try{for(let i=0;i<GN.length;i++)t+=doneCount(i)}catch(e){}return t}
function geo(){const cw=cv.width,ch=cv.height,u=ch/450,s=Math.min(ch*.235,cw*.24),cg=ch*.045,rg=ch*.04,y0=ch*.29,items=NAV.items(),cols=Math.ceil(items.length/2),cwid=cols*(s+cg)-cg,fit=cwid<=cw*.9,pad=fit?(cw-cwid)/2:cw*.07,max=fit?0:cwid+pad*2-cw;return{cw,ch,u,s,cg,rg,y0,items,cols,cwid,pad,max,fit}}
function elastic(t){if(t<=0)return 0;if(t>=1)return 1;const c=1.70158;return 1+(c+1)*Math.pow(t-1,3)+c*Math.pow(t-1,2)}
function rrect(x,y,w,h,r){g.beginPath();g.roundRect(x,y,w,h,r)}
const hx=c=>{const m=/^#([0-9a-f]{6})/i.exec(c||'');return m?[parseInt(m[1].slice(0,2),16),parseInt(m[1].slice(2,4),16),parseInt(m[1].slice(4,6),16)]:[90,140,220]};
const mixc=(c,t,a)=>{const v=hx(c);return'rgb('+v.map(n=>Math.round(n+(t-n)*a)).join(',')+')'};
function tileBlob(s){g.beginPath();const n=12,pts=[];for(let i=0;i<n;i++){const a=-Math.PI/2+i*Math.PI*2/n,rad=s*.49*(1+.025*Math.sin(i*4.7));pts.push([s/2+Math.cos(a)*rad,s/2+Math.sin(a)*rad])}g.moveTo(pts[0][0],pts[0][1]);for(let i=0;i<n;i++){const a=pts[i],b=pts[(i+1)%n];g.quadraticCurveTo((a[0]+b[0])/2+Math.sin(i*8)*s*.008,(a[1]+b[1])/2+Math.cos(i*5)*s*.008,b[0],b[1])}g.closePath()}
function drawTile(x,y,s,it,k,press,bob){g.save();g.translate(x+s/2,y+s/2);g.scale(k*(press?.95:1),k*(press?.95:1));g.translate(-s/2,-s/2);
 tileBlob(s);g.fillStyle='rgba(75,52,35,.18)';g.save();g.translate(0,s*.035);g.fill();g.restore();g.fillStyle=it.color;g.fill();g.lineJoin='round';g.lineWidth=s*.027;g.strokeStyle='#554537';g.stroke();g.save();tileBlob(s);g.clip();
 const wash=g.createLinearGradient(0,0,s,s);wash.addColorStop(0,'rgba(255,255,255,.24)');wash.addColorStop(1,'rgba(40,35,30,.10)');g.fillStyle=wash;g.fillRect(0,0,s,s);
 if(it.gray)g.globalAlpha=.48;
 art(it.icon,-s*.025,-s*.045+(bob||0),s*1.05,s*.79,0);g.globalAlpha=1;g.restore();
 const bh=s*.265,by=s*.675;rrect(s*.09,by,s*.82,bh,bh*.3);g.fillStyle='#f4e6c9';g.fill();g.lineWidth=Math.max(1.5,s*.012);g.strokeStyle='#695640';g.stroke();
 let z=s*.112;g.font='700 '+z+'px '+FONT;const nm=String(it.label||'').toUpperCase();while(z>8&&g.measureText(nm).width>s*.72){z--;g.font='700 '+z+'px '+FONT}
 g.textAlign='center';g.textBaseline='middle';g.fillStyle='#433b35';g.fillText(nm,s/2,by+bh*(it.sub?.38:.54));
 if(it.sub){g.font='600 '+s*.071+'px '+FONT;g.fillStyle=it.done||it.sub==='DAPAT!'?'#39724f':'#76654f';g.fillText(it.sub,s/2,by+bh*.77)}
 g.restore()}
function pill(x,y,w,h,icon,txt,right){rrect(x,y,w,h,h/2);g.fillStyle='#f3e5c6';g.fill();g.lineWidth=Math.max(1.5,h*.035);g.strokeStyle='#6e5a3e';g.stroke();g.font='700 '+h*.58+'px '+FONT;g.textAlign='right';g.textBaseline='middle';g.fillStyle='#455043';g.fillText(txt,x+w-h*1.0,y+h*.54);flat(icon===12?'cup':'star',x+w-h*.5,y+h/2,h*1.05)}
function tabBtn(x,y,w,h,icon,on){g.save();g.translate(x+w/2,y+h/2);g.beginPath();g.ellipse(0,2,h*.37,h*.43,0,0,7);g.fillStyle=on?'#f3e5c6':'rgba(243,229,198,.52)';g.fill();g.lineWidth=Math.max(1.5,h*.025);g.strokeStyle=on?'#746044':'rgba(116,96,68,.55)';g.stroke();g.globalAlpha=on?1:.72;g.drawImage(spr(icon),-h*.34,-h*.34,h*.68,h*.68);g.restore()}
function homeBtn(x,y,d,back,pr){g.save();g.translate(x,y);g.scale(pr?.92:1,pr?.92:1);g.beginPath();g.arc(0,d*.05,d/2,0,7);g.fillStyle='rgba(61,48,31,.20)';g.fill();g.beginPath();g.arc(0,0,d/2,0,7);g.fillStyle='#f3e5c6';g.fill();g.lineWidth=d*.07;g.strokeStyle='#65583f';g.stroke();g.fillStyle='#6c866b';g.strokeStyle='#65583f';g.lineJoin='round';g.lineWidth=d*.05;g.beginPath();
 if(back){g.moveTo(d*.14,-d*.2);g.lineTo(-d*.14,0);g.lineTo(d*.14,d*.2);g.closePath();g.fill();g.stroke()}else{g.moveTo(0,-d*.24);g.lineTo(d*.26,0);g.lineTo(d*.16,0);g.lineTo(d*.16,d*.2);g.lineTo(-d*.16,d*.2);g.lineTo(-d*.16,0);g.lineTo(-d*.26,0);g.closePath();g.fill();g.stroke()}g.restore()}
function rects(G){const hx=G.cw/2,ty=G.ch*.125,th=G.ch*.105,tw=th*1.9,tx0=G.cw*.07;return{tabs:[{x:tx0,y:ty,w:tw,h:th},{x:tx0+tw+G.ch*.01,y:ty,w:tw,h:th}],home:{x:hx,y:G.ch*.915,d:G.ch*.115}}}
function tileAt(G,px,py){const m=NV.tab===1?0:0;for(let i=0;i<G.items.length;i++){const c=(i/2)|0,r=i%2,x=G.pad+c*(G.s+G.cg)-NV.sx,y=G.y0+r*(G.s+G.rg);if(px>x&&px<x+G.s&&py>y&&py<y+G.s)return i}return -1}
function navDraw(){const G=geo(),now=performance.now(),dt=Math.min(.05,(now-NV.lt)/1000);NV.lt=now;
 const key=NAV.st+'|'+gi+'|'+NAV.sel+'|'+NV.tab;if(key!==NV.key){NV.key=key;NV.t0=now;NV.sx=0;NV.vx=0}
 if(!NV.dn){NV.sx+=NV.vx*dt;NV.vx*=Math.pow(.02,dt);if(NV.sx<0){NV.vx*=.8;NV.sx*=Math.pow(.001,dt)}else if(NV.sx>G.max){NV.vx*=.8;NV.sx=G.max+(NV.sx-G.max)*Math.pow(.001,dt)}}
 g.save();g.setTransform(1,0,0,1,0,0);const{cw,ch,u}=G,R=rects(G);
 // HUD
 const ph=ch*.07,pw=ch*.3,py=ch*.035;
 const med=[10,25,50,100,200,300,500,800,1000,1400].filter(m=>totalDone()>=m).length;pill(cw-cw*.07-pw,py,pw,ph,12,med+'/10',1);
 const head=NAV.st===0||NV.tab===1?'EDUCATCHGAMES':NAV.st===1?String(GN[gi]||'').toUpperCase():String((NAV.sj[NAV.sel]||[''])[0]).toUpperCase();
 const tmax=Math.max(cw*.3,2*(cw*.5-cw*.07-pw-cw*.012));let tz=ch*.06;g.font='900 '+tz+'px '+FONT;while(tz>10&&g.measureText(head).width>tmax){tz--;g.font='900 '+tz+'px '+FONT}
 g.textAlign='center';g.textBaseline='middle';g.fillStyle='#35483c';g.fillText(head,cw/2,ch*.07);
 g.font='600 '+ch*.033+'px '+FONT;g.fillStyle='#756950';g.fillText(NV.tab===1?'PENCAPAIAN':NAV.st===0?'PILIH KELAS':NAV.st===1?'PILIH MATA PELAJARAN':'PILIH LEVEL',cw/2,ch*.135);
 // tab + pita gelap
 
 R.tabs.forEach((t,i)=>tabBtn(t.x,t.y,t.w,t.h,i?12:13,NV.tab===i));
 // tile
 g.save();g.beginPath();g.rect(0,ch*.262,cw,ch*.62);g.clip();
 G.items.forEach((it,i)=>{const c=(i/2)|0,r=i%2,x=G.pad+c*(G.s+G.cg)-NV.sx;if(x>cw||x+G.s<0)return;const y=G.y0+r*(G.s+G.rg),k=elastic((now-NV.t0)/1000*2.6-i*.09),bob=Math.sin(now/420+i)*G.s*.012;if(k>0)drawTile(x,y,G.s,it,k,NV.pr===i&&!NV.mv,bob)});
 g.restore();
 // panah/indikator scroll
 if(!G.fit){const bw=cw*.3,bx=(cw-bw)/2,by=ch*.835;rrect(bx,by,bw,ch*.012,ch*.006);g.fillStyle='rgba(60,100,170,.16)';g.fill();const tw=bw*cw/(G.cwid+G.pad*2);rrect(bx+(bw-tw)*Math.max(0,Math.min(1,NV.sx/G.max)),by,tw,ch*.012,ch*.006);g.fillStyle='#7d97c4';g.fill()}
 homeBtn(R.home.x,R.home.y,R.home.d,NAV.st>0&&NV.tab===0,NV.pr===-2&&!NV.mv);
 g.restore()}
NAV.draw=function(){};
const pxp=e=>{const k=cv.width/innerWidth;return{x:e.clientX*k,y:e.clientY*k}};
NAV.down=function(e){if(cur!=='nav')return 0;const p=pxp(e),G=geo(),R=rects(G);NV.dn={x:p.x,sx:NV.sx,t:performance.now(),lx:p.x,lt:performance.now()};NV.mv=0;NV.vx=0;
 NV.pr=Math.hypot(p.x-R.home.x,p.y-R.home.y)<R.home.d/2+6?-2:tileAt(G,p.x,p.y);return 1};
NAV.move=function(e){if(cur!=='nav')return 0;if(!NV.dn)return 1;const p=pxp(e),G=geo();const dx=p.x-NV.dn.x;if(Math.abs(dx)>G.ch*.02)NV.mv=1;if(NV.mv&&!G.fit){let v=NV.dn.sx-dx;if(v<0)v*=.35;if(v>G.max)v=G.max+(v-G.max)*.35;NV.sx=v;const n=performance.now(),d=(n-NV.dn.lt)/1000;if(d>0){NV.vx=-(p.x-NV.dn.lx)/d*.6;NV.dn.lx=p.x;NV.dn.lt=n}}return 1};
NAV.up=function(e){if(cur!=='nav')return 0;const p=pxp(e),G=geo(),R=rects(G),moved=NV.mv;NV.dn=null;const pr=NV.pr;NV.pr=-1;if(moved)return 1;
 for(let i=0;i<2;i++){const t=R.tabs[i];if(p.x>t.x&&p.x<t.x+t.w&&p.y>t.y&&p.y<t.y+t.h){NV.tab=i;plop();return 1}}
 if(pr===-2&&Math.hypot(p.x-R.home.x,p.y-R.home.y)<R.home.d/2+10){plop();if(NV.tab===1)NV.tab=0;else if(NAV.st>0){NAV.st--;NAV.pg=0}return 1}
 const i=tileAt(G,p.x,p.y);if(i>=0&&i===pr){const it=G.items[i];plop();if(it.kind==='grade'){gi=it.i;NAV.subj();NAV.st=1}else if(it.kind==='subj'){NAV.sel=it.i;NAV.ix=NAV.sj[it.i][1];NAV.st=2}else if(it.kind==='level'){li=it.n;cur='play';startLevel()}}return 1};
addEventListener('wheel',e=>{if(cur==='nav'){const G=geo();NV.sx=Math.max(0,Math.min(G.max,NV.sx+(e.deltaX||e.deltaY)))}},{passive:true});
// gambar menu SETELAH frame dasar (di luar clip stage)
{const f0=frame;frame=function(t){f0(t);if(cur==='nav'){try{navDraw()}catch(e){console.error(e)}}}}
// ===== V41: navigasi web yang lebih tenang, angka level tanpa kartu =====
NAV.items=function(){
 if(NV.tab===1){const tot=totalDone();return [10,25,50,100,200,300,500,800,1000,1400].map((m,i)=>({label:m+' LEVEL',icon:'cup',sub:tot>=m?'DIDAPAT':tot+'/'+m,color:tot>=m?PAL[i%12]:'#738071',kind:'medal',gray:tot<m}))}
 if(this.st===0)return GN.map((n,i)=>({label:n,icon:GI[i%GI.length],sub:'★ '+doneCount(i),color:PAL[i%PAL.length],kind:'grade',i}));
 if(this.st===1)return this.sj.map(([s,ix],i)=>({label:s,icon:subjIcon(s),sub:ix.filter(n=>save.d[gi+'-'+n]).length+'/'+ix.length+' selesai',color:PAL[(i*5+gi)%PAL.length],kind:'subj',i}));
 return this.ix.map((n,k)=>{const d=!!save.d[gi+'-'+n];return{label:String(k+1).padStart(2,'0'),sub:d?'✓':'',color:d?'#638b69':'#4e5148',kind:'level',i:k,n,done:d}})
};
const geoBase=geo;
geo=function(){
 const G=geoBase();
 if(NAV.st!==2||NV.tab!==0)return G;
 const cw=cv.width,ch=cv.height,pad=cw*.045,cols=Math.max(3,Math.min(12,Math.floor(cw/92))),cellW=(cw-pad*2)/cols,cellH=Math.max(54,Math.min(66,ch*.082)),levelY0=ch*.235,bottom=ch*.875,rows=Math.ceil(G.items.length/cols),maxY=Math.max(0,levelY0+rows*cellH-bottom);
 return{...G,levelMode:true,levelCols:cols,cellW,cellH,levelY0,bottom,rows,maxY,levelPad:pad}
};
drawTile=function(x,y,s,it,k,press,bob){
 g.save();g.translate(x+s/2,y+s/2);g.scale(k*(press?.97:1),k*(press?.97:1));g.translate(-s/2,-s/2);
 const iconS=s*.59; if(it.gray)g.globalAlpha=.58;
 art(it.icon,(s-iconS)/2,y*0+s*.03+(bob||0),iconS,iconS*.9,0);g.globalAlpha=1;
 let z=Math.max(10,s*.105);g.font='650 '+z+'px '+FONT;g.textAlign='center';g.textBaseline='middle';g.fillStyle='#3f4941';
 const label=String(it.label||'').toUpperCase();while(z>9&&g.measureText(label).width>s*.96){z--;g.font='650 '+z+'px '+FONT}g.fillText(label,s/2,s*.72);
 if(it.sub){g.font='500 '+Math.max(9,s*.068)+'px '+FONT;g.fillStyle=it.kind==='medal'&&it.sub==='DIDAPAT'?'#638b69':'#77766b';g.fillText(it.sub,s/2,s*.88)}
 if(press){g.strokeStyle='rgba(94,125,98,.72)';g.lineWidth=1.5;g.beginPath();g.moveTo(s*.34,s*.97);g.lineTo(s*.66,s*.97);g.stroke()}
 g.restore()
};
pill=function(x,y,w,h,icon,text){g.save();g.font='650 '+Math.max(12,Math.min(17,h*.48))+'px '+FONT;g.textAlign='right';g.textBaseline='middle';g.fillStyle='#625b4b';g.fillText('★ '+text,x+w,y+h*.52);g.restore()};
tabBtn=function(x,y,w,h,icon,on){const d=Math.min(w,h)*.62;g.save();g.globalAlpha=on?1:.55;g.drawImage(spr(icon),x+(w-d)/2,y+(h-d)/2,d,d);if(on){g.strokeStyle='#758c70';g.lineWidth=2;g.beginPath();g.moveTo(x+w*.34,y+h*.91);g.lineTo(x+w*.66,y+h*.91);g.stroke()}g.restore()};
homeBtn=function(x,y,d,back,pr){g.save();g.globalAlpha=pr?.62:1;g.fillStyle='#586a5d';g.font='500 '+Math.min(32,d*.55)+'px system-ui,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(back?'‹':'⌂',x,y);g.restore()};
tileAt=function(G,px,py){
 if(G.levelMode){if(py<G.levelY0||py>G.bottom)return-1;const col=Math.floor((px-G.levelPad)/G.cellW),row=Math.floor((py-G.levelY0+NV.sy)/G.cellH),i=row*G.levelCols+col;return col>=0&&col<G.levelCols&&i>=0&&i<G.items.length?i:-1}
 for(let i=0;i<G.items.length;i++){const c=(i/2)|0,r=i%2,x=G.pad+c*(G.s+G.cg)-NV.sx,y=G.y0+r*(G.s+G.rg);if(px>x&&px<x+G.s&&py>y&&py<y+G.s)return i}return-1
};
navDraw=function(){
 const G=geo(),now=performance.now(),dt=Math.min(.05,(now-(NV.lt||now))/1000);NV.lt=now;
 const key=NAV.st+'|'+gi+'|'+NAV.sel+'|'+NV.tab;if(key!==NV.key){NV.key=key;NV.t0=now;NV.sx=0;NV.sy=0;NV.vx=0}
 if(!G.levelMode&&!NV.dn){NV.sx+=NV.vx*dt;NV.vx*=Math.pow(.02,dt);if(NV.sx<0){NV.vx*=.8;NV.sx*=Math.pow(.001,dt)}else if(NV.sx>G.max){NV.vx*=.8;NV.sx=G.max+(NV.sx-G.max)*Math.pow(.001,dt)}}
 const R=rects(G),{cw,ch}=G;g.save();g.setTransform(1,0,0,1,0,0);
 pill(cw-cw*.07-ch*.3,ch*.035,ch*.3,ch*.07,12,Math.max(0,[10,25,50,100,200,300,500,800,1000,1400].filter(m=>totalDone()>=m).length)+'/10');
 const head=NAV.st===0||NV.tab===1?'EDUCATCHGAMES':NAV.st===1?String(GN[gi]||''):String((NAV.sj[NAV.sel]||[''])[0]||'');
 const tmax=Math.max(cw*.32,2*(cw*.5-cw*.07-ch*.3-ch*.012));let tz=Math.min(ch*.06,38);g.font='650 '+tz+'px '+FONT;while(tz>12&&g.measureText(head).width>tmax){tz--;g.font='650 '+tz+'px '+FONT}
 g.textAlign='center';g.textBaseline='middle';g.fillStyle='#35483c';g.fillText(head,cw/2,ch*.07);
 g.font='500 '+Math.max(12,ch*.033)+'px '+FONT;g.fillStyle='#756950';g.fillText(NV.tab===1?'PENCAPAIAN':NAV.st===0?'PILIH KELAS':NAV.st===1?'PILIH MATA PELAJARAN':'PILIH LEVEL',cw/2,ch*.135);
 R.tabs.forEach((t,i)=>tabBtn(t.x,t.y,t.w,t.h,i?12:13,NV.tab===i));
 if(G.levelMode){
  g.save();g.beginPath();g.rect(0,ch*.215,cw,ch*.675);g.clip();
  const first=Math.max(0,Math.floor(NV.sy/G.cellH)*G.levelCols),last=Math.min(G.items.length,Math.ceil((NV.sy+ch*.68)/G.cellH)*G.levelCols);
  for(let i=first;i<last;i++){const col=i%G.levelCols,row=Math.floor(i/G.levelCols),x=G.levelPad+col*G.cellW+G.cellW/2,y=G.levelY0+row*G.cellH-NV.sy+G.cellH*.43,it=G.items[i];
   g.textAlign='center';g.textBaseline='middle';g.font='650 '+Math.min(25,G.cellH*.38)+'px '+FONT;g.fillStyle=it.done?'#618469':'#414c43';g.fillText(it.label,x,y);
   if(it.done){g.font='600 '+Math.max(10,G.cellH*.18)+'px '+FONT;g.fillStyle='#76927a';g.fillText('✓',x,y+G.cellH*.25)}
   if(NV.pr===i&&!NV.mv){g.strokeStyle='#b88751';g.lineWidth=2;g.beginPath();g.moveTo(x-10,y+G.cellH*.33);g.lineTo(x+10,y+G.cellH*.33);g.stroke()}
  }g.restore();
  if(G.maxY>0){const bx=cw*.94,by=ch*.235,bh=ch*.64;g.strokeStyle='rgba(85,92,78,.18)';g.lineWidth=1.5;g.beginPath();g.moveTo(bx,by);g.lineTo(bx,by+bh);g.stroke();const th=Math.max(26,bh*bh/(bh+G.maxY)),ty=by+(bh-th)*(NV.sy/G.maxY);g.strokeStyle='#84937c';g.lineWidth=2.5;g.beginPath();g.moveTo(bx,ty);g.lineTo(bx,ty+th);g.stroke()}
 }else{
  g.save();g.beginPath();g.rect(0,ch*.262,cw,ch*.62);g.clip();
  G.items.forEach((it,i)=>{const col=(i/2)|0,row=i%2,x=G.pad+col*(G.s+G.cg)-NV.sx;if(x>cw||x+G.s<0)return;const y=G.y0+row*(G.s+G.rg),k=elastic((now-NV.t0)/1000*2-i*.06),bob=Math.sin(now/520+i)*G.s*.008;if(k>0)drawTile(x,y,G.s,it,k,NV.pr===i&&!NV.mv,bob)});g.restore();
  if(!G.fit){const bw=cw*.3,bx=(cw-bw)/2,by=ch*.835,tw=bw*cw/(G.cwid+G.pad*2),tx0=bx+(bw-tw)*Math.max(0,Math.min(1,NV.sx/G.max));g.strokeStyle='rgba(60,80,70,.18)';g.lineWidth=1.5;g.beginPath();g.moveTo(bx,by);g.lineTo(bx+bw,by);g.stroke();g.strokeStyle='#87977d';g.lineWidth=2.5;g.beginPath();g.moveTo(tx0,by);g.lineTo(tx0+tw,by);g.stroke()}
 }
 homeBtn(R.home.x,R.home.y,R.home.d,NAV.st>0&&NV.tab===0,NV.pr===-2&&!NV.mv);g.restore()
};
NAV.down=function(e){if(cur!=='nav')return 0;const p=pxp(e),G=geo(),R=rects(G);NV.dn={x:p.x,y:p.y,sx:NV.sx,sy:NV.sy,lx:p.x,lt:performance.now()};NV.mv=0;NV.vx=0;NV.pr=Math.hypot(p.x-R.home.x,p.y-R.home.y)<R.home.d/2+8?-2:tileAt(G,p.x,p.y);return 1};
NAV.move=function(e){if(cur!=='nav')return 0;if(!NV.dn)return 1;const p=pxp(e),G=geo(),delta=G.levelMode?p.y-NV.dn.y:p.x-NV.dn.x;if(Math.abs(delta)>G.ch*.018)NV.mv=1;if(NV.mv){if(G.levelMode&&G.maxY>0)NV.sy=Math.max(0,Math.min(G.maxY,NV.dn.sy-delta));else if(!G.levelMode&&!G.fit){let v=NV.dn.sx-delta;if(v<0)v*=.35;if(v>G.max)v=G.max+(v-G.max)*.35;NV.sx=v;const n=performance.now(),d=(n-NV.dn.lt)/1000;if(d>0){NV.vx=-(p.x-NV.dn.lx)/d*.6;NV.dn.lx=p.x;NV.dn.lt=n}}}return 1};
NAV.up=function(e){if(cur!=='nav')return 0;const p=pxp(e),G=geo(),R=rects(G),moved=NV.mv,pr=NV.pr;NV.dn=null;NV.pr=-1;if(moved)return 1;for(let i=0;i<2;i++){const t=R.tabs[i];if(p.x>t.x&&p.x<t.x+t.w&&p.y>t.y&&p.y<t.y+t.h){NV.tab=i;plop();return 1}}if(pr===-2&&Math.hypot(p.x-R.home.x,p.y-R.home.y)<R.home.d/2+12){plop();if(NV.tab===1)NV.tab=0;else if(NAV.st>0){NAV.st--;NAV.pg=0}return 1}const i=tileAt(G,p.x,p.y);if(i>=0&&i===pr){const it=G.items[i];plop();if(it.kind==='grade'){gi=it.i;NAV.subj();NAV.st=1}else if(it.kind==='subj'){NAV.sel=it.i;NAV.ix=NAV.sj[it.i][1];NAV.st=2}else if(it.kind==='level'){li=it.n;cur='play';startLevel()}}return 1};
addEventListener('wheel',e=>{if(cur==='nav'&&NAV.st===2&&NV.tab===0){const G=geo();NV.sy=Math.max(0,Math.min(G.maxY,NV.sy+(e.deltaY||e.deltaX)))}},{passive:true});

})();
