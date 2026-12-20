/* ---------- 島嶼常數 ---------- */
const hx=c=>[1,3,5].map(i=>parseInt(c.substr(i,2),16));
const lerpC=(a,b,t)=>{const A=hx(a),B=hx(b);return "rgb("+A.map((v,i)=>Math.round(v+(B[i]-v)*t)).join(",")+")"};
const STARS=[[10,8],[28,20],[52,6],[70,26],[96,12],[118,30],[146,22],[20,44],[150,50],[8,70],[154,84],[44,34]];
const CLOUDS=[[10,16,3,0,1.2],[90,30,5,0,1],[150,8,4,0,.8],[40,112,6,1,1.3],[120,100,4,1,1]];
const CUST=[["c",108],["c",120],["c",121],["d",85],["d",88],["d",99],["d",100],["d",112]];
const RIP=[];

/* ========== 題庫層：只負責出題，和遊戲無關 ========== */
const BANK=[
 {id:"e1",name:"Starter～R1",tag:"暫用題・基礎句型",qs:[
  {t:"mc",q:"I ___ a student.",o:["am","is","are","be"],a:0,ex:"主詞 I 搭配 be 動詞 am。"},
  {t:"mc",q:"She ___ my sister.",o:["am","is","are","be"],a:1,ex:"She 是單數第三人稱，用 is。"},
  {t:"mc",q:"They ___ in the park.",o:["am","is","are","be"],a:2,ex:"They 是複數，用 are。"},
  {t:"mc",q:"Tom is my friend. ___ is twelve years old.",o:["He","She","They","We"],a:0,ex:"Tom 是男生，代名詞用 He。"},
  {t:"mc",q:"Amy has a bag. ___ bag is red.",o:["Her","She","Hers","Him"],a:0,ex:"表示「她的」要用所有格 Her。"},
  {t:"mc",q:"___ you a teacher?",o:["Am","Is","Are","Do"],a:2,ex:"主詞是 you，be 動詞用 are。"},
  {t:"mc",q:"These ___ my shoes.",o:["is","am","are","be"],a:2,ex:"These 是複數，用 are。"},
  {t:"mc",q:"I have two ___.",o:["box","boxs","boxes","boxies"],a:2,ex:"字尾是 x 的名詞，複數加 es。"},
  {t:"mc",q:"There are three ___ in the room.",o:["child","childs","children","childes"],a:2,ex:"child 的複數是不規則變化 children。"},
  {t:"mc",q:"She has ___ orange.",o:["a","an","any","some"],a:1,ex:"orange 的第一個音是母音，前面用 an。"},
  {t:"mc",q:"He ___ not at home.",o:["am","is","are","do"],a:1,ex:"He 搭配 is，否定是在 be 動詞後面加 not。"},
  {t:"order",zh:"我的名字是班。",w:["My","name","is","Ben"],ex:"自我介紹句型：My name is ＋ 名字。"},
  {t:"order",zh:"她是你的老師嗎？",w:["Is","she","your","teacher"],ex:"疑問句把 be 動詞 Is 放在句首。"},
  {t:"order",zh:"這些是我的朋友。",w:["These","are","my","friends"],ex:"These 是複數，後面接 are。"}]},
 {id:"e2",name:"L3～L4、R2",tag:"暫用題・疑問詞與動詞",qs:[
  {t:"mc",q:"___ is your name?",o:["What","Where","Who","Why"],a:0,ex:"問「什麼」用 What。"},
  {t:"mc",q:"___ is that man? He is my uncle.",o:["Who","What","Where","How"],a:0,ex:"問「誰」用 Who。"},
  {t:"mc",q:"___ do you live? I live in Taichung.",o:["Where","What","Who","When"],a:0,ex:"問「在哪裡」用 Where。"},
  {t:"mc",q:"I ___ milk every morning.",o:["drink","drinks","am drink","drinking"],a:0,ex:"主詞是 I，一般動詞用原形 drink。"},
  {t:"mc",q:"My brother ___ basketball after school.",o:["plays","play","playing","is play"],a:0,ex:"My brother 是第三人稱單數，動詞要加 s。"},
  {t:"mc",q:"Do you ___ English?",o:["like","likes","liking","to like"],a:0,ex:"助動詞 Do 後面接原形動詞。"},
  {t:"mc",q:"She ___ not like carrots.",o:["does","do","is","am"],a:0,ex:"第三人稱單數的否定句用 does not。"},
  {t:"mc",q:"He ___ swim very well.",o:["can","cans","is can","does can"],a:0,ex:"can 是助動詞，後面接原形動詞，自己不加 s。"},
  {t:"mc",q:"The book is ___ the desk.（書在桌子上）",o:["on","in","under","at"],a:0,ex:"在表面上並接觸，用 on。"},
  {t:"mc",q:"My bag is ___ the chair.（包包在椅子下面）",o:["on","under","in","at"],a:1,ex:"「在…下面」用 under。"},
  {t:"mc",q:"I get up ___ six o’clock.",o:["at","in","on","to"],a:0,ex:"整點的時間前面用 at。"},
  {t:"mc",q:"___ old are you? I am twelve.",o:["How","What","Who","Where"],a:0,ex:"問年紀用 How old。"},
  {t:"order",zh:"你住在哪裡？",w:["Where","do","you","live"],ex:"疑問詞 Where 放句首，接 do you live。"},
  {t:"order",zh:"他每天打籃球。",w:["He","plays","basketball","every","day"],ex:"He 是第三人稱單數，動詞用 plays。"},
  {t:"order",zh:"現在幾點？",w:["What","time","is","it"],ex:"問時間：What time is it?"}]},
 {id:"e3",name:"L5～L6、R3",tag:"暫用題・進階句型",qs:[
  {t:"mc",q:"There ___ a cat under the bed.",o:["is","are","am","be"],a:0,ex:"a cat 是單數，用 There is。"},
  {t:"mc",q:"There ___ two books on the desk.",o:["is","are","am","be"],a:1,ex:"two books 是複數，用 There are。"},
  {t:"mc",q:"Look! The children ___ in the park.",o:["play","plays","are playing","played"],a:2,ex:"Look! 表示正在進行，用現在進行式 are playing。"},
  {t:"mc",q:"I am ___ a letter now.",o:["writing","write","writes","wrote"],a:0,ex:"am 後面接現在分詞 writing，now 表示現在。"},
  {t:"mc",q:"She ___ gets up late on Sundays.",o:["usually","usual","use","used"],a:0,ex:"頻率副詞 usually 放在一般動詞前面。"},
  {t:"mc",q:"How many ___ are there in the box?",o:["apple","apples","an apple","apple’s"],a:1,ex:"How many 後面接複數名詞。"},
  {t:"mc",q:"___ is this bag? It is 500 dollars.",o:["How much","How many","How old","What"],a:0,ex:"問價錢用 How much。"},
  {t:"mc",q:"A: How are you?  B: ___",o:["I’m fine, thank you.","Yes, I am.","It’s Monday.","I’m twelve."],a:0,ex:"How are you? 是問候語，要回答近況。"},
  {t:"mc",q:"A: Thank you.  B: ___",o:["You’re welcome.","Nice to meet you.","See you.","Sorry."],a:0,ex:"別人道謝，回答 You’re welcome.（不客氣）。"},
  {t:"mc",q:"What day is it today? — It’s ___.",o:["Monday","January","morning","night"],a:0,ex:"What day 問星期幾，回答用星期。"},
  {t:"mc",q:"Today is Friday. Tomorrow is ___.",o:["Saturday","Thursday","Sunday","Monday"],a:0,ex:"星期五的隔天是星期六。"},
  {t:"mc",q:"Ten plus five is ___.",o:["fifteen","fifty","fourteen","twenty"],a:0,ex:"10 + 5 = 15，fifteen。"},
  {t:"order",zh:"樹下有一隻狗。",w:["There","is","a","dog","under","the","tree"],ex:"There is ＋ 單數名詞 ＋ 地點。"},
  {t:"order",zh:"我現在正在看電視。",w:["I","am","watching","TV","now"],ex:"現在進行式：am ＋ 動詞ing。"},
  {t:"order",zh:"她通常走路上學。",w:["She","usually","walks","to","school"],ex:"頻率副詞 usually 放在動詞前。"}]}
];
BANK.forEach(b=>b.grade=7);
/*KX1*//* 康軒第一冊 行動快充卡(一) 字彙＋片語（依課本照片謄寫，待家長核對） */
const KX1={
0:{w:["thank|感謝","name|名字","How old...?|……幾歲？","year(s) old|……歲"],
 p:["How are you?|你好嗎？","You're welcome.|不客氣。","Good morning.|早安。","What's your name?|你的名字是什麼呢？／你叫什麼名字呢？","How old are you?|你幾歲呢？"]},
1:{w:["family|家人；家庭","husband|丈夫","wife|妻子","cousin|堂(表)兄弟姊妹","son|兒子","daughter|女兒","parent|雙親之一","young|年輕的","handsome|英俊的","really|真地","classroom|教室","class|班級；課程","again|再一次","problem|問題","warm|溫暖的","farmer|農夫","cook|廚師；煮","nurse|護理師；護士","doctor|醫生","pet|寵物"],
 p:["at school|在學校","the same|相同的","Nice to meet you.|很高興認識你。","good news|好消息","be from...|來自……"]},
2:{w:["monkey|猴子","sheep|綿羊","zebra|斑馬","mouse|老鼠","movie theater|電影院","Chinese|中國的；中國人；中文","animal|動物","snake|蛇","smart|聰明的","true|真的；真實的","people|人們","picture|照片；圖畫","elephant|大象","size|尺寸","different|不同的","only|僅僅；只"],
 p:["animal sign|生肖","birth year|出生年","no wonder|難怪","people person|人緣好的人","What about...?|……怎麼樣？","be different from...|與……不同"]},
3:{w:["living room|客廳","bedroom|臥室","bathroom|浴室","dining room|飯廳","please|請","house|房子","quiet|安靜的","idea|想法；點子","get|獲得","some|一些的；一些","smartphone|智慧型手機","upload|上傳","photo|相片","choose|選擇","type|種類","wait|等待","expensive|昂貴的","question|問題","world|世界","kitchen|廚房"],
 p:["come in|進入","I see.|我了解了。","Great idea!|好主意！","get... from...|從……得到……","look at...|看……","in fact|事實上","around the world|世界各地"]},
4:{w:["listen|聽","voice|聲音；歌喉","make|製造","any|任何(的)","noise|噪音","late|晚的；遲到的","early|早的；初期的","song|歌曲","cross|跨越","road|道路","real|真的；真實的","ground|地面","design|設計","download|下載","warn|警告","also|而且；也","the USA|美國","special|特別的","way|方式；方法；路","other|其他的"],
 p:["stand up|站起來","sit down|坐下","take a photo|拍照","listen to...|聽……","again and again|一再地；再三地","check out|查看","watch out|小心；注意","all the time|一直","Guess what?|你猜怎麼著？"]},
5:{w:["week|星期","basketball|籃球","birthday|生日","party|派對","day|日","weekend|週末","noon|中午","join|參加；加入","group|團體","chat|談話","tonight|今晚","meeting|會議","life|生活","prepare|準備","o'clock|……點鐘","city|城市","sun|太陽","rise|上升","shine|照耀；發光","dinner|晚餐"],
 p:["wake up|醒來","look for|尋找","Hurry up.|快一點。","by the way|順帶一提","group chat|團體談話","prepare for...|準備……","on one's way to...|在去……的路上"]},
6:{w:["gate|大門","restroom|廁所","library|圖書館","playground|遊樂場","garden|花園","rest|休息","building|建築物","gym|體育館","large|大的；大量的","classmate|同班同學","put|放置","worry|擔心","still|仍然","hungry|飢餓的","sandwich|三明治","meaning|意思；意義","think|想起；思考；認為","thing|事；物","however|然而","friendly|友善的"],
 p:["go for a walk|去散步","show... around|帶……參觀","work out|鍛鍊身體","after school|放學後","find one's feet|適應新環境","think about...|考慮；思考；想起","worry about...|擔心"]}
};

function kxBook(){
 const qs=[];
 const mc=(q,a,d,ex,src)=>qs.push({t:"mc",q,o:[a].concat(d),a:0,ex,src});
 const od=(zh,w,ex,src)=>qs.push({t:"order",zh,w,ex,src});
 /* 閱讀加油站 p43 */
 mc("The Browns ___ nice.","are",["be","is","am"],"the＋姓氏＋s 表示某姓氏一家人，視為複數，所以用 are。","課本第43頁 閱讀加油站 一-1");
 mc("A: Who is that girl?  B: She is ___.","Peter's sister",["Peter","Peter sister","Peter's"],"回答「是誰」要說關係；sister 前面要用所有格 Peter's。","課本第43頁 閱讀加油站 一-2");
 mc("A: My father is a doctor.  B: Vivian's father is a doctor, ___.","too",["also","either","not"],"肯定句，句尾的「也」用 too。","課本第43頁 閱讀加油站 一-3");
 mc("There are 10 people (人) in Anne's family. She is ___ a big family.","from",["for","on","at"],"be from 表示「來自」。She is from a big family. 她來自一個大家庭。","課本第43頁 閱讀加油站 一-4");
 mc("A: Wow! This cat is fat.  B: It is ___.","my pet cat",["my cat pet","pet my cat","cat my pet"],"所有格 my 放最前面，再接 pet，最後才是名詞 cat。","課本第43頁 閱讀加油站 一-5");
 mc("Eva is my sister. She is ___.","a beautiful woman",["beautiful woman","a woman beautiful","woman beautiful"],"形容詞放在名詞前面；單數名詞前要加 a：a beautiful woman。","課本第43頁 閱讀加油站 一-6");
 od("Lucy 來自一個溫暖的家庭。",["Lucy","is","from","a","warm","family"],"be from ＋地方／團體＝來自……；warm 前面要加 a。","課本第43頁 閱讀加油站 二-1");
 od("牠們是我爺爺的寵物鳥。",["They","are","my","grandfather's","pet","birds"],"所有格 grandfather's 放在 pet birds 前；they 要用 are，鳥是複數 birds。","課本第43頁 閱讀加油站 二-2");
 mc("The Chens ___ tall.（陳氏一家人很高大。）","are",["is","am","be"],"the＋姓氏＋s 表示一家人，視為複數，所以用 are。","課本第41頁 閱讀解析 Your turn");
 /* 文法加油站 p49 */
 mc("Is your mother a farmer?（肯定簡答）","Yes, she is.",["Yes, she is not.","Yes, he is.","No, she is."],"be 動詞問句的肯定簡答：Yes, 代名詞＋be 動詞. your mother 要換成 she。","課本第49頁 文法加油站 二-1");
 mc("Are you my English teacher?（否定簡答）","No, I am not.",["No, you are not.","Yes, I am not.","No, I not am."],"問句問 you，回答的人要用 I；否定簡答：No, 代名詞＋be 動詞＋not.","課本第49頁 文法加油站 二-2");
 mc("It is a desk.（改為疑問句）","Is it a desk?",["Are it a desk?","It is a desk?","Is a desk it?"],"be 動詞的問句：be 動詞＋主詞＋…… 把 is 移到句首。","課本第49頁 文法加油站 二-3");
 od("把字排成句子：door. / not / a / It / small / is",["It","is","not","a","small","door"],"否定句：主詞＋be 動詞＋not＋a＋形容詞＋名詞。","課本第49頁 文法加油站 二-4");
 mc("Yes, I'm a happy cook.（依畫線部分 Yes 造原問句）","Are you a happy cook?",["Is you a happy cook?","Is she a happy cook?","Are you happy cook?"],"回答是 I'm，所以原問句問的是 you：Are you a happy cook?","課本第49頁 文法加油站 二-5");
 /* 國小應用字彙 字彙加油站 p16 */
 const F=[["A: What time (時間) is it?  B: It's two in the ___.","afternoon"],["I am a ___. I go to school on weekdays (平日).","student"],["Three is the ___ after (在……後面) two.","number"],["Your father's father is your ___.","grandfather"],["It's twelve now. I want to have ___.","lunch"],["It's hot. Let's (讓我們……) go ___ the tree.","under"],["The colors of zebras (斑馬) are ___ and white.","black"],["I use pencils to ___.","write"],["Helen's ___ is good. She is from the USA.","English"],["A: ___ is your mother?  B: She is there.","Where"],["My brother and I ___ TV after school every day (每天).","watch"],["Zoe is Lisa's daughter (女兒). Lisa is Zoe's ___.","mother"],["___ are yellow. Monkeys (猴子) like them.","Bananas"],["___ the windows (窗戶). It's cold.","Close"],["I ___ milk and eat eggs every (每個) morning.","drink"],["Lucky is my dog and my good ___.","friend"],["Look at the ___. What time (時間) is it now?","clock"],["The T-shirt is not big. It's ___.","small"],["Sandy and Jane are ___. They are close (親密的).","sisters"],["I need (需要) keys to ___ the door.","open"]];
 const G={afternoon:"n",student:"n",number:"n",grandfather:"n",lunch:"n",mother:"n",friend:"n",clock:"n",english:"n",bananas:"p",sisters:"p",write:"v",watch:"v",close:"v",drink:"v",open:"v",black:"a",small:"a",under:"x",where:"x"};
 F.forEach((f,i)=>{
  const a=f[1],g=G[a.toLowerCase()];
  let pool=F.map(x=>x[1]).filter(x=>x!==a),same=pool.filter(x=>G[x.toLowerCase()]===g||(g==="p"&&G[x.toLowerCase()]==="n")||(g==="n"&&G[x.toLowerCase()]==="p"));
  same=same.sort(()=>Math.random()-.5);let d=same.slice(0,3);
  if(d.length<3)d=d.concat(pool.filter(x=>d.indexOf(x)<0).sort(()=>Math.random()-.5).slice(0,3-d.length));
  if(a==="English")d=["lunch","clock","number"];
  if(a==="open")d=d.map(x=>x==="Close"||x==="close"?"write":x).filter((x,ii,ar)=>ar.indexOf(x)===ii).concat(["watch","drink","write"]).filter((x,ii,ar)=>ar.indexOf(x)===ii).slice(0,3);
  const cap=/^___/.test(f[0].replace(/^[AB]: /,""))||a==="English"||/^A: ___/.test(f[0]);
  const fm=s=>cap?s[0].toUpperCase()+s.slice(1):s[0]===s[0].toUpperCase()&&a!==s&&!cap?s[0].toLowerCase()+s.slice(1):s;
  qs.push({t:"mc",q:f[0],o:a==="English"?[a].concat(d):[a].concat(d).map(s=>cap?s[0].toUpperCase()+s.slice(1):s.toLowerCase()===s?s:s[0].toLowerCase()+s.slice(1)),a:0,ex:"答案：「"+(cap?a[0].toUpperCase()+a.slice(1):a)+"」",src:"課本第16頁 字彙加油站 "+(i+1)});
 });
 return{id:"bk1",grade:7,name:"自修課本題・Get Ready～L1",tag:"自修附的題目，答案照課本・"+qs.length+" 題",qs};
}
const kxUnit=(id,name,ls)=>{
 const items=[];ls.forEach(l=>KX1[l].w.concat(KX1[l].p).forEach(s=>{const[a,b]=s.split("|");items.push({en:a,zh:b,l})}));
 const tk=z=>z.replace(/[…()（）.？！。]/g,"").split("；").map(x=>x.trim()).filter(Boolean);
 const clash=(x,y)=>x.en.toLowerCase()===y.en.toLowerCase()||tk(x.zh).some(t=>tk(y.zh).indexOf(t)>=0);
 const qs=[];
 items.forEach((it,i)=>{
  const od=items.filter(x=>!clash(x,it)).sort(()=>Math.random()-.5);
  const ph=/[\s.?!]/.test(it.en)&&it.en.indexOf(" ")>0;
  const oe=od.filter(x=>(x.en.indexOf(" ")>0)===(it.en.indexOf(" ")>0)).slice(0,3),oz=oe;
  qs.push({t:"mc",q:"「"+it.zh+"」的英文是？",o:[it.en].concat(oe.map(x=>x.en)),a:0,say:it.en,ex:"「"+it.zh+"」= "+it.en+"（"+(it.l?"Lesson "+it.l:"Get Ready")+"）",src:"L"+it.l});
  qs.push({t:"mc",q:it.en+" 的中文是？",o:[it.zh].concat(oz.map(x=>x.zh)),a:0,say:it.en,ex:it.en+" = "+it.zh+"（"+(it.l?"Lesson "+it.l:"Get Ready")+"）",src:"L"+it.l});
 });
 return{id,grade:7,name,tag:"康軒第一冊 字彙＋片語・"+items.length+" 個",qs};
};
BANK.unshift(kxUnit("k12","Get Ready～L2 單字片語",[0,1,2]),kxUnit("k34","L3～L4 單字片語",[3,4]),kxUnit("k56","L5～L6 單字片語",[5,6]));
BANK.unshift(kxBook());
BANK.forEach(b=>{if(b.id==="e1")b.name="句型・第一次範圍（暫用）";if(b.id==="e2")b.name="句型・第二次範圍（暫用）";if(b.id==="e3")b.name="句型・第三次範圍（暫用）"});
/*END KX1*/
const EN4=[["milk","牛奶"],["tea","茶"],["bread","麵包"],["rice","米飯"],["egg","蛋"],["apple","蘋果"],["water","水"],["juice","果汁"],["banana","香蕉"],["orange","柳橙"],["grape","葡萄"],["cookie","餅乾"],["soup","湯"],["noodles","麵"],["salad","沙拉"],["coffee","咖啡"],["sandwich","三明治"],["hamburger","漢堡"],["pizza","披薩"],["chicken","雞肉"],["fish","魚"],["cake","蛋糕"],["ice cream","冰淇淋"]];
BANK.push({id:"w1",grade:4,name:"食物單字（課外）",tag:"課外補充・中英互選",qs:[].concat.apply([],EN4.map((w,i)=>{
 const od=EN4.filter((x,j)=>j!==i).sort(()=>Math.random()-.5).slice(0,3);
 return [{t:"mc",q:"「"+w[1]+"」的英文是？",o:[w[0]].concat(od.map(x=>x[0])),a:0,say:w[0],ex:w[1]+" 的英文是 "+w[0]+"。"},
  {t:"mc",q:w[0]+" 的中文是？",o:[w[1]].concat(od.map(x=>x[1])),a:0,say:w[0],ex:w[0]+" 就是「"+w[1]+"」。"}]}))});
BANK.forEach(u=>u.qs.forEach((q,i)=>q.id=u.id+"-"+i));
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function genEn(){
 if(Q.i===1){Q.used=[];Scene.resetCrowd();Q.newDishes=[]}
 const u=S.shop.unit,units=BANK.filter(b=>b.grade===grade()),ids=msIds(u),sel=units.filter(b=>u==="all"?!b.solo:ids.indexOf(b.id)>=0),use=sel.length?sel:units.filter(b=>!b.solo);
 const pool=[].concat.apply([],use.map(b=>b.qs)).filter(q=>Q.used.indexOf(q.id)<0);
 const list=pool.length?pool:[].concat.apply([],use.map(b=>b.qs));
 const ws=list.map(q=>{const s=S.qstat[q.id];return (1+3*(s&&s.a?(s.a-s.c)/s.a:0))*(q.d>=3?4:1)});
 let x=Math.random()*ws.reduce((p,c)=>p+c,0),qo=list[0];
 for(let i=0;i<list.length;i++){x-=ws[i];if(x<=0){qo=list[i];break}}
 Q.used.push(qo.id);
 const un=unlocked(),dish=un[Math.floor(Math.random()*un.length)];
 const it={en:true,q:qo.t==="mc"?qo.q:qo.t==="sp"?(qo.s||qo.q):qo.t==="pw"?qo.zh:qo.t==="wr"?qo.q+"（"+qo.ins+"）":qo.zh,qo,dish,vip:qo.t==="pw"||(S.shop.lv>=4&&Math.random()<.3)};
 Q.gx={};if(qo.t==="mc")it.opts=shuf(qo.o);else if(qo.t==="order")Q.od={t:shuf(qo.w.map((w,i)=>[w,i])),used:[]};
 return it;
}

