const fs = require('fs');
const path = require('path');
const file = path.join(__dirname, 'index.html');
let html = fs.readFileSync(file, 'utf8');
const v24 = fs.readFileSync(path.join(__dirname, 'src', 'v24.js'), 'utf8');
const v25 = fs.readFileSync(path.join(__dirname, 'src', 'v25.js'), 'utf8');
const v26 = fs.readFileSync(path.join(__dirname, 'src', 'v26.js'), 'utf8');

// buang blok lama bila skrip dijalankan ulang
html = html.replace(/\n<script>\n\/\/ v24: eksperimen per mapel[\s\S]*?<\/script>\n/g, '');
html = html.replace(/\n<script>\n\/\/ ===== v25: mekanik baru per topik[\s\S]*?<\/script>\n/g, '');
html = html.replace(/\n<script>\n\/\/ ===== v25: mekanik baru[\s\S]*?<\/script>\n/g, '');
html = html.replace(/\n<script>\n\/\/ v26: menu pilih game gaya NookPlay[\s\S]*?<\/script>\n/g, '');

const block = '\n<script>\n' + v24 + '\n</script>\n<script>\n' + v25 + '\n</script>\n<script>\n' + v26 + '\n</script>\n';
if (!html.includes('</body>')) throw new Error('no body');
html = html.replace('</body>', block + '</body>');
fs.writeFileSync(file, html);
console.log('merged v24+v25+v26, size', html.length);
