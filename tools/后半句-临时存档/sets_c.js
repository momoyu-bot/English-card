/* ======================================================================
   道具
   ====================================================================== */
/* 几处跟着歪的脸走的点：歪了以后，头顶、圆心往右挪了多少 */
function skTop(o,r){ return (o&&o.sk||0)*(r||FRF)*2*((o&&o.sy)||1); }
/* 高礼帽（小紫）：x, y 是圆心，r 半径。o.ring 暗的地方外头垫一圈浅的；o.sn 帽子上落的雪 */
function topHat(x,y,r,o){ o=o||{}; var k=r/17; inLocal(x+(o.dx||0),y-r*.84+(o.dy||0),k,0,(o.rot||0)*Math.PI/180,function(c){
  if(o.ring){ c.fillStyle=o.ring; c.beginPath(); roundPathOn(c,-15.4,-5,30.8,8.4,3); roundPathOn(c,-11,-21,22,20,3); c.fill(); }
  fRR(c,-13.5,-3,27,4.6,2,'#453E6B'); fR(c,-9,-19,18,17,'#453E6B'); fR(c,-9,-19,18,2,'#5D5588'); fR(c,-9,-6.4,18,3.6,'#B58BE8'); fR(c,-6.5,-16,2,9,'rgba(255,255,255,.16)'); if(o.sn){ fRR(c,-9.6,-21.4,19.2,4,2,'#EEF3FA'); fR(c,-13,-4.4,4.4,2,'#EEF3FA'); fR(c,9,-4.4,4,2,'#EEF3FA'); } },o.a); }
/* 小箱子 */
function suitcase(x,foot,s,rot,a){ inLocal(x,foot,s||1,0,(rot||0)*Math.PI/180,function(c){ sL(c,[-4,-16,-4,-19.5,4,-19.5,4,-16],'#5E3A24',1.8); fRR(c,-13,-16.5,26,16.5,2.4,'#9A6238'); fRR(c,-13,-16.5,26,4,2.4,'#B37A4B'); fR(c,-8.6,-16.5,2.6,16.5,'#6B4227'); fR(c,6,-16.5,2.6,16.5,'#6B4227'); fR(c,-2,-10.5,4,3.4,'#E3C06A'); },a); }
/* 路牌：歪着的，指着山顶 */
function signpost(x,foot,sn){ inSk(.24,foot,function(c){ fR(c,x-2.6,foot-62,5.2,66,'#5B4236'); fR(c,x-2.6,foot-62,1.6,66,'#76584A'); if(sn) fR(c,x-3.4,foot-64.6,6.8,3,sn); });
  inLocal(x+13,foot-50,1,0,-.42,function(c){ fP(c,[-20,-8.5, 24,-8.5, 34,0, 24,8.5, -20,8.5],'#8A6650'); fP(c,[-20,-8.5, 24,-8.5, 26,-6.5, -20,-6.5],'#A67F66'); c.font='600 9px '+SANS; c.fillStyle='#2E1F1A'; c.textAlign='center'; c.textBaseline='middle'; c.fillText('山顶',2,.8); if(sn) fP(c,[-21,-10.6, 24,-10.6, 26,-8, -21,-8],sn); }); }
/* 蜡烛 */
function candleW(t,x,foot,o){ o=o||{}; var a=o.a===undefined?1:o.a, h=(o.h===undefined?1:o.h)*15, lit=o.lit===undefined?1:o.lit, bd=o.bend||0; ell(x,foot-.6,7.4,2.2,'#9A7B4A',a); line([x+6,foot-2,x+10,foot-3.4,x+9,foot-.4],'#9A7B4A',1.6,a); R(x-2.8,foot-1.6-h,5.6,h,'#F1E6CF',a); R(x-2.8,foot-1.6-h,1.6,h,'#FFFBEE',a);
  if(lit>0){ var fy=foot-2-h, j=(h1(Math.floor(t*9))-.5)*1.8+bd*9, k=1-.35*Math.abs(bd); glowAt(x,fy-5,30,'#FFC76B',.5*lit*a); poly([x-2.6,fy, x-2,fy-4.5*k, x+j,fy-12*k, x+2.2,fy-4*k, x+2.6,fy],'#FFB03E',lit*a); poly([x-1.3,fy, x+j*.5,fy-7*k, x+1.3,fy],'#FFF0B8',lit*a); }
  else line([x,foot-2-h,x+.8,foot-5-h],'#4A3A34',1,a); }