/* ========== 遊戲層：菜單、店面、客人 ========== */
const DISHES=[
 ["milk","牛奶","🥛",1],["tea","紅茶","🍵",1],["bread","麵包","🍞",1],["rice","白飯","🍚",1],["egg","水煮蛋","🥚",1],["apple","蘋果","🍎",1],
 ["water","開水","💧",1],["strawberry","草莓","🍓",1],["carrot","紅蘿蔔","🥕",1],["pear","梨子","🍐",1],["juice","果汁","🧃",2],["banana","香蕉","🍌",2],
 ["orange","柳橙","🍊",2],["grape","葡萄","🍇",2],["cookie","餅乾","🍪",2],["soup","熱湯","🍲",2],["noodle","麵條","🍜",2],["salad","沙拉","🥗",2],
 ["dumpling","水餃","🥟",2],["riceball","飯糰","🍙",2],["sweetpotato","烤地瓜","🍠",2],["corn","玉米","🌽",2],["popcorn","爆米花","🍿",2],["donut","甜甜圈","🍩",2],
 ["pancake","鬆餅","🥞",2],["watermelon","西瓜","🍉",2],["coffee","咖啡","☕",3],["sand","三明治","🥪",3],["burger","漢堡","🍔",3],["pizza","披薩","🍕",3],
 ["chicken","烤雞","🍗",3],["fish","烤魚","🐟",3],["cake","蛋糕","🍰",3],["ice","冰淇淋","🍦",3],["hotdog","熱狗","🌭",3],["fries","薯條","🍟",3],
 ["taco","墨西哥捲餅","🌮",3],["sushi","壽司","🍣",3],["curry","咖哩飯","🍛",3],["bento","便當","🍱",3],["spaghetti","義大利麵","🍝",3],["shrimp","炸蝦","🍤",3],
 ["stew","燉菜","🥘",3],["croissant","可頌","🥐",3],["steak","牛排","🥩",4],["lobster","龍蝦","🦞",4],["crab","螃蟹","🦀",4],["mooncake","月餅","🥮",4],
 ["dango","糰子","🍡",4],["shavedice","剉冰","🍧",4],["pie","派","🥧",4],["chocolate","巧克力","🍫",4],["waffle","格子鬆餅","🧇",4],["bacon","培根","🥓",4],
 // 2026-12-20 第五家（海底玻璃餐廳）的新菜：英檢說寫每答對 5 題開一道，哪一級店面都能賣
 ["oyster","生蠔","🦪",5],["squid","烤魷魚","🦑",5],["oden","關東煮","🍢",5],["pudding","布丁","🍮",5],["bagel","貝果","🥯",5],["fondue","起司鍋","🫕",5]
].map(d=>({id:d[0],zh:d[1],e:d[2],tier:d[3],base:[0,2,4,6,8,10][d[3]]}));
const geptOk=()=>BANK.filter(b=>b.solo).reduce((n,b)=>n+((S.ustat&&S.ustat[b.id]&&S.ustat[b.id].c)||0),0);
const LVN=["小攤車","小店","餐廳","高級餐廳","海底玻璃餐廳"],LVC=[0,60,150,300,600],SEATN=[4,6,8,10,12],LVT=[1,2,3,4,5];
const SP=[[10,76],[40,76],[70,76],[100,76],[130,76],[25,94],[70,94],[115,94]];
const TBL=[[[80,92]],[[36,80],[124,80]],[[30,84],[80,100],[130,84]],[[28,78],[130,78],[32,98],[128,98]],[[28,78],[130,78],[32,98],[128,98]]];
function spAt(k){const lv=(S.shop&&S.shop.lv)||1,t=TBL[lv-1][k>>1]||TBL[lv-1][0];return (k&1)?[t[0]+10,t[1]-8,t[0]+7,t[1]+1,t[0],t[1]]:[t[0]-26,t[1]-8,t[0]-7,t[1]+1,t[0],t[1]]}
function ensureShop(){if(!S.w)S.w={};if(!S.brk)S.brk=0;if(!S.wkdone)S.wkdone=0;if(!S.shop)S.shop={lv:1,served:0,dc:{},unit:"all"};if(!S.qstat)S.qstat={};if(!S.ustat)S.ustat={};if(!S.farm)S.farm={lv:1};if(!S.prod)S.prod={};if(!S.mig2){S.mig2=1;let r=0;Object.keys(RMV).forEach(id=>{if(S.tech[id]){r+=RMV[id];delete S.tech[id]}});S.coins+=r;if(r)S.refund=r}}
const unlocked=()=>{const n=5+Math.floor(S.shop.served/4),g5=Math.floor(geptOk()/5);let j=0;return DISHES.filter((d,i)=>d.tier===5?(j++<g5):(i<n&&d.tier<=LVT[S.shop.lv-1]))};
const stars=d=>{const c=S.shop.dc[d.id]||0;return c>=6?3:c>=3?2:c>=1?1:0};
const dishPrice=(d,vip)=>(d.base+Math.max(0,stars(d)-1))*(vip?2:1)+(S.tech.sign?1:0)+(S.tech.tables?1:0);
const enAcc=()=>{let a=0,c=0;for(const k in S.ustat){a+=S.ustat[k].a;c+=S.ustat[k].c}return{a,c}};
function upShop(){const nl=S.shop.lv+1;if(nl===5&&geptOk()<30)return;if(nl<=5&&S.coins>=LVC[nl-1]){S.coins-=LVC[nl-1];S.shop.lv=nl;AU.sfx("level");save();render()}}
function shTab(t){window.SHT=t;render()}
function shRange(t){window.SHR=t;render()}
function shStick(){const n=document.querySelector(".nav"),b=document.getElementById("shgo");if(n&&b)b.style.bottom=n.offsetHeight+"px"}
function setUnit(u){S.shop.unit=msNext(S.shop.unit,u,BANK.filter(b=>b.grade===grade()).map(b=>b.id));save();render()}
function ansEn(val){
 if(Q.done)return;const it=Q.item,qo=it.qo;
 const ok=typeof val==="boolean"?val:qo.t==="mc"?val===qo.o[qo.a]:(val===qo.w.join(" ")||(qo.alt||[]).indexOf(val)>=0);
 const us=qo.id.split("-")[0],before0=unlocked().length;
 [[S.qstat,qo.id],[S.ustat,us]].forEach(p=>{const s=p[0][p[1]]||(p[0][p[1]]={a:0,c:0});s.a++;if(ok)s.c++});
 Q.done=true;Q.ok_=ok;Q.msg="";Q.newDish=null;
 if(ok){
  const before=before0,price=dishPrice(it.dish,it.vip);
  const gp=gain(price);Q.ok++;S.total++;S.coins+=gp;Q.earned+=gp;S.shop.served++;S.shop.dc[it.dish.id]=(S.shop.dc[it.dish.id]||0)+1;
  Q.msg=gp?"＋"+gp+" 資源"+(it.vip?"（貴賓雙倍）":""):"今天的金幣領滿了，但答對還是有進步！";
  const un=unlocked();if(un.length>before){Q.newDish=un[un.length-1];Q.newDishes.push(Q.newDish)}
  Scene.serve(true,it.dish,gp);
 }else Scene.serve(false);
 afterAns("e:"+us,ok);save();render();
}
const pick=i=>ansEn(Q.item.opts[i]);
function odAdd(i){if(Q.done||Q.od.used.indexOf(i)>=0)return;Q.od.used.push(i);render()}
function odBack(){if(Q.done)return;Q.od.used.pop();render()}
function odGo(){if(Q.done||Q.od.used.length!==Q.item.qo.w.length)return;ansEn(Q.od.used.map(i=>Q.od.t[i][0]).join(" "))}
function say(t){try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang="en-US";u.rate=.85;speechSynthesis.speak(u)}catch(e){}}
const spoken=qo=>qo.say!==undefined?qo.say:qo.t==="wr"?qo.a[0]:qo.t==="sp"?(qo.s||""):qo.t==="pw"?"":qo.t==="order"?qo.w.join(" "):(/（|A:/.test(qo.q)?"":qo.q.replace("___",qo.o[qo.a]));
const sayQ=()=>say(spoken(Q.item.qo));

/* ========== 畫面 ========== */
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const AVS=[["farm",108],["farm",109],["dg",99],["dg",85],["dg",88],["ct",108]];
const GL={4:"國小四年級",7:"國中一年級"};
let NP={name:"",grade:7,av:0,err:""};
const avH=(p,s)=>sp(p.av[0],p.av[1],s);
function pickP(id){DB.cur=id;useP(cur());save();Q=null;go("home")}
function addP(){const nm=NP.name.trim();if(!nm){NP.err="請先輸入名字";render();return}const id="p"+Date.now();DB.list.push({id,name:nm,grade:NP.grade,av:AVS[NP.av],s:fresh()});NP={name:"",grade:7,av:0,err:""};pickP(id)}
function ask(msg,yes){
 const o=document.createElement("div");o.style.cssText="position:fixed;inset:0;background:#0008;display:flex;align-items:center;justify-content:center;z-index:99;padding:24px";
 o.innerHTML='<div class="panel" style="max-width:340px;width:100%"><div style="font-size:18px;font-weight:700;line-height:1.5;margin-bottom:14px"></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:10px"><button id="askn">取消</button><button id="asky" class="main">確定</button></div></div>';
 o.firstChild.firstChild.textContent=msg;document.body.appendChild(o);
 o.querySelector("#askn").onclick=()=>o.remove();o.querySelector("#asky").onclick=()=>{o.remove();yes()};
}
function delP(id){const p=DB.list.find(x=>x.id===id);if(!p)return;ask("確定要刪除「"+p.name+"」的所有進度嗎？刪除後無法復原。",()=>{DB.list=DB.list.filter(x=>x.id!==id);if(DB.cur===id)DB.cur=null;save();render()})}
/* ===== 每週目標・稱號・弱項突破 ===== */
const mon=()=>{const d=new Date(),x=new Date(d.getFullYear(),d.getMonth(),d.getDate()-((d.getDay()+6)%7));return x.getFullYear()+"-"+(x.getMonth()+1)+"-"+x.getDate()};
function wkWeek(){const k=mon();if(!S.wk||S.wk.k!==k)S.wk={k,ans:0,days:[],perf:0,got:{}};return S.wk}
const GOALS=[{id:"a",t:"本週答對 50 題",need:50,val:w=>w.ans},{id:"d",t:"本週練習 4 天",need:4,val:w=>w.days.length},{id:"p",t:"有一回練習答對 9 題以上",need:1,val:w=>w.perf}];
const TITLES=[[0,"學習見習生"],[50,"勤奮學徒"],[200,"熟練冒險者"],[500,"學習達人"],[1000,"知識大師"]];
const titleIdx=()=>{let i=0;TITLES.forEach((t,j)=>{if(S.total>=t[0])i=j});return i};
const BADGES=[["週目標達人","完成過 1 週的全部目標",()=>S.wkdone>=1],["月月不缺席","完成過 4 週的全部目標",()=>S.wkdone>=4],["弱項突破者","突破過 1 個弱項",()=>S.brk>=1],["弱點終結者","突破過 5 個弱項",()=>S.brk>=5]];
function addNews(s,c){S.coins+=c;if(Q){Q.earned=(Q.earned||0)+c;(Q.news=Q.news||[]).push(s)}}
function goalCheck(){const w=wkWeek();GOALS.forEach(g=>{if(g.val(w)>=g.need&&!w.got[g.id]){w.got[g.id]=1;addNews("🎯 週目標完成：「"+g.t+"」　資源 +20",20)}});
 if(GOALS.every(g=>w.got[g.id])&&!w.all){w.all=1;S.wkdone++;addNews("🌟 本週目標全部達成！額外 資源 +30",30)}}
const keyName=k=>{const id=k.slice(2);if(k[0]==="m"){const t=TYPES.find(x=>x.id===id);return t?t.name:id}const u=BANK.find(x=>x.id===id);return u?u.name:id};
var SHP=null,SHT='w',SHPG=0;function shopGo(k){SHP=k;SHPG=0;SHT='w';render();window.scrollTo(0,0)}function shopTab(c){SHT=c;render()}function shopPg(n){SHPG=Math.max(0,n);render();window.scrollTo(0,0)}
/*AUDIO*/
const AU={ctx:null,mg:null,st:(()=>{try{const r=JSON.parse(localStorage.getItem("mf_audio"));if(r&&typeof r.m==="number")return r}catch(e){}return{m:1}})(),theme:"",timer:null,step:0,next:0,
 icon(){return this.st.m===0?"🔇":this.st.m===1?"🔉":"🔊"},
 init(){if(this.ctx)return true;try{const C=window.AudioContext||window.webkitAudioContext;if(!C)return false;this.ctx=new C();this.mg=this.ctx.createGain();this.mg.gain.value=.5;this.mg.connect(this.ctx.destination);return true}catch(e){return false}},
 unlock(){if(!this.init())return;try{if(this.ctx.state!=="running")this.ctx.resume()}catch(e){}},
 save(){try{localStorage.setItem("mf_audio",JSON.stringify(this.st))}catch(e){}},
 cycle(){this.unlock();this.st.m=(this.st.m+1)%3;this.save();this.btn();if(this.st.m>=1)this.sfx("tap");this.sync();render()},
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
  else if(n==="level"){[72,76,79,84,79,84,88].forEach((x,i)=>this.tone(m(x),t+i*.12,i===6?.5:.14,"square",.13))}},
 TH:{
  farm:{bpm:96,mel:[79,0,0,76,0,74,72,0, 76,0,0,72,0,69,0,0, 77,0,0,74,0,72,69,0, 74,0,0,71,0,74,0,0],bass:[48,0,0,0,55,0,0,0, 45,0,0,0,52,0,0,0, 41,0,0,0,48,0,0,0, 43,0,0,0,50,0,0,0],mt:"triangle",mv:.08,bt:"sine",bv:.07,md:.45,bd:.5},
  study:{bpm:80,mel:[77,0,0,0,81,0,79,0, 76,0,0,0,79,0,76,0, 74,0,0,0,77,0,74,0, 72,0,76,0,79,0,0,0],bass:[41,48,52,57,41,48,52,57, 40,47,52,55,40,47,52,55, 38,45,50,53,38,45,50,53, 36,43,48,52,36,43,48,52],mt:"sine",mv:.09,bt:"triangle",bv:.05,md:.6,bd:.35},
  shop:{bpm:84,mel:[76,0,79,0,83,0,79,0, 81,0,79,0,76,0,72,0, 74,0,77,0,81,0,77,0, 79,0,77,0,74,0,71,0],bass:[48,55,59,64,48,55,59,64, 45,52,55,60,45,52,55,60, 50,57,60,65,50,57,60,65, 43,50,53,59,43,50,53,59],mt:"triangle",mv:.09,bt:"sine",bv:.06,md:.55,bd:.3}},
 want(){if(screen==="quiz"&&typeof Q!=="undefined"&&Q)return Q.subj==="en"?"shop":"study";return screen==="shop"?"shop":"farm"},
 sync(){const on=this.st.m>=2&&this.ctx&&this.ctx.state==="running"&&!document.hidden,th=this.want();
  if(!on){if(this.timer){clearInterval(this.timer);this.timer=null}this.theme="";return}
  if(this.theme!==th||!this.timer){this.theme=th;this.step=0;this.next=this.ctx.currentTime+.1;if(this.timer)clearInterval(this.timer);this.timer=setInterval(()=>this.sched(),100)}},
 sched(){const T=this.TH[this.theme];if(!T||!this.ctx)return;const dur=60/T.bpm/2;
  while(this.next<this.ctx.currentTime+.35){const i=this.step%T.mel.length,t=this.next;
   if(T.mel[i])this.tone(this.f(T.mel[i]),t,T.md,T.mt,T.mv);if(T.bass[i])this.tone(this.f(T.bass[i]),t,T.bd,T.bt,T.bv);
   this.step++;this.next+=dur}},
 mount(){const s=document.getElementById("stage");if(!s||document.getElementById("aubtn"))return;const b=document.createElement("button");b.id="aubtn";b.textContent=this.icon();b.setAttribute("aria-label","音效與音樂");b.onclick=()=>AU.cycle();s.appendChild(b)}
};
document.addEventListener("pointerdown",e=>{AU.unlock();AU.sync();if(AU.st.m>=1&&e.target.closest&&e.target.closest("button")&&e.target.id!=="aubtn")AU.sfx("tap")},true);
document.addEventListener("visibilitychange",()=>AU.sync());
setInterval(()=>{AU.mount();AU.sync()},700);
/*END AUDIO*/
function afterAns(key,ok){AU.sfx(ok?(String(key)[0]==="e"?"bell":"ok"):"no");if(ok)setTimeout(()=>{try{if(Q&&Q.harv)AU.sfx("harvest")}catch(e){}},220);
 const w=wkWeek();if(w.days.indexOf(today())<0)w.days.push(today());if(ok)w.ans++;
 const s=S.w[key]||(S.w[key]={r:[],weak:false});
 if(ok&&s.weak){const gw=gain(2);S.coins+=gw;Q.earned+=gw;Q.wb=(Q.wb||0)+gw}
 s.r.push(ok?1:0);if(s.r.length>10)s.r.shift();
 const n=s.r.length,acc=s.r.reduce((p,c)=>p+c,0)/n;
 if(!s.weak&&n>=8&&acc<=.6){s.weak=true;(Q.news=Q.news||[]).push("⚠ 「"+keyName(key)+"」列為弱項，答對有加成，練到 80% 就是突破！")}
 else if(s.weak&&n>=10&&acc>=.8){s.weak=false;s.r=[];S.brk++;addNews("💪 弱項突破：「"+keyName(key)+"」　資源 +30",30)}
 goalCheck();
 if(S.ttl===undefined)S.ttl=0;const ti=titleIdx();if(ti>S.ttl){S.ttl=ti;(Q.news=Q.news||[]).push("🏅 新稱號：「"+TITLES[ti][1]+"」")}
}
const wtag=k=>S.w[k]&&S.w[k].weak?' <span class="sub" style="color:var(--bad)">⚠ 弱項・答對有加成</span>':'';
function wkPanel(){const w=wkWeek();
 return '<div class="panel"><div class="row"><b>本週目標</b><span class="sub">🏅 '+TITLES[titleIdx()][1]+'</span></div>'+GOALS.map(g=>{const v=Math.min(g.need,g.val(w)),d=!!w.got[g.id];return '<div style="margin-top:8px"><div class="row"><span>'+(d?"✅ ":"")+g.t+'</span><span class="sub">'+v+' / '+g.need+'</span></div><div class="bar" style="margin-top:4px"><i style="width:'+v/g.need*100+'%"></i></div></div>'}).join("")+'<div class="sub" style="margin-top:8px">每個目標 +20 資源，三個全部完成再 +30。每週一重新計算。</div></div>'}
