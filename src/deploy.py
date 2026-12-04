import shutil
s=open(__import__('os').path.dirname(__import__('os').path.abspath(__file__))+'/../build/island.html',encoding='utf-8').read()
assert '<title>知識村</title>' in s
s=s.replace('<head>','<head><meta name="robots" content="noindex,nofollow">',1)
s=s.replace('<title>知識村</title>','<title>知識村</title>\n<link rel="apple-touch-icon" href="apple-touch-icon.png">\n<link rel="icon" type="image/png" href="icon-192.png">\n<link rel="manifest" href="manifest.json">\n<meta name="apple-mobile-web-app-capable" content="yes">\n<meta name="mobile-web-app-capable" content="yes">\n<meta name="apple-mobile-web-app-title" content="知識村">\n<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">\n<meta name="theme-color" content="#84C669">',1)
open(__import__('os').path.dirname(__import__('os').path.abspath(__file__))+'/../index.html','w',encoding='utf-8').write(s)
