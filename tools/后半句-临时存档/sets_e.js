/* ======================================================================
   几套天色：同一座山顶，不同的年头
   sky 天；h1 / h2 远处两道山；g 地 [面下的颜色, 越往下越深, 面上那一层]；gr 草的两种颜色；he 石楠的叶子，hf 石楠的花；
   dim 房子压暗几成；snow 屋顶上的雪；lit 窗里的灯；wl 风的线 [颜色, 几成]；sm 烟的颜色
   ====================================================================== */
var SKY={
  storm:{cl:['#262C47',.5,46,9,230], sky:[[0,'#15182B'],[.45,'#2E3653'],[.8,'#5D6583'],[1,'#7C809C']], h1:'#3D4663', h2:'#2F3752', g:['#A9B5D0','#434C6E','#DCE4F2'], gr:['#2B2739','#403749'], he:'#2A2536', hf:[], sn:'#D3DCEC', dim:.2, snow:1, wl:['#C9D3EA',.17], sm:'#9AA0B8'},
  aut:{cl:['#FFE9CC',.42,8,6,210], sky:[[0,'#8FB4CF'],[.42,'#F0D2A6'],[.72,'#F2B48A'],[1,'#D98F86']], h1:'#C99A92', h2:'#A97A7E', g:['#A9793F','#6B4630','#C99A4E'], gr:['#8A6430','#C49A4C'], he:'#6B4A4E', hf:['#A8628E','#8F5A96','#C27A9A'], dim:0, snow:0, wl:['#FFF3DC',.2], sm:'#F0E2D6'},
  sum:{cl:['#FFFFFF',.62,12,7,230], sky:[[0,'#6FB0DC'],[.5,'#BFE0EE'],[1,'#FBF1DA']], h1:'#A9A6CC', h2:'#9483B4', g:['#7F8E4C','#4F5F3A','#9DAA5A'], gr:['#6E8042','#A3AE5E'], he:'#5C5A44', hf:['#D66FB0','#B562B8','#E79AC8'], dim:0, snow:0, wl:['#FFFFFF',.2], sm:'#F2EEF2'},
  spr:{cl:['#FFFFFF',.6,10,7,230], sky:[[0,'#9CC4DE'],[.6,'#D9EAE4'],[1,'#F3F0DC']], h1:'#A9BFB4', h2:'#8CA894', g:['#7E9E58','#4F6E46','#A0BE6C'], gr:['#6C9350','#A2C06E'], he:'#56704C', hf:['#F2EFC8'], dim:0, snow:0, wl:['#FFFFFF',.2], sm:'#EEF0EE'},
  win:{cl:['#F2F2F4',.55,12,7,220], sky:[[0,'#A3B2CC'],[.6,'#D3DAE6'],[1,'#EFE9E4']], h1:'#B4BED2', h2:'#97A4BE', g:['#CFD8E8','#8C98B4','#F2F6FB'], gr:['#6A6474','#8A8290'], he:'#5B5464', hf:[], sn:'#EEF3FA', dim:0, snow:1, wl:['#FFFFFF',.24], sm:'#DADDE6'},
  dusk:{cl:['#D9768A',.3,5,6,250], sky:[[0,'#463A6A'],[.4,'#A2577E'],[.68,'#EE8A62'],[.86,'#FFC772'],[1,'#FFE2A0']], h1:'#7A4468', h2:'#54304F', g:['#2A1A33','#1C1226','#3B2442'], gr:['#22142B','#2E1B36'], he:'#21142A', hf:[], dim:.35, snow:0, wl:['#FFE3B4',.16], sm:'#C98A94'},
  night:{cl:['#33416E',.42,22,7,210], sky:[[0,'#0F1530'],[.5,'#22305A'],[1,'#4A5680']], h1:'#2B3761', h2:'#202A4E', g:['#3A3F5C','#1B1F38','#4C5272'], gr:['#23263F','#363B58'], he:'#262742', hf:['#6B4C86','#7E5A92'], dim:.3, snow:0, wl:['#AFC0E8',.13], sm:'#7F88AC'},
  nsnow:{cl:['#33416E',.4,16,6,200], sky:[[0,'#0F1530'],[.5,'#22305A'],[1,'#5A678F']], h1:'#36436E', h2:'#28345C', g:['#8E9CC2','#3A4570','#B4C1DE'], gr:['#23263F','#3A3F5C'], he:'#262742', hf:[], sn:'#A9B7D6', dim:.28, snow:.9, wl:['#C5D2F0',.15], sm:'#8A94B8'},
  sept:{cl:['#FFFFFF',.6,5,6,210], sky:[[0,'#79B4DB'],[.45,'#C4E1EC'],[.8,'#FCEFD6'],[1,'#FFE2C4']], h1:'#CDADD2', h2:'#B48ABC', g:['#8F6C98','#5E4A72','#C791C0'], gr:['#8E9A5C','#B9BE7C'], he:'#6A4C74', hf:['#F383C6','#DE6CC6','#FFB0DE','#C983E6'], dim:0, snow:0, wl:['#FFFFFF',.16], sm:'#FFFFFF'},
  grey:{cl:['#979EB0',.5,14,8,220], sky:[[0,'#7E879C'],[.6,'#AEB4C2'],[1,'#CFCFD2']], h1:'#9AA2B4', h2:'#838CA2', g:['#C3CBDA','#7C86A0','#E6ECF4'], gr:['#565266','#77707E'], he:'#4C475A', hf:[], sn:'#E3E9F2', dim:.08, snow:.9, wl:['#FFFFFF',.2], sm:'#B9BECB'}
};
/* 一整个外景：天、远山、风、（房子）、地、草。ho 是房子的样子（不写就没有房子）。
   o.wd 风多大；o.back(…) 画在房子后头的；o.trees 树；o.snowfall 雪；o.G 换一条地面线；o.front 草画在最前头几成 */
