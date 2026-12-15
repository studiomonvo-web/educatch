// v35: touch-first mobile-game HUD polish + tactile number-building (no multiple-choice).
(() => {
  // Replace answer-wire multiple-choice with a playful number workshop.
  const numberGame = {
    init(){
      const answer = String(L.c.a ?? '').trim();
      const digits = [...answer];
      this.variant=(gi*7+li)%3;
      this.answer=answer;
      this.target=Number(answer);
      this.active=-1;
      this.value=0;
      this.dragY=0;
      this.min=Math.min(0,Math.floor(this.target/10)*10);
      this.max=Math.max(20,Math.ceil(this.target*1.2/10)*10);
      this.reels=digits.filter(x=>/\d/.test(x)).map(()=>0);
      const pool = [...digits];
      const extras = Math.max(2, 6 - digits.length);
      for(let i=0;i<extras;i++) pool.push(String(Math.floor(Math.random()*10)));
      shuffle(pool);
      const tileGap=Math.min(104,620/Math.max(1,pool.length-1));
      this.tiles = pool.map((v,i)=>({v,homeX:W/2-(pool.length-1)*tileGap/2+i*tileGap,homeY:340,x:W/2-(pool.length-1)*tileGap/2+i*tileGap,y:340,slot:-1,used:false,scale:1}));
      this.slots = digits.map((_,i)=>({x:W/2+(i-(digits.length-1)/2)*72,y:228,value:null,tile:-1,pop:0}));
      this.drag=-1; this.dx=0; this.dy=0; this.feedback=''; this.feedbackT=0; this.lock=false;
      L.p=this.variant===0?'Seret keping angka ke ruang kosong':this.variant===1?'Geser pengatur untuk memilih hasil':'Geser roda angka ke atas atau bawah';
    },
    draw(dt){
      const s=this;
      s.feedbackT=Math.max(0,s.feedbackT-dt);
      tx(L.c.q||'Rakit hasil hitungan',W/2,112,Math.min(24,W/22),'#fff');
      if(s.variant===1){
        tx('ATUR NILAINYA',W/2,188,14,'#fff4c2');
        const x0=130,x1=670,y=290,pct=(s.value-s.min)/Math.max(1,s.max-s.min),kx=x0+Math.max(0,Math.min(1,pct))*(x1-x0);
        rr(x0,y-9,x1-x0,18,9,'#ffffff55',null);rr(x0,y-9,Math.max(18,kx-x0),18,9,'#66d7c4',null);
        g.beginPath();g.arc(kx,y,27,0,Math.PI*2);g.fillStyle='#ffe08a';g.fill();
        tx(String(Math.round(s.value)),W/2,238,42,'#fff');tx(String(s.min),x0,y+44,13,'#ffffffcc');tx(String(s.max),x1,y+44,13,'#ffffffcc');
        tx('Geser bulatan sampai hasilnya terasa pas',W/2,365,15,'#ffffffcc');
        rr(W/2-98,H-56,196,48,22,'#62cf98',null);tx('PERIKSA',W/2,H-32,17,'#173e37');
        if(s.feedbackT>0){rr(W/2-145,H-120,290,38,19,'#fff',null);tx(s.feedback,W/2,H-101,14,'#34435d')}
        return;
      }
      if(s.variant===2){
        tx('PUTAR RODA ANGKA',W/2,185,14,'#fff4c2');
        const n=s.reels.length,gap=Math.min(90,440/Math.max(1,n)),start=W/2-(n-1)*gap/2;
        s.reels.forEach((d,i)=>{const x=start+i*gap;rr(x-31,225,62,118,18,'#ffffff20',null);tx((d+9)%10,x,249,18,'#ffffff88');rr(x-27,267,54,38,13,'#ffe08a',null);tx(String(d),x,286,27,'#263650');tx((d+1)%10,x,326,18,'#ffffff88')});
        tx('Usap roda ke atas atau bawah',W/2,370,15,'#ffffffcc');rr(W/2-98,H-56,196,48,22,'#62cf98',null);tx('PERIKSA',W/2,H-32,17,'#173e37');
        if(s.feedbackT>0){rr(W/2-145,H-120,290,38,19,'#fff',null);tx(s.feedback,W/2,H-101,14,'#34435d')}
        return;
      }
      rr(W/2-150,150,300,8,4,'#ffffff40',null);
      rr(W/2-150,150,Math.max(18,300*(s.slots.filter(x=>x.value!==null).length/Math.max(1,s.slots.length))),8,4,'#ffd166',null);
      tx('RACIK HASILMU',W/2,180,13,'#fff4c2');
      s.slots.forEach((q,i)=>{
        q.pop=Math.max(0,q.pop-dt*3);
        const z=1+q.pop*.12;
        g.save();g.translate(q.x,q.y);g.scale(z,z);
        rr(-29,-37,58,74,18,q.value===null?'#ffffff30':'#fff1bf',q.value===null?'#ffffff80':'#ffe17a');
        if(q.value!==null)tx(q.value,0,1,33,'#323447');else tx('·',0,1,34,'#ffffffcc');
        g.restore();
      });
      s.tiles.forEach((t,i)=>{
        if(s.drag===i)return;
        if(t.used)return;
        const pulse=1+Math.sin(T*4+i)*.035;
        g.save();g.translate(t.x,t.y);g.scale(pulse,pulse);
        rr(-35,-28,70,54,17,['#ffb45f','#71c9b2','#8eacf5','#ed8da8','#b48be0','#80bfe9'][i%6],null);
        tx(t.v,0,1,30,'#fff');
        g.restore();
      });
      if(s.drag>=0){const t=s.tiles[s.drag];g.save();g.translate(t.x,t.y);g.rotate(Math.sin(T*15)*.06);rr(-38,-31,76,62,19,'#ffbd58',null);tx(t.v,0,1,32,'#fff');g.restore()}
      const ready=s.slots.length>0&&s.slots.every(q=>q.value!==null);
      const by=H-30;
      rr(W/2-98,by-26,196,52,24,ready?'#62cf98':'#ffffff25',null);
      tx('PERIKSA',W/2,by,18,ready?'#173e37':'#ffffff99');
      if(s.feedbackT>0){rr(W/2-145,by-83,290,40,20,s.feedback==='Pas banget! ✨'?'#55c98b':'#323447ee',null);tx(s.feedback,W/2,by-63,15,'#fff')}
      if(!done)tx('Geser angka ke ruang kosong',W/2,286,13,'#ffffffbb');
    },
    down(p){
      if(done)return;
      const s=this;
      if(s.variant===1){if(p.y>H-100){this.checkAnswer(String(Math.round(s.value)));return}if(p.y>230&&p.y<340){this.slider=1;this.setSlider(p.x)}return}
      if(s.variant===2){if(p.y>H-100){this.checkAnswer(s.reels.join(''));return}const gap=Math.min(90,440/Math.max(1,s.reels.length)),start=W/2-(s.reels.length-1)*gap/2;for(let i=0;i<s.reels.length;i++)if(Math.abs(p.x-(start+i*gap))<34&&p.y>220&&p.y<350){s.active=i;s.dragY=p.y;return}return}
      if(p.y>H-100&&s.slots.every(q=>q.value!==null)){
        this.checkAnswer(s.slots.map(q=>q.value).join(''));
        return;
      }
      for(let i=s.slots.length-1;i>=0;i--){const q=s.slots[i];if(q.value!==null&&Math.hypot(p.x-q.x,p.y-q.y)<40){const t=s.tiles[q.tile];if(t){t.used=false;t.slot=-1;t.x=t.homeX;t.y=t.homeY}q.value=null;q.tile=-1;q.pop=.25;noise(.03,.1,1100);return}}
      for(let i=s.tiles.length-1;i>=0;i--){const t=s.tiles[i];if(!t.used&&Math.hypot(p.x-t.x,p.y-t.y)<48){s.drag=i;s.dx=p.x-t.x;s.dy=p.y-t.y;tone(440,.06,'triangle',.12);buzz(8);return}}
    },
    setSlider(x){this.value=this.min+Math.max(0,Math.min(1,(x-130)/540))*(this.max-this.min)},
    checkAnswer(guess){const s=this;if(String(guess)===s.answer){s.feedback='Pas, lanjut!';s.feedbackT=1.8;if(s.slots)s.slots.forEach(q=>q.pop=.5);puff(W/2,300,'#ffe17a',22);tone(660,.16,'sine',.15);tone(880,.22,'sine',.12,.08);buzz([16,30,40]);setTimeout(()=>win(),250)}else{s.feedback='Belum pas — coba lagi';s.feedbackT=2;fail('Coba susun hasil hitunganmu lagi.');tone(190,.12,'triangle',.08)}},
    move(p){if(this.variant===1&&this.slider){this.setSlider(p.x);return}if(this.variant===2&&this.active>=0){const d=Math.trunc((this.dragY-p.y)/24);if(d){this.reels[this.active]=(this.reels[this.active]+d%10+10)%10;this.dragY-=d*24}return}if(this.drag>=0){const t=this.tiles[this.drag];t.x=p.x-this.dx;t.y=p.y-this.dy}},
    up(p){
      if(this.variant===1){this.slider=0;return}
      if(this.variant===2){this.active=-1;return}
      if(this.drag<0)return;
      const s=this,t=s.tiles[this.drag];
      let q=s.slots.filter(a=>a.value===null).sort((a,b)=>Math.hypot(p.x-a.x,p.y-a.y)-Math.hypot(p.x-b.x,p.y-b.y))[0];
      if(q&&Math.hypot(p.x-q.x,p.y-q.y)<65){q.value=t.v;q.tile=this.drag;q.pop=.45;t.used=true;t.slot=s.slots.indexOf(q);t.x=q.x;t.y=q.y;land(t,t.slot%5,'#ffe17a')}
      else{t.x=t.homeX;t.y=t.homeY;noise(.04,.08,900,'lowpass')}
      s.drag=-1;
    }
  };
  const originalCalc35=M.calc;
  const usesNumberWorkshop35=()=>!!(L&&L.m0==='calc'&&!L.X&&L.c&&L.c.a!==undefined);
  M.calc={
    land:originalCalc35.land,
    init(){return (usesNumberWorkshop35()?numberGame:originalCalc35).init.call(usesNumberWorkshop35()?numberGame:originalCalc35)},
    draw(dt){const m=usesNumberWorkshop35()?numberGame:originalCalc35;return m.draw.call(m,dt)},
    down(p){const m=usesNumberWorkshop35()?numberGame:originalCalc35;return m.down.call(m,p)},
    move(p){const m=usesNumberWorkshop35()?numberGame:originalCalc35;return m.move.call(m,p)},
    up(p){const m=usesNumberWorkshop35()?numberGame:originalCalc35;return m.up.call(m,p)}
  };

  const startLevelBeforeNumber35=startLevel;
  startLevel=function(){
    startLevelBeforeNumber35();
    if(usesNumberWorkshop35() && L.m==='calc'){
      L.m='calc'; // v57: judul level tidak lagi ditimpa 'Bengkel angka' — topik asli dipertahankan
      setWH(800,450);
      M.calc.init();
    }
  };

  // Preserve the existing blue cartoon sea backdrop in both menus and every game.

  // Upgrade the shared play HUD to a compact, high-contrast mobile-game shell.
  // Keep the established virtual stage and all existing level artwork intact.
  const style=document.createElement('style');
  style.textContent=`
    html,body{margin:0;width:100%;height:100%;overflow:hidden;background:#202437;touch-action:none;overscroll-behavior:none;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent}
    canvas{display:block;width:100%;height:100%;object-fit:contain;touch-action:none}
  `;
  document.head.appendChild(style);
  const originalFrame=frame;
  frame=function(t){originalFrame(t)};
})();
