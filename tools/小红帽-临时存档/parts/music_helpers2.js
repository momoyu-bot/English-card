  function chord(t,ms,d,v,w){ ms.forEach(function(m,i){ add(t+i*.04,m,d,v*(1-i*.08),w||'bell'); }); }
  function echo(t,m,v,n,gap){ for(var i=0;i<(n||3);i++) add(t+i*(gap||.34),m,.4,v*Math.pow(.45,i),'glass'); }
  function steps(t0,t1,per,v,m){ var n=0; for(var t=t0;t<t1;t+=per){ wood(t,(m||70)+(n%2?3:0),v||.0016); n++; } }
  function drips(t0,t1,v){ var r=rng(Math.floor(t0*7)); for(var t=t0;t<t1;t+=.5+r()*.9) add(t,96+Math.floor(r()*5),.12,(v||1)*.0016,'glass'); }
  function whoosh(t,v){ swishS(t,v||.006,.36,80,2.4); slideUp(t,(v||.006)*.6,66,.32,2.8); }
  function landed(t,v){ boing(t,(v||.005),60); wood(t+.02,64,(v||.005)*.8); }
  function drone(t,d,v,m){ add(t,m||D2,d,v||.0026,'pad'); add(t,(m||D2)+7,d,(v||.0026)*.6,'pad'); }
  function heartbeat(t,v){ add(t,36,.16,v||.006,'sine',.7); add(t+.2,36,.14,(v||.006)*.6,'sine',.7); }
