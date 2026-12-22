/* ======================================================================
   这一部新画的景和道具
   ====================================================================== */
/* ---------- 不动的景先画到一张离屏的画布上，以后整张贴 ----------
   wx, wy, ww, wh 是世界里的一块长方形；zq 是按放大多少倍画的（这一场里镜头最近推到几倍就写几倍，贴的时候只缩不放，不糊） */
var LAYERS={};
function layer(key,wx,wy,ww,wh,zq,draw){
  var k=key+'|'+zq+'|'+cv.width, L=LAYERS[k];
  if(L) return L;
  Object.keys(LAYERS).forEach(function(q){ if(q.split('|')[2]!==String(cv.width)) delete LAYERS[q]; });
  var c=document.createElement('canvas'); c.width=Math.max(1,Math.ceil(ww*zq*S)); c.height=Math.max(1,Math.ceil(wh*zq*S));
  var kp=[ctx,CAM.x,CAM.y,CAM.z,A,OX,OY,MIR];
  ctx=c.getContext('2d'); CAM.z=zq; CAM.x=wx+180/zq; CAM.y=wy+320/zq; A=1; OX=0; OY=0; MIR=null;
  try{ draw(ctx); } finally { ctx=kp[0]; CAM.x=kp[1]; CAM.y=kp[2]; CAM.z=kp[3]; A=kp[4]; OX=kp[5]; OY=kp[6]; MIR=kp[7]; }
  return (LAYERS[k]={c:c,x:wx,y:wy,w:ww,h:wh});
}
/* 贴上去。sk 是歪几成（按 y0 那一行错切：y0 那一行不动，越往上越往右） */
function blit(L,sk,y0,a){
  var al=(a===undefined?1:a)*A; if(al<=0) return;
  worldT(); if(sk) ctx.transform(1,0,-sk,1,sk*y0,0); ctx.globalAlpha=al>1?1:al;
  ctx.drawImage(L.c,L.x,L.y,L.w,L.h); ctx.globalAlpha=1; ctx.setTransform(1,0,0,1,0,0);
}
/* 歪着画：fn(c) 里拿 c 直接画世界坐标 */
function inSk(sk,y0,fn,a){
  var al=(a===undefined?1:a)*A; if(al<=0) return;
  worldT(); if(sk) ctx.transform(1,0,-sk,1,sk*y0,0); ctx.globalAlpha=al>1?1:al; ctx.lineJoin='round'; ctx.lineCap='round';
  fn(ctx); ctx.globalAlpha=1; ctx.setTransform(1,0,0,1,0,0);
}
/* 直接拿 c 画的几样 */
function fR(c,x,y,w,h,col){ c.fillStyle=col; c.fillRect(x,y,w,h); }
function fP(c,p,col){ c.fillStyle=col; c.beginPath(); c.moveTo(p[0],p[1]); for(var i=2;i<p.length;i+=2) c.lineTo(p[i],p[i+1]); c.closePath(); c.fill(); }
function fE(c,x,y,rx,ry,col,rot){ c.fillStyle=col; c.beginPath(); c.ellipse(x,y,Math.max(.01,rx),Math.max(.01,ry),rot||0,0,TAU); c.fill(); }
function sL(c,p,col,lw){ c.strokeStyle=col; c.lineWidth=lw; c.beginPath(); c.moveTo(p[0],p[1]); for(var i=2;i<p.length;i+=2) c.lineTo(p[i],p[i+1]); c.stroke(); }
function fRR(c,x,y,w,h,r,col){ c.fillStyle=col; c.beginPath(); roundPathOn(c,x,y,w,h,r); c.fill(); }
/* 一格一个固定的乱数（0～1），按一个整数取 */
function h1(i){ i=(i|0)^0x5bd1e995; i=Math.imul(i^(i>>>15),0x2c1b3c6d); i=Math.imul(i^(i>>>12),0x297a2d39); return ((i^(i>>>15))>>>0)/4294967296; }

/* ---------- 风 ----------
   gustX：风从左往右一阵一阵地过，草、树、雪都看着它（0～1 上下） */
