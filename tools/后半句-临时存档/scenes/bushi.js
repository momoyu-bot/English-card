/* ===================== 八 · 不是风 ===================== */
DRAW.bushi=function(lt){
  var t=lt, P={}, O=trio(), i, ho; TD.lit=1;
  if(t>=20.05&&t<22.7){
    /* 外头：风刮得正紧，房子一声不吭，睁着两只眼睛 */
    shotK(t,[[20.05,196,318,.455,395],[22.7,196,318,.475,395]]);
    ho={e:inR(t,21.3,21.42)?'shut':'wide',lit:.55,ly:0}; sceneW(t,'storm',ho,{wd:1.9,hz:830}); stormSnow(t,{n:230,sp:1.7}); gustFx(t,20.2,1.3,{a:.5,n:12,c:'#DCE6F8'}); gustFx(t,21.3,1.3,{a:.5,n:12,c:'#DCE6F8'}); driftChar(t,20.2,'是',92,140,26);
    return;
  }
  var bang=25.1, op=t>=bang, hush=t>=17.5&&t<bang;
  P.fox=SEAT.fox.slice(); P.hei=SEAT.hei.slice(); P.cat=SEAT.cat.slice(); P.zi=[172,556]; O.hei.bl=tiredBl(t);
  if(t<22.7) shotK(t,[[0,184,452,1.42,350],[3.2,184,452,1.42,350],[5,126,396,1.4,345],[11,122,392,1.44,345],[11.8,170,400,1.16,340],[17.3,176,380,1.1,340],[18.4,180,352,1.02,335],[20.05,180,350,1.02,335]]);
  else shotK(t,[[22.7,180,340,1.03,330],[25.05,180,338,1.05,330],[25.3,180,338,1.05,330],[26.9,118,330,1.62,330],[30.6,116,328,1.72,330],[32.4,116,330,1.5,330],[34.6,150,372,1.2,330],[37,152,374,1.2,330]]);
  /* 小紫：蹦上床，指着墙上的道道 */
  if(t<3.3){ O.zi.rot=t<1.6?-104:-60; } else if(t<5){ P.zi=t<3.75?[172,556+hopY(t,3.35,.34,12,6)]:t<4.6?[lerp(172,126,stepP(t,3.8,.7,7)),556+hopEvery(t,3.8,.2,.2,4)]:arcP(t,4.6,.38,[126,556],[96,327],30,8); O.zi.rot=t<3.8?16:-70; }
  else if(t<14.6){ P.zi=[96,327]; O.zi.rot=t<8.3?LOOK.upL+(Math.floor(t/.35)%2?16:-10):t<11.4?LOOK.right-6+(inR(t,8.6,10.6)?(Math.floor((t-8.6)/.3)%2?12:-12):0):LOOK.up+14; if(inR(t,5,5.3)) sqO(O.zi,landSq(t,4.98)); if(inR(t,5.2,7.6)) P.zi[1]+=hopEvery(t,5.2,.48,.26,6); }
  else P.zi=[96,327], O.zi.rot=t<17.4?LOOK.right-6:t<25?LOOK.up+30:t<30.4?-54:30;
  /* 三位你看我、我看你 */
  if(t>8.3&&t<14.5){ O.fox.eyes=blinkOn(t,2.9,.2)?'blink':'glanceU'; O.cat.eyes=blinkOn(t,3.3,1)?'blink':'glanceL'; O.hei.rot=LOOK.left+16; if(t>9) O.hei.bl=blinkOn(t,4,0)?1:.1; }
  if(t>=14.5&&t<17.5){ var k=Math.floor((t-14.5)/.75)%4; O.fox.eyes=k%2?'glanceR':'normal'; O.cat.eyes=k%2?'normal':'glanceL'; O.hei.rot=k<2?LOOK.left:LOOK.right; O.hei.bl=0; }
  if(t>=17.5&&t<25.1){ O.fox.eyes=blinkOn(t,2.6,.3)?'blink':'glanceU'; O.cat.eyes=blinkOn(t,3.1,1.2)?'blink':'glanceU'; O.hei.rot=LOOK.up-4; O.hei.bl=0; }
  if(t>=22.7&&t<30.9){ /* 小黑站到炉子跟前，抬头看着这座房子 */ P.hei=t<23.2?[lerp(SEAT.hei[0],184,stepP(t,22.75,.45,5)),506]:[184,506]; O.hei.rot=LOOK.up; O.hei.sk=.27; O.fox.eyes='glanceU'; O.cat.eyes='glanceU'; }
  if(op){ var j=t-bang; if(j<.5){ P.fox[1]+=hopY(t,bang,.34,12,6); P.cat[1]+=hopY(t,bang+.03,.34,14,6); P.zi[1]+=hopY(t,bang,.34,10,6); O.fox.eyes=O.cat.eyes='squeeze'; } else { O.fox.eyes=t<30.7?'glanceL':'glanceL'; O.cat.eyes='glanceL'; }
    if(t>=26&&t<33){ P.hei=t<26.5?arcP(t,26,.45,[184,506],[128,470],16,6):t<27.1?arcP(t,26.65,.42,[128,470],[122,327],30,8):[122,327]; O.hei.rot=t<27.1?-60:-92; O.hei.bl=0; O.hei.sk=.27; if(inR(t,27.05,27.4)) sqO(O.hei,landSq(t,27.05)); if(t>30.7){ O.hei.rot=LOOK.upR+10; O.hei.sy=1.05; } }
    P.zi=[62,327]; if(t<26.1) P.zi=t<25.6?[96,327+hopY(t,bang,.34,10,6)]:[lerp(96,62,stepP(t,25.7,.3,4)),327]; O.zi.rot=t<30.6?LOOK.up+44:LOOK.upR+8; }
  var hw=0; [.9,6.6,12.6].forEach(function(a){ hw=Math.max(hw,.42*clamp((t-a)/.15)*clamp((a+1.3-t)/.4)); });
  var on=t>5&&t<11.2?MARKS_N*clamp((t-5.1)/1.5):0, onA=.85*clamp((11.2-t)/.6), W1={sh:1,sn:1}, W2={sh:1,sn:1};
  if(hush&&t>22.7){ } if(t<17.5&&hw>.1){ W1.sh=W2.sh=.95; } if(op){ W1={sh:0,op:1,sn:2}; W2={sh:0,op:1,sn:2}; }
  /* 跳出窗去 */
  var gone=false; if(t>=33){ var sp=winPt(82,296); if(t<33.5) P.hei=arcP(t,33.05,.42,[122,327],[sp[0],sp[1]],20,7); else if(t<34.05){ var sq=clamp((t-33.5)/.2); P.hei=[sp[0]+(t>33.8?(t-33.8)*60:0),sp[1]-6]; O.hei.sx=1-.42*sq; O.hei.sy=1+.45*sq; O.hei.alpha=1-clamp((t-33.85)/.2); } else gone=true; O.hei.rot=t<34?LOOK.upR:0; O.hei.bl=0; O.hei.sk=.2; if(gone) P.hei=null;
    if(t>34.2){ var r1=stepP(t,34.2,.6,6); P.fox=[lerp(92,126,r1),lerp(522,470,r1)+hopEvery(t,34.2,.2,.2,6)*(r1<1?1:0)]; P.cat=[lerp(302,206,r1),lerp(526,480,r1)+hopEvery(t,34.25,.2,.2,6)*(r1<1?1:0)]; O.fox.eyes='glanceU'; O.cat.eyes='glanceU'; P.zi=[96,302]; O.zi.rot=LOOK.upR; O.zi.back=t>34.8; } }
  roomW(t,{hw:hw,L:W1,R:W2,fire:t<25.1?.7:.4,on:on,onA:onA});
  if(op) inSk(RSK,RF,function(c){ [[62,98,262,126],[262,298,150,14]].forEach(function(q,k){ var g=c.createLinearGradient(80,250,190,590); g.addColorStop(0,'rgba(170,196,240,.17)'); g.addColorStop(.7,'rgba(170,196,240,.06)'); g.addColorStop(1,'rgba(170,196,240,0)'); c.fillStyle=g; for(var z=0;z<3;z++){ c.beginPath(); c.moveTo(q[0]+z*4,200); c.lineTo(q[1]-z*4,200); c.lineTo(q[2]-z*17,610); c.lineTo(q[3]+z*17,610); c.closePath(); c.fill(); } }); });
  /* 地上还散着昨晚那几本书 */
  [[150,590,34,9,0,8],[262,560,30,8,1,-6],[60,572,26,8,2,8],[306,586,20,7,3,-6]].forEach(function(b){ bookW(b[0],b[1],b[2],b[3],b[4],b[5]); });
  var lit=t<bang?1:0, cy=t<4.6?1:1; candleW(t,214,566,{lit:lit,h:.28,bend:hush?0:.25*Math.sin(t*5)});
  /* 窗台上那一小团雪 */
  var S0=winPt(80,300), sn=op?clamp((t-25.25)/.5)*(t<30.75?1:0):0;
  if(sn>0&&t<30.75) snowBall(t,S0[0]+2,S0[1]-14,14.5*(.6+.4*sn),{a:sn,sk:.27,bl:t<25.9?1:(blinkOn(t,2.1,.3)?1:0),rot:t<28.8?-8:0,mx:0});
  if(t>=30.7&&t<32.4){ var u=t-30.7, L=[]; for(i=0;i<130;i++){ var a=h1(i*3+1)*TAU, rr=Math.sqrt(h1(i*3+2))*15, v=Math.max(0,u-h1(i*3+3)*.35); L.push([S0[0]+2+Math.cos(a)*rr+v*v*120+v*40*(.4+h1(i+9)),S0[1]-14+Math.sin(a)*rr-v*66*(.3+h1(i+19))+Math.sin(v*9+i)*6*v,(1.1+1.5*h1(i+29))*clamp((1.6-u)/.5)]); } dots(L,'#F2F6FC',.95); }
  stage(t,P,O);
  if(op){ whirlIn(t,bang,1.3,winPt(79,240),[150,300],[190,500],.9); whirlIn(t,bang+.05,1.3,winPt(281,240),[230,320],[200,520],.9); if(t>26.4) whirlIn(t,26.4+Math.floor((t-26.4)/1.6)*1.6,1.5,winPt(281,240),[250,330],[250,530],.35); }
  var LG=[[214,552,t<bang?80:10,lit*.95]]; if(on>0) LG.push([90,250,180,onA*.8]); if(op) LG=LG.concat([[S0[0],S0[1]-10,110,.95],[298,250,80,.7],[190,540,150,.5]]); if(P.zi&&t>4.9&&t<14.6) LG.push([96,310,76,.8]);
  roomLight(t,{fire:t<25.1?.75:.42,dark:hush?.44:.52,hw:hw,lights:LG});
  if(hw>.12) huW(t,t<4?.9:t<9?6.6:12.6,(t<4?.9:t<9?6.6:12.6)+1.35,t<4?200:t<9?170:190,t<4?400:392,{sz:46,to:[34,-40],c2:'#4A2A30',tail:1.3,a:.85});
  if(op){ dongW(t,bang+.02,100,306,19,'砰'); dongW(t,bang+.05,300,306,19,'砰'); }
  if(inR(t,14.7,17.2)){ markOver(t,'fox',P,O,'dots',14.9,1.1); markOver(t,'cat',P,O,'dots',15.4,1.1); markOver(t,'hei',{hei:[P.hei[0]+6,P.hei[1]-6]},O,'dots',15.9,1.1); }
  sayS('h2',lt,P.zi[0]+2,P.zi[1]-34,{dx:20}); sayS('h3',lt,P.zi[0]+4,P.zi[1]-34,{dx:34,max:190}); sayS('h4',lt,P.zi[0]+4,P.zi[1]-34,{dx:34,max:190}); sayS('h5',lt,P.zi[0]+4,P.zi[1]-34,{dx:40,max:190});
  if(P.hei){ sayS('h9',lt,P.hei[0]+2,P.hei[1]-34,{dx:26}); sayS('h11',lt,P.hei[0]+2,P.hei[1]-34,{dx:26}); }
};
