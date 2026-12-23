# 知識村 專案說明（給接手的 Claude / Code 先讀這份）

## 這是什麼
家用免費學習遊戲，給兩個孩子在手機上玩。家長在台中，使用繁體中文、只用手機。
- 姊姊：國一 豐陽國中（國語翰林／英文康軒／數學康軒／社會翰林／自然南一）
- 弟弟：國小四上 土牛國小（國語翰林／數學康軒／社會南一／自然康軒；英文版本未確認，暫猜何嘉仁，書帶回家再確認）
- 網址：https://jee30613.github.io/fy-learn-8k3x/ （GitHub Pages，main 分支，根目錄 index.html）
- 試玩版（尚未上線的新功能先放這裡，與正式版共用同一份進度）：…/fy-learn-8k3x/preview/
- 兩個孩子各自檔案，進度存在各自手機 localStorage，不同步。網址與進度必須永遠保持不變。

## 家長的硬性規則
1. **任何畫面改版，一定先給示意圖、家長同意才動手做。**
2. 練習與答案正確性第一，遊戲第二；每科是獨立小遊戲。
3. 少問問題多做事，誠實說明限制。
4. 題庫：台灣用語、以課本為準、符合現有資料格式、要有教學解釋（含錯誤選項為何錯）、可原創題。
5. 上線前先讓家長確認；上線後更新備份。

## 目錄
- src/build.py：建置。讀 base-math-farm.html（舊版基礎邏輯），用 rep(舊字串,新字串) 打補丁，再嵌入 tpl.html（場景模板）、newui.js（介面與遊戲邏輯）、newscene.js（場景繪圖）、boot.js、tiles/（Kenney CC0 圖磚，轉成 data URI）。輸出 build/island.html。
- src/deploy.py：把 build/island.html 加上 meta／圖示後寫到根目錄 index.html。
- src/tools/t*.js：Playwright 測試腳本（需 chromium；路徑可能要改成 build/island.html）。
- index.html、manifest.json、icon-*.png：上線檔案。

## 流程
python3 src/build.py && python3 src/deploy.py，測試後 git add/commit/push。
commit 結尾要加：
Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01KiLRALvAFipFPUAxgVWZHM
注意：rep() 找不到舊字串會直接報錯，改 base 時要對照確切文字。

## 已完成
- 小店（餐廳）四級：美式餐車／咖啡館／小酒館／高級餐廳，各級有桌椅，兩位客人一桌。
- 農場四級：小菜園／牧場／莊園／夢幻農莊（升級 80/200/400），各級版面不同；田 4/6/6/6；動物與寵物購買後才出現；寵物只陪伴不賺錢；商城依農場等級解鎖；收成加成（蛋+2 毛+2 奶+3 蘋果+4 蜂蜜+5 草莓+6 魚+8）；被動加成（幸運藥水+1、成長肥料+1 每題、神奇灌溉水收成 5→10）。
- 每日金幣上限 CAP=100+40×(農場級−1)+20×(小店級−1)，gain() 包住答題、收成、出餐、弱項加分；成就獎勵不受限。
- 聲音：程式合成音效與農場／商店背景音樂，預設音效開、音樂關。

## 待辦（順序）
1. 自然題庫（姊姊南一、弟弟康軒），也供「打怪」使用。
2. 弟弟社會南一題庫；姊姊社會翰林題庫。
3. 自然洞穴「打怪」：回合制，答對=攻擊，武器／防具／藥水升級，越深越難，Boss，不計時，顯示解釋，答錯進弱項。（已獲家長喜歡，做前仍先給示意圖）
4. 釣魚（社會／港口）待討論；國文遊戲待定。
5. 弟弟英文待確認版本；圖鑑、考前倒數、每週備份提醒、GitHub 兩步驟驗證、iPhone/iPad 實機測試。
6. 之後可考慮：動物隨時間產出、倉庫、村民訂單。

