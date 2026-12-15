// v26: menu pilih game gaya NookPlay (kartu + pager) dengan ikon dari NookPlay-web,
// dan semua game digambar penuh di stage landscape 800x450.
const NP = '/np/assets/';
const TILE26 = ['#3ecf5f','#35d6d0','#ffcf3f','#ff8a3d','#ff5757','#3aa4ff','#ff5fa8','#9b5cff','#2fb3ff','#7ed63e','#ff9ad5','#ffd23f','#43c58c','#c95cff'];
const GRADE_ICON = [
  '/Icons_TK/Subject_Icons/TK/No_Label/TK_ABC.png','/Icons_TK/Subject_Icons/TK/No_Label/TK_Animals.png','/Icons_SD/Subject_Icons/SD/No_Label/SD_Math.png','/Icons_SD/Subject_Icons/SD/No_Label/SD_Indonesian.png',
  '/Icons_SD/Subject_Icons/SD/No_Label/SD_Science.png','/Icons_SD/Subject_Icons/SD/No_Label/SD_English.png','/Icons_SD/Subject_Icons/SD/No_Label/SD_PE.png','/Icons_SD/Subject_Icons/SD/No_Label/SD_Art.png',
  '/Icons_SMP/Subject_Icons/SMP/No_Label/SMP_Math.png','/Icons_SMP/Subject_Icons/SMP/No_Label/SMP_Indonesian.png','/Icons_SMP/Subject_Icons/SMP/No_Label/SMP_Natural_Science.png','/Icons_SMA/Subject_Icons/SMA/No_Label/SMA_Math.png',
  '/Icons_SMA/Subject_Icons/SMA/No_Label/SMA_Indonesian.png','/Icons_SMA/Subject_Icons/SMA/No_Label/SMA_Natural_Science.png','/Icons_SD/Subject_Icons/SD/No_Label/SD_Science.png'
];
const LEVEL_ICON = [
  'badges/apple.png','badges/star.png','badges/target.png','badges/puzzle.png','badges/flag.png',
  'sports/ball.png','sports/soccer.png','animals/rabbit.png','badges/notepad.png','space/pickup_star.png',
  'badges/fire.png','badges/crown.png','cars/red.png','dice/white.png','badges/hexagon.png'
].map(p => p.replace('badges/star.png','fx/star.png'));
const IMC26 = {};
function npImg(src) {
  if (!IMC26[src]) { const i = new Image(); i.src = src; IMC26[src] = i; }
  return IMC26[src];
}
// preload BG
npImg('/assets/np_bg.jpg');
// Map nama mapel → nama file ikon per jenjang (No_Label folder)
const SUBJ_ICON_MAP = {
  TK: [
    [/angka|hitung|numerasi|bilangan|matematika|number/, 'TK_Numbers.png'],
    [/huruf|abc|baca|literasi|bahasa|kata|eja/, 'TK_ABC.png'],
    [/warna|color/, 'TK_Colors.png'],
    [/bentuk|shape/, 'TK_Shapes.png'],
    [/binatang|hewan|animal/, 'TK_Animals.png'],
    [/tanaman|plant|pohon/, 'TK_Plants.png'],
    [/alam|lingkungan|eksplorasi|sains/, 'TK_Plants.png'],
    [/cuaca|weather/, 'TK_Weather.png'],
    [/musik|music|lagu|irama/, 'TK_Music.png'],
    [/gambar|draw|seni/, 'TK_Drawing.png'],
    [/tubuh|body|anggota/, 'TK_My_Body.png'],
    [/olahraga|sport|gerak|motorik/, 'TK_Sports.png'],
    [/kesehatan|health|kebersihan/, 'TK_Healthy_Habits.png'],
    [/sopan|manner|budi|karakter|nilai|kebiasaan|emosi|sosial|perasaan/, 'TK_Manners.png'],
    [/teknologi|logika|pola/, 'TK_Counting.png'],
    [/mandiri|kesiapan|kehidupan/, 'TK_My_Body.png'],
    [/cerita|story|dongeng/, 'TK_Story_Time.png'],
  ],
  SD: [
    [/matematika|numerasi|aljabar|hitung|pecahan|bilangan/, 'SD_Math.png'],
    [/ipa|sains|ipas|eksperimen|biologi|fisika|kimia/, 'SD_Science.png'],
    [/informatika|komputer|teknologi/, 'SD_Computer.png'],
    [/ips|sosial|geografi|sejarah/, 'SD_Social_Studies.png'],
    [/inggris|english/, 'SD_English.png'],
    [/indonesia|bahasa|literasi|membaca|menulis|reading/, 'SD_Indonesian.png'],
    [/agama|religion/, 'SD_Religion.png'],
    [/pancasila|pkn|kewarganegaraan|budi|karakter/, 'SD_Civics.png'],
    [/pjok|olahraga|motorik|kebugaran/, 'SD_PE.png'],
    [/seni|musik|prakarya|art/, 'SD_Art.png'],
    [/geografi|peta/, 'SD_Geography.png'],
    [/sejarah|history/, 'SD_History.png'],
    [/membaca|reading/, 'SD_Reading.png'],
    [/menulis|writing/, 'SD_Writing.png'],
    [/musik|music/, 'SD_Music.png'],
  ],
  SMP: [
    [/matematika|numerasi|aljabar|fungsi|statistik/, 'SMP_Math.png'],
    [/ipa|sains|fisika|kimia|biologi|ipas/, 'SMP_Natural_Science.png'],
    [/informatika|komputer|teknologi/, 'SMP_Informatics.png'],
    [/ips|sosial|ekonomi/, 'SMP_Social_Science.png'],
    [/inggris|english/, 'SMP_English.png'],
    [/indonesia|bahasa|literasi/, 'SMP_Indonesian.png'],
    [/agama|religion/, 'SMP_Religion.png'],
    [/pancasila|pkn|kewarganegaraan|budi|karakter/, 'SMP_Civics.png'],
    [/pjok|olahraga|kebugaran/, 'SMP_PE.png'],
    [/seni|musik|art/, 'SMP_Arts.png'],
    [/prakarya|craft/, 'SMP_Crafts.png'],
    [/geografi|peta|bumi/, 'SMP_Geography.png'],
    [/sejarah|history/, 'SMP_History.png'],
    [/musik|music/, 'SMP_Music.png'],
  ],
  SMA: [
    [/matematika|numerasi|aljabar|fungsi|statistik|kalkulus/, 'SMA_Math.png'],
    [/fisika|physics/, 'SMA_Physics.png'],
    [/kimia|chemistry/, 'SMA_Chemistry.png'],
    [/biologi|biology|anatomi|sel/, 'SMA_Biology.png'],
    [/bumi|antariksa|earth/, 'SMA_Earth_Science.png'],
    [/inggris|english/, 'SMA_English.png'],
    [/indonesia|bahasa|literasi/, 'SMA_Indonesian.png'],
    [/asing|mandarin|jepang|arab|foreign/, 'SMA_Foreign_Languages.png'],
    [/pancasila|pkn|kewarganegaraan|budi|karakter/, 'SMA_Civics.png'],
    [/agama|religion/, 'SMA_Religion.png'],
    [/pjok|olahraga|kebugaran/, 'SMA_PE.png'],
    [/seni|musik|art/, 'SMA_Arts.png'],
    [/informatika|komputer|teknologi/, 'SMA_Informatics.png'],
    [/geografi|peta/, 'SMA_Geography.png'],
    [/sejarah|history/, 'SMA_History.png'],
    [/ekonomi|economics/, 'SMA_Economics.png'],
    [/sosiologi|sociology/, 'SMA_Sociology.png'],
    [/psikologi|psychology/, 'SMA_Psychology.png'],
    [/bisnis|business/, 'SMA_Business.png'],
    [/musik|music/, 'SMA_Music.png'],
  ],
};

