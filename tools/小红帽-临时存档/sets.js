/* ======================================================================
   这一部新写的场景和道具：狼窝（里头、洞口、外头的暴风雪）、骨头、小旗子、红斗篷、剪刀、青鸟的一身羽毛、
   冷杉林、松鸡、火堆。六只的底模一格不改，这些都叠在外头
   ====================================================================== */
var ROCK='#30263A', ROCK2='#3B2F47', ROCK3='#4B3D58', ROCK_D='#1D1626', ROCK_L='#5D4E6A';
var DIRT='#4A4256', DIRT2='#3A3346', DIRT_L='#5A5268';
var SNOW='#EEF3FA', SNOW2='#C9D4E8', SNOW3='#97A8C8';
var BONE='#E8DDC4', BONE_D='#B5A688';
var FIR='#1F3D36', FIR2='#2A4D42', FIR_D='#14271F';
var NEEDLE='#6F7F3D', NEEDLE2='#8C8A47', NEEDLE3='#56692F';
var STONE='#8C8392', STONE2='#6F6778', STONE_L='#ABA3B2';
var RED='#D8303B', RED_D='#A21E2A', RED_L='#F25A5F';
var TEAL='#2EA3C9', TEAL_D='#1E77A0', TEAL_L='#86D6EE';
var WOOD='#8B5A36', WOOD_D='#5D3A21', WOOD_L='#B47D4D';
var GOLD='#F2C14E', AMBER='#F5A54A';
/* 说书的那条：单句指定心情（render.js 的 gmLine 用） */
var GM_MOOD={};

/* ---------- 一条路径：在世界坐标里描一圈（poly 那种，不填） ---------- */
function pathW(pts){ ctx.moveTo(pts[0],pts[1]); for(var i=2;i<pts.length;i+=2) ctx.lineTo(pts[i],pts[i+1]); ctx.closePath(); }

/* ---------- 狼窝：从洞里往洞口看。洞口那一块透出外头（夜里的暴风雪，或者开春的晴天） ----------
   o.storm：外头的雪有多大（0～1）；o.day：外头从夜里变成晴天（0～1）；o.thaw：雪化了几成（0～1）
   o.bones：地上的骨头还剩几成（1 全在，0 全踢走了；也可以给一个数组，逐根写 [x,y,长,角度,透明]）
   o.needles：松针铺了几成（0～1，从里往外一格一格铺）；o.wall：洞口矮墙垒到第几块（0～11）
   o.warm：火光暖到几成（0～1）；o.sign：门楣上挂的牌子（字），o.signA 牌子的透明 */
var MOUTH=[70,440, 64,384, 72,322, 86,266, 108,216, 138,180, 176,160, 214,166, 246,188, 270,226, 285,276, 292,334, 294,394, 292,440];
var DEN_FLOOR=436;
function outsideW(t,o){
  var day=clamp(o.day||0), th=clamp(o.thaw||0);
  /* 天：夜里是深蓝紫，晴天是浅蓝 */
  grad(40,120,280,330,[[0,mixC('#121028','#7CC0EE',day)],[.7,mixC('#2B2F57','#BFE3F7',day)],[1,mixC('#3C4570','#E3F2FA',day)]]);
  if(day>0){ dot(236,204,15,'#FFF3C4',day); glowAt(236,204,70,'#FFF1B8',.5*day); }
  /* 远处一排冷杉的影子 */
  var far=memo('farFirs',function(){ var r=rng(31), L=[]; for(var i=0;i<14;i++) L.push([60+i*18+r()*8, 372+r()*16, 22+r()*22]); return L; });
  far.forEach(function(f){ poly([f[0],f[1]-f[2]*1.6, f[0]-f[2]*.42,f[1], f[0]+f[2]*.42,f[1]],mixC('#1F2A48','#5E8C7A',day)); });
  /* 外头的雪地：开春化掉一半，露出地皮和草 */
  R(40,392,280,60,mixC(SNOW2,'#DCEBD2',th));
  if(th>0){ var gl=memo('grass',function(){ var r=rng(41), L=[]; for(var i=0;i<40;i++) L.push([60+r()*240,396+r()*40,4+r()*10,2+r()*2]); return L; });
    gl.forEach(function(g,i){ if(i/gl.length<th) ell(g[0],g[1],g[2],g[3],'#7DAE5C',th); }); }
}
/* 暴风雪：斜着刮的大片雪，一格一格地走；只落在看得见的那一块里。wind 越大越斜 */
function blizzardW(t,a,wind,dens){
  if(a<=0) return; wind=wind===undefined?1:wind;
  var L=memo('bliz',function(){ var rg=rng(77), f=[]; for(var i=0;i<260;i++) f.push([rg(),rg(),.5+rg()*.8,rg()*9]); return f; });
  var vx=viewX(30), vy=viewY(30), W2=vx[1]-vx[0], H2=vy[1]-vy[0], tt=Math.floor(t*12)/12, n=Math.round(260*(dens||1)), dl=[], ll=[];
  for(var i=0;i<n;i++){ var f=L[i], sp=f[2], y=vy[0]+((f[1]*H2+tt*150*sp/CAM.z)%H2), x=vx[0]+(((f[0]*W2-tt*170*wind*sp/CAM.z)%W2)+W2)%W2;
    if(i%3===0) ll.push([x,y,x+9*wind*sp,y-8*sp]); else dl.push([x,y,(1.1+sp*1.3)/CAM.z]); }
  dots(dl,'#FFFFFF',a*.9); lines(ll,'#E8F0FF',1.4/CAM.z,a*.55);
}
/* 狼窝的后头：外头（从洞口看出去）、岩壁、地面 */
function denBack(t,o){
  o=o||{};
  outsideW(t,o);
  if((o.storm||0)>0) clipMouth(function(){ blizzardW(t,o.storm,1.2,.55); });
  /* 岩壁：整块填满，洞口那一块挖空 */
  worldT(); ctx.globalAlpha=A>1?1:A; ctx.fillStyle=ROCK; ctx.beginPath(); ctx.rect(-400,-400,1160,1440); pathW(MOUTH); ctx.fill('evenodd'); ctx.setTransform(1,0,0,1,0,0); ctx.globalAlpha=1;
  /* 洞口一圈亮一点的边（外头的天光） */
  var lip=mixC('#4B3D5E',mixC('#8E7AA0','#C7B48E',clamp(o.day||0)),.35+.4*clamp(o.day||0));
  line(MOUTH.slice(0,MOUTH.length),lip,5,.9);
  /* 岩壁上几道纹 */
  lines(memo('strata',function(){ return [[0,120,40,112,70,128],[300,96,330,104,360,96],[6,300,30,286,52,296],[318,286,340,300,360,292],[20,200,48,190],[316,190,344,180]]; }),ROCK3,3,.8);
  lines(memo('strata2',function(){ return [[10,70,50,60],[294,60,332,52],[0,380,24,372],[336,380,360,372]]; }),ROCK_D,3,.7);
  /* 地面：往里走越来越暗 */
  poly([60,DEN_FLOOR, 300,DEN_FLOOR, 400,660, -40,660],DIRT);
  grad(-40,DEN_FLOOR,440,224,[[0,'rgba(0,0,0,0)'],[1,'rgba(14,8,14,.35)']]);
  lines([[78,452,120,450],[230,456,282,452],[40,520,96,516],[250,540,318,536],[110,600,170,596]],DIRT_L,2.4,.7);
  /* 松针：从里往外铺 */
  var nd=clamp(o.needles||0);
  if(nd>0) needlesW(nd);
  /* 骨头 */
  bonesW(o.bones===undefined?1:o.bones);
}
/* 只在洞口那一块里画 */
function clipMouth(fn){ ctx.save(); worldT(); ctx.beginPath(); pathW(MOUTH); ctx.setTransform(1,0,0,1,0,0); ctx.clip(); fn(); ctx.restore(); }
/* 洞顶垂下来的钟乳石（画在最前头，挡住后头的一点点）。最长那一根在右边，青鸟倒挂在它尖上 */
var STAL=[[18,0,26,84],[52,0,18,52],[96,0,22,66],[136,0,14,40],[204,0,16,46],[244,0,20,72],[292,0,26,124],[336,0,22,70]];
var BIRD_HANG=[292,124];
function stalW(a){
  STAL.forEach(function(s,i){ poly([s[0]-s[2]/2,s[1], s[0]+s[2]/2,s[1], s[0]+s[2]*.08,s[1]+s[3]*.86, s[0],s[1]+s[3]],i%2?ROCK2:ROCK3,a); });
  rects(memo('stalHi',function(){ return STAL.map(function(s){ return [s[0]-s[2]*.3,s[1],s[2]*.14,s[3]*.5]; }); }),ROCK_L,(a===undefined?1:a)*.5);
}
/* 地上的骨头。list：[x, y, 长, 角度(度), 透明]；k 是还剩几成（按透明一起淡） */
var BONES=[[52,486,30,-14],[118,468,22,24],[262,474,26,-32],[304,512,34,10],[86,566,28,38],[226,596,24,-8],[160,520,18,70],[332,598,22,-40]];
var SKULL=[44,540];
function boneW(x,y,len,ang,a,c){
  c=c||BONE; var r=len*.16+1.6, an=ang*Math.PI/180, dx=Math.cos(an)*len/2, dy=Math.sin(an)*len/2, px=-Math.sin(an)*r*.62, py=Math.cos(an)*r*.62;
  line([x-dx,y-dy,x+dx,y+dy],c,r*1.15,a);
  dots([[x-dx+px,y-dy+py,r],[x-dx-px,y-dy-py,r],[x+dx+px,y+dy+py,r],[x+dx-px,y+dy-py,r]],c,a);
}
function skullW(x,y,s,a){ s=s||1; ell(x,y,11*s,9*s,BONE,a); rrect(x-6*s,y+4*s,12*s,7*s,2*s,BONE,a); dots([[x-4*s,y,2.6*s],[x+4*s,y,2.6*s]],'#4A3A40',a); R(x-3*s,y+8*s,1.4*s,3*s,'#4A3A40',a); R(x+1.6*s,y+8*s,1.4*s,3*s,'#4A3A40',a); }
function bonesW(k){
  if(typeof k==='number'){ if(k<=0) return; BONES.forEach(function(b){ ell(b[0],b[1]+3,b[2]*.55,3,'#000',.18*k); boneW(b[0],b[1],b[2],b[3],k); }); skullW(SKULL[0],SKULL[1],1,k); return; }
  k.forEach(function(b){ if((b[4]===undefined?1:b[4])<=0) return; if(b[5]==='skull') skullW(b[0],b[1],b[2]||1,b[4]); else boneW(b[0],b[1],b[2],b[3],b[4]===undefined?1:b[4]); });
}
/* 松针地毯：一块一块铺开（memo 一次，按 k 画到第几块） */
function needlesW(k){
  var L=memo('needles',function(){ var r=rng(55), q=[]; for(var i=0;i<260;i++){ var y=440+Math.pow(r(),.8)*200, sp=(y-436)/224, x=60-100*sp+r()*(240+200*sp); q.push([x,y,(r()-.5)*1.6,4+r()*5,r()<.5?NEEDLE:r()<.5?NEEDLE2:NEEDLE3]); } q.sort(function(a,b){ return b[1]-a[1]; }); return q; });
  var n=Math.floor(L.length*clamp(k)), byC={};
  poly([60,DEN_FLOOR, 300,DEN_FLOOR, 400,660, -40,660],'#4C5530',clamp(k*1.4)*.85);
  for(var i=0;i<n;i++){ var q=L[i]; (byC[q[4]]||(byC[q[4]]=[])).push([q[0]-Math.cos(q[2])*q[3],q[1]-Math.sin(q[2])*q[3]*.5,q[0]+Math.cos(q[2])*q[3],q[1]+Math.sin(q[2])*q[3]*.5]); }
  Object.keys(byC).forEach(function(c){ lines(byC[c],c,1.6,1); });
}
/* 洞口的挡风矮墙：一块一块垒上去（n 块，最多 11 块，从左下开始） */
var WALL=[[86,440,30,20],[118,441,28,19],[148,441,30,20],[180,441,28,19],[210,441,30,20],[242,440,28,19],[272,439,22,18],
          [102,421,30,19],[134,422,28,18],[166,422,30,19],[198,422,28,18],[230,421,30,19],[258,420,26,18]];
