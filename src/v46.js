// ===== v46: HUD bermain gaya MOBILE GAME (tombol kembali bulat 3D, badge level, pill bintang, kartu misi/petunjuk) =====
(()=>{
 const F='"Trebuchet MS",system-ui,Arial,sans-serif',OUT='#2b1d12';
 const H46={pr:0,t:0};
 const geoH=()=>{const cw=cv.width,ch=cv.height,k=innerWidth?cw/innerWidth:1,sf=window.SAFE||{},u=Math.min(ch,cw*.6),d=Math.min(u*.22,Math.max(u*.115,58*k)),m=u*.025;return{cw,ch,u,d,k,bx:(sf.l||0)*k+m+d/2,by:(sf.t||0)*k+m+d/2+u*.005}};
 const wrapW=(s,maxW)=>{const w=String(s||'').split(/\s+/),out=[];let l='';for(const t of w){const n=l?l+' '+t:t;if(g.measureText(n).width>maxW&&l){out.push(l);l=t}else l=n}if(l)out.push(l);return out};
 function card(x,y,w,h,head,col,body,small){const hh=Math.min(h*.2,cv.height*.075);
  let fs0=Math.max(12,Math.min(24,w/11)),ln=0;g.save();body.forEach((b,bi)=>{g.font=(bi===0?'700 ':'600 ')+fs0*(bi===0&&!small?1.05:.92)+'px '+F;ln+=wrapW(b,w*.84).length});g.restore();
  const hh2=Math.min(h,Math.max(hh+fs0*2.2,hh+ln*fs0*1.3+fs0*1.5));B3(x,y,w,hh2,hh*.55,'#fff6e2',false);
  const tw=Math.min(w*.8,hh*3.2);B3(x+w/2-tw/2,y-hh*.35,tw,hh*.85,hh*.42,col,false);OTX(head,x+w/2,y+hh*.06,hh*.5);
  let fs=Math.max(12,Math.min(24,w/11));g.save();g.textAlign='center';g.textBaseline='middle';
  let yy=y+hh+fs*1.1;body.forEach((b,bi)=>{g.font=(bi===0?'700 ':'600 ')+fs*(bi===0&&!small?1.05:.92)+'px '+F;g.fillStyle=bi===0?'#4a3420':'#7a5c3a';wrapW(b,w*.84).forEach(r=>{if(yy<y+h-fs*.4)g.fillText(r,x+w/2,yy);yy+=fs*1.25});yy+=fs*.5});g.restore()}
 sidePanels=function(){return}; // v58_theme: kartu sisi dihapus di sumber (dulu MISI/PETUNJUK)
 function hud(){if(cur!=='play'||!L)return;const G=geoH(),now=performance.now();g.save();g.setTransform(1,0,0,1,0,0);
  const pr=H46.pr&&now-H46.t<160;CIRCBTN(G.bx,G.by,G.d,'#ff6b4a',pr,'back');
  const ix=(NAV.ix||[]),k=ix.indexOf(li),tot=ix.length||1,dn=ix.filter(n=>save.d[gi+'-'+n]).length;
  const lh=G.d*.62,lw=G.d*2.15,lx=G.bx+G.d*.62,ly=G.by-lh/2;B3(lx,ly,lw,lh,lh/2,'#ffffff',false,0);g.fillStyle='#2B2D42';{const lt='LEVEL '+(k>=0?k+1:li+1);let lfs=Math.round(lh*.42);g.font='600 '+lfs+'px FredokaK,Trebuchet MS,sans-serif';const lwid=g.measureText(lt).width,maxTw=lw*.78;if(lwid>maxTw){lfs=Math.max(8,Math.floor(lfs*maxTw/lwid));g.font='600 '+lfs+'px FredokaK,Trebuchet MS,sans-serif'}g.textAlign='center';g.textBaseline='middle';g.fillText(lt,lx+lw/2,ly+lh*.5)}
  const ph=G.d*.6,pw=G.d*1.55,px=G.cw-pw-G.d*.35,py=G.by-ph/2;PILLHUD(px,py,pw,ph,'star',''+dn);
  g.restore()}
 {const f0=frame;frame=function(t){f0(t);try{hud()}catch(e){console.error('v46 hud',e)}}}
 cv.addEventListener('pointerdown',e=>{if(cur!=='play')return;const G=geoH(),k=cv.width/innerWidth,x=e.clientX*k,y=e.clientY*k;
  if(Math.hypot(x-G.bx,y-G.by)<G.d*.62){e.stopImmediatePropagation();H46.pr=1;H46.t=performance.now();try{plop()}catch(_){}setTimeout(()=>{H46.pr=0;if(cur==='play')NAV.back()},140)}},{capture:true});
})();
// ===== v46: layar MENANG gaya mobile game (panel, pita, 3 bintang meletup, tombol LANJUT 3D) =====
(()=>{
 const F='"Trebuchet MS",system-ui,Arial,sans-serif';
 const eo=u=>{u=Math.max(0,Math.min(1,u));const c1=1.7,c3=c1+1;return 1+c3*Math.pow(u-1,3)+c1*Math.pow(u-1,2)};
 function winUI(){if(cur!=='play'||!done)return;const cw=cv.width,ch=cv.height,u=Math.min(ch,cw*.62),t=winT,now=performance.now();
  g.save();g.setTransform(1,0,0,1,0,0);
  g.fillStyle='rgba(40,26,12,'+Math.min(.10,t*1.6)+')';g.fillRect(0,0,cw,ch); // bg tetap terlihat di balik HEBAT!
  const k=eo(t*2.6),pw=u*.88,ph=u*.66,px=cw/2-pw/2,py=ch*.56-ph/2;
  g.translate(cw/2,ch*.56);g.scale(k,k);g.translate(-cw/2,-ch*.56);
  // sinar berputar
  g.save();g.translate(cw/2,py+ph*.12);g.rotate(now/2600);g.globalAlpha=.22;for(let i=0;i<12;i++){g.rotate(Math.PI/6);g.beginPath();g.moveTo(0,0);g.lineTo(-u*.06,-u*.7);g.lineTo(u*.06,-u*.7);g.closePath();g.fillStyle='#fff2b0';g.fill()}g.restore();
  // confetti jatuh ala referensi
   {const CC=['#FF6B81','#FFD23F','#3FC455','#3AA6FF','#9A4BD8','#FF9A1F'];for(let i=0;i<40;i++){const sp=55+(i%5)*22,yy=((i*173+t*sp)%(ch+40))-20,xx=((i*247)%Math.round(cw))+Math.sin(now/700+i)*10;g.save();g.globalAlpha=Math.min(1,t*2);g.translate(xx,yy);g.rotate(now/300+i*1.7);g.fillStyle=CC[i%6];g.fillRect(-5,-3,10,6);g.restore()}}
   // ala referensi: TANPA panel/pita — HEBAT! kuning besar + bayangan flat gelap di bawahnya
  g.save();g.textAlign='center';g.textBaseline='middle';
  g.font='800 '+Math.round(u*.145)+'px "FredokaK","Trebuchet MS",sans-serif';
  g.fillStyle='#E89B0C';g.fillText('HEBAT!',cw/2+u*.008,py+ph*.17+u*.012);
  g.fillStyle='#FFC93F';g.fillText('HEBAT!',cw/2,py+ph*.17);
  g.restore();
  // bintang
  [-1,0,1].forEach((s,i)=>{const st=eo((t-.25-i*.18)*3.2);if(st<=0)return;const r=u*(s?.085:.11),x=cw/2+s*u*.2,y=py+ph*.44-(s?0:u*.04);g.save();g.translate(x,y);g.scale(st,st);g.rotate(s*.18+(1-Math.min(1,(t-.25-i*.18)*3.2))*1.5);STAR46(0,0,r,true);g.restore()});
  // teks
  g.save();g.textAlign='center';g.textBaseline='middle';
  g.font='600 '+u*.042+'px '+F;g.fillStyle='#ffffff';g.fillText(String((L&&L.t)||''),cw/2+1.5,py+ph*.60+1.5);
  g.fillStyle='#2B2D42';g.fillText(String((L&&L.t)||''),cw/2,py+ph*.60);g.restore();
  // tombol
  const nw=pw*.42,nh=u*.115,gap=nh*.35,grpW=nw+nh+gap,nx=cw/2-grpW/2+nh+gap,ny=py+ph*.74,pul=1+Math.sin(now/220)*.03;
  const rcx=cw/2-grpW/2+nh/2,rcy=ny+nh/2;
  g.save();g.translate(cw/2,ny+nh/2);g.scale(pul,pul);g.translate(-cw/2,-(ny+nh/2));
  // replay: lingkaran putih + panah melingkar (ala referensi)
  g.fillStyle='rgba(0,0,0,.14)';g.beginPath();g.arc(rcx,rcy+4,nh/2,0,7);g.fill();
  g.fillStyle='#ffffff';g.beginPath();g.arc(rcx,rcy,nh/2,0,7);g.fill();
  g.strokeStyle='#2B2D42';g.lineWidth=Math.max(2.5,nh*.07);g.lineCap='round';
  g.beginPath();g.arc(rcx,rcy,nh*.28,-.6,3.6);g.stroke();
  g.fillStyle='#2B2D42';g.beginPath();const aa=-.6;g.moveTo(rcx+Math.cos(aa)*nh*.28,rcy+Math.sin(aa)*nh*.28);g.lineTo(rcx+Math.cos(aa)*nh*.28+nh*.22,rcy+Math.sin(aa)*nh*.28-nh*.02);g.lineTo(rcx+Math.cos(aa)*nh*.28+nh*.02,rcy+Math.sin(aa)*nh*.28+nh*.2);g.closePath();g.fill();
  window.__winReplay={x:rcx,y:rcy,r:nh*.62};
  // LANJUT: pill oranye teks putih polos (tanpa OTX/outline)
  g.fillStyle='rgba(0,0,0,.14)';g.beginPath();g.roundRect(nx,ny+4,nw,nh,nh/2);g.fill();
  g.fillStyle='#FFCE32';g.beginPath();g.roundRect(nx,ny,nw,nh,nh/2);g.fill();
  g.font='700 '+Math.round(nh*.46)+'px "FredokaK","Trebuchet MS",sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillStyle='#2B2D42';
  g.fillText('LANJUT',nx+nw/2-nh*.3,ny+nh/2+1);
  g.fillStyle='#2B2D42';g.beginPath();g.moveTo(nx+nw-nh*.95,ny+nh*.36);g.lineTo(nx+nw-nh*.95,ny+nh*.64);g.lineTo(nx+nw-nh*.55,ny+nh/2);g.closePath();g.fill();
  g.restore();
  g.restore()}
 {const f0=frame;frame=function(t){f0(t);try{winUI()}catch(e){console.error('v46 win',e)}}}
 // tombol replay popup menang: tap lingkaran -> ulangi level ini (bukan lanjut)
 cv.addEventListener('pointerdown',e=>{if(cur!=='play'||!done||!window.__winReplay)return;const k=cv.width/innerWidth,x=e.clientX*k,y=e.clientY*k,R=window.__winReplay;
  if(Math.hypot(x-R.x,y-R.y)<R.r){e.stopImmediatePropagation();e.preventDefault();try{done=false;startLevel()}catch(err){}}},{capture:true});
})();
