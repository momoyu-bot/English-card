"""页面上的英文原句，一句一句回源文件搜（空白并成一个空格，去掉标斜体的下划线）"""
import re,html,sys
t=open('/tmp/claude-0/s/945424881392/scratchpad/book/pg768.txt',encoding='utf-8').read(); t=re.sub(r'\s+',' ',t.replace('_',''))
s=open(sys.argv[1],encoding='utf-8').read(); bad=0; n=0
L=[('字幕',m) for m in re.findall(r'<p[^>]*data-k="en"[^>]*>(.*?)</p>',s,re.S)]+[('说明',m) for m in re.findall(r'<span class="en">(.*?)</span>',s,re.S)]
for k,m in L:
    q=re.sub(r'\s+',' ',html.unescape(re.sub(r'<br\s*/?>','',m))).strip(); n+=1
    ok=q in t
    if not ok and '” “' in q: ok=all(p in t for p in (q.split('” “')[0]+'”','“'+q.split('” “')[1]))
    if not ok: bad+=1
    print('✓' if ok else '✗ 没搜到',k,q[:90])
print(n,'句，没搜到',bad)