function gustX(x,t){ return .5+.3*Math.sin(t*2.1-x*.011)+.2*Math.sin(t*3.7-x*.019+1.3); }
/* 天 */
function skyS(st,a){
  ctx.setTransform(1,0,0,1,0,0); var g=ctx.createLinearGradient(0,0,0,cv.height); st.forEach(function(s){ g.addColorStop(s[0],s[1]); });
  ctx.globalAlpha=a===undefined?1:a; ctx.fillStyle=g; ctx.fillRect(0,0,cv.width,cv.height); ctx.globalAlpha=1;
}
/* 风的线：一道一道两头尖的长条，从左往右刮过去（像刻在木板上的）。按画面坐标画
   o: n 几道, a 透明, c 颜色, sp 快慢, th 粗细, sl 往下斜几成, y0,y1 上下范围, am 起伏, sd 换一套乱数 */
function windLines(t,o){
  var a=o.a*A; if(a<=0) return; var n=o.n||24, sd=(o.sd||0)*1000, K=9, i, k;
  ctx.setTransform(S,0,0,S,0,0); ctx.globalAlpha=clamp(a); ctx.fillStyle=o.c||'#fff'; ctx.beginPath();
  for(i=0;i<n;i++){
    var r1=h1(sd+i*7+1), r2=h1(sd+i*7+2), r3=h1(sd+i*7+3), r4=h1(sd+i*7+4), r5=h1(sd+i*7+5), r6=h1(sd+i*7+6);
    var L=70+230*r1, sp=(150+260*r2)*(o.sp===undefined?1:o.sp), per=360+L*2.1, x=((r3*per+t*sp)%per+per)%per-L*1.05, y=o.y0+(o.y1-o.y0)*r4, th=(o.th||2)*(.35+r5), am=(o.am===undefined?7:o.am);
    var top=[], bot=[];
    for(k=0;k<=K;k++){
      var u=k/K, px=x+L*u, py=y+(px-180)*(o.sl||0)+Math.sin(px*.013+r6*6.3+t*.5)*am+Math.sin(px*.034+r5*6.3)*am*.35, w=th*Math.sin(Math.PI*u)*.5;
      top.push(px,py-w); bot.push(px,py+w);
    }
    ctx.moveTo(top[0],top[1]); for(k=1;k<=K;k++) ctx.lineTo(top[k*2],top[k*2+1]); for(k=K;k>=0;k--) ctx.lineTo(bot[k*2],bot[k*2+1]); ctx.closePath();
  }
  ctx.fill(); ctx.globalAlpha=1; ctx.setTransform(1,0,0,1,0,0);
}
/* 横着刮的雪：近的拖一道尾巴，远的是小点。ang 是往下斜几度（0 是平着刮） */
function stormSnow(t,o){
  o=o||{}; var a=(o.a===undefined?1:o.a)*A; if(a<=0) return;
  var n=o.n||150, an=(o.ang===undefined?22:o.ang)*Math.PI/180, sp=o.sp===undefined?1:o.sp, dx=Math.cos(an), dy=Math.sin(an), W2=420, H2=700, far=[], near=[], i;
  for(i=0;i<n;i++){
    var r1=h1(i*5+11), r2=h1(i*5+12), r3=h1(i*5+13), r4=h1(i*5+14), v=(120+300*r3)*sp*(i%3===0?1.5:1);
    var x=((r1*W2+t*v*dx)%W2+W2)%W2-30, y=((r2*H2+t*v*dy+Math.sin(t*1.3+r4*6.3)*8)%H2+H2)%H2-30;
    if(i%3===0){ var l=(7+13*r4)*Math.min(1.4,.35+sp*.75); near.push([x,y,x+dx*l,y+dy*l,1+r3*1.5]); } else far.push([x,y,.7+r3*1.1]);
  }
  ctx.setTransform(S,0,0,S,0,0); ctx.fillStyle=o.c||'#EAF0FA';
  ctx.globalAlpha=clamp(a*.72); ctx.beginPath(); far.forEach(function(f){ ctx.moveTo(f[0]+f[2],f[1]); ctx.arc(f[0],f[1],f[2],0,TAU); }); ctx.fill();
  ctx.globalAlpha=clamp(a*.9); ctx.beginPath();
  near.forEach(function(f){ var w=f[4]*.62, nx=-dy*w, ny=dx*w; ctx.moveTo(f[0],f[1]); ctx.lineTo(f[2]+nx,f[3]+ny); ctx.lineTo(f[2]+dx*w*1.4,f[3]+dy*w*1.4); ctx.lineTo(f[2]-nx,f[3]-ny); ctx.closePath(); }); ctx.fill();
  ctx.globalAlpha=1; ctx.setTransform(1,0,0,1,0,0);
}
/* 直着落的雪：没有风的地方 */
function calmSnow(t,o){
  o=o||{}; var a=(o.a===undefined?1:o.a)*A; if(a<=0) return; var n=o.n||90, i, L=[[],[]], y0=o.y0===undefined?-20:o.y0, y1=o.y1===undefined?660:o.y1, x0=o.x0===undefined?0:o.x0, x1=o.x1===undefined?360:o.x1;
  for(i=0;i<n;i++){ var r1=h1(i*3+501), r2=h1(i*3+502), r3=h1(i*3+503), y=y0+((r2*(y1-y0)+t*(16+22*r3)*(o.sp||1))%(y1-y0)); L[i%2].push([x0+(x1-x0)*r1,y,(.9+1.7*r3)*(o.big||1)]); }
  ctx.setTransform(S,0,0,S,0,0); ctx.fillStyle=o.c||'#FFFFFF';
  [.95,.6].forEach(function(q,j){ ctx.globalAlpha=clamp(a*q); ctx.beginPath(); L[j].forEach(function(f){ ctx.moveTo(f[0]+f[2],f[1]); ctx.arc(f[0],f[1],f[2],0,TAU); }); ctx.fill(); });
  ctx.globalAlpha=1; ctx.setTransform(1,0,0,1,0,0);
}