function achPanel(){const ti=titleIdx();return '<h2>稱號與成就</h2><div class="panel"><div class="sub">答對題數稱號（目前答對 '+S.total+' 題）</div>'+TITLES.map((t,i)=>'<div style="margin-top:4px">'+(i<=ti?"🏅 ":"🔒 ")+t[1]+' <span class="sub">答對 '+t[0]+' 題</span></div>').join("")+'<div class="sub" style="margin-top:10px">成就</div>'+BADGES.map(x=>'<div style="margin-top:4px">'+(x[2]()?"⭐ ":"🔒 ")+x[0]+' <span class="sub">'+x[1]+'</span></div>').join("")+'</div>'}
let XP={mode:"out",id:null,text:"",err:""};
const enc=o=>btoa(unescape(encodeURIComponent(JSON.stringify(o))));
function expP(id){const p=DB.list.find(x=>x.id===id);XP={mode:"out",id,text:enc({n:p.name,g:p.grade,a:p.av,s:p.s}),err:""};go("code")}
function impP(){XP={mode:"in",id:null,text:"",err:""};go("code")}
function impGo(){try{const o=JSON.parse(decodeURIComponent(escape(atob(XP.text.trim()))));if(!o.n||!o.s)throw 0;const ex=DB.list.find(x=>x.name===o.n&&x.grade===o.g);if(ex)ex.s=o.s;else DB.list.push({id:"p"+Date.now(),name:o.n,grade:o.g,av:o.a,s:o.s});save();go("profile")}catch(e){XP.err="代碼不正確，請完整複製貼上";render()}}
function cpCode(){try{navigator.clipboard.writeText(XP.text);XP.err="已複製！";}catch(e){const t=document.querySelector("#codeta");t.select();document.execCommand("copy");XP.err="已複製！"}render()}
/* ===== 國一數學 康軒第一冊 單元題型 ===== */
const SUP=n=>String(n).replace(/\d/g,d=>"⁰¹²³⁴⁵⁶⁷⁸⁹"[d]).replace("-","⁻");
const gcdN=(a,b)=>b?gcdN(b,a%b):Math.abs(a);
const pfs=n=>{const o={};let m=n;for(let p=2;p*p<=m;p++)while(m%p===0){o[p]=(o[p]||0)+1;m/=p}if(m>1)o[m]=(o[m]||0)+1;return o};
const pfStr=n=>{const o=pfs(n);return Object.keys(o).map(p=>p+(o[p]>1?SUP(o[p]):"")).join(" × ")};
const shuf2=a=>a.slice().sort(()=>Math.random()-.5);
const mcI=(type,lv,q,ansS,wrong,steps)=>{
 const w=[];wrong.forEach(x=>{if(x!==ansS&&w.indexOf(x)<0)w.push(x)});
 return{type,lv,q,ansS,opts:shuf2([ansS].concat(w.slice(0,3))),ans:0,steps,txt:true,fr:/\d\/\d/.test(q+ansS+w.join(""))};
};
const rd=(n,d)=>{if(d<0){n=-n;d=-d}const g=gcdN(n,d)||1;return[n/g,d/g]};
const fs=(n,d)=>d===1?N(n):(n<0?"−":"")+Math.abs(n)+"/"+d;
const fq=(n,d)=>{const r=rd(n,d);return fs(r[0],r[1])};
const cop=(lo,hi)=>{let p,q,t=0;do{p=R(lo,hi);q=R(lo,hi);t++}while((p===q||gcdN(p,q)!==1)&&t<200);return[p,q]};
const SG=(c,first)=>first?N(c):(c<0?" − "+(-c):" + "+c);
function genN(t,lv){
 let q,ans,steps,txt=false,a,b,c,d,k,m,n,x,s;
 if(t==="num"){
  if(lv===1){
   if(Math.random()<.5){a=-R(1,9);b=-R(1,9);if(a===b)b--}else{a=-R(1,9);b=R(1,9)}
   const big=Math.max(a,b),sm=Math.min(a,b);
   return mcI(t,lv,"下列兩個數，哪一個比較大？",N(big),[N(sm)],(a<0&&b<0?"兩個都是負數：離 0 越近的越大，":"正數比負數大，")+"所以 "+N(big)+" 比 "+N(sm)+" 大。");
  }else if(lv===2){
   const set=[];while(set.length<4){const v=R(-9,9);if(set.indexOf(v)<0)set.push(v)}
   const so=set.slice().sort((p,r)=>p-r);k=R(2,3);ans=so[k-1];txt=true;
   q="把 "+set.map(N).join("、")+" 由小到大排列，第 "+k+" 個數是多少？";steps="由小到大排列：" +so.map(N).join(" ＜ ")+"，第 "+k+" 個是 "+N(ans)+"。";
  }else{
   txt=true;
   if(Math.random()<.5){a=-R(2,12);b=R(2,12);ans=b-a;q="數線上，點 A 在 "+N(a)+"，點 B 在 "+b+"。A、B 兩點的距離是多少？";steps="距離＝右邊的數減左邊的數：" +b+" − "+P(a)+" = "+ans+"。"}
   else{a=-R(2,9);k=R(a*-1+1,a*-1+9);ans=a+k;q="在數線上，從 "+N(a)+" 往右移動 "+k+" 個單位，會到哪個位置？";steps="往右就是加："+N(a)+" + "+k+" = "+N(ans)+"。"}
  }
 }else if(t==="opp"){
  if(lv===1){a=nz(1,15)*sg();ans=-a;q="「"+N(a)+"」的相反數是多少？";steps="相反數：到 0 的距離相同、方向相反，所以是 "+N(ans)+"。"}
  else if(lv===2){a=nz(1,15)*sg();ans=-a;q="−("+N(a)+") = ?";steps="負號表示取相反數，"+N(a)+" 的相反數是 "+N(ans)+"。"}
  else{a=nz(1,12)*sg();b=nz(1,12)*sg();ans=-a-b;q="−("+N(a)+") − ("+N(b)+") = ?";steps="−("+N(a)+") = "+N(-a)+"；再減 "+P(b)+"：" +N(-a)+" − "+P(b)+" = "+N(ans)+"。"}
 }else if(t==="asm"){
  if(lv===1){a=nz(1,12)*sg();b=nz(1,12)*sg();c=nz(1,12)*sg();ans=a+b-c;q=P(a)+" + "+P(b)+" − "+P(c)+" = ?";steps="由左到右：" +P(a)+" + "+P(b)+" = "+N(a+b)+"，再 "+N(a+b)+" − "+P(c)+" = "+N(ans)+"。"}
  else if(lv===2){a=nz(1,15)*sg();b=nz(1,15)*sg();c=nz(1,15)*sg();d=nz(1,15)*sg();ans=a+b-c+d;q=P(a)+" + "+P(b)+" − "+P(c)+" + "+P(d)+" = ?";steps="由左到右：" +N(a+b)+"，再 "+N(a+b-c)+"，最後 "+N(ans)+"。減去一個數＝加上它的相反數。"}
  else{a=nz(1,15)*sg();b=nz(1,12)*sg();c=nz(1,12)*sg();d=nz(1,15)*sg();ans=a-(b-c)+d;q=N(a)+" − ("+N(b)+" − "+P(c)+") + "+P(d)+" = ?";steps="先算括號："+N(b)+" − "+P(c)+" = "+N(b-c)+"；再 "+N(a)+" − "+P(b-c)+" = "+N(a-(b-c))+"；最後 + "+P(d)+" = "+N(ans)+"。"}
 }else if(t==="pow"){
  if(lv===1){a=R(2,5);k=R(2,3);ans=Math.pow(a,k);q=a+SUP(k)+" = ?";steps=a+SUP(k)+" 就是 "+Array(k).fill(a).join(" × ")+" = "+ans+"。"}
  else if(lv===2){a=-R(2,4);k=R(2,4);ans=Math.pow(a,k);q="("+N(a)+")"+SUP(k)+" = ?";steps="括號裡的 "+N(a)+" 整個相乘 "+k+" 次："+Array(k).fill(P(a)).join(" × ")+" = "+N(ans)+"。負數的偶數次方為正、奇數次方為負。"}
  else{a=R(2,4);k=R(2,4);ans=-Math.pow(a,k);q="−"+a+SUP(k)+" = ?";steps="沒有括號時，負號不是底數的一部分，先算 "+a+SUP(k)+" = "+Math.pow(a,k)+"，再加上負號，所以是 "+N(ans)+"。"}
 }else if(t==="sci"){
  txt=true;
  if(lv===1){a=R(2,9);n=R(2,4);ans=a*Math.pow(10,n);q=a+" × 10"+SUP(n)+" = ?";txt=false;steps="10"+SUP(n)+" = "+Math.pow(10,n)+"，所以 "+a+" × "+Math.pow(10,n)+" = "+ans+"。"}
  else if(lv===2){do{m=R(11,99)}while(m%10===0);n=R(2,4);x=m*Math.pow(10,n-1);ans=n;q="把 "+x+" 寫成 a × 10ⁿ（1 ≤ a ＜ 10），n 是多少？";steps="把小數點移到第一個數字後面："+x+" = "+(m/10)+" × 10"+SUP(n)+"，所以 n = "+n+"。"}
  else{m=R(101,999);while(m%10===0)m=R(101,999);n=R(4,6);x=m*Math.pow(10,n-2);ans=n;q="把 "+x+" 寫成科學記號 a × 10ⁿ（1 ≤ a ＜ 10），n 是多少？";steps=x+" = "+(m/100)+" × 10"+SUP(n)+"：小數點往左移到第一個數字後面，共移動 "+n+" 位，所以 n = "+n+"。"}
 }else if(t==="fac"){
  if(lv===1){n=[12,16,18,20,24,28,30,32,36,40,42,48][R(0,11)];const ds=[];for(let i=1;i<=n;i++)if(n%i===0)ds.push(i);ans=ds.length;txt=true;q=n+" 的正因數有幾個？";steps=n+" 的正因數：" +ds.join("、")+"，共 "+ans+" 個。"}
  else if(lv===2){k=R(3,9);n=R(40,95);ans=Math.floor(n/k);txt=true;q="從 1 到 "+n+" 之間，"+k+" 的倍數有幾個？";steps=n+" ÷ "+k+" = "+ans+"…餘 "+(n%k)+"，所以有 "+ans+" 個倍數（"+k+"、"+2*k+"、…、"+ans*k+"）。"}
  else{k=R(6,15);n=R(100,300);ans=Math.floor(n/k)*k;txt=true;q=n+" 以下最大的 "+k+" 的倍數是多少？";steps=n+" ÷ "+k+" 的商是 "+Math.floor(n/k)+"，所以最大的倍數是 "+k+" × "+Math.floor(n/k)+" = "+ans+"。"}
 }else if(t==="pf"){
  if(lv===1){
   const P1=[11,13,17,19,23,29,31,37,41,43,47],C1=[21,27,33,39,49,51,57,87,91,77,63,69];
   const pr=P1[R(0,P1.length-1)],cs=shuf2(C1).slice(0,3);
   return mcI(t,lv,"下列哪一個是質數？",""+pr,cs.map(String),"質數只有 1 和它自己兩個因數。"+cs.map(v=>v+" ＝ "+pfStr(v).replace(/ × /g," × ")).join("，")+" 都還有別的因數，所以只有 "+pr+" 是質數。");
  }else if(lv===2){n=[30,42,60,66,70,84,90,105,110,126,132,154][R(0,11)];const o=Object.keys(pfs(n)).map(Number);ans=o.reduce((p,c)=>p+c,0);txt=true;q=n+" 的所有質因數加起來是多少？";steps=n+" ＝ "+pfStr(n)+"，質因數有 "+o.join("、")+"，相加 "+o.join(" + ")+" = "+ans+"。"}
  else{a=R(1,4);b=R(1,3);n=Math.pow(2,a)*Math.pow(3,b)*5;ans=a+b;txt=true;q="已知 "+n+" ＝ 2ᵃ × 3ᵇ × 5（a、b 為正整數），a + b 是多少？";steps="把 "+n+" 做質因數分解："+pfStr(n)+"，所以 a = "+a+"、b = "+b+"，a + b = "+ans+"。"}
 }else if(t==="gcd"){
  const g=lv===1?R(2,6):lv===2?R(3,12):R(4,15),pq=cop(lv===1?2:lv===2?2:3,lv===1?6:lv===2?9:11);
  a=g*pq[0];b=g*pq[1];ans=g;txt=true;q="求 "+a+" 和 "+b+" 的最大公因數。";
  steps=a+" ＝ "+pfStr(a)+"；"+b+" ＝ "+pfStr(b)+"。兩數共有的質因數（取較少的次方）相乘，得最大公因數 "+ans+"。";
 }else if(t==="lcm"){
  if(lv===3){const g=R(2,5),pq=cop(3,8);a=g*pq[0];b=g*pq[1];ans=g*pq[0]*pq[1];txt=true;q="甲公車每 "+a+" 分鐘發一班，乙公車每 "+b+" 分鐘發一班。兩種公車同時發車後，下次再同時發車是幾分鐘後？";steps="求 "+a+" 和 "+b+" 的最小公倍數："+a+" ＝ "+pfStr(a)+"，"+b+" ＝ "+pfStr(b)+"，各質因數取較多的次方相乘，得 "+ans+"。"}
  else{const g=lv===1?R(1,3):R(2,6),pq=cop(2,lv===1?5:7);a=g*pq[0];b=g*pq[1];ans=g*pq[0]*pq[1];txt=true;q="求 "+a+" 和 "+b+" 的最小公倍數。";steps=a+" ＝ "+pfStr(a)+"；"+b+" ＝ "+pfStr(b)+"。各質因數取較多的次方相乘，得最小公倍數 "+ans+"。"}
 }else if(t==="fr"){
  const fo=(n,d)=>n+"/"+d;let ansS,wr=[],qq;
  if(lv===1){d=R(3,9);a=R(1,d-1);b=R(1,d-1);const add=Math.random()<.5;if(!add&&a<b){c=a;a=b;b=c}
   const nn=add?a+b:a-b;ansS=fq(nn,d);qq=fo(a,d)+(add?" + ":" − ")+fo(b,d)+" = ?";
   wr=[fq(add?a+b:a-b+0,d*2)===ansS?fq(nn+1,d):fq(nn,d*2),fq(add?a-b:a+b,d),fo(a+(add?b:-b),d+d)==ansS?fq(nn+2,d):fo(Math.max(1,nn),d+d),fq(nn+1,d),fq(nn,d+1)];
   steps="分母相同，分子直接"+(add?"相加":"相減")+"："+a+(add?" + ":" − ")+b+" = "+nn+"，得 "+nn+"/"+d+"，約分後是 "+ansS+"。"}
  else if(lv===2){const L=[2,3,4,5,6];let d1=L[R(0,4)],d2=L[R(0,4)];while(d1===d2)d2=L[R(0,4)];a=R(1,d1-1);b=R(1,d2-1);const add=Math.random()<.6;
   let n1=a*d2,n2=b*d1,num=add?n1+n2:n1-n2;let sw=false;if(!add&&num<0){num=-num;sw=true}
   const A1=sw?fo(b,d2):fo(a,d1),B1=sw?fo(a,d1):fo(b,d2);ansS=fq(num,d1*d2);
   qq=A1+(add?" + ":" − ")+B1+" = ?";
   wr=[fq(add?a+b:Math.abs(a-b),d1+d2),fq(a*b,d1*d2),fq(num+1,d1*d2),fq(num,d1*d2+1),fq(Math.abs(a-b)+num,d1*d2)];
   const l=d1*d2/gcdN(d1,d2);steps="先通分：分母 "+d1+" 和 "+d2+" 的公倍數取 "+d1*d2+"，"+fo(sw?b:a,sw?d2:d1)+" ＝ "+(sw?b*d1:a*d2)+"/"+d1*d2+"，"+fo(sw?a:b,sw?d1:d2)+" ＝ "+(sw?a*d2:b*d1)+"/"+d1*d2+"；分子"+(add?"相加":"相減")+"得 "+num+"/"+d1*d2+"，約分後是 "+ansS+"。"}
  else{const n1=R(1,7),d1=R(2,8),n2=R(1,7),d2=R(2,8),sgn=sg(),mul=Math.random()<.5;
   const op2=(sgn<0?"(−":"")+n2+"/"+d2+(sgn<0?")":"");
   qq=fo(n1,d1)+(mul?" × ":" ÷ ")+op2+" = ?";
   const r=mul?rd(n1*n2*sgn,d1*d2):rd(n1*d2*sgn,d1*n2);ansS=fs(r[0],r[1]);
   const o=mul?rd(n1*d2*sgn,d1*n2):rd(n1*n2*sgn,d1*d2);
   wr=[fs(o[0],o[1]),fs(-r[0],r[1]),fs(r[0]+(r[0]<0?-1:1),r[1]),fs(r[0],r[1]+1),fq(n1*n2,d1+d2)];
   steps=(mul?"分數相乘：分子乘分子、分母乘分母。":"除以一個分數＝乘以它的倒數。")+(sgn<0?"異號為負。":"")+" 計算後約分得 "+ansS+"。"}
  let i=1;while(wr.filter((x,j)=>x!==ansS&&wr.indexOf(x)===j).length<3){wr.push(fq(R(1,12)*(Math.random()<.2?-1:1),R(2,9)));if(++i>50)break}
  return mcI(t,lv,qq,ansS,wr,steps);
 }else if(t==="pl"){
  a=R(2,9);txt=false;
  if(lv===1){if(Math.random()<.5){m=R(2,6);n=R(2,6);ans=m+n;q=a+SUP(m)+" × "+a+SUP(n)+" ＝ "+a+"ˣ，x = ?";steps="同底數相乘，指數相加：" +m+" + "+n+" = "+ans+"。"}
   else{m=R(2,6);n=R(2,5);ans=m;q=a+SUP(m+n)+" ÷ "+a+SUP(n)+" ＝ "+a+"ˣ，x = ?";steps="同底數相除，指數相減："+(m+n)+" − "+n+" = "+ans+"。"}}
  else if(lv===2){m=R(2,5);n=R(2,5);ans=m*n;q="("+a+SUP(m)+")"+SUP(n)+" ＝ "+a+"ˣ，x = ?";steps="次方的次方，指數相乘："+m+" × "+n+" = "+ans+"。"}
  else{m=R(2,5);n=R(2,5);k=R(1,m+n-1);ans=m+n-k;q="("+a+SUP(m)+" × "+a+SUP(n)+") ÷ "+a+SUP(k)+" ＝ "+a+"ˣ，x = ?";steps="先乘：指數相加 "+m+" + "+n+" = "+(m+n)+"；再除：指數相減 "+(m+n)+" − "+k+" = "+ans+"。"}
  txt=true;
 }else if(t==="alg"){
  txt=true;const xs=v=>v+"x",cx=(c,f)=>f?(c===1?"x":c===-1?"−x":N(c)+"x"):(c<0?" − ":" + ")+(A(c)===1?"":A(c))+"x";
  if(lv===1){const cs=[nz(-9,9),nz(-9,9),nz(-9,9)];ans=cs[0]+cs[1]+cs[2];q="化簡 "+cs.map((c,i)=>cx(c,!i)).join("")+"，x 的係數是多少？";steps="同類項的係數直接相加："+cs.map((c,i)=>i?(c<0?" − "+(-c):" + "+c):N(c)).join("")+" = "+N(ans)+"。"}
  else if(lv===2){
   if(Math.random()<.3){a=nz(-6,6);b=nz(-9,9);x=nz(-5,5);ans=a*x+b;q="當 x = "+N(x)+" 時，"+cx(a,1)+" "+(b<0?"− ":"+ ")+A(b)+" 的值是多少？";steps="把 x 換成 "+P(x)+"："+N(a)+" × "+P(x)+" "+(b<0?"− ":"+ ")+A(b)+" = "+N(ans)+"。"}
   else{k=R(2,5);a=nz(-5,5);b=nz(-9,9);c=nz(-9,9);const co=Math.random()<.5;ans=co?k*a+c:k*b;
    q="化簡 "+k+"("+cx(a,1)+" "+(b<0?"− ":"+ ")+A(b)+")"+cx(c)+"，"+(co?"x 的係數":"常數項")+"是多少？";
    steps="先去括號：" +k+"("+cx(a,1)+" "+(b<0?"− ":"+ ")+A(b)+") = "+cx(k*a,1)+" "+(k*b<0?"− ":"+ ")+A(k*b)+"。再合併同類項："+(co?"x 的係數 "+N(k*a)+" "+(c<0?"− ":"+ ")+A(c)+" = "+N(ans):"常數項是 "+N(k*b))+"。"}}
  else{const k1=R(2,5),k2=R(2,4),a1=nz(-4,5),a2=nz(-4,5),b1=nz(-6,6),b2=nz(-6,6),co=Math.random()<.5;ans=co?k1*a1-k2*a2:k1*b1-k2*b2;
   q="化簡 "+k1+"("+cx(a1,1)+" "+(b1<0?"− ":"+ ")+A(b1)+") − "+k2+"("+cx(a2,1)+" "+(b2<0?"− ":"+ ")+A(b2)+")，"+(co?"x 的係數":"常數項")+"是多少？";
   steps="去括號（減去括號要把括號內變號）：" +cx(k1*a1,1)+" "+(k1*b1<0?"− ":"+ ")+A(k1*b1)+" "+(-k2*a2<0?"− ":"+ ")+(A(k2*a2)===1?"":A(k2*a2))+"x "+(-k2*b2<0?"− ":"+ ")+A(k2*b2)+"。合併後 "+(co?"x 的係數 = ":"常數項 = ")+N(ans)+"。"}
 }else if(t==="eq"){
  txt=true;
  if(lv===1){x=nz(-12,12);b=R(1,15);const add=Math.random()<.5;c=add?x+b:x-b;ans=x;q="解方程式：x "+(add?"+":"−")+" "+b+" ＝ "+N(c)+"，x = ?";steps="把 "+b+" 移到右邊（變號）：x ＝ "+N(c)+(add?" − ":" + ")+b+" ＝ "+N(x)+"。"}
  else if(lv===2){a=R(2,9);x=nz(-9,9);b=nz(-20,20);c=a*x+b;ans=x;q="解方程式：" +a+"x "+(b<0?"−":"+")+" "+A(b)+" ＝ "+N(c)+"，x = ?";steps="先移項："+a+"x ＝ "+N(c)+(b<0?" + ":" − ")+A(b)+" ＝ "+N(c-b)+"；兩邊同除以 "+a+"：x ＝ "+N(x)+"。"}
  else{do{a=R(2,9);c=R(1,9);x=nz(-8,8);b=nz(-12,12);d=a*x+b-c*x}while(a===c||d===0||b===0);ans=x;
   q="解方程式：" +a+"x "+(b<0?"−":"+")+" "+A(b)+" ＝ "+c+"x "+(d<0?"−":"+")+" "+A(d)+"，x = ?";steps="含 x 的項移到左邊、常數移到右邊："+a+"x − "+c+"x ＝ "+N(d)+(b<0?" + ":" − ")+A(b)+"，即 "+(a-c)+"x ＝ "+N(d-b)+"，所以 x ＝ "+N(x)+"。"}
 }else if(t==="eqa"){
  txt=true;const j=lv===1?1:R(1,4);
  if(j===1){k=R(2,6);x=R(2,15);b=R(1,12);ans=x;q="某數的 "+k+" 倍再加 "+b+"，等於 "+(k*x+b)+"。這個數是多少？";steps="設這個數為 x：" +k+"x + "+b+" ＝ "+(k*x+b)+"，"+k+"x ＝ "+k*x+"，x ＝ "+x+"。"}
  else if(j===2){m=R(5,30);d=R(2,15);const s=2*m+d;ans=m+d;q="兩個數的和是 "+s+"，差是 "+d+"。較大的數是多少？";steps="設較小的數為 x，較大的是 x + "+d+"：x + (x + "+d+") ＝ "+s+"，2x ＝ "+(s-d)+"，x ＝ "+m+"，較大的數是 "+m+" + "+d+" ＝ "+ans+"。"}
  else if(j===3){k=R(2,4);x=R(8,16);const s=x*(k+1);ans=x;q="媽媽的年齡是小明的 "+k+" 倍，兩人年齡加起來是 "+s+" 歲。小明幾歲？";steps="設小明 x 歲，媽媽 "+k+"x 歲：x + "+k+"x ＝ "+s+"，"+(k+1)+"x ＝ "+s+"，x ＝ "+x+"。"}
  else{m=R(3,15);d=R(2,9);const p=2*(m+m+d);ans=m;q="長方形的長比寬多 "+d+" 公分，周長是 "+p+" 公分。寬是幾公分？";steps="設寬為 x，長是 x + "+d+"：2[x + (x + "+d+")] ＝ "+p+"，x + (x + "+d+") ＝ "+p/2+"，2x ＝ "+(p/2-d)+"，x ＝ "+m+"。"}
 }
 else if(t==="cop"){
  const prs=(lo,hi)=>{let x,y;do{x=R(lo,hi);y=R(lo,hi)}while(x===y);return[x,y]};
  const f=p=>p[0]+" 和 "+p[1];
  if(lv===1){let pr;do{pr=prs(4,30)}while(gcdN(pr[0],pr[1])!==1);const bad=[];while(bad.length<3){const p2=prs(4,30);if(gcdN(p2[0],p2[1])>1&&bad.every(b=>f(b)!==f(p2)))bad.push(p2)}
   return mcI(t,lv,"下列哪一組的兩個數互質？",f(pr),bad.map(f),"互質＝除了 1 以外沒有共同的因數（最大公因數是 1）。"+f(pr)+" 的最大公因數是 1；"+bad.map(p=>f(p)+" 的最大公因數是 "+gcdN(p[0],p[1])).join("，")+"，所以不互質。")}
  else if(lv===2){n=[9,10,12,14,15,16,18,20,21,24][R(0,9)];const ls=[];for(let i=1;i<n;i++)if(gcdN(i,n)===1)ls.push(i);ans=ls.length;txt=true;q="小於 "+n+" 且與 "+n+" 互質的正整數有幾個？（1 與任何正整數都互質）";steps=n+" ＝ "+pfStr(n)+"，不能有共同的質因數。符合的有："+ls.join("、")+"，共 "+ans+" 個。"}
  else{n=[30,42,66,70,78,102,105,110][R(0,7)];const good=[],bad=[];for(let i=11;i<=70;i++){(gcdN(i,n)===1?good:bad).push(i)}
   const g1=good[R(0,good.length-1)],bs=shuf2(bad).slice(0,3);
   return mcI(t,lv,n+" ＝ "+pfStr(n)+"，下列哪一個數與 "+n+" 互質？",""+g1,bs.map(String),"互質就是沒有共同的質因數。"+g1+" 與 "+n+" 的最大公因數是 1；"+bs.map(v=>v+" 與 "+n+" 的最大公因數是 "+gcdN(v,n)).join("，")+"。")}
 }else if(t==="pfc"){
  txt=true;
  if(lv===1){a=R(1,3);b=R(1,3);ans=(a+1)*(b+1);q="N ＝ 2"+SUP(a)+" × 3"+SUP(b)+"，N 有幾個正因數？";steps="質因數分解式中，每個質因數的次方加 1 再相乘："+"("+a+"+1) × ("+b+"+1) ＝ "+ans+"。"}
  else if(lv===2){a=R(1,3);b=R(1,2);c=R(1,2);ans=(a+1)*(b+1)*(c+1);q="N ＝ 2"+SUP(a)+" × 3"+SUP(b)+" × 5"+SUP(c)+"，N 有幾個正因數？";steps="每個質因數的次方加 1 再相乘：("+a+"+1) × ("+b+"+1) × ("+c+"+1) ＝ "+ans+"。"}
  else{const e2=R(2,3),e3=R(1,2),N0=Math.pow(2,e2)*Math.pow(3,e3)*5;
   const x=R(0,e2),y=R(0,e3),z=R(0,1),good=Math.pow(2,x)*Math.pow(3,y)*Math.pow(5,z);
   const bs=[];let tr=0;while(bs.length<3&&tr++<400){const v=Math.pow(2,R(0,e2+1))*Math.pow(3,R(0,e3+1))*Math.pow(5,R(0,2))*(Math.random()<.25?7:1);if(v>1&&v<800&&N0%v!==0&&bs.indexOf(v)<0)bs.push(v)}
   return mcI(t,lv,"N ＝ 2"+SUP(e2)+" × 3"+SUP(e3)+" × 5，下列哪一個數是 N 的因數？",""+good,bs.map(String),"N 的因數，每個質因數的次方不能超過 N 裡的次方，也不能有 N 沒有的質因數。"+good+" ＝ "+(good===1?"1":pfStr(good))+" 符合；"+bs.map(v=>v+" ＝ "+pfStr(v)+"（超過或多了質因數）").join("，")+"。")}
 }else if(t==="div"){
  txt=true;const len=lv<3?4:5,kk=lv===1?9:lv===2?11:(Math.random()<.5?9:11);let num,pos,ds;
  for(let tr=0;tr<500;tr++){ds=[];for(let i=0;i<len;i++)ds.push(R(0,9));ds[0]=R(1,9);pos=R(1,len-1);let cnt=0,dd=-1;for(let d=0;d<=9;d++){const t2=ds.slice();t2[pos]=d;if(parseInt(t2.join(""),10)%kk===0){cnt++;dd=d}}if(cnt===1){ans=dd;break}}
  const sh=ds.map((d,i)=>i===pos?"□":d).join("");q=len+" 位數 "+sh+" 是 "+kk+" 的倍數，□ 裡的數字是多少？";
  const full=ds.slice();full[pos]=ans;
  if(kk===9)steps="9 的倍數，各位數字的和也是 9 的倍數。其他數字和是 "+(ds.reduce((p,c,i)=>i===pos?p:p+c,0))+"，□ 要使總和是 9 的倍數，所以 □ ＝ "+ans+"（"+full.join("")+" ÷ 9 ＝ "+full.join("")/9+"）。";
  else{const rv=full.slice().reverse();const od=rv.filter((x,i)=>i%2===0),ev=rv.filter((x,i)=>i%2===1);steps="11 的倍數：奇數位（從右數第 1、3、5 位）數字和 − 偶數位數字和 要是 11 的倍數。□ ＝ "+ans+" 時：奇數位和 "+od.reduce((p,c)=>p+c,0)+"，偶數位和 "+ev.reduce((p,c)=>p+c,0)+"，差是 "+(od.reduce((p,c)=>p+c,0)-ev.reduce((p,c)=>p+c,0))+"，符合。"}
 }else if(t==="mset"){
  txt=true;
  if(lv===1){n=[24,36,48,60,72,90,96,120][R(0,7)];const lo=R(3,6),hi=R(15,30),ds=[];for(let i=lo;i<=hi;i++)if(n%i===0)ds.push(i);if(!ds.length){ds.push(n/2<=hi?n/2:1)}
   ans=ds.length;q="把 "+n+" 顆糖果全部平均裝進箱子，每箱個數相同，且每箱至少 "+lo+" 個、最多 "+hi+" 個。共有幾種裝法？";steps=n+" 的因數中，介於 "+lo+" 到 "+hi+" 之間的有："+ds.join("、")+"，共 "+ans+" 種。（注意範圍條件）"}
  else if(lv===2){const L=[[3,4],[4,6],[6,8],[4,10],[6,9],[5,6]][R(0,5)];a=L[0];b=L[1];n=R(40,100);const l=a*b/gcdN(a,b);ans=Math.floor(n/a)+Math.floor(n/b)-Math.floor(n/l);q="從 1 到 "+n+" 的整數中，是 "+a+" 的倍數或是 "+b+" 的倍數的，共有幾個？";steps=a+" 的倍數有 "+Math.floor(n/a)+" 個，"+b+" 的倍數有 "+Math.floor(n/b)+" 個，兩者的公倍數（"+l+" 的倍數）有 "+Math.floor(n/l)+" 個被算了兩次，要扣掉："+Math.floor(n/a)+" + "+Math.floor(n/b)+" − "+Math.floor(n/l)+" ＝ "+ans+"。"}
  else{const pq=cop(2,6),g=R(1,2);a=pq[0]*g;b=pq[1]*g;const l=a*b/gcdN(a,b);n=R(l+5,l*4+5);ans=Math.floor((n-1)/l)+1;q="某店每 "+a+" 天進貨一次、每 "+b+" 天盤點一次。今天（第 1 天）剛好同時進貨和盤點。從今天起的 "+n+" 天內（含今天），共有幾天同時進貨又盤點？";steps="每 "+l+" 天（"+a+" 和 "+b+" 的最小公倍數）會同一天，第 1、"+(1+l)+"、"+(1+2*l)+"…天。"+(n-1)+" ÷ "+l+" 的商是 "+Math.floor((n-1)/l)+"，再加上第 1 天（起點要算）：共 "+ans+" 天。"}
 }else if(t==="lap"){
  txt=true;const g=lv===1?R(2,5):R(3,8),pq=cop(2,lv===1?5:7);a=g*pq[0];b=g*pq[1];const l=a*b/gcdN(a,b);
  if(lv===1){n=l*R(2,4)+R(0,l-1);ans=Math.floor(n/l)+1;q="一條 "+n+" 公尺長的步道，左側每 "+a+" 公尺有一盞路燈、右側每 "+b+" 公尺有一盞路燈（起點兩側都有）。左右兩側位置相同的路燈組，共有幾處？（含起點）";steps=a+" 和 "+b+" 的最小公倍數是 "+l+"，每 "+l+" 公尺會有一處相同。"+n+" ÷ "+l+" 的商是 "+Math.floor(n/l)+"，加上起點共 "+ans+" 處。（兩端點要記得 +1）"}
  else if(lv===2){ans=l;q="甲每 "+a+" 秒跑一圈，乙每 "+b+" 秒跑一圈，兩人同時從起點出發。至少要經過幾秒，兩人才會同時回到起點？";steps="求 "+a+" 和 "+b+" 的最小公倍數："+a+" ＝ "+pfStr(a)+"，"+b+" ＝ "+pfStr(b)+"，最小公倍數是 "+l+"，所以是 "+l+" 秒後。"}
  else{ans=l/b;q="甲每 "+a+" 秒跑一圈，乙每 "+b+" 秒跑一圈，兩人同時從起點出發。兩人第一次同時回到起點時，乙跑了幾圈？";steps="先求最小公倍數：" +a+" 和 "+b+" 的最小公倍數是 "+l+" 秒，乙每 "+b+" 秒一圈，"+l+" ÷ "+b+" ＝ "+ans+" 圈。"}
 }else if(t==="cmp"){
  let fs4,tr=0;const dec=x=>(Math.round(x*100)/100).toString().replace("-","−");
  do{fs4=[];tr++;while(fs4.length<4){const r2=rd(R(1,9),R(2,9));if(fs4.every(y=>y[0]!==r2[0]||y[1]!==r2[1]))fs4.push(r2)}
   if(lv===2)fs4=fs4.map(x=>[-x[0],x[1]]);if(lv===3)fs4=fs4.map((x,i)=>i<2?[-x[0],x[1]]:x);
   const vs=fs4.map(x=>x[0]/x[1]).sort((p,r)=>p-r);var okg=vs.every((v,i)=>i===0||v-vs[i-1]>.015)}while(!okg&&tr<300);
  const askMax=lv<3;const vs=fs4.map(x=>x[0]/x[1]);const tv=askMax?Math.max.apply(null,vs):Math.min.apply(null,vs);
  const idx=vs.indexOf(tv),str=fs4.map(x=>fs(x[0],x[1]));
  return mcI(t,lv,"下列四個數，哪一個"+(askMax?"最大":"最小")+"？",str[idx],str.filter((x,i)=>i!==idx),"把它們換成小數比較："+fs4.map((x,i)=>str[i]+" ≈ "+dec(vs[i])).join("，")+"。"+(lv>=2?"負數的絕對值越大，數反而越小。":"")+"所以"+(askMax?"最大":"最小")+"的是 "+str[idx]+"。");
 }else if(t==="pcmp"){
  if(lv===1){let x,y,z;do{x=R(30,60);y=R(15,30);z=R(10,20)}while(x===2*y||x===3*z||2*y===3*z);
   const ex=[x,2*y,3*z],mx=Math.max.apply(null,ex),op=["2"+SUP(x),"4"+SUP(y),"8"+SUP(z)],idx=ex.indexOf(mx);
   return mcI(t,lv,"下列哪一個數最大？",op[idx],op.filter((v,i)=>i!==idx),"化成同底數（底數 2）：4"+SUP(y)+" ＝ 2"+SUP(2*y)+"，8"+SUP(z)+" ＝ 2"+SUP(3*z)+"，2"+SUP(x)+" 不變。同底時，指數越大，數越大，所以最大的是 "+op[idx]+"（2"+SUP(mx)+"）。")}
  else if(lv===2){let it,tr=0;do{const ls=[];while(ls.length<4){const bb=R(2,4),ee=R(2,5),ng=Math.random()<.6,pr=Math.random()<.5;const val=(ng&&pr?Math.pow(-bb,ee):ng?-Math.pow(bb,ee):Math.pow(bb,ee));const str=(ng&&pr?"(−"+bb+")":ng?"−"+bb:""+bb)+SUP(ee);if(ls.every(o=>o.v!==val&&o.s!==str))ls.push({v:val,s:str})}
    it=ls;tr++;break}while(tr<5);
   const mn=Math.min.apply(null,it.map(o=>o.v)),o=it.find(z2=>z2.v===mn);
   return mcI(t,lv,"下列哪一個的值最小？",o.s,it.filter(z2=>z2!==o).map(z2=>z2.s),it.map(z2=>z2.s+" ＝ "+N(z2.v)).join("；")+"。最小的是 "+o.s+"。（沒有括號的 −"+"a"+"ⁿ 是先算次方再加負號）")}
  else{a=R(2,6);b=R(2,5);if(Math.random()<.5){ans=a+2*b;q="2"+SUP(a)+" × 4"+SUP(b)+" ＝ 2ˣ，x 是多少？";steps="4"+SUP(b)+" ＝ (2²)"+SUP(b)+" ＝ 2"+SUP(2*b)+"，所以 2"+SUP(a)+" × 2"+SUP(2*b)+" ＝ 2"+SUP(a+2*b)+"，x ＝ "+ans+"。"}
   else{c=R(1,a*3-1);ans=3*a-c;q="8"+SUP(a)+" ÷ 2"+SUP(c)+" ＝ 2ˣ，x 是多少？";steps="8"+SUP(a)+" ＝ (2³)"+SUP(a)+" ＝ 2"+SUP(3*a)+"，再除以 2"+SUP(c)+"：指數相減 "+3*a+" − "+c+" ＝ "+ans+"。"}txt=true}
 }else if(t==="exp"){
  const T=lv===1?[1,2]:lv===2?[1,2,3]:[3,4,2];const j=T[R(0,T.length-1)];k=R(2,5);b=R(2,9);c=R(2,5)*10+R(0,1)*50;
  if(j===1)return mcI(t,lv,"某數 x 的 "+k+" 倍再加 "+b+"，可以表示成下列哪一個式子？",k+"x + "+b,[k+"(x + "+b+")","x + "+k*b,k+"x − "+b],"「x 的 "+k+" 倍」是 "+k+"x，「再加 "+b+"」是接著 + "+b+"，所以是 "+k+"x + "+b+"。若寫成 "+k+"(x + "+b+") 是 (x 加 "+b+") 的 "+k+" 倍。");
  if(j===2)return mcI(t,lv,"比 x 的 "+k+" 倍少 "+b+" 的數，可以表示成下列哪一個式子？",k+"x − "+b,[k+"(x − "+b+")",b+" − "+k+"x","x − "+k*b],"「x 的 "+k+" 倍」是 "+k+"x，「少 "+b+"」是減 "+b+"：先倍數、再減，所以是 "+k+"x − "+b+"。");
  if(j===3)return mcI(t,lv,"每本筆記本 x 元，小華買 "+k+" 本，付了 "+(c+k*10)+" 元。應找回多少元？",(c+k*10)+" − "+k+"x",[k+"x − "+(c+k*10),(c+k*10)+" − x",k+"("+(c+k*10)+" − x)"],"買 "+k+" 本要花 "+k+"x 元；找回的錢＝付的錢 − 花的錢，所以是 "+(c+k*10)+" − "+k+"x。");
  return mcI(t,lv,"長方形的寬是 x 公分，長比寬的 "+k+" 倍多 "+b+" 公分。周長是多少公分？","2(x + "+k+"x + "+b+")",["x + "+k+"x + "+b,"2("+k+"x + "+b+")","2x + "+k+"x + "+b],"長 ＝ "+k+"x + "+b+"。周長 ＝ 2 ×（長 + 寬）＝ 2(x + "+k+"x + "+b+")。（不要漏掉「2 倍」，也不要漏掉寬）");
 }else if(t==="jdg"){
  if(lv===1){a=R(2,6);b=R(1,9);c=R(10,30);const good=Math.random()<.5?a+"x + "+b+" ＝ "+c:a+"x − "+b+" ＝ "+(a+1)+"x + "+(b+2);
   const bads=[["x"+SUP(2)+" + "+b+" ＝ "+c,"x"+SUP(2)+" 是二次式，不是一次"],["x + y ＝ "+b,"有 x、y 兩個未知數，是二元"],[a+"x + "+b,"沒有等號，只是一個式子，不是方程式"],[a+"x + "+b+" ＝ "+a+"x + "+(b+3),"兩邊的 "+a+"x 消掉後變成 "+b+" ＝ "+(b+3)+"，沒有 x，不是一元一次方程式"]];
   const ch=shuf2(bads).slice(0,3);
   return mcI(t,lv,"下列哪一個是一元一次方程式？",good,ch.map(z2=>z2[0]),"一元一次方程式要同時滿足：有等號、只有一個未知數、化簡後未知數的次方是 1 且係數不是 0。"+ch.map(z2=>"「"+z2[0]+"」："+z2[1]).join("；")+"。")}
  else if(lv===2){a=R(2,7);x=nz(-6,8);b=nz(-9,9);c=a*x+b;const wr=[x+1,x-1,-x,x+2].filter(v=>v!==x);
   return mcI(t,lv,"下列哪一個是方程式 "+a+"x "+(b<0?"−":"+")+" "+A(b)+" ＝ "+N(c)+" 的解？",""+N(x),wr.map(N),"把選項代回去檢查：x ＝ "+N(x)+" 時，"+a+" × "+P(x)+" "+(b<0?"−":"+")+" "+A(b)+" ＝ "+N(c)+"，左右相等，所以是解。")}
  else{a=R(2,6);x=nz(-5,6);b=nz(-8,8);c=a*x+b;const eqs=[c,c+1,c-1,c+2].map(v=>a+"x "+(b<0?"−":"+")+" "+A(b)+" ＝ "+N(v));
   return mcI(t,lv,"x ＝ "+N(x)+" 是下列哪一個方程式的解？",eqs[0],eqs.slice(1),"把 x ＝ "+N(x)+" 代入左邊：" +a+" × "+P(x)+" "+(b<0?"−":"+")+" "+A(b)+" ＝ "+N(c)+"，右邊是 "+N(c)+" 才相等，所以選 "+eqs[0]+"。")}
 }else if(t==="axm"){
  if(lv<3||Math.random()<.5){const op=[["a + c ＝ b + c","等號兩邊同加同一個數，一定成立"],["a − c ＝ b − c","等號兩邊同減同一個數，一定成立"],["a × c ＝ b × c","等號兩邊同乘同一個數，一定成立"]];
   return mcI(t,lv,"已知 a ＝ b，下列哪一個式子「不一定」成立？","a ÷ c ＝ b ÷ c",op.map(z2=>z2[0]),"等量公理：兩邊同加、同減、同乘同一個數，等式仍成立；但兩邊同除以一個數時，這個數不能是 0。c 可能是 0，所以 a ÷ c ＝ b ÷ c 不一定成立。")}
  return mcI(t,lv,"已知 a × c ＝ b × c，下列哪一個「不一定」成立？","a ＝ b",["a × c − b × c ＝ 0","a × c + 1 ＝ b × c + 1","2 × a × c ＝ 2 × b × c"],"兩邊同除以 c 才能得到 a ＝ b，但 c 可能是 0（例如 a×0 ＝ b×0，a、b 可以不同），所以 a ＝ b 不一定成立。其他三個都是等量公理，一定成立。");
 }else if(t==="mk"){
  txt=true;
  if(lv===1){a=R(2,6);x=nz(-5,8);c=nz(-15,30);b=c-a*x;ans=b;q="已知 x ＝ "+N(x)+" 是方程式 "+a+"x + m ＝ "+N(c)+" 的解，則 m 是多少？";steps="把 x ＝ "+N(x)+" 代入：" +a+" × "+P(x)+" + m ＝ "+N(c)+"，即 "+N(a*x)+" + m ＝ "+N(c)+"，m ＝ "+N(c)+" − "+P(a*x)+" ＝ "+N(ans)+"。"}
  else if(lv===2){a=R(4,8);d=R(2,3);x=nz(-4,6);c=nz(-9,9);ans=(a-d)*x-c;q="已知 x ＝ "+N(x)+" 是方程式 "+a+"x − m ＝ "+d+"x + "+c+" 的解（"+(c<0?"其中常數為負，":"")+"求 m）。";if(c<0)q="已知 x ＝ "+N(x)+" 是方程式 "+a+"x − m ＝ "+d+"x − "+A(c)+" 的解，則 m 是多少？";else q="已知 x ＝ "+N(x)+" 是方程式 "+a+"x − m ＝ "+d+"x + "+c+" 的解，則 m 是多少？";
   steps="代入 x ＝ "+N(x)+"：" +a+" × "+P(x)+" − m ＝ "+d+" × "+P(x)+" "+(c<0?"− ":"+ ")+A(c)+"，即 "+N(a*x)+" − m ＝ "+N(d*x+c)+"，m ＝ "+N(a*x)+" − "+P(d*x+c)+" ＝ "+N(ans)+"。"}
  else{k=nz(-6,6);if(Math.abs(k)<2)k=3;x=nz(-5,5);b=nz(-9,9);c=k*x+b;ans=k;q="已知方程式 mx "+(b<0?"−":"+")+" "+A(b)+" ＝ "+N(c)+" 的解是 x ＝ "+N(x)+"，則 m 是多少？";steps="把 x ＝ "+N(x)+" 代入："+"m × "+P(x)+" "+(b<0?"−":"+")+" "+A(b)+" ＝ "+N(c)+"，"+N(x)+"m ＝ "+N(c-b)+"，m ＝ "+N(c-b)+" ÷ "+P(x)+" ＝ "+N(ans)+"。"}
 }else if(t==="dis"){
  txt=true;
  if(lv===1){const k=R(5,9);p=R(3,20)*10;ans=p*k/10;q="一件外套原價 "+p+" 元，打 "+k+" 折出售，售價是多少元？";steps="打 "+k+" 折＝原價的 "+k+"/10（"+k/10+" 倍）："+p+" × "+k/10+" ＝ "+ans+" 元。"}
  else if(lv===2){const cc=R(10,30)*10,s=Math.ceil((cc+R(20,100))/12);ans=12*s-cc;q="某店用 "+cc+" 元進貨一打（12 罐）飲料，每罐賣 "+s+" 元，全部賣完，賺了多少元？";steps="一打是 12 罐，收入 12 × "+s+" ＝ "+12*s+" 元；利潤＝收入 − 成本："+12*s+" − "+cc+" ＝ "+ans+" 元。"}
  else{let pp,aa,kk2,v,tr=0;do{pp=[100,200,400,500,1000][R(0,4)];aa=[10,20,25,50][R(0,3)];kk2=R(5,9);v=pp*(100+aa)/100*kk2/10;tr++}while((!Number.isInteger(v)||!Number.isInteger(pp*(100+aa)/100))&&tr<200);
   ans=v;q="一件商品原價 "+pp+" 元，先漲價 "+aa+"%，再打 "+kk2+" 折出售。最後的售價是多少元？";steps="漲價 "+aa+"%：" +pp+" × "+(100+aa)/100+" ＝ "+pp*(100+aa)/100+" 元；再打 "+kk2+" 折：" +pp*(100+aa)/100+" × "+kk2/10+" ＝ "+ans+" 元。（先漲後折，不等於回到原價）"}
 }
 return{type:t,lv,q,ans,steps,txt};
}
TECH.push(
 {id:"bucket",e:"🪣",name:"水桶",cost:10,desc:"【農場】田邊擺上水桶",g:"farm"},
 {id:"sunfl",e:"🌻",name:"向日葵花圃",cost:15,desc:"【農場】田邊開滿向日葵",g:"farm"},
 {id:"berry",e:"🍓",name:"莓果叢",cost:20,desc:"【農場】右邊種上結果的莓果叢",g:"farm"},
 {id:"scare",e:"🎃",name:"稻草人",cost:25,desc:"【農場】在田裡立一個稻草人",g:"farm"},
 {id:"trough",e:"💧",name:"飲水槽",cost:25,desc:"【農場】動物們有水喝了",g:"farm"},
 {id:"feed",e:"🌾",name:"飼料槽",cost:25,desc:"【農場】擺上動物的飼料槽",g:"farm"},
 {id:"hen",e:"🐔",name:"母雞",cost:40,desc:"【農場】養母雞，每次收成多一份🥚雞蛋（+2 金幣）",g:"farm"},
 {id:"sheep",e:"🐑",name:"綿羊",cost:40,desc:"【農場】養綿羊，每次收成多一份🧶羊毛（+2 金幣）",g:"farm"},
 {id:"cow",e:"🐄",name:"乳牛",cost:60,desc:"【農場】養乳牛，每次收成多一瓶🥛鮮奶（+3 金幣）",g:"farm"},
 {id:"apple",e:"🍎",name:"蘋果樹",cost:120,desc:"【農場】種蘋果樹，每次收成多一籃🍎蘋果（+4 金幣）",g:"farm"},
 {id:"hive",e:"🍯",name:"蜂箱",cost:120,desc:"【農場】養蜜蜂，每次收成多一罐🍯蜂蜜（+5 金幣）",g:"farm"},
 {id:"gh",e:"🍓",name:"溫室草莓",cost:150,desc:"【農場】溫室種草莓，每次收成多一盒🍓草莓（+6 金幣）",g:"farm"},
 {id:"pond",e:"🐟",name:"魚池",cost:200,desc:"【農場】挖魚池養魚，每次收成多一條🐟魚（+7 金幣）",g:"farm"},
 {id:"pdog",e:"🐶",name:"小狗",cost:50,desc:"【農場】小狗陪你在農場跑來跑去（只是陪伴，不加金幣）",g:"farm"},
 {id:"pcat",e:"🐱",name:"小貓",cost:70,desc:"【農場】小貓在牧場邊散步（只是陪伴，不加金幣）",g:"farm"},
 {id:"prab",e:"🐰",name:"兔子",cost:100,desc:"【農場】白兔在草地上跳來跳去（只是陪伴，不加金幣）",g:"farm"},
 {id:"ppony",e:"🐴",name:"小馬",cost:200,desc:"【農場】小馬在莊園裡慢慢走（只是陪伴，不加金幣）",g:"farm"},
 {id:"petals",e:"🌸",name:"彩虹花田",cost:250,desc:"【農場】開闢花田，每次收成多一束🌸鮮花（+8 金幣）",g:"farm"},
 {id:"paint",e:"🖼️",name:"牆上壁畫",cost:20,desc:"【小店】牆上掛一幅風景畫",g:"shop"},
 {id:"board",e:"📋",name:"菜單黑板",cost:20,desc:"【小店】立一塊今日菜單黑板",g:"shop"},
 {id:"bunting",e:"🎉",name:"慶祝彩旗",cost:25,desc:"【小店】店裡掛滿彩色三角旗",g:"shop"},
 {id:"cat",e:"🐱",name:"招財貓",cost:30,desc:"【小店】櫃台上放一隻會招手的貓",g:"shop"},
 {id:"phono",e:"🎵",name:"留聲機",cost:40,desc:"【小店】播放音樂，飄出音符",g:"shop"},
 {id:"tank",e:"🐠",name:"水族箱",cost:50,desc:"【小店】有小魚游來游去的魚缸",g:"shop"});
