/* ===== 自然洞穴・打怪（cave.js）=====
   由 build.py 在 newui.js 結尾前嵌入。依賴：S、save、render、go、screen、cur、grade、gain、AU、FI、DI、sp、esc、nav、today、wkWeek、goalCheck、ask */
const SCID=__SCIDATA__;
(function(){
const TP={
slime:["........","........","........",".....OOO","...OOBBB","..OBBLLB",".OBBLBBB",".OBEPBBB",".OBBBBBB",".OBBBMMM",".OBBBBBB",".OOBBBBB","..OOOOOO"],
mush:[".....OOO","...OOAAA","..OAALAA",".OAAAAAA",".OALAAAL",".OOOOOOO","...OBBBB","...OBEPB","...OBBBB","...OBMMB","...OBBBB","..OOBBBB","..OOOOOO"],
bat:["........","........","....OOOO","...OBBBB","..OBBBBB","..OBEPBB","..OBBBBB","..OBMMBB","...OBBBO","....OOO.","........","........","........"],
ghost:[".....OOO","...OOBBB","..OBBBBB","..OBLBBB",".OBBBBBB",".OBEPBBB",".OBBBBBB",".OBBMMBB",".OBBBBBB",".OBBBBBB",".OBBOBBO",".OBOOBOO",".OO..OO."],
golem:["...OOOOO","..OBBBBB",".OBLBBBB",".OBBBBBB",".OOBEPBB",".OBBBBBB","OOBBBBBB","OBBBMMMB","OBLBBBBB","OBBBBBBB","OOBBBBBB",".OBBBOOO",".OOBBBBB"],
demon:["........",".....OOO","...OOBBB","..OBBBBB","..OBLBBB",".OBEPBBB",".OBBBBBB",".OBBMMMM",".OBBBAAA",".OOBBBBB","..OBBBBB","..OBBOOO","..OOOO.."],
spider:["........","........","...OOOOO","..OBBBBB",".OBBLBBB",".OBEPBBB",".OBBBBBB",".OBBMMBB","..OBBBBB","...OOBBB","....OOOO","........","........"],
owl:["........","...OOOOO","..OBBBBB","..OBBBBB",".OBEEBBB",".OBEPEBA",".OBBBBAA",".OBLBBBA",".OLLBBBB",".OLLBBBB",".OBBBBBB","..OBBBBB","..OOOOOO"],
skull:["...OOOOO","..OBBBBB",".OBBBBBB",".OBBBBBB",".OBPPBBB",".OBPPEBB",".OBBBBBP","..OBBBBB","..OBLBLB","..OBLBLB","..OOBBBB","...OOOOO","........"],
jelly:["....OOOO","..OOBBBB",".OBBLLBB",".OBLBBBB","OBBBBBBB","OBBEPBBB","OBBBBBBB","OBBBMMBB","OOBBBBBB",".OBOBOBO",".OBOBOBO","..O.O.O.","........"],
flower:["OO..OOAA","OAOOAAAA","OAAAAAAA",".OAAAAAA",".OAABBBB",".OABEPBB",".OABBBBB",".OABMMMM",".OAABBBB","..OOAAAA","....OSSS","..OSOSSS","..OOOOSS"],
cactus:["......OO",".....OSS","....OSSS","..OOOSSS","..OSOSSS","..OSOSEP","..OSOSSS","OOOSOSMM","OSOOOSSS","OSSSSSSS","OOOSSSSS","...OSSSS","...OOOOO"]};
function rnd(s){let x=s*9301+49297;return()=>{x=(x*9301+49297)%233280;return x/233280}}
function mkMonster(tpl,pal,opt){opt=opt||{};const W=24,H=24,cv=document.createElement("canvas");cv.width=W;cv.height=H;const g=cv.getContext("2d");
 const rows=TP[tpl].map(r=>r.split("")),ox=4,oy=6,R=rnd(opt.seed||1);
 const col={O:"#1d1424",B:pal[0],L:pal[1],A:pal[2],E:"#fff",P:"#1d1424",M:"#7a1f2a",S:"#3a9a3a"};
 const grid=Array.from({length:H},()=>Array(W).fill(null));
 const put=(x,y,c)=>{if(c&&x>=0&&y>=0&&x<W&&y<H)grid[y][x]=c},both=(x,y,c)=>{put(ox+x,oy+y,c);put(ox+15-x,oy+y,c)};
 for(let y=0;y<rows.length;y++)for(let x=0;x<8;x++){const c=rows[y][x];if(c!==".")both(x,y,c)}
 const top=x=>{for(let y=0;y<rows.length;y++)if(rows[y][x]&&rows[y][x]!==".")return y;return 6},bot=x=>{for(let y=rows.length-1;y>=0;y--)if(rows[y][x]&&rows[y][x]!==".")return y;return 8},left=y=>{for(let x=0;x<8;x++)if(rows[y][x]&&rows[y][x]!==".")return x;return 2};
 const f=opt.f||[];
 if(f.includes("ant"))[3,4].forEach((x,i)=>{const t=top(x);both(x,t-1,"O");both(x,t-2,"O");both(x-(i?0:1),t-4,"O");both(x-(i?0:1),t-3,"A");both(x-(i?0:1),t-4,"A")});
 if(f.includes("ears")){const t=top(2);both(2,t-1,"O");both(1,t-1,"O");both(1,t,"O");both(2,t,"A");both(3,t,"O");both(2,t-1,"A")}
 if(f.includes("horns")){const t=top(3);both(3,t-1,"L");both(3,t-2,"L");both(2,t-2,"O");both(4,t-1,"O");both(3,t-3,"O")}
 if(f.includes("legs"))[2,4].forEach(x=>{const b=bot(x);both(x,b+1,"O");both(x,b+2,"A")});
 if(f.includes("arms"))[8,9].forEach(y=>{const l=left(y);both(l-1,y,"B");both(l-2,y,"A");both(l-2,y-1,"O");both(l-2,y+1,"O");both(l-3,y,"O")});
 if(f.includes("wings")){for(let y=4;y<=7;y++){const l=left(y);both(l-1,y,"A");both(l-2,y,y===5||y===6?"A":"O")}both(left(8)-1,8,"O");both(left(3)-1,3,"O")}
 if(f.includes("fins")){both(4,top(4)-1,"A");both(4,top(4)-2,"A");both(5,top(5)-1,"A");both(3,top(3)-1,"A")}
 if(f.includes("hat")){const t=top(4);for(let x=3;x<=7;x++)both(x,t-1,"O");for(let x=4;x<=7;x++)both(x,t-2,"A");for(let x=5;x<=7;x++)both(x,t-3,"A");for(let x=5;x<=7;x++)both(x,t-4,"O")}
 if(f.includes("crown")){const t=top(6)||top(5);[4,5,6,7].forEach(x=>both(x,t-1,"#ffd24a"));[3,5].forEach(x=>both(x,t-2,"#ffd24a"));both(7,t-1,"#e0584a")}
 if(opt.spots)for(let i=0;i<opt.spots;i++){const x=2+Math.floor(R()*5),y=6+Math.floor(R()*5),c=grid[oy+y][ox+x];if(c==="B"||c==="L")both(x,y,"A")}
 if(opt.cyc){for(let y=0;y<rows.length;y++)for(let x=0;x<8;x++){const c=rows[y][x];if(c==="E"||c==="P")both(x,y,"B")}const ey=rows.findIndex(r=>r.includes("E")||r.includes("P"));[[6,0,"E"],[7,0,"E"],[6,1,"E"],[7,1,"E"],[7,0,"P"],[7,1,"P"]].forEach(p=>both(p[0],ey+p[1],p[2]))}
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const c=grid[y][x];if(!c)continue;g.fillStyle=c[0]==="#"?c:(col[c]||"#f0f");g.fillRect(x,y,1,1)}
 return cv}
function silhouette(src,color){const c=document.createElement("canvas");c.width=src.width;c.height=src.height;const g=c.getContext("2d");g.drawImage(src,0,0);g.globalCompositeOperation="source-atop";g.fillStyle=color;g.fillRect(0,0,c.width,c.height);return c}
const P={g:["#5cc65a","#a7f08a","#2a8a3a"],b:["#4a7fd8","#8fc0ff","#1e4aa0"],r:["#d8503a","#ff9a7a","#8a1a1a"],p:["#a45ad8","#d9a0ff","#5a1a8a"],y:["#e0c040","#fff08a","#a07a10"],w:["#d6d6e6","#ffffff","#8a8aa8"],o:["#e08a3a","#ffc47a","#8a4a10"],t:["#3ac0b0","#9af0e0","#1a7a70"],k:["#555a70","#8a90b0","#2a2e40"],m:["#d85a9a","#ff9ac8","#8a1a5a"]};
const TH=[
 {n:"幽靜森林",c:"#6bbf59",d:"陽光下的森林，小怪看起來很和善",m:[["嫩葉史萊姆","slime","g",{f:["ears"]}],["紅帽小蘑菇","mush","r",{spots:3,seed:2,f:["legs"]}],["夜行蝙蝠","bat","p",{f:["wings","ears"]}],["藤蔓蜘蛛","spider","g",{f:["legs","arms","ant"]}],["獨眼樹精","golem","o",{cyc:1,f:["horns"]}]],b:["森林巨怪王","flower","g",{f:["crown"]}]},
 {n:"岩石洞窟",c:"#c9a46a",d:"黑漆漆的洞穴，水滴聲迴盪著",m:[["碎石小怪","golem","k",{f:["legs"]}],["洞穴貓頭鷹","owl","o",{f:["ears","wings"]}],["發光菇菇","mush","y",{spots:4,seed:5,f:["ant"]}],["黏土史萊姆","slime","o",{spots:3,seed:7,f:["arms"]}],["仙人掌怪","cactus","g",{}]],b:["岩石巨人王","golem","o",{f:["crown","horns","arms"]}]},
 {n:"水晶礦坑",c:"#4ac8ff",d:"閃閃發光的礦坑，小心別被晃花眼",m:[["水晶史萊姆","slime","b",{spots:4,seed:3,f:["fins"]}],["水母精靈","jelly","t",{f:["ant"]}],["藍晶蘑菇","mush","b",{spots:3,seed:9,f:["arms","legs"]}],["礦坑幽靈","ghost","w",{f:["hat"]}],["鑽石魔像","golem","t",{f:["horns","arms"]}]],b:["水晶守衛者","demon","b",{f:["crown","horns","wings"]}]},
 {n:"熔岩火山",c:"#e0584a",d:"熱得冒煙的火山，怪物脾氣也很火爆",m:[["岩漿史萊姆","slime","r",{f:["horns","legs"]}],["火焰貓頭鷹","owl","r",{f:["wings","horns"]}],["炭火骷髏","skull","k",{f:["horns"]}],["小惡魔","demon","r",{f:["wings","legs"]}],["熔岩魔像","golem","r",{cyc:1,f:["arms","horns"]}]],b:["火山龍王","demon","o",{f:["crown","horns","wings","legs"]}]},
 {n:"幽靈古堡",c:"#c04aff",d:"月光下的古堡，最後的挑戰",m:[["古堡幽靈","ghost","w",{f:["arms"]}],["紫影蝙蝠","bat","p",{f:["wings","horns","ears"]}],["毒霧食人花","flower","p",{}],["骷髏法師","skull","w",{f:["hat","arms"]}],["暗影水母","jelly","k",{f:["horns"]}]],b:["古堡女王","ghost","m",{f:["crown","horns","wings","arms"]}]}];
const NF=30;
const info=f=>{const th=Math.floor((f-1)/6),k=(f-1)%6,boss=k===5,m=boss?TH[th].b:TH[th].m[k];const base=50+14*th+4*k;return{f,th,k,boss,name:m[0],tpl:m[1],pal:P[m[2]],opt:m[3],hp:boss?Math.round((50+14*th+20)*1.5):base,maxQ:boss?12:10}};
const sprCache={};
const sprite=(i)=>{const key=i.th+"-"+i.k;return sprCache[key]||(sprCache[key]=[mkMonster(i.tpl,i.pal,i.opt)])};
// ---------- 裝備 ----------
const WPN=[{n:"木劍",m:1,ic:103,t:0,cost:0,req:1,st:"答對傷害 ×1.0"},{n:"鐵劍",m:1.3,ic:104,t:1,cost:60,req:1,st:"答對傷害 ×1.3"},{n:"黃金劍",m:1.6,ic:106,t:2,cost:150,req:2,st:"答對傷害 ×1.6"},{n:"秘銀劍",m:2,ic:105,t:3,cost:300,req:3,st:"傷害 ×2.0，連擊加成更高"},{n:"魔法聖劍",m:2.5,ic:107,t:4,cost:600,req:5,st:"傷害 ×2.5，會暴擊"}];
const SHD=[{n:"鐵盾",p:.3,ic:102,t:1,cost:70,req:1,st:"答錯時 30% 機率擋住攻擊"},{n:"秘銀盾",p:.5,ic:101,t:3,cost:200,req:3,st:"答錯時 50% 機率擋住攻擊"}];
const HEL=[{n:"騎士頭盔",h:1,ic:96,t:1,cost:90,req:2,st:"愛心上限 +1"},{n:"秘銀頭盔",h:2,ic:97,t:3,cost:220,req:4,st:"愛心上限 +2"}];
const POT=[{id:"h",n:"治療藥水",ic:115,cost:15,st:"回復 2 顆愛心（每場限用 1 瓶）"},{id:"f",n:"專注藥水",ic:116,cost:25,st:"本場答對弱項題，傷害加倍"}];
const QC=["#a58a62","#b9c4d0","#ffd24a","#4ac8ff","#c04aff"],QN=["入門","普通","精良","稀有","傳說"];
const TINT=[[.75,.52,.3],[1.1,1.1,1.15],[1.25,.98,.3],[.5,.85,1.25],[.95,.45,1.3]];
const iconCache={};
function icon(idx,t,flat){const key=idx+"-"+t;if(iconCache[key])return iconCache[key];const c=document.createElement("canvas");c.width=16;c.height=16;const g=c.getContext("2d");g.imageSmoothingEnabled=false;
 if(!DI)return"";g.drawImage(DI,(idx%12)*16,Math.floor(idx/12)*16,16,16,0,0,16,16);
 if(t!=null&&t>=0&&t<5&&!flat){const d=g.getImageData(0,0,16,16),a=d.data,k=TINT[t];for(let i=0;i<a.length;i+=4){if(!a[i+3])continue;const L=(a[i]*.3+a[i+1]*.59+a[i+2]*.11);if(L<50)continue;a[i]=Math.min(255,L*k[0]);a[i+1]=Math.min(255,L*k[1]);a[i+2]=Math.min(255,L*k[2])}g.putImageData(d,0,0)}
 return iconCache[key]=c}
const iconURL=(idx,t,flat)=>{const c=icon(idx,t,flat);return c?c.toDataURL():""};
// ---------- 狀態 ----------
function CV(){if(!S.cave)S.cave={best:0,wpn:0,shd:-1,hel:-1,pot:{h:0,f:0},medals:0,unit:"all",runs:0,wins:0};const c=S.cave;if(c.pot==null)c.pot={h:0,f:0};if(!c.unit)c.unit="all";return c}
const reached=()=>Math.floor(CV().best/6)+1;
const maxHearts=()=>5+(CV().hel>=0?HEL[CV().hel].h:0);
const units=()=>SCID[grade()]||SCID[7]||[];
// q.off=1：不出這題，但保留位置，題號（存檔的弱項紀錄）不會跑掉
const poolAll=()=>{const out=[];units().forEach(u=>u.qs.forEach((q,i)=>q.off||out.push(Object.assign({},q,{id:u.id+"-"+i,uid:u.id,uname:u.name}))));return out};
const isWeak=q=>{const s=S.qstat[q.id];return !!(s&&s.c<s.a)};
const weakCount=()=>poolAll().filter(isWeak).length;
function pickQs(n){let all=poolAll();const u=CV().unit;let pl=u==="weak"?all.filter(isWeak):u==="all"?all:(ids=>all.filter(q=>ids.indexOf(q.uid)>=0))(msIds(u));if(!pl.length)pl=all;
 const out=[];let bag=[];while(out.length<n){if(!bag.length){bag=pl.map(q=>q);bag.sort(()=>Math.random()-.5);const w=bag.map(q=>{const s=S.qstat[q.id];return 1+2*(s&&s.a?(s.a-s.c)/s.a:0)+Math.random()*1.2});bag=bag.map((q,i)=>[q,w[i]]).sort((a,b)=>b[1]-a[1]).map(x=>x[0])}out.push(bag.shift())}
 return out}
let C=null;
function shuffleQ(q){const o=q.o.map((t,i)=>({t,ok:i===q.a}));for(let i=o.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[o[i],o[j]]=[o[j],o[i]]}return Object.assign({},q,{opts:o})}
window.cvStart=function(f){const c=CV();if(f>c.best+1)return;const I=info(f);c.runs++;
 const qs=pickQs(I.maxQ+2).map(shuffleQ);
 C={I,f,hp:I.hp,hearts:maxHearts(),maxH:maxHearts(),qs,qi:0,rq:I.maxQ,combo:0,best:0,hits:0,miss:[],healUsed:false,focus:false,phase:"ask",rescue:false,rescued:false,res:null,fb:null,anim:null,t0:performance.now(),intro:I.boss?1400:600,parts:[],dmgSum:0,units:CV().unit};
 AU.sfx(I.boss?"boss":"tap");save();go("cvfight")};
const curQ=()=>C.rescue?C.qs[C.qs.length-1]:C.qs[C.qi];
window.cvPick=function(i){if(!C||C.phase!=="ask")return;const q=curQ(),o=q.opts[i],ok=o.ok;C.phase="fb";
 [[S.qstat,q.id],[S.ustat,q.uid]].forEach(p=>{const s=p[0][p[1]]||(p[0][p[1]]={a:0,c:0});s.a++;if(ok)s.c++});
 try{const w=wkWeek();if(w.days.indexOf(today())<0)w.days.push(today());if(ok)w.ans++}catch(e){}
 const wasWeak=C.wasWeakNow;let fb={ok,q,pick:i};
 if(C.rescue){C.rescue=false;C.rescued=true;if(ok){S.total++;C.hearts=Math.ceil(C.maxH/2);fb.rescued=true;AU.sfx("cvheal");C.anim={t:"heal",t0:performance.now()};C.res=null}else{C.res="lose";fb.lost=true;C.anim={t:"hurt",t0:performance.now(),blocked:false};AU.sfx("cvno")}
  C.fb=fb;try{goalCheck()}catch(e){}save();cvPaint();return}
 if(ok){S.total++;C.hits++;const c=CV(),w=WPN[c.wpn],weakQ=C.weakMap&&C.weakMap[q.id];
  const comboBonus=Math.min(C.combo,5)*(c.wpn>=3?.15:.1);let mult=w.m*(1+comboBonus);
  if(weakQ){mult*=C.focus?2:1.5;fb.weak=true}
  let crit=false;if(c.wpn===4&&Math.random()<.25){mult*=1.5;crit=true}
  const dmg=Math.round(10*mult);C.hp=Math.max(0,C.hp-dmg);C.dmgSum+=dmg;C.combo++;if(C.combo>C.best)C.best=C.combo;
  fb.dmg=dmg;fb.crit=crit;fb.combo=C.combo;C.anim={t:"atk",t0:performance.now(),dmg,crit,weak:!!weakQ,hit:false};AU.sfx("cvok");
  if(C.hp<=0){C.res="win"}}
 else{C.combo=0;C.miss.push(q);const c=CV(),sh=c.shd>=0?SHD[c.shd].p:0;let blocked=Math.random()<sh;if(!blocked){C.hearts=Math.max(0,C.hearts-1)}
  fb.blocked=blocked;C.anim={t:"hurt",t0:performance.now(),blocked,hit:false};AU.sfx(blocked?"cvblock":"cvno");
  if(C.hearts<=0){if(C.rescued)C.res="lose";else{C.needRescue=true}}}
 if(!C.res&&!C.needRescue&&!ok&&C.qi+1>=C.rq)C.res="fail";else if(!C.res&&ok&&C.qi+1>=C.rq)C.res="fail";
 C.fb=fb;try{goalCheck()}catch(e){}save();cvPaint()};
window.cvFlag=function(){if(!C||C.phase!=="fb")return;const q=curQ(),k=C.rescue?"r":C.qi;C.flagged=C.flagged||{};if(C.flagged[k])return;S.flags.push({q:q.q,type:"sci:"+q.id,t:today()});C.flagged[k]=1;save();cvPaint()};
window.cvNext=function(){if(!C||C.phase!=="fb")return;
 if(C.res==="win"||C.res==="fail"||C.res==="lose"){cvFinish();return}
 if(C.needRescue){C.needRescue=false;C.rescue=true;C.phase="ask";C.fb=null;cvPaint();return}
 C.qi++;C.phase="ask";C.fb=null;cvPaint()};
function cvFinish(){const c=CV(),I=C.I;const r=C.res;let coins=0,note="";
 if(r==="win"){c.wins++;const base=I.boss?30+6*I.th:8+2*I.f;coins=gain(base);S.coins+=coins;if(I.f>c.best){c.best=I.f;if(I.boss){c.medals++;C.medal=true}C.newBest=true}AU.sfx("cvwin");if(coins<base)note="今天的金幣快領滿了"}
 else{const base=Math.min(3,C.hits);coins=gain(base);S.coins+=coins;AU.sfx("cvlose")}
 C.coins=coins;C.note=note;C.phase="done";save();go("cvres")}
window.cvPotion=function(id){if(!C||C.phase!=="ask"||C.rescue)return;const c=CV();if(!c.pot[id])return;
 if(id==="h"){if(C.healUsed||C.hearts>=C.maxH)return;C.healUsed=true;c.pot.h--;C.hearts=Math.min(C.maxH,C.hearts+2);C.anim={t:"heal",t0:performance.now()};AU.sfx("cvheal")}
 else{if(C.focus)return;C.focus=true;c.pot.f--;AU.sfx("cvheal")}
 save();cvPaint()};
window.cvBossNow=()=>!!(C&&C.I&&C.I.boss);
window.cvDbg=()=>({q:C&&curQ(),phase:C&&C.phase,C});
window.cvSnd=function(){AU.unlock();AU.st.m=(AU.st.m+1)%3;AU.save();AU.btn();AU.sync();if(AU.st.m>=1)AU.sfx("tap");document.querySelectorAll(".cvsnd").forEach(b=>b.textContent=AU.icon())};
window.cvQuit=function(){C=null;go("cvmap")};
window.cvUnit=function(id){CV().unit=msNext(CV().unit,id,units().map(u=>u.id));save();render()};
window.cvBuy=function(kind,i){const c=CV();let it,own,cost;
 if(kind==="w"){it=WPN[i];if(c.wpn+1!==i)return}else if(kind==="s"){it=SHD[i];if(c.shd+1!==i)return}else if(kind==="e"){it=HEL[i];if(c.hel+1!==i)return}else{it=POT[i];if((c.pot[it.id]||0)>=5)return}
 if(it.req&&reached()<it.req)return;if(S.coins<it.cost)return;S.coins-=it.cost;
 if(kind==="w")c.wpn=i;else if(kind==="s")c.shd=i;else if(kind==="e")c.hel=i;else c.pot[it.id]=(c.pot[it.id]||0)+1;
 AU.sfx("coin");save();render()};
// ---------- 場景 ----------
const fx=(g,x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
const glow=(g,x,y,r,c)=>{const gl=g.createRadialGradient(x,y,1,x,y,r);gl.addColorStop(0,c+"cc");gl.addColorStop(1,c+"00");g.fillStyle=gl;g.fillRect(x-r,y-r,r*2,r*2)};
const tri=(g,x1,y1,x2,y2,x3,y3,c)=>{g.fillStyle=c;g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.lineTo(x3,y3);g.fill()};
const ell=(g,x,y,rx,ry,c)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,rx,ry,0,0,7);g.fill()};
const tile=(g,im,i,x,y,s)=>{s=s||1;if(im)g.drawImage(im,(i%12)*16,Math.floor(i/12)*16,16,16,x,y,16*s,16*s)};
const SC=[
g=>{const gr=g.createLinearGradient(0,0,0,56);gr.addColorStop(0,"#7cc4ff");gr.addColorStop(1,"#e8f6ff");fx(g,0,0,145,102,gr);
 ell(g,116,12,8,8,"#fff6b0");glow(g,116,12,26,"#fff6b0");fx(g,18,14,20,4,"#fff");fx(g,22,11,12,4,"#fff");fx(g,70,20,18,4,"#fff");fx(g,74,17,10,4,"#fff");
 tri(g,-10,56,34,30,78,56,"#9cc4e0");tri(g,50,56,100,26,150,56,"#88b4d4");fx(g,0,52,145,50,"#58a64c");
 for(let x=0;x<10;x++)for(let y=0;y<4;y++)tile(g,FI,105+((x+y)%3),x*16,52+y*16);
 g.globalAlpha=.5;[[44,32,15],[60,34,27],[78,32,15],[92,34,27]].forEach(a=>tile(g,FI,a[2],a[0],a[1],1.3));g.globalAlpha=1;
 [[-6,14,27,2.6],[16,20,15,2.2],[112,12,27,2.6],[130,22,15,2.2]].forEach(a=>tile(g,FI,a[2],a[0],a[1],a[3]));
 ell(g,72,92,50,6,"#c9a46a");ell(g,72,92,44,4.5,"#d8b87a");[[8,88],[24,94],[118,92],[134,88]].forEach(p=>tile(g,FI,83,p[0],p[1],.9));[[4,82],[130,80]].forEach(a=>tile(g,FI,39,a[0],a[1],1.5))},
g=>{fx(g,0,0,145,102,"#241824");for(let x=0;x<10;x++)for(let y=0;y<4;y++)tile(g,DI,40,x*16,y*16-6);fx(g,0,0,145,58,"#00000044");
 fx(g,54,12,40,46,"#120a16");tri(g,54,12,74,2,94,12,"#120a16");g.strokeStyle="#6a5a74";g.lineWidth=2;g.strokeRect(54,12,40,46);glow(g,74,40,30,"#4a3a8a");
 for(let i=0;i<11;i++){const x=i*14+2,h=6+((i*7)%12);tri(g,x,0,x+9,0,x+4,h,"#1d1424")}
 fx(g,0,56,145,50,"#6b4636");for(let x=0;x<10;x++)for(let y=0;y<3;y++)tile(g,DI,48,x*16,56+y*16);fx(g,0,56,145,50,"#2a153088");
 [[14,34],[122,34]].forEach(p=>{glow(g,p[0]+4,p[1],38,"#ffb44a");fx(g,p[0]+2,p[1]-3,5,8,"#ffd24a");fx(g,p[0]+3,p[1]-6,3,4,"#ff8a2a");fx(g,p[0]+1,p[1]+5,7,3,"#5a3a22")});
 ell(g,100,88,16,4,"#4a7a9a99");ell(g,98,87,9,2,"#9ad0f099");
 [[6,88,7],[28,92,5],[128,90,8]].forEach(a=>{tri(g,a[0],a[1],a[0]+a[2],a[1],a[0]+a[2]/2,a[1]-a[2]*1.6,"#4a3a34");tri(g,a[0]+a[2]/2,a[1]-a[2]*1.6,a[0]+a[2],a[1],a[0]+a[2]/2,a[1],"#6a5448")});
 [[8,72],[132,76]].forEach(p=>{tile(g,FI,79,p[0],p[1],1.2);glow(g,p[0]+8,p[1]+8,14,"#ffe66a")});tile(g,DI,89,4,62,1.4);tile(g,DI,65,126,64,1.2);fx(g,0,0,145,102,"#ff8a2a10")},
g=>{const gr=g.createLinearGradient(0,0,0,102);gr.addColorStop(0,"#0a1630");gr.addColorStop(1,"#1c3a66");fx(g,0,0,145,102,gr);
 const cr=(x,y,w,h,c)=>{glow(g,x,y,h*1.6,c);g.fillStyle=c;g.beginPath();g.moveTo(x,y-h);g.lineTo(x+w,y-h*.3);g.lineTo(x+w*.6,y+h*.6);g.lineTo(x-w*.6,y+h*.6);g.lineTo(x-w,y-h*.3);g.closePath();g.fill();fx(g,x-1,y-h*.8,2,h*.8,"#ffffffaa");fx(g,x+w*.3,y-h*.3,1,h*.7,"#ffffff55")};
 [[10,22,7,14,"#4ac8ff"],[28,10,5,10,"#8fa0ff"],[46,18,8,16,"#4ae0d0"],[110,12,8,16,"#4ac8ff"],[132,28,6,12,"#9a8aff"],[88,8,5,9,"#8fa0ff"]].forEach(a=>cr.apply(null,a));
 fx(g,26,0,4,58,"#5a3a22");fx(g,98,0,4,58,"#5a3a22");fx(g,20,10,90,4,"#6a4a2a");fx(g,22,11,86,1,"#8a6a40");glow(g,64,18,26,"#ffd88a");fx(g,62,14,5,7,"#ffd24a");fx(g,63,10,3,5,"#4a3a2a");
 fx(g,0,58,145,50,"#16284e");for(let x=0;x<10;x++)for(let y=0;y<3;y++)fx(g,x*16,58+y*16,16,16,(x+y)%2?"#1a2e58":"#162850");fx(g,0,58,145,50,"#4ac8ff12");
 fx(g,0,80,145,2,"#6a4a2a");fx(g,0,90,145,2,"#6a4a2a");for(let x=2;x<145;x+=12)fx(g,x,78,4,16,"#5a3a22");
 [[8,70,5,10,"#4ac8ff"],[134,72,6,11,"#9a8aff"],[56,96,5,9,"#4ae0d0"]].forEach(a=>cr.apply(null,a));ell(g,28,98,10,2,"#4ac8ff44");for(let i=0;i<30;i++)fx(g,(i*53)%145,(i*37)%100,1,1,i%3?"#fff":"#8fe0ff")},
g=>{const gr=g.createLinearGradient(0,0,0,60);gr.addColorStop(0,"#2a0a12");gr.addColorStop(.6,"#a8341a");gr.addColorStop(1,"#f08a2a");fx(g,0,0,145,102,gr);
 ell(g,34,20,24,10,"#1a0a0e99");ell(g,110,14,28,9,"#1a0a0e99");ell(g,70,6,30,7,"#2a121499");
 tri(g,30,60,70,8,82,8,"#1a0e10");tri(g,70,8,82,8,115,60,"#241412");tri(g,-10,60,18,34,46,60,"#1a0e10");tri(g,105,60,132,30,170,60,"#1a0e10");
 fx(g,66,6,18,5,"#ff8a2a");glow(g,75,8,34,"#ff7a2a");fx(g,70,2,10,6,"#ffd24a");[[62,0],[86,-2],[74,-6],[92,6],[58,8]].forEach(p=>fx(g,p[0],p[1],3,5,"#ff6a2a"));
 g.strokeStyle="#ff8a2a";g.lineWidth=1;[[72,12,66,30],[78,12,84,36]].forEach(p=>{g.beginPath();g.moveTo(p[0],p[1]);g.lineTo(p[2],p[3]);g.stroke()});
 fx(g,0,58,145,50,"#2a1616");for(let x=0;x<10;x++)for(let y=0;y<3;y++)fx(g,x*16,58+y*16,16,16,(x+y)%2?"#321c1c":"#281616");
 const lv=g.createLinearGradient(0,60,0,70);lv.addColorStop(0,"#ffd24a");lv.addColorStop(1,"#e0501e");fx(g,0,61,145,8,lv);glow(g,72,64,60,"#ff7a2a");fx(g,0,58,145,3,"#ffb44a55");
 [[20,64],[60,66],[108,63],[132,65]].forEach(p=>{ell(g,p[0],p[1],2.5,2.5,"#ffe08a");ell(g,p[0]+4,p[1]-3,1.5,1.5,"#ffe08a")});
 g.strokeStyle="#ff6a2a";[[10,76,22,84,18,94],[116,78,126,88,120,98],[60,92,70,96,80,92]].forEach(p=>{g.beginPath();g.moveTo(p[0],p[1]);g.lineTo(p[2],p[3]);g.lineTo(p[4],p[5]);g.stroke()});
 [[4,86,9],[128,90,8]].forEach(a=>{ell(g,a[0]+4,a[1],a[2]/2+2,a[2]/3,"#3a2424");ell(g,a[0]+3,a[1]-1,a[2]/3,a[2]/5,"#5a3a38")});for(let i=0;i<26;i++)fx(g,(i*47)%145,(i*29)%62,1,1,i%2?"#ffb44a":"#ff6a2a")},
g=>{fx(g,0,0,145,102,"#1e1630");for(let x=0;x<10;x++)for(let y=0;y<4;y++)tile(g,DI,40,x*16,y*16-6);fx(g,0,0,145,58,"#3a1a6a99");
 [[24,4],[96,4]].forEach(p=>{fx(g,p[0]-2,p[1]-2,30,44,"#1d1424");fx(g,p[0],p[1],26,40,"#cfe6ff");tri(g,p[0],p[1],p[0]+26,p[1],p[0]+13,p[1]-8,"#cfe6ff");fx(g,p[0]+12,p[1],2,40,"#1d1424");fx(g,p[0],p[1]+18,26,2,"#1d1424");g.fillStyle="#cfe6ff30";g.beginPath();g.moveTo(p[0],p[1]+40);g.lineTo(p[0]+26,p[1]+40);g.lineTo(p[0]+46,96);g.lineTo(p[0]-18,96);g.fill()});
 tile(g,DI,29,58,10,2);[[4,0],[130,0]].forEach(p=>{fx(g,p[0],p[1],10,60,"#3a2e52");fx(g,p[0]+1,p[1],3,60,"#554870");fx(g,p[0]-2,p[1]+52,14,8,"#2a2040")});
 fx(g,72,0,1,10,"#9a8ab0");fx(g,60,10,26,2,"#8a7a40");for(let i=0;i<5;i++){fx(g,61+i*6,6,1,4,"#8a7a40");glow(g,61+i*6,6,5,"#ffd24a");fx(g,60+i*6,4,2,3,"#ffd24a")}
 fx(g,0,58,145,50,"#2c2240");for(let x=0;x<10;x++)for(let y=0;y<3;y++)fx(g,x*16,58+y*16,16,16,(x+y)%2?"#3a2e56":"#2a2040");
 [[8,72],[128,74]].forEach(p=>{fx(g,p[0],p[1],3,8,"#8a7a40");fx(g,p[0]-2,p[1],7,2,"#8a7a40");fx(g,p[0]-1,p[1]-3,2,3,"#f4efe0");fx(g,p[0]+3,p[1]-3,2,3,"#f4efe0");glow(g,p[0]+2,p[1]-4,12,"#ffd24a")});
 tile(g,DI,65,124,62,1.2);tile(g,DI,65,2,60,1);const fg=g.createLinearGradient(0,66,0,102);fg.addColorStop(0,"#c8b8ff00");fg.addColorStop(1,"#c8b8ff88");fx(g,0,66,145,36,fg);ell(g,30,96,26,5,"#c8b8ff44");ell(g,120,94,24,4,"#c8b8ff44")}];
