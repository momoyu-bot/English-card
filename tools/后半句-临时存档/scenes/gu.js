/* ===================== 五 · 直的 ===================== */
function hatOn(p,o,r,wd,a){ beaverHat(p[0]+skTop(o,r)*.86,p[1]-r*(o.sy||1),r,wd,a); }
DRAW.gu=function(lt){
  var t=lt, P={}, O=O6(), i;
  if(t<18.3){
    shotK(t,[[0,150,330,1,320],[3,150,330,1,320],[4.4,180,330,1,320],[6.2,180,330,1,320],[8.2,180,384,1.42,330],[14.6,180,384,1.5,330],[15.2,180,330,1.02,320],[18.3,180,330,1.02,320]]);
    var wk=clamp((t-14.8)/3), wn=t<14.8?0:Math.min(5,Math.floor((t-14.8)/.6)+1);
    /* 两只：从左边山坡上滚下来，停住，还是歪的 */
    function down(t0,x1,y1){ var L=[[t0,-40,262],[t0+.7,14,330],[t0+1.5,46,430],[t0+2.3,x1,y1]]; return kp2(t,L,14); }
    var fIn=t>=10.75, a1=down(.35,86,540), b1=down(.6,48,552);
    P.hei=b1; O.hei.sk=t<2.9?0:.3; O.hei.rot=t<2.9?t*620%360:(t<6?(Math.floor((t-3)/.6)%2?-30:30):LOOK.upR-6); O.hei.bl=t<2.9?1:undefined; if(inR(t,2.9,3.3)) sqO(O.hei,landSq(t,2.9));
    if(t>=7.35){ P.hei=t<8.3?[lerp(48,96,stepP(t,7.45,.8,7)),552+hopEvery(t,7.45,.27,.27,4)]:[96,552]; O.hei.rot=t<12?30:(t<14.6?16:LOOK.upR); }
    if(t<7.3){ P.fen=a1; O.fen.sk=t<2.65?0:.3; O.fen.rot=t<2.65?t*600%360:(t<6?(Math.floor((t-2.8)/.6)%2?34:-26):10); O.fen.bl=t<2.65?1:undefined; if(inR(t,2.65,3.05)) sqO(O.fen,landSq(t,2.65)); }
    else if(!fIn){ P.fen=t<7.8?arcP(t,7.3,.45,[86,540],[112,488],20,6):t<8.4?arcP(t,7.95,.42,[112,488],[126,472],14,6):[126,472]; O.fen.rot=LOOK.right-22; O.fen.sk=t<9.3?.3:.3+stepK((t-9.3)*1.0*4,1)/4*.34; if(t>9.3&&t<10.7) P.fen[0]+=(Math.floor(t*12)%2?.6:-.6); }
    else { /* 栽进去了 */ var q=t<11.25?arcP(t,10.75,.48,[134,470],[150,452],16,7):[150,452]; P.fen=q; O.fen.rot=t<11.25?(t-10.75)*700:-60; O.fen.sk=t<11.25?0:.3; O.fen.bl=t<11.6?1:undefined; if(inR(t,11.25,11.6)) sqO(O.fen,landSq(t,11.25)); O.fen.r=15; }
    /* 猫：端端正正 */
    var cp=[180,417]; O.cat.eyes=blinkOn(t,3.3,.2)?'blink':'normal'; O.cat.rows=CAT_UP; if(t<6) O.cat.rows=CAT.rows;
    if(t>=11.25){ O.cat.eyes=t<12?'glanceD':'normal'; O.cat.rows=CAT.rows; }
    if(t>=12.1){ if(t<12.55) cp=arcP(t,12.1,.4,[180,417],[196,452],10,6); else if(t<13.1) cp=[196,452]; else if(t<13.55) cp=arcP(t,13.1,.42,[196,452],[164,417],12,6); else cp=[164,417]; O.cat.flip=t>=12.1&&t<13.1?1:0;
      if(t>=12.7){ var mx=catMouth(cp[0],cp[1],{flip:O.cat.flip,sc:SC}); P.fen=t<13.7?[mx[0]+(O.cat.flip?-15:15),mx[1]+16]:[211,417]; O.fen.sk=.3; O.fen.r=t<13.7?14:16; O.fen.rot=-20; O.fen.bl=undefined; if(inR(t,13.7,14.05)) sqO(O.fen,landSq(t,13.7)); } if(t>13.7) O.cat.eyes=t<14.5?'happy':(blinkOn(t,2.1,.2)?'blink':'normal'); }
    /* 五个礼拜，一个礼拜直一点 */
    if(wn>0) O.fen.sk=[.3,.24,.18,.12,.06,0][wn];
    if(t>17.2){ P.hei=[96-stepP(t,17.2,1,9)*140,552]; O.hei.rot=-110; } O.hei.snow=wn>1&&t<17.2?.09*(wn-1):0;
    P.cat=cp; valleyW(t,{sh:clamp((t-10.95)/.1)*clamp((12.6-t)/1)});
    if(wn>0){ ell(180,205,11.6,11.6,'#EAF2F8'); wt(String(wn),180,205.6,{size:15,wt:700,c:'#A3283F',al:'center',bl:'middle',fam:SERIF}); }
    /* 屋里头的先画（窗台挡着脚），外头的后画 */
    var inside={cat:P.cat}, outside={hei:P.hei}; if(fIn) inside.fen=P.fen; else outside.fen=P.fen;
    ctx.save(); worldT(); ctx.beginPath(); ctx.rect(116,272,128,186); ctx.setTransform(1,0,0,1,0,0); ctx.clip(); stage(t,inside,O); if(wn>=2) hatOn([P.fen[0],P.fen[1]-(t<15.5?(1-clamp((t-15.4)/.1))*14:0)],O.fen,16,0,1); ctx.restore();
    stage(t,outside,O);
    if(t<3.4) windLines(t,{n:10,a:.5*clamp((3.2-t)/1),c:'#FFFFFF',y0:0,y1:190,sl:.1,th:4,sp:1});
    calmSnow(t,{n:80});
    if(wn>0){ var nt=((t-14.8)%.6)<.26?1:0; if(nt) veilAll('#24305C',.42); }
    if(inR(t,11.2,12)) for(i=0;i<5;i++) spark(t,11.2+i*.06,180+(i-2)*8,318,'#E8F6FF',5);
    if(inR(t,11.3,12.3)) bangAt(t,11.3,184,366,'#FFF3D6');
    return;
  }
  /* 山顶：它回来了，站得笔直 */
  shotK(t,[[18.3,520,404,1.24,330],[25.6,516,404,1.26,330],[28.4,530,404,1.26,330],[36,530,406,1.3,330]]); TD.lit=0;
  var gA=25.65, g=clamp((t-gA)/.15)*clamp((gA+1.5-t)/.5), r=17, ho={lx:5,e:inR(t,22.6,22.75)||inR(t,30.4,30.55)?'shut':'bar'};
  if(t>27.2) ho.lx=2; if(inR(t,gA+.2,gA+2)) ho.e='wide';
  P.fen=[lerp(668,566,stepP(t,18.3,1.6,15)),500]; if(t<19.9) P.fen[1]+=hopEvery(t,18.3,.32,.32,4); O.fen.sk=0; O.fen.rot=t<20?-60:t<gA+.25?-92:t<28.2?LOOK.right:t<34.4?LOOK.right-10:(t<35.2?LOOK.right+10:-96);
  P.hei=[lerp(330,486,stepP(t,18.5,1.4,14)),500]; if(t<19.9) P.hei[1]+=hopEvery(t,18.5,.24,.24,9); O.hei.sk=.3; O.hei.rot=LOOK.right-8;
  if(t>=23.6&&t<gA){ var st=stepP(t,23.7,.6,5); O.hei.sk=.3*(1-st); O.hei.sy=1+.1*st; O.hei.sx=1-.04*st; O.hei.bl=0; O.hei.rot=lerp(50,-8,st); if(st>=1) P.hei[0]+=(Math.floor(t*20)%2?.7:-.7); }
  if(t>=gA){ var q2=rollOff(t,gA,486,800,1.15,17); if(q2[0]>536&&q2[0]<596) q2[1]-=34*Math.sin((q2[0]-536)/60*Math.PI); P.hei=[q2[0],q2[1]]; O.hei.rot=q2[2]; O.hei.sk=0; O.hei.bl=1; if(q2[0]>=795) O.hei.hide=true; }
  /* 猫上来了：毛都吹到了一边 */
  if(t>28.1){ P.cat=[lerp(720,604,stepP(t,28.2,1.7,14)),501+(t<29.9?hopEvery(t,28.2,.3,.3,3):0)]; O.cat.sk=.5+.12*(Math.floor(t*7)%2); O.cat.eyes=t<30.8?'squeeze':(blinkOn(t,1.5,0)?'blink':'normal'); O.cat.rows=CAT_OUT; P.fen[0]=lerp(566,532,stepP(t,28.4,.5,4)); }
  sceneW(t,'win',ho,{wd:.95+.9*g,hz:760,mid:function(){ var c=chimW(180,500,ho); smokeW(t,c[0],c[1],2.2,.9,.9,SKY.win.sm); }});
  stage(t,P,O); hatOn(P.fen,O.fen,r,.7+.3*Math.sin(t*9)+.5*g);
  if(P.cat){ var L=[]; for(i=0;i<9;i++){ var u=(t*1.1+h1(i+7))%1; L.push([P.cat[0]+20+u*70,P.cat[1]-16-h1(i+17)*28+Math.sin(u*7+i)*5,2.6,2.6]); } rects(L,'#EFE2CF',.9); }
  stormSnow(t,{n:80,sp:.8+.6*g,a:.95});
  if(g>.05) gustFx(t,gA-.05,1.2,{a:.6,n:10,y0:200,y1:560,c:'#FFFFFF'});
  sayS('e8',lt,P.fen[0]+2,P.fen[1]-48,{dx:-4}); if(P.cat) sayS('e12',lt,P.cat[0]-2,P.cat[1]-50,{dx:-30,max:170});
};