/* ---------- 山顶：当中平的一块（房子坐在上头），左边慢慢下去，右边陡一点，一直下到荒原 ---------- */
var TOPY=500;
function soft(d,a,b){ return d<=0?0:d<a?d*d*b/(2*a):b*(d-a/2); }
function hillG(x){
  var y=TOPY, l=-250-x, r=x-600, q;
  if(l>0){ q=soft(l,320,.62); y+=640*(1-Math.exp(-q/640)); }
  if(r>0){ q=soft(r,260,.72); y+=620*(1-Math.exp(-q/620)); }
  var m=clamp((Math.abs(x-180)-340)/160); if(m>0) y+=m*(5*Math.sin(x*.021)+3*Math.sin(x*.057+1)+9*Math.sin(x*.0083+2));
  return y;
}
/* 地：一条地面线往下填满。o.c 身子的颜色，o.c2 往下越来越深的颜色，o.top 面上那一层（雪、草）的颜色，o.th 面上那一层多厚 */
function groundW(G,o){
  var vx=viewX(20), vy=viewY(20), n=o.n||56, st=(vx[1]-vx[0])/n, p=[], i, x, ys=[], mn=1e9;
  for(i=0;i<=n;i++){ x=vx[0]+i*st; var y=G(x); ys.push(y); if(y<mn) mn=y; p.push(x,y); }
  var bot=Math.max(vy[1],mn+10);
  worldT(); ctx.beginPath(); ctx.moveTo(vx[0],bot); for(i=0;i<=n;i++) ctx.lineTo(p[i*2],p[i*2+1]); ctx.lineTo(vx[1],bot); ctx.closePath();
  var g=ctx.createLinearGradient(0,mn,0,mn+(o.dp||420)/Math.pow(CAM.z,.6)); g.addColorStop(0,o.c); g.addColorStop(1,o.c2||o.c); ctx.fillStyle=g; ctx.globalAlpha=A; ctx.fill();
  if(o.top){ var th=(o.th||10)/Math.pow(CAM.z,.45); ctx.beginPath(); for(i=0;i<=n;i++){ x=p[i*2]; if(i) ctx.lineTo(x,p[i*2+1]); else ctx.moveTo(x,p[1]); }
    for(i=n;i>=0;i--){ x=p[i*2]; var k=Math.round(x/(26/CAM.z)); ctx.lineTo(x,p[i*2+1]+th*(.55+.45*Math.sin(x*.045*Math.pow(CAM.z,.5)+1)+.25*Math.sin(x*.11*Math.pow(CAM.z,.5)))); } ctx.closePath(); ctx.fillStyle=o.top; ctx.fill(); }
  ctx.globalAlpha=1; ctx.setTransform(1,0,0,1,0,0);
}
/* 按世界里固定的位置撒东西，镜头推拉的时候疏密自己跟着变（隔一个淡掉一个，不会一下子蹦出来）：
   fn(x, 号, 组)；组 0 一直在，组 1 正在淡；返回组 1 的透明 */
