/* ======================================================================
   字：让风吹散的，和没有风的时候落回来的
   先把一句话画在一张小画布上，隔一点点取一个样，取到墨的地方就是一粒
   ====================================================================== */
function grains(text,size,step,fam,wt8){
  return memo('gr|'+text+'|'+size+'|'+step+'|'+(fam||''),function(){
    var q=3, c=document.createElement('canvas'), g=c.getContext('2d',{willReadFrequently:true}), f=(wt8||700)+' '+size*q+'px '+(fam||SANS); g.font=f; var rows=text.split('\n'), w=0, lh=size*1.5; rows.forEach(function(s){ w=Math.max(w,g.measureText(s).width); });
    c.width=Math.ceil(w+size*q*.4); c.height=Math.ceil(lh*q*rows.length); g=c.getContext('2d',{willReadFrequently:true}); g.font=f; g.textBaseline='middle'; g.textAlign='center'; g.fillStyle='#000'; rows.forEach(function(s,i){ g.fillText(s,c.width/2,(i+.5)*lh*q); });
    var d=g.getImageData(0,0,c.width,c.height).data, L=[], st=step*q, n=0;
    for(var y=st/2;y<c.height;y+=st) for(var x=st/2;x<c.width;x+=st) if(d[(Math.floor(y)*c.width+Math.floor(x))*4+3]>110){ L.push([(x-c.width/2)/q,(y-c.height/2)/q,h1(n*3+5),h1(n*3+6),h1(n*3+7)]); n++; }
    return {L:L,w:w/q,h:c.height/q};
  });
}
/* 吹散：t0 开始成形，刚成形一点点就让风卷走，往右飞。（所以看得见有字，看不清是什么字）
   (x, y) 是这句话的正当中；o.dip 飞的时候往下沉多少；o.far 飞多远 */
function blowText(t,t0,text,size,x,y,o){
  o=o||{}; var u=t-t0; if(u<0||u>(o.d||4)) return; var G=grains(text,size,o.step||1.7), L=[], cols=o.cols||['#FFF4E4'], B={}, far=o.far||420;
  G.L.forEach(function(p,i){
    var born=(p[0]+G.w/2)/G.w*.55+p[2]*.2, v=u-born; if(v<0) return; var go=v-.16-p[3]*.12, k=go>0?go:0, px=x+p[0], py=y+p[1], f=clamp(v/.12);
    if(go>0){ var e=k*k*(150+130*p[2])+k*60; px+=e*(far/420); py+=(o.dip||0)*clamp(k/1.6)*(.7+.6*p[4])+Math.sin(k*5+p[3]*6.3)*(5+13*k)*(p[4]-.3)-k*8*(p[2]-.5)*6; f*=1-clamp((k-(o.life||1.9))/.8); }
    else { px+=(p[2]-.5)*7*(1-clamp(v/.16))+(p[3]-.5)*3.4; py+=(p[4]-.5)*3.4; }
    if(f<=0) return; var c=cols[i%cols.length], s=(o.step||1.7)*(.62+.3*p[4]); (B[c]||(B[c]=[])).push([px-s/2,py-s/2,s,s,f]);
  });
  Object.keys(B).forEach(function(c){ var hi=[], lo=[]; B[c].forEach(function(q){ (q[4]>.6?hi:lo).push(q); }); rects(hi,c,o.a===undefined?.95:o.a); rects(lo,c,(o.a===undefined?.95:o.a)*.42); });
}
/* 一句话化成一道细流，顺着弯路飘过去：先抖抖索索凑出个影子（看得见有字，看不清是什么），再散开，从谁的头顶上过去
   P0 起头，P1 弯的那一点，P2 去哪儿（画面上的点） */
