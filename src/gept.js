/* ========== 英檢初級說寫（舊稱複試）練習：打字改寫／合併、看圖寫作、口說（2026-12-20） ==========
   題庫 src/banks/en7gept.json（src/tools/gen_gept.py 產生），單元有 solo:1＝不放進「全部混合」，只有勾選才出。
   題型：wr 打字（改寫、合併）、order（重組，沿用排字卡，多了 q 情境句、end 句尾標點、alt 其他也對的排法）、
         pw 看圖寫作（自己對照範文打勾）、sp 口說（m: rep 複誦／read 朗讀／ans 回答問題，用瀏覽器的語音辨識）。
   每題的暫存狀態在 Q.gx（genEn 每題重設）。 */
const GXC={"don't":"do not","doesn't":"does not","didn't":"did not","isn't":"is not","aren't":"are not","wasn't":"was not","weren't":"were not",
 "can't":"cannot","won't":"will not","mustn't":"must not","shouldn't":"should not","couldn't":"could not","haven't":"have not","hasn't":"has not",
 "i'm":"i am","it's":"it is","he's":"he is","she's":"she is","that's":"that is","what's":"what is","there's":"there is","where's":"where is",
 "they're":"they are","we're":"we are","you're":"you are","i'll":"i will","you'll":"you will","we'll":"we will","they'll":"they will",
 "he'll":"he will","she'll":"she will","it'll":"it will","i've":"i have","you've":"you have","we've":"we have","they've":"they have","i'd":"i would"};
const GXN1=["zero","one","two","three","four","five","six","seven","eight","nine","ten","eleven","twelve","thirteen","fourteen","fifteen","sixteen","seventeen","eighteen","nineteen"],
 GXN10=["","","twenty","thirty","forty","fifty","sixty","seventy","eighty","ninety"];
function gxNum(n){if(n<20)return GXN1[n];if(n<100)return GXN10[Math.floor(n/10)]+(n%10?" "+GXN1[n%10]:"");if(n<1000)return GXN1[Math.floor(n/100)]+" hundred"+(n%100?" "+gxNum(n%100):"");
 if(n<1000000)return gxNum(Math.floor(n/1000))+" thousand"+(n%1000?" "+gxNum(n%1000):"");return String(n)}
