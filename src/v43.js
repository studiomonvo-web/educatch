// ===== v43: layar selesai (win) bergaya kertas & tinta, bukan kartun =====
(()=>{
 const PAL43=['#c9b48a','#b08968','#8fa08a','#aab9ae','#d9c9a6','#c58f6a','#9c8f74'];
 if(typeof confetti==='function')confetti=function(){
  for(let i=0;i<76;i++)parts.push({x:W/2+rnd(-70,70),y:H*.5,vx:rnd(-215,215),vy:rnd(-390,-130),r:rnd(3.5,6.5),c:pick(PAL43),l:2.2,m:2.2,g:470,k:1,a:rnd(0,6)});
 };
 const f0=frame,ease43=u=>1-Math.pow(1-Math.max(0,Math.min(1,u)),3);
 let errShown=false;
 frame=function(t){
  f0(t);
   return; // v46 popup HEBAT! menggantikan overlay kertas v43 ini (confetti di atas tetap aktif)
  try{
   const u=ease43(winT/.55),a=Math.min(1,u*1.2),top=150+(1-u)*30;
   g.save();
   g.fillStyle='rgba(247,241,229,.965)';
   g.beginPath();g.moveTo(-14,top);
   for(let x=0;x<=W;x+=14)g.lineTo(x,top+Math.sin(x*.043+1.6)*2.4);
   g.lineTo(W+14,H+14);g.lineTo(-14,H+14);g.closePath();g.fill();
   g.strokeStyle='rgba(94,112,96,.4)';g.lineWidth=1.6;g.beginPath();
   for(let x=0;x<=W;x+=14){const y=top+Math.sin(x*.043+1.6)*2.4;x?g.lineTo(x,y):g.moveTo(x,y)}
   g.stroke();
   g.globalAlpha=a;
   const cy=272+(1-u)*12;
   tx('SELESAI',W/2,cy-46,11,'#8a7a5e');
   tx('Bagus!',W/2,cy-4,36,'#35483c');
   tx((L&&L.t)||'',W/2,cy+30,12,'#5d6b58');
   g.strokeStyle='#bd8b4c';g.lineWidth=2.4;g.lineCap='round';
   g.beginPath();g.moveTo(W/2-46,cy+48);g.quadraticCurveTo(W/2,cy+53,W/2+46,cy+47);g.stroke();
   g.globalAlpha=a*(.55+.45*Math.sin(T*3));
   tx('ketuk untuk lanjut  ›',W/2,cy+86,12,'#8a7a5e');
   g.globalAlpha=1;
   parts.forEach(p=>{if(!p.k)return;const al=Math.min(1,p.l/p.m*2);if(al<=0)return;g.save();g.globalAlpha=al*.9;g.translate(p.x,p.y);g.rotate(p.a||0);g.fillStyle=p.c;g.fillRect(-p.r,-p.r/2,p.r*2,p.r);g.restore()});
   g.globalAlpha=1;g.restore();
  }catch(e){if(!errShown){errShown=true;console.error('v43 win overlay',e)}}
 };
 console.log('EDUCATCHGAMES v43 layar selesai siap');
})();