/* 一本一本的书 */
var BKC=['#8C3B4A','#3F5E7C','#B08A3E','#4F6B4A','#6B4A80'];
function bookW(x,foot,w,h,i,rot,a){ inLocal(x,foot,1,0,(rot||0)*Math.PI/180,function(c){ fR(c,-w/2,-h,w,h,BKC[i%5]); fR(c,-w/2+1.6,-h+1.4,w-1.6,h-2.8,'#EADFC8'); fR(c,-w/2,-h,3.4,h,BKC[i%5]); fR(c,-w/2,-h,w,1.4,BKC[i%5]); fR(c,-w/2,-1.4,w,1.4,BKC[i%5]); },a); }
/* 一枝石楠：一根细梗，密密一串小铃铛 */
var HEA=['#D65FA6','#B65BB8','#E88CC4'];
function sprigW(x,y,s,rot,a,wh){ inLocal(x,y,s||1,0,(rot||0)*Math.PI/180,function(c){ sL(c,[0,0,1.4,-9,.6,-20],'#6B5A3C',1.5); sL(c,[1,-6,5,-11],'#6B5A3C',1.1); sL(c,[1.2,-8,-3.6,-13],'#6B5A3C',1.1); for(var i=0;i<16;i++){ var u=i/15, k=(i%2?1:-1); fE(c,.8+k*(2.8-1.6*u)+(i%3-1)*.8,-9-u*14,1.75,2.1,wh?'#F4EAF2':HEA[i%3]); } for(i=0;i<5;i++){ fE(c,4.6+(i%2)*1.6,-10.6-i*1.1,1.3,1.5,wh?'#F4EAF2':HEA[(i+1)%3]); fE(c,-3.6-(i%2)*1.4,-12.4-i*1.1,1.3,1.5,wh?'#F4EAF2':HEA[i%3]); } },a); }
/* 小粉从山谷里戴回来的帽子：海狸皮的，插着一根羽毛（原著第七章） */
function beaverHat(x,y,r,wd,a){ var k=r/17; inLocal(x-r*.06,y-r*.84,k,0,-.06,function(c){ var w=wd||0; fE(c,0,0,15.5,3.6,'#5B3B4E'); fRR(c,-8.6,-11.5,17.2,11.5,3.4,'#6F4960'); fR(c,-8.6,-4.4,17.2,3,'#F4C9DC'); fP(c,[6,-4, 10,-12, 13+w*8,-20+w*5, 17+w*13,-19+w*8, 14+w*6,-11+w*3, 9,-3.4],'#F7F0F4'); sL(c,[6.4,-3.6,11+w*4,-12+w*2,15+w*11,-18+w*7],'#D9C6D2',.9); },a); }
/* 本子：小紫的，翻开的一页。fn(c) 在页面上写字，页面大小 w×h，左上角是 (0,0) */
function notebookW(x,y,s,rot,a,fn){ inLocal(x,y,s,0,(rot||0)*Math.PI/180,function(c){ fRR(c,-62,-44,126,90,4,'#5B3F78'); fR(c,-58,-41,58,82,'#F3EAD8'); fR(c,1,-41,58,82,'#FBF5E8'); fR(c,-1.2,-41,2.4,82,'rgba(90,60,40,.22)'); for(var i=0;i<6;i++){ fR(c,-53,-28+i*12,48,.7,'rgba(110,90,120,.25)'); fR(c,6,-28+i*12,48,.7,'rgba(110,90,120,.25)'); } if(fn) fn(c); },a); }
/* 一只羊：一团毛，四条黑腿 */
function sheepW(t,x,foot,s,o){ o=o||{}; var a=o.a===undefined?1:o.a, W=o.c||'#F2ECE2', D='#33283A', hop=o.hop||0, y=foot-hop;
  inLocal(x,y,s,o.flip,o.rot||0,function(c){ [-9,-4,5,10].forEach(function(q,i){ fR(c,q-1.6,-9,3.2,9+(hop>1?(i%2?-2.5:1.5):0),D); });
    [[-9,-15,8],[-3,-19,8.6],[5,-19,8.6],[11,-15,7.6],[1,-13,10],[-6,-11,7],[8,-11,7]].forEach(function(q){ fE(c,q[0],q[1],q[2],q[2]*.86,W); });
    if(!o.noHead){ fE(c,17,-19,5.2,4.4,D,.35); fE(c,13.6,-22.4,3,1.5,D,-.5); fE(c,16.4,-24,3.8,2.4,W); fE(c,18.2,-20,.8,.9,'#F2ECE2'); } if(o.fn) o.fn(c); },a); }
