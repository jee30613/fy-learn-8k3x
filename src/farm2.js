/* ===== 新農場畫面（farm2.js，家長用 Gemini 畫的圖）=====
   由 build.py 接在 fish.js 後面。F2_LIVE=false 時只有試玩版（網址含 /preview/）用新畫面，正式版維持舊的像素農場。
   圖放在 <頁面>/farm/img/*.webp。座標都用原圖（1449×2576）的像素，LAY 由 build.py 從 farm2-layout.json 填入。 */
(function(){
const F2_LIVE=__F2LIVE__,LAY=__F2LAY__,B="farm/img/";
const on=()=>F2_LIVE||location.pathname.indexOf("/preview/")>=0;
window.f2On=on;
const CN=["carrot","cabbage","pumpkin","corn","tomato","melon"],AN=["hen","sheep","cow","dog","cat","rab","pony"];
const IM={},WG={girl:{n:30,w:195,h:339,ax:109.1,ay:336.7,bh:336},boy:{n:30,w:185,h:277,ax:74.1,ay:276.5,bh:276.5}};
let ready=false,loading=false;
function load(){if(loading)return;loading=true;
 const L=["bg1","bg2","bg3","bg4","farmer-girl","farmer-boy","fa-apple","fa-hive","fa-gh","fa-pond","fa-trough","water-girl","water-boy"].concat(AN.map(n=>"an-"+n));
 CN.forEach(n=>{for(let s=0;s<3;s++)L.push("crop-"+n+"-"+s)});
 let left=L.length;L.forEach(n=>{const i=new Image();i.onload=i.onerror=()=>{if(--left===0)ready=true};i.src=B+n+".webp";IM[n]=i})}
const WIN=LAY.crop,CW=960,CH=Math.round(960*WIN[3]/WIN[2]);
const lv=()=>String(Math.min(4,Math.max(1,FL())));
const fld=(L,p)=>LAY.fields[LAY.plots[L][p]];
// ---- 狀態 ----
const fm={x:0,y:0,st:"idle",t:0,dir:-1,L:""},flash=[0,0,0,0,0,0],shown=[-1,-1,-1,-1,-1,-1],grow=[0,0,0,0,0,0];
let ans=[],asig="",parts=[],lastT=0;
const rnd=(a,b)=>a+Math.random()*(b-a);
function syncAn(L){const t=S.tech||{},sig=L+AN.map(k=>t[k==="dog"?"pdog":k==="cat"?"pcat":k==="rab"?"prab":k==="pony"?"ppony":k]?1:0).join("");
 if(sig===asig)return;asig=sig;ans=[];const zA=LAY.zA[L],zP=LAY.zP[L];
 const mk=(n,z,sp)=>{const x=rnd(z[0],z[2]),y=rnd(z[1],z[3]);ans.push({n,x,y,tx:x,ty:y,z,sp,dir:-1,w:rnd(0,9)})};
 if(t.hen){mk("hen",zA,55);mk("hen",zA,55)}if(t.sheep)mk("sheep",zA,35);if(t.cow)mk("cow",zA,30);
 [["pdog","dog",90],["pcat","cat",70],["prab","rab",80],["ppony","pony",60]].forEach(p=>{if(t[p[0]])mk(p[1],zP,p[2])})}
const persp=y=>Math.max(.72,Math.min(1.05,.78+.27*(y-750)/950));
function spr(g,n,x,y,s,flip,rot,alpha){const im=IM[n];if(!im||!im.width)return;const w=im.width*s,h=im.height*s;
 g.save();g.translate(x,y);if(rot)g.rotate(rot);if(flip)g.scale(-1,1);if(alpha!=null)g.globalAlpha=alpha;g.drawImage(im,-w/2,-h,w,h);g.restore()}
function pop(L,p,txt){const st=$("#stage");if(!st)return;const c=fld(L,p),d=document.createElement("div");d.className="pop";d.textContent=txt;
 d.style.left=(c[0]-WIN[0])/WIN[2]*100+"%";d.style.top=(c[1]-150-WIN[1])/WIN[3]*100+"%";st.appendChild(d);setTimeout(()=>d.remove(),1300)}
// ---- 每一格的更新（只在大畫面）----
function update(L,dt,T){
 if(fm.L!==L){fm.L=L;const h=LAY.home[L];fm.x=h[0];fm.y=h[1];fm.st="idle"}
 const Sc=Scene;
 if(fm.st==="idle"&&Sc.job){const c=fld(L,Sc.job.p);if(c){fm.st="walk";fm.tx=c[0]-LAY.hu[0]*.15+LAY.hv[0]*1.15;fm.ty=c[1]-LAY.hu[1]*.15+LAY.hv[1]*1.15+40}else Sc.job=null}
 if(fm.st==="walk"||fm.st==="back"){const h=LAY.home[L],tx=fm.st==="walk"?fm.tx:h[0],ty=fm.st==="walk"?fm.ty:h[1],dx=tx-fm.x,dy=ty-fm.y,d=Math.hypot(dx,dy),v=520*dt;
  if(d<=v){fm.x=tx;fm.y=ty;fm.t=0;if(fm.st==="walk"){fm.st="water";fm.w0=performance.now()/1000;const c=fld(L,Sc.job.p);fm.dir=c[0]<fm.x?-1:1}else{fm.st="idle";if(Sc.q.length)Sc.nextJob();else Sc.job=null}}
  else{fm.x+=dx/d*v;fm.y+=dy/d*v;if(Math.abs(dx)>2)fm.dir=dx<0?-1:1}}
 else if(fm.st==="water"){fm.t+=dt*60;const j=Sc.job;
  if(!(IM["water-girl"]&&IM["water-girl"].width)&&Math.random()<.6)waterDrop();
  if(fm.t>=40&&!j.done){j.done=1;if(j.h){flash[j.p]=40;Sc.dg[j.p]=0;pop(L,j.p,"🎉 收成 +"+j.h);burst(L,j.p,"#ffd24a",22)}else{Sc.dg[j.p]=S.growth[j.p];pop(L,j.p,"+"+bonus());burst(L,j.p,"#bfffb0",10)}}
  if(fm.t>96)fm.st="back"}
 ans.forEach(a=>{const d=Math.hypot(a.tx-a.x,a.ty-a.y);
  if(d<2){if(Math.random()<dt*.5){a.tx=rnd(a.z[0],a.z[2]);a.ty=rnd(a.z[1],a.z[3])}}
  else{const v=a.sp*dt;a.x+=(a.tx-a.x)/d*Math.min(v,d);a.y+=(a.ty-a.y)/d*Math.min(v,d);if(Math.abs(a.tx-a.x)>1)a.dir=a.tx<a.x?-1:1}});
 for(let i=0;i<6;i++)if(flash[i]>0)flash[i]-=dt*60;
 parts=parts.filter(p=>T-p.t0<p.life)}
function spout(){const s=fm.dir;return[fm.x+s*95,fm.y-120]}
function waterDrop(){const sp=spout(),s=fm.dir;parts.push({x:sp[0],y:sp[1],vx:s*rnd(60,140),vy:rnd(-40,10),g:600,t0:performance.now()/1000,life:.55,c:"#7ccbff",r:rnd(5,8)})}
function burst(L,p,c,n){const f=fld(L,p),T=performance.now()/1000;for(let i=0;i<n;i++){const a=rnd(0,6.28),v=rnd(80,260);parts.push({x:f[0]+rnd(-60,60),y:f[1]-40,vx:Math.cos(a)*v,vy:Math.sin(a)*v-200,g:420,t0:T,life:rnd(.6,1.1),c,r:rnd(5,9),star:1})}}
// ---- 畫圖（g 已經換算成原圖座標）----
function scene(g,L,T,full){
 const t=S.tech||{},n=nPlots(),items=[];
 g.drawImage(IM["bg"+L],WIN[0],WIN[1],WIN[2],WIN[3]);
 const hu=LAY.hu,hv=LAY.hv;
 for(let i=0;i<n;i++){const c=fld(L,i);if(!c)continue;
  const st=full&&flash[i]>0?2:Math.min(full?Scene.dg[i]:S.growth[i],2);
  if(full&&shown[i]!==st){if(shown[i]>=0&&st>shown[i])grow[i]=T;shown[i]=st}
  const gt=full?T-grow[i]:9,gs=gt<.5?1+Math.sin(gt/.5*Math.PI)*.18:1;
  const hop=full&&flash[i]>0?Math.abs(Math.sin(T*14))*-28:0;
  for(const a of[-.55,0,.55])for(const b of[-.42,.42]){const x=c[0]+hu[0]*a+hv[0]*b,y=c[1]+hu[1]*a+hv[1]*b+28,k=a*3+b*7+i;
   items.push([y,()=>spr(g,"crop-"+CN[i]+"-"+st,x,y+hop,.62*gs,false,Math.sin(T*1.8+k)*.05)])}}
 const F=LAY.fac[L]||{},own=t.hen||t.sheep||t.cow;
 const fac=(k,ok)=>{const p=F[k];if(p&&ok)items.push([p[1],()=>spr(g,"fa-"+k,p[0],p[1],1)])};
 fac("apple",t.apple);fac("gh",t.gh);fac("pond",t.pond);fac("trough",own);
 if(F.hive&&t.hive){const p=F.hive;items.push([p[1],()=>{spr(g,"fa-hive",p[0],p[1],1);g.fillStyle="#ffd24a";for(let i=0;i<3;i++){const a=T*2.2+i*2.1;g.beginPath();g.arc(p[0]+Math.cos(a)*90,p[1]-120+Math.sin(a*1.3)*40,7,0,7);g.fill()}}])}
 if(full){
  ans.forEach(a=>{const mv=Math.hypot(a.tx-a.x,a.ty-a.y)>2,by=mv?-Math.abs(Math.sin(T*9+a.w))*12:0;
   items.push([a.y,()=>{g.fillStyle="rgba(40,60,20,.25)";g.beginPath();g.ellipse(a.x,a.y,40*persp(a.y),10,0,0,7);g.fill();spr(g,"an-"+a.n,a.x,a.y+by,persp(a.y)*.9,a.dir>0,mv?Math.sin(T*9+a.w)*.04:0)}])});
  const who=grade()===4?"boy":"girl",face=who==="girl"?-1:1,mv=fm.st==="walk"||fm.st==="back";
  let by=mv?-Math.abs(Math.sin(T*10))*14:Math.sin(T*2.5)*2,rot=mv?Math.sin(T*10)*.05:0;
  if(Scene.cheer>0){by=-Math.abs(Math.sin(T*8))*45;Scene.cheer--}
  
  items.push([fm.y,()=>{g.fillStyle="rgba(40,60,20,.28)";g.beginPath();g.ellipse(fm.x,fm.y,55,13,0,0,7);g.fill();const wg=WG[who],wi=IM["water-"+who];if(fm.st==="water"&&wi&&wi.width){const k=270/wg.bh,fr=Math.floor((T-fm.w0)*1000/100)%wg.n;g.save();g.translate(fm.x,fm.y);if(fm.dir!==face)g.scale(-1,1);g.drawImage(wi,fr*wg.w,0,wg.w,wg.h,-wg.ax*k,-wg.ay*k,wg.w*k,wg.h*k);g.restore()}else spr(g,"farmer-"+who,fm.x,fm.y+by,.9,fm.dir!==face,rot)}]);
 }
 items.sort((a,b)=>a[0]-b[0]).forEach(a=>a[1]());
 if(full)parts.forEach(p=>{const k=T-p.t0,x=p.x+p.vx*k,y=p.y+p.vy*k+p.g*k*k/2;g.globalAlpha=Math.max(0,1-k/p.life);g.fillStyle=p.c;g.beginPath();
  if(p.star){for(let i=0;i<8;i++){const r=i%2?p.r*.45:p.r*1.4,a=i*Math.PI/4+k*4;g.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r)}}else g.ellipse(x,y,p.r*.7,p.r,0,0,7);g.fill()});
 g.globalAlpha=1}
// ---- 切換畫布大小 ----
function hi(){const st=$("#stage");if(cv.width!==CW||cv.height!==CH){cv.width=CW;cv.height=CH}if(st&&!st.classList.contains("f2")){st.classList.add("f2");st.style.aspectRatio="1449/1230"}}
function lo(){const st=$("#stage");if(cv.width!==160){cv.width=160;cv.height=112;ctx=cv.getContext("2d");ctx.imageSmoothingEnabled=false}if(st&&st.classList.contains("f2")){st.classList.remove("f2");st.style.aspectRatio="160/112"}}
const oF=Scene.drawFarm,oS=Scene.drawShop,oH=Scene.drawHome,oT=Scene.th_farm;
Scene.drawFarm=function(){
 if(on()){load();if(ready){hi();const T=performance.now()/1000,dt=Math.min(.05,lastT?T-lastT:0);lastT=T;const L=lv();syncAn(L);update(L,dt,T);
  const g=cv.getContext("2d");g.imageSmoothingEnabled=true;g.setTransform(CW/WIN[2],0,0,CH/WIN[3],-WIN[0]*CW/WIN[2],-WIN[1]*CH/WIN[3]);scene(g,L,T,true);g.setTransform(1,0,0,1,0,0);return}}
 lastT=0;lo();return oF.apply(this,arguments)};
Scene.drawShop=function(){lo();lastT=0;return oS.apply(this,arguments)};
Scene.drawHome=function(){lo();lastT=0;return oH.apply(this,arguments)};
Scene.th_farm=function(T){
 if(on()){load();if(ready){const c=ctx.canvas,w=480,h=216,TW=LAY.thumb;if(c.width!==w){c.width=w;c.height=h;c.style.imageRendering="auto"}
  const g=c.getContext("2d");g.imageSmoothingEnabled=true;g.setTransform(w/TW[2],0,0,h/TW[3],-TW[0]*w/TW[2],-TW[1]*h/TW[3]);scene(g,lv(),T,false);g.setTransform(1,0,0,1,0,0);return}}
 return oT.apply(this,arguments)};
})();
