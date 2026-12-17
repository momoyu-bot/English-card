// 印样：一场按每隔几秒截一格，拼成一张大图，每格左上角写着秒数
// node sheet.js 页面路径 场id 每隔几秒 [输出png] [--w 360] [--cols 6] [--from 秒] [--to 秒]
const { chromium } = require('playwright');
const http = require('http');
const fs = require('fs');
const path = require('path');
const args = process.argv.slice(2);
const file = path.resolve(args[0]), sid = args[1], step = +args[2];
const outPng = (args[3] && !args[3].startsWith('--')) ? path.resolve(args[3]) : path.join(path.dirname(file), `sheet-${sid}.png`);
function opt(n, d) { const i = args.indexOf('--' + n); return i < 0 ? d : args[i + 1]; }
const W = +opt('w', 360), cols = +opt('cols', 6), from = opt('from', null), to = opt('to', null);
const root = path.dirname(file);
const server = http.createServer((req, res) => { const p = path.join(root, decodeURIComponent(req.url.split('?')[0])); fs.readFile(p, (e, d) => { if (e) { res.writeHead(404); res.end(); return; } res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' }); res.end(d); }); });
(async () => {
  await new Promise(r => server.listen(0, r));
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 400, height: 800 } });
  const errs = []; page.on('pageerror', e => errs.push(e.message));
  await page.goto(`http://127.0.0.1:${server.address().port}/${encodeURIComponent(path.basename(file))}`);
  await page.waitForTimeout(300);
  const data = await page.evaluate(([sid, step, W, cols, from, to]) => {
    let st = null, dur = 0, t = 0;
    for (const e of document.querySelectorAll('.sc')) { if (e.dataset.scene === sid) { st = t; dur = +e.dataset.dur; } t += +e.dataset.dur; }
    if (st === null) return 'no scene';
    const F = window.FILM; F.setup(W);
    const a = from === null ? 0 : +from, b = to === null ? dur : +to;
    const times = []; for (let x = a; x < b - 1e-6; x += step) times.push(+x.toFixed(3));
    const H = Math.round(W * 16 / 9), rows = Math.ceil(times.length / cols);
    const big = document.createElement('canvas'); big.width = cols * W; big.height = rows * H;
    const g = big.getContext('2d'); g.fillStyle = '#000'; g.fillRect(0, 0, big.width, big.height);
    const bad = [];
    times.forEach((lt, i) => {
      try { F.render(st + lt); } catch (e) { bad.push(lt + ': ' + e.message); }
      const x = (i % cols) * W, y = Math.floor(i / cols) * H;
      g.drawImage(F.canvas, x, y, W, H);
      g.fillStyle = 'rgba(0,0,0,.6)'; g.fillRect(x, y, 54, 18); g.fillStyle = '#FFE680'; g.font = '13px sans-serif'; g.fillText(lt.toFixed(1) + 's', x + 4, y + 13);
      g.strokeStyle = '#555'; g.strokeRect(x + .5, y + .5, W - 1, H - 1);
    });
    return { png: big.toDataURL('image/png'), bad };
  }, [sid, step, W, cols, from, to]);
  if (typeof data === 'string') { console.log(data); process.exit(1); }
  fs.writeFileSync(outPng, Buffer.from(data.png.split(',')[1], 'base64'));
  console.log('sheet', outPng, data.bad.length ? 'ERRORS ' + data.bad.join(' | ') : '', errs.length ? 'PAGE ' + errs.join(' | ') : '');
  await browser.close(); server.close();
})().catch(e => { console.error(e); process.exit(1); });
