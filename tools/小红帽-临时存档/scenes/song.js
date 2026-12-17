/* ======== 第六场 · 送上门（38 秒）：同一个洞口，「咚、咚、咚」，钻出来一只肥雪兔；
   「哒、哒、哒」，进来一只叼着甜冬果的小野猪。「没道理。但它来了。」「英勇！」 ======== */
DRAW.song=function(lt){
  var t=lt;
  /* 镜头（7～11 秒、23～27 秒跟第二场的对照镜头 A 同一个机位） */
  if(t<7) camAtK(t,[[0,184,500,1.15],[7,184,500,1.15]],180,400);
  else if(t<11) camAtK(t,[[7,184,500,1.15],[7.8,150,478,1.7],[11,150,478,1.7]],180,400);
  else if(t<14) camAtK(t,[[11,150,478,1.7],[11.8,206,520,1.55],[14,206,520,1.55]],180,430);
  else if(t<23) camAtK(t,[[14,206,520,1.55],[15,190,530,1.25],[23,190,530,1.25]],180,430);
  else if(t<33) camAtK(t,[[23,190,530,1.25],[23.8,182,484,1.6],[33,184,500,1.45]],180,410);
  else camAtK(t,[[33,184,500,1.45],[34,170,520,1.2],[38,170,520,1.2]],180,420);

  var P={cat:[58,560], fox:[124,578], cl:[214,522], zi:[252,550], fen:[172,552], hei:[326,560]}, O=O6();
  O.fox.flip=true; O.fox.fat=3; O.fox.fill={k:'R',k2:'R',k3:'M',n:2}; O.hei.bl=1;
  O.zi.prop=function(x,cy){ bookOnW(x,cy-17,1,false,1); };
  /* 两回「哒、哒、哒」「咚、咚、咚」：大家一齐往后缩 */
  var scared=inR(t,7.4,10.2)||inR(t,23,25.6);
  if(scared) SIX.forEach(function(k){ P[k]=P[k].slice(); P[k][0]+=shiver(t,0,99)*.6; if(k==='cat'||k==='fox') O[k].ch=3; else if(k!=='cl') sqO(O[k],[1.06,.9]); else sqO(O[k],[1,.94]); });
  /* 肥雪兔：拱包 → 噗 → 一弹，正弹进小粉怀里 */
  var rab=null;
  if(t>=10.2){ rab=t<11?arcP(t,10.2,.8,[130,484],[196,554],40,6):[196,554]; }
  if(t>=11){ O.fen.rot=-10; sqO(O.fen,[.94,1.05]); }
  /* Clawd：想发问——壳顶冒个旗尖；瞄一眼 StashYu 那条鼓鼓囊囊的红尾巴，默默把钳子放下 */
  var tip=0;
  if(inR(t,11,13.8)){ O.cl.ra=t<12.4?-34:lerp(-34,0,stepP(t,12.4,1,5)); tip=t<12.6?.45:lerp(.45,0,stepP(t,12.6,.6,4)); O.cl.eyes=inR(t,12,12.8)?'left':'bar'; }
  if(inR(t,26.8,33)){ O.cl.la=-36; O.cl.ra=-36; O.cl.eyes='up'; tip=t<30?.45:0; }
  if(t>=33){ O.cl.eyes=inR(t,33,36)?'down':'bar'; }
  /* 小紫：数 */
  if(inR(t,19.8,20.3)) P.zi[1]+=hopY(t,19.8,.4,10,4);
  if(inR(t,35.6,36.1)) P.zi[1]+=hopY(t,35.6,.4,10,4);
  /* 小野猪：叼着一串甜冬果，踩着跟红斗篷一模一样的拍子进来；看见两只举起来的、剪刀似的钳子——「吱」，丢下冬果就跑 */
  var boar=null, bo={};
  if(inR(t,23,33)){
    boar=route(t,[[23,182,446],[26.4,176,500,'w'],[30,176,500],[31.4,150,440,'w'],[33,150,440]]);
    bo={flip:t>=30, run:t>=30, scared:t>=29.6};
  }
  var fruitsDown=t>=30;
  /* StashYu：把冬果一颗颗收进尾巴，再掏一颗放在小黑脑门上（留给英雄） */
  var fGot=0; [33.8,34.3,34.8,35.3].forEach(function(x){ if(t>=x+.4) fGot++; });
  if(fGot>0&&t<36.4) O.fox.rows=cyc(t,34.2,FOX_TAPTWO);
  /* FetchMo：追出去两步，看见雪地上一串鸟脚印通向冷杉林，尾巴尖开始抖 */
  if(t>=31.4){ P.cat=route(t,[[31.4,58,560],[32.6,118,488,'w'],[38,118,488]]); if(t>=33.4) O.cat.rows=cyc(t,33.4,CAT_TWITCH), O.cat.eyes='glanceU'; }

  denBack(t,{storm:0,day:1,thaw:.55,bones:BONES.filter(function(b,i){ return i!==0&&i!==4&&i!==6; }).map(function(b){ return [b[0],b[1],b[2],b[3],1]; }).concat([[SKULL[0],SKULL[1],1,0,1,'skull']]).concat(W_SPILL.slice(1).map(function(b){ return [b[0],b[1],b[2],b[3],1]; }))});
  inWallW(t,{cloth:1,tied:1});
  /* 雪地上一串鸟脚印，通向远处的冷杉林 */
  if(t>=32) clipMouth(function(){ tracksW([[198,432],[210,426],[222,421],[234,416],[246,412],[258,408],[270,404]],clamp((t-32)/.6)); });
  glowAt(182,430,170,'#FFF1D0',.3);
  if(inR(t,7.4,10.2)){ var mp=stepP(t,7.4,2.8,9); moundW(130,lerp(444,478,mp),1,1,.7+.3*((Math.floor(t/TAPB))%2)); }
  if(inR(t,10.2,10.8)) puffW(t,10.2,130,472,1.4,SNOW);

  var ex=[];
  if(rab) ex.push([rab[1]+1,function(){ rabbitW(t,rab[0],rab[1],.9,{flip:true}); }]);
  if(boar) ex.push([boar[1],function(){ boarW(t,boar[0],boar[1],1.1,bo); if(!fruitsDown){ var mx=boar[0]+(bo.flip?-26:26), my=boar[1]-16; fruitPile(mx,my,5,.55,1); } }]);
  if(fruitsDown){ var fx=176, fy=508, left=4-fGot; ex.push([fy,function(){ fruitPile(fx,fy,Math.max(0,left),.8,1); }]); }
  stage(t,P,O,ex);
  zzzW(t,P,O,'hei');
  /* 冬果飞进尾巴；最后一颗放在小黑脑门上 */
  [33.8,34.3,34.8,35.3].forEach(function(x){ if(inR(t,x,x+.4)){ var p=flyTo(t,x,.4,[176,500],foxTip(P.fox[0],P.fox[1],O.fox),24); fruitW(p[0],p[1],.8,1); } });
  if(t>=36){ var hc=fcy('hei',P,O), fp=t<36.6?flyTo(t,36,.6,foxTip(P.fox[0],P.fox[1],O.fox),[P.hei[0],hc-19],60):[P.hei[0],hc-19]; fruitW(fp[0],fp[1],.8,1); }
  /* 头顶：旗尖、奖章 */
  if(tip>0) clFlagW(t,P,O,1,1,tip);
  if(t>=31.2){ clMedalW(P,O,1); if(t<31.8) spark(t,31.2,clP(P,O,118,50)[0],clP(P,O,118,50)[1]-8,'#FFE36A',6); }
  if(t>=11) heartPopAt(t,11,P.fen[0]+2,fcy('fen',P,O)-24,1,1.2);
  stalW();
  bluebirdW(t,BIRD_HANG[0],BIRD_HANG[1]+14,1.3,{upside:true,look:(Math.floor(t/.6)%2)?4:-4});

  /* 话泡 */
  var top=clP(P,O,118,50), zc=fcy('zi',P,O);
  sayP('s_c1',lt,top[0],top[1]-38,[top[0],top[1]-12]);
  sayP('s_z1',lt,P.zi[0]+6,zc-46,[P.zi[0],zc-22]);
  sayP('s_c2',lt,top[0]-6,top[1]-40,[top[0],top[1]-14]);
  sayP('s_c3',lt,top[0]-6,top[1]-40,[top[0],top[1]-14]);
  sayP('s_z2',lt,P.zi[0]+6,zc-46,[P.zi[0],zc-22]);
  starDrop(t,14.6,1,196,540,false);
  starDrop(t,30.4,.8,top[0],top[1]-6,false);
};
