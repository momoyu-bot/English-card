/* ======== 第八场 · 有戏（44 秒）：狼窝翻新成单身公寓（住六只）；红斗篷当门帘、当桌布、当被子；
   Clawd：来路不明的鸡，我不吃——门帘底下一声哒——……真香。最后一副画：没有字的对联，横批「有戏就行」 ======== */
/* 门帘底下伸出来的小黑靴尖 */
function bootTipW(k,a){ if(k<=0) return; var x=132+k*12, y=441; rrect(x-14,y-11,16,11,3,'#231A20',a); rrect(x-17,y-5,21,5,2.5,'#231A20',a); R(x-12,y-9,6,2,'#4A3A44',a); }
DRAW.youxi=function(lt){
  var t=lt; TD.lit=1;
  /* 镜头 */
  if(t<3) camAtK(t,[[0,182,470,1.1],[3,182,470,1.1]],180,380);
  else if(t<9){ var cut=Math.floor((t-3)/1.5); if(cut===0) camAt(120,540,180,440,1.5); else if(cut===1) camAt(200,548,180,440,1.5); else if(cut===2) camAt(150,380,180,360,1.4); else camAt(240,470,180,400,1.5); }
  else if(t<12.2) camAtK(t,[[9,182,250,1.3],[12.2,182,250,1.3]],180,330);
  else if(t<24.2) camAtK(t,[[12.2,182,250,1.3],[13,198,486,2],[24.2,198,486,2]],180,430);
  else if(t<27) camAtK(t,[[24.2,138,420,2.4],[27,138,420,2.4]],180,330);
  else if(t<33.2) camAtK(t,[[27,198,486,2],[33.2,198,486,2]],180,430);
  else if(t<36.2) camAtK(t,[[33.2,236,190,1.9],[36.2,236,190,1.9]],180,320);
  else if(t<39.6) camAtK(t,[[36.2,292,548,1.7],[39.6,292,548,1.7]],180,430);
  else camAtK(t,[[39.6,292,548,1.7],[41.2,180,320,1],[44,180,320,1]],180,320);
  /* 镜头切过去淡一下 */
  var cuts=[3,4.5,6,7.5,9,24.2,27,33.2,36.2];

  var P={cat:[70,560], fox:[64,582], cl:[198,520], zi:[252,548], fen:[130,540], hei:[300,566]}, O=O6();
  O.fox.flip=true; O.hei.bl=1;
  O.zi.prop=function(x,cy){ if(t<39.6) bookOnW(x,cy-17,1,false,1); };
  /* 翻新：松针、骨头矮墙、门帘、火堆、门牌（快切那几格里一格一格长出来） */
  var nd=t<3?0:t<6?stepP(t,3,2.6,8)*.5+(t>=4.5?stepP(t,4.5,1.4,6)*.5:0):1;
  var bw=t<3?0:t<7.5?Math.floor(stepP(t,3,4.4,12)*12):12;
  var cur=t<6?0:stepP(t,6,1.2,6), fire=t>=7.6, sign=t>=9.4;
  /* StashYu：从尾巴里一件件掏出来（松针、门帘、桌布、被子），尾巴越掏越瘪，最后瘪回本体，来回摆 */
  var outs=[3,6,12.4,37]; var nOut=outs.filter(function(x){ return t>=x; }).length;
  O.fox.fat=[3,3,2,1,0][nOut]; O.fox.fill={k:'R',k2:'K',k3:'G',n:2};
  outs.forEach(function(x){ if(inR(t,x,x+.5)) O.fox.rows=FOX_TAP; });
  if(t>=37.6) O.fox.rows=cyc(t,37.6,FOX_WAG);
  /* FetchMo：把骨头叼到洞口垒墙；把烤松鸡端上桌、挨个分；最后自己叼着一只鸡腿，尾巴竖着 */
  if(inR(t,3,4.5)) P.cat=route(t,[[3,150,520],[4.5,238,452,'w']]);
  if(inR(t,12.4,15)) P.cat=route(t,[[12.4,120,540],[14.2,168,526,'w'],[15,168,526]]);
  if(t>=15&&t<39.6) P.cat=route(t,[[15,168,526],[15.8,108,574,'w'],[39.6,108,574]]);
  if(t>=39.6){ P.cat=[176,592]; O.cat.rows=CAT_UP; O.cat.eyes='happy'; O.cat.hold=function(x,y){ drumstickW(x+2,y+2,.9,-60,false,1); }; }
  if(inR(t,12.4,14.2)) O.cat.hold=function(x,y){ grouseW(t,x+2,y+14,.62,{roast:1}); };
  /* 小粉：抱着兔子在松针上滚来滚去把床压平——小黑被当成擀面杖一起滚 */
  var rolling=inR(t,4.5,6);
  if(rolling){ P.fen=[lerp(150,250,stepP(t,4.5,1.5,8)),560]; O.fen.rot=(Math.floor(t/.1)%4)*90; P.hei=[lerp(178,278,stepP(t,4.5,1.5,8)),562]; O.hei.rot=(Math.floor(t/.1)%4)*90; }
  /* 小紫：蹦上去把门帘拍平；念门牌；最后守着两只鸡腿 */
  if(inR(t,6,7.5)) P.zi=route(t,[[6,150,470],[6.6,120,452,'h',40],[7.5,120,452]]);
  if(inR(t,9.2,12)){ P.zi=[200,470]; O.zi.rot=-60; }
  if(inR(t,9.2,9.6)) P.zi[1]+=hopY(t,9.2,.4,10,4);
  /* Clawd：剪松针；当桌子；把背上的烤松鸡剪开；来路不明的鸡，我不吃——哒——真香 */
  if(inR(t,4.5,6)){ P.cl=[200,536]; var sn=Math.floor(t/.18)%2; O.cl.la=sn?-10:0; O.cl.ra=sn?0:-10; }
  if(inR(t,15.6,17.4)){ var sn2=Math.floor(t/.2)%2; O.cl.la=sn2?-46:-36; O.cl.ra=sn2?-36:-46; O.cl.eyes='up'; }
  var leg=t>=17.6&&t<39.6;
  if(leg){ O.cl.ra=-6; O.cl.eyes=t<24.2?'right':t<27?'up':'right'; }
  if(inR(t,24.6,27)){ /* 全场定住：五只一齐慢慢转头看 Clawd */ }
  if(inR(t,27,30)){ O.cl.ra=lerp(-6,-30,stepP(t,27,2,6)); }
  var bitten=t>=29;
  /* 定住、转头 */
  if(inR(t,24.6,33)) lookAll(t,{fen:P.fen,zi:P.zi,fox:P.fox,cat:P.cat},P.cl[0],P.cl[1]-30,O);
  /* 最后一副画的站位 */
  if(t>=39.6){ P.fen=[124,546]; P.zi=[256,552]; P.fox=[70,582]; O.zi.prop=null; }

  denBack(t,{storm:0,day:.32,thaw:.8,bones:[],needles:nd});
  if(t>=0) clipMouth(function(){ starsW(t,.8,360); });
  if(bw>0) boneWallW(bw,1);
  if(cur>0) curtainW(t,1,cur*.6+.4);
  if(fire) campfireW(t,264,486,1,1,{lit:stepP(t,7.6,.6,4)});
  /* 门牌：✦ 垂下金线吊下来，挂上门楣 */
  if(t>=9.4){ var lw=lowerK(t,9.4,1.4,190,.3,.6); if(lw[1]>0) goldThread(182,lw[2]-12,1); signW('温馨单身公寓',182,lw[0],1); }
  /* 青鸟：戴着小红兜帽，蹲在洞口上沿 */
  var bp=[236,170], bo={flip:true,eye:(inR(t,33.2,36.2)||t>=39.6)?'roll':'dot'};
  if(inR(t,24.6,27)) bo.eye='dot';

  var ex=[];
  ex.push([P.fen[1]+1,function(){ rabbitW(t,P.fen[0]+(t>=39.6?-24:22),P.fen[1]+2,.8,{flip:t<39.6}); }]);
  /* 小黑身上：最后盖上一件红斗篷当被子 */
  if(t>=37.4) ex.push([P.hei[1]+.5,function(){ blanketW(P.hei[0],P.hei[1]+2,17*stepP(t,37.4,.4,4),1); }]);
  /* 小紫守着两只鸡腿 */
  if(t>=17.4) ex.push([P.zi[1]+2,function(){ drumstickW(P.zi[0]+22,P.zi[1]-6,.8,30,false,1); drumstickW(P.zi[0]+30,P.zi[1]-2,.8,60,false,1); }]);
  stage(t,P,O,ex);
  /* Clawd 背上的桌布、烤松鸡、甜冬果 */
  if(t>=12.6){
    tableclothW(P,O,clamp((t-12.6)/.3));
    var top=clP(P,O,118,48);
    if(t>=14.2){
      if(t<15.8) grouseW(t,top[0],top[1]-2,1.1,{roast:1});
      else roastHalvesW(t,top[0],top[1]-2,1.1,stepP(t,15.8,1,4)*.12+(t>=39.6?.05:0),1);
      fruitPile(top[0]-26,top[1]-2,3,.55,1); fruitPile(top[0]+26,top[1]-2,3,.55,1);
      aromaW(t,top[0],top[1]-40,.8);
    }
    if(inR(t,15.8,17.2)) snipFx(t,15.8+Math.floor((t-15.8)/.4)*.4,top[0],top[1]-20);
  }
  /* Clawd 右钳里的鸡腿（来路不明的鸡）；咬了一口：缺口长在鸡腿上 */
  if(leg){ var c=claw(P,O,'R'); drumstickW(c[0]+4,c[1]-12,1,-20,bitten,1); }
  /* 桌布上冒出来的旗尖：「我不吃。」以后冒，「真香」以后缩回去 */
  if(inR(t,23.6,31)){ var fk=t<24?stepP(t,23.6,.3,3):t<30.4?1:1-stepP(t,30.4,.5,4); clFlagW(t,P,O,1,1,fk*.45); }
  /* 分鸡：FetchMo 挨个分，小黑那块最大，被香味熏开一条缝 */
  if(t>=17.4&&t<39.6){ drumstickW(P.fen[0]-22,P.fen[1]-8,.8,-30,false,1); drumstickW(P.hei[0]-26,P.hei[1]-4,1.2,-50,false,1); drumstickW(P.fox[0]+40,P.fox[1]-10,.8,20,false,1); }
  if(t>=17.4&&t<37) O.hei.bl=.55;
  zzzW(t,P,O,'hei',t>=37?1:0);
  /* 门帘底下：小黑靴尖慢慢伸出来，「哒」；「真香」以后缩回去 */
  var bk=t<24.4?0:t<25?stepP(t,24.4,.6,4):t<30.4?1:t<31?1-stepP(t,30.4,.6,4):0;
  bootTipW(bk,1);
  if(inR(t,24.9,25.5)) { var kk=1-(t-24.9)/.6; wt('哒',150,424,{size:12,wt:800,c:'#FFF4E2',al:'center',bl:'middle',a:kk}); }
  stalW();
  bluebirdW(t,bp[0],bp[1],1.3,bo); birdHoodW(bp[0],bp[1],1.3,bo,1);
  if(inR(t,24.6,25.1)) spark(t,24.6,bp[0]-10,bp[1]-4,'#FFF4C8',5);
  /* 最后：✦ 垂下两根金线，洞口两边挂上没有字的对联；横批的红纸垫在最后一句大字底下 */
  if(t>=39.8){
    var l1=lowerK(t,39.8,1.2,250,.4,.6), l2=lowerK(t,40.2,1.2,250,.4,.6);
    if(l1[1]>0) goldThread(34,l1[2]-4,1); if(l2[1]>0) goldThread(326,l2[2]-4,1);
    drawnCoupletW(t,1,l1[0],l2[0]);
  }
  if(t>=39.8) screen(function(){ hengpiW(END_Y,clamp((t-39.8)/.5)); });
  cutsV(t,cuts,'#2A2030',.16);

  /* 话泡 */
  var zc=fcy('zi',P,O), top2=clP(P,O,118,48);
  sayP('x_z1',lt,P.zi[0]+10,zc-48,[P.zi[0]+2,zc-24]);
  sayP('x_c1',lt,top2[0]-14,top2[1]-62,[top2[0]-4,top2[1]-36]);
  sayP('x_c2',lt,top2[0]-14,top2[1]-62,[top2[0]-4,top2[1]-36]);
  sayP('x_c3',lt,top2[0]-14,top2[1]-62,[top2[0]-4,top2[1]-36]);
  sayP('x_b1',lt,bp[0]-48,bp[1]+44,[bp[0]-12,bp[1]+14]);
};