function gxNorm(s){
 s=String(s||"").toLowerCase().replace(/[’‘`]/g,"'").replace(/(\d),(\d)/g,"$1$2").replace(/-/g," ");
 s=s.replace(/[^a-z0-9' ]+/g," ").replace(/\s+/g," ").trim();
 return s.split(" ").map(w=>{if(GXC[w])return GXC[w];if(/^\d+$/.test(w))return gxNum(parseInt(w,10));return w}).join(" ")
  .replace(/\bcan not\b/g,"cannot").replace(/'/g,"").replace(/\bok\b/g,"okay").replace(/\s+/g," ").trim();
}
const gxW=s=>gxNorm(s).split(" ").filter(Boolean);
// 把目標句的每個字標成聽到／沒聽到（同一個字出現兩次要聽到兩次）
function gxMatch(target,heard){
 const hw=gxW(heard),used=hw.map(()=>false),toks=String(target).split(/\s+/).filter(Boolean);let n=0,hit=0;
 const marks=toks.map(t=>{const ws=gxW(t);if(!ws.length)return{t,ok:true,skip:true};
  let all=true;ws.forEach(w=>{n++;const j=hw.findIndex((x,k)=>!used[k]&&x===w);if(j>=0){used[j]=true;hit++}else all=false});return{t,ok:all}});
 return{marks,score:n?hit/n:0,nh:hw.length}}
const gxEsc=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
function gxSay(t,n){try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang="en-US";u.rate=.85;speechSynthesis.speak(u);if(n&&Q.gx){Q.gx.plays=(Q.gx.plays||0)+1;render()}}catch(e){}}
const GXSR=()=>window.SpeechRecognition||window.webkitSpeechRecognition;

/* ---- 打字題（改寫、合併） ---- */
function gxWrGo(){if(Q.done)return;const el=document.getElementById("gxin"),v=el?el.value:(Q.gx.val||"");Q.gx.val=v;if(!v.trim())return;
 const qo=Q.item.qo,ok=qo.a.some(a=>gxNorm(a)===gxNorm(v));
 const t=v.trim();Q.gx.cap=!(/^[A-Z]/.test(t)&&/[.?!]$/.test(t));ansEn(ok)}
function gxHint(){Q.gx.hint=(Q.gx.hint||0)+1;const el=document.getElementById("gxin");if(el)Q.gx.val=el.value;render()}

/* ---- 看圖寫作 ---- */
const GXPV=["go","goes","come","comes","see","sees","eat","eats","take","takes","get","gets","make","makes","have","has","is","are","am","play","plays","run","runs",
 "buy","buys","find","finds","give","gives","tell","tells","say","says","help","helps","wash","washes","ride","rides","build","builds","sit","sits","fall","falls",
 "feel","feels","think","thinks","want","wants","decide","decides","watch","watches","bring","brings","forget","forgets","leave","leaves","sell","sells","start","starts",
 "cook","cooks","clean","cleans","walk","walks","look","looks","like","likes","cry","cries","laugh","laughs","wake","wakes","hear","hears","carry","carries","hold","holds",
 "can","will","do","does","rain","rains","smile","smiles","talk","talks","light","lights","hurt","hurts"];
const GXMOD=["to","can","could","will","would","should","must","did","didnt","dont","doesnt","not","lets","may","might","cannot"];
function gxPast(txt){const ws=gxNorm(txt).split(" "),out=[];ws.forEach((w,i)=>{if(GXPV.indexOf(w)>=0&&GXMOD.indexOf(ws[i-1])<0&&GXMOD.indexOf(ws[i-2])<0&&out.indexOf(w)<0)out.push(w)});return out}
function gxWc(t){return String(t||"").split(/\s+/).filter(w=>/[A-Za-z]/.test(w)).length}
function gxPwIn(el){Q.gx.txt=el.value;const c=document.getElementById("gxwc"),p=document.getElementById("gxpt");if(c)c.textContent="字數 "+gxWc(el.value)+" ／ 約 50";
 if(p){const ps=gxPast(el.value);p.textContent=ps.length?"這些字可能要改成過去式："+ps.join("、"):""}}
function gxPwDone(){const el=document.getElementById("gxta");if(el)Q.gx.txt=el.value;if(gxWc(Q.gx.txt)<5)return;Q.gx.stage="check";Q.gx.ck=[0,0,0];render()}
function gxCk(i){Q.gx.ck[i]=Q.gx.ck[i]?0:1;render()}
function gxPwBack(){Q.gx.stage="";render()}

/* ---- 口說 ---- */
function gxStop(){try{if(Q.gx&&Q.gx.rec)Q.gx.rec.stop()}catch(e){}}
function gxTick(){const g=Q.gx;if(!g||g.st!=="rec"||!g.t0)return;const left=Math.max(0,15-Math.floor((Date.now()-g.t0)/1000)),el=document.getElementById("gxt");
 if(el)el.textContent=left+" 秒";if(left<=0)gxStop();else setTimeout(gxTick,250)}
function gxRec(){
 if(Q.done)return;const g=Q.gx,qo=Q.item.qo,R=GXSR();
 if(g.st==="rec"){gxStop();return}
 if(!R){g.nosr=1;render();return}
 try{speechSynthesis.cancel()}catch(e){}
 let r;try{r=new R()}catch(e){g.nosr=1;render();return}
 r.lang="en-US";r.interimResults=true;r.maxAlternatives=3;r.continuous=!!(qo.long||qo.m==="ans");
 g.rec=r;g.st="rec";g.heard="";g.err="";g.t0=qo.m==="ans"?Date.now():0;
 r.onresult=e=>{let t="";for(let i=0;i<e.results.length;i++){const rs=e.results[i];let best=rs[0].transcript;
   if(rs.isFinal&&qo.s&&rs.length>1){let bs=-1;for(let k=0;k<rs.length;k++){const sc=gxMatch(qo.s,rs[k].transcript).score;if(sc>bs){bs=sc;best=rs[k].transcript}}}
   t+=best+" "}g.heard=t.trim();const el=document.getElementById("gxh");if(el)el.textContent=g.heard};
 r.onerror=e=>{g.err=e.error||"err"};
 r.onend=()=>{if(g!==Q.gx)return;g.st="";g.rec=null;
  if(g.err==="not-allowed"||g.err==="service-not-allowed"){g.nosr=2;render();return}
  if(!g.heard){g.tries=(g.tries||0);render();return}
  gxJudge()};
 try{r.start()}catch(e){g.st="";g.nosr=1}
 render();if(g.t0)setTimeout(gxTick,250);
}
function gxJudge(){const g=Q.gx,qo=Q.item.qo;g.tries=(g.tries||0)+1;
 let ok;if(qo.m==="ans"){g.res={nh:gxW(g.heard).length};ok=g.res.nh>=4}
 else{g.res=gxMatch(qo.s,g.heard);ok=g.res.score>=(qo.long?.75:.8)}
 if(ok||g.tries>=2){ansEn(ok);return}
 render()}
function gxSelf(ok){ansEn(!!ok)}
function gxMarks(res){return res.marks.map(m=>'<span style="color:'+(m.ok?"var(--go)":"var(--bad)")+';font-weight:'+(m.ok?400:900)+'">'+gxEsc(m.t)+'</span>').join(" ")}

/* ---- 畫面 ---- */
function gxView(self){
 const it=Q.item,qo=it.qo,d=it.dish,g=Q.gx||(Q.gx={});
 const head='<div class="sub">客人想要 '+d.e+' '+d.zh+(it.vip?(qo.t==="pw"?'（貴賓大訂單，付雙倍）':'（貴賓，付雙倍）'):'')+'，答對題目就能上菜</div>';
 const big='style="min-height:52px;font-size:19px;width:100%;margin-bottom:10px"';
 let h='';
 if(qo.t==="wr"){
  h='<div class="panel">'+head+'<div class="sub" style="margin-top:6px">句子'+qo.k+'：'+gxEsc(qo.ins)+'</div><div class="q txt" style="font-size:22px">'+gxEsc(qo.q)+'</div>'+(qo.h?'<div style="color:var(--bad);font-size:18px;margin-top:4px">'+gxEsc(qo.h)+'</div>':'');
  if(!Q.done){
   const hw=qo.a[0].split(" "),hn=Math.min(hw.length-1,(g.hint||0)*2);
   h+=(hn?'<div class="sub" style="margin-top:6px">提示：'+gxEsc(hw.slice(0,hn).join(" "))+' …</div>':'')+'<div class="sub" style="margin-top:8px">打出整個句子：</div>'+
    '<input id="gxin" type="text" value="'+gxEsc(g.val||"")+'" oninput="Q.gx.val=this.value" onkeydown="if(event.key===\'Enter\')gxWrGo()" autocomplete="off" autocorrect="off" autocapitalize="sentences" spellcheck="false" style="width:100%;box-sizing:border-box;font-size:19px;padding:10px;margin-top:4px;border:3px solid var(--edge);border-radius:8px;background:#fff;color:#222"></div>'+
    '<div class="pad"><button onclick="gxHint()">💡 提示</button><button class="main" style="grid-column:span 2" onclick="gxWrGo()">送出</button></div>'+
    '<div class="sub" style="margin:0 0 12px">大小寫、多的空白、縮寫（don\'t／do not）不算錯。真正考試是手寫，這裡練拼字和句型。</div>';
  }else{
   h+='</div>';
   const oth=qo.a.slice(1);
   h+=Q.ok_?'<div class="fb ok"><div><b>上菜成功！</b> '+d.e+' '+Q.msg+'<div style="margin-top:4px">'+gxEsc(qo.a[0])+'</div>'+(oth.length?'<div class="sub">也可以寫：'+oth.map(gxEsc).join("　")+'</div>':'')+'<div style="margin-top:4px">'+qo.ex+'</div>'+(g.cap?'<div class="sub" style="margin-top:4px">小提醒：句首要大寫、句尾要有標點，考試會看。</div>':'')+'</div></div>':
    '<div class="fb no">'+wiz()+'<div><b>正確答案是 '+gxEsc(qo.a[0])+'</b>'+(oth.length?'<div class="sub">也可以寫：'+oth.map(gxEsc).join("　")+'</div>':'')+'<div class="sub" style="margin-top:4px">你寫的：'+gxEsc(g.val||"")+'</div><div style="margin-top:4px">'+qo.ex+'</div></div></div>';
   h+='<div style="text-align:center;margin-bottom:10px"><button style="min-height:40px" onclick="sayQ()">🔊 聽發音</button></div>'+self.nextBtn();
  }
  return h;
 }
 if(qo.t==="pw"){
  h='<div class="panel">'+head+'<div class="sub" style="margin-top:6px">看圖寫作：看三張圖，用過去式寫約 50 字的小故事</div>'+
   '<img src="shop/img/gept/'+qo.img+'.webp" alt="" onerror="this.style.display=\'none\'" style="width:100%;border:3px solid var(--edge);border-radius:6px;margin:8px 0;display:block">'+
   '<div class="q txt" style="font-size:18px">'+gxEsc(qo.zh)+'</div><div class="sub" style="margin-top:4px">'+qo.p.map((p,i)=>"圖"+"一二三"[i]+"："+gxEsc(p)).join("<br>")+'</div></div>';
  if(!Q.done&&g.stage!=="check"){
   const ps=gxPast(g.txt||"");
   h+='<textarea id="gxta" rows="6" oninput="gxPwIn(this)" autocorrect="off" autocapitalize="sentences" spellcheck="false" style="width:100%;box-sizing:border-box;font-size:18px;padding:10px;border:3px solid var(--edge);border-radius:8px;background:#fff;color:#222">'+gxEsc(g.txt||"")+'</textarea>'+
    '<div class="row" style="margin:4px 2px 10px"><span id="gxwc" class="sub">字數 '+gxWc(g.txt)+' ／ 約 50</span></div><div id="gxpt" class="sub" style="color:var(--bad);margin:-6px 2px 10px">'+(ps.length?"這些字可能要改成過去式："+ps.join("、"):"")+'</div>'+
    '<button class="main" onclick="gxPwDone()">寫好了，看範文</button>';
  }else if(!Q.done){
   const lab=["三張圖都寫到了","用了過去式","約 50 字，大小寫和標點都對"],all=g.ck.every(Boolean),wc=gxWc(g.txt);
   h+='<div class="panel"><b>你寫的（'+wc+' 字）</b><div style="margin-top:4px;white-space:pre-wrap">'+gxEsc(g.txt)+'</div></div>'+
    '<div class="panel"><b>範文</b><div style="margin-top:4px">'+gxEsc(qo.m)+'</div><div class="sub" style="margin-top:6px">'+qo.ex+'</div></div>'+
    '<div class="panel"><b>自己檢查，做到就打勾</b>'+lab.map((l,i)=>'<button onclick="gxCk('+i+')" style="display:flex;align-items:center;gap:8px;width:100%;margin-top:6px;text-align:left;min-height:44px"><span style="width:24px;height:24px;border:3px solid var(--edge);border-radius:6px;background:'+(g.ck[i]?"var(--go)":"#fff")+';display:inline-flex;align-items:center;justify-content:center;color:#fff;font-weight:900">'+(g.ck[i]?"✓":"")+'</span>'+l+'</button>').join("")+'</div>'+
    (wc<30?'<div class="sub" style="color:var(--bad);margin:0 0 8px">還不到 30 字，回去再多寫幾句吧。</div>':'')+
    '<button class="main" '+(all&&wc>=30?"":"disabled")+' onclick="gxSelf(1)">全部做到了，上菜！</button>'+
    '<div style="display:flex;gap:8px;margin-top:8px"><button style="flex:1" onclick="gxPwBack()">回去修改</button><button style="flex:1" onclick="gxSelf(0)">這篇還要加油</button></div>';
  }else{
   h+=(Q.ok_?'<div class="fb ok"><div><b>大訂單完成！</b> '+d.e+' '+Q.msg+'</div></div>':'<div class="fb no">'+wiz()+'<div><b>沒關係，下次再寫一篇。</b><div style="margin-top:4px">範文：'+gxEsc(qo.m)+'</div></div></div>')+self.nextBtn();
  }
  return h;
 }
 // ---- 口說 ----
 const MN={rep:"複誦：聽一句，照著說",read:qo.long?"朗讀短文：看著短文大聲唸":"朗讀：看著句子大聲唸",ans:"回答問題：聽問題，15 秒內用完整的句子回答"};
 h='<div class="panel">'+head+'<div class="sub" style="margin-top:6px">'+MN[qo.m]+'</div>';
 if(qo.m==="read"||Q.done)h+=qo.s?'<div class="q txt" style="font-size:'+(qo.long?17:21)+'px;line-height:1.5;text-align:left">'+(g.res&&g.res.marks?gxMarks(g.res):gxEsc(qo.s))+'</div>':"";
 if(qo.m==="ans")h+='<div class="q txt" style="font-size:20px">'+(g.showq||Q.done?gxEsc(qo.q):"（先按 ▶ 聽題目）")+'</div>';
 if(qo.m!=="read"&&!Q.done){const tx=qo.m==="ans"?qo.q:qo.s;
  h+='<button '+big+' onclick="gxSay(Q.item.qo.'+(qo.m==="ans"?"q":"s")+',1)">▶ '+((g.plays||0)?"再聽一次（已聽 "+g.plays+" 次）":qo.m==="ans"?"聽題目":"聽句子")+'</button>'+
   (qo.m==="ans"&&!g.showq&&(g.plays||0)>=1?'<div style="text-align:center"><button class="link" onclick="Q.gx.showq=1;render()">聽不懂，看題目文字</button></div>':'');}
 h+='</div>';
 if(!Q.done){
  if(g.nosr){
   h+='<div class="panel"><div class="sub">'+(g.nosr===2?"麥克風沒有被允許，所以聽不到。可以到手機的設定把這個網站的麥克風打開。":"這支手機的瀏覽器沒辦法聽聲音（iPhone 要用 Safari，並且打開 Siri 或聽寫）。")+'</div><div style="margin-top:6px">先大聲說一次，再自己判斷：</div></div>'+
    (qo.m==="ans"?'<div class="panel"><b>參考答案</b>'+qo.k.map(k=>'<div style="margin-top:4px">'+gxEsc(k)+'</div>').join("")+'</div>':"")+
    '<div style="display:flex;gap:8px"><button class="main" style="flex:1" onclick="gxSelf(1)">我說得很順</button><button style="flex:1" onclick="gxSelf(0)">還不太順</button></div>';
   return h;
  }
  const on=g.st==="rec";
  h+='<button class="main" style="min-height:76px;font-size:24px" onclick="gxRec()">'+(on?"■ 說完了":"🎤 開始說")+'</button>'+
   (on&&qo.m==="ans"?'<div style="text-align:center;font-size:22px;font-weight:900;margin-top:6px" id="gxt">15 秒</div>':'')+
   '<div class="panel" style="margin-top:12px"><div class="sub">手機聽到的：</div><div id="gxh" style="font-size:19px;min-height:28px">'+gxEsc(g.heard||"")+'</div></div>';
  if(g.tries&&!on){
   const msg=qo.m==="ans"?"只聽到 "+(g.res?g.res.nh:0)+" 個字，試著用完整的句子回答。":"說對 "+Math.round((g.res?g.res.score:0)*100)+"%，紅字是沒聽清楚的字。";
   h+='<div class="panel"><div>'+msg+'</div>'+(qo.m==="rep"&&g.res?'<div style="margin-top:6px;font-size:18px">'+gxMarks(g.res)+'</div>':'')+'<div class="sub" style="margin-top:4px">可以再說一次，或跳過看答案。</div></div>'+
    '<button onclick="ansEn(false)" style="width:100%">跳過，看答案</button>';
  }
  h+='<div class="sub" style="margin:8px 0 12px">第一次用要按「允許」麥克風。'+(qo.m==="rep"?"考試時每句播兩次。":qo.m==="ans"?"考試時每題約 15 秒。":"念完按「說完了」。")+'</div>';
 }else{
  const res=g.res;
  let fb=qo.m==="ans"?(g.heard?'<div style="margin-top:4px">你說：'+gxEsc(g.heard)+'</div>':''):(res&&res.marks?'<div style="margin-top:4px">說對 '+Math.round(res.score*100)+'%，紅字是沒聽清楚的字</div>':'');
  h+=(Q.ok_?'<div class="fb ok"><div><b>上菜成功！</b> '+d.e+' '+Q.msg+fb+'</div></div>':'<div class="fb no">'+wiz()+'<div><b>再練一下就會了</b>'+fb+'</div></div>');
  if(qo.m==="ans")h+='<div class="panel"><b>參考答案</b>'+qo.k.map((k,i)=>'<div style="margin-top:6px">'+gxEsc(k)+' <button class="link" onclick="gxSay(Q.item.qo.k['+i+'])">🔊</button></div>').join("")+'<div class="sub" style="margin-top:6px">'+qo.ex+'</div></div>';
  else h+='<div class="panel"><div class="sub">'+qo.ex+'</div><div style="text-align:center;margin-top:8px"><button onclick="gxSay(Q.item.qo.s)">🔊 聽正確的唸法</button></div></div>';
  h+=self.nextBtn();
 }
 return h;
}
