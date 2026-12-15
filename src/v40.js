// ===== v40: art direction ilustratif lintas pelajaran; lapisan presentasi saja =====
(()=>{
 const THEMES={
  atlas:{base:'#e8ddc5',light:'#f6eedb',edge:'#cbb998',ink:'#65583f',accent:'#b87b50'},
  biology:{base:'#d9dfc6',light:'#f1ecd9',edge:'#8b9a72',ink:'#495d45',accent:'#c77d69'},
  chemistry:{base:'#ded9ca',light:'#f2ead9',edge:'#8e8c79',ink:'#554a59',accent:'#8b7190'},
  physics:{base:'#d4dfd8',light:'#f1ead7',edge:'#758d86',ink:'#405a56',accent:'#c28d45'},
  math:{base:'#e9dfc9',light:'#f8efd9',edge:'#bd9760',ink:'#625039',accent:'#d17c4b'},
  language:{base:'#e9d8c9',light:'#f7ebdb',edge:'#bb8e72',ink:'#634d42',accent:'#a86c59'},
  general:{base:'#dbe0d2',light:'#f2ecdb',edge:'#91a08b',ink:'#4f5f4e',accent:'#c08a54'}
 };
 let cache=null,cacheKey='',gesture=[];
 const hash=s=>{let h=2166136261;for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);return h>>>0};
 function currentTheme(){
  if(typeof cur==='undefined'||cur==='nav')return 'atlas';
  const q=((L&&[L.s,L.t,L.p,L.q,L.X&&L.X.n].join(' '))||'').toLowerCase();
  if(/biolog|katak|amfibi|ikan|burung|anatomi|organ|hewan|tumbuhan/.test(q))return 'biology';
  if(/kimia|campur warna|reaksi|larutan|asam|basa/.test(q))return 'chemistry';
  if(/fisika|listrik|rangkaian|gaya|gerak|energi|cahaya|magnet|bunyi/.test(q))return 'physics';
  if(/matematika|numerasi|geometri|pecahan|aljabar|neraca/.test(q))return 'math';
  if(/bahasa|english|inggris|kata|kalimat|membaca|literasi|story/.test(q))return 'language';
  return 'general';
 }
 function pathLeaf(c,x,y,s,flip=1){c.save();c.translate(x,y);c.scale(flip,1);c.beginPath();c.moveTo(-s*.48,s*.12);c.bezierCurveTo(-s*.45,-s*.43,s*.1,-s*.55,s*.48,-s*.12);c.bezierCurveTo(s*.4,s*.31,-s*.05,s*.5,-s*.48,s*.12);c.fillStyle='rgba(255,255,255,.32)';c.fill();c.stroke();c.beginPath();c.moveTo(-s*.4,s*.1);c.quadraticCurveTo(0,0,s*.4,-s*.11);c.stroke();for(let i=0;i<3;i++){c.beginPath();c.moveTo(-s*.08+i*s*.08,s*.02-i*s*.03);c.lineTo(-s*.17+i*s*.09,-s*.12-i*s*.02);c.stroke()}c.restore()}
 function flask(c,x,y,s,color){c.save();c.translate(x,y);c.strokeStyle=color;c.lineWidth=Math.max(2,s*.035);c.lineCap='round';c.lineJoin='round';c.beginPath();c.moveTo(-s*.11,-s*.4);c.lineTo(-s*.11,-s*.08);c.lineTo(-s*.35,s*.32);c.quadraticCurveTo(-s*.42,s*.48,-s*.22,s*.49);c.lineTo(s*.22,s*.49);c.quadraticCurveTo(s*.42,s*.48,s*.35,s*.32);c.lineTo(s*.11,-s*.08);c.lineTo(s*.11,-s*.4);c.moveTo(-s*.16,-s*.4);c.lineTo(s*.16,-s*.4);c.stroke();c.beginPath();c.moveTo(-s*.29,s*.22);c.quadraticCurveTo(0,s*.13,s*.29,s*.22);c.stroke();c.restore()}
 function orbit(c,x,y,s,color){c.save();c.translate(x,y);c.strokeStyle=color;c.lineWidth=Math.max(2,s*.025);c.beginPath();c.ellipse(0,0,s*.43,s*.17,-.55,0,Math.PI*2);c.stroke();c.beginPath();c.ellipse(0,0,s*.43,s*.17,.55,0,Math.PI*2);c.stroke();c.beginPath();c.arc(0,0,s*.08,0,Math.PI*2);c.fillStyle=color;c.fill();c.restore()}
 function book(c,x,y,s,color){c.save();c.translate(x,y);c.strokeStyle=color;c.lineWidth=Math.max(2,s*.03);c.lineJoin='round';c.beginPath();c.moveTo(-s*.46,-s*.25);c.quadraticCurveTo(-s*.12,-s*.37,0,-s*.2);c.quadraticCurveTo(s*.12,-s*.37,s*.46,-s*.25);c.lineTo(s*.46,s*.33);c.quadraticCurveTo(s*.1,s*.2,0,s*.35);c.quadraticCurveTo(-s*.1,s*.2,-s*.46,s*.33);c.closePath();c.fillStyle='rgba(255,255,255,.27)';c.fill();c.stroke();c.beginPath();c.moveTo(0,-s*.2);c.lineTo(0,s*.35);c.moveTo(-s*.35,-s*.1);c.lineTo(-s*.12,-s*.12);c.moveTo(s*.12,-s*.12);c.lineTo(s*.35,-s*.1);c.stroke();c.restore()}
 function ruler(c,x,y,s,color){c.save();c.translate(x,y);c.rotate(-.45);c.strokeStyle=color;c.lineWidth=Math.max(2,s*.04);c.beginPath();c.roundRect(-s*.34,-s*.09,s*.68,s*.18,s*.04);c.stroke();for(let i=-3;i<=3;i++){c.beginPath();c.moveTo(i*s*.08,-s*.08);c.lineTo(i*s*.08,(i%2?-.015:.045)*s);c.stroke()}c.restore()}
 function illustration(c,theme,w,h,ink,accent){const u=Math.min(w,h),a=(x,y,s,fn,col=ink)=>{c.save();c.globalAlpha=.19;c.strokeStyle=col;c.fillStyle=col;fn(c,x,y,s,col);c.restore()};
  if(theme==='biology'){a(w*.045,h*.23,u*.18,pathLeaf);a(w*.95,h*.19,u*.15,pathLeaf,accent);a(w*.94,h*.84,u*.13,pathLeaf);}
  else if(theme==='chemistry'){a(w*.05,h*.22,u*.17,(q,x,y,s)=>flask(q,x,y,s,ink));a(w*.95,h*.79,u*.14,(q,x,y,s)=>flask(q,x,y,s,accent));}
  else if(theme==='physics'){a(w*.95,h*.2,u*.17,(q,x,y,s)=>orbit(q,x,y,s,ink));a(w*.05,h*.82,u*.13,(q,x,y,s)=>{q.save();q.translate(x,y);q.strokeStyle=accent;q.lineWidth=4;q.beginPath();q.moveTo(-s*.2,-s*.43);q.lineTo(s*.03,-s*.06);q.lineTo(-s*.08,-s*.03);q.lineTo(s*.22,s*.4);q.lineTo(s*.07,s*.04);q.lineTo(s*.18,s*.01);q.stroke();q.restore()});}
  else if(theme==='math'){a(w*.95,h*.2,u*.15,(q,x,y,s)=>ruler(q,x,y,s,ink));a(w*.05,h*.8,u*.13,(q,x,y,s)=>{q.save();q.translate(x,y);q.strokeStyle=accent;q.lineWidth=3;q.beginPath();q.moveTo(-s*.34,s*.28);q.lineTo(0,-s*.3);q.lineTo(s*.34,s*.28);q.closePath();q.stroke();q.beginPath();q.arc(0,0,s*.27,-2.4,.55);q.stroke();q.restore()});}
  else if(theme==='language'){a(w*.05,h*.2,u*.18,(q,x,y,s)=>book(q,x,y,s,ink));a(w*.95,h*.83,u*.15,(q,x,y,s)=>ruler(q,x,y,s,accent));}
  else {a(w*.05,h*.19,u*.17,(q,x,y,s)=>book(q,x,y,s,ink));a(w*.95,h*.18,u*.13,(q,x,y,s)=>orbit(q,x,y,s,accent));a(w*.95,h*.83,u*.15,pathLeaf);}
 }
 function makeBackdrop(theme,w,h){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d'),p=THEMES[theme]||THEMES.general;let z=hash(theme+':grain')||1;const rand=()=>{z=(Math.imul(z,1664525)+1013904223)>>>0;return z/4294967296};
  const gr=x.createLinearGradient(0,0,w,h);gr.addColorStop(0,p.light);gr.addColorStop(.54,p.base);gr.addColorStop(1,p.edge);x.fillStyle=gr;x.fillRect(0,0,w,h);
  const glow=x.createRadialGradient(w*.5,h*.42,0,w*.5,h*.42,Math.max(w,h)*.68);glow.addColorStop(0,'rgba(255,252,238,.34)');glow.addColorStop(1,'rgba(78,63,43,.12)');x.fillStyle=glow;x.fillRect(0,0,w,h);
  // Paper fibres and pigment specks, seeded and nearly invisible rather than wallpaper.
  for(let i=0,n=Math.min(1900,Math.round(w*h/620));i<n;i++){const px=rand()*w,py=rand()*h,len=(3+rand()*14)*(w/1280);x.globalAlpha=.035+rand()*.035;x.strokeStyle=rand()<.55?'#fff':'#69563e';x.lineWidth=Math.max(.6,w/1500);x.beginPath();x.moveTo(px,py);x.lineTo(px+len,py+(rand()-.5)*len*.22);x.stroke()}
  x.globalAlpha=.1;x.strokeStyle=p.edge;x.lineWidth=Math.max(1,w/1000);x.beginPath();x.moveTo(w*.035,h*.1);x.quadraticCurveTo(w*.18,h*.075,w*.3,h*.1);x.moveTo(w*.7,h*.9);x.quadraticCurveTo(w*.86,h*.93,w*.965,h*.9);x.stroke();x.globalAlpha=1;
  illustration(x,theme,w,h,p.ink,p.accent);
  // Fine workbench rim, kept well outside the active center.
  x.globalAlpha=.25;x.strokeStyle=p.ink;x.lineWidth=Math.max(1,w/900);x.beginPath();x.moveTo(w*.015,h*.04);x.quadraticCurveTo(w*.02,h*.02,w*.04,h*.025);x.lineTo(w*.96,h*.025);x.quadraticCurveTo(w*.985,h*.03,w*.985,h*.05);x.stroke();x.globalAlpha=1;
  return c
 }
 const npBack0=npBack;
 npBack=function(){const theme=currentTheme(),w=cv.width,h=cv.height,key=theme+':'+w+':'+h;if(key!==cacheKey){cacheKey=key;cache=makeBackdrop(theme,w,h)}g.save();g.setTransform(1,0,0,1,0,0);g.drawImage(cache,0,0);g.restore()};
 // Small cream-colored ripples make a tap feel like contact with the illustrated world.
 addEventListener('pointerdown',e=>{const k=(cv.width||innerWidth)/innerWidth;gesture.push({x:e.clientX*k,y:e.clientY*(cv.height/innerHeight),age:0,life:.34});if(gesture.length>12)gesture.shift()},{passive:true});
 const frame0=frame;
 frame=function(t){frame0(t);try{const dt=Math.min(.05,(t-(frame._last||t))/1000);frame._last=t;g.save();g.setTransform(1,0,0,1,0,0);const dpr=cv.width/innerWidth;for(let i=gesture.length-1;i>=0;i--){const a=gesture[i];a.age+=dt;if(a.age>=a.life){gesture.splice(i,1);continue}const u=a.age/a.life,r=(8+u*23)*dpr;g.globalAlpha=(1-u)*.42;g.strokeStyle='#fff6d9';g.lineWidth=2*dpr;g.beginPath();g.arc(a.x,a.y,r,0,Math.PI*2);g.stroke();g.globalAlpha=(1-u)*.18;g.beginPath();g.arc(a.x,a.y,r*.55,0,Math.PI*2);g.stroke()}g.restore()}catch(e){try{g.restore()}catch(_){}}};
 window.EDUCATCHGAMES_ART={version:'v40',get theme(){return currentTheme()}};
 console.log('EDUCATCHGAMES v40 illustrated art direction ready');
})();
