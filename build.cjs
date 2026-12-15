// Build: base/index_base.html + src/v24..v37 -> index.html (bersih, tanpa duplikat)
const fs=require('fs'),path=require('path');
let html=fs.readFileSync(path.join(__dirname,'base','index_base.html'),'utf8');
// v48: sprite tangan (2,7 MB base64) tidak dipakai lagi — UI sudah flat/vector.
const parts=['v47_hand','v24','v25','v26','v27','v28','v29','v33','v35','v37','v39_data','v39','v40','v42','v43','v44','v45','v46','v47_hook','materi_data','v48_clean','v49_interactive','v50_mobile','v52_play','v53_premium','v54_cat','v55_lab','v56_sim','v57_icons','v58_narrator','v58_theme','v60_bg','v61_fullscreen','v62_feedback'].map(n=>{let t=fs.readFileSync(path.join(__dirname,'src',n+'.js'),'utf8');
 if(n==='v28'){const m=fs.readFileSync(path.join(__dirname,'src','v46_menu.js'),'utf8'),i=t.lastIndexOf('})();');if(i<0)throw new Error('v28 tanpa penutup');t=t.slice(0,i)+m+'\n'+t.slice(i)}
 return t});
let block=parts.map(p=>'<script>\n'+p+'\n</script>\n').join('');
html=html.replace('</body>',()=>block+'</body>');
// patch art neraca (string harus unik)
const PT=[
["ink(()=>{g.moveTo(400,150);g.lineTo(350,382);g.lineTo(450,382)},'#78909c',4);","scStand();"],
["g.save();g.translate(400,150);g.rotate(a);rr(-196,-8,392,16,8,'#cfd8dc',OUT);g.restore();ci(400,150,12,'#455a64');","g.save();g.translate(400,150);g.rotate(a);scBeam();g.restore();scPivot();"],
["g.strokeStyle='#90a4ae';g.lineWidth=3;g.beginPath();g.moveTo(q[0],q[1]);g.lineTo(q[0]-70,q[1]+80);g.moveTo(q[0],q[1]);g.lineTo(q[0]+70,q[1]+80);g.stroke();rr(q[0]-85,q[1]+78,170,12,6,'#b0bec5',OUT)","scPan(q[0],q[1])"],
["rr(lp[0]-38,lp[1]+14,76,66,10,'#d7a86e',OUT);tx(c.t+' kg',lp[0],lp[1]+47,20,'#fff');","scCrate(lp[0],lp[1]+47,c.t);"],
["tx('Total: '+R+' kg',650,100,22,'#fff');","scTotal(650,100,R);"]];
for(const [a,b2] of PT){const n=html.split(a).length-1;if(n!==1)throw new Error('patch tidak unik ('+n+'): '+a.slice(0,50));html=html.replace(a,()=>b2)}
const legacyHUD="rr(12,14,46,40,14,'#ffffff44',null);tx('<',35,33,32,'#fff');tx(L.s+' - '+L.t,W/2,30,13,'#ffffffcc');tx('Level '+(li+1),W/2,52,16,'#fff');";
if(html.split(legacyHUD).length-1!==1)throw new Error('legacy gameplay HUD not found exactly once');
html=html.replace(legacyHUD,'');
// v48: tidak ada font tertanam. Memakai "Trebuchet MS" seperti game Satis → HTML jauh lebih ringan.
// (ComicNeue, Fredoka, dan sprite tangan 2,7 MB sudah dibuang.)
html=html.replace('background:radial-gradient(ellipse at 50% 45%,#155b91 0%,#103d66 68%,#082844 100%)','background:linear-gradient(#4FB3E8 0%,#8FD8FF 55%,#4CAF50 100%)'); // letterbox desktop/HP senada langit+bukit bgpack
if(html.includes('#155b91'))throw new Error('latar biru masih ada');
// v46: tombol-tombol di dalam game jadi tombol 3D mobile game
const PT46=[
["rr(W/2-98,H-56,196,48,22,'#62cf98',null);tx('PERIKSA',W/2,H-32,17,'#173e37');","B3(W/2-98,H-60,196,46,22,'#36c46a',false,3);OTX('PERIKSA',W/2,H-38,20);"],
["rr(W/2-98,by-26,196,52,24,ready?'#62cf98':'#ffffff25',null);","B3(W/2-98,by-28,196,48,24,ready?'#36c46a':'#b9ad96',false,3);"],
["tx('PERIKSA',W/2,by,18,ready?'#173e37':'#ffffff99');","OTX('PERIKSA',W/2,by-5,20,ready?'#fff':'#f1ece2');"],
["btn=(x,y,w,h,t,c,z=18)=>{rr(x,y,w,h,h/2,c);tx(t,x+w/2,y+h/2,z,'#fff')}","btn=(x,y,w,h,t,c,z=18)=>{B3(x,y,w,h,h/2,(typeof c==='string'&&c[0]==='#')?c:'#36c46a',false,3);OTX(String(t),x+w/2,y+h/2-2,z)}"]];
for(const [a,b2] of PT46){const n=html.split(a).length-1;if(n<1)throw new Error('patch v46 tidak ketemu: '+a.slice(0,50));html=html.split(a).join(b2)}
// v57: dua font — FredokaK (judul/angka/tombol, bulat gaya mobile kids) + NunitoK (isi/label), tertanam sebagai data-URI
{const f1=fs.readFileSync(path.join(__dirname,'fonts','fredoka-latin-600-normal.woff2')).toString('base64'),f1b=fs.readFileSync(path.join(__dirname,'fonts','fredoka-latin-700-normal.woff2')).toString('base64'),f2=fs.readFileSync(path.join(__dirname,'fonts','nunito-latin-800-normal.woff2')).toString('base64');
 html=html.replace('</head>',()=>'<style>@font-face{font-family:\"FredokaK\";font-weight:600;font-style:normal;font-display:block;src:url(data:font/woff2;base64,'+f1+') format(\"woff2\")}@font-face{font-family:\"FredokaK\";font-weight:700;font-style:normal;font-display:block;src:url(data:font/woff2;base64,'+f1b+') format(\"woff2\")}@font-face{font-family:\"NunitoK\";font-weight:100 900;font-style:normal;font-display:block;src:url(data:font/woff2;base64,'+f2+') format(\"woff2\")}</style></head>')}
// v54: MENU LAMA (biru/carousel) dihapus — latar biru lama & laut tidak boleh muncul lagi
for(const [a,b2] of [["npBack=drawSea;",""],["g.fillStyle='#0d4d93';g.fillRect(0,0,cw,ch);",""]]){html=html.split(a).join(b2)}
// v54: path relatif supaya jalan juga saat dibuka langsung (file://) atau di subfolder hosting
html=html.replace(/'\/Icons_(TK|SD|SMP|SMA)\//g,"'public/Icons_$1/").replace(/'\/assets\//g,"'assets/").replace(/'\/gambar\.jpg'/g,"'public/gambar.jpg'").replace(/'\/np\/assets\//g,"'np/assets/");
// rebrand
html=html.replace(/SATISEDU/g,'EDUCATCHGAMES').replace(/SatisEdu/g,'EDUCATCHGAMES');
fs.writeFileSync(path.join(__dirname,'index.html'),html);
console.log('built index.html',html.length);
