// ===== v48: TAMPILAN BERSIH — tanpa tekstur kotor, tanpa goyangan, font polos =====
// Dimuat paling akhir. Menimpa hourly versi v45/v46/v47 yang ber-grain, arsiran, dan goyangan.
(()=>{
 const INK='#3f3f3f',FONT='"Trebuchet MS",system-ui,Arial,sans-serif';

 // 1) Semua teks kanvas: font polos, tebal, lurus, tajam.
 {const D=Object.getOwnPropertyDescriptor(CanvasRenderingContext2D.prototype,'font');
  Object.defineProperty(CanvasRenderingContext2D.prototype,'font',{get:D.get,set(v){
   v=String(v);
   if(!/Emoji|monospace/i.test(v)){const m=/(\d*\.?\d+)px/i.exec(v);if(m)v='800 '+Math.max(12,+m[1]).toFixed(1)+'px '+FONT}
   D.set.call(this,v)},configurable:true})}

 // 2) Latar flat. Tidak ada kertas serat, noda cat, selotip, grid, lipatan.
 npBack=function(){
  const cw=cv.width,ch=cv.height;
  g.save();g.setTransform(1,0,0,1,0,0);
  g.fillStyle='#f7f7f2';g.fillRect(0,0,cw,ch);
  g.fillStyle='#edf4ec';g.fillRect(0,ch*.88,cw,ch*.12);
  g.restore()};

 // 3) Kotak / tombol / pill: isian rata, garis tajam, tanpa arsiran atau bayangan kotor.
 function box(x,y,w,h,r,col,pr){
  const d=pr?Math.max(2,Math.min(w,h)*.035):0;
  g.save();g.beginPath();g.roundRect(x,y+d,w,h,r);
  if(typeof col==='string'&&col){g.fillStyle=col;g.fill();
   g.lineWidth=Math.max(1.2,Math.min(w,h)*.018);g.strokeStyle='rgba(45,45,45,.42)';g.stroke()}
  g.restore();return d}

 // 4) rr(): path + isian polos (tanpa bayangan/tekstur dari v45).
 window.rr=function(x,y,w,h,r,f){g.beginPath();g.roundRect(x,y,w,h,r);if(f){g.fillStyle=typeof f==='string'?f:'#fff';g.fill()}return 0};

 // 5) Bintang bersih.
 function star(x,y,r,on){
  g.save();g.translate(x,y);g.beginPath();
  for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.46:r;
   i?g.lineTo(Math.cos(a)*rr,Math.sin(a)*rr):g.moveTo(Math.cos(a)*rr,Math.sin(a)*rr)}
  g.closePath();g.fillStyle=on?'#ffc928':'#dcd7c8';g.fill();
  g.lineWidth=Math.max(1,r*.07);g.strokeStyle='#4a4033';g.stroke();g.restore()}

 // 6) Pita/panah & garis: lurus, tanpa goyangan dan tanpa coretan tambahan.
 function poly(pts,col,lw){
  g.save();g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();
  g.fillStyle=col||'#fff';g.fill();g.lineWidth=lw||2;g.strokeStyle=INK;g.stroke();g.restore()}
 function line(x0,y0,x1,y1,lw,col){
  g.save();g.lineCap='round';g.strokeStyle=col||INK;g.lineWidth=lw||2;
  g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y1);g.stroke();g.restore()}

 // 7) TeksHW: isi saja, tanpa stroke/rotasi/offset.
 function text(s,x,y,z,fill,al,wt){
  s=String(s);const p=String(fill||'');
  const col=(!fill||fill==='white'||p==='#fff'||p==='#ffffff')?INK:fill;
  g.save();g.font='800 '+Math.round(z*1.06)+'px '+FONT;
  g.textAlign=al||'center';g.textBaseline='middle';g.fillStyle=col;g.fillText(s,x,y);g.restore()}

 Object.assign(window.HW,{box,star,poly,line,text});

 // Frame-frame awal (sebelum file ini termuat) bisa melempar exception di tengah
 // g.save()/clip() dan menyisakan clip nyangkut yang memotong banner/dock selamanya.
 // Kosongkan sisa stack state canvas (restore() pada stack kosong = no-op, aman).
 for(let i=0;i<300;i++)g.restore();
 g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;

 // 8) Materi jenjang & mapel (dari tools/enrich_materi.cjs) dipakai saat bermain.
 const RM={
  'Neraca persamaan':['ax + b = cx + d  →  (a−c)x = d−b','Apa yang dilakukan di satu sisi harus dilakukan di sisi lain'],
  'Model pecahan':['a/b = (a×k)/(b×k)','Penyebut sama baru bisa dijumlah'],
  'Nilai tempat':['123 = 1×100 + 2×10 + 3×1','Posisi menentukan nilai, bukan bentuk angkanya'],
  'Laboratorium grafik':['y = ax + b; gradien m = Δy/Δx','Grafik menceritakan hubungan dua besaran'],
  'Eksplorasi data':['mean = Σx / n; median = nilai tengah','Rata-rata sensitif terhadap nilai ekstrem'],
  'Jelajah sel':['sel → jaringan → organ → sistem','Unit terkecil yang hidup adalah sel'],
  'Organ tubuh':['struktur mengikuti fungsi','Bentuk organ sesuai tugasnya'],
  'Fotosintesis':['6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂','Cahaya mengubah air dan CO₂ jadi gula'],
  'Rantai makanan':['produsen → konsumen → dekomposer','Energi menyusut di setiap tingkat'],
  'Persilangan Mendel':['Aa × Aa → 1AA : 2Aa : 1aa','Fenotipe dominan muncul 3 : 1'],
  'Setarakan reaksi':['jumlah atom kiri = jumlah atom kanan','Koefisien bisa diubah, indeks tidak'],
  'Wujud & kalor':['Q = m × c × ΔT','Panas mengalir dari panas ke dingin'],
  'Skala pH':['pH = −log[H⁺]','pH < 7 asam, pH > 7 basa'],
  'Bangun atom':['nomor atom = jumlah proton','Elektron menentukan sifat kimia'],
  'Rangkaian listrik':['V = I × R; R seri = ΣR','Arus sama di rangkaian seri'],
  'Cermin & cahaya':['1/f = 1/s + 1/s′','Cahaya memantul dengan sudut sama'],
  'Bandul':['T = 2π√(L/g)','Periode bergantung panjang tali, bukan massa'],
  'Susun kata':['huruf awal + pola suku kata','Pola membantu mengenali kata baru'],
  'Susun kalimat':['Subjek + Predikat + Keterangan','Kalimat runtut lebih mudah dipahami'],
  'Dialog & jawaban':['pertanyaan + jawaban yang relevan','Jawab sesuai konteks, bukan hafalan'],
  'Peta kepulauan':['skala = jarak peta / jarak nyata','Arah utara selalu di atas peta'],
  'Urutan peristiwa':['sebab → peristiwa → akibat','Kronologi membantu logika sejarah'],
  'Program robot':['input → proses → output','Robot mengikuti perintah urut'],
  'Anggaran':['pemasukan − pengeluaran = sisa','Prioritas menentukan alokasi'],
  'Bengkel angka':['a + b = c ⇒ c − b = a','Cek jawaban dengan operasi balik'],
  'Aksi dan dampak':['tindakan → dampak → refleksi','Setiap pilihan punya konsekuensi'],
  'Percakapan situasional':['Where is the book? → It is on the table','Tanya jawab memakai konteks tempat'],
  'Kaktus':['air + cahaya → pertumbuhan','Kaktus menyimpan air di batang']
 };
 {const s0=window.startLevel;
  window.startLevel=function(){
   s0.apply(this,arguments);
   const gname=(typeof GN!=='undefined'&&GN[gi])||'';
   const row=(window.MATERI&&window.MATERI[gname]&&window.MATERI[gname][li])||null;
   if(row){L.topic=row.t;L.rumus=row.r;L.insight=row.i;L.materiSubject=row.s}
   const fx=RM[L.t];
   if(fx){L.topic=L.t;L.rumus=fx[0];L.insight=fx[1]}
  }}

 // 9) Tampilkan rumus + insight sebagai pita kecil saat level berjalan.
 {const f0=window.frame;
  window.frame=function(t){
   f0(t);
   if(typeof cur==='undefined'||cur!=='play'||typeof L==='undefined'||!L||!L.rumus)return;
   const cw=cv.width,ch=cv.height,u=Math.min(cw/800,ch/450)||1;
   let txt='RUMUS: '+L.rumus+'  •  '+L.insight;
   g.save();g.setTransform(1,0,0,1,0,0);
   const fs=Math.max(11,Math.round(12*u));g.font='700 '+fs+'px '+FONT;
   const maxW=cw*.52,sf=window.SAFE||{},kk=innerWidth?cw/innerWidth:1;
   while(g.measureText(txt).width>maxW-24*u&&txt.length>12)txt=txt.slice(0,-3)+'…';
   const bw=g.measureText(txt).width+24*u,bh=26*u,x=(cw-bw)/2,y=(sf.t||0)*kk+Math.max(ch*.03,9*u);
   g.globalAlpha=.95;g.fillStyle='#ffffff';g.beginPath();g.roundRect(x,y,bw,bh,10*u);g.fill();
   g.globalAlpha=1;g.fillStyle='#3f3f3f';g.textAlign='center';g.textBaseline='middle';g.fillText(txt,cw/2,y+bh/2);
   g.restore();
  }}
})();
