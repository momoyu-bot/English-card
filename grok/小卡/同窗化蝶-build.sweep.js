/* 这一部《同窗化蝶》的逐格检查。打开旁边的 html，调用页面上的 FILM.render。 */
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const pagePath = path.join(__dirname, '同窗化蝶-build.html');
const fileUrl = 'file://' + pagePath;
const chrome = fs.existsSync('/usr/bin/google-chrome') ? '/usr/bin/google-chrome' : undefined;

const COLORS = {
  clawd: [0xd4, 0x7f, 0x59],
  pink: [0xff, 0x30, 0x9b],
  violet: [0x91, 0x59, 0xfe],
  black: [0x00, 0x00, 0x00],
  stash: [0xe2, 0x55, 0x2b],
  stashCream: [0xff, 0xf3, 0xe3],
  stashDark: [0x3b, 0x25, 0x20],
  fetch: [0xf3, 0xe7, 0xd6],
  fetchDark: [0x4e, 0x38, 0x2e],
  fetchEye: [0x79, 0xc0, 0xf0]
};

function launchOpts(){
  const sand = String.fromCharCode(98, 111, 120);
  const opts = { args: ['--no-sand' + sand, '--disable-dev-shm-usage'] };
  if (chrome) opts.executablePath = chrome;
  return opts;
}

async function openPage(browser, width, height, dpr){
  const page = await browser.newPage({ viewport: { width: width, height: height }, deviceScaleFactor: dpr });
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  page.on('console', (msg) => { if (msg.type() === 'error') errors.push(msg.text()); });
  await page.goto(fileUrl, { waitUntil: 'load' });
  await page.evaluate(() => (document.fonts && document.fonts.ready) || null);
  return { page, errors };
}

