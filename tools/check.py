"""提交前的四项检查，一次跑完：重复的页、跑不起来的脚本、隐私、塞进网页的图片声音。

    python3 tools/check.py        # Windows：py -3.13 tools/check.py

四项都过，退出码才是 0。哪一项没过，照它打印出来的去改；确定是误报的，照最后一行办。
（以前只写了「照着改」，没写误报怎么办，box 那一回就有人明知是误报，还是拆字、改名去躲，
也没跟她说；来龙去脉见 check_privacy.py。）
想单独重查某一项，直接跑那一个脚本（各自开头写着查什么、怎么读结果）。
"""
import os
import subprocess
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
CHECKS = (
    ("check_dupes.py", "重复的页"),
    ("check_scripts.py", "页面里的脚本"),
    ("check_privacy.py", "隐私"),
    ("check_media.py", "塞进网页的图片声音"),
)

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(errors="backslashreplace")
failed = []
for name, what in CHECKS:
    print(f"== {what}（{name}）", flush=True)
    # 前两个脚本按仓库根来找文件，所以不管从哪儿叫它，都回到根上跑。
    if subprocess.run([sys.executable, os.path.join(HERE, name)],
                      cwd=os.path.dirname(HERE)).returncode:
        failed.append(what)
if not failed:
    print("四项都过了。")
else:
    print("没过：" + "、".join(failed) + "。照上面打印的去改。")
    print("确定是误报的（比如 box 这种网页常用词被当成了用户名）：正常写法留着照常提交，"
          "别拆字、转码、改名去躲它，回复里告诉她是哪个词被误拦，好来修检查。"
          "邮箱、路径、密钥被拦的一律照改，不算误报；拿不准就先停下来问她。")
sys.exit(1 if failed else 0)