// 2026-12-13 新餐廳畫面：每間餐廳各自 4 樣擺飾（sl=哪一級店面），只在那一級的商城和畫面出現。圖是家長 Gemini 畫的 shop/img/d*.webp
[["d1a","碼頭串燈","攤子旁掛一串會發亮的小燈泡",15],["d1b","木桶花盆","木桶種滿小花",15],["d1c","漁網浮球","木架掛上漁網和彩色浮球",20],["d1d","菜單小黑板","立一塊寫著今日菜色的小黑板",20],
 ["d2a","地球儀","擺一個旅行用的地球儀",25],["d2b","行李箱堆","疊起三個貼滿貼紙的旅行箱",25],["d2c","各國國旗串","窗邊掛上一串各國小國旗",30],["d2d","明信片軟木板","牆上釘滿世界各地的明信片",30],
 ["d3a","檸檬樹","陶盆種一棵結滿檸檬的小樹",35],["d3b","藍白陶罐","地上擺幾個藍白花紋陶罐",35],["d3c","木頭船舵","吧台前掛一個船舵",40],["d3d","彩色鸚鵡","窗邊站著一隻會點頭的鸚鵡",40],
 ["d4a","三角鋼琴","擺一台會飄出音符的三角鋼琴",45],["d4b","甜點塔","櫃台放一座三層甜點塔",45],["d4c","紅絨布圍欄","鋼琴前圍上紅絨布繩",50],["d4d","船長帽立架","立一個掛著船長帽的衣帽架",50],
 ["d5a","水母魚缸柱","擺一根有小水母的圓柱魚缸",55],["d5b","珍珠貝殼","吧台放一顆會發光的大珍珠",55],["d5c","海盜寶箱","門邊放一箱金幣和寶石",60],["d5d","章魚潛艇窗","牆上掛一個有小章魚揮手的圓窗",60]
].forEach(d=>{const L=+d[0][1];TECH.push({id:d[0],img:"shop/img/"+d[0]+".webp",e:"🎁",name:d[1],cost:d[3],sl:L,desc:"【小店】"+d[2]+"（只放在第 "+L+" 級店面）",g:"shop"})});