/* 烟囱：那天夜里喊豁了一个角，以后一直豁着 */
var CHIM={wai:0,huang:0,gu:0,hou:0};
function sceneW(t,ps,ho,o){
  o=o||{}; var p=typeof ps==='string'?SKY[ps]:ps, G=o.G||hillG, wd=o.wd===undefined?1:o.wd;
  skyS(p.sky); if(o.sun) o.sun(p);
  var hy=horizonY(o.hz,o.par); farHills({y:hy,c:p.h1,am:30,sd:1,par:.1}); farHills({y:hy+30,c:p.h2,am:24,sd:2,par:.18});
  windLines(t,{n:Math.round(18+24*wd),a:p.wl[1]*clamp(.35+wd*.7),c:p.wl[0],y0:10,y1:Math.min(560,hy+80),sl:.1,th:2.6+1.4*wd,sp:.4+wd*.75,am:9});
  if(p.cl) cloudsS(t,{n:p.cl[3]||7,c:p.cl[0],a:p.cl[1],sp:p.cl[2]*(.4+wd),y0:16,y1:p.cl[4]||190});
  if(ps==='sept'){ screen(function(){ glowAt(56,36,330,'#FFEBC2',.5); }); }
  if(o.back) o.back(p);
  (o.trees===undefined?TREES:o.trees||[]).forEach(function(q){ if(q[3]!=='b') return; treeW(t,q,p,G,wd); });
  if(ho){ if(ho.dim===undefined) ho.dim=p.dim; if(ho.snow===undefined) ho.snow=p.snow; if(ho.lit===undefined) ho.lit=0; if(ho.chim===undefined) ho.chim=CHIM[CUR.id]===undefined?1:CHIM[CUR.id]; houseW(t,o.hx===undefined?180:o.hx,o.hy===undefined?TOPY:o.hy,ho); }
  if(o.mid) o.mid(p);
  heathW(t,G,{c:p.he,f:p.hf,sn:p.sn,wd:wd,dn:3,sp:o.hsp||50,dens:o.hd===undefined?.5:o.hd});
  groundW(G,{c:p.g[0],c2:p.g[1],top:p.g[2],th:p.snow?16:7,dp:o.dp||420});
  if(!o.noField) fieldW(t,G,p,{wd:wd,hd:o.hd,rows:o.rows});
  (o.trees===undefined?TREES:o.trees||[]).forEach(function(q){ if(q[3]==='b') return; treeW(t,q,p,G,wd); });
  grassW(t,G,{c:p.gr[0],c2:p.gr[1],h:14,wd:wd,dens:o.gd===undefined?.62:o.gd});
}
/* 山顶上的树：[x, 高, 号, 'b' 画在房子后头, 'fir' / 'thorn'] */
var TREES=[[-196,120,1,'b','fir'],[-240,96,2,'b','fir'],[-292,74,3,'b','fir'],[-400,118,1,'','thorn'],[-520,98,2,'','thorn'],[-650,126,3,'','thorn'],[-800,104,4,'','thorn'],[-970,120,5,'','thorn'],[760,104,6,'','thorn'],[930,122,7,'','thorn'],[1130,96,8,'','thorn'],[1360,112,9,'','thorn']];
function treeW(t,q,p,G,wd){ var y=G(q[0]); if(q[0]<viewX(200)[0]||q[0]>viewX(200)[1]) return; if(q[4]==='fir') slantFir(t,q[0],y+3,q[1],mixC('#2F4A43',p.gr[0],.3),mixC('#24392F',p.gr[0],.4),p.snow?mixC('#DCE5F2',p.gr[0],.08):null); else thornW(t,q[0],y+4,q[1],q[2],p.snow?mixC(p.gr[0],'#1E1A2A',.4):mixC(p.gr[0],'#33241F',.55),{wd:wd}); }