function wallW(n,a){
  for(var i=0;i<Math.min(n,WALL.length);i++){ var w=WALL[i]; rrect(w[0]-w[2]/2,w[1]-w[3],w[2],w[3],6,i%3?STONE:STONE2,a); rrect(w[0]-w[2]/2+3,w[1]-w[3]+2,w[2]*.5,4,2,STONE_L,(a===undefined?1:a)*.7); }
}
/* 门楣上的牌子 */
function signW(s,x,y,a){
  if(!s||a<=0) return; var w=twM(s,12,700,SANS)+22;
  line([x-w/2+8,y-12,x-w*.2,y-28,x+w*.2,y-28,x+w/2-8,y-12],'#C9B48A',1.4,a);
  rrect(x-w/2,y-12,w,24,4,WOOD,a); rrect(x-w/2+2,y-10,w-4,20,3,WOOD_L,a*.35);
  wt(s,x,y+.5,{size:12,wt:700,c:'#FFF1D6',al:'center',bl:'middle',a:a});
}

/* ---------- 小旗子：一根小棍，挑着一面三角旗，上头写着字。cut：被剪断了几成（0 没剪；1 上半截掉下来躺在地上） ---------- */
function flagW(t,x,foot,s,o){
  o=o||{}; var a=o.a===undefined?1:o.a; if(a<=0) return;
  var h=58, fx=x+1.5, wv=Math.floor(t/.22)%2;
  var cutY=foot-h*.5, top=foot-h;
  if(!o.cut){
    R(x,top,3,h,WOOD_D,a); dot(x+1.5,top-1,2.6,GOLD,a);
    var pts=wv?[fx,top+2, fx+o.w,top+9, fx,top+19]:[fx,top+2, fx+o.w,top+11, fx,top+19];
    poly(pts,'#FFF6E6',a); line([fx,top+2,pts[2],pts[3],fx,top+19],'#D9C9A8',1,a);
    if(o.text) wt(o.text,fx+o.w*.38,top+10.5,{size:o.size||6.5,wt:700,c:RED_D,al:'center',bl:'middle',a:a});
    return;
  }
  /* 剪断了：下半截还插着，上半截连旗子倒在地上（或者正掉下来：o.fall 0～1） */
  R(x,cutY,3,foot-cutY,WOOD_D,a);
  var fl=clamp(o.fall===undefined?1:o.fall), ex=o.landX===undefined?x+16:o.landX, ey=o.landY===undefined?foot:o.landY;
  var cx0=x+1.5, cy0=top+h*.25, cx=lerp(cx0,ex,fl), cy=lerp(cy0,ey-4,fl)-Math.sin(fl*Math.PI)*10, ang=lerp(0,o.landAng===undefined?82:o.landAng,fl);
  worldT(); ctx.translate(cx,cy); ctx.rotate(ang*Math.PI/180); ctx.globalAlpha=clamp(a*A);
  ctx.fillStyle=WOOD_D; ctx.fillRect(-1.5,-h*.25,3,h*.5);
  ctx.fillStyle='#FFF6E6'; ctx.beginPath(); ctx.moveTo(0,-h*.25+2); ctx.lineTo(o.w,-h*.25+10); ctx.lineTo(0,-h*.25+19); ctx.closePath(); ctx.fill();
  ctx.fillStyle=GOLD; ctx.beginPath(); ctx.arc(0,-h*.25-1,2.6,0,TAU); ctx.fill();
  if(o.text){ ctx.font='700 '+(o.size||6.5)+'px '+SANS; ctx.fillStyle=RED_D; ctx.textAlign='center'; ctx.textBaseline='middle'; ctx.fillText(o.text,o.w*.38,-h*.25+10.5); }
  ctx.globalAlpha=1; ctx.setTransform(1,0,0,1,0,0);
}

/* ---------- 剪刀：(x, y) 是轴，ang 刀尖朝哪（度，0 朝右），open 张开几成（0～1），s 大小 ---------- */
function scissorsW(x,y,ang,open,s,a){
  a=(a===undefined?1:a)*A; if(a<=0) return; s=s||1; var op=clamp(open)*.42;
  worldT(); ctx.translate(x,y); ctx.rotate(ang*Math.PI/180); ctx.scale(s,s); ctx.globalAlpha=clamp(a);
  [-1,1].forEach(function(d){
    ctx.save(); ctx.rotate(d*op);
    ctx.fillStyle='#E7ECF2'; ctx.beginPath(); ctx.moveTo(-1,-2.2*d); ctx.lineTo(22,-.6*d); ctx.lineTo(23,0); ctx.lineTo(0,2*d); ctx.closePath(); ctx.fill();
    ctx.fillStyle='#AEB7C4'; ctx.fillRect(2,-.4*d-(d>0?0:.8),18,.8);
    ctx.strokeStyle=RED; ctx.lineWidth=3; ctx.beginPath(); ctx.ellipse(-10,-4.2*d,5.4,3.6,d*.35,0,TAU); ctx.stroke();
    ctx.fillStyle=RED; ctx.fillRect(-6,-2.6*d-(d>0?0:0),6,2.2*d);
    ctx.restore();
  });
  ctx.fillStyle='#6B7280'; ctx.beginPath(); ctx.arc(0,0,1.6,0,TAU); ctx.fill();
  ctx.globalAlpha=1; ctx.setTransform(1,0,0,1,0,0);
}
/* 咔嚓：剪刀合上那一下，旁边冒几道小线 */
function snipFx(t,t0,x,y){ var u=t-t0; if(u<0||u>.4) return; var k=1-u/.4; lines([[x+6,y-8,x+12,y-14],[x+9,y,x+16,y],[x+6,y+8,x+12,y+14]],'#FFFFFF',1.8,k); }

/* ---------- 红斗篷：给一颗小脸蛋穿上。缝在右上，帽兜从左上往后兜，不挡缝 ----------
   (cx, cy) 圆心，r 半径；o.back 斗篷后摆往哪边飘（-1 往左、1 往右，0 垂着）；o.hood 帽兜戴着（默认 1，0 是摘下来披着）
   behind：斗篷后摆（画在圆的后头）；front：帽兜的沿、领口的结（画在圆的前头）；boots：两只小红靴子（画在圆底下） */
function cloakBehind(cx,cy,r,a,flap){
  a=a===undefined?1:a; var f=flap||0, k=r/17;
  /* 后摆：比圆宽一圈，从帽兜底下垂到地上，往后（左）飘一点 */
  poly([cx-r*.9,cy-r*.55, cx-r*1.42-f*3*k,cy+r*1.0, cx-r*.6,cy+r*1.16, cx+r*.4,cy+r*1.14, cx+r*1.16+f*2*k,cy+r*.96, cx+r*.95,cy+r*.1],RED_D,a);
  poly([cx-r*.86,cy-r*.4, cx-r*1.3-f*3*k,cy+r*.94, cx-r*.7,cy+r*1.06, cx-r*.5,cy+r*.2],RED,a);
}
function cloakFront(cx,cy,r,a,hood){
  a=a===undefined?1:a; if(hood===undefined) hood=1;
  var k=r/17;
  if(hood>0){
    /* 帽兜：一圈厚厚的红，从头顶偏右一点起，绕过左上，兜到左边；尖儿翘在左上后方。缝在右上，帽兜让开 */
    worldT(); ctx.globalAlpha=clamp(a*A*hood);
    var a0=-Math.PI*.40, a1=Math.PI*.78;
    ctx.fillStyle=RED; ctx.beginPath();
    ctx.arc(cx,cy,r*1.28,a0,a1,true);
    ctx.arc(cx,cy,r*.84,a1,a0,false);
    ctx.closePath(); ctx.fill();
    /* 帽兜的尖：左上后方 */
    ctx.beginPath(); ctx.moveTo(cx-r*.62,cy-r*1.1); ctx.lineTo(cx-r*1.55,cy-r*1.42); ctx.lineTo(cx-r*1.22,cy-r*.52); ctx.closePath(); ctx.fill();
    /* 帽兜沿：里头一道暗红（帽兜的里子），外头一道亮红 */
    ctx.strokeStyle=RED_D; ctx.lineWidth=2.2*k; ctx.beginPath(); ctx.arc(cx,cy,r*.88,a0,a1,true); ctx.stroke();
    ctx.strokeStyle=RED_L; ctx.lineWidth=1.6*k; ctx.beginPath(); ctx.arc(cx,cy,r*1.2,-Math.PI*.55,-Math.PI*.85,true); ctx.stroke();
    ctx.globalAlpha=1; ctx.setTransform(1,0,0,1,0,0);
  }
  /* 领口一个结（左下） */
  var bx=cx-r*.5, by=cy+r*.86;
  poly([bx,by, bx-6*k,by-4*k, bx-6*k,by+4*k],RED_L,a); poly([bx,by, bx+6*k,by-4*k, bx+6*k,by+4*k],RED_L,a); dot(bx,by,2*k,RED_D,a);
  line([bx-1*k,by+1*k,bx-4*k,by+8*k],RED_D,1.6*k,a); line([bx+1*k,by+1*k,bx+3*k,by+8*k],RED_D,1.6*k,a);
}
/* 小红靴子：圆底下两只；step 0/1 是踏步换脚（一只抬起来一点），可以叠在一颗跳舞的小脸蛋底下 */
function bootsW(cx,foot,r,step,a){
  var k=r/17, up=step?3*k:0;
  [[-1,up],[1,step?0:3*k*0]].forEach(function(q,i){ var x=cx+q[0]*r*.38, y=foot-q[1];
    rrect(x-4.2*k,y-7*k,7*k,7*k,2*k,RED_D,a); rrect(x-4.2*k+(i?1*k:-1*k),y-2.6*k,9.4*k,3.2*k,1.6*k,'#5A1418',a); });
}

/* ---------- 青鸟的一身：给一颗小脸蛋插上青色翅膀、头顶一撮冠羽、身后几根尾羽、底下一对橙色小爪；不加嘴 ----------
   都按这颗球自己的方向画：rot 是整只转了几度（倒挂就是 180），跟 face() 的 rot 写同一个数（不算 idleRot 的晃）。
   (cx, cy) 圆心，r 半径；up：翅膀扇上去（1）还是扇下来（0）；fold：收着；mx：左右翻（脸朝左的时候） */
