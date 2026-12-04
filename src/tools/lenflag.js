const fs=require('fs');
function load(f){return JSON.parse(fs.readFileSync(f,'utf8'))}
let n=0,t=0;
for(const f of process.argv.slice(2)){for(const u of load(f)){u.qs.forEach((q,i)=>{t++;const L=q.o.map(s=>s.length),oth=L.filter((_,k)=>k!==q.a),mx=Math.max(...oth),mean=oth.reduce((a,b)=>a+b)/3;
 if(L[q.a]>mx+1||L[q.a]>mean*1.5+2){n++;if(process.env.V)console.log(u.id+'.'+i,'|',q.q.slice(0,22),'|',q.o.map((s,k)=>(k==q.a?'*':'')+s).join(' / '))}})}}
console.log('flagged',n,'of',t)
