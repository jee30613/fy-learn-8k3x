/* ===== 數學農場：手指草稿紙＋分步驟計算（2026-12-15）=====
   MP_LIVE=false 時只在試玩版（網址含 /preview/）出現。
   草稿紙：答題時蓋在農場畫面上，手指直接寫；答完自動收起讓農場澆水動畫出來。
   分步驟：兩步以上的計算題拆成小步驟，每步答對有小水滴；最後一步就是原本的答案。
   拆法（每一步都用程式重算，對不上就不拆）：
     1. 從題目解說裡抓「a op b = c」的算式（照老師的解法順序）
     2. 題目本身是純算式：照先括號、先乘除後加減的順序拆
     3. 大數乘法 a × b：拆成十位、個位（或最高位、其餘）再加起來 */
const MP_LIVE=__MPLIVE__;
const MP_ON=MP_LIVE||location.pathname.indexOf("/preview/")>=0;
const MP={st:[],cur:null,peek:false,w:0};
function mpNum(s){s=String(s).replace(/[(),°\s]/g,"").replace(/−/g,"-");if(!/^-?\d+$/.test(s))return NaN;return parseInt(s,10)}
function mpOp(a,o,b){o=o==="＋"?"+":o==="-"?"−":o;if(o==="+")return a+b;if(o==="−")return a-b;if(o==="×")return a*b;if(o==="÷")return b!==0&&a%b===0?a/b:NaN;return NaN}
function mpFmt(v,par){if(grade()===4)return v<0?N(v):f4(v);return par?P(v):N(v)}
/* 1. 從解說抓算式 */
function mpFromSteps(it){
 const s=String(it.steps||""),NUM="(?:\\([−-]\\d[\\d,]*\\)|[−-]?\\d[\\d,]*)°?",re=new RegExp("("+NUM+")\\s*([+＋−×÷])\\s*("+NUM+")\\s*[=＝]\\s*("+NUM+")","g");
 const out=[];let m,last=0;
 while((m=re.exec(s))){
  const pre=s.slice(0,m.index).replace(/\s+$/,""),pc=pre.slice(-1),post=s.slice(m.index+m[0].length).replace(/^\s+/,""),nc=post.charAt(0);
  if(/[\d,.)=＝+＋−\-×÷|/]/.test(pc))continue;
  if(/[\d.=＝+＋−\-×÷…/^]/.test(nc)||/^[⁰¹²³⁴⁵⁶⁷⁸⁹]/.test(post))continue;
  const a=mpNum(m[1]),b=mpNum(m[3]),c=mpNum(m[4]);
  if(isNaN(a)||isNaN(b)||isNaN(c))return null;
  if(mpOp(a,m[2],b)!==c)return null;
  let lbl=s.slice(last,m.index).split(/[。；，,]/).pop().trim();{const k=lbl.split(/[：:]/),a2=k.pop().trim();lbl=a2||(k.pop()||"").trim()}
  if(lbl.length>16||/[=＝]/.test(lbl))lbl="";
  out.push({lbl,a:m[1].replace(/°$/,""),o:m[2]==="＋"?"+":m[2],b:m[3].replace(/°$/,""),ans:c,u:/°$/.test(m[1])?"°":""});
  last=m.index+m[0].length;
 }
 return out;
}
/* 2. 純算式照運算順序拆 */
function mpFromExpr(it,src){
 let q=src!==undefined?src:String(it.q).replace(/\s*[=＝]\s*[?？]\s*$/,"");
 q=q.replace(/°/g,"");
 if(!/^[\d,\s()（）+＋−\-×÷]+$/.test(q))return null;
 q=q.replace(/（/g,"(").replace(/）/g,")").replace(/＋/g,"+").replace(/-/g,"−");
 const tk=q.match(/\d[\d,]*|[()+−×÷]/g);if(!tk)return null;
 let i=0;const st=[];
 const num=x=>({v:x,s:mpFmt(x,true)});
 function fac(){const t=tk[i];
  if(t==="−"){i++;const f=fac();if(f.lit)return Object.assign(num(-f.v),{lit:1});const v=-f.v;st.push({a:"−",o:"",b:f.s,ans:v});return num(v)}
  if(t==="("){i++;const e=expr();if(tk[i]!==")")throw 0;i++;return e.lit?Object.assign(num(e.v),{lit:1}):e}
  if(/^\d/.test(t)){i++;const v=parseInt(t.replace(/,/g,""),10);return Object.assign(num(v),{lit:1})}
  throw 0}
 function term(){let l=fac();while(tk[i]==="×"||tk[i]==="÷"){const o=tk[i++],r=fac(),v=mpOp(l.v,o,r.v);if(isNaN(v))throw 0;st.push({a:l.s,o,b:r.s,ans:v});l=num(v)}return l}
 function expr(){let l=term();while(tk[i]==="+"||tk[i]==="−"){const o=tk[i++],r=term(),v=mpOp(l.v,o,r.v);st.push({a:l.s,o,b:r.s,ans:v});l=num(v)}return l}
 try{const r=expr();if(i!==tk.length||r.v!==it.ans)return null}catch(e){return null}
 return st.map(p=>Object.assign(p,{lbl:""}));
}
/* 2b. 解說裡的一長串算式（例：360° − 115° − 90° ＝ 155°）照運算順序拆 */
function mpFromStepsExpr(it){
 const s=String(it.steps||""),NUM="(?:\\([−-]\\d[\\d,]*\\)|[−-]?\\d[\\d,]*)°?",re=new RegExp("("+NUM+"(?:\\s*[+＋−×÷]\\s*"+NUM+"){2,})\\s*[=＝]\\s*("+NUM+")","g");
 let m;while((m=re.exec(s))){
  const pc=s.slice(0,m.index).replace(/\s+$/,"").slice(-1),post=s.slice(m.index+m[0].length).replace(/^\s+/,"");
  if(/[\d,.)=＝+＋−\-×÷|/]/.test(pc)||/^[\d.=＝+＋−\-×÷…/]/.test(post))continue;
  if(mpNum(m[2])!==it.ans)continue;
  const ps=mpFromExpr(it,m[1]);if(ps){const u=/°/.test(m[1])?"°":"";ps.forEach(p=>p.u=u);return ps}
 }
 return null;
}
/* 3. 大數乘法（題目是 a × b，或應用題的解說只有一個 a × b ＝ 答案）*/
function mpFromMul(it){
 let m=String(it.q).replace(/,/g,"").match(/^\s*(\d+)\s*×\s*(\d+)\s*[=＝]\s*[?？]\s*$/);
 if(!m){const e=mpFromSteps(it);if(e&&e.length===1&&e[0].o==="×"&&e[0].ans===it.ans&&mpIn(e,it))m=[0,String(mpNum(e[0].a)),String(mpNum(e[0].b))]}
 if(!m)return null;
 const a=+m[1],b=+m[2];if(a*b!==it.ans||a*b<300)return null;
 if(b>=11&&b<100&&b%10&&a>=10){const t=b-b%10,o=b%10;
  return[{lbl:"先算 "+mpFmt(a)+" × "+t,a:mpFmt(a),o:"×",b:""+t,ans:a*t},{lbl:"再算 "+mpFmt(a)+" × "+o,a:mpFmt(a),o:"×",b:""+o,ans:a*o},{lbl:"最後加起來",a:mpFmt(a*t),o:"+",b:mpFmt(a*o),ans:a*b}]}
 if(b>=2&&b<10&&a>=100){const p=Math.pow(10,String(a).length-1),hi=a-a%p,lo=a%p;if(!lo)return null;
  return[{lbl:"先算 "+mpFmt(hi)+" × "+b,a:mpFmt(hi),o:"×",b:""+b,ans:hi*b},{lbl:"再算 "+mpFmt(lo)+" × "+b,a:mpFmt(lo),o:"×",b:""+b,ans:lo*b},{lbl:"最後加起來",a:mpFmt(hi*b),o:"+",b:mpFmt(lo*b),ans:a*b}]}
 return null;
}
/* 每一步用到的數字，都要是題目裡有的數字或前面算出來的答案（避免先把答案說出來）*/
function mpIn(ps,it){
 const sup={"⁰":0,"¹":1,"²":2,"³":3,"⁴":4,"⁵":5,"⁶":6,"⁷":7,"⁸":8,"⁹":9},q=String(it.q).replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g,c=>" "+sup[c]+" ").replace(/(\d),(?=\d{3})/g,"$1");
 const have={};(q.match(/\d+/g)||[]).forEach(x=>have[+x]=1);
 for(const p of ps){for(const x of [p.a,p.b]){if(x==="−")continue;const v=Math.abs(mpNum(x));if(isNaN(v)||!have[v])return false}have[Math.abs(p.ans)]=1}
 return true;
}
/* 解說裡「驗算」式的步驟（例：除法的 9 × 9 ＝ 81，81 本來就在題目裡）不拿來拆 */
function mpCheck(ps,it){
 const q=String(it.q).replace(/(\d),(?=\d{3})/g,"$1"),have={};(q.match(/\d+/g)||[]).forEach(x=>have[+x]=1);
 return ps.slice(0,-1).some(p=>have[Math.abs(p.ans)]);
}
function mpOk(ps,it){
 if(!ps||ps.length<2||ps.length>4)return false;
 if(ps[ps.length-1].ans!==it.ans)return false;
 return ps.every(p=>Number.isInteger(p.ans)&&String(Math.abs(p.ans)).length<=8&&(grade()!==4||p.ans>=0));
}
function mkParts(it){
 if(!it||it.opts||typeof it.ans!=="number"||/<svg/i.test(it.q))return it;
 let ps=mpFromSteps(it);if(!mpOk(ps,it)||!mpIn(ps,it)||mpCheck(ps,it))ps=mpFromExpr(it);if(!mpOk(ps,it))ps=mpFromStepsExpr(it);if(!mpOk(ps,it)||!mpIn(ps,it))ps=mpFromMul(it);
 if(mpOk(ps,it)){const n=ps.length;ps.forEach((p,k)=>{if(!p.lbl)p.lbl=k===0?"先算":k===n-1?"最後算":"再算"});it.parts=ps}
 return it;
}
const mpExpr=p=>p.o?p.a+(p.u||"")+" "+p.o+" "+p.b+(p.u||""):p.a+"("+p.b+")";
/* ---- 草稿紙 ---- */
function mpPref(){try{return localStorage.getItem("zc_mpad")!=="0"}catch(e){return true}}
function mpSetPref(on){try{localStorage.setItem("zc_mpad",on?"1":"0")}catch(e){}}
function mpEnsure(){
 const stg=document.getElementById("stage");if(!stg||document.getElementById("mpad"))return;
 const d=document.createElement("div");d.id="mpad";
 d.innerHTML='<canvas id="mpcv"></canvas><div class="mphint">✏️ 草稿紙：用手指在這裡算</div><div class="mptool"><button onclick="mpUndo()">↶ 上一筆</button><button onclick="mpClear()">🧽 全部擦掉</button><button onclick="mpShow(false)">收起 ▾</button></div>';
 stg.appendChild(d);
 const o=document.createElement("button");o.id="mpopen";o.textContent="✏️ 草稿紙";o.onclick=()=>mpShow(true);stg.appendChild(o);
 const cv=d.querySelector("canvas");
 const pt=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.width]};
 cv.addEventListener("pointerdown",e=>{if(MP.cur)return;e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch(x){}MP.cur={id:e.pointerId,p:[pt(e)]};MP.st.push(MP.cur.p);d.classList.add("used");mpDraw()});
 cv.addEventListener("pointermove",e=>{if(!MP.cur||e.pointerId!==MP.cur.id)return;e.preventDefault();const ev=e.getCoalescedEvents?e.getCoalescedEvents():[e];(ev.length?ev:[e]).forEach(x=>MP.cur.p.push(pt(x)));mpDraw()});
 const end=e=>{if(MP.cur&&e.pointerId===MP.cur.id)MP.cur=null};
 cv.addEventListener("pointerup",end);cv.addEventListener("pointercancel",end);
 window.addEventListener("resize",()=>{MP.w=0;mpDraw()});
}
function mpDraw(){
 const cv=document.getElementById("mpcv");if(!cv||!cv.offsetWidth)return;
 const dpr=Math.min(3,window.devicePixelRatio||1),W=cv.offsetWidth,H=cv.offsetHeight;
 if(cv.width!==Math.round(W*dpr)||cv.height!==Math.round(H*dpr)){cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr)}
 const c=cv.getContext("2d");c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,W,H);
 c.strokeStyle="#2B3A8C";c.lineWidth=3.2;c.lineCap="round";c.lineJoin="round";
 MP.st.forEach(s=>{c.beginPath();c.moveTo(s[0][0]*W,s[0][1]*W);if(s.length===1)c.lineTo(s[0][0]*W+.1,s[0][1]*W);for(let k=1;k<s.length;k++)c.lineTo(s[k][0]*W,s[k][1]*W);c.stroke()});
}
function mpUndo(){MP.st.pop();MP.cur=null;mpDraw()}
function mpClear(){MP.st=[];MP.cur=null;const d=document.getElementById("mpad");if(d)d.classList.remove("used");mpDraw()}
function mpShow(on){if(Q&&Q.done)MP.peek=on;else mpSetPref(on);mpAfter()}
function mpAfter(){
 if(!MP_ON)return;mpEnsure();const d=document.getElementById("mpad"),o=document.getElementById("mpopen");if(!d)return;
 const on=screen==="quiz"&&Q&&Q.subj==="math";
 if(!on){d.style.display="none";o.style.display="none";return}
 const show=Q.done?MP.peek:mpPref();
 d.style.display=show?"block":"none";o.style.display=show?"none":"block";
 if(show)mpDraw();
}
function mpDrop(){const d=document.getElementById("mpad"),host=d&&d.style.display!=="none"?d:document.getElementById("stage");if(!host)return;
 const e=document.createElement("div");e.className="pop mpdrop";e.textContent="💧 答對一步！";host.appendChild(e);setTimeout(()=>e.remove(),1300);try{AU.sfx("tap")}catch(x){}}