function dustFlow(t,t0,d,text,size,P0,P1,P2,o){
  o=o||{}; var u=t-t0; if(u<0||u>d+1.4) return; var G=grains(text,size,o.step||1.5), A1=[], B1=[];
  G.L.forEach(function(p){
    var born=(p[0]/G.w+.5)*.5+p[2]*.16, v=u-born; if(v<0) return; var lead=(1-(p[0]/G.w+.5))*.55, q=clamp((v-.22-p[3]*.2)/(d*(.78+.3*p[2])-lead*.4)); if(q>=1) return;
    var m=1-q, e=q*q*(1.5-.5*q), n=1-e, bx=n*n*P0[0]+2*n*e*P1[0]+e*e*P2[0], by=n*n*P0[1]+2*n*e*P1[1]+e*e*P2[1], sp=1+q*2.1, jx=(p[3]-.5)*9, jy=(p[4]-.5)*9;
    var x=bx+p[0]*(1-.25*q)+jx*sp, y=by+p[1]*sp*.9+jy*sp+Math.sin(v*4.2+p[0]*.05)*8*q, s=(o.step||1.5)*(.72+.35*p[4]), f=clamp(v/.14)*clamp((1-q)*5); (f>.6?A1:B1).push([x-s/2,y-s/2,s,s]);
  });
  screen(function(){ rects(A1,o.c||'#FFF6E6',.95); rects(B1,o.c||'#FFF6E6',.45); });
}
/* 落回来：没有风，一粒一粒直着往下落，落在该在的地方，落成字。t1 起整句变清楚 */
function snowText(t,t0,t1,text,size,x,y,o){
  o=o||{}; var u=t-t0; if(u<0||t>t1) return; var G=grains(text,size,o.step||1.25,o.fam), L=[], M=[], dn=o.fall||230, set=o.set||2, out=clamp((t1-t)/.6), done=clamp((u-set-.35)/.5);
  G.L.forEach(function(p){ var st=p[2]*set*.62+p[3]*.18, v=(u-st)/(set*.36); if(v<0) return; v=v>1?1:v; var py=y+p[1]-dn*(1-v)*(.75+.5*p[4]), s=(o.step||1.25)*(1.02+.75*(1-v)); (v>=1?M:L).push([x+p[0]-s/2,py-s/2,s,s]); });
  rects(L,o.c||'#FFFFFF',.9*out); if(done<1) rects(M,o.c||'#FFFFFF',.96*out*(1-done*.9));
  if(done>0){ var rows=text.split('\n'); if(o.glow) glowAt(x,y,size*4.2,o.glow,.34*done*out); rows.forEach(function(s,i){ wt(s,x,y+(i-(rows.length-1)/2)*size*1.5,{size:size,wt:700,c:o.c||'#FFFFFF',al:'center',bl:'middle',a:done*out,fam:o.fam}); }); }
}
/* ---------- 房子那一声「呼」：从烟囱口冒出来，方方的一格一格，越飘越大，让风从右边一粒一粒吹散 ----------
   (x, y) 烟囱口；o.sz 最大多大；o.to 飘到哪儿 [dx, dy]；ch 换一个字（片尾的「噜」） */