const bgCache={};
function bgOf(th){if(bgCache[th])return bgCache[th];const c=document.createElement("canvas");c.width=145;c.height=102;const g=c.getContext("2d");g.imageSmoothingEnabled=false;try{SC[th](g)}catch(e){fx(g,0,0,145,102,"#333")}
 const v=g.createRadialGradient(72,60,30,72,60,95);v.addColorStop(0,"#0000");v.addColorStop(1,"#000a");g.fillStyle=v;g.fillRect(0,0,145,102);return bgCache[th]=c}
const AMB=["#fff6b0","#ffd88a","#8fe0ff","#ff9a4a","#e8dcff"];
// ---------- 新洞穴畫面（家長 Gemini 圖，2026-12-13）：CV2_LIVE=false 時只在試玩版 /preview/ 出現 ----------
const CV2_LIVE=__CV2LIVE__,CB="cave/img/";
const cv2On=()=>CV2_LIVE||location.pathname.indexOf("/preview/")>=0;
const CVI={};let cv2Ok=false,cv2Ld=false;
const ICM={103:"w0",104:"w1",106:"w2",105:"w3",107:"w4",102:"s0",101:"s1",96:"h0",97:"h1",115:"p0",116:"p1"};
function cv2Load(){if(cv2Ld||!cv2On())return;cv2Ld=true;const L=["hero-girl","hero-boy"].concat(Object.values(ICM));for(let t=0;t<5;t++){L.push("bg"+t);for(let k=0;k<6;k++)L.push("m"+t+"-"+k)}
 let n=L.length;L.forEach(k=>{const im=new Image();im.onload=im.onerror=()=>{if(--n===0)cv2Ok=true};im.src=CB+k+".webp";CVI[k]=im})}