// Folder path per jenjang
function gradeFolder() {
  // gi: 0=TK A,1=TK B, 2-7=SD 1-6, 8-10=SMP 7-9, 11-13=SMA 10-12
  if (gi <= 1) return '/Icons_TK/Subject_Icons/TK/No_Label/';
  if (gi <= 7) return '/Icons_SD/Subject_Icons/SD/No_Label/';
  if (gi <= 10) return '/Icons_SMP/Subject_Icons/SMP/No_Label/';
  return '/Icons_SMA/Subject_Icons/SMA/No_Label/';
}
function gradeKey() {
  if (gi <= 1) return 'TK';
  if (gi <= 7) return 'SD';
  if (gi <= 10) return 'SMP';
  return 'SMA';
}

function subjIcon(s) {
  const t = (s || '').toLowerCase();
  const key = gradeKey();
  const folder = gradeFolder();
  const rows = SUBJ_ICON_MAP[key] || [];
  for (const [re, file] of rows) {
    if (re.test(t)) return folder + file;
  }
  // fallback: NookPlay badge
  const fallback = [
    [/matematika|numerasi|aljabar/, 'badges/hexagon.png'],
    [/fisika/, 'badges/burst.png'],
    [/kimia/, 'badges/spinner.png'],
    [/biologi|anatomi/, 'animals/frog.png'],
    [/inggris|english/, 'badges/flag.png'],
    [/indonesia|bahasa|literasi/, 'badges/notepad.png'],
    [/pancasila|pkn/, 'badges/crown.png'],
    [/agama/, 'badges/hand.png'],
    [/pjok|olahraga/, 'sports/ball.png'],
    [/seni|prakarya/, 'fx/star.png'],
    [/informatika/, 'badges/puzzle.png'],
    [/sejarah/, 'badges/hourglass.png'],
    [/geografi|ips/, 'badges/target.png'],
    [/ekonomi/, 'badges/pouch.png'],
    [/sains|ipa|ipas/, 'badges/fire.png'],
  ];
  for (const [re, p] of fallback) if (re.test(t)) return NP + p;
  const defIcon = { TK: 'TK_ABC.png', SD: 'SD_Indonesian.png', SMP: 'SMP_Indonesian.png', SMA: 'SMA_Indonesian.png' };
  return folder + (defIcon[key] || 'SD_Indonesian.png'); // v57: fallback ke file ikon yang ada di folder jenjang
}
function npIcon(src, x, y, w, h) {
  const im = npImg(src);
  if (!im.complete || !im.naturalWidth) return;
  const s = Math.min(w / im.naturalWidth, h / im.naturalHeight);
  const dw = im.naturalWidth * s, dh = im.naturalHeight * s;
  g.drawImage(im, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh);
}
function npRound(x, y, w, h, r) { g.beginPath(); g.roundRect(x, y, w, h, r); }
function npFit(text, maxW, maxSize, font) {
  let z = maxSize;
  g.font = font.replace('SIZE', z);
  while (z > 9 && g.measureText(text).width > maxW) { z -= 1; g.font = font.replace('SIZE', z); }
  return z;
}
function npBack() {
  g.save();
  g.setTransform(1, 0, 0, 1, 0, 0); // pixel space penuh
  const cw = cv.width, ch = cv.height;
  // fallback warna navy kalau gambar belum load
  g.fillStyle = '#1c1a3a';
  g.fillRect(0, 0, cw, ch);
  const bg = npImg(gi >= 14 ? '/gambar.jpg' : '/assets/np_bg.jpg');
  if (bg.complete && bg.naturalWidth) {
    // cover: scale supaya gambar selalu nutupin seluruh canvas
    const scale = Math.max(cw / bg.naturalWidth, ch / bg.naturalHeight);
    const dw = bg.naturalWidth * scale, dh = bg.naturalHeight * scale;
    g.drawImage(bg, (cw - dw) / 2, (ch - dh) / 2, dw, dh);
  }
  g.restore();
}
function npTitle(text, x, y, size) {
  g.font = '400 ' + size + 'px Bungee,"Baloo 2",sans-serif';
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
  g.lineWidth = Math.max(4, size * 0.16);
  g.strokeStyle = '#0c2740'; g.strokeText(text, x, y);
  g.fillStyle = '#ffd23f'; g.fillText(text, x, y);
}
function npLabel(text, x, y, size, color, align) {
  g.font = '800 ' + size + 'px "Baloo 2",Trebuchet MS,sans-serif';
  g.textAlign = align || 'center'; g.textBaseline = 'middle';
  g.fillStyle = color || '#fff'; g.fillText(text, x, y);
}
function npCard(r, item, hot) {
  const rad = Math.max(12, Math.min(22, r.w * 0.14));
  g.fillStyle = 'rgba(12,39,64,0.35)';
  npRound(r.x, r.y + 7, r.w, r.h, rad); g.fill();
  g.save();
  npRound(r.x, r.y, r.w, r.h, rad); g.clip();
  g.fillStyle = item.color; g.fillRect(r.x, r.y, r.w, r.h);
  const cap = Math.min(58, r.h * 0.38);
  const artH = r.h - cap;
  g.fillStyle = 'rgba(12,39,64,0.18)';
  g.beginPath(); g.ellipse(r.x + r.w / 2, r.y + artH * 0.78, r.w * 0.22, 8, 0, 0, 7); g.fill();
  npIcon(item.icon, r.x + 8, r.y + 6, r.w - 16, artH - 10);
  const name = (item.label || '').toUpperCase();
  const size = npFit(name, r.w - 18, Math.min(16, r.w * 0.1), '400 SIZEpx Bungee,"Baloo 2",sans-serif');
  const ny = r.y + r.h - cap + cap * 0.38;
  g.font = '400 ' + size + 'px Bungee,"Baloo 2",sans-serif';
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
  g.lineWidth = Math.max(3, size * 0.22);
  g.strokeStyle = 'rgba(12,39,64,0.92)'; g.strokeText(name, r.x + r.w / 2, ny);
  g.fillStyle = '#fff'; g.fillText(name, r.x + r.w / 2, ny);
  if (item.sub) npLabel(item.sub, r.x + r.w / 2, r.y + r.h - cap * 0.22, Math.min(13, r.h * 0.1), '#e9f5ff');
  if (hot) {
    g.fillStyle = 'rgba(255,255,255,0.16)';
    g.fillRect(r.x, r.y, r.w * 0.18, r.h);
  }
  g.restore();
  g.lineWidth = 3; g.strokeStyle = '#0c2740';
  npRound(r.x + 1.5, r.y + 1.5, r.w - 3, r.h - 3, rad - 1); g.stroke();
}
function npBtn(x, y, d, dir, on) {
  g.fillStyle = on ? '#ffd23f' : '#ffffff';
  g.beginPath(); g.arc(x, y, d / 2, 0, 7); g.fill();
  g.lineWidth = 3; g.strokeStyle = '#0c2740'; g.stroke();
  g.fillStyle = '#0c2740';
  g.beginPath();
  const s = d * 0.18;
  if (dir < 0) { g.moveTo(x + s * 0.4, y - s); g.lineTo(x - s * 0.7, y); g.lineTo(x + s * 0.4, y + s); }
  else { g.moveTo(x - s * 0.4, y - s); g.lineTo(x + s * 0.7, y); g.lineTo(x - s * 0.4, y + s); }
  g.closePath(); g.fill();
}

