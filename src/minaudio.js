// 小遊戲頁（衣櫥、國語小鎮）共用的音效和音樂：跟村子同一個開關（mf_audio：0 靜音、1 只有音效、2 音效加音樂）
var AU={ctx:null,mg:null,st:(()=>{try{const r=JSON.parse(localStorage.getItem("mf_audio"));if(r&&typeof r.m==="number")return r}catch(e){}return{m:1}})(),theme:"",timer:null,step:0,next:0,
 icon(){return this.st.m===0?"🔇":this.st.m===1?"🔉":"🔊"},
 init(){if(this.ctx)return true;try{const C=window.AudioContext||window.webkitAudioContext;if(!C)return false;this.ctx=new C();this.mg=this.ctx.createGain();this.mg.gain.value=.5;this.mg.connect(this.ctx.destination);return true}catch(e){return false}},
 unlock(){if(!this.init())return;try{if(this.ctx.state!=="running")this.ctx.resume()}catch(e){}},
 save(){try{localStorage.setItem("mf_audio",JSON.stringify(this.st))}catch(e){}},
 cycle(){this.unlock();this.st.m=(this.st.m+1)%3;this.save();this.btn();if(this.st.m>=1)this.sfx("tap");this.sync()},
 btn(){const b=document.getElementById("aubtn");if(b)b.textContent=this.icon()},
 f(m){return 440*Math.pow(2,(m-69)/12)},
 tone(fr,t,d,type,v,to){if(!this.ctx||!this.mg)return;const o=this.ctx.createOscillator(),g=this.ctx.createGain();o.type=type||"square";o.frequency.setValueAtTime(fr,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+d);g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(this.mg);o.start(t);o.stop(t+d+.05)},
 sfx(n){if(this.st.m<1||!this.init()||this.ctx.state!=="running")return;const t=this.ctx.currentTime+.01,m=this.f.bind(this);
  if(n==="ok"){this.tone(m(76),t,.12,"square",.16);this.tone(m(83),t+.1,.22,"square",.16)}
  else if(n==="no"){this.tone(150,t,.28,"sawtooth",.14,80)}
  else if(n==="tap"){this.tone(m(84),t,.05,"triangle",.07)}
  else if(n==="coin"){this.tone(m(83),t,.08,"square",.12);this.tone(m(88),t+.07,.25,"square",.12)}
  else if(n==="harvest"){[72,76,79,84].forEach((x,i)=>this.tone(m(x),t+i*.09,.18,"square",.13))}
  else if(n==="bell"){this.tone(m(88),t,.5,"sine",.18);this.tone(m(95),t+.12,.6,"sine",.12)}
  else if(n==="sew"){[0,1,2,3,4,5].forEach(i=>this.tone(m(i%2?79:84),t+i*.07,.06,"triangle",.09))}
  else if(n==="build"){[0,1,2].forEach(i=>this.tone(110,t+i*.16,.09,"square",.12,70))}
  else if(n==="level"){[72,76,79,84,79,84,88].forEach((x,i)=>this.tone(m(x),t+i*.12,i===6?.5:.14,"square",.13))}},
 TH:{
  // 國語小鎮：輕快的海邊小調
  town:{bpm:104,mel:[72,0,76,79,81,0,79,0, 77,0,76,74,76,0,0,0, 74,0,77,81,84,0,81,0, 79,0,77,74,72,0,0,0],bass:[48,0,55,0,52,0,55,0, 41,0,48,0,45,0,48,0, 43,0,50,0,47,0,50,0, 48,0,43,0,48,0,0,0],mt:"triangle",mv:.08,bt:"sine",bv:.07,md:.32,bd:.4},
  // 古今衣櫥：溫柔的五聲音階小曲，有古風的感覺
  wardrobe:{bpm:76,mel:[74,0,0,76,78,0,81,0, 83,0,81,0,78,0,0,0, 76,0,0,78,81,0,78,76, 74,0,0,0,0,0,0,0],bass:[50,0,57,0,62,0,57,0, 47,0,54,0,59,0,54,0, 43,0,50,0,55,0,50,0, 45,0,52,0,57,0,52,0],mt:"triangle",mv:.08,bt:"sine",bv:.06,md:.6,bd:.45},
  // 答題時：和村子一樣的安靜讀書曲
  study:{bpm:80,mel:[77,0,0,0,81,0,79,0, 76,0,0,0,79,0,76,0, 74,0,0,0,77,0,74,0, 72,0,76,0,79,0,0,0],bass:[41,48,52,57,41,48,52,57, 40,47,52,55,40,47,52,55, 38,45,50,53,38,45,50,53, 36,43,48,52,36,43,48,52],mt:"sine",mv:.09,bt:"triangle",bv:.05,md:.6,bd:.35}},
 home:"town",
 want(){return(typeof Q!=="undefined"&&Q)?"study":this.home},
 sync(){const on=this.st.m>=2&&this.ctx&&this.ctx.state==="running"&&!document.hidden,th=this.want();
  if(!on){if(this.timer){clearInterval(this.timer);this.timer=null}this.theme="";return}
  if(this.theme!==th||!this.timer){this.theme=th;this.step=0;this.next=this.ctx.currentTime+.1;if(this.timer)clearInterval(this.timer);this.timer=setInterval(()=>this.sched(),100)}},
 sched(){const T=this.TH[this.theme];if(!T||!this.ctx)return;const dur=60/T.bpm/2;
  while(this.next<this.ctx.currentTime+.35){const i=this.step%T.mel.length,t=this.next;
   if(T.mel[i])this.tone(this.f(T.mel[i]),t,T.md,T.mt,T.mv);if(T.bass[i])this.tone(this.f(T.bass[i]),t,T.bd,T.bt,T.bv);
   this.step++;this.next+=dur}},
 mount(){if(document.getElementById("aubtn"))return;const b=document.createElement("button");b.id="aubtn";b.textContent=this.icon();b.setAttribute("aria-label","音效與音樂");b.onclick=e=>{e.stopPropagation();AU.cycle()};document.body.appendChild(b)}
};
(function(){const st=document.createElement("style");st.textContent="#aubtn{position:fixed;right:10px;bottom:12px;width:42px;height:42px;border-radius:50%;border:3px solid #3a2a1a;background:rgba(255,247,228,.95);font-size:19px;line-height:1;padding:0;z-index:999;cursor:pointer;box-shadow:2px 2px 0 rgba(0,0,0,.25)}";document.head.appendChild(st)})();
document.addEventListener("pointerdown",e=>{AU.unlock();AU.sync();if(AU.st.m>=1&&e.target.closest&&e.target.closest("button")&&e.target.id!=="aubtn")AU.sfx("tap")},true);
document.addEventListener("visibilitychange",()=>AU.sync());
AU.mount();setInterval(()=>AU.sync(),700);
