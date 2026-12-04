const fs=require('fs');
function load(f){const m={exports:null};new Function('module',fs.readFileSync(f,'utf8')+'')(m);return m.exports}
let bad=0,tot=0;
for(const f of process.argv.slice(2)){const U=load(f);
 for(const u of U){const cnt=[0,0,0,0];let longer=0;
  for(const q of u.qs){tot++;const e=m=>{console.log('✗',u.id,q.q.slice(0,20),m);bad++};
   if(q.o.length!==4)e('選項數');if(!(q.a>=0&&q.a<4))e('答案索引');if(new Set(q.o).size!==4)e('選項重複');
   if(!q.ex||q.ex.length<15)e('解釋太短');if(q.q.length<6)e('題目太短');
   cnt[q.a]++;const L=q.o.map(s=>s.length);if(L[q.a]===Math.max(...L))longer++}
  console.log(u.id,u.name,u.qs.length+'題','答案分布',cnt.join('/'),'最長選項=答案',longer)}}
console.log('共',tot,'題，問題',bad);
