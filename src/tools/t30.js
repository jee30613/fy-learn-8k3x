const {chromium}=require('playwright');
(async()=>{const br=await chromium.launch();const p=await (await br.newContext({viewport:{width:390,height:844},deviceScaleFactor:2})).newPage();
await p.goto('file:///mnt/user-data/outputs/island.html');await p.waitForTimeout(400);
await p.click('text=＋ 新增玩家');await p.fill('.inp','a');await p.click('text=建立並開始');
await p.evaluate(()=>{ensureShop();S.farm.lv=3;S.tech={axe:1,irr:1,hen:1};S.coins=100;go('farm')});await p.waitForTimeout(800);await p.screenshot({path:'/tmp/fp.png'});await br.close()})();