function strew(sp,x0,x1,fn){
  var lg=Math.log(sp/CAM.z)/Math.LN2, o=Math.floor(lg), f=lg-o, s=Math.pow(2,o), i, i0=Math.floor(x0/s), i1=Math.ceil(x1/s);
  for(i=i0;i<=i1;i++) fn(i*s,Math.round(i*s*4),(i&1)?1:0);
  return 1-f;
}
/* 草：一丛三四根，都往右歪；风一过，一片一片地伏下去。o.h 多高, o.c / o.c2 两种颜色, o.ln 平常歪几成, o.wd 风多大, o.dn 往地里挪多少（后头几排） */
function grassW(t,G,o){
  var vx=viewX(40), sets=[[[],[]],[[],[]]], sc=Math.pow(1/CAM.z,.62), wd=o.wd===undefined?1:o.wd, base=o.ln===undefined?.75:o.ln;
  var al=strew(o.sp||15,vx[0],vx[1],function(x,id,g){
    var r=h1(id*3+(o.sd||0)), r2=h1(id*3+1+(o.sd||0)), r3=h1(id*3+2+(o.sd||0)); if(r3>(o.dens||.9)) return;
    var xx=x+(r-.5)*(o.sp||15)/CAM.z*.9, y=G(xx)+(o.dn||0)*(.6+r2*.8), H=(o.h||15)*(.55+r*.8)*sc, gu=gustX(xx,t), ln=base+(gu-.4)*.75*wd, n=o.bl||3, b=1.25*sc*(o.bw||1);
    var L=sets[g][r2<.5?0:1];
    for(var k=0;k<n;k++){ var q=k/(n-1||1)-.5, hh=H*(1-.32*Math.abs(q)*2+.18*h1(id*5+k)), tx=xx+q*5*sc+hh*(ln+q*.55), bx=xx+q*5*sc; L.push([bx-b,y+2,bx+b,y+2,bx+(tx-bx)*.45+b*.55,y-hh*.55,tx,y-hh*(1-.18*Math.min(1.4,Math.abs(ln)))]); }
  });
  [[0,1],[1,al]].forEach(function(gg){ [o.c,o.c2||o.c].forEach(function(col,j){ var L=sets[gg[0]][j]; if(!L.length||gg[1]<=0) return;
    worldT(); ctx.globalAlpha=clamp(gg[1]*A*(o.a===undefined?1:o.a)); ctx.fillStyle=col; ctx.beginPath(); L.forEach(function(q){ ctx.moveTo(q[0],q[1]); ctx.lineTo(q[6],q[7]); ctx.lineTo(q[4],q[5]); ctx.lineTo(q[2],q[3]); ctx.closePath(); }); ctx.fill(); }); });
  ctx.globalAlpha=1; ctx.setTransform(1,0,0,1,0,0);
}
/* 石楠：一团一团矮矮的灌木，底下是平的，上头密密的小花。o.c 叶子, o.f 花的几种颜色（空着就是冬天的枯枝）, o.sn 顶上盖着雪
   o.dn 往地里挪多少（近处那几排），o.big 大几倍 */
