/* ======== 第二场 · 有道理（40 秒）：「有道理。」「但她从雪底下钻上来了。」一个红斗篷，咔嚓，旗没了；
   Clawd 码石墙：石头赢剪刀！「有道理。」「但那是一块布。」第二个 ======== */
/* 头顶那面小黄旗被剪下来：打着转飘到地上 */
function flagFallW(t,t0,x,y,x1,y1,a){
  var u=t-t0; if(u<0) return; var k=stepP(t,t0,.9,9), px=lerp(x,x1,k), py=lerp(y,y1,k)-Math.sin(k*Math.PI)*10, ang=u<.9?Math.floor(u/.1)*55:80;
  inLocal(px,py,1,false,ang*Math.PI/180,function(c){ c.fillStyle='#6B4A2E'; c.fillRect(-1,-9,2,18); c.fillStyle=FLAGY; c.beginPath(); c.moveTo(1,-9); c.lineTo(13,-5); c.lineTo(1,-1); c.closePath(); c.fill(); },a);
}
/* FetchMo 一头扎进雪里：雪堆盖住它的头，只露后半截和尾巴 */
function stuckSnowW(t,x,y,a){ var j=(Math.floor(t/.2)%2)?1:0; dots([[x,y,15],[x+10,y-6,11],[x-8,y-8,10],[x+4,y+8,12]],SNOW,a); dots([[x-4,y-10,6],[x+8,y-12,5]],'#FFFFFF',a); dots([[x-18,y+10+j,2],[x+20,y+6-j,2]],SNOW,a); }
DRAW.you=function(lt){
  var t=lt; TD.lit=1;
  /* 镜头：中景 → 推近洞口底下（对照镜头 A）→ 跟着红斗篷到 Clawd → 拉回中景 → 推近石墙 → 拉回 */
  if(t<3.2) denShot(1.24);
  else if(t<10) camAtK(t,[[3.2,184,548,1.24],[4.4,150,478,1.7],[10,150,478,1.7]],180,400);
  else if(t<13.4) camAtK(t,[[10,150,478,1.7],[11.4,170,510,1.55],[13.4,170,510,1.55]],180,420);
  else if(t<16.6) camAtK(t,[[13.4,170,510,1.55],[14,258,236,1.45],[16.6,258,236,1.45]],180,330);
  else if(t<17) camAtK(t,[[16.6,258,236,1.45],[17,150,520,1.3]],180,430);
  else if(t<23) camAtK(t,[[17,150,520,1.3],[23,184,540,1.3]],180,430);
  else if(t<34.4) camAtK(t,[[23,184,540,1.3],[24.4,182,470,1.5],[34.4,182,470,1.5]],180,420);
  else camAtK(t,[[34.4,182,470,1.5],[36.4,184,520,1.3],[40,184,520,1.3]],180,430);

  var P=H6(), O=O6(); O.fox.flip=true; O.fox.fat=2; O.fox.fill={k:'K',n:2}; O.hei.bl=1;
  P.cl=[188,512];
  /* 「有道理。」——齐齐松一口气：整只往下一沉、弹回来 */
  if(inR(t,.5,1.4)){ var q=t<.8?[1.04,.9]:t<1.1?[.98,1.04]:[1,1]; SIX.forEach(function(k){ if(k==='cat'||k==='fox') O[k].ch=t<.8?3:4; else sqO(O[k],q); }); }

  denBack(t,{storm:1,bones:t<99?BONES.filter(function(b,i){ return i!==0&&i!==4&&i!==6; }).map(function(b){ return [b[0],b[1],b[2],b[3],1]; }).concat([[SKULL[0],SKULL[1],1,0,1,'skull']]):1});
  snowWallW(t,1,1,{});
  /* 石墙（23 秒起一拍一块）→ 一块布 → 被剪开 */
  if(t>=23){
    if(t<33.4) inWallW(t,{stones:Math.min(10,Math.floor((t-23)/.5)+1)});
    else if(t<34.3) inWallW(t,{cloth:1});
    else inWallW(t,{cloth:1,cut:stepP(t,34.3,1.1,8),swing:stepP(t,35.4,.5,4)});
    if(inR(t,33.4,34.1)) puffW(t,33.4,182,390,2.4,'#E9E2F2');
  }

  /* 红斗篷一号：雪地拱个包往里挪 → 噗 → 踩着拍子走到 Clawd 身边 → 一跳，咔嚓 → 回到洞口左边打拍子 */
  var h1=null, h1o={};
  if(inR(t,3.4,7)){ var mp=stepP(t,3.4,3.4,10); moundW(130,lerp(444,478,mp),1,1,.7+.3*((Math.floor(t/TAPB))%2)); }
  if(inR(t,7,7.6)) puffW(t,7,130,472,1.4,SNOW);
  if(t>=7){
    h1=route(t,[[7,130,484],[7.4,130,484],[12.4,150,528,'w'],[13,150,528],[16,150,528],[17.6,150,470,'w'],[40,150,470]]);
    h1o={step:tapStep(t,7),snip:t<12.4?tapSnip(t,7):0};
    if(inR(t,12.4,13)){ h1[1]+=hopY(t,12.4,.6,30,6); h1o.snip=t<12.7?1:0; }
    if(t>=17.6) h1o.snip=0;
  }
  /* 红斗篷二号：从剪开的布里钻进来，顺手剪掉新那面旗，然后到洞口右边打拍子 */
  var h2=null, h2o={};
  if(t>=35.6){
    h2=route(t,[[35.6,182,446],[36.2,206,500,'w'],[36.4,206,500],[37.2,250,472,'w'],[40,250,472]]);
    h2o={step:tapStep(t,35.6),snip:inR(t,36.1,36.5)?1:0,flip:t>=36.6};
    if(inR(t,36,36.4)) h2[1]+=hopY(t,36,.4,18,4);
  }
  /* 第二个进来以后，两个一左一右原地踩拍子 */

  /* Clawd：一号来剪旗时钳子竖起来挡；码石墙时一拍举一下钳子；第二面旗被剪，两只钳子整块垂下去 */
  if(inR(t,10,14)){ O.cl.la=-24; O.cl.ra=-24; O.cl.eyes='left'; }
  if(inR(t,23,28.4)){ var mm=Math.floor((t-23)/.5)%2; O.cl.la=mm?-30:0; O.cl.ra=mm?0:-30; O.cl.eyes='up'; }
  if(t>=36.6){ O.cl.la=8; O.cl.ra=8; O.cl.eyes='down'; }
  /* 小粉：红斗篷一来，滚到 Clawd 身后，只露半个圆偷看 */
  if(t>=7.2) P.fen=route(t,[[7.2,286,572],[8,214,500,'w'],[40,214,500]]);
  if(t>=8) O.fen.rot=-70;
  /* StashYu：尾巴炸了一圈，缩着 */
  if(inR(t,7.2,16)){ O.fox.fat=3; O.fox.ch=3; O.fox.eyes='squeeze'; }
  /* 小紫：数 */
  if(inR(t,20,20.4)) P.zi[1]+=hopY(t,20,.4,10,4);
  if(inR(t,37.2,37.6)) P.zi[1]+=hopY(t,37.2,.4,10,4);
  O.zi.prop=function(x,cy){ bookOnW(x,cy-17,1,false,1); };
  /* FetchMo：盯着小靴子，尾巴尖抖——扑！一头扎进雪墙，只剩后半截和尾巴 */
  var catStuck=t>=18.8;
  if(inR(t,14.6,17.6)) O.cat.rows=cyc(t,14.6,CAT_TWITCH), O.cat.eyes='glanceR';
  if(inR(t,17.6,18.8)){ P.cat=arcP(t,17.6,1.2,[58,560],[86,458],26,8); O.cat.stretch=2; }
  if(catStuck){ P.cat=[86,458]; O.cat.rows=cyc(t,18.8,CAT_TWITCH); }

  /* 谁在看谁：红斗篷在场时大家盯着她 */
  if(h1&&t<17) lookAll(t,P,h1[0],h1[1]-30,O);

  var ex=[];
  if(h1) ex.push([h1[1],function(){ hoodW(t,h1[0],h1[1],1,h1o); }]);
  if(h2) ex.push([h2[1],function(){ hoodW(t,h2[0],h2[1],1,h2o); }]);
  stage(t,P,O,ex);
  hurtsW(P,O,1);
  zzzW(t,P,O,'hei');
  if(catStuck) stuckSnowW(t,P.cat[0]+18,P.cat[1]-26,1);
  if(inR(t,18.8,19.3)) spark(t,18.8,P.cat[0]+20,P.cat[1]-30,'#FFFFFF',6);

  /* Clawd 头顶的旗：第一面（上一场冒出来的）12.7 秒被剪；第二面 28.4 秒冒出来，36.3 秒被剪 */
  var ft=clP(P,O,118,50);
  if(t<12.7) clFlagW(t,P,O,1.2,1,1);
  if(inR(t,12.7,12.75)||inR(t,12.7,13.2)) snipFx(t,12.7,ft[0]-6,ft[1]-10);
  flagFallW(t,12.7,ft[0],ft[1]-10,ft[0]+26,P.cl[1]+4,1);
  if(inR(t,28.4,36.3)) clFlagW(t,P,O,1.2,1,stepP(t,28.4,.3,4));
  if(t>=36.3) flagFallW(t,36.3,ft[0],ft[1]-10,ft[0]-30,P.cl[1]+2,1);
  if(inR(t,36.3,36.7)) snipFx(t,36.3,ft[0]-6,ft[1]-10);

  stalW();
  /* 青鸟：抓着钟乳石荡秋千，笑 */
  var sw=inR(t,13.6,17)?((Math.floor(t/.18)%2)?18:-18):((Math.floor(t/.5)%2)?5:-5);
  bluebirdW(t,BIRD_HANG[0],BIRD_HANG[1]+14,1.3,{upside:true,look:sw,flap:inR(t,13.6,17)?Math.floor(t/.1)%2:0});

  /* 话泡 */
  var top=clP(P,O,118,50);
  sayP('y_b1',lt,248,186,[284,160]);
  sayP('y_z1',lt,P.zi[0],fcy('zi',P,O)-44,[P.zi[0],fcy('zi',P,O)-24]);
  sayP('y_c1',lt,top[0],top[1]-36,[top[0],top[1]-8]);
  sayP('y_c2',lt,top[0],top[1]-36,[top[0],top[1]-8]);
  sayP('y_z2',lt,P.zi[0],fcy('zi',P,O)-44,[P.zi[0],fcy('zi',P,O)-24]);
  /* ✦：「但她从雪底下钻上来了。」落在洞口雪地上；「但那是一块布。」落在石墙上 */
  starDrop(t,4,1,182,448,false);
  starDrop(t,32.4,1,182,390,false);
};
