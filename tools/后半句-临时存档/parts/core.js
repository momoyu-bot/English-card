var W=360, H=640, TAU=Math.PI*2;
var cv=document.getElementById('film'), MAIN=cv.getContext('2d'), ctx=MAIN;
var S=1;
var SANS='-apple-system,BlinkMacSystemFont,"PingFang SC","Hiragino Sans GB","Noto Sans CJK SC","Microsoft YaHei","WenQuanYi Zen Hei",sans-serif';
var SERIF='"Songti SC","STSong","Noto Serif CJK SC","Source Han Serif SC","SimSun","Noto Sans CJK SC","WenQuanYi Zen Hei",serif';
/* ---------- 场次和字幕：从下面的字幕本里读 ----------
   data-k：不写的是旁白，印在画面最底下；la 是书里的原话（拉丁文），印在画面上头；p 是话泡；end 是最后一句。<br> 是换行。 */
var SCENES=[], TOTAL=0, CUR=null, CAPID={};
Array.prototype.forEach.call(document.querySelectorAll('.sc'),function(el){
  var d=el.dataset;
  var sc={id:d.scene, dur:+d.dur, chipText:d.chip||'', start:TOTAL, caps:[], el:el};
  Array.prototype.forEach.call(el.querySelectorAll('p[data-t]'),function(p){
    var a=p.dataset.t.split('-'), box=document.createElement('div');
    box.innerHTML=p.innerHTML.replace(/<br\s*\/?>/gi,'\n');
    var c={t0:+a[0], t1:+a[1], text:p.textContent.trim(), say:box.textContent.replace(/^\s+|\s+$/g,''),
      el:p, k:p.dataset.k||'', who:p.dataset.who||'', id:p.dataset.id||''};
    sc.caps.push(c); if(c.id) CAPID[c.id]=c;
  });
  TOTAL+=sc.dur; SCENES.push(sc);
});
function sceneStart(id){ for(var i=0;i<SCENES.length;i++) if(SCENES[i].id===id) return SCENES[i].start; return 0; }
function T(id,lt){ return sceneStart(id)+lt; }
/* ---------- 画笔：有一台镜头，世界坐标经过它才落到屏幕上 ---------- */
function setup(pxW){
  pxW=Math.max(180,Math.round(pxW));
  cv.width=pxW; cv.height=Math.round(pxW*H/W); S=cv.width/W;
}
var CAM={x:180,y:320,z:1}, MIR=null, OX=0, OY=0;   /* OX、OY：这一张牌摆在桌布上的哪儿（牌里头的东西按牌自己的坐标画） */
function cam(x,y,z){ CAM.x=x; CAM.y=y; CAM.z=z; }
function flat(){ cam(180,320,1); }
function fy(y){ return MIR===null?y:2*MIR-y; }
function X(x){ return ((x+OX-CAM.x)*CAM.z+180)*S; }
function Y(y){ return ((fy(y)+OY-CAM.y)*CAM.z+320)*S; }
function worldT(){
  var z=CAM.z*S;
  if(MIR!==null) ctx.setTransform(z,0,0,-z,((OX-CAM.x)*CAM.z+180)*S,((2*MIR+OY-CAM.y)*CAM.z+320)*S);
  else ctx.setTransform(z,0,0,z,((OX-CAM.x)*CAM.z+180)*S,((OY-CAM.y)*CAM.z+320)*S);
}
/* 屏幕上画（不跟镜头） */
function screen(fn){ var c=[CAM.x,CAM.y,CAM.z]; flat(); fn(); cam(c[0],c[1],c[2]); }
var A=1;
/* 方块：先乘镜头和屏幕的倍数，再取整到真像素，格子和格子之间不漏缝 */
function R(x,y,w,h,c,a){
  var al=(a===undefined?1:a)*A; if(al<=0) return;
  ctx.setTransform(1,0,0,1,0,0);
  ctx.globalAlpha=al>1?1:al; ctx.fillStyle=c;
  var x0=Math.round(X(x)), x1=Math.round(X(x+w)), ya=Math.round(Y(y)), yb=Math.round(Y(y+h));
  var y0=Math.min(ya,yb), y1=Math.max(ya,yb);
  if(x1>x0&&y1>y0) ctx.fillRect(x0,y0,x1-x0,y1-y0);
  ctx.globalAlpha=1;
}
function veilAll(c,a){ if(a<=0) return; ctx.setTransform(1,0,0,1,0,0); ctx.globalAlpha=a>1?1:a; ctx.fillStyle=c; ctx.fillRect(0,0,cv.width,cv.height); ctx.globalAlpha=1; }
/* 只在世界里的一块长方形里画（一层的雪落不到下一层去） */
function clipWorld(x,y,w,h,fn){
  ctx.save(); ctx.setTransform(1,0,0,1,0,0);
  ctx.beginPath(); ctx.rect(X(x),Y(y),X(x+w)-X(x),Y(y+h)-Y(y)); ctx.clip();
  fn(); ctx.restore();
}
function roundPathOn(c,x,y,w,h,r){
  r=Math.max(0,Math.min(r,w/2,h/2));
  c.moveTo(x+r,y); c.arcTo(x+w,y,x+w,y+h,r); c.arcTo(x+w,y+h,x,y+h,r);
  c.arcTo(x,y+h,x,y,r); c.arcTo(x,y,x+w,y,r); c.closePath();
}
function roundPath(x,y,w,h,r){ roundPathOn(ctx,x,y,w,h,r); }
function dot(x,y,r,c,a){
  a=(a===undefined?1:a)*A; if(a<=0||r<=0) return;
  worldT(); ctx.globalAlpha=a>1?1:a; ctx.fillStyle=c;
  ctx.beginPath(); ctx.arc(x,y,r,0,TAU); ctx.fill();
  ctx.globalAlpha=1; ctx.setTransform(1,0,0,1,0,0);
}
function ell(x,y,rx,ry,c,a,rot){
  a=(a===undefined?1:a)*A; if(a<=0) return;
  worldT(); ctx.globalAlpha=a>1?1:a;
  ctx.beginPath(); ctx.ellipse(x,y,Math.max(.01,rx),Math.max(.01,ry),rot||0,0,TAU);
  ctx.fillStyle=c; ctx.fill();
  ctx.globalAlpha=1; ctx.setTransform(1,0,0,1,0,0);
}
function ring(x,y,r,c,lw,a){
  a=(a===undefined?1:a)*A; if(a<=0||r<=0) return;
  worldT(); ctx.globalAlpha=a>1?1:a; ctx.strokeStyle=c; ctx.lineWidth=lw||1;
  ctx.beginPath(); ctx.arc(x,y,r,0,TAU); ctx.stroke();
  ctx.globalAlpha=1; ctx.setTransform(1,0,0,1,0,0);
}
function ringE(x,y,rx,ry,c,lw,a){
  a=(a===undefined?1:a)*A; if(a<=0) return;
  worldT(); ctx.globalAlpha=a>1?1:a; ctx.strokeStyle=c; ctx.lineWidth=lw||1;
  ctx.beginPath(); ctx.ellipse(x,y,Math.max(.01,rx),Math.max(.01,ry),0,0,TAU); ctx.stroke();
  ctx.globalAlpha=1; ctx.setTransform(1,0,0,1,0,0);
}
function line(pts,c,lw,a){
  a=(a===undefined?1:a)*A; if(a<=0) return;
  worldT(); ctx.globalAlpha=a>1?1:a; ctx.strokeStyle=c; ctx.lineWidth=lw||1;
  ctx.lineJoin='round'; ctx.lineCap='round';
  ctx.beginPath(); ctx.moveTo(pts[0],pts[1]); for(var i=2;i<pts.length;i+=2) ctx.lineTo(pts[i],pts[i+1]);
  ctx.stroke(); ctx.lineCap='butt';
  ctx.globalAlpha=1; ctx.setTransform(1,0,0,1,0,0);
}
/* 一次画一堆同色的：圆点 [x,y,r]、椭圆 [x,y,rx,ry,rot]、线 [x0,y0,x1,y1,…]、方块 [x,y,w,h] */
function dots(list,c,a){
  a=(a===undefined?1:a)*A; if(a<=0||!list.length) return;
  worldT(); ctx.globalAlpha=a>1?1:a; ctx.fillStyle=c; ctx.beginPath();
  for(var i=0;i<list.length;i++){ var d=list[i]; ctx.moveTo(d[0]+d[2],d[1]); ctx.arc(d[0],d[1],d[2],0,TAU); }
  ctx.fill(); ctx.globalAlpha=1; ctx.setTransform(1,0,0,1,0,0);
}
function lines(list,c,lw,a){
  a=(a===undefined?1:a)*A; if(a<=0||!list.length) return;
  worldT(); ctx.globalAlpha=a>1?1:a; ctx.strokeStyle=c; ctx.lineWidth=lw||1; ctx.lineJoin='round'; ctx.lineCap='round'; ctx.beginPath();
  for(var i=0;i<list.length;i++){ var l=list[i]; ctx.moveTo(l[0],l[1]); for(var k=2;k<l.length;k+=2) ctx.lineTo(l[k],l[k+1]); }
  ctx.stroke(); ctx.lineCap='butt'; ctx.globalAlpha=1; ctx.setTransform(1,0,0,1,0,0);
}
function rects(list,c,a){
  a=(a===undefined?1:a)*A; if(a<=0||!list.length) return;
  worldT(); ctx.globalAlpha=a>1?1:a; ctx.fillStyle=c; ctx.beginPath();
  for(var i=0;i<list.length;i++){ var r=list[i]; ctx.rect(r[0],r[1],r[2],r[3]); }
  ctx.fill(); ctx.globalAlpha=1; ctx.setTransform(1,0,0,1,0,0);
}
function poly(pts,c,a){
  a=(a===undefined?1:a)*A; if(a<=0) return;
  worldT(); ctx.globalAlpha=a>1?1:a; ctx.fillStyle=c;
  ctx.beginPath(); ctx.moveTo(pts[0],pts[1]); for(var i=2;i<pts.length;i+=2) ctx.lineTo(pts[i],pts[i+1]);
  ctx.closePath(); ctx.fill();
  ctx.globalAlpha=1; ctx.setTransform(1,0,0,1,0,0);
}
function rgbOf(h){ var n=parseInt(h.slice(1),16); return [n>>16&255,n>>8&255,n&255]; }
function hexA(h,a){ var c=rgbOf(h); return 'rgba('+c[0]+','+c[1]+','+c[2]+','+clamp(a)+')'; }
/* 一团光：月亮、灯、太阳。只填看得见的那一块（照《千真万确》） */
function glowAt(x,y,r,c,a){
  a=(a===undefined?1:a)*A; if(a<=0||r<=0) return;
  var gx=viewX(0), gy=viewY(0), gx0=Math.max(x-r,gx[0]), gx1=Math.min(x+r,gx[1]), gy0=Math.max(y-r,gy[0]), gy1=Math.min(y+r,gy[1]);
  if(gx1<=gx0||gy1<=gy0) return;
  worldT(); var g=ctx.createRadialGradient(x,y,0,x,y,r);
  g.addColorStop(0,hexA(c,a)); g.addColorStop(.45,hexA(c,a*.35)); g.addColorStop(1,hexA(c,0));
  ctx.fillStyle=g; ctx.fillRect(gx0,gy0,gx1-gx0,gy1-gy0);
  ctx.setTransform(1,0,0,1,0,0);
}
/* 世界里一块竖着渐变的长方形 */
function grad(x,y,w,h,stops,a){
  a=(a===undefined?1:a)*A; if(a<=0) return;
  worldT(); var g=ctx.createLinearGradient(0,y,0,y+h);
  stops.forEach(function(s){ g.addColorStop(s[0],s[1]); });
  ctx.globalAlpha=a>1?1:a; ctx.fillStyle=g; ctx.fillRect(x,y,w,h);
  ctx.globalAlpha=1; ctx.setTransform(1,0,0,1,0,0);
}
function clamp(v){return v<0?0:v>1?1:v;}
function lerp(a,b,p){return a+(b-a)*p;}
function smooth(p){p=clamp(p);return p*p*(3-2*p);}
function inR(t,a,b){return t>=a&&t<b;}
function rng(seed){return function(){seed|=0;seed=seed+0x6D2B79F5|0;var t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
/* ✧：四个尖儿的小星 */
function star4(x,y,r,c,a){
  var p=[], k=r*.3;
  [[0,-r],[k,-k],[r,0],[k,k],[0,r],[-k,k],[-r,0],[-k,-k]].forEach(function(q){ p.push(x+q[0],y+q[1]); });
  poly(p,c,a);
}
/* 镜头关键帧：[[秒, x, y, 放大]]，中间平滑过去，放大按比例走 */
function ck(t,keys){
  if(t<=keys[0][0]) return keys[0].slice(1);
  for(var i=1;i<keys.length;i++){
    if(t<keys[i][0]){
      var a=keys[i-1], b=keys[i], p=smooth((t-a[0])/(b[0]-a[0]));
      return [lerp(a[1],b[1],p), lerp(a[2],b[2],p), a[3]*Math.pow(b[3]/a[3],p)];
    }
  }
  return keys[keys.length-1].slice(1);
}
function camK(t,keys){ var k=ck(t,keys); cam(k[0],k[1],k[2]); }
/* 一样跟着关键帧走，但是一格一格地跳（给小萌物身上的东西用，宪法：steps，不要 ease） */
function kvS(t,keys,n){
  if(t<=keys[0][0]) return keys[0][1];
  for(var i=1;i<keys.length;i++){
    if(t<keys[i][0]){ var a=keys[i-1], b=keys[i], p=Math.floor(clamp((t-a[0])/(b[0]-a[0]))*(n||8))/(n||8); return lerp(a[1],b[1],p); }
  }
  return keys[keys.length-1][1];
}
function stepP(t,t0,d,n){ return Math.floor(clamp((t-t0)/d)*(n||8))/(n||8); }
/* 一张循环换的帧表：[[帧, 停几秒], …] */
function cyc(t,t0,list){
  var tot=0, i; for(i=0;i<list.length;i++) tot+=list[i][1];
  var u=((t-t0)%tot+tot)%tot;
  for(i=0;i<list.length;i++){ if(u<list[i][1]) return list[i][0]; u-=list[i][1]; }
  return list[0][0];
}
function blinkOn(t,per,off){ return ((t+off)%per)<.14; }
function fade(t,t0,t1,f){ f=f||.2; return Math.min(clamp((t-t0)/f),clamp((t1-t)/f)); }
/* ---------- 字 ---------- */
var SEG=(typeof Intl!=='undefined'&&Intl.Segmenter)?new Intl.Segmenter('zh',{granularity:'grapheme'}):null;
function chars(s){
  if(SEG) return Array.from(SEG.segment(s),function(x){ return x.segment; });
  return s.match(/[\s\S][̀-ͯ️‍]*/g)||[];
}
/* 世界里的字（跟着镜头放大）。al 可以是 center / right */
function wt(s,x,y,o){
  var a=(o.a===undefined?1:o.a)*A; if(a<=0||!s) return;
  var size=o.size*CAM.z*S;
  ctx.setTransform(1,0,0,1,0,0);
  ctx.font=(o.it?'italic ':'')+(o.wt||400)+' '+size+'px '+(o.fam||SANS);
  ctx.fillStyle=o.c; ctx.globalAlpha=a>1?1:a;
  ctx.textBaseline=o.bl||'alphabetic'; ctx.textAlign=o.al||'left';
  if(o.glow){ ctx.shadowColor=o.glow; ctx.shadowBlur=4*S; }
  if(MIR!==null){ var yy=Y(y); ctx.setTransform(1,0,0,-1,0,2*yy); ctx.fillText(s,X(x),yy); ctx.setTransform(1,0,0,1,0,0); }
  else ctx.fillText(s,X(x),Y(y));
  ctx.shadowBlur=0; ctx.shadowColor='rgba(0,0,0,0)';
  ctx.globalAlpha=1;
}
function lsWidth(s,ls){ var w=0, a=chars(s); a.forEach(function(ch){ w+=ctx.measureText(ch).width; }); return w+ls*Math.max(0,a.length-1); }
function spaced(s,cx,y,ls){
  var a=chars(s), x=cx-lsWidth(s,ls)/2;
  a.forEach(function(ch){ ctx.fillText(ch,x,y); x+=ctx.measureText(ch).width+ls; });
}
var PUNCT='，。、！？；：…—」』）,:.!?';
var BREAK='，。？！…—：；,:';
function wrap(s,max,mw){
  mw=mw||function(x){ return ctx.measureText(x).width; };
  if(mw(s)<=max) return [s];
  var a=chars(s), best=-1, mid=a.length/2, i;
  for(i=1;i<a.length-1;i++){
    if(BREAK.indexOf(a[i])>=0 && PUNCT.indexOf(a[i+1])<0){
      if(best<0||Math.abs(i+1-mid)<Math.abs(best-mid)) best=i+1;
    }
  }
  if(best>0){
    var l=a.slice(0,best).join(''), r=a.slice(best).join('');
    if(mw(l)<=max&&mw(r)<=max) return [l,r];
  }
  var out=[], cur='';
  a.forEach(function(k){
    var t=cur+k;
    if(cur&&mw(t)>max&&PUNCT.indexOf(k)<0){ out.push(cur); cur=k; } else cur=t;
  });
  if(cur) out.push(cur);
  return out;
}
/* 数字往上冒（小紫在数） */
function popNum(s,x,y,t,t0,d,c,size,glow){
  if(!inR(t,t0,t0+d)) return;
  var u=t-t0, k=u<.1?1.25:1, a=Math.min(1,(t0+d-t)/.35);
  wt(s,x,y-stepP(t,t0,d,8)*7,{size:(size||10)*k,wt:700,c:c,al:'center',a:a,fam:SERIF,glow:glow});
}
/* 睡着的：头顶冒 z z Z */
function zzT(t,x,y,ph,c,size){
  var u=((t+(ph||0))%2.4)/2.4, s=Math.floor(u*6), sz=size||9, a=u<.8?1:(1-u)*5;
  ['z','z','Z'].forEach(function(g,i){
    if(s<i) return;
    wt(g,x+i*sz*.62,y-i*sz*.55-s*1.2,{size:sz*(i===2?1.15:.9),wt:700,c:c||'#C9C2B4',a:a*(.55+.15*i),fam:SANS});
  });
}
/* ---------- 六只：照店里的造型宪法；宝这一回说了底模可以变形 ---------- */
var MC=3, FR=13.5, CK=.34;
/* Clawd：Code 版宪法的尺子，本体站姿（踩角）：四条腿的外沿和壳的左右边齐平。
   宪法的底图里，壳 x 44～191、y 50～148，钳子贴在壳两边，四条腿 y 148～169，眼睛 x 70、158。
   o.la / o.ra：左、右钳整块往下挪几格（负数是往上举）；
   o.flop：四条腿收进壳底下（0～1），壳、钳子、眼睛跟着落下来，形状一格不改；
   o.legs：四条腿一起抻到多长（尺子上的格，本来是 21），壳、钳子、眼睛整块跟着往上抬，脚底不动；
   o.legL：四条腿各抻多长（从左数：外、内、内、外）。最长的那条踩地，短的悬着；跑起来是四条腿轮着短一截；
   o.wide：背抻长几格；o.noClaw / o.noEyes：不画钳子、眼睛；
   o.back：转到背面，不画眼睛和腮红；
   o.rot：整只转几度，绕着身子当中转：宪法里「整体旋转」那一条（鞠躬、往后仰着拽网）；
   o.sx / o.sy：整只按脚底左右、上下压扁拉长（宝说了底模可以变形）；
   缩小、长大：整只乘同一个数（宪法：放大缩小时整只乘同一个数） */
var CL_C='#d47f59', CL_INK='#120d1d', CL_BLUSH='#F98F8F';
var SNOWC='#F6F9FC';
var CL_EYES={
  bar:[[70,78,8,21],[158,78,8,21]],
  smile:[[62,88,8,8],[70,80,8,11],[78,88,8,8],[150,88,8,8],[158,80,8,11],[166,88,8,8]],
  shut:[[62,86,24,8],[150,86,24,8]],
  squeeze:[[62,78,8,7],[70,85,16,7],[62,92,8,7],[166,78,8,7],[150,85,16,7],[166,92,8,7]],
  left:[[62,78,8,21],[150,78,8,21]],
  right:[[78,78,8,21],[166,78,8,21]],
  up:[[70,70,8,21],[158,70,8,21]],
  down:[[70,86,8,21],[158,86,8,21]],
  upL:[[62,70,8,21],[150,70,8,21]],
  upR:[[78,70,8,21],[166,70,8,21]]
};
var CL_LEGS=[44,68,152,176];
function clawdLegs(o){ var lg=o.legs===undefined?21:o.legs; return o.legL||[lg,lg,lg,lg]; }
function clawdUp(o){ var L=clawdLegs(o); return Math.max(L[0],L[1],L[2],L[3])-21; }
/* o.wide：壳从正当中多出来几格宽（按底图的格算）。当中那一列往两边多抄几列：
   左眼、左边两条腿、左钳不动，右眼、右边两条腿、右钳整块往右挪，眼睛、腿、钳子的大小一格不改（跟 momoyu 的 stretch 一个意思）。
   （宝说了底模可以变形） */
function clawdParts(o){
  var la=o.la||0, ra=o.ra||0, C=o.sil||o.bodyC||CL_C, fl=clamp(o.flop||0)*21, p=[], wd=Math.max(0,o.wide||0);
  var LL=clawdLegs(o), up=Math.max(LL[0],LL[1],LL[2],LL[3])-21, sh=fl-up;
  LL.forEach(function(L,i){ if(L-fl>0) p.push([CL_LEGS[i]+(i>=2?wd:0),148+sh,15,L-fl,C]); });
  p.push([44,50+sh,147+wd,98,C]);
  /* o.reachL / o.reachR：左、右钳往外接长几格（按底图的格子算），粗细、高低不变 */
  var rl=Math.max(0,o.reachL||0), rr=Math.max(0,o.reachR||0);
  /* o.clawC：两只钳子的颜色（不写就跟壳一样）；影子照样用影子的颜色 */
  var CC=o.sil||o.clawC||C;
  if(!o.noClaw){ p.push([20-rl,99+la+sh,24+rl,21,CC]); p.push([191+wd,99+ra+sh,25+rr,21,CC]); }
  p.cy=99+sh; p.cxD=118+wd/2;
  if(o.sil) return p;
  if(!o.back&&!o.noEyes){
    (CL_EYES[o.eyes||'bar']).forEach(function(e){ p.push([e[0]+(e[0]>=118?wd:0),e[1]+sh,e[2],e[3],o.eyeC||CL_INK]); });
    if(o.blush>0){ p.push([44,101+sh,22,13,CL_BLUSH,o.blush]); p.push([169+wd,101+sh,22,13,CL_BLUSH,o.blush]); }
  }
  return p;
}
/* 按「身子中线 x、脚底 y」放；k 是一格多大 */
function clawdAt(cx,foot,o,k){
  k=k||CK; o=o||{};
  var sx=o.sx===undefined?1:o.sx, sy=o.sy===undefined?1:o.sy;
  var parts=clawdParts(o), cxD=parts.cxD;
  if(o.rot||sx!==1||sy!==1){
    var al=A; if(al<=0) return;
    if(Math.abs(sx)<.06) sx=sx<0?-.06:.06;
    var cyD=parts.cy;
    worldT(); ctx.translate(cx,foot); ctx.scale(sx,sy); ctx.translate(0,-(169-cyD)*k);
    if(o.rot) ctx.rotate(o.rot*Math.PI/180);
    ctx.scale(k,k); ctx.translate(-cxD,-cyD);
    parts.forEach(function(q){ ctx.globalAlpha=clamp(al*(q[5]===undefined?1:q[5])); ctx.fillStyle=q[4]; ctx.fillRect(q[0],q[1],q[2],q[3]); });
    ctx.globalAlpha=1; ctx.setTransform(1,0,0,1,0,0); return;
  }
  var x=cx-cxD*k, y=foot-169*k;
  parts.forEach(function(q){ R(x+q[0]*k,y+q[1]*k,q[2]*k,q[3]*k,q[4],q[5]); });
}
/* 钳子的正当中、壳顶在哪儿（腿抻长、收进去、背抻长都算进去）；k 是一格多大 */
function clawHand(cx,foot,side,o,k){ o=o||{}; k=k||CK; var wd=Math.max(0,o.wide||0), up=clawdUp(o)-clamp(o.flop||0)*21, d=side==='L'?(o.la||0):(o.ra||0);
  return [cx+((side==='L'?32:203.5+wd)-118-wd/2)*k, foot+(109.5+d-up-169)*k]; }

/* 小脸蛋：实测版宪法，缝是挖空的；眨眼只把缝压扁。o.mx：镜子里照出来的那一份，整颗左右翻过来（缝到了左上）；
   o.back：转过去的那一面，没有缝，一整个圆；
   o.sx / o.sy：压扁、拉长（整颗一起）；o.ring：暗的地方外面一圈浅环 */
var FACE=['#FF309B','#9159FE','#000000'];
function slit(cx,cy,w,h,deg){
  ctx.save(); ctx.translate(cx,cy); ctx.rotate(deg*Math.PI/180);
  roundPathOn(ctx,-w/2,-h/2,w,h,Math.min(w,h)/2);
  ctx.restore();
}
function face(cx,cy,r,col,o){
  o=o||{}; if(A<=0) return;
  var h=.418*(1-.8*clamp(o.bl||0));
  /* o.sk：歪。按脚底错切：脚不动，越往上往右挪得越多（正数往右）。圆歪了就是一颗斜着的蛋，缝跟着一起歪 */
  worldT(); ctx.translate(cx,cy); if(o.sk) ctx.transform(1,0,-o.sk,1,o.sk*r*(o.sy||1),0); if(o.mx) ctx.scale(-1,1); ctx.scale(o.sx||1,o.sy||1); ctx.rotate((o.rot||0)*Math.PI/180);
  ctx.globalAlpha=A>1?1:A;
  /* o.flat：头顶撞平了几成（0～1）。圆还是那个圆，只是顶上切掉一截，跟着整颗一起转；缝照样挖空 */
  var flatOn=o.flat>0&&!o.sil;
  if(flatOn){ ctx.save(); ctx.beginPath(); ctx.rect(-r*3,-r*(1-.3*clamp(o.flat)),r*6,r*6); ctx.clip(); }
  /* 暗的地方垫一张浅色的底（贴纸的纸边）：外头露一圈，两道缝挖空了，透出来的也是它 */
  if(o.ring){
    ctx.beginPath(); ctx.arc(0,0,r+1.8,0,TAU);
    ctx.fillStyle=o.ring; ctx.fill();
  }
  ctx.beginPath(); ctx.arc(0,0,r,0,TAU);
  if(!o.sil&&!o.back){
    slit(.194*r,-.416*r,.194*r,h*r,-26.2);
    slit(.626*r,-.497*r,.129*r,h*r,-26.5);
  }
  ctx.fillStyle=o.sil||col; ctx.fill('evenodd');
  /* o.snow：头上落了几成雪（0～1，从上往下盖）。雪一直落在上头，不跟着整颗转；缝照样挖空，透出后头 */
  if(o.snow>0&&!o.sil&&!o.back){
    ctx.save(); ctx.rotate(-(o.rot||0)*Math.PI/180);
    ctx.beginPath(); ctx.arc(0,0,r,0,TAU); ctx.clip();
    ctx.beginPath(); ctx.moveTo(-r-1,-r-1); ctx.lineTo(r+1,-r-1);
    var sb=-r+2*r*clamp(o.snow);
    for(var q=6;q>=0;q--){ var qx=-r-1+(2*r+2)*q/6; ctx.lineTo(qx,sb+((q%2)?r*.12:-r*.04)); }
    ctx.closePath();
    ctx.rotate((o.rot||0)*Math.PI/180);
    slit(.194*r,-.416*r,.194*r,h*r,-26.2);
    slit(.626*r,-.497*r,.129*r,h*r,-26.5);
    ctx.fillStyle=SNOWC; ctx.fill('evenodd'); ctx.restore();
  }
  if(flatOn) ctx.restore();
  ctx.globalAlpha=1; ctx.setTransform(1,0,0,1,0,0);
}
function idleRot(t,i){ return -8+(((Math.floor(t/.9)+i)%2)?3:0); }

/* StashYu 和 FetchMo：momoyu 宪法的格子图，逐格照抄。hc 是头和身子的正当中在第几列（放的时候对着它） */
var FOX={rows:[".D..........D.......",".DM........MD.......",".MCM......MCM...CC..",".MMMMMMMMMMMM..CCCC.",".MMEEMMMMEEMM..MMMM.",".MMEEMMMMEEMM..MMMMM","CCCCCCDDCCCCCC.MMMMM","..CCCCCCCCCC..MMMMM.","....MMCCMM...MMMMM..","....MMCCMM..MMMMM...","....MMMMMM.MMMMM....","....DDMMDDMMMM......","...................."],
  pal:{M:'#E2552B',C:'#FFF3E3',D:'#3B2520',U:'#B98B52',W:'#6FB2E4',K:'#F6F9FC',G:'#5E9A7C',g:'#9CC7AE',Y:'#EDBE3F',T:'#CDD3DC',P:'#FFC2E2',H:'#1C1A24',V:'#C2649E'}, line:'#3B2520', eye:'#3B2520',
  eyes:[[3,4],[9,4]], blush:[[2,6],[11,6]], blushC:'#F59A8C', mid:8, hc:10};
var CAT={rows:["....................","........X........X..",".......XXX......XXX.","........MMMMMMMMMM..",".......MMMMMMMMMMMM.",".......MEEMMMMMMEEM.",".....X.MEEMXXXXMEEM.","....X..MMMMMXXMMMMM.","....X...MMMMMMMMMM..","....X...MMMMMMMMMM..",".....X...MMMMMMMM...","......XXXXXM..MXX...","...................."],
  pal:{M:'#F3E7D6',X:'#4E382E',K:'#FBFDFF',I:'#2A3152',W:'#6FB2E4'}, line:'#4E382E', eye:'#79C0F0',
  eyes:[[8,5],[16,5]], blush:[[8,7],[17,7]], blushC:'#F2B8B0', mid:8, hc:12};
/* 尾巴 DLC：整张换，跟换眼睛一样 */
var FOX_TAP=[".D..........D.......",".DM........MD.......",".MCM......MCM.CC....",".MMMMMMMMMMMM.CCCC..",".MMEEMMMMEEMM..MMMM.",".MMEEMMMMEEMM..MMMMM","CCCCCCDDCCCCCC.MMMMM","..CCCCCCCCCC..MMMMM.","....MMCCMM...MMMMM..","....MMCCMM..MMMMM...","....MMMMMM.MMMMM....","....DDMMDDMMMM......","...................."];
var FOX_IN=[".D..........D.......",".DM........MD.......",".MCM......MCM..CC...",".MMMMMMMMMMMM.CCCC..",".MMEEMMMMEEMM.MMMM..",".MMEEMMMMEEMM.MMMMM.","CCCCCCDDCCCCCC.MMMMM","..CCCCCCCCCC..MMMMM.","....MMCCMM...MMMMM..","....MMCCMM..MMMMM...","....MMMMMM.MMMMM....","....DDMMDDMMMM......","...................."];
var FOX_OUT=[".D..........D........",".DM........MD........",".MCM......MCM....CC..",".MMMMMMMMMMMM...CCCC.",".MMEEMMMMEEMM...MMMM.",".MMEEMMMMEEMM...MMMMM","CCCCCCDDCCCCCC.MMMMM.","..CCCCCCCCCC..MMMMM..","....MMCCMM...MMMMM...","....MMCCMM..MMMMM....","....MMMMMM.MMMMM.....","....DDMMDDMMMM.......","....................."];
var FOX_DROOP=[".D..........D........",".DM........MD........",".MCM......MCM........",".MMMMMMMMMMMM........",".MMEEMMMMEEMM........",".MMEEMMMMEEMM........","CCCCCCDDCCCCCC.......","..CCCCCCCCCC.........","....MMCCMM...MM......","....MMCCMM..MMMMM....","....MMMMMM.MMMMMMMCC.","....DDMMDDMMMMMMMCCCC","....................."];
var CAT_STR=["....................","........X........X..",".......XXX......XXX.","........MMMMMMMMMM..",".......MMMMMMMMMMMM.",".......MEEMMMMMMEEM.","....X..MEEMXXXXMEEM.","....X..MMMMMXXMMMMM.","....X...MMMMMMMMMM..","....X...MMMMMMMMMM..",".....X...MMMMMMMM...","......XXXXXM..MXX...","...................."];
var CAT_OUT=["....................","........X........X..",".......XXX......XXX.","........MMMMMMMMMM..",".......MMMMMMMMMMMM.",".......MEEMMMMMMEEM.","...X...MEEMXXXXMEEM.","....X..MMMMMXXMMMMM.","....X...MMMMMMMMMM..","....X...MMMMMMMMMM..",".....X...MMMMMMMM...","......XXXXXM..MXX...","...................."];
var CAT_UP=["....................","........X........X..",".....X.XXX......XXX.","....X...MMMMMMMMMM..","....X..MMMMMMMMMMMM.","....X..MEEMMMMMMEEM.","....X..MEEMXXXXMEEM.",".....X.MMMMMXXMMMMM.","......X.MMMMMMMMMM..",".......XMMMMMMMMMM..","........XMMMMMMMM...",".........XXM..MXX...","...................."];
/* 节奏照 DLC 里写的（只是参考）：点一下 0.9 / 0.18 / 0.18 / 0.18；来回摆每张 0.22；尖儿抖一下 0.8 / 0.14 / 0.14 / 0.14 */
var FOX_TAPTWO=[[FOX_TAP,.18],[FOX.rows,.18],[FOX_TAP,.18],[FOX.rows,9]];
var FOX_WAG=[[FOX.rows,.22],[FOX_IN,.22],[FOX.rows,.22],[FOX_OUT,.22]];
var CAT_TWITCH=[[CAT.rows,.8],[CAT_STR,.14],[CAT_OUT,.14],[CAT_STR,.14]];

var N4=[[0,0],[1,0],[0,1],[1,1]];
/* 宪法那张表里的几种眼睛；glanceL / glanceR 是「瞄」，往左或往右挪一整格；glanceU / glanceD 是同一种挪法，往上、往下 */
function eyeCells(e,i){
  switch(e){
    case 'blink':  return {c:[[0,1],[1,1]], k:'L'};
    case 'happy':  return {c:[[-1,1],[0,0],[1,0],[2,1]], k:'L'};
    case 'asleep': return {c:[[-1,0],[0,1],[1,1],[2,0]], k:'L'};
    case 'squeeze':return {c:i?[[1,-1],[0,0],[1,1]]:[[0,-1],[1,0],[0,1]], k:'L'};
    case 'blank':  return {c:i?[[0,1]]:[[1,1]], k:'E'};
    case 'wink':   return i?{c:[[-1,1],[0,0],[1,0],[2,1]], k:'L'}:{c:N4, k:'E'};
    case 'glanceL':return {c:N4.map(function(p){return [p[0]-1,p[1]];}), k:'E'};
    case 'glanceR':return {c:N4.map(function(p){return [p[0]+1,p[1]];}), k:'E'};
    case 'glanceD':return {c:N4.map(function(p){return [p[0],p[1]+1];}), k:'E'};
    case 'glanceU':return {c:N4.map(function(p){return [p[0],p[1]-1];}), k:'E'};
    default:       return {c:N4, k:'E'};
  }
}
/* StashYu 的尾巴占哪几格（本体和尾巴 DLC 的几张都对得上）；胖尾巴就是在这几格外面再长一圈（照《飞花令》） */
function foxTailCell(r,c){ return (r<=6&&c>=15)||(r===7&&c>=14)||(r>=8&&c>=10); }
var FOX_TOP=-8;
function foxGrow(r,c){ return r>=FOX_TOP&&r<=11&&((r<=6&&c>=14)||(r===7&&c>=13)||(r>=8&&c>=11)); }
/* 一格一个固定的乱数：夹着的东西东一格西一格，不排成一道一道 */
function cellHash(r,c){ var h=Math.imul(r+101,374761393)^Math.imul(c+101,668265263); h=Math.imul(h^(h>>>13),1274126177); return (h^(h>>>16))>>>0; }
/* fill：新长出来的那几圈里夹着什么（{k:'V'} 是一种紫红），每 n 格夹一格；k2 是隔几格再夹一种 */
/* 夹着几种：k、k2、k3 轮着来（一格一个固定的乱数挑） */
function fillKey(f,r,c){ var ks=[f.k]; if(f.k2) ks.push(f.k2); if(f.k3) ks.push(f.k3); if(f.k4) ks.push(f.k4); return ks[cellHash(c,r)%ks.length]; }
function fatten(g,n,fill,noTip){
  for(var k=0;k<n;k++){
    var add=[];
    Object.keys(g).forEach(function(rs){
      var r=+rs;
      Object.keys(g[r]).forEach(function(cs){
        var c=+cs, v=g[r][c]; if(!foxTailCell(r,c)||(v!=='M'&&v!=='C'&&v!=='U'&&v!=='W'&&v!=='K'&&v!=='G'&&v!=='g'&&v!=='Y'&&v!=='T'&&v!=='P'&&v!=='H'&&v!=='R'&&v!=='V')) return;
        if(v==='C'&&(noTip||k>=2)) return;   // 白尖最多跟着胖两圈；尾巴垂下来的时候白尖在底下，干脆不长，胖的是红的那一截
        [[1,0],[-1,0],[0,1],[0,-1]].forEach(function(d){
          var rr=r+d[0], cc=c+d[1];
          if((g[rr]&&g[rr][cc])||!foxGrow(rr,cc)) return;
          if(v==='C'&&(d[0]===1||d[1]===-1)) return;   // 白尖只往上、往右长，胖尾巴还是火红的
          add.push([rr,cc,v==='C'?'C':(fill&&cellHash(rr,cc)%(fill.n||3)===0)?fillKey(fill,rr,cc):'M']);
        });
      });
    });
    add.forEach(function(q){ var row=g[q[0]]||(g[q[0]]={}); if(!row[q[1]]||q[2]==='C') row[q[1]]=q[2]; });
  }
}
/* 甩尾巴去够：尾巴那几格整块往右挪，越往尾巴根挪得越少，尾巴根不动，空出来的拿身子的红补上（照《飞花令》） */
function reachTail(g,n){
  Object.keys(g).forEach(function(rs){
    var r=+rs, row=g[r], w=r<=7?1:r===8?.75:r===9?.5:r===10?.25:0, s=Math.round(n*w);
    if(s<=0) return;
    var cols=[], c;
    Object.keys(row).forEach(function(cs){ c=+cs; if(foxTailCell(r,c)||foxGrow(r,c)) cols.push(c); });
    if(!cols.length) return;
    cols.sort(function(a,b){ return a-b; });
    var vals=cols.map(function(cc){ return row[cc]; });
    cols.forEach(function(cc){ delete row[cc]; });
    cols.forEach(function(cc,j){ row[cc+s]=vals[j]; });
    if(r>=8) for(c=cols[0];c<cols[0]+s;c++) if(!row[c]) row[c]='M';
  });
}
/* FetchMo 学柴郡猫：从尾巴尖开始一格一格不画了。每一格离尾巴尖几步（八个方向都算一步），就排第几个没；
   眼睛那两块 2×2 里的眼睛格最后也不没（只剩一双蓝眼睛）。这只是「画不画这一格」，格子本身一格不改 */
var CAT_RANK=(function(){
  var rows=CAT.rows, rk={}, q=[[6,5]], i, mx=0;
  rk['6,5']=0;
  for(i=0;i<q.length;i++){
    var c=q[i], d=rk[c[0]+','+c[1]];
    for(var dr=-1;dr<=1;dr++) for(var dc=-1;dc<=1;dc++){
      if(!dr&&!dc) continue;
      var r=c[0]+dr, cc=c[1]+dc, key=r+','+cc;
      if(r<0||r>=rows.length||cc<0||cc>=rows[r].length||rk[key]!==undefined||rows[r][cc]==='.') continue;
      rk[key]=d+1; if(d+1>mx) mx=d+1; q.push([r,cc]);
    }
  }
  return {rk:rk, max:mx};
})();
function catEyeBlock(r,c){ return (r>=5&&r<=6)&&((c>=7&&c<=10)||(c>=15&&c<=18)); }
/* x,y 是格子图左上角；cell 是一格多大。o.rows 换尾巴那一张；o.eyes 换眼睛；o.blush 腮红；
   o.outline 先垫一圈一格宽的贴纸白边（宪法里「深色背景」那一条，算叠在外面的），o.outA 是这一圈有多实；
   o.fat：StashYu 尾巴胖几圈（o.top 最高长到第几行，不写是 FOX_TOP）；o.reach：StashYu 甩尾巴；o.stretch：身子中间那一行多抄几行，脚底不动；
   o.ch：一格画多高（落地压扁）；o.sil：影子；o.flip：整只左右翻过来（格子一格不改，只是照了个镜子）；
   o.vanish：FetchMo 没到几成（0～1）；o.onlyTail：StashYu 只画尾巴（把自己收进了尾巴），耳尖那两格搭在尾巴顶上 */
function momo(ch,x,y,cell,o){
  o=o||{};
  var rows=o.rows||ch.rows, g={}, r, c, k, chh=o.ch||cell, st=o.stretch|0, i, Wd=0;
  if(st>0){
    var nr=rows.slice(0,ch.mid+1); for(i=0;i<st;i++) nr.push(rows[ch.mid]);
    rows=nr.concat(rows.slice(ch.mid+1));
  }
  function put(r,c,v){ (g[r]||(g[r]={}))[c]=v; }
  for(r=0;r<rows.length;r++){
    if(rows[r].length>Wd) Wd=rows[r].length;
    for(c=0;c<rows[r].length;c++){ k=rows[r][c]; if(k!=='.') put(r,c,k); }
  }
  if(o.reach>0&&ch===FOX) reachTail(g,o.reach);
  if(o.fat&&ch===FOX){ var keepTop=FOX_TOP; if(o.top!==undefined) FOX_TOP=o.top; fatten(g,o.fat,o.fill,o.noTip); FOX_TOP=keepTop; }
  if(o.extra) o.extra(g);
  if(!o.sil){
    ch.eyes.forEach(function(p,i){
      N4.forEach(function(q){ put(p[1]+q[1],p[0]+q[0],'M'); });
      var e=eyeCells(o.eyes||'normal',i);
      e.c.forEach(function(q){ put(p[1]+q[1],p[0]+q[0],e.k); });
    });
    if(o.blush) ch.blush.forEach(function(p){ put(p[1],p[0],'B'); });
    /* o.snow：从上往下落了几成雪（0～1）。狐狸的火红、猫的奶白和四处深棕换成雪白；
       眼睛、狐狸的深棕（耳尖、鼻子、爪子）、猫脸上那块面罩不换：认得出来就靠这几格 */
    if(o.snow>0){
      var lim=Math.round(13*clamp(o.snow));
      Object.keys(g).forEach(function(rs){ var rr=+rs; if(rr>=lim) return; Object.keys(g[rs]).forEach(function(cs){
        var cc=+cs, v=g[rs][cs];
        if(v==='M'||(ch===FOX&&v==='C')||(ch===CAT&&v==='X'&&!((rr===6&&cc>=11&&cc<=14)||(rr===7&&cc>=12&&cc<=13)))) g[rs][cs]='K';
      }); });
    }
  }
  if(o.vanish>0&&ch===CAT){
    var lim=o.vanish*(CAT_RANK.max+1);
    Object.keys(g).forEach(function(rs){ Object.keys(g[rs]).forEach(function(cs){
      var rr=+rs, cc=+cs, v=g[rs][cs], rk=CAT_RANK.rk[rr+','+cc];
      if(catEyeBlock(rr,cc)&&(v==='E'||v==='L')) return;
      if(rk===undefined) rk=CAT_RANK.max;
      if(rk<lim) delete g[rs][cs];
    }); });
  }
  if(o.onlyTail&&ch===FOX){
    Object.keys(g).forEach(function(rs){ Object.keys(g[rs]).forEach(function(cs){
      var rr=+rs, cc=+cs; if(!(foxTailCell(rr,cc)||foxGrow(rr,cc))||rr>=10&&cc<12) delete g[rs][cs];
    }); });
    /* 尾巴顶上搭两只耳尖：一深一红，跟本体耳朵那两格一样 */
    var topR=99, topC=0; Object.keys(g).forEach(function(rs){ if(Object.keys(g[rs]).length&&+rs<topR) topR=+rs; });
    var cs2=Object.keys(g[topR]||{}).map(Number).sort(function(a,b){return a-b;}); topC=cs2.length?cs2[0]:15;
    put(topR-2,topC,'D'); put(topR-1,topC,'D'); put(topR-1,topC+1,'M');
    put(topR-2,topC+5,'D'); put(topR-1,topC+5,'D'); put(topR-1,topC+4,'M');
  }
  if(o.flip){
    var g2={};
    Object.keys(g).forEach(function(rs){ Object.keys(g[rs]).forEach(function(cs){ (g2[rs]||(g2[rs]={}))[Wd-1-(+cs)]=g[rs][cs]; }); });
    g=g2;
  }
  /* o.sk：歪。脚底那一行不动，越往上整行往右多挪一格两格（整格地挪，还是像素） */
  if(o.sk){
    var gk={};
    Object.keys(g).forEach(function(rs){ var rr=+rs, sh=Math.round(o.sk*(11-rr)); var row=g[rs], nr={}; Object.keys(row).forEach(function(cs){ nr[+cs+sh]=row[cs]; }); gk[rs]=nr; });
    g=gk;
  }
  /* o.cw：一格画多宽（钻窗户的时候挤窄），身子正当中不动 */
  var cw=o.cw||cell; if(cw!==cell) x+=((o.flip?Wd-ch.hc:ch.hc)+.5)*(cell-cw);
  function col(v){
    if(!v) return null;
    if(o.sil) return o.sil;
    return v==='E'?ch.eye : v==='L'?ch.line : v==='B'?ch.blushC : ch.pal[v];
  }
  var nrow=13+st, yb=y+13*cell-nrow*chh;   // 抻长、压扁的时候脚底不动
  /* 贴纸白边：所有的格子各往外垫一格，收成一条路径一次填上，叠着的地方不会更白 */
  var oa=o.outline?(o.outA===undefined?1:o.outA)*A:0;
  if(oa>0){
    ctx.setTransform(1,0,0,1,0,0); ctx.globalAlpha=oa>1?1:oa; ctx.fillStyle=o.outline; ctx.beginPath();
    for(r=-40;r<=nrow;r++){
      var orow=g[r]; if(!orow) continue;
      c=-16;
      while(c<=64){
        if(!orow[c]){c++;continue;}
        var e2=c; while(e2+1<=64&&orow[e2+1]) e2++;
        var ox0=Math.round(X(x+(c-1)*cw)), oy0=Math.round(Y(yb+(r-1)*chh)), ox1=Math.round(X(x+(e2+2)*cw)), oy1=Math.round(Y(yb+(r+2)*chh));
        ctx.rect(ox0,oy0,ox1-ox0,oy1-oy0);
        c=e2+1;
      }
    }
    ctx.fill(); ctx.globalAlpha=1;
  }
  for(r=-40;r<=nrow;r++){
    var row=g[r]; if(!row) continue;
    c=-16;
    while(c<=64){
      var cc=col(row[c]); if(!cc){c++;continue;}
      var c2=c; while(c2+1<=64&&col(row[c2+1])===cc) c2++;
      R(x+c*cw,yb+r*chh,(c2-c+1)*cw,chh,cc);
      c=c2+1;
    }
  }
}

/* 平常的样子：隔一会儿眨一下眼 */
function CL(t,cx,foot,o,k){ o=o||{}; if(!o.eyes&&!o.sil) o.eyes=blinkOn(t,5.1,2.6)?'shut':'bar'; clawdAt(cx,foot,o,k); }
function FC(t,i,cx,cy,o){
  o=o||{};
  face(cx,cy,o.r||FR,o.col||FACE[i],{rot:o.rot===undefined?idleRot(t,i):o.rot,
    bl:o.bl===undefined?(blinkOn(t,4.1+i*.6,i*1.3)?1:0):o.bl, ring:o.ring, sil:o.sil, sx:o.sx, sy:o.sy, back:o.back, snow:o.snow, mx:o.mx, flat:o.flat, sk:o.sk});
}
function FX(t,x,y,o,cell){ o=o||{}; if(!o.eyes&&!o.sil) o.eyes=blinkOn(t,3.7,.3)?'blink':'normal'; momo(FOX,x,y,cell||MC,o); }
function CT(t,x,y,o,cell){ o=o||{}; if(!o.eyes&&!o.sil) o.eyes=blinkOn(t,4.3,1.7)?'blink':'normal'; momo(CAT,x,y,cell||MC,o); }
/* 暗的地方：小脸蛋外面一圈浅环，momoyu 一圈贴纸白边（宪法里深色背景那一条）。亮的地方跟着天色淡掉 */
var RING='#F2ECDF', OUT='#F4F0E8';
function outA(){ return clamp((TD.lit-.25)/.35); }
function ringC(){ var a=outA(); return a>0?hexA(RING,a):null; }

/* ---------- 六只：按「身子中线 x、脚底 y」放；o.sc 是整只乘几（缩小、长大），momoyu 只取整数格 ---------- */
function cellOf(o){ return o.cell||Math.max(1,Math.round(MC*(o.sc||1))); }
function momoX0(ch,x,cell,o){
  var rows=(o&&o.rows)||ch.rows, Wd=0, i;
  for(i=0;i<rows.length;i++) if(rows[i].length>Wd) Wd=rows[i].length;
  return x-((o&&o.flip)?Wd-ch.hc:ch.hc)*cell;
}
function pCl(t,cx,foot,o){ o=o||{}; CL(t,cx,foot,o,CK*(o.sc||1)); }
function pFace(t,i,x,foot,o){
  o=o||{}; var sy=o.sy||1, r=o.r||FR*(o.sc||1); o.r=r;
  if(o.ring===undefined) o.ring=ringC();
  var cy=foot-r*sy-(o.dy||0);
  FC(t,i,x,cy,o);
  return cy;
}
function pFox(t,x,foot,o){
  o=o||{}; if(o.outline===undefined){ o.outline=OUT; o.outA=outA(); }
  var cell=cellOf(o), x0=momoX0(FOX,x,cell,o), y0=foot-12*cell;
  FX(t,x0,y0,o,cell);
  return [x0,y0,cell];
}
function pCat(t,x,foot,o){
  o=o||{}; if(o.outline===undefined){ o.outline=OUT; o.outA=outA(); }
  var cell=cellOf(o), x0=momoX0(CAT,x,cell,o), y0=foot-12*cell;
  CT(t,x0,y0,o,cell);
  return [x0,y0,cell];
}
/* 猫嘴（叼东西的地方：鼻子底下那两格）、狐狸尾巴尖（白尖那一团）在哪儿；x, foot 跟 pCat / pFox 一样 */
function catMouth(x,foot,o){ o=o||{}; var cell=cellOf(o), x0=momoX0(CAT,x,cell,o), st=o.stretch|0;
  return [x0+(o.flip?(20-13):13)*cell, foot-12*cell+(8-st)*cell+(st?0:0)]; }
function foxTip(x,foot,o){ o=o||{}; var cell=cellOf(o), x0=momoX0(FOX,x,cell,o);
  return [x0+(o.flip?(20-17.5):17.5)*cell, foot-12*cell+(3-(o.fat||0))*cell]; }
/* 各自的头大概在哪儿（看东西、冒问号用） */
function headY(k,foot,o){ var s=(o&&o.sc)||1; return foot-(k==='cl'?20:k==='fox'||k==='cat'?26:13.5)*s; }
/* 小脸蛋朝着一个点看：整颗转过去，角度一格十五度（缝本来在右上：朝右是 58，朝上是 −28） */
function lookAt(x,y,tx,ty){ var a=Math.atan2(ty-y,tx-x)*180/Math.PI+58; return Math.round(a/15)*15; }
/* momoyu 朝着一个点「瞄」：照宪法那一格，往哪边挪一格 */
function glanceAt(x,y,tx,ty){ var dx=tx-x, dy=ty-y; if(Math.abs(dy)>Math.abs(dx)*1.2) return dy<0?'glanceU':'glanceD'; return dx<0?'glanceL':'glanceR'; }
/* Clawd 朝着一个点看：两道竖条整体挪一挪 */
function clEyeAt(x,y,tx,ty){ var dx=tx-x, dy=ty-y; if(Math.abs(dy)>Math.abs(dx)*1.2) return dy<0?'up':'down'; return dx<0?'left':'right'; }
var SIX=['cl','fen','zi','hei','fox','cat'], FI={fen:0,zi:1,hei:2};
/* 一起往一个点看：Clawd 两道竖条挪过去，momoyu「瞄」，小脸蛋整颗转过去；已经写了眼睛的不动 */
function lookAll(t,P,tx,ty,O){
  O=O||{};
  SIX.forEach(function(k){
    var p=P[k]; if(!p) return; var o=O[k]||(O[k]={}), hy=headY(k,p[1],o);
    if(k==='cl'){ if(o.eyes===undefined) o.eyes=blinkOn(t,5.1,2.6)?'shut':clEyeAt(p[0],hy,tx,ty); }
    else if(k==='fox'||k==='cat'){ if(o.eyes===undefined) o.eyes=blinkOn(t,k==='fox'?3.7:4.3,k==='fox'?.3:1.7)?'blink':glanceAt(p[0],hy,tx,ty); }
    else if(o.rot===undefined) o.rot=lookAt(p[0],hy,tx,ty);
  });
  return O;
}
/* ---------- 几样小动作：都一格一格地走（宪法：steps，不要 ease） ---------- */
function shake(t,t0,d,a){ return inR(t,t0,t0+d)?((Math.floor((t-t0)/.12)%2)?(a||14):-(a||14)):0; }
function shiver(t,t0,d){ return inR(t,t0,t0+d)?((Math.floor((t-t0)/.07)%2)?2:-2):0; }
function hopY(t,t0,d,h,n){ var u=(t-t0)/d; if(u<=0||u>=1) return 0; u=Math.floor(u*(n||8))/(n||8); return -4*h*u*(1-u); }
function hopEvery(t,t0,per,d,h){ if(t<t0) return 0; return hopY(t,t0+Math.floor((t-t0)/per)*per,d,h,6); }
function arcP(t,t0,d,p0,p1,arc,n){
  var u=clamp((t-t0)/d); u=Math.floor(u*(n||8))/(n||8);
  return [lerp(p0[0],p1[0],u), lerp(p0[1],p1[1],u)-Math.sin(u*Math.PI)*(arc||0)];
}
function bob(t,ph,per){ return (Math.floor(t/(per||.18)+(ph||0))%2)?-1:0; }
function hopBetween(t,t0,d,p0,p1,h){
  if(t<=t0) return [p0[0],p0[1]];
  if(t>=t0+d) return [p1[0],p1[1]];
  return arcP(t,t0,d,p0,p1,h||18,8);
}
/* 小脸蛋往哪边看：整颗转过去，缝跟着转（缝本来在右上） */
var LOOK={up:-28, right:58, down:140, left:-112, upL:-70, upR:16, downL:-160, downR:96};

/* 世界里的一点，换到这一格画面上 */
function w2s(x,y){ return [(x+OX-CAM.x)*CAM.z+180,(y+OY-CAM.y)*CAM.z+320]; }
/* 一圈小星星往外蹦（东西从尾巴里出来、收进去） */
function spark(t,t0,x,y,c,n){
  if(!inR(t,t0,t0+.5)) return;
  var u=Math.floor(clamp((t-t0)/.5)*5)/5;
  for(var k=0;k<(n||5);k++){ var an=k/(n||5)*TAU-.4; star4(x+Math.cos(an)*(4+u*12),y+Math.sin(an)*(4+u*12),2.6*(1-u)+.6,c||'#FFF4C8',1-u); }
}
/* 落地扬起来的一点土；c 是土的颜色 */
function dust(t,t0,x,y,c){
  if(!inR(t,t0,t0+.45)) return;
  var u=Math.floor(clamp((t-t0)/.45)*5)/5, L=[];
  for(var k=0;k<6;k++){ var d=k<3?-1:1; L.push([x+d*(6+u*10+(k%3)*4),y-2-u*4-(k%3)*2,1.4]); }
  dots(L,c||'#C9B28A',1-u);
}
/* 一串路：[[秒, x, 脚底, 怎么去, 跳多高], …]。怎么去：'w' 一格一格走过去（一颠一颠），'h' 跳过去；不写就是停在上一处等着，到点再一下站到这儿 */
function route(t,L,ph){
  if(t<=L[0][0]) return [L[0][1],L[0][2]];
  for(var i=1;i<L.length;i++){
    var a=L[i-1], b=L[i];
    if(t<b[0]){
      if(b[3]==='h') return hopBetween(t,a[0],b[0]-a[0],[a[1],a[2]],[b[1],b[2]],b[4]||20);
      if(b[3]==='w'){ var n=Math.max(4,Math.round((b[0]-a[0])*10)), u=stepP(t,a[0],b[0]-a[0],n); return [lerp(a[1],b[1],u),lerp(a[2],b[2],u)+bob(t,ph||0,.14)]; }
      return [a[1],a[2]];
    }
  }
  var l=L[L.length-1]; return [l[1],l[2]];
}
/* 两个画面之间一刀切过去：前后各 .3 秒淡一下 */
function cutVeil(t,cuts){ var v=0; cuts.forEach(function(c){ v=Math.max(v,1-clamp(Math.abs(t-c)/.3)); }); return v; }
/* 不变的东西（一页字、一片格子底、一丛草）算一回就记住，以后每格直接拿来画，不再每格重算、不往外扔一堆用过的数组 */
var MEMO={};
function memo(key,fn){ var v=MEMO[key]; if(!v) v=MEMO[key]=fn(); return v; }
function inLocal(x,y,s,flip,rot,fn,a){
  var al=(a===undefined?1:a)*A; if(al<=0) return;
  worldT(); ctx.translate(x,y); if(rot) ctx.rotate(rot); ctx.scale(flip?-s:s,s);
  ctx.globalAlpha=al>1?1:al; ctx.lineJoin='round'; ctx.lineCap='round';
  var keep=INKW; INKW=1.05/s;
  fn(ctx);
  INKW=keep; ctx.globalAlpha=1; ctx.setTransform(1,0,0,1,0,0);
}
var INKW=1;
/* 小脸蛋外面那一圈浅环、momoyu 的贴纸白边：暗的地方（夜里、暴雨天）垫上；亮的地方不垫 */
var TD={lit:0};
function viewX(m){ m=m||24; return [CAM.x-OX-180/CAM.z-m, CAM.x-OX+180/CAM.z+m]; }
function viewY(m){ m=m||24; return [CAM.y-OY-320/CAM.z-m, CAM.y-OY+320/CAM.z+m]; }
/* ---------- 几样小工具（从《一直到天亮》搬来的） ---------- */
function on(t,a,b){ return fade(t,a,b,.3); }
var LATE=[];
function flushLate(){ var L=LATE; LATE=[]; L.forEach(function(f){ f(); }); }
function twinkle(t,t0,x,y,c){ if(!inR(t,t0,t0+.5)) return; LATE.push(function(){ spark(t,t0,x,y,c||'#FFF4C8',7); }); }
function hopNow(t,t0,h,d){ return hopY(t,t0,d||.4,h||10,6); }
/* 黑：整个画面暗下去；spot 是世界里一圈不暗的地方 [x, y, 半径] */
function darkness(a,spot,c){
  if(a<=0) return; c=c||'4,5,14';
  ctx.setTransform(S,0,0,S,0,0);
  if(spot&&spot[2]*CAM.z>=2){
    var p=w2s(spot[0],spot[1]), r=spot[2]*CAM.z, g=ctx.createRadialGradient(p[0],p[1],r*.25,p[0],p[1],r);
    g.addColorStop(0,'rgba('+c+',0)'); g.addColorStop(1,'rgba('+c+','+clamp(a)+')');
    ctx.fillStyle=g;
  } else ctx.fillStyle='rgba('+c+','+clamp(a)+')';
  ctx.fillRect(0,0,360,640); ctx.setTransform(1,0,0,1,0,0);
}
function lookK(t,k,P,O,tx,ty){ var o=O[k]||(O[k]={}); delete o.eyes; if(k!=='cl'&&k!=='fox'&&k!=='cat') delete o.rot; var sub={}, oo={}; sub[k]=P[k]; oo[k]=o; lookAll(t,sub,tx,ty,oo); }
/* 一样东西飞过去：一格一格地，划一道弧 */
function flyItem(t,t0,d,p0,p1,h){ if(t<t0) return p0; if(t>=t0+d) return p1; return arcP(t,t0,d,p0,p1,h||30,8); }
/* 东西收进尾巴：尾巴尖那儿一圈小星星 */
function stashSpark(t,t0,P,O){ if(!P.fox) return; var tp=foxTip(P.fox[0],P.fox[1],O.fox); twinkle(t,t0,tp[0],tp[1],'#FFF4C8'); }
/* 六只都乘 SC：momoyu 一格画 4 个点，正好是整数倍（宪法：只许整数倍）。全片同一个个头，近一点远一点靠镜头 */
var SC=4/3;
CL_EYES.downL=[[62,86,8,21],[150,86,8,21]]; CL_EYES.downR=[[78,86,8,21],[166,86,8,21]];
function clK(o){ return CK*(o.sc||1); }
function exclB(x,y,c,a,s){ s=s||1.6; R(x-1.2*s,y-9*s,2.4*s,6.4*s,c||'#3A2A30',a); R(x-1.2*s,y-1.6*s,2.4*s,2.4*s,c||'#3A2A30',a); }
function heartAt(x,y,s,a,c){ s=s||1; c=c||'#F06A8A'; dots([[x-2.2*s,y-1*s,2.4*s],[x+2.2*s,y-1*s,2.4*s]],c,a); poly([x-4.5*s,y-.2*s, x+4.5*s,y-.2*s, x,y+5*s],c,a); }
function heartPopAt(t,t0,x,y,a,s){ var u=t-t0; if(u<0||u>2.2) return; heartAt(x,y-Math.floor(Math.min(u,1.4)*8)*1.2,s||1.2,(a===undefined?1:a)*(u<1.6?1:1-(u-1.6)/.6)); }


/* ---------- 从《晚安，王子》带过来的几样：头顶三个点、东西飞过去 ---------- */
/* 镜头：照着世界上 x 这一处，放大 z 倍，脚底 foot 落在画面的 sy 那一行（不写是 470，约七成高） */
function K(t,x,foot,z,sy){ return [t,x,foot-((sy||470)-320)/z,z]; }
/* 头顶三个点：喘气、不说话 */
function dotsAt(x,y,a,c){ dots([[x-7,y,2.2],[x,y,2.2],[x+7,y,2.2]],c||'#3A2A30',a); }
/* 一样东西从 p0 飞到 p1：一格一格地，划一道弧；落地以后停在 p1 */
function flyTo(t,t0,d,p0,p1,h){ if(t<t0) return p0.slice(); if(t>=t0+d) return p1.slice(); return arcP(t,t0,d,p0,p1,h||24,8); }
/* 字幕本里的一句，拿 data-id 找 */
function cap(id){ var c=CAPID[id]; if(!c) throw new Error('字幕本里没有 '+id); return c; }
function capS(id){ return cap(id).say; }
/* 量字宽（记住，不每格重量） */
function twM(s,size,w8,fam){
  var key='tw|'+(w8||400)+'|'+size+'|'+(fam||'s')+'|'+s, v=MEMO[key]; if(v!==undefined) return v;
  ctx.save(); ctx.setTransform(1,0,0,1,0,0); ctx.font=(w8||400)+' '+size+'px '+(fam||SANS); v=ctx.measureText(s).width; ctx.restore();
  MEMO[key]=v; return v;
}
/* 按世界里的宽度折行（字号是世界里的字号） */
function wrapW(s,max,size,w8,fam){
  var key='wr|'+max+'|'+size+'|'+(w8||400)+'|'+(fam||'s')+'|'+s, v=MEMO[key]; if(v) return v;
  v=wrap(s,max,function(x){ return twM(x,size,w8,fam); }); MEMO[key]=v; return v;
}
/* 写到一半：t0 起一个字一个字冒出来，cps 是一秒几个字 */
function typed(s,t,t0,cps){ if(t<t0) return ''; var a=chars(s), n=Math.floor((t-t0)*(cps||9)); return n>=a.length?s:a.slice(0,n).join(''); }
function rrect(x,y,w,h,r,c,a){
  a=(a===undefined?1:a)*A; if(a<=0||w<=0||h<=0) return;
  worldT(); ctx.globalAlpha=a>1?1:a; ctx.fillStyle=c; ctx.beginPath(); roundPathOn(ctx,x,y,w,h,r); ctx.fill();
  ctx.globalAlpha=1; ctx.setTransform(1,0,0,1,0,0);
}
function rrectS(x,y,w,h,r,c,lw,a,dash){
  a=(a===undefined?1:a)*A; if(a<=0) return;
  worldT(); ctx.globalAlpha=a>1?1:a; ctx.strokeStyle=c; ctx.lineWidth=lw||1; if(dash) ctx.setLineDash(dash);
  ctx.beginPath(); roundPathOn(ctx,x,y,w,h,r); ctx.stroke(); if(dash) ctx.setLineDash([]);
  ctx.globalAlpha=1; ctx.setTransform(1,0,0,1,0,0);
}
/* 盖章那一下：先大一点，啪地落下 */
function slamA(t,t0){ if(t<t0) return 0; var u=t-t0; return u<.07?1.55:u<.14?1.15:1; }
function ltxt(c,s,x,y,size,col,al,w8,fam){ c.font=(w8||400)+' '+size+'px '+(fam||SANS); c.fillStyle=col; c.textAlign=al||'center'; c.textBaseline='middle'; c.fillText(s,x,y); }


/* 两个颜色按比例调和（只收 #rrggbb） */
function mixC(a,b,u){ var x=rgbOf(a), y=rgbOf(b); u=clamp(u); return '#'+[0,1,2].map(function(i){ var v=Math.round(lerp(x[i],y[i],u)); return (v<16?'0':'')+v.toString(16); }).join(''); }
/* 想法泡：一朵云，底下一串小圆点连到想事的那一个头上；fn 在泡里画 */
function bubbleW(x,y,w,h,a,from,fn,col){
  if(a<=0) return; col=col||'#FFFFFF';
  if(from){ for(var i=1;i<=3;i++){ var u=i/4; dot(lerp(from[0],x-w*.2,u),lerp(from[1],y+h*.4,u),1.6+i*1.1,col,a*.95); } }
  dots([[x-w*.3,y+h*.06,h*.4],[x-w*.08,y-h*.16,h*.46],[x+w*.2,y-h*.08,h*.44],[x+w*.34,y+h*.12,h*.36],[x,y+h*.2,h*.42],[x-w*.36,y+h*.26,h*.28]],col,a*.96);
  if(fn){ var keep=A; A*=a; fn(); A=keep; }
}
/* 说话的泡：圆角方框，底下一个小尖儿指着说话的那一个 */
function sayBubbleW(x,y,w,h,a,tip,col){
  if(a<=0) return; col=col||'#FFFFFF';
  rrect(x-w/2,y-h/2,w,h,9,col,a);
  if(tip) poly([x+(tip[0]-x)*.25-6,y+h/2-1, x+(tip[0]-x)*.25+6,y+h/2-1, tip[0],tip[1]],col,a);
}
/* 走路时的步子：照宪法，一格一格地挪 */
function stepsTo(t,t0,d,a,b,n){ return lerp(a,b,stepP(t,t0,d,n||Math.max(4,Math.round(d*8)))); }
function cutsV(t,list,c,w){ var v=0; list.forEach(function(c0){ v=Math.max(v,1-clamp(Math.abs(t-c0)/(w||.3))); }); if(v>0) veilAll(c||'#F6EFEA',v); }
/* 两只眼前一亮的「！」 */
function bangAt(t,t0,x,y,c){ if(!inR(t,t0,t0+1.4)) return; exclB(x,y+hopY(t,t0,.3,4,4),c||'#3A2A30',clamp((t-t0)/.12)*clamp((t0+1.4-t)/.3),1.3); }
/* 一个问号（泡里画的） */
function qmarkW(x,y,s,c,a){
  line([x-4*s,y-6*s, x-3*s,y-10*s, x+1*s,y-11.5*s, x+4.5*s,y-9*s, x+4*s,y-5*s, x,y-2*s, x,y+1.5*s],c,2.2*s,a);
  dot(x,y+5.5*s,1.4*s,c,a);
}
function O6(){ return {fen:{},zi:{},hei:{},cl:{},fox:{},cat:{}}; }
/* Clawd 右钳的外头那一端（举起来、接长、抻腿、挤窄都算进去） */
function clTip(p,o){
  var k=clK(o), wd=Math.max(0,o.wide||0), rr=Math.max(0,o.reachR||0), up=clawdUp(o)-clamp(o.flop||0)*21, d=o.ra||0, sx=o.sx===undefined?1:o.sx;
  return [p[0]+(216+wd+rr-118-wd/2)*k*sx, p[1]+(109.5+d-up-169)*k];
}
function clTipL(p,o){
  var k=clK(o), rl=Math.max(0,o.reachL||0), up=clawdUp(o)-clamp(o.flop||0)*21, d=o.la||0, sx=o.sx===undefined?1:o.sx;
  return [p[0]+(20-rl-118)*k*sx, p[1]+(109.5+d-up-169)*k];
}
/* Clawd 壳顶在哪儿 */
function clTop(p,o){ var k=clK(o), up=clawdUp(o)-clamp(o.flop||0)*21; return p[1]-(169-50+up)*k*(o.sy||1); }
/* 地上的影子 */
function shadows(P,O,list){
  (list||SIX).forEach(function(k){
    var p=P[k], o=O[k]||{}; if(!p||o.hide||o.noSh) return;
    var big=(k==='cl'||k==='fox'||k==='cat'), s=big?(o.sc||SC):(o.sc||1);
    var w=k==='cl'?28*s*(o.sx||1):k==='fox'?22*s:k==='cat'?20*s:FRF*.85*s*(o.sx||1);
    ell(p[0]+(k==='fox'?(o.flip?6:-6)*s:k==='cat'?(o.flip?-4:4)*s:0),p[1]+1.2,w,w*.17,'#3A2A1A',.13*(o.alpha===undefined?1:o.alpha));
  });
}
/* 小脸蛋看着一个点（缝跟着整颗转）；momoyu 瞄；Clawd 两道竖条挪过去 */
function lookK2(t,k,P,O,tx,ty){ if(!P[k]) return; lookK(t,k,P,O,tx,ty); }
/* 一只一只地叹一口气：整颗往下塌一点再回来（小脸蛋）、整只往下沉一格（别的） */
function sighY(t,t0){ var u=t-t0; if(u<0||u>1.6) return 0; return u<.3?Math.floor(u/.1)*1.2:u<1.1?3.6:3.6*(1-Math.floor((u-1.1)/.1)/5); }
/* 点头：往前一低再抬起来，两下 */
function nodRot(t,t0){ var u=t-t0; if(u<0||u>1.1) return 0; var s=Math.floor(u/.22); return (s===0||s===2)?14:0; }

function flipRows(rows){ return memo('flip|'+rows.join('/'),function(){ return rows.map(function(s){ return s.split('').reverse().join(''); }); }); }
function blinkRows(rows){ return memo('blink|'+rows.join('/'),function(){ var seen=0; return rows.map(function(s){ if(s.indexOf('E')<0) return s; seen++; return seen===1?s.replace(/E/g,s.indexOf('G')>=0?'G':'g'):s; }); }); }
/* 格子画：x 是正当中，foot 是底边；cell 一格几个点（整数格） */
function sprite(rows,cx,foot,cell,o){
  o=o||{}; var al=o.a===undefined?1:o.a; if(al<=0) return;
  if(o.flip) rows=flipRows(rows);
  if(o.blink) rows=blinkRows(rows);
  var w=rows[0].length, h=rows.length, x0=Math.round(cx-w*cell/2), y0=foot-h*cell, pal=o.pal||{}, keep=A; A*=al;
  /* o.rot：整只转几度（绕着脚底的正当中）；转着画就不按真像素取整了 */
  if(o.rot){
    worldT(); ctx.translate(cx,foot); ctx.rotate(o.rot*Math.PI/180); ctx.globalAlpha=clamp(A);
    for(var r2=0;r2<h;r2++){ var rw=rows[r2]; for(var c3=0;c3<w;c3++){ var k3=rw.charAt(c3); if(k3==='.') continue; ctx.fillStyle=pal[k3]||'#F0F'; ctx.fillRect((c3-w/2)*cell-.15,(r2-h)*cell-.15,cell+.3,cell+.3); } }
    ctx.globalAlpha=1; ctx.setTransform(1,0,0,1,0,0); A=keep; return;
  }
  for(var r=0;r<h;r++){
    var row=rows[r], c=0;
    while(c<w){
      var k=row.charAt(c); if(k==='.'){ c++; continue; }
      var c2=c; while(c2+1<w&&row.charAt(c2+1)===k) c2++;
      R(x0+c*cell,y0+r*cell,(c2-c+1)*cell,cell,pal[k]||'#F0F');
      c=c2+1;
    }
  }
  A=keep;
}
/* 扇翅膀：一秒几下（steps，不 ease） */
function wingAt(t,per){ return (Math.floor(t/(per||.16))%2)?'dn':'up'; }
/* ---------- StashYu 的尾巴：里头收着几样，就胖几圈 ----------
   宝贝那几格用 momoyu 格子图里现成的几种颜色夹在新长出来的那几圈里（金、蓝、粉、棕），一格一个固定的乱数挑 */
function stashFill(n){
  if(n<=0) return {fat:0};
  if(n<=2) return {fat:1, fill:{k:'Y',k2:'W',n:4}};
  if(n<=4) return {fat:1, fill:{k:'Y',k2:'W',k3:'P',n:2}};
  if(n<=6) return {fat:2, fill:{k:'Y',k2:'W',k3:'P',k4:'U',n:3}};
  return {fat:2, fill:{k:'Y',k2:'W',k3:'P',k4:'U',n:2}};
}
/* 尾巴：o 里写上胖几圈、夹着什么。big 是尾巴至少要胖几圈（窝里坐着小鸟的时候，按小鸟的个头） */
function tailO(o,items,big){
  var s=stashFill(items||0), f=Math.max(s.fat,big||0);
  o.fat=f; if(s.fill&&items>0) o.fill=s.fill; else delete o.fill;
  return o;
}

/* ---------- 一只一只画 ----------
   小脸蛋（fen / zi / hei）：o.r 半径（不写是 17），o.sx / o.sy 压扁拉长；o.prop 旁边拿着的东西（一个函数，传进来脸的正当中）
   Clawd：底模那几样（la / ra / legL / flop / wide / rot / sx / sy / reachL / reachR / back）；o.carry 背上驮着的（传进来壳顶的 x, y）
   StashYu：o.fat / o.fill 尾巴；o.rows 换尾巴那一张；o.behind 身后先画的东西（翅膀、耳羽）；
   FetchMo：o.hold 嘴里叼着的（一个画东西的函数，传进来嘴的位置） */
function act(t,k,p,o){
  if(!p||o.hide) return;
  var keepA=A; A=A*(o.alpha===undefined?1:o.alpha); if(A<=0){ A=keepA; return; }
  if(o.behind) o.behind(p,o);
  if(k==='cl'){ if(o.sc===undefined) o.sc=SC; pCl(t,p[0],p[1],o); if(o.carry) o.carry(p[0],clTop(p,o)); }
  else if(k==='fox'){ if(o.sc===undefined) o.sc=SC; pFox(t,p[0],p[1],o); }
  else if(k==='cat'){ if(o.sc===undefined) o.sc=SC; pCat(t,p[0],p[1],o);
    if(o.hold){ var m=catMouth(p[0],p[1],o); if(typeof o.hold==='function') o.hold(m[0],m[1]); } }
  else {
    if(o.r===undefined) o.r=FRF*(o.sc||1);
    var cy=pFace(t,FI[k],p[0],p[1],o);
    if(o.prop) o.prop(p[0],cy);
  }
  A=keepA;
}
function cast(t,P,O,order){ (order||['fox','cat','cl','zi','hei','fen']).forEach(function(k){ if(P[k]) act(t,k,P[k],O[k]||(O[k]={})); }); }
/* 小脸蛋转过去看一个点；momoyu 瞄；Clawd 两道竖条挪过去（已经写了眼睛的不动） */
function lookAt6(t,P,O,tx,ty,list){ (list||SIX).forEach(function(k){ if(!P[k]) return; var o=O[k]||(O[k]={}), hy=headY(k,P[k][1],o);
  if(k==='cl'){ if(o.eyes===undefined) o.eyes=blinkOn(t,5.1,2.6)?'shut':clEyeAt(P[k][0],hy,tx,ty); }
  else if(k==='fox'||k==='cat'){ if(o.eyes===undefined) o.eyes=blinkOn(t,k==='fox'?3.7:4.3,k==='fox'?.3:1.7)?'blink':glanceAt(P[k][0],hy,tx,ty); }
  else if(o.rot===undefined) o.rot=lookAt(P[k][0],hy,tx,ty);
}); }
/* 走：一格一格挪过去，一颠一颠 */
function walkTo(t,t0,d,p0,p1,ph){ if(t<=t0) return [p0[0],p0[1]]; if(t>=t0+d) return [p1[0],p1[1]]; var n=Math.max(4,Math.round(d*9)), u=stepP(t,t0,d,n); return [lerp(p0[0],p1[0],u),lerp(p0[1],p1[1],u)+bob(t,ph||0,.14)]; }
/* 一串路：[[秒, x, 脚底], …]，两点之间一格一格走过去；o.hop 写了的那一段是跳过去 */
function path(t,L,ph){
  if(t<=L[0][0]) return [L[0][1],L[0][2]];
  for(var i=1;i<L.length;i++){ var a=L[i-1], b=L[i]; if(t<b[0]){ if(b[3]==='h') return hopBetween(t,a[0],b[0]-a[0],[a[1],a[2]],[b[1],b[2]],b[4]||20); if(b[3]==='s') return [a[1],a[2]]; return walkTo(t,a[0],b[0]-a[0],[a[1],a[2]],[b[1],b[2]],ph); } }
  var l=L[L.length-1]; return [l[1],l[2]];
}
/* 这一段时间里，往哪边走（FetchMo 掉头用：往左走就照镜子） */
function goingLeft(t,L){ for(var i=1;i<L.length;i++){ if(t<L[i][0]) return L[i][1]<L[i-1][1]; } return false; }
/* 六只都乘 SC：momoyu 一格画 4 个点，正好是整数倍（宪法：只许整数倍）。全片同一个个头，近一点远一点靠镜头 */
function headOf(k,P,O){ var p=P[k]; return [p[0],headY(k,p[1],O[k]||{})]; }
/* 头顶冒个记号：问号、叹号、三个点 */
function markOver(t,k,P,O,kind,t0,d){
  var h=headOf(k,P,O), y=h[1]-(k==='cl'?26:k==='fox'||k==='cat'?20:22);
  if(kind==='q') qAt(t,t0,h[0],y,d);
  else if(kind==='!') bangAt(t,t0,h[0],y+6,'#3A2A30');
  else if(kind==='dots'&&inR(t,t0,t0+(d||1.6))) dotsAt(h[0],y+4,clamp((t-t0)/.2)*clamp((t0+(d||1.6)-t)/.3),'#4A3E44');
}
/* 一颗一颗的汗 */
function sweatAt(t,t0,x,y,d){ var u=t-t0; if(u<0||u>(d||1.2)) return; var yy=y+Math.floor(u*5)*1.6; ell(x,yy,1.8,2.6,'#8FD0F0',clamp(((d||1.2)-u)/.3)); }
/* 风：几道一格一格往外甩的弧（抡尾巴） */
function windW(t,x,y,a){ if(a<=0) return; var k=Math.floor(t*10)%3; for(var i=0;i<3;i++){ var r=10+i*6+k*2; line([x+Math.cos(-1.2)*r,y+Math.sin(-1.2)*r, x+Math.cos(-.6)*r,y+Math.sin(-.6)*r, x+Math.cos(0)*r,y],'#FFFFFF',1.4,a*(1-i*.25)); } }

/* 话泡：字幕本里那一句（data-k="p"），画在说话的那一位头上 */
function sayP(id,lt,x,y,tip,o){
  o=o||{}; var a=capOn(id,lt,.18); if(a<=0) return;
  var s=capS(id), size=o.size||11, rows=wrapW(s,o.maxW||132,size,600,SANS), lh=size*1.36, w=0;
  rows.forEach(function(r){ w=Math.max(w,twM(r,size,600,SANS)); });
  var bw=w+18, bh=rows.length*lh+12, pop=lt-cT(id)<.12?1.12:1;
  bw*=pop; bh*=pop;
  sayBubbleW(x,y,bw,bh,a,tip,o.col||'#FFFDF8');
  rows.forEach(function(r,i){ wt(r,x,y-bh/2+6+(i+.5)*lh,{size:size*pop,wt:600,c:o.ink||'#2E2430',al:'center',bl:'middle',a:a}); });
}
/* 数数：头顶冒一个字 */
function countPop(s,x,y,t,t0,c,size){ popNum(s,x,y,t,t0,1.6,c||'#FFE9A8',size||11,'rgba(255,220,140,.8)'); }


var KAI='"Kaiti SC","STKaiti","KaiTi","BiauKai","Songti SC","STSong","Noto Serif CJK SC","Source Han Serif SC","SimSun",serif';
var ENF='Georgia,"Times New Roman","Noto Serif",serif';
/* 字幕本里每一句记着自己是哪一场的：画面里的字照这个亮 */
SCENES.forEach(function(sc){ sc.caps.forEach(function(c){ c.sc=sc; }); });
function capOn(id,lt,f){ var c=cap(id); if(CUR!==c.sc) return 0; return fade(lt,c.t0,c.t1,f||.25); }
function cT(id){ return cap(id).t0; }
function cE(id){ return cap(id).t1; }
var FRF=17;
/* 月亮：圆缺 ph，0 是看不见，0.5 是满月；先亮右边，再亮左边 */
function moonW(x,y,r,ph,a){
  if(a<=0) return; ph=((ph%1)+1)%1; if(ph<.03||ph>.97) return;
  glowAt(x,y,r*4,'#FFE9B8',.22*a);
  worldT(); ctx.globalAlpha=clamp(a*A); ctx.fillStyle='#FFF1C8';
  ctx.translate(x,y); if(ph>.5){ ctx.scale(-1,1); ph=1-ph; }
  var k=r*Math.cos(TAU*ph);
  ctx.beginPath(); ctx.arc(0,0,r,-Math.PI/2,Math.PI/2,false);
  if(k>=0) ctx.ellipse(0,0,Math.max(.01,k),r,0,Math.PI/2,-Math.PI/2,true);
  else ctx.ellipse(0,0,Math.max(.01,-k),r,0,Math.PI/2,Math.PI*1.5,false);
  ctx.closePath(); ctx.fill();
  ctx.globalAlpha=1; ctx.setTransform(1,0,0,1,0,0);
}
/* 几样小记号：一串心往上冒、问号、红叉 */
function heartsUp(t,t0,x,y,n,c){ for(var i=0;i<(n||3);i++) heartPopAt(t,t0+i*.35,x+(i-1)*9,y-(i%2)*4,1,1.1); }
function qAt(t,t0,x,y,d,c){ var u=t-t0; d=d||1.4; if(u<0||u>d) return; qmarkW(x,y+hopY(t,t0,.3,4,4),.8,c||'#5A4A6A',clamp(u/.12)*clamp((d-u)/.3)); }
function crossAt(x,y,a,s){ if(a<=0) return; s=s||1; lines([[x-4*s,y-4*s,x+4*s,y+4*s],[x+4*s,y-4*s,x-4*s,y+4*s]],'#D8494A',2.2*s,a); }
var DRAW={};
/* 几样跟着六只走的小东西 */
function catHead(p,o){ return [p[0]+(o.flip?-4:4)*(o.sc?o.sc/SC:1), p[1]-36*(o.sc?o.sc/SC:1)]; }
function foxHead(p,o){ return [p[0]+(o.flip?12:-12), p[1]-36]; }
function faceC(p,o){ var r=o.r||FRF; return [p[0],p[1]-r*(o.sy||1)-(o.dy||0),r]; }
/* 镜头的几个常用位：K(秒, x, 脚底, 放大, 脚底落在画面哪一行) */
function bounceY(t,t0,per,h){ return hopEvery(t,t0,per,.36,h||6); }
/* 头顶上的想法泡（bubbleW），fn 在泡里画 */
function thinkAt(t,t0,t1,x,y,w,h,from,fn){ var a=fade(t,t0,t1,.25); if(a<=0) return; bubbleW(x,y,w,h,a,from,fn); }
/* 一个小 Clawd（想法泡里的）：整只缩小 */
function miniCl(t,x,foot,s,o){ o=o||{}; o.sc=s; pCl(t,x,foot,o); }
/* ---------- 夜里：整个画面暗下去，几处光那儿亮着（照《不叼了》） ---------- */
var VEILC=null, VQ=4;
function smallC(c){ var w=Math.ceil(cv.width/VQ), h=Math.ceil(cv.height/VQ); if(!c) c=document.createElement('canvas'); if(c.width!==w||c.height!==h){ c.width=w; c.height=h; } return c; }
/* 夜色和光都是糊糊的一大团：在小四倍的画布上算好，再放大贴回来，省一大半力气 */
/* warm：同一层里再添几团有颜色的光 [[x, y, 半径, 颜色, 几成], …]，少贴一遍 */
function nightVeil(a,lights,col,warm){
  if(a<=0) return; VEILC=smallC(VEILC);
  var g=VEILC.getContext('2d'), w=VEILC.width, h=VEILC.height;
  g.setTransform(1,0,0,1,0,0); g.globalCompositeOperation='source-over'; g.globalAlpha=1; g.clearRect(0,0,w,h);
  g.fillStyle='rgba('+(col||'10,12,26')+','+clamp(a)+')'; g.fillRect(0,0,w,h);
  g.globalCompositeOperation='destination-out';
  (lights||[]).forEach(function(L){
    var px=X(L[0])/VQ, py=Y(L[1])/VQ, r=L[2]*CAM.z*S/VQ, k=clamp(L[3]===undefined?1:L[3]); if(r<1||k<=0||px<-r||py<-r||px>w+r||py>h+r) return;
    var gr=g.createRadialGradient(px,py,0,px,py,r);
    gr.addColorStop(0,'rgba(0,0,0,'+k+')'); gr.addColorStop(.45,'rgba(0,0,0,'+(k*.72)+')'); gr.addColorStop(1,'rgba(0,0,0,0)');
    g.fillStyle=gr; g.fillRect(px-r,py-r,2*r,2*r);
  });
  g.globalCompositeOperation='source-over';
  (warm||[]).forEach(function(q){ var px=X(q[0])/VQ, py=Y(q[1])/VQ, r=q[2]*CAM.z*S/VQ, k=clamp(q[4]); if(k<=0||r<1||px<-r||py<-r||px>w+r||py>h+r) return; var gr=g.createRadialGradient(px,py,0,px,py,r); gr.addColorStop(0,hexA(q[3],k)); gr.addColorStop(.4,hexA(q[3],k*.42)); gr.addColorStop(1,hexA(q[3],0)); g.fillStyle=gr; g.fillRect(px-r,py-r,2*r,2*r); });
  ctx.setTransform(1,0,0,1,0,0); ctx.globalAlpha=1; ctx.imageSmoothingEnabled=true; ctx.drawImage(VEILC,0,0,w,h,0,0,w*VQ,h*VQ);
}
/* 几团光一起「滤」上去（screen，不发灰）：[[x, y, 半径, 颜色, 几成], …] */
var LIGHTC=null;
function lightMany(L){
  LIGHTC=smallC(LIGHTC); var g=LIGHTC.getContext('2d'), w=LIGHTC.width, h=LIGHTC.height, n=0;
  g.setTransform(1,0,0,1,0,0); g.globalCompositeOperation='copy'; g.fillStyle='#000'; g.fillRect(0,0,w,h); g.globalCompositeOperation='lighter';
  L.forEach(function(q){ var px=X(q[0])/VQ, py=Y(q[1])/VQ, r=q[2]*CAM.z*S/VQ, a=clamp(q[4]*A); if(a<=0||r<1||px<-r||py<-r||px>w+r||py>h+r) return; n++; var gr=g.createRadialGradient(px,py,0,px,py,r); gr.addColorStop(0,hexA(q[3],a)); gr.addColorStop(.45,hexA(q[3],a*.35)); gr.addColorStop(1,hexA(q[3],0)); g.fillStyle=gr; g.fillRect(px-r,py-r,2*r,2*r); });
  if(!n) return; ctx.setTransform(1,0,0,1,0,0); ctx.globalAlpha=1; ctx.imageSmoothingEnabled=true; ctx.globalCompositeOperation='screen'; ctx.drawImage(LIGHTC,0,0,w,h,0,0,w*VQ,h*VQ); ctx.globalCompositeOperation='source-over';
}
/* ---------- 按远近排着画：脚底越靠下（越近）越后画；extra 是 [[远近, 画法], …] ---------- */
function stage(t,P,O,extra){
  var L=[];
  Object.keys(P).forEach(function(k){ if(P[k]&&!(O[k]&&O[k].hide)) L.push([P[k][1]+(O[k]&&O[k].z||0),function(){ act(t,k,P[k],O[k]||(O[k]={})); }]); });
  (extra||[]).forEach(function(e){ if(e) L.push(e); });
  L.sort(function(a,b){ return a[0]-b[0]; });
  L.forEach(function(e){ e[1](); });
}
/* 身上的水往四面甩（抖一抖） */
function sprayAt(t,t0,x,y,d,c){
  var u=(t-t0)/(d||.7); if(u<0||u>1) return; u=Math.floor(u*6)/6;
  var L=[]; for(var i=0;i<12;i++){ var an=i/12*TAU+.3, r=10+u*30; L.push([x+Math.cos(an)*r*1.3,y+Math.sin(an)*r*.7,1.5]); }
  dots(L,c||'#CFEAF6',1-u);
}
function ellBatch(list,c,a){
  a=(a===undefined?1:a)*A; if(a<=0||!list.length) return;
  worldT(); ctx.globalAlpha=a>1?1:a; ctx.fillStyle=c; ctx.beginPath();
  list.forEach(function(e){ ctx.moveTo(e[0]+e[2],e[1]); ctx.ellipse(e[0],e[1],e[2],e[3],0,0,TAU); });
  ctx.fill(); ctx.globalAlpha=1; ctx.setTransform(1,0,0,1,0,0);
}

/* ---------- 几样跟着六只走的小工具 ---------- */
var KC=CK*SC;
/* Clawd 的钳子正当中要落在 [tx, ty]：Clawd 该站哪儿（side 'L' 左钳、'R' 右钳；d 钳子往下挪几格） */
function clFor(tx,ty,side,d){ d=d||0; return [tx-(side==='L'?-86:85.5)*KC, ty+(59.5-d)*KC]; }
function claw(P,O,side){ return clawHand(P.cl[0],P.cl[1],side||'R',O.cl,clK(O.cl)); }
function kv(t,keys,n){ return kvS(t,keys,n||6); }
/* 碰一下：钳子往下一点（d 格），停一下，再抬起来 */
function tapD(t,t0,d){ var u=t-t0; if(u<0||u>.55) return 0; return u<.12?d*.5:u<.4?d:d*.5; }
/* 这一段路往哪边走：往左 1、往右 0；停着不动就用 def */
function faceDir(t,L,def){ for(var i=1;i<L.length;i++){ if(t<L[i][0]){ return L[i][1]<L[i-1][1]-.5?1:L[i][1]>L[i-1][1]+.5?0:def; } } return def; }




/* ---------- 镜头：世界里 (wx, wy) 这一点落在画面 (sx, sy)，放大 z 倍 ---------- */
function camAt(wx,wy,sx,sy,z){ cam(wx-(sx-180)/z, wy-(sy-320)/z, z); }
/* 关键帧版：[[秒, 世界x, 世界y, 放大]]，世界这一点落在画面 (sx, sy) */
function camAtK(t,keys,sx,sy){ var k=ck(t,keys); camAt(k[0],k[1],sx===undefined?180:sx,sy===undefined?320:sy,k[2]); }
/* 分屏：只在画面 y0～y1 这一条里画（第三场上半是画，下半是楼下） */
function pane(y0,y1,fn){
  ctx.save(); ctx.setTransform(1,0,0,1,0,0);
  var a=Math.round(y0*S), b=Math.round(y1*S);
  ctx.beginPath(); ctx.rect(0,a,cv.width,b-a); ctx.clip();
  var c=[CAM.x,CAM.y,CAM.z]; fn(); cam(c[0],c[1],c[2]);
  ctx.restore();
}
/* 画面上一块圆角框里画（回忆） */
function inset(x,y,w,h,r,fn){
  ctx.save(); ctx.setTransform(S,0,0,S,0,0);
  ctx.beginPath(); roundPath(x,y,w,h,r); ctx.setTransform(1,0,0,1,0,0); ctx.clip();
  var c=[CAM.x,CAM.y,CAM.z]; fn(); cam(c[0],c[1],c[2]);
  ctx.restore();
}
