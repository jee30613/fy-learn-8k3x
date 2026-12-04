const {chromium}=require('playwright');
(async()=>{const br=await chromium.launch();const p=await (await br.newContext({viewport:{width:390,height:844},deviceScaleFactor:2})).newPage();const er=[];p.on('pageerror',e=>er.push(e.message));
await p.goto('file:///mnt/user-data/outputs/island.html');await p.waitForTimeout(400);
await p.click('text=＋ 新增玩家');await p.fill('.inp','a');await p.click('text=建立並開始');
for(const lv of [1,2,3,4]){await p.evaluate(l=>{ensureShop();S.farm.lv=l;S.coins=999;S.tech={plot:1,hen:l>1?1:0,cow:l>1?1:0,sheep:l>1?1:0,apple:l>2?1:0,hive:l>2?1:0,gh:l>2?1:0,pond:l>3?1:0,petals:l>3?1:0};go('farm')},lv);await p.waitForTimeout(900);await p.locator('#stage').screenshot({path:`/tmp/fm_${lv}.png`})}
// panel + shop gating
await p.evaluate(()=>{S.farm.lv=1;S.tech={};S.coins=300;go('farm')});await p.waitForTimeout(300);await p.screenshot({path:'/tmp/fm_panel.png'});
await p.evaluate(()=>go('tech'));await p.waitForTimeout(300);await p.screenshot({path:'/tmp/fm_shop.png',fullPage:false});
console.log('buy-locked',await p.evaluate(()=>{buy('cow');return !!S.tech.cow}));
await p.evaluate(()=>{upFarm()});console.log('lv',await p.evaluate(()=>[S.farm.lv,S.coins]));
await p.evaluate(()=>{buy('cow');buy('hen')});console.log('owned',await p.evaluate(()=>[!!S.tech.cow,!!S.tech.hen,S.coins]));
console.log('extras',await p.evaluate(()=>JSON.stringify(farmExtras())));
console.log(er);await br.close()})();
