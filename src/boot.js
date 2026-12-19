const PKEY="mathfarm_profiles_v2";
let DB={cur:null,list:[]};
try{const r=localStorage.getItem(PKEY);if(r)DB=JSON.parse(r)}catch(e){}
try{localStorage.removeItem(KEY)}catch(e){}
const cur=()=>DB.list.find(p=>p.id===DB.cur)||null;
const grade=()=>{const p=cur();return p?p.grade:7};
const TYPES4=[{id:"add4",name:"加法",w:1.2},{id:"sub4",name:"減法",w:1.2},{id:"app4",name:"應用題",w:1},
{id:"bnv4",name:"位值",w:1.2,u:"單元1"},{id:"bnr4",name:"讀寫大數",w:1.2,u:"單元1"},{id:"bnc4",name:"比大小",w:1.2,u:"單元1"},{id:"bnh4",name:"化聚",w:1,u:"單元1"},{id:"bna4",name:"大數加減",w:1.2,u:"單元1"},
{id:"mul4",name:"乘法",w:1.2,u:"單元2"},{id:"mulb4",name:"多位數乘法",w:1.3,u:"單元2"},{id:"mulp4",name:"乘法應用",w:1,u:"單元2"},
{id:"angk4",name:"角的種類",w:1.5,u:"單元3"},{id:"angc4",name:"角度計算",w:1.5,u:"單元3"},
{id:"div4",name:"除法",w:1.2,u:"單元4"},{id:"dvr4",name:"商與餘數",w:1.5,u:"單元4"},
{id:"km4",name:"公里與公尺",w:2,u:"單元5"},
{id:"trk4",name:"三角形分類",w:1.5,u:"單元6"},{id:"tre4",name:"三角形的邊與角",w:1,u:"單元6"},{id:"trc4",name:"全等三角形",w:1,u:"單元6"},
{id:"dcp4",name:"小數位值與大小",w:1.3,u:"單元7"},{id:"dca4",name:"小數加減",w:1.3,u:"單元7"},{id:"dcu4",name:"小數與單位換算",w:1.2,u:"單元7"},
{id:"mix4",name:"四則運算",w:1,u:"單元8"},{id:"mixr4",name:"先算哪一步",w:1,u:"單元8"},{id:"mixf4",name:"列併式",w:1,u:"單元8"},{id:"mixp4",name:"併式應用",w:1,u:"單元8"},
{id:"frk4",name:"分數的種類",w:1,u:"單元9"},{id:"frc4",name:"帶分數與假分數",w:1.1,u:"單元9"},{id:"fra4",name:"同分母加減",w:1.1,u:"單元9"},{id:"frb4",name:"分數的倍數",w:1,u:"單元9"},
{id:"sbr4",name:"長條圖",w:1.5,u:"單元10"},{id:"sln4",name:"折線圖",w:1.5,u:"單元10"}];
const useP=p=>{S=Object.assign(fresh(),p.s||{});p.s=S;TYPES=p.grade===4?TYPES4:TYPES7};
if(cur())useP(cur());else TYPES=TYPES7;
const save=()=>{try{const p=cur();if(p)p.s=S;localStorage.setItem(PKEY,JSON.stringify(DB))}catch(e){}};
// 從衣櫥、小鎮按返回鍵回來時，瀏覽器可能直接拿舊畫面（bfcache），裡面的存檔是舊的；重新載入，免得蓋掉在那邊標記的題目
window.addEventListener("pageshow",e=>{if(e.persisted)location.reload()});
