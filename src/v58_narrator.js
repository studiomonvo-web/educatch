// ===== v58: NARRATOR (Phase 2) — SpeechSynthesis bawaan browser, tanpa file audio/telemetri =====
// Membacakan soal saat level mulai (setelah tap pertama, sesuai aturan autoplay browser).
// Default ON untuk TK A/B & SD 1/2 (gi 0..3), OFF di atasnya; bisa diubah lewat tombol speaker.
// Tombol speaker di kanan atas layar main: tap = dengar ulang; tap lama (tepat) = nyalakan/matikan.
// Master mute beep: tap dua kali tombol speaker -> mode bisu total (beep ikut mati), tap lagi -> normal.
(()=>{ // ---------- 1) story24: drag kata ----------
 const K_ON='ecg_narr_on', K_MUTE='ecg_mute';
 let tapped=false, muted=false;
 try{ muted=localStorage.getItem(K_MUTE)==='1'; }catch(e){}
 addEventListener('pointerdown',()=>{tapped=true;},{passive:true});

 const clean=t=>{ // buang emoji & ubah simbol matematika jadi kata
  return String(t||'')
   .replace(/\u2212/g,'-')
   .replace(/[×*]/g,' kali ').replace(/\u00F7|\//g,' bagi ')
   .replace(/\+/g,' tambah ').replace(/(?<![0-9])-(?![0-9])/g,' kurang ')
   .replace(/=/g,' sama dengan ').replace(/</g,' kurang dari ').replace(/>/g,' lebih dari ')
   .replace(/%/g,' persen ').replace(/\^/g,' pangkat ').replace(/\u221A/g,' akar ')
   .replace(/[\u{1F000}-\u{1FAFF}\u2600-\u27BF\uFE0F\u200D]/gu,' ')
   .replace(/\s+/g,' ').trim().slice(0,300);
 };
 const narrText=()=>{ if(!L) return ''; const c=L.c||{};
  return clean(c.q||L.p||L.t||''); };
 const enLike=t=>/^(what|which|choose|how|find|match|the|is|can you|say|read)\b/i.test(t||'');
 const voiceOn=giIdx=>{ try{ const v=localStorage.getItem(K_ON); if(v==='1')return true; if(v==='0')return false; }catch(e){} return giIdx<=3; };
 window.__ecgVoiceOn=voiceOn;

 function speak(force){
  if(muted||!tapped) return;
  if(!force&&!voiceOn(typeof gi!=='undefined'?gi:9)) return;
  try{
   if(!('speechSynthesis' in window)) return;
   const t=narrText(); if(!t) return;
   const u=new SpeechSynthesisUtterance(t);
   u.lang=enLike(t)?'en-US':'id-ID'; u.rate=.95; u.pitch=1.05;
   const vs=speechSynthesis.getVoices();
   const v=vs.find(v=>u.lang.startsWith('en')?v.lang.startsWith('en'):v.lang.startsWith('id'));
   if(v)u.voice=v;
   speechSynthesis.cancel(); speechSynthesis.speak(u);
  }catch(e){}
 }
 function hush(){ try{ if('speechSynthesis' in window) speechSynthesis.cancel(); }catch(e){} }
 window.__ecgSpeak=()=>speak(true); window.__ecgHush=hush;

 // bungkus tone untuk master mute (beep tetap jalan normal kecuali mode bisu)
 if(typeof tone==='function'){
  const _tone58=tone;
  tone=function(){ if(!muted) return _tone58.apply(this,arguments); };
 }

 // ---------- tombol speaker (digambar setelah frame game) ----------
 const BX=618,BY=0,BS=46; // baris atas MID-RIGHT: di kiri pill bintang HUD, di ATAS panel kanan sim (mulai y=56) — tidak menutupi badge slider
 let lastTap=0;
 function drawBtn(){
  if(typeof cur==='undefined'||cur!=='play'||!L) return;
  const on=voiceOn(typeof gi!=='undefined'?gi:9);
  try{
   g.save();
   rr(BX,BY,BS,BS,14,muted?'#b9ad96':'#fff',null);
   g.strokeStyle='#4a3420'; g.lineWidth=2.5; g.stroke();
   tx(muted?'\u{1F507}':(on?'\u{1F50A}':'\u{1F508}'),BX+BS/2,BY+BS/2+2,26,'#4a3420');
   g.restore();
  }catch(e){}
 }
 const _frame58=frame;
 frame=function(t){ _frame58(t); drawBtn();
  if(typeof cur!=='undefined'&&cur!=='play') hush(); };

 // tap pada tombol speaker: bedakan tap-tunggal (putar ulang / ikut default) vs tap-ganda <400ms (mute master)
 function canvasPos(e){
  const cv=document.getElementById('c'); if(!cv) return null;
  const r=cv.getBoundingClientRect();
  const px=(e.clientX-r.left)*(cv.width/Math.max(1,r.width)), py=(e.clientY-r.top)*(cv.height/Math.max(1,r.height));
  const s=(typeof S!=='undefined'&&S)?S:1, oxv=(typeof ox!=='undefined')?ox:0, oyv=(typeof oy!=='undefined')?oy:0;
  return { x:(px-oxv)/s, y:(py-oyv)/s };
 }
 addEventListener('pointerdown',e=>{
  const p=canvasPos(e); if(!p)return;
  if(typeof cur==='undefined'||cur!=='play')return;
  if(p.x>=BX-8&&p.x<=BX+BS+8&&p.y>=BY-8&&p.y<=BY+BS+8){
   const now=Date.now();
   if(now-lastTap<400){ // tap ganda: bisu total / normal
    muted=!muted; try{localStorage.setItem(K_MUTE,muted?'1':'0');}catch(err){}
    if(muted)hush();
   }else{
    const giIdx=typeof gi!=='undefined'?gi:9;
    try{localStorage.setItem(K_ON,voiceOn(giIdx)?'0':'1');}catch(err){}
    speak(true);
   }
   lastTap=now;
  }
 },{passive:true});

 // bungkus startLevel: batalkan bacaan lama, lalu bacakan soal level baru
 const _start58=startLevel;
 startLevel=function(){ hush(); _start58.apply(this,arguments);
  setTimeout(()=>speak(false),60); };
 if('speechSynthesis' in window){ try{speechSynthesis.getVoices();}catch(e){} }
})();