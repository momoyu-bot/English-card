/* ======== 第一场 · 封山（28 秒）：暴雪封山，六只挤在狼窝里；Clawd 立了一面旗，洞顶倒挂下来一只青鸟 ======== */
/* StashYu 收进尾巴的三根骨头：BONES 里的第几根、几秒起飞 */
var F_PICK=[[0,7.3],[4,8.3],[6,9.3]];
DRAW.feng=function(lt){
  var t=lt; TD.lit=1;
  /* 镜头：先看全景 → 从左往右扫过六只 → 推近 Clawd → 上摇到洞顶的钟乳石 */
  if(t<7) flat();
  else if(t<11) camAtK(t,[[7,96,548,1.55],[8,96,548,1.55],[10.6,292,548,1.55],[11,292,548,1.55]],180,430);
  else if(t<14.4) camAtK(t,[[11,292,548,1.55],[13,190,540,1.3],[14.4,190,540,1.3]],180,440);
  else if(t<21.4) camAtK(t,[[14.4,190,540,1.3],[15.6,190,512,1.75],[21.4,190,512,1.75]],180,440);
  else camAtK(t,[[21.4,190,512,1.75],[22.8,252,250,1.4],[28,252,250,1.4]],180,330);

  /* 骨头：三根一根一根飞进 StashYu 的尾巴 */
  var P=H6(); P.cl=[188,506];
  var O=O6(); O.fox.flip=true;
  var got=0, flying=[], list=[];
  BONES.forEach(function(b,i){ var pk=null; F_PICK.forEach(function(q){ if(q[0]===i) pk=q; });
    if(pk&&t>=pk[1]){ if(t<pk[1]+.6) flying.push([b,pk[1]]); else got++; return; }
    list.push([b[0],b[1],b[2],b[3],1]); });
  list.push([SKULL[0],SKULL[1],1,0,1,'skull']);
  O.fox.fat=got>=3?2:got>=1?1:0; O.fox.fill={k:'K',n:2};
  if(inR(t,7.3,10)) O.fox.rows=cyc(t,7.3,FOX_TAPTWO);

  denBack(t,{storm:1,bones:list});
  /* 雪墙：「暴雪封山。」那颗 ✦ 落上去，又厚一层 */
  var lvl=t<4.6?.9:1;
  snowWallW(t,lvl,1,{});
  if(inR(t,4.6,5.1)) spark(t,4.6,182,300,'#FFFFFF',7);
  /* 洞口往里飘的雪粒 */
  var fl=memo('f_flakes',function(){ var r=rng(17), L=[]; for(var i=0;i<18;i++) L.push([110+r()*150,r()*90,.6+r()*.8,r()*6]); return L; });
  dots(fl.map(function(f){ var u=((t*.5*f[2]+f[3]/6)%1); return [f[0]+u*60*(f[0]<182?-1:1)*.6,436+u*100+f[1]*.2,1.4]; }),'#FFFFFF',.75);

  /* 六只各忙各的 */
  /* FetchMo：盯着雪粒，尾巴尖抖，扑一下，抬爪——化了 */
  if(inR(t,6.6,8.8)) O.cat.rows=cyc(t,6.6,CAT_TWITCH);
  if(inR(t,8.8,9.4)){ P.cat=arcP(t,8.8,.6,[58,560],[80,556],14,6); O.cat.stretch=1; }
  else if(t>=9.4) P.cat=[80,556];
  if(inR(t,9.6,11.4)) O.cat.eyes='blank';
  /* Clawd：两只钳子一上一下卡着雪墙量 */
  if(inR(t,6.6,11.6)){ var m=Math.floor((t-6.6)/.5)%2; O.cl.la=m?-38:-6; O.cl.ra=m?-6:-38; O.cl.eyes='up'; }
  /* 小紫：头顶摊着书，蹦一下翻一页 */
  P.zi[1]+=hopEvery(t,6.8,1.6,.36,7);
  var page=Math.floor(Math.max(0,t-6.8)/1.6)%2;
  O.zi.prop=function(x,cy){ bookOnW(x,cy-17,1,page===1,1); };
  /* 小粉：冷得直抖，挤在小紫和小黑中间，被挤扁一点 */
  P.fen[0]+=((Math.floor(t/.07)%2)?.8:-.8); O.fen.sx=.94; O.fen.sy=1.04;
  /* 小黑：睡着 */
  O.hei.bl=1;
  /* Clawd 讲完那两句，壳顶冒出一面小黄旗；青鸟一来，大家往上看 */
  if(t>=21.8){ O.cl.eyes=blinkOn(t,5.1,2.6)?'shut':'up'; O.zi.rot=-40; O.fen.rot=-50; O.cat.eyes='glanceU'; O.fox.eyes='glanceU'; }

  stage(t,P,O);
  hurtsW(P,O,1);
  zzzW(t,P,O,'hei');
  flying.forEach(function(f){ var b=f[0], tip=foxTip(P.fox[0],P.fox[1],O.fox), p=flyTo(t,f[1],.6,[b[0],b[1]],tip,26); boneW(p[0],p[1],b[2]*.8,b[3]+(t-f[1])*300,1); });
  if(t>=20.6) clFlagW(t,P,O,1.2,1,stepP(t,20.6,.3,4));
  if(inR(t,20.6,21.1)) spark(t,20.6,clP(P,O,118,50)[0],clP(P,O,118,50)[1]-10,'#FFE36A',6);
  if(inR(t,9.4,10)) spark(t,9.4,P.cat[0]+20,P.cat[1]-30,'#FFFFFF',5);

  /* 洞顶：最长那根钟乳石，青鸟「唰」地倒挂下来，眼睛一亮，荡两下 */
  stalW();
  if(t>=21.6){
    var by=lerp(40,BIRD_HANG[1]+14,stepP(t,21.6,.3,4)), sw=t>23.6?((Math.floor(t/.42)%2)?9:-9):0;
    bluebirdW(t,BIRD_HANG[0],by,1.3,{upside:true,look:sw,flap:inR(t,21.6,22.2)?Math.floor(t/.08)%2:0});
    if(inR(t,22.2,22.7)) spark(t,22.2,BIRD_HANG[0]-6,by+8,'#FFF4C8',5);
  }

  /* 话泡 */
  var cTop=clP(P,O,118,50);
  sayP('f_c1',lt,cTop[0],cTop[1]-34,[cTop[0],cTop[1]-6]);
  sayP('f_c2',lt,cTop[0],cTop[1]-34,[cTop[0],cTop[1]-6]);
  sayP('f_b1',lt,236,212,[284,168],{maxW:120});

  /* ✦：「暴雪封山。」落到雪墙上 */
  starDrop(t,3.6,1,182,300,false);

  /* 片名：压在狼窝上，淡出 */
  if(t<3.4){
    var ta=t<2.6?1:clamp((3.4-t)/.8);
    veilAll('#120E18',.62*ta);
    screen(function(){
      wt('有道理',180,292,{size:44,wt:700,c:'#FFF4E2',al:'center',bl:'middle',a:ta,fam:SERIF});
      wt('又叫：小红帽',180,342,{size:15,wt:500,c:'#F2A65A',al:'center',bl:'middle',a:ta,fam:SERIF});
    });
  }
};