function heathW(t,G,o){
  var vx=viewX(60), B=[[],[]], F={}, SN=[[],[]], sc=Math.pow(1/CAM.z,.55), wd=o.wd===undefined?1:o.wd, fl=o.f||[], sd=o.sd===undefined?90:o.sd, sp=o.sp||34, dn=o.dn||0, bg=o.big||1;
  al2=1; var lg0=Math.log(sp/CAM.z)/Math.LN2; al2=1-(lg0-Math.floor(lg0));
  var al=strew(sp,vx[0],vx[1],function(x,id,g){
    var r=h1(id*7+sd), r2=h1(id*7+1+sd), r3=h1(id*7+2+sd); if(r3>(o.dens||.62)) return;
    var xx=x+(r-.5)*sp/CAM.z, y=G(xx)+dn*(.8+r2*.4)+2*sc, w=(12+r*15)*sc*bg, h=(8+r2*9)*sc*bg, sw=(gustX(xx,t)-.4)*3*wd*sc, L=B[g];
    L.push([xx,y,w,h],[xx+w*.62+sw*.4,y,w*.6,h*.74],[xx-w*.58+sw*.3,y,w*.55,h*.62],[xx+w*.2+sw*.6,y,w*.6,h*1.18]);
    if(fl.length&&(g===0||al2>.5)) for(var k=0;k<(o.fn||11);k++){ var a1=(.06+.88*h1(id*11+k))*Math.PI, rr=.35+.65*Math.sqrt(h1(id*13+k)), col=fl[(k+(r>.5?1:0))%fl.length]; (F[col]||(F[col]=[])).push([xx+w*.12+Math.cos(a1)*w*1.02*rr+sw*Math.sin(a1),y-Math.sin(a1)*h*1.08*rr,(1.1+h1(id*17+k)*.85)*sc*Math.sqrt(bg)*(o.fs||1)]); }
    if(o.sn) SN[g].push([xx+w*.16,y-h*.44,w*.78,h*.62]);
  });
  function domes(L,c,a){ a*=A*(o.a===undefined?1:o.a); if(a<=0||!L.length) return; worldT(); ctx.globalAlpha=clamp(a); ctx.fillStyle=c; ctx.beginPath(); L.forEach(function(e){ ctx.moveTo(e[0]-e[2],e[1]); ctx.ellipse(e[0],e[1],e[2],e[3],0,Math.PI,TAU); ctx.closePath(); }); ctx.fill(); ctx.globalAlpha=1; ctx.setTransform(1,0,0,1,0,0); }
  [[0,1],[1,al]].forEach(function(gg){ domes(B[gg[0]],o.c,gg[1]); if(o.sn) domes(SN[gg[0]],o.sn,gg[1]); });
  Object.keys(F).forEach(function(c){ dots(F[c],c,o.a===undefined?1:o.a); });
}
var al2=1;

/* ---------- 树：山顶上的荆棘，枝条都朝一边伸着（原著第一章）。先长好一棵记住，以后只整棵晃 ---------- */
function thornTree(sd){
  return memo('thorn'+sd,function(){
    var r=rng(sd*77+5), S2=[];
    function br(x,y,an,len,w,d){
      var n=d===0?5:3, pts=[x,y], i, q, tg=d===0?.95:1.32;
      for(i=0;i<n;i++){
        an+=(tg-an)*(d===0?.24:.42)+(r()-.5)*(d===0?.5:.62); if(an>1.62) an=1.62; if(an<.1) an=.1;
        if(d>0&&i===n-1) an-=.3+r()*.25;
        x+=Math.sin(an)*len/n; y-=Math.cos(an)*len/n; pts.push(x,y);
        if(d<3&&(d===0?i>=1:i>=0)) for(q=0;q<(d===0&&i>2?2:1);q++) if(r()<(d===0?.95:.72)) br(x,y,Math.max(.25,an+(q?-.7:.3)*(.5+r())),len*(d===0?.34+r()*.3:.4+r()*.25),w*.58,d+1);
      }
      S2.push([w,pts]);
    }
    br(0,0,.2,1,.078,0); return S2;
  });
}
function thornW(t,x,foot,h,sd,c,o){
  o=o||{}; var T2=thornTree(sd), sw=(gustX(x,t)-.5)*.1*(o.wd===undefined?1:o.wd), byW={};
  T2.forEach(function(s){ var k=Math.max(.6/CAM.z,Math.round(s[0]*h*4)/4); (byW[k]||(byW[k]=[])).push(s[1]); });
  inSk(sw,foot,function(cx){ cx.translate(x,foot); cx.strokeStyle=c; Object.keys(byW).forEach(function(k){ cx.lineWidth=+k; cx.beginPath(); byW[k].forEach(function(p){ cx.moveTo(p[0]*h,p[1]*h); for(var i=2;i<p.length;i+=2) cx.lineTo(p[i]*h,p[i+1]*h); }); cx.stroke(); }); },o.a);
}
/* 矮冷杉：让北风吹得斜斜的 */
function slantFir(t,x,foot,h,c,c2,sn,sk){
  var s=(sk===undefined?.42:sk)+(gustX(x,t)-.5)*.1;
  inSk(s,foot,function(g){ fR(g,x-h*.035,foot-h*.16,h*.07,h*.17,'#2B211F');
    for(var i=0;i<5;i++){ var y=foot-h*(.1+i*.17), w=h*(.3-i*.05); fP(g,[x-w,y, x+w,y, x+w*.34,y-h*.2, x,y-h*.27, x-w*.34,y-h*.2],c); fP(g,[x,y, x+w,y, x+w*.34,y-h*.2, x,y-h*.27],c2);
      if(sn) fP(g,[x-w,y, x-w*.34,y-h*.2, x,y-h*.27, x-w*.12,y-h*.14, x-w*.42,y-h*.05],sn); } });
}
/* 歪着的木栅栏 */
function fenceW(G,x0,n,s,c,sn){
  for(var i=0;i<n;i++){ var x=x0+i*34*s, y=G(x), y2=G(x+34*s); inSk(.34+h1(i+9)*.12,y,function(g){ fR(g,x-2.4*s,y-30*s,4.8*s,34*s,c); if(sn) fR(g,x-3*s,y-32*s,6*s,3*s,sn); });
    if(i<n-1){ line([x+9*s,y-24*s,x+43*s,y2-24*s],c,3*s); line([x+5*s,y-13*s,x+39*s,y2-13*s],c,3*s); if(sn) line([x+9*s,y-26*s,x+43*s,y2-26*s],sn,1.6*s); } }
}
/* 远处的山：按画面坐标画，跟着镜头慢慢挪。o.y 天际线在画面哪一行, o.par 跟着挪几成, o.am 起伏多大 */
function farHills(o){
  var i, n=36, p=[], off=CAM.x*(o.par||.12)*CAM.z;
  ctx.setTransform(S,0,0,S,0,0); ctx.globalAlpha=A*(o.a===undefined?1:o.a); ctx.fillStyle=o.c; ctx.beginPath(); ctx.moveTo(-10,660);
  for(i=0;i<=n;i++){ var x=-10+i*380/n, w=(x+off)*(o.fq||1)+(o.sd||0)*137; ctx.lineTo(x,o.y-(o.am||20)*(.5+.5*Math.sin(w*.0125)+.32*Math.sin(w*.031+1.7)+.12*Math.sin(w*.071))); }
  ctx.lineTo(370,660); ctx.closePath(); ctx.fill(); ctx.globalAlpha=1; ctx.setTransform(1,0,0,1,0,0);
}
/* 天际线跟着镜头走：镜头贴着地，它就低一点 */
function horizonY(wy,par){ return 320+((wy===undefined?800:wy)-CAM.y)*CAM.z*(par||.35); }

