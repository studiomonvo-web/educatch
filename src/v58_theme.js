// ===== v58_theme: token tema flat (Dumb Ways to Die) + UI diegetik =====
// - SLAM WORD di awal level (1 kata imperatif, pop ease-out-back, hilang ~1.2s)
// - Tombol "?" putih 60px di kanan bawah: tap -> gelembung tips kucing (CAT54_TIP), 3.5s
// - Dots progres di bawah area main (maks 8), bukan teks "0 / 6"
// Token dipakai modul lain: window.THEME
(()=>{ // ---------- 1) story24: drag kata ----------
 window.THEME={
  ink:'#2B2D42', primary:'#FFD54A', secondary:'#FFFFFF', success:'#5BD67A',
  danger:'#FF6B6B', shadow:'rgba(0,0,0,.14)', popupRadius:24,
  btnShadowY:4, fontTitle:'FredokaK', fontBody:'NunitoK',
  chip:(x,y,w,h,fill,label,txtCol)=>{ // pill flat + hard offset shadow, tanpa outline
   g.save(); g.fillStyle='rgba(0,0,0,.14)'; g.beginPath(); g.roundRect(x,y+4,w,h,Math.min(24,h/2)); g.fill();
   g.fillStyle=fill; g.beginPath(); g.roundRect(x,y,w,h,Math.min(24,h/2)); g.fill();
   if(label){ g.fillStyle=txtCol||'#2B2D42'; g.textAlign='center'; g.textBaseline='middle';
     g.font='600 '+Math.round(h*.42)+'px "FredokaK","Trebuchet MS",sans-serif'; g.fillText(label,x+w/2,y+h/2+1); }
   g.restore(); },
  panel:(x,y,w,h)=>{ g.save(); g.fillStyle='rgba(0,0,0,.14)'; g.beginPath(); g.roundRect(x,y+4,w,h,24); g.fill();
   g.fillStyle='#fff'; g.beginPath(); g.roundRect(x,y,w,h,24); g.fill(); g.restore(); },
 };
 // Guard teks: tidak ada teks yang keluar area stage (shrinking otomatis, batas lebar sesuai align)
 if(typeof tx==='function'){
  const _txGuard=tx;
  tx=function(s,x,y,z,c,al){
   try{
    const zz=(z==null?22:z), stW=(typeof W!=='undefined'&&W)?W:800;
    let lim;
    if(al==='left') lim=stW-x-8; else if(al==='right') lim=x-8;
    else lim=Math.min(stW*.96,x*2,(stW-x)*2);
    if(s!=null&&lim>20){
     g.save(); g.font='800 '+zz+'px "Trebuchet MS",system-ui,sans-serif';
     const tw=g.measureText(String(s)).width; g.restore();
     if(tw>lim){ const nz=Math.max(8,Math.floor(zz*lim/tw)); return _txGuard(s,x,y,nz,c,al); }
    }
   }catch(e){}
   return _txGuard(s,x,y,z,c,al);
  };
 }
 const now=()=>performance.now()/1000;
 let slam='', slamT0=0;
 const VERB=[[/tembak|ketapel|sling|rain|claw/i,'TEMBAK!'],[/seret|drag|crane|word|geser/i,'SERET!'],
   [/potong|iris|bedah|dissect|pisau/i,'POTONG!'],[/urut|rank|timeline|susun/i,'URUTKAN!'],
   [/isi|tuang|pour|grow|siram/i,'ISI!'],[/putar|crank|engkol/i,'PUTAR!'],
   [/gosok|reveal|buka/i,'GOSOK!'],[/hitung|count|angka/i,'HITUNG!'],
   [/pasang|neraca|balance|timbang/i,'PASANG!'],[/coba|main|ketuk|tap|pilih/i,'COBA!']];
 function slamWord(){
  const src=((L&&(L.m||''))+' '+((L&&L.X&&L.X.k)||'')+' '+((L&&L.p)||'')+' '+((L&&L.t)||''));
  for(const [re,w] of VERB){ if(re.test(src)) return w; }
  return 'MAIN!';
 }
 const _startT=startLevel;
 startLevel=function(){ _startT.apply(this,arguments);
  if(typeof cur!=='undefined'&&cur==='play'&&L){ slam=slamWord(); slamT0=now();
   if(window.__ecgSpeak) try{ window.__ecgSlam=slam; }catch(e){} } };
 function easeOutBack(x){ const c=1.70158,c3=c+1; return 1+c3*Math.pow(x-1,3)+c*Math.pow(x-1,2); }
 function drawSlam(){
  const age=now()-slamT0-2.9; if(!slam||age<0||age>1.2) return; // jeda: splash MISI BARU! (2.6 dtk) selesai dulu, baru kata slam muncul — tidak nabrak
  const pop=age<.45?easeOutBack(age/.45):1;
  const alpha=age<.85?1:Math.max(0,1-(age-.85)/.35);
  g.save(); g.globalAlpha=alpha;
  g.translate(W/2,H*.38); g.rotate(-3*Math.PI/180); g.scale(.6+.4*Math.min(1,pop),.6+.4*Math.min(1,pop));
  g.font='700 90px "FredokaK","Trebuchet MS",sans-serif'; g.textAlign='center'; g.textBaseline='middle';
  g.fillStyle='rgba(43,45,66,.35)'; g.fillText(slam,5,9);   // hard offset shadow flat
  g.fillStyle='#fff'; g.fillText(slam,0,0);
  g.restore();
 }
 // tombol ? + dots: digambar sesudah frame game (koordinat stage)
 const HB={x:724,y:376,d:60};
 function drawHelpDots(){
  if(typeof cur==='undefined'||cur!=='play'||!L) return;
  // dots progres subject (dari NAV.ix bila ada, selain itu dari li)
  try{
   const ix=(typeof NAV!=='undefined'&&NAV.ix)||null;
   const tot=ix?ix.length:0, dn=ix?ix.filter(n=>save.d[gi+'-'+n]).length:0;
   if(tot>0){
    const n=Math.min(8,tot), filled=Math.round(n*(dn/Math.max(1,tot)));
    const sp=22, x0=W/2-(n-1)*sp/2, y=H-16;
    for(let i=0;i<n;i++){ g.save();
      g.fillStyle=i<filled?'#ffffff':'rgba(255,255,255,.4)';
      g.beginPath(); g.arc(x0+i*sp,y,6,0,7); g.fill(); g.restore(); }
   }
  }catch(e){}
  // tombol ?
  g.save();
  g.fillStyle='rgba(0,0,0,.14)'; g.beginPath(); g.arc(HB.x+HB.d/2+1,HB.y+HB.d/2+4,HB.d/2,0,7); g.fill();
  g.fillStyle='#fff'; g.beginPath(); g.arc(HB.x+HB.d/2,HB.y+HB.d/2,HB.d/2,0,7); g.fill();
  g.fillStyle='#2B2D42'; g.textAlign='center'; g.textBaseline='middle';
  g.font='700 34px "FredokaK","Trebuchet MS",sans-serif'; g.fillText('?',HB.x+HB.d/2,HB.y+HB.d/2+2);
  g.restore();
 }
 const _frameT=frame;
 frame=function(t){ _frameT(t); drawSlam(); drawHelpDots(); };
 // tap tombol ? -> tips kucing (CAT54_TIP), maks 8 kata, 3.5s; pose 'up' lewat sayIt bawaan v54
 function stagePos(e){
  const c=document.getElementById('c'); if(!c) return null;
  const r=c.getBoundingClientRect();
  const px=(e.clientX-r.left)*(c.width/Math.max(1,r.width)), py=(e.clientY-r.top)*(c.height/Math.max(1,r.height));
  const s=(typeof S!=='undefined'&&S)?S:1, oxv=(typeof ox!=='undefined')?ox:0, oyv=(typeof oy!=='undefined')?oy:0;
  return {x:(px-oxv)/s,y:(py-oyv)/s};
 }
 addEventListener('pointerdown',e=>{
  if(typeof cur==='undefined'||cur!=='play') return;
  const p=stagePos(e); if(!p) return;
  if(Math.hypot(p.x-(HB.x+HB.d/2),p.y-(HB.y+HB.d/2))<=HB.d/2+6){
   let tip=''; try{ tip=(window.CAT54_TIP&&window.CAT54_TIP())||''; }catch(err){}
   if(!tip) tip=String((L&&L.insight)||'Pelan-pelan, kamu pasti bisa').trim();
   const words=tip.split(/\s+/).slice(0,8).join(' ');
   if(window.catSay) catSay(words,3.5);
   if(window.CAT54){ window.CAT54.pose='up'; }
  }
 },{passive:true});
})();