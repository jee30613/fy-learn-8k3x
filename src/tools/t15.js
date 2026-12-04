const {chromium}=require('playwright');
(async()=>{const br=await chromium.launch();const p=await (await br.newContext({viewport:{width:390,height:844}})).newPage();const er=[];p.on('pageerror',e=>er.push(e.message));p.on('console',m=>{if(m.type()==='error')er.push(m.text())});
await p.goto('file:///mnt/user-data/outputs/island.html');await p.waitForTimeout(400);
await p.click('text=＋ 新增玩家');await p.fill('.inp','弟');
const gr=await p.$$eval('button',bs=>bs.map(b=>b.textContent).filter(t=>/年級/.test(t)));console.log('grade btns',gr);
await p.click('text=四年級').catch(()=>{});await p.click('text=建立並開始');
await p.evaluate(()=>go('farm'));await p.waitForTimeout(200);
await p.screenshot({path:'s4_farm.png'});
console.log('types',await p.evaluate(()=>TYPES.length));
// play a full 10-question session in each unit through UI functions
for(const u of ["all","g1","g5","g7","g9","g10"]){await p.evaluate(u=>{setMU(u)},u);await p.click('text=開始練習');
 for(let i=0;i<10;i++){const r=await p.evaluate(()=>{const it=Q.item;if(it.opts)submit(it.ansS);else{Q.cur=String(it.ans);submit()}return Q.ok_});if(r!==true)er.push('wrong accepted '+u+' '+JSON.stringify(r));await p.evaluate(()=>next())}
 await p.evaluate(()=>go('farm'))}
// screenshots of chart / fractions / big number
for(const [t,lv] of [["sbr4",2],["sln4",3],["frc4",2],["bnr4",3],["km4",2],["dcp4",3]]){await p.evaluate(([t,lv])=>{Q.item=gen(t,lv);Q.done=false;Q.cur="";Q.subj="math";screen="quiz";render()},[t,lv]);await p.screenshot({path:'s4_'+t+'.png',clip:{x:0,y:0,width:390,height:760}})}
// 8-digit keypad entry
await p.evaluate(()=>{Q.item=gen("bna4",3);Q.done=false;Q.cur="";render()});for(const k of "98765432")await p.evaluate(k=>key(k),k);console.log('cur',await p.evaluate(()=>Q.cur));
console.log('errors',er);await br.close()})();
