# 建置國文衣櫥試玩頁：把 src/banks/chi7.json 嵌進 tpl.html，輸出 preview/dressup/index.html
import json, os
R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
tpl = open(os.path.join(R, 'src/dressup/tpl.html'), encoding='utf-8').read()
bank = json.load(open(os.path.join(R, 'src/banks/chi7.json'), encoding='utf-8'))
out = tpl.replace('/*BANK*/[]', json.dumps(bank, ensure_ascii=False))
assert out != tpl
au = open(os.path.join(R, 'src/minaudio.js'), encoding='utf-8').read()
assert out.count('</body>') == 1
out = out.replace('</body>', '<script>\n' + au + 'AU.home="wardrobe";\n</script>\n</body>')
os.makedirs(os.path.join(R, 'preview/dressup'), exist_ok=True)
open(os.path.join(R, 'preview/dressup/index.html'), 'w', encoding='utf-8').write(out)
print('ok', len(out))
