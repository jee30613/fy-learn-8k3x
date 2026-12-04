 mode:"island",cust:null,
 crowd:[],sig:"",
 resetCrowd(){this.crowd=[];this.cust=null;this.sig="";const p=$("#plates");if(p)p.innerHTML=""},
 customer(){const c=CUST[Math.floor(Math.random()*CUST.length)];this.cust={x:176,y:66,im:c[0],id:c[1],st:"in",flip:true}},
 serve(ok,dish,price){
  const c=this.cust;if(!c)return;
  if(!ok){c.st="out";c.ok=false;this.crowd.push(c);this.cust=null;this.popAt(c.x+8,c.y-6,"😢");return}
  const n=SEATN[S.shop.lv-1],used=this.crowd.filter(o=>o.seat!==undefined&&o.st!=="out").map(o=>o.seat);
  let seat=-1;for(let k=0;k<n;k++)if(used.indexOf(k)<0){seat=k;break}
  if(seat<0){const o=this.crowd.find(o=>o.st==="sit");if(o){o.st="out";o.ok=true;seat=o.seat;o.seat=undefined}else seat=0}
  c.seat=seat;c.dish=dish;c.st="toSeat";c.ok=true;this.crowd.push(c);this.cust=null;this.popAt(c.x+8,c.y-6,"+"+price)
 },
 popAt(x,y,txt){const d=document.createElement("div");d.className="pop";d.textContent=txt;d.style.left=x/1.6+"%";d.style.top=y/1.12+"%";$("#stage").appendChild(d);setTimeout(()=>d.remove(),1300)},
 step(){try{const m=this.mode;m==="shop"?this.drawShop():m==="island"?this.drawHome():this.drawFarm()}catch(e){}requestAnimationFrame(()=>this.step())},
 spr(x,y,rows,pal){for(let j=0;j<rows.length;j++)for(let i=0;i<rows[j].length;i++){const c=pal[rows[j][i]];if(c){ctx.fillStyle=c;ctx.fillRect(x+i,y+j,1,1)}}},
 applyLayout(){
  const L=FL(),Y={1:[[52,92,52,92,-60,-60],[36,36,62,62,-60,-60],[76,78]],2:[[12,36,60,12,36,60],[42,42,42,70,70,70],[46,88]],3:[[42,42,42,98,98,98],[42,62,82,42,62,82],[74,88]],4:[[10,36,10,36,10,36],[44,44,64,64,84,84],[72,90]]}[L];
  for(let i=0;i<6;i++){PX[i]=Y[0][i];PY[i]=Y[1][i]}HOME[0]=Y[2][0];HOME[1]=Y[2][1];
  if(this._lay!==L){this._lay=L;if(this.f.st==="idle"){this.f.x=HOME[0];this.f.y=HOME[1]}}
 },
 syncAn(){const L=FL(),t=S.tech||{};const sig=L+["hen","sheep","cow","pdog","pcat","prab","ppony"].map(k=>t[k]?1:0).join("");if(sig===this._sig)return;this._sig=sig;
  const zA={1:[4,88,136,98],2:[98,42,138,84],3:[10,44,16,84],4:[102,42,134,54]}[L],zP={1:[44,76,100,90],2:[10,86,76,94],3:[60,86,90,98],4:[96,86,128,96]}[L];
  const mk=(id,z,pet)=>{const x=z[0]+Math.random()*(z[2]-z[0]),y=z[1]+Math.random()*(z[3]-z[1]);return{id,pet,x,y,tx:x,ty:y,z}};
  const an=[];
  if(t.hen){an.push(mk(122,zA),mk(122,zA))}if(t.sheep)an.push(mk(120,zA));if(t.cow)an.push(mk(121,zA));
  [["pdog","dog"],["pcat","cat"],["prab","rab"],["ppony","pony"]].forEach(p=>{if(t[p[0]])an.push(mk(0,zP,p[1]))});
  this.an=an},
 pet(a,T){const k=a.pet,mv=Math.hypot(a.tx-a.x,a.ty-a.y)>1,by=mv?Math.abs(Math.sin(T*8+a.x))*-1.5:0,x0=Math.round(a.x),y0=Math.round(a.y+by);
  ctx.save();if(a.flip){ctx.translate(x0*2+16,0);ctx.scale(-1,1)}
  const R=(x,y,w,h,f)=>{ctx.fillStyle=f;ctx.fillRect(x0+x,y0+y,w,h)};
  if(k==="dog"){R(2,8,9,5,"#C98B54");R(9,5,5,5,"#C98B54");R(9,4,2,2,"#8A5A30");R(13,7,2,2,"#222");R(0,7,3,2,"#C98B54");R(3,13,2,3,"#8A5A30");R(8,13,2,3,"#8A5A30")}
  else if(k==="cat"){R(2,8,8,5,"#F2A14A");R(8,5,5,5,"#F2A14A");R(8,3,2,2,"#F2A14A");R(11,3,2,2,"#F2A14A");R(-1,7,4,1,"#F2A14A");R(-1,8,1,3,"#F2A14A");R(3,13,2,2,"#C97A2A");R(8,13,2,2,"#C97A2A")}
  else if(k==="rab"){R(2,8,8,6,"#fff");R(8,5,4,5,"#fff");R(8,1,2,5,"#fff");R(10,1,2,5,"#fff");R(1,10,2,2,"#E8E4DA");R(10,7,1,1,"#222");R(3,14,2,2,"#E8E4DA");R(8,14,2,2,"#E8E4DA")}
  else{R(0,5,14,7,"#8B5A2B");R(11,1,6,6,"#8B5A2B");R(10,0,3,4,"#3A2A1A");R(-2,5,3,6,"#3A2A1A");R(1,12,2,4,"#6B4527");R(10,12,2,4,"#6B4527");R(15,3,1,1,"#222")}
  ctx.restore()},
 dch(T,x,y,w){ctx.fillStyle="#3B2A2D";ctx.fillRect(x,y,w,5);ctx.fillStyle="#4E8FD0";ctx.fillRect(x,y+1,w,3);ctx.fillStyle="#9CCBF0";for(let i=-10;i<w;i+=10){const xx=x+Math.round(i+((T*10)%10));if(xx>=x&&xx<x+w-3)ctx.fillRect(xx,y+2,3,1)}},
 vch(T,x,y,h){ctx.fillStyle="#3B2A2D";ctx.fillRect(x,y,4,h);ctx.fillStyle="#4E8FD0";ctx.fillRect(x+1,y,2,h);ctx.fillStyle="#9CCBF0";for(let j=-8;j<h;j+=8){const yy=y+Math.round(j+((T*10)%8));if(yy>=y&&yy<y+h-3)ctx.fillRect(x+1,yy,2,3)}},
 farmGround(T){
  const L=FL(),t=S.tech||{},R=(a,b,w,h,f)=>{ctx.fillStyle=f;ctx.fillRect(a,b,w,h)};
  const g1=L>=3?"#A3DC82":"#86CC6A",g2=L>=3?"#88C668":"#6AB552";R(0,0,160,112,g1);ctx.fillStyle=g2;speck.forEach(s=>ctx.fillRect(s[0],s[1],2,1));
  const path=(x0,y0,w,h)=>{R(x0,y0,w,h,"#CFC9BA");for(let j=0;j<h;j+=6)R(x0,y0+j,w,1,"#A8A294");R(x0,y0,1,h,"#E6E2D4");R(x0+w-1,y0,1,h,"#A8A294")};
  const frame=c=>{for(let i=0;i<6;i++)if(PX[i]>=0)R(PX[i]-2,PY[i]-2,20,20,c)};
  const owns=t.hen||t.sheep||t.cow;
  if(L===1){R(38,22,84,80,"#7EC660");}
  else if(L===2){R(4,34,86,72,"#7EC660");R(96,38,60,68,"#92D472");}
  else if(L===3){R(4,36,152,68,"#7EC660");path(72,36,16,68);R(8,40,26,60,"#92D472");frame("#A0703C");}
  else{R(6,40,52,60,"#86CC6A");path(72,38,16,74);ctx.fillStyle="#D9D3C3";ctx.beginPath();ctx.ellipse(80,66,14,11,0,0,7);ctx.fill();frame("#A0703C");if(owns)R(100,40,54,34,"#92D472");}
 },
 farmLv(T,th,add){
  const L=FL(),t=S.tech||{},R=(a,b,w,h,f)=>{ctx.fillStyle=f;ctx.fillRect(a,b,w,h)};
  const fence=(fx,fy,w)=>{for(let i=0;i<w;i+=6){R(fx+i,fy,2,8,"#C9965A");R(fx+i,fy,2,1,"#E0B070")}R(fx,fy+2,w,1,"#A0703C");R(fx,fy+5,w,1,"#A0703C")};
  const post=(x,y,h)=>R(x,y,3,h,"#C9965A");
  const tree=(x,y,f)=>{R(x+4,y+14,4,8,"#6B4527");R(x-2,y+4,16,12,"#3F8F4A");R(x,y,12,8,"#4FA85A");if(f)[[2,6],[8,4],[5,11],[10,10]].forEach(p=>R(x+p[0],y+p[1],2,2,f))};
  const scare=(x,y)=>{R(x+5,y+4,2,14,"#8B5A2B");R(x,y+7,12,2,"#8B5A2B");R(x+1,y,10,2,"#8B5A2B");R(x+2,y+1,8,5,"#E3B94A");R(x+4,y+3,1,1,"#222");R(x+7,y+3,1,1,"#222");R(x+3,y+9,6,6,"#4E8FD0")};
  const sunf=(x,y)=>{for(let i=0;i<3;i++){R(x+i*6,y+4,1,6,"#3F9A4A");R(x+i*6-2,y,5,5,"#FFD35A");R(x+i*6,y+1,1,3,"#8B5A2B")}};
  const berry=(x,y)=>{R(x,y+3,12,8,"#3F8F4A");R(x+2,y,8,5,"#4FA85A");[[2,4],[6,2],[9,6],[4,8]].forEach(p=>R(x+p[0],y+p[1],2,2,"#E8352F"))};
  const hay=(x,y)=>{R(x,y,12,9,"#E3B94A");R(x,y+3,12,1,"#C99A2A");R(x,y+6,12,1,"#C99A2A");R(x+5,y,2,9,"#C99A2A")};
  const axe=(x,y)=>{R(x,y+4,10,6,"#A0703C");R(x,y+4,10,2,"#C9965A");R(x+4,y-4,2,8,"#8B5A2B");R(x+1,y-4,5,3,"#8B95A0")};
  const trough=(x,y,c)=>{R(x,y,18,6,"#8B5A2B");R(x+1,y+1,16,3,c)};
  const gh=(x,y,fruit)=>{R(x,y,40,22,"#CFE9E0");R(x,y,40,2,"#5E8F7A");R(x,y+20,40,2,"#5E8F7A");for(let i=0;i<40;i+=10)R(x+i,y,1,22,"#5E8F7A");for(let i=0;i<4;i++){R(x+3+i*9,y+13,5,7,"#4FA85A");if(fruit)R(x+4+i*9,y+10,3,3,"#E8352F")}};
  const mill=(x,y)=>{R(x,y+8,16,18,"#E8D9B0");R(x-3,y+5,22,5,"#B8322B");R(x+3,y,10,5,"#8A2018");R(x+5,y+16,6,10,"#8B5A2B");ctx.save();ctx.translate(x+8,y+5);ctx.rotate(T*.8);for(let k=0;k<4;k++){ctx.rotate(Math.PI/2);R(1,-2,14,3,"#F2EEE6")}ctx.restore()};
  const hive=(x,y)=>{R(x,y,12,9,"#E3B94A");R(x,y,12,2,"#8B5A2B");R(x+2,y+4,8,1,"#8B5A2B");R(x+5,y+6,3,3,"#2B2B2B");R(x+14+Math.sin(T*6)*2,y-2+Math.cos(T*5)*2,2,2,"#E3B94A")};
  const pond=(x,y,w,h)=>{R(x,y,w,h,"#8B95A0");R(x+2,y+2,w-4,h-4,"#4E8FD0");R(x+5+Math.abs(Math.sin(T*.8))*(w-14),y+5,4,2,"#F29B38");R(x+w-10,y+h-7,4,2,"#E5B84F")};
  const petals=(x,y)=>{for(let i=0;i<4;i++)for(let j=0;j<5;j++){R(x+i*4,y+j*4,2,2,["#FF7A9A","#FFD35A","#B985E8","#7AD7FF"][(i+j)%4]);R(x+i*4,y+j*4+2,1,2,"#3F9A4A")}};
  const owns=t.hen||t.sheep||t.cow;
  if(L===1){
   add(8,()=>{tree(4,6);tree(140,8)});add(10,()=>{fence(40,24,80);post(38,24,76);post(119,24,76);scare(72,32)});
   add(44,()=>{sunf(14,40);berry(128,48)});add(90,()=>{tree(6,84);tree(142,82)});
   add(104,()=>{fence(40,96,28);fence(92,96,28);post(68,94,3,10);post(89,94,3,10)});
  }else if(L===2){
   add(2,()=>{R(104,2,44,28,"#B8322B");R(104,2,44,2,"#8A2018");R(100,0,52,4,"#7A1A14");R(112,-1,28,4,"#9C2A22");for(let i=0;i<44;i+=4)R(104+i,6,1,8,"#A02820");R(116,14,20,16,"#8A2018");R(118,16,16,14,"#C04A3E");R(125,16,2,14,"#8A2018");R(118,20,16,1,"#fff");R(118,26,16,1,"#fff")});
   add(10,()=>{tree(2,2);tree(60,0);hay(82,16);sunf(8,16);berry(40,12)});
   add(34,()=>{fence(6,34,82);post(4,34,72);post(87,34,72);fence(96,38,60);post(95,38,68);post(154,38,68);scare(78,38)});
   if(owns)add(88,()=>{trough(100,90,"#4E8FD0");trough(130,90,"#E3B94A")});
   add(104,()=>{fence(6,100,82);fence(96,100,60)});
  }else if(L===3){
   add(2,()=>{gh(6,6,t.gh);tree(54,4,t.apple?"#E8352F":0);tree(74,6,t.apple?"#FFD35A":0);tree(94,4,t.apple?"#E8352F":0);mill(124,4)});
   add(34,()=>{fence(4,34,152);post(3,34,72);post(154,34,72);fence(8,40,26);post(8,40,58);post(32,40,58)});
   add(44,()=>{sunf(122,38);berry(142,40);scare(126,54)});
   if(t.hive)add(60,()=>hive(142,60));
   if(owns)add(90,()=>trough(10,90,"#4E8FD0"));
   add(96,()=>fence(8,96,26));add(104,()=>fence(4,104,152));
  }else{
   add(2,()=>{R(44,10,72,26,"#FBF1DE");R(44,10,72,2,"#E6D4B0");R(38,2,84,9,"#C9663A");R(44,-2,72,5,"#C9663A");for(let i=0;i<84;i+=6)R(38+i,5,1,6,"#A84F2A");R(50,18,10,12,"#6A7FD0");R(51,19,8,3,"#9BB0E8");R(100,18,10,12,"#6A7FD0");R(101,19,8,3,"#9BB0E8");R(66,22,8,8,"#6A7FD0");R(86,22,8,8,"#6A7FD0");R(74,22,12,14,"#8B5A2B");R(76,20,8,3,"#8B5A2B");R(76,24,8,12,"#A0703C");R(79,29,2,2,"#E3BB4A");R(70,34,20,2,"#D9D3C3");gh(2,10,t.gh);tree(122,6,t.apple?"#E8352F":0);tree(140,8,t.apple?"#E8352F":0)});
   add(40,()=>{for(let j=40;j<100;j+=10){R(62,j,8,10,"#3F8F4A");R(90,j,8,10,"#3F8F4A");R(62,j,8,2,"#58A95C");R(90,j,8,2,"#58A95C")}R(70,66,20,5,"#B4BCC4");R(72,67,16,3,"#4E8FD0");R(78,59,4,8,"#B4BCC4");R(76,57,8,2,"#B4BCC4");R(80+Math.sin(T*4),52,1,6,"#BFE8FF")});
   add(38,()=>{fence(4,38,56);post(4,38,64);post(58,38,64);if(owns){fence(100,40,54);fence(100,70,54);post(100,40,32);post(152,40,32)}});
   if(t.hive)add(34,()=>hive(130,30));
   if(owns)add(62,()=>{trough(124,62,"#4E8FD0")});
   if(t.pond)add(76,()=>pond(104,76,48,14));
   add(104,()=>{fence(4,100,56);for(let i=0;i<5;i++){R(100+i*10,104,5,5,["#FF7A9A","#FFD35A","#B985E8","#7AD7FF","#FF7A9A"][i]);R(102+i*10,108,1,4,"#3F9A4A")}R(100,96,14,3,"#A0703C");R(100,92,14,2,"#8B5A2B")});
  }
 },
 farmDeco(T,th,act){const add=(y,f)=>act?act.push([y,f]):f();if(!th)this.farmLv(T,false,add)},
 shopDeco(T,L,th){
  const t=S.tech||{};
  if(t.bunting){const y=th?2:3;ctx.fillStyle="#3B2A2D";ctx.fillRect(0,y-1,160,1);const cs=["#C2493D","#E5B84F","#5FA24A","#4E8FD0"];for(let x=0,k=0;x<160;x+=10,k++){ctx.fillStyle=cs[k%4];ctx.fillRect(x,y,9,1);ctx.fillRect(x+1,y+1,7,1);ctx.fillRect(x+2,y+2,5,1);ctx.fillRect(x+3,y+3,3,1);ctx.fillRect(x+4,y+4,1,1)}}
  if(t.paint&&!th&&(L===2||L===3)){const x=0,y=18;ctx.fillStyle="#3B2A2D";ctx.fillRect(x,y,16,12);ctx.fillStyle="#E5B84F";ctx.fillRect(x+1,y+1,14,10);ctx.fillStyle="#9AD7F0";ctx.fillRect(x+2,y+2,12,8);ctx.fillStyle="#84C669";ctx.fillRect(x+2,y+7,12,3);ctx.fillStyle="#FFD34D";ctx.fillRect(x+10,y+3,3,3);ctx.fillStyle="#5FA24A";ctx.fillRect(x+4,y+5,3,3);ctx.fillStyle="#8C5A3C";ctx.fillRect(x+5,y+8,1,2)}
  if(t.tank){const x=104,y=th?24:42,w=26,h=th?14:18;ctx.fillStyle="#3B2A2D";ctx.fillRect(x-1,y-1,w+2,h+2+(th?3:4));ctx.fillStyle="#4E8FD0";ctx.fillRect(x,y,w,h);ctx.fillStyle="#7CB8E8";ctx.fillRect(x,y,w,2);ctx.fillStyle="#E5C98A";ctx.fillRect(x,y+h-3,w,3);ctx.fillStyle="#5FA24A";ctx.fillRect(x+3,y+h-7,1,4);ctx.fillRect(x+4,y+h-9,1,6);ctx.fillRect(x+w-5,y+h-6,1,3);
   ctx.fillStyle="#8C5A3C";ctx.fillRect(x-1,y+h+2,3,th?3:4);ctx.fillRect(x+w-2,y+h+2,3,th?3:4);
   const f=(c,px,py,d)=>{ctx.fillStyle=c;ctx.fillRect(px,py,3,2);ctx.fillRect(d>0?px-2:px+3,py,2,1);ctx.fillRect(d>0?px-2:px+3,py+1,1,1)};
   const fx=x+4+((Math.sin(T*.9)+1)/2)*(w-10),dir=Math.cos(T*.9)>0?1:-1;f("#F29B38",fx,y+4,dir);f("#E5B84F",x+w-6-((Math.sin(T*.7+2)+1)/2)*(w-12),y+h-8,Math.cos(T*.7+2)>0?-1:1);
   ctx.fillStyle="rgba(255,255,255,.6)";ctx.fillRect(x+6,y+h-4-((T*6)%(h-4)),1,1)}
  if(t.cat){const x=46,y=th?24:44,w=Math.round(Math.sin(T*5)*1);this.spr(x,y,[".K.....K.","KWK...KWK","KWWKKKWWK","KWWWWWWWK","KWKWWWKWK","KWWWPWWWK",".KWWWWWK.",".KRRRRRK.","KWWYYYWWK","KWWYYYWWK",".KKKKKKK."],{K:"#3B2A2D",W:"#F7F3E8",R:"#C2493D",Y:"#E5B84F",P:"#F2A0A0"});
   ctx.fillStyle="#3B2A2D";ctx.fillRect(x+9,y+5+w,3,5);ctx.fillStyle="#F7F3E8";ctx.fillRect(x+10,y+6+w,1,3)}
  if(th)return;
  if(t.phono){const x=132,y=66;ctx.fillStyle="#3B2A2D";ctx.fillRect(x,y+6,14,8);ctx.fillStyle="#8C5A3C";ctx.fillRect(x+1,y+7,12,6);ctx.fillStyle="#3B2A2D";ctx.fillRect(x+5,y,2,7);ctx.fillRect(x+3,y-4,8,3);ctx.fillStyle="#E5B84F";ctx.fillRect(x+4,y-3,6,1);ctx.fillRect(x+6,y-2,2,3);ctx.fillStyle="#1F1A1B";ctx.fillRect(x+2,y+8,6,2);
   ctx.font="8px sans-serif";ctx.fillStyle="#F7E2B8";[0,1].forEach(k=>{const p=((T*6+k*6)%12);ctx.globalAlpha=1-p/12;ctx.fillText("♪",x+9+k*4,y-3-p);ctx.globalAlpha=1})}
  if(t.board){const x=4,y=56;ctx.fillStyle="#3B2A2D";ctx.fillRect(x,y,20,22);ctx.fillStyle="#8C5A3C";ctx.fillRect(x+1,y+1,18,17);ctx.fillStyle="#2F4F3A";ctx.fillRect(x+2,y+2,16,15);ctx.fillStyle="#F7E2B8";ctx.font="5px sans-serif";ctx.fillText("MENU",x+3,y+8);ctx.fillRect(x+3,y+10,12,1);ctx.fillRect(x+3,y+13,9,1);ctx.fillStyle="#3B2A2D";ctx.fillRect(x+3,y+18,2,4);ctx.fillRect(x+15,y+18,2,4)}
 },
 cart(T,th){
  const oy=th?-18:-10,R=(a,b,w,h,f)=>{ctx.fillStyle=f;ctx.fillRect(a,b+oy,w,h)};
  R(30,30,100,46,"#E8D44A");R(30,30,100,4,"#C9A91A");R(30,70,100,6,"#555");R(30,62,100,2,"#D6453D");
  R(36,38,56,22,"#2D3B34");R(36,38,56,2,"#fff");R(36,58,56,2,"#fff");R(96,38,28,22,"#B8E6F8");R(96,38,28,2,"#fff");R(96,50,28,1,"#9FD0E6");
  R(40,42,18,1,"#fff");R(40,46,26,1,"#F2D56A");R(40,50,14,1,"#fff");
  R(104,26,8,4,"#FFB02E");
  if(!th){R(54,18,40,10,"#D6453D");R(54,18,40,1,"#fff");R(54,27,40,1,"#fff");R(58,28,2,3,"#555");R(88,28,2,3,"#555");
   if(S.tech&&S.tech.sign){this.tile(CI,91,56,4);this.tile(CI,92,72,4)}else{[60,68,76,84].forEach(x=>R(x,21,5,4,"#fff"))}}
  this.tile(FI,109,70,40+oy+Math.sin(T*3)*.5);
  R(60,56,32,3,"#8B5A2B");R(60,56,32,1,"#B58352");
  for(let i=0;i<56;i+=8)R(32+i,30,8,6,i%16?"#fff":"#D6453D");R(32,36,56,2,"#A02F2A");
  [44,112].forEach(wx=>{R(wx,70,16,16,"#222");R(wx+4,74,8,8,"#BBB");R(wx+6,76,4,4,"#555")});
 },
 chair(cx,cy,L,side){const R=(a,b,w,h,f)=>{ctx.fillStyle=f;ctx.fillRect(a,b,w,h)};
  if(L===3){R(cx,cy+7,8,3,"#2B2220");R(side>0?cx+6:cx,cy-1,2,9,"#2B2220");R(cx+3,cy+10,2,4,"#1B1B1B")}
  else if(L===4){R(cx,cy+7,8,3,"#8E2A3A");R(side>0?cx+6:cx,cy-2,2,10,"#6B1D2A");R(cx+3,cy+10,2,4,"#4B0F1B")}
  else{R(cx,cy+7,8,2,"#8B5A2B");R(cx+3,cy+9,2,5,"#5E3D20")}},
 table(tx,ty,L,deco){const R=(a,b,w,h,f)=>{ctx.fillStyle=f;ctx.fillRect(a,b,w,h)};
  R(tx-11,ty+11,22,3,"rgba(0,0,0,.28)");R(tx-1,ty+4,3,8,L===4?"#E8E4DA":(L===3?"#2B2220":"#6B4527"));
  if(L===2){for(let i=0;i<22;i+=4){R(tx-11+i,ty,2,5,"#D6453D");R(tx-9+i,ty,2,5,"#F2EEE6")}R(tx-11,ty+5,22,2,"#A02F2A")}
  else if(L===3){R(tx-11,ty,22,5,"#C4283A");R(tx-11,ty+5,22,2,"#8E1A28")}
  else if(L===4){R(tx-11,ty,22,5,"#fff");R(tx-11,ty+5,22,3,"#E3BB4A");R(tx-1,ty-6,3,6,"#FFF6C0");R(tx,ty-8,1,2,"#FFB02E")}
  else{R(tx-11,ty,22,5,"#fff");R(tx-11,ty+5,22,2,"#D9D4C6")}
  if(deco&&L!==4){R(tx-1,ty-3,3,3,"#fff");R(tx,ty-6,1,3,"#3F9A4A");R(tx-1,ty-8,3,2,"#FF7A9A");R(tx,ty-9,1,1,"#FFD35A")}},
 shopLv(L,T){
  const R=(a,b,w,h,f)=>{ctx.fillStyle=f;ctx.fillRect(a,b,w,h)};
  const keeper=()=>this.tile(FI,109,76,36+Math.sin(T*3)*.5);
  if(L===2){
   R(0,0,160,60,"#F3E3C0");for(let i=0;i<160;i+=10)R(i,0,1,44,"#EAD6AB");
   R(0,40,160,20,"#9A6A3C");for(let i=0;i<160;i+=16)R(i,40,1,20,"#7D5330");R(0,40,160,2,"#C28B52");R(0,58,160,2,"#6B4527");
   for(const wx of [14,108]){R(wx,10,38,30,"#7D5330");R(wx+2,12,34,26,"#9FD8F0");R(wx+2,12,34,10,"#C5ECFB");R(wx+18,12,2,26,"#7D5330");R(wx+2,24,34,2,"#7D5330");R(wx+6,16,8,3,"#fff");R(wx+22,18,9,3,"#fff");
    R(wx-2,38,42,3,"#5E3D20");R(wx+4,32,8,7,"#C0562E");R(wx+6,26,4,6,"#3F9A4A");R(wx+24,32,8,7,"#C0562E");R(wx+22,27,3,5,"#3F9A4A");R(wx+26,25,3,7,"#3F9A4A");R(wx+29,28,3,4,"#3F9A4A")}
   R(60,12,40,24,"#7D5330");R(62,14,36,20,"#2D3B34");R(65,17,20,1,"#fff");R(65,21,26,1,"#E8D9A0");R(65,25,18,1,"#fff");R(65,29,24,1,"#E8D9A0");R(90,24,5,5,"#F2A14A");
   for(const lx of [30,80,130]){R(lx,0,1,6,"#3A2A1A");R(lx-5,6,11,5,"#E8A33C");R(lx-3,11,7,1,"#FFE9A0");ctx.fillStyle="rgba(255,220,130,.15)";ctx.fillRect(lx-12,12,25,10)}
   for(let r=0;r<13;r++){R(0,60+r*4,160,4,r%2?"#C98E55":"#D39C62");for(let q=(r%3)*9;q<160;q+=27)R(q,60+r*4,1,4,"#A56F3B")}
   R(58,52,44,10,"#6B4527");R(58,52,44,2,"#E0B070");R(60,56,40,1,"#8A5A30");R(66,46,6,6,"#CFD6DC");R(68,43,3,3,"#9AA3AA");R(90,48,7,4,"#fff");
   keeper();return}
  if(L===3){
   R(0,0,160,60,"#9C3D2C");for(let r=0;r<15;r++)for(let q=-1;q<20;q++){const ox=(r%2)*4;R(q*8+ox,r*4,7,3,((q*7+r*3)%5===0)?"#B3503A":"#A8452F")}
   R(0,56,160,4,"#2B2220");R(0,56,160,1,"#6A5A50");
   R(20,14,34,34,"#2B2220");R(22,16,30,32,"#1E2A44");R(36,16,2,32,"#2B2220");R(22,30,30,2,"#2B2220");R(26,36,6,10,"#35466E");
   R(112,14,38,34,"#2B2220");R(114,16,34,32,"#1E2A44");R(130,16,2,32,"#2B2220");R(114,30,34,2,"#2B2220");R(138,34,8,12,"#35466E");
   R(56,14,48,14,"#1B1B1B");R(58,16,44,10,"#2A0F14");for(let i=0;i<5;i++)R(62+i*8,19,5,4,"#FF4D7A");ctx.fillStyle="rgba(255,77,122,.2)";ctx.fillRect(54,12,52,18);
   R(56,32,48,2,"#3B2A1E");R(56,42,48,2,"#3B2A1E");for(let i=0;i<9;i++)R(59+i*5,34,3,8,["#3F9A4A","#C9A13B","#6A8FD8"][i%3]);
   for(const lx of [28,80,132]){R(lx,0,1,8,"#1B1B1B");R(lx-6,8,13,6,"#2B2220");R(lx-3,14,7,2,"#FFD35A");ctx.fillStyle="rgba(255,211,90,.16)";ctx.fillRect(lx-14,16,29,9)}
   R(0,60,160,52,"#8F3D20");for(let r=0;r<13;r++)for(let q=0;q<11;q++){R(q*16+((r%2)*8)-8,60+r*4,15,3,((q+r)%3===0)?"#C4623A":"#B5552F")}
   R(54,50,52,12,"#2B2220");R(54,50,52,3,"#D9A45A");R(56,56,48,1,"#4A3A30");
   keeper();
   for(const sx of [60,76,92]){R(sx,66,8,3,"#C4283A");R(sx+3,69,2,7,"#1B1B1B")}
   return}
  // L4
  R(0,0,160,60,"#5A1A24");
  for(let i=0;i<160;i+=32){R(i+3,16,26,38,"#6E2431");R(i+3,16,26,1,"#C9A13B");R(i+3,53,26,1,"#C9A13B");R(i+3,16,1,38,"#C9A13B");R(i+28,16,1,38,"#C9A13B")}
  R(0,0,160,6,"#2B0D12");R(0,6,160,2,"#C9A13B");R(0,12,160,1,"#C9A13B");R(0,56,160,4,"#3A1218");R(0,56,160,1,"#C9A13B");
  for(const wx of [22,100]){R(wx,18,38,34,"#C9A13B");R(wx+2,20,34,30,"#0E1B3D");for(let s=0;s<14;s++)R(wx+4+(s*7+3)%30,22+(s*11)%24,1,1,"#FFF6C0");R(wx+2,35,34,1,"#C9A13B");R(wx+19,20,1,30,"#C9A13B");
   R(wx-8,14,6,42,"#A31224");R(wx-8,14,2,42,"#C4283A");R(wx+40,14,6,42,"#A31224");R(wx+44,14,2,42,"#7A0C1A");R(wx-10,12,58,3,"#E3BB4A");R(wx-11,11,3,5,"#E3BB4A");R(wx+46,11,3,5,"#E3BB4A")}
  for(const sx of [66,92]){R(sx,26,3,6,"#E3BB4A");R(sx+1,22,1,4,"#FFD35A");R(sx-1,32,5,2,"#E3BB4A")}
  R(72,22,16,18,"#E3BB4A");R(74,24,12,14,"#2E4A38");R(77,27,6,5,"#D9B88C");R(76,32,8,5,"#7A2230");
  for(const cx of [40,80,120]){const fl=.7+.3*Math.sin(T*3+cx);R(cx,8,1,6,"#C9A13B");R(cx-9,14,19,2,"#E3BB4A");R(cx-6,16,13,1,"#E3BB4A");for(let i=-8;i<=8;i+=2)R(cx+i,17,1,3+((i+8)%4),"#BFE8FF");R(cx-1,17,3,7,"#E8F8FF");for(const i of [-9,-5,0,4,8]){R(cx+i,11,1,3,"#FFE27A");R(cx+i,10,1,1,"rgba(255,255,255,"+fl+")")}}
  for(let r=0;r<13;r++)for(let q=0;q<20;q++)R(q*8,60+r*4,8,4,((q+r)%2)?"#6C7385":"#2C3042");
  R(0,60,160,1,"#C9A13B");
  R(66,61,28,51,"#8E1626");R(66,61,1,51,"#E3BB4A");R(93,61,1,51,"#E3BB4A");for(let i=64;i<112;i+=6)R(70,i,20,1,"#C9A13B");
  R(54,50,52,12,"#2B1A10");R(54,50,52,2,"#E3BB4A");R(54,61,52,1,"#E3BB4A");R(60,54,40,1,"#6E4A2A");
  keeper();
 },
 shopBg(L,H,T){
  const th=H===72,wallH=th?16:32;
  const win=(x,y,w,h,fr)=>{ctx.fillStyle=fr||"#3B2A2D";ctx.fillRect(x,y,w,h);ctx.fillStyle="#9AD7F0";ctx.fillRect(x+2,y+2,w-4,h-4);ctx.fillStyle="#D8F0FA";ctx.fillRect(x+3,y+3,3,2);ctx.fillStyle=fr||"#3B2A2D";ctx.fillRect(x+Math.floor(w/2)-1,y+2,2,h-4);ctx.fillRect(x+2,y+Math.floor(h/2)-1,w-4,2)};
  if(L===1){
   const sy=th?14:26;ctx.fillStyle="#9AD7F0";ctx.fillRect(0,0,160,sy);ctx.fillStyle="#D8F0FA";ctx.fillRect(18,5,22,3);ctx.fillRect(24,3,12,2);ctx.fillRect(112,8,26,3);ctx.fillRect(118,6,12,2);
   ctx.fillStyle="#84C669";ctx.fillRect(0,sy,160,H-sy);ctx.fillStyle="#74B65B";speck.forEach(s=>{if(s[1]>sy&&s[1]<H)ctx.fillRect(s[0],s[1],2,1)});
   ctx.fillStyle="#E0C58C";ctx.fillRect(0,th?44:66,160,th?12:14);ctx.fillStyle="#C9AB72";for(let x=6;x<160;x+=22)ctx.fillRect(x,(th?48:70),5,1);
   [[2,8],[22,3],[130,6],[148,2]].forEach(o=>this.tile(CI,o[0]%2?68:67,o[0],th?o[1]-6:o[1]+4));
   return}
  ctx.save();if(th)ctx.translate(0,-18);this.shopLv(L,T);ctx.restore();
 },
 ditch(T,y,h,x0){x0=x0||0;ctx.fillStyle="#3B2A2D";ctx.fillRect(x0,y,160-x0,h);ctx.fillStyle="#4E8FD0";ctx.fillRect(x0,y+1,160-x0,h-2);ctx.fillStyle="#9CCBF0";for(let x=-14;x<160;x+=14){const xx=Math.round(x+((T*12)%14));if(xx>=x0&&xx<158)ctx.fillRect(xx,y+Math.floor(h/2),4,1)}},
 wheel(T,cx,cy,r){const a0=T*1.2;ctx.fillStyle="#3B2A2D";for(let a=0;a<6.3;a+=.12){ctx.fillRect(Math.round(cx+Math.cos(a)*(r+1)),Math.round(cy+Math.sin(a)*(r+1)),2,2)}
  ctx.fillStyle="#C98B54";for(let a=0;a<6.3;a+=.14){ctx.fillRect(Math.round(cx+Math.cos(a)*r),Math.round(cy+Math.sin(a)*r),1,1)}
  for(let k=0;k<8;k++){const a=a0+k*Math.PI/4;ctx.fillStyle="#8C5A3C";for(let d=1;d<r;d++)ctx.fillRect(Math.round(cx+Math.cos(a)*d),Math.round(cy+Math.sin(a)*d),1,1);ctx.fillStyle="#E5A66B";ctx.fillRect(Math.round(cx+Math.cos(a)*(r+1))-1,Math.round(cy+Math.sin(a)*(r+1))-1,3,2)}
  ctx.fillStyle="#3B2A2D";ctx.fillRect(cx-1,cy-1,3,3);ctx.fillRect(cx-r-2,cy+r,2*r+4,1)},
 drawShop(){
  const T=performance.now()/1000,c=this.cust;
  const L=S.shop?S.shop.lv:1;this.shopBg(L,112,T);
  if(S.tech.sign&&L!==1){this.tile(CI,91,64,4);this.tile(CI,92,80,4)}
  if(S.tech.lamp&&L===1){this.tile(CI,86,100,14);this.tile(CI,86,4,14);this.tile(CI,98,100,30);this.tile(CI,98,4,30)}
  if(S.tech.plant){this.tile(CI,79,4,34);this.tile(CI,80,140,34)}
  this.shopDeco(T,L,false);
  if(false){ctx.fillStyle="#3B2A2D";ctx.fillRect(28,58,68,14);ctx.fillStyle="#8C3B34";ctx.fillRect(30,60,64,10);ctx.fillStyle="#D6604F";ctx.fillRect(30,64,64,2)}
  if(L===1)this.cart(T,false);
  this.crowd.forEach(o=>{
   if(o.st==="toSeat"){const p=spAt(o.seat),dx=p[0]-o.x,dy=p[1]-o.y,d=Math.hypot(dx,dy);if(d<1.6){o.x=p[0];o.y=p[1];o.st="sit";o.flip=(o.seat&1)===1}else{o.x+=dx/d*1.6;o.y+=dy/d*1.6;o.flip=dx<0}}
   else if(o.st==="out"){o.x+=o.ok?2:1.4;o.flip=false;if(o.x>180)o.gone=true}
  });
  this.crowd=this.crowd.filter(o=>!o.gone);
  for(let k=0;k<SEATN[S.shop.lv-1];k++){const p=spAt(k);this.chair(p[0]+4,p[5]-2,S.shop.lv,(k&1)?1:-1)}
  this.crowd.slice().sort((a,b)=>a.y-b.y).forEach(o=>{
   const moving=o.st!=="sit",by=moving?-Math.abs(Math.sin(T*14+o.x))*2:Math.sin(T*3+o.seat)*.5;
   this.tile(o.im==="c"?CI:DI,o.id,o.x,o.y+(o.st==="out"&&o.ok?-Math.abs(Math.sin(T*10))*3:by),o.flip)
  });
  for(let k=0;k<SEATN[S.shop.lv-1];k+=2){const p=spAt(k);this.table(p[4],p[5],S.shop.lv,!!S.tech.tables)}
  if(c){
   if(c.st==="in"){c.x-=1.6;if(c.x<=62){c.x=62;c.st="wait"}}
   this.tile(c.im==="c"?CI:DI,c.id,c.x,c.y+(c.st!=="wait"?-Math.abs(Math.sin(T*14))*2:Math.sin(T*3)*.5),c.flip);
  }
  const sig=this.crowd.filter(o=>o.st==="sit").map(o=>o.seat+o.dish.e).join();
  if(sig!==this.sig){this.sig=sig;$("#plates").innerHTML=this.crowd.filter(o=>o.st==="sit").map(o=>'<span class="plate" style="left:'+spAt(o.seat)[2]/1.6+'%;top:'+spAt(o.seat)[3]/1.12+'%">'+o.dish.e+'</span>').join("")}
 },
 drawHome(){
  const T=performance.now()/1000,old=ctx;
  document.querySelectorAll("canvas.thumb").forEach(c=>{ctx=c.getContext("2d");ctx.imageSmoothingEnabled=false;const f=this["th_"+c.dataset.g];if(f){try{f.call(this,T)}catch(e){try{ctx.restore()}catch(_){}}}});
  ctx=old;
 },
 dim(){ctx.fillStyle="rgba(60,70,90,.5)";ctx.fillRect(0,0,160,72)},
 th_farm(T){
  this.applyLayout();ctx.save();ctx.translate(0,-12);this.farmGround(T);
  const n=nPlots();for(let k=0;k<6;k++){if(PX[k]<0)continue;if(k>=n)ctx.globalAlpha=.35;this.tile(FI,0,PX[k],PY[k]);this.tile(FI,CROPS[k][Math.min(S.growth[k],2)],PX[k],PY[k]);ctx.globalAlpha=1}
  this.farmLv(T,true,(d,f)=>f());
  this.tile(FI,109,HOME[0],HOME[1]+Math.sin(T*3)*.5);
  ctx.restore();
 },
 th_shop(T){
  const L=S.shop?S.shop.lv:1;this.shopBg(L,72,T);
  if(S.tech.sign&&L!==1){this.tile(CI,91,64,0);this.tile(CI,92,80,0)}
  if(S.tech.lamp&&L===1){this.tile(CI,86,104,6);this.tile(CI,86,4,6);this.tile(CI,98,104,22);this.tile(CI,98,4,22)}
  if(S.tech.plant){this.tile(CI,79,4,30);this.tile(CI,80,140,30)}
  this.shopDeco(T,L,true);
  if(false){ctx.fillStyle="#3B2A2D";ctx.fillRect(24,50,70,16);ctx.fillStyle="#8C3B34";ctx.fillRect(26,52,66,12)}
  if(L===1)this.cart(T,true);
  [[100,42,"c",120],[124,46,"d",88],[22,46,"c",108],[132,26,"d",99]].forEach((o,k)=>this.tile(o[2]==="c"?CI:DI,o[3],o[0],o[1]+Math.sin(T*3+k)*.6,k===0||k===3));
 },
 th_nature(T){
  for(let x=0;x<160;x+=16){this.tile(DI,40,x,0);this.tile(DI,40,x,16);this.tile(DI,48,x,32);this.tile(DI,48,x,48);this.tile(DI,48,x,64)}
  this.tile(DI,45,72,16);this.tile(DI,89,24,44);this.tile(DI,114,112,44+Math.sin(T*3)*2);this.tile(DI,108,128,40+Math.sin(T*3+1)*2);this.tile(DI,64,40,36);this.dim();
 },
 th_chinese(T){
  ctx.fillStyle="#B9824E";ctx.fillRect(0,0,160,72);ctx.fillStyle="#E3D3BF";ctx.fillRect(0,0,160,34);
  for(let k=0;k<5;k++)this.tile(DI,k%2?75:63,8+k*30,10);
  this.tile(DI,72,64,40);this.tile(DI,73,84,46);this.tile(DI,84,110,38+Math.sin(T*3)*1);this.tile(DI,85,26,44+Math.sin(T*3+2)*1);this.dim();
 },
 th_social(T){
  ctx.fillStyle="#3B8FD0";ctx.fillRect(0,0,160,72);ctx.fillStyle="#6BB4E6";for(let k=0;k<9;k++)ctx.fillRect((k*37+Math.floor(T*10))%150,8+k*7,8,1);
  ctx.fillStyle="#E8D3A0";ctx.fillRect(0,50,160,22);ctx.fillStyle="#84C669";ctx.fillRect(0,56,160,16);
  ctx.fillStyle="#3B2A2D";ctx.fillRect(20,38,40,10);ctx.fillStyle="#B9824E";ctx.fillRect(22,40,36,6);
  const by=Math.round(Math.sin(T*2)*1);ctx.fillStyle="#3B2A2D";ctx.fillRect(88,34+by,34,10);ctx.fillRect(92,44+by,26,3);ctx.fillStyle="#C2493D";ctx.fillRect(90,36+by,30,6);ctx.fillStyle="#3B2A2D";ctx.fillRect(104,12+by,2,22);ctx.fillRect(106,12+by,16,18);ctx.fillStyle="#fff";ctx.fillRect(106,14+by,14,14);
  this.tile(CI,84,130,50);this.tile(FI,15,4,44);this.dim();
 }
