/* ===================== 六 · 后半句 =====================
   原著第九章：她说嫁给他会辱没自己，他听到这儿就走了；后头那半句「我就是他」，他没听见 */
DRAW.hou=function(lt){
  var t=lt, P={}, O=O6(), ho={lit:1,lx:6,ly:2}, i, u, q; TD.lit=1;
  function moon(){ moonS(322,122,17,1,t); starsS(t,.85); }
  if(t<28.2||t>=31.25&&t<36.6||t>=44.4&&t<47.15){
    /* 钳子上下 */
    var late=t>=44.4;
    if(t<28.2) shotK(t,[[0,446,300,1.36,330],[1.2,446,300,1.42,330],[9.2,448,296,1.5,330],[10.4,470,366,1.16,330],[18.6,472,368,1.16,330],[21.6,500,376,1.16,330],[24.6,560,392,1.18,330],[28.2,604,398,1.18,330]]);
    else if(t<36.6) shotK(t,[[31.25,560,380,.92,335],[33.4,560,380,.92,335],[34,430,330,1.02,335],[36.6,430,322,1.04,335]]);
    else shotK(t,[[44.4,486,372,1.16,330],[47.15,520,384,1.16,330]]);
    var fx=500, reach=0, sh=0;
    /* 小粉：一个人的时候又歪着了 */
    P.fen=[fx,CLY]; O.fen.sk=.22; O.fen.rot=t<9.4?LOOK.left+6:-96;
    if(t<9.2){ O.fen.rot+=(Math.floor(t/.7)%2?9:0); }
    if(t>=12.4&&t<16.6) O.fen.rot=-104+(Math.floor((t-12.4)/.55)%2?10:0);
    if(t>=16.6&&t<21.4) O.fen.rot=-40; if(t>=21.4&&t<25) O.fen.rot=-100;
    /* 房子的眼睛：听她说话，点点头 */
    if(inR(t,4.6,5)||inR(t,5.4,5.8)||inR(t,7.4,7.8)) ho.ly=5; if(inR(t,2.4,2.55)||inR(t,8.7,8.85)||inR(t,13.9,14.05)) ho.e='shut'; if(t>16.4&&t<28.2){ ho.e='wide'; ho.ly=t<18.9?6:4; ho.lx=t<21.4?6:7; }
    /* 小黑：刨了一枝石楠来，走到钳子底下 */
    if(t>9.3&&t<28.2){ var hx=t<12.1?lerp(700,496,stepP(t,9.4,2.7,24)):t<19.5?496:lerp(496,772,stepK((t-19.5)/8.7*52,1)/52); P.hei=[hx,hillG(hx)+(t<12.1?hopEvery(t,9.4,.3,.3,7):t>19.5?hopEvery(t,19.5,.52,.4,2.5):0)]; O.hei.sk=.3;
      O.hei.rot=t<12.1?-96:t<16.7?LOOK.up-6:t<18.9?LOOK.up+8:t<19.5?LOOK.downL+10:LOOK.downR+22; if(t>=16.7&&t<18.9){ O.hei.bl=0; O.hei.sy=.93; O.hei.sx=1.04; } if(t>=19.5) O.hei.bl=blinkOn(t,1.9,0)?1:.42; }
    var held=t>9.3&&t<18.95, sx0=held&&P.hei?P.hei[0]-19:476, sy0=held&&P.hei?P.hei[1]-5:499, srot=held?(t<16.7?-24:-24-stepK(clamp((t-16.8)/.4)*4,1)/4*46):-84;
    /* 房子伸出钳子去够；够不着 */
    if(t>=31.25&&t<36.6){ reach=t<33.8?30*stepK(clamp((t-31.5)/.9)*7,1)/7*(1-0):30*(1-stepK(clamp((t-33.8)/.5)*5,1)/5); ho.e='wide'; ho.lx=7; P.fen=[fx+reach*1.9,CLY]; O.fen.rot=t<33.8?LOOK.right:(Math.floor(t*3)%2?-70:20); P.hei=t<33.8?[lerp(772,860,stepP(t,31.25,2.4,16)),0]:null; if(P.hei){ P.hei[1]=hillG(P.hei[0]); O.hei.sk=.3; O.hei.rot=LOOK.downR+22; O.hei.bl=.4; }
      if(t>33.9){ sh=1; ho.e=t>34.7?'squeeze':'wide'; var br=clamp((t-34.7)/1.6); ho.sx=1+.045*br; ho.sy=1-.05*br; } }
    if(sh){ CAM.x+=(h1(Math.floor(t*22))-.5)*2.2*clamp((t-33.9)/1.2); }
    ho.reachR=reach;
    /* 风大了以后：小粉看见雪地里那枝花 */
    if(late){ ho.e=Math.floor((t-44.4)/.35)%4===3?'shut':'wide'; ho.lx=6; ho.ly=3; P.hei=null; P.fen=t<45.75?[fx,CLY]:t<46.2?arcP(t,45.75,.42,[fx,CLY],[548,500],26,7):[lerp(548,720,stepP(t,46.2,.9,9)),0]; if(t>=46.2) P.fen[1]=hillG(P.fen[0])+hopEvery(t,46.2,.2,.2,9); O.fen.rot=t<44.9?LOOK.right:t<45.7?LOOK.down+16:LOOK.right-14; O.fen.sk=.3; ho.chim=1; }
    var ps=late?'storm':'nsnow', wd=late?1.5:lerp(.35,1.05,clamp((t-14)/9));
    sceneW(t,ps,ho,{wd:wd,hz:770,sun:late?null:moon,mid:function(){ if(late) return; var c=chimW(180,500,ho); smokeW(t,c[0],c[1],2.2,clamp(.2+wd*.6),.8,SKY.nsnow.sm); }});
    if(t>9.3) sprigW(sx0,sy0,1.25,srot,1);
    /* 那顶帽子摘下来搁在一边 */
    beaverHat(466,CLY+13,15,late?.9:.25,1);
    stage(t,P,O);
    /* 说悄悄话：泡里只有几道弯弯的线 */
    if(t>2.6&&t<9.1){ var a=fade(t,2.7,9,.25), kp=w2s(fx-6,CLY-36), ph=Math.floor(t/.9)%3; screen(function(){ var x=kp[0]-22, y=kp[1]-22; rrect(x-37,y-17,74,34,10,'#FFFDF8',a); poly([x+6,y+16,x+18,y+16,x+22,y+27],'#FFFDF8',a); var L=[]; for(var r=0;r<2;r++){ var pts=[], n=9-((r+ph)%3)*2; for(var j=0;j<=n*2;j++) pts.push(x-27+j*3.1,y-6+r*12+Math.sin(j*1.5+ph)*2.1); L.push(pts); } lines(L,'#C98AAE',1.8,a); }); }
    if(inR(t,5,9)) heartPopAt(t,5.4,fx+16,CLY-42,1,1.1);
    var b5=sayS('f5',lt,fx+2,CLY-34,{dx:6,max:176}), b8=sayS('f8',lt,fx+2,CLY-34,{dx:-26,text:'可——'});
    if(t>16.8&&t<18.4) markOver(t,'hei',P,O,'dots',16.9,1.5);
    /* 后半句：从小黑头顶上吹过去 */
    if(t>21.9&&t<28.2&&P.hei){ var p0=w2s(fx,CLY-34), ph1=w2s(P.hei[0],P.hei[1]-40); dustFlow(t,22,3.9,'可我就是小黑。',27,[p0[0]+92,p0[1]-34],[ph1[0]+6,ph1[1]-52],[470,ph1[1]+18],{step:1.4,c:'#FFEFD2'}); }
    if(t>20) gustFx(t,21.9,1.6,{a:.34,n:9,y0:180,y1:470,c:'#D5E0F8'});
    if(late){ stormSnow(t,{n:190,sp:1.5}); markOver(t,'fen',P,O,'!',44.95,.8); } else if(t>14) stormSnow(t,{n:Math.round(20+70*clamp((t-14)/12)),sp:.7+.3*clamp((t-14)/10),a:.85});
    return;
  }
  if(t<31.25){
    /* 房子的一只眼睛：玻璃上照着一个小黑点，越走越远 */
    shotK(t,[[28.2,346,292,2.7,330],[31.25,346,290,2.9,330]]);
    ho={lit:1,e:inR(t,29.0,29.14)?'shut':'wide',lx:0,ly:0};
    sceneW(t,'nsnow',ho,{wd:.9,noField:true});
    if(ho.e==='wide'){ var g0=hp(180,500,ho,157,75.6), k=HK; inSk(HSK,g0[1],function(c){ c.save(); c.beginPath(); c.rect(g0[0]+k,g0[1]+k,k*8,k*23); c.clip(); var x0=g0[0]+k, y0=g0[1]+k, w=k*8, h=k*23; c.fillStyle='rgba(26,34,72,.62)'; c.fillRect(x0,y0,w,h); c.fillStyle='rgba(150,170,215,.55)'; c.fillRect(x0,y0+h*.7,w,h*.3); c.fillStyle='rgba(255,241,208,.85)'; c.beginPath(); c.arc(x0+w*.76,y0+h*.14,2.2,0,TAU); c.fill();
      var u2=clamp((t-28.3)/2.8), rr=4.6*(1-u2*.72), bx=x0+w*(.36+.5*u2), by=y0+h*(.86-.15*u2)-rr; fE(c,bx,by,rr+.5,rr+.5,'#F2ECDF'); fE(c,bx,by,rr,rr,'#000'); fE(c,x0+w*.2,y0+h*.4,3.1,3.1,'#F2ECDF'); fE(c,x0+w*.2,y0+h*.4,2.7,2.7,PINK); c.restore(); });
      /* 窗棂再压一遍 */ var c2=hp(180,500,ho,157,75.6); inSk(HSK,c2[1],function(c){ c.fillStyle=CL_INK; var x=c2[0], y=c2[1]; c.fillRect(x+k*5-k*.45,y,k*.9,k*25); c.fillRect(x,y+k*8.3,k*10,k*.9); c.fillRect(x,y+k*16.6,k*10,k*.9); }); }
    stormSnow(t,{n:60,sp:.9,a:.8});
    return;
  }
  if(t<41.55){
    /* 头一声 */
    var a0=36.7, v=t-a0, jit=v>.1&&v<4.3?(Math.floor(t*24)%2?1:-1)*(3.2-v*.4):0;
    shotK(t,[[36.6,318,322,.425,410],[41.55,340,312,.4,412]]); CAM.x+=jit; CAM.y+=jit*.5;
    ho={e:v<4.2?'squeeze':'bar',lit:v<4.2?0:1,sx:v<0?1.05:v<4.2?.955:1,sy:v<0?.94:v<4.2?1.075:1,chim:v>.5?1:0,lx:5};
    var fl=(inR(t,36.92,37.0)||inR(t,37.1,37.24)||inR(t,38.86,38.94)||inR(t,39.04,39.12));
    sceneW(t,'storm',ho,{wd:2.1,hz:830});
    var c=chimW(180,500,{sx:.955,sy:1.075}); debrisW(t,37.2,c[0]+16,c[1]+30,14,{c:['#98716A','#7E5C55','#64463F','#A65D43'],s:13,w:70,vx:260,wx:210,vy:210});
    huW(t,a0+.05,41.5,c[0]-30,c[1]-130,{sz:480,to:[70,-250],c2:'#4E5A86',gr:5.2,tail:1.5});
    stormSnow(t,{n:230,sp:2});
    if(fl){ veilAll('#E8EEFF',.55); var bx=300; screen(function(){ line([bx,0,bx-16,58,bx+6,84,bx-14,150,bx+4,176,bx-10,236],'#FFFFFF',2.6,.95); line([bx-14,150,bx-40,190,bx-34,214],'#FFFFFF',1.6,.8); }); }
    return;
  }
  if(t<44.4){
    /* 小黑：以为是风在推它 */
    var x=lerp(880,1130,stepP(t,41.55,2.9,26)); shot(x+16,hillG(x)-74,1.24,330);
    P.hei=[x,hillG(x)+hopEvery(t,41.55,.24,.24,6)]; O.hei.sk=.42; O.hei.rot=LOOK.downR+16; O.hei.bl=.5;
    sceneW(t,'storm',null,{wd:1.9,hz:900}); stage(t,P,O); gustFx(t,41.7,1.2,{a:.6,n:12,c:'#DCE6F8'}); gustFx(t,42.9,1.3,{a:.6,n:12,c:'#DCE6F8'}); stormSnow(t,{n:210,sp:1.8});
    huW(t,41.7,44.2,x-300,hillG(x)-250,{sz:110,to:[250,40],c2:'#4E5A86',tail:2.4,a:.8});
    return;
  }
  if(t<54.1){
    /* 小粉：在风里转，哪边都是「呼」 */
    var L=[[47.15,1010],[48.6,1150],[49.6,1150],[50.5,1086],[51.2,1086],[52.1,1170],[54.1,1186]], fx2=kp2(t,L.map(function(e){ return [e[0],e[1],0]; }),10)[0];
    shotK(t,[[47.15,1080,hillG(1100)-86,1.12,330],[51,1120,hillG(1120)-86,1.12,330],[54.1,1150,hillG(1150)-110,.82,330]]);
    var mv=(t<48.6||inR(t,49.6,50.5)||inR(t,51.2,52.1)); P.fen=[fx2,hillG(fx2)+(mv?hopEvery(t,0,.26,.26,6):0)]; O.fen.sk=.34+(Math.floor(t*6)%2?.04:0); O.fen.rot=t<48.6?20:t<49.1?-112:t<49.6?LOOK.right:t<50.5?-108:t<50.9?LOOK.upR:t<51.2?-70:20; O.fen.snow=.06+.62*clamp((t-48)/5.4); O.fen.bl=t>52.6?clamp((t-52.6)/.8)*.8:0;
    sceneW(t,'storm',null,{wd:1.9,hz:900,mid:function(){ /* 山顶上那两点亮：一会儿有，一会儿让雪盖住 */ }});
    var la=clamp((50.6-t)/1.4)*(.45+.4*(Math.floor(t*5)%2)); if(la>0){ var s=[62,112]; screen(function(){ glowAt(s[0],s[1],26,'#FFD07A',la*.7); glowAt(s[0]+24,s[1],26,'#FFD07A',la*.7); R(s[0]-1.6,s[1]-4,3.2,8,'#FFE2A4',la); R(s[0]+22.4,s[1]-4,3.2,8,'#FFE2A4',la); }); }
    stage(t,P,O);
    var z=1/CAM.z, vx=viewX(0), vy=viewY(0); function at(px,py){ return [vx[0]+px*z,vy[0]+py*z]; }
    [[47.4,2.3,54,150,70],[48.7,2.2,268,210,60],[49.8,2.2,40,300,64],[50.7,2.3,250,120,78],[51.7,2.2,96,190,70]].forEach(function(h){ var p=at(h[2],h[3]); huW(t,h[0],h[0]+h[1],p[0],p[1],{sz:h[4]*z,to:[46*z,-14*z],c2:'#4E5A86',tail:1.6,a:.78}); });
    markOver(t,'fen',{fen:[P.fen[0],P.fen[1]-8]},O,'q',49.7,1.2);
    stormSnow(t,{n:240,sp:1.7}); var wh=clamp((t-52.4)/1.6); if(wh>0) veilAll('#D9DFEA',wh);
    return;
  }
  /* 天亮了 */
  shotK(t,[[54.1,300,330,.43,400],[59,300,322,.41,400]]); TD.lit=0;
  ho={e:inR(t,57.8,57.95)?'shut':'bar',lit:0,lx:5,ly:4,chim:1};
  sceneW(t,'grey',ho,{wd:.45,hz:830});
  var c3=chimW(180,500,ho); huW(t,55.4,58.8,c3[0]+60,c3[1]-40,{sz:150,to:[120,-60],c:'#FFFFFF',c2:'#8B94AA',tail:2,a:.75,soft:1});
  stormSnow(t,{n:40,sp:.45,a:.8});
  var f0=clamp((55.2-t)/1.1); if(f0>0) veilAll('#D9DFEA',f0);
};
