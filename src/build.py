import os
H=os.path.dirname(os.path.abspath(__file__))
import os as _o;_o.makedirs(H+'/../build',exist_ok=True)
import base64
old=open(H+'/base-math-farm.html',encoding='utf8').read()
a=old.index('const KEY=');b=old.index('function nav()')
logic=old[a:b]
def rep(s,x,y):
    assert x in s,x
    return s.replace(x,y,1)
logic=rep(logic,'S.cur=S.cur%n;S.growth[S.cur]++;','S.cur=S.cur%n;Q.plot=S.cur;Q.harv=0;S.growth[S.cur]++;')
logic=rep(logic,'const g=bonus();S.coins+=g;Q.earned+=g;Q.msg="資源 +"+g;','const g=gain(bonus());LG=g;S.coins+=g;Q.earned+=g;Q.msg=g?"資源 +"+g:"今天的金幣領滿了，但答對還是有進步！";')
logic=rep(logic,'const h=S.tech.irr?10:5;S.coins+=h;','const h=gain(S.tech.irr?10:5);S.coins+=h;')
logic=rep(logic,'S.growth[S.cur]=0;','S.growth[S.cur]=0;Q.harv=h||-1;')
logic=rep(logic,'Q.msg+="，🍍 收成 +"+h','Q.msg+=(h?"，🍍 收成 +"+h:"，🍍 收成了")+(()=>{const ex=farmExtras();if(ex.sum){S.coins+=ex.sum;Q.earned+=ex.sum;Q.harv+=ex.sum}return ex.txt})()')
logic=rep(logic,' save();render();\n}\nfunction flag','afterAns("m:"+it.type,ok);save();render();if(ok)Scene.water(Q.plot,Q.harv);\n}\nfunction flag')
logic=rep(logic,'flags:[],sessions:0}','flags:[],sessions:0,shop:null,qstat:{},ustat:{}}')
logic=rep(logic,'function start(){Q={i:0,','function start(subj){Q={subj:subj||"math",i:0,')
logic=rep(logic,'const t=pickType();Q.item=gen(t,lvOf(t));Q.cur="";Q.done=false;Q.i++;screen="quiz";render();',
 'Q.cur="";Q.done=false;Q.i++;if(Q.subj==="en"){Q.item=genEn();Scene.customer()}else{const t=pickType();Q.item=gen(t,lvOf(t))}screen="quiz";render();')
logic=rep(logic,'{id:"irr",ic:"💧",name:"灌溉渠",cost:60,desc:"每次收成的獎勵加倍"}',
 '{id:"irr",ic:"💧",name:"灌溉渠",cost:60,desc:"每次收成的獎勵加倍"},\n {id:"sign",ic:"🪧",name:"小店招牌",cost:20,desc:"小店每位客人多付 1 資源"},\n {id:"tables",ic:"🪑",name:"桌子裝飾",cost:40,desc:"桌上擺小花瓶，小店每位客人再多付 1 資源"},\n {id:"plant",ic:"🪴",name:"店內盆栽",cost:15,desc:"【小店】店裡擺上盆栽"},\n {id:"lamp",ic:"💡",name:"店內路燈",cost:20,desc:"【小店】牆邊加上路燈"},\n {id:"rug",ic:"🟥",name:"櫃台地毯",cost:25,desc:"【小店】櫃台前鋪上地毯"}')
for a2,b2 in [('desc:"每答對一題，多得 1 資源"','desc:"【農場】每答對一題，多得 1 資源"'),('desc:"多開 2 塊田"','desc:"【農場】多開 2 塊田"'),('desc:"每答對一題，再多得 1 資源"','desc:"【農場】每答對一題，再多得 1 資源"'),('desc:"每次收成的獎勵加倍"','desc:"【農場】每次收成的獎勵加倍"'),('desc:"小店每位客人多付 1 資源"','desc:"【小店】每位客人多付 1 資源"'),('desc:"桌上擺小花瓶，小店每位客人再多付 1 資源"','desc:"【小店】桌上擺小花瓶，每位客人再多付 1 資源"')]:
    logic=rep(logic,a2,b2)
