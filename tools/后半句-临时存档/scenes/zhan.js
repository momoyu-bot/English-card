/* ===================== 九 · 站起来 ===================== */
/* 走路：四条腿踩在高高低低的坡上，各伸各的长短；ph 是走到第几步。返回房子的样子、脚底 y */
function walkHouse(hx,G,ph,base,o){
  o=o||{}; var L=[], gy=[], mx=-1e9, mn=1e9, i, k=o.k||HK; for(i=0;i<4;i++){ var x=hx+(CL_LEGS[i]+7.5-HMX)*k, y=G(x); gy.push(y); if(y>mx) mx=y; if(y<mn) mn=y; }
  var body=mn-base*k, f=ph-Math.floor(ph), odd=Math.floor(ph)%2; for(i=0;i<4;i++){ var up=((i%2)===odd)?Math.sin(Math.PI*stepK(f,8))*o.lift||0:0; L.push(Math.max(3,(gy[i]-body)/k-up)); }
  var m=Math.max(L[0],L[1],L[2],L[3]); return {legs:L, foot:body+m*k};
}
DRAW.zhan=function(lt){
  var t=lt, P={}, O=O6(), ho, i, u; TD.lit=1;
  if(t<12.75){
    /* 又是钳子底下，跟二十年前那一夜一个镜头 */
    var cl=t>8.5&&t<10.3; if(cl) shotK(t,[[8.5,350,290,2.3,330],[10.3,352,290,2.5,330]]); else shotK(t,[[0,472,368,1.16,330],[3.3,500,376,1.16,330],[8.5,506,378,1.16,330],[12.75,430,336,1.02,335]]);
    ho={lit:t<9.3?.75:1,lx:7,ly:4,e:'wide'}; if(t>6.6&&t<8.5){ ho.ly=6; ho.e='half'; } if(cl) ho.e=t<9.4&&t>8.75?'shut':'wide'; if(t>=10.3){ ho.lx=7; ho.ly=2; ho.e=inR(t,11.5,11.64)?'shut':'wide'; }
    /* 小黑追着那一缕雪，往右跑 */
    if(t<4){ var x=lerp(250,850,stepP(t,.1,3.6,36)); P.hei=[x,hillG(x)+hopEvery(t,0,.24,.24,13)]; O.hei.sk=.3; O.hei.rot=30; O.hei.bl=0; }
    sceneW(t,'storm',ho,{wd:1.35,hz:770,mid:function(){ var c=chimW(180,500,ho); smokeW(t,c[0],c[1],1.8,1,.5,SKY.storm.sm); }});
    if(t<4.4){ var hx=lerp(380,1010,clamp((t-.1)/3.6)), L=[]; for(i=0;i<90;i++){ var a=h1(i*3+1)*TAU+t*5, r=(6+22*h1(i*3+2)); L.push([hx+Math.cos(a)*r-h1(i+5)*50,hillG(hx)-60+Math.sin(a)*r*.6+Math.sin(t*4)*10,1+1.4*h1(i+7)]); } dots(L,'#FFFFFF',.95); }
    stage(t,P,O);
    /* 二十年前的影子，在同一个地方又走了一遍 */
    if(t>3.4&&t<6.9){ var ga=fade(t,3.5,6.7,.4)*.6, x1=lerp(500,760,stepP(t,3.5,2.4,22)), kA=A; A*=ga; var g1={sk:.3,rot:LOOK.downR+22,bl:.4,ring:null,col:'#0B0A16'}; act(t,'hei',[x1,hillG(x1)],g1); var P2=t<4.7?[500,CLY]:t<5.15?arcP(t,4.7,.42,[500,CLY],[548,500],26,7):[lerp(548,730,stepP(t,5.15,1.4,13)),0]; if(t>=5.15) P2[1]=hillG(P2[0])+hopEvery(t,5.15,.2,.2,9); act(t,'fen',P2,{sk:.3,rot:LOOK.right-14,bl:0,ring:null}); A=kA; huW(t,4.4,6.8,500,206,{sz:92,to:[70,-14],c2:'#4E5A86',tail:1.6,a:.42}); }
    stormSnow(t,{n:190,sp:cl?.6:1.35,a:cl?.6:1}); driftChar(t,1.1,'小',300,130,26);
    if(t>=10.4) { }
    return;
  }
  if(t<22.35){
    /* 三百年没挪过的地方：一条腿，一条腿，往外拔 */
    var med=t>=16.8&&t<18.85, T0=[13.3,14.25,15.15,16], Lg=[0,0,0,0], rt=0, sh=0;
    if(med) shotK(t,[[16.8,204,330,.8,350],[18.85,204,330,.83,350]]); else shotK(t,[[12.75,186,330,.43,405],[16.8,186,330,.44,405],[18.85,186,330,.43,405],[21.4,186,290,.405,400],[22.35,186,286,.4,400]]);
    [3,0,2,1].forEach(function(lg,k){ var v=t-T0[k]; if(v>0) Lg[lg]=5*stepK(clamp(v/.24)*4,1)/4; if(v>-.25&&v<.3) sh=Math.max(sh,1-Math.abs(v-.05)*3); });
    if(t>T0[0]&&t<T0[1]) rt=-1.4; else if(t>=T0[1]&&t<T0[2]) rt=1.2;
    if(t>=18.95){ var up=stepK(clamp((t-19.25)/1.7)*9,1)/9; for(i=0;i<4;i++) Lg[i]=lerp(5,44,up); if(t>19&&t<21.1) sh=.8; }
    ho={lit:1,ly:t<18.95?3:0,lx:t<18.95?0:4,e:inR(t,18.95,20.4)?'squeeze':(inR(t,13,13.14)||inR(t,21.7,21.84)?'shut':'wide'),legs:Lg,rot:rt,sx:inR(t,18.95,19.25)?1.05:1,sy:inR(t,18.95,19.25)?.94:(inR(t,19.25,20.95)?1.03:1),snow:t<20.2?1:.35,sk:.1};
    if(sh>0){ CAM.x+=(h1(Math.floor(t*24))-.5)*(med?3:9)*sh; CAM.y+=(h1(Math.floor(t*24)+50)-.5)*(med?3:9)*sh; }
    sceneW(t,'storm',ho,{wd:1.3,hz:830,mid:function(){
      /* 灯光从窗里照出来 */ if(t>19.6) [70,158].forEach(function(ex){ var q=hp(180,500,ho,ex+6,88); beamW(q,14,620,130,.55*clamp((t-19.6)/.8)); });
    }});
    /* 拔出来的坑、裂开的土 */
    CL_LEGS.forEach(function(q,k){ var v=t-T0[[1,3,2,0][k]]; if(v<=0) return; var x=180+(q-HMX)*HK, w=15*HK; poly([x-5,502,x+w+5,502,x+w-2,502+15*clamp(v*4),x+4,502+17*clamp(v*4)],'#3B2E38'); line([x-16,505,x-26,514,x-40,512],'#6B7392',2.4,.8); line([x+w+14,506,x+w+30,515],'#6B7392',2.4,.8); });
    [3,0,2,1].forEach(function(lg,k){ var x=180+(CL_LEGS[lg]+7-HMX)*HK; debrisW(t,T0[k],x,500,9,{c:['#3E3040','#DCE4F2','#5A4238'],s:8,w:60,vx:170,vy:150,fl:560}); });
    if(t>19){ for(i=0;i<4;i++) debrisW(t,19.3+i*.38,180+(CL_LEGS[i]+7-HMX)*HK,506,10,{c:['#3E3040','#DCE4F2','#5A4238'],s:9,w:90,vx:210,vy:190,fl:580}); [70,130,190,250].forEach(function(dx,k){ var v=t-19.5-k*.16; if(v>0&&v<1.4){ var y=130-(hUp(ho)*HK)+v*v*420; ell(-20+dx*1.6,Math.min(y,506),34,13,'#EEF3FA',clamp((1.4-v)/.3)); } }); }
    if(med){ /* 三位挤在窗口 */
      var wl=hp(180,500,ho,74,97), wr=hp(180,500,ho,162,97); act(t,'zi',[wl[0],wl[1]+6],{sx:.84,sy:1.04,rot:-20,r:16}); act(t,'fox',[wr[0]-7,wr[1]+8],{cw:1.5,ch:3.4,sk:0,outA:1,eyes:'glanceL'}); act(t,'cat',[wr[0]+9,wr[1]+8],{cw:1.5,ch:3.4,sk:0,outA:1,eyes:'blank'}); }
    stormSnow(t,{n:180,sp:1.25});
    if(med) sayS('i6',lt,hp(180,500,ho,74,80)[0]+6,hp(180,500,ho,74,80)[1]-6,{dx:34});
    return;
  }
  if(t<24.7){
    /* 屋里：一歪，全滚起来了 */
    var ang=t<23.05?-9:t<23.75?8:-6, tq=t<22.5?0:ang; shot(180,392,1.08,345);
    var sl=t<22.5?0:t<23.05?-stepP(t,22.5,.5,6):t<23.75?lerp(-1,1,stepP(t,23.05,.6,7)):lerp(1,-.5,stepP(t,23.75,.6,7));
    P.fox=[150+sl*70,524]; P.cat=[218+sl*82,532]; P.zi=[182+sl*128,556]; O.fox=trio().fox; O.cat.sk=.1; O.fox.eyes='squeeze'; O.cat.eyes='squeeze'; O.cat.stretch=0; O.zi.rot=sl*430; O.zi.bl=0; O.cat.flip=sl<0?1:0;
    roomW(t,{L:{sh:0,op:1,sn:2},R:{sh:0,op:1,sn:2},fire:.6}); 
    [[150,590,34,9,0],[262,570,30,8,1],[90,578,26,8,2],[230,596,20,7,3]].forEach(function(b,k){ bookW(clamp((b[0]+sl*(90+k*26)-20)/340)*340+20,b[1],b[2],b[3],b[4],sl*20); });
    for(i=0;i<3;i++){ var v=t-22.6-i*.35; if(v>0){ var py=Math.min(292+v*v*430,560+i*10); inLocal(150+i*40+sl*60,py,1,0,v*5,function(c){ fE(c,0,0,9,9,'#8D8A94'); fE(c,0,0,6,6,'#B9B6C0'); }); } }
    stage(t,P,O); roomLight(t,{fire:.7,dark:.4,lights:[[180,520,150,.5]]}); tiltAll(tq,1.17);
    return;
  }
  if(t<31.05){
    /* 下山：两扇窗像两盏灯，往前照着 */
    var wk=clamp((t-24.7)/6.35), hx3=lerp(330,1720,wk), W3=walkHouse(hx3,hillG,(t-24.7)/.62,26,{lift:15}), ph=((t-24.7)/.62)%1, thud=ph<.16?1:0;
    ho={lit:1,e:inR(t,27.6,27.72)?'shut':'wide',lx:5,ly:2,legs:W3.legs,snow:.35,sk:.12,rot:1.6*Math.sin(Math.floor((t-24.7)/.62)*Math.PI),reachL:3*Math.sin(t*5),reachR:3*Math.cos(t*5)};
    shot(hx3+150,W3.foot-150+(thud?(Math.floor(t*30)%2?4:-4):0),lerp(.42,.385,wk),410);
    var hy3=W3.foot;
    sceneW(t,'storm',ho,{wd:1.5,hz:1240,hx:hx3,hy:hy3,mid:function(){ [70,158].forEach(function(ex,k){ var q=hp(hx3,hy3,ho,ex+8,88); beamW(q,24+4*Math.sin(t*1.7+k),900,190,.75); }); var c=chimW(hx3,hy3,ho); smokeW(t,c[0],c[1],3,1.1,.8,SKY.storm.sm); }});
    CL_LEGS.forEach(function(q,k){ if((k%2)!==(Math.floor((t-24.7)/.62)%2)) return; dust(t,24.7+Math.floor((t-24.7)/.62)*.62,hx3+(q+7-HMX)*HK,hillG(hx3+(q+7-HMX)*HK),'#EEF3FA'); });
    [[74,'zi'],[162,'fox']].forEach(function(q){ var w=hp(hx3,hy3,ho,q[0]+5,97); act(t,q[1],[w[0],w[1]+4],q[1]==='zi'?{sx:.8,r:17,rot:LOOK.right-10}:{cw:1.7,ch:3.6,eyes:'glanceR'}); });
    stormSnow(t,{n:200,sp:1.4}); driftChar(t,26.6,'黑',72,96,26);
    return;
  }
  var MX=2050; function flatG(x){ return hillG(x); }
  if(t<33.55){
    /* 窗口：猫的尾巴尖抖了一下 */
    var hx4=1700, W4=walkHouse(hx4,hillG,(t-31.05)/.62,26,{lift:0}); ho={lit:1,eR:'open',eL:'bar',legs:W4.legs,snow:.35,sk:.1}; var w4=hp(hx4,W4.foot,ho,162,96);
    shotK(t,[[31.05,w4[0]+6,w4[1]-34,2.5,335],[33.55,w4[0]+14,w4[1]-34,2.7,335]]); CAM.y+=Math.sin((t-31)*5)*1.6;
    sceneW(t,'storm',ho,{wd:1.4,hx:hx4,hy:W4.foot,noField:true}); beamW([w4[0]+8,w4[1]-30],14,500,90,.4);
    var see=t>32.35; act(t,'cat',[w4[0]-1,w4[1]+7],{cw:see?2.6:2.3,ch:4,sk:.1,rows:cyc(t,31.05,[[CAT_STR,.14],[CAT_OUT,.14],[CAT_STR,.14],[CAT.rows,.26]]),eyes:see?'normal':(Math.floor((t-31.05)/.4)%2?'glanceL':'glanceR'),stretch:see?1:0});
    if(see) bigBang(t,32.35,'cat',{cat:[w4[0],w4[1]-12]},{cat:{}},1.1);
    stormSnow(t,{n:120,sp:1.3});
    return;
  }
  /* 荒原当中：小黑头一回顶着风歪，背后护着一小团雪 */
  var gx=MX, gy=hillG(gx), stp=t>37.35; shotK(t,[[33.55,gx+16,gy-66,1.75,345],[37.2,gx+16,gy-66,1.85,345],[37.9,gx-10,gy-120,.95,380],[40,gx-20,gy-130,.9,380]]);
  if(stp){ var hits=[37.5,38.3,39.1]; hits.forEach(function(h){ if(inR(t,h,h+.3)){ CAM.y+=(Math.floor(t*30)%2?7:-7)*(1-(t-h)/.3); } }); }
  P.hei=[gx,gy]; O.hei.sk=-.34+(Math.floor(t*9)%2?.03:0); O.hei.rot=t<37.4?LOOK.left+34:-86; O.hei.bl=.15; O.hei.snow=.16;
  sceneW(t,'storm',null,{wd:1.7,hz:1240});
  snowBall(t,gx+27,gy-8,8.4,{sk:.22,sl:'#35406B',bl:blinkOn(t,2.4,.5)?1:0});
  poly([gx-60,gy+3,gx-26,gy-8,gx-14,gy-13,gx-8,gy+3],'#E3EAF6',1);
  var bm=clamp((t-35.6)/1); if(bm>0) glowAt(gx+10,gy-10,130,'#FFD98E',.42*bm);
  stage(t,P,O);
  /* 风从它头顶上绕过去：一道一道，两头尖 */
  worldT(); ctx.fillStyle='#E4ECFA'; ctx.globalAlpha=.5; ctx.beginPath(); for(i=0;i<16;i++){ var lane=i%6, u0=((t*(1.1+.25*h1(i))+h1(i+30))%1.5)-.25, tp=[], bt=[], kk, KN=10; for(kk=0;kk<=KN;kk++){ var uu=u0+kk/KN*.26, qx=-190+uu*400, bp=Math.exp(-Math.pow((qx-2)/40,2))*(27+lane*5.5), py=gy-9-lane*11-bp, wd2=1.15*Math.sin(Math.PI*kk/KN); tp.push(gx+qx,py-wd2); bt.push(gx+qx,py+wd2); } ctx.moveTo(tp[0],tp[1]); for(kk=1;kk<=KN;kk++) ctx.lineTo(tp[kk*2],tp[kk*2+1]); for(kk=KN;kk>=0;kk--) ctx.lineTo(bt[kk*2],bt[kk*2+1]); ctx.closePath(); } ctx.fill(); ctx.globalAlpha=1; ctx.setTransform(1,0,0,1,0,0);
  /* 一条方方的大腿踩了下来，又一条 */
  [[37.5,gx-196,1],[38.3,gx-330,1],[39.1,gx+150,1]].forEach(function(h){ var v=t-h[0]+.16; if(v<=0) return; var dn=clamp(v/.16), w=15*HK, y=hillG(h[1]+w/2), top=y-560+(1-dn)*-300; rrect(h[1],top,w,560+4,0,mixC('#d47f59',NIGHT,.24)); R(h[1],top,7,564,mixC('#c4704b',NIGHT,.24)); if(v>.16) dust(t,h[0],h[1]+w/2,y,'#EEF3FA'); });
  if(t>38.9){ var cv2=clamp((t-38.9)/.5), by=gy-330-(1-cv2)*200; R(gx-420,by-400,900,400,mixC('#d47f59',NIGHT,.24)); R(gx-420,by-5,900,5,mixC('#b0603f',NIGHT,.24)); }
  stormSnow(t,{n:210,sp:1.5});
};
