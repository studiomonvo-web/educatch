// ===== v57: emoji sistem diganti ikon gambar flat hasil generate Python =====
// (tools/gen_icons_flat.py -> assets/icons_flat/*.png, satu gaya: palet flat, outline #2b2d42, supersample)
// Emoji di game digambar lewat dua corong: tx() (global) dan emo() di v55 (di-patch di file itu
// untuk memanggil __drawEmojiIcon). Modul ini dimuat PALING AKHIR dan membungkus tx:
// string emoji tunggal digambar sebagai PNG; string berawalan emoji ("🐄 Sapi", "⭐ 2/3")
// digambar ikon + teks bersebelahan. Emoji tanpa padanan gambar tetap digambar teks seperti semula.
(()=>{
 const MAP={'🚀':'rocket','🍎':'apple','🍐':'pear','🍊':'orange','🍋':'lemon','🍇':'grapes','🍌':'banana','⭐':'star','★':'star','❤️':'heart','❤':'heart','🌞':'sun','☀️':'sun','☀':'sun','🌙':'moon','🌸':'flower','🌻':'flower','🌳':'tree','🌱':'sprout','⚽':'soccer','📖':'book','📚':'book','🚗':'car','✈️':'plane','✈':'plane','🚢':'ship','🏠':'house','🏫':'school','🩺':'medical','💧':'drop','❄️':'snow','❄':'snow','🏆':'trophy','🎒':'backpack','🔬':'microscope','💡':'bulb','🎈':'balloon','🐣':'chick','🐱':'cat','🐶':'dog','🐦':'bird','🕊':'bird','🕊️':'bird','🐟':'fish','🦆':'duck','🐄':'cow','🐘':'elephant','🐅':'tiger','🐓':'chicken','🐢':'turtle','🐬':'dolphin','🐙':'octopus','🦋':'butterfly','🪨':'stone','🪵':'log','🧸':'teddy','🪣':'bucket','🔩':'nut','🔧':'wrench','📎':'paperclip','⚙️':'gear','⚙':'gear','🗜️':'clamp','🗜':'clamp'};
 const IC={};
 const img57=n=>{if(!IC[n]){const i=new Image();i.src='assets/icons_flat/'+n+'.png';IC[n]=i}return IC[n]};
 const draw57=(n,x,y,s)=>{const im=img57(n);if(im.complete&&im.naturalWidth){g.save();g.shadowColor='rgba(43,45,66,.18)';g.shadowBlur=6;g.shadowOffsetY=3;g.drawImage(im,x-s/2,y-s/2,s,s);g.restore();return true}return false};
 window.__drawEmojiIcon=(e,x,y,s)=>{const n=MAP[String(e)];return n?draw57(n,x,y,s):false};
 for(const n of new Set(Object.values(MAP)))img57(n); // preload: tidak berkedip emoji sistem saat pertama tampil
 const _tx57=tx;
 tx=function(s,x,y,z,c,al){
  const str=String(s);
  if(al===undefined||al==='center'){
   const n1=MAP[str.trim()];
   if(n1&&draw57(n1,x,y,(z||22)*1.55))return;
   for(const L of [2,1]){
    const pre=str.slice(0,L);
    if(MAP[pre]&&str[L]===' '){
     const rest=str.slice(L+1);
     if(rest){
      g.save();g.font='800 '+(z||22)+'px "Trebuchet MS",system-ui,sans-serif';
      const tw=g.measureText(rest).width;g.restore();
      const sz=(z||22)*1.35;
      if(draw57(MAP[pre],x-tw/2-sz*.58,y,sz)){_tx57(rest,x+sz*.30,y,z,c,al);return}
     }
     break;
    }
   }
  }
  return _tx57(s,x,y,z,c,al);
 };
})();
