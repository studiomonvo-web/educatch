// ===== v61: AUTO-FULLSCREEN + FIT JUJUR DI SEMUA LAYAR =====
// - requestFullscreen pada pointerdown pertama (wajib gestur pengguna di semua browser).
// - Di Android: kunci orientasi landscape setelah fullscreen masuk (ditelan diam-diam bila ditolak iOS/desktop).
// - UKURAN CANVAS DISINKRONKAN KE innerWidth/innerHeight (px eksplisit per resize + visualViewport):
//   tidak lagi memakai 100dvw/dvh yang di iOS Safari bisa berbeda dari backing store -> gambar melar/kepotong.
// - window.__ecgHudBounds(): batas aman judul (stage x) di antara pill LEVEL (kiri) dan tombol speaker (kanan),
//   dipakai goal() v55/v56 supaya judul tidak pernah tertutup HUD di layar pendek.
(()=>{
 const fitCss=()=>{try{const c=document.getElementById('c');if(c){c.style.width=innerWidth+'px';c.style.height=innerHeight+'px';}}catch(e){}};
 fitCss();
 addEventListener('resize',fitCss);
 addEventListener('orientationchange',()=>setTimeout(fitCss,60));
 if(window.visualViewport)visualViewport.addEventListener('resize',()=>{fitCss();try{if(typeof rs==='function')rs()}catch(e){}});

 window.__ecgHudBounds=function(){
  try{
   const cw=cv.width,k=innerWidth?cw/innerWidth:1,sf=window.SAFE||{},u=Math.min(cv.height,cw*.6);
   const d=Math.min(u*.22,Math.max(u*.115,58*k)),m=u*.025;
   const bx=(sf.l||0)*k+m+d/2,lvlR=bx+d*2.77;              // tepi kanan pill LEVEL (geometri v46)
   const pw=d*1.55,px=cw-pw-d*.35,ss=Math.max(38,d*.66),spkL=px-d*.18-ss; // tepi kiri tombol speaker (geometri v58)
   const s=(typeof S!=='undefined'&&S)?S:1,oxv=(typeof ox!=='undefined')?ox:0;
   return {l:(lvlR-oxv)/s+8,r:(spkL-oxv)/s-8};
  }catch(e){return {l:170,r:630}}
 };

 let busy=false;
 function tryFs(){
  try{
   if(document.fullscreenElement||busy)return;
   const el=document.documentElement;
   if(!el||typeof el.requestFullscreen!=='function')return; // iPhone Safari: API tidak ada -> fit CSS tetap jalan
   busy=true;
   const done=()=>{busy=false;try{
    if(screen.orientation&&typeof screen.orientation.lock==='function')screen.orientation.lock('landscape').catch(()=>{});
   }catch(e){}};
   const p=el.requestFullscreen();
   if(p&&typeof p.then==='function')p.then(done).catch(()=>{busy=false});
   else done();
  }catch(e){busy=false}
 }
 addEventListener('pointerdown',()=>{tryFs()},{capture:true,passive:true});
 document.addEventListener('fullscreenchange',()=>{
  setTimeout(()=>{fitCss();try{window.dispatchEvent(new Event('resize'))}catch(e){}},40);
 });
 document.addEventListener('fullscreenerror',()=>{busy=false});
})();