let LG=null;
const CAP=()=>100+40*(FL()-1)+20*(((S.shop&&S.shop.lv)||1)-1);
function dayState(){if(!S.daily||S.daily.d!==today())S.daily={d:today(),e:0};return S.daily}
function gain(n){const d=dayState(),left=Math.max(0,CAP()-d.e),g=Math.max(0,Math.min(n,left));d.e+=g;return g}
function capLine(){const d=dayState(),c=CAP();return '<div class="sub" style="margin-top:6px">今日金幣：'+d.e+' / '+c+(d.e>=c?'（今天領滿了，明天再來！）':'')+'</div>'}
const FLN=["小菜園","牧場","莊園","夢幻農莊"],FLC=[0,80,200,400];
const FDESC=["升到牧場，就能買母雞、綿羊和乳牛，收成時多雞蛋、羊毛和鮮奶。","升到莊園，就能買蘋果樹、蜂箱和溫室草莓。","升到夢幻農莊，就能挖魚池養魚、買小馬。","農場已經滿級，所有產品都能買。"];
const LVREQ={hen:2,sheep:2,cow:2,pcat:2,apple:3,hive:3,gh:3,prab:3,pond:4,ppony:4};
const PRODS=[["hen","🥚","雞蛋",2],["sheep","🧶","羊毛",2],["cow","🥛","鮮奶",3],["apple","🍎","蘋果",4],["hive","🍯","蜂蜜",5],["gh","🍓","草莓",6],["pond","🐟","魚",8]] ;
const FL=()=>(S.farm&&S.farm.lv)||1;
function upFarm(){ensureShop();const nl=FL()+1;if(nl<=4&&S.coins>=FLC[nl-1]){S.coins-=FLC[nl-1];S.farm.lv=nl;AU.sfx("level");save();render()}}
function farmExtras(){ensureShop();let sum=0,txt="";PRODS.forEach(p=>{if(S.tech[p[0]]){sum+=p[3];txt+="，"+p[1]+" "+p[2]+" +"+p[3];S.prod[p[0]]=(S.prod[p[0]]||0)+1}});const g=gain(sum);return{sum:g,txt:g?txt:""}}
function farmPanel(){ensureShop();const lv=FL(),nx=FLC[lv];return '<div class="panel"><div class="row"><b>農場：'+FLN[lv-1]+'</b>'+(lv<4?'<button '+(S.coins<nx?"disabled":"")+' onclick="upFarm()" style="min-height:40px">升級 <i class="coin"></i>'+nx+'</button>':'<span class="chip">已滿級</span>')+'</div><div class="sub" style="margin-top:4px">'+FDESC[lv-1]+'</div>'+(()=>{const b=[["axe","🧪","幸運藥水"],["wheel","🌱","成長肥料"],["irr","💧","神奇灌溉水"]].filter(x=>S.tech[x[0]]);return b.length?'<div class="sub" style="margin-top:6px">我的加成：'+b.map(x=>x[1]+x[2]).join("　")+'</div>':''})()+capLine()+'</div>'}
function buyBtn(t){if(S.tech[t.id])return '<span class="chip">已購買</span>';const rq=LVREQ[t.id];if(rq&&FL()<rq)return '<span class="chip" style="white-space:nowrap">🔒 需要'+FLN[rq-1]+'</span>';return '<button '+(S.coins<t.cost?"disabled":"")+' onclick="buy(\''+t.id+'\')"><i class="coin"></i>'+t.cost+'</button>'}
const RMV={petals:250,plot:30,bucket:10,sunfl:15,berry:20,scare:25,trough:25,feed:25,rug:25,board:20};
Object.keys(RMV).forEach(id=>{const i=TECH.findIndex(t=>t.id===id);if(i>=0)TECH.splice(i,1)});
[["axe","🧪","幸運藥水","每答對一題，多得 1 金幣（藥水效果，畫面上不會出現）"],["wheel","🌱","成長肥料","每答對一題，再多得 1 金幣（肥料效果，畫面上不會出現）"],["irr","💧","神奇灌溉水","每次收成的獎勵加倍（灌溉效果，畫面上不會出現）"]].forEach(p=>{const t=TECH.find(x=>x.id===p[0]);if(t){t.e=p[1];t.ic=p[1];t.name=p[2];t.desc="【農場】"+p[3]}});
const lampT=TECH.find(t=>t.id==="lamp");if(lampT){lampT.name="餐車小燈串";lampT.desc="【小店】餐車旁掛上街燈（只有餐車等級用得到）"}
const OLDD=["plant","lamp","paint","bunting","cat","phono","tank"],NEWSHOP=()=>typeof sh2On==="function"&&sh2On();
// 新畫面：舊的純裝飾退掉金幣（買過才退，退了就從存檔拿掉，所以只退一次）
function refundOld(){if(!NEWSHOP()||!S.tech)return;let r=0;OLDD.forEach(id=>{if(S.tech[id]){const t=TECH.find(x=>x.id===id);r+=t?t.cost:0;delete S.tech[id]}});if(r){S.coins+=r;S.refund2=(S.refund2||0)+r;save()}}
const hideT=t=>t.sl?(!NEWSHOP()||!S.shop||S.shop.lv!==t.sl):(NEWSHOP()&&OLDD.indexOf(t.id)>=0)||(t.id==="lamp"&&S.shop&&S.shop.lv>1&&!S.tech.lamp)||(t.id==="paint"&&S.shop&&(S.shop.lv<2||S.shop.lv>3)&&!S.tech.paint);
const NEWT=["num","opp","asm","pow","sci","fac","pf","gcd","lcm","fr","pl","alg","eq","eqa","cop","pfc","div","mset","lap","cmp","pcmp","exp","jdg","axm","mk","dis"];
const UNITS7=[
 {id:"u11",n:"1-1 負數與數線",t:["num","abs","opp"]},{id:"u12",n:"1-2 整數的加減",t:["add","sub","asm"]},
 {id:"u13",n:"1-3 整數的乘除與四則運算",t:["mul","mix","app"]},{id:"u14",n:"1-4 指數記法與科學記號",t:["pow","sci"]},
 {id:"u21",n:"2-1 因數與倍數",t:["fac","pf","cop","pfc","div"]},{id:"u22",n:"2-2 最大公因數與最小公倍數",t:["gcd","lcm","lap","mset"]},
 {id:"u23",n:"2-3 分數的四則運算",t:["fr","cmp"]},{id:"u24",n:"2-4 指數律",t:["pl","pcmp"]},
 {id:"u31",n:"3-1 代數式的化簡",t:["alg","exp"]},{id:"u32",n:"3-2 一元一次方程式",t:["eq","jdg","axm","mk"]},{id:"u33",n:"3-3 應用問題",t:["eqa","dis"]}];
const GROUPS7=[{id:"x1",n:"第一次段考範圍",d:"1-1～1-4",u:["u11","u12","u13","u14"]},{id:"x2",n:"第二次段考範圍",d:"2-1～2-4",u:["u21","u22","u23","u24"]},{id:"x3",n:"第三次段考範圍",d:"3-1～3-3",u:["u31","u32","u33"]}];
const unitTypes=id=>{if(id&&id.indexOf(",")>=0){const o=[];id.split(",").forEach(x=>unitTypes(x).forEach(t=>{if(o.indexOf(t)<0)o.push(t)}));return o}if(id==="all")return TYPES.map(t=>t.id);const g=GROUPS7.find(x=>x.id===id);if(g)return[].concat.apply([],g.u.map(u=>UNITS7.find(y=>y.id===u).t));const u=UNITS7.find(x=>x.id===id);return u?u.t:TYPES.map(t=>t.id)};
const mAcc=ids=>{let a=0,c=0;ids.forEach(i=>{const s=S.stats[i];if(s){a+=s.a;c+=s.c}});return{a,c}};
function pickType(){
 const ids=grade()===7?unitTypes(S.munit||"all"):(S.munit||"all")[0]==="g"?unitTypes4(S.munit):TYPES.map(t=>t.id),list=TYPES.filter(t=>ids.indexOf(t.id)>=0),pl=list.length?list:TYPES;
 const ws=pl.map(t=>{const s=S.stats[t.id];const r=s&&s.a?(s.a-s.c)/s.a:0;return t.w*(1+3*r)});
 let x=Math.random()*ws.reduce((p,c)=>p+c,0);
 for(let i=0;i<ws.length;i++){x-=ws[i];if(x<=0)return pl[i].id}
 return pl[0].id;
}
function setMU(id){S.munit=grade()===7?msNext(S.munit,id,UNITS7.map(u=>u.id),GROUPS7):msNext(S.munit,id,UNITS4.map(u=>u.id));save();render()}
const UNITS4=[
 {id:"g0",n:"基礎計算（加減乘除）",t:["add4","sub4","app4"]},
 {id:"g1",n:"第一單元 一億以內的數",t:["bnv4","bnr4","bnc4","bnh4","bna4"]},
 {id:"g2",n:"第二單元 整數的乘法",t:["mul4","mulb4","mulp4"]},
 {id:"g3",n:"第三單元 角度",t:["angk4","angc4"]},
 {id:"g4",n:"第四單元 整數的除法",t:["div4","dvr4"]},
 {id:"g5",n:"第五單元 公里",t:["km4"]},
 {id:"g6",n:"第六單元 三角形",t:["trk4","tre4","trc4"]},
 {id:"g7",n:"第七單元 小數",t:["dcp4","dca4","dcu4"]},
 {id:"g8",n:"第八單元 整數四則計算",t:["mix4","mixr4","mixf4","mixp4"]},
 {id:"g9",n:"第九單元 分數",t:["frk4","frc4","fra4","frb4"]},
 {id:"g10",n:"第十單元 統計圖",t:["sbr4","sln4"]}];
const unitTypes4=id=>{if(id&&id.indexOf(",")>=0){const o=[];id.split(",").forEach(x=>unitTypes4(x).forEach(t=>{if(o.indexOf(t)<0)o.push(t)}));return o}const u=UNITS4.find(x=>x.id===id);return u?u.t:TYPES.map(t=>t.id)};
// ===== 練習範圍複選（2026-12-15 姊姊要求）=====
// 存成字串：「all」全部混合、「weak」只練弱項、單一單元 id、段考 id（數學 x1～x3），或多個單元用逗號連起來「a,b,c」。
// 舊版程式看到不認得的字串會自動變成全部混合，所以存檔相容。
const msIds=(cur,groups)=>{cur=cur||"all";if(cur==="all"||cur==="weak")return[];const out=[];String(cur).split(",").forEach(x=>{const g=(groups||[]).find(y=>y.id===x);(g?g.u:[x]).forEach(i=>{if(i&&out.indexOf(i)<0)out.push(i)})});return out};
function msNext(cur,v,order,groups){
 if(String(v).slice(0,4)!=="tog:")return v;
 const id=v.slice(4),g=(groups||[]).find(y=>y.id===id);let ids=msIds(cur,groups);
 if(g){const on=g.u.every(i=>ids.indexOf(i)>=0);ids=on?ids.filter(i=>g.u.indexOf(i)<0):ids.concat(g.u.filter(i=>ids.indexOf(i)<0))}
 else ids=ids.indexOf(id)>=0?ids.filter(i=>i!==id):ids.concat([id]);
 ids=order.filter(i=>ids.indexOf(i)>=0);
 if(!ids.length)return"all";
 if(ids.length===1)return ids[0];
 const gg=(groups||[]).find(y=>y.u.length===ids.length&&y.u.every(i=>ids.indexOf(i)>=0));
 return gg?gg.id:ids.join(",");
}
function msCSS(){if(document.getElementById("mscss"))return;const s=document.createElement("style");s.id="mscss";
 s.textContent='.msh{font-weight:900;font-size:16px;margin:14px 0 6px}.msg{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px}'+
 '.msg button.msc{display:flex;align-items:center;gap:8px;text-align:left;padding:6px 10px;min-height:54px;max-width:none;font-size:15px;line-height:1.25}'+
 '.msc>i{flex:none;width:26px;height:26px;border:3px solid var(--edge,#3B2A2D);border-radius:7px;background:var(--card,#fff);display:flex;align-items:center;justify-content:center;font-style:normal;font-weight:900;font-size:17px;color:var(--ink)}'+
 '.msc.on{background:var(--go)}.msc>span{display:block;min-width:0}.msc b{display:block}.msc .sub{display:block;font-size:12px;margin:2px 0 0}';
 document.head.appendChild(s)}
// o:{cur, fn:設定函式名稱, modes:[{id,n,sub}], groups:[{id,n,sub,u:[單元id]}], units:[{id,n,sub}]}
function msPick(o){msCSS();const cur=o.cur||"all",ids=msIds(cur,o.groups);
 const mode=b=>'<button class="'+(cur===b.id?"sel":"")+'" onclick="'+o.fn+'(\''+b.id+'\')"><b>'+esc(b.n)+'</b><span class="sub">'+(b.sub||"")+'</span></button>';
 const chip=(id,n,sub,on)=>'<button class="msc'+(on?" on":"")+'" aria-pressed="'+on+'" onclick="'+o.fn+'(\'tog:'+id+'\')"><i>'+(on?"✓":"")+'</i><span><b>'+esc(n)+'</b>'+(sub?'<span class="sub">'+sub+'</span>':'')+'</span></button>';
 let h='<h2>今天練哪個範圍？</h2><div class="units">'+o.modes.map(mode).join("")+'</div>';
 if(o.groups&&o.groups.length)h+='<div class="msh">段考範圍（可以複選）</div><div class="msg">'+o.groups.map(g=>chip(g.id,g.n,g.sub,g.u.every(i=>ids.indexOf(i)>=0))).join("")+'</div>';
 h+='<div class="msh">或勾選要練的單元（可以複選）</div><div class="msg">'+o.units.map(u=>chip(u.id,u.n,u.sub,ids.indexOf(u.id)>=0)).join("")+'</div>';
 h+='<div class="sub" style="margin:8px 0 12px">'+(ids.length?"已勾選 "+ids.length+" 個單元，題目只從勾選的單元出。再點一次可以取消。":cur==="weak"?"現在只練弱項。":"現在是全部混合。勾選單元就只練那些單元。")+'</div>';
 return h}
const accTxt=s=>s&&s.a?"正確率 "+Math.round(s.c/s.a*100)+"%（"+s.a+" 題）":"還沒練習";
function unitPick4(){
 return msPick({cur:S.munit,fn:"setMU",modes:[{id:"all",n:"全部混合",sub:accTxt(mAcc(TYPES.map(t=>t.id)))}],units:UNITS4.map(u=>({id:u.id,n:u.n,sub:accTxt(mAcc(unitTypes4(u.id)))}))})+'<div class="sub" style="margin:0 0 12px">題目是程式依康軒四年級上冊的單元出的，答案由程式計算。不是課本原題。</div>';
}
const FR=s=>String(s).replace(/(\d+)\/(\d+)/g,'<span class="fr"><i>$1</i><i>$2</i></span>');
function unitPick(){
 return msPick({cur:S.munit,fn:"setMU",modes:[{id:"all",n:"全部混合",sub:accTxt(mAcc(unitTypes("all")))}],groups:GROUPS7.map(g=>({id:g.id,n:g.n,sub:g.d,u:g.u})),units:UNITS7.map(u=>({id:u.id,n:u.n,sub:accTxt(mAcc(u.t))}))})+'<div class="sub" style="margin:0 0 12px">題目是程式依康軒第一冊章節出的，答案由程式計算。不是課本原題。</div>';
}
function gen(t,lv){return grade()===4?gen4(t,lv):NEWT.indexOf(t)>=0?genN(t,lv):gen7(t,lv)}
function gen4(t,lv){
 if(NEW4.indexOf(t)>=0)return gen4n(t,lv);
 let q,ans,steps,txt=false,a,b,c,d,k;
 const M=[[10,99],[100,999],[1000,9999]][lv-1];
 if(t==="add4"){a=R(M[0],M[1]);b=R(M[0],M[1]);ans=a+b;q=a+" + "+b+" = ?";steps="用直式計算，個位對個位、十位對十位，滿 10 要進位："+a+" + "+b+" = "+ans+"。"}
 else if(t==="sub4"){a=R(M[0],M[1]);b=R(M[0],M[1]);if(a<b){c=a;a=b;b=c}if(a===b)a++;ans=a-b;q=a+" − "+b+" = ?";steps="用直式計算，不夠減時向前一位借 1（等於 10）："+a+" − "+b+" = "+ans+"。"}
 else if(t==="mul4"){
  if(lv===1){a=R(11,99);b=R(2,9)}else if(lv===2){a=R(101,999);b=R(2,9)}else{a=R(11,99);b=R(11,99)}
  ans=a*b;q=a+" × "+b+" = ?";
  if(lv===1){const x=a-a%10;steps="拆成十位和個位："+a+" × "+b+" = "+x+" × "+b+" + "+(a%10)+" × "+b+" = "+x*b+" + "+(a%10)*b+" = "+ans+"。"}
  else if(lv===2){const x=a-a%100;steps="拆開來算："+a+" × "+b+" = "+x+" × "+b+" + "+(a%100)+" × "+b+" = "+x*b+" + "+(a%100)*b+" = "+ans+"。"}
  else{const x=b-b%10;steps="把乘數拆開："+a+" × "+b+" = "+a+" × "+x+" + "+a+" × "+(b%10)+" = "+a*x+" + "+a*(b%10)+" = "+ans+"。"}
 }else if(t==="div4"){
  if(lv===1){b=R(2,9);k=R(2,12)}else if(lv===2){b=R(2,9);k=R(10,99)}else{b=R(11,19);k=R(5,40)}
  a=b*k;ans=k;q=a+" ÷ "+b+" = ?";steps="想：幾個 "+b+" 是 "+a+"？"+b+" × "+k+" = "+a+"，所以 "+a+" ÷ "+b+" = "+k+"。"
 }else if(t==="mix4"){
  if(lv===1){a=R(2,9);b=R(2,9);c=R(5,50);ans=c+a*b;q=c+" + "+a+" × "+b+" = ?";steps="先乘除後加減：先算 "+a+" × "+b+" = "+a*b+"，再算 "+c+" + "+a*b+" = "+ans+"。"}
  else if(lv===2){a=R(2,30);b=R(2,30);c=R(2,9);ans=(a+b)*c;q="("+a+" + "+b+") × "+c+" = ?";steps="先算括號："+a+" + "+b+" = "+(a+b)+"，再算 "+(a+b)+" × "+c+" = "+ans+"。"}
  else{a=R(11,30);b=R(5,9);k=R(2,9);d=R(2,6);c=d*k;ans=a*b-k;q=a+" × "+b+" − "+c+" ÷ "+d+" = ?";steps="先乘除後加減："+a+" × "+b+" = "+a*b+"，"+c+" ÷ "+d+" = "+k+"，再算 "+a*b+" − "+k+" = "+ans+"。"}
 }else{
  txt=true;const j=R(1,4),p=R(5,lv===1?20:lv===2?60:95),n=R(2,lv===1?9:lv===2?12:25);
  if(j===1){ans=p*n;q="一個便當 "+p+" 元，買 "+n+" 個要多少元？";steps="總價 = 單價 × 數量："+p+" × "+n+" = "+ans+"。"}
  else if(j===2){b=R(2,9);k=R(2,lv===1?9:lv===2?20:60);a=b*k;ans=k;q="有 "+a+" 顆糖果，平分給 "+b+" 位同學，每人分到幾顆？";steps="平分用除法："+a+" ÷ "+b+" = "+k+"。"}
  else if(j===3){a=R(lv===1?30:lv===2?200:1000,lv===1?99:lv===2?999:9999);b=R(10,a-1);ans=a-b;q="圖書館原有 "+a+" 本書，借走 "+b+" 本，還剩幾本？";steps="剩下用減法："+a+" − "+b+" = "+ans+"。"}
  else{const m=R(2,9);ans=p*(n+m);q="一枝筆 "+p+" 元，小明買 "+n+" 枝，小華買 "+m+" 枝，兩人一共花多少元？";steps="先算一共買幾枝："+n+" + "+m+" = "+(n+m)+"，再乘單價："+p+" × "+(n+m)+" = "+ans+"。"}
 }
 return{type:t,lv,q,ans,steps,txt};
}
/*M4*/
/* ===== 國小四年級上學期 康軒 單元題型 ===== */
const pk4=a=>a[R(0,a.length-1)];
const f4=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,",");
const PN4=["個","十","百","千","萬","十萬","百萬","千萬"];
const ZD4="零一二三四五六七八九";
const bad4=m=>m>=10&&Math.floor(m/100)%10===0&&Math.floor(m/10)%10===1;
function zh4(m){const d=[Math.floor(m/1000)%10,Math.floor(m/100)%10,Math.floor(m/10)%10,m%10],u=["千","百","十",""];let s="",z=false;
 for(let i=0;i<4;i++){if(d[i]===0){if(s)z=true}else{if(z){s+="零";z=false}s+=ZD4[d[i]]+u[i]}}
 if(m<20&&s.slice(0,2)==="一十")s=s.slice(1);return s}
function zhN(n){const hi=Math.floor(n/10000),lo=n%10000;let s="";if(hi)s+=zh4(hi)+"萬";if(lo){if(hi&&lo<1000)s+="零";s+=zh4(lo)}return s}
const ok4=n=>!bad4(Math.floor(n/10000))&&!bad4(n%10000);
function swv4(n){const s=String(n),o=[];for(let i=0;i<s.length-1;i++){if(s[i]!==s[i+1]){const a=s.split("");const t=a[i];a[i]=a[i+1];a[i+1]=t;if(a[0]!=="0")o.push(Number(a.join("")))}}return o.filter((v,i)=>o.indexOf(v)===i&&v!==n)}
function chg4(n){const s=String(n).split(""),i=R(1,s.length-1);let d;do{d=R(0,9)}while(String(d)===s[i]);s[i]=String(d);return Number(s.join(""))}
function bigN(lv){let n,t=0;do{const hi=lv===1?R(2,99):lv===2?R(100,999):R(1000,9999),m=R(0,3),lo=m===0?0:m===1?R(1,999):R(1000,9999);n=hi*10000+lo;t++}while(!ok4(n)&&t<200);return n}
const dec4=h=>{const w=Math.floor(h/100),r=h%100;return r?w+"."+(r<10?"0"+r:""+r).replace(/0$/,""):""+w};
const dd4=(h,p)=>{const w=Math.floor(h/100),r=h%100;return p===1?w+"."+Math.floor(r/10):p===2?w+"."+(r<10?"0"+r:""+r):""+w};
const fr4=(n,d)=>n+"/"+d,mx4=(w,n,d)=>w+"又"+n+"/"+d;
function svgBar4(cats,vals,ymax,step,unit){const W=300,H=170,L=38,B=26,T=20,Rr=8,iw=W-L-Rr,ih=H-T-B;
 let s='<svg viewBox="0 0 '+W+' '+H+'" width="100%" style="max-width:340px;display:block;margin:6px auto" role="img">';
 for(let v=0;v<=ymax;v+=step){const y=(T+ih-ih*v/ymax).toFixed(1);s+='<line x1="'+L+'" x2="'+(W-Rr)+'" y1="'+y+'" y2="'+y+'" style="stroke:var(--sub);stroke-width:.6;opacity:.55"/><text x="'+(L-5)+'" y="'+(+y+4)+'" text-anchor="end" font-size="11" style="fill:var(--ink)">'+v+'</text>'}
 const bw=iw/cats.length;
 cats.forEach((c,i)=>{const h=ih*vals[i]/ymax;s+='<rect x="'+(L+i*bw+bw*.2).toFixed(1)+'" y="'+(T+ih-h).toFixed(1)+'" width="'+(bw*.6).toFixed(1)+'" height="'+h.toFixed(1)+'" style="fill:#5FA24A;stroke:var(--edge)"/><text x="'+(L+i*bw+bw/2).toFixed(1)+'" y="'+(H-8)+'" text-anchor="middle" font-size="11" style="fill:var(--ink)">'+c+'</text>'});
 return s+'<text x="2" y="12" font-size="11" style="fill:var(--sub)">'+unit+'</text></svg>'}
