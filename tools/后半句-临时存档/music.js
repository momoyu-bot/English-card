/* ======================================================================
   声音
   曲子只有一支，D 多利亚，三拍子，像一首山里的老歌。头两个音 D—A 是房子那一声「呼」。
   前半句八小节，停在 E 上，悬着；后半句八小节，落回 D。
   从头到尾，曲子都只放得到前半句——后半句一到就给风卷走了——一直到第十场没有风了，才头一回放完。
   ====================================================================== */
function buildEvents(){
  var ev=[], LOUD=3.1, curS=1, i;
  function mf(m){ return 440*Math.pow(2,(m-69)/12); }
  function add(t,m,d,v,w,s,x){ if(v<=0||t<0) return; var e={t:+t.toFixed(4),m:m,f:mf(m),d:d,v:v*LOUD*curS,w:w||'bell',s:s||1}; if(x) for(var k in x) e[k]=x[k]; ev.push(e); }
  function S(id){ curS=LEVELS[id]||1; return sceneStart(id); }
  /* 风：一段接一段，前后叠着；f 是低沉还是尖（赫兹），h 是石头缝里的哨音有多少 */
  function wind(t0,t1,v,f,h,fi,fo){ var L=4, ov=.8, t=t0; while(t<t1-.05){ var d=Math.min(L,t1-t), last=t+d>=t1-.05; ev.push({t:+t.toFixed(4),m:0,f:f||240,d:d,v:v*LOUD*curS,w:'gale',s:h===undefined?.5:h,fi:t===t0?(fi||.8):ov,fo:last?(fo||.6):ov}); if(last) break; t+=L-ov; } }
  /* 那一声「呼」：D—A，五度往上滑。out 外头的，亮；inn 隔着墙的，闷 */
  function howlOut(t,d,v,m){ add(t,m||57,d,v||.011,'howl',1,{lo:.667,en:.7}); add(t+.03,(m||57)-12,d,(v||.011)*.5,'howl',.7,{lo:.667,en:.7}); }
  function howlIn(t,d,v){ add(t,57,d,v||.006,'howl',.45,{lo:.667,en:.75,br:.8}); add(t+.1,42,d,(v||.006)*.4,'pad'); }
  function thump(t,v,m){ add(t,m||40,.18,v||.006,'sine',.6); add(t,60,.06,(v||.006)*.5,'wood'); }
  function wood(t,m,v){ add(t,m||79,.09,v||.006,'wood'); }
  function boing(t,v,m){ add(t,m||62,.22,v||.004,'blip',2.2); }
  function slideDn(t,v,m,d){ add(t,m||84,d||.6,v||.003,'blip',.35); }
  function slideUp(t,v,m,d,s){ add(t,m||64,d||.4,v||.003,'blip',s||2.4); }
  function pop(t,v,m){ slideUp(t,v||.0034,m||70,.12,2.2); }
  function swish(t,v,d,m,s){ add(t,m||74,d||.4,v||.005,'swish',s||1.7); }
  function puff(t,v){ add(t,52,.22,v||.006,'sine',.5); add(t,64,.16,(v||.006)*.45,'swish',.55); }
  function spk(t,v,b){ [0,4,7,12].forEach(function(d,k){ add(t+k*.05,(b||84)+d,.45,(v||.0024)*(1-k*.12),'bell'); }); }
  function knock(t,v){ add(t,50,.14,v||.008,'wood'); add(t,43,.16,(v||.008)*.7,'sine',.7); }
  function shut(t,v){ add(t,46,.1,v||.007,'wood'); add(t+.05,52,.08,(v||.007)*.7,'wood'); add(t,38,.14,(v||.007)*.6,'sine',.7); }
  function steps(t0,t1,per,v,m){ var n=0; for(var t=t0;t<t1-.01;t+=per){ add(t,(m||76)+(n%2?2:0),.05,v||.0012,'wood'); add(t,88,.06,(v||.0012)*.7,'swish',.7); n++; } }
  function crackle(t0,t1,v){ var r=rng(Math.floor(t0*3)+5); for(var t=t0;t<t1;t+=.22+r()*.7) add(t,90,.03+r()*.03,(v||1)*.0013*(.4+r()*.6),'crack'); }
  function heart(t,v){ add(t,88,.3,v||.0024,'glass'); add(t+.12,93,.4,(v||.0024)*.8,'glass'); }
  function giggle(t,v,m){ [0,3,0,5,0].forEach(function(d,k){ add(t+k*.09,(m||86)+d,.08,(v||.0018)*(1-k*.1),'glass'); }); }
  function rumble(t,d,v,m){ add(t,m||34,d,v||.01,'rumble'); }
  function gong(t,v,m){ add(t,m||38,2.6,v||.006,'gu'); }
  function sand(t,d,v){ add(t,70,d,v||.0014,'sand'); }
  function bird(t,v){ add(t,91,.09,v||.0012,'glass'); add(t+.11,98,.2,(v||.0012)*1.1,'glass',1); add(t+.11,96,.16,(v||.0012)*.8,'blip',1.35); }

  /* ---------- 那支曲子 ---------- */
  var D3=50,E3=52,F3=53,G3=55,A3=57,Bb3=58,B3=59,C4=60,D4=62,E4=64,F4=65,Fs4=66,G4=67,A4=69,Bb4=70,B4=71,C5=72,D5=74,E5=76,F5=77,A2=45,D2=38,C3=48,G2=43,F2=41,Bb2=46,E2=40;
  var HALF1=[[D4,1],[A4,2], [A4,2],[G4,1], [F4,1],[G4,1],[A4,1], [D4,3],  [D4,1],[A4,2], [C5,2],[A4,1], [G4,2],[F4,1], [E4,3]];
  var HALF2=[[D4,1],[A4,2], [A4,1],[Bb4,1],[C5,1], [D5,3], [C5,1],[Bb4,1],[A4,1],  [G4,2],[A4,1], [F4,1],[E4,1],[F4,1], [G4,1],[E4,1],[C4,1], [D4,3]];
  var CH1=[[D3,F3,A3],[C3,E3,G3],[F2,C3,A3],[D3,F3,A3],[D3,F3,A3],[F2,A3,C4],[C3,E3,G3],[A2,E3,A3]];
  var CH2=[[D3,F3,A3],[F2,C3,A3],[Bb2,F3,D4],[F2,C3,A3],[C3,E3,G3],[D3,F3,A3],[A2,E3,G3],[D3,A3,Fs4]];
  /* 旋律：from、bars 按小节；w 用哪件乐器；tr 移几个半音；orn 上头再叠一层八度 */
  function tune(t0,q,L,v,w,o){ o=o||{}; var t=t0, b=0, fr=(o.from||0)*3, to=o.bars?fr+o.bars*3:1e9; L.forEach(function(n){ if(b>=fr-1e-6&&b<to-1e-6){ add(t,n[0]+(o.tr||0),n[1]*q*(o.len||1.08),v*(n[1]>=2?1:.88),w||'harp'); if(o.orn) add(t,n[0]+(o.tr||0)+12,n[1]*q,v*o.orn,o.ornW||'bell'); t+=n[1]*q; } b+=n[1]; }); return t; }
  /* 垫底：每小节一个低音、两下和弦（三拍子的「嘭、恰、恰」） */
  function chords(t0,q,C,v,o){ o=o||{}; var n=o.bars||C.length, f=o.from||0; for(var b=0;b<n;b++){ var c=C[(b+f)%C.length], tb=t0+b*3*q; if(o.pad){ c.forEach(function(m,k){ add(tb,m+(o.tr||0),3*q*1.15,v*(k?.55:.8),'pad'); }); continue; } add(tb,c[0]+(o.tr||0),q*2.6,v,'harp'); if(o.roll){ [c[1],c[2],c[1]+12].forEach(function(m,k){ add(tb+(k+1)*q*.75,m+(o.tr||0),q*1.8,v*.5,'harp'); }); } else { add(tb+q,c[1]+(o.tr||0),q*.9,v*.42,'harp'); add(tb+q,c[2]+(o.tr||0),q*.9,v*.42,'harp'); add(tb+2*q,c[1]+(o.tr||0),q*.9,v*.36,'harp'); add(tb+2*q,c[2]+(o.tr||0),q*.9,v*.36,'harp'); } } return t0+n*3*q; }
  function drone(t,d,v,m){ add(t,m||D2,d,v||.0026,'pad'); add(t,(m||D2)+7,d,(v||.0026)*.6,'pad'); }
  var s;

  /* ======== 一 · 没有门 ======== */
  s=S('men');
  wind(s+.1,s+28.4,.0052,250,.6,1.2,.25); wind(s+28.4,s+41.4,.0014,150,.2,.3,.5);
  add(s+4.2,0,1.2,.004,'gale',.8,{f:420,fi:.3,fo:.6}); drone(s+.4,9,.0022); drone(s+8.6,9,.0022,D2-2); drone(s+17.2,6,.0022);
  tune(s+1.2,.6,HALF1,.0026,'fiddle',{bars:4,len:1}); tune(s+9.0,.6,HALF1,.0026,'fiddle',{from:4,bars:4,len:1});
  steps(s+.3,s+7,.3,.0016); slideUp(s+4.3,.002,72,.3); boing(s+5.2,.003,70); pop(s+6.25,.0026,76);
  add(s+11.95,40,.5,.006,'iron'); for(i=0;i<3;i++){ swish(s+14.1+i*.93,.0034,.5,80,1.7); steps(s+14.1+i*.93,s+14.62+i*.93,.12,.0014); }
  wood(s+13.05,60,.003); wood(s+16.7,60,.003);
  for(i=0;i<3;i++) knock(s+17.52+i*.36,.0042); slideDn(s+18.7,.002,70,.4); wood(s+20.6,58,.003); wood(s+20.72,54,.003);
  howlOut(s+22.95,2.1,.0125); add(s+23,0,2,.006,'gale',1,{f:420,fi:.3,fo:.7}); slideUp(s+23.3,.003,66,1.1,3);
  shut(s+25.4,.0044); pop(s+25.75,.0022,74); boing(s+26.15,.003,64); wood(s+26.55,70,.003); boing(s+27.1,.003,68); add(s+27.44,54,.22,.0044,'blip',2.4); pop(s+27.7,.005,64); shut(s+27.98,.0036);
  crackle(s+28.4,s+41.4,1.1); boing(s+28.75,.003,66); thump(s+29.13,.005);
  [[D4,.0],[F4,.42],[A4,.84]].forEach(function(n){ add(s+29.95+n[1],n[0],.3,.0024,'harp'); }); add(s+31.9,E4,.7,.0024,'harp');
  howlIn(s+34.05,1.7,.0085); shut(s+34.3,.002); shut(s+35.17,.0058); [s+34.35,s+36.6].forEach(function(t){ steps(t,t+.5,.17,.0016); });
  tune(s+36.3,.56,HALF1,.0022,'harp',{from:6,bars:2});

  /* ======== 二 · 敲窗 ======== */
  s=S('qiao');
  wind(s,s+18.7,.0013,150,.25,.5,.2); wind(s+18.7,s+20.25,.0034,260,.6,.15,.12); wind(s+20.25,s+26.7,.0056,280,.8,.12,.15); wind(s+26.7,s+35.35,.0014,150,.3,.15,.12); wind(s+35.35,s+49,.0036,230,.6,.12,.8);
  crackle(s,s+40,.5); steps(s+.1,s+1.2,.26,.0014); boing(s+1.2,.0026,62); thump(s+1.74,.004); add(s+2.7,86,.3,.0014,'glass');
  tune(s+1.6,.62,HALF1,.0016,'bell',{bars:3}); 
  /* 数道道：八音盒的点，越数越快 */
  var MB=[D5,F5,A4+12,F5,E5,G4+12,C5+12,G4+12]; for(i=0,t=6.6;t<11.7;i++){ add(s+t,MB[i%8],.35,.0017,'bell'); if(t>8) wood(s+t,94,.0006); t+=t<7.6?.33:Math.max(.052,.33-(t-7.6)*.078); } add(s+11.72,D5+12,1.6,.003,'bell'); add(s+11.72,A4,1.6,.002,'bell');
  var t; howlIn(s+12.45,1.8,.0088); add(s+12.5,38,1.6,.003,'pad');
  knock(s+14.7,.0095); knock(s+15.4,.0095); shut(s+18.7,.004); add(s+17.9,47,.6,.0016,'vielle');
  drone(s+20.4,5.6,.003,D2-1); add(s+21,65,2.2,.001,'fiddle'); add(s+21,66,2.2,.0009,'fiddle'); wood(s+21.08,84,.0024); wood(s+21.68,84,.0024); add(s+22.12,96,.9,.0018,'glass'); add(s+22.12,97,.9,.0012,'glass');
  [0,1,2,3,4,5,6].forEach(function(k){ add(s+23.12+k*.035,78+k*2.4,.16,.0026,'blip',1.25); }); slideDn(s+25.9,.0026,82,.4); sand(s+25.4,1.3,.0016);
  shut(s+26.72,.006); for(i=0;i<4;i++){ swish(s+27.3+i*.36,.0018,.2,78); knock(s+27.6+i*.36,.0034-.0003*i); }
  add(s+30.55,A4,2.6,.0026,'glass'); add(s+31.1,E4,2.8,.0026,'glass'); add(s+30.5,D2-1,3.6,.0034,'pad'); [31.6,31.9,32.2,32.5].forEach(function(x){ wood(s+x,98,.0008); });
  steps(s+33.9,s+34.5,.12,.002); swish(s+34.5,.004,.4,70); for(i=0;i<4;i++) knock(s+34.96+i*.07,.004); shut(s+35.36,.006); add(s+35.4,0,1.2,.005,'gale',1,{f:380,fi:.2,fo:.6});
  tune(s+36.6,.66,HALF1,.0024,'fiddle',{from:4,bars:2,tr:0}); swish(s+40,.004,1.4,76,.7); add(s+40.55,66,.3,.0022,'blip',.5);
  tune(s+41.8,.72,HALF1,.0021,'bell',{from:4,bars:3,tr:12}); add(s+42.95,88,.4,.0018,'glass'); 
  add(s+46.4,57,2,.003,'howl',.3,{lo:.75,en:.7}); add(s+46.6,E5+12,2.6,.0014,'bell');

  /* ======== 三 · 站住 ======== */
  s=S('wai');
  wind(s,s+33,.0014,300,.15,.8,.8); [13.6,16.7,18.9,21].forEach(function(x){ add(s+x,0,1.5,.0044,'gale',.6,{f:400,fi:.35,fo:.8}); });
  chords(s+.5,.48,CH1,.0026,{bars:4,roll:1}); tune(s+.5,.48,HALF1,.0026,'di',{bars:4}); bird(s+2.2); bird(s+5.1,.0008);
  steps(s+3.5,s+6.2,.24,.0014); [6.25,6.4,6.55,6.7,6.85].forEach(function(x){ swish(s+x,.0022,.12,82); }); boing(s+6.1,.003,66); pop(s+7,.005,60); swish(s+7.02,.003,.4,60,.7); thump(s+7.5,.005); boing(s+7.55,.002,60);
  chords(s+8.4,.48,CH1,.0022,{bars:3,from:4}); tune(s+8.4,.48,HALF1,.002,'harp',{from:4,bars:3});
  slideDn(s+13.95,.0034,82,.95); steps(s+14.3,s+15.2,.13,.0018); for(i=0;i<5;i++) boing(s+15.5+i*.17,.0014,58+i*2); slideDn(s+17.05,.0034,82,.95); steps(s+17.4,s+18.2,.13,.0018);
  add(s+19.1,D4,.5,.0026,'harp'); add(s+19.4,A4,.9,.0026,'harp'); [20.9,21.05,21.25,21.45,21.6].forEach(function(x,k){ boing(s+x,.0018,60+k*2); }); add(s+21.8,D5,1.2,.003,'harp'); spk(s+21.82,.0022,86);
  chords(s+24.3,.5,CH1,.0028,{roll:1,bars:5}); tune(s+24.3,.5,HALF1,.0028,'di',{from:0,bars:4}); tune(s+24.3,.5,HALF1,.0016,'fiddle',{from:0,bars:4,tr:-12}); [25.2,26.1,27].forEach(function(x){ swish(s+x-.15,.0024,.5,76); }); heart(s+31); add(s+30.3,E4,2.4,.0026,'di'); add(s+30.3,A3,2.4,.002,'harp');

  /* ======== 四 · 归风 ======== */
  s=S('huang');
  wind(s,s+14.3,.0022,330,.3,.4,.4); wind(s+14.3,s+30,.0009,220,.2,.4,.8);
  chords(s+.2,.36,CH1,.003); tune(s+.2,.36,HALF1,.003,'fiddle',{orn:.35,ornW:'di'}); steps(s+.1,s+4,.13,.0014); [.8,1.7,2.4,3.4,5.2,6.2].forEach(function(x){ bird(s+x,.0014); }); boing(s+3.7,.003,64);
  /* 喊话：后半句一出口，曲子也跟着断了，只剩风 */
  chords(s+8.84-.0,.36,CH1,0,{bars:1}); add(s+7.72,E5,.2,.002,'harp'); add(s+7.86,A4,.3,.002,'harp'); add(s+8.3,0,2.6,.005,'gale',1,{f:430,fi:.3,fo:1.2}); sand(s+8.4,2,.0016); slideUp(s+9.5,.0022,68,.3,1.5);
  [10.6,11.1,11.6].forEach(function(x){ giggle(s+x,.0016,86); }); heart(s+11.2); boing(s+12.5,.003,62); for(i=0;i<8;i++) boing(s+13+i*.14,.0014,66-i);
  tune(s+14.6,.58,HALF1,.0022,'xiao',{from:0,bars:4}); chords(s+14.6,.58,CH1,.0016,{bars:2,pad:1}); [15.1,15.9,16.55].forEach(function(x,k){ boing(s+x,.0024,62+k*3); });
  add(s+18.3,A4,.9,.0026,'bell'); add(s+18.7,D5,1.4,.0026,'bell'); chords(s+18.9,.62,CH1,.0018,{roll:1,from:4,bars:3}); tune(s+18.9,.62,HALF1,.0022,'bell',{from:4,bars:3}); steps(s+18.4,s+23.5,.26,.0009);
  thump(s+24.5,.003); add(s+24.6,E4,3.4,.002,'bell'); add(s+24.6,A3,3.4,.0016,'harp'); [25,27,29].forEach(function(x){ add(s+x,46,.9,.0014,'lu'); }); shut(s+27.7,.0022); add(s+27.6,D4,2,.0016,'bell');

  /* ======== 五 · 直的 ======== */
  s=S('gu');
  wind(s,s+3.15,.0034,330,.4,.3,.12); /* 山谷里：风一下子没了 */
  for(i=0;i<9;i++) boing(s+.5+i*.25,.0018,70-i*1.4); thump(s+2.65,.004); thump(s+2.9,.004);
  /* 方方正正的小步舞曲：四小节对四小节，像照镜子 */
  var MIN=[[72,1],[76,1],[79,1],[77,1],[74,1],[77,1],[76,1],[72,1],[76,1],[74,3], [74,1],[77,1],[79,1],[76,1],[79,1],[84,1],[83,1],[79,1],[74,1],[72,3]], MB2=[48,43,48,43,43,48,43,48];
  function minuet(t0,q,v,fr,bars){ var b=0, t=t0; MIN.forEach(function(n){ if(b>=fr*3&&b<(fr+bars)*3){ add(t,n[0],n[1]*q*.8,v,'harp'); add(t,n[0]+12,n[1]*q*.6,v*.3,'bell'); t+=n[1]*q; } b+=n[1]; }); for(var k=0;k<bars;k++){ add(t0+k*3*q,MB2[(fr+k)%8],q*.9,v*.8,'harp'); add(t0+(k*3+1)*q,MB2[(fr+k)%8]+12,q*.5,v*.4,'harp'); add(t0+(k*3+2)*q,MB2[(fr+k)%8]+12,q*.5,v*.4,'harp'); } return t0+bars*3*q; }
  minuet(s+4.4,.4,.0026,0,5); slideDn(s+9.4,.0014,76,1.2); swish(s+10.75,.003,.4,72); thump(s+11.25,.005); for(i=0;i<9;i++) add(s+11.2+i*.07,96+((i*5)%9),.3,.0016,'glass'); pop(s+11.35,.0026,76); boing(s+12.1,.0024,60); boing(s+13.1,.0024,60); thump(s+13.7,.003);
  minuet(s+13.9,.4,.0024,5,3); for(i=0;i<5;i++){ add(s+14.82+i*.6,84+[0,2,4,5,7][i],.9,.0028,'bell'); wood(s+14.82+i*.6,88,.0018); wood(s+15.12+i*.6,83,.0014); }
  wind(s+18.3,s+36,.0036,290,.5,.12,.6); steps(s+18.4,s+19.8,.22,.0014);
  add(s+21.4,C5,.4,.0024,'harp'); add(s+21.7,E5,.7,.0024,'harp'); slideUp(s+23.7,.0026,60,.6,1.6); for(i=0;i<8;i++) wood(s+24.4+i*.14,92,.0008); add(s+25.6,0,1.6,.0056,'gale',.8,{f:420,fi:.2,fo:.9}); slideDn(s+25.75,.0036,82,1.1); boing(s+25.95,.003,56);
  tune(s+27.4,.56,HALF1,.0018,'xiao',{from:4,bars:1}); steps(s+28.2,s+29.9,.24,.0014); for(i=0;i<6;i++) swish(s+28.6+i*.4,.0014,.2,86);
  minuet(s+31.4,.44,.0015,0,2); add(s+34.6,E4,1.4,.0022,'harp');

  /* ======== 六 · 后半句 ======== */
  s=S('hou');
  wind(s,s+14,.0011,200,.2,.6,.8); wind(s+13.2,s+36.6,.0024,250,.45,1.2,.15); add(s+21.7,0,3,.0044,'gale',.8,{f:380,fi:.6,fo:1.4});
  /* 竖琴、八音盒：前半句。落在 E 上，他正好走 */
  chords(s+.9,.66,CH1,.0022,{roll:1}); tune(s+.9,.66,HALF1,.0024,'bell',{len:1.2}); [3.2,4.6,6.2,7.6].forEach(function(x){ giggle(s+x,.0008,88); }); heart(s+5.4,.0016); [4.7,5.5,7.5].forEach(function(x){ wood(s+x,56,.0018); });
  steps(s+9.5,s+12,.3,.0012);
  add(s+16.8,E4,3.6,.0026,'bell'); add(s+16.8,40,3.6,.0026,'pad'); add(s+17,90,.12,.0012,'wood'); puff(s+19,.0026); for(i=0;i<9;i++) add(s+19.6+i*.95,40,.2,.0028-.0002*i,'sine',.7);
  /* 后半句飘过去：高处几个玻璃似的音，次序是乱的，听不出是哪一句 */
  sand(s+22,4.6,.0015); [D5,F4,C5,G4,A4,D4,Bb4,E4,F4,C4,A4,G4,B4,D4].forEach(function(m,k){ add(s+22.2+k*.29+((k*7)%3)*.07,m+24,.5,.00085,'glass'); });
  add(s+28.4,D2+1,3,.003,'pad'); add(s+28.4,86,1.4,.0016,'glass'); wood(s+29,54,.0024); add(s+31.4,52,2.2,.0022,'vielle'); slideUp(s+31.5,.0014,50,1,1.35); slideDn(s+33.8,.0016,62,.5);
  for(i=0;i<14;i++) wood(s+33.95+i*.18,50-(i%2)*4,.0012+.0002*i); add(s+34.6,0,2,.0044,'gale',.4,{f:170,fi:1.7,fo:.12}); rumble(s+34.4,2.2,.005,33);
  /* 头一声 */
  howlOut(s+36.65,4.6,.0112,57); add(s+36.7,45,4.4,.005,'howl',.8,{lo:.667,en:.7}); wind(s+36.6,s+54,.0046,330,.9,.1,1.4); rumble(s+36.95,2.6,.0105,36); rumble(s+38.9,2.4,.0085,34); gong(s+36.7,.0085,33); for(i=0;i<6;i++) knock(s+37.3+i*.11,.005);
  [0,1,2,3,4,5,6,7].forEach(function(k){ add(s+41.6+k*.36,k%2?38:33,.3,.0066,'gu'); }); tune(s+41.6,.36,HALF1,.0034,'fiddle',{bars:4,len:1}); howlOut(s+42,1.8,.0045);
  add(s+44.95,A4+12,.5,.0024,'bell'); boing(s+45.75,.003,62); thump(s+46.2,.004); steps(s+46.2,s+48.6,.14,.0018); for(i=0;i<9;i++) add(s+44.6+i*.36,i%2?38:33,.3,.005,'gu');
  [[47.35,57,1],[48.65,52,.8],[49.75,59,.9],[50.65,54,.75],[51.65,57,.7]].forEach(function(h){ add(s+h[0],h[1],2.1,.0052*h[2],'howl',h[2],{lo:.667,en:.7}); }); tune(s+48.2,.5,HALF1,.0026,'fiddle',{from:4,bars:3,len:1}); 
  wind(s+54,s+59,.0014,230,.2,.6,.8); add(s+55.3,57,3,.0036,'howl',.45,{lo:.72,en:.7}); add(s+54.6,E4,3.6,.0022,'xiao'); add(s+55,40,3.8,.0022,'pad');

  /* ======== 七 · 什么样子都行 ======== */
  s=S('yang');
  wind(s,s+28.6,.0022,240,.35,.5,.25); steps(s+.1,s+2.4,.3,.0012); tune(s+.5,.62,HALF1,.002,'xiao',{from:4,bars:2}); steps(s+3.2,s+4.6,.25,.0012); steps(s+5.3,s+6.9,.22,.0012); add(s+7.5,E4,1.6,.0022,'harp');
  howlOut(s+9.42,1.9,.0125); add(s+9.4,0,1.8,.006,'gale',.8,{f:400,fi:.15,fo:.7}); boing(s+11.5,.0026,62); shut(s+12.24,.0066); boing(s+12.55,.0024,58);
  steps(s+13.5,s+16.9,.2,.0012); [14.25,15.35].forEach(function(x){ slideUp(s+x,.002,70,.25,1.4); }); add(s+16.4,330/8,.1,.0001,'sine'); add(s+16.35,62,.5,.0026,'baa');
  /* 小黑的前半句：曲子也是前半句 */
  tune(s+17.2,.46,HALF1,.0034,'fiddle',{from:0,bars:4}); chords(s+17.2,.46,CH1,.0022,{pad:1,bars:4}); add(s+18.9,0,2.8,.0052,'gale',.9,{f:400,fi:.4,fo:1.2}); sand(s+19,3.4,.0015); [G4,D4,A4,F4,C5,E4,D5,C4,F4,A4].forEach(function(m,k){ add(s+19.2+k*.31+((k*5)%3)*.06,m+24,.5,.0008,'glass'); });
  add(s+24.4,D4+12,1.2,.0022,'bell'); add(s+24.8,A4+12,2,.0022,'bell'); [26.4,27,27.6].forEach(function(x,k){ puff(s+x,.0044); spk(s+x+.08,.0018,82+k*3); }); for(i=0;i<8;i++) swish(s+28+i*.09,.0012,.08,88);
  /* 屋里二十年：拨弦的小碎步，低音一上一下，像挂钟 */
  wind(s+28.7,s+65,.0011,150,.2,.2,.8); crackle(s+28.8,s+65,.7);
  var PZ=[[D3,A3],[D3,A3],[F2+12,C4],[A2,E3]]; function clock(t0,t1,q,v){ var n=0; for(var t=t0;t<t1-.02;t+=q){ var c=PZ[Math.floor(n/4)%4]; add(t,n%2?c[1]:c[0],.16,v*(n%2?.7:1),'harp'); if(n%4===3) wood(t,86,v*.35); n++; } }
  clock(s+28.9,s+42,.3,.0026); clock(s+42.1,s+45,.36,.002); clock(s+48.3,s+57.5,.3,.0026); tune(s+31.7,.6,HALF1,.0017,'harp',{from:0,bars:3,tr:12,len:.5}); tune(s+37,.6,HALF1,.0015,'harp',{from:4,bars:2,tr:12,len:.5});
  [28.9,31.5,36.85,39.55].forEach(function(x){ howlIn(s+x,.9,.0052); }); knock(s+29.2,.007); knock(s+29.55,.007); steps(s+29.6,s+30.9,.15,.0014); shut(s+29.95,.003); shut(s+30.6,.003);
  shut(s+31.75,.003); pop(s+31.85,.003,70); boing(s+32.2,.0024,62); [34.4,34.7,35.15,35.6,36.05].forEach(function(x,k){ swish(s+x,.002,.3,78); spk(s+x+.42,.0018,84+k*2); });
  for(i=0;i<22;i++) add(s+36.95+i*.1,92+(i%3),.05,.0009,'swish',1.3); shut(s+38.5,.0024); add(s+38.9,E5,.9,.002,'bell'); shut(s+39.3,.0028); swish(s+39.6,.003,.8,78,.7); puff(s+40.2,.003); add(s+40.45,A4+12,.5,.0018,'glass'); [0,1,2,3,4].forEach(function(k){ add(s+40.95+k*.16,88-k*3,.3,.0016,'glass'); });
  howlIn(s+42.05,.8,.004); [43.46,44.26].forEach(function(x){ thump(s+x,.0046); add(s+x+.02,82,.12,.0022,'blip',.7); });
  howlIn(s+45.05,.8,.004); [45.2,45.62,46.04].forEach(function(x){ boing(s+x+.26,.0022,64); add(s+x+.1,62,.35,.0018,'baa'); }); boing(s+47,.0026,69); add(s+46.7,67,.6,.0024,'baa'); add(s+47.35,D5+12,.8,.0022,'glass');
  for(i=0;i<3;i++){ howlOut(s+48.34+i*.983,.95,.0105,57+[0,2,3][i]); howlIn(s+51.25+i*.95,.5,.0046); shut(s+51.68+i*.95,.0064); }
  for(i=0;i<34;i++) add(s+54.4+i*.09,98-(i%4),.05,.0014+.00002*i,'swish',.8); add(s+57.2,D5,1,.0024,'bell');
  /* 它们一下子全在屋里：八音盒慢慢弹前半句，停在那儿 */
  tune(s+57.7,.62,HALF1,.0026,'bell',{from:4,bars:4,len:1.3}); chords(s+57.7,.62,CH1,.0022,{from:4,bars:4,pad:1}); [57.6,57.7,57.8,57.9,58,58.1,58.2,58.3,58.4].forEach(function(x,k){ add(s+x,[74,77,81,84,86,89,93,96,98][k],.6,.0011,'glass'); });

  /* ======== 八 · 不是风 ======== */
  s=S('bushi');
  /* 两样声音叠着：低低的一层是房子在哼，另一层才是外头的风。十七秒半，房子那一层没了，风还在 */
  wind(s,s+20.05,.0019,175,.35,.5,.1); wind(s+20.05,s+22.7,.0064,300,1,.1,.1); wind(s+22.7,s+25.1,.0019,175,.35,.1,.05); wind(s+25.1,s+37,.0052,290,.8,.08,.8);
  for(i=0;i<4;i++) add(s+.2+i*4.3,45,4.9,.0019,'howl',.42,{lo:.94,en:.94,br:.7}); add(s+17.05,45,.5,.0017,'howl',.42,{lo:.97,en:.9,br:.4});
  crackle(s,s+25,.8); [.9,6.6,12.6].forEach(function(x){ howlIn(s+x,1.3,.0056); });
  add(s+3.4,D5,.4,.0024,'harp'); boing(s+3.35,.002,66); steps(s+3.8,s+4.6,.15,.0012); thump(s+4.98,.003); for(i=0,t=5.1;t<6.7;t+=.06){ add(s+t,MB[(i++)%8],.3,.0011,'bell'); }
  add(s+8.4,A4,.5,.0022,'harp'); add(s+8.8,E5,.9,.0022,'harp'); add(s+11.6,F4,.5,.0022,'harp'); add(s+12.1,A4,.5,.0022,'harp'); add(s+12.6,E5,1.6,.0024,'harp'); [14.9,15.4,15.9].forEach(function(x,k){ wood(s+x,72+k*3,.002); });
  add(s+18.1,E5+12,2.6,.0013,'glass'); add(s+23,D4,1.2,.0024,'harp');
  shut(s+25.1,.013); add(s+25.1,33,1.4,.012,'gu'); swish(s+25.1,.008,.9,74,.8); add(s+25.7,A4+12,2.4,.0024,'bell'); add(s+26.4,E4+12,2.8,.0022,'bell'); drone(s+25.6,5.4,.003,D2+2); boing(s+26,.0022,60); thump(s+27.05,.003); add(s+28.9,F4,1.4,.0024,'fiddle');
  add(s+30.6,0,1.8,.007,'gale',1,{f:430,fi:.2,fo:.9}); sand(s+30.7,1.7,.0018); slideDn(s+30.8,.0014,90,1.2); boing(s+33.05,.003,60); add(s+33.5,54,.22,.0042,'blip',2.4); pop(s+33.8,.0044,64); steps(s+34.2,s+34.9,.12,.0016); for(i=0;i<6;i++) add(s+33+i*.6,i%2?38:33,.3,.0036+.0004*i,'gu');

  /* ======== 九 · 站起来 ======== */
  s=S('zhan');
  wind(s,s+8.4,.0062,300,.9,.2,.8); wind(s+7.8,s+12.9,.0024,220,.4,.8,.8); wind(s+12.4,s+40,.0054,290,.8,.8,.1);
  steps(s+.1,s+2.8,.13,.0018); for(i=0;i<16;i++) add(s+.2+i*.4,i%2?38:33,.3,.0052*(1-i/20),'gu'); tune(s+.3,.4,HALF1,.003,'fiddle',{bars:4,len:1}); add(s+4.3,57,2.2,.0045,'howl',.35,{lo:.667,en:.7}); tune(s+5.3,.5,HALF1,.0015,'bell',{from:6,bars:2});
  wood(s+8.76,50,.004); wood(s+9.42,58,.004); add(s+9.45,D5,1.8,.0022,'bell');
  /* 心跳似的鼓，然后一条腿一条腿往外拔 */
  for(i=0;i<4;i++){ add(s+10.3+i*.72,36,.18,.0062,'sine',.7); add(s+10.52+i*.72,36,.16,.004,'sine',.7); } drone(s+10.2,6.8,.0036);
  [13.3,14.25,15.15,16].forEach(function(x,k){ rumble(s+x-.3,1.1,.011,36+k); add(s+x,34+k,.6,.013,'stomp'); add(s+x-.12,41+k*2,.3,.004,'wood'); }); add(s+16.9,A4,.3,.0022,'harp'); add(s+17.1,D5,.5,.0022,'harp');
  rumble(s+18.95,2.6,.02,34); [0,1,2,3,4,5,6,7,8].forEach(function(k){ add(s+19.25+k*.19,38+k*2,.4,.0058,'vielle'); }); add(s+19.2,D3,1.1,.0066,'horn'); add(s+20.3,A3,2,.0078,'horn'); add(s+20.3,D3,2,.005,'horn'); add(s+20.32,D4,2,.0034,'horn'); add(s+21.05,31,1,.016,'stomp'); gong(s+20.3,.012,33);
  /* 屋里滚成一团 */
  for(i=0;i<13;i++) add(s+22.5+i*.16+((i*7)%3)*.04,84+((i*5)%11),.18,.0028,'iron'); [22.5,23.05,23.75].forEach(function(x,k){ slideDn(s+x,.003,78-k*5,.5); thump(s+x+.45,.005); }); for(i=0;i<3;i++) add(s+23.2+i*.4,91+i,.5,.003,'nao');
  /* 走：一步一步，脚下是鼓，上头是前半句，号角吹 */
  for(i=0;i<11;i++){ add(s+24.75+i*.62,32,.7,.0125,'stomp'); add(s+24.75+i*.62+.31,45,.16,.0028,'gu'); }
  tune(s+24.75,.31,HALF1,.0056,'horn',{len:.95}); chords(s+24.75,.31,CH1,.0044,{pad:1}); tune(s+24.75,.31,HALF1,.003,'fiddle',{tr:12,len:1});
  add(s+31.1,D3,2.2,.004,'vielle'); for(i=0;i<7;i++) wood(s+31.1+i*.17,96,.0009); pop(s+32.35,.0044,76); spk(s+32.4,.002,84); add(s+32.35,C5,.9,.0026,'horn');
  for(i=0;i<6;i++) add(s+33.7+i*.62,33,.24,.004,'gu'); tune(s+33.7,.5,HALF1,.0026,'fiddle',{from:4,bars:2,len:1}); add(s+36.7,E4,1.4,.0028,'fiddle'); [37.5,38.3,39.1].forEach(function(x,k){ add(s+x,30+k,.9,.02,'stomp'); rumble(s+x,1,.011,34); });

  /* ======== 十 · 背风 ======== */
  s=S('bei');
  wind(s,s+3.75,.0056,300,.9,.05,.35); add(s+.75,29,1.2,.022,'stomp'); rumble(s+.75,1.4,.013,34); add(s+1.4,45,1.1,.004,'vielle'); swish(s+1.4,.006,.8,60,.6);
  /* 从这儿起，没有风了。安静，只剩一片一片的雪 */
  [[7.45,86],[8.0,81],[8.45,88],[8.95,84],[9.5,89],[10.0,86],[10.5,93],[12.2,86],[13.3,81]].forEach(function(n,k){ add(s+n[0],n[1],1.1,.0017,'glass'); });
  add(s+10.55,D4,1.6,.0024,'bell'); add(s+10.95,A4,2.6,.0024,'bell'); add(s+13.4,E4,2.8,.002,'bell');
  add(s+16.7,D4,1,.0024,'harp'); add(s+17.2,A3,1.4,.002,'harp');
  /* 小黑的后半句：曲子的后半句，先来四小节 */
  tune(s+20.2,.62,HALF2,.0026,'bell',{bars:3,len:1.4}); for(i=0;i<16;i++) add(s+20.1+i*.11,96+((i*7)%9),.3,.0007,'glass'); chords(s+20.2,.62,CH2,.0022,{bars:3,pad:1}); add(s+25.3,A4,.6,.0026,'harp'); add(s+25.7,D5,1.6,.0028,'harp'); heart(s+26,.002);
  [27.2,27.4,27.6].forEach(function(x,k){ boing(s+x,.0026,64+k*3); thump(s+x+.5,.0036); });
  /* 一样一样收回来：每回来一样，高一个音 */
  var SC=[62,64,65,67,69,71,72,74,76,77,79,81,83,84,86,88,89,91,93,95,96,98]; for(i=0;i<22;i++){ add(s+28.15+i*.2+.46,SC[i],.7,.0021,'harp'); add(s+28.15+i*.2+.46,SC[i]+12,.4,.0008,'bell'); if(i%2===0) swish(s+28.15+i*.2,.001,.3,80); }
  for(i=0;i<4;i++) chords(s+28.2+i*1.2,.4,[[D3,F3,A3],[F3,A3,C4],[G3,B3,D4],[A3,C4,E4]].slice(i,i+1),.0018+.0004*i,{pad:1}); [D4,A4,D5,F5].forEach(function(m,k){ add(s+33.02+k*.04,m,2.4,.0034,'bell'); }); spk(s+33.1,.0026,86); heart(s+33.5); heart(s+34); boing(s+33.4,.0024,69);
  add(s+36.1,D4,1,.0024,'harp'); add(s+36.6,F4,1,.0022,'harp'); add(s+37.1,E4,2.2,.0024,'harp');
  /* 「可我就是小黑。」落定以后，曲子头一回放完了后半句 */
  for(i=0;i<26;i++) add(s+39.7+i*.1,93+((i*7)%12),.35,.0007,'glass'); add(s+42.2,D4,.7,.0026,'bell'); 
  var q2=.62; tune(s+42.4,q2,HALF2,.0034,'fiddle',{len:1.05}); tune(s+42.4,q2,HALF2,.0024,'bell',{tr:12,len:1.3}); chords(s+42.4,q2,CH2,.0034,{pad:1}); chords(s+42.4,q2,CH2,.0024,{roll:1});
  add(s+57.4,Fs4,2.6,.0026,'bell'); add(s+57.4,D5,2.6,.0024,'bell'); add(s+53.55,57,1.9,.0046,'howl',.4,{lo:.84,en:.667}); wood(s+51.95,58,.002); giggle(s+56.2,.0012,86); steps(s+54.9,s+56.4,.2,.001);

  /* ======== 尾 · 呼噜 ======== */
  s=S('hulu');
  wind(s,s+7.4,.0011,330,.2,.6,1.4); wind(s+7,s+48,.0004,300,.1,1.4,1.4);
  steps(s+.3,s+2.6,.3,.001); [.7,2.5,2.9,5.4,9.4,11.2,14.9,22.4,31.6,36.2].forEach(function(x,k){ bird(s+x,.0011-(k>5?.0004:0)); }); pop(s+2.75,.002,76); steps(s+3.8,s+5.2,.3,.001); slideUp(s+5.4,.002,70,.3,1.4); add(s+4.4,60,.5,.002,'baa');
  /* 整支曲子，从头到尾：前半句、后半句 */
  var q3=.58, T1=s+.6; tune(T1,q3,HALF1,.0026,'di',{len:1.02}); chords(T1,q3,CH1,.0024,{roll:1}); T1+=24*q3; tune(T1,q3,HALF2,.0026,'di',{len:1.02}); chords(T1,q3,CH2,.0024,{roll:1});
  /* 呼噜：呼是 A，噜是 D——第一声「呼」的 D—A，倒过来，落回去了 */
  function hu(t,v){ add(t,57,2.1,v,'howl',.28,{lo:.75,en:.95,br:1.7}); } function lu(t,v){ add(t,50,1.9,v,'lu'); }
  hu(s+16.3,.0036); lu(s+18.7,.0042); [21.2,25.7,28.2,30.6].forEach(function(x,k){ if(k%2) lu(s+x,.0016); else hu(s+x,.0014); });
  add(s+22,D4,.8,.0018,'harp'); add(s+22.5,A4,1.2,.0018,'harp'); [25.3,25.75].forEach(function(x){ add(s+x,84,.28,.0034,'swish',1.5); }); for(i=0;i<8;i++) add(s+26.1+i*.085,86-(i%3)*2,.09,.0026,'swish',i%2?1.5:.7); spk(s+26.95,.0026,86); add(s+27.1,D5,1.6,.0024,'harp');
  slideDn(s+30.2,.0016,76,.7); thump(s+30.95,.002);
  var T2=s+32.6; tune(T2,.6,HALF2,.0026,'bell',{len:1.3}); tune(T2,.6,HALF2,.0014,'di',{len:1.02}); chords(T2,.6,CH2,.0022,{roll:1});
  [33.2,38,42.8].forEach(function(x){ hu(s+x,.0026); lu(s+x+2.2,.003); }); [D3,A3,D4,Fs4,A4,D5].forEach(function(m,k){ add(s+47-.05+k*.09-.6,m,3,.0022,'harp'); });

  ev.sort(function(a,b){ return a.t-b.t; });
  return ev;
}
