/* ======================================================================
   房子：Clawd 演的。底子就是宪法那把尺子（壳 x 44～191、y 50～148，钳子、眼睛都在老地方），
   只是头上多了屋顶和烟囱，四条腿埋在土里。原著第一章：窗户又窄又深，墙角凸着大石头——眼睛是窗，钳子是那两块石头。
   一格画 HK 个点。cx 是身子中线，foot 是地面。
   o.sk 往右歪几成；o.sx / o.sy 按地面压扁拉长；o.legs 四条腿各露出来多长（0 是还埋着）；
   o.e / o.eL / o.eR 眼睛：bar 平常，wide 睁大，open 推开的窗，shut / smile / squeeze 照宪法那几种；
   o.lx / o.ly 眼睛往哪边挪几格；o.lit 窗里的灯亮几成；o.la / o.ra 钳子往下挪几格；o.reachL / o.reachR 钳子接长几格；
   o.chim 烟囱豁了几成；o.snow 屋顶上的雪；o.dim 天黑压暗几成；o.rot 整座转几度（站起来走路的时候）
   ====================================================================== */
var HK=3.6, HMX=117.5, HSK=.1, NIGHT='#191B36';
function hUp(o){ var L=o.legs; return L?Math.max(L[0],L[1],L[2],L[3]):0; }
/* 房子身上的一点（按尺子的格子）在世界里的哪儿 */
function hp(cx,foot,o,lx,ly){
  o=o||{}; var k=o.k||HK, sx=o.sx||1, sy=o.sy||1, sk=o.sk===undefined?HSK:o.sk, up=hUp(o), yy=(ly-148-up)*k*sy, xx=(lx-HMX)*k*sx-sk*yy;
  if(o.rot){ var a=o.rot*Math.PI/180, c=Math.cos(a), s=Math.sin(a); return [cx+xx*c-yy*s, foot+xx*s+yy*c]; }
  return [cx+xx, foot+yy];
}
function houseW(t,cx,foot,o){
  o=o||{}; var k=o.k||HK, sx=o.sx||1, sy=o.sy||1, sk=o.sk===undefined?HSK:o.sk, L=o.legs||[0,0,0,0], up=hUp(o), dim=o.dim||0, sn=o.snow||0, al=(o.a===undefined?1:o.a)*A;
  if(al<=0) return;
  function m(c){ return dim>0?mixC(c,NIGHT,dim):c; }
  var W0=m('#d47f59'), W1=m('#c4704b'), W2=m('#e39b77'), W3=m('#b0603f'), INK=CL_INK, SNW=mixC('#F4F7FC','#7D8AB4',dim*1.1);
  worldT(); ctx.translate(cx,foot); if(o.rot) ctx.rotate(o.rot*Math.PI/180); if(sk) ctx.transform(1,0,-sk,1,0,0); ctx.scale(k*sx,k*sy); ctx.translate(-HMX,-148-up);
  ctx.globalAlpha=al>1?1:al; var c=ctx;
  /* 腿 */
  for(var i=0;i<4;i++) if(L[i]>0) fR(c,CL_LEGS[i],147,15,1+L[i],W0);
  /* 烟囱：两个小烟口 */
  var CH=m('#7E5C55'), CH2=m('#98716A'), CH3=m('#64463F'), br=o.chim||0;
  fR(c,146,1,22,34,CH); fR(c,146,1,6,34,CH2); fR(c,162,1,6,34,CH3);
  [[152,9,9,1],[147,16,8,1],[156,21,9,1],[150,27,8,1]].forEach(function(q){ fR(c,q[0],q[1],q[2],.8,CH3); });
  if(br<1){ fR(c,143,-2,28,4.4,CH2); fR(c,143,1.2,28,1.2,CH3); fR(c,147.5,-8.5,6.6,7,m('#A65D43')); fR(c,160,-8.5,6.6,7,m('#A65D43')); fR(c,147,-9.6,7.6,1.8,m('#B96E52')); fR(c,159.5,-9.6,7.6,1.8,m('#B96E52')); }
  else { fR(c,143,-2,12,4.4,CH2); fR(c,143,1.2,12,1.2,CH3); fR(c,147.5,-8.5,6.6,7,m('#A65D43')); fR(c,147,-9.6,7.6,1.8,m('#B96E52')); fR(c,155,-.4,4,2.6,CH2); fR(c,159,1,4.6,2.2,CH); }
  if(sn>0){ fR(c,142.5,-3.6,br<1?29:13,2,SNW); }
  /* 两只钳子：墙角凸出来的大石头 */
  var la=o.la||0, ra=o.ra||0, rl=Math.max(0,o.reachL||0), rr=Math.max(0,o.reachR||0);
  fR(c,20-rl,99+la,25+rl,21,W0); fR(c,190,99+ra,26+rr,21,W0);
  if(sn>0){ fR(c,19.4-rl,99+la-1.8*sn,24.6+rl,2.2*sn,SNW); fR(c,191,99+ra-1.8*sn,25.6+rr,2.2*sn,SNW); }
  /* 壳：四面墙 */
  fR(c,44,50,147,98,W0);
  /* 墙角、墙面上几块看得出来的石头：只比墙深一点点 */
  [[44,56,10,6],[44,70,7,6],[44,84,11,6],[44,124,9,6],[44,138,12,6],[182,60,9,6],[180,74,11,6],[184,88,7,6],[181,126,10,6],[183,140,8,6],[96,120,13,5],[128,112,12,5],[104,137,11,5],[136,130,10,5],[62,128,10,5],[88,66,9,4],[142,68,9,4]].forEach(function(q){ fR(c,q[0],q[1],q[2],q[3],W1); });
  /* 墙上刻着的年份 */
  c.font='700 8.6px Georgia,"Times New Roman",serif'; c.textAlign='center'; c.textBaseline='middle'; c.fillStyle=W3; c.fillText('1500',HMX,70);
  /* 窗：左、右 */
  hEye(c,0,o.eL||o.e||'bar',o,m); hEye(c,1,o.eR||o.e||'bar',o,m);
  if(o.blush>0){ c.globalAlpha=clamp(al*o.blush); fR(c,44,103,20,11,CL_BLUSH); fR(c,171,103,20,11,CL_BLUSH); c.globalAlpha=al>1?1:al; }
  /* 屋顶：四级石板，一级一级收上去 */
  var RF0=m('#5B576D'), RF1=m('#4D495F'), RF2=m('#6C687F'), RFL=m('#3E3A50');
  [[33,169,44,7],[41,153,37.5,7],[49.5,136,31,7],[59,117,25,6.5]].forEach(function(q,r){
    fR(c,q[0],q[2],q[1],q[3],r%2?RF1:RF0); fR(c,q[0],q[2],q[1],1.3,RF2);
    for(var x=q[0]+(r%2?5:10);x<q[0]+q[1]-2;x+=11) fR(c,x,q[2]+1.3,.9,q[3]-1.3,RFL);
    fR(c,q[0],q[2]+q[3]-.9,q[1],.9,RFL);
  });
  fR(c,33,50.6,169,1.6,mixC(W0,INK,.35));
  if(sn>0){
    /* 雪：每一级上头都压着一条，屋檐上挂几根冰溜子 */
    [[33,8,44],[194,8,44],[41,8.6,37.5],[185.4,8.6,37.5],[49.5,9.6,31],[176,9.5,31]].forEach(function(q){ fR(c,q[0]-.6,q[2]-2.4*sn,q[1]+1.4,3.4*sn,SNW); });
    fR(c,58,25-4.4*sn,119,5.8*sn,SNW); fR(c,66,25-6*sn,58,2.4*sn,SNW); fR(c,96,29,22,1.8*sn,SNW);
    [[52,3.4],[71,5],[90,2.6],[112,4.2],[139,3],[166,5.2],[184,3]].forEach(function(q){ fP(c,[q[0],51,q[0]+2.4,51,q[0]+1.2,51+q[1]*sn],SNW); });
  }
  ctx.globalAlpha=1; ctx.setTransform(1,0,0,1,0,0);
  /* 窗里的灯照出来一圈 */
  var lit=o.lit||0;
  if(lit>0&&!o.noGlow) [70,158].forEach(function(ex,i){ var kd=(i?o.eR:o.eL)||o.e||'bar'; if(kd==='shut'||kd==='squeeze'||kd==='smile') return; var q=hp(cx,foot,o,ex+4+(o.lx||0),88+(o.ly||0)); glowAt(q[0],q[1],k*(kd==='open'?46:32),'#FFC36A',.5*lit*(o.a===undefined?1:o.a)); });
}
function hEye(c,sd,kd,o,m){
  var bx=(sd?158:70), lit=o.lit||0, al=c.globalAlpha, INK=CL_INK;
  if(kd==='shut'||kd==='smile'||kd==='squeeze'){ CL_EYES[kd].forEach(function(e){ if((e[0]>=118)===!!sd) fR(c,e[0],e[1],e[2],e[3],INK); }); return; }
  var w=8, h=21, x=bx+(o.lx||0), y=78+(o.ly||0); if(kd==='wide'){ w=10; h=25; x-=1; y-=2.4; } if(kd==='half'){ y+=8; h=13; }
  fR(c,x-2.2,y-2.4,w+4.4,h+4,m('#B86B49')); fR(c,x-3.4,y+h+1,w+6.8,2.2,m('#E6A483'));
  fR(c,x,y,w,h,INK);
  if(lit>0){ c.globalAlpha=al*lit; fR(c,x+1,y+1,w-2,h-2,'#FFD07A'); fR(c,x+1,y+h*.45,w-2,h*.55-1,'#FFBE5E');
    if(kd!=='open'){ fR(c,x+w/2-.45,y+1,.9,h-2,INK); fR(c,x+1,y+h*.33,w-2,.9,INK); fR(c,x+1,y+h*.66,w-2,.9,INK); } c.globalAlpha=al; }
  if(kd==='open'){ var S1=m('#6E4636'), S2=m('#543226'); fP(c,[x-6.4,y-2.4,x-.4,y-.6,x-.4,y+h+.4,x-6.4,y+h+2],S1); fP(c,[x+w+6.4,y-2.4,x+w+.4,y-.6,x+w+.4,y+h+.4,x+w+6.4,y+h+2],S2); fR(c,x-5.4,y+h*.3,4,.8,S2); fR(c,x+w+1.4,y+h*.3,4,.8,S1); }
}
/* 烟囱口在世界里的哪儿 */
function chimW(cx,foot,o){ return hp(cx,foot,o,(o&&o.chim>=1)?151:157,-10); }
/* 烟：一团一团往右飘。wd 风多大：没风就直着往上 */
function smokeW(t,x,y,s,wd,a,c){
  if(a<=0) return; var L=[], i; for(i=0;i<9;i++){ var u=((t*.22+i/9)%1+1)%1, r=(3.4+15*u)*s, px=x+(wd*150*Math.pow(u,1.15)+Math.sin(u*7+i)*5*(1-wd*.6))*s, py=y-(wd>0?(1-Math.exp(-2.6*u))*38/(1+wd*.9)+u*18*(1-wd*.7):u*96)*s; L.push([px,py,r,r*.8,a*Math.sin(Math.PI*Math.min(1,u*1.25+.06))*(1-u*.5)]); }
  L.forEach(function(q){ if(q[4]>0) ell(q[0],q[1],q[2],q[3],c||'#D9D3DA',q[4]*.55); });
}

