# 把 build/island.html 變成試玩版首頁：加 noindex、標題「知識村（試玩版）」、圖示用 ../icon-192.png
# 用法：python3 src/build.py && python3 src/mkpreview.py
import os
H=os.path.dirname(os.path.abspath(__file__))
t=open(H+'/../build/island.html',encoding='utf8').read()
def rep(s,x,y):
    assert x in s,x
    return s.replace(x,y,1)
t=rep(t,'<head>','<head><meta name="robots" content="noindex,nofollow">')
t=rep(t,'<title>知識村</title>','<title>知識村（試玩版）</title>\n<link rel="icon" type="image/png" href="../icon-192.png">')
open(H+'/../preview/index.html','w',encoding='utf8').write(t)
print('preview ok')
