// 试画：node lab.js 页面 输出png "代码" [宽]   代码里直接用片子里的函数；可以写好几段，用 ||| 隔开，拼成一排
const { chromium } = require('playwright'); const http = require('http'); const fs = require('fs'); const path = require('path');
const file = path.resolve(process.argv[2]), out = path.resolve(process.argv[3]), codes = process.argv[4].split('|||'), W = +(process.argv[5] || 540);
const server = http.createServer((q, r) => { fs.readFile(path.join(path.dirname(file), decodeURIComponent(q.url.split('?')[0])), (e, d) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' }); r.end(d); }); });
(async () => {
  await new Promise(r => server.listen(0, r)); const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 400, height: 800 } });
  p.on('pageerror', e => console.log('PAGEERR', e.message)); await p.goto(`http://127.0.0.1:${server.address().port}/${encodeURIComponent(path.basename(file))}`); await p.waitForTimeout(200);
  const r = await p.evaluate(([codes, W]) => { const F = window.FILM; if (!F) return 'no FILM'; F.setup(W); const H = Math.round(W * 16 / 9), big = document.createElement('canvas'); big.width = W * codes.length; big.height = H; const g = big.getContext('2d'), er = [], ms = [];
    codes.forEach((c, i) => { try { window.LAB('ctx=MAIN; ctx.setTransform(1,0,0,1,0,0); ctx.globalAlpha=1; ctx.globalCompositeOperation="source-over"; ctx.fillStyle="#000"; ctx.fillRect(0,0,cv.width,cv.height); A=1; flat(); TD.lit=0; CUR=SCENES[0];'); window.LAB(c); const a = performance.now(); for (let k = 0; k < 5; k++) window.LAB('flat();' + c); ms.push(((performance.now() - a) / 5).toFixed(1)); } catch (e) { er.push(i + ': ' + e.stack.split('\n').slice(0, 3).join(' | ')); } g.drawImage(F.canvas, i * W, 0); });
    return { png: big.toDataURL('image/png'), er, ms }; }, [codes, W]);
  if (typeof r === 'string') { console.log(r); process.exit(1); } fs.writeFileSync(out, Buffer.from(r.png.split(',')[1], 'base64')); console.log('ok', out, 'ms', r.ms.join(','), r.er.length ? 'ERR ' + r.er.join('\n') : ''); await b.close(); server.close();
})().catch(e => { console.error(e); process.exit(1); });