function birdLocal(cx,cy,r,rot,mx,a,fn){ inLocal(cx,cy,r/17,!!mx,(rot||0)*Math.PI/180,fn,a); }
function birdBehind(cx,cy,r,up,a,fold,rot,mx){
  birdLocal(cx,cy,r,rot,mx,a,function(c){
    /* 尾羽：从左后方伸出去三根（在本地坐标里，缝在右上，尾巴在左下后头） */
    [[-.5,TEAL_D],[-.2,TEAL],[.12,TEAL_L]].forEach(function(q){ c.save(); c.rotate(Math.PI*.8+q[0]); c.fillStyle=q[1]; c.beginPath(); c.moveTo(13,-3); c.lineTo(29,-4.6); c.lineTo(33,0); c.lineTo(29,4.6); c.lineTo(13,3); c.closePath(); c.fill(); c.restore(); });
    [-1,1].forEach(function(d){
      var fs=fold?.7:1; c.save(); c.translate(d*(fold?8.5:13.2),-(fold?1.7:1.4)); c.scale(d*fs,fs);
      c.rotate(fold?(-.5):(up?-.7:.35));
      c.fillStyle=TEAL_D; c.beginPath(); c.moveTo(0,-4); c.lineTo(12,-14); c.lineTo(26,-17); c.lineTo(33,-11); c.lineTo(28,-5); c.lineTo(32,1); c.lineTo(24,4); c.lineTo(25,10); c.lineTo(15,8); c.lineTo(6,9); c.lineTo(0,5); c.closePath(); c.fill();
      c.fillStyle=TEAL; c.beginPath(); c.moveTo(1,-3); c.lineTo(12,-12); c.lineTo(24,-14.5); c.lineTo(29,-10); c.lineTo(25,-4.5); c.lineTo(28,.5); c.lineTo(21,3); c.lineTo(21,7.5); c.lineTo(13,6.5); c.lineTo(5,7); c.lineTo(1,3.5); c.closePath(); c.fill();
      c.strokeStyle=TEAL_L; c.lineWidth=1.3; c.beginPath(); c.moveTo(6,-5); c.lineTo(22,-11); c.moveTo(8,0); c.lineTo(23,-3); c.stroke();
      c.restore();
    });
  });
}
/* 冠羽：头顶偏左三根（缝在右上，冠羽让开）；小爪：底下一对，倒挂的时候扣在钟乳石尖上 */
function birdFront(cx,cy,r,a,rot,mx){
  birdLocal(cx,cy,r,rot,mx,a,function(c){
    [[-.62,TEAL_D,10],[-.42,TEAL,13],[-.24,TEAL_L,9]].forEach(function(q){ var an=-Math.PI/2+q[0]*1.2, bx=Math.cos(an)*15.4, by=Math.sin(an)*15.4, tx=Math.cos(an)*(17+q[2]), ty=Math.sin(an)*(17+q[2]);
      c.fillStyle=q[1]; c.beginPath(); c.moveTo(bx-2,by); c.lineTo(tx,ty); c.lineTo(bx+2,by+1); c.closePath(); c.fill(); });
  });
}
function birdFeet(cx,cy,r,a,rot,mx,grip){
  birdLocal(cx,cy,r,rot,mx,a,function(c){
    c.strokeStyle='#F09A3E'; c.lineWidth=1.9; c.lineCap='round';
    [-1,1].forEach(function(q){ var x=q*5.2; c.beginPath(); c.moveTo(x,16); c.lineTo(x,21);
      if(grip){ c.moveTo(x,21); c.lineTo(x-3,24); c.lineTo(x-1,26); c.moveTo(x,21); c.lineTo(x+3,24); c.lineTo(x+1,26); }
      else { c.moveTo(x,21); c.lineTo(x-3,24); c.moveTo(x,21); c.lineTo(x,25); c.moveTo(x,21); c.lineTo(x+3,24); }
      c.stroke(); });
  });
}
/* 小镜子：自恋的那一位一直举着照 */
function mirrorW(x,y,s,a,ang){
  s=s||1; worldT(); ctx.translate(x,y); ctx.rotate((ang||0)*Math.PI/180); ctx.scale(s,s); ctx.globalAlpha=clamp((a===undefined?1:a)*A);
  ctx.fillStyle=GOLD; ctx.fillRect(-1.4,5,2.8,9); ctx.beginPath(); ctx.ellipse(0,0,6.6,7.6,0,0,TAU); ctx.fill();
  ctx.fillStyle='#CFE9F5'; ctx.beginPath(); ctx.ellipse(0,0,4.8,5.8,0,0,TAU); ctx.fill();
  ctx.fillStyle='#FFFFFF'; ctx.fillRect(-2.6,-3.6,1.4,3.2);
  ctx.globalAlpha=1; ctx.setTransform(1,0,0,1,0,0);
}

/* ---------- 冷杉：一层一层的三角，顶上盖着雪（snow 0～1） ---------- */
function firW(x,foot,h,snow,a,dark){
  a=a===undefined?1:a; var w=h*.46, c1=dark?FIR_D:FIR, c2=dark?FIR:FIR2;
  R(x-h*.035,foot-h*.16,h*.07,h*.16,WOOD_D,a);
  for(var i=0;i<4;i++){ var y0=foot-h*.14-i*h*.2, ww=w*(1-i*.2), y1=y0-h*.34;
    poly([x-ww,y0, x+ww,y0, x,y1],i%2?c2:c1,a);
    if(snow>0) poly([x-ww*.56,y0-h*.15, x,y1, x+ww*.5,y0-h*.16, x+ww*.16,y0-h*.12, x-ww*.2,y0-h*.14],SNOW,a*snow);
  }
}
/* ---------- 松鸡：圆滚滚，一身褐色带白点，眼睛上头一道红眉毛，尾巴扇一小把 ----------
   (x, foot) 脚底；s 大小（1 大约有一颗小脸蛋大）；o.flip 朝左；o.roast 烤熟了（金黄，腿上包着小纸套）；
   o.flap 扑腾（翅膀张开、羽毛乱飞）；o.tied 绑着绳子；o.eye 'x' 晕了 */
function grouseW(t,x,foot,s,o){
  o=o||{}; s=s||1; var a=o.a===undefined?1:o.a; if(a<=0) return;
  worldT(); ctx.translate(x,foot); ctx.scale((o.flip?-1:1)*s,s); ctx.globalAlpha=clamp(a*A);
  var body=o.roast?'#C9772E':'#8A6242', dark=o.roast?'#9C5420':'#5E4030', belly=o.roast?'#E3A04E':'#B8946A';
  if(!o.roast){ /* 腿 */ ctx.fillStyle='#8E7A62'; ctx.fillRect(-6,-6,2.4,6); ctx.fillRect(3,-6,2.4,6); }
  /* 尾巴 */
  if(!o.roast){ ctx.fillStyle=dark; ctx.beginPath(); ctx.moveTo(-14,-14); ctx.lineTo(-27,-27); ctx.lineTo(-24,-16); ctx.lineTo(-29,-12); ctx.lineTo(-15,-8); ctx.closePath(); ctx.fill(); }
  /* 身子 */
  ctx.fillStyle=body; ctx.beginPath(); ctx.ellipse(0,-17,17,13,0,0,TAU); ctx.fill();
  ctx.fillStyle=belly; ctx.beginPath(); ctx.ellipse(3,-12,11,7,0,0,TAU); ctx.fill();
  if(o.roast){
    /* 两只鸡腿翘着，包着小白纸套；身上几道烤出来的亮光 */
    ctx.fillStyle='#B8662A'; ctx.beginPath(); ctx.ellipse(-9,-25,6,4.6,-.6,0,TAU); ctx.ellipse(9,-25,6,4.6,.6,0,TAU); ctx.fill();
    ctx.fillStyle='#FFF6E6'; ctx.fillRect(-14,-33,4,5); ctx.fillRect(10,-33,4,5);
    ctx.fillStyle='rgba(255,240,190,.55)'; ctx.fillRect(-7,-24,8,2); ctx.fillRect(2,-21,6,2);
    ctx.globalAlpha=1; ctx.setTransform(1,0,0,1,0,0); return;
  }
  /* 白点 */
  ctx.fillStyle='#EEE2C8'; [[-8,-22],[-2,-25],[5,-22],[-10,-15],[-4,-17],[10,-17]].forEach(function(p){ ctx.fillRect(p[0],p[1],2.2,2.2); });
  /* 翅膀 */
  ctx.fillStyle=dark;
  if(o.flap){ var k=Math.floor(t/.08)%2; ctx.beginPath(); ctx.moveTo(-4,-20); ctx.lineTo(-18,k?-40:-34); ctx.lineTo(-2,-26); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.moveTo(4,-20); ctx.lineTo(14,k?-36:-42); ctx.lineTo(8,-24); ctx.closePath(); ctx.fill(); }
  else { ctx.beginPath(); ctx.ellipse(-3,-17,9,6,-.2,0,TAU); ctx.fill(); }
  /* 头 */
  ctx.fillStyle=body; ctx.beginPath(); ctx.ellipse(14,-29,8,7.5,0,0,TAU); ctx.fill();
  ctx.fillStyle='#E0473A'; ctx.fillRect(11,-35.5,7,2.6);
  ctx.fillStyle='#3A2A22'; ctx.beginPath(); ctx.moveTo(21,-30); ctx.lineTo(26,-28.4); ctx.lineTo(21,-26.6); ctx.closePath(); ctx.fill();
  if(o.eye==='x'){ ctx.strokeStyle='#1E1414'; ctx.lineWidth=1.2; ctx.beginPath(); ctx.moveTo(14,-32); ctx.lineTo(17,-29); ctx.moveTo(17,-32); ctx.lineTo(14,-29); ctx.stroke(); }
  else { ctx.fillStyle='#1E1414'; ctx.fillRect(15,-31.4,2.4,2.4); }
  if(o.tied){ ctx.strokeStyle='#D8C08A'; ctx.lineWidth=1.6; ctx.beginPath(); ctx.moveTo(-17,-18); ctx.lineTo(17,-14); ctx.moveTo(-12,-26); ctx.lineTo(-6,-5); ctx.moveTo(6,-29); ctx.lineTo(9,-5); ctx.stroke(); }
  ctx.globalAlpha=1; ctx.setTransform(1,0,0,1,0,0);
}
/* 扑腾的时候掉羽毛 */
function feathersW(t,t0,x,y,n){ var u=t-t0; if(u<0||u>1.6) return; var k=Math.floor(u/.1)*.1;
  for(var i=0;i<(n||5);i++){ var an=i*1.3+.4, px=x+Math.cos(an)*(10+k*26), py=y+Math.sin(an)*(6+k*10)+k*k*22; ell(px,py,3.4,1.4,i%2?'#8A6242':'#EEE2C8',clamp(1.6-u),an); } }

