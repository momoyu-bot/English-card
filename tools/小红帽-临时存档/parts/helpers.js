/* ---------- 落地：整只压扁一下，再弹回来（宝说了底模可以变形；一格一格地，不 ease） ---------- */
function landSq(t,t0){ var u=t-t0; if(u<0||u>.36) return [1,1]; return u<.06?[1.26,.76]:u<.14?[.9,1.12]:u<.24?[1.06,.95]:[1,1]; }
function sqO(o,q){ if(q[0]===1&&q[1]===1) return o; o.sx=(o.sx||1)*q[0]; o.sy=(o.sy||1)*q[1]; return o; }
/* 被手指拎着：顺着拖的方向抻长一点，四条腿在空中乱蹬 */
function draggedO(t,o){
  o=o||{}; var k=Math.floor(t/.11)%2;
  o.legL=k?[27,20,27,20]:[20,27,20,27]; o.sx=(o.sx||1)*1.1; o.sy=(o.sy||1)*.92;
  if(o.eyes===undefined) o.eyes='squeeze'; return o;
}
/* 嗖：飞回去的那一下。p0 → p1，划一道弧，一格一格地走；拉成一道（顺着飞的方向抻长） */
function flyBack(t,t0,d,p0,p1,arc){
  if(t<=t0) return {p:p0.slice(),fly:0};
  if(t>=t0+d) return {p:p1.slice(),fly:0,done:1};
  var u=stepP(t,t0,d,6); return {p:[lerp(p0[0],p1[0],u), lerp(p0[1],p1[1],u)-Math.sin(u*Math.PI)*(arc||0)], fly:1, u:u};
}
/* 速度线：飞的东西身后拖着几道；(dx, dy) 是往哪边飞 */
function speedLines(x,y,dx,dy,len,a,c,n){
  if(a<=0) return; var L=Math.hypot(dx,dy)||1, ux=dx/L, uy=dy/L, px=-uy, py=ux, list=[]; n=n||4;
  for(var i=0;i<n;i++){ var off=(i-(n-1)/2)*9, l=len*(i%2?.62:1); list.push([x+px*off-ux*16, y+py*off-uy*16, x+px*off-ux*(16+l), y+py*off-uy*(16+l)]); }
  lines(list,c||'#FFF4DC',2.4,a);
}
/* 雪：在看得见的那一块里落；一格一格地落 */
function snowW(t,a,dens,big){
  if(a<=0) return;
  var L=memo('flakes',function(){ var rg=rng(9), f=[]; for(var i=0;i<220;i++) f.push([rg(),rg(),.4+rg()*.6,rg()*9]); return f; });
  var vx=viewX(14), vy=viewY(14), W2=vx[1]-vx[0], H2=vy[1]-vy[0], tt=Math.floor(t*10)/10, list=[], n=Math.round(220*(dens||.7));
  for(var i=0;i<n;i++){ var f=L[i], y=vy[0]+(f[1]*H2+tt*34*f[2]/CAM.z)%H2, x=vx[0]+((f[0]*W2+Math.sin(tt*.9+f[3])*9/CAM.z)%W2+W2)%W2;
    list.push([x,y,(1+f[2]*1.5)*(big||1)/CAM.z]); }
  dots(list,'#FFFFFF',a*.92);
}
/* 星星：一颗一颗，时亮时暗 */
function starsW(t,a,y1){
  if(a<=0) return;
  var L=memo('stars',function(){ var rg=rng(13), s=[]; for(var i=0;i<70;i++) s.push([-160+rg()*680,-200+rg()*480,.6+rg()*1.1,rg()*7]); return s; }), on=[], dim=[];
  L.forEach(function(s){ if(s[1]>(y1||300)) return; ((Math.floor(t*2+s[3])%5)?on:dim).push([s[0],s[1],s[2]]); });
  dots(on,'#FFF6DC',a); dots(dim,'#FFF6DC',a*.4);
}
/* 一团火：StashYu 的尾巴尖点着了。(x, y) 是火的底；一格一格地跳 */
function fireW(t,x,y,s,a){
  a=a===undefined?1:a; if(a<=0) return; s=s||1; var k=Math.floor(t/.12)%3, j=[0,1.6,-1.2][k];
  glowAt(x,y-6*s,34*s,'#FFB347',.45*a);
  poly([x-7*s,y, x-5*s,y-9*s, x-1*s+j,y-19*s, x+3*s,y-11*s, x+6*s,y-15*s+j, x+8*s,y-4*s, x+5*s,y+2*s, x-4*s,y+2*s],'#F2662E',a);
  poly([x-4*s,y, x-2*s,y-7*s, x+1*s+j*.6,y-13*s, x+4*s,y-6*s, x+5*s,y-1*s, x+2*s,y+1*s],'#FFB33C',a);
  poly([x-1.6*s,y, x+.4*s+j*.3,y-6*s, x+2.4*s,y-1*s],'#FFF1B0',a);
  if(k===1) dot(x+4*s,y-24*s,1.3*s,'#FFD27A',a*.8);
}

/* 头顶一个大一点的「！」（吓一跳） */
function bigBang(t,t0,k,P,O,d){ d=d||1.3; if(!P[k]||!inR(t,t0,t0+d)) return; var h=headOf(k,P,O), y=h[1]-(k==='cl'?34:k==='fox'||k==='cat'?16:26)+hopY(t,t0,.3,4,4);
  exclB(h[0],y,'#2E2430',clamp((t-t0)/.12)*clamp((t0+d-t)/.3),2.1); }
/* 镜头：照着世界上 (wx, wy)，放大 z 倍，落在画面 (sx, sy) */
function shot(wx,wy,z,sy){ camAt(wx,wy,180,sy===undefined?320:sy,z); }

/* 镜头切过去：淡一下，不全白（亮的场景里一闪全白太晃眼） */
function softCut(t,list,c,w,mx){ var v=0; list.forEach(function(c0){ v=Math.max(v,1-clamp(Math.abs(t-c0)/(w||.3))); }); if(v>0) veilAll(c,v*(mx||.6)); }
