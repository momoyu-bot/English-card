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
  var D2=38, A2=45, C3=48, D3=50, E3=52, F3=53, G3=55, A3=57, B3=59, C4=60, D4=62, E4=64, F4=65, G4=67, A4=69, B4=71, C5=72, D5=74, E5=76, F5=77, G5=79, A5=81, D6=86;
  function chord(t,ms,d,v,w){ ms.forEach(function(m,i){ add(t+i*.04,m,d,v*(1-i*.08),w||'bell'); }); }
  function echo(t,m,v,n,gap){ for(var i=0;i<(n||3);i++) add(t+i*(gap||.34),m,.4,v*Math.pow(.45,i),'glass'); }
  function steps(t0,t1,per,v,m){ var n=0; for(var t=t0;t<t1;t+=per){ wood(t,(m||70)+(n%2?3:0),v||.0016); n++; } }
  function drips(t0,t1,v){ var r=rng(Math.floor(t0*7)); for(var t=t0;t<t1;t+=.5+r()*.9) add(t,96+Math.floor(r()*5),.12,(v||1)*.0016,'glass'); }
  function whoosh(t,v){ swishS(t,v||.006,.36,80,2.4); slideUp(t,(v||.006)*.6,66,.32,2.8); }
  function landed(t,v){ boing(t,(v||.005),60); wood(t+.02,64,(v||.005)*.8); }
  function drone(t,d,v,m){ add(t,m||D2,d,v||.0026,'pad'); add(t,(m||D2)+7,d,(v||.0026)*.6,'pad'); }
  function heartbeat(t,v){ add(t,36,.16,v||.006,'sine',.7); add(t+.2,36,.14,(v||.006)*.6,'sine',.7); }
  var s, i;
  s=S('test'); chord(s+1,[D4,F4,A4],1.2,.003,'harp');
  ev.sort(function(a,b){ return a.t-b.t; });
  return ev;
}
