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
