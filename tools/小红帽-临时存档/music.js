function buildEvents(){
  var ev=[];
  function mf(m){return 440*Math.pow(2,(m-69)/12);}
  /* 整部的响度跟店里别的片子对齐：离线放一遍量（见提交说明）；SL 是各场再各乘一个数 */
  var LOUD=3.1, SL=LEVELS, curS=1;
  function add(t,m,d,v,w,s){ if(v<=0||t<0) return; ev.push({t:+t.toFixed(4), m:m, f:mf(m), d:d, v:v*LOUD*curS, w:w||'bell', s:s||1}); }
  function S(id){ curS=SL[id]||1; return sceneStart(id); }
  function C(id){ return cap(id).t0; }
  function swishS(t,v,d,f,s){ add(t,f||74,d||.5,v||.008,'swish',s||1.6); }
  function sparkle(t,v,base){ [0,2,4,7,9,12].forEach(function(dd,i){ add(t+i*.05,(base||86)+dd,.5,(v||.006)*(1-i*.08),'bell'); }); }
  function gliss(t,v,base,up,step){ for(var i=0;i<8;i++) add(t+i*(step||.06),(base||74)+(up===false?-1:1)*[0,2,4,7,9,12,14,16][i],.4,(v||.005),'glass'); }
  function boing(t,v,m){ add(t,m||62,.22,v||.008,'blip',2.2); }
  function slideDn(t,v,m,d){ add(t,m||84,d||.7,v||.006,'blip',.3); }
  function slideUp(t,v,m,d,s){ add(t,m||64,d||.5,v||.006,'blip',s||2.6); }
  function wood(t,m,v){ add(t,m||79,.09,v||.006,'wood'); }
  function clink(t,v,m){ add(t,m||93,.3,v||.005,'bell'); add(t+.06,(m||93)+5,.25,(v||.005)*.7,'bell'); }
  function pop(t,v,m){ slideUp(t,v||.0036,m||70,.12,2.2); }
  function qmark(t){ slideUp(t,.0028,72,.3,1.5); }
  function bang(t){ slideUp(t,.0032,76,.16,2); }
  function flip(t,v){ add(t,78,.16,(v||1)*.005,'swish',2.2); }
  function snore(t,v){ add(t,50,.7,v||.0026,'sine',.85); add(t+.9,47,.6,(v||.0026)*.8,'sine',1.08); }
  function creak(t,d){ add(t,47,d||.6,.0026,'vielle'); swishS(t,.0018,d||.6,62,.7); }
  function hopS(t,v,m){ boing(t,v||.0034,m||64); }
  /* 噗：软软的一下（往下一沉的低音，带一口气） */
  function puff(t,v,m){ add(t,m||52,.22,v||.008,'sine',.5); add(t,64,.16,(v||.008)*.45,'swish',.55); }
  /* 咚：硬邦邦的一下（木头敲铁） */
  function dong(t,v){ add(t,55,.12,v||.009,'wood'); add(t,43,.3,(v||.009)*.5,'iron'); }
  function fetchM(t,v){ [84,88,91,96].forEach(function(m,k){ add(t+k*.09,m,.4,(v||.003)*(1-k*.08),'bell'); }); }
  function heartP(t,v){ add(t,88,.3,v||.003,'glass'); add(t+.12,93,.4,(v||.003)*.8,'glass'); }
  function giggle(t,v,m){ [0,3,0,5,0].forEach(function(d,k){ add(t+k*.09,(m||84)+d,.08,(v||.0022)*(1-k*.1),'glass'); }); }
  function birds(t0,t1,v){ var r=rng(Math.floor(t0*9)); for(var t=t0;t<t1;t+=1.1+r()*1.8){ var m=96+Math.floor(r()*4); add(t,m,.07,(v||1)*.0012,'glass'); add(t+.09,m+3,.06,(v||1)*.001,'glass'); } }
  function buzz(t0,t1,v){ for(var t=t0;t<t1-.05;t+=.9) add(t,54+((t*7)%3),Math.min(.95,t1-t),v||.0012,'buzz'); }
  function wind(t0,t1,v){ for(var t=t0;t<t1-.2;t+=6) add(t,55,Math.min(6.6,t1-t+.3),(v||1)*.0012,'rain'); }
  function ticks(t0,t1,per,v){ var n=0; for(var t=t0;t<t1;t+=per){ wood(t,n%2?84:89,v||.0024); n++; } }
  function heart(t0,t1,per,v){ for(var t=t0;t<t1;t+=per){ add(t,40,.16,v||.005,'sine',.7); add(t+.22,40,.14,(v||.005)*.6,'sine',.7); } }
  function crackle(t0,t1,v){ var r=rng(Math.floor(t0*3)); for(var t=t0;t<t1;t+=.25+r()*.6) add(t,90,.03+r()*.03,(v||1)*.0012*(.5+r()*.5),'crack'); }
  function scrape(t,v,d){ add(t,70,d||.35,v||.006,'swish',2.4); add(t+.05,58,d||.35,(v||.006)*.5,'swish',1.6); }
  /* ---------- 这一部的曲子 ----------
     三段：
       暗的：A 小调的八音盒摇篮曲（bell），底下一条低低的长音（pad）和风声（rain）；慢，一拍半秒多，像童话书翻到最吓人的那一页。
       红斗篷：C 大调的踢踏小调，一拍不到三分之一秒，脚底下「哒哒哒」是木鱼似的 wood，旋律是竖琴（harp）拨的，带几个半音，有点坏笑。
       种田：F 大调五声的小曲，竖琴弹旋律，八音盒在高处点，底下 wood 轻轻打拍子；一拍三分之一秒多，蹦蹦跳跳。
     画风一变，就从第一段一下子换到第三段（中间「叮」一声）。 */
  var A2=45, E2=40, F2=41, C3=48, D3=50, E3=52, F3=53, G3=55, A3=57, Bb3=58, B3=59, C4=60, D4=62, E4=64, F4=65, Gs4=68, G4=67, A4=69, Bb4=70, B4=71, C5=72, Cs5=73, D5=74, E5=76, F5=77, G5=79, A5=81, C6=84, D6=86, F6=89;
  /* 暗：八小节摇篮曲 [音, 几拍]，0 是休止 */
  var DARK=[[E5,1],[C5,1],[A4,2],  [B4,1],[Gs4,1],[E4,2],  [A4,1],[C5,1],[E5,1],[D5,1],  [C5,1.5],[B4,.5],[A4,2],
            [F5,1],[E5,1],[D5,1],[C5,1],  [B4,1.5],[C5,.5],[D5,2],  [E5,1],[C5,1],[B4,1],[Gs4,1],  [A4,4]];
  var DARK_BASS=[A2,E2,F2,E2,F2,E2,A2,A2];
  function darkTune(t0,beat,v,o){
    o=o||{}; var t=t0, bars=o.bars||8, from=o.from||0, beats=0, idx=0, acc=0;
    while(idx<DARK.length&&acc<from*4){ acc+=DARK[idx][1]; idx++; }
    for(var i=idx;i<DARK.length;i++){ if(beats>=bars*4) break; var n=DARK[i]; if(n[0]) add(t,n[0]+(o.tr||0),n[1]*beat*1.2,v*(n[1]>=2?1:.9),'bell'); t+=n[1]*beat; beats+=n[1]; }
    if(!o.noBass) for(var b=0;b<bars;b++) add(t0+b*4*beat,DARK_BASS[(b+from)%8],beat*4.2,v*.5,'pad');
    return t0+bars*4*beat;
  }
  /* 红斗篷：踢踏。脚底下的哒哒（摇摆的八分音符，前长后短），上头一支坏笑的小调 */
  var TAP=[[G4,.5],[Gs4,.5],[A4,.5],[C5,.5],[E5,1],[C5,1],  [D5,.5],[Cs5,.5],[D5,.5],[F5,.5],[E5,1],[0,1],
           [C5,.5],[E5,.5],[G5,.5],[E5,.5],[F5,.5],[D5,.5],[B4,.5],[G4,.5],  [C5,1],[G4,1],[C5,1],[0,1]];
  function tapTune(t0,beat,v,o){
    o=o||{}; var t=t0, bars=o.bars||4, beats=0, i=0;
    while(beats<bars*4){ var n=TAP[i%TAP.length]; if(n[0]&&!o.noMel) add(t,n[0]+(o.tr||0),Math.max(.12,n[1]*beat*.9),v,'harp'); t+=n[1]*beat; beats+=n[1]; i++; }
    if(!o.noTap) tapSteps(t0,t0+bars*4*beat,beat,v*.9);
    if(!o.noBass) for(var b=0;b<bars*2;b++){ add(t0+b*2*beat,[C3,G3,A3,G3][b%4]-12,beat*.5,v*.55,'harp'); add(t0+b*2*beat+beat,[E3,D3,C3,B3][b%4],beat*.4,v*.3,'harp'); }
    return t0+bars*4*beat;
  }
  /* 踢踏步：一拍两下，前长后短（摇摆），一高一低 */
  function tapSteps(t0,t1,beat,v){ var n=0; for(var t=t0;t<t1-.01;t+=beat){ wood(t,n%2?86:91,v*1.1); wood(t+beat*.66,n%2?81:84,v*.7); n++; } }
  /* 种田：F 大调五声 */
  var COZY=[[F4,.5],[G4,.5],[A4,1],[C5,1],[A4,.5],[G4,.5],  [F4,1],[D4,1],[F4,2],
            [A4,.5],[C5,.5],[D5,1],[C5,1],[A4,.5],[C5,.5],  [D5,1],[F5,1],[C5,2],
            [D5,.5],[F5,.5],[D5,1],[C5,1],[A4,.5],[G4,.5],  [A4,1],[C5,1],[D5,2],
            [C5,.5],[A4,.5],[G4,1],[F4,.5],[G4,.5],[A4,1],  [G4,1],[D4,1],[F4,2]];
  var COZY_BASS=[[F3,[A3,C4,F4]],[Bb3,[D4,F4,Bb4]],[F3,[A3,C4,F4]],[C3,[G3,C4,E4]],[D3,[A3,D4,F4]],[Bb3,[D4,F4,Bb4]],[F3,[A3,C4,F4]],[C3,[G3,C4,E4]]];
  function cozyTune(t0,beat,v,o){
    o=o||{}; var t=t0, bars=o.bars||8, from=o.from||0, beats=0, idx=0, acc=0;
    while(idx<COZY.length&&acc<from*4){ acc+=COZY[idx][1]; idx++; }
    for(var i=idx;i<COZY.length;i++){ if(beats>=bars*4) break; var n=COZY[i];
      if(!o.noMel){ add(t,n[0]+(o.tr||0),Math.max(.2,n[1]*beat*1.1),v,'harp'); if(o.bell&&n[1]>=1) add(t,n[0]+12,n[1]*beat*.8,v*.3*o.bell,'bell'); }
      t+=n[1]*beat; beats+=n[1]; }
    for(var b=0;b<bars;b++){ var c=COZY_BASS[(b+from)%8], tb=t0+b*4*beat;
      if(!o.noBass) add(tb,c[0]-12,beat*3.4,v*.45,'harp');
      if(!o.noArp){ var ar=[c[1][0],c[1][1],c[1][2],c[1][1]]; for(var k=0;k<4;k++) add(tb+k*beat,ar[k],beat*1.2,v*.15,'harp'); }
      if(o.perc){ for(var k2=0;k2<4;k2++) wood(tb+k2*beat+beat*.5,k2%2?79:84,v*.35*o.perc); } }
    return t0+bars*4*beat;
  }
  /* 音效 */
  function gaga(t,v,n){ for(var i=0;i<(n||3);i++) add(t+i*.15,i%2?62:65,.11,(v||.004)*(1-i*.1),'honk'); }
  function typeTicks(t0,n,cps,v){ for(var i=0;i<n;i+=2) add(t0+i/cps,96+(i%4?0:3),.03,v||.0007,'wood'); }
  function snipS(t,v){ add(t,96,.05,(v||.006),'crack'); swishS(t,(v||.006)*.6,.12,90,2.6); add(t+.03,100,.06,(v||.006)*.5,'wood'); }
  function dingS(t,v){ chord(t,[C5,E5,G5,C6],2.2,v||.004,'bell'); add(t,C6+12,1.4,(v||.004)*.5,'glass'); }
  function sadTrombone(t,v){ [[B3,.42],[Bb3,.42],[A3,.42],[Gs4-12,1.3]].forEach(function(q,i){ add(t+i*.46,q[0],q[1],v||.0034,'vielle'); }); add(t+1.38,Gs4-12,1.3,(v||.0034)*.6,'blip',.94); }
  function hitS(t,v){ add(t,43,.5,v||.008,'iron'); add(t,55,.12,(v||.008)*.6,'wood'); swishS(t-.08,(v||.008)*.5,.2,84,2); }
  function thump(t,v){ add(t,40,.18,v||.006,'sine',.6); add(t,60,.06,(v||.006)*.5,'wood'); }
  function sizzle(t0,t1,v){ crackle(t0,t1,v||1.6); for(var t=t0;t<t1-.2;t+=2.4) add(t,4200,Math.min(2.6,t1-t),(v||1)*.0008,'rain'); }
  function windHowl(t0,t1,v){ for(var t=t0;t<t1-.2;t+=5) add(t,700,Math.min(5.8,t1-t+.4),(v||1)*.0022,'rain'); for(var t2=t0+1.2;t2<t1-1;t2+=3.6) add(t2,64,2.4,(v||1)*.0007,'vielle'); }
  function poof(t,v){ puff(t,v||.006,58); add(t+.05,90,.25,(v||.006)*.4,'glass'); }
  function tadaS(t,v){ chord(t,[F4,A4,C5,F5],1.6,v||.004,'harp'); chord(t+.18,[F5,A5,C6],1.8,(v||.004)*.8,'bell'); }
  function chord(t,ms,d,v,w){ ms.forEach(function(m,i){ add(t+i*.04,m,d,v*(1-i*.08),w||'bell'); }); }
  function echo(t,m,v,n,gap){ for(var i=0;i<(n||3);i++) add(t+i*(gap||.34),m,.4,v*Math.pow(.45,i),'glass'); }
  function steps(t0,t1,per,v,m){ var n=0; for(var t=t0;t<t1;t+=per){ wood(t,(m||70)+(n%2?3:0),v||.0016); n++; } }
  function drips(t0,t1,v){ var r=rng(Math.floor(t0*7)); for(var t=t0;t<t1;t+=.5+r()*.9) add(t,96+Math.floor(r()*5),.12,(v||1)*.0016,'glass'); }
  function whoosh(t,v){ swishS(t,v||.006,.36,80,2.4); slideUp(t,(v||.006)*.6,66,.32,2.8); }
  function landed(t,v){ boing(t,(v||.005),60); wood(t+.02,64,(v||.005)*.8); }
  function heartbeat(t,v){ add(t,36,.16,v||.006,'sine',.7); add(t+.2,36,.14,(v||.006)*.6,'sine',.7); }
  function drone(t,d,v,m){ add(t,m||A2,d,v||.0026,'pad'); add(t,(m||A2)+7,d,(v||.0026)*.6,'pad'); }
  /* ======== 曲子和音效的点（按每一场里的秒数） ======== */
  var s, i, BT=TAPB;
  /* 「有道理」：往下走的三个音（叮—咚—咚）；「没道理」：倒过来往上走 */
  function youdaoli(t,slow,low){ var g=.36*(slow||1), tr=low?-5:0; add(t,C6+tr,.9,.0034,'bell'); add(t+g,G4+tr,.7,.0036,'harp'); add(t+2*g,C4+tr,1.1,.004,'harp'); }
  function meidaoli(t){ add(t,C4,.5,.0034,'harp'); add(t+.36,G4,.5,.0034,'harp'); add(t+.72,C6,1.2,.0032,'bell'); }
  /* ✦ 落地：一声小叮 */
  function starLand(t){ add(t,E5+12,.5,.0022,'glass'); add(t+.05,B4+12,.4,.0016,'glass'); }
  /* 头顶冒旗：噗 */
  function flagPop(t){ pop(t,.0032,72); add(t+.06,84,.12,.0016,'glass'); }
  /* 兔子那几下「咚」：又低又软，拍子跟「哒哒哒」一样 */
  function thumpSteps(t0,t1,v){ for(var t=t0;t<t1-.01;t+=BT) add(t,48,.18,v||.004,'sine',.7); }
  /* 说书的打字：每两个字一声很轻的「嗒」（上头那条一个字一个字打出来） */
  SCENES.forEach(function(sc){ var st=sc.start; sc.caps.forEach(function(c){ if(c.k!=='gm') return; var n=chars(c.say.replace(/\n/g,'')).length; for(var q=0;q<n;q+=2) add(st+c.t0+q/13+.02,q%4?96:99,.03,.0006,'wood'); }); });

  /* ======== 第一场 · 封山 ======== */
  s=S('feng');
  windHowl(s,s+28,1.1); drone(s+.2,27.6,.0018,A2);
  darkTune(s+3.2,.5,.0026,{bars:8});
  starLand(s+4.6); add(s+4.6,40,1.2,.003,'pad');
  for(i=0;i<3;i++){ swishS(s+7.3+i,.003,.3,80,2); wood(s+7.9+i,74,.0026); }
  swishS(s+8.8,.003,.3,84,2.2); add(s+9.4,96,.2,.0014,'glass');
  flagPop(s+20.6);
  swishS(s+21.6,.005,.35,70,1.8); add(s+22.2,93,.3,.0018,'glass');
  gaga(s+26.6,.0032,2);

  /* ======== 第二场 · 有道理 ======== */
  s=S('you');
  windHowl(s,s+40,.8); drone(s,40,.0014,A2);
  youdaoli(s+.5);
  starLand(s+5);
  tapSteps(s+3.4,s+7,BT,.0016);
  puff(s+7,.007,52); add(s+7.1,90,.2,.002,'glass');
  tapTune(s+7.4,BT,.0026,{bars:4,noBass:true});
  snipS(s+12.7,.007); swishS(s+12.8,.002,.8,84,.5);
  gaga(s+13.7,.0036,3); gaga(s+14.9,.0032,3);
  swishS(s+17.6,.005,.5,72,2.2); puff(s+18.8,.008,50); add(s+18.85,60,.3,.003,'sine',.5);
  pop(s+20,.0028,74);
  for(i=0;i<10;i++) thump(s+23+i*.5,.0042);
  flagPop(s+28.4);
  youdaoli(s+28.9);
  starLand(s+33.4); poof(s+33.4,.007); slideDn(s+33.6,.0028,72,.6);
  for(i=0;i<3;i++) snipS(s+34.4+i*.36,.006);
  tapSteps(s+35.6,s+40,BT,.0012);
  snipS(s+36.3,.006);
  slideDn(s+36.8,.0024,64,.5);
  pop(s+37.2,.0028,76);

  /* ======== 第三场 · 很有道理 ======== */
  s=S('waipo');
  windHowl(s,s+32,.7); drone(s,32,.0014,A2);
  tapSteps(s,s+18.4,BT,.0008);
  darkTune(s+2.4,.5,.0016,{bars:4,from:4,noBass:true});
  flagPop(s+12.2);
  youdaoli(s+12.5,1.3);
  starLand(s+16.9);
  wood(s+17.4,60,.006); pop(s+17.45,.003,66);
  tapTune(s+18.4,BT,.0028,{bars:4});
  tapSteps(s+18.4+BT*.5,s+28.6,BT,.0012);
  for(i=0;i<7;i++) wood(s+29.2+i*.07,70+((i*5)%9),.003);
  snipS(s+29.4,.006); for(i=0;i<8;i++) add(s+29.5+i*.08,98+(i%3),.04,.001,'crack');
  gaga(s+28.9,.0036,4); gaga(s+30.2,.003,3);

  /* ======== 第四场 · 太有道理了 ======== */
  s=S('tai');
  windHowl(s,s+36,.6); drone(s,36,.0012,A2);
  tapSteps(s,s+17.2,BT,.0009);
  for(i=0;i<3;i++) wood(s+.9+i*.25,80,.003);
  swishS(s+4,.003,.3,80,2); swishS(s+6.6,.003,.3,76,1.6); add(s+6.7,90,.25,.0018,'glass'); add(s+7.3,86,.25,.0018,'glass');
  add(s+8.2,84,.4,.0016,'glass');
  flagPop(s+16.8); slideUp(s+17,.0024,60,1.6,1.8);
  youdaoli(s+17.3,1.6,true);
  tapSteps(s+19.6,s+23,BT,.0009);
  starLand(s+22.1);
  [23,23.3,23.6].forEach(function(x){ puff(s+x,.006,54); });
  [24,24.4,24.8,25.2,25.6].forEach(function(x,k){ hopS(s+x,.0036,62+k*2); boing(s+x+.5,.003,58); });
  tapTune(s+26,BT,.0034,{bars:8});
  for(i=0;i<32;i++){ if(i%4===1) add(s+26+i*BT,88,.08,.003,'blip',1.6); if(i%2===0) snipS(s+26+i*BT+BT*.5,.0026); }
  snipS(s+26.4,.006);
  [28.2,28.8,29.3].forEach(function(x,k){ pop(s+x,.0034,70+k*5); });
  pop(s+29,.0026,74); pop(s+29.6,.0026,77); pop(s+30.2,.0026,80);

  /* ======== 第五场 · 没人发现 ======== */
  s=S('mei');
  windHowl(s,s+28,.8); drone(s,28,.0014,A2);
  tapTune(s,BT,.0028,{bars:2,noBass:true});
  [3.6,3.9,4.2,4.5,4.8].forEach(function(x){ hopS(s+x,.003,60); });
  tapSteps(s+2.4,s+6.6,BT,.0016);
  add(s+6.2,84,.2,.002,'glass');
  [9,12.2,15.2].forEach(function(x){ add(s+x,A5,1.2,.0018,'bell'); });
  slideDn(s+18.4,.003,80,.8); thump(s+19.2,.006); gaga(s+19.4,.002,1);
  tadaS(s+24.1,.0046); gliss(s+24.2,.0028,72);
  [27,27.3,27.6,27.9,28.2].forEach(function(x,k){ poof(s+x,.006); add(s+x+.1,C6+[0,2,4,7,9][k],.5,.0016,'glass'); });
  for(i=0;i<5;i++) clink(s+27.1+i*.3,.0022,90-i);
  drips(s+27.8,s+29.6,1.4); swishS(s+27.9,.003,1.4,70,.6);
  cozyTune(s+29.8,.4,.0022,{bars:5,bell:.6});
  [30,30.6,31.2,31.8,32.4].forEach(function(x){ swishS(s+x,.0026,.3,80,2); });
  heartP(s+36.6,.0026);

  /* ======== 第六场 · 送上门 ======== */
  s=S('song');
  birds(s+.5,s+38,1);
  cozyTune(s+.4,.4,.0028,{bars:4,bell:1});
  thumpSteps(s+7.4,s+10.2,.0036);
  puff(s+10.2,.006,56); boing(s+10.6,.003,64); heartP(s+11,.0026);
  flagPop(s+11.1); slideDn(s+12.6,.002,76,.5);
  meidaoli(s+14.1);
  starLand(s+15.6);
  cozyTune(s+16.2,.4,.0024,{bars:4,from:4,bell:.6});
  pop(s+19.8,.0028,76);
  tapSteps(s+23,s+26.4,BT,.0016);
  add(s+30,72,.5,.004,'blip',2.4); for(i=0;i<8;i++) wood(s+30.2+i*.12,88+(i%2)*3,.0018);
  starLand(s+31.2); clink(s+31.3,.003,93);
  [33.8,34.3,34.8,35.3].forEach(function(x){ swishS(s+x,.0022,.25,82,2); });
  pop(s+35.6,.0028,78); pop(s+36.6,.0026,72);
  for(i=0;i<6;i++) add(s+33.4+i*.14,100,.05,.001,'glass');

  /* ======== 第七场 · 算你赢 ======== */
  s=S('suan');
  birds(s,s+32,.8);
  cozyTune(s+.2,.4,.0022,{bars:5,bell:.5,from:2});
  for(i=0;i<6;i++) add(s+7.7+i*.45,98,.05,.0011,'glass');
  hitS(s+9.7,.008); swishS(s+10.4,.006,.6,70,2.4);
  (function(){ var r=rng(23); for(var q=12;q<16.2;q+=.16+r()*.14){ if(r()<.5) wood(s+q,64+Math.floor(r()*20),.0026); else add(s+q,80+Math.floor(r()*14),.12,.0018,r()<.5?'bell':'glass'); } })();
  ticks(s+12.8,s+16,.2,.0016); add(s+13,C5,1.6,.0024,'bell');
  for(i=0;i<3;i++) swishS(s+18.2+i*.2,.0026,.2,86,2.4);
  slideDn(s+19.1,.003,70,.8);
  sparkle(s+21.5,.0026,86); gliss(s+21.6,.002,86,false,.17); thump(s+23,.007); add(s+23.05,G4,.6,.0024,'harp');
  swishS(s+24.4,.004,.5,78,1.8); gaga(s+24.7,.0034,2);
  starLand(s+26.8); puff(s+26.8,.005,64); snipS(s+26.9,.003);
  cozyTune(s+28,.4,.0026,{bars:3,bell:.8});
  pop(s+28,.0028,80);

  /* ======== 第八场 · 有戏 ======== */
  s=S('youxi');
  crackle(s+7.6,s+21.2,1.4); crackle(s+30,s+44,1.4);
  cozyTune(s+.3,.3,.0026,{bars:7,bell:.8,perc:1});
  [3,4.5,6,7.5].forEach(function(x){ swishS(s+x,.002,.18,86,2.6); });
  gliss(s+9.4,.0018,88,false,.17); clink(s+10.8,.003,91); pop(s+9.2,.0026,76);
  swishS(s+12.6,.003,.4,72,1.6); thump(s+14.2,.0044);
  tadaS(s+15.2,.003);
  for(i=0;i<4;i++) snipS(s+15.8+i*.4,.004);
  cozyTune(s+17.4,.4,.0022,{bars:2,from:2});
  flagPop(s+23.6);
  echo(s+24.9,79,.0036,3,.3); wood(s+24.9,79,.005);
  cozyTune(s+30.1,.4,.0024,{bars:6,from:4,bell:.7});
  slideDn(s+30.5,.0022,78,.5);
  add(s+33.4,57,.24,.002,'honk');
  swishS(s+37.4,.0024,.4,76,1.4);
  gliss(s+39.8,.0016,88,false,.15); gliss(s+40.2,.0016,86,false,.15);
  dingS(s+39.7,.0034); add(s+39.7,F2+12,4.2,.002,'pad');
  chord(s+41.6,[F3,A3,C4,F4,A4,C5],2.6,.0024,'harp');
  ev.sort(function(a,b){ return a.t-b.t; });
  return ev;
}
