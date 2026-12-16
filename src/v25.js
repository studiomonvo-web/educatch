// ===== v25: mekanik baru per topik + router yang benar =====
// Dipasang SETELAH v24. v24 (story/civic/healthlab/binary/timeline/atlas/
// compose/molecule/ramp/geom) tetap dipakai lewat M.lab + L.X.k.
// Tambahan di v25: pecahan, neraca persamaan, lab grafik, rangkaian listrik,
// wujud & kalor, jelajah sel, dan eksplorasi data.
(() => {
const H25 = (main, sub) => {
  wrap(main, 44).slice(0, 2).forEach((s, i) => tx(s, W / 2, 86 + i * 21, 18, '#fff'));
  if (sub) tx(sub, W / 2, 133, 13, '#ffe27a');
};
const in25 = (p, x, y, w, h) => p.x >= x && p.x <= x + w && p.y >= y && p.y <= y + h;
const tk25 = () => { tone(520, .06, 'triangle', .12); buzz(6); };
const val25 = (p, x0, x1) => cl((p.x - x0) / (x1 - x0), 0, 1);
function bar25(x, y, w, v, col) {
  rr(x - 10, y + 2, w + 20, 12, 6, 'rgba(255,255,255,.2)', null);
  rr(x, y + 4, Math.max(4, w * v), 8, 4, col, null);
  ci(x + w * v, y + 8, 12, '#fff');
}
const V24KEYS = ['story', 'civic', 'healthlab', 'binary', 'timeline', 'atlas', 'compose', 'molecule', 'ramp', 'geom'];

// ───────────────────────────── PECAHAN (Matematika) ────────────────────────
let F25 = {};
M.v25frac = {
  land: 1,
  init() {
    const b = pick([3, 4, 5, 6, 8]);
    const k = Math.max(1, Math.min(b - 1, Math.round(b * rnd(.3, .75))));
    F25 = { b, k, sel: Array(b).fill(0) }; L.S = F25;
    L.p = 'Warnai ' + k + '/' + b + ' bagian';
  },
  draw() {
    const S = F25, b = S.b, n = S.sel.reduce((a, c) => a + c, 0);
    const x0 = 104, x1 = 696, bw = (x1 - x0) / b, y = 182, h = 114;
    H25('Pecahan ' + S.k + ' / ' + S.b, 'Satu bar utuh bernilai 1');
    for (let i = 0; i < b; i++) {
      const x = x0 + i * bw;
      rr(x + 3, y, bw - 6, h, 10, S.sel[i] ? '#4a90d9' : 'rgba(255,255,255,.16)', S.sel[i] ? '#ffffff' : 'rgba(255,255,255,.35)');
      if (S.sel[i]) {
        g.strokeStyle = 'rgba(255,255,255,.55)';
        g.lineWidth = 3;
        g.beginPath(); g.moveTo(x + 12, y + h - 12); g.lineTo(x + bw - 12, y + 12); g.stroke();
      }
      tx(String(i + 1), x + bw / 2, y + h + 18, 12, 'rgba(255,255,255,.7)');
    }
    tx(n + ' / ' + b + '  =  ' + (n / b).toFixed(2) + '  =  ' + Math.round(n / b * 100) + '%', W / 2, 336, 20, '#fff');
    tx('Bagian terwarnai: ' + n + ' dari ' + b, W / 2, 366, 14, '#ffffffbb');
    if (!done && n === S.k) {
      say(S.k + '/' + S.b + ' = ' + (S.k / S.b).toFixed(2) + '. Pembilang = bagian terwarnai, penyebut = seluruh bagian.', 5);
      win();
    } else if (!done && n > S.k) tx('Kurangi ' + (n - S.k) + ' bagian lagi', W / 2, 398, 14, '#ffd166');
    else if (!done && n < S.k) tx('Tambah ' + (S.k - n) + ' bagian lagi', W / 2, 398, 14, '#ffd166');
  },
  down(p) {
    if (done) return;
    const S = F25, b = S.b, x0 = 104, x1 = 696, bw = (x1 - x0) / b;
    for (let i = 0; i < b; i++) {
      const x = x0 + i * bw;
      if (p.x > x && p.x < x + bw && p.y > 182 && p.y < 296) {
        S.sel[i] = S.sel[i] ? 0 : 1;
        tk25();
        puff(x + bw / 2, 240, '#74b9ff', 6);
        return;
      }
    }
  },
  move() {}, up() {}
};

// ───────────────────────── NERACA PERSAMAAN (Matematika) ───────────────────
let A25 = {};
const aBtn = (x, y, w, h, t) => {
  rr(x, y, w, h, 9, 'rgba(255,255,255,.22)', 'rgba(255,255,255,.45)');
  tx(t, x + w / 2, y + h / 2, 15, '#fff');
};
M.v25alg = {
  land: 1,
  init() {
    const x = Math.round(rnd(2, 8)), a = Math.round(rnd(1, 3)), b = Math.round(rnd(1, 5));
    A25 = { x, lx: a, ln: b, rx: a - 1, rn: x + b }; L.S = A25;
    L.p = 'Pakai tombol supaya di kiri hanya tersisa x';
  },
  draw() {
    const S = A25, lv = S.lx * S.x + S.ln, rv = S.rx * S.x + S.rn;
    const bal = lv === rv, ang = cl((rv - lv) * .06, -.22, .22);
    H25('Neraca persamaan', 'Lakukan hal yang sama pada kedua sisi');
    tx(S.lx + 'x + ' + S.ln + '   =   ' + S.rx + 'x + ' + S.rn, W / 2, 160, 20, bal ? '#7dff9a' : '#ffb0b0');
    g.save();
    g.translate(400, 104);
    g.rotate(ang);
    rr(-236, -5, 472, 10, 5, '#cfd8dc', null);
    ci(0, 0, 9, '#90a4ae');
    [-236, 236].forEach((px, si) => {
      const cnt = si ? S.rx : S.lx, un = si ? S.rn : S.ln;
      g.strokeStyle = '#b0bec5';
      g.lineWidth = 3;
      g.beginPath(); g.moveTo(px, -4); g.lineTo(px, 34); g.stroke();
      rr(px - 64, 34, 128, 60, 10, 'rgba(255,255,255,.22)', null);
      for (let k = 0; k < Math.min(cnt, 4); k++) {
        const bx = px - 56 + k * 28;
        rr(bx, 44, 24, 38, 5, '#b794f6', null);
        tx('x', bx + 12, 63, 15, '#20233a');
      }
      tx(cnt + 'x', px - 44, 86, 12, '#ffffffcc');
      if (un > 0) { ci(px + 34, 56, 13, '#ffd166'); tx(String(Math.min(un, 99)), px + 34, 56, 12, '#20233a'); }
    });
    g.restore();
    tx(bal ? 'Neraca seimbang' : 'Neraca miring — samakan kedua sisi', W / 2, 206, 13, bal ? '#7dff9a' : '#ffd166');
    const LB = ['−x', '+x', '−1', '+1'];
    LB.forEach((t, i) => aBtn(44 + i * 112, 246, 96, 38, t));
    LB.forEach((t, i) => aBtn(492 + i * 112, 246, 96, 38, t));
    tx('KIRI', 92, 300, 12, '#ffffff99');
    tx('KANAN', 596, 300, 12, '#ffffff99');
    tx('Kiri: ' + S.lx + 'x + ' + S.ln + '   ·   Kanan: ' + S.rx + 'x + ' + S.rn, W / 2, 344, 14, '#ffffffcc');
    if (S.lx === 1 && S.ln === 0 && S.rx === 0 && S.rn === S.x) {
      tx('x = ' + S.rn, W / 2, 392, 30, '#7dff9a');
      if (!done) { say('x = ' + S.rn + '. Karena kedua sisi selalu dikurangi sama banyak, nilai x tidak berubah.', 5); win(); }
    } else if (S.lx === 0) tx('Tidak ada x di kiri. Tambahkan x kembali.', W / 2, 392, 14, '#ffb0b0');
    else if (S.lx === 1 && S.ln === 0 && S.rx === 0 && S.rn !== S.x) tx('Neraca tidak seimbang. Ulangi, kurangi kedua sisi sama banyak.', W / 2, 392, 13, '#ffb0b0');
    else tx('Tujuan: 1x + 0 = 0x + ...', W / 2, 392, 14, '#ffffff99');
  },
  down(p) {
    if (done) return;
    const S = A25;
    for (let si = 0; si < 2; si++) {
      for (let i = 0; i < 4; i++) {
        if (!in25(p, (si ? 492 : 44) + i * 112, 246, 96, 38)) continue;
        tk25();
        if (si === 0) {
          if (i === 0) S.lx = Math.max(0, S.lx - 1);
          if (i === 1) S.lx = Math.min(6, S.lx + 1);
          if (i === 2) S.ln = Math.max(0, S.ln - 1);
          if (i === 3) S.ln = Math.min(40, S.ln + 1);
        } else {
          if (i === 0) S.rx = Math.max(0, S.rx - 1);
          if (i === 1) S.rx = Math.min(6, S.rx + 1);
          if (i === 2) S.rn = Math.max(0, S.rn - 1);
          if (i === 3) S.rn = Math.min(60, S.rn + 1);
        }
      }
    }
  },
  move() {}, up() {}
};

// ───────────────────────── LAB GRAFIK (Matematika) ─────────────────────────
let G25 = {};
M.v25func = {
  land: 1,
  init() {
    const txv = pick([-3, -2, 2, 3]);
    const at = [.5, 1, 1.5, 2][(li + gi) % 4];
    const ct = [-3, -2, 0, 1, 2][(li * 2 + gi) % 5];
    let a0 = 1, c0 = 0, tries = 0; // titik awal SELALU belum terpecahkan (jangan sampai kurva awal kebetulan melewati bintang)
    do { a0 = Math.round((.2 + Math.random() * 2.2) * 10) / 10; c0 = Math.round((-4 + Math.random() * 8) * 2) / 2; tries++; }
    while (Math.abs(a0 * txv * txv + c0 - (at * txv * txv + ct)) < .6 && tries < 40);
    if (Math.abs(a0 * txv * txv + c0 - (at * txv * txv + ct)) < .6) { a0 = Math.max(.2, at - .7); c0 = ct; }
    G25 = { a: a0, c: c0, tx: txv, ty: at * txv * txv + ct, dr: '' }; L.S = G25;
    L.p = 'Atur a dan c agar kurva melewati bintang';
  },
  draw() {
    const S = G25, x0 = 104, x1 = 696, y0 = 78, y1 = 318;
    const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, sx = (x1 - x0) / 10, sy = (y1 - y0) / 14;
    H25('Grafik fungsi y = a·x² + c', 'a = ' + S.a.toFixed(1) + '   c = ' + S.c.toFixed(1) + '   y(' + S.tx + ') = ' + (S.a * S.tx * S.tx + S.c).toFixed(1));
    for (let i = -5; i <= 5; i++) {
      const x = cx + i * sx;
      if (x > x0 && x < x1) { g.strokeStyle = 'rgba(255,255,255,.12)'; g.lineWidth = 1; g.beginPath(); g.moveTo(x, y0); g.lineTo(x, y1); g.stroke(); }
    }
    for (let j = -7; j <= 7; j++) {
      const y = cy + j * sy;
      if (y > y0 && y < y1) { g.strokeStyle = 'rgba(255,255,255,.12)'; g.lineWidth = 1; g.beginPath(); g.moveTo(x0, y); g.lineTo(x1, y); g.stroke(); }
    }
    line(() => { g.moveTo(x0, cy); g.lineTo(x1, cy); }, 2, 'rgba(255,255,255,.6)');
    line(() => { g.moveTo(cx, y0); g.lineTo(cx, y1); }, 2, 'rgba(255,255,255,.6)');
    g.strokeStyle = '#ffd166';
    g.lineWidth = 4;
    g.beginPath();
    let first = true;
    for (let px = x0; px <= x1; px += 2) {
      const xv = (px - cx) / sx, py = cy - (S.a * xv * xv + S.c) * sy;
      if (py < y0 - 60 || py > y1 + 60) { first = true; continue; }
      if (first) { g.moveTo(px, py); first = false; } else g.lineTo(px, py);
    }
    g.stroke();
    const px = cx + S.tx * sx, py = cy - S.ty * sy;
    if (py > y0 - 10 && py < y1 + 10) {
      tx('★', px, py, 28, '#ffe27a');
      tx('(' + S.tx + ', ' + S.ty + ')', px, py - 24, 12, '#ffffffcc');
    }
    tx('a', x0 - 16, 360, 15, '#b794f6');
    bar25(x0, 360, 592, (S.a - .2) / 2.2, '#b794f6');
    tx('c', x0 - 16, 404, 15, '#74b9ff');
    bar25(x0, 404, 592, (S.c + 4) / 8, '#74b9ff');
    tx('geser bar a dan c', x1 - 6, 384, 12, '#ffffff88');
    if (!done && Math.abs(S.a * S.tx * S.tx + S.c - S.ty) < .15) {
      say('Kurva melewati bintang. a mengatur lengkung parabola, c menggeser grafik naik-turun.', 5);
      win();
    }
  },
  down(p) {
    const S = G25;
    if (in25(p, 94, 346, 612, 30)) { S.dr = 'a'; this.move(p); }
    else if (in25(p, 94, 390, 612, 30)) { S.dr = 'c'; this.move(p); }
  },
  move(p) {
    const S = G25;
    if (!S.dr || done) return;
    const v = val25(p, 104, 696);
    if (S.dr === 'a') S.a = Math.round((.2 + v * 2.2) * 10) / 10;
    else S.c = Math.round((-4 + v * 8) * 2) / 2;
  },
  up() { G25.dr = ''; }
};

// ────────────────────── RANGKAIAN LISTRIK (Fisika) ────────────────────────
let C25 = {};
M.v25circ = {
  land: 1,
  init() {
    C25 = { V: 6, R: 10, tg: [.4, .5, .6, .8, 1, 1.2][(li + gi) % 6], dr: '' }; L.S = C25;
    L.p = 'Atur V dan R supaya arus = ' + C25.tg.toFixed(1) + ' A';
  },
  draw() {
    const S = C25, I = S.V / S.R, P = S.V * I;
    H25('Rangkaian listrik', 'I = V / R      P = V × I');
    g.strokeStyle = '#cfd8dc';
    g.lineWidth = 6;
    g.beginPath();
    g.moveTo(170, 162); g.lineTo(630, 162); g.lineTo(630, 296); g.lineTo(170, 296); g.closePath();
    g.stroke();
    rr(158, 200, 24, 58, 6, '#ffd166', null);
    tx('−', 170, 212, 16, '#20233a');
    tx('+', 170, 248, 16, '#20233a');
    tx('V = ' + S.V.toFixed(1) + ' V', 264, 324, 14, '#ffe27a');
    g.strokeStyle = '#ffb74d';
    g.lineWidth = 5;
    g.beginPath();
    for (let i = 0; i < 6; i++) g.lineTo(272 + i * 22, i % 2 ? 148 : 176);
    g.stroke();
    tx('R = ' + S.R + ' Ω', 372, 136, 14, '#ffb74d');
    const glow = Math.min(1, I / 1.5);
    if (glow > .02) {
      const gr = g.createRadialGradient(640, 229, 4, 640, 229, 70 + 40 * glow);
      gr.addColorStop(0, 'rgba(255,240,150,' + (.7 * glow).toFixed(2) + ')');
      gr.addColorStop(1, 'rgba(255,240,150,0)');
      g.fillStyle = gr;
      g.beginPath(); g.arc(640, 229, 110, 0, 7); g.fill();
    }
    ci(640, 229, 21, 'rgba(255,241,118,' + (.25 + .75 * glow).toFixed(2) + ')');
    g.strokeStyle = '#ffffffcc'; g.lineWidth = 3; g.stroke();
    tx('lampu', 640, 264, 11, '#ffffffbb');
    rr(348, 312, 200, 54, 10, 'rgba(255,255,255,.18)', null);
    tx('A', 370, 339, 20, '#fff');
    tx(I.toFixed(2) + ' A', 464, 339, 20, '#7dff9a');
    tx('P = ' + P.toFixed(1) + ' W', 640, 339, 13, '#ffffffcc');
    tx('V', 92, 386, 15, '#ffd166');
    bar25(104, 386, 592, S.V / 12, '#ffd166');
    tx('R', 92, 424, 15, '#ffb74d');
    bar25(104, 424, 592, (S.R - 2) / 18, '#ffb74d');
    if (!done && Math.abs(I - S.tg) <= .03) {
      say('I = V / R = ' + S.V.toFixed(1) + ' / ' + S.R + ' = ' + I.toFixed(2) + ' A', 5);
      win();
    }
  },
  down(p) {
    const S = C25;
    if (in25(p, 92, 372, 616, 30)) { S.dr = 'V'; this.move(p); }
    else if (in25(p, 92, 410, 616, 30)) { S.dr = 'R'; this.move(p); }
  },
  move(p) {
    const S = C25;
    if (!S.dr || done) return;
    const v = val25(p, 104, 696);
    if (S.dr === 'V') S.V = Math.round(v * 24) / 2;
    else S.R = Math.round(2 + v * 18);
  },
  up() { C25.dr = ''; }
};

// ──────────────────── WUJUD ZAT & KALOR (Fisika/Kimia) ─────────────────────
const B25 = { x0: 120, y0: 150, x1: 660, y1: 330 };
let S25 = {};
M.v25states = {
  land: 1,
  init() {
    const ps = [];
    for (let i = 0; i < 26; i++) ps.push({ x: rnd(B25.x0 + 20, B25.x1 - 20), y: rnd(B25.y0 + 60, B25.y1 - 16), vx: rnd(-1, 1), vy: rnd(-1, 1) });
    S25 = { T: -15, heat: 0, ps, melt: 0, boil: 0 }; L.S = S25;
    L.p = 'Tahan pembakar sampai 120°C';
  },
  draw(dt) {
    const S = S25, burn = S.heat > 0;
    if (!done) {
      if (burn) {
        let r = 34;
        if (Math.abs(S.T) < 3) r = 9;
        if (Math.abs(S.T - 100) < 3) r = 7;
        S.T = Math.min(130, S.T + r * dt);
        if (Math.abs(S.T) < 2) S.melt = 1;
        if (Math.abs(S.T - 100) < 2) S.boil = 1;
      } else S.T = Math.max(-18, S.T - 7 * dt);
    }
    const solid = S.T < 0, gas = S.T >= 100;
    H25('Wujud zat', 'Suhu ' + S.T.toFixed(0) + '°C · ' + (solid ? 'padat' : gas ? 'gas' : 'cair'));
    rr(B25.x0, B25.y0, B25.x1 - B25.x0, B25.y1 - B25.y0, 14, 'rgba(255,255,255,.12)', 'rgba(255,255,255,.35)');
    S.ps.forEach((q, i) => {
      if (!done) {
        if (solid) {
          const c = i % 6, r = (i / 6) | 0;
          const txv = B25.x0 + 46 + c * 34, tyv = B25.y0 + 56 + r * 44;
          q.x += (txv - q.x) * Math.min(1, dt * 5) + Math.sin(T * 7 + i) * .6;
          q.y += (tyv - q.y) * Math.min(1, dt * 5);
        } else {
          const sp = gas ? 74 : 30;
          q.x += q.vx * sp * dt;
          q.y += q.vy * sp * dt;
          q.vx = cl(q.vx + rnd(-1, 1) * dt * 2, -1, 1);
          q.vy = cl(q.vy + rnd(-1, 1) * dt * 2, -1, 1);
          const minY = gas ? B25.y0 + 16 : B25.y0 + (B25.y1 - B25.y0) * .58;
          if (q.x < B25.x0 + 14) { q.x = B25.x0 + 14; q.vx = Math.abs(q.vx); }
          if (q.x > B25.x1 - 14) { q.x = B25.x1 - 14; q.vx = -Math.abs(q.vx); }
          if (q.y < minY) { q.y = minY; q.vy = Math.abs(q.vy); }
          if (q.y > B25.y1 - 14) { q.y = B25.y1 - 14; q.vy = -Math.abs(q.vy); }
        }
      }
      ci(q.x, q.y, gas ? 5 : 6, solid ? '#8ecae6' : gas ? 'rgba(170,214,255,.65)' : '#4a90d9');
    });
    // thermometer
    const tx0 = 700, ty0 = 120, th = 230;
    rr(tx0 - 12, ty0, 24, th, 12, 'rgba(255,255,255,.2)', null);
    const f = cl((S.T + 20) / 150, 0, 1);
    rr(tx0 - 8, ty0 + th - f * th, 16, Math.max(4, f * th), 8, '#e57373', null);
    [-20, 0, 100, 130].forEach(v => {
      const y = ty0 + th - ((v + 20) / 150) * th;
      tx(v + '°', tx0 + 30, y, 11, v === 100 || v === 0 ? '#ffe27a' : '#ffffff99');
    });
    tx('target 120°C', tx0 + 40, ty0 + th - (140 / 150) * th, 11, '#7dff9a');
    // burner
    rr(120, 360, 190, 52, 12, burn ? '#ff7043' : 'rgba(255,112,67,.55)', 'rgba(255,255,255,.4)');
    tx('TAHAN PEMBAKAR', 215, 386, 14, '#fff');
    tx('lepas = dingin perlahan', 215, 422, 11, '#ffffff99');
    if (burn && (Math.abs(S.T) < 3 || Math.abs(S.T - 100) < 3)) {
      rr(330, 360, 350, 52, 12, 'rgba(255,255,255,.16)', null);
      wrap('Suhu berhenti naik: kalor dipakai untuk mengubah wujud.', 40).forEach((s, i) => tx(s, 505, 380 + i * 16, 13, '#ffe27a'));
    } else if (S.melt && S.boil) tx('Dua kali wujud berubah: 0°C mencair, 100°C mendidih', 500, 386, 13, '#ffffffcc');
    if (!done && S.T >= 118) {
      say('Air mendidih di 100°C, lalu suhu gas naik lagi. Kalor mengubah wujud, bukan suhu.', 5);
      win();
    }
  },
  down(p) { if (!done && in25(p, 120, 360, 190, 52)) S25.heat = 1; },
  move() {},
  up() { S25.heat = 0; }
};

// ──────────────────────── JELAJAH SEL (Biologi) ────────────────────────────
const CELL = {
  animal: {
    name: 'Sel hewan',
    o: [
      { n: 'Nukleus', x: 0, y: -6, r: 34, f: 'Pusat kendali sel, menyimpan DNA.' },
      { n: 'Mitokondria', x: -92, y: -46, r: 22, f: 'Respirasi sel: menghasilkan energi (ATP).' },
      { n: 'Retikulum endoplasma', x: 62, y: -46, r: 24, f: 'Menyusun dan mengangkut protein.' },
      { n: 'Aparatus Golgi', x: 70, y: 46, r: 20, f: 'Mengemas protein untuk dikirim keluar sel.' },
      { n: 'Membran sel', x: -104, y: 44, r: 22, f: 'Mengatur zat yang masuk dan keluar sel.' }
    ]
  },
  plant: {
    name: 'Sel tumbuhan',
    o: [
      { n: 'Nukleus', x: -18, y: -10, r: 32, f: 'Pusat kendali sel, menyimpan DNA.' },
      { n: 'Kloroplas', x: -84, y: 34, r: 24, f: 'Fotosintesis: menangkap cahaya matahari.' },
      { n: 'Vakuola', x: 86, y: 4, r: 34, f: 'Menyimpan air dan cadangan makanan.' },
      { n: 'Dinding sel', x: -96, y: -40, r: 22, f: 'Pelindung kuat dari selulosa.' },
      { n: 'Mitokondria', x: 54, y: -48, r: 20, f: 'Respirasi sel: menghasilkan energi (ATP).' }
    ]
  },
  body: {
    name: 'Organ tubuh manusia',
    torso: 1,
    o: [
      { n: 'Jantung', x: 8, y: -44, r: 22, f: 'Memompa darah ke seluruh tubuh.' },
      { n: 'Paru-paru kanan', x: -46, y: -56, r: 30, f: 'Menukar oksigen dan karbon dioksida.' },
      { n: 'Paru-paru kiri', x: 50, y: -56, r: 30, f: 'Menukar oksigen dan karbon dioksida.' },
      { n: 'Hati', x: -34, y: 12, r: 30, f: 'Menyaring darah dan mengolah zat makanan.' },
      { n: 'Lambung', x: 28, y: 4, r: 24, f: 'Mencerna makanan dengan asam lambung.' },
      { n: 'Usus halus', x: 2, y: 62, r: 34, f: 'Menyerap sari-sari makanan.' },
      { n: 'Ginjal', x: -2, y: -6, r: 15, f: 'Menyaring zat sisa menjadi urine.' }
    ]
  }
};
let CL25 = {};
function cellOrganelle(name, x, y, r) {
  const n = name.toLowerCase();
  if (n.indexOf('nukleus') === 0) {
    ci(x, y, r, '#b39ddb');
    g.strokeStyle = '#8e6fb5'; g.lineWidth = 3; g.stroke();
    ci(x + r * .18, y - r * .12, r * .38, '#7e57c2');
    tx('DNA', x - r * .38, y + r * .4, 9, '#ffffffaa');
  } else if (n.indexOf('mitokondria') === 0) {
    g.save(); g.translate(x, y); g.rotate(-.5);
    g.fillStyle = '#ef9a9a'; g.beginPath(); g.ellipse(0, 0, r * 1.35, r * .72, 0, 0, 7); g.fill();
    g.strokeStyle = '#c62828'; g.lineWidth = 2.5; g.stroke();
    g.beginPath(); g.moveTo(-r, 0); for (let i = -3; i <= 3; i++) g.lineTo(i * r * .3, i % 2 ? -r * .4 : r * .4); g.stroke();
    g.restore();
  } else if (n.indexOf('retikulum') === 0) {
    g.strokeStyle = '#ffcc80'; g.lineWidth = r * .4;
    for (let i = -1; i <= 1; i++) { g.beginPath(); g.moveTo(x - r * 1.4, y + i * r * .55); g.bezierCurveTo(x - r * .5, y + i * r * .55 - r, x + r * .5, y + i * r * .55 + r, x + r * 1.4, y + i * r * .55); g.stroke(); }
  } else if (n.indexOf('golgi') > 0 || n.indexOf('aparatus') === 0) {
    g.strokeStyle = '#ffb74d'; g.lineWidth = r * .3;
    for (let i = 0; i < 3; i++) { g.beginPath(); g.arc(x, y + i * r * .45, r * (1.15 - i * .18), Math.PI * 1.15, Math.PI * 1.85); g.stroke(); }
  } else if (n.indexOf('membran') === 0) {
    g.strokeStyle = '#e57373'; g.lineWidth = r * .5;
    g.beginPath(); g.arc(x, y, r, -.7, 1.4); g.stroke();
  } else if (n.indexOf('kloroplas') === 0) {
    g.save(); g.translate(x, y); g.rotate(.4);
    g.fillStyle = '#66bb6a'; g.beginPath(); g.ellipse(0, 0, r * 1.25, r * .8, 0, 0, 7); g.fill();
    g.strokeStyle = '#2e7d32'; g.lineWidth = 2.5; g.stroke();
    for (let i = 0; i < 5; i++) ci(-r * .7 + i * r * .35, (i % 2 ? -1 : 1) * r * .22, r * .13, '#2e7d32');
    g.restore();
  } else if (n.indexOf('vakuola') === 0) {
    ci(x, y, r * 1.3, 'rgba(129,212,250,.55)');
    g.strokeStyle = '#4fc3f7'; g.lineWidth = 3; g.stroke();
  } else if (n.indexOf('dinding') === 0) {
    g.strokeStyle = '#8fb36a'; g.lineWidth = r * .55;
    g.beginPath(); g.arc(x, y, r, -1, .9); g.stroke();
  } else ci(x, y, r, '#90a4ae');
}
M.v25cell = {
  land: 1,
  init() {
    const q = ((L.s || '') + ' ' + (L._t || '') + ' ' + (L.t || '')).toLowerCase();
    const mode = /darah|jantung|paru|ginjal|pencernaan|usus|lambung|hati|organ|peredaran|pernapasan/.test(q) ? 'body'
      : /tumbuhan|daun|klorofil|fotosintesis/.test(q) ? 'plant' : 'animal';
    CL25 = { k: mode, z: 1, ox: 0, oy: 0, dis: [], dr: 0, p0: null, info: -1 }; L.S = CL25; L.O = CELL[mode].o;
    L.p = mode === 'body' ? 'Perbesar dan ketuk 3 organ' : 'Perbesar dan ketuk 3 organel';
  },
  draw(dt) {
    const S = CL25, c = CELL[S.k], z = S.z, cx = 400 + S.ox, cy = 250 + S.oy;
    H25(c.name, 'Perbesaran ' + z.toFixed(2) + '× · ditemukan ' + S.dis.length + '/5');
    if (c.torso) {
      g.fillStyle = '#f3c6a5';
      g.beginPath();
      g.moveTo(cx - 96 * z, cy + 128 * z);
      g.quadraticCurveTo(cx - 118 * z, cy - 40 * z, cx - 58 * z, cy - 100 * z);
      g.quadraticCurveTo(cx - 30 * z, cy - 124 * z, cx, cy - 124 * z);
      g.quadraticCurveTo(cx + 30 * z, cy - 124 * z, cx + 58 * z, cy - 100 * z);
      g.quadraticCurveTo(cx + 118 * z, cy - 40 * z, cx + 96 * z, cy + 128 * z);
      g.closePath();
      g.fill();
      g.strokeStyle = '#c98f6c'; g.lineWidth = 4; g.stroke();
      g.fillStyle = 'rgba(255,255,255,.35)';
      g.beginPath(); g.ellipse(cx, cy - 8 * z, 58 * z, 96 * z, 0, 0, 7); g.fill();
    } else {
      if (S.k === 'plant') {
        g.strokeStyle = '#8fb36a'; g.lineWidth = 12 * z;
        g.beginPath(); g.ellipse(cx, cy, 216 * z, 128 * z, 0, 0, 7); g.stroke();
      }
      g.fillStyle = S.k === 'plant' ? '#e8f6e0' : '#fbe9ee';
      g.beginPath(); g.ellipse(cx, cy, 212 * z, 124 * z, 0, 0, 7); g.fill();
      g.strokeStyle = '#d98fa2'; g.lineWidth = 4; g.beginPath(); g.ellipse(cx, cy, 212 * z, 124 * z, 0, 0, 7); g.stroke();
    }
    c.o.forEach((o, i) => {
      const x = cx + o.x * z, y = cy + o.y * z, r = o.r * z;
      if (c.torso) organ(o.n, x, y, r * 1.15, '#c0392b');
      else cellOrganelle(o.n, x, y, r);
      if (S.dis.indexOf(i) >= 0) {
        g.strokeStyle = S.info === i ? '#ffd166' : 'rgba(255,255,255,.85)';
        g.lineWidth = S.info === i ? 5 : 3;
        g.setLineDash([7, 5]);
        g.beginPath(); g.arc(x, y, r * 1.45, 0, 7); g.stroke();
        g.setLineDash([]);
      }
    });
    rr(690, 150, 74, 44, 10, 'rgba(255,255,255,.22)', null);
    tx('+', 727, 172, 26, '#fff');
    rr(690, 202, 74, 44, 10, 'rgba(255,255,255,.22)', null);
    tx('−', 727, 224, 26, '#fff');
    if (S.info >= 0) {
      const o = c.o[S.info];
      rr(48, 352, 700, 74, 14, 'rgba(32,35,58,.78)', 'rgba(255,255,255,.35)');
      tx(o.n, 70, 374, 15, '#ffe27a', 'left');
      wrap(o.f, 66).slice(0, 2).forEach((s, i) => tx(s, 70, 396 + i * 18, 13, '#fff', 'left'));
    } else {
      tx('Seret untuk menggeser · ketuk organel untuk mengenalnya', W / 2, 404, 13, '#ffffffbb');
    }
    if (!done && S.dis.length >= 3) {
      say(S.k === 'body' ? 'Tiga organ dikenali. Setiap organ bekerja dalam sistem yang saling bergantung.' : 'Kamu sudah mengenali 3 organel. Setiap organel punya tugas berbeda di dalam sel.', 5);
      win();
    }
  },
  down(p) {
    const S = CL25;
    if (in25(p, 690, 150, 74, 44)) { S.z = Math.min(1.35, Math.round((S.z + .1) * 100) / 100); tk25(); return; }
    if (in25(p, 690, 202, 74, 44)) { S.z = Math.max(.75, Math.round((S.z - .1) * 100) / 100); tk25(); return; }
    S.p0 = p;
    S.dr = 0;
  },
  move(p) {
    const S = CL25;
    if (!S.p0 || done) return;
    if (Math.hypot(p.x - S.p0.x, p.y - S.p0.y) > 8) S.dr = 1;
    if (S.dr) {
      S.ox = cl(S.ox + p.x - S.p0.x, -70, 70);
      S.oy = cl(S.oy + p.y - S.p0.y, -40, 40);
      S.p0 = p;
    }
  },
  up(p) {
    const S = CL25;
    const moved = S.dr;
    S.p0 = null;
    S.dr = 0;
    if (moved || done || !p) return;
    const c = CELL[S.k], z = S.z;
    let best = -1, bd = 1e9;
    c.o.forEach((o, i) => {
      const d = Math.hypot(p.x - (400 + S.ox + o.x * z), p.y - (250 + S.oy + o.y * z));
      if (d < o.r * z + 14 && d < bd) { bd = d; best = i; }
    });
    if (best < 0) return;
    S.info = best;
    if (S.dis.indexOf(best) < 0) {
      S.dis.push(best);
      tone(520 + S.dis.length * 90, .2, 'sine', .18);
      puff(p.x, p.y, '#ffe27a', 8);
      buzz(10);
    }
  }
};

// ──────────────────── NILAI TEMPAT (Matematika SD) ─────────────────────────
let P25 = {};
M.v25place = {
  land: 1,
  init() {
    const tg = [Math.round(rnd(12, 59)), Math.round(rnd(105, 480)), Math.round(rnd(120, 860))][gi % 3];
    P25 = { tg, c: [0, 0, 0] }; L.S = P25;
    L.p = 'Susun blok sampai nilainya ' + tg;
  },
  draw() {
    const S = P25, mul = [100, 10, 1], lab = ['RATUSAN', 'PULUHAN', 'SATUAN'];
    const total = S.c[0] * 100 + S.c[1] * 10 + S.c[2];
    H25('Nilai tempat', 'Target ' + S.tg + ' · total sekarang ' + total);
    for (let i = 0; i < 3; i++) {
      const x = 92 + i * 210, y = 168, w = 186, h = 150;
      rr(x, y, w, h, 14, 'rgba(255,255,255,.14)', 'rgba(255,255,255,.35)');
      tx(lab[i], x + w / 2, y + 16, 12, '#ffffffbb');
      tx(String(S.c[i] * mul[i]), x + w / 2, y + h - 16, 20, '#ffe27a');
      for (let k = 0; k < S.c[i]; k++) {
        const bx = x + 14 + (k % 6) * 26, by = y + 32 + ((k / 6) | 0) * 26;
        if (i === 0) rr(bx, by, 22, 22, 3, '#8ecae6', '#ffffff88');
        else if (i === 1) rr(bx + 6, by, 9, 22, 2, '#b794f6', '#ffffff88');
        else ci(bx + 10, by + 10, 8, '#ffd166');
      }
      rr(x + 18, y + h - 44, 44, 34, 8, 'rgba(255,255,255,.25)', null);
      tx('−', x + 40, y + h - 26, 22, '#fff');
      rr(x + 72, y + h - 44, 44, 34, 8, 'rgba(255,255,255,.25)', null);
      tx('+', x + 94, y + h - 26, 22, '#fff');
    }
    tx(S.c[0] + ' ratusan + ' + S.c[1] + ' puluhan + ' + S.c[2] + ' satuan', W / 2, 354, 16, '#fff');
    tx('= ' + S.c[0] * 100 + ' + ' + S.c[1] * 10 + ' + ' + S.c[2] + ' = ' + total, W / 2, 384, 18, '#7dff9a');
    if (!done && total === S.tg) {
      say('Setiap pindah satu kolom ke kiri, nilainya jadi 10 kali lipat.', 5);
      win();
    }
  },
  down(p) {
    if (done) return;
    for (let i = 0; i < 3; i++) {
      const x = 92 + i * 210, y = 168, h = 150;
      if (in25(p, x + 18, y + h - 44, 44, 34)) { P25.c[i] = Math.max(0, P25.c[i] - 1); tk25(); return; }
      if (in25(p, x + 72, y + h - 44, 44, 34)) { P25.c[i] = Math.min(9, P25.c[i] + 1); tk25(); return; }
    }
  },
  move() {}, up() {}
};

// ──────────────────────── ASAM, BASA & pH (Kimia) ──────────────────────────
let PH25 = {};
M.v25ph = {
  land: 1,
  init() {
    PH25 = { tg: [3, 5, 7, 9, 11][(li + gi) % 5], ac: 0, ba: 0, dr: '' }; L.S = PH25;
    L.p = 'Tambah larutan sampai pH = ' + PH25.tg;
  },
  draw(dt) {
    const S = PH25, ph = cl(7 + S.ba - S.ac, 1, 14);
    const hue = (1 - (ph - 1) / 13) * 285;
    const col = 'hsl(' + hue.toFixed(0) + ',80%,58%)';
    H25('Skala pH', 'pH ' + ph + ' · ' + (ph < 6.5 ? 'asam' : ph > 7.5 ? 'basa' : 'netral'));
    beaker(300, 168, 180, 170, .78, col, sy => {
      for (let i = 0; i < 10; i++) {
        const t = (T * .5 + i * .13) % 1;
        ci(320 + (i * 37 % 140), sy + 10 + t * (330 - sy - 14), 2.5, 'rgba(255,255,255,.55)');
      }
    });
    tx(ph < 6.5 ? 'asam' : ph > 7.5 ? 'basa' : 'netral', 390, 356, 16, '#fff');
    // pH meter
    const mx = 620, mt = 120, mh = 230;
    rr(mx - 12, mt, 24, mh, 12, 'rgba(255,255,255,.2)', null);
    const f = cl((14 - ph) / 13, 0, 1);
    rr(mx - 8, mt + 8, 16, Math.max(4, (mh - 16) * f), 8, col, null);
    for (let v = 0; v <= 14; v += 2) {
      const y = mt + 8 + (mh - 16) * (1 - v / 14);
      tx(String(v), mx + 26, y, 10, '#ffffff99');
    }
    const ty = mt + 8 + (mh - 16) * (1 - S.tg / 14);
    g.setLineDash([6, 5]);
    line(() => { g.moveTo(mx - 24, ty); g.lineTo(mx + 16, ty); }, 3, '#7dff9a');
    g.setLineDash([]);
    tx('target ' + S.tg, mx + 48, ty, 11, '#7dff9a');
    // controls
    rr(120, 380, 130, 46, 10, '#e57373', null); tx('− asam', 185, 403, 14, '#fff');
    rr(262, 380, 130, 46, 10, '#ef5350', null); tx('+ asam', 327, 403, 14, '#fff');
    rr(430, 380, 130, 46, 10, '#64b5f6', null); tx('+ basa', 495, 403, 14, '#fff');
    rr(572, 380, 130, 46, 10, '#1e88e5', null); tx('− basa', 637, 403, 14, '#fff');
    tx('indikator universal: merah = asam, biru = basa', W / 2, 348, 12, '#ffffffaa');
    if (!done && ph === S.tg) {
      say('pH ' + ph + '. Menambah asam menurunkan pH, menambah basa menaikkannya.', 5);
      win();
    }
  },
  down(p) {
    if (done) return;
    const S = PH25;
    if (in25(p, 120, 380, 130, 46)) { S.ac = Math.max(0, S.ac - 1); tk25(); }
    else if (in25(p, 262, 380, 130, 46)) { S.ac = Math.min(9, S.ac + 1); tk25(); }
    else if (in25(p, 430, 380, 130, 46)) { S.ba = Math.min(9, S.ba + 1); tk25(); }
    else if (in25(p, 572, 380, 130, 46)) { S.ba = Math.max(0, S.ba - 1); tk25(); }
  },
  move() {}, up() {}
};

// ─────────────────────── EKSPLORASI DATA (Matematika) ──────────────────────
let D25 = {};
M.v25data = {
  land: 1,
  init() {
    const v = [];
    for (let i = 0; i < 5; i++) v.push(Math.round(rnd(2, 9)));
    D25 = { v, tg: [4, 5, 6, 7][(li + gi) % 4], dr: -1 }; L.S = D25;
    L.p = 'Ubah tinggi batang sampai rata-rata = ' + D25.tg;
  },
  draw() {
    const S = D25, n = S.v.length, sum = S.v.reduce((a, b) => a + b, 0), mean = sum / n;
    const sorted = [...S.v].sort((a, b) => a - b);
    H25('Rata-rata data', 'Target rata-rata = ' + S.tg);
    const x0 = 150, bw = 80, bas = 316;
    S.v.forEach((v, i) => {
      const x = x0 + i * 110;
      rr(x, bas - v * 20, bw, Math.max(4, v * 20), 8, i === S.dr ? '#ffd166' : '#74b9ff', null);
      tx(String(v), x + bw / 2, bas - v * 20 - 16, 16, '#fff');
    });
    line(() => { g.moveTo(x0 - 20, bas); g.lineTo(x0 + n * 110, bas); }, 4, '#ffffff88');
    const my = bas - Math.min(10, S.tg) * 20;
    g.setLineDash([8, 6]);
    line(() => { g.moveTo(x0 - 20, my); g.lineTo(x0 + n * 110, my); }, 3, '#7dff9a');
    g.setLineDash([]);
    tx('rata-rata ' + mean.toFixed(2) + '   median ' + sorted[2] + '   jangkauan ' + (sorted[4] - sorted[0]), W / 2, 350, 15, '#fff');
    tx('Jumlah data ' + sum + ' ÷ ' + n + ' batang = ' + mean.toFixed(2), W / 2, 380, 14, '#ffffffbb');
    tx('seret batang ke atas / ke bawah', W / 2, 408, 12, '#ffffff88');
    if (!done && Math.abs(mean - S.tg) < .01) {
      say('Rata-rata = jumlah semua data ÷ banyak data = ' + S.tg + '.', 5);
      win();
    }
  },
  down(p) {
    const x0 = 150, bw = 80;
    for (let i = 0; i < 5; i++) {
      const x = x0 + i * 110;
      if (in25(p, x, 120, bw, 210)) {
        D25.dr = i;
        D25.v[i] = cl(Math.round((316 - p.y) / 20), 0, 10);
        tk25();
        return;
      }
    }
  },
  move(p) {
    if (D25.dr < 0 || done) return;
    D25.v[D25.dr] = cl(Math.round((316 - p.y) / 20), 0, 10);
  },
  up() { D25.dr = -1; }
};

// ─────────────────────────── KONTEN TAMBAHAN ───────────────────────────────
// Variasi percakapan & situasi (dipakai modul v24 lewat M.lab).
try {
  SEN24.en.push(
    ['At the canteen: order food politely.', ['I', 'would', 'like', 'fried', 'rice', ',', 'please', '?'], 'Seller: Here you are. Enjoy your meal!', '"I would like ..." is a polite order.'],
    ['You are late to class.', ['I', 'am', 'sorry', 'I', 'am', 'late', '?'], 'Teacher: Please come in and sit down.', 'Saying sorry before explaining is polite.'],
    ['At the library: ask where a book is.', ['Where', 'can', 'I', 'find', 'this', 'book', '?'], 'Librarian: It is on the second shelf.', '"Where can I ...?" asks for a place.']
  );
  SEN24.id.push(
    ['Di kantin: memesan makanan.', ['Saya', 'mau', 'memesan', 'nasi', 'goreng', '?'], 'Penjual: Baik, tunggu sebentar ya.', '"Saya mau memesan ..." menyatakan permintaan.'],
    ['Kamu datang terlambat ke kelas.', ['Maaf', 'saya', 'terlambat', ',', 'Pak', '?'], 'Guru: Silakan masuk dan duduk.', 'Meminta maaf lebih dulu, lalu menjelaskan.']
  );
  SIT24.push(
    ['Kamu melihat sampah berserakan di kelas.', ['Bersihkan bersama-sama', 'Biarkan petugas', 'Tendang ke kolong meja'], ['Kebersihan kelas menjadi tanggung jawab bersama.', 'Sampah tetap menumpuk.', 'Kelas tetap kotor.'], [1, 0, -1]],
    ['Ada teman yang berbicara berbeda pendapat.', ['Dengarkan lalu beri tanggapan', 'Potong pembicaraannya', 'Diam dan menyebar gosip'], ['Musyawarah menghargai setiap pendapat.', 'Teman itu merasa tidak dihargai.', 'Muncul kesalahpahaman.'], [1, -1, -1]]
  );
} catch (e) {}

Object.assign(window.BGX = window.BGX || {}, {
  v25frac: '#4a7aa5', v25alg: '#6a5aa8', v25func: '#3f6f9f',
  v25circ: '#2f6f7a', v25states: '#8a5a3a', v25cell: '#4c8a6c', v25data: '#5a6f9e',
  v25place: '#4f7fa8', v25ph: '#4c8a6c'
});

// ──────────────────────────────── ROUTER ───────────────────────────────────
{
  const sd25 = startLevel;
  startLevel = function () {
    sd25();
    if (!L || gi < 2 || gi >= 14) return;
    // salin level: penentuan mekanik tidak boleh mengubah data level tersimpan
    // (level bisa dimainkan ulang tanpa mekanik lama tertinggal)
    L = Object.assign({}, L);
    const s = (L.s || '').toLowerCase();
    const q = ((L._t || '') + ' ' + (L.t || '') + ' ' + (L.p || '')).toLowerCase();
    let m = null, n = '';
    const set = (k, label) => { m = k; n = label; };
    const bio = () => {
      if (/sel|organel|jaringan|membran|kloroplas/.test(q)) set('v25cell', 'Jelajah sel');
      else if (/darah|jantung|paru|ginjal|pencernaan|usus|lambung|hati|organ|peredaran|pernapasan|aliran/.test(q)) set('v25cell', 'Organ tubuh');
      else if (/fotosintesis|tumbuhan|daun|klorofil/.test(q)) set('v23pho', 'Fotosintesis');
      else if (/rantai makanan|ekologi|jaring|habitat|lingkungan|makanan|herbivora|karnivora|omnivora/.test(q)) set('v23web', 'Rantai makanan');
      else if (/genetika|pewarisan|mendel|persilangan/.test(q)) set('v23gene', 'Persilangan Mendel');
      else if (/siklus air/.test(q)) set('v25states', 'Wujud & kalor');
    };
    const chem = () => {
      if (/asam|basa|\bph\b|indikator|netral/.test(q)) set('v25ph', 'Skala pH');
      else if (/wujud|kalor|suhu|padat|cair|gas|mencair|membeku/.test(q)) set('v25states', 'Wujud & kalor');
      else if (/molekul|senyawa|ikatan/.test(q)) set('molecule', 'Rakit molekul');
      else if (/reaksi|setara|stoikiometri|koefisien/.test(q)) set('v23che', 'Setarakan reaksi');
      else if (/atom|proton|neutron|elektron|unsur|konfigurasi/.test(q)) set('v23atom', 'Bangun atom');
    };
    const phys = () => {
      if (/listrik|ohm|hambatan|tegangan|arus|rangkaian|daya|konduktor|isolator/.test(q)) set('v25circ', 'Rangkaian listrik');
      else if (/kalor|suhu|wujud|panas|mencair|membeku|menguap|mendidih/.test(q)) set('v25states', 'Wujud & kalor');
      else if (/cahaya|optik|cermin|lensa|pembiasan|laser/.test(q)) set('v23opt', 'Cermin & cahaya');
      else if (/bandul|getaran|gelombang|periode|frekuensi|bunyi/.test(q)) set('v23pen', 'Bandul');
      else if (/gerak|gaya|newton|gesek|percepatan|miring|massa|parabola|energi/.test(q)) set('ramp', 'Bidang miring');
    };
    if (/kimia/.test(s)) chem();
    else if (/biologi/.test(s)) bio();
    else if (/fisika/.test(s)) phys();
    else if (/ipa|sains|alam/.test(s)) {
      phys();
      if (!m) chem();
      if (!m) bio();
    } else if (/matematika|numerasi|aljabar/.test(s)) {
      if (/nilai tempat|ratusan|puluhan|satuan/.test(q)) set('v25place', 'Nilai tempat');
      else if (/pecahan|fraksi|desimal|persen|rasio|perbandingan|skala/.test(q)) set('v25frac', 'Model pecahan');
      else if (/persamaan|aljabar|variabel|pertidaksamaan|neraca/.test(q)) set('v25alg', 'Neraca persamaan');
      else if (/fungsi|grafik|parabola|kuadrat|relasi/.test(q)) set('v25func', 'Laboratorium grafik');
      else if (/rata rata|rata-rata|rataan|median|modus|statistik|diagram|penyajian|\bdata\b/.test(q)) set('v25data', 'Eksplorasi data');
      else if (/bangun|bentuk|geometri|sudut|segitiga|segi|luas|keliling|volume|diagonal/.test(q)) set('geom', 'Sifat bangun');
      else if (/koordinat/.test(q)) set('v23plot', 'Bidang koordinat');
    } else if (/inggris|english/.test(s)) {
      if (/mengeja|eja|spelling/.test(q)) set('v23sen', 'Susun kata');
      else if (/percakapan|dialog|situasi|greeting|sapaan|perkenalan|memperkenalkan/.test(q)) set('story', 'Percakapan situasional');
      else if (/pertanyaan|asking|question|menjawab/.test(q)) set('v23dia', 'Dialog & jawaban');
    } else if (/indonesia/.test(s)) {
      if (/dialog|percakapan|situasi|pesan|surat|cerita|tokoh|watak/.test(q)) set('story', 'Percakapan situasional');
      else if (/kalimat|menyusun kalimat|susunan kata/.test(q)) set('v23sen', 'Susun kalimat');
    } else if (/geografi|sejarah|\bips\b/.test(s)) {
      // v57-logicfix: routing IPS ke atlas/timeline/v23map DICABUT. atlas24 & timeline24 isinya
      // game generik tetap (ketinggian→suhu, EV24 fixed) yang tidak memakai soal level sama sekali —
      // IPS jadi game yang tidak nyambung dengan materinya. Semua level IPS kini tetap modul
      // asalnya (calc→play52 kartu jawaban teks di v52), yang memuat Q&A level yang sebenarnya.
      // (branch lama: peta→v23map [modul tak terdefinisi], iklim→atlas, sejarah→timeline)
    } else if (/seni|prakarya/.test(s)) {
      if (/musik|nada|irama|lagu|ingatan/.test(q)) set('compose', 'Pola nada');
      else if (/warna|campur|lukis|gambar|rupa/.test(q)) set('__mix', 'Campur warna');
      // v57: sisa topik seni tetap soal generator
    } else if (/pancasila|pkn|kewarganegaraan|agama|budi|karakter/.test(s)) {
      if (/sikap|etika|perilaku|tindakan|dampak|aksi/.test(q)) set('civic', 'Sikap & dampak');
    } else if (/pjok|olahraga|kebugaran|motorik|kesehatan/.test(s)) {
      if (/irama|musik|nada|lagu|ingatan/.test(q)) set('compose', 'Pola nada');
      else if (/denyut|kebugaran|latihan|kardiovaskular|stamina/.test(q)) set('healthlab', 'Denyut & latihan');
    } else if (/informatika|komputer/.test(s)) {
      if (/biner|bit|representasi|bilangan|pola|siklus data/.test(q)) set('binary', 'Bilangan biner');
      else if (/algoritma|pemrograman|program|robot|alur|flowchart|perulangan|percabangan|kode/.test(q)) set('v23cod', 'Program robot');
    } else if (/ekonomi/.test(s)) {
      if (/anggaran|uang|tabungan|belanja|keuangan|konsumen|produsen|pasar|harga|bank|biaya|pendapatan/.test(q)) set('v23bud', 'Anggaran');
    }
    if (!m) return;
    // v57-logicfix2: lab generik isi-tetap (story/civic/healthlab/binary/timeline/atlas/compose/
    // molecule/ramp/geom + campur warna) TIDAK lagi mengambil alih level: isinya tidak memakai
    // soal/topik level sama sekali (target biner dari li/gi, situasi civic tetap, EV timeline
    // tetap). Modul v25* yang menghasilkan masalah dari topik level tetap diizinkan di bawah.
    if (V24KEYS.indexOf(m) >= 0 || m === '__mix') return;
    if (m === '__mix') {
      if (typeof MIX === 'undefined' || !M.lab) return;
      const mx = MIX[(li * 3 + gi) % MIX.length];
      if (!L._t) L._t = L.t;
      L.X = { k: 'mix', r: mx.r, n: mx.n };
      L.m = 'lab';
      L.t = mx.n;
      setWH(800, 450);
      M.lab.init();
      return;
    }
    if (V24KEYS.indexOf(m) >= 0) {
      if (!M.lab) return;
      if (!L._t) L._t = L.t;
      L.X = { k: m, n };
      L.m = 'lab';
      L.t = n;
      setWH(800, 450);
      M.lab.init();
      return;
    }
    if (!M[m]) return;
    if (!L._t) L._t = L.t;
    L.X = { k: m, n };
    L.m = m;
    L.t = n;
    setWH(800, 450);
    M[m].init();
  };
}
})();