logic=rep(logic,' {id:"add",name:"加法",w:2},{id:"sub",name:"減法",w:2},{id:"mul",name:"乘除",w:2},\n {id:"mix",name:"混合運算",w:2},{id:"abs",name:"絕對值",w:1.5},{id:"app",name:"情境題",w:.7}',
 """ {id:"num",u:"1-1",name:"數線與大小",w:2},{id:"abs",u:"1-1",name:"絕對值",w:1.5},{id:"opp",u:"1-1",name:"相反數",w:1.2},
 {id:"add",u:"1-2",name:"整數加法",w:2},{id:"sub",u:"1-2",name:"整數減法",w:2},{id:"asm",u:"1-2",name:"加減混合",w:2},
 {id:"mul",u:"1-3",name:"乘除",w:2},{id:"mix",u:"1-3",name:"四則運算",w:2},{id:"app",u:"1-3",name:"情境題",w:.7},
 {id:"pow",u:"1-4",name:"乘方",w:2},{id:"sci",u:"1-4",name:"科學記號",w:2},
 {id:"fac",u:"2-1",name:"因數與倍數",w:2},{id:"pf",u:"2-1",name:"質數與質因數",w:2},
 {id:"gcd",u:"2-2",name:"最大公因數",w:2},{id:"lcm",u:"2-2",name:"最小公倍數",w:2},
 {id:"fr",u:"2-3",name:"分數四則",w:3},{id:"pl",u:"2-4",name:"指數律",w:3},
 {id:"alg",u:"3-1",name:"代數式化簡",w:3},{id:"eq",u:"3-2",name:"一元一次方程式",w:3},{id:"eqa",u:"3-3",name:"方程式應用",w:3},
 {id:"cop",u:"2-1",name:"互質",w:1.5},{id:"pfc",u:"2-1",name:"因數個數",w:1.5},{id:"div",u:"2-1",name:"倍數判別",w:1.5},
 {id:"mset",u:"2-2",name:"分裝與倍數個數",w:1.5},{id:"lap",u:"2-2",name:"公倍數應用",w:2},
 {id:"cmp",u:"2-3",name:"分數比大小",w:1.5},{id:"pcmp",u:"2-4",name:"指數比較",w:2},
 {id:"exp",u:"3-1",name:"列代數式",w:2},{id:"jdg",u:"3-2",name:"方程式判斷與檢驗",w:1.5},{id:"axm",u:"3-2",name:"等量公理",w:1},{id:"mk",u:"3-2",name:"求未知常數",w:1.5},
 {id:"dis",u:"3-3",name:"折扣與利潤",w:2}""")