function huW(t,t0,t1,x,y,o){
  o=o||{}; var u=(t-t0)/(t1-t0); if(u<0||u>1) return; var sz=(o.sz||64), G=grains(o.ch||'呼',100,o.gr||5.2,SANS,900), gs=(o.gr||5.2), k=sz/100, gw=.32+.68*(1-Math.pow(1-clamp(u*2.4),2)), to=o.to||[90,-46], soft=o.soft, px=x+to[0]*(1-Math.pow(1-u,1.7)), py=y+to[1]*(1-Math.pow(1-u,1.7)), sk=o.sk===undefined?.38:o.sk, B=[], C=[], fa=clamp(u/.09)*(soft?clamp((1-u)/.4):1);
  G.L.forEach(function(p){ var lx=p[0]*k*gw, ly=p[1]*k*gw, e=clamp((u-.36-(1-(p[0]/G.w+.5))*.3-p[2]*.12)/.34), s=gs*k*gw*(soft?.92:1.04)*(1-.55*e), bx=px+lx-ly*sk, by=py+ly;
    if(e>0&&!soft){ bx+=e*e*(150+190*p[3])*k*1.7; by+=Math.sin(e*5+p[4]*6)*e*26*k-e*8*k; } if(e>=1&&!soft) return; ((e>.02&&!soft)?C:B).push([bx-s/2,by-s/2,s,s]); });
  if(!soft){ var SH=B.map(function(q){ return [q[0]+2.6*k*gw,q[1]+2.6*k*gw,q[2],q[3]]; }); rects(SH,o.c2||'#5F6C98',.55*fa); }
  rects(B,o.c||'#F4F1FA',(o.a===undefined?.96:o.a)*fa); rects(C,o.c||'#F4F1FA',(o.a===undefined?.96:o.a)*.74*fa);
  /* 后头拖着的长音：三道波浪 */
  var tl=clamp(u*2)*sz*(o.tail||2.1), W3=[]; for(var i=0;i<3;i++){ var pts=[], n=16; for(var j=0;j<=n;j++){ var q=j/n, xx=px+sz*.62*gw+q*tl, yy=py-sz*.02+(i-1)*sz*.2*gw+Math.sin(q*7-t*9+i*1.3)*sz*.055*(1+q)-q*sz*.1; pts.push(xx,yy); } W3.push(pts); }
  if(!o.noTail) lines(W3,o.c||'#F4F1FA',Math.max(1.2,sz*.045),(soft?.5:.62)*fa*(1-clamp((u-.55)/.4)));
}
/* 敲窗的「咚」 */
function dongW(t,t0,x,y,s,ch){ var u=t-t0; if(u<0||u>.75) return; var k=u<.07?1.35:1, a=clamp((.75-u)/.3); wt(ch||'咚',x,y-u*7,{size:(s||15)*k,wt:800,c:'#FFF3D6',al:'center',bl:'middle',a:a}); for(var i=0;i<3;i++){ var an=-.9+i*.9; line([x+Math.cos(an)*(s||15)*.95,y-u*7+Math.sin(an)*(s||15)*.95,x+Math.cos(an)*(s||15)*1.3,y-u*7+Math.sin(an)*(s||15)*1.3],'#FFF3D6',1.6,a); } }
/* 散在雪里的字：那句话的后半句在风里飘了二十年。每一场下雪的戏里，有一个字会凑成形，晃一下又散了 */
function driftChar(t,t0,ch,x,y,s){ var u=t-t0; if(u<0||u>2.6) return; var G=grains(ch,s,1.6), L=[], k=u<1?1-u:u<1.5?0:(u-1.5)/1.1; G.L.forEach(function(p){ var d=k*k*70*(.5+p[2]); L.push([x+p[0]+(u<1?-d:d)*1.5+Math.sin(p[3]*9+u*3)*k*16-.7,y+p[1]+(p[4]-.5)*k*46+k*(u<1?-14:18)-.7,1.5,1.5]); }); rects(L,'#F4F7FF',(1-k*.55)*.8); }

/* ======================================================================
   山谷：没有风。什么都是直的、对称的（原著第六章：红地毯、白天花板、一串串玻璃珠子的吊灯）
   ====================================================================== */