/* 蓝铃花、小飞虫（原著最后一段里的 harebells 和 moths） */
function harebell(t,x,foot,s,a){ var sw=(gustX(x,t)-.5)*.16; inLocal(x,foot,s,0,sw,function(c){ sL(c,[0,0,.8,-14,4,-20],'#6E8A5A',1); sL(c,[.6,-10,-4,-15],'#6E8A5A',.9); [[4.6,-19,1],[-4.6,-14,.86]].forEach(function(q){ c.save(); c.translate(q[0],q[1]); c.scale(q[2],q[2]); fP(c,[-1.4,0, 1.4,0, 3.6,5.6, 2.2,7.6, 1.1,6.2, 0,7.8, -1.1,6.2, -2.2,7.6, -3.6,5.6],'#7C8FE0'); fP(c,[-1.4,0, .2,0, -.2,7.6, -1.1,6.2, -2.2,7.6, -3.6,5.6],'#96A6EE'); c.restore(); }); },a); }
function littleMoth(t,i,x0,y0,x1,y1,a){ var p=h1(i*3+7)*9, x=x0+(x1-x0)*(.5+.5*Math.sin(t*(.23+h1(i)*.2)+p)), y=y0+(y1-y0)*(.5+.5*Math.sin(t*(.41+h1(i+9)*.3)+p*2)), f=Math.floor(t*9+i)%2, w=f?3.2:1.3; poly([x,y-1, x-w,y-3.2, x-w*.8,y+1.6],'#FFF7E6',a); poly([x,y-1, x+w,y-3.2, x+w*.8,y+1.6],'#F3E4CC',a); }
/* 腿坑：房子站了三百年，走了以后剩下的四个方坑，一个一个数得清 */
function pitsW(cx,foot,k){ CL_LEGS.forEach(function(q,i){ var x=cx+(q-HMX)*k, w=15*k, h=11*k; poly([x-4,foot, x+w+4,foot, x+w+9,foot+h, x-9,foot+h],'#7A5A62'); poly([x,foot+3, x+w,foot+3, x+w+4,foot+h-4, x-4,foot+h-4],'#2B1E28'); poly([x,foot+3, x+w,foot+3, x+w+1,foot+h*.42, x-1,foot+h*.42],'#4A343E'); lines([[x-8,foot+h,x-12,foot+h-7],[x-3,foot+h+1,x-4,foot+h-9],[x+w+5,foot+h,x+w+9,foot+h-8]],'#A9B06E',1.8); }); }

/* ======================================================================
   小粉变的那些样子。原著第十六章：take any form。
   每一样都留着两道缝，都往右边歪——认得出来就靠这两样。sl 是缝的颜色，pk 是身上透出来的那一点粉
   ====================================================================== */
