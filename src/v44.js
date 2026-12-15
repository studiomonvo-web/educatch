// ===== v44: lapisan "juice" interaksi (tinta, tekanan, percikan) =====
(()=>{
 const cv0=document.getElementById('c');
 let tr=[],dn=null,pre=null,pops=[],rings=[];
 const decay=(a,f)=>a.filter(f);
 cv0.addEventListener('pointerdown',e=>{
  try{
   const p=pos(e);dn={x:p.x,y:p.y,mv:0};pre={x:p.x,y:p.y,t:0,held:false};tr=[{x:p.x,y:p.y,t:0}];
   if(cur==='play'&&!done){
    shake=Math.max(shake,1.3);
    tone(430+rnd(0,140),.035,'triangle',.06);
    buzz(6);
   }
  }catch(_){}
 },{passive:true});
 cv0.addEventListener('pointermove',e=>{
  try{
   if(!dn)return;const p=pos(e);
   if(Math.hypot(p.x-dn.x,p.y-dn.y)>2)dn.mv=1;
   tr.push({x:p.x,y:p.y,t:0});if(tr.length>28)tr.shift();
  }catch(_){}
 },{passive:true});
 const endUp=e=>{
  try{
   const p=pos(e),d=dn;dn=null;pre=null;
   const n=tr.length;tr=[];
   if(!d||cur!=='play'||done)return;
   if(d.mv&&n>2){
    for(let i=0;i<6;i++)pops.push({x:p.x+rnd(-9,9),y:p.y+rnd(-9,9),vx:rnd(-70,70),vy:rnd(-120,10),r:rnd(1.6,3.4),t:0,m:.5});
    tone(240+rnd(0,90),.09,'sine',.09);
    buzz(8);
   }
  }catch(_){}
 };
 cv0.addEventListener('pointerup',endUp,{passive:true});
 cv0.addEventListener('pointercancel',endUp,{passive:true});

 // tiap kali game memanggil puff() = momen berhasil → beri denyut yang terasa
 const puff0=puff;
 puff=function(x,y,c,n=8){
  puff0(x,y,c,n);
  try{
   rings.push({x,y,t:0,r:5,m:.42,c:c||'#fff'});
   tone(640+rnd(0,260),.055,'sine',.055);
   buzz(8);
   shake=Math.max(shake,1.8);
  }catch(_){}
 };

 const f0=frame;
 let errShown=false;
 frame=function(t){
  f0(t);
  try{
   if(typeof cur==='undefined')return;
   const live=cur==='play'&&!done;
   // update
   tr.forEach(q=>q.t+=.016);
   const dt=1/60;
   pops.forEach(q=>{q.t+=dt;q.vy+=520*dt;q.x+=q.vx*dt;q.y+=q.vy*dt});
   pops=pops.filter(q=>q.t<q.m);
   rings.forEach(q=>q.t+=dt);rings=rings.filter(q=>q.t<q.m);
   if(pre){pre.t+=dt;if(pre.t>.34&&!pre.held){pre.held=true;tone(300,.07,'sine',.05);buzz(5)}}
   if(!live){return}
   g.save();
   // --- jejak tinta saat menyeret
   if(tr.length>1){
    g.lineCap='round';g.lineJoin='round';
    for(let i=1;i<tr.length;i++){
     const a=Math.max(0,1-tr[i].t/.3);if(a<=0)continue;
     const w=1.6+5.4*a;
     g.strokeStyle=`rgba(189,139,76,${.22*a})`;g.lineWidth=w+3.4;
     g.beginPath();g.moveTo(tr[i-1].x,tr[i-1].y);g.lineTo(tr[i].x,tr[i].y);g.stroke();
     g.strokeStyle=`rgba(255,255,255,${.42*a})`;g.lineWidth=w;
     g.beginPath();g.moveTo(tr[i-1].x,tr[i-1].y);g.lineTo(tr[i].x,tr[i].y);g.stroke();
    }
   }
   // --- cincin tekanan saat menahan
   if(pre){
    const u=Math.min(1,pre.t/.35),e=1-Math.pow(1-u,3),r=7+26*e;
    g.strokeStyle=`rgba(255,255,255,${.5*(1-u*.55)})`;g.lineWidth=2.4;
    g.beginPath();g.arc(pre.x,pre.y,r,0,7);g.stroke();
    g.strokeStyle=`rgba(189,139,76,${.5*e})`;g.lineWidth=1.3;
    g.beginPath();g.arc(pre.x,pre.y,r+4.5,0,7);g.stroke();
    if(pre.held&&pre.t<1.6){
     const br=.5+.5*Math.sin(T*6),rr2=r+7+3*br;
     g.strokeStyle=`rgba(255,255,255,${.16+.14*br})`;g.lineWidth=1.2;
     g.beginPath();g.arc(pre.x,pre.y,rr2,0,7);g.stroke();
    }
   }
   // --- cincin momen berhasil
   rings.forEach(q=>{
    const u=Math.min(1,q.t/q.m),e=1-Math.pow(1-u,3);
    g.strokeStyle=`rgba(255,255,255,${.55*(1-u)})`;g.lineWidth=3*(1-u*.6);
    g.beginPath();g.arc(q.x,q.y,q.r+34*e,0,7);g.stroke();
    g.strokeStyle=`rgba(189,139,76,${.4*(1-u)})`;g.lineWidth=1.2;
    g.beginPath();g.arc(q.x,q.y,q.r+7+40*e,0,7);g.stroke();
   });
   // --- butiran tinta saat jari dilepas
   pops.forEach(q=>{
    const a=Math.max(0,1-q.t/q.m);
    g.fillStyle=`rgba(53,72,60,${.5*a})`;
    g.beginPath();g.arc(q.x,q.y,q.r*(.55+.45*a),0,7);g.fill();
   });
   g.restore();
  }catch(e){if(!errShown){errShown=true;console.error('v44 juice',e)}}
 };
 console.log('EDUCATCHGAMES v44 interaksi juice siap');
})();
