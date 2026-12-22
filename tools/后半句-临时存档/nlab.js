const { chromium } = require('playwright'); const http = require('http'); const fs = require('fs'); const path = require('path');
const file = path.resolve(process.argv[2]);
const server = http.createServer((q, r) => { fs.readFile(path.join(path.dirname(file), decodeURIComponent(q.url.split('?')[0])), (e, d) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' }); r.end(d); }); });
(async () => { await new Promise(r => server.listen(0, r)); const b = await chromium.launch(); const p = await b.newPage(); p.on('pageerror', e => console.log('PAGEERR', e.message)); await p.goto(`http://127.0.0.1:${server.address().port}/${encodeURIComponent(path.basename(file))}`); await p.waitForTimeout(200);
  console.log(JSON.stringify(await p.evaluate(c => window.LAB(c), process.argv[3]))); await b.close(); server.close(); })();
