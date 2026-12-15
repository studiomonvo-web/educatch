// ===== v62: ADAPTER FEEDBACK & HINT — tanpa mengubah layout atau data bank soal =====
// Data lama ±1.205 level menyimpan pola bocor jawaban pada L.e ("... Jawabannya: X. Baca lagi pelan-pelan ya.")
// dan L.h ("Jawabannya diawali ..."). Adapter ini membersihkannya saat level mulai:
//  feedback salah -> penjelasan konsep (insight) atau panduan proses,
//  hint bocor   -> petunjuk proses bertahap (baca soal -> kata kunci -> ingat materi).
// Kontrak data LV tetap; tidak ada UI/panel baru. Diverifikasi tools/validate_bank.cjs.
(()=>{
 const PH=[
  'Baca soalnya pelan-pelan dari awal sampai akhir.',
  'Cari kata kuncinya pada soal, lalu periksa pilihanmu satu per satu.'
 ];
 const genericIns=s=>!s||/^Pelan-pelan/i.test(s)||s==='Seret hurufnya berurutan dari kiri ke kanan.'||s.length<12;
 const s0=startLevel;
 startLevel=function(){
  s0.apply(this,arguments);
  if(!L)return;try{MB=0}catch(e){} // kotak CARA MAIN putih lama dimatikan — instruksi kini teks misi besar ala slam
  try{
   const ans=L.c&&L.c.a!=null?String(L.c.a):'';
   if(typeof L.e==='string'&&/Jawabannya\s*:/i.test(L.e)){
    const ins=String(L.insight||'').replace(/\s+/g,' ').trim();
    L.e=genericIns(ins)
     ?'Belum tepat. Baca soalnya pelan-pelan, cari kata kuncinya, lalu coba lagi ya!'
     :'Belum tepat. '+ins;
   }
   if(Array.isArray(L.h))L.h=L.h.map((h,i)=>{
    const s=String(h||'');
    const leak=/diawali/i.test(s)||(/jawab/i.test(s)&&ans&&s.includes(ans));
    if(!leak)return s;
    if(i===2&&L.t)return 'Ingat materinya: '+L.t+'. Pakai itu untuk memeriksa pilihanmu.';
    return PH[Math.min(i,PH.length-1)];
   });
  }catch(e){}
 };
})();