/* ---------- 荒原：一起一伏 ---------- */
function moorG(x){ return 500+34*Math.sin(x*.0052+.4)+15*Math.sin(x*.0131+1.9)+5*Math.sin(x*.031); }

/* ---------- 话泡：字的大小按画面算，镜头推多近都一样大；自己不出画面 ----------
   (wx, wy) 是说话那位头顶在世界里的哪儿；o.dx / o.dy 泡再挪多少（画面上的点）；o.max 一行最宽；o.pale 窗外那一位的（冷一点的颜色）；
   o.hold 说完停几秒以后让风吹散 */
function sayS(id,lt,wx,wy,o){
  o=o||{}; var c=cap(id); if(CUR!==c.sc) return; var a=fade(lt,c.t0,c.t1,.16); if(a<=0) return;
  var s=o.text||c.say, fs=o.fs||14, p=w2s(wx,wy), rows=wrapW(s,o.max||176,fs,600,SANS), lh=fs*1.42, w=0; rows.forEach(function(r){ w=Math.max(w,twM(r,fs,600,SANS)); });
  var bw=w+22, bh=rows.length*lh+13, u=lt-c.t0, pop=u<.07?.9:u<.14?1.07:1, x=p[0]+(o.dx||0), y=p[1]-bh/2-14+(o.dy||0);
  x=Math.max(bw/2+8,Math.min(352-bw/2,x)); y=Math.max(bh/2+(o.top||12),y);
  var tx=Math.max(x-bw/2+12,Math.min(x+bw/2-12,p[0])), kp=[CAM.x,CAM.y,CAM.z]; flat();
  var col=o.pale?'#DDE6F6':'#FFFDF8', ink=o.pale?'#33406A':'#2E2430', sh=o.pale?Math.sin(lt*9)*.8:0;
  rrect(x-bw*pop/2+sh,y-bh*pop/2+1.6,bw*pop,bh*pop,10,'rgba(20,16,34,.22)',a); rrect(x-bw*pop/2+sh,y-bh*pop/2,bw*pop,bh*pop,10,col,a);
  if(!o.noTip) poly([tx-6,y+bh*pop/2-1,tx+6,y+bh*pop/2-1,tx+(p[0]-tx)*.6+(o.tipx||0),Math.min(p[1]+(o.tipy||0)-1,y+bh*pop/2+15)],col,a);
  if(o.hold!==undefined&&u>o.hold){ rows.forEach(function(r,i){ scatterText(lt,c.t0+o.hold,r,fs,x+sh,y-bh/2+6.5+(i+.5)*lh,ink,a); }); }
  else rows.forEach(function(r,i){ wt(r,x+sh,y-bh/2+6.5+(i+.5)*lh,{size:fs,wt:600,c:ink,al:'center',bl:'middle',a:a}); });
  cam(kp[0],kp[1],kp[2]); return [x,y,bw,bh];
}
/* 本来好好的一句，从右边开始一粒一粒让风卷走 */
function scatterText(t,t0,s,size,x,y,c,a){ var G=grains(s,size,1.05,'',600), L=[], M=[]; G.L.forEach(function(p){ var v=t-t0-(1-(p[0]/G.w+.5))*.55-p[2]*.18, px=x+p[0], py=y+p[1]; if(v>0){ px+=v*v*230*(.6+p[3])+v*30; py+=Math.sin(v*6+p[4]*6.3)*8*v-v*10*(p[2]-.4)*5; if(v>1.1) return; (v>.6?M:L).push([px-.6,py-.6,1.2,1.2]); } else L.push([px-.6,py-.6,1.25,1.25]); }); rects(L,c,a); rects(M,c,a*.5); }

