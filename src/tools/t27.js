const {chromium}=require('playwright');
(async()=>{const br=await chromium.launch();const p=await (await br.newContext({viewport:{width:390,height:844},deviceScaleFactor:2})).newPage();const er=[];p.on('pageerror',e=>er.push(e.message));
await p.goto('file:///mnt/user-data/outputs/island.html');await p.waitForTimeout(400);
await p.click('text=＋ 新增玩家');await p.fill('.inp','a');await p.click('text=建立並開始');
for(const mode of ['none','full']){for(const lv of [1,2,3,4]){await p.evaluate(([l,m])=>{ensureShop();S.farm.lv=l;S.coins=999;const all={axe:1,wheel:1,irr:1,hen:l>1,sheep:l>1,cow:l>1,pdog:1,pcat:l>1,prab:l>2,ppony:l>3,apple:l>2,hive:l>2,gh:l>2,pond:l>3,petals:l>3};S.tech={};if(m==='full')for(const k in all)if(all[k])S.tech[k]=1;Scene._sig=null;go('farm')},[lv,mode]);await p.waitForTimeout(1200);await p.locator('#stage').screenshot({path:`/tmp/ff_${mode}_${lv}.png`})}}
// migration
await p.evaluate(()=>{S.mig2=0;S.coins=0;S.tech={plot:1,bucket:1,rug:1,axe:1};ensureShop()});console.log('migr',await p.evaluate(()=>[S.coins,JSON.stringify(S.tech)]));
await p.evaluate(()=>{go('tech')});await p.waitForTimeout(300);console.log('items',await p.evaluate(()=>[...document.querySelectorAll('.item b')].map(b=>b.textContent).join(',')));
await p.evaluate(()=>{go('home')});await p.waitForTimeout(500);
console.log(er);await br.close()})();
