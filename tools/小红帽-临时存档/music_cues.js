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