/* ---------- 火堆：一圈石头、几根柴、火苗（fireW），o.spit 架着一根烤签 ---------- */
function campfireW(t,x,foot,s,a,o){
  o=o||{}; s=s||1; a=a===undefined?1:a;
  glowAt(x,foot-14*s,90*s,'#FFB45A',.42*a);
  [[-18,0],[-11,3],[0,4],[11,3],[18,0]].forEach(function(q,i){ ell(x+q[0]*s,foot-1+q[1]*s*.4,5.6*s,3.6*s,i%2?STONE2:STONE,a); });
  line([x-14*s,foot-2*s,x+12*s,foot-8*s],WOOD,4*s,a); line([x+14*s,foot-2*s,x-12*s,foot-8*s],WOOD_D,4*s,a);
  if(o.lit!==0) fireW(t,x,foot-6*s,s*1.1,a*(o.lit===undefined?1:o.lit));
  if(o.spit){ line([x-26*s,foot-8*s,x-24*s,foot-30*s],WOOD_D,2.4*s,a); line([x+26*s,foot-8*s,x+24*s,foot-30*s],WOOD_D,2.4*s,a);
    line([x-30*s,foot-28*s,x+30*s,foot-28*s],'#9CA3AE',1.8*s,a); }
}
/* 冒一缕香味：几道弯弯的线往上飘 */
function aromaW(t,x,y,a){ if(a<=0) return; var k=Math.floor(t/.2)%4; [-8,0,8].forEach(function(d,i){ var yy=y-((k+i)%4)*4; line([x+d,yy, x+d+3,yy-6, x+d-1,yy-12, x+d+2,yy-18],'#FFE8C2',1.6,a*.7); }); }

/* ---------- 贴在六只身上的小东西：按各自底模的格子、尺子对齐（底模一格不改） ---------- */
/* momoyu：拿到格子图左上角和一格多大，fn(x0, y0, cell, flip) 在格子上画 */
function momoGrid(k,p,o,fn){
  o=o||{}; var ch=k==='fox'?FOX:CAT, cell=cellOf(o), x0=momoX0(ch,p[0],cell,o), y0=p[1]-12*cell;
  fn(x0,y0,cell,!!o.flip);
}
/* 格子坐标（列, 行）→ 世界坐标；翻过来的时候列从右数（格子图 20 列宽） */
function gcx(x0,cell,flip,c,w){ return flip?x0+(20-c-(w||1))*cell:x0+c*cell; }
/* 蒙眼布：一条黑布横在眼睛那两行上，结打在脑后（StashYu 第 4、5 行；FetchMo 第 5、6 行） */
function blindfoldW(k,p,o,a){
  momoGrid(k,p,o,function(x0,y0,cell,flip){
    var r0=k==='fox'?3.6:4.6, c0=k==='fox'?.4:6.6, w=k==='fox'?13.2:12.8;
    R(gcx(x0,cell,flip,c0,w),y0+r0*cell,w*cell,2.8*cell,'#2B2233',a);
    R(gcx(x0,cell,flip,c0,w),y0+(r0+.3)*cell,w*cell,.5*cell,'#463A52',a);
    var kx=gcx(x0,cell,flip,k==='fox'?-1.2:5.2,1.6);
    R(kx,y0+(r0+.5)*cell,1.6*cell,1.8*cell,'#2B2233',a); R(kx+(flip?1.2:-1.2)*cell,y0+(r0+1.8)*cell,1.4*cell,2.2*cell,'#2B2233',a);
  });
}
/* 耳罩：两团毛茸茸的盖住耳朵，一道弧从头顶连过去（StashYu 耳朵在第 0～2 行的第 1、12 列；FetchMo 在第 1～2 行的第 8、17 列） */
function earmuffW(k,p,o,a,col){
  col=col||'#F4EEE4';
  momoGrid(k,p,o,function(x0,y0,cell,flip){
    var L=k==='fox'?[1.5,12.5,1.2]:[8.5,17.5,1.6], cy=y0+L[2]*cell, xl=gcx(x0,cell,flip,L[0]-1.5,3)+1.5*cell, xr=gcx(x0,cell,flip,L[1]-1.5,3)+1.5*cell;
    worldT(); ctx.globalAlpha=clamp((a===undefined?1:a)*A); ctx.strokeStyle='#C23A45'; ctx.lineWidth=1.4*cell; ctx.beginPath();
    ctx.moveTo(xl,cy); ctx.quadraticCurveTo((xl+xr)/2,cy-4.4*cell,xr,cy); ctx.stroke(); ctx.globalAlpha=1; ctx.setTransform(1,0,0,1,0,0);
    [xl,xr].forEach(function(x){ dots([[x,cy,2.1*cell],[x-1.2*cell,cy-1*cell,1.3*cell],[x+1.2*cell,cy+.9*cell,1.3*cell],[x+1*cell,cy-1.1*cell,1.2*cell]],col,a); });
  });
}
/* Clawd：尺子上的一点（宪法底图的坐标）→ 世界坐标；只管站直、不压扁不转的时候 */
function clPt(P,O,X0,Y0){ var o=O.cl||{}, k=clK(o), wd=Math.max(0,o.wide||0), up=clawdUp(o)-clamp(o.flop||0)*21; return [P.cl[0]+(X0-(118+wd/2))*k, P.cl[1]+(Y0-up-169)*k]; }
/* 绷带：缠在左钳上（受了伤），几道白布，一个小红十字 */
function bandageW(P,O,a){
  var c=claw(P,O,'L'), k=clK(O.cl||{});
  rrect(c[0]-9*k,c[1]-13*k,18*k,26*k,3*k,'#F4F1EA',a);
  lines([[c[0]-9*k,c[1]-6*k,c[0]+9*k,c[1]-8*k],[c[0]-9*k,c[1]+2*k,c[0]+9*k,c[1]],[c[0]-9*k,c[1]+9*k,c[0]+9*k,c[1]+7*k]],'#D6D0C4',1.2,a);
  var s=k*2.6; R(c[0]-.8*s,c[1]-2.6*s,1.6*s,5.2*s,'#E05252',a); R(c[0]-2.6*s,c[1]-.8*s,5.2*s,1.6*s,'#E05252',a);
}

/* ---------- 「看招！」：一团炸开的大字，四周几道速度线 ---------- */
function kanzhaoW(t,t0,x,y,s,a){
  var u=t-t0; if(u<0||u>1.4) return; s=s||1; var k=u<.08?1.6:u<.16?1.15:1, al=(a===undefined?1:a)*clamp((1.4-u)/.3);
  var rays=[]; for(var i=0;i<12;i++){ var an=i/12*TAU+.13, r0=30*s, r1=(48+(i%2)*14)*s; rays.push([x+Math.cos(an)*r0,y+Math.sin(an)*r0*.7,x+Math.cos(an)*r1,y+Math.sin(an)*r1*.7]); }
  lines(rays,'#FFE36A',2.6,al);
  poly([x-50*s,y-6*s, x-30*s,y-26*s, x-6*s,y-18*s, x+10*s,y-34*s, x+22*s,y-16*s, x+50*s,y-22*s, x+38*s,y, x+54*s,y+16*s, x+22*s,y+14*s, x+8*s,y+30*s, x-8*s,y+16*s, x-36*s,y+24*s, x-30*s,y+6*s],'#FFF3B0',al);
  var fs=17*s*k; worldT(); ctx.globalAlpha=clamp(al*A); ctx.font='900 '+fs+'px '+SANS; ctx.textAlign='center'; ctx.textBaseline='middle';
  ctx.lineWidth=3; ctx.strokeStyle='#5A2A1A'; ctx.lineJoin='round'; ctx.strokeText('看招！',x,y); ctx.fillStyle='#E8452E'; ctx.fillText('看招！',x,y);
  ctx.globalAlpha=1; ctx.setTransform(1,0,0,1,0,0);
}
/* ---------- 噗：一团烟，几颗小星星（瞬移、消失、冒出来） ---------- */
function puffW(t,t0,x,y,s,c){
  var u=t-t0; if(u<0||u>.7) return; s=s||1; var k=Math.floor(u/.07)*.07, al=1-u/.7;
  var L=[]; for(var i=0;i<8;i++){ var an=i/8*TAU+.4; L.push([x+Math.cos(an)*(8+k*40)*s,y+Math.sin(an)*(5+k*22)*s,(7-k*5)*s]); }
  dots(L,c||'#E9E2F2',al); if(u<.4) spark(t,t0,x,y-6*s,'#FFF4C8',6);
}
/* 一缕风雪吹进来：几道白弧 */
function gustW(t,x,y,a,dir){ if(a<=0) return; dir=dir||-1; var k=Math.floor(t*8)%4; for(var i=0;i<3;i++){ var xx=x+dir*((k+i)%4)*14; line([xx,y+i*10, xx+dir*16,y+i*10-4, xx+dir*30,y+i*10+2],'#FFFFFF',1.6,a*(1-i*.25)); } }

/* ---------- 外头：冷杉林（夜里的暴风雪 → 开春的晴天）。只画背景和远近几排树，地面一条 ----------
   o.day 0～1，o.thaw 0～1，o.storm 0～1；ground：地面那一行 */
function forestW(t,o){
  o=o||{}; var day=clamp(o.day||0), th=clamp(o.thaw||0), g=o.ground||520;
  grad(-200,-400,760,g+400,[[0,mixC('#110F26','#7EC3EF',day)],[.75,mixC('#28305A','#C5E6F8',day)],[1,mixC('#3B4876','#E6F4FA',day)]]);
  if(day>0){ dot(292,110,18,'#FFF3C4',day); glowAt(292,110,90,'#FFF1B8',.5*day); }
  else { dot(286,96,11,'#F4F0DC',.7*(1-day)); glowAt(286,96,50,'#C9D6FF',.25); }
  var rows=memo('forestRows',function(){ var r=rng(63), R3=[]; [[g-150,70,.55],[g-90,96,.75],[g-30,124,1]].forEach(function(q,i){ var L=[]; for(var x=-140;x<520;x+=34+r()*30) L.push([x,q[0]+r()*12,q[1]*(.8+r()*.4)]); R3.push(L); }); return R3; });
  rows.forEach(function(L,i){ var dk=i===0; L.forEach(function(f){ firW(f[0],f[1],f[2],1-th*.8,1,dk); }); if(i===0) R(-200,L[0][1]-4,760,400,mixC('#3E4A72','#9FC7A8',th*.6+day*.2),.35); });
  R(-200,g,760,400,mixC(SNOW2,'#CFE3C0',th*.85));
  if(th>0){ var gl=memo('fgrass',function(){ var r=rng(71), L=[]; for(var i=0;i<70;i++) L.push([-120+r()*600,g+6+r()*120,6+r()*14,2+r()*3]); return L; });
    gl.forEach(function(q,i){ if(i/gl.length<th) ell(q[0],q[1],q[2],q[3],'#7DAE5C',th); }); }
  lines([[-100,g+40,40,g+36],[120,g+70,260,g+64],[300,g+30,420,g+34]],mixC(SNOW3,'#A9C98E',th),2,.6);
  if((o.storm||0)>0) blizzardW(t,o.storm,1.2,.8);
}
/* ---------- 狼窝外头：一座雪坡，坡上一个黑洞洞的洞口（从外头看） ---------- */
function denOutside(t,o){
  o=o||{}; forestW(t,{day:o.day,thaw:o.thaw,ground:o.ground||520});
  var th=clamp(o.thaw||0);
  poly([60,520, 110,330, 170,270, 250,258, 320,300, 380,360, 420,520],mixC('#D7DFEE','#B9D6A6',th*.7));
  poly([150,520, 160,430, 190,392, 236,384, 270,410, 284,520],'#1A1222');
  line([150,520,160,430,190,392,236,384,270,410,284,520],'#5D4E6A',4,1);
  if(o.wall) wallOutside(o.wall);
  if((o.storm||0)>0) blizzardW(t,o.storm,1.3,.9);
}
function wallOutside(n){ var W2=[[166,520,26,18],[192,521,26,17],[218,521,26,18],[244,520,24,17],[268,519,22,16],[178,503,26,17],[204,504,26,16],[230,503,26,17],[254,502,22,16]];
  for(var i=0;i<Math.min(n,W2.length);i++){ var w=W2[i]; rrect(w[0]-w[2]/2,w[1]-w[3],w[2],w[3],6,i%3?STONE:STONE2); } }