logic=rep(logic,'function submit(){','function submit(val){')
logic=rep(logic,'if(Q.done||!Q.cur||Q.cur==="-")return;\n const v=parseInt(Q.cur,10),it=Q.item,ok=v===it.ans;','const it=Q.item;if(Q.done||(!it.opts&&(!Q.cur||Q.cur==="-")))return;\n const v=parseInt(Q.cur,10),ok=it.opts?val===it.ansS:v===it.ans;')
BOOT=open(H+'/boot.js',encoding='utf8').read()
logic=rep(logic,'const TYPES=[','var TYPES;const TYPES7=[')
logic=rep(logic,'try{const r=localStorage.getItem(KEY);if(r)S=Object.assign(fresh(),JSON.parse(r))}catch(e){}',BOOT)
logic=rep(logic,'const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};','')
logic=rep(logic,'Q.cur.replace("-","").length<4','Q.cur.replace("-","").length<8')
logic=rep(logic,'function reset(){if(confirm("確定要清除所有進度嗎？")){S=fresh();save();go("home")}}','function reset(){ask("確定要清除目前這位玩家的所有進度嗎？",()=>{S=fresh();save();go("home")})}')
logic=rep(logic,'function gen(t,lv){','function gen7(t,lv){')
logic=rep(logic,'S.sessions++;const t=today();','S.sessions++;const t=today();if(Q&&Q.ok>=9){const w=wkWeek();w.perf=1;goalCheck()}')
logic=rep(logic,'const nPlots=()=>S.tech.plot?6:4;','const nPlots=()=>[4,6,6,6][((S.farm&&S.farm.lv)||1)-1];')
t=open(H+'/tpl.html',encoding='utf8').read()
t=rep(t,'/*LOGIC*/',logic)
t=rep(t,'let FI,DI,cv,ctx,speck=[];','let FI,DI,CI,cv,ctx,speck=[];')
t=rep(t,'[FI,DI]=await Promise.all([loadImg(IMGS.farm),loadImg(IMGS.dg)]);','[FI,DI,CI]=await Promise.all([loadImg(IMGS.farm),loadImg(IMGS.dg),loadImg(IMGS.ct)]);')
t=rep(t,' step(){\n  const f=this.f,T=performance.now()/1000;',' drawFarm(){\n  const f=this.f,T=performance.now()/1000;this.syncAn();')
t=rep(t,'  const act=[];\n  DECOR.forEach(','  const act=[];\n  this.farmDeco(T,false,act);\n  DECOR.forEach(')
t=rep(t,'  ctx.fillStyle="#74B65B";speck.forEach(s=>ctx.fillRect(s[0],s[1],2,1));\n  const n=nPlots();','  this.applyLayout();this.farmGround(T);\n  const n=nPlots();')
t=rep(t,'const DECOR=[[2,0,15],[30,2,27],[56,0,39],[84,1,27],[104,0,15],[132,2,39],[144,0,83],[4,94,96],[20,96,98],[124,94,97],[142,96,83]];','const DECOR=[];')
t=rep(t,'  act.push([30,()=>this.tile(DI,84,128,16+Math.sin(T*2)*1)]);\n','')
t=rep(t,'this.pop(j.p,"🍍 收成 +"+j.h)','this.pop(j.p,j.h>0?"🍍 收成 +"+j.h:"🍍 收成")')
t=rep(t,'this.pop(j.p,"+"+bonus())','this.pop(j.p,LG===0?"今日已滿":"+"+(LG==null?bonus():LG))')
t=rep(t,' an:[{id:121,x:30,y:18,tx:30,ty:18,z:[8,92,14,28]},{id:120,x:100,y:92,tx:100,ty:92,z:[40,100,86,104]},{id:122,x:60,y:98,tx:60,ty:98,z:[30,90,100,106]}],',' an:[],')
t=rep(t,'this.an.forEach(a=>act.push([a.y+16,()=>this.tile(FI,a.id,','this.an.forEach(a=>a.pet?act.push([a.y+16,()=>this.pet(a,T)]):act.push([a.y+16,()=>this.tile(FI,a.id,')
NEWM=open(H+'/newscene.js',encoding='utf8').read()
NEWM=rep(NEWM,' th_social(T){\n',' th_social(T){\n  if(window.fsThumb&&window.fsOpen&&fsOpen()){fsThumb(ctx,T);return}\n')
t=rep(t,"  act.sort((a,b)=>a[0]-b[0]).forEach(a=>a[1]());\n  requestAnimationFrame(()=>this.step());\n }\n};","  act.sort((a,b)=>a[0]-b[0]).forEach(a=>a[1]());\n },\n"+NEWM+"\n};")
i=t.index('/* ---------- 畫面 ---------- */');j=t.index('</script>')
UI=open(H+'/newui.js',encoding='utf8').read()
import json,glob
SCI={4:[],7:[]}
for f in sorted(glob.glob(H+'/banks/sci*.json')):
    for u in json.load(open(f,encoding='utf8')):
        ex=[x for x in SCI[u['grade']] if x['id']==u['id']]
        if ex:
            ex[0]['qs'].extend(u['qs'])
            # 2026-12-15 修：sci7b.json 的單元沒有 name/tag，排序在 sci7bio.json 前面，範圍選單會變 undefined。合併時補上名稱（題目順序不變，存檔照用）。
            for k in ('name','tag'):
                if not ex[0].get(k) and u.get(k):ex[0][k]=u[k]
        else:SCI[u['grade']].append(u)
for g,us in SCI.items():
    for u in us:assert u.get('name'),('自然單元缺名稱',g,u['id'])
# 新洞穴畫面（cave.js 裡的 cv2 段，家長 Gemini 圖在 <頁面>/cave/img/）：CV2_LIVE=False 只在試玩版出現
CV2_LIVE=True  # 2026-12-13 家長說新洞穴上正式版
CAVE=open(H+'/cave.js',encoding='utf8').read().replace('__SCIDATA__',json.dumps(SCI,ensure_ascii=False)).replace('__CV2LIVE__','true' if CV2_LIVE else 'false')
SOC={4:[],7:[]}
for f in sorted(glob.glob(H+'/banks/soc*.json')):
    for u in json.load(open(f,encoding='utf8')):SOC[u['grade']].append(u)