const cv2Ready=()=>cv2Ok&&cv2On();
const FLY={"0-2":1,"2-1":1,"2-3":1,"4-0":1,"4-1":1,"4-4":1};
const HERO={girl:{f:[318,150],b:[155,225]},boy:{f:[328,175],b:[145,280]}};
const KS=1024/145,CW=1024,CHH=720,GY=668;
let shk={t0:0,a:0},fxP=[],rings=[],claws=null,flashT=0,whiteCache={};
function whiteOf(k){if(whiteCache[k])return whiteCache[k];const im=CVI[k];if(!im||!im.width)return null;return whiteCache[k]=silhouette(im,"#ffffff")}
function cv2Hit(A){const now=performance.now(),I=C.I,mk="m"+I.th+"-"+I.k,m=CVI[mk];const cx=(I.boss?735:745),cy=GY-(m?mh(I,m)/2:150)-(FLY[I.th+"-"+I.k]?60:0);
 shk={t0:now,a:A.crit?26:14};if(A.crit)flashT=now;
 const cols=A.crit?["#fff6b0","#ffd24a","#ff9a3a"]:["#ffffff","#bfefff",AMB[I.th]];
 for(let i=0;i<(A.crit?34:22);i++){const a=Math.random()*Math.PI*2,v=6+Math.random()*(A.crit?16:11);fxP.push({x:cx,y:cy,vx:Math.cos(a)*v,vy:Math.sin(a)*v,c:cols[i%3],t0:now,life:420+Math.random()*300,w:3+Math.random()*4})}
 rings.push({x:cx,y:cy,t0:now,c:A.crit?"#ffd24a":"#ffffff"})}
