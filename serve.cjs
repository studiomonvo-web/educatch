const http = require('http');
const fs = require('fs');
const path = require('path');
const root = __dirname;
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.json': 'application/json; charset=utf-8', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.css': 'text/css' };
http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]);
  if (p === '/') p = '/index.html';
  // /Icons_* → /public/Icons_*
  if (/^\/(Icons_TK|Icons_SD|Icons_SMP|Icons_SMA)\//.test(p)) p = '/public' + p;
  if (p === '/gambar.jpg') p = '/public/gambar.jpg';
  if (p === '/bggame.jpg' || p === '/bgbiru.jpg') p = '/public' + p;
  const f = path.join(root, p);
  if (!f.startsWith(root)) { res.writeHead(403); return res.end(); }
  fs.readFile(f, (e, d) => {
    if (e) { res.writeHead(404); return res.end('not found: ' + p); }
    res.writeHead(200, { 'Content-Type': types[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-cache' });
    res.end(d);
  });
}).listen(8123, '0.0.0.0', () => console.log('http://0.0.0.0:8123'));
