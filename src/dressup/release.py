# 把試玩版衣櫥搬到正式版：preview/dressup → dressup/（家長說好才跑）
import os, shutil
R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
src, dst = os.path.join(R, 'preview/dressup'), os.path.join(R, 'dressup')
if os.path.isdir(dst): shutil.rmtree(dst)
shutil.copytree(src, dst)
p = os.path.join(dst, 'index.html'); s = open(p, encoding='utf-8').read()
for a, b in [('<title>古今衣櫥（試玩）</title>', '<title>古今衣櫥</title>'), ('國文・試玩版</small>', '國文</small>')]:
    assert a in s, a; s = s.replace(a, b)
open(p, 'w', encoding='utf-8').write(s)
print('ok')