/* ======================================================================
   屋里：从 Clawd 肚子里往外看。两扇窗就是它的两只眼睛，当中一座壁炉，壁炉上头通着烟囱
   ====================================================================== */
var RF=452, RSK=.09, LWN={x:60,y:194,w:38,h:104}, RWN={x:262,y:194,w:38,h:104}, HTH={x:141,y:324,w:78,h:128}, MARKS_N=7304;
/* 墙上的道道：一道是一晚，一共 7304 道，一道不少。先把每一道该划在哪儿排好：离左边那扇窗最近的先划 */
function markCells(){
  return memo('marks',function(){
    var L=[], y, r=rng(404), x, n;
    function no(x,y){ return (x>50&&x<108&&y>182&&y<318)||(x>252&&x<310&&y>182&&y<318)||(x>116&&x<244&&y>288)||(x<134&&x>-8&&y>318)||(x>246&&x<358&&y>346)||(x>-8&&x<4)||(x>126&&x<136&&y>164)||(x>-8&&x<136&&y>160&&y<174); }
    for(y=110;y<448;y+=4.3){ n=0; for(x=-46+(r()*2);x<412;){ if(!no(x,y)&&!no(x+1.4,y+3.6)) L.push([x+(r()-.5)*.5,y+(r()-.5)*.7,3.1+r()*1.1,.22+r()*.16]); n++; x+=(n%5===0)?3.7:2.36; } }
    L.sort(function(a,b){ return (Math.hypot((a[0]-74)*.8,a[1]-250)+h1(Math.round(a[0]*37+a[1]*11))*26)-(Math.hypot((b[0]-74)*.8,b[1]-250)+h1(Math.round(b[0]*37+b[1]*11))*26); });
    return L.slice(0,MARKS_N);
  });
}
/* 近景只画用得着的那一块，省地方：[x, y, 宽, 高] */
var REG={all:[-90,40,560,740], bed:[-76,96,330,470]};
/* 划到第 n 道。多出来的几道接着往同一张画布上添，不用每格重划。st 'on' 是小紫数过的那些，亮的 */
var MKS={};
function marksW(n,zq,rg,st,a){
  n=Math.max(0,Math.min(MARKS_N,Math.round(n))); if(!n||a<=0) return;
  var L=markCells(), q0=REG[rg||'all'], x0=Math.max(-50,q0[0]), y0=104, w=Math.min(420,q0[0]+q0[2])-x0, h=352, id=(rg||'all')+(st||''), key=zq+'|'+cv.width, M=MKS[id];
  if(!M||M.key!==key||n<M.n){ M=MKS[id]={c:document.createElement('canvas'),n:0,key:key}; M.c.width=Math.ceil(w*zq*S); M.c.height=Math.ceil(h*zq*S); }
  if(n>M.n){ var g=M.c.getContext('2d'), k=zq*S; g.setTransform(k,0,0,k,-x0*k,-y0*k); g.strokeStyle=st==='on'?'#FFE3B0':'#C99A84'; g.lineWidth=st==='on'?.95:.78; g.lineCap='butt'; g.globalAlpha=st==='on'?.95:.62; g.beginPath();
    for(var i=M.n;i<n;i++){ var q=L[i]; if(q[0]<x0-3||q[0]>x0+w+3) continue; g.moveTo(q[0],q[1]+q[2]); g.lineTo(q[0]+q[2]*q[3],q[1]); } g.stroke(); M.n=n; }
  worldT(); ctx.transform(1,0,-RSK,1,RSK*RF,0); ctx.globalAlpha=clamp(A*(a===undefined?1:a)); ctx.drawImage(M.c,x0,y0,w,h); ctx.globalAlpha=1; ctx.setTransform(1,0,0,1,0,0);
}
/* 屋子不动的那些：墙、梁、壁炉、柜子床、碗柜、石板地。窗洞是空的，透出外头 */
function roomStatic(){
  var W='#6E4236', W2='#5E372D', WD='#4A2F27', WD2='#38231D', WD3='#5F4034', ST='#8B6C60', ST2='#74584E', ST3='#A3857A';
  R(-90,40,560,412,W); grad(-90,40,560,412,[[0,'rgba(24,12,16,.62)'],[.35,'rgba(24,12,16,.12)'],[1,'rgba(24,12,16,.22)']]);
  /* 房顶底下：黑，露着檩子 */
  R(-90,40,560,58,'#20141A'); for(var i=-3;i<14;i++) R(i*38-10,56,13,44,'#2E1D1E');
  R(-90,92,560,15,WD2); R(-90,92,560,3,WD3); R(-90,106,560,2,'#221418');
  /* 梁上吊着火腿、一把一把的干草、一竿子燕麦饼（原著第一章里都有） */
  function hang(x,y){ line([x,106,x,y],'#22161A',1.2); }
  [[24,136,1],[338,138,1],[366,128,.8]].forEach(function(h){ hang(h[0],h[1]-12*h[2]); ell(h[0],h[1],8*h[2],13*h[2],'#8A4A3C',1,.12); ell(h[0]-2*h[2],h[1]+3*h[2],4.4*h[2],8*h[2],'#A66250',1,.12); R(h[0]-1.6,h[1]-17*h[2],3.2,6*h[2],'#D9C3A8'); });
  [[112,128],[122,131]].forEach(function(h){ hang(h[0],h[1]-10); for(var q=-2;q<=2;q++) line([h[0],h[1]-10,h[0]+q*3,h[1]+9],q%2?'#6B7348':'#7F8455',2); R(h[0]-2.4,h[1]-8,4.8,2.2,'#C9A36A'); });
  line([242,118,322,118],'#8A6A4E',2.2); hang(246,118); hang(318,118); for(i=0;i<6;i++) ell(253+i*11.6,121.5,4.6,6.2,i%2?'#C99B62':'#B98A55');
  /* 烟囱的胸墙，一直通到顶上 */
  R(137,107,86,190,'#7A4A3C'); R(137,107,3,190,'#8B5848'); R(220,107,3,190,W2);
  /* 壁炉：石头砌的 */
  [[120,312,21,24],[120,337,18,22],[120,360,21,26],[120,387,18,22],[120,410,21,20],[120,431,19,21],[219,312,21,20],[222,333,18,26],[219,360,21,22],[222,383,18,26],[219,410,21,22],[221,433,19,19]].forEach(function(q,j){ R(q[0],q[1],q[2],q[3],j%2?ST:ST2); R(q[0],q[1],q[2],2,ST3); });
  R(120,452-1,21,1,ST2);
  [[118,300,30,24],[149,298,30,26],[180,298,30,26],[211,300,31,24]].forEach(function(q,j){ R(q[0],q[1],q[2],q[3],j%2?ST2:ST); R(q[0],q[1],q[2],2.4,ST3); R(q[0]+q[2]-1,q[1],1,q[3],'#59413A'); });
  R(HTH.x,HTH.y,HTH.w,HTH.h,'#140B0E'); grad(HTH.x,HTH.y,HTH.w,HTH.h,[[0,'rgba(0,0,0,0)'],[1,'rgba(120,48,24,.5)']]);
  R(110,290,140,9,WD); R(110,290,140,2.6,WD3); R(110,298,140,1.6,'#2A1916');
  /* 炉台上：两只锡盘子、一只壶、一个罐子 */
  dots([[127,279,10.5],[149,281,8.6]],'#8D8A94'); dots([[127,279,7.6],[149,281,6.2]],'#A9A6B0'); dots([[126,277,3.6],[148,279.4,3]],'#C6C3CC');
  R(206,276,13,14,'#7A5A8A'); R(208,273,9,3,'#8C6B9B'); ell(228,283,7.4,7,'#A2583E'); R(225,273,6,4,'#8C4A34'); line([234.6,279,238.6,281,237,287],'#A2583E',1.8);
  /* 柜子床：老橡木的，里头套着那扇窗（原著第三章） */
  R(-14,166,14,286,WD); R(-14,166,3,286,WD3); R(-1,166,2,286,WD2);
  R(128,166,9,286,WD); R(128,166,2.4,286,WD3); R(135,166,2,286,WD2);
  R(-14,160,151,14,WD); R(-14,160,151,3,WD3); R(-14,172,151,2,WD2); for(i=0;i<5;i++) R(6+i*25,164,13,6,WD2);
  /* 床板、抽屉 */
  R(0,344,128,108,WD); R(0,344,128,3,WD3); [[6,356,54,36],[68,356,54,36],[6,402,54,42],[68,402,54,42]].forEach(function(q){ R(q[0],q[1],q[2],q[3],WD2); R(q[0]+2,q[1]+2,q[2]-4,q[3]-4,'#432A23'); dot(q[0]+q[2]/2,q[1]+q[3]/2,2,'#C19A5B'); });
  /* 褥子、枕头、拼布被子 */
  rrect(0,326,128,20,4,'#D8C7B4'); rrect(4,313,34,17,7,'#EFE4D4'); rrect(6,314,30,5,3,'#FBF4EA');
  var PQ=['#8F3F4E','#4F6A7A','#B98A55','#6E7B52','#7A5A8A','#A8663F']; for(i=0;i<7;i++) for(var j=0;j<2;j++) R(46+i*11.8,325+j*10,11.8,10,PQ[(i*2+j*3)%6]);
  R(46,325,82.6,1.6,'rgba(255,240,220,.35)'); R(46,344,82.6,2,'rgba(30,14,14,.4)');
  /* 右边窗底下：碗柜 */
  R(250,352,102,100,WD); R(250,352,102,3.4,WD3); R(247,348,108,5.4,WD3); R(247,353,108,1.4,WD2);
  [[256,362,42,40],[304,362,42,40],[256,408,42,40],[304,408,42,40]].forEach(function(q){ R(q[0],q[1],q[2],q[3],WD2); R(q[0]+2.4,q[1]+2.4,q[2]-4.8,q[3]-4.8,'#432A23'); }); dots([[294,384,2],[308,384,2],[294,428,2],[308,428,2]],'#C19A5B');
  dots([[318,338,10],[338,340,8]],'#8D8A94'); dots([[318,338,7],[338,340,5.6]],'#AFACB6'); R(258,332,12,16,'#B9A48C'); ell(264,332,6,2,'#8F7B66');
  /* 两扇窗：石头窗框，外宽里窄 */
  [LWN,RWN].forEach(function(w){ R(w.x-7,w.y-8,w.w+14,w.h+14,'#8C5746'); R(w.x-7,w.y-8,w.w+14,3,'#A56C58'); R(w.x-3.4,w.y-3.4,w.w+6.8,w.h+6.8,'#4B2B25'); R(w.x-12,w.y+w.h+3,w.w+24,8,WD3); R(w.x-12,w.y+w.h+3,w.w+24,2.4,'#7E5A4A'); R(w.x-12,w.y+w.h+10,w.w+24,2,WD2); });
  /* 石板地 */
  R(-90,452,560,330,'#3A292B'); var FL=[452,468,490,520,560,612,680,766];
  for(j=0;j<7;j++){ var y0=FL[j], y1=FL[j+1], sp=(46+j*13), of=(j%2)*sp*.5; for(i=-4;i<12;i++){ var cx0=180, xa=cx0+(i*sp-of-120)*(1), v=h1(j*31+i*7); R(xa+1,y0+1,sp-2,y1-y0-2,v<.33?'#46333459'.slice(0,7):v<.66?'#402E30':'#4B3838'); R(xa+1,y0+1,sp-2,1.4,'rgba(255,220,200,.07)'); } }
  R(110,452,140,13,'#6B544C'); R(110,452,140,2.6,'#8A7067'); R(110,464,140,2,'#2A1C1D');
  /* 把两个窗洞挖空 */
  ctx.setTransform(1,0,0,1,0,0); [LWN,RWN].forEach(function(w){ var x0=Math.round(X(w.x)), y0=Math.round(Y(w.y)); ctx.clearRect(x0,y0,Math.round(X(w.x+w.w))-x0,Math.round(Y(w.y+w.h))-y0); });
}
/* 划满了道道的屋子 */
function roomMarked(c){
  roomStatic(); var L=markCells(); worldT(); c.strokeStyle='#C99A84'; c.lineWidth=.78; c.lineCap='butt'; c.globalAlpha=.62; c.beginPath(); L.forEach(function(q){ c.moveTo(q[0],q[1]+q[2]); c.lineTo(q[0]+q[2]*q[3],q[1]); }); c.stroke(); c.globalAlpha=1; c.setTransform(1,0,0,1,0,0);
}
/* 炉火：hw 是让烟囱里那一声压扁了几成 */
function hearthFire(t,a,hw){
  if(a<=0) return; hw=clamp(hw||0); var k=Math.floor(t*9), cx=180, fy=446, i, sq=1-.62*hw, lean=hw*22;
  ell(cx,fy+2,33,5,'#5A1E14',a); line([cx-26,fy+2,cx+20,fy-7],'#3A2019',8,a); line([cx+27,fy+2,cx-17,fy-6],'#472820',8,a); line([cx-24,fy,cx+18,fy-8],'#E0672C',1.8,a*.8); line([cx+25,fy,cx-12,fy-7],'#F08A3C',1.4,a*.7);
  function tongue(x,w,h,c,sd){ var j=(h1(k*13+sd)-.5)*6, hh=h*(.82+.32*h1(k*7+sd*3))*sq; poly([x-w,fy-2, x-w*.82,fy-hh*.38, x-w*.2+j*.4+lean*.3,fy-hh*.72, x+j+lean,fy-hh, x+w*.42+j*.4+lean*.3,fy-hh*.55, x+w*.92,fy-hh*.3, x+w,fy-2],c,a); }
  tongue(cx-15,11,44,'#D9481F',1); tongue(cx+15,11,40,'#D9481F',2); tongue(cx,16,66,'#E8622A',3);
  tongue(cx-8,8,36,'#F7923A',4); tongue(cx+9,8,34,'#F7923A',5); tongue(cx+1,10,48,'#FFAE45',6); tongue(cx,6,28,'#FFE08A',7);
  if(hw>.1){ var L=[]; for(i=0;i<14;i++){ var u=((t*1.7+h1(i)*1)%1), an=-.4+h1(i+40)*3.9; L.push([cx+Math.cos(an)*u*110,fy-16-Math.abs(Math.sin(an))*u*46+u*u*46,1.7*(1-u)+.4]); } dots(L,'#FFB45A',a*hw); }
}
/* 光：把颜色「滤」上去，越靠近越亮（用 screen，不发灰） */
function lightW(x,y,r,c,a){ if(a>0) lightMany([[x,y,r,c,a]]); }
/* 窗：外头的天、雪、敲窗的东西，再盖上窗棂或者木头窗板。
   w 哪一扇；o.sk 外头天的颜色 [上, 下]；o.sn 雪多大；o.sh 窗板关了几成（0 全开，1 关严）；o.thing 窗外的东西（c 直接画，坐标是没歪以前的世界坐标）；o.day 外头亮不亮；o.op 窗推开了（没有窗棂） */