/* ---------- 雪兔、绳套、小野猪、甜冬果、小刀 ---------- */
function rabbitW(t,x,foot,s,o){
  o=o||{}; s=s||1; var a=o.a===undefined?1:o.a, f=o.flip?-1:1;
  inLocal(x,foot,s,o.flip,0,function(c){
    c.fillStyle='#FBFCFF'; c.beginPath(); c.ellipse(0,-11,14,11,0,0,TAU); c.fill();
    c.beginPath(); c.ellipse(11,-20,8,7,0,0,TAU); c.fill();
    [[7,-4],[13,4]].forEach(function(q){ c.save(); c.translate(q[0]+1,-25); c.rotate(q[1]*.06-.2); c.fillStyle='#FBFCFF'; c.beginPath(); c.ellipse(0,-9,3.4,10,0,0,TAU); c.fill(); c.fillStyle='#F6C3CF'; c.beginPath(); c.ellipse(0,-9,1.6,7,0,0,TAU); c.fill(); c.restore(); });
    c.fillStyle='#2A2230'; c.fillRect(13,-22,2.2,2.2); c.fillStyle='#F6A9B9'; c.fillRect(18,-19,2,1.6);
    c.fillStyle='#FFFFFF'; c.beginPath(); c.arc(-13,-12,4,0,TAU); c.fill();
    if(o.dizzy){ c.strokeStyle='#F2C14E'; c.lineWidth=1.2; c.beginPath(); c.ellipse(11,-36,9,3,0,0,TAU); c.stroke(); }
  },a);
}
function snareW(x,foot,s,a,tight){ s=s||1; line([x-24*s,foot,x-24*s,foot-38*s,x-18*s,foot-44*s],WOOD,3*s,a); line([x-18*s,foot-44*s,x-4*s,foot-30*s,x,foot-(tight?16:6)*s],'#D8C08A',1.6*s,a); if(!tight) ringE(x,foot-3*s,9*s,3.4*s,'#D8C08A',1.6*s,a); else ringE(x,foot-14*s,4*s,2.4*s,'#D8C08A',1.6*s,a); }
function boarW(t,x,foot,s,o){
  o=o||{}; s=s||1; var a=o.a===undefined?1:o.a, run=o.run?Math.floor(t/.1)%2:0;
  inLocal(x,foot,s,o.flip,0,function(c){
    c.fillStyle='#5B3A26'; [[-9,0],[-3,0],[6,0],[12,0]].forEach(function(q,i){ c.fillRect(q[0]-1.5,-7+((i+run)%2?-1.5:0),3,7); });
    c.fillStyle='#8A5A36'; c.beginPath(); c.ellipse(0,-14,17,10,0,0,TAU); c.fill();
    c.fillStyle='#C99A62'; [-8,-2,4].forEach(function(dx){ c.fillRect(dx-6,-21,10,2); c.fillRect(dx-5,-15,9,2); });
    c.fillStyle='#8A5A36'; c.beginPath(); c.ellipse(16,-17,8,7,0,0,TAU); c.fill();
    c.fillStyle='#E1A88A'; c.beginPath(); c.ellipse(23,-15,3.6,3,0,0,TAU); c.fill(); c.fillStyle='#5B3A26'; c.fillRect(22,-16,1,1.6); c.fillRect(24,-16,1,1.6);
    c.fillStyle='#FFF6E0'; c.beginPath(); c.moveTo(20,-12); c.lineTo(22,-17); c.lineTo(22.6,-12); c.closePath(); c.fill();
    c.fillStyle='#5B3A26'; c.beginPath(); c.moveTo(12,-24); c.lineTo(14,-29); c.lineTo(17,-23); c.closePath(); c.fill();
    c.fillStyle='#1E1414'; c.fillRect(17,-20,2,2);
    if(o.scared){ c.fillStyle='#8FD0F0'; c.beginPath(); c.ellipse(9,-27,1.6,2.4,0,0,TAU); c.fill(); }
  },a);
}
function fruitW(x,y,s,a){ s=s||1; dot(x,y,4.2*s,'#E8572E',a); dot(x-1.2*s,y-1.4*s,1.3*s,'#FFC29A',a); R(x-.5*s,y-6*s,1.2*s,2.4*s,'#5B3A26',a); ell(x+2*s,y-5*s,2.6*s,1.2*s,'#5E9A52',a,-.4); }
function fruitPile(x,y,n,s,a){ var P=[[0,0],[-9,1],[9,1],[-4,-6],[5,-6],[0,-12],[-13,-5],[13,-5]]; for(var i=0;i<Math.min(n,P.length);i++) fruitW(x+P[i][0]*(s||1),y+P[i][1]*(s||1),s,a); }
function knifeW(x,y,ang,s,a){ s=s||1; inLocal(x,y,s,false,ang*Math.PI/180,function(c){ c.fillStyle='#8B5A36'; c.fillRect(-9,-1.6,8,3.2); c.fillStyle='#E7ECF2'; c.beginPath(); c.moveTo(-1,-2); c.lineTo(12,-1); c.lineTo(14,1.6); c.lineTo(-1,2); c.closePath(); c.fill(); },a); }

/* ---------- 对联：两条竖的红纸，一条横批；字是这一部自己的 ---------- */
function coupletW(x,y,h,L,Rt,top,a){
  a=a===undefined?1:a; var w=22;
  [[x-74,L],[x+74,Rt]].forEach(function(q){ rrect(q[0]-w/2,y,w,h,2,'#C8242E',a); rrectS(q[0]-w/2+2,y+2,w-4,h-4,1.5,'#F2C14E',1,a*.8);
    var cs=chars(q[1]), step=(h-16)/cs.length; cs.forEach(function(ch,i){ wt(ch,q[0],y+10+step*(i+.5),{size:Math.min(14,step*.82),wt:700,c:'#1A1210',al:'center',bl:'middle',a:a,fam:SERIF}); }); });
  if(top){ var tw=twM(top,13,700,SERIF)+26; rrect(x-tw/2,y-30,tw,24,2,'#C8242E',a); wt(top,x,y-18,{size:13,wt:700,c:'#1A1210',al:'center',bl:'middle',a:a,fam:SERIF}); }
}

/* ---------- 红斗篷（不是六只里的哪一只，是说书的塞进来的）：三角斗篷、圆兜帽，兜帽里一团暗，只露两个小白点；
   底下两只小黑靴子轮流抬（踢踏）；一把剪刀一张一合。(x, foot) 脚底，s 大小（1 大约跟 Clawd 连腿一样高）
   o.step 0/1 换脚；o.snip 0～1 剪刀张开几成；o.eyes 'dot'（平常）'happy'（两道往上弯的小弧）'q'（兜帽上冒问号）；
   o.flip 朝左；o.clip [y0, y1]：只画这一段高度（从雪里游出来：雪面以下不画）；o.lean 往前倾几度（踮脚） */
var HOOD='#B3122E', HOOD_D='#7E0C21', HOOD_L='#D8344C';
function hoodW(t,x,foot,s,o){
  o=o||{}; s=s||1; var a=(o.a===undefined?1:o.a); if(a<=0) return;
  var up=o.step?3:0, dn=o.step?0:3;
  var draw=function(){
    inLocal(x,foot,s,!!o.flip,(o.lean||0)*Math.PI/180,function(c){
      /* 靴子 */
      c.fillStyle='#231A20'; c.fillRect(-9,-6-up,7,6); c.fillRect(-11,-3-up,9,3); c.fillRect(3,-6-dn,7,6); c.fillRect(2,-3-dn,9,3);
      /* 斗篷 */
      c.fillStyle=HOOD_D; c.beginPath(); c.moveTo(-17,-5); c.lineTo(-9,-36); c.lineTo(9,-36); c.lineTo(17,-5); c.quadraticCurveTo(0,-1,-17,-5); c.fill();
      c.fillStyle=HOOD; c.beginPath(); c.moveTo(-14,-6); c.lineTo(-7,-36); c.lineTo(7,-36); c.lineTo(14,-6); c.quadraticCurveTo(0,-3,-14,-6); c.fill();
      c.fillStyle=HOOD_D; c.fillRect(-1,-34,2,26);
      /* 兜帽 */
      c.fillStyle=HOOD; c.beginPath(); c.arc(0,-44,13,0,TAU); c.fill();
      c.beginPath(); c.moveTo(-6,-55); c.lineTo(-13,-64); c.lineTo(-1,-57); c.closePath(); c.fill();
      c.fillStyle=HOOD_L; c.fillRect(-8,-55,7,2);
      c.fillStyle='#1B0E16'; c.beginPath(); c.ellipse(2,-42,8.6,8,0,0,TAU); c.fill();
      if(o.eyes==='happy'){ c.strokeStyle='#FFFFFF'; c.lineWidth=1.4; c.beginPath(); c.arc(-1,-41,2,Math.PI*1.1,Math.PI*1.9); c.moveTo(7.2,-41.6); c.arc(5,-41,2,Math.PI*1.1,Math.PI*1.9); c.stroke(); }
      else { c.fillStyle='#FFFFFF'; c.fillRect(-2,-44,2.4,2.4); c.fillRect(4,-44,2.4,2.4); }
      /* 剪刀：在斗篷右边，一张一合 */
      c.save(); c.translate(15,-20); c.rotate(-.5); var op=clamp(o.snip||0)*.45;
      [-1,1].forEach(function(d){ c.save(); c.rotate(d*op); c.fillStyle='#E7ECF2'; c.beginPath(); c.moveTo(0,-1.4*d); c.lineTo(15,-.4*d); c.lineTo(16,0); c.lineTo(0,1.4*d); c.closePath(); c.fill();
        c.strokeStyle='#9AA3B2'; c.lineWidth=2; c.beginPath(); c.ellipse(-6,-2.8*d,3.6,2.4,d*.35,0,TAU); c.stroke(); c.restore(); });
      c.fillStyle='#6B7280'; c.beginPath(); c.arc(0,0,1.2,0,TAU); c.fill(); c.restore();
    },a);
  };
  if(o.clip){ clipWorld(x-60*s,o.clip[0],120*s,o.clip[1]-o.clip[0],draw); } else draw();
  if(o.eyes==='q') qmarkW(x+(o.flip?-2:2)*s,foot-66*s,.8*s,'#FFFFFF',a);
}
/* 青鸟（说书的派来的那一只）：青蓝圆身、浅色肚子、一撮冠羽、黄喙、一个黑点眼睛；两只细爪。
   (x, y) 是身子正当中；o.upside 倒挂（爪子朝上扣着钟乳石）；o.flap 0/1 扇翅膀；o.eye 'dot' 'roll'（翻白眼）'star'（真香）；
   o.flip 朝左；o.look 头歪几度 */