function mpSkip(){Q.pi=Q.item.parts.length;Q.cur="";Q.skip=1;render()}
/* ---- 接到原本的出題、答題、畫面 ---- */
if(MP_ON){
 const _g=gen;gen=function(t,lv){const it=_g(t,lv);try{mkParts(it)}catch(e){delete it.parts}return it};
 const _n=next;next=function(){MP.st=[];MP.cur=null;MP.peek=false;const d=document.getElementById("mpad");if(d)d.classList.remove("used");if(Q){Q.pi=0;Q.pd=[];Q.pw=null;Q.skip=0}_n.apply(this,arguments);mpAfter()};
 const _s=submit;submit=function(val){
  const it=Q&&Q.item;
  if(!it||Q.subj!=="math"||Q.done||!it.parts||it.opts||Q.pi>=it.parts.length)return _s.apply(this,arguments);
  if(!Q.cur||Q.cur==="-")return;
  const v=parseInt(Q.cur,10),p=it.parts[Q.pi];
  if(Q.pi===it.parts.length-1){if(v!==it.ans)Q.pw={i:Q.pi,v};return _s.apply(this,arguments)}
  if(v===p.ans){Q.pd.push(v);Q.pi++;Q.cur="";render();mpDrop();return}
  Q.pw={i:Q.pi,v};Q.cur=String(v!==it.ans?v:v+1);return _s.apply(this,arguments);
 };
 const _q=V.quizMath;V.quizMath=function(){
  let h=_q.apply(this,arguments);const it=Q.item;
  if(!it.parts)return h;
  const n=it.parts.length;Q.pi=Q.pi||0;Q.pd=Q.pd||[];
  if(!Q.done&&Q.pi<n){
   let s='<div class="mpsteps">';
   for(let k=0;k<Q.pi;k++){const p=it.parts[k];s+='<div class="mpok">💧 第 '+(k+1)+' 步　'+mpExpr(p)+' ＝ <b>'+mpFmt(p.ans)+(p.u||"")+'</b></div>'}
   const p=it.parts[Q.pi];
   s+='<div class="mpcur"><span class="sub">第 '+(Q.pi+1)+' 步（共 '+n+' 步）'+esc(p.lbl)+'</span><b>'+mpExpr(p)+' ＝ ?</b></div></div>';
   h=h.replace('<div class="ans">',s+'<div class="ans">');
   h=h.replace('onclick="submit()">送出答案</button></div>','onclick="submit()">'+(Q.pi<n-1?"送出這一步":"送出答案")+'</button></div><div style="text-align:center;margin-top:6px"><button class="link" onclick="mpSkip()">我會了，直接寫最後答案</button></div>');
  }else if(Q.done&&!Q.ok_&&Q.pw&&!Q.skip){
   const p=it.parts[Q.pw.i];
   h=h.replace('<b>正確答案是 ','<div class="mpwrong">第 '+(Q.pw.i+1)+' 步 '+mpExpr(p)+' ＝ '+mpFmt(p.ans)+(p.u||"")+'，你寫的是 '+mpFmt(Q.pw.v)+'。</div><b>正確答案是 ');
  }
  return h;
 };
}