# FS2_LIVE=False：新的漫畫風港口只在試玩版出現；家長說可以上正式版時改成 True，並把 preview/harbor 複製到根目錄 harbor/
FS2_LIVE=True  # 2026-12-13 家長說釣魚新畫風上正式版
FISH=open(H+'/fish.js',encoding='utf8').read().replace('__SOCDATA__',json.dumps(SOC,ensure_ascii=False)).replace('__FS2LIVE__','true' if FS2_LIVE else 'false')
EN=[]
for f in sorted(glob.glob(H+'/banks/en*.json')):EN+=json.load(open(f,encoding='utf8'))
UI=rep(UI,"BANK.forEach(u=>u.qs.forEach((q,i)=>q.id=u.id+\"-\"+i));","(__ENDATA__).forEach(u=>{if(u.pv&&location.pathname.indexOf(\"/preview/\")<0)return;const b=BANK.find(x=>x.id===u.id);if(b)b.qs.push(...u.qs);else{const j=u.after?BANK.findIndex(x=>x.id===u.after):-1;if(j>=0)BANK.splice(j+1,0,u);else BANK.push(u)}});\nBANK.forEach(u=>u.qs.forEach((q,i)=>q.id=u.id+\"-\"+i));").replace("__ENDATA__",json.dumps(EN,ensure_ascii=False))
k=UI.rindex('render();')
# ---- 新農場畫面（farm2.js，家長 Gemini 圖；F2_LIVE=False 只在試玩版出現，圖在 preview/farm/img/）----
F2_LIVE=True  # 2026-12-13 家長說新農場上正式版
FARM2=open(H+'/farm2.js',encoding='utf8').read().replace('__F2LIVE__','true' if F2_LIVE else 'false').replace('__F2LAY__',open(H+'/farm2-layout.json',encoding='utf8').read())
# ---- 新英文餐廳畫面（shop2.js，家長 Gemini 圖；SH2_LIVE=False 只在試玩版出現，圖在 preview/shop/img/）----
SH2_LIVE=True
SHOP2=open(H+'/shop2.js',encoding='utf8').read().replace('__SH2LIVE__','true' if SH2_LIVE else 'false').replace('__SH2LAY__',open(H+'/shop2-layout.json',encoding='utf8').read())
# ---- 數學農場：手指草稿紙＋分步驟計算（mathpad.js）；MP_LIVE=False 只在試玩版出現 ----
MP_LIVE=True
MPAD=open(H+'/mathpad.js',encoding='utf8').read().replace('__MPLIVE__','true' if MP_LIVE else 'false')
# ---- 英檢初級說寫（gept.js）：題庫單元有 pv:1 時只在試玩版出現 ----
GEPT=open(H+'/gept.js',encoding='utf8').read()
UI=UI[:k]+CAVE+"\n"+FISH+"\n"+FARM2+"\n"+SHOP2+"\n"+MPAD+"\n"+GEPT+"\n"+UI[k:]
UI=rep(UI,'{const H=112;if(cv&&cv.height!==H){','{const H=112;if(cv&&cv.height!==H&&!$("#stage").classList.contains("f2")&&!$("#stage").classList.contains("s2")){')
UI=rep(UI,'function hud(){','function hud(){\n if(screen==="cvfight"){$("#hud").innerHTML="";return}')
UI=rep(UI,'const showStage=screen!=="tech"','const showStage=screen.slice(0,2)!=="cv"&&screen!=="tech"')
UI=rep(UI,'hud();$("#ui").innerHTML=V[screen]();','hud();$("#ui").innerHTML=V[screen]();if(typeof cvAfter==="function")cvAfter();')
UI=rep(UI,'["洞穴 · 自然 🔒",null,false]','["洞穴 · 自然","cvmap",false]')
UI=rep(UI,'["nature","自然 · 洞穴","探險收集：往下挖、找礦物","即將開放",false,false]','["cvmap","自然 · 洞穴","探險打怪：答對攻擊、答錯被反擊",cvAccTxt(),false,true]')
UI=UI.replace('function zones(){','function cvAccTxt(){try{const c=S.cave;return c&&c.runs?"已挑戰 "+c.runs+" 場・最深第 "+c.best+" 層":"還沒開始挑戰"}catch(e){return"還沒開始挑戰"}}\nfunction zones(){',1)
UI=UI.replace('data-g="\'+l[0]+\'"','data-g="\'+(l[0]==="cvmap"?"nature":l[0])+\'"',1)
# ---- 社會港口・釣魚 ----
UI=rep(UI,'const enAcc=()=>{let a=0,c=0;for(const k in S.ustat){a+=','const enAcc=()=>{let a=0,c=0;const ids={};BANK.forEach(b=>ids[b.id]=1);for(const k in S.ustat){if(!ids[k])continue;a+=')
UI=rep(UI,'if(screen==="cvfight"){$("#hud").innerHTML="";return}','if(screen==="cvfight"||screen==="fsfish"){$("#hud").innerHTML="";return}')
UI=rep(UI,'const showStage=screen.slice(0,2)!=="cv"&&screen!=="tech"','const showStage=screen.slice(0,2)!=="cv"&&screen.slice(0,2)!=="fs"&&screen!=="tech"')
UI=rep(UI,'if(typeof cvAfter==="function")cvAfter();','if(typeof cvAfter==="function")cvAfter();if(typeof fsAfter==="function")fsAfter();')
UI=rep(UI,'if(typeof fsAfter==="function")fsAfter();','if(typeof fsAfter==="function")fsAfter();if(typeof mpAfter==="function")mpAfter();')
UI=rep(UI,'["港口 · 社會 🔒",null,false]','[fsOpen()?"港口 · 社會":"港口 · 社會 🔒",fsOpen()?"fsmap":null,false]')
UI=rep(UI,'["social","社會 · 港口","旅行收集：航海、集地圖碎片","即將開放",false,false]','[fsOpen()?"fsmap":"social","社會 · 港口","釣魚收集：答對釣到魚、答錯釣到垃圾",fsAccTxt(),false,fsOpen()]')
UI=rep(UI,'data-g="\'+(l[0]==="cvmap"?"nature":l[0])+\'"','data-g="\'+(l[0]==="cvmap"?"nature":l[0]==="fsmap"?"social":l[0])+\'"')
UI=rep(UI,'農場、小店和洞穴共用金幣。','農場、小店、洞穴和港口共用金幣。')
UI=rep(UI,',["cave","⚔️","洞穴商店","武器、盾牌、頭盔、藥水",cvc[0]+" / "+cvc[1]]].forEach(',',["cave","⚔️","洞穴商店","武器、盾牌、頭盔、藥水",cvc[0]+" / "+cvc[1]],["harbor","🎣","港口商店","釣竿、魚餌、港口升級",(()=>{const x=fsShopCount();return x[0]+" / "+x[1]})()]].forEach(')
UI=rep(UI,'cave:"⚔️ 洞穴商店"}[SHP];','cave:"⚔️ 洞穴商店",harbor:"🎣 港口商店"}[SHP];')
UI=rep(UI,'   if(SHP==="cave"){','   if(SHP==="harbor"){if(["r","b","h"].indexOf(SHT)<0)SHT="r";\n    h+=\'<div class="row" style="gap:6px;margin:8px 0 10px">\'+[["r","釣竿"],["b","魚餌"],["h","港口升級"]].map(c=>tabBtn(c[1],0,SHT===c[0],"shopTab(\'"+c[0]+"\')")).join("")+\'</div>\'+fsShopHTML(SHT);\n   }else if(SHP==="cave"){')
UI=rep(UI,"  if(S.flags.length)h+='<h2>被標記的題目</h2>","  h+=(typeof fsWeakHTML===\"function\"?fsWeakHTML():\"\");\n  if(S.flags.length)h+='<h2>被標記的題目</h2>")
# ---- 國文・古今衣櫥（獨立頁 dressup/，村子首頁的國文卡片是入口）----
# DRESSUP_LIVE=False：只有試玩版（網址含 /preview/）會出現入口；家長說可以上正式版時改成 True，並把 preview/dressup 複製到根目錄 dressup/
DRESSUP_LIVE=True  # 2026-12-13 家長說衣櫥上正式版
DS='''const DRESSUP_LIVE=__LIVE__;
function dsOn(){return DRESSUP_LIVE||location.pathname.indexOf("/preview/")>=0}
function dsOpen(){return dsOn()&&grade()===7}
function dsData(){try{return JSON.parse(localStorage.getItem((location.pathname.indexOf("/preview/")>=0?"zc_dressup_v1_":"zc_dressup_live_")+DB.cur))||null}catch(e){return null}}
function dsNew(){const d=dsData();return !d||!d.total}
function dsAccTxt(){const d=dsData();return d&&d.total?"已練 "+d.total+" 題・正確率 "+Math.round(d.right/d.total*100)+"%":"還沒開始練習"}
function dsGo(){location.href="dressup/?p="+encodeURIComponent(DB.cur||"")}
'''
UI=UI.replace('function zones(){',DS.replace('__LIVE__','true' if DRESSUP_LIVE else 'false')+'function zones(){',1)
UI=rep(UI,'["chinese","國文 · 書院","修復解謎：修書、找錯字、補成語","即將開放",false,false]','[dsOpen()?"dressup":"chinese",dsOpen()?"國文 · 衣櫥":"國文 · 書院",dsOpen()?"換裝收集：答對拿布料、做新衣服":"修復解謎：修書、找錯字、補成語",dsOpen()?dsAccTxt():dsOn()?"國一先開放，國小的題目準備中":"即將開放",false,dsOpen()]')
UI=rep(UI,"(l[5]?'onclick=\"go(\\''+l[0]+'\\')\"':'disabled')","(l[5]?'onclick=\"'+(l[0]===\"dressup\"?'dsGo()':'go(\\''+l[0]+'\\')')+'\"':'disabled')")
UI=rep(UI,"'><canvas class=\"thumb\" data-g=\"'+","'>'+(l[0]===\"dressup\"?'<img class=\"dsimg\" src=\"dressup/img/card.webp\" alt=\"\">':'<canvas class=\"thumb\" data-g=\"'+")
UI=rep(UI,"+'\" width=\"160\" height=\"72\"></canvas>'","+'\" width=\"160\" height=\"72\"></canvas>')")
UI=rep(UI,"+(l[4]?'<b class=\"bd\">！</b>':'')+","+(l[4]?'<b class=\"bd\">！</b>':'')+(l[0]===\"dressup\"&&dsNew()?'<b class=\"dsnew\">新！</b>':'')+")
# ---- 國語・小鎮（弟弟，獨立頁 town/，村子首頁的國語卡片是入口）----
# TOWN_LIVE=False：只有試玩版（網址含 /preview/）會出現入口；家長說可以上正式版時改成 True，並把 preview/town 複製到根目錄 town/
TOWN_LIVE=True
TW='''const TOWN_LIVE=__LIVE__;
function twOn(){return TOWN_LIVE||location.pathname.indexOf("/preview/")>=0}
function twOpen(){return twOn()&&grade()===4}
function twData(){try{return JSON.parse(localStorage.getItem((location.pathname.indexOf("/preview/")>=0?"zc_town_v1_":"zc_town_live_")+DB.cur))||null}catch(e){return null}}
function twNew(){const d=twData();return !d||!d.total}
function twAccTxt(){const d=twData();return d&&d.total?"已練 "+d.total+" 題・正確率 "+Math.round(d.right/d.total*100)+"%":"還沒開始練習"}
function twGo(){location.href="town/?p="+encodeURIComponent(DB.cur||"")}
function chiCard(){if(dsOpen())return["dressup","國文 · 衣櫥","換裝收集：答對拿布料、做新衣服",dsAccTxt(),false,true];
 if(twOpen())return["town","國語 · 小鎮","蓋房子收集：答對拿材料、蓋房子、收集居民",twAccTxt(),false,true];
 return["chinese","國文 · 書院","修復解謎：修書、找錯字、補成語",dsOn()?"國一先開放，國小的題目準備中":"即將開放",false,false]}
'''
UI=UI.replace('function zones(){',TW.replace('__LIVE__','true' if TOWN_LIVE else 'false')+'function zones(){',1)
UI=rep(UI,'[dsOpen()?"dressup":"chinese",dsOpen()?"國文 · 衣櫥":"國文 · 書院",dsOpen()?"換裝收集：答對拿布料、做新衣服":"修復解謎：修書、找錯字、補成語",dsOpen()?dsAccTxt():dsOn()?"國一先開放，國小的題目準備中":"即將開放",false,dsOpen()]','chiCard()')
UI=rep(UI,"(l[0]===\"dressup\"?'dsGo()':","(l[0]===\"dressup\"?'dsGo()':l[0]===\"town\"?'twGo()':")
UI=rep(UI,"(l[0]===\"dressup\"?'<img class=\"dsimg\" src=\"dressup/img/card.webp\" alt=\"\">':","(l[0]===\"dressup\"?'<img class=\"dsimg\" src=\"dressup/img/card.webp\" alt=\"\">':l[0]===\"town\"?'<img class=\"dsimg\" src=\"town/img/card.webp\" alt=\"\">':")
UI=rep(UI,"(l[0]===\"dressup\"&&dsNew()?","((l[0]===\"dressup\"&&dsNew())||(l[0]===\"town\"&&twNew())?")
t=t[:i]+UI+"\n"+t[j:]
t=rep(t,'.item .t{flex:1}','.item .t{flex:1}\n.card{display:block;width:100%;padding:0;overflow:hidden;text-align:left;margin:0 0 16px;position:relative;font-weight:500}\n.card canvas{width:100%;display:block;image-rendering:pixelated;border-bottom:3px solid var(--edge);aspect-ratio:160/72;background:#84C669}\n.card .cap{padding:8px 12px 10px;background:var(--panel)}\n.card .cap b{display:block;font-size:19px;font-weight:900}\n.card .cap span{display:block;font-size:13px;color:var(--sub);line-height:1.5}\n.card .bd{right:10px;top:8px}\n.card:disabled{opacity:1}\n\n#plates{position:absolute;inset:0;pointer-events:none}\n.plate{position:absolute;transform:translate(-50%,-50%);font-size:15px;line-height:1}\n.menu{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:0 0 8px}\n.dish{background:var(--panel);border:3px solid var(--edge);border-radius:8px;box-shadow:0 3px 0 var(--edge);padding:6px 2px;text-align:center;font-size:12px;line-height:1.35;font-weight:700}\n.dish b{display:block;font-size:24px;line-height:1.2}\n.dish.lock{opacity:.5;font-weight:500;display:flex;flex-direction:column;justify-content:center}\n.units{display:grid;gap:8px}\n.units button{display:flex;flex-direction:column;align-items:flex-start;gap:2px;text-align:left;padding:8px 14px;min-height:56px}\n.units button.sel{background:var(--go)}\n.choices.one{grid-template-columns:1fr}\n\nbody{background-image:radial-gradient(rgba(60,120,50,.35) 2px,transparent 2px);background-size:22px 22px}\n.panel{box-shadow:0 4px 0 var(--edge),inset 0 0 0 3px #ffffff40}\n.chip{display:inline-flex;align-items:center;box-shadow:0 3px 0 var(--edge)}\n.coin{display:inline-block;width:14px;height:14px;border-radius:50%;background:#F2B33D;border:2px solid #3B2A2D;margin-right:5px;box-shadow:inset -2px -2px 0 #D18C1F}\nbutton.main{box-shadow:inset 0 4px 0 #ffffff55,inset 0 -4px 0 #00000022,0 4px 0 var(--edge)}\n.who .t{background:#ffffff66;border:3px solid var(--edge);border-radius:8px;padding:6px 10px}\n.nav{background:linear-gradient(#7B5842,#5A3F30);border-top:4px solid var(--edge);padding:10px 12px calc(10px + env(safe-area-inset-bottom,0px))}\n.nav button{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;min-height:62px;max-width:150px;background:#9B7860;color:#F7E2B8;font-size:14px;padding:4px 6px;box-shadow:inset 0 3px 0 #ffffff30,0 4px 0 #0007}\n.nav button.on{background:var(--go);color:#2B1F20;transform:translateY(-5px);box-shadow:inset 0 3px 0 #ffffff66,0 6px 0 #0007}\n#zones{position:absolute;inset:0;pointer-events:none}\n#zones .zone{pointer-events:auto}\n.zone{border-radius:14px}\n.zl{font-size:12.5px;line-height:20px;padding:0 7px;box-shadow:0 2px 0 var(--edge)}\n.zone:disabled .zl{opacity:.85}\n\n.zone{position:absolute;background:transparent;border:0;box-shadow:none;min-height:0;padding:0;border-radius:12px}\n.zone:active{transform:none;box-shadow:none;background:#fff3}\n.zl{position:absolute;left:50%;bottom:2px;transform:translateX(-50%);background:var(--panel);border:3px solid var(--edge);border-radius:8px;padding:0 8px;font-size:13px;line-height:22px;white-space:nowrap;font-weight:900}\n.bd{position:absolute;right:2px;top:-4px;background:var(--bad);color:#fff;border:3px solid var(--edge);border-radius:50%;width:26px;height:26px;line-height:20px;text-align:center;font-size:14px;animation:bump 1s infinite}\n@keyframes bump{50%{transform:translateY(-4px)}}\n.choices{display:grid;grid-template-columns:1fr 1fr;gap:10px}\n.choices button{min-height:64px;font-size:20px;line-height:1.3}\n.lt{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-bottom:12px}\n.lt button{min-width:52px;min-height:52px;font-size:20px;padding:0 10px}')
t=rep(t,'</style>','#stage{position:relative}.nav .aunav{flex:0 0 64px;padding:0 4px}.nav .auic{display:block;font-size:24px;line-height:32px}#aubtn{position:absolute;top:6px;right:6px;width:36px;height:36px;border-radius:50%;border:3px solid var(--edge);background:rgba(247,226,184,.88);font-size:17px;line-height:1;padding:0;min-height:0;z-index:5;cursor:pointer}</style>')
t=rep(t,'</style>','.card img.dsimg{width:100%;display:block;aspect-ratio:160/72;object-fit:cover;border-bottom:3px solid var(--edge)}.card .dsnew{position:absolute;right:10px;top:8px;background:#d98393;color:#fff;border:3px solid var(--edge);border-radius:14px;padding:0 10px;font-size:15px;line-height:26px}</style>')
t=rep(t,'</style>','.item .eic{width:48px;height:48px;display:flex;align-items:center;justify-content:center;font-size:34px;flex:none}</style>')
t=rep(t,'</style>','.units.u2{grid-template-columns:1fr 1fr}.units.u2 button{min-height:50px;padding:6px 10px}.units.u2 .sub{display:none}.fr{display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.15;margin:0 3px;font-size:.9em}.fr i{font-style:normal;padding:0 3px}.fr i:first-child{border-bottom:2px solid currentColor}</style>')
t=rep(t,'</style>','.inp{width:100%;font:inherit;font-size:20px;padding:10px 12px;border:3px solid var(--edge);border-radius:8px;background:#fff;color:#3B2A2D;margin-top:4px}\n.avs{display:grid;grid-template-columns:repeat(6,1fr);gap:6px;margin-top:4px}\n.avs button{min-height:56px;padding:0;display:flex;align-items:center;justify-content:center;overflow:hidden}\n.avs button.sel{background:var(--go)}\n.chip.pf{display:inline-flex;align-items:center;gap:4px;min-height:34px;padding:0 10px;font-size:15px}\n'+'</style>')
t=rep(t,'<canvas id="cv" width="160" height="112"></canvas>','<canvas id="cv" width="160" height="112"></canvas><div id="zones"></div><div id="plates"></div>')
def uri(p):return 'data:image/png;base64,'+base64.b64encode(open(p,'rb').read()).decode()
t=rep(t,'__FARM__',uri(H+'/tiles/farm/Tilemap/tilemap_packed.png'))
t=rep(t,'__DG__',uri(H+'/tiles/dungeon/Tilemap/tilemap_packed.png'))
t=rep(t,'__CT__',uri(H+'/tiles/city/Tilemap/tilemap_packed.png'))
t=t.replace("用資源研發，讓村莊成長。農場和小店共用資源。","用金幣買東西，讓村莊更好。農場和小店共用金幣。")
for x,y in [("科技樹","商城"),("已研發","已購買"),("研發","購買"),("資源","金幣"),("\"科技\"","\"商城\""),("🔧 科技","🛒 商城")]:
    t=t.replace(x,y)