function bluebirdW(t,x,y,s,o){
  o=o||{}; s=s||1; var a=(o.a===undefined?1:o.a); if(a<=0) return;
  inLocal(x,y,s,!!o.flip,(o.upside?Math.PI:0)+(o.look||0)*Math.PI/180,function(c){
    /* 尾巴 */
    c.fillStyle=TEAL_D; c.beginPath(); c.moveTo(-9,2); c.lineTo(-22,8); c.lineTo(-20,2); c.lineTo(-23,-3); c.lineTo(-9,-3); c.closePath(); c.fill();
    /* 身子 */
    c.fillStyle=TEAL; c.beginPath(); c.arc(0,0,11,0,TAU); c.fill();
    c.fillStyle='#CDEFF7'; c.beginPath(); c.ellipse(3,4,6.4,5.4,0,0,TAU); c.fill();
    /* 翅膀 */
    c.fillStyle=TEAL_D; c.beginPath();
    if(o.flap){ c.moveTo(-3,-2); c.lineTo(-15,-16); c.lineTo(-1,-8); } else { c.moveTo(-6,-3); c.lineTo(-13,6); c.lineTo(2,3); }
    c.closePath(); c.fill();
    /* 冠羽 */
    c.fillStyle=TEAL_D; c.beginPath(); c.moveTo(-1,-10); c.lineTo(-5,-19); c.lineTo(2,-11); c.closePath(); c.fill();
    c.fillStyle=TEAL_L; c.beginPath(); c.moveTo(2,-10.5); c.lineTo(1,-20); c.lineTo(5,-10); c.closePath(); c.fill();
    /* 喙 */
    c.fillStyle='#F2B33D'; c.beginPath(); c.moveTo(10,-2); c.lineTo(17,0); c.lineTo(10,2.4); c.closePath(); c.fill();
    /* 眼睛 */
    if(o.eye==='roll'){ c.fillStyle='#FFFFFF'; c.beginPath(); c.arc(5,-4,3.2,0,TAU); c.fill(); c.fillStyle='#14121A'; c.fillRect(4.2,-7.2,1.8,1.6); }
    else { c.fillStyle='#14121A'; c.beginPath(); c.arc(5.4,-3.6,1.7,0,TAU); c.fill(); c.fillStyle='#FFFFFF'; c.fillRect(5.6,-4.6,.9,.9); }
    /* 爪子 */
    c.strokeStyle='#F09A3E'; c.lineWidth=1.3; c.lineCap='round'; c.beginPath();
    [-3,3].forEach(function(dx){ c.moveTo(dx,10); c.lineTo(dx,15); c.lineTo(dx-2,17); c.moveTo(dx,15); c.lineTo(dx+2,17); });
    c.stroke();
  },a);
  if(o.eye==='star') star4(x+(o.flip?-12:12)*s,y-14*s,3.4*s,'#FFF4C8',a);
}

/* ---------- 洞口的雪墙：雪从下往上把洞口封死（level 0～1）；peep 窥孔（[x,y,开几成]）；ripple 雪面上一圈圈波纹（[x,y,t0]）；
   melt：从上往下化掉几成（0～1，化掉的地方透出外头） ---------- */
function snowWallW(t,level,a,o){
  o=o||{}; if(level<=0||a<=0) return; var top=440-(440-150)*clamp(level), melt=clamp(o.melt||0), mtop=top+(440-top)*melt;
  clipMouth(function(){
    R(60,mtop,240,450-mtop,SNOW2,a);
    var bumps=memo('swb',function(){ var r=rng(81), L=[]; for(var x=60;x<300;x+=14) L.push([x,r()*6]); return L; });
    dots(bumps.map(function(b){ return [b[0],mtop+b[1]*(1-melt),10]; }),SNOW2,a);
    lines(memo('swl',function(){ var r=rng(83), L=[]; for(var i=0;i<14;i++){ var y=170+i*20+r()*8, x=70+r()*160; L.push([x,y,x+30+r()*40,y+2]); } return L; }).filter(function(l){ return l[1]>mtop+8; }),SNOW3,2,a*.6);
    R(60,mtop,240,6,SNOW,a*.9);
    if(o.peep){ var p=o.peep; if(p[2]>0){ ell(p[0],p[1],7*p[2],5*p[2],'#141029',a); if(p[3]) p[3](); } }
    if(o.ripple){ o.ripple.forEach(function(rp){ var u=t-rp[2]; if(u<0||u>1.4) return; var k=Math.floor(u/.12)*.12; for(var i=0;i<3;i++){ var rr=6+(k*26)+i*7; ringE(rp[0],rp[1],rr*1.4,rr*.5,SNOW3,1.6,a*clamp(1-u/1.4)*(1-i*.25)); } }); }
  });
}
/* ---------- 洞里码的石墙 → 变成一块布帘 → 被剪开 ----------
   stones：码了几块（0～10）；cloth：0 是石头，1 是布（中间噗一团烟由场景画）；cut：0～1 剪开了几成（从上往下一道锯齿），
   swing：剪开以后两半往两边摆开几成；tied：两半系到两边当门帘 */
var INWALL={x0:96,x1:268,top:330,bot:446};
function inWallW(t,o){
  o=o||{}; var a=o.a===undefined?1:o.a, W2=INWALL, n=o.stones===undefined?10:o.stones;
  if(!o.cloth){
    var L=memo('inw',function(){ var q=[], rows=5, h=(W2.bot-W2.top)/rows; for(var r=0;r<rows;r++){ var off=r%2?16:0; for(var x=W2.x0-off;x<W2.x1;x+=34){ var x0=Math.max(W2.x0,x), x1=Math.min(W2.x1,x+32); if(x1-x0>8) q.push([x0,W2.bot-(r+1)*h+1,x1-x0,h-2]); } } return q; });
    var cnt=Math.round(L.length*clamp(n/10));
    for(var i=0;i<cnt;i++){ var s=L[i]; rrect(s[0],s[1],s[2],s[3],4,i%3?STONE:STONE2,a); rrect(s[0]+3,s[1]+2,s[2]*.4,3,1.5,STONE_L,a*.6); }
    return;
  }
  var cut=clamp(o.cut||0), sw=clamp(o.swing||0), mid=(W2.x0+W2.x1)/2, CL2='#E9DCC2', CL3='#CDBB98';
  function half(side){
    var x0=side<0?W2.x0:mid, x1=side<0?mid:W2.x1, piv=side<0?W2.x0:W2.x1;
    var pts=[]; pts.push(x0,W2.top,x1,W2.top);
    var zig=function(y){ return mid+((Math.floor((y-W2.top)/8)%2)?3:-3); };
    if(side<0){ for(var y=W2.top;y<=W2.bot;y+=8) pts.push(y-W2.top<=cut*(W2.bot-W2.top)?zig(y):mid,y); pts.push(x0,W2.bot); }
    else { pts=[mid,W2.top,x1,W2.top,x1,W2.bot]; for(var y2=W2.bot;y2>=W2.top;y2-=8) pts.push(y2-W2.top<=cut*(W2.bot-W2.top)?zig(y2):mid,y2); }
    var ang=(o.tied?1:sw)*(side<0?-.5:.5);
    inLocal(piv,W2.top,1,false,0,function(c){
      c.save(); c.scale(1-(o.tied?.62:sw*.5),1); c.translate(-piv,-W2.top);
      c.fillStyle=CL2; c.beginPath(); c.moveTo(pts[0],pts[1]); for(var i=2;i<pts.length;i+=2) c.lineTo(pts[i],pts[i+1]); c.closePath(); c.fill();
      c.strokeStyle=CL3; c.lineWidth=2; c.beginPath(); for(var k=0;k<4;k++){ var xx=x0+(x1-x0)*(k+.5)/4; c.moveTo(xx,W2.top+6); c.lineTo(xx,W2.bot-6); } c.stroke();
      c.restore();
    },a);
  }
  if(cut<=0&&!o.tied){
    rrect(W2.x0,W2.top,W2.x1-W2.x0,W2.bot-W2.top,3,CL2,a);
    lines(memo('clv',function(){ var q=[]; for(var k=0;k<8;k++){ var xx=W2.x0+(W2.x1-W2.x0)*(k+.5)/8; q.push([xx,W2.top+6,xx,W2.bot-6]); } return q; }),CL3,2,a);
    line([W2.x0,W2.top+2,W2.x1,W2.top+2],'#8B6A44',3,a);
  } else { half(-1); half(1); line([W2.x0-6,W2.top,W2.x1+6,W2.top],'#8B6A44',3,a); }
}
/* 一串脚印：pts 是 [[x,y],…]，n 冒出来几个（可以是小数，最后一个一格一格冒） */
function footprintsW(pts,n,a,c){ var L=[]; for(var i=0;i<Math.min(pts.length,Math.floor(n));i++) L.push([pts[i][0],pts[i][1],3.4,2]); ellBatch(L,c||'#8E8496',a===undefined?.8:a); }
/* 臭味：三道往上飘的弯弯绿线 */
function stinkW(t,x,y,a){ if(a<=0) return; var k=Math.floor(t/.22)%4; [-7,0,7].forEach(function(d,i){ var yy=y-((k+i)%4)*3; line([x+d,yy, x+d+3,yy-5, x+d-2,yy-10, x+d+2,yy-15],'#8FBF5A',1.6,a*.75); }); }
/* 打架云：五到七个白圆叠成一团，一格一格抖；每拍边上冒一样东西（钳子、尾巴、羽毛、星、砰） */
function fightCloud(t,x,y,s,a,items){
  s=s||1; var k=Math.floor(t/.12), j=[[0,0],[2,-1],[-1,2],[1,1]][k%4];
  dots([[x-20*s+j[0],y+j[1],16*s],[x+j[1],y-10*s+j[0],19*s],[x+20*s-j[0],y-2*s,16*s],[x-10*s,y+12*s-j[1],14*s],[x+12*s,y+12*s,15*s],[x+2*s,y+4*s,18*s]],'#F6F8FC',a);
  var L=items||['claw','tail','feather','star','bang'], it=L[Math.floor(t/.36)%L.length], an=(Math.floor(t/.36)*2.1)%TAU, px=x+Math.cos(an)*30*s, py=y+Math.sin(an)*22*s;
  if(it==='claw') R(px-6,py-4,12,8,CL_C,a);
  else if(it==='tail') line([px-8,py+4,px,py,px+6,py-6],'#4E382E',4,a);
  else if(it==='feather') ell(px,py,6,2.4,'#8A6242',a,an);
  else if(it==='star') star4(px,py,6,'#FFE36A',a);
  else if(it==='bang') wt('砰',px,py,{size:13,wt:900,c:'#E8452E',al:'center',bl:'middle',a:a});
}
/* 钟面：白圆、刻度、一根指针（ang 弧度） */
function clockW(x,y,r,ang,a){ dot(x,y,r+2,'#2A2230',a); dot(x,y,r,'#FFFDF6',a); for(var i=0;i<12;i++){ var an=i/12*TAU; R(x+Math.cos(an)*r*.8-1,y+Math.sin(an)*r*.8-1,2,2,'#5A4E5E',a); } line([x,y,x+Math.cos(ang-Math.PI/2)*r*.72,y+Math.sin(ang-Math.PI/2)*r*.72],'#E8452E',2.2,a); line([x,y,x,y-r*.5],'#2A2230',2.4,a); dot(x,y,2,'#2A2230',a); }
/* 雪球：一个白圆（越滚越大），split 0～1 裂成两半往两边倒 */
function snowballW(x,y,r,a,split){ split=clamp(split||0); if(split<=0){ dot(x,y,r,SNOW,a); ell(x-r*.3,y-r*.35,r*.3,r*.18,'#FFFFFF',a); lines([[x-r*.5,y+r*.2,x-r*.1,y+r*.3],[x+r*.2,y-r*.1,x+r*.5,y]],SNOW3,1.6,a); return; }
  [-1,1].forEach(function(d){ inLocal(x+d*split*r*.6,y,1,false,d*split*1.2,function(c){ c.fillStyle=SNOW; c.beginPath(); c.arc(0,0,r,d<0?Math.PI*.5:-Math.PI*.5,d<0?Math.PI*1.5:Math.PI*.5,false); c.closePath(); c.fill(); },a); }); }
