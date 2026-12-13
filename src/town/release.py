# 把試玩版國語小鎮搬到正式版：preview/town → town/（家長說好才跑）
import os, shutil
R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
src, dst = os.path.join(R, 'preview/town'), os.path.join(R, 'town')
if os.path.isdir(dst): shutil.rmtree(dst)
shutil.copytree(src, dst)
p = os.path.join(dst, 'index.html'); s = open(p, encoding='utf-8').read()
for a, b in [('<title>國語小鎮（試玩）</title>', '<title>國語小鎮</title>')]:
    assert a in s, a; s = s.replace(a, b)
open(p, 'w', encoding='utf-8').write(s)
print('ok')
