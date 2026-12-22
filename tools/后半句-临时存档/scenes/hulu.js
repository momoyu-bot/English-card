/* ===================== 尾 · 呼噜 =====================
   原著第三十四章，最后一句 */
var HULU_X=2500;
/* 背风的那一块是平的，房子好趴着 */
function septG(x){ var f=smooth((Math.abs(x-HULU_X)-300)/420); return lerp(hillG(HULU_X)+4*Math.sin(x*.02),hillG(x),f); }
DRAW.hulu=function(lt){
  var t=lt, P={}, O=O6(), i, ho, hx=HULU_X, W9={legs:[0,0,0,0]}, hy=septG(hx)+4, by=hy; TD.lit=0;
  if(t<3.75){
    /* 小紫又上山来了；荆棘上挂着那顶礼帽，里头住了一窝鸟 */
    var x=lerp(-760,-628,stepP(t,.2,2.4,18)); shotK(t,[[0,-690,612,1.24,350],[3.75,-640,574,1.24,350]]);
    sceneW(t,'sept',null,{wd:.4,hz:820,hd:.95});
    P.zi=[x,hillG(x)+(t>.2&&t<2.6?hopEvery(t,.2,.3,.3,6):0)]; O.zi.rot=t<2.6?16:LOOK.up+20; suitcase(P.zi[0]-26,P.zi[1],1); stage(t,P,O);
    var nx=-650+82, ny=hillG(-650)-118; inLocal(nx,ny,1.25,0,2.95,function(c){ fRR(c,-13.5,-3,27,4.6,2,'#453E6B'); fR(c,-9,-19,18,17,'#453E6B'); fR(c,-9,-6.4,18,3.6,'#B58BE8'); }); for(i=0;i<9;i++) line([nx-15+i*3.4,ny-3,nx-17+i*3.8,ny-7-3*h1(i)],'#A98A5C',1.4);
    lapwingW(t,nx-2,ny-13+(Math.floor(t*2)%2?0:-1),1.1,0,'#3A4452'); [0,1].forEach(function(k){ dot(nx+8+k*6,ny-7-(Math.floor(t*3+k)%2)*1.6,3.3,'#C9A982'); dot(nx+9+k*6,ny-8-(Math.floor(t*3+k)%2)*1.6,.7,'#2A2230'); });
    if(t>2.7) markOver(t,'zi',P,O,'!',2.75,.9);
    return;
  }
  if(t<10){
    /* 山顶上空了：四个方方的坑。往下看 */
    shotK(t,[[3.75,180,470,.655,400],[6.6,180,470,.67,400],[7.2,250,470,.64,400],[9.2,hx-60,hy-190,.42,400],[10,hx-40,hy-190,.43,400]]);
    ho={legs:W9.legs,e:'shut',lit:0,sk:.05,chim:1};
    sceneW(t,'sept',CAM.x>900?ho:null,{wd:.32,hz:lerp(820,1500,clamp((CAM.x-300)/1500)),hx:hx,hy:hy,hd:.95,G:septG});
    if(CAM.x<900){ pitsW(180,502,HK); fenceW(hillG,-352,4,1.15,'#8A6650'); sheepW(t,520,hillG(520)+34,1.7); sheepW(t,-60,hillG(-60)+60,1.8,{flip:1});
      P.zi=[lerp(-140,176,stepP(t,3.8,1.4,12)),502+(t<5.2?hopEvery(t,3.8,.3,.3,6):0)]; O.zi.r=20; O.zi.rot=t<5.2?20:t<6?LOOK.downR:t<6.6?LOOK.downL:LOOK.right; suitcase(P.zi[0]-32,P.zi[1],1.2); if(t>5.3) markOver(t,'zi',{zi:[P.zi[0]+4,P.zi[1]-10]},O,'q',5.4,1.2); stage(t,P,O); }
    else { var c0=chimW(hx,hy,ho); smokeW(t,c0[0],c0[1],2.6,0,.75,'#FFFFFF'); }
    return;
  }
  /* 房子趴在背风的坡底下，睡着 */
  var bre=Math.sin((t-16.4)/4.4*TAU-Math.PI/2), snore=t>15.6; ho={legs:W9.legs,e:'shut',lit:0,sk:.05,chim:1,sy:1+.012*bre+(inR(t,16.4,18.6)?.016:0),sx:1-.006*bre};
  var CLX=hx+(201-HMX)*HK, CLY2=by-49*HK*ho.sy; /* 右边钳子的上沿 */
  function cx9(dx){ return CLX+dx+HSK*0+.05*49*HK; }
  var ZX=hx+214, ZY=septG(hx+214)+56, slp=t>30.9;
  if(t<13) shotK(t,[[10,hx-40,hy-190,.43,400],[13,hx+20,hy-150,.72,400]]);
  else if(t<16.1) shotK(t,[[13,CLX-14,CLY2+18,1.3,330],[16.1,CLX-10,CLY2+18,1.36,330]]);
  else if(t<21.2) shotK(t,[[16.1,hx+62,hy-250,.56,390],[21.2,hx+62,hy-256,.55,390]]);
  else if(t<24.3) shotK(t,[[21.2,ZX+26,ZY-112,1.24,345],[24.3,ZX+24,ZY-96,1.4,345]]);
  else if(t>=29.7) shotK(t,[[29.7,ZX+24,ZY-108,1.34,345],[32.2,ZX+24,ZY-112,1.28,345],[36.8,hx+62,hy-176,.575,408],[48,hx+62,hy-182,.55,416]]);
  if(t>=24.3&&t<29.7){
    /* 本子 */
    flat(); skyS([[0,'#C9A2CC'],[1,'#8F6C98']]); for(i=0;i<26;i++) ell(h1(i*3)*360,h1(i*3+1)*640,26+30*h1(i*3+2),18+18*h1(i+7),HEA[i%3],.34); veilAll('#6A4C74',.18);
    var zq=1+.03*clamp((t-24.3)/5); notebookW(180,316,2.56*zq,-3,1,function(c){
      c.fillStyle='#5A4A56'; c.textBaseline='middle'; c.textAlign='left'; c.font='500 5.6px '+KAI; c.fillText('一八〇一年，冬',-53,-33); c.font='600 12.5px '+KAI; var nm=['呼','啸','山','庄']; nm.forEach(function(s,k){ c.fillText(s,-55+k*13,-10); });
      c.font='400 5px '+KAI; ['没有门。','屋里都歪着。','道道：7304 ＋ 1','三百零一年。'].forEach(function(s,k){ c.fillText(s,9,-33+k*12); });
      /* 小小一幅画：戴屋顶的 Clawd */ fR(c,-46,17,30,17,'#d47f59'); fR(c,-51,25.5,5,4,'#d47f59'); fR(c,-16,25.5,5,4,'#d47f59'); fR(c,-48,13.4,34,3.8,'#5B576D'); fR(c,-44,10,26,3.6,'#6C687F'); fR(c,-25,4,4.6,7,'#7E5C55'); if(t<25.4){ fR(c,-41,21.6,1.8,4.6,'#120d1d'); fR(c,-22.6,21.6,1.8,4.6,'#120d1d'); } else { fR(c,-42.8,24,5.2,1.7,'#120d1d'); fR(c,-24.4,24,5.2,1.7,'#120d1d'); }
      var k1=clamp((t-25.3)/.35), k2=clamp((t-26.1)/.7); c.strokeStyle='#8C5BD8'; c.lineCap='round'; c.lineWidth=1.5; if(k1>0){ c.beginPath(); c.moveTo(-42.5,-7); c.lineTo(-42.5+13*k1,-7-7*k1); c.stroke(); if(k1>=1&&t>25.75){ var k3=clamp((t-25.75)/.25); c.beginPath(); c.moveTo(-42,-14); c.lineTo(-42+12.6*k3,-14+8*k3); c.stroke(); } }
      if(k2>0){ c.save(); c.beginPath(); c.rect(-43,-30,14*k2,15); c.clip(); c.fillStyle='#8C5BD8'; c.font='700 12.5px '+KAI; c.fillText('噜',-42,-23.4); c.restore(); if(k2>=1){ c.lineWidth=.9; c.beginPath(); c.moveTo(-38,-15.8); c.lineTo(-36,-13.8); c.lineTo(-34,-15.8); c.stroke(); } }
    });
    var pn=t<25.3?[250,214]:t<26.1?[150+clamp((t-25.3)/.7)*30,246]:[152+clamp((t-26.1)/.7)*34+Math.sin(t*30)*2*(t<26.8?1:0),214+Math.cos(t*26)*4*(t<26.8?1:0)]; if(t>27) pn=[262,190]; inLocal(pn[0],pn[1],1.7,0,-.7,function(c){ fP(c,[0,0,4,-3.4,30,-3.4,30,3.4,4,3.4],'#B58BE8'); fP(c,[0,0,4,-3.4,4,3.4],'#F3E3C8'); fR(c,28,-3.4,5,6.8,'#F29BC0'); });
    if(t>26.9) spark(t,26.95,176,250,'#FFF4C8',8);
    return;
  }
  sceneW(t,'sept',ho,{wd:.26,hz:1500,hx:hx,hy:hy,hd:.95,G:septG});
  var c1=chimW(hx,hy,ho); smokeW(t,c1[0],c1[1],2.6,0,.7,'#FFFFFF');
  /* 房子脚底下埋进石楠里 */
  heathW(t,septG,{c:SKY.sept.he,f:SKY.sept.hf,dn:10,sp:40,dens:.98,sd:410,big:1.15,wd:.3,fn:16});
  sheepW(t,hx-420,septG(hx-420)+46,1.5,{}); sheepW(t,hx+520,septG(hx+520)+30,1.45,{flip:1});
  P.hei=[cx9(20),CLY2]; P.fen=[cx9(-14),CLY2]; O.hei.sk=.34; O.fen.sk=.28; O.hei.rot=6; O.fen.rot=-14; O.hei.bl=O.fen.bl=1; var b2=Math.floor(t/.9)%2; O.hei.sy=1-.05*b2; O.hei.sx=1+.04*b2; O.fen.sy=1-.04*(1-b2);
  P.fox=[hx-150,septG(hx-150)+24]; O.fox.eyes='asleep'; O.fox.rows=FOX_DROOP; O.fox.sk=.1; P.cat=[hx+22,septG(hx+22)+30]; O.cat.eyes='asleep'; O.cat.sk=.1; P.fox[0]=hx-128;
  if(t>=21){ P.zi=[ZX,ZY]; O.zi.sk=slp?.26:0; O.zi.rot=slp?6:t<24.3?LOOK.downR+10:(t<30.6?LOOK.up+30:6); O.zi.bl=slp?1:(inR(t,30.1,30.9)?.7:blinkOn(t,2.6,.2)?1:0); if(slp){ O.zi.sy=1-.05*(Math.floor((t+.3)/.9)%2); O.zi.sx=1+.04*(Math.floor((t+.3)/.9)%2); } if(inR(t,30.2,30.7)) O.zi.sy=1.12; if(inR(t,30.92,31.28)) sqO(O.zi,landSq(t,30.92)); }
  else P.zi=t<16.2?null:[hx+470-stepP(t,16.4,3.4,26)*256,0], P.zi&&(P.zi[1]=septG(P.zi[0])+52+(t<19.8?hopEvery(t,16.4,.34,.34,3):0)), O.zi.rot=-70;
  stage(t,P,O);
  if(P.zi&&t>=21) notebookW(ZX+40,ZY-4,.2,slp?14:-6,1);
  /* 蓝铃花、小飞虫 */
  [[-300,30,1.7],[-236,54,2.1],[-50,76,2.3],[104,84,2.4],[300,72,2.2],[396,34,1.8],[ZX-hx-44,ZY-septG(ZX)+4,1.7],[ZX-hx+76,ZY-septG(ZX)+6,1.8]].forEach(function(q){ harebell(t,hx+q[0],septG(hx+q[0])+q[1],q[2],1); });
  for(i=0;i<13;i++) littleMoth(t,i,hx-330,hy-150,hx+420,hy+40,.95);
  [[P.hei,0],[P.fen,1.1],[P.fox,.5],[P.cat,1.6]].forEach(function(q,k){ if(!q[0]||t<13&&t>=10&&CAM.z<.5||k===1&&CAM.z<.8) return; zzT(t,q[0][0]+(k<2?16:18),q[0][1]-(k<2?34:44),q[1],'#FFFFFF',(k<2?11:12)/Math.pow(CAM.z,.35)); }); if(slp) zzT(t,ZX+18,ZY-34,.8,'#FFFFFF',11/Math.pow(CAM.z,.35));
  /* 呼——噜—— */
  if(snore){ var cyA=[[16.3,18.7,'呼'],[18.7,21.1,'噜'],[33.2,35.4,'呼'],[35.4,37.8,'噜'],[38.0,40.2,'呼'],[40.2,42.6,'噜'],[42.8,45,'呼'],[45,47.6,'噜']]; cyA.forEach(function(h){ if(t>=h[0]&&t<h[1]&&t<40.3) huW(t,h[0],h[1],c1[0]+(h[2]==='噜'?-6:14),c1[1]-28,{ch:h[2],sz:t<30?170:110,to:[t<30?30:20,t<30?-150:-90],soft:1,sk:.08,noTail:1,c:'#FFFFFF',a:t<40.4?.95:.5}); }); }
};