function cv2Hurt(A){const now=performance.now();shk={t0:now,a:A.blocked?8:18};if(A.blocked)rings.push({x:270,y:GY-200,t0:now,c:"#7ac8ff"});else claws={t0:now}}
function mh(I,m){const s=Math.min((I.boss?420:250)/m.height,(I.boss?540:400)/m.width);return m.height*s}
function amb(g,th,t){g.save();g.globalCompositeOperation="lighter";for(let i=0;i<26;i++){const sd=i*97.13;let x,y,r,a;
 if(th===3){x=(sd*7+Math.sin(t/900+i)*30)%CW;y=CHH-((t*.05*(1+i%3)+sd*5)%CHH);r=2+i%3;a=.6}
 else if(th===1){x=(sd*9+t*.01*(i%2?1:-1)+CW)%CW;y=(sd*3+t*.02*(1+i%2))%CHH;r=1.5+i%2;a=.35}
 else if(th===2){x=(sd*11)%CW;y=(sd*5.3)%(CHH*.8);r=1.5+(i%3);a=Math.max(0,Math.sin(t/400+i*1.7))*.9}
 else if(th===4){x=(sd*7+t*.015*(1+i%3))%CW;y=(sd*4+Math.sin(t/1300+i)*40)%CHH;r=3+i%4;a=.25}
 else{x=(sd*8+Math.sin(t/1700+i)*60+CW)%CW;y=(sd*3.7+Math.cos(t/1500+i)*40+CHH)%CHH;r=2+i%3;a=.3+.4*Math.max(0,Math.sin(t/500+i))}
 g.globalAlpha=a;const gr=g.createRadialGradient(x,y,0,x,y,r*4);gr.addColorStop(0,AMB[th]);gr.addColorStop(1,AMB[th]+"00");g.fillStyle=gr;g.fillRect(x-r*4,y-r*4,r*8,r*8);
 if(th===2&&a>.5){g.strokeStyle="#fff";g.lineWidth=1.5;g.beginPath();g.moveTo(x-r*3,y);g.lineTo(x+r*3,y);g.moveTo(x,y-r*3);g.lineTo(x,y+r*3);g.stroke()}}g.restore()}
