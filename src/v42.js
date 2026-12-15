// ===== v42: kamera sinematik saat eksperimen (gerak + mendekat ke objek) =====
// Hanya isi simulasi yang digerakkan; header/LEVEL (digambar di frame) tetap diam.
(()=>{
 const CAM={x:400,y:225,z:1,on:false,t:0};
 const KINDS={word:1,circ:1,dis:1};
 const cfg=()=>{
  const k=L&&L.X&&L.X.k;
  if(k==='word')return{x:400,y:285,z:1.14,sx:400,sy:158,sz:1.0,dur:1.15};
  return{x:400,y:258,z:1.12,sx:400,sy:178,sz:1.0,dur:1.0};
 };
 const ease=u=>1-Math.pow(1-Math.min(1,Math.max(0,u)),3);
 const inv=p=>CAM.on?{x:CAM.x+(p.x-W/2)/CAM.z,y:CAM.y+(p.y-H/2)/CAM.z}:p;
 const LAB=M.lab;
 if(LAB&&typeof LAB.draw==='function'){
  const d0=LAB.draw,m0=LAB.move,u0=LAB.up,dn0=LAB.down;
  LAB.draw=function(dt){
   const k=L&&L.X&&L.X.k;
   CAM.on=!!(typeof cur!=='undefined'&&cur==='play'&&L&&L.m==='lab'&&k&&KINDS[k]);
   if(!CAM.on)return d0.call(this,dt);
   const c=cfg();CAM.t+=dt;
   const u=CAM.t/c.dur,e=ease(u);
   let tx=c.sx+(c.x-c.sx)*e,ty=c.sy+(c.y-c.sy)*e,tz=c.sz+(c.z-c.sz)*e;
   if(u>1&&typeof ptr!=='undefined'&&ptr){tx+=Math.max(-24,Math.min(24,(ptr.x-400)*.16));ty+=Math.max(-16,Math.min(16,(ptr.y-240)*.12))}
   tx+=Math.sin(CAM.t*.9)*2.4;ty+=Math.cos(CAM.t*.75)*1.8;
   const kk=Math.min(1,dt*3.4);
   CAM.x+=(tx-CAM.x)*kk;CAM.y+=(ty-CAM.y)*kk;CAM.z+=(tz-CAM.z)*Math.min(1,dt*2.6);
   g.save();g.translate(W/2,H/2);g.scale(CAM.z,CAM.z);g.translate(-CAM.x,-CAM.y);
   try{return d0.call(this,dt)}finally{g.restore()}
  };
  if(dn0)LAB.down=function(p){return dn0.call(this,inv(p))};
  if(m0)LAB.move=function(p){return m0.call(this,inv(p))};
  if(u0)LAB.up=function(p){return u0.call(this,inv(p))};
 }
 {const sd0=startLevel;
  startLevel=function(){const r=sd0.apply(this,arguments);CAM.t=0;CAM.on=false;const c=cfg();CAM.x=c.sx;CAM.y=c.sy;CAM.z=c.sz;return r};
 }
 window.CAM42=CAM;
 console.log('EDUCATCHGAMES v42 kamera sinematik siap');
})();
