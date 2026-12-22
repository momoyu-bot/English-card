/* ===================== 一 · 没有门 =====================
   小紫进来以前，外头这一段都是正的；进了屋，只有它是正的 */
/* 镜头的关键帧：[[秒, x, y, 倍数, 落在画面哪一行], …] */
function shotK(t,L){
  var a=L[0], b=L[0], i, u=0; for(i=1;i<L.length;i++){ if(t<L[i][0]){ a=L[i-1]; b=L[i]; u=smooth((t-a[0])/(b[0]-a[0])); break; } a=b=L[i]; }
  if(t<=L[0][0]){ a=b=L[0]; u=0; }
  shot(lerp(a[1],b[1],u),lerp(a[2],b[2],u),a[3]*Math.pow(b[3]/a[3],u),lerp(a[4]===undefined?320:a[4],b[4]===undefined?320:b[4],u));
}
/* 小紫戴着礼帽、拖着箱子（没歪） */
function ziTrav(t,p,o,q){ q=q||{}; if(q.box!==0) suitcase(p[0]-(q.bx===undefined?26:q.bx),p[1]+(q.by||0),1,q.brot||0,q.ba); act(t,'zi',p,o); if(q.hat!==0) topHat(p[0]+(o.sk?0:0),p[1]-FRF*(o.sy||1),FRF*(q.hs||1),{ring:TD.lit?RING:null,sn:q.sn,rot:q.hrot||0,dx:q.hx||0,dy:q.hy||0}); }
/* 屋里那三位平常坐的地方，和平常歪成什么样 */
var SEAT={fox:[92,522],hei:[222,506],cat:[302,526]}, LEAN={fox:.24,hei:.27,cat:.24};
function trio(o){ o=o||{}; return {fox:{sk:LEAN.fox,fat:o.fat===undefined?2:o.fat,fill:{k:'Y',k2:'W',k3:'P',k4:'U',n:4}},hei:{sk:LEAN.hei,bl:o.tired===undefined?.32:o.tired},cat:{sk:LEAN.cat},zi:{},fen:{},cl:{}}; }
/* 眨眼归眨眼：小黑二十年没睡，平常就眯着 */
function tiredBl(t){ return blinkOn(t,4.7,1.2)?1:.34; }