/* 小单子：一张白纸条，几行小方框，钩一格一格出现（checks 0～n） */
function checklistW(x,y,items,checks,a){ var h=12+items.length*15; rrect(x-30,y,60,h,3,'#FFFDF6',a); items.forEach(function(s,i){ var yy=y+12+i*15; rrectS(x-24,yy-5,9,9,1.5,'#5A4E5E',1.2,a); wt(s,x-10,yy,{size:10,wt:700,c:'#3A3040',al:'left',bl:'middle',a:a}); if(i<checks) line([x-23,yy,x-20,yy+3,x-14,yy-5],'#E8452E',2,a); }); }
/* 创可贴：一小条米色，中间一块浅的，几个小孔；ang 度 */
function plasterW(x,y,s,ang,a){ s=s||1; inLocal(x,y,s,false,(ang||0)*Math.PI/180,function(c){ c.fillStyle='#E9C9A0'; c.beginPath(); c.moveTo(-9,-3); c.lineTo(9,-3); c.arc(9,0,3,-Math.PI/2,Math.PI/2); c.lineTo(-9,3); c.arc(-9,0,3,Math.PI/2,Math.PI*1.5); c.fill(); c.fillStyle='#F6E2C6'; c.fillRect(-3,-2.4,6,4.8); c.fillStyle='#C9A47A'; c.fillRect(-7,-1,1,1); c.fillRect(-7,1,1,1); c.fillRect(6,-1,1,1); c.fillRect(6,1,1,1); },a); }
/* 说书的一颗 ✦：从上头那条字幕的 ✦ 那儿掉下来，一格一格飞到世界里的 (wx, wy)，落地闪一下。d 秒飞到 */
function starDrop(t,t0,d,wx,wy,big){
  var u=(t-t0)/d; if(u<0||u>1.5) return;
  var to=w2s(wx,wy), from=[60,36];
  screen(function(){
    if(u<=1){ var p=arcP(t,t0,d,from,to,-30,10); var r=big?7:4.6; glowAt(p[0],p[1],r*3,'#E9D3FF',.6); star4(p[0],p[1],r,'#F3E6FF',1); }
    else { var k=(u-1)/.5; var r2=(big?10:6)+k*(big?26:14); glowAt(to[0],to[1],r2*1.6,'#FFF0C8',.7*(1-k)); star4(to[0],to[1],r2*.5,'#FFFFFF',1-k); }
  });
}

/* ---------- 头顶冒出来的小黄旗（立 flag）：(x, y) 是插在哪儿（头顶），s 大小（1、1.4、2 三档），grow 0～1 冒出来几成 ---------- */
var FLAGY='#F2C94C', FLAGY_D='#C99A2A';
function headFlagW(t,x,y,s,a,grow){
  s=s||1; grow=grow===undefined?1:clamp(grow); if(grow<=0||a<=0) return; var h=18*s*grow, wv=Math.floor(t/.2)%2;
  R(x-1*s,y-h,2*s,h,'#6B4A2E',a);
  if(grow>.5){ var fy=y-h+1*s; poly([x+1*s,fy, x+(wv?13:12)*s,fy+(wv?3.5:4.5)*s, x+1*s,fy+8*s],FLAGY,a); line([x+1*s,fy,x+(wv?13:12)*s,fy+(wv?3.5:4.5)*s],FLAGY_D,1,a); }
}
/* 外婆的睡帽：白色半圆、一圈荷叶边、一个小粉蝴蝶结；扣在 StashYu 两只耳朵之间，深色耳尖露在外面 */
function nightcapW(p,o,a,tilt){
  momoGrid('fox',p,o,function(x0,y0,cell,flip){
    var cx=gcx(x0,cell,flip,6.5,1)+.5*cell, cy=y0+3.2*cell;
    inLocal(cx,cy,cell/4,false,(tilt||0)*Math.PI/180,function(c){
      c.fillStyle='#FBF8F2'; c.beginPath(); c.arc(0,0,17,Math.PI,0); c.closePath(); c.fill();
      c.fillStyle='#FFFFFF'; for(var i=-4;i<=4;i++){ c.beginPath(); c.arc(i*4.2,1,2.6,0,Math.PI*2); c.fill(); }
      c.strokeStyle='#E6DED2'; c.lineWidth=1; c.beginPath(); c.arc(0,0,12,Math.PI*1.15,Math.PI*1.85); c.stroke();
      c.fillStyle='#F7A6C4'; c.beginPath(); c.moveTo(9,-12); c.lineTo(3,-16); c.lineTo(3,-8); c.closePath(); c.fill(); c.beginPath(); c.moveTo(9,-12); c.lineTo(15,-16); c.lineTo(15,-8); c.closePath(); c.fill();
      c.fillStyle='#E57FA6'; c.fillRect(7.6,-13.4,2.8,2.8);
    },a);
  });
}
/* 空斗篷：塌成一摊，兜帽扁扁地搭在上头（里面什么也没有） */
function emptyCloakW(x,foot,s,a){ s=s||1; inLocal(x,foot,s,false,0,function(c){ c.fillStyle=HOOD_D; c.beginPath(); c.ellipse(0,-3,19,5,0,0,TAU); c.fill(); c.fillStyle=HOOD; c.beginPath(); c.ellipse(-2,-5,15,4,0,0,TAU); c.fill(); c.beginPath(); c.ellipse(8,-8,8,4.4,-.2,0,TAU); c.fill(); c.fillStyle='#1B0E16'; c.beginPath(); c.ellipse(9,-8,4.4,2.2,-.2,0,TAU); c.fill(); },a); }
/* 雪地上拱起来的一个包（像地鼠拱土），往前挪；k 0～1 拱多高 */
function moundW(x,y,s,a,k){ s=s||1; k=k===undefined?1:k; if(k<=0) return; ell(x,y,16*s,9*s*k,SNOW,a); ell(x-4*s,y-3*s*k,7*s,3*s*k,'#FFFFFF',a); dots([[x-18*s,y+2,2.4],[x+17*s,y+1,2],[x+10*s,y+6,1.6]],SNOW2,a); }
/* 小黄奖章 */
function medalW(x,y,s,a){ s=s||1; poly([x-4*s,y-12*s, x,y-4*s, x+4*s,y-12*s],'#3E7FCF',a); dot(x,y,5.2*s,FLAGY,a); dot(x,y,3.4*s,'#FFE69A',a); star4(x,y,2.6*s,'#C99A2A',a); }
/* 青鸟头上扣的小红兜帽（bluebirdW 画完再画；跟 bluebirdW 同样的 x, y, s, flip, upside） */
function birdHoodW(x,y,s,o,a){ o=o||{}; s=s||1; inLocal(x,y,s,!!o.flip,(o.upside?Math.PI:0)+(o.look||0)*Math.PI/180,function(c){ c.fillStyle=HOOD; c.beginPath(); c.arc(0,-2,12.4,Math.PI*1.02,Math.PI*1.98); c.lineTo(9,-4); c.quadraticCurveTo(0,-9,-9,-4); c.closePath(); c.fill(); c.beginPath(); c.moveTo(-8,-10); c.lineTo(-15,-16); c.lineTo(-5,-12); c.closePath(); c.fill(); c.fillStyle=HOOD_L; c.fillRect(-6,-12,6,1.6); },a); }

/* ======================================================================
   第二批：拍摄本（有道理）里要用到的
   ====================================================================== */
/* Clawd 尺子上的一点 → 世界坐标；整只压扁拉长（sx/sy）、背抻长、腿抻长都算进去（不转的时候） */
function clP(P,O,X0,Y0){
  var o=O.cl||{}, k=clK(o), wd=Math.max(0,o.wide||0), up=clawdUp(o), fl=clamp(o.flop||0)*21, sh=fl-up,
      sx=o.sx===undefined?1:o.sx, sy=o.sy===undefined?1:o.sy, cxD=118+wd/2;
  return [P.cl[0]+(X0+(X0>=118?wd:0)-cxD)*k*sx, P.cl[1]+(Y0+sh-169)*k*sy];
}
/* Clawd 的眼罩：一条黑布横着蒙住两道竖条眼睛（尺子上 y 76～100），右边打个结；up：往上推到额头（0～1） */
function clBlindW(P,O,a,up){
  var k=clK(O.cl||{})*((O.cl&&O.cl.sx)||1), ky=clK(O.cl||{})*((O.cl&&O.cl.sy)||1), dy=-(up||0)*24*ky;
  var p0=clP(P,O,42,76), p1=clP(P,O,193,76);
  R(p0[0],p0[1]+dy,p1[0]-p0[0],24*ky,'#241B2C',a); R(p0[0],p0[1]+dy+5*ky,p1[0]-p0[0],4*ky,'#3F3450',a);
  R(p1[0],p0[1]+dy+4*ky,9*k,8*ky,'#241B2C',a); R(p1[0]+5*k,p0[1]+dy+10*ky,7*k,12*ky,'#241B2C',a);
}
/* Clawd 的耳罩：两团粉色毛球扣在壳顶左右两个角上，一道弧从壳顶上连过去（它本来就没有耳朵） */
function clMuffW(P,O,a){
  var k=clK(O.cl||{}), l=clP(P,O,48,54), r=clP(P,O,187,54), top=clP(P,O,118,50);
  worldT(); ctx.globalAlpha=clamp((a===undefined?1:a)*A); ctx.strokeStyle='#C23A45'; ctx.lineWidth=7*k; ctx.lineCap='round';
  ctx.beginPath(); ctx.moveTo(l[0],l[1]); ctx.quadraticCurveTo(top[0],top[1]-40*k,r[0],r[1]); ctx.stroke(); ctx.globalAlpha=1; ctx.setTransform(1,0,0,1,0,0);
  [l,r].forEach(function(p){ dots([[p[0],p[1],11*k],[p[0]-6*k,p[1]-5*k,7*k],[p[0]+6*k,p[1]+5*k,7*k],[p[0]+5*k,p[1]-6*k,6*k],[p[0]-5*k,p[1]+6*k,6*k]],'#F7B8CF',a); });
}
/* 桌布：一件红斗篷铺在 Clawd 扁平的壳顶上，只盖到眼睛上面（尺子上 y 50～74），两边垂下来一点，下摆一圈波浪 */
function tableclothW(P,O,a){
  var k=clK(O.cl||{}), l=clP(P,O,34,48), r=clP(P,O,201,48), b=clP(P,O,118,74)[1], pts=[l[0],l[1]];
  pts.push(r[0],r[1]); for(var i=0;i<=8;i++){ var x=lerp(r[0],l[0],i/8); pts.push(x,b+((i%2)?3*k:-1*k)); }
  poly(pts,HOOD,a); R(l[0],l[1],r[0]-l[0],3*k,HOOD_L,(a===undefined?1:a)*.8);
}
/* 小黄奖章挂在 Clawd 壳顶正当中 */
function clMedalW(P,O,a){ var p=clP(P,O,118,50); medalW(p[0],p[1]-4,1,a); }
/* 头顶冒旗：Clawd 壳顶正当中 */
function clFlagW(t,P,O,s,a,grow){ var p=clP(P,O,118,50); headFlagW(t,p[0],p[1],s,a,grow); }

