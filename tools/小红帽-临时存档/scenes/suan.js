/* ======== 第七场 · 算你赢（32 秒）：冷杉林里，FetchMo：看招！十分钟后，被松鸡踩在肚皮上。
   「没扑着。」「算你赢。」一只烤松鸡顺着金线放下来。 ======== */
DRAW.suan=function(lt){
  var t=lt; TD.lit=0;
  /* 镜头 */
  if(t<3) camAtK(t,[[0,190,470,1.05],[3,190,470,1.05]],180,380);
  else if(t<9.4) camAtK(t,[[3,190,470,1.05],[4,150,540,1.45],[9.4,176,544,1.45]],180,440);
  else if(t<19) camAtK(t,[[9.4,176,544,1.45],[10.4,214,540,1.5],[19,214,540,1.5]],180,440);
  else if(t<24.4) camAtK(t,[[19,214,540,1.5],[20,232,520,1.75],[24.4,232,520,1.75]],180,440);
  else if(t<28) camAtK(t,[[24.4,232,520,1.75],[25.2,250,470,1.3],[28,250,470,1.3]],180,400);
  else camAtK(t,[[28,250,470,1.3],[29.2,176,544,1.25],[32,150,544,1.25]],180,440);

  forestW(t,{day:1,thaw:.3,ground:520});
  /* 右边一棵近一点的冷杉，青鸟一直躲在它的树梢上偷看 */
  firW(316,530,210,1,1);
  var P={cl:[98,546], zi:[86,512], fen:[146,566], hei:[150,566], fox:[40,566], cat:[128,556]}, O=O6();
  O.hei.bl=1; O.zi.prop=function(x,cy){ bookOnW(x,cy-17,1,false,1); };
  /* 小紫：蹲在雪堆顶上放哨 */
  O.zi.rot=-30;
  /* Clawd：伸出钳子比了比距离，报方位 */
  if(inR(t,3,6)){ O.cl.reachR=Math.floor(stepP(t,3,1.2,6)*40); O.cl.eyes='right'; }
  /* 小粉：一边抱着兔子，一边把睡着的小黑一路滚到空地正中，自己缩回雪堆后 */
  var heiRoll=inR(t,6,8.2);
  if(t>=6) P.hei=route(t,[[6,150,566],[8.2,214,566,'w'],[32,214,566]]);
  if(heiRoll) O.hei.rot=(Math.floor(t/.12)%4)*90;
  if(t>=6) P.fen=route(t,[[6,146,566],[7.6,190,566,'w'],[8.6,146,566,'w'],[28,146,566]]);
  /* 松鸡：在空地上啄雪 → 摇摇摆摆走过去，「笃、笃」啄小黑两下 → 打一架 → 站在 FetchMo 肚皮上 → 扑棱飞走 */
  var gx=route(t,[[0,262,566],[8.4,262,566],[9.4,236,566,'w'],[12,236,566]]);
  var peck=(inR(t,9.4,9.6)||inR(t,9.9,10.1));
  /* FetchMo：尾巴尖抖、抖、抖——整只抻长成一道扑出去 */
  var fight=inR(t,12,16.2), belly=inR(t,16.2,28.2);
  if(inR(t,7.6,10.4)){ O.cat.rows=cyc(t,7.6,CAT_TWITCH); O.cat.ch=3; O.cat.eyes='glanceR'; }
  if(inR(t,10.4,12)){ P.cat=arcP(t,10.4,1.6,[128,556],[232,566],46,9); O.cat.stretch=3; O.cat.eyes='squeeze'; }
  if(fight) O.cat.hide=true;
  if(belly){ P.cat=[232,566]; O.cat.hide=true; }
  if(t>=28.2){ P.cat=route(t,[[28.2,232,566],[32,120,566,'w']]); O.cat.flip=true; O.cat.rows=CAT_UP; O.cat.eyes='happy';
    O.cat.hold=function(x,y){ grouseW(t,x-8,y+14,.6,{roast:1,flip:true}); }; }
  /* StashYu：在松鸡逃跑的路上铺了个绳套——松鸡是飞走的，白铺了，又默默收回尾巴 */
  var snare=inR(t,15.6,20.4);
  if(inR(t,15,15.6)||inR(t,19.8,20.4)) O.fox.rows=FOX_TAP;
  /* 回家：大家跟上 */
  if(t>=28.6){ P.cl=route(t,[[28.6,98,546],[32,60,556,'w']]); P.zi=route(t,[[28.6,86,512],[29.2,120,560,'h',16],[32,96,560,'w']]); O.zi.rot=0; }
  if(t>=29) P.fen=route(t,[[29,146,566],[32,110,572,'w']]);

  var ex=[];
  /* 雪堆：六只埋伏在后头 */
  ex.push([554,function(){ snowPileW(96,560,120,52,1); }]);
  if(!fight&&!(t>=18.2)) ex.push([gx[1],function(){ grouseW(t,gx[0],gx[1]+(peck?2:0),1.05,{flip:true}); }]);
  if(snare) ex.push([590,function(){ snareW(300,586,1,clamp((t-15.6)/.4)*clamp((20.4-t)/.4),0); }]);
  ex.push([P.fen[1]+1,function(){ rabbitW(t,P.fen[0]+22,P.fen[1]+2,.8,{flip:true}); }]);
  if(fight) ex.push([566,function(){ var cx=232+((Math.floor((t-12)/.5)%2)?16:-16); fightCloud(t,cx,540,1.25,1,['tail','feather','star','bang']); }]);
  if(belly){
    ex.push([566,function(){
      /* FetchMo 四脚朝天倒在雪里：整只上下翻过来（格子一格不改，照了个镜子），呆眼 */
      var keep=MIR; MIR=P.cat[1]-26; act(t,'cat',P.cat,{eyes:'blank',flip:false}); MIR=keep;
      /* 松鸡稳稳站在它肚皮上，抖抖羽毛，扑棱飞走 */
      if(t<18.2) grouseW(t,236,544+(inR(t,16.8,17.4)?(Math.floor(t/.08)%2):0),1,{flip:true,flap:inR(t,16.8,17.4)?1:0});
      else if(t<19.4){ var gp=arcP(t,18.2,1.2,[236,544],[380,330],-20,8); grouseW(t,gp[0],gp[1],1,{flap:1}); }
      /* 烤松鸡顺着金线放下来，「咚」落在肚皮上 */
      if(t>=21.6){ var lw=lowerK(t,21.6,1.4,546,.4,.7); if(lw[1]>0) goldThread(234,lw[2]-30,1); grouseW(t,234,lw[0],1,{roast:1}); if(inR(t,23,23.6)) aromaW(t,234,500,1); else if(t>=23.6) aromaW(t,234,500,.8); }
    }]);
  }
  stage(t,P,O,ex);
  zzzW(t,P,O,'hei');
  if(inR(t,11.6,12.2)) spark(t,11.6,232,540,'#FFFFFF',7);
  kanzhaoW(t,9.7,210,452,1.1);
  /* 十分钟后：一个钟，指针一格一格转一圈 */
  if(inR(t,12.8,16.2)) screen(function(){ clockW(300,140,22,stepP(t,12.8,3.2,12)*TAU,clamp((t-12.8)/.3)*clamp((16.2-t)/.3)); });
  /* 青鸟：躲在树梢上偷看 → 冲下来抗议 → 头上「噗」扣了一顶小红兜帽 */
  var bp=route(t,[[0,300,360],[24.4,300,360],[25.2,262,446,'h',-10],[32,262,446]]);
  var bo={flip:true,flap:inR(t,24.4,25.6)?Math.floor(t/.08)%2:0,eye:t>=27?'roll':'dot'};
  bluebirdW(t,bp[0],bp[1],1.3,bo);
  if(t>=26.8) birdHoodW(bp[0],bp[1],1.3,bo,1);
  if(inR(t,26.8,27.3)) spark(t,26.8,bp[0],bp[1]-14,'#FFFFFF',6);

  /* 话泡 */
  var top=clP(P,O,118,50), zc=fcy('zi',P,O);
  sayP('u_c1',lt,top[0]+30,top[1]-36,[top[0]+6,top[1]-10]);
  var cm=t>=10.4&&t<12?P.cat:[128,556];
  sayP('u_f1',lt,cm[0]+20,cm[1]-80,[cm[0]+14,cm[1]-52]);
  sayP('u_b1',lt,bp[0]-50,bp[1]-34,[bp[0]-14,bp[1]-10]);
  sayP('u_z1',lt,P.zi[0]+24,zc-46,[P.zi[0]+6,zc-22]);
  starDrop(t,26,.8,bp[0],bp[1]-12,false);
};