function drawFrame2(now){const g=cvEl.getContext("2d");g.imageSmoothingEnabled=true;const I=C.I,t=now,c=CV(),key=I.th+"-"+I.k,mk="m"+key,m=CVI[mk],boy=grade()===4,hk=boy?"hero-boy":"hero-girl",H0=HERO[boy?"boy":"girl"],hi=CVI[hk];
 g.setTransform(1,0,0,1,0,0);
 // 鏡頭晃動
 const sd=now-shk.t0;if(sd<260){const k=(1-sd/260)*shk.a;g.translate((Math.random()-.5)*k,(Math.random()-.5)*k)}
 const bg=CVI["bg"+I.th];g.drawImage(bg,-8,-44,CW+16,(CW+16)*bg.height/bg.width);
 amb(g,I.th,t);
 const A=C.anim,dt=A?now-A.t0:9999;let intro=Math.max(0,1-(now-C.t0)/C.intro);
 const mH=mh(I,m),mW=mH*m.width/m.height,fly=FLY[key]?60+Math.sin(t/380)*14:0;
 let mx=(I.boss?735:745),my=GY-fly,hx=70,hy=GY,mflash=0,hflash=0,msc=1,mal=1,wAng=0,lean=0;
 mx+=ease(intro)*260;mal=1-intro*.8;
 if(A&&A.t==="atk"){const p=dt/700;
  if(p<.38)hx+=ease(p/.38)*300;else if(p<.5)hx+=300;else hx+=300*(1-ease((p-.5)/.5));
  lean=p<.38?ease(p/.38)*.12:p<.5?.12:.12*(1-ease((p-.5)/.5));
  wAng=p<.38?-ease(p/.38)*1.3:p<.5?-1.3+ease((p-.38)/.12)*2.6:1.3*(1-ease((p-.5)/.5));
  if(p>=.38&&!A.hit){A.hit=true;hitFx(A)}
  if(p>=.38&&p<.7)mflash=Math.max(0,1-(p-.38)/.25);
  if(p>=.38&&p<.66)mx+=Math.sin((p-.38)*22)*26*(1-(p-.38)/.28)+40*(1-(p-.38)/.28);
  if(C.res==="win"&&p>=.55){const q=(p-.55)/.45;msc=1+ease(q)*.25;mal=1-ease(q);mflash=Math.max(mflash,1-q*.6);if(!A.die){A.die=true;coinBurst();AU.sfx("coin");rings.push({x:mx,y:my-mH/2,t0:now,c:"#fff6b0",big:1})}}
  if(C.res==="win"&&p>=1)mal=0}
 else if(A&&A.t==="hurt"){const p=dt/700;
  if(p<.35)mx-=ease(p/.35)*280;else if(p<.48)mx-=280;else mx-=280*(1-ease((p-.48)/.52));
  if(p>=.35&&!A.hit){A.hit=true;hurtFx(A)}
  if(p>=.35&&p<.7){hflash=Math.max(0,1-(p-.35)/.3);if(!A.blocked)hx-=Math.sin((p-.35)*24)*14+20*(1-(p-.35)/.35)}}
 else if(C.res==="win"&&A&&A.die)mal=0;
 // 影子
 g.fillStyle="#0007";g.beginPath();g.ellipse(hx+125,GY-4,95,16,0,0,7);g.fill();
 if(mal>.01){g.beginPath();g.ellipse(mx,GY-4,mW*.36*(fly?.7:1),18*(fly?.7:1),0,0,7);g.globalAlpha=mal;g.fill();g.globalAlpha=1}
 // 怪物
 if(mal>.01){g.save();g.globalAlpha=mal;const br=1+Math.sin(t/460)*.02;g.translate(mx,my);g.scale(msc,msc*br);
  if(I.boss){const pu=.5+.5*Math.sin(t/300),ag=g.createRadialGradient(0,-mH/2,mH*.1,0,-mH/2,mH*.75);ag.addColorStop(0,TH[I.th].c+"66");ag.addColorStop(1,TH[I.th].c+"00");g.globalAlpha=mal*(.5+.5*pu);g.fillStyle=ag;g.fillRect(-mH,-mH*1.3,mH*2,mH*1.6);g.globalAlpha=mal}
  g.drawImage(m,-mW/2,-mH,mW,mH);
  if(mflash>0){const w=whiteOf(mk);if(w){g.globalAlpha=mal*mflash*.85;g.drawImage(w,-mW/2,-mH,mW,mH)}}g.restore()}
 // 英雄
 const hs=400/hi.height,hW=hi.width*hs,br=1+Math.sin(t/520)*.012;
 g.save();g.translate(hx,hy);g.rotate(lean);g.scale(1,br);
 const bx=H0.b[0]*hs,by=-hi.height*hs+H0.b[1]*hs,fx=H0.f[0]*hs,fy=-hi.height*hs+H0.f[1]*hs;
 g.drawImage(hi,0,-hi.height*hs,hW,hi.height*hs);
 if(hflash>0){const w=whiteOf(hk);if(w){const tc=document.createElement("canvas");tc.width=w.width;tc.height=w.height;const tg=tc.getContext("2d");tg.drawImage(w,0,0);tg.globalCompositeOperation="source-atop";tg.fillStyle=A&&A.blocked?"#7ac8ff":"#ff4030";tg.fillRect(0,0,tc.width,tc.height);g.globalAlpha=hflash*.7;g.drawImage(tc,0,-hi.height*hs,hW,hi.height*hs);g.globalAlpha=1}}
 if(c.shd>=0){const si=CVI[ICM[SHD[c.shd].ic]],sz=A&&A.blocked&&hflash>0?150:105;g.drawImage(si,bx-sz*.55,by-sz*.5,sz,sz*si.height/si.width)}
 // 劍（握在前面的拳頭）
 const wk=ICM[WPN[c.wpn].ic],wi=CVI[wk],wh=170,ws=wh/wi.height;g.translate(fx,fy);g.rotate(wAng);
 if(c.wpn>=3){const pu=.6+.4*Math.sin(t/240);g.save();g.globalCompositeOperation="lighter";g.globalAlpha=.35*pu;const gr=g.createRadialGradient(wi.width*ws*.45,-wh*.55,5,wi.width*ws*.45,-wh*.55,wh*.7);gr.addColorStop(0,c.wpn===4?"#ffe27a":"#9fdcff");gr.addColorStop(1,"#0000");g.fillStyle=gr;g.fillRect(-wh,-wh*1.4,wh*2.4,wh*2);g.restore()}
 g.drawImage(wi,-wi.width*ws*.17,-wi.height*ws*.82,wi.width*ws,wh);g.restore();
 // 斬擊光弧
 if(A&&A.t==="atk"){const p=dt/700;if(p>=.36&&p<.62){const q=(p-.36)/.26,cy=my-mH/2,R=Math.max(mH,mW)*.62;g.save();g.globalCompositeOperation="lighter";
  const arc=(a0,a1,rr,lw,col,al)=>{g.globalAlpha=al;g.strokeStyle=col;g.lineWidth=lw;g.shadowColor=col;g.shadowBlur=30;g.beginPath();g.arc(mx-30,cy,rr,a0,a1);g.stroke()};
  const s0=-2.5,sw=Math.min(1,q*2.2)*2.6;arc(s0+sw*.25,s0+sw,R,34*(1-q)+4,A.crit?"#ffd24a":"#7fe4ff",.9*(1-q));arc(s0+sw*.3,s0+sw,R,10*(1-q)+2,"#ffffff",1-q);
  if(A.crit){const s1=-.6;arc(s1-sw*.9,s1-sw*.2,R*.85,26*(1-q)+3,"#ff9a3a",.8*(1-q));arc(s1-sw*.9,s1-sw*.25,R*.85,8*(1-q)+2,"#fff",1-q)}g.restore()}}
 // 被打：爪痕
 if(claws){const q=(now-claws.t0)/450;if(q>=1)claws=null;else{g.save();g.globalCompositeOperation="lighter";g.strokeStyle="#ff4a6a";g.shadowColor="#ff2040";g.shadowBlur=24;g.globalAlpha=1-q;g.lineCap="round";
  for(let i=0;i<3;i++){const L=Math.min(1,q*4);g.lineWidth=14*(1-q)+2;g.beginPath();const x0=hx+200+i*34,y0=GY-330+i*10;g.moveTo(x0,y0);g.lineTo(x0-120*L,y0+190*L);g.stroke()}g.restore()}}
 // 粒子
 g.save();g.globalCompositeOperation="lighter";fxP=fxP.filter(p=>now-p.t0<p.life);fxP.forEach(p=>{const k=(now-p.t0)/p.life,x=p.x+p.vx*k*40,y=p.y+p.vy*k*40+80*k*k;g.globalAlpha=1-k;g.strokeStyle=p.c;g.lineWidth=p.w*(1-k*.6);g.lineCap="round";g.beginPath();g.moveTo(x,y);g.lineTo(x-p.vx*3*(1-k),y-p.vy*3*(1-k));g.stroke()});
 rings=rings.filter(r=>now-r.t0<(r.big?700:420));rings.forEach(r=>{const k=(now-r.t0)/(r.big?700:420);g.globalAlpha=1-k;g.strokeStyle=r.c;g.lineWidth=(r.big?16:10)*(1-k)+1;g.shadowColor=r.c;g.shadowBlur=20;g.beginPath();g.arc(r.x,r.y,20+k*(r.big?260:150),0,7);g.stroke()});g.restore();
 partsA=partsA.filter(p=>now-p.t0<p.life);partsA.forEach(p=>{const k=(now-p.t0)/p.life;g.globalAlpha=1-k;g.fillStyle=p.c;g.beginPath();g.arc((p.x+p.vx*k*40)*KS,(p.y+p.vy*k*40+60*k*k)*KS,7,0,7);g.fill()});g.globalAlpha=1;
 // 暗角
 const v=g.createRadialGradient(CW/2,CHH*.55,CHH*.35,CW/2,CHH*.55,CW*.72);v.addColorStop(0,"#0000");v.addColorStop(1,"#000a");g.fillStyle=v;g.fillRect(-30,-30,CW+60,CHH+60);
 if(flashT&&now-flashT<160){g.fillStyle="rgba(255,250,220,"+(.35*(1-(now-flashT)/160))+")";g.fillRect(0,0,CW,CHH)}
 if(intro>0){g.fillStyle="rgba(0,0,0,"+(intro*(I.boss?.75:.4))+")";g.fillRect(-30,-30,CW+60,CHH+60)}
}
function cv2Loading(){const g=cvEl.getContext("2d");g.setTransform(1,0,0,1,0,0);g.fillStyle="#120c18";g.fillRect(0,0,CW,CHH);g.fillStyle="#f3e9d2";g.font="bold 40px sans-serif";g.textAlign="center";g.fillText("載入中…",CW/2,CHH/2)}
// ---------- 畫面繪製 ----------
let LOOP=0,cvEl=null,partsA=[];
const heroIdx=()=>grade()===4?88:99;
const ease=t=>t<0?0:t>1?1:t*t*(3-2*t);
function drawFrame(now){if(!C||!cvEl)return;if(cvEl.width>200){if(cv2Ready())drawFrame2(now);else cv2Loading();return}const g=cvEl.getContext("2d");g.imageSmoothingEnabled=false;const I=C.I,t=now;
 g.drawImage(bgOf(I.th),0,0);
 // 環境粒子
 g.fillStyle=AMB[I.th];for(let i=0;i<14;i++){const sp=.012+(i%4)*.006,x=((i*37+t*sp*(I.th===3?-.3:.5))%150+150)%150,y=I.th===3?(100-((i*23+t*sp*1.5)%100)):((i*29+t*sp*(I.th===4?.4:.2))%100);g.globalAlpha=.35+.35*Math.sin(t/300+i);g.fillRect(x-2,y,1,1)}g.globalAlpha=1;
 const A=C.anim,dt=A?now-A.t0:9999;
 const sprs=sprite(I)[0],bw=I.boss?84:62,bx0=I.boss?64:84,by0=I.boss?16:34;
 let intro=Math.max(0,1-(now-C.t0)/C.intro);
 let mx=bx0,my=by0+Math.sin(t/420)*1.6,hx=16,hy=56+Math.sin(t/520+1)*1.2,mflash=0,hflash=0,mscale=1,malpha=1,hAng=0,wAng=0;
 if(A&&A.t==="atk"){const p=dt/700;
  if(p<.38)hx+=ease(p/.38)*54;else if(p<.5)hx+=54;else hx+=54*(1-ease((p-.5)/.5));
  wAng=p<.38?-ease(p/.38)*1.4:p<.5?-1.4+ease((p-.38)/.12)*2.6:1.2*(1-ease((p-.5)/.5));
  if(p>=.38&&!A.hit){A.hit=true;hitFx(A)}
  if(p>=.38&&p<.7)mflash=Math.max(0,1-(p-.38)/.22);
  if(p>=.38&&p<.66)mx+=Math.sin((p-.38)*18)*3*(1-(p-.38)/.28);
  if(C.res==="win"&&p>=.55){const q=(p-.55)/.45;mscale=Math.max(.05,1-ease(q)*.95);malpha=1-ease(q);if(!A.die){A.die=true;coinBurst();AU.sfx("coin")}}
  if(C.res==="win"&&p>=1){malpha=0}}
 else if(A&&A.t==="hurt"){const p=dt/700;
  if(p<.35)mx-=ease(p/.35)*50;else if(p<.48)mx-=50;else mx-=50*(1-ease((p-.48)/.52));
  if(p>=.35&&!A.hit){A.hit=true;hurtFx(A)}
  if(p>=.35&&p<.7){hflash=Math.max(0,1-(p-.35)/.3);if(!A.blocked)hx-=Math.sin((p-.35)*20)*2}}
 else if(C.res==="win"&&A&&A.die){malpha=0}
 if(C.res==="win"&&(!A||A.t!=="atk")){}
 // 影子
 ell(g,hx+18,92,13,3,"#0006");ell(g,mx+bw/2,I.boss?94:92,bw*.32,3.2,"#0006");
 // 怪物
 if(malpha>0.01){g.save();g.globalAlpha=malpha;const cx=mx+bw/2,cy=my+bw/2;g.translate(cx,cy);g.scale(mscale,mscale);g.drawImage(sprs,0,0,24,24,-bw/2,-bw/2,bw,bw);
  if(mflash>0){g.globalAlpha=malpha*mflash;g.drawImage(silhouette(sprs,"#ffffff"),0,0,24,24,-bw/2,-bw/2,bw,bw)}g.restore()}
 // 英雄
 g.save();g.globalAlpha=1;const hw=36;
 const cH=icon(heroIdx(),-1,true);g.drawImage(DI,(heroIdx()%12)*16,Math.floor(heroIdx()/12)*16,16,16,hx,hy,hw,hw);
 if(hflash>0){const sil=silhouette(cH,C.anim&&C.anim.blocked?"#7ac8ff":"#ff5040");g.globalAlpha=hflash;g.drawImage(sil,0,0,16,16,hx,hy,hw,hw);g.globalAlpha=1}
 const c=CV();
 if(c.shd>=0){const si=icon(SHD[c.shd].ic,SHD[c.shd].t);g.drawImage(si,0,0,16,16,hx-9,hy+14,18,18)}
 const wi=icon(WPN[c.wpn].ic,WPN[c.wpn].t);g.translate(hx+hw-8,hy+16);g.rotate(wAng);g.drawImage(wi,0,0,16,16,-4,-22,24,24);g.restore();
 if(c.hel>=0){const hi=icon(HEL[c.hel].ic,HEL[c.hel].t);g.drawImage(hi,0,0,16,16,hx+8,hy-8,20,20)}
 // 斬擊
 if(A&&A.t==="atk"){const p=dt/700;if(p>=.38&&p<.55){const q=(p-.38)/.17;g.save();g.strokeStyle=A.crit?"#ffd24a":"#fff";g.lineWidth=3-q*2;g.globalAlpha=1-q;g.beginPath();g.moveTo(mx+8,my+6+q*8);g.lineTo(mx+bw-6,my+bw*.7+q*6);g.stroke();g.beginPath();g.moveTo(mx+bw-10,my+6);g.lineTo(mx+10,my+bw*.65);g.stroke();g.restore()}}
 // 粒子（金幣）
 partsA=partsA.filter(p=>now-p.t0<p.life);partsA.forEach(p=>{const k=(now-p.t0)/p.life;g.globalAlpha=1-k;g.fillStyle=p.c;g.fillRect(p.x+p.vx*k*40,p.y+p.vy*k*40+60*k*k,2,2)});g.globalAlpha=1;
 // Boss／開場暗幕
 if(intro>0){g.fillStyle="rgba(0,0,0,"+(intro*(I.boss?.75:.4))+")";g.fillRect(0,0,145,102)}
}
function coinBurst(){const I=C.I,now=performance.now();for(let i=0;i<16;i++)partsA.push({x:100,y:60,vx:(Math.random()-.5)*2,vy:-1-Math.random(),c:i%3?"#ffd24a":"#fff6b0",t0:now,life:900+Math.random()*400})}
function popTxt(txt,x,y,css){const w=document.getElementById("cvfx");if(!w)return;const d=document.createElement("div");d.className="pop";d.textContent=txt;d.style.cssText="left:"+x+"%;top:"+y+"%;"+(css||"");w.appendChild(d);setTimeout(()=>d.remove(),1300)}
function hitFx(A){AU.sfx(A.crit?"cvcrit":"hit");const m=C.I.boss?58:66;popTxt("-"+A.dmg+(A.crit?" 暴擊!":""),m,36,"font-size:"+(A.crit?26:21)+"px;color:"+(A.crit?"#ffe27a":"#fff"));
 if(A.weak)popTxt("弱項加成！",44,24,"font-size:14px;color:#ffd24a");if(cvEl&&cvEl.width>200)cv2Hit(A);cvPlates()}
