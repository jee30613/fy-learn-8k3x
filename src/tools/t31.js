const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:800}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///mnt/user-data/outputs/island.html');await p.waitForTimeout(800);
const r=await p.evaluate(()=>{S.coins=0;S.daily=null;const a=[gain(60),gain(60),gain(60),gain(5)];return {a,cap:CAP(),e:S.daily.e,line:capLine()}});
console.log(JSON.stringify(r),errs);
await b.close()})()
