// ===== v47 hook: font tulisan tangan untuk semua teks kanvas + rr() jadi kotak gambar tangan (dimuat paling akhir) =====
(()=>{
 // --- semua teks kanvas pakai font anak yang JELAS & LURUS (Fredoka bold)
 {const D=Object.getOwnPropertyDescriptor(CanvasRenderingContext2D.prototype,'font');
  const CLEAN='"Trebuchet MS",system-ui,Arial,sans-serif';
  Object.defineProperty(CanvasRenderingContext2D.prototype,'font',{get:D.get,set(v){v=String(v);if(!/Emoji|monospace/i.test(v)){const m=/(\d*\.?\d+)px/i.exec(v);if(m)v='700 '+Math.max(12,+m[1]).toFixed(1)+'px '+CLEAN}D.set.call(this,v)},configurable:true})}
 // --- rr(): semua kotak UI di dalam level jadi kotak gambar tangan
 {const rr0=window.rr;if(typeof rr0==='function'){window.rr=function(x,y,w,h,r,f){
   if(typeof f==='string'&&w>=40&&h>=30&&r>=7&&w<=560&&h<=440){let c=f,thin=false;const m8=/^#([0-9a-f]{6})([0-9a-f]{2})$/i.exec(f);if(m8){c='#'+m8[1];thin=parseInt(m8[2],16)<200}else{const mr=/rgba\(([^)]*)\)/.exec(f);if(mr){const q=mr[1].split(',');if(q.length>3&&+q[3]<.8){thin=true;c='rgb('+q.slice(0,3).join(',')+')'}}}
    if(thin)c='#f7efdc';HW.box(x,y,w,h,r,c,false,{flat:1});g.beginPath();g.roundRect(x,y,w,h,r);return}
   return rr0(x,y,w,h,r,f)}}}
})();
