// v33: all-choice cleanup — civic becomes direct drag-and-drop action.
// Visual assets, background, icon set, stage size, and navigation remain untouched.
(() => {
  const civicDrag24 = {
    init(){
      const s = SIT24[Math.min((li + gi) % SIT24.length, SIT24.length - 1)];
      const order = shuffle([0,1,2]);
      this.st = { step:0, order, drag:null, x:0, y:0, score:0 };
      L.p = 'Seret tindakan yang tepat ke zona aksi';
    },
    draw(dt){
      const s = SIT24[Math.min(this.st.step, SIT24.length - 1)];
      hdr24(s[0], 'AKSI '+Math.min(this.st.step + 1, SIT24.length) + '/'+SIT24.length+' · '+(L.s||''));
      rr(150,148,500,62,18,'#ffffff22',null);
      tx('ZONA AKSI',W/2,179,15,'#ffe27a');
      tx('Seret kartu ke sini, lalu lepaskan',W/2,202,12,'#ffffffbb');
      const order = this.st.order;
      order.forEach((idx,pos)=>{
        const x=92+pos*220, y=280;
        const held=this.st.drag===idx;
        const c=s[3][idx]>0?'#3ecf7255':s[3][idx]<0?'#ff575755':'#ffd16655';
        if(!held) rr(x,y,196,72,14,c,null);
        if(held) rr(this.st.x-98,this.st.y-36,196,72,14,c,null);
        tx(s[1][idx],held?this.st.x:x+98,held?this.st.y:y+36,14,'#fff');
      });
      if(this.st.drag!==null){
        g.strokeStyle='rgba(255,255,255,.75)';g.lineWidth=5;g.setLineDash([8,8]);
        g.strokeRect(166,156,468,48);g.setLineDash([]);
      }
      tx('Tarik kartu, jangan hanya mengetuk',W/2,404,13,'#ffffffaa');
      if(done)tx('Aksi tepat! Empati dan tanggung jawab terlihat dari tindakanmu.',W/2,432,12,'#7dff9a');
    },
    down(p){
      if(done)return;
      const s=SIT24[Math.min(this.st.step, SIT24.length - 1)];
      this.st.drag=null;
      this.st.order.forEach((idx,pos)=>{
        if(p.x>=92+pos*220&&p.x<=288+pos*220&&p.y>=280&&p.y<=352){
          this.st.drag=idx; this.st.x=p.x; this.st.y=p.y; tone(420,.06,'triangle',.12); buzz(8);
        }
      });
    },
    move(p){
      if(this.st.drag!==null){this.st.x=p.x;this.st.y=p.y;}
    },
    up(p){
      const idx=this.st.drag;
      this.st.drag=null;
      if(idx===null||done)return;
      if(p.x>=150&&p.x<=650&&p.y>=140&&p.y<=220){
        if(SIT24[Math.min(this.st.step,SIT24.length-1)][3][idx]>0){
          this.st.score++; puff(W/2,180,'#7dff9a',12); tone(640,.18,'triangle',.14); buzz(18);
          this.st.step++;
          if(this.st.step>=SIT24.length){say('Semua tindakan tepat. Kamu membantu dengan empati dan tanggung jawab.',5);win();}
        }else{ fail('Aksi itu belum membantu. Seret kartu lain ke zona aksi.'); tone(170,.14,'square',.08); buzz([20,20]); }
      }
    }
  };
  LAB24.civicDrag = civicDrag24;
  const oldStart33 = startLevel;
  startLevel = function(){
    oldStart33();
    if(L && L.X && L.X.k === 'civic'){
      L.X = {k:'civicDrag'};
      L.m='lab'; L.t='Aksi dan dampak';
      setWH(800,450); M.lab.init();
    }
  };
})();