function hurtFx(A){if(cvEl&&cvEl.width>200)cv2Hurt(A);const w=document.getElementById("cvw");if(w){w.classList.remove("cvshake");void w.offsetWidth;w.classList.add("cvshake")}
 if(A.blocked){popTxt("擋住了！",24,38,"font-size:20px;color:#9fdcff")}else{popTxt("-1 ❤️",24,38,"font-size:20px;color:#ff8a7a");const r=document.getElementById("cvred");if(r){r.classList.remove("on");void r.offsetWidth;r.classList.add("on")}}cvPlates()}
function loop(now){if(screen!=="cvfight"||!C){LOOP=0;return}drawFrame(now);LOOP=requestAnimationFrame(loop)}
function hearts(n,m){return"❤️".repeat(n)+"🖤".repeat(Math.max(0,m-n))}
function cvPlates(){const I=C.I,mp=document.getElementById("cvmp"),hp=document.getElementById("cvhp"),cb=document.getElementById("cvcb");
 if(mp)mp.innerHTML="<b>"+esc(I.name)+"</b>"+(I.boss?" 👑":"")+'<div class="cvbar"><i style="width:'+Math.max(0,C.hp/I.hp*100)+'%"></i></div><span style="font-size:11px;opacity:.8">HP '+Math.max(0,C.hp)+" / "+I.hp+"</span>";
 if(hp)hp.innerHTML="<b>"+esc(cur().name)+"</b><br>"+hearts(C.hearts,C.maxH);
 if(cb)cb.innerHTML=C.combo>=2?"🔥 連擊 ×"+C.combo:"";
 const d=document.getElementById("cvdots");if(d){let h="";const n=C.rq;for(let i=0;i<n;i++)h+='<i class="'+(i<C.qi?"on":i===C.qi&&C.phase==="ask"?"cur":(i===C.qi?"on":""))+'"></i>';d.innerHTML=h}}