t=rep(t,'</style>','#mpad{display:none;position:absolute;inset:0;z-index:4;background-color:rgba(255,253,244,.96);background-image:linear-gradient(#e9dfc8 1px,transparent 1px),linear-gradient(90deg,#e9dfc8 1px,transparent 1px);background-size:26px 26px}#mpcv{position:absolute;inset:0;width:100%;height:100%;touch-action:none;cursor:crosshair}#mpad .mphint{position:absolute;left:0;right:0;top:42%;text-align:center;color:#a8987a;font-weight:700;font-size:16px;pointer-events:none}#mpad.used .mphint{display:none}.mptool{position:absolute;left:6px;right:6px;bottom:6px;display:flex;gap:6px;justify-content:flex-end;pointer-events:none}.mptool button{pointer-events:auto;min-height:38px;font-size:14px;padding:0 10px}#mpopen{display:none;position:absolute;left:8px;bottom:8px;z-index:4;min-height:38px;font-size:14px;padding:0 12px}#mpad .mpdrop{left:50%;top:38%;z-index:6}.mpsteps{margin:0 0 6px;display:grid;gap:6px}.mpok{background:#e6f4dc;border:3px solid var(--edge);border-radius:8px;padding:4px 10px;font-size:16px;font-weight:700}.mpcur{background:var(--panel);border:3px solid var(--edge);border-radius:8px;padding:6px 10px;text-align:center}.mpcur .sub{display:block;font-size:13px}.mpcur b{display:block;font-size:26px;font-weight:900}.mpwrong{margin-bottom:6px;font-weight:700}</style>')
t=rep(t,'</style>','#stage.f2{aspect-ratio:1449/1230}#stage.f2 #cv{image-rendering:auto}#stage.s2 #cv{image-rendering:auto}</style>')
open(H+'/../build/island.html','w',encoding='utf8').write(t)
print(len(t))
