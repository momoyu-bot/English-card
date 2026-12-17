// 响度：OfflineAudioContext 22050 赫兹、总音量 3.2，把整部的声音离线放一遍，按场量 RMS 和峰值（照《飞回来》的量法）
// node loud.js 页面路径 [对照页面路径 ...]
const { chromium } = require('playwright');
const http = require('http');
const fs = require('fs');
const path = require('path');

async function measure(browser, file) {
  const root = path.dirname(path.resolve(file));
  const server = http.createServer((req, res) => {
    const p = path.join(root, decodeURIComponent(req.url.split('?')[0]));
    fs.readFile(p, (e, d) => { if (e) { res.writeHead(404); res.end(); return; } res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' }); res.end(d); });
  });
  await new Promise(r => server.listen(0, r));
  const page = await browser.newPage();
  const errs = [];
  page.on('pageerror', e => errs.push(e.message));
  await page.goto(`http://127.0.0.1:${server.address().port}/${encodeURIComponent(path.basename(file))}`);
  await page.waitForTimeout(300);
  const res = await page.evaluate(async () => {
    const F = window.FILM, sr = 22050, total = F.TOTAL;
    const ac = new OfflineAudioContext(1, Math.ceil(sr * (total + 2)), sr);
    const master = ac.createGain(); master.gain.value = 3.2; master.connect(ac.destination);
    F.events.forEach(e => F.synth(ac, master, e, e.t));
    const buf = await ac.startRendering();
    const d = buf.getChannelData(0);
    const scenes = []; let t = 0;
    document.querySelectorAll('.sc').forEach(el => { scenes.push([el.dataset.scene, t, t + (+el.dataset.dur)]); t += +el.dataset.dur; });
    return scenes.map(([id, a, b]) => {
      let s = 0, pk = 0, n = 0;
      for (let i = Math.floor(a * sr); i < Math.min(d.length, Math.floor(b * sr)); i++) { const v = d[i]; s += v * v; n++; if (Math.abs(v) > pk) pk = Math.abs(v); }
      return [id, Math.sqrt(s / Math.max(1, n)), pk];
    });
  });
  server.close(); await page.close();
  return { res, errs };
}

(async () => {
  const browser = await chromium.launch();
  for (const f of process.argv.slice(2)) {
    const { res, errs } = await measure(browser, f);
    console.log('==', path.basename(f), errs.length ? 'ERRORS ' + errs.join(' | ') : '');
    res.forEach(r => console.log('  ' + r[0].padEnd(8) + ' rms ' + r[1].toFixed(4) + '  peak ' + r[2].toFixed(3)));
  }
  await browser.close();
})().catch(e => { console.error(e); process.exit(1); });
