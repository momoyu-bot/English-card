#!/usr/bin/env python3
"""把零件拼成一整页。用法：python3 build.py 输出路径 [--lab]   （--lab 多留一个试画的口子，交的时候不带）"""
import os, sys, re, html as H
HERE = os.path.dirname(os.path.abspath(__file__))
def rd(p, d=None):
    q = os.path.join(HERE, p)
    if d is not None and not os.path.exists(q): return d
    with open(q, encoding='utf-8') as f: return f.read()
def main():
    out = sys.argv[1]; lab = '--lab' in sys.argv
    order = [l.strip() for l in rd('scenes/order.txt').split('\n') if l.strip() and not l.startswith('#')]
    js = [rd('parts/core.js'), rd('parts/helpers.js')]
    for f in ('sets_a.js','sets_b.js','sets_c.js','sets_d.js','sets_e.js'): js.append(rd(f, ''))
    for sid in order: js.append(rd('scenes/%s.js' % sid, ''))
    js.append(rd('page/config.js')); js.append(rd('render.js')); js.append(rd('music.js', 'function buildEvents(){ return []; }\n'))
    js.append('var EVENTS=buildEvents();\n'); js.append(rd('parts/tail.js'))
    if lab: js.append('window.LAB=function(code){ return eval(code); };')
    sc = rd('page/script.html'); parts = []
    for m in re.finditer(r'<div class="sc"[^>]*data-chip="([^"]+)"[^>]*>(.*?)</div>', sc, re.S):
        parts.append(m.group(1).replace(' · ', '，') + '：')
        for p in re.finditer(r'<p([^>]*)>(.*?)</p>', m.group(2), re.S):
            a, t = p.group(1), H.unescape(re.sub(r'<[^>]+>', '', p.group(2))).strip()
            k = re.search(r'data-k="([^"]*)"', a); k = k.group(1) if k else ''
            w = re.search(r'data-who="([^"]*)"', a); w = w.group(1) if w else ''
            if k == 'en': continue
            parts.append((w + '：' if w else ('最后一句：' if k == 'end' else '')) + t)
    aria = H.escape('后半句，又叫呼啸山庄。' + ''.join(parts), quote=True)
    page = (rd('page/head.html') + '<style>\n' + rd('parts/css.css') + rd('page/css_extra.css', '') + '</style>\n'
            + rd('page/body_top.html').replace('{{ARIA}}', aria) + sc + rd('page/notes.html', '</div>\n')
            + '<script>\n(function(){\n\'use strict\';\n' + '\n'.join(js) + '\n})();\n</script>\n</body>\n</html>\n')
    with open(out, 'w', encoding='utf-8') as f: f.write(page)
    print('wrote', out, len(page.encode('utf-8')), 'bytes')
main()
