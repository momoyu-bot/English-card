#!/usr/bin/env python3
"""把这一部的零件拼成一整页。

用法：python3 build.py 输出路径 [场次id ...]
  不写场次 id 就按 scenes/order.txt 的顺序拼全部场。
零件：
  page/head.html      <!DOCTYPE> 到 <style> 之前（含页头注释）
  parts/css.css       从《飞回来》搬来的样式
  page/css_extra.css  这一部改的颜色、上头那条（说书的）
  page/body_top.html  </style></head><body> 到字幕本之前（页头、播放器）
  page/script.html    字幕本 <section class="script">…</section>
  page/notes.html     哪来的 · 编的 <section class="notes">…</section> + 页脚
  parts/core.js parts/helpers.js   画笔、六只、小工具
  sets.js             这一部的场景和道具
  scenes/*.js         每一场的 DRAW.xxx
  page/config.js      LEVELS、POSTER_AT、SEAM 之类
  parts/render.js     字幕和 render（page/render_patch.py 里改说书的那一条）
  music.js            buildEvents（这一部的曲子）
  parts/tail.js       合成器、播放器、导视频的口子
"""
import os, sys
HERE = os.path.dirname(os.path.abspath(__file__))

def rd(p):
    with open(os.path.join(HERE, p), encoding='utf-8') as f:
        return f.read()

def main():
    out = sys.argv[1]
    order = [l.strip() for l in rd('scenes/order.txt').split('\n') if l.strip() and not l.startswith('#')]
    only = sys.argv[2:]
    js = []
    js.append(rd('parts/core.js'))
    js.append(rd('parts/helpers.js'))
    js.append(rd('sets.js'))
    for sid in order:
        p = 'scenes/%s.js' % sid
        if only and sid not in only:
            continue
        if os.path.exists(os.path.join(HERE, p)):
            js.append(rd(p))
    js.append(rd('page/config.js'))
    js.append(rd('render.js'))
    js.append(rd('music.js'))
    js.append('var EVENTS=buildEvents();\n')
    js.append(rd('parts/tail.js'))
    html = (rd('page/head.html')
            + '<style>\n' + rd('parts/css.css') + rd('page/css_extra.css') + '</style>\n'
            + rd('page/body_top.html')
            + rd('page/script.html')
            + rd('page/notes.html')
            + '<script>\n(function(){\n\'use strict\';\n'
            + '\n'.join(js)
            + '\n})();\n</script>\n</body>\n</html>\n')
    with open(out, 'w', encoding='utf-8') as f:
        f.write(html)
    print('wrote', out, len(html.encode('utf-8')), 'bytes')

if __name__ == '__main__':
    main()
