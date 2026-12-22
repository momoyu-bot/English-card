/* ===================== 十 · 背风 =====================
   原著第九章、第十六章的后半句，都在这儿说完 */
function leeG(x){ return 500+3*Math.sin(x*.013+1)+2*Math.sin(x*.04); }
/* 一样一样从尾巴里出来，飞回它身上 */
var BACK=['twig','feather','heath','pebble','wool','heath','feather','twig','wool','heath','pebble','feather','heath','wool','twig','heath','feather','pebble','heath','wool','feather','heath'];
/* 离墙近了，看得见石头缝；墙根一溜背风的雪，从雪里探出几根枯草 */
function wallNearDraw(c){
  var r=rng(88), y=160, i; R(-90,146,560,356,CL_C);
  for(i=0;i<18;i++){ var bx=-80+r()*520, by=170+r()*310; R(bx,by,30+r()*14,16,'#c4704b'); }
  worldT(); while(y<498){ var h=15+r()*8, x=-90+r()*20; while(x<470){ var w=24+r()*34; if(r()<.18){ c.fillStyle='rgba(120,52,34,.12)'; c.fillRect(x+1,y+1.5,w-4,h-3); } c.fillStyle='rgba(126,58,40,.34)'; c.fillRect(x,y-.5,w-3,1); c.fillRect(x+w-2,y+2,1,h-4); x+=w; } y+=h; } c.setTransform(1,0,0,1,0,0);
  [74,162].forEach(function(q){ var p=[180+(q-HMX)*HK,304], rr=235; worldT(); var g=c.createRadialGradient(p[0],p[1],0,p[0],p[1],rr); g.addColorStop(0,'rgba(255,206,120,.55)'); g.addColorStop(.45,'rgba(255,196,110,.22)'); g.addColorStop(1,'rgba(255,196,110,0)'); c.fillStyle=g; c.fillRect(-90,146,560,356); c.setTransform(1,0,0,1,0,0); });
  grad(-90,430,560,72,[[0,'rgba(84,30,28,0)'],[1,'rgba(84,30,28,.4)']]);
  /* 往上慢慢淡掉，跟上头光光的墙接得没有缝 */
  worldT(); c.globalCompositeOperation='destination-out'; var tg=c.createLinearGradient(0,196,0,290); tg.addColorStop(0,'rgba(0,0,0,1)'); tg.addColorStop(1,'rgba(0,0,0,0)'); c.fillStyle=tg; c.fillRect(-100,140,580,150); c.globalCompositeOperation='source-over'; c.setTransform(1,0,0,1,0,0);
}
function driftNear(a){
  var S1=memo('drift',function(){ var r=rng(19), D=[]; for(var i=0;i<26;i++) D.push([-70+i*21+r()*10,501+r()*2,13+r()*15,3.5+r()*5.5]); return D; }); ellBatch(S1,'#DCE4F2',a); ellBatch(memo('drift2',function(){ return S1.map(function(d){ return [d[0]-2,d[1]-1.6,d[2]*.8,d[3]*.62]; }); }),'#F3F6FC',a);
  var G=memo('driftG',function(){ var r=rng(23), D=[]; for(var i=0;i<30;i++){ var x=-60+r()*480; if(x>120&&x<240&&r()<.6) continue; var h=9+r()*13; D.push([x,502,x+h*.16,502-h*.6,x+h*.5,502-h]); } return D; }); lines(G,'#5A4456',1.3,a*.85);
}
/* 离墙近了，看得见石头缝；窗、年份、屋檐还是房子自己的，只把光光的一面墙换成这张细的 */
function wallNear(a,ho){ if(a>0){ var L=layer('wallN',-90,146,560,356,1.7,wallNearDraw); ctx.save(); worldT(); ctx.transform(1,0,-ho.sk,1,ho.sk*500,0); ctx.beginPath(); ctx.rect(-90,200,560,300); [70,158].forEach(function(q){ var x=180+(q-HMX)*HK; ctx.rect(x-13,235,55,102); }); ctx.setTransform(1,0,0,1,0,0); ctx.clip('evenodd'); blit(L,ho.sk,500,a); ctx.restore(); driftNear(a); } }
DRAW.bei=function(lt){
  var t=lt, P={}, O=O6(), i, u; TD.lit=1;
  shotK(t,[[0,180,318,.4,410],[1.6,180,318,.37,405],[4.3,180,318,.37,405],[7.2,180,392,1.0,350],[9.9,180,446,1.5,350],[13,183,480,2.35,345],[19.3,183,480,2.42,345],[20.2,180,404,1.1,380],[24.6,180,404,1.12,380],[25.4,184,480,2.2,345],[27,184,480,2.2,345],[28,180,436,1.13,370],[33.2,184,440,1.22,370],[35.4,188,478,2.0,345],[38.9,188,478,2.05,345],[40,180,408,1.06,392],[46.2,180,408,1.09,392],[47.3,186,506,1.72,330],[50.2,186,506,1.78,330],[51.1,180,318,.56,372],[54.9,180,318,.55,372],[57.2,184,392,.86,372],[60,184,394,.88,372]]);
  var land=.75, crouch=clamp((t-land)/.35), open=stepK(clamp((t-1.35)/.8)*6,1)/6, calm=clamp((t-3)/1), warm=clamp((t-4)/9);
  var ho={legs:[0,1,2,3].map(function(k){ return lerp(30,0,stepK(crouch*5,1)/5); }),lit:1,ly:t<4?2:5,lx:0,e:'wide',reachL:18*open,reachR:18*open,la:6*open,ra:6*open,sk:lerp(.1,-.05,stepK(open*4,1)/4),snow:.45,dim:lerp(.26,.07,warm)};
  if(t>4.6) ho.e='bar'; if(blinkOn(t,4.3,1.1)&&t>4) ho.e='shut';
  if(t>50.9){ ho.ly=3; ho.e=t<51.9?'bar':t<53.5?'smile':'shut'; if(t>56) ho.e='smile'; } if(inR(t,53.5,55.6)){ var br=Math.sin((t-53.5)/2.1*Math.PI); ho.sy=1-.05*br; ho.sx=1+.022*br; }
  if(inR(t,land,land+.5)) CAM.y+=(Math.floor(t*30)%2?5:-5)*(1-(t-land)/.5)/CAM.z*.5;
  /* 两边、头顶上，风雪照样刮 */
  sceneW(t,'storm',ho,{G:leeG,trees:[],wd:lerp(1.5,.0,0)*(1-calm)+calm*.9,hz:560,noField:CAM.z>.9,mid:function(){ if(t<3.4) return; }});
  if(CAM.z<.75) sideStorm(t,clamp((t-1.4)/1.2)*clamp((.75-CAM.z)/.2),{cy:215,rx:182,ry:190,n:170,fl:430});
  if(CAM.z>.9){ wallNear(clamp((CAM.z-.9)/.35),ho); }
  lampPools(180,500,HK,clamp((t-1)/1)*(.8+.2*warm)); 
  /* 小黑 */
  var bx=158, sx0=202, fy=513; if(t>25.9) bx=lerp(158,170,stepK(clamp((t-25.9)/.4)*4,1)/4);
  P.hei=[bx,fy]; O.hei.sk=t<4.5?-.34:lerp(-.34,.28,stepK(clamp((t-4.6)/.9)*6,1)/6); O.hei.snow=t<9?.16:0; O.hei.bl=blinkOn(t,3.3,.6)?1:(t<4.5?.3:0);
  O.hei.rot=t<4.5?LOOK.left+34:t<5.6?LOOK.up:t<6.6?LOOK.upL:t<7.4?LOOK.upR:LOOK.right-16; if(t>=7.4) O.hei.rot=lookAt(bx,fy-17,sx0,fy-17)-4;
  if(inR(t,20,24.4)) O.hei.rot=LOOK.up+16; if(inR(t,28,33)) O.hei.rot=LOOK.right-22; if(inR(t,39.5,46.2)) O.hei.rot=LOOK.up+18; if(t>=46.2) O.hei.rot=-12;
  if(inR(t,7.2,7.55)) dust(t,7.2,bx,fy,'#F2F6FC');
  /* 它：先是一小团，越落越圆，后来一样一样收回来，粉的 */
  var gr=t<7.4?0:clamp((t-7.4)/3), r=lerp(8.4,16.6,stepK(gr*10,1)/10), pn=0; BACK.forEach(function(k,j){ if(t>28.15+j*.2+.46) pn++; }); var pk=t<28?0:stepK(clamp(pn/BACK.length)*6,1)/6, whole=t>=33.0;
  if(t>7.2&&t<11){ var L=[]; for(i=0;i<34;i++){ var v=((t*(.55+.25*h1(i))+h1(i+9))%1); L.push([sx0+(h1(i+3)-.5)*30*(1-.3*v),fy-190+v*(182-r),1+1.2*h1(i+5)]); } dots(L,'#FFFFFF',.95*clamp((t-7.2)/.4)*clamp((11-t)/.5)); }
  if(!whole){ var blS=t<10.5?1:(blinkOn(t,2.9,.2)?1:0); if(pk<=0) snowBall(t,sx0,fy-r,r,{sk:.28,bl:blS,rot:t<11.4?0:(inR(t,20,24.4)?-40:t<28?-88:-20),mx:0,noEye:t<10.2}); else { /* 收回来几样，身上的雪就退下去几成 */ face(sx0,fy-FRF,FRF,PINK,{sk:.28,rot:-20,bl:blS,ring:RING,snow:Math.max(0,.92*(1-pk)+.04)}); } }
  if(whole){ P.fen=[sx0,fy]; O.fen.sk=.28; O.fen.rot=t<34.6?(t<33.5?LOOK.up:-20):t<39.4?lookAt(sx0,fy-17,bx,fy-17)+4:t<46.2?LOOK.up-10:-12; O.fen.bl=t<33.3?1:(blinkOn(t,3.3,.6)?1:0); if(inR(t,33.02,33.4)){ sqO(O.fen,landSq(t,33.02)); } if(inR(t,33.4,34.2)) P.fen[1]+=hopEvery(t,33.4,.38,.3,9); if(t>=46.2){ O.fen.bl=O.hei.bl=blinkOn(t,2.4,.9)?1:0; } }
  if(whole){ var near=stepK(clamp((t-34.8)/.5)*4,1)/4; P.fen[0]=lerp(sx0,199,near); }
  if(inR(t,46.2,50.7)&&P.fen){ P.fen[0]=204; P.hei[0]=164; }
  /* 另外三只从窗户里跳下来 */
  if(t>27.15){ var jd=function(t0,A0,B0){ return t<t0?A0:t<t0+.5?arcP(t,t0,.5,A0,B0,30,8):B0; }; P.fox=jd(27.2,[38,316],[72,526]); P.cat=jd(27.4,[340,316],[300,528]); P.zi=jd(27.6,[40,310],[116,560]); O.fox.sk=.2; O.cat.sk=.2; O.zi.sk=t>41?.12:0;
    if(inR(t,27.7,28.05)){ O.fox.ch=3; } if(inR(t,27.9,28.25)) O.cat.ch=3; if(inR(t,28.1,28.45)) sqO(O.zi,landSq(t,28.1));
    var emp=clamp((t-28)/4.8), ft=emp<.5?2:emp<.98?1:0; O.fox.fat=ft; if(ft) O.fox.fill={k:'Y',k2:'W',k3:'P',k4:'U',n:ft>1?4:6}; O.fox.rows=t<32.9?cyc(t,28,[[FOX_IN,.12],[FOX.rows,.1]]):t<36?cyc(t,32.9,FOX_WAG):FOX.rows; O.fox.eyes=t<28?undefined:t<32.6?'glanceR':t<35.6?'happy':undefined; O.cat.eyes=t<28.4?undefined:t<33?'glanceL':t<36.6?'happy':undefined; O.cat.rows=t>30.8&&t<37?CAT_UP:CAT.rows; O.cat.flip=1; O.zi.rot=t<33?LOOK.right-18:(t<39.4?LOOK.right-24:LOOK.up+30);
    if(inR(t,39.5,46.2)){ O.fox.eyes=blinkOn(t,3.1,.2)?'blink':'glanceU'; O.cat.eyes=blinkOn(t,2.7,1)?'blink':'glanceU'; }
    if(t>46.2&&t<50.7){ P.fox=P.cat=P.zi=null; }
    if(t>=50.7){ var hd=stepK(clamp((t-54.9)/1.6)*14,1)/14; P.fox=[lerp(72,96,hd),lerp(526,524,hd)+(hd>0&&hd<1?hopEvery(t,54.9,.24,.24,4):0)]; P.cat=[lerp(300,272,hd),lerp(528,526,hd)+(hd>0&&hd<1?hopEvery(t,55,.24,.24,4):0)]; P.zi=[lerp(116,150,hd),lerp(560,548,hd)+(hd>0&&hd<1?hopEvery(t,54.9,.24,.24,5):0)]; O.zi.sk=.14; O.zi.rot=LOOK.up+10; O.fox.eyes=O.cat.eyes=t>56.4?'happy':undefined; P.fen=[204,513]; P.hei=[171,513]; O.fen.rot=O.hei.rot=t<54.8?LOOK.up:-12; } }
  /* 影子：灯从背后照过来，两条影子一模一样，连两道缝都透着光 */
  var shA=clamp((t-46.5)/.6)*clamp((50.5-t)/.4); if(shA>0){ var kA2=A; A*=.62*shA; [P.hei,P.fen].forEach(function(p){ face(p[0]+3,p[1]+FRF*1.72,FRF,'#39406E',{sk:-.3,sy:-1.72,rot:-12,bl:O.fen.bl}); }); A=kA2; }
  else if(P.fen||P.hei){ [[P.hei,1],[whole?P.fen:[sx0,fy],r/17],[P.fox,2.1],[P.cat,2],[P.zi,1]].forEach(function(q){ if(q[0]&&q[0][1]>505&&t>4) ell(q[0][0]+3,q[0][1]+3,15*q[1],3.2*Math.sqrt(q[1]),'#4A5486',.3); }); }
  if(CAM.z>1.2&&t>7&&t<50.7) glowE(184,fy+16,190,46,'#FFE0A0',.3*warm+.1);
  /* 雪直着落：后头一层，前头一层 */
  if(calm>0&&CAM.z>.75) calmSnow(t,{n:46,a:calm*.8,sp:.8});
  stage(t,P,O,t>28&&t<33.2?BACK.map(function(k,j){ var t0=28.15+j*.2; if(t<t0||t>t0+.46) return null; return [600,function(){ var p=arcP(t,t0,.46,[96,486],[sx0+4,fy-16],54+(j%3)*16,9), g=clamp((t-t0)/.46); formW(t,k,p[0],p[1],.95-.3*g,{pk:.95,halo:.8,bl:g>.8?1:0,rot:(j%2?1:-1)*g*220}); }]; }).filter(Boolean):[]);
  BACK.forEach(function(k,j){ var t0=28.15+j*.2+.46; spark(t,t0,sx0+4,fy-18,j%2?'#FFD1E8':'#FFF4C8',5); });
  if(inR(t,33,33.7)){ u=(t-33)/.7; ring(sx0+4,fy-17,18+u*46,PINK,3*(1-u),1-u); glowAt(sx0+4,fy-17,70,PINK,.5*(1-u)); }
  if(t>33.2&&t<36) heartsUp(t,33.3,sx0+6,fy-44,3);
  if(calm>0&&CAM.z>.75) calmSnow(t+7,{n:34,a:calm,sp:1.05,big:1.25}); else if(calm>0) calmSnow(t,{n:60,a:calm*.85,x0:34,x1:326,y0:150,y1:590,big:.7});
  if(t<3.2) stormSnow(t,{n:200,sp:1.5,a:1-clamp((t-1.7)/1.3)});
  if(inR(t,1.36,2.4)) gustFx(t,1.36,1,{a:.5,n:8,c:'#DCE6F8'});
  /* 两个后半句：没有风，一粒一粒直着落下来，落成字 */
  if(t>19.7&&t<24.9) snowText(t,20.0,24.7,'只要我认得出来。',28,180,262,{c:'#FFFFFF',glow:'#FFE2A8',set:1.7});
  if(t>39.4&&t<46.4) snowText(t,39.6,46.2,'可我就是小黑。',34,180,262,{c:'#FFFFFF',glow:'#FF7FC4',set:2.5});
  if(P.hei){ sayS('j6',lt,bx+4,fy-34,{dx:-8,max:190}); sayS('j8',lt,bx+4,fy-34,{dx:-12}); } if(P.fen) sayS('j11',lt,P.fen[0]+6,fy-34,{dx:16,max:190});
  if(t>53.5&&t<56){ var c=chimW(180,500,ho); huW(t,53.6,55.7,c[0]+20,c[1]-26,{sz:86,to:[14,-70],soft:1,sk:.1,noTail:1,c:'#FFFFFF'}); smokeW(t,c[0],c[1],2.2,0,.6*clamp((t-53.5)/.4),'#E8E6F0'); }
};
