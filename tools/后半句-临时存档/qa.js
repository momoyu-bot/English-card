// 片子的检查：node qa.js 页面路径 [--sweep] [--fps 30] [--shots 1.5,3,...] [--scene id:秒,...] [--w 720] [--out 目录] [--page 390x844,1280x800]
// --sweep：整部每秒 fps 格 FILM.render(t) 跑一遍，报出报错的那几格
// --shots：在这几秒各画一格，存成 PNG（canvas 本身，不含页面）
// --scene：按「场 id:这一场里的秒」给时间
// --page：按这几种窗口大小截整页（看画面占屏宽多少）
const { chromium } = require('playwright');
const http = require('http');
const fs = require('fs');
const path = require('path');

const args = process.argv.slice(2);
const file = path.resolve(args[0]);
function opt(name, def) { const i = args.indexOf('--' + name); if (i < 0) return def; const v = args[i + 1]; return (v === undefined || v.startsWith('--')) ? true : v; }
const sweep = !!opt('sweep', false);
const fps = +opt('fps', 30);
const W = +opt('w', 720);
const out = opt('out', path.join(path.dirname(file), 'shots'));
const shots = (opt('shots', '') || '').toString().split(',').filter(Boolean).map(Number);
const sceneShots = (opt('scene', '') || '').toString().split(',').filter(Boolean);
const pages = (opt('page', '') || '').toString().split(',').filter(Boolean);
fs.mkdirSync(out, { recursive: true });

const root = path.dirname(file);
const server = http.createServer((req, res) => {
  const p = path.join(root, decodeURIComponent(req.url.split('?')[0]));
  fs.readFile(p, (e, d) => { if (e) { res.writeHead(404); res.end(); return; } res.writeHead(200, { 'Content-Type': p.endsWith('.html') ? 'text/html; charset=utf-8' : 'application/octet-stream' }); res.end(d); });
});

(async () => {
  await new Promise(r => server.listen(0, r));
  const port = server.address().port;
  const url = `http://127.0.0.1:${port}/${encodeURIComponent(path.basename(file))}`;
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 400, height: 860 }, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  const errs = [];
  page.on('pageerror', e => errs.push('pageerror: ' + e.message));
  page.on('console', m => { if (m.type() === 'error') errs.push('console: ' + m.text()); });
  await page.goto(url);
  await page.waitForTimeout(300);
  const info = await page.evaluate(() => ({ total: window.FILM && window.FILM.TOTAL, scenes: Array.from(document.querySelectorAll('.sc')).map(e => [e.dataset.scene, +e.dataset.dur]) }));
  console.log('TOTAL', info.total, 'scenes', JSON.stringify(info.scenes));
  if (errs.length) console.log('LOAD ERRORS', errs);
  if (sweep) {
    const res = await page.evaluate(([fps, W]) => {
      const F = window.FILM; F.setup(W); const bad = []; let n = 0; let slow = 0, slowT = 0; const t0 = performance.now();
      for (let i = 0; i <= Math.floor(F.TOTAL * fps); i++) {
        const t = Math.min(F.TOTAL - 1e-4, i / fps); n++;
        const a = performance.now();
        try { F.render(t); } catch (e) { if (bad.length < 30) bad.push([+t.toFixed(3), String(e && e.stack || e).split('\n').slice(0, 3).join(' | ')]); }
        const d = performance.now() - a; if (d > slow) { slow = d; slowT = t; }
      }
      return { n, bad, avg: (performance.now() - t0) / n, slow, slowT };
    }, [fps, W]);
    console.log('SWEEP frames', res.n, 'errors', res.bad.length, 'avg ms', res.avg.toFixed(2), 'slowest', res.slow.toFixed(1), 'at', res.slowT.toFixed(2));
    res.bad.forEach(b => console.log('  ERR', b[0], b[1]));
  }
  const times = shots.slice();
  for (const s of sceneShots) {
    const [id, lt] = s.split(':');
    const st = await page.evaluate((id) => { let t = 0; for (const e of document.querySelectorAll('.sc')) { if (e.dataset.scene === id) return t; t += +e.dataset.dur; } return null; }, id);
    if (st === null) { console.log('no scene', id); continue; }
    times.push(st + (+lt));
  }
  for (const t of times) {
    const data = await page.evaluate(([t, W]) => { const F = window.FILM; F.setup(W); try { F.render(t); } catch (e) { return 'ERR ' + e.message; } return F.canvas.toDataURL('image/png'); }, [t, W]);
    if (data.startsWith('ERR')) { console.log('shot', t, data); continue; }
    const fn = path.join(out, 't' + t.toFixed(2).padStart(7, '0') + '.png');
    fs.writeFileSync(fn, Buffer.from(data.split(',')[1], 'base64'));
    console.log('shot', fn);
  }
  for (const pg of pages) {
    const [w, h] = pg.split('x').map(Number);
    const c2 = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
    const p2 = await c2.newPage();
    await p2.goto(url); await p2.waitForTimeout(400);
    const fn = path.join(out, `page-${w}x${h}.png`);
    await p2.screenshot({ path: fn });
    const cw = await p2.evaluate(() => document.getElementById('screen').getBoundingClientRect().width);
    console.log('page', w + 'x' + h, 'screen width', cw.toFixed(1), (cw / w * 100).toFixed(1) + '% of viewport', fn);
    await c2.close();
  }
  if (errs.length) console.log('ERRORS', errs);
  await browser.close(); server.close();
})().catch(e => { console.error(e); process.exit(1); });
