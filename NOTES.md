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

## 國文・古今衣櫥（紙娃娃，試玩中，2026-12-12）
- 獨立頁面 preview/dressup/index.html。每位玩家一個衣櫥：localStorage「zc_dressup_v1_<玩家id>」（村子用 dressup/?p=玩家id 進來；早期沒分玩家的「zc_dressup_v1」會交給第一位打開的玩家）。布料和金幣分開。
- 村子入口（2026-12-12 家長看示意圖後說照這樣做）：build.py 把首頁鎖著的「國文 · 書院」卡改成「國文 · 衣櫥」，縮圖是 dressup/img/card.webp（水彩娃娃，不是像素圖），只給 7 年級；4 年級顯示準備中。
- 入口開關 DRESSUP_LIVE（build.py）：False 時只有網址含 /preview/ 才出現入口，所以別的單元上正式版也不會把衣櫥帶上去。家長同意上正式版時：改成 True、把 preview/dressup 整個複製到根目錄 dressup/、再 deploy.py。
- 試玩版首頁 = build/island.html 加 noindex、標題「知識村（試玩版）」、icon 用 ../icon-192.png。
- 建置：python3 src/dressup/build.py（把 src/banks/chi7.json 嵌進 src/dressup/tpl.html）。
- 圖層在 preview/dressup/img/：base、outfit-*、hair-*、hair-*-back（長髮垂在身體外側、肩膀以下的部分，畫在衣服後面）、th-*（縮圖）。疊法：hair-back → base → outfit → hair。
- 原圖：家長在 Gemini 畫在同一個光頭娃娃上，1752x2336、洋紅 #FF00FF 背景（專案資料夾 zhishi-cun/dressup/v2/）。去背：洋紅色鍵去背＋邊緣去洋紅，再與 base-bald 做差（閾值 40、Max/Min 5、補洞、模糊 1.5）。腳本在專案資料夾 zhishi-cun/dressup/tools/extract.py。
- 加新衣服：原圖檔名 outfit-xxx.jpg 放進 v2 → 跑 extract.py → 複製 webp 到 img/ → tpl.html 的 OUTFITS 加一行（id、名稱、朝代、布料價、介紹）。髮型同理（HAIRS）。
- 題庫 chi7.json：翰林 7上 66 題，四個單元：chi7a 衣櫥題 15、chi7b 現代文 24（夏夜、無心的錯誤、母親的教誨、背影、心囚）、chi7c 文言與詩 17（論語、兒時記趣、朋友相交）、chi7d 小說與語文常識 10（音樂家與職籃巨星、玫瑰淚、標點、閱讀導航）。課次、作者依彰化芬園國中 115 學年翰林課程計畫；沒有看到課本本文，所以不出課文細節題，只出作者、主旨、修辭、字音字義和常識。〈音樂家與職籃巨星〉〈玫瑰淚〉的作者計畫裡沒寫，沒出作者題。
- 客人回合（2026-12-13 家長看示意圖後說照這樣做）：GUESTS（tpl.html）每天一位客人，只找她已經有的衣服（沒有的衣服客人不來，感謝卡上寫「做好某套就會有新客人」）。穿對才出 3 題（用關鍵字從題庫挑，也是先出答錯和沒做過的），答對一題 +1，謝禮 +3，第一次招待得感謝卡。穿錯客人說「想要的是某套」。試玩版（網址含 /preview/）有「下一位（試玩用）」按鈕可不等隔天。
- 客人：螢火蟲（〈夏夜〉提燈的螢火蟲，Gemini 不肯把近代真人楊喚做成動畫，改用詩裡的角色）→夏日洋裝；校刊社社長→學生制服；朱熹→宋朝褙子；李白→唐朝襦裙。動畫是家長在 Gemini 畫單人直式圖再按「製作 GIF」，去背後做成 img/cust-*.webp（高 220、約 150–300KB）和 cust-*-still.webp（感謝卡用）。原檔和去背腳本在專案資料夾 zhishi-cun/dressup/customers/、tools/key2.py、proc2.py。每加一套新衣服就配一位客人。
- 出題：每輪 5 題，先出上次答錯的（最多 2 題），再出沒做過的，最後才是答對過的；每題對錯存在存檔的 qr。
- 規則：答對 1 塊布料，一輪 5 題全對加 2 塊；起始 3 塊。衣服 制服3／宋6／唐8，髮型 馬尾2／丸子3／長捲4。
- 2026-12-12 試玩版加入：弟弟 南一 4上 第一～三單元（soc4.json：soc4a1-3 交通與訊息 50 題、soc4b1-2 地圖上的家鄉 35 題、soc4c1-2 認識家鄉景觀 55 題），依南一「四上社會重點歸納（學用版）」；姊姊 翰林 7上 地理、歷史、公民第 1～4 章 143 題（src/banks/soc7-14.json，檔名排序在 soc7.json 前面，選單依章節順序），依翰林課程計畫的章節重點。兩者都只在試玩版；之後跑 deploy.py 會一起上正式版。
