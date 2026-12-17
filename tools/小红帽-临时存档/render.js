/* ---------- 字幕 ----------
   旁白印在最底下；gm 是说书的那位，印在画面上头，一个字一个字打出来，前头一颗 ✦；
   p 是话泡，场景里自己画（sayP）；end 是最后一句，大字 */
var END_Y=96;
function caption(c,a,lt){
  if(a<=0) return;
  ctx.setTransform(S,0,0,S,0,0); ctx.globalAlpha=clamp(a); ctx.textAlign='left'; ctx.textBaseline='middle';
  if(c.k==='end'){
    var ln=c.say.split('\n'), fs=31;
    ctx.font='700 '+fs+'px '+SANS;
    var mw=0; ln.forEach(function(s){ mw=Math.max(mw,lsWidth(s,fs*.14)); });
    if(mw>300){ fs=fs*300/mw; ctx.font='700 '+fs+'px '+SANS; }
    var lh=fs*1.6;
    /* 字底下垫一团暗暗的影子（变换里已经乘过 S，这里按画面上的单位写，别再乘一次） */
    ctx.save(); ctx.translate(180,END_Y); ctx.scale(1,.42+.16*(ln.length-1));
    var eg=ctx.createRadialGradient(0,0,0,0,0,170);
    eg.addColorStop(0,'rgba(48,22,18,.52)'); eg.addColorStop(.55,'rgba(48,22,18,.26)'); eg.addColorStop(1,'rgba(48,22,18,0)');
    ctx.fillStyle=eg; ctx.fillRect(-180,-180,360,360); ctx.restore();
    ctx.setTransform(S,0,0,S,0,0);
    ctx.font='700 '+fs+'px '+SANS;
    ctx.shadowColor='rgba(255,190,110,.85)'; ctx.shadowBlur=12*S;
    ln.forEach(function(s,i){ ctx.fillStyle='#FFE2A8'; spaced(s,180,END_Y+(i-(ln.length-1)/2)*lh,fs*.14); });
    ctx.shadowBlur=0; ctx.shadowColor='rgba(0,0,0,0)';
    ln.forEach(function(s,i){ ctx.fillStyle='#FFF4DA'; spaced(s,180,END_Y+(i-(ln.length-1)/2)*lh,fs*.14); });
    ctx.globalAlpha=1; ctx.setTransform(1,0,0,1,0,0); return;
  }
  ctx.font='500 15.5px '+SANS;
  var mw2=function(x){ return lsWidth(x,0); };
  var rows=wrap(c.say,298,mw2), lh2=24, y0=603-(rows.length-1)*lh2/2;
  var w=0; rows.forEach(function(r){ w=Math.max(w,mw2(r)); });
  var bx=180-w/2-15, by=y0-lh2/2-6, bw=w+30, bh=rows.length*lh2+12;
  ctx.fillStyle='rgba(20,16,22,.8)';
  ctx.beginPath(); roundPath(bx,by,bw,bh,11); ctx.fill();
  rows.forEach(function(r,i){ ctx.fillStyle='#FBF6EC'; var x=180-mw2(r)/2; ctx.textAlign='left'; ctx.fillText(r,x,y0+i*lh2); });
  ctx.globalAlpha=1; ctx.setTransform(1,0,0,1,0,0);
}
/* 说书的（data-k="gm"）：画面上头一条暗底，前头一颗 ✦ 和「说书的」三个小字；
   正文一个字一个字打出来（一秒 GM_CPS 个字），打字的时候后头跟一道一闪一闪的光标。
   框按整句的大小先画好，打字的时候不跟着变宽。<br> 是换行。
   o.mood：'cross'（不高兴）框边一圈红、✦ 抖一下；'glad'（高兴）✦ 亮一圈金 */