/* 小紫头顶摊着的那本《小红帽》：合着是一块红色的扁书；open 翻开，右页画一座小房子 */
function bookOnW(x,top,s,open,a){
  s=s||1;
  if(!open){ rrect(x-11*s,top-6*s,22*s,6*s,1.5*s,'#C8242E',a); R(x-10*s,top-2.4*s,20*s,1.6*s,'#FFF6E8',a); return; }
  poly([x-17*s,top-3*s, x,top+.5*s, x,top-9*s, x-17*s,top-12*s],'#FFF8EC',a);
  poly([x+17*s,top-3*s, x,top+.5*s, x,top-9*s, x+17*s,top-12*s],'#F4EADA',a);
  line([x-17*s,top-2*s,x,top+1.6*s,x+17*s,top-2*s],'#C8242E',2*s,a);
  /* 右页：一座小房子 */
  poly([x+5*s,top-6*s, x+9*s,top-10*s, x+13*s,top-6.6*s],'#C8242E',a); R(x+6*s,top-6.4*s,6*s,4*s,'#B98B52',a);
  /* 左页：几行字（只是几道灰线） */
  lines([[x-14*s,top-8.6*s,x-3*s,top-6.2*s],[x-14*s,top-6.4*s,x-3*s,top-4*s]],'#B9AE9A',1,a);
}
/* 一把碎纸片往下飘（纸雪花、碎纸花）：从 (x, y) 往下，n 片，cols 颜色，spread 撒多宽 */
function bitsFall(t,t0,x,y,n,cols,spread,a,dur){
  dur=dur||2.4; var u=t-t0; if(u<0||u>dur) return; var k=Math.floor(u/.08)*.08, al=(a===undefined?1:a)*clamp((dur-u)/.5);
  for(var i=0;i<n;i++){ var r=(cellHash(i,7)%1000)/1000, r2=(cellHash(i,13)%1000)/1000;
    var px=x+(r-.5)*spread+Math.sin(k*3+i)*5, py=y-10*r2+k*(50+r2*40);
    R(px,py,3.2,3.2,cols[i%cols.length],al); }
}
/* 金线：从画面最顶上垂到 (x, y)，线头一个小钩；说书的「伸手」的时候用（世界坐标） */
function goldThread(x,y,a){ var top=viewY(0)[0]; line([x,top,x,y-5],'#F2C14E',1.6/CAM.z,a); ringE(x,y-3,2.6,2.6,'#F2C14E',1.4/CAM.z,a); }
/* 吊着放下来：t0 起 d 秒一格一格从画面顶上放到 y1；停 hold 秒；再 d2 秒把线收回去。返回 [东西的 y, 线的透明, 线头的 y] */
function lowerK(t,t0,d,y1,hold,d2){
  var top=viewY(0)[0]-20;
  if(t<t0) return [top,0,top];
  if(t<t0+d){ var u=stepP(t,t0,d,Math.max(6,Math.round(d*9))); var y=lerp(top,y1,u); return [y,1,y]; }
  if(t<t0+d+(hold||0)) return [y1,1,y1];
  var u2=stepP(t,t0+d+(hold||0),d2||.6,6); return [y1,u2<1?1:0,lerp(y1,top,u2)];
}
/* 鸡腿：一团棕色、一截白骨头；bite 被咬了一口（月牙形的缺口，没有嘴，缺口长在鸡腿上） */
function drumstickW(x,y,s,ang,bite,a){
  s=s||1; inLocal(x,y,s,false,(ang||0)*Math.PI/180,function(c){
    c.fillStyle='#FFF6E6'; c.fillRect(-1.4,4,2.8,8); c.beginPath(); c.arc(-1.6,12.6,1.8,0,TAU); c.arc(1.6,12.6,1.8,0,TAU); c.fill();
    c.fillStyle='#C9772E'; c.beginPath(); c.ellipse(0,-2,6.2,8,0,0,TAU); if(bite) c.arc(-5.6,-6,4.2,0,TAU,true); c.fill('evenodd');
    c.fillStyle='rgba(255,240,190,.5)'; c.fillRect(1,-7,2,6);
  },a);
}
/* 烤松鸡切开了：两半，中间露出浅色的肉 */
function roastHalvesW(t,x,foot,s,gap,a){ s=s||1; var g=(gap||0)*s;
  clipWorld(x-60*s,foot-60*s,60*s,70*s,function(){ grouseW(t,x-g,foot,s,{roast:1,a:a}); });
  clipWorld(x,foot-60*s,60*s,70*s,function(){ grouseW(t,x+g,foot,s,{roast:1,a:a}); });
  if(g>0){ R(x-g+.5,foot-28*s,1.6*s,22*s,'#F3D7A6',a); R(x+g-2*s,foot-28*s,1.6*s,22*s,'#F3D7A6',a); }
}
/* 雪堆（冷杉林里埋伏用的） */
function snowPileW(x,foot,w,h,a){ ell(x,foot-h*.42,w/2,h*.5,SNOW,a); ell(x-w*.2,foot-h*.62,w*.24,h*.22,'#FFFFFF',a); ell(x+w*.12,foot-h*.1,w*.42,h*.16,SNOW2,(a===undefined?1:a)*.7); }
/* 一串鸟脚印（三个小叉） */
function tracksW(pts,a){ var L=[]; pts.forEach(function(p){ L.push([p[0],p[1]+2,p[0],p[1]-2],[p[0],p[1]+2,p[0]-2.4,p[1]-1.4],[p[0],p[1]+2,p[0]+2.4,p[1]-1.4]); }); lines(L,'#8F9BB8',1.3,a===undefined?.9:a); }
/* 洞口左半边的红斗篷门帘：挂在洞口上沿，系在左边；open 0（垂着、遮住左半边洞口）～1（系起来） */
function curtainW(t,a,open){
  open=clamp(open===undefined?1:open); var tieY=lerp(436,300,open), tieX=lerp(182,104,open);
  poly([84,176, 176,160, 182,176, tieX+8,tieY-6, tieX+16,tieY+10, lerp(184,150,open),440, 70,440, 64,384, 72,322, 86,266, 108,216],HOOD,a);
  lines([[118,200,tieX-6,tieY-8],[148,186,tieX+2,tieY-10],[96,252,tieX-14,tieY]],HOOD_D,2,a);
  if(open>0) { R(tieX-10,tieY-3,22,6,'#F2C14E',a); }
}
/* 洞口右下角的骨头矮墙：一根一根垒上去（n 根，最多 12） */
var BONEWALL=[[222,438,28,0],[250,439,26,0],[276,438,24,0],[236,428,26,4],[262,428,26,-4],[284,426,18,8],[226,418,24,-6],[252,418,28,3],[276,416,20,-8],[240,408,26,2],[266,407,24,-3],[254,398,22,6]];
function boneWallW(n,a){ for(var i=0;i<Math.min(n,BONEWALL.length);i++){ var b=BONEWALL[i]; boneW(b[0],b[1],b[2],b[3],a); } }
/* 没有字的对联：洞口两边两条红纸，左边画一只烤松鸡，右边画一件红斗篷；k 0～1 从上头吊下来几成 */
function drawnCoupletW(t,a,ky,ky2){
  var yl=ky===undefined?250:ky, yr=ky2===undefined?yl:ky2;
  [[34,yl,'chicken'],[326,yr,'cloak']].forEach(function(q){ var x=q[0], y=q[1];
    rrect(x-15,y,30,150,2,'#C8242E',a); rrectS(x-13,y+2,26,146,1.5,'#F2C14E',1,a);
    if(q[2]==='chicken') grouseW(t,x,y+92,.62,{roast:1,a:a}); else hoodW(t,x,y+112,.62,{a:a});
  });
}
/* 横批的红纸（最后一句大字垫在上头） */
function hengpiW(y,a){ rrect(98,y-23,164,46,3,'#C8242E',a); rrectS(101,y-20,158,40,2,'#F2C14E',1.2,a); }
/* 小黑身上盖的红斗篷被子 */
function blanketW(x,foot,r,a){ poly([x-r*1.3,foot, x-r*1.1,foot-r*.9, x-r*.2,foot-r*1.25, x+r*.9,foot-r*.95, x+r*1.35,foot],HOOD,a); line([x-r*1.1,foot-r*.9,x-r*.2,foot-r*1.25,x+r*.9,foot-r*.95],HOOD_L,2,a); }
/* 青鸟拿来当指挥棒的冰溜子 */
function icicleW(x,y,ang,a){ inLocal(x,y,1,false,ang*Math.PI/180,function(c){ c.fillStyle='#CFEFFF'; c.beginPath(); c.moveTo(-2,0); c.lineTo(2,0); c.lineTo(0,16); c.closePath(); c.fill(); },a); }

/* ======== 这一部的老位置和几样常用的 ======== */
/* 六只在狼窝里的老位置（脚底） */
var HOME={cat:[58,560], fox:[124,578], cl:[190,528], zi:[248,556], fen:[286,572], hei:[326,560]};
function H6(){ var P={}; Object.keys(HOME).forEach(function(k){ P[k]=HOME[k].slice(); }); return P; }
/* 狼窝的常用镜头：世界上 (cx, fy) 这一点落在画面 (180, 440)，放大 z 倍 */
function denShot(z,cx,fy){ camAt(cx===undefined?184:cx, fy||548, 180, 440, z||1.24); }
/* 红斗篷的踢踏：一拍 TAPB 秒，换一回脚；剪刀每两拍合一下 */
var TAPB=.3;
function tapStep(t,t0){ return Math.floor((t-(t0||0))/TAPB)%2; }
function tapSnip(t,t0){ return (Math.floor((t-(t0||0))/TAPB)%4)<2?1:0; }
/* FetchMo 前爪缠的白布：格子图第 10.6～12 行、第 14.6～17.4 列（翻过来的时候从右数） */
function catPawWrapW(p,o,a){ momoGrid('cat',p,o,function(x0,y0,cell,flip){ var x=gcx(x0,cell,flip,14.6,2.8); R(x,y0+10.5*cell,2.8*cell,1.7*cell,'#F4F1EA',a); R(x,y0+11.1*cell,2.8*cell,.4*cell,'#D6D0C4',a); }); }
/* 受了伤（前半场）：Clawd 左钳的绷带、小粉头顶的创可贴、FetchMo 前爪的白布 */
function hurtsW(P,O,a){
  if(a<=0) return;
  if(P.cl&&!(O.cl&&O.cl.hide)) bandageW(P,O,a);
  if(P.fen&&!(O.fen&&O.fen.hide)){ var o=O.fen||{}, r=o.r||17, cy=P.fen[1]-r*(o.sy||1)-(o.dy||0); plasterW(P.fen[0]-r*.5,cy-r*.66,.78,-32,a); }
  if(P.cat&&!(O.cat&&O.cat.hide)) catPawWrapW(P.cat,O.cat||{},a);
}
/* 小脸蛋的圆心 */
function fcy(k,P,O){ var o=O[k]||{}, r=o.r||17; return P[k][1]-r*(o.sy||1)-(o.dy||0); }
/* 睡觉的「Z」 */
function zzzW(t,P,O,k,a){ if(!P[k]) return; var c=fcy(k,P,O); var keep=A; A*=(a===undefined?1:a); zzT(t,P[k][0]+10,c-16,0,'#CFC8DA',9); A=keep; }
