/* ======== 第五场 · 没人发现（38 秒）：红斗篷走向睡觉的小黑，踢踏一停，小黑醒了：我刚才逃出去了，又机智地折回来了，没人发现。
   「精彩！出事了！收工！」红斗篷塌成空斗篷，雪化了。小紫：可它一直在睡觉……「所以没人发现嘛。」 ======== */
/* StashYu 尾巴里收空斗篷用的深红 */
FOX.pal.R='#B3122E';
/* 五个红斗篷：从 Clawd 身上跳下来（几秒），排到小黑跟前（站哪儿），几秒塌成空斗篷 */
var M_FIVE=[
  {from:[24,99], jump:3.6, stand:[214,566], fall:27.0},
  {from:[212,99], jump:3.9, stand:[238,570], fall:27.3},
  {from:[56,50], jump:4.2, stand:[262,566], fall:27.6},
  {from:[118,50], jump:4.5, stand:[286,570], fall:27.9},
  {from:[180,50], jump:4.8, stand:[300,538], fall:28.2}
];
/* 空斗篷收进尾巴：几秒飞 */
var M_STASH=[30.0,30.6,31.2,31.8,32.4];
/* 一颗 ✦ 从兜帽里飘出来，一格一格飞回上头那条 */
function starRise(t,t0,wx,wy){
  var u=(t-t0)/1.2; if(u<0||u>1) return;
  var fr=w2s(wx,wy), to=[60,36], p=[lerp(fr[0],to[0],Math.floor(u*10)/10),lerp(fr[1],to[1],Math.floor(u*10)/10)-Math.sin(Math.floor(u*10)/10*Math.PI)*30];
  screen(function(){ glowAt(p[0],p[1],14,'#FFE7A8',.6); star4(p[0],p[1],5,'#FFF4C8',1); });
}
DRAW.mei=function(lt){
  var t=lt; TD.lit=1;
  /* 镜头 */
  if(t<6) camAtK(t,[[0,204,496,1.75],[1.4,204,496,1.75],[4,236,530,1.35],[6,262,540,1.4]],180,430);
  else if(t<9) camAtK(t,[[6,262,540,1.4],[9,300,548,1.75]],180,440);
  else if(t<18.2) camAtK(t,[[9,300,548,1.75],[9.6,318,548,2.3],[18.2,318,548,2.3]],180,430);
  else if(t<21) camAtK(t,[[18.2,318,548,2.3],[19,210,430,1.02],[21,210,430,1.02]],180,330);
  else if(t<29.6) camAtK(t,[[21,210,430,1.02],[22.4,206,470,1.15],[29.6,206,470,1.15]],180,360);
  else if(t<35.2) camAtK(t,[[29.6,206,470,1.15],[30.6,170,528,1.4],[35.2,170,528,1.4]],180,430);
  else camAtK(t,[[35.2,170,528,1.4],[36.6,262,548,1.5],[38,262,548,1.5]],180,430);

  var P=H6(), O=O6(); O.fox.flip=true;
  P.cl=[190,528];
  /* 小粉、小紫：红斗篷一跳下来，赶紧滚到左后头躲着 */
  P.fen=route(t,[[0,300,576],[.8,300,576],[2.6,110,522,'w'],[35.4,110,522]]); O.fen.rot=t<2.6?(Math.floor(t/.1)%4)*90:-60;
  P.zi=route(t,[[0,300,552],[1,300,552],[2.8,150,502,'w'],[38,150,502]]); O.zi.prop=function(x,cy){ bookOnW(x,cy-17,1,false,1); };
  var tapping=t<6.6, frozen=inR(t,18,24);
  /* 小黑：踢踏一停，醒了，缝慢慢睁开；说完三句，缝又合上 */
  O.hei.bl=t<7.2?1:t<8.6?1-stepP(t,7.2,1.4,6):t<36?0:stepP(t,36,.8,4);
  if(inR(t,9,18)){ var talk=[9,12.2,15.2].some(function(x){ return inR(t,x,x+.4); }); if(talk) sqO(O.hei,[1.04,.96]); }
  /* 大家一齐转头看小黑 */
  if(inR(t,18,29.4)) lookAll(t,P,P.hei[0],P.hei[1]-20,O);
  /* Clawd：眼罩、耳罩一直戴着；「收工」以后把眼罩推上去，看看一地空斗篷，看看小黑，钳子慢慢放下 */
  var blindUp=stepP(t,28,.5,4), gear=t<28.8;
  if(t<28){ O.cl.eyes='bar'; }
  if(inR(t,28.8,31)){ O.cl.eyes='left'; O.cl.la=-20+stepP(t,29,1.6,6)*20; O.cl.ra=-20+stepP(t,29,1.6,6)*20; }
  if(inR(t,31,33)) O.cl.eyes='right';
  /* 小粉：最后滚过去贴着小黑，心化了 */
  if(t>=35.4){ P.fen=route(t,[[35.4,110,522],[36.6,300,570,'w'],[38,300,570]]); O.fen.rot=t<36.6?(Math.floor(t/.1)%4)*90:40; if(t>=36.6) sqO(O.fen,[.92,1.04]); }
  /* 小紫：小声问 */
  if(inR(t,29.6,32.4)) O.zi.rot=20;
  /* StashYu：把五件空斗篷一件件收进尾巴，尾巴鼓成一大团红的 */
  var got=0; M_STASH.forEach(function(x){ if(t>=x+.5) got++; });
  O.fox.fat=got>=4?3:got>=2?2:got>=1?1:0; O.fox.fill={k:'R',k2:'R',k3:'M',n:2};
  if(got>0&&t<33.6) O.fox.rows=cyc(t,30.5,FOX_TAPTWO);
  /* FetchMo：扑住一件空斗篷，裹在里面打滚；被 StashYu 抽走，露出来，呆眼 */
  var catWrapped=inR(t,30.2,32.4);
  if(inR(t,29.6,30.2)) P.cat=arcP(t,29.6,.6,[58,560],[120,544],20,6);
  else if(t>=30.2) P.cat=[120,544];
  if(t>=32.4&&t<35) O.cat.eyes='blank';

  denBack(t,{storm:t<28?1:0,day:clamp((t-27.6)/1.6)*.55,bones:BONES.filter(function(b,i){ return i!==0&&i!==4&&i!==6; }).map(function(b){ return [b[0],b[1],b[2],b[3],1]; }).concat([[SKULL[0],SKULL[1],1,0,1,'skull']]).concat(W_SPILL.slice(1).map(function(b){ return [b[0],b[1],b[2],b[3],1]; }))});
  /* 雪墙从上往下化开，天光灌进来 */
  snowWallW(t,1,1,{melt:clamp((t-27.8)/1.6)});
  inWallW(t,{cloth:1,tied:1});
  if(t>=27.8) glowAt(182,440,lerp(0,160,clamp((t-27.8)/1.6)),'#FFE2B0',.35);

  /* 红斗篷：跳下来 → 排成一列「哒、哒、哒」走向小黑 → 举剪刀 → 踢踏一停 → 定住 → 一个接一个塌成空斗篷 */
  var ex=[], cloaks=[];
  M_FIVE.forEach(function(f,i){
    var spot=clP(P,O,f.from[0],f.from[1]), pos, s=.7, st=tapping?((i%2)?1-tapStep(t):tapStep(t)):1;
    if(t<f.jump) pos=spot;
    else if(t<f.jump+.4){ pos=arcP(t,f.jump,.4,spot,[spot[0]+(i<2?(i?24:-24):0),556+(i%2)*6],30,5); s=lerp(.7,1,stepP(t,f.jump,.4,4)); }
    else { s=1; pos=walkTo(t,f.jump+.4,6.0-(f.jump+.4)+.0001,[spot[0]+(i<2?(i?24:-24):0),556+(i%2)*6],f.stand); }
    if(t>=f.fall){ cloaks.push([f,pos]); return; }
    var o={step:st,snip:inR(t,6.2,27)?1:(tapping?tapSnip(t):0),flip:false,eyes:frozen&&i===2?'q':'dot'};
    if(t<f.jump) ex.push([999,function(){ hoodW(t,pos[0],pos[1],s,o); }]);
    else ex.push([pos[1],function(){ hoodW(t,pos[0],pos[1],s,o); }]);
  });
  /* 空斗篷：没收进尾巴的还躺在地上；收的那一件飞进尾巴 */
  cloaks.forEach(function(c,i){
    var f=c[0], pos=c[1], k=M_FIVE.indexOf(f), st=M_STASH[k];
    if(t>=st+.5) return;
    if(t>=st){ var tip=foxTip(P.fox[0],P.fox[1],O.fox), p=flyTo(t,st,.5,pos,tip,30); ex.push([999,function(){ emptyCloakW(p[0],p[1],.7,1); }]); return; }
    if(k===0&&catWrapped) return;
    ex.push([pos[1]-1,function(){ emptyCloakW(pos[0],pos[1],1,1); if(t<f.fall+.5) puffW(t,f.fall,pos[0],pos[1]-24,1,'#E9E2F2'); }]);
  });
  /* 剪刀掉在地上 */
  if(t>=27) ex.push([590,function(){ M_FIVE.forEach(function(f,i){ if(t<f.fall) return; scissorsW(f.stand[0]+14,f.stand[1]+4,i*40-30,.2,.7,1); }); }]);
  stage(t,P,O,ex);
  if(catWrapped) ex.length=0;
  /* FetchMo 裹在空斗篷里 */
  if(catWrapped){ var roll=(Math.floor(t/.2)%2); poly([P.cat[0]-34,P.cat[1], P.cat[0]-24,P.cat[1]-36+roll*3, P.cat[0]+22,P.cat[1]-40, P.cat[0]+36,P.cat[1]],HOOD); dot(P.cat[0]+18,P.cat[1]-30,9,HOOD); }
  /* 受伤的那些：「收工」以后啵地弹飞 */
  var ha=t<28.8?1:0; hurtsW(P,O,ha);
  if(inR(t,28.8,29.3)){ spark(t,28.8,P.cl[0]-40,P.cl[1]-30,'#FFFFFF',5); spark(t,28.8,P.fen[0]-8,P.fen[1]-30,'#FFFFFF',5); }
  if(gear){ clBlindW(P,O,1,blindUp); clMuffW(P,O,1); }
  if(inR(t,28.8,29.3)) spark(t,28.8,P.cl[0],P.cl[1]-50,'#FFFFFF',6);
  if(t<7.2||t>=36) zzzW(t,P,O,'hei');
  if(t>=36.6) heartPopAt(t,36.6,P.fen[0]+4,P.fen[1]-46,1,1.2);
  /* 兜帽里飘出来的 ✦ */
  M_FIVE.forEach(function(f){ starRise(t,f.fall+.1,f.stand[0],f.stand[1]-40); });

  /* 小黑说话：推近小黑，背景压暗，只留它一颗圆 */
  if(inR(t,8.6,18.4)){ var dk=Math.min(clamp((t-8.6)/.5),clamp((18.4-t)/.4)); nightVeil(.62*dk,[[P.hei[0],P.hei[1]-24,70,1]]); }

  stalW();
  /* 青鸟：嘴「啪嗒」张开，从钟乳石上掉下来，摔在地上 */
  if(t<18.4) bluebirdW(t,BIRD_HANG[0],BIRD_HANG[1]+14,1.3,{upside:true,look:(Math.floor(t/.5)%2)?5:-5});
  else { var bp=t<19.2?[BIRD_HANG[0],lerp(BIRD_HANG[1]+14,470,stepP(t,18.4,.8,6))]:[300,470]; bluebirdW(t,bp[0]+6,bp[1],1.3,{upside:t<19.2,look:t<19.2?(Math.floor(t/.08)%2)*40:90,eye:t>=19.2&&t<24?'roll':'dot'}); if(inR(t,19.2,19.7)) dust(t,19.2,bp[0],bp[1]+10,'#C9C2D6'); }

  /* 话泡 */
  var hc=fcy('hei',P,O);
  sayP('m_h1',lt,P.hei[0]-34,hc-44,[P.hei[0]-6,hc-20],{maxW:110});
  sayP('m_h2',lt,P.hei[0]-34,hc-44,[P.hei[0]-6,hc-20],{maxW:110});
  sayP('m_h3',lt,P.hei[0]-34,hc-44,[P.hei[0]-6,hc-20],{maxW:110});
  var zc=fcy('zi',P,O);
  sayP('m_z1',lt,P.zi[0]+34,zc-46,[P.zi[0]+8,zc-20],{size:9.5,maxW:110});
};
/* 「精彩！」起上头那条变暖金：render.js 的 gmWarm 管 */