## 已知小問題
- 小圍欄（L3/L4）動物偶爾重疊；寵物靠近農夫時可能重疊。
- 自然題庫在 src/banks/*.json（格式：單元物件 {id,grade,subj,name,tag,qs:[{t:"mc",q,o,a,ex}]}），檢查用 node src/tools/checkbank.js 與 lenflag.js；尚未接入遊戲（等打怪示意圖通過）。

## 自然洞穴・打怪（試玩中）
- 程式：src/cave.js（build.py 嵌入 newui.js 結尾前）。題庫 src/banks/sci*.json 依年級載入。
- 30 層＝5 關×（5 小怪＋1 Boss）；每場 10 題（Boss 12 題）；答對攻擊、答錯扣愛心、盾牌可擋；愛心歸零有一次救援題；藥水每場治療 1 瓶。
- 金幣走 gain()（每日上限）。狀態存在 S.cave。
- 預覽：preview/index.html（build 後手動複製並加 noindex）。確認沒問題再 python3 src/deploy.py 上線。


## 小四自然（康軒4上，依課本目次）
單元：1 地表的靜與動(k4a)、2 水生生物與環境(s4b)、3 有趣的聲光現象(s4c)、4 好玩的電路(k4d)，共約 207 題（src/banks/sci4.json）。原本的「月亮」「交通工具與能源」題目不符 4上，已收進 src/banks_pending/sci4_not_kx4up.json（月亮屬 4下「白天和夜晚的天空」）。
小四英文：康軒 Wonder World 3，src/banks/en4.json + en4b.json。

## 社會港口・釣魚（試玩中，2026-12-11 放上預覽頁）
- 程式：src/fish.js（build.py 接在 cave.js 後面）。題庫 src/banks/soc*.json 依年級載入；目前只有弟弟 南一 4上 第四單元「家鄉的節慶」59 題（soc4.json：soc4d1/d2/d3）。姊姊的社會（翰林）還沒做，港口卡片顯示「準備中」。
- 每輪 10 題，不計時；答對釣到魚（依難度、連對、釣竿決定大小，金幣走 gain()），答錯釣到垃圾並顯示解釋，可按 ♻ 回收 +1。魚餌每輪保一次連對。魚圖鑑 12 種台灣常見魚＋5 種垃圾。
- 港口商店（商城內）：釣竿 60/150/300、魚餌 10（最多 5）、港口升級 漁船 200／燈塔 500／漁港 1000。狀態存在 S.fish。
- 同時修正：英文正確率原本把洞穴、社會的統計也算進去，改成只算英文單元。
- 港口畫面與魚、垃圾都是程式畫的像素圖，沒有新增外部素材。
- 2026-12-11 晚上線（弟弟）。12-12 試玩版加入姊姊 翰林 7上 第三次段考範圍（地理、歷史、公民各第 5、6 章）83 題：src/banks/soc7.json（soc7g5/g6/h5/h6/c5/c6）。章節依其他學校翰林版課程計畫，豐陽國中第 3 次段考 1/19、20。

## 國文・古今衣櫥（紙娃娃，2026-12-13 上正式版）
- 2026-12-13 家長說上正式版：DRESSUP_LIVE=True。正式版頁面 dressup/ 由 src/dressup/release.py 從 preview/dressup 複製（標題去掉「試玩」）。以後改衣櫥：先改 tpl.html → build.py 只更新試玩版 → 家長說好才跑 release.py。
- 存檔分開：試玩版 zc_dressup_v1_<玩家>，正式版 zc_dressup_live_<玩家>（同一個網域，避免家長試玩的布料、衣服跑到孩子的正式版）。試玩用按鈕（+20 布料、下一位）只在 /preview/ 出現。
- 獨立頁面 preview/dressup/index.html。每位玩家一個衣櫥：localStorage「zc_dressup_v1_<玩家id>」（村子用 dressup/?p=玩家id 進來；早期沒分玩家的「zc_dressup_v1」會交給第一位打開的玩家）。布料和金幣分開。
- 村子入口（2026-12-12 家長看示意圖後說照這樣做）：build.py 把首頁鎖著的「國文 · 書院」卡改成「國文 · 衣櫥」，縮圖是 dressup/img/card.webp（水彩娃娃，不是像素圖），只給 7 年級；4 年級顯示準備中。
- 入口開關 DRESSUP_LIVE（build.py）：False 時只有網址含 /preview/ 才出現入口，所以別的單元上正式版也不會把衣櫥帶上去。家長同意上正式版時：改成 True、把 preview/dressup 整個複製到根目錄 dressup/、再 deploy.py。
- 試玩版首頁 = build/island.html 加 noindex、標題「知識村（試玩版）」、icon 用 ../icon-192.png。
- 建置：python3 src/dressup/build.py（把 src/banks/chi7.json 嵌進 src/dressup/tpl.html）。
- 圖層在 preview/dressup/img/：base、outfit-*、hair-*、hair-*-back（長髮垂在身體外側、肩膀以下的部分，畫在衣服後面）、th-*（縮圖）。疊法：hair-back → outfit（整個娃娃）→ hair。
- 原圖：家長在 Gemini 畫在同一個光頭娃娃上，1752x2336、洋紅 #FF00FF 背景（專案資料夾 zhishi-cun/dressup/v2/）。去背：洋紅色鍵去背＋邊緣去洋紅，再與 base-bald 做差（閾值 40、Max/Min 5、補洞、模糊 1.5）。腳本在專案資料夾 zhishi-cun/dressup/tools/extract.py。
- 加新衣服：原圖檔名 outfit-xxx.jpg 放進 v2 → 跑 extract.py → 複製 webp 到 img/ → tpl.html 的 OUTFITS 加一行（id、名稱、朝代、布料價、介紹）。髮型同理（HAIRS）。
- 題庫 chi7.json：翰林 7上 66 題，四個單元：chi7a 衣櫥題 15、chi7b 現代文 24（夏夜、無心的錯誤、母親的教誨、背影、心囚）、chi7c 文言與詩 17（論語、兒時記趣、朋友相交）、chi7d 小說與語文常識 10（音樂家與職籃巨星、玫瑰淚、標點、閱讀導航）。課次、作者依彰化芬園國中 115 學年翰林課程計畫；沒有看到課本本文，所以不出課文細節題，只出作者、主旨、修辭、字音字義和常識。〈音樂家與職籃巨星〉〈玫瑰淚〉的作者計畫裡沒寫，沒出作者題。
- 熟客回合（2026-12-13 家長說一套衣服一位客人玩不久，同意改熟客）：GUESTS（tpl.html）4 位熟客輪流來，每天一位、每次一個委託（reqs，看場合，need 可以是好幾套，例如李白中秋賞月穿漢唐宋明都行）。只出她已經有衣服可以穿的委託；好感度最低的先來、不連續兩天同一位。穿對才出 3 題（客人那一課優先，答錯、沒做過的先；不夠從同單元 units 補），答對一題 +1，謝禮 +3，好感度 +1；5 顆集滿送禮（還沒有的最貴髮型，髮型都有就布料 +8）。存檔 S.gs[客人]={h 好感度, r 下一個委託}；舊存檔的感謝卡 S.cards 會轉成好感度 1。試玩版（網址含 /preview/）有「下一位（試玩用）」按鈕。
- 熟客：螢火蟲（〈夏夜〉提燈的螢火蟲；Gemini 不肯把近代真人楊喚做成動畫）、校刊社社長、朱熹、李白。動畫：家長在 Gemini 畫單人直式圖再按「製作 GIF」，去背後做成 img/cust-*.webp（高 220）和 cust-*-still.webp（名單用）。原檔和腳本在專案資料夾 zhishi-cun/dressup/customers/、tools/key2.py、proc2.py。新衣服先加進熟客的委託，不一定要畫新客人。
- 衣服 10 套（2026-12-13 加 6 套：運動服 4、星月睡衣 4、冬天大衣 5、民初學生裝 6、明朝馬面裙 9、漢朝曲裾 10 布料）。衣服層 outfit-* 現在是「整個娃娃穿衣服」，頁面不疊 base（褲子比 base 白短褲窄時會露出短褲）；縮圖 th-outfit-* 用只有衣服的 clo-*。疊法：hair-back → outfit → hair。娃娃比例 449/1000。
- 裁縫奶奶（2026-12-13 家長看示意圖說照這樣做）：點還沒有的衣服或髮型，下方出現奶奶（img/tailor.webp，原始解析度 226x589（縮小會糊）、29 格來回播放）說要幾塊布；布夠就「請奶奶做」→ 縫製中約 2 秒（不能關）→ 自動換上，奶奶講一句 OUTFITS.note。布不夠奶奶說還差幾塊、帶去答題。原檔 customers/tailor-gemini.gif，去背 tools/proc3.py（key3.py 去掉頭髮邊的綠邊）。
- 答題（一般和客人）右上有「✕ 先離開」：已答對的布料已存；客人委託不算完成，客人留著。試玩版答題按鈕下有「🧵 +20 布料（試玩用）」，只在 /preview/ 出現。
- 出題：每輪 5 題，先出上次答錯的（最多 2 題），再出沒做過的，最後才是答對過的；每題對錯存在存檔的 qr。
- 規則：答對 1 塊布料，一輪 5 題全對加 2 塊；起始 3 塊。衣服 制服3／宋6／唐8，髮型 馬尾2／丸子3／長捲4。
- 2026-12-12 試玩版加入：弟弟 南一 4上 第一～三單元（soc4.json：soc4a1-3 交通與訊息 50 題、soc4b1-2 地圖上的家鄉 35 題、soc4c1-2 認識家鄉景觀 55 題），依南一「四上社會重點歸納（學用版）」；姊姊 翰林 7上 地理、歷史、公民第 1～4 章 143 題（src/banks/soc7-14.json，檔名排序在 soc7.json 前面，選單依章節順序），依翰林課程計畫的章節重點。兩者都只在試玩版；之後跑 deploy.py 會一起上正式版。

- 2026-12-15 新增 6 套現代服裝和 4 個髮型（家長選的，不要古裝；2026-12-15 家長說上正式版，已跑 release.py）：牛仔吊帶褲 overalls 3、帽T街頭風 hoodie 3、雨衣雨靴 raincoat 4、派對小洋裝 party 5、毛衣格紋裙 sweater 5、廚師服 chef 6；髮型 鮑伯短髮 bob 2、雙馬尾 twintails 3、側邊麻花辮 side-braid 3、半紮公主頭 half-up 4（滿好感度送禮會優先送還沒有的最貴髮型）。熟客多 8 個委託：螢火蟲 雨衣、社長 廚師服＋毛衣、朱熹 吊帶褲、李白 派對洋裝＋帽T。
- 新圖是家長一次畫一整排（衣服 6 個光頭娃娃、髮型 4 個穿白背心的娃娃），用臉部模板比對（縮放＋位移）對齊到 base-bald，存成 v2/outfit-*.jpg、hair-*.jpg。髮型娃娃的臉和手不是 base，所以 v2 另外放 hair-*-mask.png（頭髮遮罩），extract.py 看到遮罩就用遮罩、不跟 base 做差；extract.py 現在裁切固定 (372,56,1379,2297)。extract 之後要再跑 tools/fixmag.py（去小塊洋紅）、tools/clothes_only.py（新衣服的 clo-* 用顏色去皮膚）、tools/thumbs.py（縮圖）。對齊／切圖程式在專案資料夾 zhishi-cun/dressup/tools/sheet_align.py。
- 2026-12-23 第三批（家長說直接上正式版）：芭蕾舞裙 ballet 5、毛帽大衣 wintercoat 5、啦啦隊服 cheer 4、太空人裝 astronaut 7、醫生白袍 doctor 6、魔法學院斗篷 wizard 7；髮型 高丸子頭 topbun 3、齊瀏海短髮 blunt-bob 2、兩條麻花辮 twin-braids 3、側邊馬尾 side-pony 3。熟客多 6 個委託（螢火蟲 芭蕾＋魔法、社長 啦啦隊＋醫生、朱熹 毛帽大衣、李白 太空人）。
- 原圖是格狀（衣服 3x2、髮型 2x2），工具在專案資料夾 zhishi-cun/dressup/sheets-1223/tools/（align/warp/hairx 同上一批改成格狀；extract_wide.py；hat.py；patch.py 把太空衣國旗改成藍色星星臂章；combo.py 做檢查圖）。
- 寬圖層：彩球、頭盔、魔杖超出原本裁切 (372,56,1379,2297)，所以這 6 套 outfit-*.webp 用 (150,0,1600,2297) 同比例裁切（647x1025），OUTFITS 的 wide:1 讓頁面用百分比放大定位（WIDE 常數）。
- 帽子：OUTFITS 的 hat:1 會在頭髮兩層加 CSS mask（img/hatmask-<id>.webp，標準圖層座標）：帽子的地方和帽沿中線以上不畫頭髮，往下 24 像素漸變。
## 國語小鎮（弟弟，翰林四上國語）
- 頁面：src/town/tpl.html + bank_src.py（產生 src/banks/chi4.json）+ build.py → preview/town/；家長說好才跑 src/town/release.py → town/。
- 村子入口：src/build.py 的 TOWN_LIVE（2026-12-13 上線，True）。小四玩家的國語卡進小鎮。存檔：試玩 zc_town_v1_<id>，正式 zc_town_live_<id>。
- 海邊島 = 第 7–12 課，80 題。課文內容題只留至少兩個公開來源對得上的；生字卡的字是暫定（從課文語詞挑），拿到課本生字表再換。
- 所有島、房子、居民都用媽媽的 Gemini 圖，不要用程式畫。試玩用按鈕只在 /preview/ 出現。

## 新農場畫面 farm2（2026-12-13，只在試玩版）
- 程式 src/farm2.js，位置設定 src/farm2-layout.json（原圖座標：田、動物活動區、設施位置）。build.py 會把它包進去。
- 圖在 preview/farm/img/（媽媽用 Gemini 畫的 4 張背景、作物三階段、動物、設施；澆水動畫是她給的 GIF 轉成的長條圖 water-girl/water-boy）。原圖與工具在專案資料夾 zhishi-cun/farm/。
- 開關：build.py 的 F2_LIVE。2026-12-13 家長說上正式版，已改 True，根目錄 farm/ 是 preview/farm 的複本。以後換圖：改 preview/farm/img，試玩版確認後再複製到 farm/img 並跑 deploy.py。
- 2026-12-13 上線前檢查數學題：64 種題型各 3 級、每級 120 題，用程式重算答案（算式、最大公因數、最小公倍數、方程式、化簡、質數、互質、分數比大小、倍數判別等）和抽讀應用題，沒有錯。只改了代數化簡題的寫法：1x 寫成 x，負號統一用 −。
- 試玩版用 python3 src/build.py && python3 src/mkpreview.py 產生。
- 音樂音效：src/minaudio.js（衣櫥和小鎮的 build.py 都會嵌進去），跟村子同一個開關 mf_audio（🔇／🔉只有音效／🔊加音樂），右下角按鈕。

## 新洞穴畫面（cave.js 的 cv2 段，2026-12-13）
- 家長用 Gemini 畫 13 張（原圖 /mnt/project-files/zhishi-cun/cave/raw/，切圖工具 cave/tools/cutcave.py）。圖在 <頁面>/cave/img/：bg0–4 背景、m{關}-{0..5} 怪物（5 是 Boss，順序同 TH）、hero-girl/hero-boy、w0–4 劍、s0/s1 盾、h0/h1 頭盔、p0/p1 藥水。
- build.py 的 CV2_LIVE=True（2026-12-13 家長說上正式版，根目錄 cave/ 是 preview/cave 的複本）。原本 False 時只在試玩版 /preview/ 用新畫面（1024×720 畫布、斬擊光弧、火花、震動、爪痕、Boss 光暈、勇者握劍）。玩法、題目、數值都沒改。
- 上正式版：CV2_LIVE=True，把 preview/cave 複製到根目錄 cave/，再 deploy。
- 2026-12-13 自然題庫（sci4/sci7b/sci7bio 共 405 題）逐題看過：修正 4 題「錯誤選項其實也是對的」（臺灣板塊、三角洲、蝙蝠回聲、短路），5 題用詞（漏斗、水黽、油漬、恆定、恆溫動物）。

## 新英文餐廳畫面 shop2（2026-12-13 上正式版，SH2_LIVE=True，圖在 shop/img/ 和 preview/shop/img/）
- 2026-12-13 正式上線：四間店（碼頭小攤／世界旅人餐廳／地中海海邊小館／豪華郵輪）、座位 4/6/8/10、每間店 4 樣擺飾 d1a–d4d（只在那一級出現和販售）、招牌寫英文店名、舊純裝飾下架並退金幣（refundOld）。遊戲選單封面 th_shop 用 LAY.thumbL 每級取景、客人坐滿。詳細見 /mnt/project-files/zhishi-cun/restaurant/接手說明.md。
- 家長選「世界旅人餐廳」，用 Gemini 畫 9 張（原圖 /mnt/project-files/zhishi-cun/restaurant/raw/，切圖工具 restaurant/tools/cutshop.py，位置預排工具 restaurant/tools/mock.py）。
- 程式 src/shop2.js，位置 src/shop2-layout.json（背景原圖 1200×900 座標：每級的門口、等候點、店員、桌子、裝飾）。圖在 <頁面>/shop/img/：bg1–4（碼頭小餐車、地中海咖啡館、旅人餐廳、豪華郵輪）、t1–4 各級桌椅、c0–9 十國客人、girl（姊姊端盤）、boy（弟弟招手）、9 件裝飾。
- 玩法、題目、價錢、座位數都沒改：接手 Scene.customer/serve/resetCrowd/drawShop/th_shop，答對客人入座、姊姊端菜過去；答錯客人掉眼淚慢慢走；貴賓有皇冠和金光；等候客人頭上泡泡顯示想吃的菜。
- 開關：build.py 的 SH2_LIVE=False（只在試玩版）。上正式版：改 True，把 preview/shop 複製到根目錄 shop/，跑 deploy.py。

## 新港口釣魚 fs2（2026-12-13 上正式版，FS2_LIVE=True，圖在 harbor/img/ 和 preview/harbor/img/）
- 家長選「熱血釣魚漫畫」，用 Gemini 畫 10 張（原圖 /mnt/project-files/zhishi-cun/fish/raw/，切圖 fish/tools/cutfish.py，切好在 fish/cut/）。
- 程式在 src/fish.js 的 FS2 區塊：800×600 畫布，LAY2 每級腳底／海平面／浮標，GRIP 手握點，RODP 釣竿尾／尖。四個港口：小漁村碼頭／南方澳／成功／東港。
- 姊姊紅帽紅背心、弟弟綠帽橘衣，各 3 個表情（等待／開心／垃圾抓頭）。拋竿、咬鉤、拉魚、漫畫特寫（稀有紫、魚王金）、答錯拉垃圾。
- 新魚 6 種（午仔魚、白鯧魚、紅甘、鰹魚、黃鰭鮪、龍膽石斑，n2）。魚卡收藏冊：釣到 1／3／6／10 次換銅／銀／金／彩虹框。海龜：S.fish.jk 每 10 件垃圾送 1 魚餌（滿了送 5 金幣）。
- 遊戲選單封面 Scene.th_social：目前港口、姊弟拋竿、魚跳出水面。舊存檔（dex、釣竿、魚餌、港口等級）照用。

## 2026-12-15 自然洞穴範圍選單 undefined
- 原因：src/banks/sci7b.json 的 s7a–s7e 沒有 name/tag，檔名排序在 sci7bio.json 前面，build.py 合併時以它為主，國一自然範圍選單變成 undefined。
- 修法：build.py 合併時補上缺的 name/tag（題目順序不變，弱項與正確率存檔照用），並檢查每個自然單元都有名稱。社會、國小自然都正常。

## 姊姊英文 L5、L6 句型文法閱讀題（2026-12-15，試玩版）
- src/banks/en7g.json（由 src/tools/gen_en7g.py 產生）：k5g「L5 句型文法閱讀」46 題（現在進行式、動詞 ing 拼法、What time／What day、排句子、自編對話與短文）；k6g「L6 句型文法閱讀」32 題（There is／are 肯定否定問答、some／any、How many、排句子、自編短文）。依公開的康軒 115 學年七年級課程計畫文法重點自編，沒有抄課文。
- 單元可加 "pv":1 → 只在網址含 /preview/ 時出現（別的單元上正式版時不會把它帶上去）；"after":"k56" → 在選單裡排在那個單元後面。build.py 的 ENDATA 合併處理這兩個欄位。
- 2026-12-15 家長說上正式版：已拿掉 "pv":1，正式版和試玩版都有這兩個單元。
- L2、L3、L4 目前也只有單字片語（k12、k34），句型只有 e1–e3 暫用題，之後可以照同樣方式補。

## 數學農場：手指草稿紙＋分步驟計算（2026-12-15 家長說可以，已上正式版，MP_LIVE=True）
- 孩子懶得拿紙算，所以少玩數學。家長選：1 畫面草稿紙、2 長計算拆小步驟。
- 程式 src/mathpad.js（build.py 嵌在 SHOP2 後面）。開關 build.py 的 MP_LIVE=False：只有網址含 /preview/ 才有。上正式版：改 True，跑 build.py、mkpreview.py、deploy.py。
- 草稿紙：答數學題時蓋在農場畫面（#stage）上，方格紙底、手指寫（pointer events，touch-action:none），↶ 上一筆、🧽 全部擦掉、收起；收起狀態記在 localStorage zc_mpad。送出答案後自動收起讓澆水動畫出來，換下一題清空。
- 分步驟：gen() 包一層 mkParts(it)，只拆數字作答題（沒有選項）。拆法順序：解說裡的「a op b ＝ c」→ 題目本身是純算式就照先括號、先乘除後加減 → 解說裡的一長串算式 → 大數乘法拆十位個位（積 ≥ 300）。每一步都用程式重算，最後一步一定等於原答案；每一步用到的數字必須在題目裡或前面算出來（不先洩漏答案）；有長條圖的題目不拆。
- 每步答對：💧 和小音效，不加金幣（金幣、每日上限、統計都跟原本一樣，一題只算一次）。中間哪一步錯就整題算錯，解說上面寫「第幾步要算多少、你寫的是多少」。可以按「我會了，直接寫最後答案」跳過。
- 目前會拆的題型：國小 app4、mul4、mulb4、mulp4、angc4（周角）、dvr4（求被除數）、mix4、mixp4、frc4；國一 asm、mix、pow、pl（第 3 級）、alg、dis。
- 2026-12-15 正式版：衣櫥加 chi7e「國文 7上 第三次段考（第7–10課）」52 題（生成器 /mnt/project-files/zhishi-cun/drafts/chi7-l7-10-third-exam.py）；弟弟社會 soc4d2 +12（元宵特色活動、矮靈祭、卑南年祭）、soc4d3 +10（法定節日日期，依 2025 紀念日及節日實施條例；不出放假與否的題）（生成器 drafts/soc4-d2d3-topup.py）。備份 段考補題上線前/上線.zip。

## 練習範圍可以複選（2026-12-15，家長說上正式版，已上線）
- 姊姊要求：範圍可以選 1+2、1+2+3。數學農場（國一、國小）、英文餐廳、自然洞穴、港口釣魚的「今天練哪個範圍？」都改成：全部混合／只練弱項（洞穴、港口才有）是單選按鈕，下面單元是可複選的勾選格（兩欄，每格有正確率）。數學國一另有「段考範圍（可以複選）」，勾段考範圍＝勾那幾個單元。
- 共用程式在 newui.js：msIds、msNext、msPick、msCSS（樣式由 JS 插入 #mscss）。
- 存檔還是字串（S.munit、S.shop.unit、S.cave.unit、S.fish.unit）：all、weak、單一 id、段考 id（x1～x3），或逗號連起來的多個 id。剛好等於一個段考範圍時存段考 id。舊版程式看到逗號字串會當成全部混合，所以和正式版共用存檔不會壞。
- 2026-12-15 家長說上正式版：已 deploy。備份 範圍複選上線前/上線.zip。

## 衣櫥國文：一課一單元＋課次複選（2026-12-17，只在試玩版）
- chi7.json 改成照翰林七上目錄 15 個單元：c7l1～c7l10（第1～10課）、c7y1 語文常識一 標點、c7y2 語文常識二 閱讀導航、c7z1～z3 自學選文。原本 118 題全部保留（題目文字沒改，存檔 qr 以題目文字為 key，進度不會掉），新增 108 題，共 226 題。生成器：專案資料夾 zhishi-cun/drafts/chi7-lessons.py（已是新格式就不會重跑）。
- 依 115 學年翰林課程計畫（彰化）；論語選＝譬如為山、子游問孝、吾日三省吾身。自學一新版篇目沒查到（舊版是夸父逐日、濫竽充數），所以出一般神話、寓言題；家長拍課本後可以再對。
- 衣櫥加練習範圍（tpl.html 的 EXAMS、rIds、rNext、showRange）：按「答國文題」先選範圍：全部、段考範圍（k1 第1～3課＋語常一、k2 第4～6課＋語常二、k3 第7～10課，照課程計畫第 7/14/21 週段考估的）、或勾選好幾課。存檔 S.unit 字串（all／k1～k3／課 id／逗號連起來）。舊版正式頁不認得 S.unit，不受影響（正式版和試玩版存檔本來就分開）。
- 熟客 units 改成課次：螢火蟲 c7l1、社長 c7y1+c7y2、朱熹 c7l4、李白 c7l8。
- 上正式版：先備份 → python3 src/dressup/release.py → deploy → 上線後備份。

- 2026-12-17 家長說好，已上正式版（59df81d）。備份：zhishi-cun/backups/2026-12-17-衣櫥國文分課上線前/後.zip。自學一的選文還沒確認，等家長拍照。

## 2026-12-19「這題怪怪的」補到衣櫥、國語小鎮、自然洞穴（12-19 家長說好，已上正式版）
- 衣櫥、小鎮是獨立頁，按下去會寫進村子存檔 mathfarm_profiles_v2 裡這位玩家的 s.flags（type chi7／chi4），家長頁「被標記的題目」一起顯示。洞穴用 cvFlag()（type sci:題號）。
- boot.js 加 pageshow：從衣櫥、小鎮按返回回到村子時如果是瀏覽器快取的舊畫面，就重新載入，免得舊存檔蓋掉剛標記的題目。
- 自然題目可以加 "off":1 停用（cave.js poolAll 跳過，但保留位置，題號不變）。已停用 sci7b s7c 的「血型 O 型…抗原」題：姊姊南一七上沒教 ABO 血型。
- 上正式版：python3 src/build.py && python3 src/deploy.py、python3 src/dressup/release.py、python3 src/town/release.py。

## 英檢初級說寫（舊稱複試）練習（2026-12-20 上正式版；家長說以後新東西直接上正式版，上線前後備份）
- 家長要姊姊英文多一個全民英檢初級複試程度的科目。題型照 LTTC 初級說寫測驗（2021 新題型後的版本，2025 沒改）：寫作＝句子改寫、句子合併、重組各 5 題＋看三張連環圖寫約 50 字（40 分鐘，70 分過）；口說＝複誦 5、朗讀句子與短文 6、回答問題 7（約 10 分鐘，80 分過）。
- 題庫 src/banks/en7gept.json（src/tools/gen_gept.py 產生，全部自編）：gw1 改寫 31、gw2 合併 30、gw3 重組 30、gw4 看圖寫作 6、gs1 複誦 30、gs2 朗讀 38（含 8 篇短文）、gs3 回答問題 30。單元都有 "solo":1（不放進「全部混合」，要勾選才會出）。
- 程式 src/gept.js（build.py 接在 mathpad 後面），newui.js 的 genEn／ansEn／quizEn 加了掛勾。題型：wr 打字（gxNorm 比對：大小寫、標點、縮寫、數字寫法不算錯）；order 多了 end、alt；pw 看圖寫作（數字數、抓可能沒改過去式的字、看範文自己打勾，至少 30 字，貴賓雙倍）；sp 口說（webkitSpeechRecognition，複誦／朗讀說對 80%（短文 75%）過關，回答問題 15 秒、聽到 4 個字以上過關；可以再試一次；瀏覽器不支援或麥克風被拒就讓孩子自己判斷）。
- 看圖寫作的圖：放 preview/shop/img/gept/pw1–pw6.webp（家長用 Gemini 畫三格連環圖，提示詞在 /mnt/project-files/zhishi-cun/restaurant/gept/）。沒有圖時只顯示中文的三格說明。
- 上正式版：拿掉 en7gept.json 的 "pv":1（改 gen_gept.py 再跑），圖複製到 shop/img/gept/，build.py、deploy.py。
- 2026-12-20 看圖寫作的 6 張三格連環圖（家長 Gemini 畫）放在 shop/img/gept/pw1–pw6.webp（正式、試玩都有）；範文照圖改過（Amy 穿黃雨衣、Jenny 坐長椅吃冰淇淋）。

## 餐廳：開店／菜單牆分頁＋第五家海底玻璃餐廳（2026-12-20 家長看示意圖說照做，直接上正式版）
- 家長說菜單太長、開店按鈕太下面：餐廳畫面分「開店」「菜單牆（N 道）」兩個分頁（window.SHT）；國一的練習範圍再分「課本範圍」「英檢說寫」（window.SHR，預設看目前勾的是哪一邊）。課本的「全部混合」不含英檢；英檢頁的「英檢全部混合」＝7 個英檢單元一起。開店按鈕 #shgo 用 position:sticky 固定在下面，shStick() 依 .nav 高度設 bottom。
- 第 5 家：LVN/LVC/SEATN/LVT 加第 5 格（海底玻璃餐廳、600 金幣、12 座位）。升級條件：600 金幣＋英檢說寫答對 30 題（geptOk()＝solo 單元 S.ustat 答對總和）。存檔 S.shop.lv 直接變 5（試玩、正式是同一份程式，沒有舊程式會讀到 5）。
- 新菜 6 道（tier 5：生蠔、烤魷魚、關東煮、布丁、貝果、起司鍋，base 10）：英檢說寫每答對 5 題開一道，哪一級店面都能賣（unlocked() 特別處理 tier 5）。
- 圖：家長 Gemini 2 張（原圖 /mnt/project-files/zhishi-cun/restaurant/raw/l5-a.jpg 背景、l5-b.jpg 洋紅素材），切圖 restaurant/tools/cut5.py → bg5、T5、H5（原圖椅背在右，已左右翻）、girl5、boy5、d5a 水母魚缸柱、d5b 珍珠貝殼（會發光）、d5c 海盜寶箱、d5d 章魚潛艇窗（掛牆）。位置在 shop2-layout.json lv["5"]（6 張桌子），店名 Deep Sea|Dome。坐滿檢查圖 restaurant/坐滿示意/餐廳第5級坐滿-海底玻璃餐廳.jpg（tools/mock2b.py，LVS=5）。
- 擺飾 d5a–d5d 價格 55/55/60/60，只在第 5 級商城出現（sl:5）。
