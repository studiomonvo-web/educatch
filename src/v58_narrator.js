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
 const geoS58=()=>{const cw=cv.width,ch=cv.height,k=innerWidth?cw/innerWidth:1,sf=window.SAFE||{},u=Math.min(ch,cw*.6),d=Math.min(u*.22,Math.max(u*.115,58*k)),m=u*.025;return{cw,ch,u,d,k,by:(sf.t||0)*k+m+d/2+u*.005}};
 const spkGeo=()=>{const G=geoS58(),pw=G.d*1.55,px=G.cw-pw-G.d*.35,ss=Math.max(38,G.d*.66),gap=G.d*.18;return{x:px-gap-ss,y:G.by-ss/2-G.d*.08,ss,k:G.k}}; // diangkat sedikit dari garis HUD supaya tidak menutupi teks tab panel sim di layar lebar // sebaris HUD: tepat di KIRI pill bintang, center vertikal = center tombol back
 let lastTap=0;
 function drawBtn(){
  if(typeof cur==='undefined'||cur!=='play'||!L) return;
  const on=voiceOn(typeof gi!=='undefined'?gi:9);
  try{
   const P=spkGeo();
   g.save(); g.setTransform(1,0,0,1,0,0); // ruang piksel layar, sama seperti HUD v46 — tidak bergeser ikut skala stage
   g.fillStyle='rgba(0,0,0,.14)'; g.beginPath(); g.roundRect(P.x+2,P.y+4,P.ss,P.ss,P.ss*.3); g.fill();
   rr(P.x,P.y,P.ss,P.ss,P.ss*.3,muted?'#b9ad96':'#fff',null);
   g.strokeStyle='#4a3420'; g.lineWidth=Math.max(2,P.ss*.05); g.stroke();
   tx(muted?'\u{1F507}':(on?'\u{1F50A}':'\u{1F508}'),P.x+P.ss/2,P.y+P.ss/2+2,Math.round(P.ss*.55),'#4a3420');
   g.restore();
  }catch(e){}
 }
 const _frame58=frame;
 frame=function(t){ _frame58(t); drawBtn();
  if(typeof cur!=='undefined'&&cur!=='play') hush(); };

 // tap pada tombol speaker: bedakan tap-tunggal (putar ulang / ikut default) vs tap-ganda <400ms (mute master)
 addEventListener('pointerdown',e=>{
  if(typeof cur==='undefined'||cur!=='play')return;
  const P=spkGeo(),x=e.clientX*P.k,y=e.clientY*P.k;
  if(x>=P.x-6&&x<=P.x+P.ss+6&&y>=P.y-6&&y<=P.y+P.ss+6){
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