function valleyStatic(){
  R(-60,-20,480,700,'#DCE6F0'); grad(-60,-20,480,420,[[0,'#C9D8E8'],[1,'#F3EFE6']]);
  /* 两边一样高的山，把风挡在外头 */
  poly([-60,360,-60,150,-10,166,60,236,130,300,180,322, 230,300,300,236,370,166,420,150,420,360],'#B5C4D8'); poly([-60,400,-60,250,30,300,110,346,180,360,250,346,330,300,420,250,420,400],'#C9D5E4');
  /* 房子正面 */
  R(36,232,288,250,'#FBF6EC'); R(36,232,288,3,'#FFFFFF'); R(36,470,288,14,'#E3D8C8'); for(var i=0;i<4;i++) R([36,96,254,314][i],232,10,240,'#EFE6D8');
  poly([26,234,180,150,334,234],'#E9DFD0'); poly([44,230,180,157,316,230],'#FBF6EC'); R(24,230,312,8,'#E3D8C8'); ell(180,205,13,13,'#DDE8F2'); ringE(180,205,13,13,'#D3C6B4',2.4);
  R(80,150,20,46,'#EFE6D8'); R(77,146,26,7,'#DCD0BE'); R(260,150,20,46,'#EFE6D8'); R(257,146,26,7,'#DCD0BE');
  /* 雪压在屋顶上，两边一样 */
  poly([22,236,180,146,338,236,330,236,180,153,30,236],'#FFFFFF');
  [[52,258],[276,258],[52,372],[276,372]].forEach(function(q){ R(q[0]-3,q[1]-3,38,66,'#E3D8C8'); R(q[0],q[1],32,60,'#7E93B4'); R(q[0]+2,q[1]+2,28,56,'#F4D9A0'); R(q[0]+15,q[1],2,60,'#FBF6EC'); R(q[0],q[1]+29,32,2,'#FBF6EC'); });
  /* 当中的大窗 */
  R(106,262,148,206,'#E3D8C8'); R(110,266,140,198,'#FFFFFF');
  R(116,272,128,186,'#A3283F'); grad(116,272,128,186,[[0,'#7E1D33'],[.4,'#A3283F'],[1,'#B93650']]);
  R(116,272,128,17,'#FFFDF8'); R(116,288,128,2.6,'#D9B45A'); for(i=0;i<7;i++) R(116+i*18.3,292,1.2,120,'rgba(255,220,200,.09)');
  /* 地毯、金边软垫 */
  R(116,424,128,34,'#8E1F33'); R(116,424,128,2,'#D9B45A');
  rrect(143,415,74,17,7,'#D93A55'); rrect(143,415,74,6,3,'#EE5F77'); dots([[143,424,3.4],[217,424,3.4]],'#E3C06A');
  /* 帘子，两边一样 */
  [0,1].forEach(function(q){ var m=function(x){ return q?360-x:x; }; poly([m(116),272,m(146),272,m(142),330,m(130),388,m(116),398],'#C43A50'); poly([m(116),272,m(126),272,m(124),340,m(116),380],'#D9566A'); poly([m(116),398,m(130),388,m(136),458,m(116),458],'#B12E46'); R(q?m(134):116,385,18,5,'#E3C06A'); });
  /* 雪地、台阶、两排修得整整齐齐的树 */
  R(-60,480,480,200,'#F7F9FC'); grad(-60,480,480,190,[[0,'rgba(180,198,222,.35)'],[1,'rgba(180,198,222,0)']]);
  R(120,474,120,8,'#EDE4D6'); R(112,482,136,8,'#E3D8C8'); R(104,490,152,7,'#D8CCBA');
  [0,1].forEach(function(q){ [[18,520,1],[76,508,.62]].forEach(function(p){ var x=q?360-p[0]:p[0], f=p[1], s=p[2]; R(x-4*s,f-12*s,8*s,14*s,'#5D4636'); for(var k=0;k<4;k++){ var w=(30-k*6)*s, y=f-(10+k*32)*s; poly([x-w,y,x+w,y,x,y-46*s],k%2?'#3F6B57':'#4A7A63'); poly([x-w*.62,y-18*s,x,y-46*s,x+w*.62,y-18*s,x,y-27*s],'#F2F6FA'); } }); });
}
/* 吊灯：一串串玻璃珠子，用银链子从当中垂下来；sh 是震得晃了几成 */
function chandW(t,sh){ var j=sh?Math.sin(t*22)*2.4*sh:0; line([180,272,180+j*.4,300],'#C9CDD8',1.4); [[17,304,7],[12,311,5],[6,317,3]].forEach(function(q,r){ ringE(180+j*(.5+r*.2),q[1],q[0],2.6,'#D5DAE6',1.4); for(var i=0;i<q[2];i++){ var x=180+j*(.5+r*.2)-q[0]+i*2*q[0]/(q[2]-1); line([x,q[1]+1,x+j*.4,q[1]+6],'#BFE0F2',1.2); dot(x+j*.4,q[1]+7,1.3,(Math.floor(t*3+i*1.7+r)%4)?'#E8F6FF':'#FFFFFF'); } }); glowAt(180,310,46,'#FFEFC4',.45); }
function valleyW(t,o){ o=o||{}; blit(layer('valley',-60,-20,480,700,o.zq||1.6,valleyStatic),0,0); chandW(t,o.sh||0); }

/* ======================================================================
   背风的这一边：房子正对着我们，拿背顶着风。风从两边、从屋顶上头刮过去，当中这一块一点风也没有
   ====================================================================== */
