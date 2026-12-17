/* ======== 第四场 · 太有道理了（36 秒）：Clawd 戴上眼罩耳罩：看不见听不见，就等于没有人来。
   「那就在你壳上跳。」五个红斗篷在它壳上踢踏。「……没有人。」 ======== */
/* 五个红斗篷：从哪儿来（前两个已经在洞口，后三个从雪底下钻出来）、几秒跳上去、落在 Clawd 尺子上的哪一点 */
var T_FIVE=[
  {from:[150,470], jump:24.0, spot:[24,99]},
  {from:[244,470], jump:24.4, spot:[212,99]},
  {from:[120,474], pop:23.0, jump:24.8, spot:[56,50]},
  {from:[182,468], pop:23.3, jump:25.2, spot:[118,50]},
  {from:[226,474], pop:23.6, jump:25.6, spot:[180,50]}
];
var T_DANCE=26.0;
DRAW.tai=function(lt){
  var t=lt; TD.lit=1;
  /* 镜头 */
  if(t<4) camAtK(t,[[0,190,540,1.3],[4,190,540,1.3]],180,440);
  else if(t<8) camAtK(t,[[4,190,540,1.3],[5,150,548,1.3],[8,170,544,1.3]],180,440);
  else if(t<11.2) camAtK(t,[[8,170,544,1.3],[9,190,500,2.1],[11.2,190,500,2.1]],180,400);
  else if(t<17.2) camAtK(t,[[11.2,190,500,2.1],[12,190,508,1.65],[17.2,190,508,1.65]],180,430);
  else if(t<23) camAtK(t,[[17.2,190,508,1.65],[18.4,188,520,1.25],[23,188,520,1.25]],180,440);
  else camAtK(t,[[23,188,520,1.25],[24.4,206,500,1.75],[26,198,486,2],[29,204,496,1.75],[36,204,496,1.75]],180,430);

  var P=H6(), O=O6(); O.fox.flip=true; O.hei.bl=1;
  P.cl=[190,528]; P.fen=[214,500]; O.fen.rot=-70;
  var dancing=t>=T_DANCE, beat=Math.floor((t-T_DANCE)/TAPB);
  /* Clawd：钳子一敲壳；戴上眼罩、耳罩；被踩得一拍压扁一下再弹回 */
  if(inR(t,.8,3)) O.cl.ra=(Math.floor(t/.25)%2)?-40:-30;
  var blind=t>=6.6, muff=t>=7.2;
  if(blind) O.cl.eyes='bar';
  if(t>=24) { var land=0; T_FIVE.forEach(function(f){ if(inR(t,f.jump+.5,f.jump+.8)) land=1; }); if(land) sqO(O.cl,[1.04,.92]); }
  if(dancing) sqO(O.cl,(beat%2)?[1.05,.9]:[1,1]);
  /* StashYu：从尾巴里掏出眼罩、耳罩；后来想躲到尾巴后面——尾巴瘪了，藏不住，外婆睡帽露在外面 */
  if(inR(t,3.8,4.6)) O.fox.rows=FOX_TAP;
  if(t>=24){ O.fox.ch=3; O.fox.eyes='squeeze'; }
  /* FetchMo：叼过去摆到 Clawd 跟前；后来脑袋跟着靴子左右左右 */
  var hold=null;
  if(t>=4.6){ P.cat=route(t,[[4.6,58,560],[6.2,140,548,'w'],[6.6,140,548],[7.8,66,566,'w'],[36,66,566]]); hold=t<6.6; }
  O.cat.flip=inR(t,6.6,7.8);
  if(dancing) O.cat.eyes=(beat%2)?'glanceL':'glanceR';
  if(hold) O.cat.hold=function(x,y){ R(x-2,y-2,16,5,'#241B2C',1); dots([[x+16,y+2,4],[x+22,y+4,4]],'#F7B8CF',1); };
  /* 小粉：看不下去，滚过去想顶一个下来——被一只踢起来的小靴子「啵」地弹飞，弹三下滚回角落 */
  if(inR(t,26.4,30.6)){
    P.fen=route(t,[[26.4,214,500],[27.2,168,532,'w'],[27.4,168,532],[28.2,236,560,'h',28],[28.8,276,572,'h',16],[29.3,300,576,'h',8],[30.6,300,576]]);
    if(inR(t,27.4,27.6)) sqO(O.fen,[1.3,.7]);
    O.fen.rot=t<27.4?-80:(Math.floor(t/.1)%4)*90;
  } else if(t>=30.6){ P.fen=[300,576]; O.fen.rot=-60; }
  /* 小紫：一边往后蹦一边数 */
  if(t>=29) P.zi=route(t,[[29,248,556],[29.6,266,560,'h',14],[30.2,284,556,'h',14],[30.8,300,552,'h',12],[36,300,552]]);
  O.zi.prop=function(x,cy){ bookOnW(x,cy-17,1,false,1); };
  /* 红斗篷：一开始在洞口踩拍子；「有道理。」那一下停一拍 */
  var paused=inR(t,17.2,19.6);

  denBack(t,{storm:1,bones:BONES.filter(function(b,i){ return i!==0&&i!==4&&i!==6; }).map(function(b){ return [b[0],b[1],b[2],b[3],1]; }).concat([[SKULL[0],SKULL[1],1,0,1,'skull']]).concat(W_SPILL.slice(1).map(function(b){ return [b[0],b[1],b[2],b[3],1]; }))});
  snowWallW(t,1,1,{});
  inWallW(t,{cloth:1,tied:1});
  /* 后三个：雪地拱包，噗 */
  T_FIVE.forEach(function(f){ if(f.pop!==undefined){ if(inR(t,f.pop-.5,f.pop)) moundW(f.from[0],f.from[1]-2,.9,1,stepP(t,f.pop-.5,.5,4)); if(inR(t,f.pop,f.pop+.6)) puffW(t,f.pop,f.from[0],f.from[1]-6,1,SNOW); } });

  var ex=[], tops=[];
  T_FIVE.forEach(function(f,i){
    if(f.pop!==undefined&&t<f.pop) return;
    var spot=clP(P,O,f.spot[0],f.spot[1]), pos, s=1, onTop=t>=f.jump+.5;
    if(t<f.jump) pos=f.from.slice();
    else if(t<f.jump+.5){ pos=arcP(t,f.jump,.5,f.from,spot,46,6); s=lerp(1,.7,stepP(t,f.jump,.5,5)); }
    else { pos=spot; s=.7; }
    var kick=dancing&&(beat%4===1), st=paused?0:((i%2)?1-tapStep(t):tapStep(t));
    var o={step:st,snip:dancing?((beat%2)?1:0):(paused?0:tapSnip(t)),lean:kick?-12:0};
    if(dancing){ o.step=beat%2; pos=[pos[0],pos[1]-(kick?4:0)]; }
    if(onTop) tops.push([pos,s,o]); else ex.push([pos[1],function(){ hoodW(t,pos[0],pos[1],s,o); }]);
  });
  stage(t,P,O,ex);
  /* Clawd 身上的东西：绷带、眼罩、耳罩、大黄旗；站在它身上的红斗篷画在最前头 */
  hurtsW(P,O,1);
  if(blind) clBlindW(P,O,1,0);
  if(muff) clMuffW(P,O,1);
  if(inR(t,16.8,26.4)) clFlagW(t,P,O,2,1,stepP(t,16.8,.5,5)*(1+stepP(t,17,2,4)*.5));
  if(inR(t,26.4,26.8)){ var fp=clP(P,O,118,50); snipFx(t,26.4,fp[0],fp[1]-40); }
  var fp2=clP(P,O,118,50);
  bitsFall(t,26.4,fp2[0],fp2[1]-50,26,[FLAGY,'#FFE69A',FLAGY_D],150,1,3);
  tops.forEach(function(q){ hoodW(t,q[0][0],q[0][1],q[1],q[2]); });
  zzzW(t,P,O,'hei');
  if(inR(t,27.4,27.8)) spark(t,27.4,172,500,'#FFFFFF',6);
  /* 眼罩、耳罩：戴上的那一下闪一下 */
  if(inR(t,6.6,7.1)) spark(t,6.6,P.cl[0],P.cl[1]-34,'#FFFFFF',5);

  stalW();
  bluebirdW(t,BIRD_HANG[0],BIRD_HANG[1]+14,1.3,{upside:true,look:dancing?((beat%2)?16:-16):((Math.floor(t/.5)%2)?5:-5),flap:dancing?beat%2:0});
  if(dancing) icicleW(BIRD_HANG[0]-14,BIRD_HANG[1]+20,(beat%2)?40:-20,1);

  /* 话泡 */
  var top=clP(P,O,118,50);
  sayP('t_c1',lt,top[0],top[1]-36,[top[0],top[1]-8]);
  sayP('t_z1',lt,P.zi[0]-10,fcy('zi',P,O)-50,[P.zi[0],fcy('zi',P,O)-26]);
  sayP('t_c2',lt,top[0]-10,top[1]-58,[top[0],top[1]-30]);
  sayP('t_c3',lt,top[0]-10,top[1]-58,[top[0],top[1]-30]);
  sayP('t_z2',lt,P.zi[0]-18,fcy('zi',P,O)-50,[P.zi[0],fcy('zi',P,O)-26]);
  sayP('t_c4',lt,top[0]-60,top[1]-74,[top[0]-30,top[1]-30]);
  starDrop(t,21,1.1,top[0],top[1],false);
};