/* ---------- 零碎 ---------- */
/* 一阵大风：几道粗一点的弧线横着刮过去 */
function gustFx(t,t0,d,o){ o=o||{}; var u=(t-t0)/d; if(u<0||u>1) return; ctx.setTransform(S,0,0,S,0,0); ctx.fillStyle=o.c||'#FFFFFF'; ctx.globalAlpha=(o.a||.5)*Math.sin(Math.PI*u)*A; ctx.beginPath(); for(var i=0;i<(o.n||9);i++){ var y=(o.y0||150)+((o.y1||560)-(o.y0||150))*h1(i*3+1), x0=-260+(u*1.5+h1(i*3+2)*.35)*620, L=120+130*h1(i*3+3), th=2+2.6*h1(i+50), k, K=9, bt=[]; for(k=0;k<=K;k++){ var q=k/K, px=x0+L*q, py=y+Math.sin(q*3.4+i)*9+(k===K?0:0), w=th*Math.sin(Math.PI*q)*.5; if(k) ctx.lineTo(px,py-w); else ctx.moveTo(px,py-w); bt.push(px,py+w); } for(k=K;k>=0;k--) ctx.lineTo(bt[k*2],bt[k*2+1]); ctx.closePath(); } ctx.fill(); ctx.globalAlpha=1; ctx.setTransform(1,0,0,1,0,0); }
/* 噗：一小团烟，变样子的时候 */
function poofW(t,t0,x,y,s,c){ var u=(t-t0)/.5; if(u<0||u>1) return; u=Math.floor(u*7)/7; for(var i=0;i<7;i++){ var an=i/7*TAU+.4, r=(5+15*u)*s; ell(x+Math.cos(an)*r,y+Math.sin(an)*r*.85,(5.4*(1-u)+1)*s,(5*(1-u)+1)*s,c||'#F6EEF6',.9*(1-u*u)); } }
/* 一颗小脸蛋滚着走：给走过的路，算转了几度 */
function rollDeg(x0,x,r){ return (x-x0)/(r||FRF)*180/Math.PI; }
function stepK(t,q){ return Math.floor(t*(q||10))/(q||10); }
/* 关键帧，一格一格走（给位置用）：[[秒, x, y], …] */
function kp2(t,L,q){ t=stepK(t,q||12); if(t<=L[0][0]) return [L[0][1],L[0][2]]; for(var i=1;i<L.length;i++) if(t<L[i][0]){ var a=L[i-1], b=L[i], u=(t-a[0])/(b[0]-a[0]); return [lerp(a[1],b[1],u),lerp(a[2],b[2],u)]; } var l=L[L.length-1]; return [l[1],l[2]]; }
/* 把整个画面转几度（屋子站起来，里头跟着晃）。转完放大一点，边上不漏 */
var TILT=null;
function tiltAll(deg,zz){ if(!deg&&(!zz||zz===1)) return; if(!TILT) TILT=document.createElement('canvas'); if(TILT.width!==cv.width||TILT.height!==cv.height){ TILT.width=cv.width; TILT.height=cv.height; } var g=TILT.getContext('2d'); g.setTransform(1,0,0,1,0,0); g.globalAlpha=1; g.globalCompositeOperation='copy'; g.drawImage(cv,0,0); g.globalCompositeOperation='source-over'; var k=zz||(1+Math.abs(Math.sin(deg*Math.PI/180))*1.75); ctx.setTransform(1,0,0,1,0,0); ctx.globalAlpha=1; ctx.fillStyle='#120B12'; ctx.fillRect(0,0,cv.width,cv.height); ctx.translate(cv.width/2,cv.height*.5); ctx.rotate(deg*Math.PI/180); ctx.scale(k,k); ctx.drawImage(TILT,-cv.width/2,-cv.height*.5); ctx.setTransform(1,0,0,1,0,0); }
/* 镜头抖 */
function quake(t,a){ if(a<=0) return; var k=Math.floor(t*24); CAM.x+=(h1(k)-.5)*a; CAM.y+=(h1(k+77)-.5)*a; }
/* 月亮，和从它前头跑过去的云 */
function moonS(x,y,r,a,t){ ctx.setTransform(S,0,0,S,0,0); var g=ctx.createRadialGradient(x,y,0,x,y,r*4.6); g.addColorStop(0,'rgba(236,240,255,'+(.42*a)+')'); g.addColorStop(1,'rgba(236,240,255,0)'); ctx.fillStyle=g; ctx.fillRect(x-r*5,y-r*5,r*10,r*10); ctx.globalAlpha=a; ctx.fillStyle='#F4F1E4'; ctx.beginPath(); ctx.arc(x,y,r,0,TAU); ctx.fill(); ctx.fillStyle='rgba(190,190,200,.4)'; ctx.beginPath(); ctx.arc(x-r*.3,y-r*.2,r*.2,0,TAU); ctx.arc(x+r*.34,y+r*.3,r*.15,0,TAU); ctx.fill(); ctx.globalAlpha=1; ctx.setTransform(1,0,0,1,0,0); }
function cloudsS(t,o){ var n=o.n||6, i; ctx.setTransform(S,0,0,S,0,0); ctx.fillStyle=o.c||'#fff'; ctx.globalAlpha=(o.a||.5)*A; ctx.beginPath(); for(i=0;i<n;i++){ var w=60+70*h1(i*5+21), y=o.y0+(o.y1-o.y0)*h1(i*5+22), sp=(o.sp||14)*(.6+h1(i*5+23)*.8), x=((h1(i*5+24)*520+t*sp)%(520))-90, h=w*.2; [[0,0,.5,1],[.34,-.55,.3,1.05],[-.3,-.3,.26,.9],[.62,.05,.3,.8],[.05,-.75,.26,1]].forEach(function(q){ ctx.moveTo(x+q[0]*w+q[2]*w,y+q[1]*h); ctx.ellipse(x+q[0]*w+h*.4*(q[1]<0?1:0),y+q[1]*h,q[2]*w,h*q[3],0,0,TAU); }); } ctx.fill(); ctx.globalAlpha=1; ctx.setTransform(1,0,0,1,0,0); }
/* 凤头麦鸡（原著第十二章那只 lapwing）：远远几只，翅膀一扇一扇，头上一根翘着的羽冠 */
function lapwingW(t,x,y,s,ph,c){ var f=Math.floor(t*7+(ph||0))%2; inLocal(x,y,s,0,0,function(g){ fE(g,0,0,7,3.2,c||'#3A4452'); fE(g,6.4,-2,2.8,2.5,c||'#3A4452'); sL(g,[6,-4,3.4,-8.4],c||'#3A4452',1); fP(g,[-6,0,-12,-1.6,-12,1.8],c||'#3A4452'); if(f){ fP(g,[-3,-1,3,-1,-1,-13,-7,-11],c||'#3A4452'); } else fP(g,[-3,0,3,0,1,10,-5,11],c||'#3A4452'); fE(g,1,1.6,4.6,1.7,'#F4F1EC'); }); }
/* 几片掉下来的石板、碎土 */
function debrisW(t,t0,x,y,n,o){ o=o||{}; var u=t-t0; if(u<0||u>1.6) return; for(var i=0;i<n;i++){ var vx=(h1(i*3+61)-.5)*(o.vx||150)+(o.wx||0), vy=-(o.vy||90)*(.4+h1(i*3+62)), px=x+(h1(i*3+63)-.5)*(o.w||40)+vx*u, py=y+vy*u+260*u*u; if(o.fl!==undefined&&py>o.fl) py=o.fl; inLocal(px,py,1,0,u*6*(h1(i+90)-.5),function(c){ var s=(o.s||5)*(.5+h1(i*3+64)); fR(c,-s,-s*.5,s*2,s,(o.c||['#5B576D','#4D495F'])[i%(o.c?o.c.length:2)]); },clamp((1.6-u)/.4)); } }
