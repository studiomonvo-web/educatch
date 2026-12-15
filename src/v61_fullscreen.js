// ===== v61: AUTO-FULLSCREEN + FIT — tap pertama langsung layar penuh (HP & desktop) =====
// - requestFullscreen pada pointerdown pertama (wajib gestur pengguna di semua browser).
// - Di Android: kunci orientasi landscape setelah fullscreen masuk (sama sekali tidak error bila ditolak iOS/desktop).
// - CSS canvas memakai dvw/dvh supaya tidak ada ruang kosong akibat URL-bar mobile yang berubah-ubah.
// - Setiap perubahan fullscreen memicu resize agar rs() di base menghitung ulang skala stage (fit selalu).
(()=>{
 const st=document.createElement('style');
 st.textContent='canvas{width:100dvw!important;height:100dvh!important}';
 document.head.appendChild(st);

 let busy=false;
 function tryFs(){
  try{
   if(document.fullscreenElement||busy)return;
   const el=document.documentElement;
   if(!el||typeof el.requestFullscreen!=='function')return; // iPhone Safari: API tidak ada -> CSS fit tetap jalan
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
  setTimeout(()=>{try{window.dispatchEvent(new Event('resize'))}catch(e){}},40);
 });
 document.addEventListener('fullscreenerror',()=>{busy=false});
})();