function qPanel(){if(!C)return"";const q=curQ(),pc=CV().pot,fb=C.fb;let h="";
 if(C.phase==="ask"){C.weakMap=C.weakMap||{};if(C.weakMap[q.id]==null)C.weakMap[q.id]=isWeak(q);
  h+='<div class="cvq"><div class="cvqh">'+(C.rescue?"🆘 救援題！答對就能回復一半愛心繼續戰鬥":"")+(C.weakMap[q.id]&&!C.rescue?'<span class="cvtag">弱項題 傷害加成</span>':"")+"</div><b>"+esc(q.q)+'</b><div class="choices one">'+q.opts.map((o,i)=>'<button onclick="cvPick('+i+')">'+esc(o.t)+"</button>").join("")+"</div>";
  if(!C.rescue)h+='<div class="row" style="margin-top:8px;gap:8px"><button '+((!pc.h||C.healUsed||C.hearts>=C.maxH)?"disabled":"")+' onclick="cvPotion(\'h\')" style="min-height:42px;font-size:14px">🧪 治療 ×'+pc.h+'</button><button '+((!pc.f||C.focus)?"disabled":"")+' onclick="cvPotion(\'f\')" style="min-height:42px;font-size:14px">🎯 專注 ×'+pc.f+(C.focus?"（已使用）":"")+"</button></div>";
  return h+"</div>"}
 const ok=fb.ok;h+='<div class="cvq"><b>'+esc(q.q)+'</b><div class="choices one">'+q.opts.map((o,i)=>'<button disabled class="'+(o.ok?"cvok":i===fb.pick?"cvno":"")+'">'+(o.ok?"✔ ":i===fb.pick?"✘ ":"")+esc(o.t)+"</button>").join("")+"</div>";
 let msg=ok?"✔ 答對！"+(fb.dmg?" 造成 "+fb.dmg+" 傷害"+(fb.crit?"（暴擊）":"")+(fb.weak?"，弱項加成":"")+(fb.combo>=2?"，連擊 ×"+fb.combo:""):(fb.rescued?" 愛心回復了！":"")):"✘ 答錯了"+(fb.blocked?"，但盾牌擋住了攻擊！":fb.lost?"，戰鬥結束":"，被怪物打到 -1 ❤️");
 h+='<div class="fb '+(ok?"ok":"no")+'" style="margin-top:8px"><div><b>'+msg+'</b><div style="margin-top:4px">'+esc(q.ex)+"</div>"+(ok?"":'<div class="sub" style="margin-top:4px">這題已加入弱項，之後會常出現。</div>')+"</div></div>";
 const last=C.res;h+='<button class="main" style="margin-top:10px" onclick="cvNext()">'+(last==="win"?"🎉 打倒怪物！":last==="fail"?"題目用完了…":last==="lose"?"結算":C.needRescue?"出現救援題 ▶":"下一題 ▶")+'</button><div style="text-align:center;margin-top:8px">'+(C.flagged&&C.flagged[C.rescue?"r":C.qi]?'<span class="sub">已標記，請家長檢查這題</span>':'<button class="link" onclick="cvFlag()">這題怪怪的</button>')+"</div></div>";return h}
function cvPaint(){const q=document.getElementById("cvqw");if(q)q.innerHTML=qPanel();cvPlates();if(cvEl&&!LOOP)LOOP=requestAnimationFrame(loop)}
window.cvAfter=function(){if(screen!=="cvfight"){LOOP&&cancelAnimationFrame(LOOP);LOOP=0;cvEl=null;return}
 cvEl=document.getElementById("cvc");if(!C){go("cvmap");return}cvPlates();if(!LOOP)LOOP=requestAnimationFrame(loop)};
// ---------- 畫面 HTML ----------
const imgIc=(idx,t,sz)=>cv2On()&&ICM[idx]?'<img src="'+CB+ICM[idx]+'.webp" style="width:'+sz+'px;height:'+sz+'px;object-fit:contain">':'<img src="'+iconURL(idx,t)+'" style="width:'+sz+'px;height:'+sz+'px;image-rendering:pixelated">';
function equipLine(){const c=CV();return'<div class="row" style="gap:10px;flex-wrap:wrap;align-items:center">'+imgIc(WPN[c.wpn].ic,WPN[c.wpn].t,32)+"<span>"+WPN[c.wpn].n+"</span>"+(c.shd>=0?imgIc(SHD[c.shd].ic,SHD[c.shd].t,28)+"<span>"+SHD[c.shd].n+"</span>":"")+(c.hel>=0?imgIc(HEL[c.hel].ic,HEL[c.hel].t,28)+"<span>"+HEL[c.hel].n+"</span>":"")+"<span>❤️ "+maxHearts()+"</span><span>🧪 ×"+c.pot.h+"　🎯 ×"+c.pot.f+"</span></div>"}
const unitName=()=>{const u=CV().unit;if(u==="all"||u==="weak")return u==="all"?"全部混合":"只打弱項";const ns=msIds(u).map(i=>(units().find(x=>x.id===i)||{}).name).filter(Boolean);return ns.length?ns.join("、"):"全部混合"};
V.cvmap=function(){cv2Load();const c=CV(),us=units();let h='<h1>🕳️ 自然洞穴</h1><p class="sub">答對攻擊怪物，答錯會被反擊。打贏就能往下一層！</p>';
 h+='<div class="panel">'+equipLine()+'<div class="row" style="margin-top:10px;gap:10px"><span class=\"chip\">🏅 獎章 '+c.medals+" / 5</span><span class=\"sub\">裝備請到下方「商城」購買</span></div></div>";
 h+=msPick({cur:c.unit,fn:"cvUnit",modes:[{id:"all",n:"全部混合",sub:"全部範圍一起練"},{id:"weak",n:"只打弱項",sub:"目前有 "+weakCount()+" 題"}],units:us.map(u=>{const s=S.ustat[u.id];return{id:u.id,n:u.name,sub:s&&s.a?"正確率 "+Math.round(s.c/s.a*100)+"%":"還沒練習"}})});
 h+="<h2>選一層挑戰</h2>";
 TH.forEach((t,ti)=>{const first=ti*6+1,unlocked=c.best+1>=first,done=c.best>=first+5;
  h+='<div class="panel" style="border-color:'+(unlocked?t.c:"var(--edge)")+';'+(unlocked?"":"opacity:.55")+'"><div class="row"><b>第 '+(ti+1)+" 關　"+t.n+"</b><span>"+(done?"🏅":unlocked?"":"🔒")+'</span></div><div class="sub" style="margin:2px 0 8px">'+t.d+'</div><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px">';
  for(let k=0;k<6;k++){const f=first+k,I=info(f),ok=f<=c.best,can=f<=c.best+1;h+='<button '+(can?"":"disabled")+' onclick="cvStart('+f+')" style="min-height:58px;padding:0 4px;font-size:13px;'+(f===c.best+1?"outline:3px solid "+t.c+";":"")+'">'+(cv2On()?'<img src="'+CB+"m"+ti+"-"+k+'.webp" style="height:'+(I.boss?40:32)+'px;max-width:90%;object-fit:contain;display:block;margin:4px auto 0;'+(can?"":"filter:brightness(0);opacity:.45")+'">':"")+(I.boss?"👑 ":"")+"<span>"+(ok?"✔ ":can?"":"🔒 ")+"第"+f+"層</span><br><span style=\"font-weight:500;font-size:11px\">"+esc(I.name)+"</span></button>"}
  h+="</div></div>"});
 return h+nav()};
window.cvShopHTML=function(cat){cat=cat||"w";const c=CV(),rt=reached();let own=0,tot=0;let rows="";
 const row=(ic,t,nm,st,btn,isOwn)=>{tot++;if(isOwn)own++;rows+='<div class="panel item"><span class="eic">'+imgIc(ic,t,44)+'</span><div class="t"><b>'+nm+'</b> <span style="font-size:11px;background:'+QC[t]+';color:#1a1220;border-radius:6px;padding:1px 6px;font-weight:900;white-space:nowrap;display:inline-block">'+QN[t]+'</span><div class="sub">'+st+"</div></div>"+btn+"</div>"};
 const bt=(isOwn,cost,req,kind,i,next)=>isOwn?'<span class="chip">已購買</span>':!next?'<span class="chip" style="white-space:nowrap">先買前一件</span>':rt<req?'<span class="chip" style="white-space:nowrap">🔒 洞穴第'+req+"關</span>":'<button '+(S.coins<cost?"disabled":"")+' onclick="cvBuy(\''+kind+"',"+i+')"><i class="coin"></i>'+cost+"</button>";
 if(cat==="w")WPN.forEach((w,i)=>{if(i===0)return;row(w.ic,w.t,"武器："+w.n,w.st,bt(c.wpn>=i,w.cost,w.req,"w",i,c.wpn+1===i),c.wpn>=i)});
 if(cat==="s")SHD.forEach((w,i)=>row(w.ic,w.t,"盾牌："+w.n,w.st,bt(c.shd>=i,w.cost,w.req,"s",i,c.shd+1===i),c.shd>=i));
 if(cat==="e")HEL.forEach((w,i)=>row(w.ic,w.t,"頭盔："+w.n,w.st,bt(c.hel>=i,w.cost,w.req,"e",i,c.hel+1===i),c.hel>=i));
 if(cat==="p")POT.forEach((w,i)=>{const n=c.pot[w.id]||0;tot++;rows+='<div class="panel item"><span class="eic">'+imgIc(w.ic,-1,44)+'</span><div class="t"><b>藥水：'+w.n+'</b><div class="sub">'+w.st+"（有 "+n+" 瓶，最多 5）</div></div>"+(n>=5?'<span class="chip">滿了</span>':'<button '+(S.coins<w.cost?"disabled":"")+' onclick="cvBuy(\'p\','+i+')"><i class="coin"></i>'+w.cost+"</button>")+"</div>"});
 return rows};
window.cvShopCount=function(){const c=CV();return[(c.wpn||0)+c.shd+1+c.hel+1,WPN.length-1+SHD.length+HEL.length]};
V.cvshop=function(){go("tech");return""};
V.cvfight=function(){if(!C)return"";const I=C.I;cv2Load();
 return'<div class="row" style="margin-bottom:8px;gap:8px"><span class="chip" style="white-space:nowrap">地下 '+I.f+" 層</span><div id=\"cvdots\" class=\"cvdots\"></div><button class=\"link cvsnd\" onclick=\"cvSnd()\" style=\"font-size:20px\">"+AU.icon()+"</button><button class=\"link\" onclick=\"ask('要離開這場戰鬥嗎？進度不會保留。',cvQuit)\">離開</button></div>"+
 (cv2On()?'<div id="cvw" class="cvwrap cv2"><canvas id="cvc" width="1024" height="720"></canvas>':'<div id="cvw" class="cvwrap"><canvas id="cvc" width="145" height="102"></canvas>')+'<div id="cvmp" class="cvp" style="right:6px;top:6px;width:44%"></div><div id="cvhp" class="cvp" style="left:6px;bottom:6px"></div><div id="cvcb" class="cvcb"></div><div id="cvred" class="cvred"></div><div id="cvfx"></div>'+(I.boss?'<div class="cvboss">BOSS!</div>':"")+'</div><div id="cvqw" style="margin-top:12px">'+qPanel()+"</div>"};