function windowW(t,w,o){
  o=o||{}; var sky=o.sky||['#1A2142','#3A4670'];
  inSk(RSK,RF,function(c){
    c.save(); c.beginPath(); c.rect(w.x-1,w.y-1,w.w+2,w.h+2); c.clip();
    var g=c.createLinearGradient(0,w.y,0,w.y+w.h); g.addColorStop(0,sky[0]); g.addColorStop(1,sky[1]); c.fillStyle=g; c.fillRect(w.x-1,w.y-1,w.w+2,w.h+2);
    if(o.hill){ c.fillStyle=o.hill; c.beginPath(); c.moveTo(w.x-2,w.y+w.h+2); for(var q=0;q<=8;q++) c.lineTo(w.x-2+q*(w.w+4)/8,w.y+w.h-14-5*Math.sin(q*.8+(w.x>150?2:0))); c.lineTo(w.x+w.w+2,w.y+w.h+2); c.closePath(); c.fill(); }
    if(o.sn>0){ var i, n=Math.round(26*o.sn), sp=o.calm?0:1; c.fillStyle='#EAF0FA'; c.globalAlpha=.9*A; c.beginPath(); for(i=0;i<n;i++){ var r1=h1(i*3+(w.x>150?90:0)), r2=h1(i*3+1), r3=h1(i*3+2), x=w.x+((r1*w.w+t*sp*(60+80*r3))%(w.w+10))-5, y=w.y+((r2*w.h+t*(22+30*r3))%(w.h+10))-5, s=.8+r3; c.moveTo(x+s,y); c.arc(x,y,s,0,TAU); } c.fill(); c.globalAlpha=A>1?1:A; }
    if(o.thing) o.thing(c);
    c.restore();
  });
}
/* 窗棂、窗板：在屋子贴上去以后再画 */
function shuttersW(t,w,o){
  o=o||{}; var sh=clamp(o.sh===undefined?0:o.sh);
  inSk(RSK,RF,function(c){
    if(!o.op&&sh<1){ c.fillStyle='#3A241E'; c.fillRect(w.x+w.w/2-1.3,w.y,2.6,w.h); for(var i=1;i<4;i++) c.fillRect(w.x,w.y+i*w.h/4-1.1,w.w,2.2); }
    if(o.op){ fP(c,[w.x-2,w.y-2, w.x-17,w.y+5, w.x-17,w.y+w.h-5, w.x-2,w.y+w.h+1],'#4A2E26'); fP(c,[w.x+w.w+2,w.y-2, w.x+w.w+17,w.y+5, w.x+w.w+17,w.y+w.h-5, w.x+w.w+2,w.y+w.h+1],'#3E261F'); [0,1].forEach(function(q){ var x=q?w.x+w.w+6:w.x-14; for(var i=1;i<4;i++) c.fillStyle='rgba(255,220,190,.12)', c.fillRect(x,w.y+i*w.h/4,8,1.6); }); }
    if(sh>0){ var hw=w.w/2*sh; [[w.x,hw],[w.x+w.w-hw,hw]].forEach(function(q,i){ fR(c,q[0],w.y-1,q[1],w.h+2,i?'#5A3A2E':'#643F32'); for(var j=1;j<3;j++) fR(c,q[0]+q[1]*j/3-.4,w.y,.9,w.h,'#3C241D'); fR(c,q[0],w.y+14,q[1],5,'#432A22'); fR(c,q[0],w.y+w.h-22,q[1],5,'#432A22'); });
      if(sh>=1){ fR(c,w.x+w.w/2-6,w.y+w.h/2-3,12,5,'#B08A4E'); fR(c,w.x+w.w/2-.5,w.y,1,w.h,'#2B1914'); } }
  });
}
/* 窗外的天光斜着落在地上：一层套一层，边上是软的。[窗左, 窗右, 地上右, 地上左] */
function moonBeam(q,a){ inSk(RSK,RF,function(c){ var g=c.createLinearGradient(80,230,190,600), n=9, z; g.addColorStop(0,'rgba(176,202,246,'+(.062*a)+')'); g.addColorStop(.7,'rgba(176,202,246,'+(.026*a)+')'); g.addColorStop(1,'rgba(176,202,246,0)'); c.fillStyle=g; for(z=0;z<n;z++){ var u=z/n; c.beginPath(); c.moveTo(q[0]-3+u*18,200); c.lineTo(q[1]+3-u*18,200); c.lineTo(q[2]+16-u*70,612); c.lineTo(q[3]-16+u*70,612); c.closePath(); c.fill(); } }); }
/* 整间屋子。o.L / o.R 两扇窗（见上头两个函数）；o.fire 火多旺；o.hw 那一声多响；o.marks 墙上划到第几道；o.zq 这一场镜头最近推到几倍 */
function roomW(t,o){
  /* 镜头推近、只看得见床边那一块的时候，换一张更细的 */
  o=o||{}; var vb=viewX(0), vc=viewY(0), rb=REG.bed, near=!o.reg&&o.near!==0&&CAM.z>1.45&&vb[0]>rb[0]+34&&vb[1]<rb[0]+rb[2]-2&&vc[0]>rb[1]&&vc[1]<rb[1]+rb[3]; if(near) o.reg='bed';
  var zq=near?2.05:(o.zq||1.25), LO=o.L||{}, RO=o.R||{}, jt=o.hw>0?((Math.floor(t*22)%2)?.7:-.7)*o.hw:0;
  if(jt) CAM.y+=jt;
  windowW(t,LWN,LO); windowW(t,RWN,RO);
  /* 道道划满了，墙和道道就并成一张；还在一道一道添的时候才分两层贴 */
  var rg=REG[o.reg||'all'], mk=o.marks===undefined?MARKS_N:o.marks, all=mk>=MARKS_N;
  blit(layer((all?'roomM':'room')+(o.reg||''),rg[0],rg[1],rg[2],rg[3],zq,all?roomMarked:roomStatic),RSK,RF);
  if(!all) marksW(mk,zq,o.reg);
  if(o.on>0) marksW(o.on,zq,o.reg,'on',o.onA);
  shuttersW(t,LWN,LO); shuttersW(t,RWN,RO);
  hearthFire(t,o.fire===undefined?1:o.fire,o.hw||0);
  if(jt) CAM.y-=jt;
}
/* 屋里的明暗：火光一圈暖，四边压暗。lights 是另外几处亮的 [x, y, 半径, 几成] */
function roomLight(t,o){
  o=o||{}; var f=(o.fire===undefined?1:o.fire), fl=.94+.06*Math.sin(t*9)+.04*Math.sin(t*23), hw=o.hw||0;
  nightVeil((o.dark===undefined?.5:o.dark),[[180,440,250*fl*(1-.25*hw),f]].concat(o.lights||[]),'14,8,20',[[180,430,(226+30*Math.sin(t*3))*fl,'#FF7A2E',.26*f*(1-.5*hw)],[180,428,92,'#FFB95C',.26*f*(1-.5*hw)]]);
}
