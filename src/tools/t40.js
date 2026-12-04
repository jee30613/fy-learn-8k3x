const {chromium}=require('playwright');
(async()=>{const br=await chromium.launch();const p=await (await br.newContext({viewport:{width:390,height:844},deviceScaleFactor:2})).newPage();const er=[];p.on('pageerror',e=>er.push(e.message));p.on('console',m=>{if(m.type()==='error')er.push('C:'+m.text())});
const SH='/tmp/claude-0/-home-claude/914d51e2-0d76-585d-b67f-580b32c66596/scratchpad/';
await p.goto('file:///home/claude/fy-learn-8k3x/build/island.html');await p.waitForTimeout(500);
await p.click('text=＋ 新增玩家');await p.fill('.inp','姊姊');await p.click('text=建立並開始');await p.waitForTimeout(900);
await p.evaluate(()=>{S.coins=900;go('cvmap')});await p.waitForTimeout(400);await p.screenshot({path:SH+'g_map.png',fullPage:true});
await p.evaluate(()=>cvStart(1));await p.waitForTimeout(1600);await p.screenshot({path:SH+'g_fight1.png'});
// 答對
await p.evaluate(()=>{const q=document.querySelectorAll('#cvqw .choices button');const C2=window.__C;});
const okIdx=await p.evaluate(()=>{const b=[...document.querySelectorAll('#cvqw .choices button')];return 0});
for(let r=0;r<3;r++){
 await p.evaluate(()=>{const o=cvDbg().q.opts.findIndex(x=>x.ok);cvPick(o)});await p.waitForTimeout(450);if(r===0)await p.screenshot({path:SH+'g_hit.png'});await p.waitForTimeout(700);
 await p.evaluate(()=>cvNext());await p.waitForTimeout(200)}
await p.evaluate(()=>{const o=cvDbg().q.opts.findIndex(x=>!x.ok);cvPick(o)});await p.waitForTimeout(450);await p.screenshot({path:SH+'g_hurt.png'});await p.waitForTimeout(800);
await p.screenshot({path:SH+'g_fb.png',fullPage:true});
// 打到結束
for(let i=0;i<14;i++){const sc=await p.evaluate(()=>screen);if(sc!=='cvfight')break;await p.evaluate(()=>{if(cvDbg().phase==='fb')cvNext();else{const o=cvDbg().q.opts.findIndex(x=>x.ok);cvPick(o)}});await p.waitForTimeout(250)}
await p.waitForTimeout(1200);console.log('screen',await p.evaluate(()=>[screen,S.cave.best,S.coins,S.total]));await p.screenshot({path:SH+'g_res.png',fullPage:true});
await p.evaluate(()=>go('cvshop'));await p.waitForTimeout(300);await p.screenshot({path:SH+'g_shop.png',fullPage:true});
await p.evaluate(()=>{S.cave.best=17;go('cvmap')});await p.evaluate(()=>cvStart(18));await p.waitForTimeout(2200);await p.screenshot({path:SH+'g_boss.png'});
await p.evaluate(()=>go('home'));await p.waitForTimeout(500);await p.screenshot({path:SH+'g_home.png',fullPage:true});
console.log('errors',er);await br.close()})()
