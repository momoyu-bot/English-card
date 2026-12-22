/* ===================== 七 · 什么样子都行 =====================
   原著第十六章：变成什么样子都行，只是别让我找不着你。风又拿走了后半句 */
/* 一块地砖，斜着看的（原著第三十三章：低头看地，地砖里也是她的脸） */
function tileW(x,y,s,o){ o=o||{}; var a=o.a===undefined?1:o.a; inLocal(x,y,s,0,0,function(c){ fP(c,[-37,-13,35,-13,42,14,-44,14],'#241719'); fP(c,[-35,-12,33,-12,39.6,11.6,-41.6,11.6],'#77615F'); fP(c,[-35,-12,33,-12,33.6,-10,-35.6,-10],'#957D79'); c.save(); c.transform(1,0,-.18,.52,0,0); slits2(c,5,8,27,'#F7E4EA',o.bl||0); c.restore(); c.globalAlpha*=.6*(o.pk===undefined?1:o.pk); fE(c,-1,3.4,4.6,1.9,PINK); fE(c,27,3.4,3.6,1.7,PINK); },a); }
var DECO=[['twig',90,300,1,0],['feather',52,448,.9,1],['heath',150,276,.8,2],['pebble',134,566,.95,3],['wool',334,470,.95,4],['moth',196,226,.95,5],['snow',164,524,1,6],['drop',296,262,.8,7],['smoke',242,196,1,8],['sheep',52,556,1.05,9]];
DRAW.yang=function(lt){
  var t=lt, P={}, O=O6(), ho, i, u, q;
  if(t<13.45){
    /* 第二天一早 */
    shotK(t,[[0,470,392,1.16,330],[13.45,464,384,1.16,330]]); TD.lit=0;
    ho={lx:5,ly:4,e:'bar'}; var h0=9.5, hw=clamp((t-h0)/.1)*clamp((11-t)/.3);
    if(t>4.6&&t<h0) ho.e=t>7.4?'wide':'bar'; if(hw>0){ ho.e='squeeze'; ho.sx=1-.03*hw; ho.sy=1+.04*hw; CAM.x+=(Math.floor(t*22)%2?1:-1)*1.4*hw; } if(t>=11&&t<12.25) ho.e='wide'; if(t>=12.25) ho.eR='shut'; if(inR(t,2.6,2.75)) ho.e='shut';
    P.hei=[lerp(720,528,stepP(t,0,2.5,22)),0]; P.hei[1]=hillG(P.hei[0])+(t<2.5?hopEvery(t,0,.3,.3,4):0); O.hei.sk=.3; O.hei.rot=t<2.5?-108:t<3.3?-96:t<4.4?LOOK.upL:t<7.2?LOOK.left+4:t<9.5?(Math.floor((t-7.4)/.45)%2?LOOK.left:-70):-80; O.hei.bl=blinkOn(t,3.2,.4)?1:.18; O.hei.snow=.1;
    P.fox=[lerp(286,408,stepP(t,3.1,1.5,13)),503+(t>3.1&&t<4.6?hopEvery(t,3.1,.25,.25,3):0)]; O.fox.sk=.16; O.fox.eyes=t>4.7&&t<11?(blinkOn(t,2.7,.2)?'blink':'glanceR'):undefined; if(t<3.1) O.fox.hide=true;
    P.cat=[lerp(790,604,stepP(t,5.2,1.7,16)),0]; P.cat[1]=hillG(P.cat[0])+1+(t>5.2&&t<6.9?hopEvery(t,5.2,.22,.22,6):0); O.cat.sk=.02; O.cat.eyes=t<8?'blank':'glanceL'; O.cat.snow=.16; if(t<5.2) O.cat.hide=true; if(t>=6.9&&t<8.4) O.cat.sy=1;
    /* 关窗：狐狸跳上窗台，把那只眼睛合上了 */
    if(t>11.5){ var wx=hp(180,500,ho,162,99); P.fox=t<11.95?arcP(t,11.5,.42,[408,503],[wx[0]-4,wx[1]],26,7):t<12.55?[wx[0]-4,wx[1]]:t<13?arcP(t,12.55,.42,[wx[0]-4,wx[1]],[408,503],20,7):[408,503]; O.fox.cw=t>11.9&&t<12.6?2.3:undefined; if(inR(t,12.05,12.5)) O.fox.eyes='squeeze'; }
    sceneW(t,'grey',ho,{wd:.55+1.3*hw,hz:770,mid:function(){ var c=chimW(180,500,ho); smokeW(t,c[0],c[1],2,.6,.5*(1-hw),SKY.grey.sm); }});
    sprigW(476,501,1.2,-86,1,0); ell(478,502,13,3.4,'#EDF2F8',.85); beaverHat(466,CLY+13,15,.35,1); ell(464,CLY-.4,14,2.4,'#F2F6FB',.95);
    stage(t,P,O); stormSnow(t,{n:46+90*hw,sp:.5+1*hw,a:.85});
    if(hw>0){ gustFx(t,9.5,1.4,{a:.5,n:9,y0:120,y1:540}); huW(t,9.45,11.35,400,214,{sz:100,to:[60,-16],c:'#FFFFFF',c2:'#7E879E',tail:1.5}); }
    if(inR(t,9.55,10.6)){ markOver(t,'fox',P,O,'!',9.6,.9); markOver(t,'cat',P,O,'!',9.65,.9); }
    if(t>12.22) { var ds=hp(180,500,ho,162,74); dongW(t,12.25,ds[0]+4,ds[1]-14,14,'啪'); }
    sayS('g3',lt,P.fox[0]-12,P.fox[1]-46,{dx:12}); sayS('g4',lt,P.hei[0],P.hei[1]-34,{dx:10}); sayS('g5',lt,P.fox[0]-10,P.fox[1]-46,{dx:26});
    return;
  }
  if(t<28.75){
    /* 荒原上一样一样地找 */
    var CX=704, top=moorG(CX)-42, hx=kp2(t,[[13.45,170,0],[14.2,262,0],[14.55,262,0],[15.3,398,0],[15.6,398,0],[16.3,530,0],[16.5,560,0],[16.95,660,0]],12)[0];
    if(t<16.95) shotK(t,[[13.45,236,436,1.14,350],[14.6,300,436,1.14,350],[15.7,436,436,1.14,350],[16.95,660,420,1.1,360]]);
    else shotK(t,[[16.95,700,404,1.06,372],[22.6,716,404,1.02,372],[24.8,1260,430,1.05,372],[25.6,1290,434,1.3,360],[28.75,1290,434,1.36,360]]);
    TD.lit=0;
    P.hei=t<16.95?[hx,moorG(hx)+hopEvery(t,13.45,.24,.24,8)]:t<17.3?arcP(t,16.95,.34,[660,moorG(660)],[CX,top],26,6):[CX,top]; O.hei.sk=.3; O.hei.rot=t<16.95?(inR(t,14.2,14.55)||inR(t,15.3,15.6)?LOOK.right+30:LOOK.right-20):LOOK.right-18; O.hei.bl=t<16.95?.1:0; if(inR(t,17.3,20.2)){ O.hei.sy=1+.08*(Math.floor((t-17.3)/.22)%2); O.hei.rot=LOOK.right-34; } if(t>20.6) O.hei.bl=blinkOn(t,2.2,0)?1:.12;
    sceneW(t,'grey',null,{G:moorG,trees:[[1190,92,3,'','thorn'],[1420,84,6,'','thorn'],[70,84,2,'','thorn']],wd:.9,hz:770});
    /* 哪儿都像它：圆石头、雪堆、蜷着的羊 */
    ell(306,moorG(306)-12,19,17,'#8D8797'); ell(301,moorG(306)-17,13,9.6,'#A7A1B1'); ell(306,moorG(306)-25,14,5,'#EFF3F9'); snowBall(t,444,moorG(444)-15,16,{noEye:1,sk:.24}); if(t<16.9) sheepW(t,588,moorG(588)+3,1.15,{flip:1,rot:0}); cragW(CX,moorG(CX),1,'#8E8798','#6F697C','#ABA5B5'); poly([CX-22,moorG(CX)-40,CX+10,moorG(CX)-46,CX+34,moorG(CX)-34,CX+6,moorG(CX)-35],'#EDF2F8');
    markOver(t,'hei',P,O,'q',14.2,.6); markOver(t,'hei',P,O,'q',15.3,.6);
    var gx=1316, gy=moorG(gx);
    /* 那一头，小粉只剩淡淡的一点点颜色了 */
    if(t>23.2){ var a1=t<26.35?.5:0, sx=1+.03*Math.sin(t*3); if(a1>0){ glowAt(gx,gy-17,46,PINK,.3); P.fen=[gx,gy]; O.fen.alpha=a1; O.fen.sk=.3; O.fen.rot=-100; O.fen.snow=.5; O.fen.bl=t<24.4?1:(blinkOn(t,2.4,0)?1:0); }
      var seq=[[26.4,'twig'],[27.0,'feather'],[27.6,'moth']]; seq.forEach(function(s,k){ var e=k<2?seq[k+1][0]:99; if(t>=s[0]+.1&&t<e){ var fly=k===2?clamp((t-28)/.75):0; formW(t,s[1],gx-fly*90,gy-20-fly*150-(k===2?hopEvery(t,27.6,.3,.3,-0)*0:0),1.15,{pk:.9,halo:.6,bl:0}); } poofW(t,s[0],gx,gy-20,1.35,'#FBE3EF'); }); }
    stage(t,P,O);
    stormSnow(t,{n:60,sp:.75,a:.85}); driftChar(t,14.3,'就',286,150,26);
    var bb=sayS('g7',lt,P.hei[0]+4,P.hei[1]-36,{dx:-30,fs:16,max:220});
    if(t>18.9&&t<23.4){ var p0=w2s(CX,top-36); gustFx(t,18.9,1.6,{a:.4,n:9,y0:120,y1:420}); dustFlow(t,19,3.1,'只要我认得出来。',24,[p0[0]+96,p0[1]-38],[p0[0]+150,p0[1]+40],[480,p0[1]-10],{step:1.35,c:'#3A3450'}); }
    /* 前半句倒是整整齐齐地吹了过来 */
    if(t>21.3&&t<26.3){ var k0=clamp((t-21.3)/3.6), wx0=lerp(CX+20,gx-104,1-Math.pow(1-k0,1.6)), wy0=lerp(top-92,gy-62,k0)+Math.sin(t*3)*5, ch2=chars('变成什么样子都行'), fa=clamp((t-21.3)/.3)*clamp((26.2-t)/.5); ch2.forEach(function(c,j){ wt(c,wx0+(j-3.5)*15.5,wy0+Math.sin(t*4.2-j*.8)*4,{size:15,wt:700,c:'#3A3450',al:'center',bl:'middle',a:fa}); }); }
    return;
  }
  if(t>=48.3&&t<51.25){
    /* 每来一回，它就喊一回：春、夏、秋 */
    var n3=Math.min(2,Math.floor((t-48.3)/.983)), v=(t-48.3)-n3*.983, ps=['spr','sum','aut'][n3], fk=['drop','moth','wool'][n3];
    shot(214,318,.44,398); TD.lit=0; ho={e:v>.12?'squeeze':'wide',lx:-3,sx:v>.12?.965:1.02,sy:v>.12?1.055:.97}; CAM.x+=(v>.12?(Math.floor(t*24)%2?1:-1)*1.6:0);
    sceneW(t,ps,ho,{wd:1.3,hz:830}); var wq=hp(180,500,ho,74,104); formW(t,fk,wq[0]-4,wq[1]+4,2.5,{pk:.9,halo:.8,bl:0});
    var c1=chimW(180,500,ho); huW(t,48.36+n3*.983,48.36+n3*.983+1.05,c1[0]+6,c1[1]-70,{sz:300,to:[60,-90],c:'#FFFFFF',c2:['#8FA79A','#7F9DB8','#B98A6A'][n3],tail:1.3});
    return;
  }
  /* 屋里，同一个机位，二十年 */
  TD.lit=1; var tile=inR(t,42.05,45), sheep=inR(t,45,48.3), z0=[176,372,1.12,330];
  if(tile) shotK(t,[[42.05,214,500,2.1,330],[45,214,500,2.2,330]]);
  else if(sheep) shotK(t,[[45,200,392,1.24,360],[48.3,200,392,1.28,360]]);
  else if(t>57.4) shotK(t,[[57.4,176,372,1.12,330],[65,178,376,1.18,330]]);
  else shot(z0[0],z0[1],z0[2],z0[3]);
  var yr=clamp((t-28.75)/28), fat=t<34.6?0:t<35.7?1:2, marks=t<54.3?Math.round(lerp(6,1900,Math.pow(clamp((t-28.75)/25.5),1.5))):Math.round(lerp(1900,MARKS_N,Math.pow(clamp((t-54.4)/2.7),1.25)));
  P.fox=[96,524]; P.hei=[232,508]; P.cat=[304,526]; O.fox.sk=.2+.04*yr; O.hei.sk=.3; O.cat.sk=.03+.21*yr; O.fox.fat=fat; if(fat){ O.fox.fill={k:'Y',k2:'W',k3:'P',k4:'U',n:fat>1?4:5}; }
  O.hei.bl=blinkOn(t,4.1,.6)?1:.26; O.hei.rot=-30;
  var L={sh:1,sn:1}, R1={sh:1,sn:1}, hw2=0, FIRE=.8, dark=.5, lights=[], items=[], skies={spr:['#6E93B8','#A9C7C4'],sum:['#4C7FB4','#9CC6DA'],aut:['#8A6E8E','#D9A07A'],win:['#1A2142','#3A4670']};
  /* 每一样东西来的时候，房子都先喊一声 */
  [28.9,31.5,36.85,39.55,42.1,45.1].forEach(function(a){ hw2=Math.max(hw2,clamp((t-a)/.08)*clamp((a+.62-t)/.25)); });
  function item(k,x,y,s,o){ items.push([k,x,y,s,o||{}]); }
  if(t<31.55){ /* 树枝 */
    var wl=winPt(82,262); L.sky=skies.win;
    if(t<30.35){ L.sh=t>=29.95?0:(inR(t,29.2,29.32)||inR(t,29.55,29.67)?.86:1); if(L.sh===0){ L.op=1; } if(t<30.35&&L.op) item('twig',wl[0]-2,wl[1]+14,1.3,{pk:.9}); } else { L.sh=t<30.6?0:1; L.op=t<30.6; }
    P.cat=t<29.6?[304,526]:t<29.95?arcP(t,29.6,.32,[304,526],[126,452],34,6):t<30.45?[112,330]:t<30.95?arcP(t,30.45,.45,[112,330],[186,528],22,7):[186,528]; O.cat.flip=t>=29.6&&t<30.45?1:0; if(inR(t,29.95,30.45)) O.cat.eyes='happy';
    if(t>=30.35){ var m1=catMouth(P.cat[0],P.cat[1],{flip:O.cat.flip,sc:SC}); if(t<31.1) item('twig',m1[0]+4,m1[1]+6,1.25,{pk:.9}); else item('twig',206,542,1.3,{pk:.9}); }
    O.hei.rot=t<30.9?-30:t<31.3?LOOK.downL+20:-20;
  } else if(t<34.3){ /* 羽毛 */
    item('twig',206,542,1.3,{pk:.9});
    var wr=winPt(281,296); R1.sky=skies.spr; R1.sn=0; if(inR(t,31.75,32.45)){ R1.sh=0; R1.op=1; }
    P.cat=t<31.55?[186,528]:t<31.8?[400,526]:t<32.2?[wr[0]+2,wr[1]+4]:t<32.65?arcP(t,32.2,.42,[wr[0]+2,wr[1]+4],[276,532],20,7):[276,532]; O.cat.flip=1; if(inR(t,31.8,32.2)) O.cat.cw=2; if(t<31.8) O.cat.hide=true; O.cat.eyes=t>32.7?'happy':'normal'; if(t>32.7) O.cat.rows=CAT_UP;
    var m2=catMouth(P.cat[0],P.cat[1],{flip:1,sc:SC}); if(!O.cat.hide) if(t<33) item('feather',m2[0]-8,m2[1]+2,1.2,{pk:.9}); else item('feather',246,556,1.2,{pk:.9});
    O.hei.rot=t<32.8?20:t<33.5?LOOK.down+30:-20;
  } else if(t<36.85){ /* 都收进尾巴 */
    var tip=foxTip(96,524,{fat:fat,sc:SC}); O.fox.eyes=blinkOn(t,2,.3)?'blink':'happy'; O.fox.rows=inR(t,34.5,36.6)?cyc(t,34.5,[[FOX_IN,.16],[FOX.rows,.16]]):FOX.rows;
    [['twig',206,542,34.4],['feather',246,556,34.7],['heath',282,500,35.15],['pebble',286,500,35.6],['wool',284,500,36.05]].forEach(function(s,k){ if(k>1&&t<s[3]-.12) return; if(t<s[3]+.42){ var p=arcP(t,s[3],.42,[s[1],s[2]],[tip[0]+3,tip[1]+4],46,7), k2=1.25-.7*clamp((t-s[3])/.42); item(s[0],p[0],p[1],k2,{pk:.9,rot:(t-s[3])*200*(t>s[3]?1:0)}); } if(t>s[3]+.38) spark(t,s[3]+.4,tip[0]+3,tip[1]+3,'#FFF4C8',6); });
    P.cat=[298,526]; O.cat.flip=1; O.cat.eyes='happy'; if(t>35) P.cat[1]+=hopEvery(t,35.02,.45,.2,7); O.hei.rot=-14; P.hei=[222,506]; R1.sky=skies.sum; R1.sn=0; if(t>35&&t<36.5){ R1.sh=0; R1.op=1; }
  } else if(t<39.6){ /* 飞蛾 */
    R1.sky=skies.sum; R1.sn=0; var mp=kp2(t,[[36.95,286,250],[37.3,262,330],[37.7,206,396],[38.05,236,452],[38.4,262,430],[38.75,286,352],[39.05,300,270],[39.5,322,200]],20), jx=Math.sin(t*13)*5, jy=Math.sin(t*17)*5;
    if(t<37.3||t>38.5){ R1.sh=0; R1.op=1; } if(t>39.3){ R1.sh=1; R1.op=0; } if(t<39.12) item('moth',mp[0]+jx,mp[1]+jy,1.25,{pk:.9});
    P.hei=t<38.35?[222,506]:t<38.8?arcP(t,38.35,.42,[222,506],[292,470],26,7):t<39.4?[292,470]:[lerp(292,232,stepP(t,39.4,.2,3)),506]; O.hei.rot=lookAt(P.hei[0],P.hei[1]-17,mp[0],mp[1]); O.hei.bl=0; O.fox.eyes='glanceR'; O.cat.eyes='glanceU'; O.cat.rows=cyc(t,37,CAT_TWITCH); O.cat.flip=1; P.cat=[322,530];
  } else if(t<42.05){ /* 雪 */
    L.sky=skies.win; if(t<40.5){ L.sh=0; L.op=1; } O.cat.flip=1; P.cat=[300,528]; P.hei=[232,508];
    var sp=[170,532], sg=clamp((t-40.2)/.2), ml=clamp((t-40.95)/.75); if(sg>0) items.push(['ball',sp[0],sp[1]-17,17*sg,{melt:ml,bl:t<40.45?1:0,a:1-clamp((t-41.75)/.3)*.7}]);
    O.hei.rot=t<40.7?-20:LOOK.upL; if(t>41.2){ P.cat=[lerp(300,222,stepP(t,41.2,.4,4)),536]; O.cat.eyes='glanceD'; } O.fox.eyes='glanceL';
  } else if(tile){ /* 地砖 */
    P.hei=[206,520+(inR(t,43.2,43.5)?hopY(t,43.2,.28,9,5):inR(t,44,44.3)?hopY(t,44,.28,9,5):0)]; O.hei.rot=t<43.1?-20:t<43.9?LOOK.right-10:LOOK.left+20; O.hei.bl=blinkOn(t,1.7,.3)?1:.3; O.hei.z=6; P.fox=null; P.cat=null; var hit=inR(t,43.46,43.75)||inR(t,44.26,44.55); if(hit) sqO(O.hei,landSq(t,t<44?43.46:44.26)); items.push(['tile',222,522,1.05,{bl:hit?1:(blinkOn(t,2.3,.9)?1:0)}]); O.cat.eyes='asleep'; O.fox.eyes='asleep'; O.fox.rows=FOX_DROOP; O.fox.fat=0; FIRE=.5;
  } else if(sheep){ /* 数羊 */
    P.hei=[204,520]; O.hei.rot=LOOK.up+22; O.hei.bl=blinkOn(t,2.6,.4)?1:.12; P.fox=[92,528]; O.fox.eyes='asleep'; O.fox.rows=FOX_DROOP; O.fox.fat=0; P.cat=[312,532]; O.cat.eyes='asleep'; FIRE=.5; dark=.56;
  } else if(t<54.25){ /* 关窗，关窗，关窗 */
    var n4=Math.min(2,Math.floor((t-51.25)/.95)), v4=(t-51.25)-n4*.95; hw2=v4<.35?1:0; L.sky=R1.sky=[skies.win,skies.spr,skies.aut][n4]; L.sn=R1.sn=n4===0?1.3:0; L.sh=R1.sh=v4<.1?1:v4<.42?.35:1; if(v4>.12&&v4<.8){ var s4=v4<.36?0:1; P.fox=v4<.36?arcP(v4,.12,.24,[96,524],[88,486],16,4):v4<.62?[88,486]:arcP(v4,.62,.18,[88,486],[96,524],8,3); P.cat=v4<.36?arcP(v4,.12,.24,[304,526],[296,486],16,4):v4<.62?[296,486]:arcP(v4,.62,.18,[296,486],[304,526],8,3); P.hei=v4<.36?arcP(v4,.12,.24,[232,508],[242,486],16,4):v4<.62?[242,486]:arcP(v4,.62,.18,[242,486],[232,508],8,3); if(inR(v4,.36,.6)){ O.fox.stretch=O.cat.stretch=2; O.fox.eyes=O.cat.eyes='squeeze'; } }
  } else if(t<57.45){ /* 一晚一道 */
    P.hei=[62+(Math.floor(t*11)%2)*3,330]; O.hei.rot=LOOK.upL+(Math.floor(t*11)%2)*14; O.hei.bl=.3; var fl2=Math.floor(t*7)%2; if(fl2) dark=.68; FIRE=fl2?.5:.9; O.fox.eyes=O.cat.eyes=Math.floor(t*1.3)%2?'asleep':'normal'; O.cat.sk=.24;
    var ks=['spr','sum','aut','win'], kk=ks[Math.floor(t*7)%4]; L.sky=R1.sky=skies[kk]; L.sh=R1.sh=.72; L.sn=R1.sn=kk==='win'?1:0;
  } else { /* 它天天晚上都回了家 */
    P.hei=[204,510]; O.hei.rot=-26; O.hei.bl=blinkOn(t,2.8,.4)?1:.3; O.fox.eyes=O.cat.eyes=t>59?'asleep':'normal'; if(t>59){ O.fox.rows=FOX_DROOP; O.fox.fat=0; } O.cat.sk=.24; FIRE=.75-.35*clamp((t-60)/3); dark=.5+.14*clamp((t-60.5)/2.5);
  }
  if(sheep||tile) L.sky=skies.win;
  roomW(t,{L:L,R:R1,hw:hw2,fire:FIRE,marks:marks});
  if(tile) items.filter(function(s){ return s[0]==='tile'; }).forEach(function(s){ tileW(s[1],s[2],s[3],s[4]); });
  /* 二十年里来过的那些样子，这会儿一下子全在屋里，都看着小黑 */
  if(t>57.5) DECO.forEach(function(d){ var i0=57.55+d[4]*.1, i1=60.35+d[4]*.24, a=clamp((t-i0)/.3)*clamp((i1+.5-t)/.5)*.92; if(a<=0) return; var bo=Math.sin(t*2+d[4])*1.6; if(d[0]==='snow') snowBall(t,d[1],d[2],15,{a:a,pk:.9,sk:.24}); else formW(t,d[0],d[1],d[2]+bo,d[3],{a:a,pk:.95,halo:.85*a}); });
  if(t>57.5){ var a9=clamp((t-58.1)/.3)*clamp((61.9-t)/.5)*.92; if(a9>0) tileW(262,566,.8,{a:a9}); }
  items.forEach(function(s){ if(s[0]==='ball') snowBall(t,s[1],s[2],s[3],{melt:s[4].melt,bl:s[4].bl,a:s[4].a,pk:.8,sk:.24}); });
  stage(t,P,O,items.filter(function(s){ return s[0]!=='tile'&&s[0]!=='ball'; }).map(function(s){ return [s[2]+(s[0]==='twig'&&t<30.35?-300:30),function(){ s[4].halo=s[4].halo===undefined?.7:s[4].halo; formW(t,s[0],s[1],s[2],s[3],s[4]); }]; }));
  if(t>=39.55&&t<41) whirlIn(t,39.6,.8,winPt(80,240),[140,330],[170,520],1);
  roomLight(t,{fire:FIRE,dark:dark,hw:hw2,lights:[[P.hei[0],P.hei[1]-18,54,.55]].concat(L.op?[[96,250,70,.5]]:[]).concat(R1.op?[[298,250,80,.6]]:[]).concat(tile?[[214,516,96,.95]]:[]).concat(items.map(function(s){ return [s[1],s[2]-(s[0]==='tile'?0:2),50,.92]; })).concat(t>57.5?DECO.map(function(d){ return [d[1],d[2],50,.9*clamp((t-57.55-d[4]*.1)/.3)*clamp((60.85+d[4]*.24-t)/.5)]; }):[])});
  if(t>=54.25&&t<57.45){ var np=[P.hei[0]-15,P.hei[1]-26]; line([np[0],np[1],np[0]-7,np[1]-10],'#D9D3DA',2); wt(String(marks),182,232,{size:27,wt:700,c:'#FFE9BC',al:'center',bl:'middle',fam:SERIF,glow:'rgba(255,190,90,.8)',a:.95}); }
  if(hw2>.25&&!tile) huW(t,t-.5,t+1,186,340,{sz:60,to:[40,-40],c2:'#4A2A30',tail:1.2,a:.9*hw2});
  if(t<31.5){ dongW(t,29.2,104,262,14); dongW(t,29.55,112,248,15); } if(t>=51.25&&t<54.25) for(i=0;i<3;i++){ dongW(t,51.68+i*.95,98,296,15,'啪'); dongW(t,51.68+i*.95,300,296,15,'啪'); }
  if(sheep){ /* 想法泡里：栅栏，一只一只跳过去 */
    var ba=fade(t,45.15,48.2,.2); screen(function(){ rrect(34,112,292,172,34,'#EDE8F6',.96*ba); dots([[196,304,8],[204,326,5.4],[208,344,3.4]],'#EDE8F6',.96*ba); ctx.save(); ctx.setTransform(S,0,0,S,0,0); ctx.beginPath(); roundPath(34,112,292,172,34); ctx.clip(); ctx.setTransform(1,0,0,1,0,0); R(34,236,292,60,'#B9D09A',ba); R(34,236,292,3,'#D3E4B4',ba);
      for(var f=0;f<2;f++) R(172+f*24,204,5,38,'#A98A6A',ba); R(164,212,46,4.6,'#B99A78',ba); R(164,225,46,4.6,'#B99A78',ba);
      for(var s=0;s<4;s++){ var t0=s===3?46.5:45.2+s*.42, d=s===3?1.75:.82, v=(t-t0)/d; if(v<0||v>1.3) continue; v=stepK(v*d,12)/d; var x=30+300*v*(s===3?.62:1), hp1=x>120&&x<246?Math.sin((x-120)/126*Math.PI)*46:0, kp=A; A*=ba; if(s===3) formW(t,'sheep',x,232-hp1,1.5,{pk:.95,sk:0,bl:t>47.3&&t<47.45?1:0}); else sheepW(t,x,256-hp1,1.45,{hop:hp1>2?2:0}); A=kp; }
      ctx.restore(); var nn=t<45.62?1:t<46.04?2:t<46.6?3:4; wt(String(nn),180,146,{size:30*(((t-45.2)%.42)<.1&&t<46.8?1.2:1),wt:700,c:nn===4?PINK:'#6B5C86',al:'center',bl:'middle',fam:SERIF,a:ba}); }); }
  sayS('g14b',lt,P.hei[0]-2,P.hei[1]-34,{dx:-34,max:170});
};
