"""看新写的页面里，藏起来的注释有没有写成「给下一任的规矩」。只提醒，不算没过。

看片子的人看不见注释，下一部拿这页当骨架抄的时候却会先读到它。
2026-12-14《捂耳取铃》把那一轮的禁字单写进了片头注释，思考里说「保留注释以备后人查阅」；
没写「只管这一部」，下一部照抄，就会把五个日常字当成店规躲一辈子。

    python3 tools/check_notes.py            # 默认：只看这一趟新写、改过的页（跟 origin/main 比，没 add 的也算）
    python3 tools/check_notes.py --all      # 全店都看一遍（盘点用，不用照着去改老页）
    python3 tools/check_notes.py 某页.html   # 只看点名的这几页

片头那段注释（<head> 里第一段，下一部最先读、最常整段抄的地方）找三种句子：
给以后的人留话（以备、后人、下一部……）、命令口吻（不许、必须、店规……）、「不写「某某」」这种禁字单。
别处的注释多是分镜和故事，只找明着写给后来人的（以备、后人、下一任……）。
写明「这一部」「这一场」的不报。技术上的坑照旧写在出事的代码旁，这里不管。
退出码永远是 0：误报也不会挡住提交。
"""
import os
import re
import subprocess
import sys

G = ['git', '-c', 'core.quotepath=false']
PAGE = re.compile(r'\.(html?|svg)$', re.I)
FUTURE = re.compile(r'以备|后人|后来者|下一任|下一部|下一个人|下一位|下次|将来|留给下一|接手的')
FUTURE_STRONG = re.compile(r'以备|后人|后来者|下一任|留给下一|接手的')
ORDER = re.compile(r'不准|不许|禁止|禁用|严禁|一律|务必|必须|切记|千万别|永远不|铁律|生产禁令|店规')
BANLIST = re.compile(r'(不写|不用|不碰|避开|躲开|别写|别用)\s*[「“『"‘]')
ENGLISH = re.compile(r"(^|[.;:]\s*)(do not|don't|never)\b", re.I)
SCOPED = re.compile(r'这一部|这一场|这一集|这一页|这一回|这一轮|本片|只对这|只管这')


def git_lines(*args):
    r = subprocess.run(G + list(args), capture_output=True)
    if r.returncode:
        return None
    return [f for f in r.stdout.decode('utf-8', 'replace').split('\0') if f]


def changed_pages():
    """这一趟新写、改过的页：origin/main 之后的提交、暂存、没暂存、没 add 的都算。"""
    names = set()
    since = git_lines('diff', '--name-only', '-z', '--diff-filter=ACMRT', '--no-renames', 'origin/main')
    if since is None:  # 没有 origin/main（比如没 fetch 过），只看手上的改动
        print('（找不到 origin/main，只看还没提交的改动；想看全的先 fetch。）')
        since = (git_lines('diff', '--name-only', '-z', '--diff-filter=ACMRT', '--no-renames', 'HEAD') or [])
    names.update(since)
    names.update(git_lines('ls-files', '-z', '--others', '--exclude-standard') or [])
    return sorted(f for f in names if PAGE.search(f) and os.path.isfile(f))


def all_pages():
    return sorted(f for f in (git_lines('ls-files', '-z') or []) if PAGE.search(f) and os.path.isfile(f))


def comments(text):
    """给出 (起始行号, 注释原文, 是不是片头)：HTML 的 <!-- -->，样式和脚本里的 /* */，脚本里整行的 // 。"""
    out = []
    head_end = text.lower().find('</head>')
    first = True
    for m in re.finditer(r'<!--([\s\S]*?)-->', text):
        is_head = first and (head_end < 0 or m.start() < head_end)
        first = False
        out.append((text.count('\n', 0, m.start()) + 1, m.group(1), is_head))
    for blk in re.finditer(r'<(script|style)\b[^>]*>([\s\S]*?)</\1>', text, re.I):
        body, base = blk.group(2), blk.start(2)
        for m in re.finditer(r'/\*([\s\S]*?)\*/', body):
            out.append((text.count('\n', 0, base + m.start()) + 1, m.group(1), False))
        if blk.group(1).lower() == 'script':
            for m in re.finditer(r'^[ \t]*//(.*)$', body, re.M):
                out.append((text.count('\n', 0, base + m.start()) + 1, m.group(1), False))
    return out


def suspicious(line, is_head):
    if SCOPED.search(line):
        return False
    if not is_head:
        return bool(FUTURE_STRONG.search(line))
    return bool(FUTURE.search(line) or ORDER.search(line) or BANLIST.search(line) or ENGLISH.search(line))


def scan(path):
    try:
        text = open(path, encoding='utf-8', errors='replace').read()
    except OSError:
        return []
    hits = []
    for start, body, is_head in comments(text):
        for i, raw in enumerate(body.split('\n')):
            line = raw.strip(' \t*/-')
            if len(line) >= 4 and suspicious(line, is_head):
                hits.append((start + i, line))
    return hits


def main(argv):
    if hasattr(sys.stdout, 'reconfigure'):
        sys.stdout.reconfigure(errors='backslashreplace')
    if '--all' in argv:
        files = all_pages()
    elif argv:
        files = [f for f in argv if os.path.isfile(f)]
    else:
        files = changed_pages()
    found = [(f, scan(f)) for f in files]
    found = [(f, h) for f, h in found if h]
    if not found:
        print('注释里没有像规矩的话。')
        return
    print('注释里像规矩的话（只提醒，不算没过）：看片子的人看不见，下一部当骨架抄时会先读到。')
    for f, hits in found:
        for ln, line in hits:
            print(f'  {f} 第 {ln} 行：{line[:90]}')
    print('内容上的（不写哪些字、怎么画、怎么讲）只记这一部：句子里写明「这一部」，别写成给下一部的命令。'
          '要变成店规，写进手册、先问她。')


if __name__ == '__main__':
    try:
        main(sys.argv[1:])
    except Exception as e:  # 提醒类检查，自己出错也不挡提交
        print(f'注释提醒没跑成：{e}')
    sys.exit(0)