var GM_Y=18, GM_CPS=13, GM_FS=15;
/* 说书的心情：GM_MOOD（sets.js 里定义）可以单句指定；「精彩！」（第五场 m_gm4）以后整条一直是暖金 */
function gmWarm(c){ var mi=-1, ci=SCENES.indexOf(c.sc); SCENES.forEach(function(sc,i){ if(sc.id==='mei') mi=i; }); if(mi<0) return false; return ci>mi||(ci===mi&&c.t0>=cap('m_gm4').t0-1e-6); }
function gmLine(c,a,lt){
  if(a<=0) return;
  ctx.setTransform(S,0,0,S,0,0); ctx.globalAlpha=clamp(a);
  var ln=c.say.split('\n'), fs=GM_FS, i, fam=SANS;
  ctx.font='500 '+fs+'px '+fam;
  var mw=0; ln.forEach(function(s){ mw=Math.max(mw,lsWidth(s,.4)); });
  if(mw>290){ fs=fs*290/mw; ctx.font='500 '+fs+'px '+fam; mw=290; }
  var lh=fs*1.55, bw=Math.max(mw,96)+32, bh=ln.length*lh+30, bx=180-bw/2, by=GM_Y;
  var mood=GM_MOOD[c.id]||(gmWarm(c)?'glad':'');
  ctx.fillStyle=mood==='glad'?'rgba(74,46,18,.84)':'rgba(24,16,30,.78)'; ctx.beginPath(); roundPath(bx,by,bw,bh,12); ctx.fill();
  ctx.lineWidth=1.2; ctx.strokeStyle=mood==='cross'?'rgba(232,84,84,.9)':mood==='glad'?'rgba(246,206,110,.95)':'rgba(214,190,255,.38)';
  ctx.beginPath(); roundPath(bx+.6,by+.6,bw-1.2,bh-1.2,11.4); ctx.stroke();
  /* ✦ 和「说书的」 */
  var u=lt-c.t0, jig=(mood==='cross'&&u<.5)?((Math.floor(u/.08)%2)?1.4:-1.4):0;
  var sx=bx+15+jig, sy=by+12, r=5.2, k=r*.32;
  if(mood==='glad'){ var gg=ctx.createRadialGradient(sx,sy,0,sx,sy,14); gg.addColorStop(0,'rgba(255,226,140,.7)'); gg.addColorStop(1,'rgba(255,226,140,0)'); ctx.fillStyle=gg; ctx.fillRect(sx-14,sy-14,28,28); }
  ctx.fillStyle=mood==='cross'?'#FF8A7A':mood==='glad'?'#FFD98A':'#E9D3FF';
  ctx.beginPath(); ctx.moveTo(sx,sy-r); ctx.lineTo(sx+k,sy-k); ctx.lineTo(sx+r,sy); ctx.lineTo(sx+k,sy+k); ctx.lineTo(sx,sy+r); ctx.lineTo(sx-k,sy+k); ctx.lineTo(sx-r,sy); ctx.lineTo(sx-k,sy-k); ctx.closePath(); ctx.fill();
  ctx.font='600 10.5px '+SANS; ctx.textAlign='left'; ctx.textBaseline='middle'; ctx.fillStyle=mood==='glad'?'rgba(255,224,160,.9)':'rgba(233,211,255,.82)';
  ctx.fillText('说书的',sx+10,sy+.5);
  /* 正文：打到第几个字 */
  ctx.font='500 '+fs+'px '+fam; ctx.fillStyle='#FFF4E2';
  var all=chars(c.say.replace(/\n/g,'')), n=Math.max(0,Math.floor(u*GM_CPS)), left=n, cx=0, cy=0, done=n>=all.length;
  for(i=0;i<ln.length;i++){
    var row=chars(ln[i]), take=Math.min(row.length,Math.max(0,left)), x=180-mw/2, y=by+24+(i+.5)*lh;
    for(var j=0;j<take;j++){ ctx.fillText(row[j],x,y); x+=ctx.measureText(row[j]).width+.4; }
    if(left>0&&left<=row.length){ cx=x; cy=y; }
    left-=row.length;
  }
  if(!done||u-all.length/GM_CPS<.7){
    if(done){ var lr=chars(ln[ln.length-1]), xx=180-mw/2; lr.forEach(function(ch){ xx+=ctx.measureText(ch).width+.4; }); cx=xx; cy=by+24+(ln.length-.5)*lh; }
    if(n===0){ cx=180-mw/2; cy=by+24+.5*lh; }
    if(Math.floor(u/.4)%2===0||!done){ ctx.fillStyle='rgba(233,211,255,.9)'; ctx.fillRect(cx+1,cy-fs*.55,1.6,fs*1.1); }
  }
  ctx.globalAlpha=1; ctx.setTransform(1,0,0,1,0,0);
}
function sceneAt(t){
  for(var i=0;i<SCENES.length;i++) if(t<SCENES[i].start+SCENES[i].dur) return SCENES[i];
  return SCENES[SCENES.length-1];
}
var TABS=0, PST=false;
function render(t,poster){
  t=Math.max(0,Math.min(TOTAL-1e-4,t));
  var sc=sceneAt(t), lt=t-sc.start, idx=SCENES.indexOf(sc), prev=SCENES[idx-1], next=SCENES[idx+1];
  ctx=MAIN; ctx.setTransform(1,0,0,1,0,0); ctx.globalAlpha=1; ctx.globalCompositeOperation='source-over';
  ctx.fillStyle='#000'; ctx.fillRect(0,0,cv.width,cv.height);
  A=1; TABS=t; PST=!!poster; flat(); CUR=sc; MIR=null; OX=0; OY=0; TD.lit=0;
  LATE=[]; DRAW[sc.id](lt); flushLate();
  ctx=MAIN; A=1; flat(); MIR=null; OX=0; OY=0; ctx.globalCompositeOperation='source-over'; TD.lit=0; CUR=sc;
  if(!poster) sc.caps.forEach(function(c){
    if(c.k) return;
    if(lt>=c.t0&&lt<c.t1) caption(c,Math.min(clamp((lt-c.t0)/.2),clamp((c.t1-lt)/.2)),lt);
  });
  if(!poster) sc.caps.forEach(function(c){
    if(c.k!=='gm') return;
    if(lt>=c.t0&&lt<c.t1) gmLine(c,Math.min(clamp((lt-c.t0)/.25),clamp((c.t1-lt)/.3)),lt);
  });
  if(!poster) sc.caps.forEach(function(c){
    if(c.k!=='end') return;
    if(lt>=c.t0&&lt<c.t1) caption(c,Math.min(clamp((lt-c.t0)/.8),clamp((c.t1-lt)/.8)),lt);
  });
  var fIn=!prev?clamp(lt/.6):(SEAMLESS[sc.id]?1:clamp(lt/.4));
  var fOut=!next?clamp((sc.dur-lt)/1.2):(SEAMLESS[next.id]?1:clamp((sc.dur-lt)/.4));
  var f=Math.min(fIn,fOut), vc=(fOut<fIn?SEAM[next?next.id:'']:SEAM[sc.id])||VEIL;
  if(poster) f=1;
  if(f<1) veilAll(vc,1-f);
}
