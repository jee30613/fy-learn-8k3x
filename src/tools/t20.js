const {chromium}=require('playwright');
(async()=>{const br=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});const p=await (await br.newContext({viewport:{width:390,height:844},deviceScaleFactor:2})).newPage();const er=[];p.on('pageerror',e=>er.push(e.message));
await p.addInitScript(()=>{window.__osc=0;const C=window.AudioContext;const oc=C.prototype.createOscillator;C.prototype.createOscillator=function(){window.__osc++;return oc.call(this)}});
await p.goto('file:///mnt/user-data/outputs/island.html');await p.waitForTimeout(400);
await p.click('text=＋ 新增玩家');await p.fill('.inp','a');await p.click('text=建立並開始');await p.waitForTimeout(900);
console.log('btn',await p.textContent('.nav .aunav'),'ctx',await p.evaluate(()=>AU.ctx&&AU.ctx.state));
await p.click('.nav .aunav');await p.waitForTimeout(200);console.log('after1',await p.textContent('.nav .aunav'),await p.evaluate(()=>AU.st.m));
await p.waitForTimeout(2500);console.log('osc after music on',await p.evaluate(()=>[window.__osc,AU.theme,!!AU.timer]));
await p.evaluate(()=>{go('farm')});await p.click('text=開始練習');
for(let i=0;i<3;i++){await p.evaluate(()=>{const it=Q.item;if(it.opts)submit(it.ansS);else{Q.cur=String(it.ans);submit()}});await p.waitForTimeout(300);await p.evaluate(()=>next())}
await p.evaluate(()=>{const it=Q.item;if(it.opts)submit(it.opts.find(o=>o!==it.ansS));else{Q.cur="1234567";submit()}});await p.waitForTimeout(300);
console.log('osc after answers',await p.evaluate(()=>window.__osc));
await p.evaluate(()=>go('shop'));await p.waitForTimeout(900);console.log('theme shop',await p.evaluate(()=>AU.theme));
await p.evaluate(()=>{S.coins=500;go('tech');buy('cat')});console.log('bought',await p.evaluate(()=>S.tech.cat));
await p.click('.nav .aunav');await p.click('.nav .aunav');await p.waitForTimeout(300);console.log('state',await p.evaluate(()=>[AU.st.m,!!AU.timer]));
await p.evaluate(()=>go('home'));await p.waitForTimeout(300);await p.screenshot({path:'a_home.png'});
console.log(er);await br.close()})();