DRAW.men=function(lt){
  var t=lt, p, o, i, u;
  if(t<8.7){
    /* 山脚下：风推着小紫往上走 */
    TD.lit=1;
    var L=[[0,-880],[1.1,-836],[1.7,-836],[2.6,-792],[3.3,-792],[4.2,-742],[4.9,-742],[5.8,-690],[6.2,-690],[7,-650]];
    var x=-880; for(i=1;i<L.length;i++){ if(t<L[i][0]){ u=stepP(t,L[i-1][0],L[i][0]-L[i-1][0],8); x=lerp(L[i-1][1],L[i][1],u); break; } x=L[i][1]; }
    var mv=0; for(i=1;i<L.length;i++) if(t>=L[i-1][0]&&t<L[i][0]&&L[i][1]!==L[i-1][1]) mv=1;
    var g4=inR(t,4.25,5.2), f=hillG(x), hop=mv?hopEvery(t,0,.3,.3,5):0;
    camAt(x+34,f-70,180,330,1.28); if(t>7.2){ var pu=smooth((t-7.2)/1.5); camAt(lerp(x+34,-560,pu),lerp(f-70,hillG(-560)-150,pu),180,330,lerp(1.28,1.02,pu)); }
    sceneW(t,'storm',null,{wd:g4?1.7:1.05});
    signpost(-590,hillG(-590)+2,'#E3EAF6');
    p=[x,f+hop]; o={rot:t<6.1?(g4?LOOK.upR+10:20):-24}; if(g4){ o.sk=.1; }
    var hatUp=g4?-Math.abs(Math.sin((t-4.25)/.95*Math.PI))*13:0;
    ziTrav(t,p,o,{sn:1,hy:hatUp,hx:g4?-hatUp*.5:0,hrot:g4?14:(mv?(Math.floor(t*6)%2?3:-3):0),by:mv?hopEvery(t,.12,.3,.3,4):0,brot:mv?(Math.floor(t*7)%2?5:-4):0});
    if(g4) gustFx(t,4.2,1,{a:.6,n:12,c:'#DCE6F8'});
    markOver(t,'zi',{zi:[p[0],p[1]-22]},{zi:o},'!',6.25,1.2);
    stormSnow(t,{n:170,sp:g4?1.5:1});
    driftChar(t,2.2,'可',86,150,26);
    return;
  }
  if(t<17.05){
    /* 往上摇：树、栅栏都往一边歪；房子也歪 */
    shotK(t,[[8.7,-470,470,.86,350],[11.4,-190,400,.6,360],[12.3,180,338,.47,372],[17,180,338,.47,372]]);
    TD.lit=1;
    var k3=(t-14.1)/.93, lap=Math.floor(k3), fr=k3-lap, zx=-190, zf=500, hid=false;
    if(k3>=0&&lap<3){ if(fr<.56){ zx=lerp(-210,585,stepP(fr,0,.56,9)); } else hid=true; } else if(k3>=3){ zx=lerp(-210,150,stepP(t,16.89,.3,4)); } else if(t>12.4) zx=lerp(-330,-210,stepP(t,12.6,1.2,9)); else hid=true;
    var ho={lit:.0,e:'bar'}, look=0; if(t>13&&k3<0) look=-4; if(k3>=0&&k3<3) look=fr<.56?lerp(-5,5,fr/.56):(fr<.78?5:-5); if(k3>=3) look=-1; ho.lx=Math.round(look); ho.ly=k3>=0?3:(t>13?2:0); if(inR(t,13.05,13.2)||inR(t,16.7,16.84)) ho.e='shut';
    sceneW(t,'storm',ho,{wd:1.1,back:function(){ if(hid&&k3>=0&&k3<3){} }});
    fenceW(hillG,-352,4,1.15,'#4A3B40','#DCE5F2');
    if(!hid){ p=[zx,hillG(zx)+hopEvery(t,0,.24,.24,7)]; o={r:FRF*1.25,rot:k3>=3?-30:LOOK.right-20}; act(t,'zi',p,o); topHat(p[0],p[1]-FRF*1.25,FRF*1.25,{ring:RING,sn:1}); if(k3<0) suitcase(p[0]-34,p[1],1.2); }
    if(k3>=0&&k3<3&&fr<.56) speedLines(zx,hillG(zx)-20,1,0,46,.5,'#DCE6F8',3);
    stormSnow(t,{n:170});
    return;
  }
  if(t<22.75){
    /* 正脸：两扇窗当中，光光的一堵墙 */
    shotK(t,[[17.05,180,372,.98,330],[19,180,366,.98,330],[19.9,180,330,.9,330],[22.7,180,322,.9,330]]);
    TD.lit=1; var kn=inR(t,17.5,18.6), px=kn?(Math.floor((t-17.5)/.18)%2?172:178):180;
    var ey=t<19.2?'bar':(blinkOn(t-19.2,1.7,-.5)?'shut':'bar');
    sceneW(t,'storm',{e:ey,lx:0,ly:t>19.4?6:2,lit:.0},{wd:1});
    p=[px,500+(t<17.4?0:t>18.7?0:0)]; o={rot:t<18.7?-20:-34};
    if(t>19.35&&t<19.8) p[1]+=hopY(t,19.35,.4,12,6);
    ziTrav(t,p,o,{sn:1,bx:40});
    if(kn) dust(t,17.5+Math.floor((t-17.5)/.36)*.36,186,470,'#E9B79C');
    markOver(t,'zi',{zi:[p[0]+4,p[1]-20]},{zi:o},'q',18.7,1.1);
    stormSnow(t,{n:120,a:.8});
    return;
  }
  if(t<25.15){
    /* 房子那一声：憋足了气往上一抻，帽子没了 */
    var a0=cT('a_hu'), v=t-a0, sq=v<0?0:v<.22?-1:v<1.7?1:0, jit=v>.22&&v<1.7?((Math.floor(t*22)%2)?1.6:-1.6):0;
    shot(268+jit,300,.455,400); TD.lit=1;
    var ho2={e:v>-.1&&v<1.8?'squeeze':'bar',sx:sq<0?1.05:sq>0?.965:1,sy:sq<0?.93:sq>0?1.06:1,lit:0,ly:4};
    sceneW(t,'storm',ho2,{wd:v>0?1.7:1.1});
    p=[180,500]; o={r:FRF*1.25,rot:-26,sk:v>.2?.22:0}; act(t,'zi',p,o); suitcase(226,500,1.2);
    var hu=v-.3, hx=hu<0?0:hu*hu*330+hu*110, hy=hu<0?0:-hu*150+hu*hu*60; if(hx<700) topHat(180+hx,500-FRF*1.25+hy,FRF*1.25,{ring:RING,sn:hu<0,rot:hu>0?hu*420:0});
    var c0=chimW(180,500,ho2); huW(t,a0+.12,cE('a_hu')+.35,c0[0]+70,c0[1]-60,{sz:200,to:[190,-120],c2:'#56628E'});
    stormSnow(t,{n:200,sp:v>0?1.7:1});
    return;
  }
  if(t<28.45){
    /* 左边那扇窗开了，一条尾巴招了招；挤进去 */
    shotK(t,[[25.15,-40,330,1.42,330],[28.4,-26,322,1.52,330]]); TD.lit=1;
    var op=t>25.35, shut=t>27.95;
    sceneW(t,'storm',{eL:op&&!shut?'open':'bar',eR:'bar',lit:op?1:0,noGlow:false},{wd:1});
    var wp=hp(180,500,{},74,96);
    if(op&&!shut&&t>25.7&&t<27.5) clipWin(180,500,{},function(){ act(t,'fox',[wp[0]-3,wp[1]+10],{cw:1.55,sk:.1,eyes:t>26.6?'happy':'normal',rows:cyc(t,25.7,FOX_WAG),outA:0}); });
    /* 小紫：跳上钳子，再一头扎进窗 */
    var cy=323, P0=[-190,500], P1=[-122,cy], P2=[wp[0],wp[1]-6];
    if(t<27.98){ o={rot:16}; p=t<26.15?[-190,500]:t<26.6?arcP(t,26.15,.42,P0,P1,54,8):t<27.1?P1:arcP(t,27.1,.34,P1,P2,20,6);
      var sqz=clamp((t-27.42)/.14); if(t>=27.42){ o.sx=1-.52*sqz; o.sy=1+.5*sqz; o.rot=8; var out=clamp((t-27.66)/.28); p=[P2[0]+out*10,P2[1]+out*0]; o.alpha=1-out; }
      if(inR(t,26.55,27.1)) sqO(o,landSq(t,26.58));
      act(t,'zi',p,o); if(t<27.05) suitcase(p[0]-24,p[1],1,0); }
    if(t>27.66) poofW(t,27.68,P2[0],P2[1]-14,.9,'#FFE9C0');
    stormSnow(t,{n:130,a:.85});
    return;
  }
  /* 屋里 */
  shotK(t,[[28.45,180,330,1.02,330],[31.6,180,330,1.02,330],[32.6,176,400,1.18,372],[34,176,400,1.18,372],[34.3,180,330,1.02,330],[41.4,180,336,1.06,330]]);
  TD.lit=1;
  var h0=cT('a_hu2'), hw=clamp((t-h0)/.12)*clamp((cE('a_hu2')-.25-t)/.3), sL2=t<h0?1:t<h0+.3?.42:t<35.15?.42:1, sR2=sL2;
  var P={fox:SEAT.fox.slice(),hei:SEAT.hei.slice(),cat:SEAT.cat.slice(),zi:[170,556]}, O=trio();
  O.hei.bl=tiredBl(t);
  /* 小紫从窗里滚下来 */
  if(t<29.75){ P.zi=t<28.75?[92,312]:t<29.15?arcP(t,28.75,.36,[92,312],[150,556],26,7):[lerp(150,170,stepP(t,29.15,.5,5)),556]; O.zi.rot=t<29.15?(t-28.7)*500:20; if(t<28.75){ O.zi.sx=.6; O.zi.sy=1.35; } else if(t>=29.12) sqO(O.zi,landSq(t,29.12)); O.zi.z=60; }
  else { O.zi.rot=t<31?(Math.floor((t-29.75)/.42)%3===0?-60:Math.floor((t-29.75)/.42)%3===1?0:52):t<34?-52:t<36?-8:t<38.1?-52:16; }
  /* 三位一起扭过头来看它 */
  var look=t>29.6&&t<34.1; if(look){ O.fox.eyes='glanceR'; O.cat.eyes='glanceL'; O.hei.rot=lookAt(P.hei[0],P.hei[1]-17,P.zi[0],P.zi[1]-17); }
  if(inR(t,29.9,30.05)||inR(t,33.3,33.45)){ O.fox.eyes='blink'; O.cat.eyes='blink'; O.hei.bl=1; }
  /* 那一声一响，三位一起站起来，把窗推严，再一起坐回去 */
  if(t>h0+.25&&t<37.4){ var tq=t-h0-.3, wF=[84,486], wC=[296,486], wH=[238,486];
    function go2(k,w){ var s=SEAT[k]; P[k]=tq<.55?arcP(tq,0,.5,s,w,14,6):t<36.6?[w[0]+(inR(t,35,35.3)?0:0),w[1]]:arcP(t,36.6,.5,w,s,12,6); }
    go2('fox',wF); go2('cat',wC); go2('hei',wH);
    if(inR(t,34.95,35.35)){ O.fox.stretch=2; O.cat.stretch=2; O.fox.eyes='squeeze'; O.cat.eyes='squeeze'; O.hei.sy=1.25; O.hei.sx=.88; } }
  roomW(t,{hw:hw,L:{sn:1,sh:sL2},R:{sn:1,sh:sR2}});
  stage(t,P,O);
  if(t>=35.15) { dongW(t,35.17,96,300,13,'啪'); dongW(t,35.17,300,300,13,'啪'); }
  if(hw>0) huW(t,h0,h0+1.5,196,372,{sz:76,to:[70,-70],c2:'#4A2A30',tail:1.4});
  roomLight(t,{hw:hw,dark:.44});
  sayS('a11',lt,P.fox[0]-6,P.fox[1]-52,{dx:16});
  sayS('a12',lt,P.fox[0]-2,P.fox[1]-52,{dx:16});
  if(inR(t,38.4,40.4)) markOver(t,'zi',{zi:[P.zi[0]+4,P.zi[1]-4]},O,'dots',38.5,1.8);
};
/* 只在左边（或右边）那扇窗里画：东西从窗里头探出来 */
function clipWin(cx,foot,o,fn,sd){ var x=sd?158:70, a=hp(cx,foot,o,x-.2,77.6), b=hp(cx,foot,o,x+8.2,77.6), c=hp(cx,foot,o,x+8.2,99.6), d=hp(cx,foot,o,x-.2,99.6); ctx.save(); worldT(); ctx.beginPath(); ctx.moveTo(a[0],a[1]); ctx.lineTo(b[0],b[1]); ctx.lineTo(c[0],c[1]); ctx.lineTo(d[0],d[1]); ctx.closePath(); ctx.setTransform(1,0,0,1,0,0); ctx.clip(); fn(); ctx.restore(); }