function svgLine4(cats,vals,ymax,step,unit){const W=300,H=170,L=38,B=26,T=20,Rr=14,iw=W-L-Rr,ih=H-T-B;
 let s='<svg viewBox="0 0 '+W+' '+H+'" width="100%" style="max-width:340px;display:block;margin:6px auto" role="img">';
 for(let v=0;v<=ymax;v+=step){const y=(T+ih-ih*v/ymax).toFixed(1);s+='<line x1="'+L+'" x2="'+(W-Rr)+'" y1="'+y+'" y2="'+y+'" style="stroke:var(--sub);stroke-width:.6;opacity:.55"/><text x="'+(L-5)+'" y="'+(+y+4)+'" text-anchor="end" font-size="11" style="fill:var(--ink)">'+v+'</text>'}
 const bw=iw/cats.length,pts=vals.map((v,i)=>[(L+i*bw+bw/2).toFixed(1),(T+ih-ih*v/ymax).toFixed(1)]);
 s+='<polyline points="'+pts.map(p=>p.join(",")).join(" ")+'" style="fill:none;stroke:#C2493D;stroke-width:2"/>';
 pts.forEach((p,i)=>{s+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="3.5" style="fill:#C2493D;stroke:var(--edge)"/><text x="'+p[0]+'" y="'+(H-8)+'" text-anchor="middle" font-size="11" style="fill:var(--ink)">'+cats[i]+'</text>'});
 return s+'<text x="2" y="12" font-size="11" style="fill:var(--sub)">'+unit+'</text></svg>'}
const NEW4=["bnv4","bnr4","bnc4","bnh4","bna4","mulb4","mulp4","angk4","angc4","dvr4","km4","trk4","tre4","trc4","dcp4","dca4","dcu4","mixr4","mixf4","mixp4","frk4","frc4","fra4","frb4","sbr4","sln4"];
function gen4n(t,lv){
 let q,ans,steps,a,b,c,d,k,n,m,x,j,w;
 const num=(qq,aa,ss)=>({type:t,lv,q:qq,ans:aa,steps:ss,txt:true});
 if(t==="bnv4"){const dg=lv===1?R(5,6):lv===2?7:8;n=R(Math.pow(10,dg-1),Math.pow(10,dg)-1);k=R(0,dg-1);ans=Math.floor(n/Math.pow(10,k))%10;
  const s=String(n);const lst=[];for(let i=dg-1;i>=0;i--)lst.push(PN4[i]+"位 "+s[dg-1-i]);
  return num(f4(n)+" 的「"+PN4[k]+"位」數字是多少？",ans,"從右邊數起是 個、十、百、千、萬、十萬、百萬、千萬。"+lst.join("，")+"。所以「"+PN4[k]+"位」是 "+ans+"。")}
 if(t==="bnr4"){n=bigN(lv);const sw=shuf2(swv4(n).concat([n*10,Math.floor(n/10),chg4(n),chg4(n),chg4(n),chg4(n)])).filter((v,i,ar)=>v>=1&&v<1e8&&v!==n&&ok4(v)&&ar.indexOf(v)===i);
  if(Math.random()<.5)return mcI(t,lv,"「"+zhN(n)+"」寫成數字，是下列哪一個？",f4(n),sw.slice(0,3).map(f4),"先看「萬」：萬字前面是幾個萬，後面是不到一萬的部分；中間空的位數要補 0。所以「"+zhN(n)+"」＝ "+f4(n)+"。");
  return mcI(t,lv,f4(n)+" 的讀法是下列哪一個？",zhN(n),sw.slice(0,3).map(zhN),"從右邊每四位分一組：右邊四位是個級，左邊是萬級，先讀萬級再唸「萬」，再讀個級；中間有 0 要唸「零」。所以 "+f4(n)+" 讀作「"+zhN(n)+"」。")}
 if(t==="bnc4"){const dg=lv===1?pk4([6,7]):lv===2?7:8;a=R(Math.pow(10,dg-1),Math.pow(10,dg)-1);
  const cmpS=(u,v)=>{const A=String(u),B=String(v);if(A.length!==B.length)return u>v?"位數比較多的數比較大。":"位數比較少的數比較小。";if(u===v)return "兩個數每一個位數都一樣，所以相等。";let i=0;while(A[i]===B[i])i++;return "位數一樣多，從最高位開始比，第一個不同的是「"+PN4[A.length-1-i]+"位」："+A[i]+" 和 "+B[i]+"，所以"+(u>v?"左邊大":"右邊大")+"。"};
  if(lv===2||(lv===3&&Math.random()<.5)){const vs=swv4(a);while(vs.length<3){const z=chg4(a);if(vs.indexOf(z)<0&&z!==a)vs.push(z)}const all=[a].concat(shuf2(vs).slice(0,3)),big=Math.random()<.5,tgt=big?Math.max.apply(null,all):Math.min.apply(null,all);
   return mcI(t,lv,"下列哪一個數最"+(big?"大":"小")+"？",f4(tgt),all.filter(v=>v!==tgt).map(f4),"位數一樣多，從最高位開始比，第一個不同的位數決定大小："+all.map(f4).join("、")+"。最"+(big?"大":"小")+"的是 "+f4(tgt)+"。")}
  const r=Math.random();b=r<.15?a:r<.6?pk4(swv4(a).concat([chg4(a)])):chg4(a);const sy=a>b?"＞":a<b?"＜":"＝";
  return mcI(t,lv,f4(a)+"　○　"+f4(b)+"　（○ 要填哪一個符號？）",sy,["＞","＜","＝"].filter(z=>z!==sy),cmpS(a,b))}
 if(t==="bnh4"){const mm=lv===1?R(2,99):lv===2?R(100,999):R(1000,9999);j=R(1,lv===3?3:2);
  if(j===1)return num(f4(mm*10000)+" 是（　）個萬？",mm,"1 個萬是 10,000。"+f4(mm*10000)+" 把後面四個 0 去掉，剩下 "+mm+"，所以是 "+mm+" 個萬。");
  if(j===2)return num(mm+" 個萬是多少？",mm*10000,"1 個萬是 10,000，"+mm+" 個萬就是 "+mm+" × 10,000 ＝ "+f4(mm*10000)+"（在 "+mm+" 後面加四個 0）。");
  const x10=R(2,999);return num(f4(x10*100000)+" 是（　）個十萬？",x10,"1 個十萬是 100,000。"+f4(x10*100000)+" ÷ 100,000 ＝ "+x10+"，所以是 "+x10+" 個十萬。")}
 if(t==="bna4"){const lo=lv===1?4:lv===2?6:7,hi=lv===1?5:lv===2?6:7;
  if(Math.random()<.5){a=R(Math.pow(10,lo),Math.pow(10,lo+1)-1);b=R(Math.pow(10,lo-1),Math.pow(10,lo)-1);if(a+b>=1e8)a=Math.floor(a/10);ans=a+b;return num(f4(a)+" ＋ "+f4(b)+" ＝ ？",ans,"直式相加：個位對個位、十位對十位……滿 10 就向前一位進 1。"+f4(a)+" ＋ "+f4(b)+" ＝ "+f4(ans)+"。")}
  a=R(Math.pow(10,hi),Math.pow(10,hi+1)-1);b=R(Math.pow(10,hi-1),a-1);ans=a-b;return num(f4(a)+" − "+f4(b)+" ＝ ？",ans,"直式相減：不夠減就向前一位借 1（當作 10）。"+f4(a)+" − "+f4(b)+" ＝ "+f4(ans)+"。")}
 if(t==="mulb4"){if(lv===1){a=R(1001,9999);b=R(2,9)}else if(lv===2){a=R(101,999);b=R(11,99)}else{a=R(1001,9999);b=R(11,99)}ans=a*b;
  const bt=b%10,bs=b-bt;steps=b<10?a+" × "+b+" ＝ "+ans+"。（分成千、百、十、個位分別乘再加起來）":a+" × "+b+" ＝ "+a+" × "+bs+" ＋ "+a+" × "+bt+" ＝ "+a*bs+" ＋ "+a*bt+" ＝ "+ans+"。";
  return num(f4(a)+" × "+b+" ＝ ？",ans,steps)}
 if(t==="mulp4"){j=R(1,4);
  if(lv===1){a=R(100,999);b=R(2,9)}else if(lv===2){a=R(20,99);b=R(12,60)}else{a=R(120,999);b=R(12,60)}ans=a*b;
  const T=[["一箱有 "+a+" 個橘子，"+b+" 箱共有幾個橘子？","總數 ＝ 每箱個數 × 箱數"],["一張電影票 "+a+" 元，"+b+" 個人去看，一共要付多少元？","總價 ＝ 單價 × 人數"],["小明每天走 "+a+" 步，"+b+" 天一共走幾步？","總步數 ＝ 每天步數 × 天數"],["一條緞帶長 "+a+" 公分，做 "+b+" 份禮物各用一條，一共要幾公分？","總長度 ＝ 每條長度 × 條數"]][j-1];
  return num(T[0],ans,T[1]+"："+a+" × "+b+" ＝ "+ans+"。")}
 if(t==="angk4"){const T=[[R(10,89),"銳角","比 90° 小的角叫銳角"],[90,"直角","90° 的角叫直角"],[R(91,179),"鈍角","比 90° 大、比 180° 小的角叫鈍角"],[180,"平角","180° 的角叫平角（像一條直線）"],[360,"周角","360° 的角叫周角（轉一圈）"]];
  const pool=lv===1?[0,1,2]:lv===2?[0,1,2,3]:[0,1,2,3,4];const it=T[pk4(pool)];
  return mcI(t,lv,it[0]+"° 的角是什麼角？",it[1],["銳角","直角","鈍角","平角","周角"].filter(v=>v!==it[1]),it[2]+"，所以 "+it[0]+"° 是"+it[1]+"。（銳角＜90°＜鈍角＜180°，180° 是平角，360° 是周角）")}
 if(t==="angc4"){
  if(lv===1){j=R(1,3);if(j===1){a=R(10,80);ans=90-a;return num("一個直角是 90°，已知其中一個角是 "+a+"°，另一個角是幾度？",ans,"90° − "+a+"° ＝ "+ans+"°。")}
   if(j===2){a=R(20,160);ans=180-a;return num("一條直線上的平角是 180°，已知其中一個角是 "+a+"°，另一個角是幾度？",ans,"180° − "+a+"° ＝ "+ans+"°。")}
   a=R(50,300);ans=360-a;return num("周角是 360°，已知其中一個角是 "+a+"°，另一個角是幾度？",ans,"360° − "+a+"° ＝ "+ans+"°。")}
  if(lv===2){j=R(1,3);if(j===1){a=R(20,90);b=R(20,90);ans=a+b;return num("∠AOB ＝ "+a+"°，∠BOC ＝ "+b+"°（兩個角相鄰、沒有重疊），∠AOC 是幾度？",ans,"角的合成用加法："+a+"° ＋ "+b+"° ＝ "+ans+"°。")}
   if(j===2){x=R(80,170);a=R(20,x-20);ans=x-a;return num("一個 "+x+"° 的角被分成兩個角，其中一個是 "+a+"°，另一個是幾度？",ans,"角的分解用減法："+x+"° − "+a+"° ＝ "+ans+"°。")}
   a=R(30,80);b=R(30,80);ans=180-a-b;return num("一條直線上有三個角："+a+"°、"+b+"° 和另一個角，另一個角是幾度？",ans,"直線上的角合起來是平角 180°：180° − "+a+"° − "+b+"° ＝ "+ans+"°。")}
  j=R(1,3);if(j===1){const T=[["半圈",180],["1/4 圈",90],["3/4 圈",270],["1 圈",360]];const p=pk4(T);let r2;do{r2=pk4(T)}while(r2===p);ans=p[1]+r2[1];return num("轉 1 圈是 360°。先轉 "+p[0]+"，再轉 "+r2[0]+"，一共轉了幾度？",ans,p[0]+" 是 "+p[1]+"°，"+r2[0]+" 是 "+r2[1]+"°，合起來 "+p[1]+"° ＋ "+r2[1]+"° ＝ "+ans+"°。")}
  if(j===2){a=R(90,150);b=R(90,150);ans=360-a-b;return num("周角 360° 被分成三個角，其中兩個角是 "+a+"° 和 "+b+"°，第三個角是幾度？",ans,"360° − "+a+"° − "+b+"° ＝ "+ans+"°。")}
  const h=R(1,6);ans=h*30;return num("時鐘上 12 個數字把一圈（360°）平分，每一格是 360° ÷ 12 ＝ 30°。時鐘 "+h+" 點整時，時針和分針（指著 12）的夾角是幾度？",ans,h+" 格 × 30° ＝ "+ans+"°。")}
 if(t==="dvr4"){let r;
  for(let tr=0;tr<500;tr++){if(lv===1){b=R(2,9);k=R(112,999)}else if(lv===2){b=R(11,60);k=R(3,20)}else{b=R(11,60);k=R(20,99)}r=R(0,b-1);a=b*k+r;if(lv===2&&(a<100||a>999))continue;if(lv===3&&(a<1000||a>9999))continue;if(lv===1&&(a<1000||a>9999))continue;break}
  j=R(1,4);if(j===2&&r===0)r=R(1,b-1),a=b*k+r;
  const chk="驗算："+b+" × "+k+" ＋ "+r+" ＝ "+a+"。";
  if(j===1)return num(a+" ÷ "+b+" 的商是多少？",k,a+" ÷ "+b+" ＝ "+k+"…"+r+"（商 "+k+"，餘數 "+r+"）。"+chk);
  if(j===2)return num(a+" ÷ "+b+" 的餘數是多少？",r,a+" ÷ "+b+" ＝ "+k+"…"+r+"（餘數 "+r+"，一定要比除數 "+b+" 小）。"+chk);
  if(j===3)return num("某數除以 "+b+"，商是 "+k+"，餘數是 "+r+"，這個數是多少？",a,"被除數 ＝ 除數 × 商 ＋ 餘數："+b+" × "+k+" ＋ "+r+" ＝ "+a+"。");
  ans=k+(r>0?1:0);return num("有 "+a+" 顆糖要裝袋，每 "+b+" 顆裝一袋，至少需要幾個袋子才能全部裝完？",ans,a+" ÷ "+b+" ＝ "+k+"…"+r+"，"+(r>0?"剩下 "+r+" 顆還需要再多 1 個袋子，所以是 "+k+" ＋ 1 ＝ "+ans+" 個。":"剛好整除，所以是 "+k+" 個。"))}
 if(t==="km4"){
  const fm=(tt)=>Math.floor(tt/1000)+" 公里 "+(tt%1000)+" 公尺";
  if(lv===1){j=R(1,3);if(j===1){a=R(2,9);return num(a+" 公里 ＝ 幾公尺？",a*1000,"1 公里 ＝ 1000 公尺，所以 "+a+" 公里 ＝ "+a*1000+" 公尺。")}
   if(j===2){a=R(1,9);b=R(1,99)*10;return num(a+" 公里 "+b+" 公尺 ＝ 幾公尺？",a*1000+b,a+" 公里 ＝ "+a*1000+" 公尺，再加 "+b+" 公尺 ＝ "+(a*1000+b)+" 公尺。")}
   a=R(1,9);b=R(1,99)*10;return num((a*1000+b)+" 公尺 ＝ "+a+" 公里（　）公尺。括號裡是多少？",b,(a*1000+b)+" 公尺 ＝ "+a*1000+" 公尺 ＋ "+b+" 公尺 ＝ "+a+" 公里 "+b+" 公尺。")}
  if(lv===2){const add=Math.random()<.5;let a1,b1,c1,d1;do{a1=R(1,6);b1=R(1,9)*100+R(0,1)*50;c1=R(1,5);d1=R(1,9)*100+R(0,1)*50}while(add?false:a1*1000+b1<=c1*1000+d1);
   const t1=a1*1000+b1,t2=c1*1000+d1,tt=add?t1+t2:t1-t2,as=fm(tt);
   const wr=add?[(a1+c1)+" 公里 "+((b1+d1)%1000)+" 公尺",fm(tt+1000),fm(tt-1000),fm(tt+100)]:[(a1-c1)+" 公里 "+Math.abs(b1-d1)+" 公尺",fm(tt+1000),fm(tt-1000),fm(tt+100)].filter(z=>!/^-/.test(z));
   const wr2=wr.concat([fm(tt+500),fm(tt-500),fm(tt+50),fm(tt+2000)]).filter((v,i,ar)=>v!==as&&ar.indexOf(v)===i&&!/^-/.test(v)&&!/^0 公里 0 公尺/.test(v)&&(m3=>+m3[1]*1000+ +m3[2]!==tt)(v.match(/(\d+) 公里 (\d+) 公尺/)));
   return mcI(t,lv,a1+" 公里 "+b1+" 公尺 "+(add?"＋":"−")+" "+c1+" 公里 "+d1+" 公尺 ＝ ？",as,wr2.slice(0,3),"全部換成公尺再算："+t1+" "+(add?"＋":"−")+" "+t2+" ＝ "+tt+" 公尺 ＝ "+as+"。（公尺滿 1000 要換成 1 公里）")}
  j=R(1,2);if(j===1){a=R(1,3);b=R(1,9)*100+R(0,1)*50;ans=2*(a*1000+b);return num("小美從家走到學校是 "+a+" 公里 "+b+" 公尺，往返一趟（去再回來）一共走幾公尺？",ans,"單程 "+a+" 公里 "+b+" 公尺 ＝ "+(a*1000+b)+" 公尺，往返是 2 倍："+(a*1000+b)+" × 2 ＝ "+ans+" 公尺。")}
  const ls=[];while(ls.length<4){const v=pk4([R(8,12)*100,R(1,3)*1000+R(0,9)*100]);if(ls.indexOf(v)<0)ls.push(v)}
  const strs=ls.map(v=>v>=1000&&v%1000===0?v/1000+" 公里":v+" 公尺"),mxv=Math.max.apply(null,ls),i0=ls.indexOf(mxv);
  return mcI(t,lv,"下面哪一個距離最長？（1 公里 ＝ 1000 公尺）",strs[i0],strs.filter((v,i)=>i!==i0),"全部換成公尺比："+ls.map((v,i)=>strs[i]+" ＝ "+v+" 公尺").join("；")+"。最長的是 "+strs[i0]+"。")}
 if(t==="trk4"){const NA="正三角形（三邊都一樣長）",NB="等腰三角形（只有兩邊一樣長）",NC="三邊都不一樣長的三角形";
  const side=()=>{const j2=R(1,3);let s3;if(j2===1){const s=R(3,12);s3=[s,s,s]}else if(j2===2){const p=R(3,12);let q2;do{q2=R(2,12)}while(q2===p||2*p<=q2);s3=[p,p,q2]}else{let p,q2,r2;do{p=R(3,12);q2=R(3,12);r2=R(3,12)}while(p===q2||q2===r2||p===r2||p+q2<=r2||p+r2<=q2||q2+r2<=p);s3=[p,q2,r2]}
   return{j:j2,s:shuf2(s3)}};
  const ang=()=>{const j2=R(1,3);let s3;if(j2===1){const p=R(20,70);s3=[90,p,90-p]}else if(j2===2){const p=R(100,130),q2=R(15,180-p-15);s3=[p,q2,180-p-q2]}else{let p,q2,r2;do{p=R(40,80);q2=R(40,80);r2=180-p-q2}while(r2>=90||r2<25);s3=[p,q2,r2]}return{j:j2,s:shuf2(s3)}};
  if(lv===1||(lv===3&&Math.random()<.5)){const o=side(),nm=[NA,NB,NC],an=nm[o.j-1];
   return mcI(t,lv,"一個三角形的三邊長分別是 "+o.s.join("、")+" 公分，它是哪一種三角形？",an,nm.filter(z=>z!==an),"比較三邊："+o.s.join("、")+"。"+(o.j===1?"三邊一樣長，是正三角形。":o.j===2?"剛好有兩邊一樣長，是等腰三角形。":"三邊都不同，不是正三角形也不是等腰三角形。"))}
  const o=ang(),nm=["銳角三角形（三個角都小於 90°）","直角三角形（有一個角是 90°）","鈍角三角形（有一個角大於 90°）"],idx=o.j===3?0:o.j===1?1:2;
  return mcI(t,lv,"一個三角形的三個角分別是 "+o.s.map(v=>v+"°").join("、")+"，它是哪一種三角形？",nm[idx],nm.filter((z,i)=>i!==idx),"看最大的角："+Math.max.apply(null,o.s)+"°。"+(idx===0?"三個角都小於 90°，是銳角三角形。":idx===1?"有一個角剛好是 90°，是直角三角形。":"有一個角大於 90°，是鈍角三角形。"))}
 if(t==="tre4"){if(lv===1){j=R(1,3);const T=[["三角形有幾個邊？",3],["三角形有幾個角？",3],["三角形有幾個頂點？",3]][j-1];return num(T[0],T[1],"三角形由 3 個頂點、3 條邊、3 個角組成。")}
  const p=pk4([["P","Q","R"],["A","B","C"],["D","E","F"]]),edges=[[0,1],[1,2],[0,2]].map(e=>p[e[0]]+p[e[1]]);
  const i=R(0,2),idx=i===0?1:i===1?2:0;
  if(lv===2)return mcI(t,lv,"△"+p.join("")+" 中，∠"+p[i]+" 的對邊是哪一邊？","邊 "+edges[idx],edges.filter((e,ii)=>ii!==idx).map(e=>"邊 "+e),"對邊就是不碰到這個角的那一條邊。∠"+p[i]+" 在頂點 "+p[i]+"，不經過頂點 "+p[i]+" 的邊是 "+edges[idx]+"。");
  return mcI(t,lv,"△"+p.join("")+" 中，邊 "+edges[idx]+" 的對角是哪一個角？","∠"+p[i],p.filter((z,ii)=>ii!==i).map(z=>"∠"+z),"邊 "+edges[idx]+" 的兩端是頂點 "+edges[idx][0]+"、"+edges[idx][1]+"，對面的頂點是 "+p[i]+"，所以對角是 ∠"+p[i]+"。")}
 if(t==="trc4"){const p=["A","B","C"],q2=["D","E","F"];a=R(3,12);b=R(3,12);c=R(3,12);const A1=R(30,80),B1=R(30,80);j=R(1,3);
  const ed=["AB","BC","CA"],ed2=["DE","EF","FD"],vals=[a,b,c];const ei=R(0,2);
  if(lv===1||(lv===3&&j===1))return num("△ABC 與 △DEF 全等，頂點 A、B、C 分別對應 D、E、F。已知 "+ed[ei]+" ＝ "+vals[ei]+" 公分，"+ed2[ei]+" 是幾公分？",vals[ei],"全等圖形的對應邊一樣長。"+ed[ei]+" 對應 "+ed2[ei]+"，所以 "+ed2[ei]+" ＝ "+vals[ei]+" 公分。");
  if(lv===2||j===2){const an=["A","B"][R(0,1)],val=an==="A"?A1:B1;return num("△ABC 與 △DEF 全等，頂點 A、B、C 分別對應 D、E、F。已知 ∠"+an+" ＝ "+val+"°，∠"+q2[p.indexOf(an)]+" 是幾度？",val,"全等圖形的對應角一樣大。∠"+an+" 對應 ∠"+q2[p.indexOf(an)]+"，所以是 "+val+"°。")}
  ans=a+b+c;return num("△ABC 與 △DEF 全等，AB ＝ "+a+" 公分，BC ＝ "+b+" 公分，CA ＝ "+c+" 公分。△DEF 的周長是幾公分？",ans,"全等三角形的三邊分別一樣長，所以 DE ＝ "+a+"、EF ＝ "+b+"、FD ＝ "+c+"。周長 ＝ "+a+" ＋ "+b+" ＋ "+c+" ＝ "+ans+" 公分。")}
 if(t==="dcp4"){
  if(lv===1){j=R(1,3);if(j===1){a=R(11,99);return num(dec4(a)+" 是幾個 0.01？",a,"0.01 是百分位的 1 個。"+dec4(a)+" ＝ "+a+" 個 0.01。")}
   if(j===2){a=R(11,99);return num(dec4(a*10)+" 是幾個 0.1？",a,"0.1 是十分位的 1 個。"+dec4(a*10)+" ＝ "+a+" 個 0.1。")}
   let r;do{r=R(11,99)}while(r%10===0);const hh=R(1,9)*100+r;return num(dec4(hh)+" 的小數第二位（百分位）數字是多少？",r%10,dec4(hh)+" 的小數點後第一位是十分位（"+Math.floor(r/10)+"），第二位是百分位（"+r%10+"）。")}
  if(lv===2){const A1=R(1,9)*100+R(1,9)*10+(Math.random()<.5?0:R(1,9));let B1,bs;const as=dec4(A1);
   if(Math.random()<.2&&A1%10===0){B1=A1;bs=dd4(B1,2)}else{B1=pk4(swv4(A1).concat([A1+10,A1-10,A1+1,A1-1]));if(B1<=0)B1=A1+10;bs=dec4(B1)}
   const sy=A1>B1?"＞":A1<B1?"＜":"＝";
   return mcI(t,lv,as+"　○　"+bs+"　（○ 要填哪一個符號？）",sy,["＞","＜","＝"].filter(z=>z!==sy),"小數比大小：先比整數部分，再依序比十分位、百分位。位數補成一樣："+dd4(A1,2)+" 和 "+dd4(B1,2)+"。所以 "+as+" "+sy+" "+bs+"。")}
  const base=R(1,8),set=[];while(set.length<4){const h=base*100+pk4([R(1,9)*10,R(11,99)]);if(set.indexOf(h)<0)set.push(h)}
  const big=Math.random()<.5,tg=big?Math.max.apply(null,set):Math.min.apply(null,set);
  return mcI(t,lv,"下列哪一個小數最"+(big?"大":"小")+"？",dec4(tg),set.filter(v=>v!==tg).map(dec4),"把小數位數補成一樣再比："+set.map(h=>dd4(h,2)).join("、")+"。最"+(big?"大":"小")+"的是 "+dec4(tg)+"。（位數多的小數不一定比較大）")}
 if(t==="dca4"){let A1,B1;const add=Math.random()<.5;
  if(lv===1){A1=R(11,99)*10;B1=R(11,99)*10}else if(lv===2){A1=R(101,999);B1=R(101,999)}
  else{let r;do{r=R(101,999)}while(r%10===0);const sm=R(11,40)*10;if(Math.random()<.5){A1=r;B1=sm}else{A1=sm;B1=r}}
  if(!add&&A1<B1){const tm=A1;A1=B1;B1=tm}if(!add&&A1===B1)A1+=10;
  const an=add?A1+B1:A1-B1,as=dec4(an);let wr=[an+10,an-10,an+100,an-100,an+1,an-1];
  if(lv===3){const small=Math.min(A1,B1),big=Math.max(A1,B1);wr.unshift(add?big+small/10:big-small/10)}
  wr=wr.filter((v,i,ar)=>v>0&&v!==an&&ar.indexOf(v)===i).map(dec4);
  return mcI(t,lv,dec4(A1)+" "+(add?"＋":"−")+" "+dec4(B1)+" ＝ ？",as,wr,"小數點要對齊再算（位數不夠的補 0）："+dd4(A1,2)+" "+(add?"＋":"−")+" "+dd4(B1,2)+" ＝ "+dd4(an,2)+"，也就是 "+as+"。")}
 if(t==="dcu4"){j=R(1,3);
  if(j===1){a=R(1,9);const r=R(11,99);return num(dec4(a*100+r)+" 公尺 ＝ 幾公分？",a*100+r,"1 公尺 ＝ 100 公分，所以 "+dec4(a*100+r)+" 公尺 ＝ "+(a*100+r)+" 公分。")}
  if(j===2){n=R(101,999);return mcI(t,lv,n+" 公分 ＝ 幾公尺？",dec4(n),[dec4(n*10),"0."+n,dec4(n*100)],n+" 公分 ÷ 100 ＝ "+dec4(n)+" 公尺（小數點向左移 2 位）。")}
  a=R(1,9);b=lv===1?R(10,99):R(1,9);const an=a*100+b;
  const wr=[dec4(a*100+b*10),dec4(a*10+b),dec4(a*100+Math.floor(b/10)),dec4(a*100+b+10)].filter((v,i,ar)=>v!==dec4(an)&&ar.indexOf(v)===i);
  return mcI(t,lv,a+" 公尺 "+b+" 公分 ＝ 幾公尺？",dec4(an),wr,b+" 公分 ＝ "+dd4(b,2)+" 公尺"+(b<10?"（個位的 "+b+" 要放在百分位，十分位補 0）":"")+"，所以 "+a+" 公尺 "+b+" 公分 ＝ "+dec4(an)+" 公尺。")}
 if(t==="mixr4"){let A,B,C,D;do{A=R(3,9);B=R(2,9);C=R(2,9);D=R(2,9)}while(A===B||B===C||A===C||C===D||B===D||A===D);a=A;b=B;c=C;d=D;
  const P=[[a+" + "+b+" × "+c,b+" × "+c,[a+" + "+b,a+" + "+c,b+" + "+c],"先乘除後加減，所以先算 "+b+" × "+c+"。"],[a+" − "+b*c+" ÷ "+c,b*c+" ÷ "+c,[a+" − "+b*c,a+" − "+c,b*c+" − "+c],"先乘除後加減，所以先算 "+b*c+" ÷ "+c+"。"],["("+a+" + "+b+") × "+c+" − "+d,a+" + "+b,["("+a+" + "+b+") × "+c,c+" − "+d,b+" × "+c],"有括號先算括號裡面，所以先算 "+a+" + "+b+"。"],[a*b*c+" ÷ "+c+" × "+d,a*b*c+" ÷ "+c,[c+" × "+d,a*b*c+" × "+d,a*b*c+" ÷ "+d],"乘除同一級，由左到右，所以先算 "+a*b*c+" ÷ "+c+"。"],[a*c+" − "+b+" × "+d+" + "+c,b+" × "+d,[a*c+" − "+b,d+" + "+c,a*c+" − "+d],"先乘除後加減，先算 "+b+" × "+d+"。"]];
  const lim=lv===1?2:lv===2?4:5,it=P[R(0,lim-1)];return mcI(t,lv,"下面的算式，要先算哪一個？　"+it[0],it[1],it[2],it[3])}
 if(t==="mixf4"){j=R(1,3);
  if(j===1){const p=R(5,30),n2=R(2,9),mm=p*n2+R(1,5)*10;return mcI(t,lv,"一枝筆 "+p+" 元，買 "+n2+" 枝，付 "+mm+" 元，應找回多少元？哪一個算式是對的？",mm+" − "+p+" × "+n2,["("+mm+" − "+p+") × "+n2,mm+" − "+p+" + "+n2,p+" × "+n2+" − "+mm],"買 "+n2+" 枝要花 "+p+" × "+n2+" ＝ "+p*n2+" 元，找回的錢＝付的錢 − 花的錢：" +mm+" − "+p+" × "+n2+" ＝ "+(mm-p*n2)+"（乘法先算）。")}
  if(j===2){const mm=R(100,300),b2=R(10,40),c2=R(10,40);return mcI(t,lv,"小明有 "+mm+" 元，買 1 個 "+b2+" 元的麵包和 1 瓶 "+c2+" 元的牛奶，還剩多少元？哪一個算式是對的？",mm+" − ("+b2+" + "+c2+")",[mm+" − "+b2+" + "+c2,mm+" + "+b2+" − "+c2,"("+mm+" − "+b2+") + "+c2],"兩樣東西都要付錢，所以要先把價錢加起來再從 "+mm+" 扣掉：" +mm+" − ("+b2+" + "+c2+") ＝ "+(mm-b2-c2)+"。（括號不能少，不然會變成扣了 "+b2+" 又加上 "+c2+"）")}
  let k2,n2,mm;do{k2=R(2,6);n2=R(2,9);mm=R(2,6)}while(n2===mm||k2===1);return mcI(t,lv,"每盒有 "+k2*mm+" 個餅乾，買 "+n2+" 盒，平分給 "+mm+" 人，每人分到幾個？哪一個算式是對的？",k2*mm+" × "+n2+" ÷ "+mm,[k2*mm+" ÷ "+n2+" × "+mm,n2+" × "+mm+" ÷ "+k2*mm,k2*mm+" × "+n2+" − "+mm],"先算全部有 "+k2*mm+" × "+n2+" ＝ "+k2*mm*n2+" 個，再平分給 "+mm+" 人：" +k2*mm*n2+" ÷ "+mm+" ＝ "+k2*n2+" 個。")}
 if(t==="mixp4"){j=R(1,3);
  if(j===1){const p=R(6,40),n2=R(2,9),mm=p*n2+R(1,9)*5;return num("一個便當 "+p+" 元，媽媽買 "+n2+" 個，付了 "+mm+" 元，應找回多少元？",mm-p*n2,"先算花多少：" +p+" × "+n2+" ＝ "+p*n2+" 元；再算找回的錢："+mm+" − "+p*n2+" ＝ "+(mm-p*n2)+" 元。（併式：" +mm+" − "+p+" × "+n2+"）")}
  if(j===2){const k2=R(3,9),n2=R(3,9),mm=R(2,5),tt=k2*n2;return num("工廠每天做 "+k2*mm+" 個玩具，"+n2+" 天做完後，再平分裝成 "+mm+" 箱，每箱有幾個？",tt,"一共做 "+k2*mm+" × "+n2+" ＝ "+k2*mm*n2+" 個，平分成 "+mm+" 箱：" +k2*mm*n2+" ÷ "+mm+" ＝ "+tt+" 個。（併式：" +k2*mm+" × "+n2+" ÷ "+mm+"）")}
  const b1=R(2,9),c1=R(10,50),a1=b1*c1+R(10,200);return num("書店有 "+a1+" 本書，賣出 "+b1+" 天，每天賣 "+c1+" 本，還剩多少本？",a1-b1*c1,"賣出 "+b1+" × "+c1+" ＝ "+b1*c1+" 本，剩下 "+a1+" − "+b1*c1+" ＝ "+(a1-b1*c1)+" 本。")}
 if(t==="frk4"){const kind=R(1,3),mkP=()=>{const d2=R(3,12);return fr4(R(1,d2-1),d2)},mkI=()=>{const d2=R(3,9);return fr4(R(d2,d2*2-1),d2)},mkM=()=>{const d2=R(3,9);return mx4(R(1,4),R(1,d2-1),d2)};
  const g=[mkP,mkI,mkM],nm=["真分數","假分數","帶分數"],ex=["分子比分母小","分子比分母大或一樣大","整數和真分數合在一起"];
  const ks=lv===1?[1,2]:[1,2,3];const kk=pk4(ks)-1;const ansS=g[kk]();const wr=[];const others=[0,1,2].filter(z=>z!==kk);let tr=0;while(wr.length<3&&tr<200){const z=g[pk4(others)]();if(wr.indexOf(z)<0&&z!==ansS)wr.push(z);tr++}
  return mcI(t,lv,"下列哪一個是"+nm[kk]+"？",ansS,wr,nm[kk]+"：" +ex[kk]+"。（真分數：分子比分母小；假分數：分子大於或等於分母；帶分數：整數加真分數，如 2又1/3。）")}
 if(t==="frc4"){
  if(lv===1){d=R(3,9);w=R(1,5);n=R(1,d-1);return num(mx4(w,n,d)+" ＝ （　）/"+d+"，括號（分子）是多少？",w*d+n,"帶分數化成假分數：整數 × 分母 ＋ 分子，分母不變。"+w+" × "+d+" ＋ "+n+" ＝ "+(w*d+n)+"，所以是 "+fr4(w*d+n,d)+"。")}
  if(lv===2){d=R(3,9);let nn;do{nn=R(d+1,d*5)}while(nn%d===0);const w2=Math.floor(nn/d),r=nn%d,as=mx4(w2,r,d);
   const wr=[mx4(w2,r+1<d?r+1:r-1,d),mx4(w2+1,r,d),mx4(w2,r,d+1),mx4(w2>1?w2-1:w2+2,r,d)].filter((v,i,ar)=>v!==as&&ar.indexOf(v)===i);
   return mcI(t,lv,fr4(nn,d)+" ＝ ？（寫成帶分數）",as,wr,nn+" ÷ "+d+" ＝ "+w2+"…"+r+"：商是整數部分，餘數是分子，分母不變，所以是 "+as+"。")}
  d=R(3,9);w=R(1,4);n=R(1,d-1);const T=w*d+n,v2=Math.random()<.4?T:T+pk4([-2,-1,1,2]),sy=T>v2?"＞":T<v2?"＜":"＝";
  return mcI(t,lv,mx4(w,n,d)+"　○　"+fr4(v2,d)+"　（○ 要填哪一個符號？）",sy,["＞","＜","＝"].filter(z=>z!==sy),"把帶分數化成假分數再比：" +mx4(w,n,d)+" ＝ "+fr4(T,d)+"，分母一樣，分子大的分數比較大："+T+" "+sy+" "+v2+"。")}
 if(t==="fra4"){
  if(lv===1){d=R(4,12);a=R(1,d-3);b=R(1,d-1-a);if(Math.random()<.5)return mcI(t,lv,fr4(a,d)+" ＋ "+fr4(b,d)+" ＝ ？",fr4(a+b,d),[fr4(a+b,d*2),fr4(a*b,d),fr4(a+b+1,d),fr4(a+b+2,d)],"分母相同的分數相加，分母不變，只把分子相加："+a+" ＋ "+b+" ＝ "+(a+b)+"，所以是 "+fr4(a+b,d)+"。");
   return mcI(t,lv,fr4(a+b,d)+" − "+fr4(b,d)+" ＝ ？",fr4(a,d),[fr4(a,d*2),fr4(a+b+b,d),fr4(a+1,d),fr4(a+2,d)],"分母相同的分數相減，分母不變，分子相減："+(a+b)+" − "+b+" ＝ "+a+"，所以是 "+fr4(a,d)+"。")}
  if(lv===2){d=R(5,12);do{a=R(2,d-1);b=R(2,d-1)}while(a+b<=d);const s=a+b,r=s-d,as=mx4(1,r,d);
   const wr=[fr4(s,d*2),mx4(1,r+1<d?r+1:r-1,d),mx4(2,r,d),mx4(1,r,d*2)].filter((v,i,ar)=>v!==as&&ar.indexOf(v)===i);
   return mcI(t,lv,fr4(a,d)+" ＋ "+fr4(b,d)+" ＝ ？（結果寫成帶分數）",as,wr,"分母不變，分子相加："+a+" ＋ "+b+" ＝ "+s+"，得到 "+fr4(s,d)+"（假分數）。"+s+" ÷ "+d+" ＝ 1…"+r+"，所以是 "+as+"。")}
  d=R(5,9);if(Math.random()<.55){let w1,w2,n1,n2;do{w1=R(1,3);w2=R(1,3);n1=R(2,d-1);n2=R(2,d-1)}while(n1+n2<=d);const rs=n1+n2-d,ws=w1+w2+1,as=mx4(ws,rs,d);
   const wr=[mx4(w1+w2,rs,d),mx4(ws+1,rs,d),mx4(ws,rs+1<d?rs+1:rs-1,d),mx4(ws,rs,d*2)].filter((v,i,ar)=>v!==as&&ar.indexOf(v)===i);
   return mcI(t,lv,mx4(w1,n1,d)+" ＋ "+mx4(w2,n2,d)+" ＝ ？",as,wr,"整數和整數相加："+w1+" ＋ "+w2+" ＝ "+(w1+w2)+"；分數和分數相加："+n1+" ＋ "+n2+" ＝ "+(n1+n2)+"，"+fr4(n1+n2,d)+" ＝ "+mx4(1,rs,d)+"（要進位 1）。合起來是 "+as+"。")}
  let w1,w2,n1,n2;do{w1=R(2,5);w2=R(1,w1-1);n1=R(2,d-1);n2=R(1,n1-1)}while(n1<=n2);const as=mx4(w1-w2,n1-n2,d);
  const wr=[mx4(w1+w2,n1-n2,d),mx4(w1-w2+1,n1-n2,d),mx4(w1-w2,n1-n2+1,d),mx4(w1-w2,n1-n2,d*2)].filter((v,i,ar)=>v!==as&&ar.indexOf(v)===i);
  return mcI(t,lv,mx4(w1,n1,d)+" − "+mx4(w2,n2,d)+" ＝ ？",as,wr,"整數部分相減："+w1+" − "+w2+" ＝ "+(w1-w2)+"；分數部分相減："+n1+" − "+n2+" ＝ "+(n1-n2)+"。合起來是 "+as+"。")}
 if(t==="frb4"){
  if(lv===1){d=R(5,12);k=R(2,3);a=R(1,Math.floor((d-1)/k));return mcI(t,lv,fr4(a,d)+" 的 "+k+" 倍是多少？",fr4(a*k,d),[fr4(a*k,d*k),fr4(a+k,d),fr4(a,d*k),fr4(a*k+1,d)],fr4(a,d)+" 的 "+k+" 倍就是 "+k+" 個 "+fr4(a,d)+"：分母不變，分子乘 "+k+"，"+a+" × "+k+" ＝ "+a*k+"，所以是 "+fr4(a*k,d)+"。")}
  let p;do{d=R(4,9);a=R(2,d-1);k=lv===2?R(2,5):R(3,6);p=a*k}while(p<=d||p%d===0);
  const w2=Math.floor(p/d),r=p%d,as=mx4(w2,r,d);
  const wr=[fr4(p,d*k),mx4(w2,r+1<d?r+1:r-1,d),mx4(w2+1,r,d),mx4(w2,r,d+1)].filter((v,i,ar)=>v!==as&&ar.indexOf(v)===i);
  if(lv===2)return mcI(t,lv,k+" × "+fr4(a,d)+" ＝ ？（結果寫成帶分數）",as,wr,k+" × "+fr4(a,d)+" ＝ "+fr4(p,d)+"，"+p+" ÷ "+d+" ＝ "+w2+"…"+r+"，換成帶分數是 "+as+"。");
  return mcI(t,lv,"每杯果汁用 "+fr4(a,d)+" 公升的柳橙汁，做 "+k+" 杯要用多少公升？（寫成帶分數）",as,wr,"一共 "+k+" 杯，每杯 "+fr4(a,d)+" 公升：" +k+" × "+fr4(a,d)+" ＝ "+fr4(p,d)+"（公升）＝ "+as+" 公升。")}
 if(t==="sbr4"){const S=[["喜歡的水果",["蘋果","香蕉","西瓜","葡萄","草莓"],"人數"],["班上養的寵物",["狗","貓","魚","兔子","鳥"],"隻數"],["最喜歡的運動",["跑步","籃球","游泳","跳繩","羽球"],"人數"]];
  const sc=pk4(S),nc=lv===1?4:5,step=lv===3?10:5,cats=sc[1].slice(0,nc);let vals,tr=0;do{vals=cats.map(()=>step*R(1,lv===1?5:lv===2?7:8));tr++}while((vals.filter(v=>v===Math.max.apply(null,vals)).length>1||vals.filter(v=>v===Math.min.apply(null,vals)).length>1)&&tr<300);
  const ymax=Math.ceil(Math.max.apply(null,vals)/step)*step+step,svg=svgBar4(cats,vals,ymax,step,sc[2]);const head="【"+sc[0]+"】長條圖。<br>"+svg;
  if(lv===1){const i=R(0,nc-1);return{type:t,lv,q:head+"<br>"+cats[i]+"有多少"+(sc[2]==="人數"?"人":"隻")+"？",ans:vals[i],steps:"看 "+cats[i]+" 這根長條的頂端對到左邊的哪一個數字：是 "+vals[i]+"。",txt:true}}
  if(lv===2){const j2=R(1,2);if(j2===1){const mxv=Math.max.apply(null,vals),i=vals.indexOf(mxv);return mcI(t,lv,head+"<br>哪一種最多？",cats[i],cats.filter((z,ii)=>ii!==i),"最高的長條就是最多的："+cats[i]+"（"+mxv+"）。")}
   const i=R(0,nc-1);let i2;do{i2=R(0,nc-1)}while(i2===i);const hi2=vals[i]>vals[i2]?i:i2,lo2=hi2===i?i2:i;return{type:t,lv,q:head+"<br>"+cats[hi2]+"比"+cats[lo2]+"多多少？",ans:vals[hi2]-vals[lo2],steps:cats[hi2]+" 是 "+vals[hi2]+"，"+cats[lo2]+" 是 "+vals[lo2]+"，相差 "+vals[hi2]+" − "+vals[lo2]+" ＝ "+(vals[hi2]-vals[lo2])+"。",txt:true}}
  const j2=R(1,2);if(j2===1){const tt=vals.reduce((p,c)=>p+c,0);return{type:t,lv,q:head+"<br>全部加起來一共有多少？",ans:tt,steps:vals.join(" ＋ ")+" ＝ "+tt+"。",txt:true}}
  const th=pk4(vals),cnt=vals.filter(v=>v>th).length;return{type:t,lv,q:head+"<br>比 "+th+" 還多的有幾種？",ans:cnt,steps:"數一數長條比 "+th+" 高的有幾根：" +(vals.map((v,i)=>v>th?cats[i]+"（"+v+"）":null).filter(Boolean).join("、")||"沒有")+"，共 "+cnt+" 種。",txt:true}}
 if(t==="sln4"){const mo=lv===1?["1月","2月","3月","4月","5月"]:["1月","2月","3月","4月","5月","6月"],step=lv===3?10:5,nc=mo.length;let vals,tr=0;
  do{vals=[R(1,lv===3?5:4)*step];for(let i=1;i<nc;i++){let v;do{v=vals[i-1]+step*R(-2,2)}while(v<step||v>step*(lv===3?8:7));vals.push(v)}tr++}while((new Set(vals).size<nc-1||vals.filter(v=>v===Math.max.apply(null,vals)).length>1)&&tr<500);
  const ymax=Math.ceil(Math.max.apply(null,vals)/step)*step+step,svg=svgLine4(mo,vals,ymax,step,"個數"),head="【書店每月賣出的筆記本】折線圖。<br>"+svg;
  if(lv===1){const i=R(0,nc-1);return{type:t,lv,q:head+"<br>"+mo[i]+"賣出多少個？",ans:vals[i],steps:"看 "+mo[i]+" 的點對到左邊的數字：是 "+vals[i]+"。",txt:true}}
  if(lv===2){const j2=R(1,2);if(j2===1){const mxv=Math.max.apply(null,vals),i=vals.indexOf(mxv);return mcI(t,lv,head+"<br>哪一個月賣得最多？",mo[i],mo.filter((z,ii)=>ii!==i),"點最高的月份賣最多："+mo[i]+"（"+mxv+" 個）。")}
   const i=R(0,nc-2);const df=vals[i+1]-vals[i];return{type:t,lv,q:head+"<br>"+mo[i+1]+"比"+mo[i]+(df>=0?"多":"少")+"賣了幾個？",ans:Math.abs(df),steps:mo[i]+" 是 "+vals[i]+" 個，"+mo[i+1]+" 是 "+vals[i+1]+" 個，"+(df>=0?"增加":"減少")+" "+Math.abs(df)+" 個。",txt:true}}
  let bi=0,bd=-1e9;for(let i=0;i<nc-1;i++){const dv=vals[i+1]-vals[i];if(dv>bd){bd=dv;bi=i}}const cnt=[];for(let i=0;i<nc-1;i++)if(vals[i+1]-vals[i]===bd)cnt.push(i);
  if(cnt.length>1){const mxv=Math.max.apply(null,vals),i=vals.indexOf(mxv);return mcI(t,lv,head+"<br>哪一個月賣得最多？",mo[i],mo.filter((z,ii)=>ii!==i),"點最高的月份賣最多："+mo[i]+"（"+mxv+" 個）。")}
  const lab=i=>mo[i]+"到"+mo[i+1],opts=[];for(let i=0;i<nc-1;i++)opts.push(lab(i));
  return mcI(t,lv,head+"<br>哪一段（相鄰兩個月）增加得最多？",lab(bi),shuf2(opts.filter((z,i)=>i!==bi)).slice(0,3),"算每一段增加多少："+opts.map((z,i)=>z+" "+(vals[i+1]-vals[i]>=0?"+":"−")+Math.abs(vals[i+1]-vals[i])).join("；")+"。增加最多的是 "+lab(bi)+"（+"+bd+"）。")}
 return gen4(t,lv);
}

/*END M4*/
const bubble=(txt)=>'<div class="panel who">'+wiz()+'<div class="t">'+txt+'</div></div>';
function hud(){
 if(screen==="profile"||screen==="newp"||screen==="code"){$("#hud").innerHTML="";return}
 if(screen==="quiz"){$("#hud").innerHTML='<div class="row" style="margin-bottom:8px"><span class="chip">'+(Q.subj==="en"?"第 "+Q.i+" / 10 位客人":"第 "+Q.i+" / 10 題")+'</span><button class="link" onclick="ask(\'要離開這回練習嗎？\',()=>go(\'home\'))">離開</button></div><div class="bar" style="margin-bottom:10px"><i style="width:'+(Q.i-1+(Q.done?1:0))*10+'%"></i></div>';return}
 $("#hud").innerHTML=(screen==="home"?bubble(homeMsg()):"")+'<div class="hud"><button class="chip pf" onclick="go(\'profile\')">'+(cur()?avH(cur(),1)+esc(cur().name):"")+'</button><span class="chip"><i class="coin"></i>'+S.coins+'</span><span class="chip">🔥 連續 '+(S.last===today()||S.last===yest()?S.streak:0)+' 天</span><span class="chip">✔ 答對 '+S.total+'</span></div>';
}
function nav(){const on=x=>screen===x||(x==="home"&&(screen==="farm"||screen==="shop"));return '<div class="nav">'+[["home","遊戲",sp("farm",83,2)],["tech","科技",sp("dg",89,2)],["weak","弱項",sp("dg",115,2)]].map(x=>'<button class="'+(on(x[0])?"on":"")+'" onclick="go(\''+x[0]+'\')">'+x[2]+'<span>'+x[1]+'</span></button>').join("")+'<button class="aunav" onclick="AU.cycle()"><span class="auic">'+AU.icon()+'</span><span>聲音</span></button></div>'}
const weakest=()=>{let b=null,r=0;TYPES.forEach(t=>{const s=S.stats[t.id];if(s&&s.a>=3){const e=(s.a-s.c)/s.a;if(e>r&&e>=.3){r=e;b=t.name}}});return b};
const enWeak=()=>{const e=enAcc();return e.a>=3&&(e.a-e.c)/e.a>=.3};
function zones(){
 const H=360,IS=[[44,52],[116,118],[44,184],[116,250],[44,316]];
 const L=[["農場 · 數學","farm",!!weakest()],["小鎮 · 英文","shop",enWeak()],["洞穴 · 自然 🔒",null,false],["書院 · 國文 🔒",null,false],["港口 · 社會 🔒",null,false]];
 return IS.map((p,i)=>'<button class="zone" '+(L[i][1]?'onclick="go(\''+L[i][1]+'\')"':'disabled')+' style="left:'+(p[0]-38)/1.6+'%;top:'+(p[1]-38)/H*100+'%;width:'+76/1.6+'%;height:'+88/H*100+'%"><span class="zl">'+L[i][0]+'</span>'+(L[i][2]?'<b class="bd">！</b>':'')+'</button>').join("");
}
const done=()=>S.last===today();
const dishCard=d=>'<div class="dish"><b>'+d.e+'</b>'+d.zh+'<br>'+'★'.repeat(stars(d))+'☆'.repeat(3-stars(d))+'<br>'+(d.base+Math.max(0,stars(d)-1))+' 資源</div>';
const homeMsg=()=>{const m=weakest(),nm=cur()?esc(cur().name)+"，":"";return nm+(m?"農場的「"+m+"」比較容易錯，記得去練一練！":enWeak()?"小店的英文題最近錯得比較多，去練一練吧！":done()?"今天的任務完成了！想再玩哪一個遊戲？":"歡迎來到知識村！選一個遊戲開始吧。")};
const mathAcc=()=>{let a=0,c=0;for(const k in S.stats){a+=S.stats[k].a;c+=S.stats[k].c}return{a,c}};
function cards(){
 const ma=mathAcc(),ea=enAcc(),pr=x=>x.a?"已練 "+x.a+" 題・正確率 "+Math.round(x.c/x.a*100)+"%":"還沒開始練習";
 const L=[["farm","數學 · 農場","養成：答對澆水、作物長大",pr(ma),!!weakest(),true],["shop","英文 · 小店","經營：答對上菜、客人坐滿店",pr(ea),enWeak(),true],
  ["nature","自然 · 洞穴","探險收集：往下挖、找礦物","即將開放",false,false],["chinese","國文 · 書院","修復解謎：修書、找錯字、補成語","即將開放",false,false],["social","社會 · 港口","旅行收集：航海、集地圖碎片","即將開放",false,false]];
 return L.map(l=>'<button class="card'+(l[5]?"":" lock")+'" '+(l[5]?'onclick="go(\''+l[0]+'\')"':'disabled')+'><canvas class="thumb" data-g="'+l[0]+'" width="160" height="72"></canvas>'+(l[4]?'<b class="bd">！</b>':'')+'<div class="cap"><b>'+(l[5]?"":"🔒 ")+l[1]+'</b><span>'+l[2]+'</span><span>'+l[3]+'</span></div></button>').join("");
}
const V={
 code(){const o=XP.mode==="out";return '<h1>'+(o?"備份進度":"匯入進度")+'</h1><div class="panel"><div class="sub">'+(o?"把下面整段代碼複製起來，到另一台裝置按「用進度代碼匯入」貼上，進度就會過去。":"貼上另一台裝置複製的進度代碼。同名同年級的玩家會被覆蓋。")+'</div><textarea id="codeta" class="inp" rows="6" style="font-size:13px" '+(o?'readonly':'oninput="XP.text=this.value"')+'>'+esc(XP.text)+'</textarea>'+(XP.err?'<div style="margin-top:6px;font-weight:700">'+XP.err+'</div>':'')+'</div>'+(o?'<button class="main" onclick="cpCode()">複製代碼</button>':'<button class="main" onclick="impGo()">匯入</button>')+'<div style="text-align:center;margin-top:10px"><button class="link" onclick="go(\'profile\')">返回</button></div>'},
 profile(){
  let h='<h1>誰要玩？</h1><p class="sub" style="margin-bottom:10px">每個人有自己的農場、小店和進度。</p>';
  DB.list.forEach(p=>{const s=p.s||{};h+='<div class="panel item">'+avH(p,3)+'<div class="t"><b>'+esc(p.name)+'</b><div class="sub">'+GL[p.grade]+' ・ 答對 '+(s.total||0)+' 題</div></div><button onclick="pickP(\''+p.id+'\')">開始</button></div><div style="text-align:right;margin:-8px 4px 12px"><button class="link" onclick="expP(\''+p.id+'\')">備份進度</button><button class="link" onclick="delP(\''+p.id+'\')">刪除這位玩家</button></div>'});
  return h+'<button class="main" onclick="NP.err=\'\';go(\'newp\')">＋ 新增玩家</button><div style="text-align:center;margin-top:10px"><button class="link" onclick="impP()">用進度代碼匯入（換裝置時用）</button></div>';
 },
 newp(){
  return '<h1>新增玩家</h1><div class="panel"><div class="sub">名字</div><input class="inp" maxlength="8" value="'+esc(NP.name)+'" oninput="NP.name=this.value" placeholder="例如：小明"><div class="sub" style="margin-top:10px">年級</div><div class="units">'+[7,4].map(g=>'<button class="'+(NP.grade===g?"sel":"")+'" onclick="NP.grade='+g+';render()"><b>'+GL[g]+'</b></button>').join("")+'</div><div class="sub" style="margin-top:10px">選一個角色</div><div class="avs">'+AVS.map((a,i)=>'<button class="'+(NP.av===i?"sel":"")+'" onclick="NP.av='+i+';render()">'+sp(a[0],a[1],2)+'</button>').join("")+'</div>'+(NP.err?'<div style="color:var(--bad);margin-top:8px;font-weight:700">'+NP.err+'</div>':'')+'</div><button class="main" onclick="addP()">建立並開始</button><div style="text-align:center;margin-top:10px"><button class="link" onclick="go(\'profile\')">返回</button></div>';
 },
 home(){
  return wkPanel()+cards()+nav();
 },
 farm(){ensureShop();return bubble("今天的任務是 10 題，讓田地長大吧。")+farmPanel()+(grade()===7?unitPick():unitPick4())+'<button class="main" onclick="start(\'math\')">開始練習（10 題）</button>'+nav()},
 shop(){
  ensureShop();refundOld();const lv=S.shop.lv,un=unlocked(),ids=un.map(d=>d.id),nxt=LVC[lv],gp=geptOk();
  // 2026-12-20 家長說菜單太長、開店按鈕太下面：分「開店」「菜單牆」兩頁，範圍再分「課本」「英檢說寫」，開店按鈕固定在畫面下面
  const tab=window.SHT||"open",tb=(id,n,cur,fn)=>'<button onclick="'+fn+'(\''+id+'\')" style="flex:1;min-height:48px;font-size:18px;'+(cur===id?'background:var(--bar);font-weight:900':'')+'">'+n+'</button>';
  let h=(S.refund2?'<div class="panel" style="margin-bottom:10px">🎁 小店換新裝潢了！以前買的擺飾已經退還 <b>'+S.refund2+'</b> 金幣，可以到餐廳商店買新店的擺飾。</div>':'')+
   '<div style="display:flex;gap:8px;margin:0 0 10px">'+tb("open","開店",tab,"shTab")+tb("menu","菜單牆（"+ids.length+" 道）",tab,"shTab")+'</div>';
  if(tab==="menu"){
   let g5=0;h+='<div class="menu">'+DISHES.map(d=>{if(ids.indexOf(d.id)>=0)return dishCard(d);const need=d.tier===5?(++g5)*5:0;
    return '<div class="dish lock"><b>🔒</b>'+(d.tier===5?"英檢說寫答對 "+need+" 題":d.tier>LVT[lv-1]?"店面升級後":"答對更多題")+'</div>'}).join("")+'</div><p class="sub">客人付的錢和菜單上的價格有關，同一道菜賣越多次，星星越多、賣得越貴。最後 6 道是英檢說寫的題目開的新菜。</p>';
  }else{
   h+='<div class="panel"><div class="row"><b>店面：'+LVN[lv-1]+'（座位 '+SEATN[lv-1]+'）</b>'+(lv<4?'<button '+(S.coins<nxt?"disabled":"")+' onclick="upShop()" style="min-height:40px">升級 <i class="coin"></i>'+nxt+'</button>':lv>=5?'<span class="chip">已滿級</span>':'')+'</div><div class="sub" style="margin-top:4px">'+(lv<4?"升級後可以賣更貴的菜，也有更多座位。":"貴賓客人會付雙倍。")+'</div></div>';
   if(lv===4){const okc=S.coins>=nxt,okg=gp>=30;
    h+='<div class="panel"><img src="shop/img/bg5.webp" alt="" onerror="this.style.display=\'none\'" style="width:100%;border:3px solid var(--edge);border-radius:6px;display:block;margin-bottom:8px"><b>第 5 家：海底玻璃餐廳（座位 12）</b>'+
     '<div style="margin-top:6px">① 金幣 '+nxt+'　'+(okc?'<span style="color:var(--go);font-weight:900">已夠</span>':'<span class="sub">還差 '+(nxt-S.coins)+'</span>')+'</div>'+
     '<div style="margin-top:4px">② 英檢說寫答對 30 題　'+(okg?'<span style="color:var(--go);font-weight:900">完成</span>':'')+'</div><div class="bar" style="margin:6px 0 2px"><i style="width:'+Math.min(100,Math.round(gp/30*100))+'%"></i></div><div class="sub">'+Math.min(gp,30)+' / 30</div>'+
     '<button class="main" style="margin-top:10px" '+(okc&&okg?"":"disabled")+' onclick="upShop()">'+(okc&&okg?'開幕！<i class="coin"></i>'+nxt:!okg?'還差 '+(30-gp)+' 題英檢':'還差 '+(nxt-S.coins)+' 金幣')+'</button></div>'}
   if(grade()===7){const units=BANK.filter(b=>b.grade===7),gu=units.filter(b=>b.solo),gids=gu.map(b=>b.id),cur=S.shop.unit||"all",inG=msIds(cur).some(x=>gids.indexOf(x)>=0),sub=window.SHR||(inG?"gept":"book");
    h+='<h2>今天練哪個範圍？</h2><div style="display:flex;gap:8px;margin:0 0 4px">'+tb("book","課本範圍",sub,"shRange")+tb("gept","英檢說寫",sub,"shRange")+'</div>';
    const st=u=>{const s=S.ustat[u.id];return{id:u.id,n:u.name.replace(/^英檢・/,""),sub:s&&s.a?"正確率 "+Math.round(s.c/s.a*100)+"%":"還沒練習"}};
    const pk=sub==="gept"?msPick({cur,fn:"setUnit",modes:[{id:gids.join(","),n:"英檢全部混合",sub:"7 個單元一起練・已答對 "+gp+" 題"}],units:gu.map(st)}):
     msPick({cur,fn:"setUnit",modes:[{id:"all",n:"全部混合",sub:"課本範圍一起練（不含英檢）"+(enAcc().a?" ・ 正確率 "+Math.round(enAcc().c/enAcc().a*100)+"%":"")}],units:units.filter(b=>!b.solo).map(st)});
    h+=pk.replace(/^<h2>今天練哪個範圍？<\/h2>/,"");
    h+='<div class="sub" style="margin:6px 0 12px">'+(sub==="gept"?'全民英檢初級說寫：寫作（改寫、合併、重組、看圖寫作）和口說（複誦、朗讀、回答問題）。題目是自己出的練習題，不是考古題。':'範圍名稱是學校段考範圍。')+'</div>';
   }else{
    h+=msPick({cur:S.shop.unit,fn:"setUnit",modes:[{id:"all",n:"全部混合",sub:"全部範圍一起練"+(enAcc().a?" ・ 正確率 "+Math.round(enAcc().c/enAcc().a*100)+"%":"")}],units:BANK.filter(b=>b.grade===grade()).map(u=>{const s=S.ustat[u.id];return{id:u.id,n:u.name,sub:s&&s.a?"正確率 "+Math.round(s.c/s.a*100)+"%":"還沒練習"}})});
    h+='<div class="sub" style="margin:6px 0 12px">目前是暫用的食物單字題，等拿到課本資料再換成真正對應的內容。</div>';
   }
  }
  setTimeout(shStick,0);
  return h+'<div id="shgo" style="position:sticky;bottom:0;z-index:5;padding:10px 0 8px;margin:0 -4px;background:var(--bg)"><button class="main" style="margin:0" onclick="start(\'en\')">開店（10 位客人）</button></div>'+nav();
 },
 quiz(){return Q.subj==="en"?this.quizEn():this.quizMath()},
 quizMath(){
  const it=Q.item,nm=Object.fromEntries(TYPES.map(t=>[t.id,(t.u?t.u+" ":"")+t.name])),F=s=>it.fr?FR(s):s;
  let h='<div class="panel"><div class="sub">'+nm[it.type]+' · 第 '+it.lv+' 級</div><div class="q'+(it.txt?" txt":"")+'">'+F(it.q)+'</div></div>';
  if(!Q.done){
   if(it.opts){const long=it.opts.some(o=>o.length>12);h+='<div class="choices'+(long?" one":"")+'">'+it.opts.map((o,i)=>'<button onclick="submit(Q.item.opts['+i+'])">'+F(o)+'</button>').join("")+'</div>';}
   else{
   h+='<div class="ans">'+(Q.cur===""?"　":Q.cur==="-"?"−":N(parseInt(Q.cur,10)))+'</div><div class="pad">';
   for(let k=1;k<=9;k++)h+='<button onclick="key(\''+k+'\')">'+k+'</button>';
   h+=(grade()===4?'<button disabled style="visibility:hidden"></button>':'<button onclick="key(\'n\')">＋／−</button>')+'<button onclick="key(\'0\')">0</button><button onclick="key(\'b\')">⌫</button><button class="main" style="grid-column:1/-1" onclick="submit()">送出答案</button></div>';}
  }else{
   h+=Q.ok_?'<div class="fb ok"><div><b>答對了！</b> '+Q.msg+'</div></div>':'<div class="fb no">'+wiz()+'<div><b>正確答案是 '+(it.opts?F(it.ansS):N(it.ans))+'</b><div style="margin-top:4px">'+F(it.steps)+'</div></div></div>';
   h+=this.nextBtn();
  }
  return h;
 },
 nextBtn(){return '<button class="main" onclick="next()">'+(Q.i>=10?"看結果":Q.subj==="en"?"下一位客人":"下一題")+'</button><div style="text-align:center;margin-top:8px">'+(Q.flagged?'<span class="sub">已標記，請家長檢查這題</span>':'<button class="link" onclick="flag()">這題怪怪的</button>')+'</div>'},
 quizEn(){
  const it=Q.item,qo=it.qo,d=it.dish;
  if(qo.t==="wr"||qo.t==="sp"||qo.t==="pw")return gxView(this);
  let h='<div class="panel"><div class="sub">客人想要 '+d.e+' '+d.zh+(it.vip?'（貴賓，付雙倍）':'')+'，答對題目就能上菜</div>';
  if(qo.t==="mc")h+='<div class="q txt">'+qo.q+'</div>'+(!Q.done&&qo.say!==undefined&&qo.q.indexOf("聽發音")>=0?'<div style="text-align:center;margin-top:10px"><button style="min-height:48px;font-size:18px" onclick="sayQ()">🔊 聽發音</button></div>':"")+'</div>';
  else h+='<div class="sub" style="margin-top:6px">'+(qo.end?'英檢重組：看前一句，把字卡排成回應的句子（句尾是 '+qo.end+'）':'請把單字排成正確的句子：')+'</div><div class="q txt">'+qo.zh+'</div></div>';
  if(!Q.done){
   if(qo.t==="mc"){const long=it.opts.some(o=>o.length>12);
    h+='<div class="choices'+(long?" one":"")+'">'+it.opts.map((o,i)=>'<button onclick="pick('+i+')">'+o+'</button>').join("")+'</div>';
   }else{
    h+='<div class="ans" style="font-size:22px;margin:0 4px 12px;min-height:56px">'+(Q.od.used.length?Q.od.used.map(i=>Q.od.t[i][0]).join(" "):"　")+'</div><div class="lt">'+Q.od.t.map((t,i)=>'<button '+(Q.od.used.indexOf(i)>=0?"disabled":"")+' onclick="odAdd('+i+')">'+t[0]+'</button>').join("")+'</div><div class="pad"><button onclick="odBack()">⌫ 退一格</button><button class="main" style="grid-column:span 2" '+(Q.od.used.length===qo.w.length?"":"disabled")+' onclick="odGo()">送出</button></div>';
   }
  }else{
   const ans=qo.t==="mc"?qo.o[qo.a]:qo.w.join(" "),sp_=spoken(qo);
   h+=Q.ok_?'<div class="fb ok"><div><b>上菜成功！</b> '+d.e+' '+Q.msg+'<div style="margin-top:4px">'+qo.ex+'</div></div></div>':
    '<div class="fb no">'+wiz()+'<div><b>正確答案是 '+ans+'</b><div style="margin-top:4px">'+qo.ex+'</div></div></div>';
   if(sp_)h+='<div style="text-align:center;margin-bottom:10px"><button style="min-height:40px" onclick="sayQ()">🔊 聽發音</button></div>';
   if(Q.newDish)h+='<div class="panel" style="text-align:center"><div class="sub">新菜登場！</div><div style="font-size:34px;line-height:1.3">'+Q.newDish.e+'</div><b>'+Q.newDish.zh+'</b><div class="sub">已加入菜單牆，之後客人會點這道菜</div></div>';
   h+=this.nextBtn();
  }
  return h;
 },
 result(){
  const m=Q.ok>=9?"太厲害了！":Q.ok>=6?"不錯喔，繼續保持！":"沒關係，錯的地方我會再讓你多練幾次。";
  let extra="";
  if(Q.subj==="en"){const r=Q.ok>=9?5:Q.ok>=8?4:Q.ok>=6?3:Q.ok>=4?2:1;
   extra='<div class="sub" style="text-align:center">店評價 '+"★".repeat(r)+"☆".repeat(5-r)+'</div>'+(Q.newDishes.length?'<div style="text-align:center;margin-top:6px">新菜：'+Q.newDishes.map(d=>d.e+d.zh).join("、")+'</div>':'')}
  extra+=(Q.wb?'<div class="sub" style="text-align:center;margin-top:6px">弱項加成 +'+Q.wb+'</div>':'')+(Q.news||[]).map(n=>'<div style="text-align:center;margin-top:6px;font-weight:700">'+n+'</div>').join("");
  return '<div class="panel"><div class="big">'+Q.ok+' / 10</div><p class="sub" style="text-align:center">本回得到資源 '+Q.earned+'，連續 '+S.streak+' 天</p>'+extra+'</div>'+bubble(m)+
   '<button class="main" onclick="go(\''+(Q.subj==="en"?"shop":"home")+'\')">'+(Q.subj==="en"?"回小店":"回遊戲選單")+'</button><div style="text-align:center;margin-top:10px"><button onclick="start(Q.subj)">再練一回</button></div>';
 },
 tech(){
  const blk='<span style="display:inline-block;width:48px;height:48px;background:#8C3B34;border:3px solid #3B2A2D"></span>';
  const ic={sign:sp("ct",91,3),tables:sp("dg",72,3),plant:sp("ct",79,3),lamp:sp("ct",86,3),rug:blk};
  const grp=t=>t.g||(t.desc.indexOf("【小店】")===0?"shop":"farm"),icon=t=>ic[t.id]||(t.img?'<img src="'+t.img+'" alt="" style="width:52px;height:52px;object-fit:contain;flex:none">':'<span class="eic">'+(t.e||"🎁")+'</span>');
  const tabBtn=(a,b,on,fn)=>'<button class="'+(on?"main":"")+'" style="flex:1;min-width:0;padding:6px 4px;min-height:44px;font-size:15px;'+(on?"":"background:var(--btn)")+'" onclick="'+fn+'">'+a+'</button>';
  const shopLi=k=>TECH.filter(t=>grp(t)===k&&!hideT(t)).sort((a,b)=>(S.tech[a.id]?1:0)-(S.tech[b.id]?1:0)||(LVREQ[a.id]||1)-(LVREQ[b.id]||1)||a.cost-b.cost);
  let h;
  if(!SHP){
   h='<h1>商城</h1><p class="sub" style="margin-bottom:12px">先選要去哪一間商店。農場、小店和洞穴共用金幣。</p><div class="panel" style="margin-bottom:12px"><b>目前金幣</b>　<span class="chip"><i class="coin"></i>'+S.coins+'</span></div>';
   const cvc=typeof cvShopCount==="function"?cvShopCount():[0,0];
   [["farm","🌾","農場商店","作物、動物、裝飾",(()=>{const l=shopLi("farm");return l.filter(t=>S.tech[t.id]).length+" / "+l.length})()],["shop","🍽️","餐廳商店","小店裝潢與擺設",(()=>{const l=shopLi("shop");return l.filter(t=>S.tech[t.id]).length+" / "+l.length})()],["cave","⚔️","洞穴商店","武器、盾牌、頭盔、藥水",cvc[0]+" / "+cvc[1]]].forEach(x=>{
    h+='<button class="panel item" style="width:100%;text-align:left;margin-bottom:12px;padding:14px" onclick="shopGo(\''+x[0]+'\')"><span class="eic" style="font-size:40px">'+x[1]+'</span><div class="t"><b style="font-size:19px">'+x[2]+'</b><div class="sub">'+x[3]+'</div></div><span class="chip">已買 '+x[4]+'</span></button>'});
  }else{
   const nm={farm:"🌾 農場商店",shop:"🍽️ 餐廳商店",cave:"⚔️ 洞穴商店"}[SHP];
   h='<div class="row" style="margin-bottom:10px"><button class="link" onclick="shopGo(null)">← 商店選單</button><span class="chip"><i class="coin"></i>'+S.coins+'</span></div><h1>'+nm+'</h1>';
   if(SHP==="cave"){
    const cats=[["w","武器"],["s","盾牌"],["e","頭盔"],["p","藥水"]];
    h+='<div class="row" style="gap:6px;margin:8px 0 10px">'+cats.map(c=>tabBtn(c[1],0,SHT===c[0],"shopTab('"+c[0]+"')")).join("")+'</div>'+cvShopHTML(SHT);
   }else{
    if(SHP==="shop"){refundOld();if(S.refund2){h+='<div class="panel" style="margin-bottom:10px">🎁 以前買的擺飾已經退還 <b>'+S.refund2+'</b> 金幣。每間店有自己的 4 樣擺飾，升級店面後會換成新店的擺飾。</div>';S.refund2=0;save()}}
    const li=shopLi(SHP),PP=6,np=Math.max(1,Math.ceil(li.length/PP));if(SHPG>=np)SHPG=np-1;
    h+='<p class="sub" style="margin-bottom:8px">已買 '+li.filter(t=>S.tech[t.id]).length+' / '+li.length+'</p>';
    li.slice(SHPG*PP,SHPG*PP+PP).forEach(t=>{h+='<div class="panel item">'+icon(t)+'<div class="t"><b>'+t.name+'</b><div class="sub">'+t.desc.replace(/^【.*?】/,"")+(LVREQ[t.id]?'（需要農場升到'+FLN[LVREQ[t.id]-1]+'）':'')+'</div></div>'+buyBtn(t)+'</div>'});
    if(np>1){h+='<div class="row" style="gap:6px;margin:10px 0">'+tabBtn("◀ 上一頁",0,0,"shopPg("+(SHPG-1)+")").replace("<button ",SHPG<=0?"<button disabled ":"<button ")+'<span class="chip" style="white-space:nowrap">'+(SHPG+1)+" / "+np+'</span>'+tabBtn("下一頁 ▶",0,0,"shopPg("+(SHPG+1)+")").replace("<button ",SHPG>=np-1?"<button disabled ":"<button ")+'</div>'}
   }
  }
  return h+nav();
 },
 weak(){
  let h='<h1>本週弱項</h1><p class="sub" style="margin-bottom:10px">正確率越低的項目，出現得越頻繁。</p><h2>數學</h2>';
  TYPES.forEach(t=>{const s=S.stats[t.id],r=s&&s.a?Math.round(s.c/s.a*100):null;if(!s||!s.a)return;
   h+='<div class="panel"><div class="row"><b>'+t.name+wtag("m:"+t.id)+'</b><span class="sub">第 '+lvOf(t.id)+' 級 · '+(s?s.a:0)+' 題</span></div><div class="bar" style="margin:8px 0 4px"><i style="width:'+(r||0)+'%"></i></div><div class="sub">'+(r===null?"還沒練習":"正確率 "+r+"%")+'</div></div>'});
  h+='<h2>英文</h2>';
  BANK.filter(b=>b.grade===grade()).forEach(u=>{const s=S.ustat[u.id],r=s&&s.a?Math.round(s.c/s.a*100):null;
   h+='<div class="panel"><div class="row"><b>'+u.name+wtag("e:"+u.id)+'</b><span class="sub">'+(s?s.a:0)+' 題</span></div><div class="sub">'+u.tag+'</div><div class="bar" style="margin:8px 0 4px"><i style="width:'+(r||0)+'%"></i></div><div class="sub">'+(r===null?"還沒練習":"正確率 "+r+"%")+'</div></div>'});
  const all=[].concat.apply([],BANK.filter(b=>b.grade===grade()).map(b=>b.qs)),bad=all.filter(q=>S.qstat[q.id]&&S.qstat[q.id].c<S.qstat[q.id].a).sort((x,y)=>(S.qstat[y.id].a-S.qstat[y.id].c)-(S.qstat[x.id].a-S.qstat[x.id].c)).slice(0,5);
  if(bad.length)h+='<div class="panel"><b>常錯的英文題</b>'+bad.map(q=>'<div style="margin-top:6px">'+(q.t==="mc"?q.q+' → '+q.o[q.a]:q.t==="wr"?q.q+'（'+q.ins+'）→ '+q.a[0]:q.t==="sp"?(q.s||q.q):q.t==="pw"?'看圖寫作：'+q.zh:q.zh+' → '+q.w.join(" "))+'</div>').join("")+'</div>';
  if(S.flags.length)h+='<h2>被標記的題目</h2><div class="panel">'+S.flags.slice(-8).map(f=>'<div>'+f.q+' <span class="sub">'+f.t+'</span></div>').join("")+'</div>';
  h+=achPanel();
  return h+'<div style="text-align:center"><button class="link" onclick="reset()">清除所有進度</button></div>'+nav();
 }
};
function render(){
 if(!cur()&&screen!=="newp"&&screen!=="code")screen="profile";
 ensureShop();
 const showStage=screen!=="tech"&&screen!=="weak"&&screen!=="home"&&screen!=="profile"&&screen!=="newp"&&screen!=="code";
 Scene.mode=screen==="home"?"island":(screen==="shop"||((screen==="quiz"||screen==="result")&&Q&&Q.subj==="en"))?"shop":"farm";
 if(screen!=="tech")SHP=null;
 $("#stage").style.display=showStage?"block":"none";
 {const H=112;if(cv&&cv.height!==H){cv.height=H;ctx.imageSmoothingEnabled=false;$("#stage").style.aspectRatio="160/"+H}}
 {const z=$("#zones");if(z&&Scene.mode!=="island")z.style.transform=""}
 $("#plates").style.display=Scene.mode==="shop"?"block":"none";
 if(screen==="home"||screen==="tech"||screen==="farm")Scene.sync();
 if(screen==="shop")Scene.resetCrowd();
 if(screen==="result"&&Scene.mode==="farm")Scene.cheer=120;
 $("#zones").innerHTML="";
 hud();$("#ui").innerHTML=V[screen]();
 (()=>{const k=screen+(Q?Q.i:0);if(k!==window._k){window._k=k;window.scrollTo(0,0)}})();
}
try{const _b=buy;buy=function(id){if(LVREQ[id]&&FL()<LVREQ[id])return;const had=!!S.tech[id];_b(id);if(!had&&S.tech[id])AU.sfx("coin")};const _f=finish;finish=function(){_f.apply(this,arguments);AU.sfx(Q&&Q.ok>=7?"level":"coin")}}catch(e){}
render();
