/* ===== 社會港口・釣魚（fish.js）=====
   由 build.py 在 cave.js 之後嵌入。依賴：S、save、render、go、screen、cur、grade、gain、AU、esc、nav、today、wkWeek、goalCheck、ask */
const SOCD=__SOCDATA__;
(function(){
const FS2_LIVE=__FS2LIVE__,fs2On=()=>FS2_LIVE||location.pathname.indexOf("/preview/")>=0,FB="harbor/img/";
// ---------- 魚、垃圾、裝備 ----------
const SZ=["小魚","中魚","大魚","稀有","魚王"],SZC=[2,3,5,8,15],SZK=["#8fd18f","#7fc0f0","#f2c14e","#c98cf0","#ff8a5a"];
const FISH0=[
 {id:"dx",n:"丁香魚",s:0,lv:1,f:"很小的銀色魚，常和花生一起炒成小菜。",g:{L:10,H:4,c:["#7d93a6","#e8eef3","#9fb2c2"],pat:"lat"}},
 {id:"jj",n:"竹筴魚",s:0,lv:1,f:"臺灣沿海常見的小型魚，身體側邊有一排硬硬的鱗片。",g:{L:13,H:5,c:["#5f8a9e","#dfe9ee","#8fb0bf"],pat:"lat"}},
 {id:"sm",n:"虱目魚",s:1,lv:1,f:"臺南、高雄常見的養殖魚，可以煮成虱目魚粥。",g:{L:18,H:6,c:["#7f9bb0","#eef4f7","#9db9cb"]}},
 {id:"bd",n:"白帶魚",s:1,lv:1,f:"身體又長又扁、銀白色，看起來像一條帶子。",g:{L:28,H:4,c:["#b9c7d4","#f3f6f9","#d7e1ea"],shape:"ribbon"}},
 {id:"wy",n:"烏魚",s:1,lv:1,f:"冬天會游到臺灣西南沿海，烏魚子很有名。",g:{L:17,H:6,c:["#5b6670","#c9d0d6","#7a858f"],pat:"lat"}},
 {id:"sb",n:"石斑魚",s:2,lv:1,f:"身上有很多斑點，臺灣養殖很多，也會賣到國外。",g:{L:17,H:8,c:["#8a6a4a","#d9c4a0","#6e5236"],pat:"spots",tail:"round"}},
 {id:"qy",n:"鯖魚",s:1,lv:2,f:"背上有藍綠色波浪花紋，宜蘭南方澳捕得很多。",g:{L:16,H:6,c:["#3f8f8a","#e6eef0","#2c6a66"],pat:"wave"}},
 {id:"qd",n:"秋刀魚",s:1,lv:2,f:"身體細長像一把刀，名字裡的秋天是牠最多的季節。",g:{L:21,H:4,c:["#45607e","#e3e9ef","#6a84a0"],bill:2}},
 {id:"gt",n:"鬼頭刀",s:2,lv:2,f:"身體金黃帶綠，額頭高高的，臺灣東部海域常見。",g:{L:19,H:8,c:["#3f9a6a","#f2d24a","#2d7a50"],shape:"blunt",pat:"dots"}},
 {id:"qi",n:"旗魚",s:3,lv:3,f:"嘴巴又尖又長像一把劍，臺東成功是有名的旗魚漁港。",g:{L:20,H:6,c:["#2f4f8a","#dfe6ef","#3d66b0"],bill:7,sail:1}},
 {id:"fc",n:"翻車魚",s:3,lv:3,f:"身體又圓又扁，又叫曼波魚，花蓮外海常常看得到。",g:{L:14,H:12,c:["#8b98a8","#e9edf2","#76828f"],shape:"sun"}},
 {id:"hw",n:"黑鮪魚",s:4,lv:1,f:"屏東東港的黑鮪魚很有名，每年春夏有黑鮪魚季。",g:{L:22,H:9,c:["#1f2f5a","#e1e7ef","#f2c14e"],pat:"finlets"}},
 {id:"wz",n:"午仔魚",s:1,lv:1,n2:1,f:"胸鰭下面有幾條像鬍鬚的細絲，臺灣西南沿海養殖很多。"},
 {id:"bc",n:"白鯧魚",s:1,lv:2,n2:1,f:"身體又扁又圓、銀白色，可以煮成好吃的鯧魚米粉。"},
 {id:"hg",n:"紅甘",s:2,lv:2,n2:1,f:"游得又快又有力，是釣客很喜歡挑戰的大魚。"},
 {id:"jy",n:"鰹魚",s:2,lv:3,n2:1,f:"游得很快，常常被做成柴魚片，臺灣東部海域捕得到。"},
 {id:"hq",n:"黃鰭鮪",s:3,lv:4,n2:1,f:"背鰭和臀鰭是亮黃色的鮪魚，常做成生魚片或鮪魚罐頭。"},
 {id:"ld",n:"龍膽石斑",s:3,lv:4,n2:1,f:"石斑魚裡最大的一種，可以長到兩公尺以上，臺灣有養殖。"}
];
const FISH=FISH0.filter(x=>!x.n2||fs2On());
const JUNK=[{n:"舊靴子",k:"boot"},{n:"寶特瓶",k:"bottle"},{n:"鐵罐",k:"can"},{n:"塑膠袋",k:"bag"},{n:"破漁網",k:"net"}];
const ROD=[{n:"竹竿",t:0,cost:0,p:0,k:0,c:"#b98b4e",st:"一開始就有的釣竿"},{n:"玻璃纖維竿",t:1,cost:60,p:.1,k:0,c:"#7fae5a",st:"答對時 10% 機會魚大一級"},{n:"碳纖維竿",t:2,cost:150,p:.2,k:0,c:"#3f7fd0",st:"答對時 20% 機會魚大一級"},{n:"金竿",t:3,cost:300,p:.35,k:.05,c:"#e2b33a",st:"答對時 35% 機會魚大一級，魚王機會變大"}];
const BAIT={cost:10,max:5,st:"這一輪答錯一次，連續答對不會歸零"};
const HL1=[{n:"小碼頭",cost:0,st:"可以釣到小魚、中魚、大魚"},{n:"漁船",cost:200,st:"新的魚：鯖魚、秋刀魚、鬼頭刀"},{n:"燈塔",cost:500,st:"稀有魚：旗魚、翻車魚"},{n:"漁港",cost:1000,st:"魚王出現的機會變大"}];
const HL2=[{n:"小漁村碼頭",cost:0,st:"可以釣到小魚、中魚、大魚"},{n:"南方澳漁港",cost:200,st:"新的魚：鯖魚、秋刀魚、鬼頭刀、白鯧魚、紅甘"},{n:"成功漁港",cost:500,st:"稀有魚：旗魚、翻車魚，還有鰹魚"},{n:"東港漁港",cost:1000,st:"稀有魚：黃鰭鮪、龍膽石斑，魚王出現的機會變大"}];
const HL=fs2On()?HL2:HL1;
const QC=["#a58a62","#b9c4d0","#ffd24a","#4ac8ff"],QN=["入門","普通","精良","稀有"];
function FS(){if(!S.fish)S.fish={lv:1,rod:0,bait:0,useBait:true,dex:{},unit:"all",runs:0,best:0,kings:0};const f=S.fish;if(!f.dex)f.dex={};if(!f.unit)f.unit="all";return f}
const units=()=>SOCD[grade()]||[];
window.fsOpen=()=>units().length>0;
window.fsAccTxt=function(){try{if(!fsOpen())return"社會題庫準備中";const f=FS(),n=Object.keys(f.dex).length;return f.runs?"已釣 "+f.runs+" 輪・圖鑑 "+n+" / "+FISH.length:"還沒開始釣魚"}catch(e){return"還沒開始釣魚"}};
const poolAll=()=>{const out=[];units().forEach(u=>u.qs.forEach((q,i)=>out.push(Object.assign({},q,{id:u.id+"-"+i,uid:u.id,uname:u.name}))));return out};
const isWeak=q=>{const s=S.qstat[q.id];return !!(s&&s.c<s.a)};
const weakCount=()=>poolAll().filter(isWeak).length;
function pickQs(n){const all=poolAll(),u=FS().unit;let pl=u==="weak"?all.filter(isWeak):u==="all"?all:all.filter(q=>q.uid===u);if(!pl.length)pl=all;
 const w=pl.map(q=>{const s=S.qstat[q.id];return[q,1+2*(s&&s.a?(s.a-s.c)/s.a:0)+(s&&s.a?0:.6)+Math.random()*1.2]}).sort((a,b)=>b[1]-a[1]).map(x=>x[0]);
 const out=[];let i=0;while(out.length<n){out.push(w[i%w.length]);i++}return out}
function shuffleQ(q){const o=q.o.map((t,i)=>({t,ok:i===q.a}));for(let i=o.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[o[i],o[j]]=[o[j],o[i]]}return Object.assign({},q,{opts:o})}
// ---------- 像素圖 ----------
const R=(g,x,y,w,h,k)=>{g.fillStyle=k;g.fillRect(Math.round(x),Math.round(y),w,h)};
function SP(g,rows,pal,ox,oy){for(let y=0;y<rows.length;y++){const r=rows[y];for(let x=0;x<r.length;x++){const k=pal[r[x]];if(k)R(g,ox+x,oy+y,1,1,k)}}}
function LN(g,x0,y0,x1,y1,k){const n=Math.max(1,Math.round(Math.max(Math.abs(x1-x0),Math.abs(y1-y0))));for(let i=0;i<=n;i++)R(g,x0+(x1-x0)*i/n,y0+(y1-y0)*i/n,1,1,k)}
function CIR(g,cx,cy,r,k){for(let y=-r;y<=r;y++)for(let x=-r;x<=r;x++)if(x*x+y*y<=r*r+r)R(g,cx+x,cy+y,1,1,k)}
const FW=36,FH=20;
function mkFish(sp){const g0=sp.g,W=FW,H=FH,M=[];for(let y=0;y<H;y++)M.push(new Array(W).fill(null));
 const set=(x,y,k)=>{x=Math.round(x);y=Math.round(y);if(x>=0&&y>=0&&x<W&&y<H)M[y][x]=k};
 const [back,belly,fin]=g0.c,L=g0.L,Hh=g0.H,bill=g0.bill||0,tl=g0.shape==="ribbon"?0:g0.shape==="sun"?2:Math.max(3,Math.round(Hh*.7));
 const tot=bill+L+tl,ox=Math.floor((W-tot)/2)+bill,cy=Math.floor(H/2)+(g0.sail?2:0);
 // 背鰭、帆
 if(g0.shape==="sun"){for(let i=0;i<5;i++){set(ox+L*.55,cy-Hh/2-i,fin);set(ox+L*.55+1,cy-Hh/2-i+1,fin);set(ox+L*.55,cy+Hh/2+i,fin);set(ox+L*.55+1,cy+Hh/2+i-1,fin)}}
 else if(g0.sail){for(let x=0;x<L*.6;x++){const h=Math.round(5*Math.sin(Math.PI*x/(L*.6)));for(let i=1;i<=h;i++)set(ox+L*.2+x,cy-Hh/2-i+1,fin)}}
 else if(g0.shape!=="ribbon"){const dx=ox+L*.4;for(let i=0;i<4;i++)for(let j=0;j<=2-Math.floor(i*.7);j++)set(dx+i,cy-Hh/2-j,fin)}
 // 身體
 for(let x=0;x<L;x++){const nx=(x+.5)/L*2-1;let hh;
  if(g0.shape==="ribbon")hh=Hh/2*(x<2?.5:1)*(1-Math.max(0,(x-L*.7)/(L*.3))*.85);
  else if(g0.shape==="sun")hh=Hh/2*Math.sqrt(Math.max(0,1-nx*nx*.85));
  else if(g0.shape==="blunt")hh=Hh/2*(nx<-.5?.9+.1*(1+nx):Math.sqrt(Math.max(0,1-Math.pow(Math.max(0,nx),2)))*(1-Math.max(0,nx-.6)*.9));
  else hh=Hh/2*Math.sqrt(Math.max(0,1-nx*nx))*(nx>0?1-nx*.35:1);
  hh=Math.max(.6,hh);
  for(let y=Math.ceil(cy-hh);y<cy+hh;y++){const ny=(y+.5-cy)/hh;set(ox+x,y,ny<.05?back:belly)}}
 // 花紋
 if(g0.pat==="lat")for(let x=2;x<L-2;x++)set(ox+x,cy,fin);
 if(g0.pat==="wave")for(let x=3;x<L-2;x++)set(ox+x,cy-Hh/2+1+((x>>1)%2),fin);
 if(g0.pat==="spots")for(let k=0;k<9;k++){const x=4+((k*5)%(L-6)),y=cy-Hh/2+2+((k*3)%(Hh-3));set(ox+x,y,fin)}
 if(g0.pat==="dots")for(let x=5;x<L-3;x+=3)set(ox+x,cy-1,fin);
 if(g0.pat==="finlets")for(let x=Math.round(L*.6);x<L-1;x+=2){set(ox+x,cy-Hh/2,fin);set(ox+x,cy+Hh/2-1,fin)}
 // 尾巴
 const tx=ox+L;if(g0.shape==="sun"){for(let y=-Hh/2+1;y<Hh/2-1;y++){set(tx,cy+y,fin);set(tx+1,cy+y,fin)}}
 else if(tl){for(let i=0;i<tl;i++){const s=Math.round((i+1)*(Hh*.55)/tl)+1;if(g0.tail==="round"){for(let y=-s+1;y<s;y++)set(tx+i,cy+y,fin)}else{set(tx+i,cy-s,fin);set(tx+i,cy-s+1,fin);set(tx+i,cy+s-1,fin);set(tx+i,cy+s-2,fin);if(i<2)for(let y=-1;y<=0;y++)set(tx+i,cy+y,fin)}}}
 // 嘴、眼
 if(bill)for(let i=1;i<=bill;i++)set(ox-i,cy-(g0.sail?0:0),"#3a3a3a");
 const ex=ox+Math.max(2,Math.round(L*.12)),ey=Math.round(cy-Math.max(1,Hh*.2));
 // 外框
 const out=M.map(r=>r.slice());for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(!M[y][x]){let n=0;[[1,0],[-1,0],[0,1],[0,-1]].forEach(d=>{const a=M[y+d[1]]&&M[y+d[1]][x+d[0]];if(a&&a!=="#3a3a3a")n++});if(n)out[y][x]="#1d2a33"}
 out[ey]&&(out[ey][ex]="#111");if(out[ey]&&out[ey][ex+1]&&g0.L>12)out[ey][ex+1]="#111";if(out[ey-1]&&g0.L>12)out[ey-1][ex]="#fff";
 const cv=document.createElement("canvas");cv.width=W;cv.height=H;const g=cv.getContext("2d");for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(out[y][x])R(g,x,y,1,1,out[y][x]);return cv}
const JS={
 boot:{r:["....KKKKKK....","....KBBBBK....","....KBMBBK....","....KBBBBK....","....KBBMBK....","....KBBBBKKKK.","...KBBBBBBBBBK","...KBBBBBBBBBK","...KCCCCCCCCCK","...KKKKKKKKKKK",".....GG....GG.","....GGG...GGG."],p:{K:"#3b2a1e",B:"#7a5236",M:"#a07450",C:"#5a3a24",G:"#3f9a5a"}},
 bottle:{r:["......KK......",".....KWWK.....",".....KCCK.....","....KGGGGK....","...KGLGGGGK...","...KGLGGGGK...","...KGLGGGGK...","...KGGGGGGK...","...KGGGGGGK...","...KGGGGGGK...","...KGGGGGGK...","....KKKKKK...."],p:{K:"#25414a",W:"#ffffff",C:"#2d7fd0",G:"#9fdcd2",L:"#e8fbf6"}},
 can:{r:["..............","....KKKKKK....","...KSSSSSSK...","...KRRRRRRK...","...KRWWRRRK...","...KRRRRRRK...","...KRRWWWRK...","...KRRRRRRK...","...KRRRRRRK...","...KSSSSSSK...","....KKKKKK....",".....G...G...."],p:{K:"#3a2a2a",S:"#c9ced6",R:"#d0473c",W:"#ffffff",G:"#3f9a5a"}},
 bag:{r:["...KK....KK...","...KWK..KWK...","...KWWKKWWK...","...KWWWWWWK...","..KWWWWWWWWK..","..KWWLWWWWWK..","..KWWWWWLWWK..","..KWWWWWWWWK..","..KWWLWWWWWK..","...KWWWWWWK...","....KKKKKK....","..............",],p:{K:"#7a8a96",W:"#eef3f6",L:"#c7d3db"}},
 net:{r:["K..K..K..K..K.",".K.K.K.K.K.K..","..KK..KK..KK..","..K.K.K.K.K.K.",".K..K..K..K..K","K.K.K.K.K.K.K.","..K..K..K..K..",".K.K.K.K.K.K..","K...K...K...K.",".K.K.K.K.K.K..","..K..GG.K..K..","....GGG......."],p:{K:"#c48a3a",G:"#3f9a5a"}}};
function mkJunk(k){const d=JS[k],cv=document.createElement("canvas");cv.width=16;cv.height=14;SP(cv.getContext("2d"),d.r,d.p,1,1);return cv}
const SPR={},JSPR={};
const fishSpr=id=>SPR[id]||(SPR[id]=mkFish(FISH.find(f=>f.id===id)));
const junkSpr=k=>JSPR[k]||(JSPR[k]=mkJunk(k));
const URL_={};
function silhouette(src){const c=document.createElement("canvas");c.width=src.width;c.height=src.height;const g=c.getContext("2d");g.drawImage(src,0,0);g.globalCompositeOperation="source-atop";g.fillStyle="#56606b";g.fillRect(0,0,c.width,c.height);return c}
const fishURL=(id,sil)=>{const k=id+(sil?"s":"");return URL_[k]||(URL_[k]=(sil?silhouette(fishSpr(id)):fishSpr(id)).toDataURL())};
const junkURL=k=>URL_["j"+k]||(URL_["j"+k]=junkSpr(k).toDataURL());
const imgF=(id,w,sil)=>fs2On()?'<img src="'+FB+'f-'+id+'.webp" style="width:'+w+'px;display:block'+(sil?';filter:brightness(0) opacity(.35)':"")+'">':'<img src="'+fishURL(id,sil)+'" style="width:'+w+'px;image-rendering:pixelated;display:block">';
const imgJ=(k,w)=>fs2On()?'<img src="'+FB+'j-'+k+'.webp" style="width:'+w+'px;display:block">':'<img src="'+junkURL(k)+'" style="width:'+w+'px;image-rendering:pixelated;display:block">';
function rodURL(i){if(fs2On())return FB+"rod"+i+".webp";const k="r"+i;if(URL_[k])return URL_[k];const c=document.createElement("canvas");c.width=12;c.height=12;const g=c.getContext("2d");LN(g,1,11,10,1,ROD[i].c);LN(g,2,11,11,2,ROD[i].c);R(g,1,9,3,3,"#555");R(g,10,1,1,8,"#ddd");R(g,9,8,2,1,"#e2463c");return URL_[k]=c.toDataURL()}
function baitURL(){if(fs2On())return FB+"bait.webp";if(URL_.b)return URL_.b;const c=document.createElement("canvas");c.width=12;c.height=12;const g=c.getContext("2d");R(g,3,4,6,5,"#a8734a");R(g,4,3,4,1,"#a8734a");R(g,4,9,4,1,"#a8734a");R(g,4,5,1,1,"#e9c79a");R(g,6,6,1,1,"#e9c79a");R(g,7,4,1,1,"#e9c79a");return URL_.b=c.toDataURL()}
const imgU=(u,w)=>'<img src="'+u+'" style="width:'+w+'px;height:'+w+'px;'+(fs2On()?"object-fit:contain":"image-rendering:pixelated")+'">';
// ---------- 港口場景 ----------
const CL=["...WWW......",".WWWWWWW.WW.","WWWWWWWWWWWW",".SSSSSSSSSS."],CLP={W:"#ffffff",S:"#dceef9"};
const BOAT=["..........M...........","..........M...........","......WWWWMWW.........","......WGGWMGW.........","......WWWWWWW.........","HHHHHHHHHHHHHHHHHHHH..",".HHHHHHHHHHHHHHHHHHH..","..LLLLLLLLLLLLLLLLL...","...DDDDDDDDDDDDDDD...."],BOATP={M:"#6b4329",W:"#f4f4f4",G:"#6fb7e0",H:"#d0473c",L:"#f4f4f4",D:"#8a2e28"};
const KID=["...YYYYY....","..YYYYYYY...","..YRRRRRY...","YYYYYYYYYYY.","..SSSSSS....","..SSSSKS....","..SSSSSS....","...BBBB.....","..BBBBBBAA..","..BBWBBB....","..NNNNNN....","..NNNNNN....","...SS.SS....","...SS.SS....","...KK.KK...."],KIDP={Y:"#e8c25a",R:"#d0473c",S:"#f2c9a0",K:"#2b2b2b",B:"#3a78c9",W:"#ffffff",A:"#f2c9a0",N:"#24406e"};
const SH=["..XXXXXX....",".XXXXXXXX.XX","XXXXXXXXXXXX",".XXXXXXXX.XX","..XXXXXX...."];
function harbor(g,t,lv,o){o=o||{};const T=t/110;
 R(g,0,0,160,14,"#86ccf3");R(g,0,14,160,14,"#9dd7f6");R(g,0,28,160,16,"#b8e3f9");
 CIR(g,128,12,8,"#fff3b8");CIR(g,128,12,5,"#ffd75e");
 SP(g,CL,CLP,(T*.08)%200-30,8);SP(g,CL,CLP,(T*.05+90)%200-30,18);
 for(let x=0;x<90;x++){const h=Math.max(0,14*(1-Math.abs(x-26)/26))+Math.max(0,9*(1-Math.abs(x-64)/20));if(h>0){R(g,x,44-h,1,h,"#5f9d70");R(g,x,44-h,1,1,"#7cb886")}}
 R(g,126,40,34,4,"#6aa86a");R(g,124,43,36,1,"#e8d6a0");
 if(lv>=3){R(g,143,22,6,18,"#f4f4f4");for(let i=0;i<3;i++)R(g,143,25+i*6,6,3,"#d0473c");R(g,142,19,8,3,"#2b2b2b");R(g,143,20,6,1,(Math.floor(T/20)%2)?"#ffe28a":"#fff3b8");R(g,141,17,10,2,"#d0473c")}
 if(lv>=4){R(g,128,33,12,7,"#e9d8b0");R(g,127,31,14,2,"#b0563c");R(g,131,36,3,4,"#6b4329");R(g,136,35,2,2,"#6fb7e0");R(g,152,28,1,12,"#6b4329");R(g,153,28,5,3,(Math.floor(T/10)%2)?"#d0473c":"#e2463c")}
 R(g,0,44,160,16,"#3e9fdc");R(g,0,60,160,22,"#2f8acb");R(g,0,82,160,30,"#2774b0");
 for(let i=0;i<22;i++){const sx=(i*37+T*(.15+(i%3)*.08))%170-5,sy=47+(i*13)%62;R(g,sx,sy,(i%2)?4:2,1,sy<60?"#8ed2f4":"#5fb0e3")}
 if(lv>=2){const bob=Math.round(Math.sin(T/14));SP(g,BOAT,BOATP,92,35+bob);R(g,92,44+bob,20,1,"#7fc6ee")}
 const gg=Math.floor(T/8)%2,gx=(T*.4)%190-15;[[0,20],[30,26]].forEach(p=>{R(g,gx+p[0],p[1],2,1,"#444");R(g,gx+p[0]+2,p[1]+gg,1,1,"#444");R(g,gx+p[0]+3,p[1],2,1,"#444")});
 R(g,0,72,62,4,"rgba(0,0,0,0.18)");
 [4,28,54].forEach(px=>{R(g,px,72,4,40,"#7a5130");R(g,px+3,72,1,40,"#5e3d22");R(g,px-1,96+Math.round(Math.sin((T+px)/10)),6,1,"#7fc6ee")});
 R(g,0,66,62,6,"#c08a54");for(let k=0;k<62;k+=7)R(g,k,66,1,6,"#93653a");R(g,0,66,62,1,"#dcaa70");R(g,0,71,62,1,"#6e4626");
 R(g,58,58,3,8,"#7a5130");R(g,57,57,5,2,"#93653a");
 if(lv>=2){R(g,6,60,8,6,"#5b8fd0");R(g,6,60,8,1,"#3a6aa8");R(g,7,62,6,1,"#a9cdf0")}
 SP(g,KID,KIDP,34,54);
 const tipx=84,tipy=30,rodc=ROD[FS().rod].c;LN(g,43,63,tipx,tipy,rodc);R(g,tipx,tipy,1,1,"#2b2b2b");
 // 浮標
 const A=o.anim,now=t;let bx=96,by=84+Math.round(Math.sin(T/3)*1.4),showBob=true;
 if(A&&A.t==="cast"){const p=Math.min(1,(now-A.t0)/600);bx=tipx+(96-tipx)*p;by=tipy+(84-tipy)*p-Math.sin(p*Math.PI)*16;if(p>=1&&now-A.t0<900){const r=Math.round((now-A.t0-600)/40);R(g,96-r,87,1,1,"#e8f7ff");R(g,97+r,87,1,1,"#e8f7ff")}}
 if(o.bite&&!A){if(Math.floor(T/5)%3===0)by+=2;if(Math.floor(T/6)%2){R(g,26,40,8,10,"#ffffff");R(g,27,50,3,2,"#ffffff");R(g,29,42,2,5,"#e2463c");R(g,29,48,2,1,"#e2463c")}}
 let held=null;
 if(A&&A.t==="reel"){const e=now-A.t0;if(e<500){const p=e/500;bx=96-8*p;by=84+Math.sin(e/30)*2}else{showBob=false;const p=Math.min(1,(e-500)/700),hx=96+(46-96)*p,hy=84-Math.sin(p*Math.PI*.9)*46+(36-84)*p*.0;held={x:hx,y:p<1?84+(36-84)*p-Math.sin(p*Math.PI)*24:36,spr:A.spr,done:p>=1};if(p<.25){for(let i=0;i<5;i++)R(g,96+(i-2)*3,84-(e-500)/30-i%2*2,1,1,"#e8f7ff")}}}
 if(showBob){LN(g,tipx,tipy,bx,by-2,"#eef7fc");R(g,bx-1,by-3,3,3,"#e2463c");R(g,bx-1,by,3,2,"#ffffff");R(g,bx,by-5,1,2,"#2b2b2b");if(!A||A.t!=="cast"){const rr=(T/2)%10;R(g,bx-rr,by+3,1,1,"#a9dcf5");R(g,bx+1+rr,by+3,1,1,"#a9dcf5")}}
 else if(held){LN(g,tipx,tipy,held.x,held.y-6,"#eef7fc")}
 if(o.bite||(!A&&!o.idle))SP(g,SH,{X:"#1f5f8f"},101+Math.round(Math.sin(T/9)*2),96);
 if(held){const s=held.spr;g.drawImage(s,Math.round(held.x-s.width/2),Math.round(held.y-s.height/2));if(held.done&&A.ok){const k=Math.floor(T/3)%4;[[-14,-6],[12,-8],[-8,8],[14,6]].forEach((d,i)=>{if((i+k)%2)R(g,held.x+d[0],held.y+d[1],1,1,"#fff6b0")})}}
}
// ---------- 新港口畫面（家長 Gemini 熱血釣魚漫畫圖，2026-12-13）：FS2_LIVE=false 時只在試玩版 /preview/ 出現 ----------
const FI2={};let f2Ok=false,f2Ld=false;
const F2K=["bg0","bg1","bg2","bg3","j-boot","j-bottle","j-can","j-bag","j-net","turtle","rod0","rod1","rod2","rod3","bait","girl0","girl1","girl2","boy0","boy1","boy2"].concat(FISH.map(f=>"f-"+f.id));
function f2Load(){if(f2Ld||!fs2On())return;f2Ld=true;let n=F2K.length;F2K.forEach(k=>{const im=new Image();im.onload=im.onerror=()=>{if(--n===0)f2Ok=true};im.src=FB+k+".webp";FI2[k]=im})}
const f2Ready=()=>f2Ok&&fs2On();
const CW2=800,CH2=600,KIDH=172;
// 每級：fx,fy 腳底站的位置；wl 海平面；bx 浮標 x
const LAY2=[{fx:245,fy:206,wl:276,bx:490},{fx:195,fy:214,wl:296,bx:470},{fx:200,fy:216,wl:300,bx:480},{fx:345,fy:224,wl:286,bx:580}];
const GRIP={girl0:[.83,.40],boy0:[.79,.45],girl1:[.5,.18],boy1:[.62,.2]};
const RODP=[[4,290,260,1],[2,286,273,1],[2,288,276,4],[2,285,275,4]];
const kidK=p=>(grade()===4?"boy":"girl")+p;
const DK={};function dark(k){if(DK[k])return DK[k];const im=FI2[k];if(!im||!im.width)return null;const c=document.createElement("canvas");c.width=im.width;c.height=im.height;const g=c.getContext("2d");g.drawImage(im,0,0);g.globalCompositeOperation="source-atop";g.fillStyle="#0b3550";g.fillRect(0,0,c.width,c.height);return DK[k]=c}
let SW=[],swT=0;
function swPool(){const lv=FS().lv;return FISH.filter(x=>x.lv<=lv&&x.s<4)}
function swNew(L,i,fromEdge){const p=swPool(),fi=p[Math.floor(Math.random()*p.length)],dir=Math.random()<.5?-1:1;
 return{k:"f-"+fi.id,w:fi.s>=3?150:fi.s===2?120:fi.s===1?100:80,x:fromEdge?(dir<0?CW2+120:-120):80+Math.random()*(CW2-160),y:L.wl+70+((i*67+Math.random()*40)%(CH2-L.wl-140)),v:(.025+Math.random()*.035)*dir,ph:Math.random()*6}}
function swim(g,now,L,bite){const dt=Math.min(60,now-(swT||now));swT=now;
 if(SW.length!==4||SW.L!==L){SW=[0,1,2,3].map(i=>swNew(L,i,false));SW.L=L}
 SW.forEach((s,i)=>{let tx=null;
  if(bite&&i===0){tx=L.bx+(s.v<0?60:-60);const dx=tx-s.x;s.x+=Math.sign(dx)*Math.min(Math.abs(dx),Math.abs(s.v)*dt*1.5);s.y+=((L.wl+118)-s.y)*.04;if(Math.abs(dx)<4&&Math.floor(now/1600)%2)s.v=-s.v}
  else{s.x+=s.v*dt;if(s.x<-160||s.x>CW2+160)SW[i]=swNew(L,i,true)}
  const im=dark(s.k);if(!im)return;let w=s.w,h=w*im.height/im.width;if(h>w*.6){h=w*.6;w=h*im.width/im.height}const wob=Math.sin(now/260+s.ph)*3;
  g.save();g.globalAlpha=.5;g.translate(s.x,s.y+wob);if(s.v>0)g.scale(-1,1);g.drawImage(im,-w/2,-h/2,w,h);g.restore()})}
function drawRod(g,ri,hx,hy,ang,len){const im=FI2["rod"+ri];if(!im||!im.width)return null;const P=RODP[ri],sc=im.width/(im.width>200?im.width:1);
 const bx=P[0],by=P[1],tx=P[2],ty=P[3],a0=Math.atan2(ty-by,tx-bx),l0=Math.hypot(tx-bx,ty-by),s=len/l0;
 g.save();g.translate(hx,hy);g.rotate(ang-a0);g.scale(s,s);g.translate(-bx-(tx-bx)*.16,-by-(ty-by)*.16);g.drawImage(im,0,0);g.restore();
 const k=.84;return[hx+Math.cos(ang)*len*k,hy+Math.sin(ang)*len*k]}
function bobber(g,x,y){g.save();g.lineWidth=2.5;g.strokeStyle="#1a1a1a";g.fillStyle="#fff";g.beginPath();g.arc(x,y+2,8,0,Math.PI);g.fill();g.stroke();g.fillStyle="#e23b2e";g.beginPath();g.arc(x,y+2,8,Math.PI,0);g.fill();g.stroke();g.beginPath();g.moveTo(x,y-6);g.lineTo(x,y-14);g.stroke();g.restore()}
function ring(g,x,y,p){g.save();g.globalAlpha=Math.max(0,1-p);g.strokeStyle="#ffffff";g.lineWidth=3;g.beginPath();g.ellipse(x,y,10+p*55,3+p*12,0,0,Math.PI*2);g.stroke();g.restore()}
function spray(g,x,y,p){g.save();g.fillStyle="#ffffff";g.strokeStyle="#0b3550";g.lineWidth=1.5;for(let i=0;i<12;i++){const a=-Math.PI*(.15+.7*i/11),v=60+((i*37)%40);const px=x+Math.cos(a)*v*p,py=y+Math.sin(a)*v*p+140*p*p;g.globalAlpha=Math.max(0,1-p);g.beginPath();g.arc(px,py,4+i%3,0,Math.PI*2);g.fill();g.stroke()}g.restore()}
function outText(g,t,x,y,sz,fill,al){g.save();g.font="900 "+sz+"px 'PingFang TC','Noto Sans TC','Microsoft JhengHei',sans-serif";g.textAlign=al||"center";g.textBaseline="middle";g.lineJoin="round";g.lineWidth=sz/5;g.strokeStyle="#111";g.strokeText(t,x,y);g.fillStyle=fill;g.fillText(t,x,y);g.restore()}
function closeUp(g,now,A,e){const fi=FISH.find(x=>x.id===A.id);if(!fi)return;const D=1800,p=e/D,al=Math.min(1,e/140,(D-e)/260);if(al<=0)return;
 const king=fi.s===4,col=king?"#ff9a1f":SZK[fi.s];g.save();g.globalAlpha=al;
 const sk=king?Math.sin(e/25)*6*(1-p):0;g.translate(sk,0);
 g.fillStyle=king?"#b84a00":"#0c2238";g.fillRect(0,0,CW2,CH2);
 g.save();g.translate(CW2*.62,CH2*.5);g.rotate(e/2500);const n=36;for(let i=0;i<n;i++){g.fillStyle=i%2?col:(king?"#ffe14a":"#ffffff");g.globalAlpha=al*(i%2?.9:.55);g.beginPath();const a=i/n*Math.PI*2;g.moveTo(0,0);g.lineTo(Math.cos(a)*900,Math.sin(a)*900);g.lineTo(Math.cos(a+Math.PI*2/n)*900,Math.sin(a+Math.PI*2/n)*900);g.fill()}g.restore();g.globalAlpha=al;
 // 速度線
 g.strokeStyle="#ffffff";g.lineWidth=3;for(let i=0;i<14;i++){const y=(i*53+e*.9)%CH2;g.globalAlpha=al*.35;g.beginPath();g.moveTo(0,y);g.lineTo(150+(i*41)%120,y);g.stroke()}g.globalAlpha=al;
 const ki=FI2[kidK(1)],kz=1+.05*Math.min(1,p*3),kh=470*kz;if(ki&&ki.width)g.drawImage(ki,20,CH2-kh+60,ki.width*kh/ki.height,kh);
 const fm=FI2["f-"+fi.id];if(fm&&fm.width){const fw=fi.id==="fc"?300:430,fh=fw*fm.height/fm.width,sc=Math.min(1,.4+p*4);g.save();g.translate(CW2*.64,CH2*.5);g.rotate(Math.sin(e/120)*.08-.12);g.scale(sc,sc);g.shadowColor=king?"#ffe14a":"#ffffff";g.shadowBlur=30;g.drawImage(fm,-fw/2,-fh/2,fw,fh);g.restore()}
 if(king)for(let i=0;i<16;i++){const a=i*2.4+e/300,r=200+Math.sin(e/200+i)*40;g.fillStyle="#fff6b0";g.globalAlpha=al*Math.max(0,Math.sin(e/150+i));g.beginPath();g.arc(CW2*.64+Math.cos(a)*r,CH2*.5+Math.sin(a)*r*.6,5,0,Math.PI*2);g.fill()}g.globalAlpha=al;
 outText(g,king?"魚王！！":fi.s===3?"稀有魚！":"釣到了！",CW2*.64,70,king?78:64,king?"#ffe14a":"#ffffff");
 g.fillStyle="#111";g.fillRect(CW2*.42,CH2-92,CW2*.56,62);g.fillStyle=col;g.fillRect(CW2*.42+5,CH2-87,CW2*.56-10,52);
 outText(g,fi.n+"・"+SZ[fi.s],CW2*.70,CH2-61,34,"#ffffff");
 g.lineWidth=10;g.strokeStyle="#111";g.strokeRect(5,5,CW2-10,CH2-10);g.lineWidth=3;g.strokeStyle="#fff";g.strokeRect(13,13,CW2-26,CH2-26);
 g.restore()}
function harbor2(g,now,lv,o){const L=LAY2[lv-1],bg=FI2["bg"+(lv-1)],A=o.anim;g.imageSmoothingEnabled=true;
 const e=A?now-A.t0:0;
 if(A&&A.t==="reel"&&A.ok&&e>1150&&e<2950){closeUp(g,now,A,e-1150);return}
 g.drawImage(bg,0,0,CW2,CH2);
 swim(g,now,L,o.bite);
 let pose=0;if(A&&A.t==="reel")pose=A.ok?(e>380?1:0):(e>1150?2:0);if(o.pose!=null)pose=o.pose;
 const kk=kidK(pose),ki=FI2[kk],kh=KIDH,kw=ki.width*kh/ki.height,kx=L.fx-kw/2,bob=pose===0?Math.sin(now/420)*1.5:0,ky=L.fy-kh+bob;
 const ri=FS().rod;let tip=null;
 g.drawImage(ki,kx,ky,kw,kh);
 if(pose===0||pose===1){const G=GRIP[kk];tip=drawRod(g,ri,kx+kw*G[0],ky+kh*G[1],pose===0?-.72:-1.15,pose===0?175:165)}
 else drawRod(g,ri,L.fx-150,L.fy-6,.03,130);
 // 浮標、釣線
 let bx=L.bx,by=L.wl+Math.sin(now/300)*2,showB=true,item=null;
 if(o.bite&&!A&&Math.floor(now/900)%3===0)by+=6;
 if(A&&A.t==="cast"&&tip){const p=Math.min(1,e/600);bx=tip[0]+(L.bx-tip[0])*p;by=tip[1]+(L.wl-tip[1])*p-Math.sin(p*Math.PI)*70;if(p>=1)ring(g,L.bx,L.wl+4,(e-600)/500)}
 if(A&&A.t==="reel"){const it=A.ok?{k:"f-"+A.id,w:A.big?140:110}:{k:"j-"+A.jk,w:62};const im=FI2[it.k];
  if(e<450){by+=8+Math.sin(e/25)*4;item={im,w:it.w,x:L.bx+Math.sin(e/30)*6,y:L.wl+112,r:Math.sin(e/40)*.3};ring(g,L.bx,L.wl+4,(e%300)/300)}
  else if(e<1150){const p=(e-450)/700,tx=tip?tip[0]:L.fx+80,ty=tip?tip[1]+60:L.fy-80;showB=false;item={im,w:it.w,x:L.bx+(tx-L.bx)*p,y:L.wl+112+(ty-L.wl-112)*p-Math.sin(p*Math.PI)*60,r:Math.sin(e/50)*.5};spray(g,L.bx,L.wl,Math.min(1,(e-450)/600))}
  else{showB=false;if(!A.ok)item={im,w:it.w*.8,x:L.fx+58,y:L.fy-16,r:.2}}}
 if(tip&&showB){g.save();g.strokeStyle="rgba(255,255,255,.9)";g.lineWidth=2;g.beginPath();g.moveTo(tip[0],tip[1]);g.quadraticCurveTo((tip[0]+bx)/2,Math.max(tip[1],by)+20,bx,by-12);g.stroke();
  if(!(A&&A.t==="cast"&&e<600)){g.strokeStyle="rgba(255,255,255,.45)";g.lineWidth=1.5;g.beginPath();g.moveTo(bx,by+8);g.lineTo(bx,L.wl+105);g.stroke();g.fillStyle="#d8d8d8";g.beginPath();g.arc(bx,L.wl+108,3,0,Math.PI*2);g.fill()}
  g.restore();bobber(g,bx,by)}
 if(item&&tip&&!showB&&e<1150){g.save();g.strokeStyle="rgba(255,255,255,.9)";g.lineWidth=2;g.beginPath();g.moveTo(tip[0],tip[1]);g.lineTo(item.x,item.y-20);g.stroke();g.restore()}
 if(item&&item.im&&item.im.width){const h=item.w*item.im.height/item.im.width;g.save();g.translate(item.x,item.y);g.rotate(item.r);g.drawImage(item.im,-item.w/2,-h/2,item.w,h);g.restore()}
 if(pose===2&&A&&e>1150){const s=Math.floor(now/500)%2;g.save();g.fillStyle="#fff";g.strokeStyle="#111";g.lineWidth=3;const x=kx+kw+6,y=ky+8;g.beginPath();g.ellipse(x+70,y,76,30,0,0,Math.PI*2);g.fill();g.stroke();g.restore();outText(g,s?"又是垃圾…":"唉～",x+70,y,24,"#ffffff")}
 if(pose===1&&A&&e>=2950&&e<4200){outText(g,"耶！",kx+kw+34,ky+30-Math.min(16,(e-2950)/25),34,"#ffe14a")}}
function f2Junk(){if(!fs2On()||!F)return;const f=FS();f.jk=(f.jk||0)+1;if(f.jk%10)return;
 if(f.bait<BAIT.max){f.bait++;F.turtle={k:"bait"}}else{const c=gain(5);S.coins+=c;F.coins+=c;F.turtle={k:"coin",c}}}
const TIER=[[10,"彩虹框","fs2t4"],[6,"金框","fs2t3"],[3,"銀框","fs2t2"],[1,"銅框","fs2t1"]];
function tierOf(n){for(const t of TIER)if(n>=t[0])return t;return null}
function nextTier(n){const t=[1,3,6,10].find(x=>x>n);return t?"再釣 "+(t-n)+" 次換"+["銅框","銀框","金框","彩虹框"][[1,3,6,10].indexOf(t)]:"已經是最高級的彩虹框"}
function f2Loading(g){g.fillStyle="#1d5f8f";g.fillRect(0,0,CW2,CH2);outText(g,"港口準備中…",CW2/2,CH2/2,40,"#ffffff")}

// 遊戲選單的港口小圖（新畫面）：目前港口、姊弟拋竿、魚跳出水面
let THC=null;
if(typeof Scene!=="undefined"){const oTS=Scene.th_social;Scene.th_social=function(T){
 if(fs2On()){f2Load();if(f2Ready()){const c=ctx.canvas,w=480,h=216;if(c.width!==w){c.width=w;c.height=h;c.style.imageRendering="auto"}
  if(!THC){THC=document.createElement("canvas");THC.width=CW2;THC.height=CH2}const o=THC.getContext("2d"),lv=FS().lv,L=LAY2[lv-1];
  harbor2(o,T*1000,lv,{});
  const jp=(T%3.2)/1.3;if(jp<1){const ids=FISH.filter(x=>x.lv<=lv&&x.s>=1&&x.s<4),fi=ids[Math.floor(T/3.2)%ids.length],im=FI2["f-"+fi.id];
   if(im&&im.width){const fw=110,fh=fw*im.height/im.width,x=L.bx+90+jp*150,y=L.wl-Math.sin(jp*Math.PI)*120;o.save();o.translate(x,y);o.rotate(-0.9+jp*1.8);o.drawImage(im,-fw/2,-fh/2,fw,fh);o.restore();if(jp<.15||jp>.85)ring(o,jp<.5?L.bx+90:L.bx+240,L.wl+4,(jp<.5?jp:jp-.85)/.15)}}
  const g=c.getContext("2d");g.setTransform(1,0,0,1,0,0);g.imageSmoothingEnabled=true;const cw=720,ch=cw*h/w,cx=Math.max(0,Math.min(CW2-cw,L.fx-160)),cy=Math.max(0,Math.min(CH2-ch,L.fy-KIDH-28));
  g.drawImage(THC,cx,cy,cw,ch,0,0,w,h);return}}
 return oTS.apply(this,arguments)}}
window.fsThumb=function(g,T){if(fs2On()){f2Load();const im=FI2["bg"+(FS().lv-1)];if(f2Ready()&&im&&im.width){g.save();g.imageSmoothingEnabled=true;g.drawImage(im,0,im.height*.12,im.width,im.width*72/160,0,0,160,72);g.restore()}else{g.fillStyle="#1d5f8f";g.fillRect(0,0,160,72)}return}const old=g.getTransform?g.getTransform():null;g.save();g.translate(0,-28);harbor(g,T*1000,FS().lv,{idle:true});g.restore()};
// ---------- 一輪釣魚 ----------
let F=null,LOOP=0,cvEl=null;
window.fsStart=function(){if(!fsOpen())return;const f=FS();f.runs++;
 const qs=pickQs(10).map(shuffleQ);let bait=false;if(f.useBait&&f.bait>0){f.bait--;bait=true}
 F={qs,qi:0,combo:0,best:0,caught:[],junk:[],coins:0,newDex:[],bait,baitUsed:false,phase:"ask",fb:null,anim:{t:"cast",t0:performance.now()},miss:[],flagged:{},capped:false};
 AU.sfx("fscast");save();go("fsfish")};
function pickFish(q){const f=FS(),rod=ROD[f.rod];let s=Math.max(0,Math.min(2,(q.d||1)-1));
 if(F.combo>=3&&Math.random()<.3)s++;if(Math.random()<rod.p)s++;
 const kingP=F.combo>=3?.04+(f.lv>=4?.06:0)+rod.k:0;if(Math.random()<kingP)s=4;
 else s=Math.min(s,f.lv>=3?3:2);
 const pool=FISH.filter(x=>x.s===s&&x.lv<=f.lv);return pool[Math.floor(Math.random()*pool.length)]}
const curQ=()=>F.qs[F.qi];
window.fsPick=function(i){if(!F||F.phase!=="ask")return;const q=curQ(),ok=q.opts[i].ok;F.phase="fb";
 [[S.qstat,q.id],[S.ustat,q.uid]].forEach(p=>{const s=p[0][p[1]]||(p[0][p[1]]={a:0,c:0});s.a++;if(ok)s.c++});
 try{const w=wkWeek();if(w.days.indexOf(today())<0)w.days.push(today());if(ok)w.ans++}catch(e){}
 const fb={ok,q,pick:i};
 if(ok){S.total++;F.combo++;if(F.combo>F.best)F.best=F.combo;const fi=pickFish(q),f=FS(),base=SZC[fi.s],c=gain(base);S.coins+=c;F.coins+=c;if(c<base)F.capped=true;
  const isNew=!f.dex[fi.id];f.dex[fi.id]=(f.dex[fi.id]||0)+1;if(isNew)F.newDex.push(fi.id);if(fi.s===4)f.kings=(f.kings||0)+1;
  F.caught.push(fi.id);Object.assign(fb,{fish:fi,coins:c,base,isNew,combo:F.combo});F.anim={t:"reel",t0:performance.now(),ok:true,id:fi.id,spr:fs2On()?null:fishSpr(fi.id)};AU.sfx(fi.s===4?"fsking":"fscatch")}
 else{const j=JUNK[Math.floor(Math.random()*JUNK.length)];F.junk.push(j.k);F.miss.push(q);
  if(F.bait&&!F.baitUsed&&F.combo>0){F.baitUsed=true;fb.baitSave=true}else F.combo=0;
  Object.assign(fb,{junk:j});f2Junk();F.anim={t:"reel",t0:performance.now(),ok:false,jk:j.k,spr:fs2On()?null:junkSpr(j.k)};AU.sfx("fsjunk")}
 F.fb=fb;try{goalCheck()}catch(e){}save();fsPaint()};
window.fsRecycle=function(){if(!F||!F.fb||F.fb.ok||F.fb.rec)return;const c=gain(1);S.coins+=c;F.coins+=c;F.fb.rec=c||-1;AU.sfx("coin");save();fsPaint()};
window.fsFlag=function(){if(!F)return;const q=curQ();S.flags.push({q:q.q,type:"soc:"+q.id,t:today()});F.flagged[F.qi]=1;save();fsPaint()};
window.fsNext=function(){if(!F||F.phase!=="fb")return;if(F.qi>=9){fsFinish();return}F.qi++;F.phase="ask";F.fb=null;F.anim={t:"cast",t0:performance.now()};AU.sfx("fscast");fsPaint()};
function fsFinish(){const f=FS();if(F.caught.length>f.best)f.best=F.caught.length;F.phase="done";AU.sfx(F.caught.length>=7?"level":"bell");save();go("fsres")}
window.fsQuit=function(){F=null;go("fsmap")};
window.fsUnit=function(id){FS().unit=id;save();render()};
window.fsBaitToggle=function(){const f=FS();f.useBait=!f.useBait;save();render()};
window.fsBuy=function(kind,i){const f=FS();
 if(kind==="r"){if(f.rod+1!==i||S.coins<ROD[i].cost)return;S.coins-=ROD[i].cost;f.rod=i}
 else if(kind==="b"){if(f.bait>=BAIT.max||S.coins<BAIT.cost)return;S.coins-=BAIT.cost;f.bait++}
 else if(kind==="h"){const n=f.lv;if(n>=HL.length||S.coins<HL[n].cost)return;S.coins-=HL[n].cost;f.lv=n+1;AU.sfx("level");save();render();return}
 AU.sfx("coin");save();render()};
// ---------- 畫面 ----------
function loop(now){if(!cvEl||!document.body.contains(cvEl)){LOOP=0;cvEl=null;return}const g=cvEl.getContext("2d");g.imageSmoothingEnabled=false;
 const A=F&&screen==="fsfish"?F.anim:null;let a=A;if(a&&a.t==="cast"&&now-a.t0>(fs2On()?1100:900)){F.anim=null;a=null}
 if(fs2On()){if(f2Ready())harbor2(g,now,FS().lv,{anim:a,bite:screen==="fsfish"&&F&&F.phase==="ask"});else f2Loading(g);LOOP=requestAnimationFrame(loop);return}
 harbor(g,now,FS().lv,{anim:a,bite:screen==="fsfish"&&F&&F.phase==="ask",idle:screen!=="fsfish"});LOOP=requestAnimationFrame(loop)}
window.fsAfter=function(){f2Load();const el=document.getElementById("fsc");if(!el){if(LOOP)cancelAnimationFrame(LOOP);LOOP=0;cvEl=null;return}cvEl=el;if(screen==="fsfish"&&!F){go("fsmap");return}if(!LOOP)LOOP=requestAnimationFrame(loop)};
const chip=(t,c)=>'<span class="fsch"'+(c?' style="color:'+c+'"':"")+'>'+t+'</span>';
function hudHTML(){if(!F)return"";return chip("第 "+(F.qi+1)+" 竿 / 10")+chip(F.combo>=2?"連續答對 ×"+F.combo:F.bait&&!F.baitUsed?"魚餌保護中":"　",F.combo>=2?"#ffe28a":"#cfe9ff")+chip("+"+F.coins+" 金幣")}
const badge=s=>'<span class="fsbd" style="background:'+SZK[s]+'">'+SZ[s]+'</span>';
function qPanel(){if(!F)return"";const q=curQ(),fb=F.fb,long=q.opts.some(o=>o.t.length>8);let h='<div class="panel fsq"><b>'+(fb?"":"魚上鉤了！")+esc(q.q)+'</b></div><div class="choices'+(long?" one":"")+'">';
 h+=q.opts.map((o,i)=>fb?'<button disabled class="'+(o.ok?"cvok":i===fb.pick?"cvno":"")+'">'+(o.ok?"✔ ":i===fb.pick?"✘ ":"")+esc(o.t)+"</button>":'<button onclick="fsPick('+i+')">'+esc(o.t)+"</button>").join("")+"</div>";
 if(!fb)return h;
 if(fb.ok){const fi=fb.fish;h+='<div class="panel fscard"><div class="fsrow"><div class="fsimg">'+imgF(fi.id,108)+'</div><div><b style="font-size:19px">'+(fi.s===4?"魚王！":"")+fi.n+'</b><div style="margin-top:4px">'+badge(fi.s)+' <span class="fsbd" style="background:#f2c14e">+'+fb.coins+' 金幣</span></div>'+(fb.coins<fb.base?'<div class="sub" style="margin-top:4px">今天的金幣快領滿了</div>':"")+'</div></div><div class="sub" style="margin-top:8px">'+(fb.isNew?"<b>新收進圖鑑！</b>":"")+fi.f+'</div></div>';
  h+='<div class="fb ok" style="margin-top:8px"><div><b>✔ 答對了'+(fb.combo>=2?"，連續答對 ×"+fb.combo:"")+'</b><div style="margin-top:4px">'+esc(q.ex)+"</div></div></div>"}
 else{const j=fb.junk;h+='<div class="panel fscard"><div class="fsrow"><div class="fsimg">'+imgJ(j.k,72)+'</div><div><b style="font-size:19px">釣到'+j.n+'</b><div style="margin-top:4px;color:var(--bad);font-weight:900">正確答案：'+esc(q.o[q.a])+"</div></div></div>"+'<div style="margin-top:8px">'+esc(q.ex)+'</div><div class="sub" style="margin-top:6px">這題已加入弱項，之後會常出現。'+(fb.baitSave?"魚餌幫你保住了連續答對！":"")+"</div>"+
  (fb.rec?'<div class="sub" style="margin-top:8px">'+(fb.rec>0?"♻ 丟進回收桶了，+1 金幣":"♻ 丟進回收桶了（今天金幣已領滿）")+"</div>":'<button style="width:100%;margin-top:8px;min-height:46px" onclick="fsRecycle()">♻ 丟進回收桶 +1 金幣</button>')+"</div>"}
 h+='<button class="main" style="margin-top:10px" onclick="fsNext()">'+(F.qi>=9?"看結果":"下一竿 ▶")+'</button><div style="text-align:center;margin-top:8px">'+(F.flagged[F.qi]?'<span class="sub">已標記，請家長檢查這題</span>':'<button class="link" onclick="fsFlag()">這題怪怪的</button>')+"</div>";return h}
function fsPaint(){const a=document.getElementById("fsqw");if(a)a.innerHTML=qPanel();const b=document.getElementById("fshud");if(b)b.innerHTML=hudHTML();if(F&&F.fb)setTimeout(()=>{},0)}
const stage=(extra)=>fs2On()?'<div id="fsw" class="fswrap fs2"><canvas id="fsc" width="800" height="600"></canvas>'+(extra||"")+'</div>':'<div id="fsw" class="fswrap"><canvas id="fsc" width="160" height="112"></canvas>'+(extra||"")+'</div>';
const unitSel=()=>{const f=FS(),us=units();return'<select class="inp" onchange="fsUnit(this.value)" style="width:100%;font-size:16px">'+[{id:"all",name:"全部混合"},{id:"weak",name:"只練弱項（目前有 "+weakCount()+" 題）"}].concat(us.map(u=>{const s=S.ustat[u.id];return{id:u.id,name:u.name+(s&&s.a?"（正確率 "+Math.round(s.c/s.a*100)+"%）":"")}})).map(u=>'<option value="'+u.id+'"'+(f.unit===u.id?" selected":"")+">"+esc(u.name)+"</option>").join("")+"</select>"};
V.fsmap=function(){const f=FS();let h='<h1>⚓ 社會港口</h1><p class="sub" style="margin-bottom:10px">答對釣到魚，答錯會釣到垃圾。每輪 10 竿，不計時。</p>';
 if(!fsOpen())return h+'<div class="panel">這個年級的社會題庫還在準備中。</div>'+nav();
 h+=stage(chip("港口 Lv"+f.lv+" "+HL[f.lv-1].n));
 h+='<div class="panel" style="margin-top:12px"><div class="row" style="gap:10px;align-items:center;flex-wrap:wrap">'+imgU(rodURL(f.rod),32)+"<b>"+ROD[f.rod].n+'</b>'+imgU(baitURL(),28)+"<span>魚餌 ×"+f.bait+'</span><button class="link" style="margin-left:auto" onclick="go(\'fsdex\')">魚圖鑑 '+Object.keys(f.dex).length+" / "+FISH.length+"</button></div>";
 if(f.bait>0)h+='<label class="fsck"><input type="checkbox" '+(f.useBait?"checked":"")+' onchange="fsBaitToggle()"> 這一輪帶魚餌（'+BAIT.st+'）</label>';
 h+='<div class="sub" style="margin-top:6px">釣竿和魚餌到下方「商城」的港口商店買。</div></div>';
 if(fs2On()){const jk=f.jk||0;h+='<div class="panel item"><img src="'+FB+'turtle.webp" style="width:52px;flex:none"><div class="t"><b>海龜的朋友</b><div class="sub">撈起垃圾 '+jk+' 件。再撈 '+(10-jk%10)+' 件，海龜會來送禮物。</div></div></div>'}
 const n=f.lv;h+='<div class="panel"><div class="row"><b>港口：Lv'+n+" "+HL[n-1].n+"</b>"+(n<HL.length?'<button '+(S.coins<HL[n].cost?"disabled":"")+' onclick="fsBuy(\'h\')" style="min-height:40px">升級 <i class="coin"></i>'+HL[n].cost+"</button>":'<span class="chip">已滿級</span>')+'</div><div class="sub" style="margin-top:4px">'+(n<HL.length?"升到 Lv"+(n+1)+" "+HL[n].n+"："+HL[n].st:"港口已經是最熱鬧的漁港了！")+"</div></div>";
 h+='<h2>今天練哪個範圍？</h2><div class="panel">'+unitSel()+"</div>";
 return h+'<button class="main" onclick="fsStart()">出發釣魚（10 竿）</button>'+nav()};
V.fsfish=function(){if(!F)return"";return'<div class="row" style="margin-bottom:8px;gap:8px"><span class="chip" style="white-space:nowrap">⚓ 港口釣魚</span><span style="flex:1"></span><button class="link" onclick="ask(\'要離開這一輪嗎？已經釣到的魚和金幣會留著。\',fsQuit)">離開</button></div>'+stage('<div id="fshud" class="fshud">'+hudHTML()+"</div>")+'<div id="fsqw" style="margin-top:12px">'+qPanel()+"</div>"};
V.fsres=function(){if(!F)return"";const n=F.caught.length;let h="<h1>"+(n>=8?"🎉 大豐收！":n>=5?"🎣 收穫不錯！":"🌊 再接再厲！")+"</h1>";
 const cnt={};F.caught.forEach(id=>cnt[id]=(cnt[id]||0)+1);
 h+='<div class="panel"><div class="big">'+n+" / 10</div><p class=\"sub\" style=\"text-align:center\">釣到 "+n+" 條魚，最高連續答對 "+F.best+'</p><div style="text-align:center;margin-top:6px"><b>🪙 +'+F.coins+" 金幣</b>"+(F.capped?' <span class="sub">今天的金幣快領滿了</span>':"")+"</div>";
 if(n)h+='<div class="fsgrid" style="margin-top:10px">'+Object.keys(cnt).map(id=>{const fi=FISH.find(x=>x.id===id);return'<div class="fscell">'+imgF(id,72)+"<b>"+fi.n+" ×"+cnt[id]+"</b>"+badge(fi.s)+(F.newDex.indexOf(id)>=0?'<span class="sub">新！</span>':"")+"</div>"}).join("")+"</div>";
 if(F.junk.length)h+='<div class="sub" style="margin-top:8px;text-align:center">另外撈起 '+F.junk.length+" 件垃圾，海邊變乾淨了。</div>";
 if(fs2On()&&F.turtle)h+='<div class="fs2tt"><img src="'+FB+'turtle.webp"><div><b>海龜來道謝了！</b><div>謝謝你把海裡的垃圾撈起來，'+(F.turtle.k==="bait"?"送你 1 個魚餌。":"送你 "+(F.turtle.c||0)+" 金幣。")+'</div></div></div>';
 h+="</div>";
 if(F.miss.length){h+='<div class="panel"><b>這輪答錯的題目</b>'+F.miss.map(q=>'<div style="margin-top:8px"><div>'+esc(q.q)+'</div><div class="sub">答案：'+esc(q.o[q.a])+"　"+esc(q.ex)+"</div></div>").join("")+'<div class="sub" style="margin-top:8px">這些題目已加入弱項。</div></div>'}
 return h+'<button class="main" onclick="fsStart()">🎣 再釣一輪</button><button class="main" style="margin-top:10px;background:var(--btn)" onclick="go(\'fsdex\')">看魚圖鑑</button><button class="main" style="margin-top:10px;background:var(--btn)" onclick="go(\'fsmap\')">回港口</button>'};
V.fsdex=function(){const f=FS();if(fs2On())return dex2(f);let h='<div class="row" style="margin-bottom:10px"><button class="link" onclick="go(\'fsmap\')">← 回港口</button><span class="chip">'+Object.keys(f.dex).length+" / "+FISH.length+'</span></div><h1>🐟 魚圖鑑</h1><p class="sub" style="margin-bottom:10px">都是臺灣常見或有名的魚。答對題目就能釣到。</p>';
 FISH.forEach(fi=>{const got=f.dex[fi.id];h+='<div class="panel item"><div class="fsimg" style="width:84px;flex:none">'+imgF(fi.id,84,!got)+'</div><div class="t"><b>'+(got?fi.n:"？？？")+"</b> "+badge(fi.s)+'<div class="sub">'+(got?fi.f+"（釣到 "+got+" 次）":fi.lv>f.lv?"港口升到 Lv"+fi.lv+" "+HL[fi.lv-1].n+" 才會出現":fi.s===4?"連續答對 3 題以上，有機會遇到":"還沒釣到")+"</div></div></div>"});
 return h+nav()};
function dex2(f){let h='<div class="row" style="margin-bottom:10px"><button class="link" onclick="go(\'fsmap\')">← 回港口</button><span class="chip">'+Object.keys(f.dex).length+" / "+FISH.length+'</span></div><h1>🐟 魚卡收藏冊</h1><p class="sub" style="margin-bottom:10px">都是臺灣常見或有名的魚。同一種魚釣越多次，卡框越漂亮：銅、銀、金、彩虹。</p><div class="fs2dex">';
 FISH.forEach(fi=>{const n=f.dex[fi.id]||0,t=tierOf(n);h+='<div class="fs2card '+(t?t[2]:"fs2t0")+'"><div class="fs2pic">'+imgF(fi.id,fi.id==="fc"?92:128,!n)+'</div><b>'+(n?fi.n:"？？？")+"</b>"+badge(fi.s)+'<div class="sub">'+(n?fi.f:fi.lv>f.lv?"港口升到 Lv"+fi.lv+" "+HL[fi.lv-1].n+" 才會出現":fi.s===4?"連續答對 3 題以上，有機會遇到":"還沒釣到")+"</div>"+(n?'<div class="fs2n">'+(t?t[1]+"・":"")+"釣到 "+n+" 次<br>"+nextTier(n)+"</div>":"")+"</div>"});
 return h+"</div>"+nav()}
window.fsShopHTML=function(cat){const f=FS();let rows="";if(["r","b","h"].indexOf(cat)<0)cat="r";
 const row=(ic,nm,tag,st,btn)=>{rows+='<div class="panel item"><span class="eic">'+ic+'</span><div class="t"><b>'+nm+"</b> "+(tag||"")+'<div class="sub">'+st+"</div></div>"+btn+"</div>"};
 const qt=t=>'<span style="font-size:11px;background:'+QC[t]+';color:#1a1220;border-radius:6px;padding:1px 6px;font-weight:900;white-space:nowrap;display:inline-block">'+QN[t]+"</span>";
 if(cat==="r")ROD.forEach((r,i)=>{if(!i)return;const own=f.rod>=i,next=f.rod+1===i;row(imgU(rodURL(i),44),"釣竿："+r.n,qt(r.t),r.st,own?'<span class="chip">已購買</span>':!next?'<span class="chip" style="white-space:nowrap">先買前一支</span>':'<button '+(S.coins<r.cost?"disabled":"")+' onclick="fsBuy(\'r\','+i+')"><i class="coin"></i>'+r.cost+"</button>")});
 if(cat==="b")row(imgU(baitURL(),44),"魚餌","",BAIT.st+"（有 "+f.bait+" 個，最多 "+BAIT.max+"）",f.bait>=BAIT.max?'<span class="chip">滿了</span>':'<button '+(S.coins<BAIT.cost?"disabled":"")+' onclick="fsBuy(\'b\')"><i class="coin"></i>'+BAIT.cost+"</button>");
 if(cat==="h")HL.forEach((l,i)=>{if(!i)return;const own=f.lv>i,next=f.lv===i;row(fs2On()?'<img src="'+FB+"bg"+i+'.webp" style="width:64px;height:48px;object-fit:cover;border-radius:6px;flex:none">':'<span style="font-size:34px">'+["","⛵","🗼","🏘️"][i]+"</span>","港口 Lv"+(i+1)+" "+l.n,"",l.st,own?'<span class="chip">已升級</span>':!next?'<span class="chip" style="white-space:nowrap">先升前一級</span>':'<button '+(S.coins<l.cost?"disabled":"")+' onclick="fsBuy(\'h\')"><i class="coin"></i>'+l.cost+"</button>")});
 return rows};
window.fsShopCount=function(){const f=FS();return[f.rod+f.lv-1,ROD.length-1+HL.length-1]};
window.fsWeakHTML=function(){if(!fsOpen())return"";let h="<h2>社會</h2>";
 units().forEach(u=>{const s=S.ustat[u.id],r=s&&s.a?Math.round(s.c/s.a*100):null;h+='<div class="panel"><div class="row"><b>'+u.name+'</b><span class="sub">'+(s?s.a:0)+' 題</span></div><div class="sub">'+u.tag+'</div><div class="bar" style="margin:8px 0 4px"><i style="width:'+(r||0)+'%"></i></div><div class="sub">'+(r===null?"還沒練習":"正確率 "+r+"%")+"</div></div>"});
 const bad=poolAll().filter(isWeak).sort((x,y)=>(S.qstat[y.id].a-S.qstat[y.id].c)-(S.qstat[x.id].a-S.qstat[x.id].c)).slice(0,5);
 if(bad.length)h+='<div class="panel"><b>常錯的社會題</b>'+bad.map(q=>'<div style="margin-top:6px">'+esc(q.q)+" → "+esc(q.o[q.a])+"</div>").join("")+"</div>";return h};
window.fsDbg=()=>({F,q:F&&curQ(),fishSpr,junkSpr});
// ---------- 樣式、音效、音樂 ----------
const st=document.createElement("style");st.textContent=".fswrap{position:relative;border:3px solid var(--edge);border-radius:8px;box-shadow:0 4px 0 var(--edge);overflow:hidden;background:#86ccf3}.fswrap canvas{display:block;width:100%;image-rendering:pixelated}.fshud{position:absolute;left:6px;right:6px;top:6px;display:flex;justify-content:space-between;gap:4px}.fswrap>.fsch{position:absolute;left:6px;top:6px}.fsch{background:rgba(20,40,60,.72);color:#fff;border-radius:12px;padding:2px 9px;font-size:13px;font-weight:900;white-space:nowrap}.fsq b{display:block;font-size:18px;line-height:1.5}.fscard{margin-top:10px}.fsrow{display:flex;gap:12px;align-items:center}.fsimg{background:#cfe9f7;border:2px solid var(--edge);border-radius:8px;padding:6px;display:flex;align-items:center;justify-content:center}.fsbd{display:inline-block;font-size:12px;font-weight:900;color:#1a1220;border-radius:8px;padding:1px 8px;white-space:nowrap}.fsgrid{display:grid;grid-template-columns:repeat(2,1fr);gap:8px}.fscell{display:flex;flex-direction:column;align-items:center;gap:3px;background:#cfe9f755;border:2px solid var(--edge);border-radius:8px;padding:8px 4px;text-align:center}.fsck{display:flex;gap:8px;align-items:center;margin-top:8px;font-size:14px;line-height:1.4}.fsck input{width:22px;height:22px;flex:none}.choices button.cvok{background:var(--okbg);opacity:1}.choices button.cvno{background:var(--badbg);opacity:1}.fswrap.fs2{background:#1d5f8f}.fswrap.fs2 canvas{image-rendering:auto}.fs2tt{display:flex;gap:10px;align-items:center;margin-top:12px;background:#cfeedd;color:#173a2a;border:2px solid var(--edge);border-radius:10px;padding:8px}.fs2tt img{width:70px;flex:none;animation:fs2b .9s ease-in-out infinite alternate}@keyframes fs2b{from{transform:translateY(0)}to{transform:translateY(-8px)}}.fs2dex{display:grid;grid-template-columns:repeat(2,1fr);gap:10px}.fs2card{display:flex;flex-direction:column;align-items:center;gap:4px;text-align:center;background:#f6f1e4;color:#1a1220;border-radius:12px;padding:10px 8px;border:4px solid #b9b2a2}.fs2card .sub{color:#4a4a55;font-size:12px}.fs2pic{height:100px;display:flex;align-items:center;justify-content:center}.fs2t1{border-color:#b87333}.fs2t2{border-color:#c4ccd6;box-shadow:0 0 0 2px #8a96a3 inset}.fs2t3{border-color:#f2c14e;box-shadow:0 0 10px #f2c14e}.fs2t4{border-color:transparent;background:linear-gradient(#f6f1e4,#f6f1e4) padding-box,linear-gradient(90deg,#ff5a5a,#ffb84a,#ffe14a,#5ad17a,#4ab8ff,#a06aff) border-box}.fs2n{font-size:12px;font-weight:900;color:#6a4a1a;margin-top:2px}";document.head.appendChild(st);
const _sfx=AU.sfx.bind(AU),FSS=["fscast","fscatch","fsjunk","fsking"];
AU.sfx=function(n){if(FSS.indexOf(n)>=0){if(this.st.m<1||!this.init()||this.ctx.state!=="running")return;const t=this.ctx.currentTime+.01,m=this.f.bind(this),T=(a,b,c,d,e,f)=>this.tone(a,b,c,d,e,f);
  if(n==="fscast"){T(900,t,.25,"triangle",.07,300);T(m(60),t+.45,.12,"sine",.08,m(48))}
  else if(n==="fscatch"){T(m(72),t,.1,"triangle",.12);T(m(76),t+.09,.1,"triangle",.12);T(m(79),t+.18,.25,"triangle",.12)}
  else if(n==="fsking"){[72,76,79,84,88].forEach((x,i)=>T(m(x),t+i*.1,i===4?.5:.12,"triangle",.13))}
  else if(n==="fsjunk"){T(m(55),t,.18,"triangle",.1,m(50));T(m(52),t+.16,.22,"sine",.09)}return}
 _sfx(n)};
AU.TH.harbor={bpm:84,mel:[72,0,76,0,79,0,76,0, 74,0,0,0,72,0,0,0, 69,0,72,0,74,0,72,0, 67,0,0,0,0,0,0,0],bass:[48,0,0,0,55,0,0,0, 53,0,0,0,48,0,0,0, 45,0,0,0,52,0,0,0, 43,0,0,0,50,0,0,0],mt:"sine",mv:.08,bt:"sine",bv:.08,md:.45,bd:.7};
const _want=AU.want.bind(AU);AU.want=function(){if(screen.slice(0,2)==="fs")return"harbor";return _want()};
})();
