# 建置國語小鎮試玩頁：把 src/banks/chi4.json 嵌進 src/town/tpl.html，輸出 preview/town/index.html
# 題庫改 src/town/bank_src.py 再跑它，會重新產生 chi4.json
import json, os
R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
tpl = open(os.path.join(R, 'src/town/tpl.html'), encoding='utf-8').read()
bank = json.load(open(os.path.join(R, 'src/banks/chi4.json'), encoding='utf-8'))
out = tpl.replace('/*BANK*/[]', json.dumps(bank, ensure_ascii=False))
assert out != tpl
au = open(os.path.join(R, 'src/minaudio.js'), encoding='utf-8').read()
assert out.count('</body>') == 1
out = out.replace('</body>', '<script>\n' + au + 'AU.home="town";\n</script>\n</body>')
os.makedirs(os.path.join(R, 'preview/town'), exist_ok=True)
open(os.path.join(R, 'preview/town/index.html'), 'w', encoding='utf-8').write(out)
print('ok', len(out))