NAV.pg = 0;
NAV.hp = null;
NAV.hits = [];
NAV.ui = {};
NAV.items = function () {
  if (this.st === 0) return GN.map((n, i) => ({
    label: n, icon: GRADE_ICON[i] || NP + 'badges/token.png',
    sub: '★ ' + doneCount(i), color: TILE26[i % TILE26.length], kind: 'grade', i
  }));
  if (this.st === 1) return this.sj.map(([s, ix], i) => ({
    label: s, icon: subjIcon(s),
    sub: '★ ' + ix.filter(n => save.d[gi + '-' + n]).length + '/' + ix.length,
    color: TILE26[(i * 3 + gi) % TILE26.length], kind: 'subj', i
  }));
  return this.ix.map((n, k) => ({
    label: String(k + 1), icon: NP + LEVEL_ICON[k % LEVEL_ICON.length],
    sub: save.d[gi + '-' + n] ? 'SELESAI' : 'LEVEL',
    color: save.d[gi + '-' + n] ? '#3ecf5f' : TILE26[k % TILE26.length],
    kind: 'level', i: k, n
  }));
};
NAV.layout = function () {
  const cols = 4, rows = 2, per = cols * rows;
  const pages = Math.max(1, Math.ceil(this.items().length / per));
  this.pg = Math.max(0, Math.min(this.pg, pages - 1));
  const top = 78, bottom = H - 62;
  const gap = 12, pad = 18;
  const tileW = (W - pad * 2 - gap * (cols - 1)) / cols;
  const tileH = Math.min(tileW * 0.92, (bottom - top - gap * (rows - 1)) / rows);
  const gridW = cols * tileW + gap * (cols - 1);
  const gridH = rows * tileH + gap * (rows - 1);
  const gx = (W - gridW) / 2, gy0 = top + Math.max(0, (bottom - top - gridH) / 2);
  const slice = this.items().slice(this.pg * per, this.pg * per + per);
  const cards = slice.map((item, i) => ({
    item,
    r: { x: gx + (i % cols) * (tileW + gap), y: gy0 + ((i / cols) | 0) * (tileH + gap), w: tileW, h: tileH }
  }));
  const d = 52, cy = H - 34;
  return {
    cards, pages, per,
    prev: { x: W / 2 - 132, y: cy, d },
    next: { x: W / 2 + 132, y: cy, d },
    back: { x: 36, y: 36, d: 48 }
  };
};
NAV.draw = function () {
  npBack();
  const L0 = this.layout();
  this.ui = L0;
  const head = this.st === 0 ? 'SATISEDU' : this.st === 1 ? String(GN[gi] || '').toUpperCase() : String((this.sj[this.sel] || [''])[0]).toUpperCase();
  const sub = this.st === 0 ? 'PILIH KELAS' : this.st === 1 ? 'PILIH MATA PELAJARAN' : 'PILIH LEVEL';
  if (this.st > 0) npBtn(L0.back.x, L0.back.y, L0.back.d, -1, false);
  else npIcon(NP + 'nookplay-icon.png', 10, 8, 52, 52);
  npTitle(head, W / 2, this.st ? 30 : 28, this.st === 2 && head.length > 22 ? 18 : 26);
  npLabel(sub, W / 2, 54, 14, '#e9f5ff');
  const hp = this.hp;
  L0.cards.forEach(({ item, r }) => {
    const hot = hp && hp.x > r.x && hp.x < r.x + r.w && hp.y > r.y && hp.y < r.y + r.h;
    npCard(r, item, hot);
  });
  if (L0.pages > 1) {
    if (this.pg > 0) npBtn(L0.prev.x, L0.prev.y, L0.prev.d, -1, false);
    if (this.pg < L0.pages - 1) npBtn(L0.next.x, L0.next.y, L0.next.d, 1, false);
    const pw = 108, ph = 40;
    g.fillStyle = '#fff'; npRound(W / 2 - pw / 2, L0.prev.y - ph / 2, pw, ph, 12); g.fill();
    g.lineWidth = 3; g.strokeStyle = '#0c2740'; npRound(W / 2 - pw / 2, L0.prev.y - ph / 2, pw, ph, 12); g.stroke();
    npLabel((this.pg + 1) + ' / ' + L0.pages, W / 2, L0.prev.y, 18, '#0c2740');
  }
};
function npHit(p, c) { return Math.hypot(p.x - c.x, p.y - c.y) < c.d / 2 + 4; }
NAV.tap = function (p) {
  const L0 = this.ui && this.ui.cards ? this.ui : this.layout();
  if (this.st > 0 && npHit(p, L0.back)) { this.st--; this.pg = 0; plop(); return; }
  if (L0.pages > 1 && this.pg > 0 && npHit(p, L0.prev)) { this.pg--; plop(); return; }
  if (L0.pages > 1 && this.pg < L0.pages - 1 && npHit(p, L0.next)) { this.pg++; plop(); return; }
  for (const { item, r } of L0.cards) {
    if (p.x > r.x && p.x < r.x + r.w && p.y > r.y && p.y < r.y + r.h) {
      plop();
      if (item.kind === 'grade') { gi = item.i; this.subj(); this.st = 1; this.pg = 0; }
      else if (item.kind === 'subj') { this.sel = item.i; this.ix = this.sj[item.i][1]; this.st = 2; this.pg = 0; this.gy = 0; }
      else { li = item.n; cur = 'play'; startLevel(); }
      return;
    }
  }
};
NAV.down = function (e) { if (cur !== 'nav') return 0; this.hp = pos(e); this.mv = 0; return 1; };
NAV.move = function (e) { if (cur !== 'nav') return 0; this.hp = pos(e); return 1; };
NAV.up = function (e) { if (cur !== 'nav') return 0; this.tap(pos(e)); return 1; };

{
  const sd = startLevel;
  startLevel = function () {
    sd();
    rs();
  };
}
