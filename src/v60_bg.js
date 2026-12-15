// ===== v60: BACKGROUND PACK (10 tema flat) — digambar sebagai layer terbawah via hook npBack =====
// Tema dipilih per subject, bergantian tiap 5 level di subject yang sama (fase li//5).
// Gambar di-cache sebagai canvas 800x450 (cover-crop) supaya 60fps; gagal muat -> latar polos lama.
(()=>{ // ---------- 1) story24: drag kata ----------
 const THEMES=['padang','gurun','angkasa','hutan','salju','gunung_api','permen','kota_malam','senja','gua_kristal'];
 const FILES={
  padang:'bg_pack/bg_01_padang_1600x900.png', gurun:'bg_pack/bg_02_gurun_1600x900.png',
  angkasa:'bg_pack/bg_03_angkasa_1600x900.png', hutan:'bg_pack/bg_04_hutan_1600x900.png',
  salju:'bg_pack/bg_05_salju_1600x900.png', gunung_api:'bg_pack/bg_06_gunung_api_1600x900.png',
  permen:'bg_pack/bg_07_permen_1600x900.png', kota_malam:'bg_pack/bg_08_kota_malam_1600x900.png',
  senja:'bg_pack/bg_09_senja_1600x900.png', gua_kristal:'bg_pack/bg_10_gua_kristal_1600x900.png'};
 const SUBJ={
  'Matematika':'padang','Numerasi awal':'padang','Bahasa Indonesia':'permen','Bahasa Inggris':'permen',
  'Bahasa & literasi':'permen','Seni & budaya':'permen','Seni & kreativitas':'permen','Seni & prakarya':'permen',
  'Matematika · Neraca':'padang','Kimia':'gua_kristal','Fisika':'angkasa','Informatika':'angkasa',
  'Informatika & literasi digital':'angkasa','Informatika & riset':'angkasa','Teknologi & logika':'angkasa',
  'IPA terpadu':'hutan','IPAS':'hutan','Biologi':'hutan','Alam & lingkungan':'hutan','Sains & eksplorasi':'hutan',
  'IPAS · Bumi & Antariksa':'angkasa','IPAS · Benda & Air':'hutan','Sejarah & geografi':'gurun',
  'IPS & budaya':'gurun','IPS terpadu':'gurun','Ekonomi & sosiologi':'kota_malam',
  'Pendidikan Pancasila':'senja','Pancasila, seni & kebugaran':'senja','Agama & karakter':'senja',
  'PJOK & kesehatan':'padang','Motorik & kesehatan':'padang','Kemandirian & kehidupan':'padang',
  'Kesiapan sekolah':'padang','Nilai & kebiasaan baik':'senja','Sosial-emosional':'permen','Lab Ajaib':'hutan'};
 const cache={}; let curTheme=null;
 function loadTheme(name){
  if(cache[name]) return cache[name];
  const img=new Image(); img.src=FILES[name];
  cache[name]={img,ready:false,cv:null,
   onload(){ const c=document.createElement('canvas'); c.width=800; c.height=450;
     const x=c.getContext('2d'); const sc=Math.max(800/img.naturalWidth,450/img.naturalHeight);
     const w=img.naturalWidth*sc,h=img.naturalHeight*sc;
     x.drawImage(img,(800-w)/2,(450-h)/2,w,h); this.cv=c; this.ready=true; }};
  img.onload=()=>cache[name].onload(); img.onerror=()=>{cache[name].ready=false;};
  return cache[name];
 }
 THEMES.forEach(loadTheme); // muat di muka (10×~60KB), lalu cache permanen
 window.__ecgBgTheme=()=>curTheme;
 function pickTheme(){
  let s='', idx=0;
  try{ s=(L&&L.s)||''; idx=(typeof li!=='undefined')?li:0; }catch(e){}
  const base=SUBJ[s]||'padang';
  const bi=THEMES.indexOf(base);
  // ganti-gantian: tiap 5 level geser 1 tema (hanya di gameplay; menu tetap tema subject terakhir/padang)
  const t=THEMES[(bi+Math.floor(idx/5))%THEMES.length];
  return (typeof cur!=='undefined'&&cur==='play')?t:'padang';
 }
 window.__ecgBgPick=pickTheme;
 // npBack dipanggil frame() setelah setTransform stage, sebelum draw menu/modul = layer terbawah.
 window.npBack=function(){
  try{
   const t=pickTheme(); curTheme=t;
   const c=cache[t];
   if(c&&c.ready&&c.cv){ g.drawImage(c.cv,0,0,g.canvas.width,g.canvas.height); } // npBack jalan di ruang piksel layar, sebelum transform stage
    else{ // fallback prosedural ala referensi (langit+bukit+matahari+awan) — tidak pernah latar kosong/putih
     const cw=g.canvas.width,ch=g.canvas.height;g.save();g.setTransform(1,0,0,1,0,0);
     const sky=g.createLinearGradient(0,0,0,ch*.62);sky.addColorStop(0,'#4FB3E8');sky.addColorStop(1,'#8FD8FF');g.fillStyle=sky;g.fillRect(0,0,cw,ch*.62);
     g.fillStyle='#FFD23F';g.beginPath();g.arc(cw*.88,ch*.15,ch*.09,0,7);g.fill();
     g.fillStyle='#7ED957';g.beginPath();g.moveTo(0,ch);g.lineTo(0,ch*.58);g.quadraticCurveTo(cw*.28,ch*.44,cw*.55,ch*.58);g.quadraticCurveTo(cw*.8,ch*.68,cw,ch*.54);g.lineTo(cw,ch);g.fill();
     g.fillStyle='#4CAF50';g.beginPath();g.moveTo(0,ch);g.lineTo(0,ch*.74);g.quadraticCurveTo(cw*.35,ch*.6,cw*.65,ch*.74);g.quadraticCurveTo(cw*.87,ch*.82,cw,ch*.7);g.lineTo(cw,ch);g.fill();
     g.fillStyle='rgba(255,255,255,.9)';[[cw*.12,ch*.14],[cw*.42,ch*.08],[cw*.66,ch*.18]].forEach(([x,y])=>{g.beginPath();g.ellipse(x,y,44,15,0,0,7);g.ellipse(x+26,y-7,30,13,0,0,7);g.fill()});
     g.restore();}
  }catch(e){}
 };
})();