/* 近处的地：一排一排的石楠和草，越往下越大、颜色越沉，免得脚底下空空的一片。雪天是一道一道的雪垄 */
function fieldW(t,G,p,o){
  o=o||{}; var k=Math.pow(1/CAM.z,.86), wd=o.wd===undefined?1:o.wd, D=[[26,1,.55],[62,1.25,.6],[112,1.6,.6],[176,2,.62]], n=o.rows===undefined?4:o.rows;
  if(p.snow){ /* 雪垄：顺着风一道一道 */
    var vx=viewX(40), L=[], M=[]; for(var j=0;j<7;j++){ var al=strew(90+j*12,vx[0],vx[1],function(x,id,g){ if(g) return; var r=h1(id*3+j*71), r2=h1(id*3+j*71+1); if(r2>.75) return; var xx=x+r*60*k, y=G(xx)+(18+j*30+r*20)*k, w=(26+48*r)*k*(1+j*.12); (j%2?L:M).push([xx-w,y+2*k,xx-w*.3,y-1.6*k,xx+w*.5,y-1*k,xx+w,y+2.6*k]); }); }
    lines(L,p.g[2],2.2*k,.55); lines(M,mixC(p.g[1],p.g[0],.45),1.8*k,.5);
  }
  for(var i=0;i<n;i++){ var q=D[i], u=i/3; heathW(t,G,{c:mixC(p.he,p.g[1],.12+.14*u),f:p.hf,sn:p.sn?mixC(p.sn,p.g[0],.18+.16*u):null,wd:wd*.7,dn:q[0]*k,big:q[1],sp:(o.hsp||54)*(1+.32*i),dens:(o.hd===undefined?.55:o.hd)*(p.snow?.5:1),sd:90+i*37,fn:9+i*3,fs:1+.12*i});
    if(!o.noGrass&&i<3) grassW(t,G,{c:mixC(p.gr[0],p.g[1],.16*i),c2:mixC(p.gr[1],p.g[1],.12*i),h:13+5*i,wd:wd*.8,dn:(q[0]+16)*k,sp:26+9*i,dens:p.snow?.34:.6,sd:200+i*53,bw:1.1+.2*i}); }
}