var PINK='#FF309B';
function slits2(c,x,y,r,col,bl,rot){ c.save(); c.translate(x,y); if(rot) c.rotate(rot*Math.PI/180); var h=.418*(1-.8*clamp(bl||0)); c.fillStyle=col; [[.194,-.416,.21,-26.2],[.626,-.497,.15,-26.5]].forEach(function(q){ c.save(); c.translate(q[0]*r,q[1]*r); c.rotate(q[3]*Math.PI/180); c.beginPath(); roundPathOn(c,-q[2]*r/2,-h*r/2,q[2]*r,h*r,q[2]*r/2); c.fill(); c.restore(); }); c.restore(); }
/* kind：twig 树枝，feather 羽毛，heath 石楠，pebble 石子，wool 羊毛，moth 飞蛾，snow 雪，tile 地砖，sheep 羊，smoke 烟，drop 雨点，cloud 云。(x, y) 是正当中 */
function formW(t,kd,x,y,s,o){
  o=o||{}; var a=o.a===undefined?1:o.a, bl=o.bl===undefined?(blinkOn(t,3.1,1.1)?1:0):o.bl, sk=o.sk===undefined?.24:o.sk; if(a<=0) return;
  var pk=o.pk||0;
  if(o.halo>0) glowAt(x,y,34*s,PINK,.5*o.halo*a);
  inLocal(x,y,s,o.flip,(o.rot||0)*Math.PI/180,function(c){
    if(kd!=='tile') c.transform(1,0,-sk,1,sk*14,0);
    if(kd==='twig'){ sL(c,[-22,13,-6,6,10,-4,24,-15],'#5E4632',3); sL(c,[-8,7,-14,-4],'#5E4632',1.8); sL(c,[4,0,4,-15],'#5E4632',1.8); for(var i=0;i<26;i++){ var an=i/26*TAU, q=10.5+h1(i)*3.4; sL(c,[7+Math.cos(an)*3,-4+Math.sin(an)*3,7+Math.cos(an)*q,-4+Math.sin(an)*q],i%2?'#37584A':'#4A7059',2.2); } fE(c,7,-4,10.4,10.4,'#3E6351'); slits2(c,7,-4,11.4,'#FBE3EF',bl); if(pk){ c.globalAlpha*=pk; fE(c,1,1,2.6,1.7,PINK); fE(c,13.6,1.6,2.2,1.5,PINK); } }
    else if(kd==='feather'){ c.rotate(-.5); fP(c,[-26,9, -14,-3, 2,-11, 20,-10, 28,-3, 20,4, 4,10, -12,11],'#E9E4EC'); fP(c,[-26,9, -14,3, 4,-1, 28,-3, 20,4, 4,10, -12,11],'#CFC7D6'); sL(c,[-31,12,-14,3.6,8,-1.6,26,-3.4],'#8E829A',1.3); [[-10,8,-6,2],[2,9,5,1.6],[12,7,13,0]].forEach(function(q){ sL(c,q,'#B3A8BF',.9); }); fP(c,[18,-10.4, 28,-3, 20,4, 14,-3.6],'#4F4560'); c.rotate(.5); slits2(c,-1,2,12,'#3A3048',bl); if(pk){ c.globalAlpha*=pk; fE(c,-7,5,3,1.8,PINK); } }
    else if(kd==='heath'){ for(i=0;i<34;i++){ var a2=h1(i*3)*TAU, q2=Math.sqrt(h1(i*3+1))*13.4; if(i<6) sL(c,[0,8,-6+i*2.6,22],'#6B5A3C',1.4); fE(c,Math.cos(a2)*q2,-2+Math.sin(a2)*q2*.96,3.5,3.9,HEA[i%3]); } fE(c,0,-2,11,10.6,'#CE62AC'); slits2(c,0,-2,14,'#FFF1F8',bl); }
    else if(kd==='pebble'){ fE(c,0,2,15.6,11.6,'#8D8797'); fE(c,-2,-1.4,11.4,6.6,'#A7A1B1'); [[-9,6,1.3],[7,8,1],[-3,9,1],[10,2,.9]].forEach(function(q){ fE(c,q[0],q[1],q[2],q[2],'#6D6779'); }); slits2(c,-1,4,13.6,'#FCEAF3',bl); if(pk){ c.globalAlpha*=pk; fE(c,-7,5,3,1.8,PINK); } }
    else if(kd==='wool'){ [[-9,3,7],[-4,-5,8],[5,-6,8],[10,2,7],[0,3,10],[-5,8,6],[6,8,6]].forEach(function(q){ fE(c,q[0],q[1],q[2],q[2]*.92,'#F3EDE3'); }); [[-10,1],[3,-9],[9,7]].forEach(function(q){ c.strokeStyle='#D9CFC0'; c.lineWidth=1; c.beginPath(); c.arc(q[0],q[1],3,0,4); c.stroke(); }); slits2(c,0,2,14,'#4A4058',bl); if(pk){ c.globalAlpha*=pk; fE(c,-6,5,3,1.8,PINK); } }
    else if(kd==='moth'){ var fl=o.still?0:Math.floor(t*13)%2, w=fl?.45:1; [[-1,1],[1,1]].forEach(function(q){ c.save(); c.scale(q[0]*w,1); fP(c,[3,-3, 15,-15, 25,-12, 23,-1, 12,4, 3,3],'#E8D9C4'); fP(c,[3,1, 13,3, 18,10, 11,15, 4,8],'#D8C4AA'); fE(c,17,-8,3.2,3.2,'#B99C80'); fE(c,17,-8,1.4,1.4,'#7A5F55'); c.restore(); }); sL(c,[-2,-9,-6,-17,-9,-18],'#7A6552',1.1); sL(c,[2,-9,6,-17,9,-18],'#7A6552',1.1); fE(c,0,0,9,10,'#F6EBDD'); slits2(c,-.6,1.6,10.4,'#4A3A48',bl); if(pk){ c.globalAlpha*=pk; fE(c,-4.4,3.6,2.2,1.4,PINK); } }
    else if(kd==='smoke'){ [[-9,4,8],[-3,-5,10],[7,-3,9],[10,5,7],[0,5,11]].forEach(function(q){ fE(c,q[0],q[1],q[2],q[2]*.92,'#D5CEDA'); }); slits2(c,0,2,14,'#4A4058',bl); }
    else if(kd==='drop'){ fP(c,[-11,2, -7,-8, 0,-22, 7,-8, 11,2, 8,9, 0,12.4, -8,9],'#9CC6E6'); fE(c,0,2,11,10.6,'#9CC6E6'); fE(c,-4,5,3,3.6,'#D5EAF7'); slits2(c,0,3.4,12,'#2C4766',bl); }
  },a);
  if(kd==='sheep') sheepW(t,x,y+16*s,s*1.0,{a:a,hop:o.hop||0,noHead:false,fn:function(c){ c.save(); c.transform(1,0,0,1,0,0); slits2(c,-1,-12,12.5,'#3A3048',bl); if(pk){ c.globalAlpha*=pk; fE(c,-7,-10,2.6,1.6,PINK); } c.restore(); }});
  if(kd==='snow') snowBall(t,x,y,14*s,{a:a,sk:sk,bl:bl,pk:pk});
}
/* 一小团雪：圆的，两道缝。melt 化了几成（往下摊），white 是还剩几成白 */
function snowBall(t,x,y,r,o){
  o=o||{}; var a=o.a===undefined?1:o.a, m=clamp(o.melt||0), sk=(o.sk===undefined?.24:o.sk)*(1-m*.6), sx=1+m*.9, sy=1-m*.86; if(a<=0) return;
  inLocal(x,y+r,1,0,0,function(c){ c.transform(1,0,-sk,1,0,0); c.scale(sx,sy); c.translate(0,-r);
    for(var i=0;i<15;i++){ var an=i/15*TAU+.2, q=r*(.86+.05*Math.sin(i*2.3)), w=r*(.17+.05*h1(i+3)); fE(c,Math.cos(an)*q,Math.sin(an)*q,w,w,o.c||'#F2F6FC'); }
    fE(c,0,0,r*.98,r*.98,o.c||'#F2F6FC'); fE(c,-r*.26,r*.46,r*.56,r*.34,'rgba(150,170,210,.24)'); fE(c,r*.1,-r*.86,r*.34,r*.12,'rgba(255,255,255,.9)');
    if(o.mx) c.scale(-1,1);
    if(m<.8&&!o.noEye) slits2(c,0,0,r,o.sl||'#35406B',o.bl===undefined?(blinkOn(t,3.4,.7)?1:0):o.bl,o.rot||0);
    if(o.pk>0){ c.globalAlpha*=o.pk; fE(c,-r*.42,r*.02,r*.2,r*.12,PINK); } },a);
}
