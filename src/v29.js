// ===== v29: tone "natural" ala game kasual (234 Player Games / satisfying games): flat, bersih, tebal, minim hiasan =====
(function(){
const FONT='"Fredoka","Baloo 2","Nunito","Arial Rounded MT Bold","Trebuchet MS",system-ui,sans-serif';
// v57: injeksi Google Fonts Fredoka dihapus — font yang dipakai adalah FredokaK+NunitoK
// yang tertanam di build.cjs (data-URI), setter font v53 menimpa stack FONT di bawah ini.
// Tanpa injeksi ini game benar-benar offline/self-contained seperti diklaim CLAUDE.md.
// 1. latar: warna flat per mapel + lantai tipis, tanpa ikan/gelembung/rumput laut/sinar
const PAL=['#4cc3f1','#6fd36f','#ffb23f','#ff8fb3','#a58bff','#3fd0bd','#ffd23f','#ff8a5c'];
const hash=s=>{let h=7;for(const c of String(s||''))h=(h*31+c.charCodeAt(0))>>>0;return h};
// Keep the hand-drawn blue cartoon background from v27 for menus and gameplay.
// 2. kucing yang muncul tiba-tiba di tengah game dimatikan (mengganggu & terasa "dihias AI")
try{catPeek=function(){}}catch(e){}
// 3. Clean casual typography: solid fill only, no AI-looking text outline.
tx=function(s,x,y,z=22,c='#fff',al='center'){
 g.font='600 '+z+'px '+FONT;g.textAlign=al;g.textBaseline='middle';
 g.fillStyle=c;g.fillText(s,x,y)};
// 4. tangan telunjuk baru muncul setelah pointer benar-benar dipakai (tidak nongkrong di pojok)
let used=0;['pointerdown','pointermove'].forEach(ev=>addEventListener(ev,()=>{used=performance.now()},{passive:true}));
try{const f0=finger;finger=function(x,y){if(performance.now()-used<2500)f0(x,y)}}catch(e){}
// 5. ikon mapel: aturan spesifik (Inggris, Informatika, Agama, PJOK) dicek duluan supaya tidak ketimpa "bahasa/literasi/karakter"
try{const first=/English|Computer|Informatics|Religion|_PE|Foreign/;for(const k in SUBJ_ICON_MAP){const a=SUBJ_ICON_MAP[k];SUBJ_ICON_MAP[k]=[...a.filter(r=>first.test(r[1])),...a.filter(r=>!first.test(r[1]))]}}catch(e){}
console.log('EDUCATCHGAMES v29 natural');
})();
