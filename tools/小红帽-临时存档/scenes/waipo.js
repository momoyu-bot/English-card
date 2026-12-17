/* ======== 第三场 · 很有道理（32 秒）：小紫拿书讲理：小红帽是去外婆家，不是来狼窝。
   「那这儿就是外婆家。」狐狸戴上外婆的睡帽。「外婆，你的尾巴怎么这么大？」「……为了装更多东西。」 ======== */
/* 撒了一地的骨头（StashYu 尾巴一甩倒出来的）：落在哪儿 */
var W_SPILL=[[70,600,24,20],[96,612,22,-30],[150,606,26,12],[176,598,20,-50],[118,624,24,60]];
DRAW.waipo=function(lt){
  var t=lt; TD.lit=1;
  /* 镜头 */
  if(t<12.4) camAtK(t,[[0,190,548,1.3],[2.4,214,556,1.42],[12.4,214,556,1.42]],180,440);
  else if(t<15) camAtK(t,[[12.4,214,556,1.42],[13.4,184,548,1.24],[15,184,548,1.24]],180,440);
  else if(t<21.4) camAtK(t,[[15,184,548,1.24],[16.4,150,560,1.5],[21.4,140,562,1.5]],180,440);
  else if(t<28.6) camAtK(t,[[21.4,140,562,1.5],[22.4,112,574,1.8],[28.6,112,574,1.8]],180,440);
  else camAtK(t,[[28.6,112,574,1.8],[29.4,184,420,1],[32,184,420,1]],180,360);

  var P=H6(), O=O6(); O.fox.flip=true; O.hei.bl=1;
  P.cl=[188,512]; P.fen=[214,500]; O.fen.rot=-70;
  /* FetchMo：倒退着从雪墙里拔出来 */
  var stuck=t<1.6;
  if(t<3) P.cat=route(t,[[0,86,458],[1.6,86,458],[3,58,560,'w']]);
  if(t<3) O.cat.flip=t>=1.6?false:false;
  /* 小紫：顶着书蹦到正中，书页翻开（那一页画着一座小房子）；讲完，头顶也冒出一面小黄旗 */
  P.zi=route(t,[[0,248,556],[1.6,212,566,'h',16],[32,212,566]]);
  var bookOpen=t>=2.2;
  O.zi.prop=function(x,cy){ if(!(t>=29.4)) bookOnW(x,cy-17,1.1,bookOpen,1); };
  if(inR(t,2.6,12.2)) P.zi[1]+=hopEvery(t,2.6,3.2,.36,5);
  /* 「有道理。」——齐齐一哆嗦 */
  if(inR(t,12.6,13.6)) SIX.forEach(function(k){ P[k]=P[k].slice(); P[k][0]+=shiver(t,12.6,1); });
  /* 外婆的睡帽：洞顶掉下来，「啪」扣在 StashYu 头上 */
  var capOn=t>=17.4;
  /* StashYu：尾巴里的骨头一慌全倒出来，尾巴瘪回本体 */
  var spilled=t>=29.2;
  O.fox.fat=spilled?0:2; O.fox.fill={k:'K',n:2};
  if(inR(t,29,29.6)) O.fox.rows=FOX_OUT;
  if(inR(t,21.4,29)) O.fox.eyes=inR(t,25.2,28.4)?'squeeze':'glanceL';
  if(t>=29.2) O.fox.eyes='blank';
  /* 两个红斗篷：洞口一左一右踩拍子 → 脚离地飘起来，转着圈飘到 StashYu 两边（从 Clawd 壳上踩过去） */
  var h1, h2, fl1=0, fl2=0;
  if(t<18.4){ h1=[150,470]; h2=[250,472]; }
  else {
    h1=route(t,[[18.4,150,470],[21,40,592,'w'],[32,40,592]]);
    h2=route(t,[[18.4,250,472],[19.6,190,474,'w'],[20.4,170,560,'h',40],[21,166,574,'w'],[32,166,574]]);
    fl1=t<21?12+((Math.floor(t/TAPB)%2)?3:0):0; fl2=t<21?12+((Math.floor(t/TAPB)%2)?0:3):0;
  }
  var h2snip=inR(t,28.6,31)?tapSnip(t,28.6):0;
  /* Clawd：横着身子想挡，红斗篷直接从它壳上踩过去 */
  if(inR(t,18.4,21.4)){ P.cl=route(t,[[18.4,188,512],[19.4,170,540,'w'],[21.4,170,540]]); O.cl.la=-14; O.cl.ra=-14; if(inR(t,20.2,20.6)) sqO(O.cl,[1.06,.88]); }
  else if(t>=21.4) P.cl=[170,540];
  /* 小粉：听着踢踏，管不住地跟着晃；大家一看它，赶紧定住 */
  if(inR(t,18.4,21.2)) O.fen.rot=-70+((Math.floor(t/TAPB)%2)?14:-14);
  /* FetchMo：看见满地骨头，老毛病犯了，叼一根回 StashYu 脚边 */
  var carry=null;
  if(t>=29.6){ P.cat=route(t,[[29.6,58,560],[30.6,84,604,'w'],[31.4,104,590,'w'],[32,104,590]]); if(t>=30.6) carry=true; }

  denBack(t,{storm:1,bones:BONES.filter(function(b,i){ return i!==0&&i!==4&&i!==6; }).map(function(b){ return [b[0],b[1],b[2],b[3],1]; }).concat([[SKULL[0],SKULL[1],1,0,1,'skull']])});
  snowWallW(t,1,1,{});
  inWallW(t,{cloth:1,tied:1});
  /* 撒出来的骨头 */
  if(spilled) W_SPILL.forEach(function(b,i){ if(carry&&i===0) return; var p=flyTo(t,29.2,.5,foxTip(P.fox[0],P.fox[1],O.fox),[b[0],b[1]],20); boneW(p[0],p[1],b[2],b[3]+(t<29.7?(t-29.2)*400:0),1); });

  if(h1||h2) lookAll(t,P,h1[0],h1[1]-30,O);
  var ex=[];
  ex.push([h1[1],function(){ hoodW(t,h1[0],h1[1]-fl1,1,{step:tapStep(t),snip:0,flip:t>=21}); }]);
  ex.push([h2[1],function(){ hoodW(t,h2[0],h2[1]-fl2,1,{step:1-tapStep(t),snip:h2snip,flip:t>=21?true:false}); }]);
  stage(t,P,O,ex);
  hurtsW(P,O,1);
  zzzW(t,P,O,'hei');
  if(stuck) stuckSnowW(t,P.cat[0]+18,P.cat[1]-26,1);
  if(carry) catMouthBone(t,P,O);
  /* 睡帽 */
  if(t>=16.8){ if(!capOn){ var hd=momoX0(FOX,P.fox[0],cellOf(O.fox),O.fox); var cy=lerp(60,P.fox[1]-40,stepP(t,16.8,.6,6)); inLocal(P.fox[0]-6,cy,1,false,0,function(c){ c.fillStyle='#FBF8F2'; c.beginPath(); c.arc(0,0,17,Math.PI,0); c.closePath(); c.fill(); }); }
    else nightcapW(P.fox,O.fox,1,inR(t,17.4,17.8)?-8:0); }
  if(inR(t,17.4,17.9)) spark(t,17.4,P.fox[0]-10,P.fox[1]-56,'#FFFFFF',6);
  /* 小紫头顶的小黄旗：讲完冒出来；29.4 秒被剪成一串纸雪花，撒下来，落在小黑头上 */
  var zc=fcy('zi',P,O);
  if(inR(t,12.2,29.4)) headFlagW(t,P.zi[0]-4,zc-17-(bookOpen?8:5),1,1,stepP(t,12.2,.3,4));
  if(inR(t,29.4,29.8)) snipFx(t,29.4,P.zi[0]+2,zc-36);
  bitsFall(t,29.4,P.zi[0]+60,zc-40,16,['#FFFFFF','#F6F0D8','#FFFFFF'],90,1,2.6);

  stalW();
  var sw=t>=28.8?((Math.floor(t/.16)%2)?20:-20):((Math.floor(t/.5)%2)?5:-5);
  bluebirdW(t,BIRD_HANG[0],BIRD_HANG[1]+14,1.3,{upside:true,look:sw,flap:t>=28.8?Math.floor(t/.1)%2:0});

  /* 话泡 */
  sayP('w_z1',lt,P.zi[0]+6,zc-56,[P.zi[0],zc-30]);
  sayP('w_z2',lt,P.zi[0]+6,zc-56,[P.zi[0],zc-30]);
  sayP('w_z3',lt,P.zi[0]+6,zc-56,[P.zi[0],zc-30]);
  sayP('w_r1',lt,h1[0]+52,h1[1]-100,[h1[0]+6,h1[1]-70],{maxW:118});
  sayP('w_s1',lt,P.fox[0]+30,P.fox[1]-78,[P.fox[0]+10,P.fox[1]-56],{maxW:120});
  sayP('w_b1',lt,236,212,[284,168]);
  starDrop(t,15.8,1.1,P.fox[0],P.fox[1]-44,false);
};
/* FetchMo 嘴里叼着一根骨头 */
function catMouthBone(t,P,O){ var m=catMouth(P.cat[0],P.cat[1],O.cat); boneW(m[0]+4,m[1]+2,18,0,1); }