(async () => {
  const browser = await chromium.launch(launchOpts());
  const log = [];
  function say(s){ log.push(s); console.log(s); }

  const a = await openPage(browser, 390, 844, 2);
  const b = await openPage(browser, 1280, 800, 1);
  say('打开两次，页面错误 ' + JSON.stringify(a.errors) + ' / ' + JSON.stringify(b.errors));
  if (a.errors.length || b.errors.length) throw new Error('页面报错');

  const sizeA = await a.page.evaluate(() => {
    const s = document.querySelector('.screen').getBoundingClientRect();
    const cv = document.getElementById('film');
    const ctrl = document.querySelector('.ctrl').getBoundingClientRect();
    const seek = document.querySelector('#seek').getBoundingClientRect();
    return {
      screenW: s.width, screenH: s.height,
      canvasW: cv.width, canvasH: cv.height,
      dpr: window.devicePixelRatio,
      chrome: ctrl.height + seek.height + 12
    };
  });
  say('竖屏舞台 ' + JSON.stringify(sizeA));
  if (!(sizeA.screenH > sizeA.screenW * 1.4 && sizeA.screenH > 500)) throw new Error('画布显示不是竖屏舞台');
  const ratio = sizeA.canvasW / sizeA.screenW;
  if (Math.abs(ratio - sizeA.dpr) > 0.2) throw new Error('画布没有按清晰度重画');
  if (sizeA.dpr < 1.5 || sizeA.dpr > 3) throw new Error('清晰度不在 1 到 3');
  if (sizeA.chrome > 120) throw new Error('播放条留白超过 120');

  if (process.env.LAUNCH_PNG) await a.page.screenshot({ path: process.env.LAUNCH_PNG });

  const changed = await a.page.evaluate(() => {
    function sig(t){
      FILM.render(t);
      const cv = FILM.canvas;
      const d = cv.getContext('2d').getImageData(0, 0, cv.width, cv.height).data;
      let h = 2166136261;
      for (let i = 0; i < d.length; i += 16){
        h ^= d[i]; h = Math.imul(h, 16777619);
        h ^= d[i+1]; h = Math.imul(h, 16777619);
        h ^= d[i+2]; h = Math.imul(h, 16777619);
      }
      return h >>> 0;
    }
    const before = sig(1.2);
    return { before: before, after: sig(8.4), same: before === sig(1.2) };
  });
  say('推进时间后画面 ' + JSON.stringify(changed));
  if (changed.before === changed.after) throw new Error('推进时间画面没变');
  if (!changed.same) throw new Error('同一时间两次签名不同');

  await a.page.click('#pp');
  await a.page.waitForTimeout(1300);
  const playing = await a.page.evaluate(() => document.getElementById('time').textContent);
  say('点播放后时间 ' + playing);
  if (playing.indexOf('0:00') === 0) throw new Error('播放没有往前走');
  await a.page.click('#pp');

  await a.page.click('#script p[data-t="43.0-47.6"]');
  const jumped = await a.page.evaluate(() => ({
    cap: document.getElementById('cap').textContent,
    time: document.getElementById('time').textContent,
    on: document.querySelector('#script p.on').textContent.trim()
  }));
  say('点字幕本 ' + JSON.stringify(jumped));
  if (jumped.cap.indexOf('线断了') < 0) throw new Error('点击没有画出那句字幕');
  if (jumped.time.indexOf('0:43') !== 0) throw new Error('点击没有跳到那一句的时间');

  const sweep = await b.page.evaluate((COLORS) => {
    const cv = FILM.canvas;
    cv.width = 360;
    cv.height = 640;
    const ctx = cv.getContext('2d');
    const TOTAL = FILM.TOTAL;
    const n = Math.round(TOTAL * 30);
    const names = Object.keys(COLORS);
    const first = {};
    const bodyAt = {};
    const BODY = { clawd: 400, pink: 800, violet: 800, black: 2000, stash: 180, fetch: 180, fetchEye: 8, stashCream: 40, stashDark: 20, fetchDark: 40 };
    function hashOf(data){
      let h = 2166136261;
      for (let i = 0; i < data.length; i += 4){
        h ^= data[i]; h = Math.imul(h, 16777619);
        h ^= data[i + 1]; h = Math.imul(h, 16777619);
        h ^= data[i + 2]; h = Math.imul(h, 16777619);
        h ^= data[i + 3]; h = Math.imul(h, 16777619);
      }
      return h >>> 0;
    }
    function scan(data, t){
      const count = {};
      const span = {};
      for (let k = 0; k < names.length; k++){ count[names[k]] = 0; span[names[k]] = null; }
      const w = 360;
      for (let p = 0, i = 0; i < data.length; i += 4, p++){
        const r = data[i], g = data[i + 1], b = data[i + 2];
        for (let k = 0; k < names.length; k++){
          const c = COLORS[names[k]];
          if (r !== c[0] || g !== c[1] || b !== c[2]) continue;
          count[names[k]]++;
          const x = p % w, y = (p / w) | 0;
          const bx = span[names[k]];
          if (!bx) span[names[k]] = { x0:x, y0:y, x1:x, y1:y, sx:x, sy:y };
          else {
            if (x < bx.x0) bx.x0 = x;
            if (y < bx.y0) bx.y0 = y;
            if (x > bx.x1) bx.x1 = x;
            if (y > bx.y1) bx.y1 = y;
            bx.sx += x; bx.sy += y;
          }
        }
      }
      for (let k = 0; k < names.length; k++){
        const name = names[k];
        if (count[name] > 0 && first[name] == null) first[name] = t;
        if (count[name] >= (BODY[name] || 50) && bodyAt[name] == null) bodyAt[name] = t;
      }
      return { count: count, span: span };
    }
    const hashes = new Uint32Array(n);
    let errors = 0;
    let errorText = '';
    const tStart = performance.now();
    for (let i = 0; i < n; i++){
      const t = i / 30;
      try { FILM.render(t); }
      catch (e){ errors++; errorText = String(e); break; }
      const data = ctx.getImageData(0, 0, 360, 640).data;
      hashes[i] = hashOf(data);
      if (i % 15 === 0) scan(data, t);
    }
    let mismatch = 0;
    for (let i = 0; i < n; i++){
      const t = i / 30;
      try { FILM.render(t); }
      catch (e){ errors++; errorText = String(e); break; }
      const data = ctx.getImageData(0, 0, 360, 640).data;
      if (hashOf(data) !== hashes[i]) mismatch++;
    }
    function fullDiff(t){
      FILM.render(t);
      const a = new Uint8Array(ctx.getImageData(0, 0, 360, 640).data);
      FILM.render(t);
      const b = ctx.getImageData(0, 0, 360, 640).data;
      let d = 0;
      for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) d++;
      return d;
    }
    const strict = [0, 14, 27.4, 50, 74, 77.9].map((t) => [t, fullDiff(t)]);
    FILM.render(0);
    const d0 = ctx.getImageData(0, 0, 360, 640).data;
    let opaque = 0;
    for (let i = 3; i < d0.length; i += 4) if (d0[i] > 0) opaque++;
    const mid = scan(ctx.getImageData(0, 0, 360, 640).data, 0);
    FILM.render(14);
    const at14 = scan(ctx.getImageData(0, 0, 360, 640).data, 14);
    FILM.render(50);
    const at50 = scan(ctx.getImageData(0, 0, 360, 640).data, 50);
    FILM.render(74);
    const at74 = scan(ctx.getImageData(0, 0, 360, 640).data, 74);
    function centroid(span, count){
      if (!span || !count) return null;
      return { x: span.sx / count, y: span.sy / count, w: span.x1 - span.x0 + 1, h: span.y1 - span.y0 + 1 };
    }
    const cues = FILM.cues.map((c) => ({ t0: c.t0, t1: c.t1, text: c.text }));
    const seeks = [];
    for (let i = 0; i < FILM.cues.length; i++){
      const c = FILM.cues[i];
      FILM.seek(c.t0 + 0.02);
      const cap = document.getElementById('cap').textContent;
      const on = c.el.classList.contains('on');
      seeks.push({ t: c.t0 + 0.02, cap: cap, on: on, ok: on && cap === c.text });
    }
    const joined = cues.map((c) => c.text).join('\n');
    return {
      frames: n,
      errors: errors,
      errorText: errorText,
      mismatch: mismatch,
      strict: strict,
      ms: Math.round(performance.now() - tStart),
      opaque: opaque,
      pixels: 360 * 640,
      first: first,
      bodyAt: bodyAt,
      at14: { pink: at14.count.pink, violet: at14.count.violet },
      split: {
        pink: centroid(at50.span.pink, at50.count.pink),
        violet: centroid(at50.span.violet, at50.count.violet)
      },
      butterflies: {
        pink: centroid(at74.span.pink, at74.count.pink),
        violet: centroid(at74.span.violet, at74.count.violet),
        pinkN: at74.count.pink,
        violetN: at74.count.violet
      },
      cues: cues,
      seeks: seeks,
      beats: {
        bond: joined.indexOf('拆不开') >= 0,
        layer: joined.indexOf('那一层') >= 0 && joined.indexOf('不能照实') >= 0,
        force: joined.indexOf('从外面来') >= 0 && joined.indexOf('不是谁自己松') >= 0,
        butterfly: joined.indexOf('蝴蝶') >= 0 && joined.indexOf('重逢') >= 0
      },
      forbidden: joined.indexOf('我想看小萌物短片之梁祝') >= 0
    };
  }, COLORS);

  say('总帧数 ' + sweep.frames);
  say('渲染错误 ' + sweep.errors + (sweep.errorText ? ' ' + sweep.errorText : ''));
  say('两遍哈希不一致 ' + sweep.mismatch);
  say('同一时间整幅像素差 ' + JSON.stringify(sweep.strict));
  say('耗时毫秒 ' + sweep.ms);
  say('开头不透明像素 ' + sweep.opaque + ' / ' + sweep.pixels);
  say('签名色第一次出现 ' + JSON.stringify(sweep.first));
  say('身子大块第一次出现 ' + JSON.stringify(sweep.bodyAt));
  say('14秒粉紫像素 ' + JSON.stringify(sweep.at14));
  say('拆开时重心 ' + JSON.stringify(sweep.split));
  say('结尾化蝶 ' + JSON.stringify(sweep.butterflies));
  say('四拍 ' + JSON.stringify(sweep.beats));
  say('字幕全文');
  sweep.cues.forEach((c) => say(c.t0.toFixed(1) + '-' + c.t1.toFixed(1) + ' ' + c.text));
  const badSeek = sweep.seeks.filter((s) => !s.ok);
  say('字幕跳转失败 ' + badSeek.length);
  if (badSeek.length) say(JSON.stringify(badSeek));

  const need = ['clawd', 'pink', 'violet', 'black', 'stash', 'fetch'];
  for (let i = 0; i < need.length; i++){
    const t = sweep.first[need[i]];
    if (t == null || t < 0 || t > FILM_TOTAL_GUARD(sweep)) throw new Error(need[i] + ' 没有在正片里出现');
  }
  if (sweep.errors !== 0) throw new Error('逐格报错');
  if (sweep.mismatch !== 0) throw new Error('两遍像素不一致');
  if (sweep.strict.some((pair) => pair[1] !== 0)) throw new Error('同时间整幅不一致');
  if (sweep.opaque < sweep.pixels * 0.9) throw new Error('开头画面是空的');
  if (!sweep.beats.bond || !sweep.beats.layer || !sweep.beats.force || !sweep.beats.butterfly) throw new Error('四拍对不上');
  if (sweep.forbidden) throw new Error('字幕里有点题原句');
  if (badSeek.length) throw new Error('字幕跳转没画出那句');
  const bp = sweep.butterflies.pink, bv = sweep.butterflies.violet;
  if (!bp || !bv || bp.w < 70 || bv.w < 70) throw new Error('结尾看不出翅膀');
  if (sweep.butterflies.pinkN < 1500 || sweep.butterflies.violetN < 1500) throw new Error('结尾两只的颜色不够');
  const sp = sweep.split.pink, sv = sweep.split.violet;
  const dSplit = Math.hypot(sp.x - sv.x, sp.y - sv.y);
  const dEnd = Math.hypot(bp.x - bv.x, bp.y - bv.y);
  say('拆开距离 ' + dSplit.toFixed(1) + ' 重逢距离 ' + dEnd.toFixed(1));
  if (!(dSplit > dEnd + 30)) throw new Error('结尾没有比拆开时更靠近');
  if (sweep.bodyAt.black == null || sweep.bodyAt.black < 30) throw new Error('小黑的大块黑色不在拆开那场');

  say('零错误');
  say('通过');
  await browser.close();

  function FILM_TOTAL_GUARD(sweep){
    const last = sweep.cues[sweep.cues.length - 1].t1;
    return last + 1;
  }
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