/* 从房子背后冲出来、往四面散开的风雪；当中一块（看 q）空着 */
function sideStorm(t,a,o){
  if(a<=0) return; o=o||{}; var n=o.n||120, cx=180, cy=o.cy||250, L=[], F=[], i, rx=o.rx||150, ry=o.ry||205;
  for(i=0;i<n;i++){ var r1=h1(i*4+801), r2=h1(i*4+802), r3=h1(i*4+803), an=r1*TAU, u=((r2+t*(.42+.5*r3))%1+1)%1, d=1+u*1.25, ca=Math.cos(an), sa=Math.sin(an), x=cx+ca*rx*d, y=cy+sa*ry*d; if(sa>.55&&Math.abs(ca)<.8) continue; if(y>(o.fl||470)+40) continue; var l=(6+24*u)*(.6+r3), f=clamp(u*5)*clamp((1-u)*3); (r3>.45?L:F).push([x,y,x+ca*l,y+sa*l*.9,(.8+1.5*r3)*f]); }
  ctx.setTransform(S,0,0,S,0,0); ctx.strokeStyle='#DCE6F8'; ctx.lineCap='round';
  [[L,2.1,.8],[F,1.1,.55]].forEach(function(q){ ctx.globalAlpha=clamp(a*q[2]); ctx.lineWidth=q[1]; ctx.beginPath(); q[0].forEach(function(s){ ctx.moveTo(s[0],s[1]); ctx.lineTo(s[2],s[3]); }); ctx.stroke(); });
  ctx.lineCap='butt'; ctx.globalAlpha=1; ctx.setTransform(1,0,0,1,0,0);
}
/* 一团扁扁的光（落在地上的） */
function glowE(x,y,rx,ry,c,a){ a*=A; if(a<=0||rx<=0) return; worldT(); ctx.translate(x,y); ctx.scale(1,ry/rx); var g=ctx.createRadialGradient(0,0,0,0,0,rx); g.addColorStop(0,hexA(c,a)); g.addColorStop(.5,hexA(c,a*.45)); g.addColorStop(1,hexA(c,0)); ctx.fillStyle=g; ctx.fillRect(-rx,-rx,rx*2,rx*2); ctx.setTransform(1,0,0,1,0,0); }
/* 窗里的灯落在雪地上的两块光：先一道斜斜的，再化成一团 */
function lampPools(cx,foot,k,a,o){ o=o||{}; [70,158].forEach(function(ex){ var x=cx+(ex+4-HMX)*k, sg=ex<100?-1:1, ln=(o.len||40)*k; worldT(); var g=ctx.createLinearGradient(0,foot,0,foot+ln); g.addColorStop(0,'rgba(255,222,150,'+(.5*a)+')'); g.addColorStop(1,'rgba(255,222,150,0)'); ctx.fillStyle=g; ctx.beginPath(); ctx.moveTo(x-5*k,foot+2); ctx.lineTo(x+5*k,foot+2); ctx.lineTo(x+sg*3*k+15*k,foot+ln); ctx.lineTo(x+sg*3*k-15*k,foot+ln); ctx.closePath(); ctx.fill(); ctx.setTransform(1,0,0,1,0,0); glowE(x+sg*2*k,foot+15*k,30*k,13*k,'#FFDD96',.55*a); }); }
/* 走夜路的时候，两扇窗往前照出去的两道光 */
function beamW(p,ang,len,w,a){ if(a<=0) return; var an=ang*Math.PI/180, dx=Math.cos(an), dy=Math.sin(an), nx=-dy, ny=dx; worldT(); var g=ctx.createLinearGradient(p[0],p[1],p[0]+dx*len,p[1]+dy*len); g.addColorStop(0,'rgba(255,214,130,'+(.62*a)+')'); g.addColorStop(.5,'rgba(255,214,130,'+(.24*a)+')'); g.addColorStop(1,'rgba(255,214,130,0)'); ctx.fillStyle=g; ctx.globalAlpha=A; ctx.beginPath(); ctx.moveTo(p[0]+nx*w*.14,p[1]+ny*w*.14); ctx.lineTo(p[0]+dx*len+nx*w,p[1]+dy*len+ny*w); ctx.lineTo(p[0]+dx*len-nx*w,p[1]+dy*len-ny*w); ctx.lineTo(p[0]-nx*w*.14,p[1]-ny*w*.14); ctx.closePath(); ctx.fill(); ctx.globalAlpha=1; ctx.setTransform(1,0,0,1,0,0); }