V.cvres=function(){if(!C)return"";const I=C.I,r=C.res,win=r==="win";let h='<div style="text-align:right"><button class="link cvsnd" onclick="cvSnd()" style="font-size:20px">'+AU.icon()+'</button></div><h1>'+(win?"🎉 過關！":r==="fail"?"💨 怪物逃走了":"😵 撤退")+"</h1>";
 h+='<div class="panel"><div class="row"><b>地下 '+I.f+" 層・"+esc(I.name)+"</b></div><div class=\"sub\" style=\"margin-top:6px\">答對 "+C.hits+" 題　最高連擊 "+C.best+"　造成傷害 "+C.dmgSum+"</div><div style=\"margin-top:8px\"><b>🪙 +"+C.coins+" 金幣</b>"+(C.note?" <span class=\"sub\">"+C.note+"</span>":"")+"</div>"+(C.medal?'<div style="margin-top:8px"><b>🏅 獲得獎章！</b>第 '+(I.th+1)+" 關通關</div>":"")+(win&&C.newBest&&!C.medal?'<div class="sub" style="margin-top:6px">新的一層解鎖了！</div>':"")+"</div>";
 if(C.miss.length){h+='<div class="panel"><b>這場答錯的題目</b>'+C.miss.map(q=>'<div style="margin-top:8px"><div>'+esc(q.q)+'</div><div class="sub">答案：'+esc(q.o[q.a])+"　"+esc(q.ex)+"</div></div>").join("")+'<div class="sub" style="margin-top:8px">這些題目已加入弱項。</div></div>'}
 h+=(win&&I.f<NF?'<button class="main" onclick="cvStart('+(I.f+1)+')">⚔️ 下一層</button>':"")+'<button class="main" style="margin-top:10px;background:var(--btn)" onclick="cvStart('+I.f+')">🔁 再戰這一層</button><button class="main" style="margin-top:10px;background:var(--btn)" onclick="go(\'cvmap\')">回洞穴地圖</button>';return h};
// ---------- 樣式與音效 ----------
const st=document.createElement("style");st.textContent=".cv2 canvas{image-rendering:auto!important}.cv2 #cvhp{bottom:auto!important;top:6px}.cv2 .cvcb{top:auto;bottom:8px}.cvwrap{position:relative;border:3px solid var(--edge);border-radius:8px;box-shadow:0 4px 0 var(--edge);overflow:hidden;background:#000}.cvwrap canvas{display:block;width:100%;image-rendering:pixelated}.cvp{position:absolute;background:#120c18e6;color:#f3e9d2;border:2px solid #5b4670;border-radius:8px;padding:3px 8px;font-size:12px;line-height:1.4;font-weight:700}.cvbar{height:9px;border-radius:5px;background:#3b2a3f;overflow:hidden;border:1px solid #000;margin:3px 0}.cvbar i{display:block;height:100%;background:linear-gradient(#ff7a6a,#c93b2e);transition:width .4s}.cvcb{position:absolute;left:8px;top:8px;font-weight:900;font-size:13px;color:#fff}.cvcb:not(:empty){background:#c2410ce6;border:2px solid #ffb44a;border-radius:16px;padding:2px 10px}.cvred{position:absolute;inset:0;background:#ff0000;opacity:0;pointer-events:none}.cvred.on{animation:cvr .5s}@keyframes cvr{0%{opacity:.35}100%{opacity:0}}.cvshake{animation:cvs .45s}@keyframes cvs{0%,100%{transform:none}20%{transform:translate(-5px,2px)}40%{transform:translate(5px,-2px)}60%{transform:translate(-3px,1px)}80%{transform:translate(3px,-1px)}}.cvboss{position:absolute;left:0;right:0;top:36%;text-align:center;font-size:44px;font-weight:900;color:#ff4a3a;letter-spacing:6px;text-shadow:0 0 14px #f00,0 3px 0 #000;animation:cvb 1.4s forwards;pointer-events:none}@keyframes cvb{0%{opacity:0;transform:scale(2)}25%{opacity:1;transform:scale(1)}80%{opacity:1}100%{opacity:0}}.cvdots{display:flex;gap:3px;flex:1}.cvdots i{flex:1;height:8px;border-radius:4px;background:var(--btn);border:2px solid var(--edge)}.cvdots i.on{background:var(--go)}.cvdots i.cur{background:#e8a93a}.cvq b{display:block;font-size:17px;line-height:1.5;margin-bottom:8px}.cvqh{font-size:13px;margin-bottom:4px;font-weight:900;color:var(--bad)}.cvtag{background:#e8a93a;color:#2b1c05;border-radius:6px;padding:1px 8px;font-size:12px}.choices button.cvok{background:var(--okbg);opacity:1}.choices button.cvno{background:var(--badbg);opacity:1}.choices button:disabled{opacity:.9}";document.head.appendChild(st);
const _sfx=AU.sfx.bind(AU);
const CVS=["hit","hurt","boss","cvok","cvno","cvblock","cvheal","cvwin","cvlose","cvcrit"];
AU.sfx=function(n){if(CVS.indexOf(n)>=0){if(this.st.m<1||!this.init()||this.ctx.state!=="running")return;const t=this.ctx.currentTime+.01,m=this.f.bind(this),T=(a,b,c,d,e,f)=>this.tone(a,b,c,d,e,f);
  if(n==="hit"){T(m(64),t,.08,"square",.2,40);T(m(52),t+.06,.14,"sawtooth",.16,30)}
  else if(n==="cvcrit"){T(m(88),t,.1,"square",.2,m(60));T(m(64),t+.05,.12,"sawtooth",.2,40);T(m(95),t+.1,.25,"triangle",.14)}
  else if(n==="cvok"){T(1200,t,.12,"sawtooth",.1,200);T(m(60),t+.1,.1,"square",.14,m(48))}
  else if(n==="hurt"||n==="cvno"){T(110,t,.24,"sawtooth",.2,50);T(70,t+.05,.2,"square",.14,40)}
  else if(n==="cvblock"){T(m(76),t,.06,"square",.18);T(m(83),t+.05,.18,"triangle",.16)}
  else if(n==="cvheal"){[67,71,74,79].forEach((x,i)=>T(m(x),t+i*.07,.2,"sine",.16))}
  else if(n==="cvwin"){[60,64,67,72,67,72,76,79].forEach((x,i)=>T(m(x),t+i*.1,i===7?.6:.12,"square",.13));[48,55].forEach((x,i)=>T(m(x),t+i*.4,.4,"triangle",.12))}
  else if(n==="cvlose"){[67,64,60,55].forEach((x,i)=>T(m(x),t+i*.16,.3,"sawtooth",.1))}
  else if(n==="boss"){[45,45,43,40].forEach((x,i)=>T(m(x),t+i*.18,.3,"sawtooth",.18))}return}
 _sfx(n)};
AU.TH.cave={bpm:76,mel:[69,0,72,0,76,0,72,0, 67,0,71,0,74,0,71,0, 65,0,69,0,72,0,69,0, 64,0,68,0,71,0,68,0],bass:[45,0,0,0,52,0,0,0, 43,0,0,0,50,0,0,0, 41,0,0,0,48,0,0,0, 40,0,0,0,47,0,0,0],mt:"triangle",mv:.08,bt:"sine",bv:.09,md:.5,bd:.6};
AU.TH.fight={bpm:104,mel:[69,0,72,0,71,0,69,0, 67,0,0,0,69,0,72,0, 74,0,72,0,71,0,67,0, 69,0,0,0,0,0,0,0],bass:[45,0,52,0,45,0,52,0, 43,0,50,0,43,0,50,0, 41,0,48,0,41,0,48,0, 40,0,47,0,40,0,47,0],mt:"triangle",mv:.075,bt:"sine",bv:.08,md:.3,bd:.28};
AU.TH.boss={bpm:92,mel:[74,0,0,77,0,76,74,0, 72,0,0,76,0,74,72,0, 70,0,0,74,0,72,70,0, 69,0,72,0,69,0,0,0],bass:[38,0,0,0,45,0,0,0, 36,0,0,0,43,0,0,0, 34,0,0,0,41,0,0,0, 33,0,0,0,40,0,0,0],mt:"triangle",mv:.08,bt:"sine",bv:.1,md:.38,bd:.6};
// 遊戲選單的洞穴小圖（新畫面）
if(typeof Scene!=="undefined"){const oTN=Scene.th_nature;Scene.th_nature=function(T){
 if(cv2On()){cv2Load();if(cv2Ok){const c=ctx.canvas,w=480,h=216;if(c.width!==w){c.width=w;c.height=h;c.style.imageRendering="auto"}
  const g=c.getContext("2d");g.setTransform(1,0,0,1,0,0);g.imageSmoothingEnabled=true;const best=(S.cave&&S.cave.best)||0,th=Math.min(4,Math.floor(best/6)),bg=CVI["bg"+th],bh=w*bg.height/bg.width;
  g.drawImage(bg,0,-(bh-h)*.62,w,bh);
  const m=CVI["m"+th+"-5"],ms=Math.min(150/m.height,190/m.width),mw=m.width*ms,mh=m.height*ms;g.fillStyle="#0007";g.beginPath();g.ellipse(372,206,mw*.34,7,0,0,7);g.fill();g.drawImage(m,372-mw/2,206-mh+Math.sin(T*2.2)*3,mw,mh);
  const hk=grade()===4?"hero-boy":"hero-girl",hi=CVI[hk],H0=HERO[grade()===4?"boy":"girl"],hs=170/hi.height,lx=Math.max(0,Math.sin(T*1.6))*18;
  g.beginPath();g.ellipse(48+lx+hi.width*hs/2,206,40,7,0,0,7);g.fill();g.drawImage(hi,48+lx,206-170,hi.width*hs,170);
  const c0=CV(),wi=CVI[ICM[WPN[c0.wpn].ic]],ws=74/wi.height;g.save();g.translate(48+lx+H0.f[0]*hs,206-170+H0.f[1]*hs);g.rotate(Math.sin(T*1.6)>0?Math.sin(T*1.6)*.6:0);g.drawImage(wi,-wi.width*ws*.17,-74*.82,wi.width*ws,74);g.restore();
  const ph=(T*1.6/(2*Math.PI))%1;if(ph>.12&&ph<.32){const q=(ph-.12)/.2;g.save();g.globalCompositeOperation="lighter";g.globalAlpha=1-q;g.strokeStyle="#bff2ff";g.shadowColor="#7fe4ff";g.shadowBlur=14;g.lineWidth=9*(1-q)+2;g.beginPath();g.arc(352,206-mh/2,mh*.55,-2.5+q*.5,-2.5+Math.min(1,q*2.2)*2.6);g.stroke();g.restore()}
  return}}
 return oTN.apply(this,arguments)}}
const _want=AU.want.bind(AU);AU.want=function(){if(screen==="cvfight")return cvBossNow()?"boss":"fight";if(screen==="cvmap"||screen==="cvres")return"cave";return _want()};
})();
