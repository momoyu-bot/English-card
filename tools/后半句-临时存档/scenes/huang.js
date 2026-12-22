/* ===================== 四 · 归风 ===================== */
/* 一块大石头：原著里她们老爱去的那块（Penistone Crags） */
function cragW(x,foot,s,c1,c2,c3){ poly([x-46*s,foot+6, x-40*s,foot-22*s, x-22*s,foot-40*s, x+10*s,foot-46*s, x+34*s,foot-34*s, x+44*s,foot-10*s, x+48*s,foot+6],c1); poly([x-22*s,foot-40*s, x+10*s,foot-46*s, x+34*s,foot-34*s, x+6*s,foot-31*s],c3); poly([x+34*s,foot-34*s, x+44*s,foot-10*s, x+48*s,foot+6, x+14*s,foot+6, x+6*s,foot-31*s],c2); line([x-30*s,foot-14*s,x-12*s,foot-20*s,x-6*s,foot-8*s],c2,1.6*s); }
DRAW.huang=function(lt){
  var t=lt, P={}, O=O6(), k, u;
  if(t<14.35){
    var run=t<4.2, fx=run?lerp(120,700,stepP(t,0,4.2,46)):700, hx=run?lerp(168,760,stepP(t,0,4.2,46)):(t<5.4?lerp(760,905,stepP(t,4.2,1.2,12)):905);
    var CR=[704,moorG(704)];
    shotK(t,[[0,200,430,1.12,340],[3.6,660,440,1.12,340],[5.4,804,436,1.13,352],[11.8,804,436,1.13,352],[13.4,860,446,1.14,352],[14.35,880,446,1.14,352]]);
    if(run){ var ct=clamp(t/3.8); cam(lerp(200,690,ct),430,1.12); if(t>3.5){ var z=smooth((t-3.5)/1.6); cam(lerp(lerp(200,690,clamp(t/3.8)),804,z),lerp(430,436-(352-320)/1.13,z),lerp(1.12,1.13,z)); } }
    var top=CR[1]-42;
    P.fen=[fx,t<3.7?moorG(fx)+hopEvery(t,0,.26,.26,11):0]; if(t>=3.7) P.fen=arcP(t,3.7,.45,[fx<700?lerp(120,700,stepP(3.7,0,4.2,46)):700,moorG(660)],[704,top],30,7);
    P.hei=[hx,moorG(hx)+(t<5.4?hopEvery(t,.13,.26,.26,11):0)];
    O.fen.sk=O.hei.sk=.3; O.fen.rot=run?20:LOOK.right-16; O.hei.rot=run?14:LOOK.left+30;
    /* 笑：一颤一颤的；然后扑过去，一块儿滚下坡 */
    if(inR(t,6.8,8.2)) O.fen.sy=1+.06*(Math.floor(t*7)%2);
    if(t>9.4&&t<11.5) O.hei.rot=LOOK.left+(Math.floor((t-9.4)/.4)%2?10:44);
    if(inR(t,10.6,12.5)){ P.fen[1]+=hopEvery(t,10.6,.24,.2,6); O.fen.rot=(Math.floor(t*9)%2?4:-22); O.fen.bl=1; }
    if(t>=12.5){ u=stepP(t,12.5,.5,6); if(t<13) P.fen=arcP(t,12.5,.48,[704,top],[880,moorG(880)],46,8); else P.fen=[lerp(880,1010,stepP(t,13,1.2,14)),0], P.fen[1]=moorG(P.fen[0]); if(t>=13){ P.hei=[lerp(905,1040,stepP(t,13,1.2,14)),0]; P.hei[1]=moorG(P.hei[0]); O.hei.rot=rollDeg(905,P.hei[0]); } O.fen.rot=rollDeg(704,P.fen[0]); O.fen.bl=O.hei.bl=1; }
    sceneW(t,'sum',null,{G:moorG,trees:[],wd:1.05,hd:.8,hz:760,mid:function(){ }});
    cragW(CR[0],CR[1],1,'#8E8798','#6F697C','#ABA5B5');
    [[420,250,0],[470,232,2],[520,262,1],[600,240,3]].forEach(function(q,i){ var fl=clamp((t-.5)/6); lapwingW(t,q[0]+t*62,q[1]-t*13-i*4,1.25,q[2]); });
    stage(t,P,O);
    if(run){ [P.fen,P.hei].forEach(function(p,i){ if(p) speedLines(p[0],p[1]-14,1,0,22,.55,'#FFFFFF',2); }); }
    var b1=sayS('d3',lt,P.fen[0]+4,P.fen[1]-34,{dx:-8,max:200});
    /* 后半句先看得见，再让风卷走：从小黑头顶上过去 */
    if(t>7.7&&t<11.4&&b1||t>7.7&&t<11.4){ var q0=w2s(P.fen[0],P.fen[1]-34), tx0=q0[0]+106, ty0=q0[1]-28; screen(function(){ if(t<8.35){ wt('煤球',tx0,ty0,{size:21*(t<7.8?1.25:1),wt:700,c:'#2E2430',al:'center',bl:'middle',a:clamp((t-7.7)/.08)}); } else { var G=grains('煤球',21,1.15), B2=[]; G.L.forEach(function(p){ var v=t-8.35-(1-(p[0]/G.w+.5))*.35-p[2]*.2, x=tx0+p[0], y=ty0+p[1]; if(v>0){ x+=v*v*46+v*52*(.6+p[3]*.8); y+=v*20+Math.sin(v*4+p[4]*6.3)*7*Math.min(1,v)-(p[2]-.5)*v*16; } if(x<380&&v<2.6) B2.push([x-.7,y-.7,1.45,1.45]); }); rects(B2,'#2E2430',.9*clamp((11.2-t)/.8)); } }); }
    sayS('d4',lt,P.hei[0],P.hei[1]-34,{dx:10});
    if(inR(t,11,12.6)) heartsUp(t,11.2,P.fen[0]+4,P.fen[1]-44,2);
    gustFx(t,7.95,1.2,{a:.5,n:9,y0:120,y1:420}); gustFx(t,1.6,1.2,{a:.35,n:7});
    return;
  }
  if(t<17.75){
    /* 天一暗：两颗都是黑的，换来换去，谁也分不清 */
    shotK(t,[[14.35,330,430,1.42,350],[17.75,330,424,1.56,350]]);
    var A1=[300,moorG(300)], B1=[362,moorG(362)], sw=[[15.1,.5],[15.9,.42],[16.55,.36]], a=0, c0;
    var pa=A1.slice(), pb=B1.slice();
    sw.forEach(function(q){ if(t>=q[0]+q[1]) a^=1; });
    var mv=null; sw.forEach(function(q){ if(t>=q[0]&&t<q[0]+q[1]) mv=q; });
    pa=a?B1.slice():A1.slice(); pb=a?A1.slice():B1.slice();
    if(mv){ var m0=pa.slice(), m1=pb.slice(); pa=arcP(t,mv[0],mv[1],m0,m1,40,8); pb=[lerp(m1[0],m0[0],stepP(t,mv[0],mv[1],8)),lerp(m1[1],m0[1],stepP(t,mv[0],mv[1],8))]; }
    P.fen=pa; P.hei=pb; O.fen.sk=O.hei.sk=.3; O.fen.col=O.hei.col='#150B1B'; O.fen.rot=O.hei.rot=-10+(mv?(t-mv[0])/mv[1]*360:0); O.fen.bl=O.hei.bl=blinkOn(t,1.6,.2)?1:0;
    sceneW(t,'dusk',null,{G:moorG,trees:[],wd:.6,hz:840,sun:function(){ var h=w2s(331,moorG(331))[1]-6; ctx.setTransform(S,0,0,S,0,0); var g=ctx.createRadialGradient(182,h-26,0,182,h-26,190); g.addColorStop(0,'rgba(255,240,190,.85)'); g.addColorStop(.3,'rgba(255,214,140,.4)'); g.addColorStop(1,'rgba(255,200,130,0)'); ctx.fillStyle=g; ctx.fillRect(0,0,360,640); ctx.fillStyle='#FFF1C4'; ctx.beginPath(); ctx.arc(182,h-14,44,0,TAU); ctx.fill(); ctx.setTransform(1,0,0,1,0,0); }});
    lapwingW(t,250,318,.9,1,'#2A1834'); lapwingW(t,272,306,.8,0,'#2A1834');
    stage(t,P,O);
    return;
  }
  TD.lit=1;
  if(t<23.7){
    /* 夜里：山顶上那两点亮 */
    shotK(t,[[17.75,322,460,.43,392],[23.7,346,440,.47,392]]);
    var l1=clamp((t-18.3)/.2), l2=clamp((t-18.7)/.2), hx2=lerp(690,545,stepP(t,18.2,5.4,30)), fx2=hx2+56;
    var ho={lx:5,lit:1,eL:l1>0?'bar':'shut',eR:l2>0?'bar':'shut'}; if(inR(t,21.6,21.75)) ho.eL=ho.eR='shut';
    sceneW(t,'night',ho,{wd:.55,hz:820,sun:function(){ moonS(286,96,17,.9,t); starsS(t,.8); }});
    var c=chimW(180,500,ho); smokeW(t,c[0],c[1],2.4,.4,.7,SKY.night.sm);
    if(l1>0&&l2>0) [70,158].forEach(function(ex){ var q=hp(180,500,ho,ex+9,88); beamW(q,20,560,120,.42); });
    P.hei=[hx2,hillG(hx2)+hopEvery(t,.1,.26,.26,10)]; P.fen=[fx2,hillG(fx2)+hopEvery(t,0,.26,.26,10)]; O.hei.r=O.fen.r=21; O.hei.sk=O.fen.sk=.3; O.hei.rot=O.fen.rot=-70;
    stage(t,P,O);
    return;
  }
  /* 钳子上：一靠就睡着 */
  shotK(t,[[23.7,456,300,1.32,330],[30,452,300,1.4,330]]);
  var shut=t>27.7, h2={lx:5,lit:shut?0:1,e:shut?'shut':(inR(t,25.2,25.34)?'shut':'bar')};
  sceneW(t,'night',h2,{wd:.4,hz:760,sun:function(){ moonS(292,104,19,1,t); starsS(t,.9); }});
  var sl=t>24.55; P.hei=[t<24.3?lerp(560,520,stepP(t,23.7,.5,5)):520,CLY]; P.fen=[482,CLY];
  O.hei.sk=.26+(sl?.1:0); O.hei.bl=sl?1:0; O.hei.rot=sl?6:-14; if(sl){ O.hei.sy=1-.05*(Math.floor(t/.9)%2); O.hei.sx=1+.04*(Math.floor(t/.9)%2); }
  O.fen.sk=.26; O.fen.rot=sl?LOOK.right-24:-14; if(t>26.4){ O.fen.bl=clamp((t-28.4)/.3); P.fen[0]=lerp(482,489,stepP(t,26.4,.5,3)); }
  if(inR(t,24.5,24.9)) sqO(O.hei,landSq(t,24.52));
  stage(t,P,O); if(sl) zzT(t,540,CLY-34,0,'#E9E2F4',12);
};
/* 天上的星星（按画面坐标） */
function starsS(t,a){ var L=[[],[]]; for(var i=0;i<46;i++){ L[(Math.floor(t*1.6+h1(i)*9)%5)?0:1].push([h1(i*3+1)*360,h1(i*3+2)*300,.6+h1(i*3+3)*1.1]); } ctx.setTransform(S,0,0,S,0,0); ctx.fillStyle='#FFF6DC'; [.85,.35].forEach(function(q,j){ ctx.globalAlpha=a*q; ctx.beginPath(); L[j].forEach(function(s){ ctx.moveTo(s[0]+s[2],s[1]); ctx.arc(s[0],s[1],s[2],0,TAU); }); ctx.fill(); }); ctx.globalAlpha=1; ctx.setTransform(1,0,0,1,0,0); }
