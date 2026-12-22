#!/usr/bin/env python3
"""字幕本自查：python3 capcheck.py page/script.html
- 同一场里旁白跟旁白不能叠；说书的跟说书的不能叠；话泡同一时间最多两句（不同的人）
- 每句至少 1.6 秒；旁白、说书的每秒最多 7 个字（读得过来）
- 时间不能超过这一场的长度；data-id 不能重
"""
import re, sys, html
s = open(sys.argv[1], encoding='utf-8').read()
scenes = re.findall(r'<div class="sc"([^>]*)>(.*?)</div>', s, re.S)
ids = {}
total = 0
bad = 0
for attrs, body in scenes:
    sid = re.search(r'data-scene="([^"]+)"', attrs).group(1)
    dur = float(re.search(r'data-dur="([^"]+)"', attrs).group(1))
    total += dur
    caps = []
    for m in re.finditer(r'<p([^>]*)>(.*?)</p>', body, re.S):
        a, txt = m.group(1), m.group(2)
        t = re.search(r'data-t="([\d.]+)-([\d.]+)"', a)
        if not t:
            continue
        t0, t1 = float(t.group(1)), float(t.group(2))
        k = (re.search(r'data-k="([^"]*)"', a) or [None, ''])[1] if re.search(r'data-k="([^"]*)"', a) else ''
        cid = re.search(r'data-id="([^"]+)"', a)
        cid = cid.group(1) if cid else '?'
        who = re.search(r'data-who="([^"]+)"', a)
        who = who.group(1) if who else ''
        plain = html.unescape(re.sub(r'<br\s*/?>', '', re.sub(r'<(?!br)[^>]+>', '', txt))).strip()
        caps.append((t0, t1, k, cid, who, plain))
        if cid in ids:
            print(f'[{sid}] data-id 重了：{cid}'); bad += 1
        ids[cid] = sid
        if t1 - t0 < 1.6:
            print(f'[{sid}] {cid} 太短 {t1-t0:.1f}s：{plain}'); bad += 1
        if t1 > dur + 1e-6:
            print(f'[{sid}] {cid} 超出这一场 {t1}>{dur}'); bad += 1
        n = len(re.findall(r'[\u4e00-\u9fff]', plain)) + 2*len(re.findall(r'[A-Za-z]+', plain)) + .5*len(re.findall(r'[，。！？、…—：；,.!?]', plain))
        if k in ('', 'gm') and n / max(.1, t1 - t0) > 7.6:
            print(f'[{sid}] {cid} 字太密 {n:.0f} 字 / {t1-t0:.1f}s：{plain}'); bad += 1
    for kind, name in (('', '旁白'), ('gm', '说书的')):
        L = sorted([c for c in caps if c[2] == kind])
        for a, b in zip(L, L[1:]):
            if b[0] < a[1] - 1e-6:
                print(f'[{sid}] {name}叠了：{a[3]}({a[0]}-{a[1]}) 和 {b[3]}({b[0]}-{b[1]})'); bad += 1
    P = [c for c in caps if c[2] == 'p']
    for c in P:
        same = [d for d in P if d is not c and d[0] < c[1] and c[0] < d[1]]
        if len(same) >= 2:
            print(f'[{sid}] 话泡同时三句以上：{c[3]}'); bad += 1
    print(f'{sid:8} {dur:5.1f}s  {len(caps):3} 句')
print(f'合计 {total:.1f}s = {int(total//60)}:{int(total%60):02d}，{len(ids)} 句；{"没问题" if not bad else f"{bad} 处要看"}')
