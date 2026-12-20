/* ===== 新英文餐廳畫面（shop2.js，家長用 Gemini 畫的世界旅人餐廳）=====
   由 build.py 接在 farm2.js 後面。SH2_LIVE=false 時只有試玩版（網址含 /preview/）用新畫面，正式版維持舊的像素小店。
   玩法完全不變：客人進門→答對上菜入座／答錯難過離開，座位數、價錢、裝飾開關都沿用舊的 S.shop、S.tech。
   圖放在 <頁面>/shop/img/*.webp。座標用背景原圖（1200×900）的像素，LAY 由 build.py 從 shop2-layout.json 填入。 */
(function(){
const SH2_LIVE=__SH2LIVE__,LAY=__SH2LAY__,B="shop/img/";
const on=()=>SH2_LIVE||location.pathname.indexOf("/preview/")>=0;
window.sh2On=on;
const IM={},NC=10;let ready=false,loading=false;
function load(){if(loading)return;loading=true;
 const L=["bg1","bg2","bg3","bg4","bg5","T1","T2","T3","T4","T5","H1","H2","H3","H4","H5","girl","boy","girl1","girl2","girl3","girl4","girl5","boy1","boy2","boy3","boy4","boy5","sign","vase"];
 for(let a=1;a<=5;a++)"abcd".split("").forEach(c=>L.push("d"+a+c)); // 每間餐廳自己的 4 樣擺飾
 for(let i=0;i<NC;i++)L.push("c"+i,"p"+i);
 let left=L.length;L.forEach(n=>{const i=new Image();i.onload=i.onerror=()=>{if(--left===0)ready=true};i.src=B+n+".webp";IM[n]=i})}
const SK=(n,L)=>{const k=n+L,i=IM[k];return i&&i.width?k:n}; // 每一級店員各自的造型
const WIN=LAY.win,CW=960,CH=Math.round(960*WIN[3]/WIN[2]);
const lv=()=>String(Math.min(5,Math.max(1,(S.shop&&S.shop.lv)||1))); // 2026-12-20 第 5 家：海底玻璃餐廳
const persp=y=>{const p=LAY.py,t=Math.max(0,Math.min(1,(y-p[0])/(p[1]-p[0])));return p[2]+(p[3]-p[2])*t};
const rnd=(a,b)=>a+Math.random()*(b-a);
// ---- 位置 ----
function tbl(L,i){const t=LAY.lv[L].tables;return t[i]||t[0]}
// 桌子、椅子、坐著的客人分開畫（shop2-layout.json 的 fur）。桌子在中間，左右各一張椅子，右邊的椅子和客人左右翻轉
const F=LAY.fur;
function tGeo(L,i){const t=tbl(L,i),p=persp(t[1]),k=F.k*p,kf=k*F.kf,kt=kf*F.kt,T=IM["T"+L],C=IM["H"+L],
 tw=(T&&T.width||250)*kt,th=(T&&T.height||250)*kt,cw=(C&&C.width||160)*kf,ch=(C&&C.height||260)*kf;
 return{t,p,k,kf,kt,tw,th,cw,ch,x0:t[0]-tw/2,y0:t[1]-th,gap:tw*.5+cw*F.gx}}
function chairPos(L,s){const g=tGeo(L,s>>1),r=s&1;return{x0:g.t[0]+(r?g.gap:-g.gap)-g.cw/2,y0:g.t[1]-g.ch+4*g.p,g,r}}
function seatPos(L,s){const c=chairPos(L,s),f=F.seat[L];return[c.x0+c.g.cw*(c.r?1-f[0]:f[0]),c.y0+c.g.ch*f[1],c.g.p,false]}
function dishPos(L,s){const g=tGeo(L,s>>1),f=F.dish[L][s&1];return[g.x0+g.tw*f[0],g.y0+g.th*f[1],g.p]}
function chair(g,L,s){const c=chairPos(L,s),im=IM["H"+L];if(!im||!im.width)return;g.save();g.translate(c.x0+(c.r?c.g.cw:0),c.y0);if(c.r)g.scale(-1,1);g.drawImage(im,0,0,c.g.cw,c.g.ch);g.restore()}
function sitter(g,o,T){const k=o.k||0,im=IM["p"+k];if(!im||!im.width)return;const sc=F.k*o.p,w=im.width*sc,h=im.height*sc,hp=F.hip[k]||[.32,.65],r=(o.seat||0)&1,by=Math.sin(T*2.4+(o.w||0))*1.2;
 g.save();g.translate(o.X,o.Y+by);if(!r)g.scale(-1,1);g.drawImage(im,-w*hp[0],-h*hp[1],w,h);g.restore()}
function servePos(L,s){const g=tGeo(L,s>>1);return[g.t[0]+(s&1?.22:-.22)*g.tw,g.t[1]+16*g.p]}
// ---- 店員 ----
const girl={x:0,y:0,st:"idle",dir:1,L:"",job:null,t:0},boy={wave:0};
let jobs=[],parts=[],lastT=0,lastK=-1,lastWait=null;
function pop(x,y,txt){const st=$("#stage");if(!st)return;const d=document.createElement("div");d.className="pop";d.textContent=txt;
 d.style.left=(x-WIN[0])/WIN[2]*100+"%";d.style.top=(y-WIN[1])/WIN[3]*100+"%";st.appendChild(d);setTimeout(()=>d.remove(),1300)}
function burst(x,y,cs,n,star){const T=performance.now()/1000;for(let i=0;i<n;i++){const a=rnd(0,6.28),v=rnd(80,240);parts.push({x:x+rnd(-30,30),y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-220,g:420,t0:T,life:rnd(.6,1.1),c:cs[i%cs.length],r:rnd(6,10),star})}}
function hearts(x,y){const T=performance.now()/1000;for(let i=0;i<3;i++)parts.push({x:x+rnd(-25,25),y,vx:rnd(-20,20),vy:-rnd(70,110),g:0,t0:T+i*.15,life:1.2,txt:"💕",r:30})}
// ---- 接手 Scene 的客人邏輯（只在新畫面時）----
const oC=Scene.customer,oSv=Scene.serve,oR=Scene.resetCrowd;
Scene.customer=function(){oC.apply(this,arguments);const c=this.cust;if(!c)return;
 let k;do{k=Math.floor(Math.random()*NC)}while(k===lastK&&NC>1);lastK=k;c.k=k;c.X=null};
Scene.resetCrowd=function(){oR.apply(this,arguments);jobs=[];girl.L="";parts=[]};
Scene.serve=function(ok,dish,price){
 if(!(on()&&ready))return oSv.apply(this,arguments);
 const c=this.cust;if(!c)return;const L=lv();place(c,L);
 if(!ok){c.st="out";c.ok=false;this.crowd.push(c);this.cust=null;pop(c.X,c.Y-LAY.chH*persp(c.Y),"😢");return}
 const n=SEATN[S.shop.lv-1],used=this.crowd.filter(o=>o.seat!==undefined&&o.st!=="out").map(o=>o.seat);
 let seat=-1;for(let k=0;k<n;k++)if(used.indexOf(k)<0){seat=k;break}
 if(seat<0){const o=this.crowd.find(o=>o.st==="sit");if(o){o.st="out";o.ok=true;seat=o.seat;o.seat=undefined}else seat=0}
 c.seat=seat;c.dish=dish;c.st="toSeat";c.ok=true;c.served=false;this.crowd.push(c);this.cust=null;
 const h=LAY.chH*persp(c.Y);pop(c.X,c.Y-h,"+"+price);burst(c.X,c.Y-h*.6,["#ffd24a","#ff9ad5","#9be7ff"],12,1)};
function place(c,L){if(c.X==null){const e=LAY.lv[L].enter;c.X=e[0];c.Y=e[1];c.a=L==="1"?1:0;c.dir=-1;c.w=rnd(0,9)}}
// ---- 每格更新 ----
function walk(o,tx,ty,v,dt){const dx=tx-o.X,dy=ty-o.Y,d=Math.hypot(dx,dy);if(d<=v*dt){o.X=tx;o.Y=ty;return true}
 o.X+=dx/d*v*dt;o.Y+=dy/d*v*dt;if(Math.abs(dx)>1)o.dir=dx<0?-1:1;return false}
function update(L,dt,T){
 const V=LAY.lv[L],Sc=Scene,c=Sc.cust;
 if(girl.L!==L){girl.L=L;girl.x=V.girl[0];girl.y=V.girl[1];girl.st="idle";girl.job=null;jobs=[]}
 if(c){place(c,L);if(c.a<1)c.a=Math.min(1,c.a+dt*2.5);
  if(c.st==="in"){if(walk(c,V.wait[0],V.wait[1],300,dt)){c.st="wait";c.dir=-1}}
  if(c.st==="wait"&&lastWait!==c){lastWait=c;boy.wave=1.6}}
 Sc.crowd.forEach(o=>{place(o,L);
  if(o.st==="toSeat"){const p=seatPos(L,o.seat),fy=p[1]+LAY.chH*p[2]*.3;if(walk(o,p[0],fy,320,dt)){o.st="sit";o.X=p[0];o.Y=p[1];o.p=p[2];o.dir=(o.seat&1)?-1:1;jobs.push(o)}}
  else if(o.st==="out"){const e=V.exit;if(walk(o,e[0],e[1],o.ok?300:170,dt)){if(L==="1")o.gone=true;else{o.a-=dt*3;if(o.a<=0)o.gone=true}}}});
 Sc.crowd=Sc.crowd.filter(o=>!o.gone);
 // 姊姊端盤子
 if(girl.st==="idle"){jobs=jobs.filter(o=>o.st==="sit"&&!o.served);if(jobs.length){girl.job=jobs.shift();girl.st="go"}}
 if(girl.st==="go"){const o=girl.job;if(!o||o.st!=="sit"){girl.st="back";girl.job=null}
  else{const p=servePos(L,o.seat),g={X:girl.x,Y:girl.y,dir:girl.dir};const done=walk(g,p[0],p[1],360,dt);girl.x=g.X;girl.y=g.Y;girl.dir=g.dir;
   if(done){o.served=true;girl.st="put";girl.t=0;girl.dir=p[0]>tbl(L,o.seat>>1)[0]?-1:1;const d=dishPos(L,o.seat);burst(d[0],d[1],["#fff6b0","#ffd24a"],8,1);hearts(o.X,o.Y-LAY.chH*o.p*.6)}}}
 else if(girl.st==="put"){girl.t+=dt;if(girl.t>.45){girl.st="back";girl.job=null}}
 else if(girl.st==="back"){const g={X:girl.x,Y:girl.y,dir:girl.dir};if(walk(g,V.girl[0],V.girl[1],360,dt)){girl.st="idle";g.dir=1}girl.x=g.X;girl.y=g.Y;girl.dir=g.dir}
 if(boy.wave>0)boy.wave-=dt;
 parts=parts.filter(p=>T-p.t0<p.life)}
// ---- 畫圖（g 已經換算成背景原圖座標）----
function spr(g,n,x,y,s,flip,rot,alpha){const im=IM[n];if(!im||!im.width)return;const w=im.width*s,h=im.height*s;
 g.save();g.translate(x,y);if(rot)g.rotate(rot);if(flip)g.scale(-1,1);if(alpha!=null)g.globalAlpha=Math.max(0,Math.min(1,alpha));g.drawImage(im,-w/2,-h,w,h);g.restore()}
const sprH=(g,n,x,y,h,flip,rot,alpha)=>{const im=IM[n];if(im&&im.height)spr(g,n,x,y,h/im.height,flip,rot,alpha)};
function emoji(g,e,x,y,sz){g.font=Math.round(sz)+"px 'Apple Color Emoji','Segoe UI Emoji','Noto Color Emoji',sans-serif";g.textAlign="center";g.textBaseline="middle";g.fillText(e,x,y)}
function shadow(g,x,y,w){g.fillStyle="rgba(50,30,20,.22)";g.beginPath();g.ellipse(x,y,w,w*.22,0,0,7);g.fill()}
function bubble(g,x,y,e,vip,T){const r=44,by=y+Math.sin(T*3)*4;g.save();g.fillStyle=vip?"#fff4c2":"#fff";g.strokeStyle="#3B2A2D";g.lineWidth=5;
 g.beginPath();g.arc(x,by,r,0,7);g.fill();g.stroke();g.beginPath();g.arc(x-24,by+r+10,9,0,7);g.fill();g.stroke();g.beginPath();g.arc(x-36,by+r+28,5,0,7);g.fill();g.stroke();g.restore();emoji(g,e,x,by+3,52)}
function person(g,o,T,L,full){
 const p=persp(o.Y),h=LAY.chH*p,mv=full&&(o.st==="in"||o.st==="toSeat"||o.st==="out");
 let by=mv?-Math.abs(Math.sin(T*9+o.w))*14:Math.sin(T*2.4+o.w)*2,rot=mv?Math.sin(T*9+o.w)*.05:0;
 if(o.st==="out"&&!o.ok){rot=Math.sin(T*5+o.w)*.03;by=Math.sin(T*5)*2}
 if(o.st==="out"&&o.ok)by=-Math.abs(Math.sin(T*10+o.w))*22;
 if(o.st!=="sit")shadow(g,o.X,o.Y,h*.22);
 const vip=full&&o===Scene.cust&&curVip();
 if(vip){g.save();g.globalAlpha=.35+.15*Math.sin(T*4);const gr=g.createRadialGradient(o.X,o.Y-h*.5,10,o.X,o.Y-h*.5,h*.7);gr.addColorStop(0,"#ffe680");gr.addColorStop(1,"rgba(255,230,128,0)");g.fillStyle=gr;g.fillRect(o.X-h,o.Y-h*1.3,h*2,h*1.4);g.restore()}
 sprH(g,"c"+(o.k||0),o.X,o.Y+by,h,o.dir>0,rot,o.a==null?1:o.a);
 if(o.st==="out"&&!o.ok&&full)emoji(g,"💧",o.X+h*.18,o.Y-h*.88+((T*40)%20),h*.13);
 if(vip){emoji(g,"👑",o.X,o.Y-h-18+by+Math.sin(T*3)*4,h*.24);for(let i=0;i<3;i++){const a=T*2+i*2.1;emoji(g,"✨",o.X+Math.cos(a)*h*.45,o.Y-h*.55+Math.sin(a)*h*.4,h*.1)}}
 if(full&&o===Scene.cust&&o.st==="wait"){const it=curItem();if(it&&it.dish&&!(typeof Q!=="undefined"&&Q.done))bubble(g,o.X+h*.42,o.Y-h-40,it.dish.e,vip,T)}}
function curItem(){try{return typeof Q!=="undefined"&&Q&&Q.subj==="en"?Q.item:null}catch(e){return null}}
function curVip(){const it=curItem();return!!(it&&it.vip)}
function scene(g,L,T,full){
 const V=LAY.lv[L],t=S.tech||{},items=[],n=SEATN[S.shop.lv-1]>>1,fake=[];
 if(!full)for(let s=0;s<n*2;s++){const p=seatPos(L,s);fake.push({X:p[0],Y:p[1],p:p[2],k:(s*3+1)%NC,st:"sit",seat:s,w:s,dir:s&1?-1:1,served:true,dish:{e:["🍔","🍰","🍜","🍕","🥗","🍣","🍦","🥛","🍝","🍩"][s%10]}})}
 g.drawImage(IM["bg"+L],0,0,1200,900);
 // 招牌：原本的吊掛木招牌，上面寫這間店的英文店名（LAY.name，| 換行）
 if(t.sign&&V.sign){const d=V.sign;items.push([0,()=>{const im=IM.sign;spr(g,"sign",d[0],d[1],d[2],!!d[3],Math.sin(T*1.2)*.02);if(!im||!im.width)return;
  const w=im.width*d[2],h=im.height*d[2],ln=String((LAY.name||{})[L]||"Welcome!").split("|"),lh=h*.17;g.save();g.fillStyle="#4a2a14";g.textAlign="center";g.textBaseline="middle";
  ln.forEach((s2,i)=>{let z=Math.round(lh);do{g.font="900 "+z+"px 'Comic Sans MS','Chalkboard SE',sans-serif";z--}while(z>8&&g.measureText(s2).width>w*.62);g.fillText(s2,d[0]+(d[3]?-1:1)*w*.08,d[1]-h*.34+(i-(ln.length-1)/2)*lh*1.05)});g.restore()}])}
 // 每間餐廳自己的 4 樣擺飾（LAY.lv[L].deco = {id:[x,底y,縮放,掛牆]}），只畫這一級、而且買過的
 const DC=V.deco||{};Object.keys(DC).forEach(id=>{if(!t[id])return;const d=DC[id],x=d[0],y=d[1],sc=d[2],im=IM[id];
  items.push([d[3]?0:y,()=>{if(!im||!im.width)return;const w=im.width*sc,h=im.height*sc;
   if(id==="d1a"){spr(g,id,x,y,sc);[.23,.38,.54,.7,.86].forEach((fx,i)=>{const bx=x-w/2+w*fx,byy=y-h+h*.37;g.save();g.globalAlpha=.3+.18*Math.sin(T*4+i*1.7);
     const gr=g.createRadialGradient(bx,byy,2,bx,byy,h*.22);gr.addColorStop(0,"#fff6b0");gr.addColorStop(1,"rgba(255,246,176,0)");g.fillStyle=gr;g.fillRect(bx-h*.22,byy-h*.22,h*.44,h*.44);g.restore()})}
   else if(id==="d1d"){spr(g,id,x,y,sc);const x0=x-w/2,y0=y-h;g.save();g.fillStyle="#f5f5eb";g.textAlign="center";g.textBaseline="middle";g.font="900 "+Math.round(h*.12)+"px 'Comic Sans MS','Chalkboard SE',sans-serif";g.fillText("MENU",x0+w*.42,y0+h*.24);g.restore();
     const it=curItem(),es=[(it&&it.dish&&it.dish.e)||"🍔","🍰","🍜"];es.forEach((e,i)=>emoji(g,e,x0+w*(.27+.15*i),y0+h*.45,h*.1))}
   else if(id==="d2c")spr(g,id,x,y+Math.sin(T*1.5)*2,sc,false,Math.sin(T*1.1)*.01);
   else if(id==="d3a")spr(g,id,x,y,sc,false,Math.sin(T*1.3)*.015);
   else if(id==="d3d")spr(g,id,x,y,sc,false,Math.max(0,Math.sin(T*2.2))*.06);
   else if(id==="d5b"){spr(g,id,x,y,sc);const bx=x+w*.02,byy=y-h*.42;g.save();g.globalAlpha=.35+.25*Math.sin(T*3);const gr=g.createRadialGradient(bx,byy,2,bx,byy,h*.45);gr.addColorStop(0,"#fffbe0");gr.addColorStop(1,"rgba(255,251,224,0)");g.fillStyle=gr;g.fillRect(bx-h*.45,byy-h*.45,h*.9,h*.9);g.restore()}
   else if(id==="d5d")spr(g,id,x,y+Math.sin(T*1.4)*1.5,sc,false,Math.sin(T*1.2)*.02);
   else if(id==="d4a"){spr(g,id,x,y,sc);[0,1,2].forEach(k=>{const p=((T*.6+k/3)%1);g.globalAlpha=1-p;emoji(g,k%2?"♪":"♫",x+w*.1+Math.sin(T*2+k)*12+p*15,y-h*.8-p*80,26);g.globalAlpha=1})}
   else spr(g,id,x,y,sc)}])});
 // 桌子 → 左右椅子 → 坐著的客人 → 盤子（照試畫合成圖的順序）
 for(let i=0;i<n;i++){const tp=tbl(L,i),p=persp(tp[1]);items.push([tp[1],()=>{
  const sit=full?Scene.crowd.filter(o=>o.st==="sit"&&(o.seat>>1)===i):fake.filter(o=>(o.seat>>1)===i),G=tGeo(L,i);
  const im=IM["T"+L];if(im&&im.width)g.drawImage(im,G.x0,G.y0,G.tw,G.th);
  if(t.tables){const d=dishPos(L,i*2),d2=dishPos(L,i*2+1);spr(g,"vase",(d[0]+d2[0])/2,(d[1]+d2[1])/2-4*p,.24*p)}
  chair(g,L,i*2);chair(g,L,i*2+1);
  sit.forEach(o=>sitter(g,o,T));
  sit.forEach(o=>{if(o.served){const d=dishPos(L,o.seat);g.fillStyle="rgba(255,255,255,.95)";g.beginPath();g.ellipse(d[0],d[1]+3*p,26*p,7*p,0,0,7);g.fill();emoji(g,o.dish.e,d[0],d[1]-11*p,34*p)}})}])}
 if(full){
  Scene.crowd.forEach(o=>{if(o.st!=="sit")items.push([o.Y,()=>person(g,o,T,L,true)])});
  if(Scene.cust&&Scene.cust.X!=null){const c=Scene.cust;items.push([c.Y,()=>person(g,c,T,L,true)])}
  const bh=LAY.kidH*persp(V.boy[1]),wv=boy.wave>0;
  items.push([V.boy[1],()=>{shadow(g,V.boy[0],V.boy[1],bh*.2);sprH(g,SK("boy",L),V.boy[0],V.boy[1]+(wv?-Math.abs(Math.sin(T*8))*12:Math.sin(T*2)*2),bh,false,wv?Math.sin(T*8)*.06:0)}]);
  const gh=LAY.kidH*persp(girl.y),gm=girl.st==="go"||girl.st==="back";
  items.push([girl.y,()=>{shadow(g,girl.x,girl.y,gh*.2);const by=gm?-Math.abs(Math.sin(T*10))*12:Math.sin(T*2.2)*2;
   sprH(g,SK("girl",L),girl.x,girl.y+by,gh,girl.dir<0,gm?Math.sin(T*10)*.04:0);
   const o=girl.job;if(girl.st==="go"&&o&&o.dish){const im=IM[SK("girl",L)],w=im.width*gh/im.height;emoji(g,o.dish.e,girl.x+(girl.dir<0?-1:1)*w*.23,girl.y+by-gh*.6,gh*.2)}}]);
 }else{
  // 首頁小卡：放幾位坐著的客人、店員
  const bh=LAY.kidH*persp(V.boy[1]);items.push([V.boy[1],()=>sprH(g,SK("boy",L),V.boy[0],V.boy[1]+Math.sin(T*2)*2,bh)]);
  const gh=LAY.kidH*persp(V.girl[1]);items.push([V.girl[1],()=>sprH(g,SK("girl",L),V.girl[0],V.girl[1]+Math.sin(T*2.2)*2,gh,true)]);
 }
 items.sort((a,b)=>a[0]-b[0]).forEach(a=>a[1]());
 if(full)parts.forEach(p=>{const k=T-p.t0;if(k<0)return;const x=p.x+p.vx*k,y=p.y+p.vy*k+p.g*k*k/2;g.globalAlpha=Math.max(0,1-k/p.life);
  if(p.txt){emoji(g,p.txt,x,y,p.r)}else{g.fillStyle=p.c;g.beginPath();if(p.star){for(let i=0;i<8;i++){const r=i%2?p.r*.45:p.r*1.4,a=i*Math.PI/4+k*4;g.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r)}}else g.arc(x,y,p.r,0,7);g.fill()}});
 g.globalAlpha=1}
// ---- 畫布大小 ----
function hi(){const st=$("#stage");if(cv.width!==CW||cv.height!==CH){cv.width=CW;cv.height=CH}
 if(st){if(st.classList.contains("f2"))st.classList.remove("f2");if(!st.classList.contains("s2")){st.classList.add("s2");st.style.aspectRatio="160/112"}}
 const pl=$("#plates");if(pl&&pl.innerHTML){pl.innerHTML="";Scene.sig=""}}
function off(){const st=$("#stage");if(st&&st.classList.contains("s2"))st.classList.remove("s2")}
const oS=Scene.drawShop,oF=Scene.drawFarm,oH=Scene.drawHome,oT=Scene.th_shop;
Scene.drawShop=function(){
 if(on()){load();if(ready){hi();const T=performance.now()/1000,dt=Math.min(.05,lastT?T-lastT:0);lastT=T;const L=lv();update(L,dt,T);
  const g=cv.getContext("2d");g.imageSmoothingEnabled=true;g.setTransform(CW/WIN[2],0,0,CH/WIN[3],-WIN[0]*CW/WIN[2],-WIN[1]*CH/WIN[3]);scene(g,L,T,true);g.setTransform(1,0,0,1,0,0);return}}
 lastT=0;off();return oS.apply(this,arguments)};
Scene.drawFarm=function(){off();lastT=0;return oF.apply(this,arguments)};
Scene.drawHome=function(){off();lastT=0;return oH.apply(this,arguments)};
Scene.th_shop=function(T){
 if(on()){load();if(ready){const c=ctx.canvas,w=480,h=216,TW=(LAY.thumbL||{})[lv()]||LAY.thumb;/* 遊戲選單封面：每一級各自取景，客人坐滿 */if(c.width!==w){c.width=w;c.height=h;c.style.imageRendering="auto"}
  const g=c.getContext("2d");g.imageSmoothingEnabled=true;g.setTransform(w/TW[2],0,0,h/TW[3],-TW[0]*w/TW[2],-TW[1]*h/TW[3]);scene(g,lv(),T,false);g.setTransform(1,0,0,1,0,0);return}}
 return oT.apply(this,arguments)};
})();
