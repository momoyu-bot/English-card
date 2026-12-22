/* ===================== 二 · 敲窗 =====================
   原著第三章：窗边的柜子床，数不完的名字，敲窗的树枝，冰凉的小手，「已经二十年了」 */
/* 从窗口卷进来的雪：顺着一条弯路，一路打着转，落到地上聚成一团 */
function whirlIn(t,t0,d,P0,P1,P2,a){
  var u=(t-t0)/d; if(u<0||u>1.25||a<=0) return; var L=[], i;
  for(i=0;i<150;i++){ var q=u*1.35-h1(i*3+1)*.55; if(q<0||q>1) continue; var m=1-q, x=m*m*P0[0]+2*m*q*P1[0]+q*q*P2[0], y=m*m*P0[1]+2*m*q*P1[1]+q*q*P2[1], an=t*9+i*1.7+q*7, r=(5+30*Math.sin(Math.PI*Math.min(1,q*1.05)))*(.3+h1(i*3+2)*.8)*(1-q*.35); L.push([x+Math.cos(an)*r,y+Math.sin(an)*r*.5,.8+1.5*h1(i*3+3)]); }
  dots(L,'#F2F6FC',.92*a);
}
/* 摞起来挡窗的书：[x, 底, 宽, 厚, 第几本] */
var BOOKS=[[79,301,34,9,0],[80,292,30,8,1],[78,284,26,8,2],[80,276,20,7,3]];
function winPt(x,y){ return [x+(RF-y)*RSK,y]; }
DRAW.qiao=function(lt){
  var t=lt, o, p, i, u; TD.lit=1;
  if(t>=20.25&&t<26.72){
    /* 外头：小紫探出来，碰着一个圆圆的、冰凉的 */
    shotK(t,[[20.25,58,296,2.05,330],[23,60,296,2.3,330],[26.7,60,298,2.3,330]]);
    var open=t<26.3;
    sceneW(t,'storm',{eL:open?'open':'bar',eR:'bar',lit:open?.75:0},{wd:1.15,noField:true});
    var K=[79,305], out=clamp((t-20.4)/.5), bump=inR(t,21.05,21.25)||inR(t,21.65,21.85), zx=lerp(33,46,Math.floor(out*5)/5)+(bump?4:0), zy=316;
    var scr=t>=23.15&&t<26.2, back=clamp((t-26.02)/.2);
    o={rot:scr?LOOK.right:(t<22.9?LOOK.right+6:LOOK.right),sx:.88,sy:1.03}; if(inR(t,22.15,23.1)) o.bl=0;
    if(scr){ var j=(Math.floor(t*20)%2)?.05:-.05, gz=clamp((t-23.15)/.12), dn=clamp((t-24)/.4); o.sy=lerp(1.03,1.78,gz)-dn*.55+j*(1-dn); o.sx=lerp(.88,.62,gz)+dn*.2; zx-=6*gz; }
    if(back>0){ o.sx=.7*(1-back*.5); o.sy=1.2*(1-back*.35); zx-=back*10; o.alpha=1-back; }
    snowBall(t,K[0]+(bump?2:0),K[1],14.5,{bl:t<22.1?1:(blinkOn(t,1.7,.2)?1:0),sk:.26,mx:1,rot:-8});
    if(bump||inR(t,21.1,22)) debrisW(t,21.1,K[0],K[1]-12,5,{c:['#F2F6FC'],s:2.2,w:16,vx:30,vy:16});
    act(t,'zi',[zx,zy],o);
    if(inR(t,22.55,23.9)) bigBang(t,22.55,'zi',{zi:[zx,zy-4]},{zi:{}},1.2);
    sayS('b8',lt,K[0]+6,K[1]-15,{pale:true,dx:26,hold:1.55});
    stormSnow(t,{n:150,sp:1.2});
    driftChar(t,24.3,'我',70,150,26);
    return;
  }
  /* 屋里 */
  var P={}, O=trio(), n=0, onA=0, L={sn:1.3,sh:1}, fire=.34, cd=1, bend=0, hw=0, dark=.62;
  if(t<20.25) shotK(t,[[0,150,410,1.18,330],[2.4,118,380,1.36,330],[3.7,86,286,1.95,330],[6.3,64,262,2.05,330],[9.2,78,272,1.8,330],[12.4,84,282,1.75,330],[17.8,86,288,1.9,330],[20.25,92,268,2.1,330]]);
  else shotK(t,[[26.7,92,288,1.85,330],[33.6,90,292,1.9,330],[34.3,110,330,1.5,330],[36.4,98,300,1.62,330],[40.2,98,300,1.62,330],[42.2,180,404,1.02,330],[43.6,180,404,1.02,330],[46,164,470,1.5,330],[49,164,474,1.54,330]]);
  /* 小紫 */
  var bedY=327, sillY=302;
  if(t<1.2) p=[lerp(214,150,stepP(t,0,1.1,9)),540+hopEvery(t,0,.3,.3,5)];
  else if(t<1.75) p=arcP(t,1.2,.5,[150,540],[84,bedY],40,8);
  else if(t<17.95) p=[t<3?84:74,bedY];
  else if(t<18.35) p=arcP(t,17.95,.35,[74,bedY],[92,sillY],14,6);
  else if(t<20.25) p=[92+(t>19.4?stepP(t,19.4,.7,5)*7:0),sillY-(t>19.4?stepP(t,19.4,.7,5)*5:0)];
  else if(t<27.1) p=[92,sillY];
  else if(t<27.5) p=arcP(t,27.1,.35,[92,sillY],[66,bedY],16,6);
  else p=[66,bedY];
  P.zi=p; o=O.zi;
  if(t<1.2) o.rot=-30-(t*160)%360; else if(t<3.6) o.rot=20; else if(t<6.4) o.rot=LOOK.up; else if(t<12.4) o.rot=LOOK.up+(Math.floor(t*4)%4-1.5)*13; else if(t<14.6) o.rot=LOOK.up+20; else if(t<20.25) o.rot=16;
  else if(t<30.4) o.rot=LOOK.right-30; else o.rot=LOOK.up+26;
  if(inR(t,1.74,2.1)) sqO(o,landSq(t,1.74)); if(inR(t,14.72,15)||inR(t,15.42,15.7)){ p[1]+=hopY(t,t<15.2?14.72:15.42,.26,9,5); } if(inR(t,18.34,18.7)) sqO(o,landSq(t,18.34));
  if(t>30.6&&t<34.6){ o.bl=0; var fz=clamp((t-31)/.6); o.sy=1-.24*fz; o.sx=1+.14*fz; p[0]+=(Math.floor(t*16)%2?.7:-.7); }
  if(t>19.3&&t<20.25){ o.sx=.9; }
  /* 狐狸拿尾巴尖托着蜡烛，领它过来 */
  var cp=[62,301.5];
  if(t<3.7){ P.fox=[lerp(196,156,stepP(t,0,1.1,9))+(t>2.9?stepP(t,2.9,.8,7)*90:0),500+(t<1.1||t>2.9?hopEvery(t,0,.24,.24,3):0)]; if(t>2.9) O.fox.flip=0; O.fox.sk=.2; var ft=foxTip(P.fox[0],P.fox[1],{fat:2,sc:SC}); cp=t<2.2?[ft[0]+8,ft[1]-2]:t<2.7?arcP(t,2.2,.48,[ft[0]+8,ft[1]-2],[62,301.5],22,8):[62,301.5]; O.fox.eyes=inR(t,2.2,2.9)?'happy':undefined; }
  /* 数道道：数过的那些一片一片亮起来 */
  if(t>6.6&&t<14){ n=t<7.6?Math.floor((t-6.6)/.33)+1:t<11.7?3+Math.floor(Math.pow((t-7.6)/4.1,2.6)*(MARKS_N-3)):MARKS_N; onA=t<12.5?1:1-clamp((t-12.5)/1.2); }
  /* 那一声 */
  if(CAPID.b_hu){ hw=Math.max(clamp((t-12.5)/.12)*clamp((14.2-t)/.4),.4*clamp((t-46.5)/.3)*clamp((48.4-t)/.5)); bend=hw; }
  /* 窗板：敲一下跳一下；推开；关死；又给推开 */
  if(hw>.2&&t<15) L.sh=.95-.03*(Math.floor(t*18)%2); if(inR(t,14.7,14.84)||inR(t,15.4,15.54)) L.sh=.88;
  if(t>=18.7&&t<20.25){ L.sh=0; L.op=1; } if(t>=26.7&&t<35.35) L.sh=t<26.86?.35:1; if(t>=35.35){ L.sh=0; L.op=1; L.sn=1.9; }
  /* 书：先摞在床尾，后来一本一本飞去挡窗，再后来给撞飞 */
  var bk=[];
  for(i=0;i<4;i++){ var B=BOOKS[i], w0=winPt(B[0],B[1]), home=[112-(i%2)*2,326-i*8.4], tb=27.3+i*.36; if(t<tb) bk.push([home[0],home[1],30-i*2,8,i,i%2?2:-2]); else if(t<tb+.3){ var q=arcP(t,tb,.3,home,w0,18,6); bk.push([q[0],q[1],B[2],B[3],i,(t-tb)*300]); } else if(t<34.95) bk.push([w0[0]+(inR(t,30.5,33.4)?((Math.floor(t*15)%2)?.8:-.8):0),w0[1],B[2],B[3],i,0]); else { u=t-34.95; if(u<1.1){ var gx=w0[0]+(i%2?90:46)*u+i*8, gy=w0[1]-110*u*(1+i*.12)+330*u*u; bk.push([gx,Math.min(gy,470+i*18),B[2],B[3],i,u*(i%2?420:-330)]); } else bk.push([w0[0]+(i%2?90:46)*1.1+i*8,470+i*22,B[2],B[3],i,i%2?8:-6]); } }
  /* 小黑冲进来 */
  if(t>33.85){ var hs=[[33.9,330,540],[34.5,150,528]], hp0; if(t<34.5) hp0=[lerp(340,150,stepP(t,33.9,.6,8)),534]; else if(t<34.95) hp0=arcP(t,34.5,.42,[150,534],[92,sillY],46,7); else hp0=[90+(t>36.4?(Math.floor(t*5)%2?.6:0):0),sillY]; P.hei=hp0; O.hei.rot=t<34.95?(t*900)%360:0; O.hei.back=t>=35.3; O.hei.bl=0; if(inR(t,34.94,35.3)) sqO(O.hei,landSq(t,34.94)); if(t>=35.3){ O.hei.sk=.18+.05*Math.sin(t*3); if(inR(t,36.8,39.4)) O.hei.sy=1+.07*(Math.floor((t-36.8)/.3)%2); } }
  if(t>41){ P.fox=[lerp(400,266,stepP(t,41,1,9)),516+(t<42?hopEvery(t,41,.25,.25,4):0)]; P.cat=[lerp(450,334,stepP(t,41.2,1,9)),540+(t<42.2?hopEvery(t,41.2,.25,.25,4):0)]; O.fox.eyes=blinkOn(t,3.1,0)?'blink':'glanceL'; O.cat.eyes=blinkOn(t,3.7,1)?'blink':'glanceL'; }
  /* 蜡烛：雪一卷进来就灭了 */
  if(t>40.55) cd=0; if(inR(t,18.7,20.2)) bend=.6+.3*Math.sin(t*20); if(t>35.35&&t<40.55) bend=.8+.25*Math.sin(t*23);
  if(t>40.55){ fire=.2; dark=.66; }
  roomW(t,{L:L,R:{sn:1,sh:1},hw:hw,fire:fire,on:n,onA:onA});
  if(t>41.5) TD.lit=1;
  /* 窗外的月光，斜着落在地上 */
  if(L.op&&t>35.35) inSk(RSK,RF,function(c){ var g=c.createLinearGradient(80,250,190,590); g.addColorStop(0,'rgba(170,196,240,.15)'); g.addColorStop(.7,'rgba(170,196,240,.06)'); g.addColorStop(1,'rgba(170,196,240,0)'); c.fillStyle=g; for(var q=0;q<3;q++){ c.beginPath(); c.moveTo(62+q*4,200); c.lineTo(98-q*4,200); c.lineTo(262-q*17,610); c.lineTo(126+q*17,610); c.closePath(); c.fill(); } });
  bk.forEach(function(b){ bookW(b[0],b[1],b[2],b[3],b[4],b[5]); });
  candleW(t,cp[0],cp[1],{lit:cd,bend:bend,h:t<20?1:.8});
  if(t>=30.4&&t<34.6||t>=35){ /* 缩在被子底下 */ }
  stage(t,P,O);
  if(inR(t,18.72,20.3)) whirlIn(t,18.72,1.6,winPt(79,230),[130,280],[190,360],.8);
  if(t>39.9) whirlIn(t,39.95,2.5,winPt(79,236),[190,250],[196,556],1);
  if(t>42.05){ var sm=clamp((t-42.05)/.35), ml=clamp((t-46.3)/2.1); ell(196,562,22+ml*8,4,'#2A1C22',.35*sm); snowBall(t,196,545-(1-sm)*6,15.5*(.5+.5*sm),{a:sm*(1-clamp((t-48.2)/.6)*.8),bl:t<42.9?1:t>46.6?clamp((t-46.6)/.5):(blinkOn(t,2.3,.5)?1:0),melt:ml,sk:.26,mx:1,rot:-14}); }
  if(t>41.9) TD.lit=1;
  var lights=[[cp[0],cp[1]-20,t<3.7?120:96,cd*(1-.2*bend)]]; if(onA>0) lights.push([90,250,190,onA*.75*clamp((n-3)/3000+.12)]); if(t>40.6) lights=[[196,548,92,.95*clamp((t-41.8)/.8)],[100,270,86,.75],[290,510,80,.42]]; else if(L.op&&t>35) lights.push([98,250,80,.6]);
  roomLight(t,{fire:fire,dark:dark,hw:hw,lights:lights});
  if(n>0&&t<12.6){ var s=String(n), z=CAM.z, big=n>=MARKS_N; wt(s,p[0]+27,p[1]-37,{size:(big?22:15)/z*1.05*(big&&inR(t,11.7,11.82)?1.3:1),wt:700,c:'#FFE9BC',al:'left',a:1-clamp((t-12.3)/.3),fam:SERIF,glow:'rgba(255,190,90,.9)'}); }
  dongW(t,14.7,100,262,13/1.3); dongW(t,15.4,108,250,14/1.3);
  if(hw>0) huW(t,t<20?12.5:46.5,t<20?14.3:48.6,t<20?150:196,t<20?342:372,{sz:t<20?46:44,to:[34,-46],c2:'#4A2A30',tail:1.2,soft:t>20,a:t>20?.6:.95});
  markOver(t,'zi',{zi:[p[0],p[1]-4]},{zi:{}},'!',14.72,.9);
  sayS('b5',lt,p[0]+4,p[1]-34,{dx:18}); sayS('b9',lt,P.zi[0]+2,P.zi[1]-34,{dx:34,max:190});
  var wq=winPt(80,262); sayS('b10',lt,wq[0],wq[1],{pale:true,dx:36,hold:2.3});
  if(P.hei) sayS('b12',lt,P.hei[0]+6,P.hei[1]-34,{dx:50,max:140});
  if(inR(t,31.6,33.6)) sweatAt(t,31.7,P.zi[0]+19,P.zi[1]-26,1.6);
};
