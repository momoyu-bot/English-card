/* ===================== 三 · 歪着就站住了 =====================
   钳子底下这一块：第三、五、六、七、九场都在这儿，镜头一样 */
var CLAW=[462,336,1.1,320], CLY=323;   /* 钳子的上沿 */
function clawShot(dx,dy,z){ shot(CLAW[0]+(dx||0),CLAW[1]+(dy||0),CLAW[2]*(z||1),CLAW[3]); }
/* 一阵风：把谁吹得骨碌碌往右滚。返回 [x, 脚底, 转几度] */
function rollOff(t,t0,x0,x1,d,r){ var u=clamp((t-t0)/d), q=stepK(u*d,14)/d, x=x0+(x1-x0)*q*q*(1.6-.6*q); return [x,hillG(x)+(q>0&&q<1?hopEvery(t,t0,.22,.22,5):0),rollDeg(x0,x,r)]; }
DRAW.wai=function(lt){
  var t=lt, P={}, O=O6(), ho={lit:0,lx:5}, wd=.35, ps='aut', r0=15, i, u;
  shotK(t,[[0,205,330,.47,385],[1.6,205,330,.47,385],[3.7,462,348,1.12,330],[5.9,462,348,1.12,330],[7,486,408,1.36,330],[23.8,486,408,1.36,330],[26.2,515,424,1.78,330],[29.9,515,424,1.78,330],[31.3,440,356,1.16,330],[33,440,356,1.16,330]]);
  /* 几阵风 */
  var GU=[[13.7,1],[16.8,1],[19,1.1],[21.1,1.3],[24.5,.8],[25.4,.8],[26.3,.8]], g=0; GU.forEach(function(q){ if(t>q[0]-.1&&t<q[0]+q[1]) g=Math.max(g,Math.sin(Math.PI*clamp((t-q[0]+.1)/(q[1]+.1)))); });
  wd=.35+1.15*g;
  /* 吹着同一阵风，一年一年过去 */
  if(t>=24.4&&t<30.2){ ps=t<25.2?'aut':t<26.1?'win':t<27?'spr':t<29.9?'sum':'sum'; r0=t<25.2?15:t<26.1?15.7:t<27?16.4:17; } else if(t>=30.2){ ps='sum'; r0=17; }
  /* 狐狸 */
  if(t>3.4){ var fx=lerp(262,424,stepP(t,3.5,2.7,22)); P.fox=[fx,503+(t<6.2?bob(t,0,.16)*2:0)]; O.fox.sk=.1; var full=t<7;
    O.fox.fat=full?3:0; O.fox.top=-6; if(t>=6.2&&t<7){ O.fox.rows=cyc(t,6.2,[[FOX_IN,.1],[FOX_OUT,.1]]); P.fox[0]+=(Math.floor(t*18)%2?1.4:-1.4); O.fox.eyes='squeeze'; } if(full&&t<6.2) O.fox.rows=cyc(t,3.5,[[FOX.rows,.3],[FOX_IN,.12],[FOX.rows,.2],[FOX_OUT,.12]]); if(inR(t,7.2,8.6)) O.fox.eyes='happy'; if(t>21.6&&t<24){ O.fox.eyes='happy'; O.fox.rows=cyc(t,21.6,FOX_WAG); }
    if(t>=24.4) O.fox.hide=true; }
  /* 小粉：先在钳子上等，再跳下来 */
  var fp=[506,CLY], fo=O.fen; fo.r=r0; fo.sk=.12;
  if(t<6.1){ fp[1]+=hopEvery(t,.4,.62,.3,9); fo.rot=t<3.6?-120:-96; }
  else if(t<6.6) fp=arcP(t,6.1,.45,[506,CLY],[572,500],30,7);
  else if(t<13.9){ fp=[t<8.3?572:lerp(572,556,stepP(t,8.3,.5,5)),500]; fo.rot=t<11?-92+(inR(t,8.9,10.9)?(Math.floor((t-8.9)/.3)%2?18:-10):0):-100; if(inR(t,8.9,10.9)) fp[1]+=hopEvery(t,8.9,.4,.3,4); fo.sk=.28*g+.12; }
  /* 小黑：从尾巴里抖出来 */
  var hp1=null, ho1=O.hei; ho1.r=r0; ho1.sk=0;
  if(t>=7&&t<13.8){ hp1=t<7.5?arcP(t,7,.48,[472,452],[520,500],24,8):t<7.8?[lerp(520,528,stepP(t,7.5,.3,3)),500+hopY(t,7.5,.28,8,5)]:[528,500]; ho1.rot=t<7.8?(t-7)*760:t<8.4?-18:(Math.floor((t-8.4)/.55)%3===0?LOOK.left+20:Math.floor((t-8.4)/.55)%3===1?-20:LOOK.right); ho1.bl=t<8.1?1:(blinkOn(t,2.6,.4)?1:0); if(inR(t,7.47,7.8)) sqO(ho1,landSq(t,7.47)); }
  /* 滚走、追回来，两回 */
  function chase(a){ var v=t-a; if(v<0) return; if(v<.95){ var q=rollOff(t,a,528,760,.95,r0); hp1=[q[0],q[1]]; ho1.rot=q[2]; ho1.bl=1; fp=[556,500]; fo.rot=v<.3?-92:58; fo.sk=.3; if(v>.45){ fp=[lerp(556,740,stepP(v,.45,.5,6)),0]; fp[1]=hillG(fp[0])+hopEvery(t,0,.2,.2,6); } }
    else if(v<1.6){ hp1=[760,hillG(760)]; fp=[790,hillG(790)]; }
    else { var w=stepP(v,1.6,.8,10), x=lerp(740,528,w); hp1=[x,hillG(x)]; ho1.rot=-rollDeg(528,x,r0)*-1; ho1.bl=w<1?1:0; if(w>=1) ho1.rot=-20; fp=[x+r0*2+1,hillG(x+r0*2)]; fo.rot=-110; fo.sk=-.12; } }
  if(t>=13.8&&t<16.9) chase(13.8); if(t>=16.9&&t<19.05){ chase(16.9); }
  if(t>=18.65&&t<24.4){ /* 小粉站在上风，拿自己给它挡着，教它 */
    var sw2=clamp((t-18.65)/.3); fp=[lerp(556,496,stepP(t,18.3,.35,4)),500]; if(t<18.65) fp=[556,500]; hp1=[528,500]; fo.rot=t<20.4?-20:LOOK.right-6; fo.sk=.12+.2*stepK(clamp((t-19.05)/.3)*3,1)/3; ho1.rot=t<20.6?LOOK.left+26:-14; ho1.bl=blinkOn(t,2.2,0)?1:0;
    if(t>20.45){ hp1=[lerp(528,546,stepP(t,20.45,.4,4)),500]; var tr=[[20.9,0],[21.05,.14],[21.25,-.12],[21.45,.2],[21.6,-.05],[21.78,.3]]; tr.forEach(function(q){ if(t>=q[0]) ho1.sk=q[1]; }); if(inR(t,21.05,21.8)) hp1[0]+=(Math.floor(t*16)%2?1.2:-1.2); } }
  if(t>=24.4){ var cl2=clamp((t-27.5)/.7); fp=[lerp(490,496,stepK(cl2*4,1)/4),500]; hp1=[lerp(546,533,stepK(cl2*4,1)/4),500]; fo.sk=ho1.sk=lerp(.2,.3,clamp((t-24.4)/3)); fo.rot=ho1.rot=-14; var bb=blinkOn(t,1.9,.3)?1:0; fo.bl=ho1.bl=bb; if(t>30.2){ fo.rot=ho1.rot=-14; } }
  P.fen=fp; if(hp1) P.hei=hp1;
  /* 房子 */
  if(t>=6.9&&t<9){ ho.eR='wide'; ho.eL='wide'; } if(inR(t,2.2,2.35)||inR(t,12.6,12.75)||inR(t,17.8,17.95)) ho.e='shut'; if(t>=30.9||inR(t,22.1,24.2)) ho.e='smile';
  sceneW(t,ps,ho,{wd:wd,hz:760,mid:function(){ var c=chimW(180,500,ho); smokeW(t,c[0],c[1],2.2,.35+.6*g,.95,SKY[ps].sm); }});
  if(t<4){ sheepW(t,-150,hillG(-150)+20,1.3); sheepW(t,-60,hillG(-60)+44,1.5,{flip:1}); sheepW(t,640,hillG(640)+26,1.35); }
  if(ps==='win') sheepW(t,640,hillG(640)+30,1.2);
  stage(t,P,O);
  if(t>=7&&t<8){ spark(t,7,474,452,'#FFF4C8',7); var su=(t-7.05); if(su>0&&su<.8) dots([0,1,2,3,4,5,6,7].map(function(k){ var an=k/8*TAU; return [520+Math.cos(an)*(8+su*30),486+Math.sin(an)*(5+su*18),2.6*(1-su)]; }),'#2A2230',1-su); dust(t,7.47,520,501,'#B98B4A'); }
  if(g>.05) gustFx(t,GU.reduce(function(m,q){ return t>=q[0]-.1?q:m; },GU[0])[0]-.1,1.1,{a:.42,n:9,y0:220,y1:560});
  if(ps==='win') stormSnow(t,{n:70,sp:.7,a:.9});
  if(ps==='aut'&&t<24.4) leavesW(t,g);
  markOver(t,'fen',P,O,'!',14.05,.9); if(inR(t,17.9,18.6)&&P.fen) sweatAt(t,17.9,P.fen[0]+16,P.fen[1]-24,.8);
  if(t>21.75) spark(t,21.8,546,482,'#FFF4C8',8);
  sayS('c4',lt,P.fox?P.fox[0]-14:0,P.fox?P.fox[1]-46:0,{dx:10});
};
/* 秋天的叶子：打着滚往右飞 */
function leavesW(t,g){ var L=[[],[]]; for(var i=0;i<14;i++){ var r1=h1(i*3+301), r2=h1(i*3+302), sp=60+90*r1+170*g, x=((r2*460+t*sp)%460)-50, y=150+330*h1(i*3+303)+Math.sin(t*2.2+i*2)*16+x*.1; L[i%2].push([x,y,t*3+i]); } ['#D98A3A','#B85E3A'].forEach(function(c,j){ ctx.setTransform(S,0,0,S,0,0); ctx.fillStyle=c; ctx.globalAlpha=.85; L[j].forEach(function(q){ ctx.beginPath(); ctx.ellipse(q[0],q[1],4,1.7+1*Math.abs(Math.sin(q[2]*1.3)),q[2],0,TAU); ctx.fill(); }); }); ctx.globalAlpha=1; ctx.setTransform(1,0,0,1,0,0); }
